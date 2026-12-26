/* Probeseite: zeigt das Modell im ganzen Fenster. ?tempo oder #tempo blendet die Messwerte ein. */
import { ohr } from "./ohr.js";
window.modell = ohr(document.getElementById("modell"), { tempo: /[?&#]tempo\b/.test(location.search + location.hash) });   // für tools/test/modell_zerleg_test.js
