# Commit 1094 — caf2796
| Field | Value |
|-------|-------|
| **Commit Number** | 1094 |
| **Commit Hash** | caf279660bd474bb8a24fbcc427ad3ba9a6d8808 |
| **Parent Hash** | 698b3f6c2019dca1179360ec099ec77f2e26b6eb |
| **Author** | Tokyi |
| **Date/Time** | 2026-12-03 19:43:18 |
| **Files Changed** | 5 |
| **Additions** | 152 |
| **Deletions** | 53 |
| **Net Change** | +152/-53 |
| **Merge Commit** | No |

## Reindex real rows and fall back when ids do not resolve

Reindex real rows and fall back when ids do not resolve. (5 file(s) changed, +152/-53).

Original commit message: “fix(opensearch): reindex real rows and fall back when ids do not resolve”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `scripts/ci/opensearch-documents.js` | Added | 70 | 0 | +70/-0 |
| `scripts/ci/reindex-opensearch.mjs` | Modified | 20 | 47 | +20/-47 |
| `server/controllers/productController.js` | Modified | 8 | 3 | +8/-3 |
| `server/controllers/requirementController.js` | Modified | 8 | 3 | +8/-3 |
| `tests/unit/server-opensearch-documents.test.js` | Added | 46 | 0 | +46/-0 |

### What changed per file

- **`scripts/ci/opensearch-documents.js`** — added Adds/changes `toProductDocument, toRequirementDocument`. +70/-0 lines.
- **`scripts/ci/reindex-opensearch.mjs`** — modified +20/-47 lines.
- **`server/controllers/productController.js`** — modified +8/-3 lines.
- **`server/controllers/requirementController.js`** — modified +8/-3 lines.
- **`tests/unit/server-opensearch-documents.test.js`** — added +46/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 5; **+152/-53**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 2 file(s), tests 1 file(s), config/CI 0 file(s), other 2 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: reindex real rows and fall back when ids do not resolve. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1093 — declare dotenv used by CI reindex script.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
