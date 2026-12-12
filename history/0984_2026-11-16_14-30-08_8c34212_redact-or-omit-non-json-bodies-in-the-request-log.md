# Commit 0984 — 8c34212
| Field | Value |
|-------|-------|
| **Commit Number** | 0984 |
| **Commit Hash** | 8c34212e12d72455bfe156880975f046b3f7713a |
| **Parent Hash** | 4d172c43439caa065e5913941157935a47f685a2 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 14:30:08 |
| **Files Changed** | 2 |
| **Additions** | 37 |
| **Deletions** | 3 |
| **Net Change** | +37/-3 |
| **Merge Commit** | No |

## Redact or omit non-JSON bodies in the request log

Redact or omit non-JSON bodies in the request log. (2 file(s) changed, +37/-3).

Original commit message: “security(logs): redact or omit non-JSON bodies in the request log”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/middleware/requestCapture.js` | Modified | 20 | 2 | +20/-2 |
| `tests/unit/server-request-capture-redaction.test.js` | Modified | 17 | 1 | +17/-1 |

### What changed per file

- **`server/middleware/requestCapture.js`** — modified Adds/changes `redactRawBody`. +20/-2 lines.
- **`tests/unit/server-request-capture-redaction.test.js`** — modified +17/-1 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+37/-3**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Security hardening: redact or omit non-JSON bodies in the request log. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Reduces attack surface or credential exposure; tradeoffs may include stricter flows for legitimate users.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0983 — redact credentials persisted to disk and streamed logs.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
