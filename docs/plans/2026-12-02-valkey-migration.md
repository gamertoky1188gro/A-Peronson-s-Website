# Valkey Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the optional Redis cache/rate-limit backend with the official Valkey GLIDE client and an active Aiven Valkey service, without changing external behaviour.

**Architecture:** `server/utils/valkey.js` owns a single GLIDE client, parses `VALKEY_URL` into GLIDE's `{addresses, credentials, useTLS}` shape, and exposes the same cache helpers the old module did. Callers and the rate limiter change imports only; in-memory fallbacks stay. Config moves to `VALKEY_URL` with the credential stored outside git.

**Tech Stack:** Node ESM, `@valkey/valkey-glide` 2.6.0, Jest (ESM via `--experimental-vm-modules`), Vite build, Docker Compose, Render blueprint.

## Global Constraints

- Valkey URL protocol `rediss:` means TLS; `redis:` means no TLS. Default port 6379.
- Internal identifiers `redis` (log category key, search DSL keyword, `logHub` metric key, TUI metric key, diagnostics response fields, `store === "redis"` option) stay unchanged. Only user-visible labels and functional names change.
- The Aiven credential must never be committed. `render.yaml` uses `VALKEY_URL` with `sync: false`; local value lives in gitignored `.env`.
- Cache helpers fail open: return `null`/`false` and log; never throw into a request path. Rate limiter keeps its existing in-memory fallback.
- Source of truth for GLIDE API: Context7 `/websites/glide_valkey_io` (verified 2026-12-02): `createClient({addresses, credentials, useTLS})`, `set(key,val,{expiry:{type:TimeUnit.Seconds,count}})`, `scan("0",{match,count}) → [cursor, keys]`, `del([...keys])`, `incr`, `incrBy`, `expire`, `close()`.

---

### Task 1: Swap dependency and create the Valkey module

**Files:**
- Modify: `package.json:112` (dependency map)
- Create: `server/utils/valkey.js`
- Test: `tests/unit/server-valkey-url.test.js`

**Interfaces:**
- Consumes: `logger` from `server/utils/logger.js`.
- Produces: `parseValkeyUrl(raw)`, `initValkey()`, `getValkeyClient()`, `isValkeyConnected()`, `cacheGet(key)`, `cacheSet(key,value,ttlSeconds)`, `cacheDelete(key)`, `cacheInvalidatePattern(pattern)`, `closeValkey()`.

- [ ] **Step 1: Write the failing parser test**

```js
// tests/unit/server-valkey-url.test.js
import { isValkeyConnected, parseValkeyUrl } from "../../server/utils/valkey.js";

describe("VALKEY_URL parsing", () => {
	test("rediss URL with credentials enables TLS and decodes them", () => {
		expect(parseValkeyUrl("rediss://default:p%40ss@valkey.example.com:17599")).toEqual({
			addresses: [{ host: "valkey.example.com", port: 17599 }],
			credentials: { username: "default", password: "p@ss" },
			useTLS: true,
		});
	});

	test("redis URL without credentials uses port 6379 and no TLS", () => {
		expect(parseValkeyUrl("redis://localhost:6379")).toEqual({
			addresses: [{ host: "localhost", port: 6379 }],
			credentials: undefined,
			useTLS: false,
		});
	});

	test("missing, empty and non-redis schemes are rejected", () => {
		expect(parseValkeyUrl("")).toBeNull();
		expect(parseValkeyUrl("http://localhost:6379")).toBeNull();
		expect(parseValkeyUrl(undefined)).toBeNull();
	});

	test("helpers fail open before initialisation", async () => {
		expect(isValkeyConnected()).toBe(false);
		expect(await cacheGet("x")).toBeNull();
	});
});
```
Add `cacheGet` to the import line: `import { cacheGet, isValkeyConnected, parseValkeyUrl } from ...`.

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm run test:unit -- tests/unit/server-valkey-url.test.js`
Expected: FAIL — `Cannot find module '../../server/utils/valkey.js'`.

- [ ] **Step 3: Edit `package.json`**

Replace `"redis": "^4.7.1",` with `"@valkey/valkey-glide": "^2.6.0",` in `dependencies`, keeping alphabetical order (place after `@opensearch-project/opensearch`).

- [ ] **Step 4: Install and verify the native binding loads**

Run: `npm install && node -e "import('@valkey/valkey-glide').then(m => console.log(typeof m.GlideClient, typeof m.TimeUnit))"`
Expected: dependency installed and `function object` printed. If install fails on this Node/platform, stop and report — do not continue with a broken boot.

- [ ] **Step 5: Write `server/utils/valkey.js`**

```js
import { logger } from "./logger.js";

