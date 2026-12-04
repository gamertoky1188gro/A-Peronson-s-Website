# Engineering Report — OpenWrt feasibility for **Router D** (D-Link DIR-825AC G1/G1A)

**Scope:** hardware identification, stock-firmware reverse engineering, exact flash map, OpenWrt compatibility, installation & recovery feasibility **without UART**. **No router modification was performed; nothing was flashed/written/rebooted. No MACs, serials, Wi-Fi passwords, credentials or calibration bytes are reproduced.**

**Evidence classes used:** CONFIRMED (directly established from this device or an authoritative source), STRONGLY SUPPORTED (multiple independent credible sources agree), UNVERIFIED (plausible, not adequately demonstrated), CONTRADICTED (conflicting evidence), UNKNOWN (insufficient evidence).

**Live evidence source:** read-only `telnet dlinkap474e.local` (192.168.1.19), root, **BusyBox v1.26.2**, no writes. Official firmware downloaded read-only from `ftp.dlink.ru`/`www.dlink.ru`. Community repo cloned read-only. OpenWrt master `ae61105f…` cloned read-only. Stripped vendor binaries extracted read-only via `hexdump -Cv` for local `file`/`readelf`/`strings`. No vendor binary executed.

---

## A. Executive decision

# **NOT RECOMMENDED.**

Do **not** flash Router D to OpenWrt at this time. The user's fallback — *a technically justified NO over a speculative YES that destroys the router* — applies. Reasons, in order:

1. **No official OpenWrt target.** Mainline OpenWrt has no `realtek`/`ramips` target for **RTL8197D/DN**, and no `DIR-825AC G1/G1A` device. Current OpenWrt `realtek` is switch-class (**RTL838x/839x/93xx/96xx**, kernel 6.18); `ramips` is MediaTek. Verified in OpenWrt master `ae61105f…`. **(CONFIRMED)**
2. **The only community port targets a *different device*.** `adineo-cmd/dir825g1-openwrt@405ec774…` targets **D-Link DIR-825 G1**, stock firmware **7.xx**, product string **RTL8197DN_AC1200**, hw **1.0.6.2**, region **IN**, console **115200**, its own (different) flash map and **TBS** image container. Router D is **DIR-825AC G1A**, stock **3.0.7 D-Link Russia**, **`cr6b`** container, **`DIR_825AC_G1A`** SDK profile, **`ttyS0,38400`**, a **different 8 MiB map**, and **`libmtd d_mtd_write_ex`** writing rather than the `flash_update_img`/TBS path. **Its DTS, image format, flashing scripts and recovery instructions are NOT compatible.** **(CONTRADICTED as reusable; CONFIRMED as targeting another device)**
3. **No safe, no-UART installation or recovery route is proven.** The bootloader is a raw Realtek `mtd0`, **not U-Boot**, with **no confirmed TFTP/HTTP/network recovery, no reset-button recovery, no dual image/fallback, no watchdog rollback** for this exact unit. A bad kernel or rootfs would prevent boot; a damaged `mtd0` would brick it. The community repo itself says *"no network recovery… UART is the only rescue."* **The owner has no USB-to-TTL UART adapter.** **(STRONGLY SUPPORTED for the *other* device; UNVERIFIED for this unit; absence of proof treated as unsafe)**
4. **Stock update safety is not established.** `/sbin/fw_updater` performs **no image-format/CRC/signature/product-ID check of its own**; it forwards raw bytes to `d_mtd_write_ex(<mtd>,…)`. Whether `anweb`'s `/fwupdate` `fwupdate_predicat` independently validates `cr6b` + `fw_device_id` (string `DIR-825ACG1` is present; **whether the predicate requires it is UNKNOWN**) could not be proven from stripped binaries (no MIPS disassembler available), and **no safe G1A OpenWrt wrapper image exists.** **(CONFIRMED for `fw_updater`; UNKNOWN for `anweb` checks)**
5. **Constrained RAM/flash.** **64 MiB physical RAM** (`/proc/zoneinfo` `spanned 16384` pages = 64 MiB) but only **~37 MiB usable**; `MemTotal 37800 kB` (~36.9 MiB, kernel accounting); `/proc/zoneinfo` `managed 9398` pages (~36.7 MiB); ~27 MiB reserved. **8 MiB SPI NOR.** Borderline for a reliable OpenWrt + LuCI + USB + extroot image. **(CONFIRMED)**
6. **Wireless cannot be guaranteed.** Wi-Fi uses the vendor **`rtl8192cd`** driver (built-in; dual radios `wlan0`/`wlan1`, 11ac marketing); mainline `mac80211` support for this chip in modern OpenWrt is **not established**, and exact radio silicon is **UNVERIFIED**. **(STRONGLY SUPPORTED driver name; UNKNOWN silicon; UNVERIFIED mainline support)**

**Not "impossible in principle."** A *custom, G1A-specific* port built on a Realtek RTL8197D(N) vendor-kernel fork, with a correct DTS for *this exact* flash map and RAM, a bootloader-compatible kernel image, verified full backups, **and** UART recovery, **might** be engineered — but that is new-port research, not a safe installation, and it is out of scope here. Single best candidate *if* research continues: a **new device-specific OpenWrt port on a Realtek RTL819xD/RTL8197DN vendor-kernel fork**, **not** the community G1 repo and **not** any generic image.

