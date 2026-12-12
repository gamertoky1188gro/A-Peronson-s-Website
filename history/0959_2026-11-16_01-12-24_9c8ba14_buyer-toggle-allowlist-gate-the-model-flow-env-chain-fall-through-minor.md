# Commit 0959 — 9c8ba14
| Field | Value |
|-------|-------|
| **Commit Number** | 0959 |
| **Commit Hash** | 9c8ba141de90738212bf23baa3c6da9b83f054b9 |
| **Parent Hash** | 2e7f0344741dcd937f88d92f713e0c1ab6265563 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 01:12:24 |
| **Files Changed** | 9 |
| **Additions** | 186 |
| **Deletions** | 36 |
| **Net Change** | +186/-36 |
| **Merge Commit** | No |

## Buyer toggle + allowlist gate the model flow; env-chain fall-through; minor picker/admin polish

Buyer toggle + allowlist gate the model flow; env-chain fall-through; minor picker/admin polish. (9 file(s) changed, +186/-36).

Original commit message: “fix(support): buyer toggle + allowlist gate the model flow; env-chain fall-through; minor picker/admin polish”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/adminSupportModelController.js` | Modified | 2 | 2 | ±0 |
| `server/controllers/caseController.js` | Modified | 12 | 2 | +12/-2 |
| `server/services/caseConversationService.js` | Modified | 40 | 9 | +40/-9 |
| `server/services/investigation/caseModelChain.js` | Modified | 18 | 0 | +18/-0 |
| `server/services/investigationQueue.js` | Modified | 8 | 3 | +8/-3 |
| `src/components/support/InvestigationModelPicker.jsx` | Modified | 34 | 20 | +34/-20 |
| `tests/unit/server-case-clarification-fallback.test.js` | Added | 24 | 0 | +24/-0 |
| `tests/unit/server-case-model-effective.test.js` | Added | 47 | 0 | +47/-0 |
| `tests/unit/server-case-model-route.test.js` | Modified | 1 | 0 | +1/-0 |

### What changed per file

- **`server/controllers/adminSupportModelController.js`** — modified +2/-2 lines.
- **`server/controllers/caseController.js`** — modified +12/-2 lines.
- **`server/services/caseConversationService.js`** — modified +40/-9 lines.
- **`server/services/investigation/caseModelChain.js`** — modified Adds/changes `effectiveCaseModelId`. +18/-0 lines.
- **`server/services/investigationQueue.js`** — modified +8/-3 lines.
- **`src/components/support/InvestigationModelPicker.jsx`** — modified +34/-20 lines.
- **`tests/unit/server-case-clarification-fallback.test.js`** — added +24/-0 lines.
- **`tests/unit/server-case-model-effective.test.js`** — added +47/-0 lines.
- **`tests/unit/server-case-model-route.test.js`** — modified +1/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 9; **+186/-36**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 6 file(s), tests 3 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: buyer toggle + allowlist gate the model flow; env-chain fall-through; minor picker/admin polish. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0958 — phase 2 model_id + migration notes.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
