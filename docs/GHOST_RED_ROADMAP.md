# GHOST RED — Project Roadmap

GHOST RED is a device-specific derivative of Bruce firmware for the LILYGO T-Embed CC1101 Plus. It is developed on a dedicated branch and preserves upstream Bruce functionality while improvements are introduced incrementally.

## Project principles

- Preserve upstream attribution and comply with the repository's AGPL-3.0 license and notices.
- Keep the upstream `main` branch untouched; develop on `ghost-red/dev`.
- Maintain a reproducible baseline before functional changes.
- Make board-specific behavior explicit and testable.
- Prefer small, reviewable changes with a build or hardware test for each milestone.
- Default security research functions to passive or non-disruptive operation; require explicit confirmation and authorization checks for any active test.
- Never transmit interference, capture third-party credentials, or perform actions against systems without authorization.

## Target hardware

Initial target: LILYGO T-Embed CC1101 Plus, ESP32-S3, 16 MB flash, 8 MB PSRAM, ST7789 display, CC1101, nRF24, PN532, microSD, PMIC and battery gauge.

Primary PlatformIO environment: `lilygo-t-embed-cc1101`.

Baseline build command:

```sh
pio run -e lilygo-t-embed-cc1101
```

A successful build and hardware validation are not yet claimed. The first release gate is to build the untouched upstream baseline from this repository and record toolchain versions, build output, firmware size and device boot behavior.

## Verified source observations

- The repository contains a dedicated `boards/lilygo-t-embed-cc1101/lilygo-t-embed-cc1101.ini` environment.
- That environment selects ESP32-S3, QIO/OPI memory, a 16 MB partition table, PSRAM, ST7789 display configuration, CC1101 antenna-switch control pins, PN532 reset/IRQ, and battery gauge configuration.
- `boards/lilygo-t-embed-cc1101/interface.cpp` initializes the CC1101 and nRF24 buses and configures shared SPI pins for display, SD, CC1101 and nRF24.
- The board code explicitly drives several chip-select lines high during initialization. This is a critical area for regression testing.
- The same source directory contains configurations for both the CC1101 model and the non-CC1101 T-Embed. GHOST RED must avoid accidentally changing the non-target environment.

## Architecture direction

1. **GHOST CORE** — lifecycle, configuration, diagnostics, error reporting and module registration.
2. **GHOST HAL** — board profile, pin ownership, peripheral lifecycle and shared-bus coordination.
3. **GHOST UI** — navigation, status indicators, consistent screens and accessible recovery flows.
4. **GHOST RADIO** — CC1101 and nRF24 diagnostics, receive-side analysis and explicitly authorized lab tests.
5. **GHOST NETWORK** — Wi-Fi/BLE discovery and defensive diagnostics for owned or authorized networks.
6. **GHOST FORENSICS** — timestamped local logs, evidence metadata, hashes and export.
7. **GHOST MODULES** — modular tools with declared hardware requirements and capability checks.

## Milestones and acceptance gates

### M0 — Repository baseline
- Confirm repository identity, default branch and permissions.
- Create and use `ghost-red/dev`.
- Build the unmodified target environment.
- Record dependency revisions, compiler/tool versions, build size and baseline test results.
- Do not flash experimental builds until the baseline and recovery method are documented.

### M1 — Hardware stability
- Audit pin assignments and shared SPI ownership.
- Test display, microSD, CC1101, nRF24, PN532, encoder, LEDs, PMIC and battery gauge independently.
- Add safe initialization/deinitialization and error handling.
- Confirm no regression in the stock feature set.

### M2 — Core and interface
- Introduce GHOST RED identity and version metadata.
- Improve diagnostics, status visibility, navigation and recovery.
- Preserve existing configuration and user data where feasible.

### M3 — Research modules
- Add passive discovery, spectrum/protocol observation where supported, and device diagnostics.
- Make module capabilities hardware-aware.
- Require explicit confirmation for active, potentially disruptive lab operations; omit unlawful interference and credential theft functionality.

### M4 — Forensic workflow
- Add local session logs, timestamps, integrity hashes and exportable reports.
- Clearly distinguish observations from inferred findings.

### M5 — Release engineering
- Reproducible build workflow and CI.
- Versioned release artifacts with SHA-256 hashes.
- Flashing, backup and recovery instructions.
- Hardware test checklist and known limitations.

## Current status

- [x] Located user-owned repository: `burdenghost/Bruce`.
- [x] Verified authenticated GitHub access includes push permission.
- [x] Inspected README, PlatformIO configuration, target board configuration, board interface implementation and license.
- [x] Created development branch `ghost-red/dev`.
- [ ] Build untouched baseline.
- [ ] Validate the Plus hardware revision and all peripherals.
- [ ] Implement first code change after baseline results.

## Licensing

The upstream repository includes an AGPL-3.0 license. Preserve the license, copyright notices and attribution. When distributing modified versions, meet the applicable source and notice obligations of AGPL-3.0. Review bundled dependencies and their individual licenses before redistribution.

## Upstream references

- https://github.com/BruceDevices/firmware
- https://github.com/burdenghost/Bruce
- https://github.com/BruceDevices/firmware/blob/main/platformio.ini
- https://github.com/BruceDevices/firmware/tree/main/boards/lilygo-t-embed-cc1101