**Nothing destructive should be executed.** No safe method exists today without UART. See **G** for safe preparation only, and **I**.

---

## B. Verified hardware profile

| Item | Finding | Evidence / confidence |
|---|---|---|
| Model family | D-Link **DIR-825AC G1/G1A** | CONFIRMED (product; web UI `G1`; firmware `G1A`) |
| **Stock identity** | `/VERSION`: `NAME=DIR_825AC_G1A`, `VERSION=3.0.7`, `D-Link Russia`, `Wed Dec 8 16:40:57 MSK 2021`; `/etc/.hashes` `PROFILE=DIR_825AC_G1A VERSION=3.0.7 TYPE=release BUILD_DATE=2021.12.08-16.34 SDK_REPO=sdk SDK_HASH=5352883a…db0e KERNEL_COMMIT=1de3f0e1…9c7a0aa FW_UPDATER_COMMIT=3854d5f5…8d7d6dcfc7f122 LIBMTD_COMMIT=746e6385…afb79`; kernel `Linux 3.10.90+ … gcc 4.4.5-1.5.5p4 … #1 Wed Dec 8 16:55:11 MSK 2021`; `/lib/modules/.../source→/home/jenkins/workspace/release/DIR_825AC_G1A/sdk/output/build/kernel` | CONFIRMED |
| **PCB hardware revision (G1 vs G1A silkscreen)** | Firmware is **built for G1A**; web UI says **G1**; model sold as G1A. **Physical silkscreen/PCB inspection not possible remotely; exact PCB variant UNVERIFIED.** No evidence the G1 and G1A share an *identical* board on *this* 3.0.x branch; community notes G1/G1A/B1/C1 are different boards on the 7.xx product line. **Physical identity ≠ firmware string.** | STRONGLY SUPPORTED model; **UNVERIFIED exact PCB** |
| **SoC** | `/proc/cpuinfo`: `system type RTL819xD`, **`cpu model 56322`**, `machine Unknown`, MIPS **big-endian**, `mips16 implemented yes`, 32 TLB, 1 CPU, BogoMIPS 657.81. `rtl819x-ohci`/`rtl819x-ehci` USB; `rtl8192cd` Wi-Fi; `rtl819x` MTD. Likely **Realtek RTL8197D / RTL8197DN**. **Exact silicon marking UNVERIFIED (would require opening case); meaning of `56322` UNKNOWN.** Community targets `RTL8197DN`/`RTL8197DN_AC1200`/`realtek,rlx5281` for a *different* DIR-825 G1. | CONFIRMED `RTL819xD`/`56322`; **likely `RTL8197D/DN`; UNVERIFIED exact silicon**; **UNVERIFIED exact marking** |
| **CPU** | MIPS-I BE, Realtek "Lexra"-style (`rlx`) vendor kernel; `mips16`; no FPU shown; kernel `GCC 4.4.5`. | CONFIRMED arch; STRONGLY SUPPORTED `rlx` |
| **RAM** | **Physical 64 MiB** (`/proc/zoneinfo` `spanned 16384` pages = 64 MiB); **usable ~37 MiB**: `MemTotal 37800 kB` (~36.9 MiB); `/proc/zoneinfo` `managed 9398` pages (~36.7 MiB); `spanned 16384` pages=64 MiB physical; observed `MemFree ~5.9–6.3 MB`, slab ~7.3 MB; ~27 MiB reserved/not managed (reason UNVERIFIED; `VmallocTotal` 1,048,372 kB is vmalloc window, not physical). **No swap.** | CONFIRMED 64 MiB physical + 37800 kB managed; UNVERIFIED reserve reason |
| **Flash** | **8 MiB SPI NOR**, erase **0x1000 (4096)**, `mtd6 ALL` 0x800000; `mtd0` boot; layout in **C**. Kernel `mtd0` chipreg `mtd`, `jedec,spi-nor` used by community for other board; **exact JEDEC chip marking UNVERIFIED.** | CONFIRMED 8 MiB + erase + map; UNVERIFIED chip ID |
| **Bootloader** | 64 KiB `mtd0`, **raw MIPS boot code**, not U-Boot; `root=31:04` (`/dev/mtdblock4`); `console=ttyS0,38400`, `init=/sbin/init`; `/sbin/init→/sbin/dcfg`; `mtd0` must never be erased. **No confirmed no-UART recovery.** | CONFIRMED raw `mtd0` + cmdline; STRONGLY SUPPORTED not-U-Boot; **UNVERIFIED recovery** |
| **Ethernet** | `eth0`,`eth1`, `br0`, Realtek switch + GMAC; community (other board) references RTL819x; **exact PHY/switch model UNVERIFIED.** | CONFIRMED interfaces; UNVERIFIED silicon |
| **Wireless** | built-in `kernel/drivers/net/wireless/rtl8192cd/rtl8192cd.ko`; **dual radios `wlan0` + `wlan1`** (+ virtual `wlanX-va0..va3`, `wlanX-vxd`, `*-va1`,`*-va2`); AC1200 marketing (11n+11ac); `/etc/wireless_country_list`. **Exact 5 GHz chip + mainline OpenWrt support UNVERIFIED.** | CONFIRMED `rtl8192cd` + `wlan0/wlan1`; UNVERIFIED silicon + mainline |
| **USB** | **USB 2.0 host OHCI + EHCI** `rtl819x-ohci@0x18020000`, `rtl819x-ehci@0x18021000`, built-in `usbcore`,`ohci-hcd`,`ehci-hcd`,`dwc_otg`,`sd_mod`; `usbnet`/`usblp`/`usbserial`/… `.ko`; `/proc/iomem` shows USB; **`/dev/sda`** + working storage. **No reliance on router `/proc/bus/usb/devices` (absent).** | CONFIRMED |
| **USB storage currently mounted** | `/dev/sda1` (fuseblk), `sda2` (vfat), `sda3` (fuseblk), `sda5` (vfat), `sda4` partition; mounted; **must not be repurposed/formatted.** | CONFIRMED |
| **Init** | `/proc/cmdline` `init=/sbin/init`; `/sbin/init→/sbin/dcfg`; `/etc/init.d/rcS` calls `mount -a`, devpts, then **`/sbin/myinit` which does NOT exist** on the live FS. Web `/usr/sbin/anweb`. | CONFIRMED |
| **Rootfs** | **SquashFS read-only** `/dev/root`, `root=31:04`; `hsqs` magic; `rootfs / rootfs rw` + `/dev/root / squashfs ro`; `/tmp` ramfs. | CONFIRMED |
| **Known hardware limitations** | ~37 MiB managed RAM; 8 MiB flash; vendor 3.10.90 kernel; no mainline OpenWrt; vendor Wi-Fi; no UART adapter available; no proven no-UART recovery; not independently bootable under OpenWrt today. | see above |

