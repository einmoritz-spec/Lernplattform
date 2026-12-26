/* 3D-Modell „Ohr“: vom Außenohr bis zum Hörnerv, zum Zerlegen. Betrachter: ../zerleg/zerleg.js, Herkunft und Änderungen: QUELLEN.md */
import { zerleg } from "../zerleg/zerleg.js";

/* w, i: Weg beim Auseinanderziehen [links aus Sicht der Person, hoch, vor] in der Ansicht „Ganz“ und „Innen“ */
const teil = (t, a, f, sch, stoff, w, i, mehr = {}) => ({ t, a, f, sch, stoff, w, bogen: 0, ...(i ? { wege: { innen: i } } : {}), ...mehr });
const TEILE = {
  ohrmuschel: teil("Ohrmuschel", "die", 0xe5b398, 0x7d4230, "matt", [-120, 0, 0]),
  gehoergang: teil("Gehörgang", "der", 0xdc9f88, 0x6e3226, "matt", [-70, -95, 60]),
  trommelfell: teil("Trommelfell", "das", 0xf0c4b8, 0x8a4a42, "feucht", [-45, 105, 60], [-75, 0, 0]),
  hammer: teil("Hammer", "der", 0xf3e2b6, 0x7d6234, "knochen", [-10, 135, 60], [-42, 45, 0]),
  amboss: teil("Amboss", "der", 0xe2b872, 0x6b4a1c, "knochen", [30, 125, 60], [-14, 62, 0]),
  steigbuegel: teil("Steigbügel", "der", 0xfff3d6, 0x8a7446, "knochen", [55, 85, 60], [-14, 6, 0]),
  bogengaenge: teil("Bogengänge", "die", 0xa98bd6, 0x3c2566, "feucht", [75, 125, 40], [30, 45, 0], { pl: true }),
  schnecke: teil("Hörschnecke", "die", 0x6fa9e0, 0x1b3d68, "feucht", [90, 20, 80], [25, -32, 0]),
  hoernerv: teil("Hörnerv", "der", 0xf3d060, 0x86610f, "matt", [150, 40, 60], [80, 0, 0]),
  ohrtrompete: teil("Ohrtrompete", "die", 0xe09a92, 0x65201f, "feucht", [60, -80, 60]),
  knochen: teil("Schädelknochen", "der", 0xe8d6b2, 0x7d6240, "knochen", [0, 0, -190]),
};
const INNEN = ["trommelfell", "hammer", "amboss", "steigbuegel", "bogengaenge", "schnecke", "hoernerv"];
const PLAN = {
  titel: "Ohr", dateien: [new URL("ohr.bin", import.meta.url).href], teile: TEILE,
  ansichten: [{ k: "ganz", t: "Ganz", teile: Object.keys(TEILE), az: -24, ho: 8, setzen: true }, { k: "innen", t: "Innen", teile: INNEN, az: -28, ho: 14, setzen: true }],
  info: `<p>Tippe ein Teil an, um es herauszunehmen oder wieder einzusetzen.</p><p>Der Schall läuft durch den Gehörgang und bringt das Trommelfell zum Schwingen. Hammer, Amboss und Steigbügel geben die Schwingung an die Hörschnecke weiter, der Hörnerv meldet sie dem Gehirn. Die Bogengänge gehören zum Gleichgewicht. Die Ohrtrompete führt in den Rachen.</p><p>Rechtes Ohr von vorn, Knochen und Gehörgang sind aufgeschnitten. Muskeln, Adern und der Gesichtsnerv fehlen, die Farben sind nachempfunden.</p>
    <p>Mittelohr, Innenohr und Hörnerv: <a href="https://zenodo.org/records/4362584" target="_blank" rel="noopener">OpenEar</a>, D. Sieber, S. Andersen, M. Sørensen, P. Mikkelsen, CC BY 4.0. Ohrmuschel und Knochen: <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, CC BY 4.0. Eingepasst, vereinfacht und eingefärbt. Gehörgang und Ohrtrompete ergänzt.</p>`,
};
export const ohr = (feld, wahl) => zerleg(feld, PLAN, wahl);
