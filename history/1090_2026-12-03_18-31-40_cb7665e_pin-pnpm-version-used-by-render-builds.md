# Commit 1090 — cb7665e
| Field | Value |
|-------|-------|
| **Commit Number** | 1090 |
| **Commit Hash** | cb7665e2bec056e57d64e450dfe51aa96e6f9ed8 |
| **Parent Hash** | df1eb64ed53d46abd65b10ad5326fc2cfc2dbe01 |
| **Author** | Tokyi |
| **Date/Time** | 2026-12-03 18:31:40 |
| **Files Changed** | 1 |
| **Additions** | 1 |
| **Deletions** | 0 |
| **Net Change** | +1/-0 |
| **Merge Commit** | No |

## Pin pnpm version used by Render builds

Pin pnpm version used by Render builds. (1 file(s) changed, +1/-0).

Original commit message: “fix(lockfile): pin pnpm version used by Render builds”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `package.json` | Modified | 1 | 0 | +1/-0 |

### What changed per file

- **`package.json`** — modified +1/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 1; **+1/-0**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 0 file(s), tests 0 file(s), config/CI 1 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: pin pnpm version used by Render builds. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Build/deployment/CI configuration affected — verify the pipeline still passes.

## Relationship to Surrounding Commits

- **Follows:** 1089 — sync pnpm-lock.yaml with package.json.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
