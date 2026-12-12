# Commit 0980 — ab1a893
| Field | Value |
|-------|-------|
| **Commit Number** | 0980 |
| **Commit Hash** | ab1a893c6ccf68226afa7099ebf2f126aaeb44c3 |
| **Parent Hash** | 33b89333d659b170e364a8afe011c9478a52e5e1 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 14:00:43 |
| **Files Changed** | 17 |
| **Additions** | 748 |
| **Deletions** | 837 |
| **Net Change** | +748/-837 |
| **Merge Commit** | No |

## Investigation lockdown moves out of the operator's opencode path

Investigation lockdown moves out of the operator's opencode path. (17 file(s) changed, +748/-837).

Original commit message: “Investigation lockdown moves out of the operator's opencode path”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.opencode/README.md` | Added | 31 | 0 | +31/-0 |
| `.opencode/agents/assistant.md` | Added | 66 | 0 | +66/-0 |
| `.opencode/agents/investigator.md` | Added | 117 | 0 | +117/-0 |
| `.opencode/opencode.json` | Added | 3 | 0 | +3/-0 |
| `.opencode/opencode.mcp.optional.json` | Added | 44 | 0 | +44/-0 |
| `AGENTS.md` | Modified | 20 | 0 | +20/-0 |
| `docs/rollout/2026-11-15-support-two-mode-migration.md` | Modified | 110 | 0 | +110/-0 |
| `server/services/assistantService.js` | Modified | 22 | 43 | +22/-43 |
| `server/services/investigation/opencodeRuntime.js` | Modified | 26 | 73 | +26/-73 |
| `server/services/investigation/report.js` | Modified | 78 | 1 | +78/-1 |
| `server/services/investigation/runtimeConfig.js` | Modified | 37 | 223 | +37/-223 |
| `server/services/investigationQueue.js` | Modified | 0 | 2 | +0/-2 |
| `tests/integration/investigation-readonly.test.js` | Modified | 6 | 23 | +6/-23 |
| `tests/unit/server-assistant-opencode-isolation.test.js` | Modified | 25 | 92 | +25/-92 |
| `tests/unit/server-investigation-mcp.test.js` | Modified | 49 | 48 | +49/-48 |
| `tests/unit/server-investigation-report.test.js` | Modified | 28 | 0 | +28/-0 |
| `tests/unit/server-investigation-runtime-config.test.js` | Modified | 86 | 332 | +86/-332 |

### What changed per file

- **`.opencode/README.md`** — added +31/-0 lines.
- **`.opencode/agents/assistant.md`** — added +66/-0 lines.
- **`.opencode/agents/investigator.md`** — added +117/-0 lines.
- **`.opencode/opencode.json`** — added +3/-0 lines.
- **`.opencode/opencode.mcp.optional.json`** — added +44/-0 lines.
- **`AGENTS.md`** — modified +20/-0 lines.
- **`docs/rollout/2026-11-15-support-two-mode-migration.md`** — modified Adds/changes `reads`. +110/-0 lines.
- **`server/services/assistantService.js`** — modified +22/-43 lines.
- **`server/services/investigation/opencodeRuntime.js`** — modified Adds/changes `buildRuntimeEnv, buildAssistantRuntimeEnv`. +26/-73 lines.
- **`server/services/investigation/report.js`** — modified Adds/changes `renderSourcesSection`. +78/-1 lines.
- **`server/services/investigation/runtimeConfig.js`** — modified Adds/changes `buildInvestigationConfig, matchesPattern`. +37/-223 lines.
- **`server/services/investigationQueue.js`** — modified +0/-2 lines.
- **`tests/integration/investigation-readonly.test.js`** — modified +6/-23 lines.
- **`tests/unit/server-assistant-opencode-isolation.test.js`** — modified +25/-92 lines.
- **`tests/unit/server-investigation-mcp.test.js`** — modified +49/-48 lines.
- **`tests/unit/server-investigation-report.test.js`** — modified +28/-0 lines.
- **`tests/unit/server-investigation-runtime-config.test.js`** — modified +86/-332 lines.

## Detailed Diff Analysis

- **Files changed:** 17; **+748/-837**.
- **Areas touched:** docs/history 5 file(s), src/server/shared 5 file(s), tests 5 file(s), config/CI 2 file(s).

## Why This Change Was Needed

Repository maintenance: investigation lockdown moves out of the operator's opencode path. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Neutral to useful. Maintenance commit; value depends on whether it removes friction (cleanup, rebuilds, version bumps) without hiding substantive changes.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Build/deployment/CI configuration affected — verify the pipeline still passes. Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 0979 — phase 4 MCP wiring - env keys, render sync:false, rollout note.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
