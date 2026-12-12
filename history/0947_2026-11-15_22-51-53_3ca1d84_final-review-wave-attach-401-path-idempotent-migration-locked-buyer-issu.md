# Commit 0947 — 3ca1d84
| Field | Value |
|-------|-------|
| **Commit Number** | 0947 |
| **Commit Hash** | 3ca1d8482e7b2d4208c7d090ec4809203a219336 |
| **Parent Hash** | 1fff0c170f6833167b56ff00df1d2ab0e90fbe70 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 22:51:53 |
| **Files Changed** | 9 |
| **Additions** | 115 |
| **Deletions** | 28 |
| **Net Change** | +115/-28 |
| **Merge Commit** | No |

## Final-review wave — attach 401 path, idempotent migration, locked-buyer issue guard, expiry + /me label

Final-review wave — attach 401 path, idempotent migration, locked-buyer issue guard, expiry + /me label. (9 file(s) changed, +115/-28).

Original commit message: “fix(support): final-review wave — attach 401 path, idempotent migration, locked-buyer issue guard, expiry + /me label”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `docs/rollout/2026-11-15-support-two-mode-migration.md` | Added | 54 | 0 | +54/-0 |
| `prisma/migrations/20261115170000_add_support_access_tokens/migration.sql` | Modified | 12 | 6 | +12/-6 |
| `server/controllers/adminSupportTokenController.js` | Modified | 3 | 0 | +3/-0 |
| `server/controllers/supportTokenController.js` | Modified | 1 | 1 | ±0 |
| `server/middleware/supportToken.js` | Modified | 1 | 0 | +1/-0 |
| `server/services/supportTokenService.js` | Modified | 6 | 1 | +6/-1 |
| `src/hooks/useSupportCase.js` | Modified | 3 | 1 | +3/-1 |
| `src/pages/SupportReports.jsx` | Modified | 24 | 19 | +24/-19 |
| `tests/unit/server-support-token.test.js` | Modified | 11 | 0 | +11/-0 |

### What changed per file

- **`docs/rollout/2026-11-15-support-two-mode-migration.md`** — added +54/-0 lines.
- **`prisma/migrations/20261115170000_add_support_access_tokens/migration.sql`** — modified +12/-6 lines.
- **`server/controllers/adminSupportTokenController.js`** — modified +3/-0 lines.
- **`server/controllers/supportTokenController.js`** — modified +1/-1 lines.
- **`server/middleware/supportToken.js`** — modified +1/-0 lines.
- **`server/services/supportTokenService.js`** — modified +6/-1 lines.
- **`src/hooks/useSupportCase.js`** — modified +3/-1 lines.
- **`src/pages/SupportReports.jsx`** — modified +24/-19 lines.
- **`tests/unit/server-support-token.test.js`** — modified +11/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 9; **+115/-28**.
- **Areas touched:** docs/history 1 file(s), src/server/shared 6 file(s), tests 1 file(s), config/CI 0 file(s), other 1 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: final-review wave — attach 401 path, idempotent migration, locked-buyer issue guard, expiry + /me label. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 0946 — don't clear the session JWT on support-token 401s.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
