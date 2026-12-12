# Commit 1062 — 2da3661
| Field | Value |
|-------|-------|
| **Commit Number** | 1062 |
| **Commit Hash** | 2da3661f907d64a3057e3fdb73fb74a5fab922ce |
| **Parent Hash** | 28c8ba4072071249b6c9098335ebee2bfdbedff1 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-18 21:13:12 |
| **Files Changed** | 4 |
| **Additions** | 269 |
| **Deletions** | 79 |
| **Net Change** | +269/-79 |
| **Merge Commit** | No |

## Investigation report mail renders markdown as real HTML

Investigation report mail renders markdown as real HTML. (4 file(s) changed, +269/-79).

Original commit message: “feat(support): investigation report mail renders markdown as real HTML”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `package-lock.json` | Modified | 184 | 30 | +184/-30 |
| `package.json` | Modified | 1 | 0 | +1/-0 |
| `server/services/investigation/delivery.js` | Modified | 76 | 46 | +76/-46 |
| `tests/integration/investigation-delivery.test.js` | Modified | 8 | 3 | +8/-3 |

### What changed per file

- **`package-lock.json`** — modified +184/-30 lines.
- **`package.json`** — modified +1/-0 lines.
- **`server/services/investigation/delivery.js`** — modified +76/-46 lines.
- **`tests/integration/investigation-delivery.test.js`** — modified +8/-3 lines.

## Detailed Diff Analysis

- **Files changed:** 4; **+269/-79**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 1 file(s), tests 1 file(s), config/CI 2 file(s).

## Why This Change Was Needed

New functionality for users/developers: investigation report mail renders markdown as real HTML. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Build/deployment/CI configuration affected — verify the pipeline still passes.

## Relationship to Surrounding Commits

- **Follows:** 1061 — investigation report email inlines the full redacted report.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
