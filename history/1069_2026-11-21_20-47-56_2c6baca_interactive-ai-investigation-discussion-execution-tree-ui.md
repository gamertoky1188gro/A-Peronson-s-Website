# Commit 1069 — 2c6baca
| Field | Value |
|-------|-------|
| **Commit Number** | 1069 |
| **Commit Hash** | 2c6bacacd2e06e11274c4282dae6e830890d6590 |
| **Parent Hash** | 61b59efeb6e0bd6b38a56c155fdc2d3bb1bf378b |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-21 20:47:56 |
| **Files Changed** | 30 |
| **Additions** | 2939 |
| **Deletions** | 200 |
| **Net Change** | +2939/-200 |
| **Merge Commit** | No |

## Interactive AI investigation discussion + execution tree UI

Interactive AI investigation discussion + execution tree UI. (30 file(s) changed, +2939/-200).

Original commit message: “feat(support): interactive AI investigation discussion + execution tree UI”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `AGENTS.md` | Modified | 10 | 0 | +10/-0 |
| `docs/AI-INVESTIGATION-FILES.md` | Added | 115 | 0 | +115/-0 |
| `server/controllers/caseController.js` | Modified | 304 | 1 | +304/-1 |
| `server/middleware/requestLogger.js` | Modified | 17 | 5 | +17/-5 |
| `server/routes/caseRoutes.js` | Modified | 33 | 0 | +33/-0 |
| `server/services/caseConversationService.js` | Modified | 1 | 1 | ±0 |
| `server/services/caseDiscussionService.js` | Added | 513 | 0 | +513/-0 |
| `server/services/caseService.js` | Modified | 54 | 0 | +54/-0 |
| `server/services/clarificationOpencodeProvider.js` | Modified | 2 | 0 | +2/-0 |
| `server/services/investigation/agents.js` | Modified | 1 | 1 | ±0 |
| `server/services/investigation/report.js` | Modified | 7 | 7 | ±0 |
| `server/services/investigation/runtimeConfig.js` | Modified | 10 | 10 | ±0 |
| `server/services/investigationQueue.js` | Modified | 192 | 49 | +192/-49 |
| `src/components/support/ActivityInspector.jsx` | Added | 200 | 0 | +200/-0 |
| `src/components/support/ActivityTree.jsx` | Modified | 424 | 51 | +424/-51 |
| `src/components/support/Composer.jsx` | Modified | 25 | 0 | +25/-0 |
| `src/hooks/useSupportCase.js` | Modified | 169 | 3 | +169/-3 |
| `src/lib/auth.js` | Modified | 19 | 4 | +19/-4 |
| `src/pages/admin/caseTabs/CaseDetailTabs.jsx` | Modified | 153 | 4 | +153/-4 |
| `src/pages/admin/sections/AdminPlatformSection.jsx` | Modified | 25 | 0 | +25/-0 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 248 | 12 | +248/-12 |
| `tests/integration/support-case-api.test.js` | Modified | 1 | 0 | +1/-0 |
| `tests/integration/support-case-isolation.test.js` | Modified | 1 | 0 | +1/-0 |
| `tests/unit/case-discussion.test.js` | Added | 236 | 0 | +236/-0 |
| `tests/unit/frontend-admin-case-tabs.test.js` | Modified | 7 | 2 | +7/-2 |
| `tests/unit/frontend-support-activity-tree.test.js` | Modified | 17 | 0 | +17/-0 |
| `tests/unit/frontend-support-case.test.js` | Modified | 48 | 1 | +48/-1 |
| `tests/unit/server-case-feedback.test.js` | Modified | 45 | 2 | +45/-2 |
| `tests/unit/server-investigation-report.test.js` | Modified | 58 | 45 | +58/-45 |
| `tests/unit/server-request-timeout.test.js` | Modified | 4 | 2 | +4/-2 |

### What changed per file

- **`AGENTS.md`** — modified +10/-0 lines.
- **`docs/AI-INVESTIGATION-FILES.md`** — added +115/-0 lines.
- **`server/controllers/caseController.js`** — modified Adds/changes `loadDiscussionService, startInvestigationWithDiscussionSummary, cancelCaseController`. +304/-1 lines.
- **`server/middleware/requestLogger.js`** — modified +17/-5 lines.
- **`server/routes/caseRoutes.js`** — modified +33/-0 lines.
- **`server/services/caseConversationService.js`** — modified +1/-1 lines.
- **`server/services/caseDiscussionService.js`** — added Adds/changes `boundRaw, safeProse, emitDiscussionActivity`. +513/-0 lines.
- **`server/services/caseService.js`** — modified Adds/changes `FINDING_FEEDBACK_STORE, findingKey, getCaseFindingFeedback`. +54/-0 lines.
- **`server/services/clarificationOpencodeProvider.js`** — modified +2/-0 lines.
- **`server/services/investigation/agents.js`** — modified +1/-1 lines.
- **`server/services/investigation/report.js`** — modified +7/-7 lines.
- **`server/services/investigation/runtimeConfig.js`** — modified +10/-10 lines.
- **`server/services/investigationQueue.js`** — modified Adds/changes `cancelInvestigation, isCancelled, isInvestigationRunning`. +192/-49 lines.
- **`src/components/support/ActivityInspector.jsx`** — added Adds/changes `statusTone, copy, ActivityInspector`. +200/-0 lines.
- **`src/components/support/ActivityTree.jsx`** — modified Adds/changes `classifyNode, statusText, timeOf`. +424/-51 lines.
- **`src/components/support/Composer.jsx`** — modified +25/-0 lines.
- **`src/hooks/useSupportCase.js`** — modified Adds/changes `cancelAction, discussAction, loadDiscussionStateAction`. +169/-3 lines.
- **`src/lib/auth.js`** — modified +19/-4 lines.
- **`src/pages/admin/caseTabs/CaseDetailTabs.jsx`** — modified Adds/changes `FindingsPanel, UsagePanel, CompareAttemptsPanel`. +153/-4 lines.
- **`src/pages/admin/sections/AdminPlatformSection.jsx`** — modified +25/-0 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified Adds/changes `DiscussionSummaryPanel, handleCancel, handleConfirmDiscussion`. +248/-12 lines.
- **`tests/integration/support-case-api.test.js`** — modified +1/-0 lines.
- **`tests/integration/support-case-isolation.test.js`** — modified +1/-0 lines.
- **`tests/unit/case-discussion.test.js`** — added Adds/changes `tmpFileWith, x, checkout`. +236/-0 lines.
- **`tests/unit/frontend-admin-case-tabs.test.js`** — modified +7/-2 lines.
- **`tests/unit/frontend-support-activity-tree.test.js`** — modified +17/-0 lines.
- **`tests/unit/frontend-support-case.test.js`** — modified +48/-1 lines.
- **`tests/unit/server-case-feedback.test.js`** — modified +45/-2 lines.
- **`tests/unit/server-investigation-report.test.js`** — modified +58/-45 lines.
- **`tests/unit/server-request-timeout.test.js`** — modified +4/-2 lines.

## Detailed Diff Analysis

- **Files changed:** 30; **+2939/-200**.
- **Areas touched:** docs/history 2 file(s), src/server/shared 19 file(s), tests 9 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: interactive AI investigation discussion + execution tree UI. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 1068 — parallel roles, case types, severity, follow-ups, issue filing, exec summary.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
