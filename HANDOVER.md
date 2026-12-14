# GarTexHub — Project Handover

> Developer-to-developer technical handover for the GarTexHub B2B textile marketplace.
> Written from the code at `main` @ `c4b73954` (2026-12-13). Secret **values** are never reproduced;
> environment variables are listed by name with safe placeholders only.
> Companion audit: `.env.example` (root). Known-issue log: `AGENTS.md`. Commit history: `history/` (1,100 files).

---

> **Handover Boundary & Liability Note**
> Handover generated at commit `c4b73954` on 2026-12-13.
> Outgoing developer support concludes upon handover;
> all personal AI subscriptions, local test accounts, and personal keys will be disconnected on **[Date]**.

### Live Test Account Credentials (Redacted/Safe)

No live passwords are stored in this repository (by design). Accounts are created with env-supplied passwords only:

- **Production owner account** — exists in the production database; created via `scripts/db/create-owner-admin.mjs` (`OWNER_EMAIL` default `admin@gmail.com`, `OWNER_NAME` default `Admin`, role `owner`, verified, premium). Password was supplied via `OWNER_PASSWORD` env at creation and is **not recorded anywhere in the repo** — the successor must obtain/rotate it out-of-band at handover.
- **Local dev admin identity** — `ADMIN_TEST_EMAIL` (placeholder `owner@example.com` in `.env.example`): set it to your own dev account's email; it only labels the default local admin, it grants nothing by itself.
- **Passkeys** — WebAuthn credentials are per-person/device: the outgoing developer's registered passkeys must be deleted and the successor's registered at handover (Settings → Security).
- **Automated tests** — Jest suites use synthetic in-code fixtures (no live accounts, no real credentials); safe to run anywhere.
- **Rotate at handover:** every secret in §3 marked required, plus the credentials exposed by commit 1095 (§10.4) — treat all personal keys of the outgoing developer as disconnected per the boundary note above.

---

## 1. Project & Tech Stack Overview

Single root `package.json` (`name: gartexhub`, `"type": "module"` — pure ESM, no separate client/server manifests), `packageManager: pnpm@9.15.9`. There is **no `engines` field**; several current dependencies require Node ≥22 (`mermaid@12`, `ink@7`, `commander@15`, `@mermaid-js/parser`, `pdfjs-dist@5.7` needs ≥22.13) — CI test matrix runs Node 20 (with `EBADENGINE` warnings) and 22.x. **Use Node 22.**

| Layer | Choice (exact versions from `package.json`) |
|---|---|
| Frontend | React 19.2 + ReactDOM 19.2, Vite 6.3 (`@vitejs/plugin-react`), React Router DOM 7.13, Redux Toolkit 2.12 + react-redux 9.3, Framer Motion 12.36, Tailwind CSS v4 (`@tailwindcss/vite` + `@tailwindcss/typography`), Lucide icons, Recharts 2.12, react-markdown 10 + remark/rehype plugin set, Mermaid 12, react-syntax-highlighter/Prism, Leaflet, Lenis |
| Backend | Express 5.2, `ws` 8.19, Prisma 6.19.3 (`@prisma/client`, pinned exact), PostgreSQL, Helmet 8.1, `cors`, `express-rate-limit` 8.5.2, `multer` uploads, `sharp` image processing, `pdfkit`/`xlsx` exports, `bcryptjs`, `jsonwebtoken`, `@simplewebauthn/*` 13.3 (passkeys) |
| Search / cache / vectors | OpenSearch (`@opensearch-project/opensearch` 2.13) with DB fallback; Qdrant (`@qdrant/qdrant-js`) + BGE-M3 embeddings / BGE-Reranker; Valkey via `@valkey/valkey-glide` 2.6 (`server/utils/valkey.js`) with in-memory fallback |
| AI | `@opencode/client` 2.0 + `opencode-ai` 1.15 (embedded/spawned `opencode serve`), `@google/genai` 2.3 (Gemini), Ollama (local, `OLLAMA_*`), OpenRouter, HuggingFace embeddings; Python sidecar `PythonAi/HaramDetection/` (YOLO moderation, optional) |
| Email | `nodemailer` 6.10 transports in `server/services/emailService.js`: SMTP, Gmail App-Password SMTP, `gmail_api` (Gmail REST), Brevo relay semantics (see §8) |
| PWA / desktop | `vite-plugin-pwa` 2.0 (`injectManifest`, `src/sw.js`), Workbox (`workbox-window`), offline Dexie/IndexedDB (`HyperCache`), Electron 32 (`electron/main.cjs`, `npm run app`) |
| Tooling/tests | Biome 2.6.3 (lint+format, `biome.json` schema 2.6.3 — local install must match), Jest 29.5 + `babel-jest` + Testing Library (unit+integration, `tests/`), Playwright 1.64 (e2e), Allure reporting, Husky 9 pre-commit gate (`.husky/pre-commit`), TypeScript 6 (types only; app code is JS/JSX ESM) |
| Log TUI | `blessed` aliased to `neo-blessed@0.2.0` (**always import from `"blessed"`**, never `"neo-blessed"` — shared instance with `blessed-contrib`), Ink 7 React TUI (`server/tui/ink/`) |

Key runtime scripts are in §4. `allowScripts` in `package.json` allowlists install scripts for `@prisma/*`, `electron`, `esbuild`, `opencode-ai`, `@google/genai`, `protobufjs` (pnpm `onlyBuiltDependencies` style).

## 2. Complete Directory & Architecture Map

| Path | Responsibility |
|---|---|
| `src/` (375 files) | React SPA. `src/main.jsx` entry, `src/App.jsx` router + role gates, `src/pages/` (incl. `admin/sections/`), `src/components/` (incl. `support/`, `chat/`, `feed/`, `ui/`), `src/lib/` (auth, logger, realtime clients, ThemeProvider, route health), `src/store/` (Redux: `themeSlice`, `configSlice`, `toastSlice`, `userSlice`), `src/hooks/`, `src/theme/themes/*.css` (12 generated themes), `src/sw.js` (service worker), `src/tailwind.css` (Tailwind v4 `@theme`) |
| `server/` (587 files incl. uploads/logs) | Express API + WS + workers. Entry `server/server.js` (~1,400 lines: boot, middleware, 63 mounts, WS, intervals/workers). `server/routes/` 63 routers, `server/controllers/`, `server/services/` 113 services, `server/middleware/` (auth, ratelimit, security, capture), `server/utils/` (prisma, localStore, logger, valkey, corsPolicy, gatedStaticGuard…), `server/log/` (log hub/transport/search), `server/tui/` (blessed + Ink dashboards), `server/realtime/` (`realtimeBus.js`), `server/workers/` (case retention, lead reminders), `server/uploads/` (runtime files, see §5) |
| `shared/` (9 files) | Code shared by client+server: `dealLifecycle.js`, `workflowLifecycle.js`, `requirementValidation.js`, `event-taxonomy.json`, `assistant/faqEngine.js`, `config/{boostPricing,geo,passwordPolicy,platformTaxonomy}.js` |
| `prisma/` | `schema.prisma` (104 models), `migrations/` (28 migrations), `migrations_hypercache_draft.sql` (draft, **not** an applied migration). No seed file — backfills live in `scripts/db/`. |
| `public/` | Static assets copied to `dist/`: favicons, `manifest.json`, `robots.txt`, `sitemap.xml`, `pages.xml`, `og-image.png`, screenshots, Google site-verification HTML |
| `scripts/` (35) | `ci/` (reindex, smoke), `db/` (backfills, create-owner-admin), `docs/` (reference generator), `perf/`, plus `diagnose.mjs`, `supervise-server.mjs`, `neon-report/allure` reporters |
| `tests/` (132) | Jest unit (`tests/unit/`) + integration (`tests/integration/`, incl. investigation spike), Playwright e2e specs |
| `electron/` | `main.cjs` desktop wrapper (loads built `dist/` + API server) |
| `PythonAi/` | Python ML sidecar (Haram/YOLO detection + venv; tens of thousands of venv files — ignore in audits) |
| `docs/`, `atlas/`, `brand/`, `wiki-assets/` | Documentation (321 files), generated architecture atlas (26), brand SVGs (7), wiki assets (13). `history/` (excluded from Jekyll) is the per-commit record. |
| `codex-transcript-viewer/` | Git submodule (`masonc15/codex-transcript-viewer`) |
| Root | `vite.config.js`, `biome.json`, `render.yaml` (deploy blueprint), `docker-compose.yml` (ollama/qdrant/opensearch/valkey), `AgENTS.md`/`AGENTS.md` issue log, `_config.yml` (Jekyll: excludes only `history`), `index.html` (PWA/SEO shell + theme bootstrap) |