**Stock firmware download (public, read-only, verified):** `https://ftp.dlink.ru/pub/Router/DIR-825_AC_E1A/Firmware/2021.12.08-16.34_DIR_825AC_G1A_3.0.7_release.bin`, **8,180,242 bytes, SHA-256 `b23021da76d436e8add89533975307a60c70c3f454604bb84fb8a05179562a69`**; `VERSION` `DIR_825AC_G1A 3.0.7 D-Link Russia`; `cr6b`; squashfs inside. **Do not modify/upload it.**

---

## C. Flash map (8 MiB SPI NOR, erase 0x1000)

**Offsets/sizes CONFIRMED** from `/proc/mtd` sizes **plus empirical proof**: aggregate `mtd5`/`mtd6` were read at candidate offsets and matched individual partitions (`cr6b`@`mtd3`,`hsqs`@`mtd4`, `mtd1`, `mtd2`); `/sys/class/mtd/mtd*/offset` is **absent** (not evidence of invalidity). Arithmetic verified by executed check: `mtd0..4` contiguous, `mtd5 = mtd3+mtd4+4 KiB`, total `0x800000`. **No offset is invented.** (Kernel-image internal header ~`0x3c` bytes inside `mtd3` before MIPS code; inside squashfs `xz` payloads; not a separate partition.)

| Partition | Offset | Size | Purpose | Evidence | Risk |
|---|---:|---:|---|---|---|
| `mtd0` **boot** | `0x000000` | `0x010000` (64 KiB) | Realtek bootloader; raw MIPS; boot MAC/serial/RF config **sectors** (do not expose bytes) | `/proc/mtd`; hexdump; community; arithmetic | **CRITICAL — never erase/write; bad write ⇒ permanent brick; no no-UART recovery proven** |
| `mtd1` **MAC** | `0x010000` | `0x010000` (64 KiB) | MAC address data (starts as ASCII MAC text; **bytes not published**); `anweb` `needUpdateMAC` | `/proc/mtd`; mtd1/mtd6@0x10000 match; community | **HIGH — preserve verbatim; losing ⇒ bad MAC; do not publish** |
| `mtd2` **config** | `0x020000` | `0x010000` (64 KiB) | **gzip** device config (magic `1f 8b`); `anweb` settings | `/proc/mtd`; `1f 8b` magic; match in mtd6@0x20000 | **HIGH — preserve; contains secrets (admin/Wi-Fi/TR-069); do not publish** |
| `mtd3` **kernel** | `0x030000` | `0x1d0000` (1,900,544; 1,856 KiB) | Linux kernel image; magic **`cr6b`** + ~0x3c hdr; LZMA; `root=31:04` | `/proc/mtd`; `cr6b`; `mtd5`@0 + `mtd6`@0x30000 match | HIGH — bad kernel ⇒ no boot; size limit |
| `mtd4` **rootfs** | `0x200000` | `0x5ff000` (6,287,360; 6,140 KiB) | **SquashFS** `hsqs` read-only rootfs | `/proc/mtd`; `hsqs`; `mtd5`@0x1d0000 + `mtd6`@0x200000 match | HIGH — bad rootfs ⇒ no boot; size limit |
| **0x7ff000 trailing 4 KiB** | `0x7ff000` | `0x1000` | Unlisted 4 KiB inside `mtd5/6`, outside `mtd0–4`; **non-`0xff` data observed; purpose UNKNOWN** | `mtd6`@0x7ff000; arithmetic `mtd5` end | **HIGH — preserve; unknown meaning; not a documented partition** |
| `mtd5` **Linux** (aggregate) | `0x030000` | `0x7d0000` (8,192,000) | = `mtd3`+`mtd4`+trailing 4 KiB; kernel+rootfs write target | `/proc/mtd`; `0x1d0000+0x5ff000+0x1000==0x7d0000`; content match | HIGH — writing it writes kernel+rootfs+4K; **not** bootloader/MAC/config |
| `mtd6` **ALL** (aggregate) | `0x000000` | `0x800000` (8,388,608) | whole chip | `/proc/mtd`; full-chip read | **CRITICAL — includes `mtd0`,`mtd1`,`mtd2`; never target unless full backup + proven restore** |

