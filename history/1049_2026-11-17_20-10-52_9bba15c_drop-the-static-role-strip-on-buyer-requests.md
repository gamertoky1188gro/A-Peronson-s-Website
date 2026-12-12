# Commit 1049 — 9bba15c
| Field | Value |
|-------|-------|
| **Commit Number** | 1049 |
| **Commit Hash** | 9bba15c19fea2a9bf27c4820ae3f58a877373ca1 |
| **Parent Hash** | d6d6eb26d4147bf9793b3d3b918f6bc8c91bc829 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 20:10:52 |
| **Files Changed** | 2 |
| **Additions** | 1 |
| **Deletions** | 17 |
| **Net Change** | +1/-17 |
| **Merge Commit** | No |

## Drop the static role strip on /buyer-requests

Drop the static role strip on /buyer-requests. (2 file(s) changed, +1/-17).

Original commit message: “fix(buyer-requests): drop the static role strip on /buyer-requests”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `src/pages/BuyerRequestManagement.jsx` | Modified | 0 | 16 | +0/-16 |
| `tests/unit/frontend-jsx-bindings.test.js` | Modified | 1 | 1 | ±0 |

### What changed per file

- **`src/pages/BuyerRequestManagement.jsx`** — modified +0/-16 lines.
- **`tests/unit/frontend-jsx-bindings.test.js`** — modified +1/-1 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+1/-17**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: drop the static role strip on /buyer-requests. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1048 — prove the collapsed 'How this was investigated' state live.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
