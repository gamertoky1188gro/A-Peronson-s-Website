# verification-economics

| claim | risk | error cost | verification cost/time | chosen path | defer/verify | outcome | residual risk |
|---|---|---|---|---|---|---|---|
| hardware identity (model/SoC/RAM/flash/wifi/usb) | high | wrong board/SoC ⇒ brick | read-only telnet + live /proc + vendor image + repo grep + public docs | inspect live + official + sources | verify | CONFIRMED arch/model/RAM/flash; silicon/wifi UNVERIFIED | exact silicon + PCB silkscreen unknown |
| exact flash map | high | wrong offset ⇒ erase wrong region ⇒ brick | read-only mtd + aggregate content match + executed arithmetic + repo | empirical + arithmetic | verify | CONFIRMED map; trailing-4K + RF subregion UNKNOWN | unknown 4K purpose |
| fw_updater / mtd_write / d_mtd_write_ex behavior | high | unsafe flash assumption ⇒ brick | static symbol/string/readelf on read-only extracted binaries (no execution) + header + repo | static RE | verify | fw_updater no checks; anweb checks UNKNOWN | no MIPS disasm; anweb predicate unknown |
| community port applicability | high | flash other-device image ⇒ brick | clone + read DTS/map/format + contradiction analysis | repo analysis | verify | CONTRADICTED not applicable | other-device evidence |
| no-UART recovery | high | bricked unit | research bootloader + recovery docs + community + analysis | research | verify | no proven no-UART; UART + SPI fallback | absence of proof ≠ proof; no UART |
| stock-compatible OpenWrt wrapper | high | bad image no-boot ⇒ brick | analysis; no build/flash | reason; not executed | defer | not proven | no G1A image; kernel format; recovery |
| OpenWrt official support | high | wrong target | cloned OpenWrt master + grep | repo analysis | verify | none; NOT RECOMMENDED | new port needed |
| vulnerability applicability | normal | misapplied exploit ⇒ brick + security | advisory + NVD + vendor image + cloned repo + scope analysis | static research; no execution | verify | not applicable to 3.0.7 G1A | CVE-2024-0717 disclosure unverified on 3.0.7 |
| preservation of mtd0/1/2/4K/RF/stock | high | permanent loss | read-only + plan + sha256; nothing executed | plan | defer (nothing backed up; not asked) | safe prep listed | restore unproven w/o UART |
| RAM/flash feasibility | normal | unreliable build | measured /proc + zoneinfo; sizing | measure | verify | 64MiB phys/37MB mgd/8MiB; borderline | exact port requirement unknown |
| extroot / NBD D→A feasibility | normal | wrong direction; Router D can't boot | requirement analysis | reason | defer (no NBD now) | in principle; not proven; D independent | not implemented; RAM tight |
| final decision label | high | speculative YES destroys device | adversarial self-review + all above | synthesis | verify | NOT RECOMMENDED | new port + UART could reopen |
