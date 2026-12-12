# Commit 0969 — 357da19
| Field | Value |
|-------|-------|
| **Commit Number** | 0969 |
| **Commit Hash** | 357da1936105b9f42e1e9311aff6466c958ad1c5 |
| **Parent Hash** | 61e390cfe90bff023a22ef7ef713bc16eba2ac75 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 10:58:07 |
| **Files Changed** | 14 |
| **Additions** | 205 |
| **Deletions** | 21 |
| **Net Change** | +205/-21 |
| **Merge Commit** | No |

## Inbox priority via ticket join; client-facing attachments restore; final-review minors (className, reporting c

Inbox priority via ticket join; client-facing attachments restore; final-review minors (className, reporting chip, email copy, reduced-motion). (14 file(s) changed, +205/-21).

Original commit message: “fix(support): inbox priority via ticket join; client-facing attachments restore; final-review minors (className, reporting chip, email copy, reduced-motion)”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/caseController.js` | Modified | 11 | 1 | +11/-1 |
| `server/routes/adminRoutes.js` | Modified | 8 | 2 | +8/-2 |
| `server/services/caseService.js` | Modified | 28 | 1 | +28/-1 |
| `src/hooks/useSupportCase.js` | Modified | 26 | 7 | +26/-7 |
| `src/pages/admin/sections/AdminPlatformSection.jsx` | Modified | 2 | 1 | +2/-1 |
| `src/pages/support/SupportReportPreview.jsx` | Modified | 1 | 1 | ±0 |
| `src/pages/support/SupportSubmitted.jsx` | Modified | 9 | 3 | +9/-3 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 5 | 4 | +5/-4 |
| `tests/integration/support-case-api.test.js` | Modified | 34 | 0 | +34/-0 |
| `tests/integration/support-case-isolation.test.js` | Modified | 3 | 0 | +3/-0 |
| `tests/unit/frontend-support-case.test.js` | Modified | 45 | 1 | +45/-1 |
| `tests/unit/frontend-support-report.test.js` | Modified | 2 | 0 | +2/-0 |
| `tests/unit/frontend-support-workspace.test.js` | Modified | 6 | 0 | +6/-0 |
| `tests/unit/server-case-service.test.js` | Modified | 25 | 0 | +25/-0 |

### What changed per file

- **`server/controllers/caseController.js`** — modified +11/-1 lines.
- **`server/routes/adminRoutes.js`** — modified +8/-2 lines.
- **`server/services/caseService.js`** — modified Adds/changes `attachTicketPriority`. +28/-1 lines.
- **`src/hooks/useSupportCase.js`** — modified +26/-7 lines.
- **`src/pages/admin/sections/AdminPlatformSection.jsx`** — modified +2/-1 lines.
- **`src/pages/support/SupportReportPreview.jsx`** — modified +1/-1 lines.
- **`src/pages/support/SupportSubmitted.jsx`** — modified +9/-3 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified +5/-4 lines.
- **`tests/integration/support-case-api.test.js`** — modified +34/-0 lines.
- **`tests/integration/support-case-isolation.test.js`** — modified +3/-0 lines.
- **`tests/unit/frontend-support-case.test.js`** — modified Adds/changes `caseAttachment`. +45/-1 lines.
- **`tests/unit/frontend-support-report.test.js`** — modified +2/-0 lines.
- **`tests/unit/frontend-support-workspace.test.js`** — modified +6/-0 lines.
- **`tests/unit/server-case-service.test.js`** — modified +25/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 14; **+205/-21**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 8 file(s), tests 6 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: inbox priority via ticket join; client-facing attachments restore; final-review minors (className, reporting chip, email copy, reduced-motion). (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0968 — restyled support case inbox + tabbed case detail.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
