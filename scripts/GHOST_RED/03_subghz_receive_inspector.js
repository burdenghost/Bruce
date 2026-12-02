// GHOST RED - Sub-GHz Receive Inspector
// Receive-only signal inspection. No transmission functions are called.
// Choose a frequency permitted for reception in your location.
// Bruce JavaScript interpreter; ES5-compatible.

var subghz = require("subghz");
var dialog = require("dialog");

var options = ["315 MHz", "433.92 MHz", "868 MHz", "915 MHz", "Cancel"];
var selected = dialog.choice(options);

if (selected === 4 || selected === null || selected === undefined) {
  println("GHOST RED: cancelled.");
} else {
  var frequencies = [315, 433.92, 868, 915];
  var frequency = frequencies[selected];

  subghz.setFrequency(frequency);
  dialog.info("Listening for up to 5 seconds at " + frequency + " MHz. Receive only.");
  var data = subghz.readRaw(5);

  var report = "GHOST RED / SUB-GHz RX\nFrequency: " + frequency +
    " MHz\n\nReceived data:\n" + (data || "(No signal received)");
  console.log(report);
  dialog.viewText(report);
}
