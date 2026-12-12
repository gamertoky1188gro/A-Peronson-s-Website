# Rainmeter Project — Global Deduplication Plan (Phases 1–5)

- Date: 2026-12-12
- State: **0 active configs** (verified; Rainmeter running clean). No Rainmeter files modified during research.
- Supersedes: `rainmeter-setup-tasks.md` (previous 20-task list) — pending approval, do not execute Phase 6 yet.
- Gate: **STOP — awaiting approval of this plan before any installation/setup.**

Conventions: features marked *verified* were confirmed in installed files (configs, READMEs, measure/plugin usage) during tonight's audits. Unknowns are stated as unknown — nothing invented.

---

## PHASE 1 — Package audit

| # | Package (exact name) | Author | Version | Source | Type | Configs | What it provides (verified) | Internal enable/disable | Dependencies | Compatibility / maintenance / known issues |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Rainmeter | Rainmeter (SignPath-signed) | 4.5.28.3936 | Installed `C:\Program Files\Rainmeter` | Application platform | — | Host app; core measures (NowPlaying, WebParser, SysInfo, Time…) and core plugins | — | — | Current; stable tonight |
| 2 | JaxCore (Core) | Jax (EnhancedJax) | v50410 (2022-11-03) | github.com/Jax-Core/JaxCore (archived 2024-11-22) | **Framework/infrastructure** | 17 | S-Hub module hub, WebView configurator (Main), custom context menus (Ctx), 12 Accessories (Toast, Popup, Overlay, MediaDetails, Welcome, UpdatePrompt, GlobalVersionChecker…), hotkey platform, FrostedGlass blur | Per-module via S-Hub/Main configurator; accessories load on demand | Hotkey, PowershellRM, ActionTimer, Focus, InputText, Mouse/MouseXY, ConfigActive, FrostedGlass, SysInfo, MouseXY, RunCommand, FileChoose, WebView, Chameleon, MagickMeter, ShowInToolbar (all present in `Plugins\`) | **Archived/frozen.** Installer broken on modern systems (GitHub API rate limit + MSIX PowerShell `Expand-Archive` failure — both hit 2026-12-11) but skin files install/load manually (verified). Heavy: 47 Script + 28 PowershellRM measures |
| 3 | Monstercat Visualizer for Rainmeter | marcopixel | **2.1.0** (installed update) | github.com/marcopixel/Monstercat-Visualizer; local `Monstercat.Visualizer.for.Rainmeter_2.1.0.rmskin` | Standalone skin | 9 | Audio bars (AudioLevel/FFT), cover-based + genre-based colors, media controls + progress, Song Information, Cover art, Settings UI, auto-hide on idle/no player, audio device selection, update checker | Rich: `variables.ini` keys incl. `MPMode`, `PlayerName`, `EnableAutoHide`, `EnableAutoMute`, `ShowProgressBar`, `EnableDynamicColors`, `EnableDynamicFontColors`, `EnableDropShadow`, Scale/Bar/FFT params, genre colors; Settings skin windows | AudioLevel (core-bundled), WebNowPlaying, Chameleon, Mouse, InputText, RunCommand, SysColor, Win7AudioPlugin (core), GPMDPPlugin (only in GPMDP mode; dead service) | 2.1.0 **removes Spotify mode + SpotifyPlugin entirely**. v2.0.2 crashed Rainmeter every launch (SpotifyPlugin `GetOAuthKey` unhandled WebException — verified in Event Viewer). Current |
| 4 | Stellar | aohiocawhda (from source filename `stellar_by_aohiocawhda.rmskin`; no [Metadata]/README in package) | not stated in files | Local rmskin in Downloads (2026-12-11) | Standalone bundle suite | 13 (Bundle 1, Bundle 2, Dock; Individual ×10) | Bundle: clock/date, weather (Weather.com current + 15-day + alerts), now-playing + controls, recycle bin w/ size, disks C/D, battery, power buttons, 6-icon dock. Individual: same widgets unbundled (Clock, Weather, Stats, Power, Recycle bin, Music cover/player/title, Image, Dock) | **None found**: no Enable/Disable/Show/Hide variables in `Variables.inc`/`WVariables.inc`, zero `Disabled=#…#` in Bundle inis. Bundle widgets **cannot be individually disabled via verified options** | WebNowPlaying; PowerPlugin + RecycleManager.dll (skin-local); core measures | Worked in user layouts 2026-12-11. Author/version/maintenance unknown from files. Weather needs Weather.com API key (present in user's variables — worked in screenshot) |
| 5 | ModularPlayers | Jax | v2.64 | github.com/Jax-Core/ModularPlayers | JaxCore module | 1 (`Main`) | Full media player UI: 10 presets, animated/scalable styles, transport controls, cover theming (Chameleon), backends NowPlaying + WebNowPlaying + WindowsNowPlaying | Presets + settings via JaxCore configurator | Chameleon, MagickMeter, WebNowPlaying, WindowsNowPlaying (796… patch build `487E7AD9…` installed), ActionTimer, FrostedGlass, SysInfo; `MediaPlayer.dll` (skin-local) | JaxCore archived/frozen (see #2). Was loaded by user pre-unload without crash |
| 6 | ModularClocks | Jax | v2.5 | github.com/Jax-Core/ModularClocks | JaxCore module | 1 (`Main`) | 5 clock presets, animated styles, resizable/scalable | Preset selection via configurator | MagickMeter, WebNowPlaying, InputText, SysInfo | Frozen. Date display inside presets **unverified** — check at setup |
| 7 | ModularVisualizer | Jax | v1.1 | github.com/Jax-Core/ModularVisualizer | JaxCore module | 2 (`Main`, `Accessories`) | Bars: 40+ customization options, built-in styles, live bar transparency, layering tools, audio detection (AudioAnalyzer) | Extensive configurator options | AudioAnalyzer, Drag&Drop, CursorColor (skin-local list), PowershellRM, ConfigActive, FileChoose, WebNowPlaying, WindowsNowPlaying, SysInfo | Frozen |
| 8 | MIUI-Shade | Jax | v2.03 | github.com/Jax-Core/MIUI-Shade | JaxCore module | 2 (`Main`, `Activator`) | Android-style control-center shade: quick toggles (WiFi status, power), integrated media controls, weather status module, customizable hotkeys, Dark/Light/Blur/Acrylic themes | Shade toggles + configurator | WebNowPlaying, Chameleon, WiFiStatus*, RunCommand, PowerPlugin (core), Win7AudioPlugin (core), FrostedGlass, IsFullScreen, SysInfo, ConfigActive, ActionTimer, Mouse | Frozen. *WifiStatus.dll not in global/core plugin folders — resolves skin-locally or missing; verify via log at setup |
| 9 | ValliStart | Jax | v3.60 | github.com/Jax-Core/ValliStart | JaxCore module | 8 | Start-menu replacement: file browser (FileView ×39 measures), pinned shortcuts + ShortcutsEditor, media controls, volume hook, weather, accessories (Page, Popup, Unload) | Configurator + editor skin | FileView (core-bundled), WebNowPlaying, WindowsNowPlaying, YourFlyouts.dll (uses flyouts), UsageMonitor (core), WifiStatus*, FrostedGlass, PowershellRM, etc. | Frozen. README feature bullets partly boilerplate shared with MIUI-Shade — core identity is start menu/file browser |
| 10 | YourMixer | Jax | v2.16 | github.com/Jax-Core/YourMixer | JaxCore module | 3 (`Main`, ControlScreen, Unload) | Per-app volume mixer (AppVolume), 7 appearance presets, 9 alignments, background blur | Presets/alignments via configurator | AppVolume, Win7AudioPlugin (core), PowershellRM, TrayIcon, AudioLevel (core), FrostedGlass, YourFlyouts.dll, Hotkey, Focus, InputText, Mouse, SysInfo, ActionTimer | Frozen |
| 11 | YourFlyouts | Jax | v2.05 | github.com/Jax-Core/YourFlyouts | JaxCore module | 2 (`Main`, BrightnessHook) | System flyouts: volume, brightness, media, Caps/Num/Scroll-Lock; multiple styles, smooth animations (reducible/off), multi-monitor, customizable timeout/colors/size/hotkeys; NowPlaying + WebNowPlaying backends | Extensive configurator + hotkeys | YourFlyouts.dll, Backlight, FlightModeWatcher, ScreenBrightness, SysColor, HotKey, FrostedGlass, WebNowPlaying, WindowsNowPlaying, AudioLevel (core), Win7AudioPlugin (core), Focus, Mouse, PowershellRM, ActionTimer, SysInfo | Frozen |
| 12 | Keylaunch | Jax | v2.21 | github.com/Jax-Core/Keylaunch | JaxCore module | 2 (`Launch`, `Main`) | Hotkey-grid launcher: unlimited hotkeys, custom icons/actions, 5 animation presets (VectorSlide, Expand, Bottom, Spin, Center), fully scalable | Configurator (icons/actions/hotkeys) | ActionTimer, FileChoose, InputText (core), PowershellRM, SysInfo | Frozen. Config split: `Launch` = activator/hotkey listener, `Main` = grid UI |
| 13 | IdleStyle | Jax | v1.63 | github.com/Jax-Core/IdleStyle | JaxCore module | 5 | Idle-state animator for skin *groups*: custom animations, multi-monitor, ExtenderDisplay/ExtenderEditor addons, JDWS addon | Configurator (groups/animations) | HotKey, FileChoose, FrostedGlass, PowerPlugin (core), PowershellRM, WebNowPlaying, SysInfo, IsFullScreen, Mouse, ActionTimer | Frozen. Heavy WebParser reference count (199) across config files/addons |
| 14 | Plainext | Jax | v1.83 | github.com/Jax-Core/Plainext | JaxCore module | 1 (`Main`) | Text dashboard: real-time system monitor (UsageMonitor graphs, FreeDiskSpace, PhysicalMemory, NetIn/Out, WifiStatus), customizable text, 2 alignments, Appearance/Modules/General settings tabs | Modules/Appearance/General tabs in configurator (per-widget module toggles) | UsageMonitor (core-bundled), SysInfo, RunCommand (core), WifiStatus* | Frozen |
| 15 | Mond | not stated in files (first ini has no [Metadata]) | not stated | Local `mond.rmskin` in Downloads (2026-12-11) | Standalone skin | 5 (Clock, Player, Weather, Recycle Bin, Settings) | Minimal: clock, media player, weather, recycle bin | None found (no Enable/Show toggles in inspected files) | NowPlaying.dll, WebParser.dll, RecycleManager.dll, InputText.dll (all skin-local legacy plugins), SysInfo | Worked in user layout pre-unload. Author/version/maintenance unknown; legacy plugin style |
| 16 | Frost Glass V4 | not stated (no README/metadata in zip listing; zip contains single `.rmskin`) | V4 (name only) | Local `Frost-Glass-V4-Rainmeter-Skin.zip` in Downloads | Standalone skin | 6 (Clock, Date, Dock, Office, productivity, Side Menu) | Glass widgets: clock, date, dock, office/productivity (contents unverified beyond names/measures), side menu; AudioLevel-heavy visualizer elements; topping/sp.spotify-based elements | `EnableDynamicColors`, `ShowMonstercatCover` only (in `@Resources\variables.ini`) | AudioLevel (core), FrostedGlass, ColorExtract (skin-local), NowPlaying/NowPlaying.dll, InputText, **SpotifyPlugin** | ⚠️ **Crash risk**: references SpotifyPlugin — same unhandled-exception crash as Monstercat ≤2.0.2 if its Spotify measures load. Contents partially unverified |
| 17 | WindowsNowPlaying patch (`zzzzzz.rmskin`) | deathcrafter | 1.0.0.4 | Jax-Core/22H2-MediaPatch (installer-downloaded) | Utility (plugin only) | 0 skins | Replacement `WindowsNowPlaying.dll` for Windows 22H2+ media sessions | n/a | — | Already applied 2026-12-11 (hash `487E7AD9954E…` won overwrite order). Not a desktop feature; listed for dependency completeness |
| 18 | Global plugin folders | — | — | `C:\Program Files\Rainmeter\Plugins` (core: ActionTimer, AdvancedCPU, AudioLevel, CoreTemp, FileView, FolderInfo, InputText, iTunesPlugin, PerfMon, PingPlugin, PowerPlugin, QuotePlugin, ResMon, RunCommand, SpeedFanPlugin, UsageMonitor, Win7AudioPlugin, WindowMessagePlugin) + `%APPDATA%\Rainmeter\Plugins` (27 user dlls) + `@Vault` + skin-local `@Resources\Plugins` | Infrastructure | — | Shared plugin pool | — | — | Note: installed `FrostedGlass.dll` is MIUI-Shade's build (overwrote Core's during manual module install — API-compatible in practice, verify JaxCore blur at setup). `SpotifyPlugin.dll` still present globally, now unreferenced by any winner |

Mandatory vs optional: In Rainmeter every config is optional except transient helpers that must be active for their parent feature to work (`MIUI-Shade\Activator`, `Keylaunch\Launch`, `IdleStyle\Launch`, `#JaxCore\Ctx`/Accessories loaded on demand, Monstercat `init`/`update` self-deactivating helpers). No skin requires another *skin* active except JaxCore modules requiring Core installed (files), not necessarily Core's `Main` config loaded.

---

## PHASE 2 — Feature matrix (capability → all providers found)

- Basic clock & date → Stellar (Bundle/Individual), Mond, Frost Glass (Clock+Date separate), Plainext (time text)
- Advanced animated clock → ModularClocks (5 presets)
- Weather current conditions → Stellar (Weather.com), Mond Weather
- Weather extended forecast + alerts → Stellar only (15-day + alerts in WVariables URL)
- CPU per-core monitoring → Plainext (UsageMonitor)
- RAM monitoring → Plainext (PhysicalMemory), Stellar Stats
- Storage monitoring → Plainext (FreeDiskSpace), Stellar (Bundle 2 / Stats)
- Battery monitoring → Stellar (BatteryPercentage)
- Network throughput → Plainext (NetIn/NetOut), Frost Glass (NetIn/Out)
- Wi-Fi status → Plainext, MIUI-Shade, ValliStart (WifiStatus plugin)
- Audio visualizer bars → Monstercat 2.1.0, ModularVisualizer, Frost Glass (AudioLevel bars)
- Media player UI + transport → ModularPlayers, Mond Player, Stellar Music player (+ Bundle mini-controls), Monstercat (transport buttons only)
- Song information (title/artist) → Monstercat Song Information, Stellar Music\title, ModularPlayers (inside player)
- Album artwork → Monstercat Cover, Stellar Music\cover, ModularPlayers (cover + Chameleon theming)
- App launcher/dock → Keylaunch (hotkey grid), Stellar Dock/Bundle-Dock, Frost Glass Dock, ValliStart pinned (inside start menu)
- Start menu → ValliStart only
- Quick settings / control center → MIUI-Shade; ValliStart (secondary claim)
- Per-app volume mixer → YourMixer only
- System flyouts (volume/brightness/media/lock-keys) → YourFlyouts only
- Idle animations / skin groups → IdleStyle only
- Notes/text board → Plainext (customizable text); Frost Glass Office/productivity (unverified)
- Recycle bin → Stellar (Bundle 1 + Individual), Mond Recycle Bin, Plainext (RecycleManager ref)
- Power controls (sleep/restart/shutdown) → Stellar (Bundle 2 card + Individual Power; PowerPlugin core)
- Notifications/toasts/popups → #JaxCore Accessories (Toast/Popup/GenericInteractionBox)
- Custom context menus → #JaxCore Ctx only
- Skin hub / module manager → #JaxCore S-Hub only
- Skin configurator UI → #JaxCore Main (WebView) only
- Global hotkey platform → #JaxCore Hotkey system; per-module hotkeys (Keylaunch, MIUI-Shade, YourFlyouts)
- Blur/glass effects → FrostedGlass plugin (JaxCore-provided; used by JaxCore, Frost Glass, IdleStyle, MIUI-Shade, ModularPlayers, ValliStart, YourFlyouts, YourMixer) — Stellar's glass look is image-based, no FrostedGlass plugin
- Cover-color theming → Monstercat (dynamic colors), ModularPlayers (Chameleon), Frost Glass (ColorExtract)
- Genre-based colors → Monstercat only (EDM/House/DnB/… variables)
- Audio device selection → Monstercat (devicelist) only
- Multi-monitor support → IdleStyle, YourFlyouts (explicit); others window-position dependent
- Update checker → Monstercat MeasureUpdateChecker, #JaxCore GlobalVersionChecker (utilities, not desktop features)
- Calendar (month view) → **none found**
- GPU monitoring → **none surfaced by any installed skin** (Rainmeter core has CoreTemp/SpeedFan plugins; no skin uses them)
- Web/app search launcher → **none found** (Keylaunch actions unverified for web search)
- Window management/tiling → **none found**

---

## PHASE 3 — Deduplication report (per capability: winner + rejected alternatives)

Criteria applied: (1) completeness/advanced features (2) modern UI (3) customization (4) visuals/animation (5) reliability/compat (6) maintenance (7) performance (8) dependencies/integration.

**Strict Staller bundle ruling (applies to several rows below):** Stellar Bundle 1/2 are monolithic single inis. Verified: no per-widget enable/disable variables exist in `Variables.inc`/`WVariables.inc`, and zero `Disabled=#…#` references in the Bundle inis. Per spec, a bundle whose redundant widgets cannot be disabled via verified options must be reconsidered → **Stellar Bundle is rejected as a whole**. Stella's winning *functions* are instead served by its own `Individual` configs (Weather, Stats=battery, Power, Recycle bin), which are separately activatable. This avoids editing skin files and avoids duplicate widgets.

1. **Clock display (advanced)** → **ModularClocks** — only provider with animated presets/resizing. Rejected: Stellar Individual\Clock & Bundle clock (basic text clocks; Bundle cannot be disabled), Mond Clock, Frost Glass Clock, Plainext time text. *Open:* whether chosen preset displays date — verify at setup; fallback is Stellar Individual\Clock as basic clock+date.
2. **Weather (current + extended + alerts)** → **Stellar** (`Individual\Weather`, Weather.com 15-day + alerts). Rejected: Mond Weather (current-only evidence), module weather mini-statuses (MIUI-Shade/ValliStart/JaxCore gVars feed — components, not full weather).
3. **System monitoring — CPU per-core / RAM / storage / network** → **Plainext** (UsageMonitor core plugin, per-module toggles in its settings tabs, FreeDiskSpace/PhysicalMemory/NetIn/Out). Rejected: Stellar Stats (aggregate SysInfo-class readouts, no per-core graphs evidenced), Frost Glass productivity (NetIn/Out only, unverified), JaxCore SysInfo (configurator internals).
4. **Battery** → **Stellar Individual\Stats** (BatteryPercentage; Plainext fingerprint has no battery measure). Rejected: Bundle 2 battery (bundle rejected, see ruling).
5. **Wi-Fi status** → **Plainext** (monitor context; same WifiStatus dependency as rivals). Rejected: MIUI-Shade/ValliStart (status is incidental inside shade/start menu). *Dependency unresolved:* `WifiStatus.dll` in neither global nor core plugin folder — presumed skin-local; verify plugin loads (log) at setup.
6. **Audio visualizer** → **Monstercat Visualizer 2.1.0** — most complete integration (cover/genre colors, progress, auto-hide, device selection, settings UI), actively maintained, crash path removed in 2.1.0, verified stable tonight. Rejected: ModularVisualizer (more tweaks — live transparency/layering — but JaxCore frozen/archived and narrower integration), Frost Glass bars (unverified + SpotifyPlugin trap).
7. **Media player UI** → **ModularPlayers** — 10 presets, Chameleon theming, three backends incl. patched WindowsNowPlaying. Rejected: Mond Player (minimal, legacy plugins), Stellar Music player trio (basic widgets; Bundle player unusable separately per ruling), Monstercat transport (buttons only, part of #6).
8. **Song information** → **Monstercat Song Information** (dedicated config, pairs with Cover + visualizer colors). Rejected: Stellar Music\title, ModularPlayers internal title (inside player UI #7).
9. **Album artwork** → **Monstercat Cover** (dedicated config; feeds dynamic colors). Rejected: Stellar Music\cover, ModularPlayers cover (inside player).
10. **App launcher** → **Keylaunch** — unlimited hotkeys + custom icons/actions + 5 animations is strictly more advanced than mouse docks. Rejected: Stellar Dock (6 static icons; also bundle-adjacent), Frost Glass Dock, ValliStart pinned (inside start menu #12).
11. **Start menu** → **ValliStart** — only provider (FileView browser, editor, volume hook). No rival.
12. **Control center / quick-settings shade** → **MIUI-Shade** — purpose-built shade (WiFi/power toggles, media, hotkeys). Rejected: ValliStart (its core is start menu/file browser; control-center README lines are shared boilerplate).
13. **Per-app volume mixer** → **YourMixer** — only provider (AppVolume).
14. **System flyouts** → **YourFlyouts** — only provider (volume/brightness/media/lock-keys, multi-monitor).
15. **Idle animations** → **IdleStyle** — only provider (skin groups, multi-monitor, extenders).
16. **Notes / text productivity** → **Plainext** (customizable text, settings tabs). Rejected: Frost Glass Office/productivity (contents unverified from files; no README). *Partial:* true sticky-notes editing not evidenced in any package.
17. **Recycle bin** → **Stellar Individual\Recycle bin**. Rejected: Mond Recycle Bin (unknown author/maintenance, legacy plugins, fewer integrations), Bundle 1 bin (bundle rejected).
18. **Power controls** → **Stellar Individual\Power** (PowerPlugin is core-bundled). Rejected: Bundle 2 power card (bundle rejected), MIUI-Shade power toggle (inside shade #12).
19. **Notifications/toasts/popups** → **#JaxCore Accessories** (infrastructure-adjacent; see Phase 4). No standalone rival installed.
20. **Context menus** → **#JaxCore Ctx** (unique).
21. **Blur/glass platform** → **FrostedGlass plugin via #JaxCore/@Vault** (single shared dll; already installed). Not a skin task — dependency of #1/#12/#13 etc.

Rejected entirely: **Stellar Bundle** (monolith, no toggles — see ruling), **Frost Glass V4** (all functions superseded + SpotifyPlugin crash trap + unverified contents), **Mond** (every function superseded; unknown maintenance), **ModularVisualizer** (Monstercat wins #6), **Stellar Individual\Clock/Music\*/Dock/Image** (superseded by #1/#7/#8/#10 or basic duplicates).

---

## PHASE 4 — Infrastructure vs user features

**Infrastructure (frameworks/dependencies/utilities) — not counted as desktop features:**
- Rainmeter 4.5.28 + core plugins (AudioLevel, UsageMonitor, FileView, PowerPlugin, ActionTimer, InputText, RunCommand, Win7AudioPlugin, SysInfo/NowPlaying/WebParser core measures)
- Global plugin folder (27 dlls) + `@Vault` plugin store + skin-local plugins
- **#JaxCore Core** — framework required by its 10 modules for configurator (Main), hub (S-Hub), hotkeys, Ctx, Accessories, FrostedGlass. Genuine installation requirement → **one infrastructure task** (Phase 5, Task 1). Its Accessories/Ctx *are* user-facing (rows 19–20 in Phase 3) but load automatically with Core/modules — represented inside that task, not separate desktop tasks.
- WindowsNowPlaying patch (already applied — dependency of ModularPlayers/YourFlyouts/ValliStart media backends, done)
- Update checkers (Monstercat, JaxCore) — utilities, no task

**JaxCore widgets** (core-bundled accessories: Toast, Popup, Overlay, MediaDetails, Welcome…) — load on demand by Core/modules; no standalone tasks.
**JaxCore modules** (user features on the framework): ModularPlayers, ModularClocks, ModularVisualizer (rejected), MIUI-Shade, ValliStart, YourMixer, YourFlyouts, Keylaunch, IdleStyle, Plainext.

---

## PHASE 5 — Final deduplicated winner list (installation order)

| Task | Capability | Winner (exact package) | Features supplied | Disabled in this setup | Dependencies | Official source | Why it won / alternatives rejected |
|---|---|---|---|---|---|---|---|
| 1 | Framework platform (hub, configurator, hotkeys, ctx, toasts, blur) | **JaxCore Core v50410** | S-Hub, Main configurator, Ctx menus, Accessories, hotkey + FrostedGlass platform | Installation wizard config stays off after setup | 16 plugins (all present in `Plugins\`); WebView2 runtime for configurator UI | github.com/Jax-Core/JaxCore | Only provider of hub/configurator/menus; required by tasks 3, 6, 8–13. Frozen/archived — mitigated by manual install (installer broken) + per-task verification |
| 2 | Weather (current + 15-day + alerts) | **Stellar** | Conditions, icon, temp, 15-day forecast, alerts | Bundle weather (bundle not used) | WebNowPlaying not needed; Weather.com API key (already in variables); WebParser core | Local `stellar_by_aohiocawhda.rmskin` (Downloads) | Only full-forecast provider. Rejected: Mond Weather (current only) |
| 3 | Advanced clock | **ModularClocks v2.5** | 5 animated clock presets, resizable | Stellar/Mond/Frost Glass clocks off | MagickMeter, WebNowPlaying, InputText, SysInfo; JaxCore Core | github.com/Jax-Core/ModularClocks | Only animated-preset clock. Rejected: Stellar Individual\Clock (basic), Mond/Frost Glass clocks |
| 4 | System monitoring (CPU per-core, RAM, storage, network) + text board | **Plainext v1.83** | UsageMonitor graphs, disk/RAM/net readouts, customizable text, alignment options | Stellar Stats (storage/RAM part), Frost Glass productivity | UsageMonitor (core), SysInfo, RunCommand (core), WifiStatus* | github.com/Jax-Core/Plainext | Only per-core monitoring. Rejected: Stellar Stats (aggregate), Frost Glass (unverified) |
| 5 | Battery + Wi-Fi status | **Stellar Individual\Stats** (battery) / Plainext (Wi-Fi, in task 4) | Battery %; Wi-Fi status | Bundle 2 battery bar | Stellar: core measures; Wi-Fi: WifiStatus* | as above | Battery: only Stellar evidences it. Wi-Fi: Plainext context wins over shade/start incidental status |
| 6 | Audio visualizer + song info + cover | **Monstercat Visualizer 2.1.0** | Bars, cover/genre colors, progress, transport, Song Information, Cover, settings UI, device selection | Spotify/GPMDP modes (removed by 2.1.0 / unused); ModularVisualizer & Frost Glass bars off | AudioLevel (core), WebNowPlaying, Chameleon, Mouse, InputText, SysColor; MPMode=Web already set (NowPlaying mode available for desktop-app SMTC) | github.com/marcopixel/Monstercat-Visualizer | Most complete + maintained + crash-free in 2.1.0. Rejected: ModularVisualizer (frozen, narrower), Frost Glass (crash trap) |
| 7 | Media player UI | **ModularPlayers v2.64** | 10 presets, transports, cover theming, playlists* (*preset-dependent) | Mond Player, Stellar Music widgets, Bundle player | Chameleon, MagickMeter, WebNowPlaying, WindowsNowPlaying (patched), FrostedGlass; JaxCore Core | github.com/Jax-Core/ModularPlayers | Most advanced player. Rejected: Mond (minimal), Stellar Music (basic trio) |
| 8 | App launcher (hotkey grid) | **Keylaunch v2.21** | Unlimited hotkey launching, custom icons/actions, 5 animations, scalable | Stellar/Frost Glass docks off | ActionTimer, FileChoose, InputText (core), PowershellRM, SysInfo; JaxCore Core | github.com/Jax-Core/Keylaunch | Strictly more advanced than mouse docks. Rejected: Stellar Dock, Frost Glass Dock |
| 9 | Start menu replacement | **ValliStart v3.60** | File browser start menu, pinned shortcuts + editor, media controls, volume hook | Native start menu displaced by design (WinBlock optional) | FileView (core), WebNowPlaying, WindowsNowPlaying, YourFlyouts.dll, UsageMonitor (core), FrostedGlass, PowershellRM; JaxCore Core | github.com/Jax-Core/ValliStart | Only provider. No rival |
| 10 | Control-center shade | **MIUI-Shade v2.03** | Pull-down shade, Wi-Fi/power toggles, media controls, weather status, hotkeys, 4 themes | ValliStart control-center overlap ignored (start menu only) | WebNowPlaying, Chameleon, WiFiStatus*, PowerPlugin (core), Win7AudioPlugin (core), FrostedGlass; JaxCore Core | github.com/Jax-Core/MIUI-Shade | Purpose-built shade. Rejected: ValliStart for this function (start-menu core) |
| 11 | Per-app volume mixer | **YourMixer v2.16** | Per-app volume, 7 presets, 9 alignments, blur | — | AppVolume, Win7AudioPlugin (core), PowershellRM, TrayIcon, AudioLevel (core), FrostedGlass, YourFlyouts.dll; JaxCore Core | github.com/Jax-Core/YourMixer | Only provider |
| 12 | System flyouts | **YourFlyouts v2.05** | Volume/brightness/media/lock-key flyouts, styles + animations, multi-monitor | — | YourFlyouts.dll, Backlight, FlightModeWatcher, ScreenBrightness, SysColor, HotKey, FrostedGlass, WebNowPlaying, WindowsNowPlaying; JaxCore Core | github.com/Jax-Core/YourFlyouts | Only provider |
| 13 | Idle animations | **IdleStyle v1.63** | Skin-group idle animations, multi-monitor, extenders | — | HotKey, FileChoose, FrostedGlass, PowerPlugin (core), PowershellRM, WebNowPlaying; JaxCore Core | github.com/Jax-Core/IdleStyle | Only provider |
| 14 | Recycle bin + power controls | **Stellar Individual\Recycle bin + Power** | Bin size/icon; sleep/restart/shutdown | Bundle 1 bin / Bundle 2 power card (bundle rejected) | RecycleManager.dll (Stellar skin-local), PowerPlugin (core) | Local stellar rmskin | Integrated-lite widgets from winning weather author; separately activatable. Rejected: Mond Recycle Bin, Bundle widgets |

\* WifiStatus.dll location to be verified at setup (Rainmeter log plugin-load errors if missing; skin-local `@Resources\Plugins` is the likely resolution path — check during tasks 4/10).

## Dependency graph

```
Rainmeter 4.5.28 (installed)
├── Core-bundled plugins/measures: AudioLevel, UsageMonitor, FileView, PowerPlugin,
│   ActionTimer, InputText, RunCommand, Win7AudioPlugin, SysInfo, NowPlaying, WebParser
├── Global user plugins (%APPDATA%\Rainmeter\Plugins, 27 dlls) + @Vault
└── JaxCore Core v50410  [FRAMEWORK — install/setup first]
    ├── WebView configurator Main / S-Hub / Ctx / Accessories / Hotkey / FrostedGlass
    └── Modules (each also needs shared plugins above):
        ├── ModularClocks ── MagickMeter, WebNowPlaying
        ├── ModularPlayers ── Chameleon, MagickMeter, WebNowPlaying, WindowsNowPlaying(patched)
        ├── Plainext ── UsageMonitor(core), WifiStatus?
        ├── Keylaunch ── FileChoose, PowershellRM
        ├── ValliStart ── FileView(core), YourFlyouts.dll, WindowsNowPlaying, FrostedGlass
        ├── MIUI-Shade ── Chameleon, WiFiStatus?, PowerPlugin(core), FrostedGlass
        ├── YourMixer ── AppVolume, TrayIcon, YourFlyouts.dll, FrostedGlass
        ├── YourFlyouts ── YourFlyouts.dll, Backlight, FlightModeWatcher, ScreenBrightness, SysColor, HotKey
        └── IdleStyle ── HotKey, FileChoose, FrostedGlass, PowerPlugin(core)
Standalone (no Core dependency):
├── Stellar Individual configs ── WebNowPlaying, PowerPlugin(core), RecycleManager.dll (skin-local), Weather.com API key
└── Monstercat Visualizer 2.1.0 ── AudioLevel(core), WebNowPlaying, Chameleon, Mouse, SysColor
Rejected / not in final desktop: Stellar Bundle (monolith), Frost Glass V4, Mond, ModularVisualizer
```

## Remaining unresolved / unavailable capabilities

- **Calendar (month view): unavailable** — no installed package provides one (date text only).
- **GPU monitoring: unavailable as configured** — Rainmeter core ships CoreTemp/SpeedFan plugins but no installed skin surfaces GPU data.
- **Web/app search launcher: unavailable** — Keylaunch launches apps/actions; web-search behavior unverified.
- **True sticky-notes editor: unavailable** — Plainext customizable text is display-oriented; no note-editing skin found.
- **ModularClocks date display: unverified** — confirm chosen preset shows date at setup; fallback = Stellar Individual\Clock (basic clock+date) *instead of* ModularClocks that day.
- **WifiStatus.dll provenance: unresolved** — verify resolution (skin-local vs missing) via Rainmeter log during tasks 4/10.
- **Stellar/Mond/Frost Glass authorship, versions, maintenance: undocumented in files** — Stellar provenance is filename-only (`stellar_by_aohiocawhda`); Mond/Frost Glass authorship not stated in inspected files.
- **FrostedGlass.dll build skew:** globally installed copy is MIUI-Shade's build (298658…), overwriting Core's (DC6575…) during 2026-12-11 manual module install — verify JaxCore blur features at Task 1 setup; restore from `@Vault`/backup if anomalous.
- **JaxCore modules individually untested this session:** plugins verified identical/installed and Core installed manually, but each module's load/animation behavior must be verified per-task in Phase 6 (installer itself is broken; manual activation path used).

---

## PHASE 6 GATE

**STOP. No installation, activation, or modification has been performed in Phases 1–5 beyond read-only inspection (Rainmeter remains at 0 active configs). Awaiting approval of this plan.** On approval, execute tasks 1–14 one at a time: explain → overlap check → expected appearance → wait → configure only approved components → verify (loaded, movable per user preference, 30 s stability, zero crash events) → report changed files/active configs → next task only on approval.