let client = null;
let secondsUnit = null;
let isConnected = false;

/** Translate a redis:// or rediss:// URL into GLIDE client options. */
export function parseValkeyUrl(raw) {
	if (typeof raw !== "string" || !raw.trim()) return null;
	try {
		const url = new URL(raw.trim());
		if (!url.hostname || !["redis:", "rediss:"].includes(url.protocol)) return null;
		const credentials =
			url.username || url.password
				? {
						username: decodeURIComponent(url.username) || "default",
						password: decodeURIComponent(url.password),
					}
				: undefined;
		return {
			addresses: [{ host: url.hostname, port: Number(url.port) || 6379 }],
			credentials,
			useTLS: url.protocol === "rediss:",
		};
	} catch {
		return null;
	}
}

export async function initValkey() {
	const options = parseValkeyUrl(process.env.VALKEY_URL);
	if (!options) {
		logger.warn("[valkey] VALKEY_URL not set or invalid - caching disabled");
		return null;
	}
	try {
		const { GlideClient, TimeUnit } = await import("@valkey/valkey-glide");
		client = await GlideClient.createClient(options);
		secondsUnit = TimeUnit.Seconds;
		isConnected = true;
		logger.info("[valkey] Connected to Valkey");
		return client;
	} catch (err) {
		logger.error("[valkey] Failed to connect:", err);
		client = null;
		secondsUnit = null;
		isConnected = false;
		return null;
	}
}

export function getValkeyClient() {
	return client;
}

export function isValkeyConnected() {
	return isConnected && Boolean(client);
}

export async function cacheGet(key) {
	if (!isValkeyConnected()) return null;
	try {
		const value = await client.get(key);
		return value ? JSON.parse(value) : null;
	} catch (err) {
		logger.error("[valkey] cacheGet error:", err);
		return null;
	}
}

export async function cacheSet(key, value, ttlSeconds = 3600) {
	if (!isValkeyConnected()) return false;
	try {
		await client.set(key, JSON.stringify(value), {
			expiry: { type: secondsUnit, count: ttlSeconds },
		});
		return true;
	} catch (err) {
		logger.error("[valkey] cacheSet error:", err);
		return false;
	}
}

export async function cacheDelete(key) {
	if (!isValkeyConnected()) return false;
	try {
		await client.del([key]);
		return true;
	} catch (err) {
		logger.error("[valkey] cacheDelete error:", err);
		return false;
	}
}

export async function cacheInvalidatePattern(pattern) {
	if (!isValkeyConnected()) return false;
	try {
		const keys = [];
		let cursor = "0";
		do {
			const [next, found] = await client.scan(cursor, { match: pattern, count: 100 });
			cursor = String(next);
			keys.push(...found);
		} while (cursor !== "0");
		if (keys.length > 0) await client.del(keys);
		return true;
	} catch (err) {
		logger.error("[valkey] cacheInvalidatePattern error:", err);
		return false;
	}
}

export async function closeValkey() {
	if (client) {
		await client.close();
		client = null;
		secondsUnit = null;
		isConnected = false;
	}
}
```

- [ ] **Step 6: Run the test until it passes**

Run: `npm run test:unit -- tests/unit/server-valkey-url.test.js`
Expected: PASS (4 tests).

- [ ] **Step 7: Remove the old module**

Run: `git rm server/utils/redis.js`
Expected: file staged for deletion; no caller updated yet, so the full suite will fail until Task 2 — that is expected.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json server/utils/valkey.js tests/unit/server-valkey-url.test.js
git commit -m "feat(valkey): add GLIDE client module and URL parsing"
```

---

### Task 2: Repoint callers and the rate limiter

**Files:**
- Modify: `server/server.js:117,1265,1322-1323,1474`
- Modify: `server/middleware/rateLimiter.js:1,106,110,187,190`
- Modify: `server/services/diagnosticsService.js:3,45,62,103,112,119`
- Test: `tests/unit/server-rate-limiter.test.js` (existing; must still pass)

**Interfaces:**
- Consumes: exports from `server/utils/valkey.js` (Task 1).
- Produces: same limiter/middleware and diagnostics response shapes as before.

- [ ] **Step 1: Update `server/server.js`**

