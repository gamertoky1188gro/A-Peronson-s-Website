# Commit 1067 — 0fa66c6
| Field | Value |
|-------|-------|
| **Commit Number** | 1067 |
| **Commit Hash** | 0fa66c651f1027dd10c540b9cd2009c03b3e23d5 |
| **Parent Hash** | 55f45e8f76132a53fa0375daf5c7db652f42f591 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-20 14:07:14 |
| **Files Changed** | 4 |
| **Additions** | 70 |
| **Deletions** | 92 |
| **Net Change** | +70/-92 |
| **Merge Commit** | No |

## Lock down investigation runtime — MCP opt-in, dir-excluded file reads

Lock down investigation runtime — MCP opt-in, dir-excluded file reads. (4 file(s) changed, +70/-92).

Original commit message: “fix(support): lock down investigation runtime — MCP opt-in, dir-excluded file reads”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.opencode/agents/investigator.md` | Modified | 54 | 6 | +54/-6 |
| `.opencode/opencode.json` | Modified | 1 | 32 | +1/-32 |
| `tests/unit/server-investigation-mcp.test.js` | Modified | 7 | 28 | +7/-28 |
| `tests/unit/server-investigation-runtime-config.test.js` | Modified | 8 | 26 | +8/-26 |

### What changed per file

- **`.opencode/agents/investigator.md`** — modified +54/-6 lines.
- **`.opencode/opencode.json`** — modified +1/-32 lines.
- **`tests/unit/server-investigation-mcp.test.js`** — modified +7/-28 lines.
- **`tests/unit/server-investigation-runtime-config.test.js`** — modified +8/-26 lines.

## Detailed Diff Analysis

- **Files changed:** 4; **+70/-92**.
- **Areas touched:** docs/history 1 file(s), src/server/shared 0 file(s), tests 2 file(s), config/CI 1 file(s).

## Why This Change Was Needed

Corrects a defect or behaviour problem: lock down investigation runtime — MCP opt-in, dir-excluded file reads. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Targeted correction; risk is mainly regression in adjacent behaviour, which is why the accompanying tests/manual checks matter.

## Impact Analysis

Tests are updated/added alongside the change (see Files Changed). Build/deployment/CI configuration affected — verify the pipeline still passes. Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 1066 — persist token session across page visits.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
