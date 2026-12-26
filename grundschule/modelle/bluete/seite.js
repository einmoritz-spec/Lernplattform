/* Probeseite: zeigt das Modell im ganzen Fenster. ?tempo oder #tempo blendet die Messwerte ein. */
import { bluete } from "./bluete.js";
window.modell = bluete(document.getElementById("modell"), { tempo: /[?&#]tempo\b/.test(location.search + location.hash) });   // für tools/test/modell_bluete_test.js
