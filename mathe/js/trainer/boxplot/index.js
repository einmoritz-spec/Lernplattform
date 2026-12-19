// Trainer: Kenngrößen und Boxplot

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, zahlWert, dezTex, artZweig } from '../gemeinsam.js';

export const titel = 'Boxplot';
export const stufen = ['leicht', 'mittel', 'schwer'];

const median = (l) => { const n = l.length, m = Math.floor(n / 2); return n % 2 ? l[m] : (l[m - 1] + l[m]) / 2; };
const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.006; };
const z = (v) => dezTex(v, 2);

const SZENEN = [
  { text: 'Die Schülerinnen und Schüler einer Gruppe haben ihre Schlafdauer (in Stunden) notiert', min: 5, max: 11, dez: false },
  { text: 'Bei einem Weitsprung wurden folgende Weiten (in dm) gemessen', min: 25, max: 52, dez: false },
  { text: 'In einer Klassenarbeit wurden folgende Punktzahlen erreicht', min: 8, max: 40, dez: false },
  { text: 'Die täglichen Höchsttemperaturen (in °C) eines Monats waren', min: 12, max: 31, dez: false },
];

export function quartile(sortiert) {
  const n = sortiert.length, h = Math.floor(n / 2);
  return { q1: median(sortiert.slice(0, h)), q2: median(sortiert), q3: median(sortiert.slice(n % 2 ? h + 1 : h)) };
}

