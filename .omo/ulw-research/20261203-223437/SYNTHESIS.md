# ULW-Research Synthesis — OpenWrt feasibility for Router D (D-Link DIR-825AC G1/G1A)

**Verdict: NOT RECOMMENDED.** (Official OpenWrt = TECHNICALLY UNSUPPORTED; no proven no-UART safe install/recovery; owner has no UART.) Full report: `REPORT.md`. Claim store: `claim-graph.md`. Evidence manifest: see `observation-manifest.md`.

## Executive summary
Router D is a **D-Link DIR-825AC G1/G1A**, firmware **`DIR_825AC_G1A 3.0.7 D-Link Russia`** (kernel `3.10.90+`, MIPS-BE, **`RTL819xD` cpu model 56322**, SDK profile `DIR_825AC_G1A`, `DIR-825ACG1`; web UI says **G1**, physical silkscreen unverified). **64 MiB physical RAM, ~36.9 MiB managed; 8 MiB SPI NOR** (erase 0x1000); **raw Realtek `mtd0` bootloader, not U-Boot**; **built-in `rtl8192cd` dual-radio Wi-Fi; eth0/eth1; USB2 OHCI+EHCI; SquashFS**; **`cr6b`** stock image; **`anweb` `/fwupload`→`/fwupdate`; `/sbin/fw_updater`→`d_mtd_write_ex`; `/usr/bin/mtd_write`**. Exact flash map **proven** (see `claim-graph` C7). **No mainline OpenWrt target; the only community port targets a *different* DIR-825 G1 7.xx device; no safe G1A image; no proven no-UART recovery; ~37 MB managed + 8 MiB tight; vendor Wi-Fi.** Therefore **do not flash; NOT RECOMMENDED.** Nothing was modified; no secrets published; no dangerous operation executed.

## Findings by theme
- **Hardware identity** (C1–C5): model/firmware **CONFIRMED**; exact silicon + PCB silkscreen + Wi-Fi/PHY **UNVERIFIED/UNKNOWN**; not inferred from filenames.
- **Flash map** (C7): **CONFIRMED**; proven by read-only content matching + executed arithmetic; `/sys/offset` absent (not invalidity); trailing-4K purpose UNKNOWN; no invented offsets.
- **Stock updater RE** (C8): `fw_updater` no format/CRC/sign/product check; `d_mtd_write_ex` raw; `mtd_write` erase+write+`-w`; `anweb` `fwupdate_predicat` UNKNOWN; `cr6b`; `flash_update_img`/`/var/update_img` **other-device / unverified**; `/sbin/myinit` absent; **never executed**.
- **OpenWrt compatibility** (C11): official **unsupported**; community **contradicted/not applicable**; fork/new port **only theoretical**; best candidate = **custom G1A port + vendor-kernel fork + UART + verified backups**, not actionable.
- **Recovery** (C9/E): no proven no-UART; raw `mtd0`; no network/U-Boot; no dual-image/watchdog; failure-mode table; **UART (3.3V,38400) + external SPI-NOR reprogrammer**; owner lacks UART.
- **Vulnerabilities** (C12): SAP10294 + CVE-2021-46441/46442 **not this 3.0.7 G1A** (no `webupg`/`autoupgrade.asp`); do **not** execute exploit; exploit≠safe install; CVE-2024-0717 disclosure-only; CVE-2020-29557 R1; CVE-2019-1326x isolation.
- **Preservation** (C10/F): preserve `mtd0`,`mtd1`,`mtd2`,trailing-4K,RF,config,`mtd3/4/5/6`,full `mtd6`,official stock `b23021da…2a69`; SHA-256 verify; nothing executed; **no secrets published**.
- **RAM/flash/USB/extroot/NBD** (C11/H): ~37 MB mgd + 8 MiB tight; independent boot + USB extroot + **NBD server D→A** feasible *in principle*, **not proven**; **no NBD implemented**; Router D storage-only, not CPU/RAM to Router A; independent recoverability.
- **Next action** (I): acquire 3.3V USB-TTL UART (+CH341A SPI clip); **do nothing destructive**.

