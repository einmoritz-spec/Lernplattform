/* Probeseite: zeigt nur diese Ansicht im ganzen Fenster. ?tempo oder #tempo blendet die Messwerte ein. */
import { magnetfeld } from "./magnetfeld.js";
window.modell = magnetfeld(document.getElementById("modell"), { tempo: /[?&#]tempo\b/.test(location.search + location.hash) });   // auch für tools/test/modell_magnetfeld_test.js
