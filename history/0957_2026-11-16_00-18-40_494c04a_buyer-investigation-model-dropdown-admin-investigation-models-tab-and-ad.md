# Commit 0957 — 494c04a
| Field | Value |
|-------|-------|
| **Commit Number** | 0957 |
| **Commit Hash** | 494c04a482d60fa01b5e1b593102b972421c1f7d |
| **Parent Hash** | a2c895d20b9042c10e9b1d56e33e997472505944 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 00:18:40 |
| **Files Changed** | 7 |
| **Additions** | 577 |
| **Deletions** | 3 |
| **Net Change** | +577/-3 |
| **Merge Commit** | No |

## Buyer investigation-model dropdown + admin Investigation Models tab (and admin handler extension)

Buyer investigation-model dropdown + admin Investigation Models tab (and admin handler extension). (7 file(s) changed, +577/-3).

Original commit message: “feat(support): buyer investigation-model dropdown + admin Investigation Models tab (and admin handler extension)”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/adminSupportModelController.js` | Modified | 9 | 1 | +9/-1 |
| `server/services/investigation/investigationModelConfigService.js` | Modified | 2 | 2 | ±0 |
| `src/components/support/InvestigationModelPicker.jsx` | Added | 135 | 0 | +135/-0 |
| `src/pages/SupportReports.jsx` | Modified | 8 | 0 | +8/-0 |
| `src/pages/admin/sections/AdminAISection.jsx` | Modified | 287 | 0 | +287/-0 |
| `tests/unit/frontend-support-model-picker.test.js` | Added | 121 | 0 | +121/-0 |
| `tests/unit/server-case-model-route.test.js` | Modified | 15 | 0 | +15/-0 |

### What changed per file

- **`server/controllers/adminSupportModelController.js`** — modified +9/-1 lines.
- **`server/services/investigation/investigationModelConfigService.js`** — modified Adds/changes `getInvestigationModelConfig`. +2/-2 lines.
- **`src/components/support/InvestigationModelPicker.jsx`** — added Adds/changes `function, handleChange`. +135/-0 lines.
- **`src/pages/SupportReports.jsx`** — modified +8/-0 lines.
- **`src/pages/admin/sections/AdminAISection.jsx`** — modified Adds/changes `fetchModelsAdmin, toggleAllowedModel, saveModelsAdmin`. +287/-0 lines.
- **`tests/unit/frontend-support-model-picker.test.js`** — added +121/-0 lines.
- **`tests/unit/server-case-model-route.test.js`** — modified +15/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 7; **+577/-3**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 5 file(s), tests 2 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: buyer investigation-model dropdown + admin Investigation Models tab (and admin handler extension). (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0956 — case model_id column + buyer/admin model routes.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
