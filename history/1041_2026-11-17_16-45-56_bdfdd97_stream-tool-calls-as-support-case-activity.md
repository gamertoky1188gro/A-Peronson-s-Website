# Commit 1041 — bdfdd97
| Field | Value |
|-------|-------|
| **Commit Number** | 1041 |
| **Commit Hash** | bdfdd978fbe402a4d78f6d64b044f0456c5cd463 |
| **Parent Hash** | 7370e982352eb96b9d2afb661422b5213de64d49 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 16:45:56 |
| **Files Changed** | 5 |
| **Additions** | 124 |
| **Deletions** | 6 |
| **Net Change** | +124/-6 |
| **Merge Commit** | No |

## Stream tool calls as support.case.activity

Stream tool calls as support.case.activity. (5 file(s) changed, +124/-6).

Original commit message: “feat(support): stream tool calls as support.case.activity”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/realtime/realtimeBus.js` | Modified | 6 | 4 | +6/-4 |
| `server/services/investigation/opencodeRuntime.js` | Modified | 10 | 1 | +10/-1 |
| `server/services/investigationQueue.js` | Modified | 30 | 1 | +30/-1 |
| `server/services/opencodeTurns.js` | Modified | 29 | 0 | +29/-0 |
| `tests/unit/opencodeTurns.test.js` | Added | 49 | 0 | +49/-0 |

### What changed per file

- **`server/realtime/realtimeBus.js`** — modified +6/-4 lines.
- **`server/services/investigation/opencodeRuntime.js`** — modified Adds/changes `runAgentPrompt`. +10/-1 lines.
- **`server/services/investigationQueue.js`** — modified Adds/changes `emitActivity`. +30/-1 lines.
- **`server/services/opencodeTurns.js`** — modified +29/-0 lines.
- **`tests/unit/opencodeTurns.test.js`** — added Adds/changes `partList`. +49/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 5; **+124/-6**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 4 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: stream tool calls as support.case.activity. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1040 — shared sanitizer for tool-call display labels.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