## Contradictions (resolved)
G1-vs-G1A (firmware G1A, web G1, physical unknown); "64MB" (physical vs 37MB mgd); `cr6b` vs `TBS`; `fw_updater` vs `flash_update_img`; `ttyS0,38400` vs 115200; `DIR_825AC_G1A` vs `DIR-825ACG1` vs `DIR-825 G1` vs `RTL8197DN_AC1200`; community flash map vs live map; `fw_updater` "no checks" vs `anweb` possible checks; myinit absent; `/sys/offset` absent; `/proc/bus/usb/devices` absent; no-no-UART claim (other device) vs unproven here. (Full list in `REPORT.md`.)

## Gaps / unknowns (not papered over)
Exact silicon marking; `56322`; Wi-Fi chip; PHY/switch; exact bootloader name (not-U-Boot strongly supported); `anweb` `fwupdate_predicat`; `cr6b` full header/CRC; `flash_update_img` on G1A; `/var/update_img` on G1A; `d_mtd_write_ex` libmtd source; no-UART recovery on G1A; trailing-4K; RF-cal subregion; `/sbin/myinit`; physical silkscreen G1/G1A; `libmtd.so` on-disk path; RAM reserve reason; Router A unknown.

## Verified claims
See `claim-graph.md` `verified-claims`. **High-risk claims asserted only where corroborated by ≥2 independent sources + counter-search + primary source; else in `Unresolved`.**

## Method / effort
**This session:** 1 format pre-decided by user spec; orchestrator + read-only live telnet; **one** external reviewer subagent launched (result recorded below); **multiple research subagents attempted but hit a harness "Free usage limit reached"** — results incorporated were those that returned (notably a complete vulnerability/exploit-scope analysis + cloned repos + vendor-firmware extraction produced before the limit); remaining axes completed **in-session** with read-only shell + public sources + a fresh OpenWrt `ae61105f` clone + previously-fetched public repos; **no router modification; no secrets exposed; nothing flashed.** Read-only verification by **executed arithmetic** (flash contiguity) and **executed `file/readelf/strings/sha256sum`** on read-only-extracted binaries. **Safety > speed.** 

### Final reviewer output
**Reviewer verdict: No upgrade; no downgrade; NOT RECOMMENDED stands. Reject only the contradictory `mtd5` preservation clause and minor label inconsistencies, not the verdict. Safety first.**

Reviewer-caught defects and how they were addressed:
- **[SAFETY] `mtd5` preservation contradiction** — `mtd5`=`mtd3`+`mtd4`+trailing-4K; writing `mtd5` rewrites trailing-4K. Corrected everywhere: only `mtd3`+`mtd4` (not `mtd5`) preserves `0x7ff000`; `mtd6` touches `mtd0..2`+4K; never target `mtd0..2`; not target `mtd5` if preserving trailing-4K. Verdict unaffected (no writes proposed). `REPORT.md` C/E/G/H, `claim-graph.md`.
- **RAM precision** — distinguish `spanned 16384`p=64MiB physical vs `MemTotal 37800 kB`~36.9MiB vs `managed 9398`p~36.7MiB vs ~37MiB usable; ~27MiB reserved. 
- **Label normalization** — `RTL819xD` confirmed vs `RTL8197D/DN` *likely/UNVERIFIED exact silicon*; not-U-Boot (strongly supported) separate from *no recovery proven*; `fw_updater` no-checks confirmed vs `anweb` predicate unknown; `fw_device_id` string `DIR-825ACG1` present vs *predicate requires it UNKNOWN*; `mtd_write` imports confirmed vs full erase/write regions unknown. 
- **CVE-2024-0717** inconsistency — normalized: disclosure-only; applicability to 3.0.7 UNVERIFIED; not a safe path; droppable. 
- **`mtd1`/`mtd2`/`mtd0` RF/secrets** — preserve whole `mtd0..2`+trailing-4K; exact RF subregion UNKNOWN; no secrets published. 
- **Minor:** `kmod-fs-kmod-fs` typo noted. 
- Reviewer confirms **no over-caution; no immediate harm (no writes proposed); under-caution only in wording, now fixed.** No verdict change. (`kmod-nbd`/`nbd-server` on a nonexistent G1A target remain hypothetical; extroot/NBD not proven.)

## Unresolved / refuted annex
`claim-graph.md`. **Verdict stands: NOT RECOMMENDED.**
