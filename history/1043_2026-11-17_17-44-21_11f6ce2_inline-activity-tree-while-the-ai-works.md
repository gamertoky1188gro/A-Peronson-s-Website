# Commit 1043 — 11f6ce2
| Field | Value |
|-------|-------|
| **Commit Number** | 1043 |
| **Commit Hash** | 11f6ce21dc3a69e837b787ad219dfff1e3b93349 |
| **Parent Hash** | f55f7388bc83f88f65fa713ce724780a93d091df |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 17:44:21 |
| **Files Changed** | 6 |
| **Additions** | 320 |
| **Deletions** | 27 |
| **Net Change** | +320/-27 |
| **Merge Commit** | No |

## Inline activity tree while the AI works

Inline activity tree while the AI works. (6 file(s) changed, +320/-27).

Original commit message: “feat(support): inline activity tree while the AI works”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `src/components/support/ActivityTree.jsx` | Added | 81 | 0 | +81/-0 |
| `src/hooks/useSupportCase.js` | Modified | 78 | 0 | +78/-0 |
| `src/lib/caseRealtime.js` | Modified | 4 | 3 | +4/-3 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 4 | 0 | +4/-0 |
| `tests/unit/frontend-support-activity-tree.test.js` | Added | 43 | 0 | +43/-0 |
| `tests/unit/frontend-support-case.test.js` | Modified | 110 | 24 | +110/-24 |

### What changed per file

- **`src/components/support/ActivityTree.jsx`** — added Adds/changes `summarize, ActivityTree`. +81/-0 lines.
- **`src/hooks/useSupportCase.js`** — modified Adds/changes `upsertActivityRow, seedActivityFromInvestigations`. +78/-0 lines.
- **`src/lib/caseRealtime.js`** — modified +4/-3 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified +4/-0 lines.
- **`tests/unit/frontend-support-activity-tree.test.js`** — added +43/-0 lines.
- **`tests/unit/frontend-support-case.test.js`** — modified +110/-24 lines.

## Detailed Diff Analysis

- **Files changed:** 6; **+320/-27**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 4 file(s), tests 2 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: inline activity tree while the AI works. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1042 — expose a narrow investigations projection on GET case.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
