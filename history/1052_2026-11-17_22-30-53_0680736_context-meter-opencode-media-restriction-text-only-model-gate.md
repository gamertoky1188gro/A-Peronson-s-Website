# Commit 1052 — 0680736
| Field | Value |
|-------|-------|
| **Commit Number** | 1052 |
| **Commit Hash** | 0680736f812a94a0ae784fe2a328caed337c04c4 |
| **Parent Hash** | 206da25e95a031709290d81bbe4d12b3e30b3d35 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 22:30:53 |
| **Files Changed** | 23 |
| **Additions** | 725 |
| **Deletions** | 54 |
| **Net Change** | +725/-54 |
| **Merge Commit** | No |

## Context meter, opencode media restriction, text-only model gate

Context meter, opencode media restriction, text-only model gate. (23 file(s) changed, +725/-54).

Original commit message: “feat(support): context meter, opencode media restriction, text-only model gate”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/caseController.js` | Modified | 2 | 1 | +2/-1 |
| `server/controllers/caseModelController.js` | Modified | 15 | 1 | +15/-1 |
| `server/realtime/realtimeBus.js` | Modified | 5 | 3 | +5/-3 |
| `server/services/investigation/modelCatalog.js` | Modified | 19 | 1 | +19/-1 |
| `server/services/investigation/opencodeRuntime.js` | Modified | 2 | 0 | +2/-0 |
| `server/services/investigationQueue.js` | Modified | 35 | 0 | +35/-0 |
| `server/services/opencodeTurns.js` | Modified | 38 | 0 | +38/-0 |
| `src/components/support/Composer.jsx` | Modified | 57 | 8 | +57/-8 |
| `src/components/support/ContextMeter.jsx` | Added | 53 | 0 | +53/-0 |
| `src/components/support/InvestigationModelPicker.jsx` | Modified | 32 | 4 | +32/-4 |
| `src/components/support/StructuredReply.jsx` | Modified | 32 | 10 | +32/-10 |
| `src/hooks/useSupportCase.js` | Modified | 29 | 0 | +29/-0 |
| `src/lib/caseRealtime.js` | Modified | 5 | 4 | +5/-4 |
| `src/lib/supportedAttachments.js` | Added | 55 | 0 | +55/-0 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 45 | 1 | +45/-1 |
| `tests/unit/frontend-composer.test.js` | Added | 53 | 0 | +53/-0 |
| `tests/unit/frontend-structured-reply.test.js` | Modified | 25 | 0 | +25/-0 |
| `tests/unit/frontend-support-case.test.js` | Modified | 3 | 2 | +3/-2 |
| `tests/unit/frontend-support-model-picker.test.js` | Modified | 24 | 6 | +24/-6 |
| `tests/unit/frontend-support-workspace.test.js` | Modified | 28 | 1 | +28/-1 |
| `tests/unit/opencodeTurns.test.js` | Modified | 91 | 0 | +91/-0 |
| `tests/unit/server-case-model-route.test.js` | Modified | 11 | 0 | +11/-0 |
| `tests/unit/server-model-catalog.test.js` | Modified | 66 | 12 | +66/-12 |

### What changed per file

- **`server/controllers/caseController.js`** — modified +2/-1 lines.
- **`server/controllers/caseModelController.js`** — modified +15/-1 lines.
- **`server/realtime/realtimeBus.js`** — modified +5/-3 lines.
- **`server/services/investigation/modelCatalog.js`** — modified Adds/changes `normalizeModalityList`. +19/-1 lines.
- **`server/services/investigation/opencodeRuntime.js`** — modified +2/-0 lines.
- **`server/services/investigationQueue.js`** — modified Adds/changes `emitUsage`. +35/-0 lines.
- **`server/services/opencodeTurns.js`** — modified Adds/changes `latestUsage`. +38/-0 lines.
- **`src/components/support/Composer.jsx`** — modified +57/-8 lines.
- **`src/components/support/ContextMeter.jsx`** — added Adds/changes `ContextMeter`. +53/-0 lines.
- **`src/components/support/InvestigationModelPicker.jsx`** — modified Adds/changes `function`. +32/-4 lines.
- **`src/components/support/StructuredReply.jsx`** — modified Adds/changes `StructuredUpload`. +32/-10 lines.
- **`src/hooks/useSupportCase.js`** — modified +29/-0 lines.
- **`src/lib/caseRealtime.js`** — modified +5/-4 lines.
- **`src/lib/supportedAttachments.js`** — added Adds/changes `SUPPORTED_ATTACHMENT_MIME_TYPES, SUPPORTED_ATTACHMENT_ACCEPT, acceptToMimeTypes`. +55/-0 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified Adds/changes `BubbleRichBody`. +45/-1 lines.
- **`tests/unit/frontend-composer.test.js`** — added +53/-0 lines.
- **`tests/unit/frontend-structured-reply.test.js`** — modified +25/-0 lines.
- **`tests/unit/frontend-support-case.test.js`** — modified +3/-2 lines.
- **`tests/unit/frontend-support-model-picker.test.js`** — modified Adds/changes `makeModelApi`. +24/-6 lines.
- **`tests/unit/frontend-support-workspace.test.js`** — modified +28/-1 lines.
- **`tests/unit/opencodeTurns.test.js`** — modified +91/-0 lines.
- **`tests/unit/server-case-model-route.test.js`** — modified +11/-0 lines.
- **`tests/unit/server-model-catalog.test.js`** — modified +66/-12 lines.

## Detailed Diff Analysis

- **Files changed:** 23; **+725/-54**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 15 file(s), tests 8 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: context meter, opencode media restriction, text-only model gate. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1051 — dynamic layout + structured reply components v2.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
