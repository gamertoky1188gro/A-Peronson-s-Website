# Commit 1077 — d52b446
| Field | Value |
|-------|-------|
| **Commit Number** | 1077 |
| **Commit Hash** | d52b44687ad60c740b15d9b4f6018d579fe6cd83 |
| **Parent Hash** | bef9ac4eb994248d08b02e1a489d1309e10e4135 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-23 23:52:40 |
| **Files Changed** | 1 |
| **Additions** | 13 |
| **Deletions** | 0 |
| **Net Change** | +13/-0 |
| **Merge Commit** | No |

## Log 500 errors in handleControllerError instead of swallowing them

Log 500 errors in handleControllerError instead of swallowing them. (1 file(s) changed, +13/-0).

Original commit message: “fix(utils): log 500 errors in handleControllerError instead of swallowing them”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/utils/permissions.js` | Modified | 13 | 0 | +13/-0 |

### What changed per file

- **`server/utils/permissions.js`** — modified +13/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 1; **+13/-0**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 0 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: log 500 errors in handleControllerError instead of swallowing them. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas.

## Relationship to Surrounding Commits

- **Follows:** 1076 — summary card and report survive page reload.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
