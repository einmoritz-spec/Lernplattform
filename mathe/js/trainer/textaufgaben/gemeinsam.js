// Textaufgaben: Sachsituation mit Teilaufgaben a), b), c) …

import { FARBEN } from '../../ui/grafik.js';
import { wahl } from '../gemeinsam.js';
import { folge } from '../funktionsklassen/gemeinsam.js';

export { zahlSchritt, auswahlSchritt, termSchritt, stellen, z } from '../funktionsklassen/gemeinsam.js';
export { wahl, zufall, dezTex } from '../gemeinsam.js';

// gerundete Zahl als TeX mit Komma
export const r = (v, n = 2) => +(+v).toFixed(n);
export const zt = (v, n = 2) => String(r(v, n)).replace('.', '{,}');
export const zk = (v, n = 2) => String(r(v, n)).replace('.', ',');

// Graph für den Kontext: Funktion(en) im Bereich x ∈ [x0, x1], y ∈ [y0, y1]
export function kontextGrafik({ funktionen, x, y, punkte = [] }) {
  const fs = funktionen.map((f, i) => (typeof f === 'function' ? { f, farbe: FARBEN[i] } : f));
  return { funktionen: fs, punkte, einheiten: { x: (x[1] - x[0]) * 1.15, y: (y[1] - y[0]) * 1.25, frei: true }, mitte: { x: (x[0] + x[1]) / 2, y: (y[0] + y[1]) / 2 } };
}

// Aufgabe aus Vorlagen: VORLAGEN = { leicht: [fn, …], mittel: […], schwer: […] }
export function ausVorlagen(VORLAGEN, stufe) {
  const v = wahl(VORLAGEN[stufe])();
  const buchst = 'abcdefgh';
  v.teile.forEach((t, i) => { t.id = `t${i}`; t.titel = `${buchst[i]}) ${t.titel}`; });
  // Kontext-Graph: erst nur die Achsen; die Kurve erscheint, wenn alle Teile gelöst sind – vorher würde sie
  // Hochpunkte, Nullstellen usw. verraten, nach denen die Teilaufgaben fragen
  const kurve = v.grafik && (v.grafik.funktionen?.length || v.grafik.punkte?.length) ? v.grafik : null;
  const a = folge({ text: v.text, tex: v.tex || null, grafik: kurve ? { ...kurve, funktionen: [], punkte: [] } : v.grafik || null, schritte: v.teile });
  if (kurve && !v.raum) {
    const geloest = new Set();
    a.nachSchritt = (sid) => { geloest.add(sid); return v.teile.every((t) => geloest.has(t.id)) ? { funktionen: kurve.funktionen, punkte: kurve.punkte || [] } : null; };
  }
  if (v.raum) {
    // raum: Liste oder Funktion (gelöste Teilaufgaben) → Liste; so erscheinen Lösungen erst nach dem Lösen
    const gezeigt = new Set();
    const bild = () => (typeof v.raum === 'function' ? v.raum(gezeigt) : v.raum);
    a.raum = { objekte: bild() };
    if (typeof v.raum === 'function') a.nachSchritt = (sid) => { gezeigt.add(sid); return { raum: bild() }; };
  }
  return a;
}

// Aufgabenarten = Sachkontexte. KARTE: [{ id, titel, g: (stufe) => vorlage }] (g auch als Liste)
export function artenAusKarte(KARTE, VORLAGEN, bauen = ausVorlagen) {
  const arten = KARTE.map(({ id, titel }) => ({ id, titel }));
  const neueAufgabe = (stufe, art) => {
    if (art === 'mix') art = wahl(arten).id;
    const e = KARTE.find((k) => k.id === art);
    if (!e) return bauen(VORLAGEN, stufe);
    const g = wahl([].concat(e.g));
    return bauen({ [stufe]: [() => g(stufe)] }, stufe);
  };
  return { arten, neueAufgabe };
}
