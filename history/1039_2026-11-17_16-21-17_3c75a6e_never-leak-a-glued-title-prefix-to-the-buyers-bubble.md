# Commit 1039 — 3c75a6e
| Field | Value |
|-------|-------|
| **Commit Number** | 1039 |
| **Commit Hash** | 3c75a6ed51e4968e0d8a681a917a67ffbc475dd3 |
| **Parent Hash** | 0898a0ce27bbb2ed36032aeaac50558412edc07c |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 16:21:17 |
| **Files Changed** | 2 |
| **Additions** | 46 |
| **Deletions** | 3 |
| **Net Change** | +46/-3 |
| **Merge Commit** | No |

## Never leak a glued TITLE: prefix to the buyer's bubble

Never leak a glued TITLE: prefix to the buyer's bubble. (2 file(s) changed, +46/-3).

Original commit message: “fix(support): never leak a glued TITLE: prefix to the buyer's bubble”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/caseConversationService.js` | Modified | 9 | 3 | +9/-3 |
| `tests/unit/caseConversation-title.test.js` | Modified | 37 | 0 | +37/-0 |

### What changed per file

- **`server/services/caseConversationService.js`** — modified +9/-3 lines.
- **`tests/unit/caseConversation-title.test.js`** — modified +37/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+46/-3**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: never leak a glued TITLE: prefix to the buyer's bubble. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1038 — merge the case title from the messages response.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
