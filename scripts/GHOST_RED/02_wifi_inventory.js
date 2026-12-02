// GHOST RED - Wi-Fi Inventory
// Passive scan only. Does not connect to or modify networks.
// Bruce JavaScript interpreter; ES5-compatible.

var wifi = require("wifi");
var dialog = require("dialog");

var networks = wifi.scan();
var lines = ["GHOST RED / WI-FI INVENTORY", "Networks found: " + networks.length, ""];

for (var i = 0; i < networks.length; i++) {
  var ap = networks[i];
  lines.push((i + 1) + ". " + (ap.SSID || "<hidden>"));
  lines.push("   BSSID: " + ap.MAC);
  lines.push("   Security: " + ap.encryptionType);
}

var report = lines.join("\n");
console.log(report);
dialog.viewText(report);
