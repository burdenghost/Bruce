// GHOST RED - Device Health
// Bruce JavaScript interpreter; ES5-compatible.

var device = require("device");
var dialog = require("dialog");

var mem = device.getFreeHeapSize();
var report = [
  "GHOST RED / DEVICE HEALTH",
  "Board: " + device.getBoard(),
  "Model: " + device.getModel(),
  "Name: " + device.getName(),
  "Battery: " + device.getBatteryCharge() + "%",
  "Free RAM: " + mem.ram_free + " bytes",
  "Free PSRAM: " + mem.psram_free + " bytes"
].join("\n");

console.log(report);
dialog.viewText(report);
