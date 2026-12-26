/* Probeseite: zeigt das Modell im ganzen Fenster. ?tempo oder #tempo blendet die Messwerte ein. */
import { koerpernetze } from "./koerpernetze.js";
const modell = koerpernetze(document.getElementById("modell"), { tempo: /[?&#]tempo\b/.test(location.search + location.hash) });
window.modell = modell;   // für tools/test/modell_koerpernetze_test.js
