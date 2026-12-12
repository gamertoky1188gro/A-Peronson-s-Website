# Commit 1024 — 435d6a3
| Field | Value |
|-------|-------|
| **Commit Number** | 1024 |
| **Commit Hash** | 435d6a33276b49536d1b6d88188d23836c15e2a2 |
| **Parent Hash** | c7bc37e99174f9efd49fdc45362a0fba79d24beb |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 22:14:48 |
| **Files Changed** | 9 |
| **Additions** | 515 |
| **Deletions** | 361 |
| **Net Change** | +515/-361 |
| **Merge Commit** | No |

## Fold in the independent WCAG AA audit

Fold in the independent WCAG AA audit. (9 file(s) changed, +515/-361).

Original commit message: “fix(a11y): fold in the independent WCAG AA audit”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `src/components/support/Composer.jsx` | Modified | 20 | 20 | ±0 |
| `src/components/support/EvidenceViewerModal.jsx` | Modified | 39 | 35 | +39/-35 |
| `src/components/support/InvestigationModelPicker.jsx` | Modified | 12 | 8 | +12/-8 |
| `src/hooks/useModalFocus.js` | Added | 93 | 0 | +93/-0 |
| `src/pages/admin/sections/AdminAISection.jsx` | Modified | 59 | 28 | +59/-28 |
| `src/pages/support/SupportLanding.jsx` | Modified | 71 | 71 | ±0 |
| `src/pages/support/SupportReportPreview.jsx` | Modified | 16 | 7 | +16/-7 |
| `src/pages/support/SupportSubmitted.jsx` | Modified | 21 | 20 | +21/-20 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 184 | 172 | +184/-172 |

### What changed per file

- **`src/components/support/Composer.jsx`** — modified +20/-20 lines.
- **`src/components/support/EvidenceViewerModal.jsx`** — modified +39/-35 lines.
- **`src/components/support/InvestigationModelPicker.jsx`** — modified +12/-8 lines.
- **`src/hooks/useModalFocus.js`** — added Adds/changes `useModalFocus, onKeyDown`. +93/-0 lines.
- **`src/pages/admin/sections/AdminAISection.jsx`** — modified +59/-28 lines.
- **`src/pages/support/SupportLanding.jsx`** — modified +71/-71 lines.
- **`src/pages/support/SupportReportPreview.jsx`** — modified +16/-7 lines.
- **`src/pages/support/SupportSubmitted.jsx`** — modified +21/-20 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified +184/-172 lines.

## Detailed Diff Analysis

- **Files changed:** 9; **+515/-361**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 9 file(s), tests 0 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: fold in the independent WCAG AA audit. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas.

## Relationship to Surrounding Commits

- **Follows:** 1023 — relative Vite base broke every local deep link.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
