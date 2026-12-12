# Commit 0994 — 92f09e2
| Field | Value |
|-------|-------|
| **Commit Number** | 0994 |
| **Commit Hash** | 92f09e219f89a15fe4d89e9bb9b7f06ccad6eeaf |
| **Parent Hash** | ca76653e725bcdca830708b93c85d9bf0b8a1e88 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 15:07:26 |
| **Files Changed** | 5 |
| **Additions** | 123 |
| **Deletions** | 107 |
| **Net Change** | +123/-107 |
| **Merge Commit** | No |

## Merge owner-approved MCP servers into the project config

Merge owner-approved MCP servers into the project config. (5 file(s) changed, +123/-107).

Original commit message: “feat(investigation): merge owner-approved MCP servers into the project config”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.opencode/README.md` | Modified | 23 | 27 | +23/-27 |
| `.opencode/opencode.json` | Modified | 32 | 1 | +32/-1 |
| `.opencode/opencode.mcp.optional.json` | Modified | 15 | 42 | +15/-42 |
| `tests/unit/server-investigation-mcp.test.js` | Modified | 30 | 30 | ±0 |
| `tests/unit/server-investigation-runtime-config.test.js` | Modified | 23 | 7 | +23/-7 |

### What changed per file

- **`.opencode/README.md`** — modified +23/-27 lines.
- **`.opencode/opencode.json`** — modified +32/-1 lines.
- **`.opencode/opencode.mcp.optional.json`** — modified +15/-42 lines.
- **`tests/unit/server-investigation-mcp.test.js`** — modified +30/-30 lines.
- **`tests/unit/server-investigation-runtime-config.test.js`** — modified +23/-7 lines.

## Detailed Diff Analysis

- **Files changed:** 5; **+123/-107**.
- **Areas touched:** docs/history 1 file(s), src/server/shared 0 file(s), tests 2 file(s), config/CI 2 file(s).

## Why This Change Was Needed

New functionality for users/developers: merge owner-approved MCP servers into the project config. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Tests are updated/added alongside the change (see Files Changed). Build/deployment/CI configuration affected — verify the pipeline still passes. Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 0993 — spike evidence - assertion fixes, husky routing, admin email gate.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
