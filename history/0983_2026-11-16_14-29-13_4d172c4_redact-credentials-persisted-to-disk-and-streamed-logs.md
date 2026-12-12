# Commit 0983 — 4d172c4
| Field | Value |
|-------|-------|
| **Commit Number** | 0983 |
| **Commit Hash** | 4d172c43439caa065e5913941157935a47f685a2 |
| **Parent Hash** | b3dd68bb0cf77486d8e3ced0c0da9e1de9f21fe6 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 14:29:13 |
| **Files Changed** | 6 |
| **Additions** | 84 |
| **Deletions** | 17 |
| **Net Change** | +84/-17 |
| **Merge Commit** | No |

## Redact credentials persisted to disk and streamed logs

Redact credentials persisted to disk and streamed logs. (6 file(s) changed, +84/-17).

Original commit message: “security(logs): redact credentials persisted to disk and streamed logs”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/middleware/errorHandler.js` | Modified | 1 | 1 | ±0 |
| `server/middleware/requestCapture.js` | Modified | 27 | 5 | +27/-5 |
| `server/middleware/requestLogger.js` | Modified | 1 | 1 | ±0 |
| `src/components/chat/FileAttachmentCard.jsx` | Modified | 2 | 3 | +2/-3 |
| `tests/integration/investigation-readonly.test.js` | Modified | 16 | 7 | +16/-7 |
| `tests/unit/server-request-capture-redaction.test.js` | Added | 37 | 0 | +37/-0 |

### What changed per file

- **`server/middleware/errorHandler.js`** — modified +1/-1 lines.
- **`server/middleware/requestCapture.js`** — modified Adds/changes `redactBodyValue, pathOnly`. +27/-5 lines.
- **`server/middleware/requestLogger.js`** — modified +1/-1 lines.
- **`src/components/chat/FileAttachmentCard.jsx`** — modified +2/-3 lines.
- **`tests/integration/investigation-readonly.test.js`** — modified +16/-7 lines.
- **`tests/unit/server-request-capture-redaction.test.js`** — added +37/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 6; **+84/-17**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 4 file(s), tests 2 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Security hardening: redact credentials persisted to disk and streamed logs. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Reduces attack surface or credential exposure; tradeoffs may include stricter flows for legitimate users.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0982 — native V2 ordered-permissions frontmatter.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
