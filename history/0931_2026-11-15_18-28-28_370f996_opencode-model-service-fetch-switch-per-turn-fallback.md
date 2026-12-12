# Commit 0931 — 370f996
| Field | Value |
|-------|-------|
| **Commit Number** | 0931 |
| **Commit Hash** | 370f9960732c5e2cbbe080a8779ca3dafdc6dd65 |
| **Parent Hash** | c57598f3832aef1178fc92b98c9e39be6cf66731 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-15 18:28:28 |
| **Files Changed** | 3 |
| **Additions** | 463 |
| **Deletions** | 6 |
| **Net Change** | +463/-6 |
| **Merge Commit** | No |

## Opencode model service — fetch, switch, per-turn fallback

Opencode model service — fetch, switch, per-turn fallback. (3 file(s) changed, +463/-6).

Original commit message: “feat(assistant): opencode model service — fetch, switch, per-turn fallback”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `docs/superpowers/specs/2026-11-15-opencode-model-switching-design.md` | Modified | 4 | 6 | +4/-6 |
| `server/services/opencodeModelService.js` | Added | 239 | 0 | +239/-0 |
| `tests/unit/server-opencode-model-service.test.js` | Added | 220 | 0 | +220/-0 |

### What changed per file

- **`docs/superpowers/specs/2026-11-15-opencode-model-switching-design.md`** — modified +4/-6 lines.
- **`server/services/opencodeModelService.js`** — added Adds/changes `fetchAvailableModels, readAdminPick, getActiveModel`. +239/-0 lines.
- **`tests/unit/server-opencode-model-service.test.js`** — added Adds/changes `assistantMsg, makeClient`. +220/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 3; **+463/-6**.
- **Areas touched:** docs/history 1 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: opencode model service — fetch, switch, per-turn fallback. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 0930 — fix fallback test mock, add timeout test, drop unused import.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
