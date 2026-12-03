# OpenSearch Full Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Connect the deployed app to the healthy Aiven OpenSearch service, create its indices strictly, and make future failures visible.

**Architecture:** Config moves to the correct Aiven port with credentials as Render dashboard secrets; `OPENSEARCH_REQUIRED=true` makes the existing `ci:reindex` build step strict; a small code change logs and returns the search error instead of swallowing it. Live Render env vars are updated through MCP, then `main` is pushed so auto-deploy rebuilds and reindexes.

**Tech Stack:** Render Blueprint YAML, Render MCP (`update_environment_variables`, `list_logs`, `trigger_deploy`), Node ESM, Jest + `jest.unstable_mockModule`, `@opensearch-project/opensearch`, scripts/ci/reindex-opensearch.mjs.

## Global Constraints

- `OPENSEARCH_URL` must use the Aiven host with port **17598** (port 443 returns 404).
- `OPENSEARCH_USERNAME`/`OPENSEARCH_PASSWORD` in `render.yaml` use `sync: false` with **no value** in any tracked file.
- `OPENSEARCH_REQUIRED=true` must be declared so `ci:reindex` exits non-zero on failure; no test or assertion may be weakened to make a failing reindex pass.
- Local `.env` is gitignored; never print or commit any credential value. Verify `git check-ignore -q .env`.
- Internal `redis` identifiers from the Valkey migration are unchanged; this plan only touches OpenSearch config, `openSearchService.js`, one new test and `.env.example`.
- Live changes use workspace `tea-d3ahhuruibrs73cbo2jg`, service `srv-d72lqrh5pdvs73fo3rh0` (`gartexhub`, autoDeploy commit on `main`). Pushing `main` was explicitly approved by the owner.

---

### Task 1: Fix blueprint and local config

**Files:**
- Modify: `render.yaml` (OpenSearch env block, ~lines 76-81)
- Modify: `.env.example:208-210`
- Modify: `.env` (gitignored, local only)

**Interfaces:**
- Consumes: current plaintext `OPENSEARCH_URL`/`OPENSEARCH_USERNAME`/`OPENSEARCH_PASSWORD` in `render.yaml`.
- Produces: correct `OPENSEARCH_URL`, secret-only credentials, `OPENSEARCH_REQUIRED=true` for both deploy and local runs.

- [ ] **Step 1: Capture current values without printing them**

Run:
```bash
python3 - <<'PY'
import re, json
from pathlib import Path
t = Path('render.yaml').read_text()
def v(k):
    m = re.search(r'- key: '+k+r'\s*\n\s*value:\s*(\S+)', t)
    return m.group(1) if m else None
Path('/tmp/opencode/opensearch-env.json').write_text(json.dumps({
  'OPENSEARCH_URL': v('OPENSEARCH_URL').replace(':443', ':17598'),
  'OPENSEARCH_USERNAME': v('OPENSEARCH_USERNAME'),
  'OPENSEARCH_PASSWORD': v('OPENSEARCH_PASSWORD'),
  'OPENSEARCH_REQUIRED': 'true',
}))
print('captured 4 keys; URL port corrected to 17598; no values printed')
PY
```
Expected: file `/tmp/opencode/opensearch-env.json` exists; output contains no credential.

- [ ] **Step 2: Edit `render.yaml`**

Replace the three OpenSearch entries with:
```yaml
      - key: OPENSEARCH_URL
        value: https://gartexhub-oc-shakibul0715-aec3.i.aivencloud.com:17598
      - key: OPENSEARCH_USERNAME
        sync: false
      - key: OPENSEARCH_PASSWORD
        sync: false
      - key: OPENSEARCH_REQUIRED
        value: "true"
```
Do not change `buildCommand`.

- [ ] **Step 3: Edit `.env.example`**

Replace lines 208-210 with:
```
# OpenSearch full-text search (falls back to database when unset)
# Use the Aiven service port, not the proxy port 443.
# OPENSEARCH_URL=https://<host>:17598
# OPENSEARCH_USERNAME=<user>
# OPENSEARCH_PASSWORD=<password>
# Fail the build instead of silently skipping reindex when OpenSearch is required.
# OPENSEARCH_REQUIRED=true
```

- [ ] **Step 4: Write the gitignored local `.env` from the captured JSON (no value printed)**

