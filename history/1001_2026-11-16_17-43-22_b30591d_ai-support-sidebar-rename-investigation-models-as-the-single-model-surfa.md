# Commit 1001 — b30591d
| Field | Value |
|-------|-------|
| **Commit Number** | 1001 |
| **Commit Hash** | b30591d276eed91ac254bc105c833e1cf4a9947b |
| **Parent Hash** | c353eb33bd60bd61b5530b1119bef194ad901393 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 17:43:22 |
| **Files Changed** | 1 |
| **Additions** | 187 |
| **Deletions** | 364 |
| **Net Change** | +187/-364 |
| **Merge Commit** | No |

## AI Support sidebar rename, Investigation Models as the single model surface, 429-friendly rate budgets

AI Support sidebar rename, Investigation Models as the single model surface, 429-friendly rate budgets. (1 file(s) changed, +187/-364).

Original commit message: “fix(admin): AI Support sidebar rename, Investigation Models as the single model surface, 429-friendly rate budgets”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `src/pages/admin/sections/AdminAISection.jsx` | Modified | 187 | 364 | +187/-364 |

### What changed per file

- **`src/pages/admin/sections/AdminAISection.jsx`** — modified +187/-364 lines.

## Detailed Diff Analysis

- **Files changed:** 1; **+187/-364**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 0 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: aI Support sidebar rename, Investigation Models as the single model surface, 429-friendly rate budgets. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas.

## Relationship to Surrounding Commits

- **Follows:** 1000 — aI Support sidebar entry; widen admin/general rate budgets.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
