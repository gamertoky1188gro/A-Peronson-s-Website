# Commit 0973 — 5609227
| Field | Value |
|-------|-------|
| **Commit Number** | 0973 |
| **Commit Hash** | 5609227cef885d36703f7113fae1f48dc1e8376c |
| **Parent Hash** | e970cdd84a435d4daa48984ede9ca096954b8643 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 12:05:19 |
| **Files Changed** | 3 |
| **Additions** | 147 |
| **Deletions** | 3 |
| **Net Change** | +147/-3 |
| **Merge Commit** | No |

## Read-only MCP wiring + local skills/plugins in the isolated runtime

Read-only MCP wiring + local skills/plugins in the isolated runtime. (3 file(s) changed, +147/-3).

Original commit message: “feat(investigation): read-only MCP wiring + local skills/plugins in the isolated runtime”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `server/services/investigation/opencodeRuntime.js` | Modified | 5 | 1 | +5/-1 |
| `server/services/investigation/runtimeConfig.js` | Modified | 99 | 2 | +99/-2 |
| `tests/unit/server-investigation-mcp.test.js` | Added | 43 | 0 | +43/-0 |

### What changed per file

- **`server/services/investigation/opencodeRuntime.js`** — modified +5/-1 lines.
- **`server/services/investigation/runtimeConfig.js`** — modified Adds/changes `MCP_SERVERS, MCP_TOOL_ALLOWLISTS, buildInvestigationConfig`. +99/-2 lines.
- **`tests/unit/server-investigation-mcp.test.js`** — added +43/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+147/-3**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 2 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: read-only MCP wiring + local skills/plugins in the isolated runtime. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0972 — support MCP read-only wiring (Phase 4).

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
