# Commit 1016 — 42386b2
| Field | Value |
|-------|-------|
| **Commit Number** | 1016 |
| **Commit Hash** | 42386b29bb128ca27d57c2471964f99009576cef |
| **Parent Hash** | 7f0264cbdb2a41a937d8200c99013001e186a325 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 20:30:44 |
| **Files Changed** | 3 |
| **Additions** | 82 |
| **Deletions** | 23 |
| **Net Change** | +82/-23 |
| **Merge Commit** | No |

## The crash logger must never prune the file it is writing

The crash logger must never prune the file it is writing. (3 file(s) changed, +82/-23).

Original commit message: “fix(crash): the crash logger must never prune the file it is writing”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `AGENTS.md` | Modified | 10 | 0 | +10/-0 |
| `server/utils/crashReporter.js` | Modified | 32 | 11 | +32/-11 |
| `tests/unit/server-auth-hardening.test.js` | Modified | 40 | 12 | +40/-12 |

### What changed per file

- **`AGENTS.md`** — modified +10/-0 lines.
- **`server/utils/crashReporter.js`** — modified Adds/changes `pruneOldFiles`. +32/-11 lines.
- **`tests/unit/server-auth-hardening.test.js`** — modified +40/-12 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+82/-23**.
- **Areas touched:** docs/history 1 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: the crash logger must never prune the file it is writing. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 1015 — phase D shipped, canary runbook, honest todo state.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
