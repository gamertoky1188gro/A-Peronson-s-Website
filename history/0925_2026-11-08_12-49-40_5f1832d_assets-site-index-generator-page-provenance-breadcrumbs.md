# Commit 0925 — 5f1832d
| Field | Value |
|-------|-------|
| **Commit Number** | 0925 |
| **Commit Hash** | 5f1832d4dcd8be55164cec19c7c74c16ba79314a |
| **Parent Hash** | 1c536b653f365ec3be38177f7eb11cec6c4de7bf |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-08 12:49:40 |
| **Files Changed** | 13 |
| **Additions** | 241 |
| **Deletions** | 7 |
| **Net Change** | +241/-7 |
| **Merge Commit** | No |

## Assets, Site-Index generator, page provenance breadcrumbs

Assets, Site-Index generator, page provenance breadcrumbs. (13 file(s) changed, +241/-7).

Original commit message: “feat(wiki): assets, Site-Index generator, page provenance breadcrumbs”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.github/workflows/wiki-sync.yml` | Modified | 1 | 0 | +1/-0 |
| `scripts/sync-wiki.mjs` | Modified | 66 | 7 | +66/-7 |
| `wiki-assets/divider-stitch.svg` | Added | 19 | 0 | +19/-0 |
| `wiki-assets/empty-page.svg` | Added | 11 | 0 | +11/-0 |
| `wiki-assets/empty-search.svg` | Added | 15 | 0 | +15/-0 |
| `wiki-assets/hero-banner.svg` | Added | 46 | 0 | +46/-0 |
| `wiki-assets/logo-mark.svg` | Added | 14 | 0 | +14/-0 |
| `wiki-assets/role-admin.svg` | Added | 11 | 0 | +11/-0 |
| `wiki-assets/role-buyer.svg` | Added | 11 | 0 | +11/-0 |
| `wiki-assets/role-buying-house.svg` | Added | 11 | 0 | +11/-0 |
| `wiki-assets/role-factory.svg` | Added | 11 | 0 | +11/-0 |
| `wiki-assets/role-owner.svg` | Added | 11 | 0 | +11/-0 |
| `wiki-assets/sidebar-logo.svg` | Added | 14 | 0 | +14/-0 |

### What changed per file

- **`.github/workflows/wiki-sync.yml`** — modified +1/-0 lines.
- **`scripts/sync-wiki.mjs`** — modified +66/-7 lines.
- **`wiki-assets/divider-stitch.svg`** — added +19/-0 lines.
- **`wiki-assets/empty-page.svg`** — added +11/-0 lines.
- **`wiki-assets/empty-search.svg`** — added +15/-0 lines.
- **`wiki-assets/hero-banner.svg`** — added +46/-0 lines.
- **`wiki-assets/logo-mark.svg`** — added +14/-0 lines.
- **`wiki-assets/role-admin.svg`** — added +11/-0 lines.
- **`wiki-assets/role-buyer.svg`** — added +11/-0 lines.
- **`wiki-assets/role-buying-house.svg`** — added +11/-0 lines.
- **`wiki-assets/role-factory.svg`** — added +11/-0 lines.
- **`wiki-assets/role-owner.svg`** — added +11/-0 lines.
- **`wiki-assets/sidebar-logo.svg`** — added +14/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 13; **+241/-7**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 0 file(s), tests 0 file(s), config/CI 1 file(s), other 12 file(s).

## Why This Change Was Needed

New functionality for users/developers: assets, Site-Index generator, page provenance breadcrumbs. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Build/deployment/CI configuration affected — verify the pipeline still passes.

## Relationship to Surrounding Commits

- **Follows:** 0924 — backfill commits 0895-0923.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
