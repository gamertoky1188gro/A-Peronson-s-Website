# Commit 1023 — c7bc37e
| Field | Value |
|-------|-------|
| **Commit Number** | 1023 |
| **Commit Hash** | c7bc37e99174f9efd49fdc45362a0fba79d24beb |
| **Parent Hash** | 31666c233ee3a5d1aa70fad70a380f663e2c1e6c |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 21:49:48 |
| **Files Changed** | 3 |
| **Additions** | 37 |
| **Deletions** | 5 |
| **Net Change** | +37/-5 |
| **Merge Commit** | No |

## Relative Vite base broke every local deep link

Relative Vite base broke every local deep link. (3 file(s) changed, +37/-5).

Original commit message: “fix(build): relative Vite base broke every local deep link”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `docs/plans/2026-11-16-support-portal-todos.md` | Modified | 2 | 2 | ±0 |
| `docs/rollout/2026-11-15-support-two-mode-migration.md` | Modified | 28 | 0 | +28/-0 |
| `vite.config.js` | Modified | 7 | 3 | +7/-3 |

### What changed per file

- **`docs/plans/2026-11-16-support-portal-todos.md`** — modified +2/-2 lines.
- **`docs/rollout/2026-11-15-support-two-mode-migration.md`** — modified +28/-0 lines.
- **`vite.config.js`** — modified +7/-3 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+37/-5**.
- **Areas touched:** docs/history 2 file(s), src/server/shared 0 file(s), tests 0 file(s), config/CI 1 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: relative Vite base broke every local deep link. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Build/deployment/CI configuration affected — verify the pipeline still passes. Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 1022 — footer hidden on /support routes; dist/ untracked (H.2).

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