**How layers connect:** Browser SPA (`src/`) calls `/api/*` via `src/lib/auth.js#apiRequest` (Vite dev proxy → `:4000`; production same-origin when `SERVE_DIST` serves `dist/`). `server/server.js` mounts routers → controllers → services → Prisma (`server/utils/prisma.js`) / `localStore` (AppState JSON). Cross-cutting realtime: one `ws` server split by upgrade path (`/ws/logs` vs assistant/chat/call rooms) plus SSE feeds and an in-process `realtimeBus` EventEmitter. `shared/` is imported by both sides via relative paths.

## 3. Environment Variables (`.env.example` Audit)

Method: every `process.env.X` / `import.meta.env.X` in `src/`, `server/`, `shared/`, `scripts/`, `electron/` (220 unique server-side names, 6 Vite names) compared with the 181 keys in `.env.example`. **Safe placeholders only — no real secrets.** `*` = referenced in code but **missing from `.env.example`** (audit gaps to add). Platform-injected names (`CI`, `RENDER`, `GIT_COMMIT`, …) need no action.

### Boot-fatal (server refuses to start)

| Variable | Used in | Placeholder |
|---|---|---|
| `DATABASE_URL` | `server/utils/db.js`, Prisma | `postgresql://user:password@localhost:5432/gartexhub?schema=public` |
| `JWT_SECRET` | `server/middleware/auth.js` (`signToken`) | long random string (≥32 chars recommended: `openssl rand -hex 32`) |
| `UPLOADS_SIGNING_SECRET` | `server/utils/signedFileUrl.js`, file-access routes | 64-char hex; **required ≥32 chars** (`render.yaml` declares `generateValue: true`) |

### Core server / JWT / CORS

`PORT` (4000, `server/server.js`), `NODE_ENV`, `APP_BASE_URL` (links/emails; `RENDER_EXTERNAL_URL` auto-fallback), `JWT_ISSUER`/`JWT_AUDIENCE`, `REQUEST_TIMEOUT_MS` (default 45000), `AI_REQUEST_TIMEOUT_MS` (AI routes only, never below global), `ALLOW_DB_OFFLINE` (dev-only degraded boot), `SERVE_DIST` (serve `dist/` from API), `USE_SQL_CRM`/`CRM_SQL_ENABLED`, `ALLOWED_WS_ORIGINS`, `CORS_ALLOWED_ORIGINS*` (`server/utils/corsPolicy.js`), `DIST_DIR*` (`server/server.js` static root override).

### AI providers

`AI_ENABLED`, `AI_PRIMARY_PROVIDER`, `AI_FALLBACK_PROVIDER` (`ollama|openrouter|gemini|huggingface|opencode|none`), `AI_HANDOFF_THRESHOLD`, `AI_HALLUCINATION_THRESHOLD`, `AI_HARAM_ANALYTICS_ENABLED`, `AI_SEARCH_ENABLED`, `CASE_AI_PROVIDER*`, `CASE_AI_TIMEOUT_MS*`, `ASSISTANT_FAQ_FALLBACK_MS*`; Ollama: `OLLAMA_HOST/PORT/MODEL/TIMEOUT_MS`, `OLLAMA_CHAT_ENDPOINT`, `OLLAMA_COMPLETION_ENDPOINT`; OpenRouter: `OPENROUTER_API_KEY/MODEL/TIMEOUT_MS/REFERER/APP_TITLE/BASE_URL*`; Gemini: `GEMINI_API_KEY/MODEL/TIMEOUT_MS`; OpenCode: `OPENCODE_ENABLED`, `OPENCODE_BIN`, `OPENCODE_BASE_URL`, `OPENCODE_PROVIDER_ID`, `OPENCODE_MODEL_ID`, `OPENCODE_TIMEOUT_MS`, `OPENCODE_READY_TIMEOUT_MS` (default 180000), `OPENCODE_SERVER_PASSWORD*` (basic-auth password for spawned servers), `OPENCODE_EAGER_START*`.

### Search / vectors / cache

`OPENSEARCH_URL`, `OPENSEARCH_USERNAME`, `OPENSEARCH_PASSWORD` (**`sync: false` in render.yaml — set in Render dashboard**), `OPENSEARCH_REQUIRED`, `QDRANT_URL`, `QDRANT_API_KEY`, `EMBEDDING_PROVIDER/URL/API_KEY/MODEL/DIMENSION`, `RERANKER_PROVIDER/URL/API_KEY/MODEL`, `VALKEY_URL` (`rediss://…` for TLS; falls back to in-memory cache if unset).

### Support investigation runtime

