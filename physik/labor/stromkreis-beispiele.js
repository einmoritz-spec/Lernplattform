// Stromkreis-Baukasten: fertige Schaltungen und Aufträge.
import { pruefe, helligkeit, istWechselschaltung, enden, knoten } from './stromkreis-rechnen.js';

// Kurzschrift: W(x, y, x2, y2) Leitungen entlang einer Geraden, B(art, x, y, d, mehr) ein Bauteil
const W = (x1, y1, x2, y2) => { const l = [], n = Math.abs(x2 - x1) + Math.abs(y2 - y1); for (let k = 0; k < n; k++) l.push({ art: 'draht', x: x1 + Math.sign(x2 - x1) * k, y: y1 + Math.sign(y2 - y1) * k, d: x2 > x1 ? 0 : y2 > y1 ? 1 : x2 < x1 ? 2 : 3 }); return l; };
const B = (art, x, y, d, mehr = {}) => ({ art, x, y, d, ...mehr });
const R = (x, y, d, wert) => B('widerstand', x, y, d, { wert });

export const BEISPIELE = [
  { id: 'einfach', name: 'Einfacher Kreis', text: 'Tipp auf den Schalter.', teile: [B('batterie', 1, 0, 0, { wert: 6 }), ...W(0, 0, 1, 0), ...W(2, 0, 3, 0), B('schalter', 3, 0, 1, { zu: true }), ...W(3, 1, 3, 2), ...W(3, 2, 2, 2), B('lampe', 1, 2, 0, { wert: 6 }), ...W(1, 2, 0, 2), ...W(0, 2, 0, 0)] },
  { id: 'reihe', name: 'Reihe', text: 'Zwei Lampen teilen sich die Spannung. Lösch eine durch eine Leitung.', teile: [B('batterie', 1, 0, 0, { wert: 6 }), ...W(0, 0, 1, 0), ...W(2, 0, 3, 0), B('amperemeter', 3, 0, 1), ...W(3, 1, 3, 2), B('lampe', 2, 2, 0, { wert: 6 }), ...W(1, 2, 2, 2), B('lampe', 0, 2, 0, { wert: 6 }), ...W(0, 2, 0, 0)] },
  { id: 'parallel', name: 'Parallel', text: 'Jede Lampe liegt an der vollen Spannung. Öffne einen Schalter.', teile: [B('batterie', 1, 0, 0, { wert: 6 }), ...W(0, 0, 1, 0), ...W(2, 0, 3, 0), B('amperemeter', 3, 0, 1), ...W(3, 1, 3, 3), ...W(0, 0, 0, 3),
    ...W(0, 2, 1, 2), B('lampe', 1, 2, 0, { wert: 6 }), B('schalter', 2, 2, 0, { zu: true }), ...W(0, 3, 1, 3), B('lampe', 1, 3, 0, { wert: 6 }), B('schalter', 2, 3, 0, { zu: true })] },
  { id: 'wechsel', name: 'Wechselschaltung', text: 'Jeder Schalter schaltet die Lampe um, wie im Flur.', teile: [B('wechsel', 0, 1, 0, { s: 1, pos: 0 }), B('wechsel', 4, 1, 2, { s: -1, pos: 0 }), ...W(1, 1, 3, 1), ...W(1, 2, 3, 2),
    ...W(0, 1, 0, 3), ...W(0, 3, 1, 3), B('batterie', 1, 3, 0, { wert: 6 }), ...W(2, 3, 3, 3), B('lampe', 3, 3, 0, { wert: 6 }), ...W(4, 3, 4, 1)] },
  { id: 'teiler', name: 'Spannungsteiler', text: 'Ändere die Widerstände und schau aufs Voltmeter.', sonden: { rot: [2, 2], schwarz: [2, 3] }, teile: [B('batterie', 0, 1, 1, { wert: 12 }), ...W(0, 1, 0, 0), B('amperemeter', 0, 0, 0), ...W(1, 0, 2, 0), R(2, 0, 1, 200), ...W(2, 1, 2, 2), R(2, 2, 1, 100), ...W(2, 3, 0, 3), ...W(0, 3, 0, 2)] },
  { id: 'led', name: 'LED mit Vorwiderstand', text: 'Ersetz den Widerstand durch eine Leitung. Die LED überlebt das nicht.', teile: [B('batterie', 0, 1, 1, { wert: 6 }), ...W(0, 1, 0, 0), B('schalter', 0, 0, 0, { zu: true }), ...W(1, 0, 2, 0), R(2, 0, 0, 220), ...W(3, 0, 3, 1), B('led', 3, 1, 1, { farbe: 'rot' }), ...W(3, 2, 3, 3), ...W(3, 3, 2, 3), B('amperemeter', 1, 3, 0), ...W(1, 3, 0, 3), ...W(0, 3, 0, 2)] },
  { id: 'bruecke', name: 'Brückenschaltung', text: 'Bei welchem Widerstand unten rechts fließt in der Mitte nichts?', teile: [B('batterie', 0, 1, 1, { wert: 12 }), ...W(0, 1, 0, 0), ...W(0, 2, 0, 4), ...W(0, 0, 3, 0), ...W(0, 4, 3, 4), R(1, 0, 1, 100), ...W(1, 1, 1, 3), R(1, 3, 1, 220), R(3, 0, 1, 1000), ...W(3, 1, 3, 3), R(3, 3, 1, 470), B('amperemeter', 1, 2, 0), ...W(2, 2, 3, 2)] },
  { id: 'sicherung', name: 'Sicherung', text: 'Schließ den Schalter: Er überbrückt die Lampe.', teile: [B('batterie', 1, 0, 0, { wert: 6 }), ...W(0, 0, 1, 0), ...W(2, 0, 3, 0), B('sicherung', 3, 0, 1, { wert: 0.2 }), ...W(3, 1, 3, 2), ...W(0, 0, 0, 2), ...W(0, 1, 1, 1), B('schalter', 1, 1, 0, { zu: false }), ...W(2, 1, 3, 1), ...W(0, 2, 1, 2), B('lampe', 1, 2, 0, { wert: 6 }), ...W(2, 2, 3, 2)] },
];
export const beispiel = (id) => { const b = BEISPIELE.find((x) => x.id === id); return pruefe({ teile: b.teile, sonden: b.sonden }); };

