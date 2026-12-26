/* 3D-Modell „Blüte“ zum Zerlegen. Betrachter: ../zerleg/zerleg.js, Herkunft und Änderungen: QUELLEN.md */
import { zerleg } from "../zerleg/zerleg.js";

const teil = (t, a, w, stoff = "blatt") => ({ t, a, w, stoff, pl: /er$|en$/.test(t) && a === "die" });
const TEILE = {
  kelch: teil("Kelchblätter", "die", [0, -170, 0]), stiel: teil("Stiel", "der", [0, -220, 0]),
  blatt_1: teil("Blütenblatt", "das", [-200, 20, 0]), blatt_2: teil("Blütenblatt", "das", [-110, 170, -120]), blatt_3: teil("Blütenblatt", "das", [130, 170, -120]), blatt_4: teil("Blütenblatt", "das", [200, 20, 0]),
  ...Object.fromEntries([[-75, 40, 60], [-45, 90, -30], [35, 90, -30], [70, 80, -10], [80, 40, 60], [-50, 20, 110]].map((w, i) => ["staub_" + (i + 1), teil("Staubblatt", "das", w)])),
  narbe: teil("Narbe", "die", [0, 175, 40], "matt"), griffel: teil("Griffel", "der", [0, 120, 40]), fruchtknoten: teil("Fruchtknoten", "der", [0, -15, 90]), samenanlagen: teil("Samenanlagen", "die", [0, -60, 190], "feucht"),
};
const PLAN = {
  titel: "Blüte", dateien: [new URL("bluete.bin", import.meta.url).href], teile: TEILE,
  ansichten: [{ k: "bluete", t: "Blüte", teile: Object.keys(TEILE), az: 0, ho: 14, setzen: true }],
  info: `<p>Tippe ein Teil an, um es herauszunehmen oder wieder einzusetzen.</p><p>Es ist eine gedachte Blüte, keine bestimmte Art. Vorn fehlt ein Teil, damit man hineinschauen kann. Narbe, Griffel und Fruchtknoten heißen zusammen Stempel.</p>
    <p>Nach „<a href="https://sketchfab.com/3d-models/anatomy-of-a-flower-4ce0afd091d742e286a0de156e183d95" target="_blank" rel="noopener">Anatomy of a flower</a>“ von arloopa, CC BY 4.0. In Teile zerlegt und bearbeitet.</p>`,
};
export const bluete = (feld, wahl) => zerleg(feld, PLAN, wahl);
