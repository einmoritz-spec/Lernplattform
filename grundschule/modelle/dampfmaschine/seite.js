/* Probeseite: zeigt das Modell im ganzen Fenster. ?tempo oder #tempo blendet die Messwerte ein. */
import { dampfmaschine } from "./dampfmaschine.js";
window.modell = dampfmaschine(document.getElementById("modell"), { tempo: /[?&#]tempo\b/.test(location.search + location.hash) });   // für tools/test/modell_zerleg_test.js
