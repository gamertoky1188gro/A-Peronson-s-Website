# Commit 1029 — b7747d3
| Field | Value |
|-------|-------|
| **Commit Number** | 1029 |
| **Commit Hash** | b7747d3bdaddff344b98c35365b909a998b46407 |
| **Parent Hash** | f2c083d1d324cfe4a67e0cd28a8fc7630005ee7f |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 01:25:36 |
| **Files Changed** | 3 |
| **Additions** | 26 |
| **Deletions** | 14 |
| **Net Change** | +26/-14 |
| **Merge Commit** | No |

## Viewport-lock /support routes; honest 429; 6req/10s verify cap

Viewport-lock /support routes; honest 429; 6req/10s verify cap. (3 file(s) changed, +26/-14).

Original commit message: “fix(support): viewport-lock /support routes; honest 429; 6req/10s verify cap”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/routes/supportTokenRoutes.js` | Modified | 8 | 2 | +8/-2 |
| `src/App.jsx` | Modified | 8 | 10 | +8/-10 |
| `src/pages/support/SupportLanding.jsx` | Modified | 10 | 2 | +10/-2 |

### What changed per file

- **`server/routes/supportTokenRoutes.js`** — modified +8/-2 lines.
- **`src/App.jsx`** — modified +8/-10 lines.
- **`src/pages/support/SupportLanding.jsx`** — modified +10/-2 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+26/-14**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 3 file(s), tests 0 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: viewport-lock /support routes; honest 429; 6req/10s verify cap. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas.

## Relationship to Surrounding Commits

- **Follows:** 1028 — vite watch ignores the test-report/dist/log trees.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
