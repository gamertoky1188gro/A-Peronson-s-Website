# Commit 0956 — a2c895d
| Field | Value |
|-------|-------|
| **Commit Number** | 0956 |
| **Commit Hash** | a2c895d20b9042c10e9b1d56e33e997472505944 |
| **Parent Hash** | 7c6f2d834f913b05715aae2cd74390147e1b526f |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 23:59:00 |
| **Files Changed** | 9 |
| **Additions** | 438 |
| **Deletions** | 0 |
| **Net Change** | +438/-0 |
| **Merge Commit** | No |

## Case model_id column + buyer/admin model routes

Case model_id column + buyer/admin model routes. (9 file(s) changed, +438/-0).

Original commit message: “feat(support): case model_id column + buyer/admin model routes”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `prisma/migrations/20261116000000_add_case_model_id/migration.sql` | Added | 1 | 0 | +1/-0 |
| `prisma/schema.prisma` | Modified | 1 | 0 | +1/-0 |
| `server/controllers/adminSupportModelController.js` | Added | 54 | 0 | +54/-0 |
| `server/controllers/caseModelController.js` | Added | 80 | 0 | +80/-0 |
| `server/routes/adminSupportModelRoutes.js` | Added | 9 | 0 | +9/-0 |
| `server/routes/caseRoutes.js` | Modified | 5 | 0 | +5/-0 |
| `server/server.js` | Modified | 2 | 0 | +2/-0 |
| `server/services/caseService.js` | Modified | 16 | 0 | +16/-0 |
| `tests/unit/server-case-model-route.test.js` | Added | 270 | 0 | +270/-0 |

### What changed per file

- **`prisma/migrations/20261116000000_add_case_model_id/migration.sql`** — added +1/-0 lines.
- **`prisma/schema.prisma`** — modified +1/-0 lines.
- **`server/controllers/adminSupportModelController.js`** — added Adds/changes `shape, getAdminSupportModels, putAdminSupportModels`. +54/-0 lines.
- **`server/controllers/caseModelController.js`** — added Adds/changes `effectiveModelId, loadCase, readCaseId`. +80/-0 lines.
- **`server/routes/adminSupportModelRoutes.js`** — added Adds/changes `router`. +9/-0 lines.
- **`server/routes/caseRoutes.js`** — modified +5/-0 lines.
- **`server/server.js`** — modified +2/-0 lines.
- **`server/services/caseService.js`** — modified Adds/changes `setCaseModel`. +16/-0 lines.
- **`tests/unit/server-case-model-route.test.js`** — added Adds/changes `buildApp, seedCase`. +270/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 9; **+438/-0**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 6 file(s), tests 1 file(s), config/CI 0 file(s), other 2 file(s).

## Why This Change Was Needed

New functionality for users/developers: case model_id column + buyer/admin model routes. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0955 — investigation queue honors case model pick with allowlist + backstop order.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
