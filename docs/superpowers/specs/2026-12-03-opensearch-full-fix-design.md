# OpenSearch full connection fix — design

Date: 2026-12-03
Status: approved design A (full fix: repo + live Render + deploy + verification)

## Context

The Aiven OpenSearch service (`gartexhub-oc`, OpenSearch 3.8.0) is healthy at
`…aivencloud.com:17598` (cluster `green`, 1 node). The deployed app is **not** using it:

- `render.yaml` sets `OPENSEARCH_URL` with port **443**; that endpoint returns **404**.
- `searchOpenSearch()` reports `engine: "database"`, `error_code: "opensearch_error"`, `ids: []`.
- Indices `gartexhub_products` and `gartexhub_requirements` do not exist.
- `scripts/ci/reindex-opensearch.mjs` exits `0` on failure unless `CI=true` or
  `OPENSEARCH_REQUIRED=true`, neither of which is declared, so the deploy succeeds with no index.
- `searchOpenSearch` swallows the actual error and does not log it, making the failure invisible.

## Goals

1. Make the deployed app really use Aiven OpenSearch: correct URL, indices created, search returns `engine: "opensearch"`.
2. Make reindex failures fail the deploy instead of being silently tolerated.
3. Remove the OpenSearch username/password plaintext from `render.yaml`; set live values through Render.
4. Make future OpenSearch search failures diagnosable (log + returned error field).
5. Verify end to end and report honestly.

## Non-goals

- No change to Qdrant, embeddings, `AI_SEARCH_ENABLED` (they remain off in production).
- No Postgres/DB changes; no admin-config runtime change (env URL is enough for `loadConfig`).
- No credential rotation (owner must do that separately since the values were in git history).
- No change to the `redis` internal identifiers from the earlier Valkey migration.

## Exact modifications

### `/home/ccm/Desktop/A-Peronson-s-Website/render.yaml`
- `OPENSEARCH_URL`: value host unchanged, port `443` → `17598`.
- `OPENSEARCH_USERNAME`, `OPENSEARCH_PASSWORD`: replace `value:` lines with `sync: false`.
- Add:
  ```yaml
  - key: OPENSEARCH_REQUIRED
    value: "true"
  ```
- `buildCommand` remains `pnpm install --frozen-lockfile && pnpm run build && npx prisma migrate deploy && pnpm run db:generate && pnpm run ci:reindex`; strict reindex now fails the build on error.

### `/home/ccm/Desktop/A-Peronson-s-Website/.env.example`
- Add the `OPENSEARCH_REQUIRED=true` documented line.
- Update the `OPENSEARCH_URL` example to use the `:17598` style and note that credentials can be embedded or supplied separately. No real secret.

### `/home/ccm/Desktop/A-Peronson-s-Website/.env` (gitignored)
- Set `OPENSEARCH_URL` to the `:17598` endpoint, keep existing `OPENSEARCH_USERNAME`/`OPENSEARCH_PASSWORD`, set `OPENSEARCH_REQUIRED=true`.
- Never echo values, never commit, verify `git check-ignore -q .env`.

### `/home/ccm/Desktop/A-Peronson-s-Website/server/services/openSearchService.js`
- In `searchOpenSearch`'s `catch`, call `logError("opensearch_search_failed", { index: indexName, error: String(error?.message || error) })` and include `error: String(...)` in the fallback result alongside `engine: "database"`, `error_code: "opensearch_error"`, `ids: []`, `facets: null`, `total: 0`.
- Do not change any other signature or field; callers read only the existing fields.

### `/home/ccm/Desktop/A-Peronson-s-Website/tests/unit/server-opensearch-failure.test.js` (new)
- Mock `@opensearch-project/opensearch` so `client.search` rejects; assert `searchOpenSearch` returns `engine: "database"`, `error_code: "opensearch_error"`, and a non-empty `error` string. Keep it a focused unit test; no network.

### Live Render (MCP)
Workspace `tea-d3ahhuruibrs73cbo2jg`, service `srv-d72lqrh5pdvs73fo3rh0` (`gartexhub`, autoDeploy commit on main).
- `update_environment_variables` (merge): `OPENSEARCH_URL` (correct `:17598` URL), `OPENSEARCH_USERNAME`, `OPENSEARCH_PASSWORD`, `OPENSEARCH_REQUIRED=true`.
- Commit repo changes on `main` and push to `origin/main` (owner-approved). Auto-deploy triggers; if it does not, `trigger_deploy`.
- Verify with Render build/app logs that `ci:reindex` succeeded and heartbeat is OK.

## Verification

1. `npm test` + `npm run build` locally before commit.
2. Node app-level check with the live URL: `getOpenSearchStatus()` → `indices.products.exists === true` and `indices.requirements.exists === true`; `searchOpenSearch({index:"products",query:"test"})` → `engine: "opensearch"`.
3. Render MCP `list_logs` (build + app) for reindex success / heartbeat / no `opensearch_search_failed`.
4. Report the exact env keys changed and that no credential value was printed or committed.

## Risks

- Live values are set via MCP into Render's env; the same values remain in git history from the old blueprint and must be rotated by the owner.
- Reindex reads production Postgres rows; with a large dataset it may take time or hit Aiven free-tier memory pressure (OpenSearch currently at ~85% memory).
- If the OpenSearch 3.8 client rejects an old query DSL feature, the strict build will now fail instead of silently falling back — that is intentional and must be reported, not bypassed.
- `OPENSEARCH_REQUIRED=true` also makes `scripts/ci/smoke-search.mjs` strict in CI; no CI workflow currently sets it locally.
