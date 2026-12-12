# Commit 1047 — db27126
| Field | Value |
|-------|-------|
| **Commit Number** | 1047 |
| **Commit Hash** | db27126396335bffff9420c32deb73ce588b0dbf |
| **Parent Hash** | 11a165db52fe2edc4cd8091b482fc80093df23e1 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 18:43:53 |
| **Files Changed** | 7 |
| **Additions** | 183 |
| **Deletions** | 38 |
| **Net Change** | +183/-38 |
| **Merge Commit** | No |

## Close final-review findings — marker line≥2 strip, collapse-by-default, seed merge, tool_log projection scrub

Close final-review findings — marker line≥2 strip, collapse-by-default, seed merge, tool_log projection scrub. (7 file(s) changed, +183/-38).

Original commit message: “fix(support): close final-review findings — marker line≥2 strip, collapse-by-default, seed merge, tool_log projection scrub”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/caseController.js` | Modified | 32 | 2 | +32/-2 |
| `server/services/caseConversationService.js` | Modified | 38 | 9 | +38/-9 |
| `src/components/support/ActivityTree.jsx` | Modified | 10 | 5 | +10/-5 |
| `src/hooks/useSupportCase.js` | Modified | 20 | 12 | +20/-12 |
| `tests/unit/caseConversation-title.test.js` | Modified | 20 | 3 | +20/-3 |
| `tests/unit/frontend-support-activity-tree.test.js` | Modified | 15 | 3 | +15/-3 |
| `tests/unit/frontend-support-case.test.js` | Modified | 48 | 4 | +48/-4 |

### What changed per file

- **`server/controllers/caseController.js`** — modified +32/-2 lines.
- **`server/services/caseConversationService.js`** — modified Adds/changes `scrubTitleMarkers`. +38/-9 lines.
- **`src/components/support/ActivityTree.jsx`** — modified Adds/changes `orderOf`. +10/-5 lines.
- **`src/hooks/useSupportCase.js`** — modified Adds/changes `mergeActivity`. +20/-12 lines.
- **`tests/unit/caseConversation-title.test.js`** — modified +20/-3 lines.
- **`tests/unit/frontend-support-activity-tree.test.js`** — modified +15/-3 lines.
- **`tests/unit/frontend-support-case.test.js`** — modified +48/-4 lines.

## Detailed Diff Analysis

- **Files changed:** 7; **+183/-38**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 4 file(s), tests 3 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: close final-review findings — marker line≥2 strip, collapse-by-default, seed merge, tool_log projection scrub. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1046 — record the live run's research wedge for the collapsed-state limit.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
