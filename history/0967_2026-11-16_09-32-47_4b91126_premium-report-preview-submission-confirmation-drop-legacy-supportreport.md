# Commit 0967 — 4b91126
| Field | Value |
|-------|-------|
| **Commit Number** | 0967 |
| **Commit Hash** | 4b911266e8c2ac1df39a8abf1c7661c67b3cf083 |
| **Parent Hash** | 3f5cf5d63f33dadc848e2cc433ea0768c78a85c1 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 09:32:47 |
| **Files Changed** | 20 |
| **Additions** | 821 |
| **Deletions** | 2374 |
| **Net Change** | +821/-2374 |
| **Merge Commit** | No |

## Premium report preview + submission confirmation; drop legacy SupportReports

Premium report preview + submission confirmation; drop legacy SupportReports. (20 file(s) changed, +821/-2374).

Original commit message: “feat(support): premium report preview + submission confirmation; drop legacy SupportReports”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `README.md` | Modified | 4 | 4 | ±0 |
| `server/controllers/documentController.js` | Modified | 2 | 2 | ±0 |
| `server/services/documentService.js` | Modified | 4 | 5 | +4/-5 |
| `src/App.jsx` | Modified | 4 | 4 | ±0 |
| `src/color palettes css/SupportReports_color_palettes.css` → `src/color palettes css/Support_color_palettes.css` | Renamed | 1 | 1 | ±0 |
| `src/color palettes css/index.css` | Modified | 1 | 1 | ±0 |
| `src/components/support/StageRail.jsx` | Modified | 2 | 1 | +2/-1 |
| `src/pages/SupportReports.jsx` | Deleted | 0 | 2273 | +0/-2273 |
| `src/pages/support/SupportCase.jsx` | Deleted | 0 | 4 | +0/-4 |
| `src/pages/support/SupportCaseReport.jsx` | Deleted | 0 | 4 | +0/-4 |
| `src/pages/support/SupportCaseSubmitted.jsx` | Deleted | 0 | 4 | +0/-4 |
| `src/pages/support/SupportReportPreview.jsx` | Added | 325 | 0 | +325/-0 |
| `src/pages/support/SupportSubmitted.jsx` | Added | 152 | 0 | +152/-0 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 19 | 8 | +19/-8 |
| `src/tasks.json` | Modified | 2 | 2 | ±0 |
| `tests/integration/support-evidence-access.test.js` | Modified | 4 | 4 | ±0 |
| `tests/unit/frontend-support-case.test.js` | Modified | 13 | 0 | +13/-0 |
| `tests/unit/frontend-support-chooser.test.js` | Modified | 30 | 57 | +30/-57 |
| `tests/unit/frontend-support-primitives.test.js` | Modified | 7 | 0 | +7/-0 |
| `tests/unit/frontend-support-report.test.js` | Added | 251 | 0 | +251/-0 |

### What changed per file

- **`README.md`** — modified +4/-4 lines.
- **`server/controllers/documentController.js`** — modified +2/-2 lines.
- **`server/services/documentService.js`** — modified +4/-5 lines.
- **`src/App.jsx`** — modified +4/-4 lines.
- **`src/color palettes css/Support_color_palettes.css`** — renamed from `src/color palettes css/SupportReports_color_palettes.css` +1/-1 lines.
- **`src/color palettes css/index.css`** — modified +1/-1 lines.
- **`src/components/support/StageRail.jsx`** — modified +2/-1 lines.
- **`src/pages/SupportReports.jsx`** — deleted +0/-2273 lines.
- **`src/pages/support/SupportCase.jsx`** — deleted +0/-4 lines.
- **`src/pages/support/SupportCaseReport.jsx`** — deleted +0/-4 lines.
- **`src/pages/support/SupportCaseSubmitted.jsx`** — deleted +0/-4 lines.
- **`src/pages/support/SupportReportPreview.jsx`** — added Adds/changes `safeExternalUrl, splitReportSections, function`. +325/-0 lines.
- **`src/pages/support/SupportSubmitted.jsx`** — added Adds/changes `deliveryPill, function`. +152/-0 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified +19/-8 lines.
- **`src/tasks.json`** — modified +2/-2 lines.
- **`tests/integration/support-evidence-access.test.js`** — modified +4/-4 lines.
- **`tests/unit/frontend-support-case.test.js`** — modified +13/-0 lines.
- **`tests/unit/frontend-support-chooser.test.js`** — modified +30/-57 lines.
- **`tests/unit/frontend-support-primitives.test.js`** — modified +7/-0 lines.
- **`tests/unit/frontend-support-report.test.js`** — added Adds/changes `renderReport, renderSubmitted`. +251/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 20; **+821/-2374**.
- **Areas touched:** docs/history 1 file(s), src/server/shared 14 file(s), tests 5 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: premium report preview + submission confirmation; drop legacy SupportReports. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 0966 — premium investigation workspace route.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: 1.
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
