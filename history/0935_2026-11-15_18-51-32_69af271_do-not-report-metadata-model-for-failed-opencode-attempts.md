# Commit 0935 — 69af271
| Field | Value |
|-------|-------|
| **Commit Number** | 0935 |
| **Commit Hash** | 69af2710c6aed274221ada6f952f21f6dd3e2bc3 |
| **Parent Hash** | ad8e6ed36abe8dd8bb21b0717552ceeb19b7f133 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 18:51:32 |
| **Files Changed** | 2 |
| **Additions** | 21 |
| **Deletions** | 1 |
| **Net Change** | +21/-1 |
| **Merge Commit** | No |

## Do not report metadata.model for failed opencode attempts

Do not report metadata.model for failed opencode attempts. (2 file(s) changed, +21/-1).

Original commit message: “fix(assistant): do not report metadata.model for failed opencode attempts”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/assistantService.js` | Modified | 4 | 1 | +4/-1 |
| `tests/unit/server-assistant-opencode-metadata.test.js` | Modified | 17 | 0 | +17/-0 |

### What changed per file

- **`server/services/assistantService.js`** — modified +4/-1 lines.
- **`tests/unit/server-assistant-opencode-metadata.test.js`** — modified +17/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 2; **+21/-1**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: do not report metadata.model for failed opencode attempts. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0934 — per-turn model fallback wired into ask + stream paths.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
