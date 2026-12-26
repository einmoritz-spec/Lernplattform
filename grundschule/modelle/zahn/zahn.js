/* 3D-Modell „Zahn von innen“: ein aufgeschnittener Backenzahn zum Zerlegen. Betrachter: ../zerleg/zerleg.js, Herkunft und Änderungen: QUELLEN.md */
import { zerleg } from "../zerleg/zerleg.js";

const teil = (t, a, f, sch, stoff, w) => ({ t, a, f, sch, stoff, w });
const TEILE = {
  schmelz: teil("Zahnschmelz", "der", 0xf3f1ea, 0x9b8f7c, "zahn", [0, 130, 0]),
  zahnbein: teil("Zahnbein", "das", 0xe9cf9b, 0x8a6430, "zahn", [0, 0, 0]),
  zahnmark: teil("Zahnmark", "das", 0xc9504c, 0x5a1414, "feucht", [-225, 130, 60]),
  nerven: { ...teil("Nerven und Blutgefäße", "die", 0xf5d13d, 0x8a6a08, "matt", [310, 60, 60]), pl: true, mit: ["arterien", "venen"], mitF: { arterien: 0xe0261c, venen: 0x2f62d6 } },
  zahnfleisch: teil("Zahnfleisch", "das", 0xe58f92, 0x7c2c33, "feucht", [-340, -130, 0]),
  knochen: teil("Kieferknochen", "der", 0xe6d3ae, 0x6f5230, "schwamm", [0, -190, 0]),
};
const PLAN = {
  titel: "Zahn von innen", dateien: [new URL("zahn.bin", import.meta.url).href], teile: TEILE,
  ansichten: [{ k: "zahn", t: "Zahn", teile: Object.keys(TEILE), az: -16, ho: 10, setzen: true }],
  info: `<p>Tippe ein Teil an, um es herauszunehmen oder wieder einzusetzen.</p><p>So sieht ein bleibender Backenzahn aus, wenn man ihn aufschneidet. Nerven (gelb) und Blutgefäße (rot und blau) sind zu dick und kräftig gefärbt, damit man sie erkennt. Die dünne Schicht um die Wurzeln, der Wurzelzement, fehlt.</p>
    <p>Nach „<a href="https://sketchfab.com/3d-models/inside-my-tooth-5ebeadf0b40940ca93a4ced5cfe0abb2" target="_blank" rel="noopener">Inside my Tooth</a>“ von R-LAB, CC BY 4.0. Stark bearbeitet: Schichten, Knochen, Nerv und Blutgefäße neu gebaut.</p>`,
};
export const zahn = (feld, wahl) => zerleg(feld, PLAN, wahl);
