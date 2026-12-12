# Commit 1010 — 2d07399
| Field | Value |
|-------|-------|
| **Commit Number** | 1010 |
| **Commit Hash** | 2d07399d95572134f77845e0fb2cb3bb841c5ead |
| **Parent Hash** | b772fb1ffe588ee5a905c6453b95299ec26001a4 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 19:49:51 |
| **Files Changed** | 5 |
| **Additions** | 327 |
| **Deletions** | 42 |
| **Net Change** | +327/-42 |
| **Merge Commit** | No |

## Live model health on the investigation models tab

Live model health on the investigation models tab. (5 file(s) changed, +327/-42).

Original commit message: “feat(support): live model health on the investigation models tab”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/adminSupportModelController.js` | Modified | 9 | 2 | +9/-2 |
| `server/services/investigation/modelHealthService.js` | Added | 116 | 0 | +116/-0 |
| `src/pages/admin/sections/AdminAISection.jsx` | Modified | 36 | 0 | +36/-0 |
| `tests/unit/server-case-model-route.test.js` | Modified | 71 | 40 | +71/-40 |
| `tests/unit/server-model-health.test.js` | Added | 95 | 0 | +95/-0 |

### What changed per file

- **`server/controllers/adminSupportModelController.js`** — modified Adds/changes `shape`. +9/-2 lines.
- **`server/services/investigation/modelHealthService.js`** — added Adds/changes `HEALTH_WINDOW_DAYS, emptyStats, finishStats`. +116/-0 lines.
- **`src/pages/admin/sections/AdminAISection.jsx`** — modified Adds/changes `describeModelHealth`. +36/-0 lines.
- **`tests/unit/server-case-model-route.test.js`** — modified +71/-40 lines.
- **`tests/unit/server-model-health.test.js`** — added Adds/changes `row`. +95/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 5; **+327/-42**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 3 file(s), tests 2 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: live model health on the investigation models tab. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1009 — investigation timeline in the case Activity tab.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
