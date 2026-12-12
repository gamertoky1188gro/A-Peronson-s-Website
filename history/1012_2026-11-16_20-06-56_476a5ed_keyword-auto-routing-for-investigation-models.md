# Commit 1012 — 476a5ed
| Field | Value |
|-------|-------|
| **Commit Number** | 1012 |
| **Commit Hash** | 476a5ed1b21c6235ea0fdc1c56b0dc0e1109116a |
| **Parent Hash** | 549cd222a9635bcbfb89cfa104405c0bb124ce5e |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 20:06:56 |
| **Files Changed** | 7 |
| **Additions** | 384 |
| **Deletions** | 21 |
| **Net Change** | +384/-21 |
| **Merge Commit** | No |

## Keyword auto-routing for investigation models

Keyword auto-routing for investigation models. (7 file(s) changed, +384/-21).

Original commit message: “feat(support): keyword auto-routing for investigation models”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/adminSupportModelController.js` | Modified | 9 | 3 | +9/-3 |
| `server/services/investigation/investigationModelConfigService.js` | Modified | 81 | 2 | +81/-2 |
| `server/services/investigationQueue.js` | Modified | 78 | 15 | +78/-15 |
| `src/pages/admin/sections/AdminAISection.jsx` | Modified | 111 | 0 | +111/-0 |
| `tests/unit/server-case-model-route.test.js` | Modified | 1 | 0 | +1/-0 |
| `tests/unit/server-investigation-model-config.test.js` | Modified | 41 | 0 | +41/-0 |
| `tests/unit/server-role-model-assignment.test.js` | Modified | 63 | 1 | +63/-1 |

### What changed per file

- **`server/controllers/adminSupportModelController.js`** — modified +9/-3 lines.
- **`server/services/investigation/investigationModelConfigService.js`** — modified Adds/changes `sanitizeRouting`. +81/-2 lines.
- **`server/services/investigationQueue.js`** — modified Adds/changes `runRole, pickCaseModels, routedModelId`. +78/-15 lines.
- **`src/pages/admin/sections/AdminAISection.jsx`** — modified Adds/changes `addRoutingRule, removeRoutingRule`. +111/-0 lines.
- **`tests/unit/server-case-model-route.test.js`** — modified +1/-0 lines.
- **`tests/unit/server-investigation-model-config.test.js`** — modified +41/-0 lines.
- **`tests/unit/server-role-model-assignment.test.js`** — modified +63/-1 lines.

## Detailed Diff Analysis

- **Files changed:** 7; **+384/-21**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 4 file(s), tests 3 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: keyword auto-routing for investigation models. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1011 — pin a model to each investigation agent.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
