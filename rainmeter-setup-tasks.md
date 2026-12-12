# Rainmeter Setup — 20 Tasks

Created: 2026-12-12
Status: **All skins currently unloaded** (Rainmeter running clean, zero active configs).
Pre-unload backup: `C:\Users\USER\AppData\Local\Temp\opencode\rainmeter-fix\Rainmeter.ini.pre-unloadall.bak`

Verify per task before checking it off: config loads visible on desktop, movable (`Draggable=1`), Rainmeter still alive after 30 s, zero new crash events (Event Viewer → Application → Id 1000/1026 mentioning Rainmeter).

Setup order is yours to direct; tasks are numbered as listed. Note tasks 16–20 (#JaxCore platform) underpin the modules in tasks 6, 8–13 — doing the platform first makes module setup smoother.

- [ ] **1. All-in-one glass dashboard** (clock, date, weather, stats, media, power in one UI) → **Stellar Bundle 1 + 2**
  Config: `Stellar\Bundle\Bundle 1`, `Stellar\Bundle\Bundle 2`
- [ ] **2. Clock** (advanced/animated standalone) → **ModularClocks** — 5 animated presets, resizable
  Config: `ModularClocks\Main`
- [ ] **3. Weather** (current + 15-day forecast + alerts) → **Stellar**
  Config: `Stellar\Individual\Weather` (standalone; also built into Bundle 1)
- [ ] **4. System monitor** (per-core usage graphs, disk, RAM, network, WiFi) → **Plainext**
  Config: `Plainext\Main` (same config as task 14 — one setup covers both)
- [ ] **5. Audio visualizer** (bars) → **Monstercat Visualizer 2.1.0**
  Config: `monstercat-visualizer` (root `visualizer.ini`) — never re-enable Spotify mode (crashes Rainmeter)
- [ ] **6. Media player** (full player UI, controls, cover theming) → **ModularPlayers** — 10 presets
  Config: `ModularPlayers\Main`
- [ ] **7. Song information + cover art** → **Monstercat Visualizer — Song Information + Cover**
  Config: `monstercat-visualizer\Song Information`, `monstercat-visualizer\Song Information\Cover`
- [ ] **8. App launcher** (hotkey grid) → **Keylaunch** — unlimited hotkeys, 5 animation presets
  Config: `Keylaunch\Main` (+ `Keylaunch\Launch` activator)
- [ ] **9. Start menu replacement** (file browser, pinned shortcuts) → **ValliStart**
  Config: `ValliStart\Main` (+ `ValliStart\WinBlock` optional)
- [ ] **10. Control center shade** (quick settings, WiFi/power toggles) → **MIUI-Shade**
  Config: `MIUI-Shade\Main` (+ `MIUI-Shade\Activator`)
- [ ] **11. Per-app volume mixer** → **YourMixer**
  Config: `YourMixer\Main`
- [ ] **12. System flyouts** (volume, brightness, lock-key, media popups) → **YourFlyouts**
  Config: `YourFlyouts\Main`
- [ ] **13. Idle animations** (skin groups, multi-monitor) → **IdleStyle**
  Config: `IdleStyle\Main` (+ `IdleStyle\Launch` activator)
- [ ] **14. Text / productivity board** → **Plainext** — customizable text display
  Config: `Plainext\Main` (same config as task 4)
- [ ] **15. Recycle bin + power controls** → **Stellar**
  Config: `Stellar\Individual\Power`, `Stellar\Individual\Recycle bin` (power controls also in `Stellar\Bundle\Dock`)
- [ ] **16. Skin hub / module manager** → **#JaxCore — S-Hub**
  Config: `#JaxCore\S-Hub`
- [ ] **17. Skin configurator** (WebView settings UI) → **#JaxCore — Main**
  Config: `#JaxCore\Main` (loads `Home.ini` / `Settings.ini`)
- [ ] **18. Custom right-click context menus** → **#JaxCore — Ctx**
  Config: `#JaxCore\Ctx` (+ `#JaxCore\Ctx\Submenu` helper)
- [ ] **19. Notifications, toasts & popups** → **#JaxCore — Accessories**
  Config: `#JaxCore\Accessories\*` (Toast, Popup, GenericInteractionBox, etc. — mostly loaded on demand by Core/modules)
- [ ] **20. Global hotkeys + blur/glass effects platform** → **#JaxCore**
  Config: core platform — verified via task 17 (`#JaxCore\Main`) being active; hotkeys/blur infrastructure loads with Core
