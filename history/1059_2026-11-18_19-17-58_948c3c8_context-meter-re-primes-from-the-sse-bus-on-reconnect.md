# Commit 1059 — 948c3c8
| Field | Value |
|-------|-------|
| **Commit Number** | 1059 |
| **Commit Hash** | 948c3c85d174d7c29e29babba06c39a839bdf7fc |
| **Parent Hash** | 968827236d9f59ec86377583b5bfc875f9b58369 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-18 19:17:58 |
| **Files Changed** | 3 |
| **Additions** | 62 |
| **Deletions** | 0 |
| **Net Change** | +62/-0 |
| **Merge Commit** | No |

## Context meter re-primes from the SSE bus on reconnect

Context meter re-primes from the SSE bus on reconnect. (3 file(s) changed, +62/-0).

Original commit message: “fix(support): context meter re-primes from the SSE bus on reconnect”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/caseController.js` | Modified | 10 | 0 | +10/-0 |
| `server/realtime/realtimeBus.js` | Modified | 29 | 0 | +29/-0 |
| `tests/integration/support-case-api.test.js` | Modified | 23 | 0 | +23/-0 |

### What changed per file

- **`server/controllers/caseController.js`** — modified +10/-0 lines.
- **`server/realtime/realtimeBus.js`** — modified Adds/changes `stashCaseUsage, lastCaseUsage`. +29/-0 lines.
- **`tests/integration/support-case-api.test.js`** — modified +23/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+62/-0**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 2 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: context meter re-primes from the SSE bus on reconnect. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1058 — add §34 — AI reply triple-escaped, intake newlines flattened, meter freeze.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