`INVESTIGATION_CONCURRENCY`, `INVESTIGATION_QUEUE_MAX_DEPTH`, `SUPPORT_MAX_OPEN_CASES`, `INVESTIGATION_AGENT_TIMEOUT_MS*`, `INVESTIGATION_AGENT_TOOL_BUDGET*`, `CASE_RETENTION_DAYS*`, `CASE_RETENTION_INTERVAL_MS*`, `OPENCODE_INVESTIGATION_MODELS` / `OPENCODE_INVESTIGATION_PASSWORD` (in `.env.example`; consumed by the spawned runtime's config, not read by direct `process.env` name in the main process), `GITHUB_PERSONAL_ACCESS_TOKEN`, `GITHUB_SUPPORT_REPO*`, `GITHUB_ISSUES_MAX*`, `GHT_PLUGIN_SINK_URL*` (MCP plugin sink), `RENDER_API_KEY`, `CONTEXT7_API_KEY` (MCP servers declared **only** in `.opencode/opencode.mcp.optional.json` with `{env:…}` interpolation — never in the project `.opencode/opencode.json`, see AGENTS.md §23).

### Email / SMS / notifications

`EMAIL_PROVIDER` (`smtp|gmail|gmail_api`; investigation reports pin `gmail`), `SMTP_HOST/PORT/USER/PASS/SECURE/FROM`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `GMAIL_SMTP_HOST/PORT/SECURE`, `GMAIL_CLIENT_ID/SECRET/REFRESH_TOKEN/SENDER`, `INVESTIGATION_REPORT_EMAIL_PROVIDER`, `SMS_PROVIDER`, `SMS_API_KEY`, `SLACK_WEBHOOK_URL`. Resolution order in `server/services/emailService.js`: pinned provider → `EMAIL_PROVIDER` → admin DB config.

### Admin security (`server/middleware/adminSecurity.js`, `adminStepUp.js`, `adminDualConfirm.js`)

`ADMIN_OWNER_EMAILS`, `ADMIN_OWNER_IDS`, `ADMIN_TEST_EMAIL` (local-dev default admin), `ADMIN_IP_ALLOWLIST`, `ADMIN_DEVICE_ALLOWLIST`, `ADMIN_EXEC_ENABLED/ALLOWLIST/ALLOW_ANY/TIMEOUT_MS`, `ADMIN_MFA_REQUIRED/METHODS/CODE`, `ADMIN_STEPUP_CODE/MAX_MINUTES` (headers `x-admin-stepup`), `ADMIN_EXPORT_CODE_PRIMARY/SECONDARY`. Bootstrap script only: `OWNER_NAME/EMAIL/PASSWORD*` (`scripts/db/create-owner-admin.mjs`).

### E-sign, storage-status, banking (mostly status/config only)

`ESIGN_PROVIDER_TYPE` (`http|dropbox_sign`), `ESIGN_PROVIDER_URL`, `ESIGN_PROVIDER_API_KEY`, `ESIGN_DROPBOX_SIGN_API_KEY`, `ESIGN_RETURN_URL`, `ESIGN_WEBHOOK_SECRET`, `ESIGN_WEBHOOK_RETRY_INTERVAL_MS`, `ESIGN_WEBHOOK_MAX_ATTEMPTS`, `ESIGN_WEBHOOK_RETRY_BACKOFF_MS`, `ESIGN_WEBHOOK_NONCE_RETENTION_MS`, `ESIGN_WEBHOOK_TOLERANCE_SECONDS`; `SIGNATURE_PROVIDER/CLIENT_ID/CLIENT_SECRET*` (integration status); `S3_BUCKET/ACCESS_KEY`, `GCS_BUCKET/ACCESS_KEY`, `SPACES_BUCKET/ACCESS_KEY` (**status-check only** — see §10); `BANK_API_BASE/KEY` (reference lookups).

### Feed/boost/analytics tunables

`FEED_BOOST_DECAY_DAYS`, `FEED_BOOST_MULTIPLIER` (.env.example) vs `FEED_BOOST_WINDOW_DAYS*`, `FEED_BOOST_MIN_ACCOUNT_AGE_HOURS*` (note: code reads `_HOURS`, example documents `_DAYS` — audit discrepancy), `FEED_BOOST_MAX_MULTIPLIER*`, `FEED_BOOST_MIN_ACTIVITY_QUALITY*`, `FEED_BOOST_MIN_PROFILE_COMPLETENESS*`, `BOOST_DEFAULT_DURATION_DAYS/MULTIPLIER/PRICE_USD*`, `FEED_SPAM_KEYWORD_LIMIT/DUPLICATE_RATIO_LIMIT/MIN_WORD_VARIETY`, `FEED_ABUSE_RAPID_MAX_POSTS/WINDOW_MINUTES`, `ANALYTICS_FLUSH_INTERVAL_MS*`, `EVENT_QUALITY_REPORT_INTERVAL_MS`, `JOIN_REQUEST_REMINDER_INTERVAL_MS`, `LEAD_REMINDER_INTERVAL_MS`, `AUTO_RATING_DAYS`, `EVENTS_ALLOW_UNKNOWN_TYPES`.

### Realtime / calls / passkeys

`STUN_URLS`, `TURN_URLS`, `TURN_USERNAME`, `TURN_CREDENTIAL`, `TURN_SHARED_SECRET`, `TURN_TTL_SECONDS`, `PASSKEY_RP_ID`, `PASSKEY_RP_NAME`.

### Logging, crash, memory, ops

`CRASH_LOG_ENABLED/DIR/MAX_SIZE_MB/MAX_FILES/DATABASE_ENABLED` (in example; read via helper indirection), `CRASH_PERSIST_TIMEOUT_MS`, `CRASH_UNHANDLED_REJECTION` (`log|fatal`), `CRASH_RESTART_*` (local supervisor only), `SHUTDOWN_TIMEOUT_MS`, `DB_STARTUP_MAX_WAIT_MS`, `MEMORY_WARN_RSS_MB`, `MEMORY_CHECK_INTERVAL_MS`, `MEMORY_GUARD*`, `DB_QUERY_TRACE*`, `SYSLOG_PORT/CERT_DIR/CERT_SUBJ`, `SYSLOG_ENABLED*`; Log hub/TUI: `LOG_DIR*`, `LOG_FILE*`, `REQUEST_LOG_FILE*`, `LOG_BUFFER_SIZE*`, `LOG_GROUP_SIZE*`, `LOG_PRETTY*`, `LOG_QUIET*`, `LOG_TUI_AUTO*` (0/false/off disables; production off unless forced), `LOG_WS_URL*`, `LOG_WS_NAME*`, `TUI_BUFFER*`, `NO_MOUSE*`.

### Caches / misc code-read

`AUTH_CACHE_TTL_MS*`, `APP_STATE_CACHE_TTL_MS*`, `BUILD_ID*`, `GIT_COMMIT*`, `RENDER_GIT_COMMIT*` (crash reports), `SUPERVISED_ENTRY*` (supervisor), `HARAM_DETECTION_DIR`, `VENV_DIR`, `IDS_API_URL/LOG_PATH/SOURCE`.

### Legacy / reserved (declared, capability-status only)

`RADIUS_HOST/SECRET`, `TACACS_HOST/SECRET`, `NETFLOW_API/COLLECTOR`, `WIFI_CONTROLLER_API`, `PHPMYADMIN_URL`, `REGISTRAR_PROVIDER/API_TOKEN` — surfaced via `server/services/integrationStatusService.js`; no live feature consumes them.

### Frontend (`import.meta.env`, build-time inlined)

`VITE_API_URL` (default `/api`, `src/lib/auth.js`), `VITE_WS_URL`, `VITE_ICE_SERVERS` (JSON, `src/pages/CallInterface.jsx`), `VITE_OPENSEARCH_URL*` (admin server section only — **missing from .env.example**), plus Vite-builtins `DEV`/`PROD`. Also read at build/dev time in `vite.config.js`: `VITE_BASE_URL` (default `/` — must stay absolute), `VITE_API_PROXY` (default `http://localhost:4000`), `VITE_ALLOWED_HOSTS`.

## 4. Local Development & Build Commands

Prereqs: Node 22, pnpm 9.15.9 (`packageManager` field; Corepack will provide it), PostgreSQL reachable, and a `.env` copied from `.env.example` with real `DATABASE_URL`/`JWT_SECRET`/`UPLOADS_SIGNING_SECRET`. Optional local services via `docker compose` (`ollama`, `qdrant`, `opensearch`, `valkey`).

```bash
pnpm install                      # respects packageManager pin; runs husky prepare
npx prisma generate               # or: pnpm run db:generate
npx prisma migrate deploy         # production-style apply (against your dev DB)
# first admin (local dev): OWNER_EMAIL=… OWNER_PASSWORD=… OWNER_NAME=… node scripts/db/create-owner-admin.mjs
pnpm run server                   # API on :4000 (node server/server.js)
pnpm run dev                      # Vite dev server (proxies /api, /uploads, /ws → :4000)
pnpm run dev:full                 # server + frontend concurrently (host 0.0.0.0)
pnpm run dev:all / pnpm run local # docker ollama+qdrant + pull models + dev:full
pnpm run build                    # vite build → dist/ (hidden sourcemaps)
pnpm run start:prod               # node server/server.js (serves dist/ when SERVE_DIST=1)
pnpm run logs                     # blessed/Blessed log TUI (needs server running; --ink for Ink TUI)
```

| Script | Purpose |
|---|---|
| `dev` / `preview` | Vite dev server / preview built `dist/` |
| `build` | `vite build` (manual vendor chunks, shell-only PWA precache, theme CSS map) |
| `server` / `start:prod` | API server (`server/server.js`) |
| `server:supervised` | `scripts/supervise-server.mjs` — local auto-restart supervisor (ignored on Render) |
| `logs` / `logs:blessed` | Log dashboard TUI (`--ink`/`--mode-more-cool` go to Ink; see §6) |
| `dev:full`, `dev:all`, `local` | Convenience full-stack (+ optional docker Ollama/Qdrant + model pulls) |
| `app` | Build + server + Electron shell (`electron/main.cjs`) |
| `db:generate` / `db:migrate:dev` / `db:migrate:prod` / `db:studio` | Prisma client gen / dev migrations / deploy migrations / Studio |
| `db:backfill:*` | One-off data backfills (org-operations policies, free-agent limit, support attachments) |
| `test` / `test:unit` / `test:integration` / `test:spike` / `test:coverage` | Jest with `--experimental-vm-modules` (ESM); spike = investigation read-only integration test |
| `test:e2e` | Playwright (`test-results/` output) |
| `test:report` / `test:allure` / `test:report:open` | Neon/Allure HTML reports (`reports/`) |
| `lint` / `format` / `check` | Biome check / format-write / check-write (**`check` is repo-wide `--write` — see AGENTS.md §21 warning**) |
| `ci:reindex` / `ci:smoke` / `ci:full` | OpenSearch reindex (from DB rows) / smoke query / all three |
| `diagnose` | `scripts/diagnose.mjs` environment/DB diagnostics CLI |
| `worker:lead-reminders` | Standalone lead-reminder worker entry |
| `ai:eval` | AI extraction regression runner |
| `docs:generate` / `docs:check` | Generated API/docs reference (`scripts/docs/generate-reference.mjs`) |
| `dev:services` / `dev:models` | `docker compose up -d ollama qdrant`; pull Ollama models |

Quality gate: Husky pre-commit (`.husky/pre-commit`, requires `git config core.hooksPath .husky` on fresh clones) runs Biome on staged files → full `npm test` → `npm run build`. Fresh-clone gotcha: hooks silently no-op if not executable/configured (AGENTS.md §25).

## 5. Database & Storage Layer

- **PostgreSQL via Prisma 6.19.3** (`prisma/schema.prisma`, provider `postgresql`, 104 models, **0 enums** — statuses are free-form strings). 28 migrations in `prisma/migrations/`; `migrations_hypercache_draft.sql` is an unapplied draft. No seed file.
- **Core models (grouped):** identity/access — `User`, `UserSession`, `PasswordResetToken`, `Subscription`, `NotificationPreferences`; marketplace — `Requirement`, `Product`, `Order`, `FeedPost`, `Boost`, `ProductView`, `Report`, `PolicyViolation`; social/chat — `Message`, `MessageRequest/Queue/PolicyDecision/QueueItem/PolicyLog`, `SenderReputation`, `CommunicationPolicyConfig/Limit`, `ConversationLock`, `MessageRead`, `Match`, `UserConnection`, `SocialInteraction`; calls — `CallSession`, `CallRecordingView`; documents/contracts — `Document`, `DocumentView`, `PaymentProof`, `EsignWebhookNonce`, `LicenseRequest`, `PartnerRequest`, `BusinessRelationship`; CRM/leads — `Lead`, `LeadAssignment/SlaTimer/Escalation/Note/Reminder`, `AgentCapacity/Workload`, `OrgOpsPolicy`, `InteractionLog`; verification/trust/governance — `Verification`, `TrustRiskEvaluation`, `Governance*` (enforcement, appeals, reports, templates), `Admin*` config/security/branding models, `OrgPolicy`, `PolicyDefinition/Version/RuleScope`; analytics/events — `AnalyticsEvent`, `EventLog`, `SearchAlert`, `SearchUsageCounter`, `FxRate`, `CurrencyConfig`, `WorkflowJourney/Transition`, `MetricTransition`; AI/support — `AssistantKnowledge/Rule/Config`, `AiResponseAudit`, `SupportCase/Message/Investigation/Attachment`, `SupportTicket/Message`, `SupportAccessToken`, `CrashEvent`; commerce — `WalletHistory`, `CouponCode/Redemption`, `Rating/Milestone/FeedbackRequest/FeedbackEvent`; misc — `SyncChange`, `LinkPreview`, `EmailOutbox`, `EmailLog`, `Notification`, `AppState`.
- **JSON-document store (`AppState`)**: `server/utils/localStore.js` (`readLocalJson`/`writeLocalJson`) persists arbitrary JSON blobs in the `app_state` table (`key` PK + `Json data`), with an in-memory cache (`server/utils/appStateCache.js`) and a purely in-memory mode under `NODE_ENV=test`. Many legacy services (admin config, CMS, esign retry queue, pending invites…) still use it — it is **DB-backed**, not filesystem, but the fallback defaults can mask missing rows.
- **Filesystem uploads**: `server/uploads/` created at boot (`chat/`, `feed/`, `profile/`, `support/` + gated `contracts/`, `calls/`, `search/`). Public prefixes are served statically; private prefixes are blocked by `server/utils/gatedStaticGuard.js` and served only via short-lived HMAC URLs (`POST /api/files/sign`, `GET /api/files/content`, `server/utils/signedFileUrl.js`, `UPLOADS_SIGNING_SECRET`). **Ephemeral risk:** on Render's free/single instance the local `server/uploads/` disk does not survive redeploys/restarts — production uploads need a persistent disk or object storage (S3/GCS/Spaces envs exist but are currently *status-check only*, see §10).
- **Other files:** request/crash logs under `logs/` (`log/requests.log` redacted, `logs/crashes/`), in-memory 50k-entry log hub (`server/log/logHub.js`), client-side offline data in IndexedDB (Dexie `HyperCache` + outbox in `src/sw.js`/`src/lib/*`).

## 6. Backend API, Services & Real-Time Architecture

Entry: `server/server.js` — `validateRequiredEnvVars()` → Express app (Helmet CSP → CORS → `express.json 5mb` → gated/public `/uploads` static → request capture/logger/stats → routers → `seoRoutes` before SPA fallback → error handler) → HTTP server with `noServer` upgrade routing → `start()` (DB connect with bounded retries, OpenSearch heartbeat, workers, intervals).

**Middleware:** `helmet` (CSP incl. `'unsafe-inline/eval'` for scripts — see §9 caveat), CORS via `server/utils/corsPolicy.js` (no-origin requests allowed in production for curl/health checks), `requestCapture` (disk log, deep-redacted), `requestLogger` (structured `{request_id, method, path, status, duration_ms,…}`; 45s default, AI routes 180s via `AI_REQUEST_TIMEOUT_MS`, skips `/api/logs`), `requestStatsMiddleware`, rate limiting (`server/middleware/rateLimiter.js`; signed-file path budgets fail closed), auth (`requireAuth`, `optionalAuth`, `allowRoles`, `requireAuthOrSupportToken` + `server/middleware/supportToken.js`), entitlements, admin security/step-up/dual-confirm/audit, `validateSearchFilters`, `errorHandler`, SEO/bot routes (`server/routes/seoRoutes.js`, mounted with no prefix before the SPA fallback).

**Mounted API prefixes (63 `app.use` mounts in `server/server.js`):**

`/api/files`→fileAccessRoutes · `/api`→requestStatsMiddleware · `/api`→diagnosticsRoutes (health/uptime/diagnostics) · `/api/auth`, `/api/users`, `/api/requirements`, `/api/documents`, `/api/verification`, `/api/subscriptions`, `/api/admin` (×3: admin, adminConfig, uploads) · `/api/feed`, `/api/link-preview`, `/api/products`, `/api/onboarding`, `/api/assistant`, `/api/conversations`, `/api/messages`, `/api/analytics`, `/api/events`, `/api/leads`, `/api/system`, `/api/notifications`, `/api/join-requests`, `/api/social`, `/api/sync`, `/api/search`, `/api/qdrant`, `/api/presets`, `/api/partners`, `/api/agents/subids`, `/api/calls`, `/api/org` (+ nested `orgOperationsRoutes` at `/operations` and `/ops`), `/api/members`, `/api/ratings`, `/api/presence`, `/api/profiles`, `/api/chatbot`, `/api/wallet`, `/api/boosts`, `/api/geo`, `/api/industry`, `/api/payment-proofs`, `/api/coupons`, `/api/support/cases`, `/api/support/token`, `/api/admin/support-tokens`, `/api/admin/support-models`, `/api/support`, `/api/code-investigation`, `/api/reports`, `/api/certifications`, `/api/crm`, `/api/ai`, `/api/deal-journeys`, `/api/workflow`, `/api/infra`, `/api/network`, `/api/exports`, `/api/logs` (ingestion), `/log-viewer`→log viewer router, `/api/dev`. `seoRoutes` mounted prefix-less. **All 63 files in `server/routes/` are mounted** (verified) — there are no orphan routers.

**Real-time:**

- **WebSocket** (`ws`, single server in `server/server.js`): upgrade router sends `/ws/logs` to the log transport (`server/log/transport.js`: snapshot/entry/stats/group/burst/heatmap/bookmarks/session-recorder messages + REST `/api/logs/live|stats|query|heatmap|burst|export|bookmarks|bookmark|session/*`); all other upgrades go to the assistant socket — chat rooms (`joinChatRoom`), call rooms (`joinCallRoom`), assistant ask (FAQ fallback after `ASSISTANT_FAQ_FALLBACK_MS`), origin allowlist (`ALLOWED_WS_ORIGINS` + localhost), protocol keepalive ping. Client sockets live in `src/lib/*Realtime.js`, `FloatingAssistant`, `ChatInterface`, `CallInterface` (all nullify handlers on close — AGENTS.md §7).
- **SSE:** live feed (`server/controllers/feedStreamController.js`) and support-case streams (`server/controllers/caseController.js`); in-process fan-out via `server/realtime/realtimeBus.js` (`REALTIME_EVENTS`, `CASE_EVENTS`).
- **Background work started in `start()`:** FX-rate refresher (hourly), join-request reminder sweep, lead reminders, event-quality reporter, DB + OpenSearch heartbeats, 5s runtime-metrics poll into the log hub (redis/workers/queue depths via `queueDepth()` exports), syslog UDP server, e-sign webhook retry worker, case-retention worker, video + image queue workers, memory monitor, crash reporter (`uncaughtException`/`unhandledRejection` captured into the hub). The log TUI auto-launches in a new terminal on boot in dev (`LOG_TUI_AUTO=0`/`LOG_QUIET=1` opts out; off in production unless forced).

## 7. Frontend Routing, Auth & State

`src/App.jsx` (React Router v7, lazy `safeLazy` chunks with chunk-failure reload) defines 52 routes:

- **Public:** `/` (TexHub landing), `/pricing`, `/about`, `/terms`, `/privacy`, `/help`, `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/share/:entityType/:entityId`, `/:time/meow/:date/SignupUltra`, `/access-denied`, and the token-gated support flow `/support`, `/support/case` (redirects to `/new`), `/support/case/:caseId`, `…/report`, `…/submitted` (gated in-page by support token or session, not by `ProtectedRoute`), `*` → `NotFound`.
- **Authenticated (`ProtectedRoute` + session sync):** `AUTH_ROLES = buyer, buying_house, factory, owner, admin, agent` — `/onboarding`, `/feed`, `/feed/manage`, `/search`, `/boosts/:id`, `/industry/:slug`, `/buyer/:id`, `/factory/:id`, `/buying-house/:id`, `/notifications`, `/join-requests/:requestId`, `/chat`, `/call`, `/ratings/feedback`, `/settings`, `/verification`, `/verification-center`, `/orders`, `/tasks`, `/profile/:id`.
- **Role-restricted:** `/partner-network` (buying_house, admin, factory, agent, …), `/product-management` (factory, buying_house, admin), `/buyer-requests` (buyer, buying_house, admin), `/member-management` (`MEMBER_MANAGEMENT_ROLES` = owner/admin/buying_house/factory), `/insights` (`INSIGHTS_ROLES` incl. buyer), `/owner` + `/leads` (`OWNER_ROLES` = owner/admin/buying_house/factory), `/contracts` (`CONTRACT_ROLES` incl. buyer), `/agent` (buying_house, owner, admin, agent), `/admin` + `/admin/governance` (owner, admin). `/org-settings` redirects into OwnerDashboard's settings tab. Nav visibility is additionally gated by entitlement/permission checks and `src/lib/routeHealthCheck.js` (ROUTE_MANIFEST) so dead links hide instead of 404-ing.

**Auth (`src/lib/auth.js` + `server/middleware/auth.js`):** JWT Bearer tokens (HMAC, 12h, claims `id/role/email/org_owner_id/member_id/auth_via_passkey`); token stored under `localStorage["jwt"]` (preferred) or `sessionStorage`, minimal user (id/name/email/role + trimmed profile) under `localStorage["user"]` — entitlements are **never** trusted from storage and re-synced from `GET /users/me`. `getCurrentUser()` is render-safe (60s memory cache, primes from storage to avoid unmount loops, deduped fetch with 15s failure backoff); tokens within 5 minutes of expiry are silently refreshed via `POST /api/auth/refresh` (deduped). `apiRequest(path, opts)` dedupes identical in-flight GETs (per-caller structured clones), attaches the Bearer token, and retries transient 502/503/504 cold-start responses. Server side: `requireAuth` (DB-backed user resolution with short cache), `optionalAuth`, `allowRoles(...)`, support-token auth for buyer support sessions (`SupportAccessToken`, hashed at rest, role-pinned), passkeys (WebAuthn), password-reset tokens, and admin step-up/dual-confirm gates. CSRF posture relies on header-Bearer tokens + strict CORS (no cookie sessions).

**State/theme:** Redux Toolkit store (`src/store/`: theme, config, toast, user slices) for global UI/admin config; React context for theme (`src/lib/ThemeProvider.jsx` — 12 generated themes in `src/theme/themes/`, `system` follows `prefers-color-scheme`, inline bootstrap in `index.html` applies the saved theme before first paint via the Vite `themeCssMapPlugin`); TanStack-style server state is hand-rolled via `apiRequest` + realtime subscriptions (no React Query). PWA service worker (`src/sw.js`, shell-only precache + runtime cache, offline `HyperCache`).

## 8. Third-Party Integrations

| Integration | Implementation |
|---|---|
| Email | `server/services/emailService.js` (nodemailer): transports `smtp`, `gmail` (App-Password SMTP, used for investigation reports), `gmail_api` (Gmail REST/OAuth); provider resolution pinned → `EMAIL_PROVIDER` → admin `notifications.email` config. Brevo: AGENTS.md records Brevo **SMTP is IP-locked and unusable from Render**; the Brevo HTTP API is the sanctioned path (check `emailService` provider list before assuming SMTP works in prod). Outbound mail tracked in `EmailOutbox`/`EmailLog` models. |
| AI assistant | `server/services/assistantService.js` + `aiOrchestrationService.js`: provider chain Ollama / OpenRouter / Gemini (`@google/genai`) / OpenCode / HuggingFace with handoff + hallucination thresholds, FAQ fallback (`shared/assistant/faqEngine.js`), response auditing (`AiResponseAudit`). |
| Support investigation runtime | `server/services/investigation/` + `investigationQueue.js` + `opencodeTurns.js`: spawns isolated `opencode serve` per investigation (own config dir, basic auth), read-only tool allowlists, warm-runtime clarifications (8s hard timeout), free-model fallback chain with per-model quota rotation, optional MCP servers/skills/plugins **opt-in only** (`.opencode/opencode.mcp.optional.json`). |
| Search | OpenSearch (`server/services/openSearchService.js`, `scripts/ci/reindex-opensearch.mjs` reindexes real DB rows; falls back to DB search when unavailable unless `OPENSEARCH_REQUIRED`); Qdrant vectors (`qdrantService.js` + `embeddingService.js` BGE-M3 + `rerankerService.js`). |
| Cache/rate-limit broker | Valkey via GLIDE (`server/utils/valkey.js`, `VALKEY_URL`); degrades to in-memory with weaker guarantees. |
| Media moderation & processing | `server/services/aiModerationService.js` (Python YOLO sidecar in `PythonAi/HaramDetection/`, gated by `AI_HARAM_ANALYTICS_ENABLED` — **disabled in production render config** per AGENTS.md §23), `imageProcessor.js` (sharp), in-process `imageQueue.js` / `videoQueue.js` workers + `videoProcessor.js`. |
| Uploads | `multer` in routes/controllers; filesystem under `server/uploads/`; private files via signed URLs (§5); document rows registered at write time (`privateDocumentService.js`). |
| E-sign | HTTP adapter (`eSignProvider.js`, `ESIGN_PROVIDER_TYPE=http` → `POST /signing_sessions`) or Dropbox Sign (`dropbox_sign`); webhook validation + persisted retry worker (`esignRetryService.js`, nonces in `EsignWebhookNonce`). |
| Payments (no card gateway) | Wallet/coupon ledger (`walletService.js`, `CouponCode/Redemption`), manual payment proofs (`paymentProofService.js`, admin review), boosts with USD pricing, refunds (`refundService.js`). Card checkout is **not** implemented (§10). |
| Misc | FX rates (`currencyService.js`), IP geo (`geoService.js`), link previews (server-side fetch via `link-preview-js` + SSRF guards), PDF/CSV exports (`pdfkit`, `xlsx`), syslog UDP ingestion, WebRTC calls (STUN/TURN env-driven), passkeys (SimpleWebAuthn). |

## 9. Production Deployment & Known Constraints

- **Render blueprint** (`render.yaml`): single web service `gartexhub`, runtime `node`, plan **free** (single instance, sleeps/spin-downs, ephemeral disk), `healthCheckPath: /health` (liveness only — does **not** touch the DB; a 200 there is not proof of health). Build: `pnpm install --frozen-lockfile && pnpm run build && npx prisma migrate deploy && pnpm run db:generate && pnpm run ci:reindex`. Start: `pnpm run start:prod` (`node server/server.js`). `packageManager: pnpm@9.15.9` is pinned (Render builds broke twice on pnpm version drift — commits 1089–1091). `NODE_OPTIONS=--max-old-space-size=4096` is set in the blueprint for Prisma/Vite steps.
- **Env posture in prod:** `NODE_ENV=production` + `NPM_CONFIG_PRODUCTION=false`/`PNPM_CONFIG_PRODUCTION=false` (devDeps needed at build), `SERVE_DIST=true` (API serves `dist/`), `OPENCODE_ENABLED=true`, `AI_HARAM_ANALYTICS_ENABLED=false`, `OPENCODE_BIN=node_modules/.bin/opencode`. **Secret handling was regressed by 1095** (literal values in `render.yaml`, recommitted `.env`); partially undone in `c4b7395` (`UPLOADS_SIGNING_SECRET` → `generateValue: true`, `OPENSEARCH_PASSWORD` → `sync: false`) — dashboard values must be present, and 1095's exposed credentials should be rotated.
- **Database:** Aiven PostgreSQL free tier is intermittently slow (~88% memory observed; Prisma `P1001` connect timeouts despite healthy TCP/TLS — AGENTS.md §35). Boot retries are bounded (configurable via `DB_STARTUP_MAX_WAIT_MS`); `ALLOW_DB_OFFLINE=1` boots a degraded shell in dev only. No local Postgres/Docker fallback is assumed by the runbook.
- **Memory:** free-tier instance is memory-constrained — crash reporter + memory monitor (`MEMORY_WARN_RSS_MB`, `server/utils/crashReporter.js`, `memoryBudget.js`) exist because of this; investigation concurrency is deliberately capped (`INVESTIGATION_CONCURRENCY`) since each slot holds a spawned runtime.
- **Frontend serving:** Vite `base` must be absolute (`/` or `VITE_BASE_URL` with slashes) — a relative base broke every deep link (commit 1023). `dist/` is built at deploy time since 1022 (`dist/` untracked); hidden sourcemaps on. Helmet CSP still allows `'unsafe-inline'/'unsafe-eval'` for scripts (required by current inline bootstrap/analytics) — tighten only with a dedicated CSP pass.
- **Jekyll/Pages:** `_config.yml` excludes only `history/`; `docs/` pages containing JSX double-brace examples emit Liquid warnings (non-fatal) — keep new docs' code samples inside raw fences if they contain double-brace examples (see `c4b7395`).
- **Windows dev caveat:** paths with trailing dots/spaces cannot be checked out on Windows (the `more conv` folder was renamed in 1097); prefer forward-slash paths in repos cloned on Windows.

## 10. Known Incomplete Features, Stubs & Critical Caveats

Read this first:

1. **Verification payment is a stub.** `src/pages/VerificationPage.jsx#handleRenewVerification` only sets feedback “Payment processing is coming soon. Stay tuned!” (plus a “Coming Soon” UI state in the same file). There is no card checkout anywhere — payments are wallet/coupon/payment-proof based (§8).
2. **Genomic-map tile is a placeholder.** `src/pages/About.jsx` (~L707–716) renders a “Coming soon: a global map of verified connections” card. No map feature exists behind it.
3. **Object storage is env-only.** `S3_*`/`GCS_*`/`SPACES_*` are consumed solely by `integrationStatusService.js` configured-checks; uploads are local-filesystem only (§5). Treat `server/uploads/` as ephemeral in production until real object storage is implemented, and the env vars as documentation of intent.
4. **Committed secrets in history (1095).** `.env` (48 keys) and literal `render.yaml` values for `OPENSEARCH_PASSWORD`, `UPLOADS_SIGNING_SECRET`, `JWT_SECRET`, `GMAIL_APP_PASSWORD` etc. are in git history (`d63f99a` and earlier). Partially remediated in `c4b7395`; **rotate the exposed credentials** and confirm dashboard values for every `sync: false` key. `.env` remains tracked by that commit — untracking + `.gitignore` restoration is still outstanding work.
5. **Two permanently-red locally, green-in-CI-nuance suites:** locally `server-env-validation.test.js` now passes after `c4b7395`, but the pre-commit Jest step **hangs on open handles** after completion on this machine (suite itself finishes in ~269s; observed >12h until the exact PID was stopped). CI's Node 20 job runs the suite to completion. Don't `kill` by process name (AGENTS.md §28) — target exact PIDs.
6. **AI-dependent paths degrade silently:** with `OPENCODE_ENABLED=false` or no provider configured, assistant/investigation features return fixed-question/FAQ fallbacks (`No AI provider configured…` log lines are normal in tests). Free-model quotas rotate **per model** and rot is the commonest investigation failure (AGENTS.md §§29–31, 35) — check `opencode models` before debugging the runtime.
7. **Investigation runtime security posture is delicate:** the investigator has a narrow read-only shell allowlist and deny-all elsewhere (`.opencode/agents/investigator.md`); any shell permission change requires re-running `npm run test:spike` (AGENTS.md §§22–23, 26, 33). Never put `default_agent`/permission blocks in the shared `.opencode/opencode.json` (it would cage the operator's own session).
8. **Legacy/reserved integrations are status-only:** `BANK_API_*`, `RADIUS_*`, `TACACS_*`, `NETFLOW_*`, `WIFI_CONTROLLER_API`, `IRC`-style placeholders (`PHPMYADMIN_URL`, `REGISTRAR_*`, `IDS_*`) surface in the admin integration-status view but have no live implementation.
9. **`VITE_OPENSEARCH_URL`** is read by the admin server section but missing from `.env.example` (audit gap, §3 `*` items are the full list to backfill into `.env.example`).
10. **Repo hygiene traps:** repo-wide `biome check --write` rewrites hundreds of files (hook intentionally lints staged files only); `dist/` and `history/commit_work_log_v2.*` are generated snapshots — don't hand-edit the work-log exports; `PythonAi/` venv and `reports/`/`test-results/` are bulk artifacts to exclude from audits.

---

## 11. Client & Collaboration Context (Working with the Product Owner)

- **Client / Product Owner:** Shakibul Hasan Shaun
- **Primary Channel:** WhatsApp (Bengali/Banglish text, long voice notes, screen-recording videos, and phone screenshots).
- **Technical Background:** Non-technical; does not use Git/GitHub directly, struggles with English-only technical docs, and tests almost exclusively from an Android mobile browser (`Chrome` on `gartexhub.onrender.com`).

### What Was Suggested vs. What Actually Happened

1. **No Upfront Client Documentation:** The client never provided standard project documents (no PRD, SRS, BRD, Figma/wireframes, user flows, or acceptance criteria). All requirements were delivered informally across scattered WhatsApp messages, multiple WhatsApp groups, voice notes, and ad-hoc videos/screenshots.
2. **Ad-Hoc / Unprofessional Workflow:** There was no formal discovery phase, milestone sign-off, or structured QA process. Features were requested, reversed, and tested informally in chat.
3. **Structured Tracking Attempt (Google Sheets):** To prevent requirements and screenshots from getting lost, a bilingual (English + Bengali) **6-tab Google Sheets Tracker** (`READ_ME_FIRST`, `BUG_REPORTS`, `FEATURE_REQUESTS`, `UI_UX_FEEDBACK`, `QUESTIONS_SUPPORT`, `CHANGE_HISTORY`) was created, along with step-by-step mobile/desktop instructions explaining how to edit cells, insert rows, and link screenshots.
4. **Client Response to Tracking:** The client refused/declined to fill in, map screenshots, or verify items in the Google Sheet (citing free Drive permissions and discomfort with doing it manually). Instead, he ran WhatsApp exports through AI tools and sent a **130-page PDF** (`GarTexHub_Bug_Issue_Feedback_Tracker_AFTER_DIVIDER_UPDATED.pdf`) alongside ongoing WhatsApp messages.
5. **Requirement Churn & Contradictions:** Core business rules were repeatedly reversed mid-build, creating wasted work and regressions:
   - *Verification & Pricing:* Switched repeatedly between Paid Verification ($1.99 first month / $6.99 monthly / one-time fee), 2-month free promo coupons, and **100% permanent free access for everything** (`REQ-020`, Nov 17).
   - *Org Name Lock:* Changed between **90-day lock** (June/Sept + Sept 26 "sitting" notes) and **30-day / 1-month lock** (Nov 17 WhatsApp #40).
   - *Business Relationship 4-Step Flow:* Requested in June/July, implemented, then cancelled/asked to be removed (July 26 / Sept 12 / Oct 15), though remnants remain in profile UI (`BUG-018`).
   - *Buyer Request Form:* Requested multi-step → single form → back to multi-step.
   - *Free Agent Limit:* Changed from 10 agents → 3 agents.

### Client Personality & Behavior Patterns

- **Urgency & "All-at-Once" Expectation:** Expects a massive multi-role platform (marketplace + social feed + real-time chat + WebRTC calls + digital contracts + CRM + AI + Admin infra) to behave like Alibaba/LinkedIn/Upwork immediately, and gets frustrated when changes take time.
- **Emotional / Confrontational Under Stress:** When bugs appear or replies are delayed, he frequently uses blunt/insulting language (e.g., questioning developer competence, claiming nothing works, threatening to delete developer access/history, or saying "stop working"), only to later ask *"Ekhon ki bolen kaj colve?"* (Will work continue?).
- **Mobile-First Testing:** Because he tests on mobile Android Chrome, any desktop-only polish or hover-based UI immediately causes complaints.
- **Relies Heavily on AI Second Opinions:** Regularly pastes screenshots, code summaries, or developer messages into ChatGPT/Claude to challenge architectural or UI decisions.

### Mandatory Guardrails for the Next Developer

1. **Insist on Proper Documentation First:** Before starting major work, ask the client for formal project documentation (PRD, user flows, wireframes/Figma, and acceptance criteria)—or get written sign-off on a consolidated spec. Without it, you will be forced to guess requirements and get blamed for rework.
2. **Lock Scope in Writing Before Coding:** Never implement major changes from voice notes or casual chat without writing back the exact rule (1–2 sentences) and getting an explicit "Yes/OK".
3. **Maintain Your Own Dated Decision Log:** Since the client will not maintain a tracker himself, record every approved rule with its date so you can prove when a requirement was changed.
4. **Separate Release Blockers from New Ideas:** Define a strict MVP / Release checklist and finish bugs before accepting new features; otherwise, the project stays in an infinite `develop → bug fix → new requirement` loop.

---

## 12. Spec Baselines, Unreconciled Conflicts & Confirmed Open Bugs

### Where Requirements & Bug Lists Live

1. **Google Sheets Baseline (verified against code up to `2026-12-04`):**
   - Covers `BUG-001`–`BUG-038`, `REQ-001`–`REQ-019`, `UIX-001`–`UIX-012`, `QST-001`–`QST-010`, and 14 `CHANGE_HISTORY` rows.
   - Live sheet: [GarTexHub tracker](https://docs.google.com/spreadsheets/d/16sLM0sC4dgOfINZhEVnQJOKTc5MHGB0EX58vxm9VpG8/edit?gid=679364757#gid=679364757)
2. **Client's 40-Page / 130-Page PDF (`GarTexHub_Bug_Issue_Feedback_Tracker_AFTER_DIVIDER_UPDATED.pdf`):**
   - Pages 1–6: Same baseline as Google Sheets.
   - Pages 7–40: Structured WhatsApp appendix (`BUG-039`–`BUG-064`, `REQ-020`–`REQ-024`, `UIX-013`–`UIX-027`, 37 `CHANGE_HISTORY` rows from Nov 16–18, 2026). **Statuses are `New` / unverified against code.**
   - Pages 41–130 (130-page PDF only): 171 raw WhatsApp messages (Nov 16 – Dec 12, 2026), 48 embedded screenshot attachments (47 unique JPGs), and 2 embedded profile mockup PDFs (`meow-7.pdf` Buyer mockup, `meow-8.pdf` Buying House mockup).
3. **Latest Unincorporated Client Decision ("Settings / Owner Dashboard" 10-point consolidation):**
   - Client sent a 10-point note clarifying: `My Profile` stays at top; `Organization Name` has 90-day lock (re-verify docs if verified); `General Info` must be renamed for Chatbot enable/disable; no separate `Boosts` card (boost via post button); `Branding` purpose must be clarified before keeping; do not duplicate `Team Management` / `Contracts` from Owner Dashboard; rename `Subscription` to `Subscription & Billing`; `Settings` stays at bottom with Theme, Notifications ON/OFF, Security.

### Unreconciled Conflicts to Confirm with Client Before Coding

- **Monetization vs. Permanent Free (`REQ-020`):** Client instructed on Nov 17 to remove all paid gates/subscriptions and make everything (including verification and unlimited products) free forever while keeping the plan list internally. Confirm whether any paid plans remain.
- **Org Name Rename Lock:** 90 days (Sept 26 / latest Settings note) vs. 30 days (Nov 17 #40).
- **Support Email Destination:** `gartexhub@gmail.com` vs. `gartexhubsupport@gmail.com`.

### High-Priority Confirmed Open / Reopened Bugs (from `2026-12-04` Code Audit)

- **`BUG-001` (Critical):** `src/pages/BuyingHouseProfile.jsx:937` renders `<User2 />` without importing it → runtime `ReferenceError` crash.
- **`BUG-002` (Critical):** `src/pages/OrderManagement.jsx:264,279,283` calls `/api/orders` inside `apiRequest()` (producing `/api/api/orders` + double-JSON.stringify), and `server/server.js` has no `/api/orders` mount (though `Order` model exists in Prisma). *(Note: verify if an `/api/orders` mount was added after 12-04.)*
- **`BUG-003` (High):** `src/pages/ChatInterface.jsx:1472` passes `{ method: "POST", t, body }` instead of `token: t` → 401 Unauthorized on thread grant/transfer.
- **`BUG-005` (High, Reopened):** `server/services/feedService.js:727` sets `rolePath: "admin"/"owner"` and `src/pages/SearchResults.jsx` links to `/user/:id` & hardcoded `/factory/:id`.
- **`BUG-006` (High):** `src/pages/FeedManagement.jsx:189-215` attaches `blob:` URLs rejected by `feedPostService.js`.
- **`BUG-010` (High):** `Settings.jsx` Passkey deletion is client-only (missing `DELETE /auth/passkeys/:id`); member removal in Settings skips password confirmation.
- **`BUG-011` (High):** `OwnerDashboard.jsx` and `AgentDashboard.jsx` logout buttons call `navigate("/login")` without `clearSession()`.
- **`BUG-012` / `BUG-014` / `BUG-018` / `BUG-029` / `BUG-037`:** Coupon rule columns dropped; external contact/email exposure in `ProfilePage`/`RatingFeedback`; deprecated 4-step relationship UI & "Unverified" pills still rendered; `FeedItemCard` still shows "View Profile" & universal Boost without 3-dot Edit/Delete; logged-out Dark toggle still visible.

## 13. Complete Project & Technical Structure (Root → Level 2 → Level 3)

Verified against the working tree at `c4b73954` (directory counts exclude `node_modules/`, `.git/`, `dist/`). Junk/generated trees are called out explicitly so audits don't chase them.

```
/ (Root)
├── package.json                  # Single ESM manifest (pnpm@9.15.9 via packageManager; Node 22 recommended — several deps require ≥22)
├── pnpm-lock.yaml                # Primary lockfile (Render builds with --frozen-lockfile)
├── package-lock.json             # Legacy npm lockfile also present — do not mix pnpm/npm installs
├── pnpm-workspace.yaml           # Workspace declaration
├── vite.config.js                # Vite 6.3 + Tailwind v4 + PWA (shell-only precache) + dev proxy (/api, /uploads, /ws → :4000) + themeCssMapPlugin; base from VITE_BASE_URL (must stay absolute)
├── biome.json                    # Biome 2.6.3 lint/format rules (schema 2.6.3 — local biome must match)
├── render.yaml                   # Render free-tier web service blueprint (build: pnpm install --frozen-lockfile && vite build && prisma migrate deploy && db:generate && ci:reindex; start: pnpm run start:prod; healthCheckPath /health)
├── docker-compose.yml            # Local optional services: ollama, qdrant, opensearch, valkey
├── Dockerfile / .dockerignore    # Container build (not the Render path)
├── index.html                    # SPA entry: inline theme bootstrap, SEO/OpenGraph/PWA tags, Google verification
├── .env.example                  # Env template (181 keys; ~60 code-read vars missing — see §3 audit)
├── .env                          # ⚠️ Currently TRACKED (recommitted in 1095) — untrack & rotate secrets (§10.4)
├── .gitignore / .gitattributes / .gitmodules / .lfsconfig / .prettierignore
├── _config.yml                   # Jekyll (GitHub Pages): excludes only history/
├── AGENTS.md                     # Numbered engineering gotchas log (§§1–35) — read before touching fragile areas
├── Claude.md                     # Client-decision notes (Bengali/English, from WhatsApp evidence)
├── CODEBASE.md / README.md       # Generated codebase overview / project README (GitHub-flavored showcase)
├── HANDOVER.md                   # This document
├── AUDIT-REPORT.md / GARTEXHUB-B2B-MARKETPLACE-AUDIT.md   # Audit reports
├── tailwind.config.js / jest.config.cjs / playwright.config.ts / babel.config.cjs / eslint.config.js / allurerc*.mjs
├── rainmeter-plan.md / rainmeter-setup-tasks.md           # Owner's Rainmeter planning docs (added in 1096)
├── server.log / server.err.log   # Local runtime log leftovers (not source)
├── {}                            # Zero-purpose empty-name file committed in 0646 — delete when convenient
├── file_counts_per_commit.txt / session-ses_f4fa.md       # Leftover analysis/session artifacts
│
├── .husky/
│   └── pre-commit                # Biome (staged) → npm test → npm run build; needs core.hooksPath=.husky on fresh clones
├── .github/workflows/ (5)        # ci.yml · nodejs-tests.yml (Node 20 + 22.x) · opensearch-ci.yml · snake.yml · wiki-sync.yml
├── .opencode/
│   ├── opencode.json             # $schema only — NEVER add default_agent/permissions here (AGENTS.md §23)
│   ├── opencode.mcp.optional.json# Opt-in MCP servers with {env:…} interpolation (investigation only)
│   ├── agents/                   # investigator.md (read-only shell allowlist) · assistant.md
│   └── plugins/gartexhub-support/index.mjs
│
├── src/                          # React 19 SPA (375 files)
│   ├── main.jsx                  # Entry
│   ├── App.jsx                   # Router v7: 52 routes, ProtectedRoute + role constants, lazy safeLazy chunks
│   ├── tailwind.css              # Tailwind v4 @theme tokens
│   ├── sw.js                     # Workbox service worker (shell precache + runtime cache, HyperCache offline)
│   ├── pages/
│   │   ├── *.jsx                 # TexHub, Pricing, About, Terms, Privacy, HelpCenter, AccessDenied, NotFound,
│   │   │                         # MainFeed, SearchResults, BuyerProfile, FactoryProfile, BuyingHouseProfile,
│   │   │                         # ProfilePage, ChatInterface, CallInterface, ContractVault, NotificationsCenter,
│   │   │                         # VerificationPage, PartnerNetwork, ProductManagement, BuyerRequestManagement,
│   │   │                         # MemberManagement, OwnerDashboard, AgentDashboard, Insights, AdminPanel(.helpers/.utils),
│   │   │                         # AdminGovernance, FeedManagement, OrderManagement, RatingFeedback, Settings,
│   │   │                         # SharedPost, FeedbackPage, IndustryPage, JoinRequestPage, BoostDetailsPage, TaskTracker
│   │   ├── admin/sections/       # 12 AdminPanel sections (AI, CMS, Config, Finance, Home, Infra, MediaReview,
│   │   │                         # Network, Platform, Security, Server, FileExplorer) + caseTabs/ + shared/
│   │   ├── auth/ (5)             # Login, Signup, SignupUltra, ForgotPassword (also serves /reset-password), OnboardingPage
│   │   ├── chat/ (6)             # ChatSidebar, MessageArea, RightPanel, ThreadList, GrantTransferModal, chatUtils
│   │   └── support/ (4)          # SupportLanding, SupportWorkspace, SupportReportPreview, SupportSubmitted
│   ├── components/
│   │   ├── ui/ (21)              # BackButton, BotLogo, NeonAtom, CyberpunkCursor, NavDropdown, SpotlightCard, …
│   │   ├── support/ (16)         # Support portal components (CaseShell, Composer, EvidenceViewerModal, …)
│   │   ├── feed/ (4) · chat/ (4) · profile/ (2) · analytics/ (2) · admin/ (2) · leads/ (1) · products/ (1)
│   │   └── *.jsx                 # NavBar, Footer, FloatingAssistant, OfflineBanner, ErrorBoundary, motion/scroll utilities
│   ├── lib/ (27)                 # auth.js (apiRequest/JWT/refresh), ThemeProvider.jsx, logger.js, signedFile.js,
│   │                           # routeHealthCheck.js, routes.js, constants.js, validation.js, *Realtime.js (case/feed/notifications),
│   │                           # secureStorage.js, upload.js, usePageMeta.js, events.js, leadSource.js, cn.js, css helpers
│   ├── store/ (5)                # Redux Toolkit: index.js, themeSlice, configSlice, toastSlice, userSlice
│   ├── hooks/ (12)               # useSecureUser, useSupportCase, useSignedSrc, useAdminConfig, useAnalyticsDashboard, …
│   └── theme/
│       ├── themes/               # 12 generated theme CSS + registry.js/themes.ts/tokens.json
│       └── loadThemeStyles.js, themeParser.js, theme-utils.ts, page-wash.css, env-bg.css, THEME.md
│
├── server/                       # Express 5 API + WS + workers (587 files incl. uploads/logs)
│   ├── server.js                 # Entry (~1,400 lines): Helmet/CORS, 63 mounts, WS upgrade router, workers/intervals
│   ├── routes/ (63 routers)      # All mounted (auth…dev); orgOperationsRoutes nested under /api/org, seoRoutes prefix-less
│   ├── controllers/ (70 files)   # Thin HTTP handlers (*Controller.js)
│   ├── services/ (134 files)     # 113 top-level + investigation/ (15: opencodeRuntime, modelChain/Catalog, delivery,
│   │                           # redaction, classification, findings, quality, report, activityLabel, agents, runtimeConfig…)
│   ├── middleware/ (12)          # auth, supportToken, rateLimiter, requestCapture, requestLogger, errorHandler,
│   │                           # adminSecurity, adminStepUp, adminDualConfirm, adminAudit, entitlements, validateSearchFilters
│   ├── utils/ (29)               # prisma, localStore (AppState), db, valkey, corsPolicy, gatedStaticGuard,
│   │                           # signedFileUrl, logger, crashReporter, memoryBudget, appStateCache, validators, permissions
│   ├── seo/botMeta.js            # Crawler/SEO metadata + routes (sitemap/robots helpers)
│   ├── realtime/realtimeBus.js   # EventEmitter fan-out (notifications, feed, case events) for WS/SSE
│   ├── log/ (13)                 # logHub (50k ring), transport (/ws/logs + REST), search DSL, burst, parsers, format, levels/categories, file writers
│   ├── tui/ (24)                 # Blessed dashboard (app.js + 20 widgets) + ink/ (app.jsx + index.js loader; app.mjs regenerated at runtime)
│   ├── workers/ (3)              # caseRetentionWorker, joinRequestReminderWorker, leadRemindersWorker
│   ├── config/ (1) · schemas/ (1) · evals/ (3) · backups/ (2) · ssl/ (2)
│   ├── database/admin_audit.json # Legacy JSON audit seed/artifact
│   └── uploads/ (224 files)      # Runtime uploads — EPHEMERAL on Render free tier (§5)
│       ├── chat/, feed/, profile/, support/   # Public static prefixes
│       └── contracts/, calls/, search/         # Private prefixes (HMAC signed URLs only)
│
├── shared/ (9 files)
│   ├── dealLifecycle.js · workflowLifecycle.js · requirementValidation.js · event-taxonomy.json
│   ├── assistant/faqEngine.js
│   └── config/                   # boostPricing.js · geo.js · passwordPolicy.js · platformTaxonomy.js
│
├── prisma/
│   ├── schema.prisma             # PostgreSQL schema (104 models, 0 enums — string statuses)
│   ├── migrations/               # 28 applied migrations
│   └── migrations_hypercache_draft.sql  # Unapplied draft — do not assume active
│
├── public/ (24)                  # Copied to dist/: favicons, brand/(6), fonts/(1), manifest.json, robots.txt,
│                                 # sitemap.xml, pages.xml, og-image.png, screenshots, google…html verification
├── scripts/ (35)
│   ├── ci/ (3)                   # reindex-opensearch.mjs · smoke-search.mjs · (+1)
│   ├── db/ (6)                   # create-owner-admin.mjs · backfill-*.mjs · migrate-support-attachments.mjs
│   ├── docs/ (1)                 # generate-reference.mjs
│   ├── perf/ (2)                 # lab-benchmark / serve-dist helpers
│   └── *.mjs/*.js/*.html/*.css/*.py/*.sh  # diagnose.mjs · supervise-server.mjs · sync-wiki.mjs · neon-*.mjs/html ·
│                                 # theme overlay CSS inputs (12) · generate-themes.py · theme_specs.py · verify-precommit-gate.sh
├── tests/ (132)
│   ├── unit/ (112)               # Jest unit suites
│   ├── integration/ (13)         # HTTP/integration incl. investigation-readonly spike (test:spike)
│   ├── e2e/ (3)                  # Playwright specs
│   └── setupTests.js · testServer.js · __mocks__/
├── electron/main.cjs             # Desktop wrapper (built dist/ + API)
├── PythonAi/                     # HaramDetection YOLO sidecar + venv (23,855 files incl. venv — exclude from audits)
├── docs/ (321) · atlas/ (26) · brand/ (7) · wiki-assets/ (13) · history/ (1,114: 1,100 commit docs + index/progress/exports)
├── more conv/ (142) · whatsapp-chats/ (198) · bugs/ (21) · client_forensic_analysis/ (21)   # Client evidence floors — read-only reference; see Claude.md
├── _GarTexHub_Audit/ (37) · qa-screenshots/ (9) · reports/ (2,317 generated) · test-results/ (4 generated)
└── codex-transcript-viewer/      # Git submodule (masonc15/codex-transcript-viewer) — empty until init
```

Corrections to the draft structure this replaces: `OnboardingWizard.jsx` and `SupportReports.jsx` no longer exist (deleted upstream), there is no `MvpDashboard.jsx` or `BrandMark.jsx` (brand marks live in `brand/` + `public/brand/`), `scripts/run.sh`/`seed-admin-config.js` don't exist (see `scripts/db/`), `server/routes/` has **63** routers (all mounted), and server services number 134 files including `investigation/`.

---

*Generated 2026-12-13 from the working tree at `c4b73954`. Env audit: 220 `process.env.*` + 6 `import.meta.env.*` names swept across `src/ server/ shared/ scripts/ electron/` vs 181 `.env.example` keys.*
