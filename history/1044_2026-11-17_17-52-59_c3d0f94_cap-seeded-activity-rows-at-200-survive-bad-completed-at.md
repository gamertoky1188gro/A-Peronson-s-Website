# Commit 1044 — c3d0f94
| Field | Value |
|-------|-------|
| **Commit Number** | 1044 |
| **Commit Hash** | c3d0f940ca00af2ef03d5c004ad7d434844503b1 |
| **Parent Hash** | 11f6ce21dc3a69e837b787ad219dfff1e3b93349 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 17:52:59 |
| **Files Changed** | 2 |
| **Additions** | 57 |
| **Deletions** | 5 |
| **Net Change** | +57/-5 |
| **Merge Commit** | No |

## Cap seeded activity rows at 200; survive bad completed_at

Cap seeded activity rows at 200; survive bad completed_at. (2 file(s) changed, +57/-5).

Original commit message: “fix(support): cap seeded activity rows at 200; survive bad completed_at”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `src/hooks/useSupportCase.js` | Modified | 7 | 5 | +7/-5 |
| `tests/unit/frontend-support-case.test.js` | Modified | 50 | 0 | +50/-0 |

### What changed per file

- **`src/hooks/useSupportCase.js`** — modified +7/-5 lines.
- **`tests/unit/frontend-support-case.test.js`** — modified +50/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+57/-5**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: cap seeded activity rows at 200; survive bad completed_at. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1043 — inline activity tree while the AI works.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
