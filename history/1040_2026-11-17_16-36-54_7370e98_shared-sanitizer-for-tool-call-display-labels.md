# Commit 1040 — 7370e98
| Field | Value |
|-------|-------|
| **Commit Number** | 1040 |
| **Commit Hash** | 7370e982352eb96b9d2afb661422b5213de64d49 |
| **Parent Hash** | 3c75a6ed51e4968e0d8a681a917a67ffbc475dd3 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 16:36:54 |
| **Files Changed** | 2 |
| **Additions** | 135 |
| **Deletions** | 0 |
| **Net Change** | +135/-0 |
| **Merge Commit** | No |

## Shared sanitizer for tool-call display labels

Shared sanitizer for tool-call display labels. (2 file(s) changed, +135/-0).

Original commit message: “feat(support): shared sanitizer for tool-call display labels”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/investigation/activityLabel.js` | Added | 79 | 0 | +79/-0 |
| `tests/unit/activity-label.test.js` | Added | 56 | 0 | +56/-0 |

### What changed per file

- **`server/services/investigation/activityLabel.js`** — added Adds/changes `sanitizeToolName, sanitizeLabelText, pathBasename`. +79/-0 lines.
- **`tests/unit/activity-label.test.js`** — added +56/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+135/-0**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: shared sanitizer for tool-call display labels. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1039 — never leak a glued TITLE: prefix to the buyer's bubble.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
