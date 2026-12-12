# Commit 0952 — 8292220
| Field | Value |
|-------|-------|
| **Commit Number** | 0952 |
| **Commit Hash** | 82922205db5a0ebed1270f232512c1398019a706 |
| **Parent Hash** | 580d0856eae4a0e34d9b9b45f263844c012b277f |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 23:27:17 |
| **Files Changed** | 2 |
| **Additions** | 155 |
| **Deletions** | 0 |
| **Net Change** | +155/-0 |
| **Merge Commit** | No |

## Persist investigation model config with audit (AdminBranding + history)

Persist investigation model config with audit (AdminBranding + history). (2 file(s) changed, +155/-0).

Original commit message: “feat(support): persist investigation model config with audit (AdminBranding + history)”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/investigation/investigationModelConfigService.js` | Added | 109 | 0 | +109/-0 |
| `tests/unit/server-investigation-model-config.test.js` | Added | 46 | 0 | +46/-0 |

### What changed per file

- **`server/services/investigation/investigationModelConfigService.js`** — added Adds/changes `readRows, getInvestigationModelConfig, setInvestigationModelConfig`. +109/-0 lines.
- **`tests/unit/server-investigation-model-config.test.js`** — added +46/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+155/-0**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: persist investigation model config with audit (AdminBranding + history). (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0951 — dynamic free-model catalog for the support portal.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
