# Commit 1074 — b25fca6
| Field | Value |
|-------|-------|
| **Commit Number** | 1074 |
| **Commit Hash** | b25fca631497c05765361795a9870e173e5dcc3a |
| **Parent Hash** | 944dd1729c66c9bf775f32c8ca023dc9089dce1a |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-22 20:21:58 |
| **Files Changed** | 6 |
| **Additions** | 10153 |
| **Deletions** | 0 |
| **Net Change** | +10153/-0 |
| **Merge Commit** | No |

## Add live OpenCode Model Explorer to the investigator

Add live OpenCode Model Explorer to the investigator. (6 file(s) changed, +10153/-0).

Original commit message: “feat(support): add live OpenCode Model Explorer to the investigator”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `docs/external/opencode-all-build.md` | Added | 9617 | 0 | +9617/-0 |
| `server/controllers/supportController.js` | Modified | 46 | 0 | +46/-0 |
| `server/routes/supportRoutes.js` | Modified | 3 | 0 | +3/-0 |
| `src/components/support/ModelExplorer.jsx` | Added | 405 | 0 | +405/-0 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 16 | 0 | +16/-0 |
| `tests/unit/server-support-opencode-models.test.js` | Added | 66 | 0 | +66/-0 |

### What changed per file

- **`docs/external/opencode-all-build.md`** — added Adds/changes `Plugin, for, handleForm`. +9617/-0 lines.
- **`server/controllers/supportController.js`** — modified Adds/changes `resetModelCatalogCache, opencodeModelsHandler`. +46/-0 lines.
- **`server/routes/supportRoutes.js`** — modified +3/-0 lines.
- **`src/components/support/ModelExplorer.jsx`** — added Adds/changes `badges, JsonTree, ModelCard`. +405/-0 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified +16/-0 lines.
- **`tests/unit/server-support-opencode-models.test.js`** — added Adds/changes `resMock`. +66/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 6; **+10153/-0**.
- **Areas touched:** docs/history 1 file(s), src/server/shared 4 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: add live OpenCode Model Explorer to the investigator. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 1073 — close audit gaps in one-problem workflow and delivery.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
