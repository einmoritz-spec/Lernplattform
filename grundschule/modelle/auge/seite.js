/* Probeseite: zeigt das Modell im ganzen Fenster. ?tempo oder #tempo blendet die Messwerte ein. */
import { auge } from "./auge.js";
window.modell = auge(document.getElementById("modell"), { tempo: /[?&#]tempo\b/.test(location.search + location.hash) });   // für tools/test/modell_zerleg_test.js
