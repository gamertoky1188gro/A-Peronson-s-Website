# Commit 1002 — b325fc2
| Field | Value |
|-------|-------|
| **Commit Number** | 1002 |
| **Commit Hash** | b325fc26cd1aaba24303d339579524fd2b7ece54 |
| **Parent Hash** | b30591d276eed91ac254bc105c833e1cf4a9947b |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 17:45:58 |
| **Files Changed** | 410 |
| **Additions** | 3538 |
| **Deletions** | 3464 |
| **Net Change** | +3538/-3464 |
| **Merge Commit** | No |

## Rebuild bundle for AI Support rename + investigation-models consolidation

Rebuild bundle for AI Support rename + investigation-models consolidation. (410 file(s) changed, +3538/-3464). Predominantly a generated `dist/` bundle rebuild.

Original commit message: “chore(dist): rebuild bundle for AI Support rename + investigation-models consolidation”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `dist/android-chrome-192x192.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/android-chrome-512x512.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/apple-touch-icon.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/assets/` (392 file(s)) | Grouped | 3517 | 3431 | +3517/-3431 |
| `dist/brand/` (6 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon-16x16.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon-32x32.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon-96x96.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon.ico` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon.svg` (1 file(s)) | Grouped | 1 | 25 | +1/-25 |
| `dist/index.html` (1 file(s)) | Grouped | 18 | 6 | +18/-6 |
| `dist/mstile-150x150.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/sw.js` (1 file(s)) | Grouped | 1 | 1 | +1/-1 |
| `dist/sw.js.map` (1 file(s)) | Grouped | 1 | 1 | +1/-1 |
| *(all 410 files; full list via `git show --stat b325fc2`)* | — | — | — | — |

### What changed per file

- Grouped by directory above (410 files); see `git show --stat b325fc2` for the full per-file list.

## Detailed Diff Analysis

- **Files changed:** 410; **+3538/-3464**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 0 file(s), tests 0 file(s), config/CI 0 file(s), dist 410 file(s).

## Why This Change Was Needed

Repository maintenance: rebuild bundle for AI Support rename + investigation-models consolidation. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Neutral (generated output). Maintenance commit; value depends on whether it removes friction (cleanup, rebuilds, version bumps) without hiding substantive changes.

## Impact Analysis

`dist/` bundle regenerated.

## Relationship to Surrounding Commits

- **Follows:** 1001 — aI Support sidebar rename, Investigation Models as the single model surface, 429-friendly rate budgets.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: 34.
- Binary files: 14 entries reported as `-` line counts by git.
- Build output (`dist/`) files: 410.
