# Commit 1073 — 944dd17
| Field | Value |
|-------|-------|
| **Commit Number** | 1073 |
| **Commit Hash** | 944dd1729c66c9bf775f32c8ca023dc9089dce1a |
| **Parent Hash** | 5847441f19a0187e1c075e15b3ceedddbde4dbc5 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-22 17:33:44 |
| **Files Changed** | 17 |
| **Additions** | 784 |
| **Deletions** | 50 |
| **Net Change** | +784/-50 |
| **Merge Commit** | No |

## Close audit gaps in one-problem workflow and delivery

Close audit gaps in one-problem workflow and delivery. (17 file(s) changed, +784/-50).

Original commit message: “fix(support): close audit gaps in one-problem workflow and delivery”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `prisma/migrations/20261122000000_add_case_brief_quality_and_email_tracking/migration.sql` | Modified | 1 | 0 | +1/-0 |
| `prisma/schema.prisma` | Modified | 3 | 0 | +3/-0 |
| `server/controllers/caseController.js` | Modified | 44 | 0 | +44/-0 |
| `server/services/caseDiscussionService.js` | Modified | 73 | 1 | +73/-1 |
| `server/services/emailService.js` | Modified | 79 | 18 | +79/-18 |
| `server/services/investigation/quality.js` | Modified | 18 | 2 | +18/-2 |
| `server/services/investigation/report.js` | Modified | 69 | 1 | +69/-1 |
| `src/hooks/useSupportCase.js` | Modified | 22 | 1 | +22/-1 |
| `src/pages/admin/caseTabs/CaseDetailTabs.jsx` | Modified | 92 | 3 | +92/-3 |
| `src/pages/admin/sections/AdminPlatformSection.jsx` | Modified | 79 | 1 | +79/-1 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 13 | 1 | +13/-1 |
| `tests/integration/investigation-queue.test.js` | Modified | 169 | 13 | +169/-13 |
| `tests/unit/admin-email-test-outcome.test.js` | Modified | 4 | 2 | +4/-2 |
| `tests/unit/case-discussion.test.js` | Modified | 30 | 0 | +30/-0 |
| `tests/unit/case-quality-and-findings.test.js` | Modified | 19 | 0 | +19/-0 |
| `tests/unit/server-email-delivery.test.js` | Modified | 14 | 7 | +14/-7 |
| `tests/unit/server-investigation-report.test.js` | Modified | 55 | 0 | +55/-0 |

### What changed per file

- **`prisma/migrations/20261122000000_add_case_brief_quality_and_email_tracking/migration.sql`** — modified +1/-0 lines.
- **`prisma/schema.prisma`** — modified +3/-0 lines.
- **`server/controllers/caseController.js`** — modified +44/-0 lines.
- **`server/services/caseDiscussionService.js`** — modified Adds/changes `classifyFollowUp`. +73/-1 lines.
- **`server/services/emailService.js`** — modified Adds/changes `recoverStaleSending`. +79/-18 lines.
- **`server/services/investigation/quality.js`** — modified +18/-2 lines.
- **`server/services/investigation/report.js`** — modified Adds/changes `renderQualitySection`. +69/-1 lines.
- **`src/hooks/useSupportCase.js`** — modified +22/-1 lines.
- **`src/pages/admin/caseTabs/CaseDetailTabs.jsx`** — modified Adds/changes `OutcomeSelect, FindingsPanel, EmailReportPanel`. +92/-3 lines.
- **`src/pages/admin/sections/AdminPlatformSection.jsx`** — modified +79/-1 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified +13/-1 lines.
- **`tests/integration/investigation-queue.test.js`** — modified +169/-13 lines.
- **`tests/unit/admin-email-test-outcome.test.js`** — modified +4/-2 lines.
- **`tests/unit/case-discussion.test.js`** — modified +30/-0 lines.
- **`tests/unit/case-quality-and-findings.test.js`** — modified +19/-0 lines.
- **`tests/unit/server-email-delivery.test.js`** — modified +14/-7 lines.
- **`tests/unit/server-investigation-report.test.js`** — modified +55/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 17; **+784/-50**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 9 file(s), tests 6 file(s), config/CI 0 file(s), other 2 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: close audit gaps in one-problem workflow and delivery. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1072 — one-problem-per-case, structured brief, quality gate & reliable delivery.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
