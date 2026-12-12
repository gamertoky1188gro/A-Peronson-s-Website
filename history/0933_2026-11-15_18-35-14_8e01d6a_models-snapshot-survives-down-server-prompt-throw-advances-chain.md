# Commit 0933 — 8e01d6a
| Field | Value |
|-------|-------|
| **Commit Number** | 0933 |
| **Commit Hash** | 8e01d6ace5aa867704d6b99c73cdb344aa22bada |
| **Parent Hash** | c26fdb8905c893a9a2579d21a0905402d477d9ff |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 18:35:14 |
| **Files Changed** | 2 |
| **Additions** | 41 |
| **Deletions** | 3 |
| **Net Change** | +41/-3 |
| **Merge Commit** | No |

## Models snapshot survives down server; prompt throw advances chain

Models snapshot survives down server; prompt throw advances chain. (2 file(s) changed, +41/-3).

Original commit message: “fix(assistant): models snapshot survives down server; prompt throw advances chain”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/opencodeModelService.js` | Modified | 22 | 3 | +22/-3 |
| `tests/unit/server-opencode-model-service.test.js` | Modified | 19 | 0 | +19/-0 |

### What changed per file

- **`server/services/opencodeModelService.js`** — modified +22/-3 lines.
- **`tests/unit/server-opencode-model-service.test.js`** — modified +19/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+41/-3**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: models snapshot survives down server; prompt throw advances chain. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0932 — candidate session.create failure advances the fallback chain.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
