// Gemeinsame Bausteine der Daten-und-Zufall-Übungen: Schritte, die auch Prozentangaben,
// Tausendertrennung und sauber gerundete Werte verstehen.

import { leseZahl } from '../../core/vergleich.js';
import { merke } from '../../core/diagnose.js';

export const nz = (v, n = 4) => String(+(+v).toFixed(n)).replace('.', '{,}');
export const dk = (v, n = 4) => String(+(+v).toFixed(n)).replace('.', ',');
// ganze Zahlen ab 5 Stellen mit schmalem Abstand
export const gz = (v) => (Math.abs(v) >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') : String(v));
export const ggT = (a, b) => (b ? ggT(b, a % b) : Math.abs(a));
export const bruch = (z, n) => { const g = ggT(z, n) || 1; return n / g === 1 ? `${z / g}` : `\\frac{${z / g}}{${n / g}}`; };
// „= …“ oder „≈ …“, je nachdem ob mit n Stellen exakt
export const gl = (v, n = 3) => (Math.abs(v - +v.toFixed(n)) < 1e-10 ? `= ${nz(v, n)}` : `\\approx ${nz(v, n)}`);
export const pz = (v, n = 1) => (Math.abs(100 * v - +(100 * v).toFixed(n)) < 1e-8 ? `= ${nz(100 * v, n)}\\,\\%` : `\\approx ${nz(100 * v, n)}\\,\\%`);
// Bruch samt gekürzter Form und Näherung
export const bl = (z, n) => `\\frac{${z}}{${n}}${ggT(z, n) > 1 ? ` = ${bruch(z, n)}` : ''} ${gl(z / n)}`;

export const W_HINWEIS = 'Gib einen Bruch an oder runde auf drei Nachkommastellen (in Prozent auf eine).';

const fakult = (t) => t.replace(/(\d+)\s*!/g, (m, n) => (+n <= 20 ? String(Array.from({ length: +n }, (_, i) => i + 1).reduce((a, b) => a * b, 1)) : m));

// Eingabe lesen: { v, prozent, stellen (Nachkommastellen einer Dezimalzahl, sonst null) }
export function lies(roh, art = 'z') {
  let t = String(roh ?? '').trim().replace(/(\d)[\s\u00a0\u2009\u202f'](?=\d{3}(\D|$))/g, '$1');
  const prozent = /(%|prozent)\s*$/i.test(t);
  if (prozent) t = t.replace(/\s*(%|prozent)\s*$/i, '');
  t = t.replace(/\s*°\s*$/, '');
  if (art === 'anzahl') { if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); t = fakult(t); }
  const r = leseZahl(t);
  if (r.fehler) return { fehler: r.fehler };
  const m = t.match(/^[-−]?\d+(?:[.,](\d+))?$/);
  // Dezimalzahlen direkt umwandeln, damit keine Stelle verloren geht
  return { v: m ? Number(t.replace(',', '.').replace('−', '-')) : r.wert, prozent, stellen: m ? (m[1] || '').length : null };
}

const exakt = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1e-6, Math.abs(b));
const gerundet = (v, soll, k) => Math.abs(v - soll) <= 0.5 * 10 ** -k + 1e-12;

// Prüft ein Feld. Arten: 'anzahl' ganze Zahl, 'w' Wahrscheinlichkeit/Anteil, 'p' Prozentwert,
// 'r' auf f.st Stellen gerundet, 'z' exakte Zahl
export function passt(f, roh) {
  const art = f.typ || 'z';
  const e = lies(roh, art);
  if (e.fehler) return { ok: false, lesbar: false, hinweis: 'Bitte eine Zahl eingeben (z. B. 2,5 oder 3/4).' };
  const s = f.soll;
  let v = e.v, k = e.stellen;
  if (art === 'w') {
    // sehr kleine Wahrscheinlichkeiten dürfen nicht grob gerundet werden
    const nah = (x, st) => exakt(x, s) || (st !== null && x !== 0 && gerundet(x, s, st) && (Math.abs(s) >= 0.001 || Math.abs(x - s) <= 0.02 * Math.abs(s)));
    if (e.prozent) return { ok: nah(v / 100, k !== null && k >= 1 ? k + 2 : null) || exakt(v / 100, s), v: v / 100 };
    if (nah(v, k !== null && k >= 3 ? k : null)) return { ok: true, v };
    if (v > 1 && (exakt(v / 100, s) || (k >= 1 && gerundet(v / 100, s, k + 2)))) return { ok: false, v, hinweis: 'Meinst du Prozent? Dann schreibe % dahinter.' };
    if (k !== null && k < 3 && Math.abs(v - s) <= 0.006) return { ok: false, v, hinweis: `Zu grob gerundet. ${W_HINWEIS}` };
    return { ok: false, v };
  }
  if (art === 'p') return { ok: exakt(v, s) || (k !== null && k >= 1 && gerundet(v, s, k)), v };
  if (art === 'r') {
    const st = f.st ?? 2;
    const ok = exakt(v, s) || (k !== null && k >= st && gerundet(v, s, k)) || (f.tol !== undefined && Math.abs(v - s) <= f.tol);
    return { ok, v, hinweis: !ok && k !== null && k < st && Math.abs(v - s) <= 0.5 * 10 ** -k ? `Runde genauer: ${st} Nachkommastellen.` : undefined };
  }
  if (e.prozent && f.nach !== '\\%') return { ok: false, v, hinweis: 'Hier ist keine Prozentangabe gefragt.' };
  return { ok: exakt(v, s), v };
}

function pruefer(felder, namen, tipps, falsch) {
  return (w) => {
    const erg = felder.map((f, i) => passt(f, w[namen[i]]));
    if (erg.every((r) => r.ok)) return { ok: true };
    const unlesbar = erg.find((r) => r.lesbar === false);
    if (unlesbar) return unlesbar;
    for (const fa of falsch) {
      const werte = fa.werte || [fa.wert];
      if (werte.every((x, i) => Math.abs(erg[i].v - x) <= 6e-4 * Math.max(1e-3, Math.min(1, Math.abs(x))) + 1e-9)) return { ok: false, hinweis: fa.hinweis };
    }
    const i = erg.findIndex((r) => !r.ok);
    merke({ art: 'zahl', a: erg[i].v, b: felder[i].soll, wo: felder.length > 1 ? felder[i].label : '' });
    const teil = felder.length > 1 && erg.some((r) => r.ok) ? `Noch nicht richtig: \\(${felder[i].label.replace(/\s*(=|\\approx)\s*$/, '')}\\). ` : '';
    return { ok: false, hinweis: erg[i].hinweis || teil + (tipps[0] || 'Noch nicht richtig.') };
  };
}

// Zahl-Schritt mit einem oder mehreren Feldern
export function S({ id, titel, frage, felder, tipps = [], loesung, falsch = [] }) {
  const namen = felder.map((_, i) => `v${i}`);
  return {
    id, titel, frage, _soll: felder.map((f) => f.soll),
    eingabe: { art: 'felder', kompakt: felder.length > 2, felder: felder.map((f, i) => ({ name: namen[i], label: f.label, nach: f.nach || '', vorschau: false })) },
    pruefe: pruefer(felder, namen, tipps, falsch),
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

// Teilaufgabe (für teilAufgabe aus potenzen/gemeinsam)
export function T({ titel, frage, tex = 'P', label, soll, typ = 'w', nach = '', st, tipps = [], loesung, falsch = [] }) {
  const f = { label: label || `${tex} =`, soll, typ, st, nach };
  return {
    art: 'zahl', tex, _wert: soll, frage, titel,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: f.label, nach, vorschau: false }] },
    pruefe: pruefer([f], ['v'], tipps, falsch),
    tipps, loesung: `\\(${loesung}\\)`,
  };
}
