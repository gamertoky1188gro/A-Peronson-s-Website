# Commit 1037 — 5726149
| Field | Value |
|-------|-------|
| **Commit Number** | 1037 |
| **Commit Hash** | 5726149c2cf90e82b5775e416ed356317b3d8fc3 |
| **Parent Hash** | b16ac52d5256e2858178a0c7e7f4d30a2e019bef |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 15:54:01 |
| **Files Changed** | 3 |
| **Additions** | 106 |
| **Deletions** | 7 |
| **Net Change** | +106/-7 |
| **Merge Commit** | No |

## Close TITLE-marker coverage gaps and disarm marker on later turns

Close TITLE-marker coverage gaps and disarm marker on later turns. (3 file(s) changed, +106/-7).

Original commit message: “fix(support): close TITLE-marker coverage gaps and disarm marker on later turns”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/caseConversationService.js` | Modified | 23 | 6 | +23/-6 |
| `tests/integration/support-case-api.test.js` | Modified | 39 | 0 | +39/-0 |
| `tests/unit/caseConversation-title.test.js` | Modified | 44 | 1 | +44/-1 |

### What changed per file

- **`server/services/caseConversationService.js`** — modified +23/-6 lines.
- **`tests/integration/support-case-api.test.js`** — modified +39/-0 lines.
- **`tests/unit/caseConversation-title.test.js`** — modified +44/-1 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+106/-7**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 2 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: close TITLE-marker coverage gaps and disarm marker on later turns. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1036 — persist the case title on the first client message.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