// Gibt es neben dem Bauteil einen Weg aus Leitungen, geschlossenen Schaltern und Amperemetern?
function ueberbrueckt(teile, t) {
  const [a, b] = enden(t).map((p) => knoten(...p)), da = new Set([a]);
  for (let neu = true; neu;) { neu = false; for (const l of teile) { if (l === t || !(l.art === 'draht' || l.art === 'amperemeter' || (l.art === 'schalter' && l.zu))) continue; const [p, q] = enden(l).map((x) => knoten(...x)); if (da.has(p) !== da.has(q)) { da.add(p).add(q); neu = true; } } }
  return da.has(b);
}

/* Aufträge. ok({ teile, erg, mem, uv (Voltmeter), gebaut (selbst Bauteile gesetzt oder entfernt) }) */
const art = (l, a) => l.filter((t) => t.art === a);
export const AUFTRAEGE = [
  { text: 'Zwei Lampen an einer Batterie, beide so hell wie eine allein.', ok: ({ teile, erg }) => art(teile, 'lampe').filter((t) => helligkeit(t, erg.werte.get(t)) > 0.9).length >= 2, gebaut: true },
  { text: 'Die Batterie hat 12 V. Stell am Voltmeter 4,0 V ein, mit zwei Widerständen.', ok: ({ teile, erg, uv }) => uv !== null && Math.abs(Math.abs(uv) - 4) < 0.06 && art(teile, 'batterie').some((t) => t.wert === 12) && art(teile, 'widerstand').filter((t) => Math.abs(erg.werte.get(t).i) > 1e-4).length >= 2 },
  { text: 'Gleich die Brücke ab: Das Amperemeter in der Mitte zeigt 0 mA.', ok: ({ teile, erg }) => art(teile, 'widerstand').filter((t) => Math.abs(erg.werte.get(t).i) > 1e-3).length >= 4 && art(teile, 'amperemeter').some((t) => Math.abs(erg.werte.get(t).i) < 5e-5) },
  { text: 'Schließ eine Lampe kurz, während eine andere leuchtet. Die Batterie darf keinen Kurzschluss haben.', gebaut: true, ok: ({ teile, erg }) => art(teile, 'lampe').some((t) => helligkeit(t, erg.werte.get(t)) > 0.3) && art(teile, 'lampe').some((t) => !t.defekt && ueberbrueckt(teile, t)) && ![...erg.werte.values()].some((w) => w.kurz) },
  { text: 'Bau eine Wechselschaltung: eine Lampe, zwei Schalter, jeder schaltet sie um.', gebaut: true, ok: ({ teile }) => istWechselschaltung(teile) },
  { text: 'Eine LED soll noch nachleuchten, wenn du den Schalter öffnest.', gebaut: true, ok: ({ teile, erg }) => art(teile, 'kondensator').length > 0 && art(teile, 'led').some((t) => erg.werte.get(t).i > 0.002) && art(teile, 'batterie').every((t) => Math.abs(erg.werte.get(t).i) < 1e-4) },
];
