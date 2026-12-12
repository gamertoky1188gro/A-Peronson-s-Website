# Commit 1007 — 8d75c0e
| Field | Value |
|-------|-------|
| **Commit Number** | 1007 |
| **Commit Hash** | 8d75c0e6b873c00660a34b952a680853847f888d |
| **Parent Hash** | d13e7a287efc165cdd9229ee19cd7783e3d64fd8 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 19:17:46 |
| **Files Changed** | 9 |
| **Additions** | 482 |
| **Deletions** | 163 |
| **Net Change** | +482/-163 |
| **Merge Commit** | No |

## Buyer feedback on investigation reports

Buyer feedback on investigation reports. (9 file(s) changed, +482/-163).

Original commit message: “feat(support): buyer feedback on investigation reports”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/caseController.js` | Modified | 39 | 0 | +39/-0 |
| `server/routes/adminRoutes.js` | Modified | 3 | 0 | +3/-0 |
| `server/routes/caseRoutes.js` | Modified | 33 | 4 | +33/-4 |
| `server/services/caseService.js` | Modified | 52 | 0 | +52/-0 |
| `src/hooks/useSupportCase.js` | Modified | 44 | 1 | +44/-1 |
| `src/pages/admin/caseTabs/CaseDetailTabs.jsx` | Modified | 89 | 74 | +89/-74 |
| `src/pages/admin/sections/AdminPlatformSection.jsx` | Modified | 41 | 42 | +41/-42 |
| `src/pages/support/SupportReportPreview.jsx` | Modified | 123 | 42 | +123/-42 |
| `tests/unit/server-case-feedback.test.js` | Added | 58 | 0 | +58/-0 |

### What changed per file

- **`server/controllers/caseController.js`** — modified Adds/changes `submitCaseFeedbackController`. +39/-0 lines.
- **`server/routes/adminRoutes.js`** — modified +3/-0 lines.
- **`server/routes/caseRoutes.js`** — modified +33/-4 lines.
- **`server/services/caseService.js`** — modified Adds/changes `MAX_FEEDBACK_NOTE, FEEDBACK_RATINGS, getCaseFeedback`. +52/-0 lines.
- **`src/hooks/useSupportCase.js`** — modified Adds/changes `submitFeedbackAction`. +44/-1 lines.
- **`src/pages/admin/caseTabs/CaseDetailTabs.jsx`** — modified Adds/changes `OverviewPanel`. +89/-74 lines.
- **`src/pages/admin/sections/AdminPlatformSection.jsx`** — modified +41/-42 lines.
- **`src/pages/support/SupportReportPreview.jsx`** — modified +123/-42 lines.
- **`tests/unit/server-case-feedback.test.js`** — added +58/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 9; **+482/-163**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 8 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: buyer feedback on investigation reports. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1006 — rollout status through Phase 7 (pushed to main).

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
