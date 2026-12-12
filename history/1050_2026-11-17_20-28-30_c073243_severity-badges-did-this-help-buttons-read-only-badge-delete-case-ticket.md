# Commit 1050 — c073243
| Field | Value |
|-------|-------|
| **Commit Number** | 1050 |
| **Commit Hash** | c073243ae06260bca0e680aad42ac8716025ae58 |
| **Parent Hash** | 9bba15c19fea2a9bf27c4820ae3f58a877373ca1 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-17 20:28:30 |
| **Files Changed** | 8 |
| **Additions** | 460 |
| **Deletions** | 16 |
| **Net Change** | +460/-16 |
| **Merge Commit** | No |

## Severity badges, did-this-help buttons, read-only badge, delete case, ticket preview, read-only shell

Severity badges, did-this-help buttons, read-only badge, delete case, ticket preview, read-only shell. (8 file(s) changed, +460/-16).

Original commit message: “feat(support): severity badges, did-this-help buttons, read-only badge, delete case, ticket preview, read-only shell”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.opencode/agents/investigator.md` | Modified | 45 | 3 | +45/-3 |
| `AGENTS.md` | Modified | 9 | 0 | +9/-0 |
| `qa-screenshots/support-didthishelp-read-only.png` | Added | - | - | - |
| `server/services/caseConversationService.js` | Modified | 10 | 0 | +10/-0 |
| `server/services/investigation/agents.js` | Modified | 4 | 3 | +4/-3 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 348 | 6 | +348/-6 |
| `tests/integration/investigation-readonly.test.js` | Modified | 4 | 1 | +4/-1 |
| `tests/unit/server-investigation-runtime-config.test.js` | Modified | 40 | 3 | +40/-3 |

### What changed per file

- **`.opencode/agents/investigator.md`** — modified +45/-3 lines.
- **`AGENTS.md`** — modified +9/-0 lines.
- **`qa-screenshots/support-didthishelp-read-only.png`** — added +-/-- lines.
- **`server/services/caseConversationService.js`** — modified +10/-0 lines.
- **`server/services/investigation/agents.js`** — modified +4/-3 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified Adds/changes `parseStructuredBlocks, BubbleRichBody, MessageBubble`. +348/-6 lines.
- **`tests/integration/investigation-readonly.test.js`** — modified +4/-1 lines.
- **`tests/unit/server-investigation-runtime-config.test.js`** — modified +40/-3 lines.

## Detailed Diff Analysis

- **Files changed:** 8; **+460/-16**.
- **Areas touched:** docs/history 2 file(s), src/server/shared 3 file(s), tests 2 file(s), config/CI 0 file(s), other 1 file(s).

## Why This Change Was Needed

New functionality for users/developers: severity badges, did-this-help buttons, read-only badge, delete case, ticket preview, read-only shell. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 1049 — drop the static role strip on /buyer-requests.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: 1 entry reported as `-` line counts by git.
- Build output (`dist/`) files: none.
