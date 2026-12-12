# Commit 1022 — 31666c2
| Field | Value |
|-------|-------|
| **Commit Number** | 1022 |
| **Commit Hash** | 31666c233ee3a5d1aa70fad70a380f663e2c1e6c |
| **Parent Hash** | 1dc2eabb32b0f58f54dd81b75ae033a154b677b9 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 21:28:37 |
| **Files Changed** | 2 |
| **Additions** | 9 |
| **Deletions** | 1 |
| **Net Change** | +9/-1 |
| **Merge Commit** | No |

## Footer hidden on /support routes; dist/ untracked (H.2)

Footer hidden on /support routes; dist/ untracked (H.2). (2 file(s) changed, +9/-1).

Original commit message: “fix(support): footer hidden on /support routes; dist/ untracked (H.2)”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.gitignore` | Modified | 5 | 0 | +5/-0 |
| `src/App.jsx` | Modified | 4 | 1 | +4/-1 |

### What changed per file

- **`.gitignore`** — modified +5/-0 lines.
- **`src/App.jsx`** — modified +4/-1 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+9/-1**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 0 file(s), config/CI 1 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: footer hidden on /support routes; dist/ untracked (H.2). (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Build/deployment/CI configuration affected — verify the pipeline still passes.

## Relationship to Surrounding Commits

- **Follows:** 1021 — hide the global light footer on /support routes.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
