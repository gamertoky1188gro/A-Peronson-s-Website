# Commit 0951 — 580d085
| Field | Value |
|-------|-------|
| **Commit Number** | 0951 |
| **Commit Hash** | 580d0856eae4a0e34d9b9b45f263844c012b277f |
| **Parent Hash** | d3c9c4a11cf9417302c2592aea0b610e48714d54 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 23:22:02 |
| **Files Changed** | 2 |
| **Additions** | 99 |
| **Deletions** | 0 |
| **Net Change** | +99/-0 |
| **Merge Commit** | No |

## Dynamic free-model catalog for the support portal

Dynamic free-model catalog for the support portal. (2 file(s) changed, +99/-0).

Original commit message: “feat(support): dynamic free-model catalog for the support portal”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/investigation/modelCatalog.js` | Added | 64 | 0 | +64/-0 |
| `tests/unit/server-model-catalog.test.js` | Added | 35 | 0 | +35/-0 |

### What changed per file

- **`server/services/investigation/modelCatalog.js`** — added Adds/changes `__resetModelCatalogForTests, normalizeEntry, getOpenCodeFreeModels`. +64/-0 lines.
- **`tests/unit/server-model-catalog.test.js`** — added +35/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+99/-0**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: dynamic free-model catalog for the support portal. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0950 — support model catalog + buyer choice (Phase 2).

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