Exact replacements:
- line 117: `import { closeRedis, initRedis } from "./utils/redis.js";` → `import { closeValkey, initValkey } from "./utils/valkey.js";`
- line 1265: `await initRedis();` → `await initValkey();`
- line 1322-1323: `import("./utils/redis.js")` → `import("./utils/valkey.js")`, `{ isRedisConnected }` → `{ isValkeyConnected }`, `isRedisConnected()` → `isValkeyConnected()`; keep `logHub.setRuntimeMetrics({ redis: ... })` unchanged.
- line 1474: `await closeRedis().catch(() => {});` → `await closeValkey().catch(() => {});`

- [ ] **Step 2: Update `server/middleware/rateLimiter.js`**

Exact replacements:
- line 1: `import { getRedisClient, isRedisConnected } from "../utils/redis.js";` → `import { getValkeyClient, isValkeyConnected } from "../utils/valkey.js";`
- all `isRedisConnected()` → `isValkeyConnected()`, all `getRedisClient()` → `getValkeyClient()`.
- Keep `if (store === "redis")` at lines 58 and 153 unchanged (internal option name).
- GLIDE `incr`/`expire`/`incrBy` are promise-based with the same argument order, so no other code changes are needed.

- [ ] **Step 3: Update `server/services/diagnosticsService.js`**

Exact replacements:
- line 3: `import { isRedisConnected } from "../utils/redis.js";` → `import { isValkeyConnected } from "../utils/valkey.js";`
- line 45: `const redis = { connected: isRedisConnected() };` → `const valkey = { connected: isValkeyConnected() };`, and line 62 `redis,` → `redis: valkey,` (response field stays `redis`).
- line 103: `redis_set: Boolean(process.env.REDIS_URL),` → `redis_set: Boolean(process.env.VALKEY_URL),` (field name stays for compatibility).
- line 112: `const redis = isRedisConnected();` → `const valkey = isValkeyConnected();`, line 119 `redis: redis ? "ok" : "disabled",` → `redis: valkey ? "ok" : "disabled",`.

- [ ] **Step 4: Verify no functional import of the old module remains**

Run: `grep -rn 'utils/redis.js\|isRedisConnected\|getRedisClient\|initRedis\|closeRedis' server tests`
Expected: no matches except the log/TUI category keys and the `store === "redis"` strings (which have no `utils/redis.js` import).

- [ ] **Step 5: Run the rate-limiter and diagnostics suites**

Run: `npm run test:unit -- tests/unit/server-rate-limiter.test.js tests/unit/server-resilience.test.js`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add server/server.js server/middleware/rateLimiter.js server/services/diagnosticsService.js
git commit -m "refactor(valkey): repoint server, rate limiter and diagnostics to GLIDE"
```

---

### Task 3: Config, deployment and user-visible labels

**Files:**
- Modify: `.env.example:78`
- Modify: `.env` (gitignored; local only — never commit)
- Modify: `render.yaml:126-128`
- Modify: `docker-compose.yml`
- Modify: `server/log/categories.js:12`, `server/tui/statusBar.js:143`, `server/tui/panels.js:58`, `server/tui/filterBar.js:16`, `server/tui/sidebar.js:12`, `server/tui/ink/app.jsx:62,738,991,993,994,1046`, `server/tui/ink/app.mjs:69-70,934,1265-1268,1352`, `server/tui/theme.js:156`
- Modify: `docs/developer/env-reference.md:170`

**Interfaces:**
- Consumes: nothing new.
- Produces: `VALKEY_URL` as the sole cache/queue broker env var.

- [ ] **Step 1: Update `.env.example`**

Replace:
```
# Queue/rate-limit broker (falls back to in-memory with degraded guarantees)
# REDIS_URL=redis://localhost:6379
```
with:
```
# Valkey cache/rate-limit broker (falls back to in-memory with degraded guarantees)
# Use rediss:// for TLS; credentials may be embedded in the URL.
# VALKEY_URL=rediss://default:<password>@<host>:<port>
```

- [ ] **Step 2: Set the local secret (gitignored)**

Append to `.env`, replacing `<AIVEN_VALKEY_URI>` with the owner's Aiven URI:
```
VALKEY_URL=<AIVEN_VALKEY_URI>
```
Do not echo the value into any tracked file, test, log or commit message. Verify with `git check-ignore -q .env && echo ignored`.

- [ ] **Step 3: Update `render.yaml`**

Replace lines 126-128:
```
      # Optional: Add Redis for caching at scale (e.g., redis://...)
      # - key: REDIS_URL
      #   value: "redis://your-redis-host:6379"
