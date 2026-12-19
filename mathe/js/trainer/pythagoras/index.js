// Trainer: Satz des Pythagoras

import { wahl, zufall, zahlWert, dezTex, artZweig } from '../gemeinsam.js';
import { bild } from '../trigonometrie/index.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Pythagoras';
export const stufen = ['leicht', 'mittel', 'schwer'];

const r1 = (v) => Math.round(v * 10) / 10;
const d = (v) => String(v).replace('.', '{,}');
const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.011 + Math.abs(s) * 1e-4; };
const TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]];

const GLEICHUNGEN = (ges) => [
  { id: 'c', text: '\\(c^2 = a^2 + b^2\\)' },
  { id: 'a', text: '\\(a^2 = c^2 - b^2\\)' },
  { id: 'b', text: '\\(b^2 = c^2 - a^2\\)' },
  { id: 'x', text: `\\(${ges}^2 = a^2 - b^2\\)` },
];

function neueAufgabeStufe(stufe) {
  if (stufe === 'schwer') return sachaufgaben();
  // Dreieck mit rechtem Winkel bei C: Hypotenuse c
  const ganz = Math.random() < 0.5;
  let a, b, c;
  if (ganz) { [a, b, c] = wahl(TRIPEL); if (Math.random() < 0.5) [a, b] = [b, a]; }
  else { a = r1(zufall(20, 90) / 10); b = r1(zufall(20, 90) / 10); c = Math.hypot(a, b); }
  const ges = stufe === 'leicht' ? 'c' : wahl(['a', 'b']);
  if (stufe === 'mittel' && !ganz) c = r1(c);
  const D = { a, b, c, gamma: 90 };
  if (ges !== 'c') D[ges] = Math.sqrt(c * c - D[ges === 'a' ? 'b' : 'a'] ** 2);
  const al = (Math.atan2(D.a, D.b) * 180) / Math.PI;
  Object.assign(D, { alpha: al, beta: 90 - al });
  const bekannt = ['a', 'b', 'c'].filter((k) => k !== ges);
  const fertig = [], gez = new Set();
  const S = {
    gl: () => ({
      id: 'gl', titel: 'Passende Gleichung',
      frage: `Gesucht ist \\(${ges}\\). Welche Gleichung brauchst du? (Der rechte Winkel liegt bei \\(C\\).)`,
      eingabe: { art: 'auswahl', optionen: GLEICHUNGEN(ges).slice(0, 3) },
      pruefe: (w) => (w === ges ? { ok: true, wert: w } : { ok: false, hinweis: 'Die Hypotenuse \\(c\\) liegt gegenüber dem rechten Winkel – sie ist die längste Seite.' }),
      tipps: ['\\(a^2 + b^2 = c^2\\), dabei ist \\(c\\) die Hypotenuse.'],
      loesung: GLEICHUNGEN(ges).find((g) => g.id === ges).text, loesungWert: ges, zusammenfassung: () => GLEICHUNGEN(ges).find((g) => g.id === ges).text,
    }),
    wert: () => ({
      id: 'wert', titel: `Seite ${ges}`,
      frage: `Berechne \\(${ges}\\)${ganz ? '' : ' (auf zwei Nachkommastellen)'}.`,
      eingabe: { art: 'felder', felder: [{ name: 'x', label: `${ges} ${ganz ? '=' : '\\approx'}`, nach: '\\text{ cm}', vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.x, D[ges])) return { ok: true };
        if (nahe(w.x, D[ges] ** 2)) return { ok: false, hinweis: 'Noch die Wurzel ziehen.' };
        if (ges !== 'c' && nahe(w.x, Math.hypot(c, D[ges === 'a' ? 'b' : 'a']))) return { ok: false, hinweis: 'Gesucht ist eine Kathete – subtrahieren, nicht addieren.' };
        if (nahe(w.x, D.a + D.b) || nahe(w.x, Math.abs(c - D[bekannt[0]]))) return { ok: false, hinweis: 'Erst quadrieren, dann addieren bzw. subtrahieren, dann die Wurzel.' };
        return { ok: false, hinweis: 'Quadrieren, rechnen, Wurzel ziehen.' };
      },
      tipps: [`\\(${ges} = \\sqrt{${ges === 'c' ? `${d(a)}^2 + ${d(b)}^2` : `${d(c)}^2 - ${d(D[ges === 'a' ? 'b' : 'a'])}^2`}}\\)`],
      loesung: `\\(${ges} = \\sqrt{${ges === 'c' ? `${d(a)}^2 + ${d(b)}^2` : `${d(c)}^2 - ${d(D[ges === 'a' ? 'b' : 'a'])}^2`}} ${ganz ? '=' : '\\approx'} ${dezTex(D[ges], 2)}\\text{ cm}\\)`,
      loesungWert: true, zusammenfassung: () => `\\(${ges} ${ganz ? '=' : '\\approx'} ${dezTex(D[ges], 2)}\\text{ cm}\\)`,
    }),
  };
  const B = (g) => bild(D, [...bekannt, ...(g.has('wert') ? [ges] : [])], g.has('wert') ? [] : [ges], true);
  return {
    text: 'Im Dreieck \\(ABC\\) ist \\(\\gamma = 90^\\circ\\).', tex: bekannt.map((k) => `${k} = ${d(D[k])}\\,\\text{cm}`),
    grafik: B(gez), werte: { D, ges },
    nachSchritt: (sid) => { gez.add(sid); const b = B(gez); return { polygone: b.polygone, texte: b.texte, boegen: b.boegen }; },
    naechster() { const id = ['gl', 'wert'].find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}

function sachaufgaben() {
  const teile = [];
  { const l = wahl([4, 5, 6, 8]), a = r1(l * wahl([0.25, 0.3])); const h = Math.sqrt(l * l - a * a); teile.push(zahlTeil({ titel: 'Leiter', frage: `Eine ${l} m lange Leiter lehnt an einer Wand. Ihr Fuß steht ${String(a).replace('.', ',')} m von der Wand entfernt. Wie hoch reicht sie?`, tex: 'h', einheit: '\\text{ m}', soll: h, runden: true, tipps: ['Die Leiter ist die Hypotenuse.', `\\(h = \\sqrt{${l}^2 - ${d(a)}^2}\\)`], loesung: `h = \\sqrt{${l}^2 - ${d(a)}^2} \\approx ${dezTex(h, 2)}\\text{ m}`, falsch: [{ wert: Math.hypot(l, a), hinweis: 'Die Leiter ist die längste Seite – subtrahieren.' }] })); }
  { const zoll = wahl([24, 27, 32, 55]); const b = zoll * 16 / Math.hypot(16, 9) * 2.54, hh = zoll * 9 / Math.hypot(16, 9) * 2.54; const bb = r1(b), hh1 = r1(hh); const dd = Math.hypot(bb, hh1); teile.push(zahlTeil({ titel: 'Bildschirm', frage: `Ein Bildschirm ist ${String(bb).replace('.', ',')} cm breit und ${String(hh1).replace('.', ',')} cm hoch. Wie lang ist seine Diagonale?`, tex: 'd', einheit: '\\text{ cm}', soll: dd, runden: true, tipps: ['Die Diagonale ist die Hypotenuse.'], loesung: `d = \\sqrt{${d(bb)}^2 + ${d(hh1)}^2} \\approx ${dezTex(dd, 2)}\\text{ cm}` })); }
  { const a = zufall(3, 8), b = zufall(2, 6), c = zufall(2, 6); const dd = Math.sqrt(a * a + b * b + c * c); teile.push(zahlTeil({ titel: 'Raumdiagonale', frage: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie lang ist die Raumdiagonale?`, tex: 'd', einheit: '\\text{ cm}', soll: dd, runden: true, tipps: ['Erst die Diagonale der Grundfläche, dann mit der Höhe noch einmal Pythagoras.', '\\(d = \\sqrt{a^2 + b^2 + c^2}\\)'], loesung: `d = \\sqrt{${a}^2 + ${b}^2 + ${c}^2} \\approx ${dezTex(dd, 2)}\\text{ cm}`, falsch: [{ wert: Math.hypot(a, b), hinweis: 'Das ist nur die Diagonale der Grundfläche.' }] })); }
  { const s = wahl([4, 6, 8, 10]); const h = (s * Math.sqrt(3)) / 2; teile.push(zahlTeil({ titel: 'Gleichseitiges Dreieck', frage: `Wie hoch ist ein gleichseitiges Dreieck mit der Seitenlänge ${s} cm?`, tex: 'h', einheit: '\\text{ cm}', soll: h, runden: true, tipps: ['Die Höhe teilt das Dreieck in zwei rechtwinklige Dreiecke mit Hypotenuse \\(s\\) und Kathete \\(\\frac{s}{2}\\).'], loesung: `h = \\sqrt{${s}^2 - ${s / 2}^2} \\approx ${dezTex(h, 2)}\\text{ cm}` })); }
  return teilAufgabe('Sachaufgaben zum Satz des Pythagoras (Ergebnisse auf zwei Nachkommastellen).', teile);
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'seite', titel: 'Seite berechnen' },
  { id: 'sach', titel: 'Sachaufgaben' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { seite: 'mittel', sach: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