export const arten = [
  { id: 'kennwerte', titel: 'Median und Quartile' },
  { id: 'streuung', titel: 'Mit Spannweite und Quartilsabstand' },
  { id: 'mittel', titel: 'Boxplot und Mittelwert' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { kennwerte: 'leicht', streuung: 'mittel', mittel: 'schwer' }, stufe));
  const sz = wahl(SZENEN);
  const n = stufe === 'leicht' ? wahl([9, 11]) : stufe === 'mittel' ? wahl([10, 12]) : wahl([13, 15, 16]);
  const daten = Array.from({ length: n }, () => zufall(sz.min, sz.max));
  const sortiert = [...daten].sort((p, q) => p - q);
  const { q1, q2, q3 } = quartile(sortiert);
  const mn = sortiert[0], mx = sortiert[n - 1];
  const mw = daten.reduce((s, v) => s + v, 0) / n;
  const fertig = [], gez = new Set();
  const S = {
    minmax: () => ({
      id: 'minmax', titel: 'Minimum und Maximum',
      frage: 'Ordne die Werte der Größe nach. Was ist der kleinste und der größte Wert?',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: '\\text{Min} =', vorschau: false }, { name: 'b', label: '\\text{Max} =', vorschau: false }] },
      pruefe: (w) => (nahe(w.a, mn) && nahe(w.b, mx) ? { ok: true } : { ok: false, hinweis: 'Erst sortieren, dann den ersten und letzten Wert ablesen.' }),
      tipps: [`Sortiert: \\(${sortiert.join(';\\ ')}\\)`],
      loesung: `\\(\\text{Min} = ${mn},\\ \\text{Max} = ${mx}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\text{Min} = ${mn},\\ \\text{Max} = ${mx}\\)`,
    }),
    median: () => ({
      id: 'median', titel: 'Median',
      frage: 'Bestimme den Median (Zentralwert).',
      eingabe: { art: 'felder', felder: [{ name: 'm', label: '\\tilde{x} =', vorschau: false }] },
      pruefe: (w) => (nahe(w.m, q2) ? { ok: true } : nahe(w.m, mw) ? { ok: false, hinweis: 'Das ist der Mittelwert. Der Median ist der Wert in der Mitte der sortierten Liste.' } : nahe(w.m, median(daten)) && median(daten) !== q2 ? { ok: false, hinweis: 'Erst sortieren!' } : { ok: false, hinweis: n % 2 ? `Bei ${n} Werten ist es der ${(n + 1) / 2}. Wert.` : `Bei ${n} Werten: Mittelwert aus dem ${n / 2}. und ${n / 2 + 1}. Wert.` }),
      tipps: [`Sortiert: \\(${sortiert.join(';\\ ')}\\)`, n % 2 ? `Der ${(n + 1) / 2}. Wert.` : `Mittelwert aus dem ${n / 2}. und ${n / 2 + 1}. Wert.`],
      loesung: `\\(\\tilde{x} = ${z(q2)}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\tilde{x} = ${z(q2)}\\)`,
    }),
    quartile: () => ({
      id: 'quartile', titel: 'Quartile',
      frage: 'Bestimme das untere und obere Quartil (Median der unteren bzw. oberen Hälfte).',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'q_1 =', vorschau: false }, { name: 'b', label: 'q_3 =', vorschau: false }] },
      pruefe: (w) => (nahe(w.a, q1) && nahe(w.b, q3) ? { ok: true } : nahe(w.a, q1) ? { ok: false, hinweis: '\\(q_1\\) stimmt, \\(q_3\\) noch nicht.' } : { ok: false, hinweis: n % 2 ? 'Bei ungerader Anzahl gehört der Median zu keiner Hälfte.' : 'Teile die sortierte Liste in zwei gleich große Hälften.' }),
      tipps: [`Untere Hälfte: \\(${sortiert.slice(0, Math.floor(n / 2)).join(';\\ ')}\\)`],
      loesung: `\\(q_1 = ${z(q1)},\\ q_3 = ${z(q3)}\\)`, loesungWert: true, zusammenfassung: () => `\\(q_1 = ${z(q1)},\\ q_3 = ${z(q3)}\\)`,
    }),
    streu: () => ({
      id: 'streu', titel: 'Spannweite und Quartilsabstand',
      frage: 'Berechne Spannweite und Quartilsabstand.',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'w =', vorschau: false }, { name: 'b', label: 'q_3 - q_1 =', vorschau: false }] },
      pruefe: (w) => (nahe(w.a, mx - mn) && nahe(w.b, q3 - q1) ? { ok: true } : !nahe(w.a, mx - mn) ? { ok: false, hinweis: 'Spannweite = Maximum − Minimum.' } : { ok: false, hinweis: 'Quartilsabstand = \\(q_3 - q_1\\).' }),
      tipps: ['\\(w = \\text{Max} - \\text{Min}\\), Quartilsabstand \\(= q_3 - q_1\\).'],
      loesung: `\\(w = ${mx - mn},\\ q_3 - q_1 = ${z(q3 - q1)}\\)`, loesungWert: true, zusammenfassung: () => `\\(w = ${mx - mn},\\ q_3 - q_1 = ${z(q3 - q1)}\\)`,
    }),
    mittel: () => ({
      id: 'mittel', titel: 'Arithmetisches Mittel',
      frage: 'Berechne den Mittelwert (auf zwei Nachkommastellen).',
      eingabe: { art: 'felder', felder: [{ name: 'm', label: '\\bar{x} \\approx', vorschau: false }] },
      pruefe: (w) => (nahe(w.m, mw) ? { ok: true } : nahe(w.m, q2) && Math.abs(q2 - mw) > 0.01 ? { ok: false, hinweis: 'Das ist der Median. Mittelwert: alle addieren, durch die Anzahl teilen.' } : { ok: false, hinweis: `Summe ${daten.reduce((s, v) => s + v, 0)} durch ${n} teilen.` }),
      tipps: ['\\(\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}\\)'],
      loesung: `\\(\\bar{x} = \\frac{${daten.reduce((s, v) => s + v, 0)}}{${n}} \\approx ${z(mw)}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\bar{x} \\approx ${z(mw)}\\)`,
    }),
  };
  const reihe = stufe === 'leicht' ? ['minmax', 'median', 'quartile'] : stufe === 'mittel' ? ['minmax', 'median', 'quartile', 'streu'] : ['minmax', 'median', 'quartile', 'streu', 'mittel'];

  // Boxplot über einer Zahlengeraden
  const L = Math.floor(sz.min / 5) * 5 - 2, R = Math.ceil(sz.max / 5) * 5 + 2;
  const sk = 20 / (R - L), X = (v) => (v - L) * sk;
  const bild = () => {
    const polygone = [{ punkte: [[X(L), 0], [X(R), 0]], farbe: '#475569', fuellen: false, breite: 1.5 }];
    const texte = [];
    const schritt = R - L > 30 ? 5 : R - L > 12 ? 2 : 1;
    for (let v = Math.ceil(L / schritt) * schritt; v <= R; v += schritt) { polygone.push({ punkte: [[X(v), -0.15], [X(v), 0.15]], farbe: '#475569', fuellen: false, breite: 1.2 }); texte.push({ x: X(v), y: -0.7, text: `${v}`, farbe: '#64748b', size: 11 }); }
    const punkte = sortiert.map((v, i) => ({ x: X(v), y: 0.5 + 0.35 * sortiert.slice(0, i).filter((q) => q === v).length, farbe: '#94a3b8', r: 3.5 }));
    if (gez.has('quartile')) {
      const y0 = 2, y1 = 4, ym = 3, f = FARBEN[0];
      polygone.push({ punkte: [[X(q1), y0], [X(q3), y0], [X(q3), y1], [X(q1), y1]], farbe: f, fuellen: true, breite: 2 });
      polygone.push({ punkte: [[X(q2), y0], [X(q2), y1]], farbe: FARBEN[1], fuellen: false, breite: 2.6 });
      polygone.push({ punkte: [[X(mn), ym], [X(q1), ym]], farbe: f, fuellen: false, breite: 2 });
      polygone.push({ punkte: [[X(q3), ym], [X(mx), ym]], farbe: f, fuellen: false, breite: 2 });
      polygone.push({ punkte: [[X(mn), y0 + 0.5], [X(mn), y1 - 0.5]], farbe: f, fuellen: false, breite: 2 });
      polygone.push({ punkte: [[X(mx), y0 + 0.5], [X(mx), y1 - 0.5]], farbe: f, fuellen: false, breite: 2 });
    }
    return { raster: false, funktionen: [], polygone, texte, punkte };
  };
  return {
    text: `${sz.text}:`, tex: Array.from({ length: Math.ceil(n / 6) }, (_, i) => daten.slice(i * 6, i * 6 + 6).join(';\\ ') + (i < Math.ceil(n / 6) - 1 ? ';' : '')),
    grafik: { ...bild(), mitte: { x: 10, y: 1.8 }, einheiten: { x: 23, y: 9 } }, werte: { daten, sortiert, q1, q2, q3, mn, mx, mw },
    nachSchritt: (sid) => { gez.add(sid); const b = bild(); return { polygone: b.polygone, texte: b.texte, punkte: b.punkte }; },
    naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}
