# Commit 0946 — 1fff0c1
| Field | Value |
|-------|-------|
| **Commit Number** | 0946 |
| **Commit Hash** | 1fff0c170f6833167b56ff00df1d2ab0e90fbe70 |
| **Parent Hash** | e43f2420c5cc3fae98a18b5e9fc3dc8863857f3a |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 22:27:48 |
| **Files Changed** | 4 |
| **Additions** | 38 |
| **Deletions** | 2 |
| **Net Change** | +38/-2 |
| **Merge Commit** | No |

## Don't clear the session JWT on support-token 401s

Don't clear the session JWT on support-token 401s. (4 file(s) changed, +38/-2).

Original commit message: “fix(support): don't clear the session JWT on support-token 401s”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `src/hooks/useSupportCase.js` | Modified | 4 | 0 | +4/-0 |
| `src/lib/auth.js` | Modified | 7 | 2 | +7/-2 |
| `src/pages/SupportReports.jsx` | Modified | 2 | 0 | +2/-0 |
| `tests/unit/frontend-auth-session.test.js` | Modified | 25 | 0 | +25/-0 |

### What changed per file

- **`src/hooks/useSupportCase.js`** — modified +4/-0 lines.
- **`src/lib/auth.js`** — modified +7/-2 lines.
- **`src/pages/SupportReports.jsx`** — modified +2/-0 lines.
- **`tests/unit/frontend-auth-session.test.js`** — modified +25/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 4; **+38/-2**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 3 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: don't clear the session JWT on support-token 401s. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0945 — two-mode /support — chooser, token gate, signed-in form, admin Buyer Tokens tab.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
