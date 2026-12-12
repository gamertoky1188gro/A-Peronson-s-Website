# Commit 0936 — f4314ab
| Field | Value |
|-------|-------|
| **Commit Number** | 0936 |
| **Commit Hash** | f4314ab972f0cc917db583061e2d53ae4052df99 |
| **Parent Hash** | 69af2710c6aed274221ada6f952f21f6dd3e2bc3 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 18:59:08 |
| **Files Changed** | 4 |
| **Additions** | 83 |
| **Deletions** | 0 |
| **Net Change** | +83/-0 |
| **Merge Commit** | No |

## Assistant model list + switch endpoints

Assistant model list + switch endpoints. (4 file(s) changed, +83/-0).

Original commit message: “feat(admin): assistant model list + switch endpoints”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/assistantController.js` | Modified | 33 | 0 | +33/-0 |
| `server/routes/assistantRoutes.js` | Modified | 5 | 0 | +5/-0 |
| `server/services/assistantService.js` | Modified | 13 | 0 | +13/-0 |
| `tests/unit/server-admin-models-route.test.js` | Added | 32 | 0 | +32/-0 |

### What changed per file

- **`server/controllers/assistantController.js`** — modified Adds/changes `getAssistantModelsHandler, putAssistantModelsHandler`. +33/-0 lines.
- **`server/routes/assistantRoutes.js`** — modified +5/-0 lines.
- **`server/services/assistantService.js`** — modified Adds/changes `getRunningOpencodeClient`. +13/-0 lines.
- **`tests/unit/server-admin-models-route.test.js`** — added Adds/changes `buildApp`. +32/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 4; **+83/-0**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 3 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: assistant model list + switch endpoints. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0935 — do not report metadata.model for failed opencode attempts.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
