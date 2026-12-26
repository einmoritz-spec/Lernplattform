/* Probeseite: zeigt das Modell im ganzen Fenster. ?tempo oder #tempo blendet die Messwerte ein. */
import { erdeMond } from "./erde-mond.js";
const modell = erdeMond(document.getElementById("modell"), { tempo: /[?&#]tempo\b/.test(location.search + location.hash) });
window.modell = modell;   // für tools/test/modell_erde_mond_test.js
