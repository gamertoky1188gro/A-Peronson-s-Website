# Commit 0955 — 7c6f2d8
| Field | Value |
|-------|-------|
| **Commit Number** | 0955 |
| **Commit Hash** | 7c6f2d834f913b05715aae2cd74390147e1b526f |
| **Parent Hash** | a875fba81b33e42282a349c41112bd9e0607c2dd |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 23:47:31 |
| **Files Changed** | 3 |
| **Additions** | 62 |
| **Deletions** | 19 |
| **Net Change** | +62/-19 |
| **Merge Commit** | No |

## Investigation queue honors case model pick with allowlist + backstop order

Investigation queue honors case model pick with allowlist + backstop order. (3 file(s) changed, +62/-19).

Original commit message: “feat(support): investigation queue honors case model pick with allowlist + backstop order”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/investigation/caseModelChain.js` | Added | 25 | 0 | +25/-0 |
| `server/services/investigationQueue.js` | Modified | 11 | 19 | +11/-19 |
| `tests/unit/server-investigation-case-chain.test.js` | Added | 26 | 0 | +26/-0 |

### What changed per file

- **`server/services/investigation/caseModelChain.js`** — added Adds/changes `computeCaseModelOrder`. +25/-0 lines.
- **`server/services/investigationQueue.js`** — modified Adds/changes `pickCaseModels`. +11/-19 lines.
- **`tests/unit/server-investigation-case-chain.test.js`** — added +26/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+62/-19**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 2 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: investigation queue honors case model pick with allowlist + backstop order. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0954 — buyer model choice drives clarification via warm opencode runtime (8s hard timeout, env-chain fallback).

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
