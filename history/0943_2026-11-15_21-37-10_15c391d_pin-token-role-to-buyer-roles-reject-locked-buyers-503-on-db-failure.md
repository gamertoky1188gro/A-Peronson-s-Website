# Commit 0943 — 15c391d
| Field | Value |
|-------|-------|
| **Commit Number** | 0943 |
| **Commit Hash** | 15c391d03fd6e71b47278c1ef3ca1fe916d8b9fc |
| **Parent Hash** | 4f5fddb77513816daa7f4706e0b560f9b524d46a |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 21:37:10 |
| **Files Changed** | 3 |
| **Additions** | 58 |
| **Deletions** | 3 |
| **Net Change** | +58/-3 |
| **Merge Commit** | No |

## Pin token role to buyer roles; reject locked buyers; 503 on DB failure

Pin token role to buyer roles; reject locked buyers; 503 on DB failure. (3 file(s) changed, +58/-3).

Original commit message: “fix(support): pin token role to buyer roles; reject locked buyers; 503 on DB failure”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/middleware/supportToken.js` | Modified | 12 | 2 | +12/-2 |
| `server/services/supportTokenService.js` | Modified | 9 | 1 | +9/-1 |
| `tests/unit/server-support-token.test.js` | Modified | 37 | 0 | +37/-0 |

### What changed per file

- **`server/middleware/supportToken.js`** — modified +12/-2 lines.
- **`server/services/supportTokenService.js`** — modified +9/-1 lines.
- **`tests/unit/server-support-token.test.js`** — modified +37/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+58/-3**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 2 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: pin token role to buyer roles; reject locked buyers; 503 on DB failure. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0942 — token service + middleware with hashing, expiry, revocation.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
