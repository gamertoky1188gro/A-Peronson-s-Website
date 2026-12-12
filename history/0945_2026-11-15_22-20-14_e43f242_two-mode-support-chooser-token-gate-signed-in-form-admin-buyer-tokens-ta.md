# Commit 0945 — e43f242
| Field | Value |
|-------|-------|
| **Commit Number** | 0945 |
| **Commit Hash** | e43f2420c5cc3fae98a18b5e9fc3dc8863857f3a |
| **Parent Hash** | 95ae584ed38b5980545073ac3fa59edd17e352de |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 22:20:14 |
| **Files Changed** | 7 |
| **Additions** | 1387 |
| **Deletions** | 76 |
| **Net Change** | +1387/-76 |
| **Merge Commit** | No |

## Two-mode /support — chooser, token gate, signed-in form, admin Buyer Tokens tab

Two-mode /support — chooser, token gate, signed-in form, admin Buyer Tokens tab. (7 file(s) changed, +1387/-76).

Original commit message: “feat(support): two-mode /support — chooser, token gate, signed-in form, admin Buyer Tokens tab”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `src/App.jsx` | Modified | 1 | 8 | +1/-8 |
| `src/hooks/useSupportCase.js` | Modified | 72 | 20 | +72/-20 |
| `src/lib/caseRealtime.js` | Modified | 11 | 5 | +11/-5 |
| `src/pages/SupportReports.jsx` | Modified | 602 | 41 | +602/-41 |
| `src/pages/admin/sections/AdminAISection.jsx` | Modified | 530 | 1 | +530/-1 |
| `tests/unit/frontend-support-case.test.js` | Modified | 1 | 1 | ±0 |
| `tests/unit/frontend-support-chooser.test.js` | Added | 170 | 0 | +170/-0 |

### What changed per file

- **`src/App.jsx`** — modified +1/-8 lines.
- **`src/hooks/useSupportCase.js`** — modified Adds/changes `supportTokenHeaders, loadCaseAction, sendMessageAction`. +72/-20 lines.
- **`src/lib/caseRealtime.js`** — modified Adds/changes `subscribeToCase`. +11/-5 lines.
- **`src/pages/SupportReports.jsx`** — modified Adds/changes `supportThemes, PageBackground, SupportCasePanel`. +602/-41 lines.
- **`src/pages/admin/sections/AdminAISection.jsx`** — modified Adds/changes `formatTokenDate, fetchTokens, searchBuyers`. +530/-1 lines.
- **`tests/unit/frontend-support-case.test.js`** — modified +1/-1 lines.
- **`tests/unit/frontend-support-chooser.test.js`** — added Adds/changes `makeTestStore, renderSupport, IntersectionObserver`. +170/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 7; **+1387/-76**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 5 file(s), tests 2 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: two-mode /support — chooser, token gate, signed-in form, admin Buyer Tokens tab. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0944 — two-mode token routes — validate/me public, admin list/issue/revoke.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
