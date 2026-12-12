# Commit 1068 — 61b59ef
| Field | Value |
|-------|-------|
| **Commit Number** | 1068 |
| **Commit Hash** | 61b59efeb6e0bd6b38a56c155fdc2d3bb1bf378b |
| **Parent Hash** | 0fa66c651f1027dd10c540b9cd2009c03b3e23d5 |
| **Author** | Tokyi |
| **Date/Time** | 2026-11-20 15:21:53 |
| **Files Changed** | 11 |
| **Additions** | 727 |
| **Deletions** | 199 |
| **Net Change** | +727/-199 |
| **Merge Commit** | No |

## Parallel roles, case types, severity, follow-ups, issue filing, exec summary

Parallel roles, case types, severity, follow-ups, issue filing, exec summary. (11 file(s) changed, +727/-199).

Original commit message: “feat(support): parallel roles, case types, severity, follow-ups, issue filing, exec summary”.

## Files Changed

| File | Type | + | - | Δ |
|------|------|---|---|---|
| `.opencode/agents/investigator.md` | Modified | 45 | 18 | +45/-18 |
| `server/controllers/caseController.js` | Modified | 76 | 0 | +76/-0 |
| `server/routes/caseRoutes.js` | Modified | 10 | 0 | +10/-0 |
| `server/services/investigation/agents.js` | Modified | 121 | 1 | +121/-1 |
| `server/services/investigation/classification.js` | Added | 166 | 0 | +166/-0 |
| `server/services/investigation/delivery.js` | Modified | 78 | 148 | +78/-148 |
| `server/services/investigation/report.js` | Modified | 27 | 0 | +27/-0 |
| `server/services/investigationQueue.js` | Modified | 122 | 25 | +122/-25 |
| `src/hooks/useSupportCase.js` | Modified | 50 | 0 | +50/-0 |
| `src/pages/support/SupportWorkspace.jsx` | Modified | 11 | 1 | +11/-1 |
| `tests/unit/server-investigation-runtime-config.test.js` | Modified | 21 | 6 | +21/-6 |

### What changed per file

- **`.opencode/agents/investigator.md`** — modified +45/-18 lines.
- **`server/controllers/caseController.js`** — modified Adds/changes `followUpCaseController`. +76/-0 lines.
- **`server/routes/caseRoutes.js`** — modified +10/-0 lines.
- **`server/services/investigation/agents.js`** — modified Adds/changes `CASE_TYPES, classifyCaseType, getCaseTypeSpecialistRoles`. +121/-1 lines.
- **`server/services/investigation/classification.js`** — added Adds/changes `severityOf, classifyFinding`. +166/-0 lines.
- **`server/services/investigation/delivery.js`** — modified Adds/changes `createGitHubIssuesForFindings`. +78/-148 lines.
- **`server/services/investigation/report.js`** — modified +27/-0 lines.
- **`server/services/investigationQueue.js`** — modified Adds/changes `resolveCaseType, createQueuedRows, is`. +122/-25 lines.
- **`src/hooks/useSupportCase.js`** — modified Adds/changes `followUpAction`. +50/-0 lines.
- **`src/pages/support/SupportWorkspace.jsx`** — modified +11/-1 lines.
- **`tests/unit/server-investigation-runtime-config.test.js`** — modified +21/-6 lines.

## Detailed Diff Analysis

- **Files changed:** 11; **+727/-199**.
- **Areas touched:** docs/history 1 file(s), src/server/shared 9 file(s), tests 1 file(s), config/CI 0 file(s).

## Why This Change Was Needed

New functionality for users/developers: parallel roles, case types, severity, follow-ups, issue filing, exec summary. (Inference from the commit subject and the files/diff above; see Confidence Notes.)

## Was It Useful

Useful. Adds the described capability; the main tradeoff to watch is scope creep and the maintenance surface of the new code paths.

## Impact Analysis

Users/developers may see behaviour changes in the touched app/server areas. Tests are updated/added alongside the change (see Files Changed). Documentation/history updated; no direct runtime effect.

## Relationship to Surrounding Commits

- **Follows:** 1067 — lock down investigation runtime — MCP opt-in, dir-excluded file reads.

## Confidence Notes

- **Facts** (metadata, file list, line counts, rename/binary detection) extracted directly from git for this commit.
- **Interpretation** (title, summary, motivation, verdict) was written from the diff and commit message; statements labelled as inference are not confirmed by the commit itself.
- Backfilled on 2026-12-13 as part of the history catch-up (commits 0924–1098).

## Optional Technical Details

- Renamed files: none detected (`git show --find-renames` for this commit).
- Binary files: none with non-textual numstat entries.
- Build output (`dist/`) files: none.