**Write-target safety (correction; reviewer-caught):** `mtd5` `Linux` = `mtd3`+`mtd4`+**trailing-4K**. **Writing `mtd5` rewrites the trailing 4 KiB too**; only writing **`mtd3`+`mtd4`** (not `mtd5`) preserves `0x7ff000`. Writing **`mtd6`** `ALL` would touch `mtd0`,`mtd1`,`mtd2` **and** trailing-4K. **Never target `mtd0`,`mtd1`,`mtd2`.** **What writing only `mtd3`+`mtd4` would preserve:** `mtd0`,`mtd1`,`mtd2`, trailing 4 KiB — *but* no safe image exists to write, and `mtd_write`/`fw_updater` raw-write + reboot is unproven here. **RF calibration** lives in `mtd1`/`mtd2`/`mtd0` (structure preserved; **contents not published**) — **UNVERIFIED exact sub-region**; preserve whole `mtd0..2`. Community (other device) says `mtd0`/`mtd3` hold MAC/serial/Wi-Fi calibration on *that* board; treat `mtd0..2` + last 4 KiB as sacred here.

---

## D. OpenWrt compatibility comparison

Mainline clone checked: **OpenWrt `ae61105f7ea365bb7b4e864f6fa697eadfcdeba7`** (master). `target/linux/realtek` subtargets = `rtl838x rtl839x rtl930x rtl930x_nand rtl931x rtl931x_nand rtl960x`; `ramips` = `mt7620 mt7621 mt76x8`. Repo-wide grep `RTL8197DN|RTL8197D|8197d|DIR-825AC|DIR825AC` in `target/linux` + `package` = **no match.** **(CONFIRMED)**

| # | Path | Compatibility | Dev status | Drivers | RAM | Flash | Install method | Recovery | Main risks |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Official OpenWrt** | **TECHNICALLY UNSUPPORTED** | none | n/a | n/a | n/a | none | n/a | no RTL8197D(N) target; no device |
| 2 | **Community `dir825g1-openwrt`** | **CONTRADICTED / not applicable** | experimental; "builds clean, Ethernet built not booted, Wi-Fi experimental, awaiting UART"; **bricked its test unit once** (LZMA `0x6d` vs `0x5d`) | built-in `rtl8192cd`, not mainline; Ethernet not booted | 64 MB claim (our 37 MB managed) | 8 MB; **its map differs** | TBS factory image; `flash_update_img`/`/var/update_img`; kernel LZMA prop `0x5d`; product `RTL8197DN_AC1200`; **UART recovery** | **no network recovery; UART only** | **different device `DIR-825 G1` 7.xx; different `cr6b` vs TBS; `fw_updater` vs `flash_update_img`; uses SAP10294 RCE; not for this unit** |
| 3 | **Compatible Realtek RTL819xD/RTL8197DN fork** (e.g. `openwrt-rtl8197f` referenced; vendor-kernel `rtl819x`/`rlx` forks) | **UNVERIFIED; only theoretical base** | scattered forks, not audited | `rtl8192cd` vendor; no mainline proof | ~37 MB | 8 MB | port + raw write | **no proven no-UART recovery** | effort; driver gaps; no G1A DTS |
| 4 | **New device-specific OpenWrt port** (custom DTS for *this* map/RAM, vendor kernel fork, matching bootloader image, `rtl8192cd`, USB) | **best candidate IF research continues; NOT a safe install now** | research | vendor `rtl8192cd`, vendor MTD; mainline Wi-Fi UNVERIFIED | borderline ~37 MB | 8 MB; need minimal image | must build + verify + backup + **UART** | **need UART + external SPI programmer** | large effort; brick risk; driver reliability |
| 5 | **Stock-compatible OpenWrt wrapper image** (`cr6b`/stock container to `/fwupdate` or `fw_updater` on `mtd3`+`mtd4` / `mtd5`; never `mtd6`/`mtd0..2`) | **not proven; risky** | `fw_updater` does no format check; `anweb` checks UNKNOWN | needs matching kernel/rootfs for vendor bootloader | n/a | must fit `0x1d0000`+`0x5ff000` | `anweb /fwupload→/fwupdate`; `fw_updater <mtd> <img>`; `mtd_write`; **raw `d_mtd_write_ex`** on `mtd3`+`mtd4` (or `mtd5`, which also rewrites trailing-4K; never `mtd6`/`mtd0..2`) | **no proven reversibility without UART** | **kernel format (`cr6b`, LZMA), bootloader expects vendor layout; wrong image ⇒ no boot; `mtd5` includes trailing-4K; `mtd6` includes bootloader/MAC/config** |
| 6 | **Documented recovery environment** | **UNVERIFIED; none proven for G1A** | none found for this unit | n/a | n/a | n/a | reset→recovery / TFTP / HTTP | **not proven; UART + external SPI fallback** | absence of proof ≠ proof of absence; **no UART** |
| 7 | **No viable installation route without UART** | **SUPPORTED CONCLUSION for safe install** | — | — | — | — | **none proven** | **none proven** | **recommend stopping; acquire UART + verify backups first** |

