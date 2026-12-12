# Commit 0975 — 60310a2
| Field | Value |
|-------|-------|
| **Commit Number** | 0975 |
| **Commit Hash** | 60310a25a334a400893ec1c549178f7f4797f0c5 |
| **Parent Hash** | 16662f2ce3970270cf1dc2b64dfc07554ad5457c |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 12:26:30 |
| **Files Changed** | 5 |
| **Additions** | 341 |
| **Deletions** | 16 |
| **Net Change** | +341/-16 |
| **Merge Commit** | No |

## Live capabilities endpoint + honest authorized pills

Live capabilities endpoint + honest authorized pills. (5 file(s) changed, +341/-16).

Original commit message: “feat(support): live capabilities endpoint + honest authorized pills”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/supportController.js` | Modified | 14 | 0 | +14/-0 |
| `server/routes/supportRoutes.js` | Modified | 2 | 0 | +2/-0 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 66 | 16 | +66/-16 |
| `tests/unit/frontend-support-capabilities.test.js` | Added | 160 | 0 | +160/-0 |
| `tests/unit/server-support-capabilities.test.js` | Added | 99 | 0 | +99/-0 |

### What changed per file

- **`server/controllers/supportController.js`** — modified Adds/changes `capabilitiesHandler`. +14/-0 lines.
- **`server/routes/supportRoutes.js`** — modified +2/-0 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified Adds/changes `capabilityPill`. +66/-16 lines.
- **`tests/unit/frontend-support-capabilities.test.js`** — added Adds/changes `renderWorkspace, rowFor, IntersectionObserver`. +160/-0 lines.
- **`tests/unit/server-support-capabilities.test.js`** — added Adds/changes `buildApp`. +99/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 5; **+341/-16**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 3 file(s), tests 2 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: live capabilities endpoint + honest authorized pills. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0974 — assistant runtime inherits no MCP/skills/plugins (investigation-only).

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
