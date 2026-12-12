# Commit 1021 — 1dc2eab
| Field | Value |
|-------|-------|
| **Commit Number** | 1021 |
| **Commit Hash** | 1dc2eabb32b0f58f54dd81b75ae033a154b677b9 |
| **Parent Hash** | 0a853ad838c58b10e2ea3efe32621cf7639f9057 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 21:25:08 |
| **Files Changed** | 284 |
| **Additions** | 0 |
| **Deletions** | 68924 |
| **Net Change** | +0/-68924 |
| **Merge Commit** | No |

## Hide the global light footer on /support routes

Hide the global light footer on /support routes. (284 file(s) changed, +0/-68924). Predominantly a generated `dist/` bundle rebuild.

Original commit message: “fix(support): hide the global light footer on /support routes”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `dist/android-chrome-192x192.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/android-chrome-512x512.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/apple-touch-icon.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/assets/` (257 file(s)) | Grouped | 0 | 67881 | +0/-67881 |
| `dist/brand/` (6 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon-16x16.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon-32x32.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon-96x96.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon.ico` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/favicon.svg` (1 file(s)) | Grouped | 0 | 1 | +0/-1 |
| `dist/fonts/` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/google62726f5b07b510e8.html` (1 file(s)) | Grouped | 0 | 1 | +0/-1 |
| `dist/index.html` (1 file(s)) | Grouped | 0 | 361 | +0/-361 |
| `dist/manifest.json` (1 file(s)) | Grouped | 0 | 167 | +0/-167 |
| `dist/mstile-150x150.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/og-image.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/pages.xml` (1 file(s)) | Grouped | 0 | 51 | +0/-51 |
| `dist/robots.txt` (1 file(s)) | Grouped | 0 | 453 | +0/-453 |
| `dist/screenshot-narrow.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/screenshot-wide.png` (1 file(s)) | Grouped | 0 | 0 | +0/-0 |
| `dist/sitemap.xml` (1 file(s)) | Grouped | 0 | 7 | +0/-7 |
| `dist/sw.js` (1 file(s)) | Grouped | 0 | 1 | +0/-1 |
| `dist/sw.js.map` (1 file(s)) | Grouped | 0 | 1 | +0/-1 |
| *(all 284 files; full list via `git show --stat 1dc2eab`)* | — | — | — | — |

### What changed per file

- Grouped by directory above (284 files); see `git show --stat 1dc2eab` for the full per-file list.

## Detailed Diff Analysis

- **Files changed:** 284; **+0/-68924**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 0 file(s), tests 0 file(s), config/CI 0 file(s), dist 284 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: hide the global light footer on /support routes. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Neutral (generated output). Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

`dist/` bundle regenerated.

## Relationship to Surrounding Commits

- **Follows:** 1020 — wCAG AA contrast and input focus visibility.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: 18 entries reported as `-` line counts by git.
- Build output (`dist/`) files: 284.