**Selected best candidate:** a **new custom G1A-specific OpenWrt port** (#4), **only after** acquiring UART + verified full backups; **not** #1–2. **No generic Realtek image.** 

**RAM/flash feasibility:** 8 MiB flash + ~37 MiB usable RAM can run a **minimal** OpenWrt; not comfortable with full LuCI + USB + extroot + NBD. Community says even 64 MB is tight; here managed ~37 MB. **(STRONGLY SUPPORTED: borderline; UNVERIFIED: exact requirement for a buildable port.)**

---

## E. Recovery analysis

**Current state:** nothing is flashed; device is stock 3.0.7; read-only investigation only. Recovery of the *currently unmodified* device is trivial (do nothing). Recovery *after a flash attempt* is the risk.

**Bootloader remains functional (not damaged):** unknown recovery. With `mtd0` intact, the safest hope is **re-apply a known-good stock 3.0.7 image** via the **documented stock update path** (Web UI firmware update; community-claimed `/var/update_img`+`flash_update_img` **not proven here**) or `fw_updater`/`mtd_write` to `mtd3`+`mtd4` (**not `mtd5`, which also rewrites trailing-4K; not `mtd6`; never `mtd0..2`**), **then power-cycle** — **but no no-UART recovery is proven**, and reboot semantics (community `machine_restart` checking `/var/update_img`) are **for the other device**. **UNVERIFIED.**

| Failure mode | What happens | Recoverable **without UART**? |
|---|---|---|
| **Image rejected** | `anweb`/`fwupdate_predicat` rejects (unknown checks) or `fw_updater` returns error / `with error!`; `reboot()` not reached or no change | **Likely yes if nothing was written; UNVERIFIED**; device keeps running |
| **Router fails to boot (bad kernel/rootfs)** | `mtd0` intact but `mtd3`/`mtd4` bad; kernel panic; no shell | **Not proven.** Need bootloader recovery (**unverified no-UART**) or re-flash known-good; **UART recommended**; **no dual image** |
| **Bootloader (`mtd0`) damaged** | no boot; `mtd0` has no obvious network stack; raw MIPS | **No known no-UART recovery.** Realistic: **UART + bootloader restore**, or **external SPI-NOR reprogrammer (CH341A/SOIC-8 clip)** restoring `mtd0`/full backup. **Owner has no UART.** |
| **Kernel fails** | `mtd0` runs, can't load `mtd3` | as bad-kernel; **no proven no-UART**; re-flash `mtd3` if bootloader recovery exists; **UART** |
| **Rootfs fails** | kernel runs, can't mount `mtd4` squashfs `root=31:04` | re-flash `mtd4`; **no proven no-UART**; **UART** |
| **MAC/config/calibration (`mtd1`,`mtd2`,4K) damaged** | bad MAC/lost settings/RF; may still boot or not | restore from **verified backup** if a write path exists; **no proven no-UART**; **preserve `mtd0..2`+last-4K** |
| **Bricked; no shell; no network** | no web, no telnet | **no-UART: not proven.** **UART console** or **external SPI reprogrammer** with full-chip restore. **Owner has neither UART nor proven recovery.** |

**Confirmed recovery:** none performed; nothing to recover. **Documented-but-untested recovery:** D-Link stock local firmware restore; community reset→recovery/TFTP/`flash_update_img`. **Community-reported recovery:** 7.xx `webupg`/RCE `autoupgrade.asp` (SAP10294; **other device; not to be used**); G1 hold-reset→192.168.0.1 (**other revision**); `flash_raw.py`+`tftp_server.py`+UART (**other device**). **Theoretical recovery:** raw `mtd_write`/`d_mtd_write_ex` restore from full backup. **No known recovery without UART for this unit.**

**If UART were available, why is it needed?** `mtd0` bootloader has no proven network/TFTP/HTTP rescue; a bad kernel/rootfs/bootloader otherwise leaves no shell; only **UART console** (to drive bootloader or a rescue init) or an **external SPI programmer** can restore a full-chip image independently of boot. **Owner lacks UART.**

---

## F. Stock firmware preservation

**Nothing executed.** Plan only; do backups **before** any destructive step, with explicit authorization, and verify. Backups are read-only `dd`+`hexdump`/transfer off-device (no router `base64`); **router has no `base64`,`wc`,`tr`,`dmesg`,`strings`,`mtd`,`uname`,`id`,`head`,`df`**.

**Essential backups (verify SHA-256 before and after any restore; keep a second copy; keep `mtd0`/`mtd1`/`mtd2` read-only):**
1. **`mtd0 boot`** (`/dev/mtdblock0` or `/dev/mtd0`, 0x10000) — **most critical**; bootloader + possibly boot-sector data.
2. **`mtd1 MAC`** (0x10000) — MAC address data; **never publish bytes.**
3. **`mtd2 config`** (0x10000) — gzip device config; **secrets; never publish.**
4. **`mtd3 kernel`** (0x1d0000) — stock kernel image (`cr6b`).
5. **`mtd4 rootfs`** (0x5ff000) — stock SquashFS.
6. **`mtd5 Linux`** (0x7d0000) — aggregate kernel+rootfs+4K.
7. **`mtd6 ALL`** (0x800000) — **whole chip**; strongest; allows full restore.
8. **trailing 4 KiB `0x7ff000`** — purpose unknown; **preserve**.
9. **RF calibration** — preserved by full `mtd0..2` + `mtd6`; **structure preserved; contents not published; exact sub-region UNVERIFIED.**
10. **Original firmware** — official 3.0.7 SHA-256 `b23021da…2a69` + any on-device copy.
11. **Device configuration** — gzip `mtd2` + non-persistent `/tmp` not needed; **never publish secrets.**

**Verification:** read-only `sha256sum`/`md5sum` (router has `md5sum`,`gzip`,`hexdump`); size match `wc` on analysis machine; re-read after copy; `gunzip -t` on `mtd2`; `unsquashfs -s` on `mtd4`; compare aggregate vs parts. **No restore attempted.**

---

## G. Installation plan

**Decision = NOT RECOMMENDED. Therefore no destructive installation steps are provided.** Only **safe preparation**, separated from destructive steps that are **explicitly NOT executed** and currently **have no proven safe no-UART recovery**. Any destructive path would require separate explicit authorization **and** a verified backup **and** UART first.

### Safe preparation (read-only; NOT executed here; requires authorization)
1. **Acquire hardware** (see **I**): **3.3 V USB-to-TTL UART** (not 5 V; TX/RX/RX↔TX, GND; `console=ttyS0,38400 8N1`) **and** ideally a **CH341A/SOIC-8 SPI-NOR clip** for full-chip restore.
2. **Separate USB stick** for backups (do **not** touch current mounted USB; do **not** format/repartition it).
3. **Read-only evidence** (already done): `/proc/cpuinfo`, `/proc/meminfo`, `/proc/zoneinfo`, `/proc/mtd`, `/proc/iomem`, `/proc/mounts`, `/proc/partitions`, `/proc/version`, `/proc/1`, `/VERSION`, `/etc/.hashes`, `/etc/init.d/rcS`, `mtd` headers. **No publishing secrets.**
4. **Verified full backup** (**F**) with SHA-256, on analysis machine + second copy; verify `mtd0` and `mtd1`/`mtd2` unchanged afterward.
5. **Confirm UART console** read-only (do not change bootloader vars) before any write.

### Destructive installation — **NOT PROVIDED / NOT EXECUTED**
Because no safe G1A image + no proven no-UART recovery exists, there are **no** `fw_updater`, `mtd_write`, `/var/update_img`, `flash_update_img`, `mtd erase`, `dd of=/dev/mtd*`, reset/TFTP, or `fwupdate` steps. The community `make_factory_image.py`/TBS flow is for **DIR-825 G1 7.xx**, **not** this device. **Do not run `/sbin/fw_updater` or `/usr/bin/mtd_write`** (we analyzed them **statically only**; `fw_updater` calls `reboot` and raw-writes MTD; `mtd_write` erases/writes; `mtd_write` is even for-root). **Do not set `/var/update_img`. Do not factory-reset.**

### Required tools/files if research later justifies a custom port
OpenWrt build deps; **Realtek RTL819xD/RTL8197DN vendor-kernel fork**; **custom G1A DTS** matching **C**; `rtl8192cd`; minimal `.config`; bootloader-compatible kernel (**`cr6b`**; on the *other* device LZMA prop `0x5d` vs `0x6d` — **not assumed here**); verified full backup; **UART**; external SPI programmer; `md5sum`/`sha256sum`; `unsquashfs`; `binwalk`; `readelf`/`objdump`/`strings`; MIPS `objdump`/Ghidra/radare2 (absent on host); a MIPS-BE toolchain. **Checksums:** stock `b23021da…2a69`; verify build outputs.

### Verification & rollback (for a future authorized attempt)
Confirm `mtd0..2` + last-4K unchanged; kernel/rootfs hashes; boot to shell over UART; `mtd` sizes; no calibration loss; rollback = **restore full `mtd6`/`mtd0..4` backup via UART + reprogrammer or proven recovery**. **None is proven no-UART.**

---

## H. Router D final OpenWrt configuration (PROPOSED, IF a safe custom port existed; NOT actionable now; Router D independently bootable + USB extroot + NBD **D → A**, never reversed; **no NBD implemented**)

Router D **must independently boot** from internal flash and remain recoverable if Router A is offline; it provides **storage, not CPU/RAM to Router A**. Given ~37 MiB managed RAM + 8 MiB flash, propose a **minimal** profile; **exact package list UNVERIFIED** against a working build:

- **Minimal packages:** base system, `busybox`, no `luci` (or `luci-ssl` minimal on a small build; **8 MiB likely can't fit LuCI + USB + NBD + extroot kernel**), `netifd`, `dnsmasq` off (Router A owns DHCP/firewall for NBD link; or minimal), `dropbear`, `firewall4`/`nftables` minimal, `swconfig`/`dts` switch, `kmod-rtl8192cd` (vendor) — Wi-Fi **optional/off** to save RAM; disable unused services (TR-069, USB printer, SIP), `procd`.
- **USB support:** `kmod-usb-core`,`kmod-usb2`,`kmod-usb-ohci`,`kmod-usb-ehci`,`kmod-usb-storage`,`kmod-scsi-core`,`kmod-usb-net` optional.
- **Filesystems:** `kmod-fs-ext4`/`kmod-fs-ext4`+`kmod-fs-kmod-fs`... precisely `kmod-fs-ext4`, `e2fsprogs`, `kmod-fs-f2fs`+`mkfs.f2fs`, `kmod-fs-ntfs`/`kmod-ntfs3` optional, `kmod-fs-vfat`, `kmod-nls-*`, `block-mount`, **`kmod-fs-extroot`**; **extroot**.
- **Local extroot:** boot minimal internal flash; `block-mount` a **dedicated** USB partition as `/overlay`; **do NOT reuse currently mounted USB**; keep a **separate** USB partition/device for NBD. **Independently bootable without Router A.**
- **NBD server feasibility:** `nbd-server` (`kmod-nbd` not needed for server side; server exports a block device file/partition); export a **separate** USB block device/partition; direction **Router D → Router A**; **Router D remains bootable if Router A offline**; **not implemented**. NBD needs enough free RAM + network; with ~37 MiB it is **tight**; **STRONGLY SUPPORTED feasible in principle, UNVERIFIED in practice.**
- **Network configuration:** static IP on a dedicated D↔A link (e.g. separate subnet), independent WAN/LAN, do not depend on Router A for D's own boot; Router D own DHCP/firewall minimal.
- **Memory optimization:** `sysctl vm.min_free_kbytes`, disable `Wi-Fi`, `swap` on USB (careful extroot-on-USB + swap-on-USB risk), `zram`, `tmpfs` small, no big daemons, `SQUASHFS` + minimal overlay, `CONFIG_*_PREEMPT` off; given 8 MiB flash build tiny `squashfs`.
- **Storage management:** reserve internal flash for boot; dedicate USB partitions (extroot vs NBD export vs backups); `fstrim`; wear-level; **never touch `mtd0..2` + trailing-4K; don't target `mtd5` if preserving trailing-4K; never `mtd6`**; keep stock backup.
- **RAM caveat:** "USB storage does not add RAM"; ~37 MiB managed is the real constraint. **Do not assume reliability merely because USB exists.**

---

## Key contradictions & conflicts investigated
- **Web UI `G1` vs firmware `G1A`.** Resolved: firmware/profile `G1A`, product `DIR-825ACG1`, model `DIR-825AC G1/G1A`; **physical silkscreen UNVERIFIED**; **physical ≠ firmware string**. Not evidence of shared board.
- **Community "64 MB RAM".** Partly true **physical 64 MiB**, but **only ~36.9 MiB managed**; ~27 MiB reserved. **Misleading for sizing OpenWrt.**
- **Community "8 MB SPI NOR" + `RTL8197DN`.** flash **CONFIRMED**; `RTL8197DN` **STRONGLY SUPPORTED** but exact silicon **UNVERIFIED**; community targets **DIR-825 G1 7.xx**, not **DIR-825AC G1A 3.0.7**.
- **Community flash map vs live.** Community `kernel 0x30000/0x1A2D00, rootfs 0x1D2D00/0x60D300, config 0x7E0000/0x20000, boot 0x0/0x30000` vs **live proven `boot 0x0/0x10000, MAC 0x10000/0x10000, config 0x20000/0x10000, kernel 0x30000/0x1d0000, rootfs 0x200000/0x5ff000, Linux 0x30000/0x7d0000, ALL 0x0/0x800000`. CONTRADICTED.**
- **`cr6b` vs `TBS` image.** This device `cr6b` + squashfs + `libmtd`; community (other device) `TBS`+CRC32+`flash_update_img`. **CONTRADICTED.**
- **`fw_updater` validation.** `fw_updater` no checks; `d_mtd_write_ex` raw; `anweb` checks UNKNOWN. Not "unsigned images rejected" proven.
- **`/sbin/myinit`.** rcS references it; **not present**; init is `/sbin/dcfg`.
- **`/var/update_img`.** absent idle; community claims flag-based flash-on-any-reboot **for the other device**; **UNVERIFIED here**.
- **`/proc/bus/usb/devices`.** absent; `/proc/iomem` shows USB; `dwc_otg` builtin; storage `/dev/sda` works.
- **`/sys/class/mtd/*/offset`.** absent; offsets proven by content matching + arithmetic.
- **No network recovery / UART.** community says no network recovery + UART required (other device); **for this unit UNVERIFIED; treat as no proven no-UART recovery.**
- **SAP10294 / CVE-2021-46441 / CVE-2021-46442.** scope **DIR-825 Gx 7.xx**, `webupg`/`autoupgrade.asp`, `hw:G1`/`fw:7.XX`; **not this 3.0.7 G1A** (no `webupg`/`autoupgrade.asp` in vendor 3.0.7 image; **do not execute exploit**). `t0ptop`/`tgp-top` == `410abad`. `adineo-cmd` uses that RCE on **its own** device for research. **Exploit ≠ safe install/recovery.**
- **CVE-2020-29557.** DIR-825 **R1** ≤3.0.1 → 3.0.2; **not G1A**. **CVE-2019-13263/64/65** isolation; **CVE-2024-0717** `/devinfo` disclosure on `dir-825acg1_firmware ≤ 2024-01-12` — **disclosure-only; applicability to this exact 3.0.7 build UNVERIFIED; not a safe install/recovery path; not cited as support; could be dropped.**
- **RTL8197DN vs RTL8197D vs `rlx5281`.** family `RTL819xD`; exact silicon + `56322` meaning **UNKNOWN**; community `RTL8197DN` (other device) + `rlx5281` (other device). 
- **OpenWrt `realtek` target.** switch-class, **not** RTL8197D(N); no G1A. **CONFIRMED.**

---

## Self-adversarial review (since no separate reviewer subagent could run under usage limits)
- **Did we over-trust the community repo?** No; it is a *different device* and even **bricked its test unit**; all its claims marked accordingly.
- **Did we infer PCB from firmware?** No; **physical silkscreen UNVERIFIED**; firmware identity ≠ PCB.
- **Did we invent offsets?** No; offsets **proven** + arithmetic verified; unknown **trailing-4K purpose** + unknown **RF-cal sub-region** marked UNKNOWN.
- **Did we confuse physical vs managed RAM?** No; 64 MiB physical vs 37800 kB managed.
- **Did we claim recovery?** No; no proven no-UART recovery; UART + external SPI fallback stated.
- **Did we recommend executing anything dangerous?** No; read-only; **`fw_updater`/`mtd_write` analyzed statically only**; no flash/write/reboot/factory-reset; no exploit.
- **Privacy.** No MACs/serials/Wi-Fi passwords/credentials/calibration bytes published; `/etc/tr069_*`, `/etc/server.key`, etc. noted as present, contents withheld. **(NOTE: the task prompt itself contains a telnet password; it was used read-only and is not reproduced in this report.)**
- **Is "NOT RECOMMENDED" consistent with evidence?** Strongest honest answer; not "TECHNICALLY UNSUPPORTED" only (a custom port is conceivable) but not "POSSIBLE BUT REQUIRES…" (no safe no-UART route + no existing G1A image proven) and certainly not "SAFE TO PROCEED."
- **What would change the answer?** a verified no-UART G1A recovery path; a proven safe `cr6b`-compatible OpenWrt wrapper; a working custom G1A DTS + bootloader image on a vendor-kernel fork; mainline `rtl8192cd`→`mac80211`; UART/reprogrammer access; proven `anweb` `fwupdate_predicat` semantics; confirmed `mtd0` recovery; higher usable RAM; proof of exact silicon. All currently **UNVERIFIED/UNKNOWN**.
- **Router A context.** Not examined (out of scope); no NBD; direction D→A noted; Router D independent-boot requirement preserved. **Router D storage-only; not CPU/RAM to Router A.**

---

## I. Next exact action

**Acquire a 3.3 V USB-to-TTL UART serial adapter (and, for safe recovery, a CH341A/SOIC-8 SPI-NOR clip). Until you have it, do NOT flash, write any MTD partition, run `fw_updater`/`mtd_write`, create `/var/update_img`, set any update flag, factory-reset, reboot experimentally, format/repartition USB, or change any router setting.** The owner currently has no UART adapter; **without it (or proven no-UART recovery) there is no safe installation route, and the recommendation is NOT RECOMMENDED.** Only after you have UART **and** a verified full-chip backup (`mtd0`,`mtd1`,`mtd2`,`mtd3`,`mtd4`,`mtd5`,`mtd6`, trailing-4K + official stock 3.0.7 `b23021da…2a69`, SHA-256 verified, off-device) should you reconsider — and even then, a **custom G1A-specific port + a bootloader-compatible image must be built and verified on a bench first**. If a safe route cannot then be proven, **stop and choose a supported OpenWrt device.**
