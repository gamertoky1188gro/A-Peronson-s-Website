# Commit 1061 — 28c8ba4
| Field | Value |
|-------|-------|
| **Commit Number** | 1061 |
| **Commit Hash** | 28c8ba4072071249b6c9098335ebee2bfdbedff1 |
| **Parent Hash** | 3057dfef088c5a81d9e36cb736c0913bb2822bbf |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-18 20:50:56 |
| **Files Changed** | 3 |
| **Additions** | 52 |
| **Deletions** | 197 |
| **Net Change** | +52/-197 |
| **Merge Commit** | No |

## Investigation report email inlines the full redacted report

Investigation report email inlines the full redacted report. (3 file(s) changed, +52/-197).

Original commit message: “feat(support): investigation report email inlines the full redacted report”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/investigation/delivery.js` | Modified | 30 | 135 | +30/-135 |
| `tests/integration/investigation-delivery.test.js` | Modified | 22 | 61 | +22/-61 |
| `tests/integration/investigation-queue.test.js` | Modified | 0 | 1 | +0/-1 |

### What changed per file

- **`server/services/investigation/delivery.js`** — modified Adds/changes `buildPlainText, buildHtml`. +30/-135 lines.
- **`tests/integration/investigation-delivery.test.js`** — modified +22/-61 lines.
- **`tests/integration/investigation-queue.test.js`** — modified +0/-1 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+52/-197**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 2 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: investigation report email inlines the full redacted report. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 1060 — activity tree pinned below the transcript, not above it.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
