# Commit 1071 — 69e8591
| Field | Value |
|-------|-------|
| **Commit Number** | 1071 |
| **Commit Hash** | 69e85915a1f3382c713fba94f7832df347f4e318 |
| **Parent Hash** | e2bc1fc902bfd8fd258eda62b3c1ed4d87f8960f |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-21 22:38:34 |
| **Files Changed** | 16 |
| **Additions** | 1355 |
| **Deletions** | 169 |
| **Net Change** | +1355/-169 |
| **Merge Commit** | No |

## Chronological investigation timeline + full buyer/developer workflow

Chronological investigation timeline + full buyer/developer workflow. (16 file(s) changed, +1355/-169).

Original commit message: “feat(support): chronological investigation timeline + full buyer/developer workflow”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/caseController.js` | Modified | 94 | 1 | +94/-1 |
| `server/routes/caseRoutes.js` | Modified | 10 | 0 | +10/-0 |
| `server/services/caseDiscussionService.js` | Modified | 93 | 16 | +93/-16 |
| `server/services/caseHandoffService.js` | Added | 163 | 0 | +163/-0 |
| `server/services/investigation/delivery.js` | Modified | 46 | 0 | +46/-0 |
| `server/services/investigation/opencodeRuntime.js` | Modified | 2 | 0 | +2/-0 |
| `server/services/investigation/report.js` | Modified | 30 | 0 | +30/-0 |
| `server/services/investigationQueue.js` | Modified | 41 | 8 | +41/-8 |
| `server/services/opencodeTurns.js` | Modified | 33 | 0 | +33/-0 |
| `src/components/support/ActivityTree.jsx` | Modified | 77 | 17 | +77/-17 |
| `src/hooks/useSupportCase.js` | Modified | 107 | 4 | +107/-4 |
| `src/lib/supportI18n.js` | Added | 95 | 0 | +95/-0 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 476 | 116 | +476/-116 |
| `tests/integration/investigation-queue.test.js` | Modified | 5 | 2 | +5/-2 |
| `tests/unit/case-discussion.test.js` | Modified | 53 | 0 | +53/-0 |
| `tests/unit/frontend-support-activity-tree.test.js` | Modified | 30 | 5 | +30/-5 |

### What changed per file

- **`server/controllers/caseController.js`** — modified Adds/changes `loadHandoffService, handoffCaseController`. +94/-1 lines.
- **`server/routes/caseRoutes.js`** — modified +10/-0 lines.
- **`server/services/caseDiscussionService.js`** — modified Adds/changes `emitDiscussionActivity, recordActivity, updateProblemBrief`. +93/-16 lines.
- **`server/services/caseHandoffService.js`** — added Adds/changes `requestHandoff, getHandoff`. +163/-0 lines.
- **`server/services/investigation/delivery.js`** — modified Adds/changes `notifyStaffOfReportReady`. +46/-0 lines.
- **`server/services/investigation/opencodeRuntime.js`** — modified +2/-0 lines.
- **`server/services/investigation/report.js`** — modified +30/-0 lines.
- **`server/services/investigationQueue.js`** — modified Adds/changes `toolStartId, emitActivity`. +41/-8 lines.
- **`server/services/opencodeTurns.js`** — modified +33/-0 lines.
- **`src/components/support/ActivityTree.jsx`** — modified Adds/changes `displayLabel, Node, Stage`. +77/-17 lines.
- **`src/hooks/useSupportCase.js`** — modified Adds/changes `handoffAction, discussAction`. +107/-4 lines.
- **`src/lib/supportI18n.js`** — added Adds/changes `SUPPORT_LANGUAGES, detectLanguage, getSupportLanguage`. +95/-0 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified Adds/changes `DiscussionSummaryPanel, handleDownloadReport, handleUpdateBrief`. +476/-116 lines.
- **`tests/integration/investigation-queue.test.js`** — modified +5/-2 lines.
- **`tests/unit/case-discussion.test.js`** — modified +53/-0 lines.
- **`tests/unit/frontend-support-activity-tree.test.js`** — modified +30/-5 lines.

## Detailed Diff Analysis

- **Files changed:** 16; **+1355/-169**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 13 file(s), tests 3 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: chronological investigation timeline + full buyer/developer workflow. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1070 — add support QA screenshots and owner-admin DB bootstrap script.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
