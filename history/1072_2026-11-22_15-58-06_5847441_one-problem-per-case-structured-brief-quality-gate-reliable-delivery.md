# Commit 1072 — 5847441
| Field | Value |
|-------|-------|
| **Commit Number** | 1072 |
| **Commit Hash** | 5847441f19a0187e1c075e15b3ceedddbde4dbc5 |
| **Parent Hash** | 69e85915a1f3382c713fba94f7832df347f4e318 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-22 15:58:06 |
| **Files Changed** | 19 |
| **Additions** | 1600 |
| **Deletions** | 220 |
| **Net Change** | +1600/-220 |
| **Merge Commit** | No |

## One-problem-per-case, structured brief, quality gate & reliable delivery

One-problem-per-case, structured brief, quality gate & reliable delivery. (19 file(s) changed, +1600/-220).

Original commit message: “feat(support): one-problem-per-case, structured brief, quality gate & reliable delivery”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `prisma/migrations/20261122000000_add_case_brief_quality_and_email_tracking/migration.sql` | Added | 12 | 0 | +12/-0 |
| `prisma/schema.prisma` | Modified | 15 | 0 | +15/-0 |
| `server/controllers/caseController.js` | Modified | 6 | 4 | +6/-4 |
| `server/routes/adminRoutes.js` | Modified | 113 | 0 | +113/-0 |
| `server/services/caseDiscussionService.js` | Modified | 215 | 15 | +215/-15 |
| `server/services/emailService.js` | Modified | 213 | 122 | +213/-122 |
| `server/services/investigation/agents.js` | Modified | 15 | 2 | +15/-2 |
| `server/services/investigation/delivery.js` | Modified | 60 | 0 | +60/-0 |
| `server/services/investigation/findings.js` | Modified | 15 | 3 | +15/-3 |
| `server/services/investigation/quality.js` | Added | 127 | 0 | +127/-0 |
| `server/services/investigationQueue.js` | Modified | 154 | 2 | +154/-2 |
| `src/components/support/ActivityTree.jsx` | Modified | 24 | 17 | +24/-17 |
| `src/hooks/useSupportCase.js` | Modified | 17 | 4 | +17/-4 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 326 | 11 | +326/-11 |
| `tests/integration/investigation-queue.test.js` | Modified | 143 | 38 | +143/-38 |
| `tests/unit/case-discussion.test.js` | Modified | 39 | 0 | +39/-0 |
| `tests/unit/case-quality-and-findings.test.js` | Added | 96 | 0 | +96/-0 |
| `tests/unit/server-investigation-agents.test.js` | Modified | 1 | 1 | ±0 |
| `tests/unit/server-investigation-verify.test.js` | Modified | 9 | 1 | +9/-1 |

### What changed per file

- **`prisma/migrations/20261122000000_add_case_brief_quality_and_email_tracking/migration.sql`** — added +12/-0 lines.
- **`prisma/schema.prisma`** — modified +15/-0 lines.
- **`server/controllers/caseController.js`** — modified +6/-4 lines.
- **`server/routes/adminRoutes.js`** — modified Adds/changes `setFindingOutcomeHandler, getCaseEmailsHandler, retryCaseEmailsHandler`. +113/-0 lines.
- **`server/services/caseDiscussionService.js`** — modified Adds/changes `BRIEF_FIELDS, BRIEF_FIELD_LABELS, normalizeBriefFields`. +215/-15 lines.
- **`server/services/emailService.js`** — modified Adds/changes `logEmailToDb, deliverViaProvider, resolveFromAddress`. +213/-122 lines.
- **`server/services/investigation/agents.js`** — modified +15/-2 lines.
- **`server/services/investigation/delivery.js`** — modified Adds/changes `escalateOnFailure`. +60/-0 lines.
- **`server/services/investigation/findings.js`** — modified +15/-3 lines.
- **`server/services/investigation/quality.js`** — added Adds/changes `QUALITY_CHECKS, QUALITY_CONTRACT, buildQualityPrompt`. +127/-0 lines.
- **`server/services/investigationQueue.js`** — modified Adds/changes `runQualityCheck, escalateFailure`. +154/-2 lines.
- **`src/components/support/ActivityTree.jsx`** — modified +24/-17 lines.
- **`src/hooks/useSupportCase.js`** — modified +17/-4 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified Adds/changes `handleOpenNewCase, handleKeepDiscussing, normalizeFieldsInput`. +326/-11 lines.
- **`tests/integration/investigation-queue.test.js`** — modified +143/-38 lines.
- **`tests/unit/case-discussion.test.js`** — modified Adds/changes `upload`. +39/-0 lines.
- **`tests/unit/case-quality-and-findings.test.js`** — added +96/-0 lines.
- **`tests/unit/server-investigation-agents.test.js`** — modified +1/-1 lines.
- **`tests/unit/server-investigation-verify.test.js`** — modified +9/-1 lines.

## Detailed Diff Analysis

- **Files changed:** 19; **+1600/-220**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 12 file(s), tests 5 file(s), config/CI 0 file(s), other 2 file(s).

## Why This Change Was Needed

New functionality for users/developers: one-problem-per-case, structured brief, quality gate & reliable delivery. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1071 — chronological investigation timeline + full buyer/developer workflow.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
