# Commit 1075 — 605e8ee
| Field | Value |
|-------|-------|
| **Commit Number** | 1075 |
| **Commit Hash** | 605e8ee1c680dc3ac87a24bc884bd55d03199c3e |
| **Parent Hash** | b25fca631497c05765361795a9870e173e5dcc3a |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-22 21:32:15 |
| **Files Changed** | 13 |
| **Additions** | 734 |
| **Deletions** | 8 |
| **Net Change** | +734/-8 |
| **Merge Commit** | No |

## Adopt v2 SDK session features + guarded plugin hooks

Adopt v2 SDK session features + guarded plugin hooks. (13 file(s) changed, +734/-8).

Original commit message: “feat(support): adopt v2 SDK session features + guarded plugin hooks”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.opencode/plugins/gartexhub-support/index.mjs` | Added | 104 | 0 | +104/-0 |
| `docs/plans/2026-11-22-opencode-service-lifecycle-plan.md` | Added | 74 | 0 | +74/-0 |
| `server/routes/supportRoutes.js` | Modified | 11 | 0 | +11/-0 |
| `server/services/caseDiscussionService.js` | Modified | 6 | 1 | +6/-1 |
| `server/services/clarificationOpencodeProvider.js` | Modified | 14 | 1 | +14/-1 |
| `server/services/investigation/opencodeRuntime.js` | Modified | 106 | 1 | +106/-1 |
| `server/services/investigationQueue.js` | Modified | 22 | 5 | +22/-5 |
| `server/services/pluginActivityService.js` | Added | 70 | 0 | +70/-0 |
| `tests/integration/investigation-queue.test.js` | Modified | 20 | 0 | +20/-0 |
| `tests/unit/server-clarification-oneshot.test.js` | Added | 61 | 0 | +61/-0 |
| `tests/unit/server-investigation-runtime-config.test.js` | Modified | 33 | 0 | +33/-0 |
| `tests/unit/server-investigation-sdk-features.test.js` | Added | 137 | 0 | +137/-0 |
| `tests/unit/server-plugin-activity.test.js` | Added | 76 | 0 | +76/-0 |

### What changed per file

- **`.opencode/plugins/gartexhub-support/index.mjs`** — added Adds/changes `emitActivity, toolKey, Plugin`. +104/-0 lines.
- **`docs/plans/2026-11-22-opencode-service-lifecycle-plan.md`** — added Adds/changes `outright`. +74/-0 lines.
- **`server/routes/supportRoutes.js`** — modified +11/-0 lines.
- **`server/services/caseDiscussionService.js`** — modified +6/-1 lines.
- **`server/services/clarificationOpencodeProvider.js`** — modified +14/-1 lines.
- **`server/services/investigation/opencodeRuntime.js`** — modified Adds/changes `INVESTIGATION_SESSION_PERMISSIONS, generateOnce, putProblemBrief`. +106/-1 lines.
- **`server/services/investigationQueue.js`** — modified +22/-5 lines.
- **`server/services/pluginActivityService.js`** — added Adds/changes `mintPluginToken, revokePluginToken, consume`. +70/-0 lines.
- **`tests/integration/investigation-queue.test.js`** — modified +20/-0 lines.
- **`tests/unit/server-clarification-oneshot.test.js`** — added +61/-0 lines.
- **`tests/unit/server-investigation-runtime-config.test.js`** — modified +33/-0 lines.
- **`tests/unit/server-investigation-sdk-features.test.js`** — added Adds/changes `clientWithPut`. +137/-0 lines.
- **`tests/unit/server-plugin-activity.test.js`** — added +76/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 13; **+734/-8**.
- **Areas touched:** docs/history 1 file(s), src/server/shared 6 file(s), tests 5 file(s), config/CI 0 file(s), other 1 file(s).

## Why This Change Was Needed

New functionality for users/developers: adopt v2 SDK session features + guarded plugin hooks. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 1074 — add live OpenCode Model Explorer to the investigator.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
