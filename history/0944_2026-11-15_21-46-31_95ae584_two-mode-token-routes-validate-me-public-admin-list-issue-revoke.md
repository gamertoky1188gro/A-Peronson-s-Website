# Commit 0944 — 95ae584
| Field | Value |
|-------|-------|
| **Commit Number** | 0944 |
| **Commit Hash** | 95ae584ed38b5980545073ac3fa59edd17e352de |
| **Parent Hash** | 15c391d03fd6e71b47278c1ef3ca1fe916d8b9fc |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 21:46:31 |
| **Files Changed** | 8 |
| **Additions** | 166 |
| **Deletions** | 9 |
| **Net Change** | +166/-9 |
| **Merge Commit** | No |

## Two-mode token routes — validate/me public, admin list/issue/revoke

Two-mode token routes — validate/me public, admin list/issue/revoke. (8 file(s) changed, +166/-9).

Original commit message: “feat(support): two-mode token routes — validate/me public, admin list/issue/revoke”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/adminSupportTokenController.js` | Added | 43 | 0 | +43/-0 |
| `server/controllers/supportTokenController.js` | Added | 32 | 0 | +32/-0 |
| `server/middleware/auth.js` | Modified | 16 | 0 | +16/-0 |
| `server/routes/adminSupportTokenRoutes.js` | Added | 14 | 0 | +14/-0 |
| `server/routes/caseRoutes.js` | Modified | 9 | 9 | ±0 |
| `server/routes/supportTokenRoutes.js` | Added | 12 | 0 | +12/-0 |
| `server/server.js` | Modified | 6 | 0 | +6/-0 |
| `tests/unit/server-admin-support-token.test.js` | Added | 34 | 0 | +34/-0 |

### What changed per file

- **`server/controllers/adminSupportTokenController.js`** — added Adds/changes `listSupportTokensHandler, issueSupportTokenHandler, revokeSupportTokenHandler`. +43/-0 lines.
- **`server/controllers/supportTokenController.js`** — added Adds/changes `validateSupportToken, getSupportTokenMe`. +32/-0 lines.
- **`server/middleware/auth.js`** — modified Adds/changes `requireAuthOrSupportToken`. +16/-0 lines.
- **`server/routes/adminSupportTokenRoutes.js`** — added Adds/changes `router`. +14/-0 lines.
- **`server/routes/caseRoutes.js`** — modified +9/-9 lines.
- **`server/routes/supportTokenRoutes.js`** — added Adds/changes `router`. +12/-0 lines.
- **`server/server.js`** — modified +6/-0 lines.
- **`tests/unit/server-admin-support-token.test.js`** — added Adds/changes `buildApp`. +34/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 8; **+166/-9**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 7 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: two-mode token routes — validate/me public, admin list/issue/revoke. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0943 — pin token role to buyer roles; reject locked buyers; 503 on DB failure.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
