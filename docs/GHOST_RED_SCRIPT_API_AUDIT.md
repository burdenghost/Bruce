# GHOST RED — Bruce Script API Audit

Date: 2026-12-01
Target: LILYGO T-Embed CC1101 Plus
Development branch: `ghost-red/dev`

## Preserve Bruce

GHOST RED is an incremental extension of Bruce. It retains Bruce's firmware, device drivers, native menus, and existing functionality. The script pack is additive and does not replace Bruce's interpreter or native RF/Wi-Fi/BLE implementations.

## Verified interpreter contract

The Bruce Interpreter wiki documents:
- Scripts are JavaScript files placed in the device's `/scripts` directory.
- The documented interpreter compatibility target is ES5. Avoid `let`, arrow functions, promises, async/await, and external npm imports.
- Native modules are loaded with `require()`.
- Documented modules include `device`, `dialog`, `subghz`, and `wifi`.

Source: https://github.com/BruceDevices/firmware/wiki/Interpreter

## Documented Sub-GHz JavaScript API

- `subghz.setFrequency(freqMHz)`
- `subghz.read(timeoutSeconds)`
- `subghz.readRaw(timeoutSeconds)`
- `subghz.transmitFile(filename)`

The script API documentation does not document a jammer API. The existence of native RF jammer-related functionality in Bruce does not mean that a corresponding JavaScript API exists. Do not guess native function names or call undocumented methods from scripts.

## Documented Wi-Fi JavaScript API

- `wifi.connected()`
- `wifi.connect(ssid, timeoutSeconds, password)`
- `wifi.connectDialog()`
- `wifi.disconnect()`
- `wifi.scan()`
- `wifi.httpFetch(url, options)`

The scan result documents SSID, MAC, and encryption type. It does not document RSSI or channel fields in the interpreter API.

## Bluetooth / BLE gap

The interpreter module list in the referenced documentation does not expose a dedicated BLE module. BLE functionality exists in Bruce's native firmware, but script-level BLE access must not be assumed. A BLE script API needs source-level verification before scripts can use it.

## Current script pack

| Script | Function | Operation |
|---|---|---|
| `01_device_health.js` | Board, model, battery, RAM and PSRAM report | Read-only |
| `02_wifi_inventory.js` | Nearby AP inventory and advertised security type | Passive scan |
| `03_subghz_receive_inspector.js` | User-selected frequency and short raw receive inspection | Receive-only |

All scripts use documented APIs and ES5-style syntax.

## Jammer and disruptive feature handling

Existing Bruce functionality is not being removed or silently rewritten. This script pack does not implement new jamming, Wi-Fi denial-of-service, deauthentication, or BLE disruption routines. New script additions are limited to receive-side analysis, diagnostics, and controlled non-disruptive tests.

## Validation status

- API names cross-checked against the Bruce Interpreter wiki.
- Scripts authored against documented signatures.
- Not yet executed on the physical T-Embed CC1101 Plus.
- Not yet tested against the exact firmware build installed on the user's device.
- The repository's PlatformIO firmware build has not yet been verified.
