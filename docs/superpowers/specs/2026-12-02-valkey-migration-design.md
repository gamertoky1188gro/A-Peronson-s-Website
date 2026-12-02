# Redis → Valkey migration — design

Date: 2026-12-02
Status: approved design A (functional swap, internal keys preserved)

## Context

The backend exposes an optional cache/rate-limit backend through `REDIS_URL`. It is
absent from `.env`, commented out in `render.yaml`, and no Redis service exists in
`docker-compose.yml`. The owner now has an active Aiven Valkey 9.1.4 service and
wants the swap to be complete: client library, env var, module, config, deployment
wiring, user-facing labels and docs.

Context7 (official Valkey docs) confirms Valkey 7.2+ is wire-compatible with Redis
OSS 7.2 clients and accepts `redis://`/`rediss://` URLs, and that the official Node
client is `@valkey/valkey-glide`. GLIDE's `createClient` takes `addresses`,
`credentials` and `useTLS` rather than a URL string, so a small URL parser is needed.

## Goals

1. Replace the `redis` npm dependency with `@valkey/valkey-glide`.
2. Replace every functional `REDIS_URL`/`redis` reference with `VALKEY_URL`/valkey,
   including the module name, imports, diagnostics and deploy config.
3. Point production at the Aiven Valkey service via a secret that is never stored
   in the repository.
4. Keep cache and rate-limit behaviour (including the in-memory fallback) identical.
5. Add local Valkey parity in Docker Compose.

## Non-goals / deliberate exceptions

- Internal identifiers that are part of persisted or user-typed state stay `redis`:
  the `server/log/categories.js` category key, `server/log/search.js` DSL keyword,
  `logHub.setRuntimeMetrics({ redis })` metric key, TUI workspace/filter keys and
  `GET /api/diagnostics` field names. Renaming them would break saved filters,
  workspaces and documented searches for no functional gain. User-visible labels
  (e.g. TUI "Redis" text, docs) do become "Valkey".
- No change to Postgres, OpenSearch, Qdrant, e-sign, email or the investigation stack.
- The Valkey credential is never written to a tracked file. `render.yaml` declares
  `VALKEY_URL` with `sync: false`; the local value lives in the gitignored `.env`.

## Design details

### 1. Dependency and client

- `package.json`: remove `"redis": "^4.7.1"`, add `"@valkey/valkey-glide"` (pinned to
  the version actually installed and verified).
- Keep the dynamic-import pattern: the GLIDE native binding is loaded only when
  `VALKEY_URL` is set, so instances without Valkey pay no startup cost.
- `createClient` mapping from `VALKEY_URL` (parsed with `new URL()`):
  - `addresses: [{ host: url.hostname, port: Number(url.port) || 6379 }]`
  - `credentials` from decoded `url.username`/`url.password` when either is present
  - `useTLS: url.protocol === "rediss:"`
  - invalid or unparseable URL → log and return null, same as today's missing URL.

### 2. Module rename

`server/utils/redis.js` → `server/utils/valkey.js`, exporting:

| Old | New |
| --- | --- |
| `initRedis()` | `initValkey()` |
| `getRedisClient()` | `getValkeyClient()` |
| `isRedisConnected()` | `isValkeyConnected()` |
| `closeRedis()` | `closeValkey()` |
| `cacheGet/cacheSet/cacheDelete/cacheInvalidatePattern` | unchanged names |

GLIDE command mapping (verified against Context7):

- `get(key)` → `client.get(key)`
- `setEx(key, value, ttl)` → `client.set(key, value, { expiry: { type: TimeUnit.Seconds, count: ttl } })`
- `del(keys)` → `client.del(keys)` (accepts an array)
- `scan` → `client.scan(cursor, { match: pattern, count: 100 })`, loop until cursor `"0"`
- `incr`, `incrBy`, `expire` keep the same names in `server/middleware/rateLimiter.js`

All helpers keep their fail-open signatures: when disconnected they return
`null`/`false` and the rate limiter uses its existing in-memory fallback. Errors are
logged, never thrown to the request path.

### 3. Callers to update

- `server/server.js`: import `initValkey`/`closeValkey`, call them at the same boot
  and shutdown points, and keep `logHub.setRuntimeMetrics({ redis: ... })` as-is
  (internal key preserved).
- `server/middleware/rateLimiter.js`: import from `../utils/valkey.js`; GLIDE calls.
- `server/services/diagnosticsService.js`: import from `../utils/valkey.js`; keep
  response field names, change only user-facing wording if any.
- Any test/mock importing `server/utils/redis.js` follows the rename.

### 4. Config and deployment

- `.env.example`: replace the commented `REDIS_URL` line with a commented
  `VALKEY_URL=rediss://<user>:<password>@<host>:<port>` example.
- Local `.env` (gitignored): set `VALKEY_URL` to the owner's Aiven service URI.
- `render.yaml`: replace the commented `REDIS_URL` block with
  `- key: VALKEY_URL`, `sync: false` (value entered in the Render dashboard).
- `docker-compose.yml`: add a `valkey` service using `valkey/valkey:8-alpine`,
  publishing `6379:6379`, with a named volume for persistence. Local `.env` uses the
  Aiven URI, so the container is optional local parity, not a required dependency.

### 5. Labels and docs

User-visible "Redis" text in `server/tui/statusBar.js`, `panels.js`, `filterBar.js`,
`sidebar.js`, `server/log/categories.js` (label only), and
`docs/developer/env-reference.md` becomes "Valkey". Log category key, search DSL
keyword and TUI metric key stay `redis`.

### 6. Verification

- New unit test: `VALKEY_URL` parsing covers `rediss://` with credentials, `redis://`
  with default port, and an invalid URL (returns null).
- New/updated unit tests for cache helpers against a stub GLIDE client: `set` expiry
  options, `del` array, `scan` loop, and fail-open behaviour when disconnected.
- Run `npm test` and `npm run build`.
- Runtime smoke: with `VALKEY_URL` set, boot the server and confirm the log line
  reports a connected Valkey client rather than "caching disabled". If the GLIDE
  native binding cannot be installed or connected on this machine/Node version,
  stop and report instead of shipping a broken boot.

## Risks

- GLIDE ships a native Rust binding; platform/Node compatibility must be verified
  by the smoke test before the change is considered complete.
- The Aiven credential has already been pasted into the conversation. It must not
  be committed; if the owner wants it treated as exposed, rotate it in Aiven.
- Rate-limit counters move from per-instance memory to shared Valkey when the env
  var is set in production. That is the intended behaviour but changes limits from
  "per instance" to "global" — worth confirming before enabling in Render.
