/* Probeseite: zeigt nur diese Ansicht im ganzen Fenster. #drehen öffnet gleich das 3D-Modell, #drehen&tempo mit Messwerten. */
import { magnetfeld } from "./magnetfeld.js";
import { drehmodell } from "./drehen.js";
window.modell = (/[?&#]drehen\b/.test(location.search + location.hash) ? drehmodell : magnetfeld)(document.getElementById("modell"), { tempo: /[?&#]tempo\b/.test(location.search + location.hash) });   // auch für tools/test/modell_magnetfeld_test.js
