# Commit 0990 — d295ea5
| Field | Value |
|-------|-------|
| **Commit Number** | 0990 |
| **Commit Hash** | d295ea5add498965a4d558ac3e39fcc8fa10a0a5 |
| **Parent Hash** | 383ed85b11066d2e51d9f2e748e2fb0d00645313 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 14:45:14 |
| **Files Changed** | 8 |
| **Additions** | 59 |
| **Deletions** | 200 |
| **Net Change** | +59/-200 |
| **Merge Commit** | No |

## Remove shell from investigator and assistant

Remove shell from investigator and assistant. (8 file(s) changed, +59/-200).

Original commit message: “security(investigation): remove shell from investigator and assistant”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.opencode/README.md` | Modified | 1 | 1 | ±0 |
| `.opencode/agents/assistant.md` | Modified | 2 | 88 | +2/-88 |
| `.opencode/agents/investigator.md` | Modified | 5 | 97 | +5/-97 |
| `AGENTS.md` | Modified | 10 | 0 | +10/-0 |
| `docs/rollout/2026-11-15-support-two-mode-migration.md` | Modified | 32 | 0 | +32/-0 |
| `server/services/investigation/report.js` | Modified | 2 | 2 | ±0 |
| `tests/integration/investigation-readonly.test.js` | Modified | 2 | 1 | +2/-1 |
| `tests/unit/server-investigation-runtime-config.test.js` | Modified | 5 | 11 | +5/-11 |

### What changed per file

- **`.opencode/README.md`** — modified +1/-1 lines.
- **`.opencode/agents/assistant.md`** — modified +2/-88 lines.
- **`.opencode/agents/investigator.md`** — modified +5/-97 lines.
- **`AGENTS.md`** — modified +10/-0 lines.
- **`docs/rollout/2026-11-15-support-two-mode-migration.md`** — modified +32/-0 lines.
- **`server/services/investigation/report.js`** — modified +2/-2 lines.
- **`tests/integration/investigation-readonly.test.js`** — modified +2/-1 lines.
- **`tests/unit/server-investigation-runtime-config.test.js`** — modified +5/-11 lines.

## Detailed Diff Analysis

- **Files changed:** 8; **+59/-200**.
- **Areas touched:** docs/history 5 file(s), src/server/shared 1 file(s), tests 2 file(s), config/CI 0 file(s).

## Why This Change Was Needed

Security hardening: remove shell from investigator and assistant. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Reduces attack surface or credential exposure; tradeoffs may include stricter flows for legitimate users.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 0989 — pre-commit gate never ran anywhere; husky routing + flake note.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
