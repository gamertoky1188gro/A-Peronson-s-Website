# Commit 1036 — b16ac52
| Field | Value |
|-------|-------|
| **Commit Number** | 1036 |
| **Commit Hash** | b16ac52d5256e2858178a0c7e7f4d30a2e019bef |
| **Parent Hash** | 7023b3332c45110754c8a9813e3fd773919e904f |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 15:43:18 |
| **Files Changed** | 3 |
| **Additions** | 113 |
| **Deletions** | 40 |
| **Net Change** | +113/-40 |
| **Merge Commit** | No |

## Persist the case title on the first client message

Persist the case title on the first client message. (3 file(s) changed, +113/-40).

Original commit message: “feat(support): persist the case title on the first client message”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/caseController.js` | Modified | 34 | 3 | +34/-3 |
| `server/services/caseService.js` | Modified | 16 | 0 | +16/-0 |
| `tests/integration/support-case-api.test.js` | Modified | 63 | 37 | +63/-37 |

### What changed per file

- **`server/controllers/caseController.js`** — modified +34/-3 lines.
- **`server/services/caseService.js`** — modified Adds/changes `setCaseSubject`. +16/-0 lines.
- **`tests/integration/support-case-api.test.js`** — modified +63/-37 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+113/-40**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 2 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: persist the case title on the first client message. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1035 — cap fallback title at 48 chars at a word boundary; harden title hygiene.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
