# Commit 1011 — 549cd22
| Field | Value |
|-------|-------|
| **Commit Number** | 1011 |
| **Commit Hash** | 549cd222a9635bcbfb89cfa104405c0bb124ce5e |
| **Parent Hash** | 2d07399d95572134f77845e0fb2cb3bb841c5ead |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 19:58:20 |
| **Files Changed** | 7 |
| **Additions** | 402 |
| **Deletions** | 46 |
| **Net Change** | +402/-46 |
| **Merge Commit** | No |

## Pin a model to each investigation agent

Pin a model to each investigation agent. (7 file(s) changed, +402/-46).

Original commit message: “feat(support): pin a model to each investigation agent”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/adminSupportModelController.js` | Modified | 16 | 3 | +16/-3 |
| `server/services/investigation/investigationModelConfigService.js` | Modified | 111 | 20 | +111/-20 |
| `server/services/investigationQueue.js` | Modified | 41 | 10 | +41/-10 |
| `src/pages/admin/sections/AdminAISection.jsx` | Modified | 52 | 0 | +52/-0 |
| `tests/unit/server-case-model-route.test.js` | Modified | 1 | 0 | +1/-0 |
| `tests/unit/server-investigation-model-config.test.js` | Modified | 128 | 13 | +128/-13 |
| `tests/unit/server-role-model-assignment.test.js` | Added | 53 | 0 | +53/-0 |

### What changed per file

- **`server/controllers/adminSupportModelController.js`** — modified +16/-3 lines.
- **`server/services/investigation/investigationModelConfigService.js`** — modified Adds/changes `sanitizeRoleModels, setInvestigationModelConfig`. +111/-20 lines.
- **`server/services/investigationQueue.js`** — modified Adds/changes `runRole, orderChainForRole`. +41/-10 lines.
- **`src/pages/admin/sections/AdminAISection.jsx`** — modified Adds/changes `setRoleModel`. +52/-0 lines.
- **`tests/unit/server-case-model-route.test.js`** — modified +1/-0 lines.
- **`tests/unit/server-investigation-model-config.test.js`** — modified +128/-13 lines.
- **`tests/unit/server-role-model-assignment.test.js`** — added +53/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 7; **+402/-46**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 4 file(s), tests 3 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: pin a model to each investigation agent. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1010 — live model health on the investigation models tab.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
