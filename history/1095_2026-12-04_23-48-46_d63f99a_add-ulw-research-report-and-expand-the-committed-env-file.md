# Commit 1095 — d63f99a
| Field | Value |
|-------|-------|
| **Commit Number** | 1095 |
| **Commit Hash** | d63f99a99a2360262d9a1bb0d1eb5ebbb1570209 |
| **Parent Hash** | caf279660bd474bb8a24fbcc427ad3ba9a6d8808 |
| **Author** | Tokyi |
| **Date/Time** | 2026-12-04 23:48:46 |
| **Files Changed** | 9 |
| **Additions** | 425 |
| **Deletions** | 3 |
| **Net Change** | +425/-3 |
| **Merge Commit** | No |

## Add ulw Research Report and Recommit the Env File with Literal Secrets in render.yaml

Adds a six-file ulw research report under `.omo/ulw-research/20261203-223437/` (REPORT, SYNTHESIS, claim graph, intent diff, observation manifest, verification economics; +332 lines), re-adds a committed `.env` (87 lines, 48 keys including database, JWT, mail, embedding, OpenSearch, Valkey and signing secrets) by removing the `.env` line from `.gitignore`, and edits `render.yaml` to add `ESIGN_PROVIDER_API_KEY`/`ESIGN_WEBHOOK_SECRET` placeholders (`changeme`) and to replace `sync: false` / `generateValue: true` with literal values for `OPENSEARCH_PASSWORD` and `UPLOADS_SIGNING_SECRET`. Secret values are deliberately not reproduced in this history file. The commit message is literally `...`.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.env` | Added | 87 | 0 | +87/-0 |
| `.gitignore` | Modified | 0 | 1 | +0/-1 |
| `.omo/ulw-research/20261203-223437/REPORT.md` | Added | 209 | 0 | +209/-0 |
| `.omo/ulw-research/20261203-223437/SYNTHESIS.md` | Added | 44 | 0 | +44/-0 |
| `.omo/ulw-research/20261203-223437/claim-graph.md` | Added | 22 | 0 | +22/-0 |
| `.omo/ulw-research/20261203-223437/intent-diff.md` | Added | 14 | 0 | +14/-0 |
| `.omo/ulw-research/20261203-223437/observation-manifest.md` | Added | 27 | 0 | +27/-0 |
| `.omo/ulw-research/20261203-223437/verification-economics.md` | Added | 16 | 0 | +16/-0 |
| `render.yaml` | Modified | 6 | 2 | +6/-2 |

### What changed per file

- **`.env`** — added (48 keys). Reverses the earlier untracking of `.env` (0786) by also removing it from `.gitignore`.
- **`.gitignore`** — modified: the `.env` ignore line is deleted, which is what allows the file above to be tracked.
- **`.omo/ulw-research/20261203-223437/*.md`** — added: a self-contained research bundle (report + synthesis + claim graph + intent diff + observation manifest + verification economics).
- **`render.yaml`** — modified: adds two `changeme` e-sign placeholders and converts `OPENSEARCH_PASSWORD` (`sync: false`) and `UPLOADS_SIGNING_SECRET` (`generateValue: true`) to literal committed values.

## Detailed Diff Analysis

- **Files changed:** 9; **+425/-3**.
- **Areas touched:** docs/history 6 file(s) (the `.omo` research set), src/server/shared 0 file(s), tests 0 file(s), config/CI 3 file(s) (`.env`, `.gitignore`, `render.yaml`).
- The `render.yaml` literal-value conversions also break `tests/unit/server-env-validation.test.js` (expects `generateValue: true` for `UPLOADS_SIGNING_SECRET`) — one of the two suites failing at this commit.

## Why This Change Was Needed

Inference: the research bundle was presumably the deliverable of a 2026-12-03 research run that needed to be preserved in-repo, and the `.env`/`render.yaml` edits look like convenience for reproducing the local/Render environment (the literal secrets remove the need for dashboard-only `sync: false` values). No rationale is recorded in the commit (`...`).

## Was It Useful

**Possibly harmful (security).** The research bundle is harmless documentation, but recommitting `.env` and literal secrets in `render.yaml` contradicts the project's own recorded decisions (AGENTS.md §21: `.env` untracked, secrets only in local `.env` / dashboard `sync: false`; §22–23 decisions to keep credentials out of the repo). Once pushed, the values live in git history permanently; deleting them later does not un-leak them. Tradeoff: short-term convenience of a reproducible committed env vs. credential exposure to anyone with repo access (and to GitHub secret-scanning/bot harvesting if the repo ever becomes public). The affected credentials should be treated as compromised and rotated (inference/recommendation, not a diff fact).

## Impact Analysis

- **Security:** database, JWT, mail-app-password, OpenSearch and uploads-signing secrets are now in the repository history (values intentionally not reproduced here).
- **Tests:** `server-env-validation.test.js` fails at this commit (expects `generateValue: true`); the other pre-existing failure at this point is `server-investigation-runtime-config.test.js`.
- **Runtime:** Render deploys will use the literal `render.yaml` values instead of dashboard-generated/synced ones; `ESIGN_*` placeholders are inert (`changeme`).

## Relationship to Surrounding Commits

- **Follows:** 1094 — reindex real rows and fall back when ids do not resolve.
- Last upstream commit before the local pull-reconciliation sequence (1096–1098, Dec 13).

## Confidence Notes

- **Facts** (metadata, file list, line counts, key names, the `.gitignore` deletion and the `sync:false`/`generateValue` → literal-value conversions) extracted directly from git for this commit. Secret values are intentionally omitted.
- **Interpretation** (title, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none.
- Binary files: none.
- Build output (`dist/`) files: none.
- The follow-up rename commit 1097 and docs commit 1098 are documented separately; neither touches this commit's secret exposure.