```
with:
```
      # Optional Valkey cache/rate-limit broker. Set the Aiven URI in the
      # Render dashboard (sync: false); never commit the credential.
      - key: VALKEY_URL
        sync: false
```

- [ ] **Step 4: Add local Valkey service to `docker-compose.yml`**

Append under `services:` (before `volumes:`):
```
  valkey:
    image: valkey/valkey:8-alpine
    container_name: gartexhub-valkey
    ports:
      - "6379:6379"
    volumes:
      - valkey_data:/data
    restart: unless-stopped
```
and under `volumes:`:
```
  valkey_data:
```

- [ ] **Step 5: Change user-facing labels only**

Exact string replacements (keep keys/identifiers unchanged):
- `server/log/categories.js:12`: `label: "Redis"` → `label: "Valkey"`
- `server/tui/statusBar.js:143`: `` `redis ${s.redis === ...}` `` → `` `valkey ${s.redis === ...}` ``
- `server/tui/panels.js:58`: `{#F472B6-fg}Redis{/}` → `{#F472B6-fg}Valkey{/}`
- `server/tui/filterBar.js:16`: `label: "REDIS"` → `label: "VALKEY"` (keep `key: "redis"`)
- `server/tui/sidebar.js:12`: keep `"redis"` key unchanged (internal metric key; no visible label).
- `server/tui/ink/app.jsx:62`: `label: "Redis"` → `label: "Valkey"` (keep `key: "redis"`).
- `server/tui/ink/app.mjs:69-70`: `key: "redis"` unchanged, `label: "Redis"` → `label: "Valkey"`.
- `server/tui/theme.js:156`: icon entry key `redis` unchanged; no visible text to change.
- `server/tui/ink/app.jsx:738` and `app.mjs:934`: search hint text `error · redis · ...` → `error · valkey · ...`.
- `docs/developer/env-reference.md:170`: ``| `REDIS_URL` |`` → ``| `VALKEY_URL` |``.

- [ ] **Step 6: Verify no functional REDIS_URL references remain**

Run: `grep -rn 'REDIS_URL' server src scripts .env.example render.yaml docs/developer docs/config`
Expected: no matches. Internal lowercase `redis` keys may remain.

- [ ] **Step 7: Commit config and docs**

```bash
git add .env.example render.yaml docker-compose.yml server/log/categories.js server/tui/statusBar.js server/tui/panels.js server/tui/filterBar.js server/tui/ink/app.jsx server/tui/ink/app.mjs docs/developer/env-reference.md
git commit -m "chore(valkey): configure Aiven Valkey and rename user-facing labels"
```

---

### Task 4: Full verification and live smoke test

**Files:** none (verification only).

**Interfaces:** consumes everything from Tasks 1-3.

- [ ] **Step 1: Full unit + integration suite**

Run: `npm test`
Expected: all tests pass (baseline was 13 skipped, 1244 passed, 1257 total).

- [ ] **Step 2: Production build**

Run: `npm run build`
Expected: `✓ built in ...` with no new errors.

- [ ] **Step 3: GLIDE connection smoke test**

Run: `node --input-type=module -e "import {initValkey,isValkeyConnected,closeValkey} from './server/utils/valkey.js'; await initValkey(); console.log('valkey connected:', isValkeyConnected()); await closeValkey();"`
Expected: `valkey connected: true`. If false, inspect the logged error; do not report success.

- [ ] **Step 4: Boot the backend with Valkey enabled**

Run: `OPENCODE_ENABLED=false LOG_TUI_AUTO=0 node server/server.js` with a 30s timeout, then check the log for `[valkey] Connected to Valkey` (not `caching disabled`). Stop the process by its exact PID only — never kill by name.

- [ ] **Step 5: Report**

State exactly which checks passed and any risk. If the GLIDE binding or Aiven TLS connection failed, report it rather than committing a follow-up "fix" that removes the verification.

---

## Self-review notes

- Spec coverage: dependency/client (T1), module + parser (T1), callers + rate limiter (T2), env/render/compose/labels (T3), tests/build/smoke (T4). All spec sections map to a task.
- No placeholders: every code step contains the full code or exact before/after text.
- Type consistency: `parseValkeyUrl` → `{addresses, credentials, useTLS}` in T1 consumed by `initValkey` in T1; `isValkeyConnected`/`getValkeyClient`/`closeValkey` names identical in T1, T2 and T4; diagnostics response keys stay `redis`.
