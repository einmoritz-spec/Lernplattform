// Trainer: Mittlere und lokale Änderungsrate

import { Polynom } from '../../core/polynom.js';
import { Bruch } from '../../core/bruch.js';
const P = (l) => new Polynom(l.map((v) => Bruch.ausDezimal(v)));
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, zahlWert, dezTex, T } from '../gemeinsam.js';

export const titel = 'Änderungsraten';
export const stufen = ['leicht', 'mittel', 'schwer'];

const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.006 + Math.abs(s) * 1e-4; };
const k = (v) => (v < 0 ? `(${v})` : `${v}`);

export function neueAufgabe(stufe) {
  let p, x1, x2, x0, text, einheit = '', name = 'f', vName = 'x', sach = null;
  if (stufe === 'schwer') {
    const v0 = wahl([15, 20, 25]), h0 = wahl([0, 1, 2]);
    p = P([h0, v0, -5]); name = 'h'; vName = 't';
    x1 = 0; x2 = wahl([1, 2]); x0 = wahl([1, 2, 3]);
    sach = { v0, h0, tS: v0 / 10 };
    text = `Ein Ball wird senkrecht nach oben geworfen. Seine Höhe (in m) nach \\(t\\) Sekunden ist \\(h(t)\\).`;
    einheit = '\\tfrac{\\text{m}}{\\text{s}}';
  } else {
    p = stufe === 'leicht' ? P([zufall(-3, 3), zufall(-3, 3), nichtNull(-2, 2) / 2]) : P([zufall(-2, 2), zufall(-3, 3), 0, wahl([0.25, -0.25, 0.5, -0.5])]);
    x1 = zufall(-3, 0); x2 = x1 + zufall(2, 4); x0 = zufall(-2, 2);
    text = `Gegeben ist die Funktion \\(f\\).`;
  }
  const f = (x) => p.wert(x), d = p.ableitung();
  const ms = (f(x2) - f(x1)) / (x2 - x1), mt = d.wert(x0);
  const fertig = [], gez = new Set();
  const S = {
    werte: () => ({
      id: 'werte', titel: 'Funktionswerte',
      frage: `Berechne \\(${name}(${x1})\\) und \\(${name}(${x2})\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'a', label: `${name}(${x1}) =`, vorschau: false }, { name: 'b', label: `${name}(${x2}) =`, vorschau: false }] },
      pruefe: (w) => (nahe(w.a, f(x1)) && nahe(w.b, f(x2)) ? { ok: true } : { ok: false, hinweis: 'Einsetzen – Klammern um negative Zahlen.' }),
      tipps: ['Die Stellen in den Funktionsterm einsetzen.'],
      loesung: `\\(${name}(${x1}) = ${dezTex(f(x1), 3)},\\ ${name}(${x2}) = ${dezTex(f(x2), 3)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${name}(${x1}) = ${dezTex(f(x1), 3)},\\ ${name}(${x2}) = ${dezTex(f(x2), 3)}\\)`,
    }),
    ms: () => ({
      id: 'ms', titel: 'Mittlere Änderungsrate',
      frage: `Berechne die mittlere Änderungsrate im Intervall \\([${x1};\\ ${x2}]\\)${sach ? ' – die Durchschnittsgeschwindigkeit' : ''}.`,
      eingabe: { art: 'felder', felder: [{ name: 'm', label: 'm_s =', nach: einheit, vorschau: false }] },
      pruefe: (w) => (nahe(w.m, ms) ? { ok: true } : nahe(w.m, f(x2) - f(x1)) ? { ok: false, hinweis: 'Noch durch die Intervalllänge teilen.' } : nahe(w.m, -ms) ? { ok: false, hinweis: 'Reihenfolge: oben und unten jeweils rechts minus links.' } : { ok: false, hinweis: '\\(m_s = \\frac{f(b) - f(a)}{b - a}\\)' }),
      tipps: ['Differenzenquotient \\(\\frac{f(b) - f(a)}{b - a}\\) – Steigung der Sekante.'],
      loesung: `\\(m_s = \\frac{${dezTex(f(x2), 3)} - ${k(+f(x1).toFixed(3)).replace('.', '{,}')}}{${x2} - ${k(x1)}} ${Number.isInteger(+ms.toFixed(9)) ? '=' : '\\approx'} ${dezTex(ms, 3)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(m_s ${Number.isInteger(+ms.toFixed(9)) ? '=' : '\\approx'} ${dezTex(ms, 3)}\\)`,
    }),
    mt: () => ({
      id: 'mt', titel: 'Lokale Änderungsrate',
      frage: `Berechne die lokale Änderungsrate an der Stelle \\(${vName} = ${x0}\\)${sach ? ' – die Momentangeschwindigkeit' : ''}.`,
      eingabe: { art: 'felder', felder: [{ name: 'm', label: `${name}'(${x0}) =`, nach: einheit, vorschau: false }] },
      pruefe: (w) => (nahe(w.m, mt) ? { ok: true } : nahe(w.m, f(x0)) ? { ok: false, hinweis: 'Das ist der Funktionswert. Die lokale Änderungsrate ist die Ableitung an der Stelle.' } : { ok: false, hinweis: `Ableitung bilden: \\(${name}'(${vName}) = ${d.tex().replace(/x/g, vName)}\\), dann einsetzen.` }),
      tipps: [`\\(${name}'(${vName}) = ${d.tex().replace(/x/g, vName)}\\)`],
      loesung: `\\(${name}'(${x0}) = ${dezTex(mt, 3)}\\)`, loesungWert: true, zusammenfassung: () => `\\(${name}'(${x0}) = ${dezTex(mt, 3)}\\)`,
    }),
    hoch: () => ({
      id: 'hoch', titel: 'Höchster Punkt',
      frage: 'Wann erreicht der Ball seine größte Höhe? (Dort ist die Geschwindigkeit 0.)',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't =', nach: '\\text{ s}', vorschau: false }] },
      pruefe: (w) => (nahe(w.t, sach.tS) ? { ok: true } : { ok: false, hinweis: "\\(h'(t) = 0\\) setzen." }),
      tipps: ["\\(h'(t) = 0\\)"],
      loesung: `\\(${d.tex().replace(/x/g, 't')} = 0 \\Rightarrow t = ${dezTex(sach?.tS ?? 0, 2)}\\text{ s}\\)`, loesungWert: true, zusammenfassung: () => `\\(t = ${dezTex(sach?.tS ?? 0, 2)}\\text{ s}\\)`,
    }),
  };
  const reihe = stufe === 'leicht' ? ['werte', 'ms', 'mt'] : stufe === 'mittel' ? ['ms', 'mt'] : ['ms', 'mt', 'hoch'];
  const bild = () => ({
    funktionen: [
      { f: (x) => (sach && (x < 0 || x > 2 * sach.tS + 0.3) ? NaN : f(x)), farbe: FARBEN[0] },
      ...(gez.has('ms') ? [{ f: (x) => f(x1) + ms * (x - x1), farbe: FARBEN[1], breite: 2, gestrichelt: true }] : []),
      ...(gez.has('mt') ? [{ f: (x) => f(x0) + mt * (x - x0), farbe: FARBEN[2], breite: 2 }] : []),
    ],
    punkte: [{ x: x1, y: f(x1), farbe: FARBEN[1] }, { x: x2, y: f(x2), farbe: FARBEN[1] }, ...(gez.has('ms') ? [{ x: x0, y: f(x0), farbe: FARBEN[2] }] : [])],
  });
  const ys = [f(x1), f(x2), f(x0)], my = (Math.min(...ys) + Math.max(...ys)) / 2;
  return {
    text, tex: `${name}(${vName}) = ${p.tex().replace(/x/g, vName)}`,
    grafik: { ...bild(), mitte: { x: sach ? sach.tS : (x1 + x2) / 2, y: sach ? (sach.h0 + 5 * sach.tS ** 2) / 2 : my }, einheiten: sach ? { x: 2 * sach.tS + 2, y: sach.h0 + 5 * sach.tS ** 2 + 6 } : { x: 14, y: 14 } },
    werte: { p, x1, x2, x0, ms, mt, sach },
    nachSchritt: (sid) => { gez.add(sid); return bild(); },
    naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}

export { T };
