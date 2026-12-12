# Commit 0962 — 7f4acab
| Field | Value |
|-------|-------|
| **Commit Number** | 0962 |
| **Commit Hash** | 7f4acabafa599286828c2f53cb2ec5ca7ba0814b |
| **Parent Hash** | 08c3c2c70b04fe635f37be9ec8bc3c75e0c8cc57 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-16 02:14:12 |
| **Files Changed** | 13 |
| **Additions** | 903 |
| **Deletions** | 18 |
| **Net Change** | +903/-18 |
| **Merge Commit** | No |

## Shared premium UI primitives + in-memory token session

Shared premium UI primitives + in-memory token session. (13 file(s) changed, +903/-18).

Original commit message: “feat(support): shared premium UI primitives + in-memory token session”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `src/components/support/CaseShell.jsx` | Added | 48 | 0 | +48/-0 |
| `src/components/support/Composer.jsx` | Added | 200 | 0 | +200/-0 |
| `src/components/support/EvidenceViewerModal.jsx` | Added | 220 | 0 | +220/-0 |
| `src/components/support/GlassCard.jsx` | Added | 23 | 0 | +23/-0 |
| `src/components/support/InvestigationModelPicker.jsx` | Modified | 7 | 18 | +7/-18 |
| `src/components/support/ModelBadge.jsx` | Added | 27 | 0 | +27/-0 |
| `src/components/support/SectionTitle.jsx` | Added | 31 | 0 | +31/-0 |
| `src/components/support/StageRail.jsx` | Added | 60 | 0 | +60/-0 |
| `src/components/support/StatusPill.jsx` | Added | 53 | 0 | +53/-0 |
| `src/components/support/TimelineItem.jsx` | Added | 58 | 0 | +58/-0 |
| `src/lib/formatBytes.js` | Added | 20 | 0 | +20/-0 |
| `src/lib/supportToken.js` | Added | 33 | 0 | +33/-0 |
| `tests/unit/frontend-support-primitives.test.js` | Added | 123 | 0 | +123/-0 |

### What changed per file

- **`src/components/support/CaseShell.jsx`** — added Adds/changes `CaseShell`. +48/-0 lines.
- **`src/components/support/Composer.jsx`** — added Adds/changes `Composer`. +200/-0 lines.
- **`src/components/support/EvidenceViewerModal.jsx`** — added Adds/changes `EvidenceViewerModal`. +220/-0 lines.
- **`src/components/support/GlassCard.jsx`** — added Adds/changes `GlassCard`. +23/-0 lines.
- **`src/components/support/InvestigationModelPicker.jsx`** — modified +7/-18 lines.
- **`src/components/support/ModelBadge.jsx`** — added Adds/changes `ModelBadge`. +27/-0 lines.
- **`src/components/support/SectionTitle.jsx`** — added Adds/changes `SectionTitle`. +31/-0 lines.
- **`src/components/support/StageRail.jsx`** — added Adds/changes `DEFAULT_STAGES, StageRail`. +60/-0 lines.
- **`src/components/support/StatusPill.jsx`** — added Adds/changes `StatusPill`. +53/-0 lines.
- **`src/components/support/TimelineItem.jsx`** — added Adds/changes `TimelineItem`. +58/-0 lines.
- **`src/lib/formatBytes.js`** — added Adds/changes `formatBytes`. +20/-0 lines.
- **`src/lib/supportToken.js`** — added Adds/changes `setSupportSession, getSupportSession, clearSupportSession`. +33/-0 lines.
- **`tests/unit/frontend-support-primitives.test.js`** — added +123/-0 lines.

## Detailed Diff Analysis

- **Files changed:** 13; **+903/-18**.
- **Areas touched:** docs/history 0 file(s), src/server/shared 12 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: shared premium UI primitives + in-memory token session. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed).

## Relationship to Surrounding Commits

- **Follows:** 0961 — support premium two-sided UI (Phase 3).

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