Run:
```bash
python3 - <<'PY'
import json
from pathlib import Path
vals = json.loads(Path('/tmp/opencode/opensearch-env.json').read_text())
p = Path('.env')
s = p.read_text() if p.exists() else ''
if s and not s.endswith('\n'): s += '\n'
for key in ['OPENSEARCH_URL','OPENSEARCH_USERNAME','OPENSEARCH_PASSWORD','OPENSEARCH_REQUIRED']:
    line = f'{key}={vals[key]}'
    if f'{key}=' not in s:
        s += line + '\n'
p.write_text(s)
PY
git check-ignore -q .env && echo '.env ignored'
grep -c '^OPENSEARCH_' .env
```
Expected: `.env ignored`, `4`; no values printed.

- [ ] **Step 5: Verify no plaintext credential remains in tracked config**

Run:
```bash
git grep -nE 'OPENSEARCH_PASSWORD=AVNS_|OPENSEARCH_USERNAME=avnadmin' -- . ':!history' ':!docs' || true
grep -nE 'OPENSEARCH_(USERNAME|PASSWORD)' render.yaml
```
Expected: no plaintext value lines; both keys show `sync: false`.

- [ ] **Step 6: Run full suite and build, then commit**

Run: `npm test` (expect all green in this checkout) and `npm run build`.
Commit:
```bash
git add render.yaml .env.example
git commit -m "config(opensearch): correct Aiven port, secret credentials, strict reindex"
```

---

### Task 2: Log and expose OpenSearch search failures

**Files:**
- Modify: `server/services/openSearchService.js:1` (import) and `:925-940` (catch)
- Test: `tests/unit/server-opensearch-failure.test.js` (new)

**Interfaces:**
- Consumes: `searchOpenSearch({index,query,filters,cursor,limit,estimateOnly})` existing signature.
- Produces: same fallback result **plus** `error: string`; emits `logError("opensearch_search_failed", { index, error })`.

- [ ] **Step 1: Write the failing test**

```js
// tests/unit/server-opensearch-failure.test.js
import { jest } from "@jest/globals";

process.env.OPENSEARCH_URL = "http://localhost:9200";
process.env.OPENSEARCH_USERNAME = "admin";
process.env.OPENSEARCH_PASSWORD = "x";

const mockSearch = jest.fn(async () => {
	throw new Error("index_not_found_exception");
});
const mockLogError = jest.fn();

await jest.unstable_mockModule("../../server/services/adminConfigService.js", () => ({
	getAdminConfig: async () => ({}),
}));
await jest.unstable_mockModule("../../server/utils/logger.js", () => ({
	logInfo: jest.fn(),
	logWarn: jest.fn(),
	logError: mockLogError,
}));
await jest.unstable_mockModule("@opensearch-project/opensearch", () => ({
	Client: class {
		async ping() { return true; }
		async search(...args) { return mockSearch(...args); }
	},
}));

const { searchOpenSearch } = await import("../../server/services/openSearchService.js");

describe("searchOpenSearch failure is diagnosable", () => {
	test("returns a database fallback with the real error and logs it", async () => {
		const result = await searchOpenSearch({ index: "products", query: "test" });
		expect(result.engine).toBe("database");
		expect(result.error_code).toBe("opensearch_error");
		expect(result.error).toMatch(/index_not_found_exception/);
		expect(result.ids).toEqual([]);
		expect(mockLogError).toHaveBeenCalledWith(
			"opensearch_search_failed",
			expect.objectContaining({ error: expect.stringContaining("index_not_found_exception") }),
		);
	});
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `npm run test:unit -- tests/unit/server-opensearch-failure.test.js`
Expected: FAIL — `result.error` undefined and `mockLogError` not called.

- [ ] **Step 3: Implement the change**

At `server/services/openSearchService.js:1`, replace:
```js
import { logInfo, logWarn } from "../utils/logger.js";
```
with:
```js
import { logError, logInfo, logWarn } from "../utils/logger.js";
```

At the `catch` block of `searchOpenSearch` (currently lines ~931-940), replace it with:
```js
	} catch (error) {
		const message = String(error?.message || error);
		logError("opensearch_search_failed", { index: indexName, error: message });
		lastStatus = {
			last_ok_at: lastStatus.last_ok_at,
			last_error_at: new Date().toISOString(),
			last_error: message,
		};
		return {
			engine: "database",
			error_code: "opensearch_error",
			error: message,
			ids: [],
			facets: null,
			total: 0,
		};
	}
