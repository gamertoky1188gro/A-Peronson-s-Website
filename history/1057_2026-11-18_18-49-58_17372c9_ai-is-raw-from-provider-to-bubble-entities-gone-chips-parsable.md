# Commit 1057 — 17372c9
| Field | Value |
|-------|-------|
| **Commit Number** | 1057 |
| **Commit Hash** | 17372c940c7682a0430c5a1f714b247ff9a048b7 |
| **Parent Hash** | a5556613e8cebd192316a743fadd9042d06fb91f |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-18 18:49:58 |
| **Files Changed** | 4 |
| **Additions** | 63 |
| **Deletions** | 8 |
| **Net Change** | +63/-8 |
| **Merge Commit** | No |

## AI is raw from provider to bubble — entities gone, Chips parsable

AI is raw from provider to bubble — entities gone, Chips parsable. (4 file(s) changed, +63/-8).

Original commit message: “fix(support): AI is raw from provider to bubble — entities gone, Chips parsable”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/controllers/caseController.js` | Modified | 13 | 2 | +13/-2 |
| `server/services/caseConversationService.js` | Modified | 14 | 3 | +14/-3 |
| `server/services/caseService.js` | Modified | 9 | 1 | +9/-1 |
| `server/services/clarificationOpencodeProvider.js` | Modified | 27 | 2 | +27/-2 |

### What changed per file

- **`server/controllers/caseController.js`** — modified Adds/changes `boundAssistantReply`. +13/-2 lines.
- **`server/services/caseConversationService.js`** — modified Adds/changes `boundPlain`. +14/-3 lines.
- **`server/services/caseService.js`** — modified +9/-1 lines.
- **`server/services/clarificationOpencodeProvider.js`** — modified +27/-2 lines.

## Detailed Diff Analysis

- **Files changed:** 4; **+63/-8**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 4 file(s), tests 0 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: aI is raw from provider to bubble — entities gone, Chips parsable. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas.

## Relationship to Surrounding Commits

- **Follows:** 1056 — live-broadcast the intake reply as the buyer waits.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
