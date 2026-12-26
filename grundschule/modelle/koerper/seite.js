/* Probeseite: zeigt das Modell im ganzen Fenster. ?tempo oder #tempo blendet die Messwerte ein. */
import { koerper } from "./koerper.js";
window.modell = koerper(document.getElementById("modell"), { tempo: /[?&#]tempo\b/.test(location.search + location.hash) });   // für tools/test/modell_koerper_test.js