```

- [ ] **Step 4: Run the test and the full suite**

Run: `npm run test:unit -- tests/unit/server-opensearch-failure.test.js` → PASS.
Run: `npm test` → all green (this checkout has no `.local` dot-path issue).
Run: `npm run build` → PASS.

- [ ] **Step 5: Commit**

```bash
git add server/services/openSearchService.js tests/unit/server-opensearch-failure.test.js
git commit -m "fix(opensearch): log search failures and expose error in fallback"
```

---

### Task 3: Live Render env, push, deploy, verify

**Files:** none (external side effects only). Uses `/tmp/opencode/opensearch-env.json` from Task 1.

**Interfaces:**
- Consumes: `OPENSEARCH_*` values from the captured JSON; workspace `tea-d3ahhuruibrs73cbo2jg`; service `srv-d72lqrh5pdvs73fo3rh0`.

- [ ] **Step 1: Update live Render env vars (merge, not replace)**

Call Render MCP:
```
tools.render.update_environment_variables({
  workspaceId: "tea-d3ahhuruibrs73cbo2jg",
  serviceId: "srv-d72lqrh5pdvs73fo3rh0",
  replace: false,
  envVars: [ {key:"OPENSEARCH_URL", value:<from JSON>}, {key:"OPENSEARCH_USERNAME", value:<from JSON>}, {key:"OPENSEARCH_PASSWORD", value:<from JSON>}, {key:"OPENSEARCH_REQUIRED", value:"true"} ],
})
```
Do not print values. Expected: success response listing the four keys.

- [ ] **Step 2: Push `main`**

Run: `git push origin main`
Expected: push succeeds; `origin/main` advances past the earlier two doc commits plus Tasks 1-2. Auto-deploy (`autoDeployTrigger: commit`) should start a deploy.

- [ ] **Step 3: Confirm or trigger deploy**

Call `tools.render.list_deploys({workspaceId, serviceId, limit:3})`. If no deploy newer than the push exists, call `tools.render.trigger_deploy({workspaceId, serviceId})`. Report the deploy id/status only.

- [ ] **Step 4: Verify build and runtime via Render logs**

Call `tools.render.list_logs({workspaceId, resource:["srv-d72lqrh5pdvs73fo3rh0"], type:["build"], text:["reindex"], limit:20})` and then `type:["app"], text:["opensearch"]`. Expected: reindex completed without non-zero exit; `opensearch Heartbeat OK`; no `opensearch_search_failed`.

- [ ] **Step 5: Verify indices and search locally with the live endpoint**

Run a Node check with env from `/tmp/opencode/opensearch-env.json` (no values printed):
```bash
node --input-type=module -e "
import { getOpenSearchStatus, searchOpenSearch } from './server/services/openSearchService.js';
const s = await getOpenSearchStatus();
const q = await searchOpenSearch({index:'products', query:'test', limit:1});
console.log(JSON.stringify({indices:{products:s.indices.products.exists, requirements:s.indices.requirements.exists}, engine:q.engine, error_code:q.error_code}));
"
```
Expected: `indices.products: true`, `indices.requirements: true`, `engine: "opensearch"`, no error_code. If reindex created no rows, indices can still exist with count 0 — acceptable; the requirement is that the app uses OpenSearch.

- [ ] **Step 6: Report**

State exactly: which `render.yaml` keys changed, which live Render env keys changed, deploy status, log evidence, and that no credential value was printed or committed. If any step fails, report it rather than bypassing `OPENSEARCH_REQUIRED`.

---

## Self-review notes

- Spec coverage: URL port + secret credentials + `OPENSEARCH_REQUIRED` (Task 1), failure logging/test (Task 2), live env + push + deploy + verification (Task 3). All spec sections mapped.
- No placeholders: every code step contains exact code or exact before/after text.
- Type consistency: `searchOpenSearch` result keeps all existing fields and adds `error: string`; `logError` imported from `../utils/logger.js`; task 3 reads the same four keys Task 1 captured.
