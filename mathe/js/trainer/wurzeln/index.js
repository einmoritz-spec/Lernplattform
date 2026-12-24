// Trainer: Wurzeln – Werte, teilweise Wurzelziehen, Rechenregeln, Nenner rational machen

import { zufall, wahl, zahlWert } from '../gemeinsam.js';
import { zahlTeil } from '../potenzen/gemeinsam.js';
import { zahl as z, artAufgabe } from '../terme/helfer.js';

export const titel = 'Wurzeln';
export const stufen = ['leicht', 'mittel', 'schwer'];

const QF = [2, 3, 5, 6, 7, 10, 11];
const wt = (a, b) => `${a === 1 ? '' : a === -1 ? '-' : a}\\sqrt{${b}}`;

// Ergebnis der Form a·√b mit quadratfreiem b (a darf negativ sein)
function wurzelTeil({ tex, a, b, tipps, weg }) {
  const soll = a * Math.sqrt(b);
  return {
    art: 'wurzel', tex, _wurzel: `${a === 1 ? '' : a === -1 ? '-' : a}√${b}`, _wert: soll,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${tex} =`, breit: true }] },
    pruefe: (w) => {
      const e = w.v.replace(/\s/g, '').replace(/sqrt/g, '√').replace(/[*·⋅]/g, '').replace(/−/g, '-');
      const m = /^-?(\d*)√\(?(\d+)\)?$/.exec(e);
      const v = zahlWert(e.replace(/√\(?(\d+)\)?/g, 'sqrt($1)'));
      if (!Number.isFinite(v) || Math.abs(v - soll) > 1e-9) {
        if (Number.isFinite(v) && Math.abs(v - soll) < 0.006) return { ok: false, hinweis: 'Bitte exakt mit Wurzel angeben, nicht gerundet.' };
        return { ok: false, hinweis: tipps[0] };
      }
      if (!m) return { ok: false, hinweis: 'Der Wert stimmt. Schreibe ihn in der Form \\(a\\sqrt{b}\\).' };
      const unter = +m[2];
      for (let q = 2; q * q <= unter; q++) if (unter % (q * q) === 0) return { ok: false, hinweis: `Unter der Wurzel steckt noch \\(${q * q}\\). Ziehe weiter teilweise die Wurzel.` };
      return { ok: true };
    },
    tipps, loesung: `\\(${tex} = ${weg ? `${weg} = ` : ''}${wt(a, b)}\\)`,
  };
}
const t = (tex, soll, tipps, loesung, falsch = []) => zahlTeil({ tex, soll, tipps, loesung, falsch });

// ---------- Wurzeln berechnen ----------
const Z1 = [
  () => { const n = zufall(2, 12); return t(`\\sqrt{${n * n}}`, n, [`Welche Zahl mal sich selbst ergibt \\(${n * n}\\)?`], `${n}`, [{ wert: (n * n) / 2, hinweis: 'Wurzelziehen ist nicht halbieren.' }]); },
  () => { const n = zufall(2, 5); return t(`\\sqrt[3]{${n ** 3}}`, n, ['Welche Zahl hoch 3 ergibt die Zahl unter der Wurzel?'], `${n}`); },
  () => { const n = zufall(2, 9); return t(`\\sqrt{${n * n * 100}}`, n * 10, ['Zerlege in eine Quadratzahl mal 100.'], `\\sqrt{${n * n}} \\cdot \\sqrt{100} = ${n * 10}`); },
];
const Z2 = [
  () => { const n = zufall(11, 25); return t(`\\sqrt{${n * n}}`, n, ['Die Zahl liegt zwischen 10 und 30. Achte auf die Endziffer.'], `${n}`); },
  () => { const x = zufall(1, 9), n = zufall(2, 12); return t(`\\sqrt{\\frac{${x * x}}{${n * n}}}`, x / n, ['Wurzel aus Zähler und Nenner einzeln.'], `\\frac{${x}}{${n}}`); },
  () => { const n = zufall(2, 15); return t(`\\sqrt{${z((n * n) / 100)}}`, n / 10, ['Schreibe die Zahl als Bruch mit dem Nenner 100.'], `\\sqrt{\\frac{${n * n}}{100}} = ${z(n / 10)}`, [{ wert: n / 100, hinweis: 'Die Wurzel hat nur halb so viele Nachkommastellen.' }]); },
  () => { const n = wahl([2, 3, 5, 7, 10, 20, 30, 50]); return zahlTeil({ tex: `\\sqrt{${n}}`, frage: `Runde \\(\\sqrt{${n}}\\) auf zwei Nachkommastellen.`, soll: Math.sqrt(n), label: '\\approx', tol: 0.0051, tipps: ['Nimm den Taschenrechner und runde.'], loesung: `\\sqrt{${n}} \\approx ${z(Math.sqrt(n))}` }); },
];
const Z3 = [
  () => { const n = wahl([2, 3, 4, 5]); return t(`\\sqrt{\\sqrt{${n ** 4}}}`, n, ['Ziehe zuerst die innere Wurzel.'], `\\sqrt{${n * n}} = ${n}`); },
  () => { const a = zufall(2, 9), b = zufall(2, 9); return t(`\\sqrt{${a * a}} \\cdot \\sqrt{${b * b}} - \\sqrt{${(a + b) ** 2}}`, a * b - a - b, ['Jede Wurzel einzeln ausrechnen.', 'Dann Punkt vor Strich.'], `${a} \\cdot ${b} - ${a + b} = ${a * b - a - b}`); },
  () => { const n = zufall(20, 200), u = Math.floor(Math.sqrt(n)); if (u * u === n) return Z3[2](); return zahlTeil({ tex: 'u', frage: `\\(\\sqrt{${n}}\\) liegt zwischen zwei aufeinanderfolgenden ganzen Zahlen. Gib die kleinere an (ohne Taschenrechner).`, soll: u, tipps: ['Suche die nächste kleinere Quadratzahl.'], loesung: `u = ${u}, \\text{ denn } ${u * u} < ${n} < ${(u + 1) ** 2}` }); },
  () => { const x = zufall(3, 12), c = zufall(1, 30); const n = x * x - c; if (n <= 0) return Z3[3](); return zahlTeil({ tex: 'x', label: '=', frage: `Für welches \\(x\\) gilt \\(\\sqrt{x + ${c}} = ${x}\\)?`, soll: n, tipps: ['Was muss unter der Wurzel stehen?', `\\(x + ${c} = ${x}^2\\)`], loesung: `x + ${c} = ${x * x}, \\text{ also } x = ${n}` }); },
];

// ---------- Wurzeln vereinfachen ----------
const E1 = [
  () => { const b = wahl(QF), c = zufall(2, 5); return t(`\\sqrt{${b}} \\cdot \\sqrt{${b * c * c}}`, b * c, ['\\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}\\)'], `\\sqrt{${b * b * c * c}} = ${b * c}`); },
  () => { const a = zufall(2, 7), b = wahl(QF); return t(`\\frac{\\sqrt{${a * a * b}}}{\\sqrt{${b}}}`, a, ['\\(\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}\\)'], `\\sqrt{${a * a}} = ${a}`); },
  () => { const b = wahl(QF), p = zufall(2, 7), q = zufall(1, 6); return wurzelTeil({ tex: `${p}\\sqrt{${b}} + ${wt(q, b)}`, a: p + q, b, tipps: ['Gleiche Wurzeln fasst du zusammen wie gleiche Variablen.'] }); },
];
const E2 = [
  () => { const a = zufall(2, 6), b = wahl(QF); return wurzelTeil({ tex: `\\sqrt{${a * a * b}}`, a, b, tipps: ['Suche die größte Quadratzahl, die in der Zahl steckt.', `\\(${a * a * b} = ${a * a} \\cdot ${b}\\)`], weg: `\\sqrt{${a * a}} \\cdot \\sqrt{${b}}` }); },
  () => { const b = wahl(QF), p = zufall(2, 6), q = zufall(7, 11); return wurzelTeil({ tex: `${p}\\sqrt{${b}} - ${q}\\sqrt{${b}}`, a: p - q, b, tipps: ['Fasse die Vorfaktoren zusammen. Die Wurzel bleibt.'] }); },
  () => { const b = wahl([2, 3, 5]), a = zufall(2, 4), c = zufall(2, 3); return wurzelTeil({ tex: `\\sqrt{${a * a}} \\cdot \\sqrt{${c * c * b}}`, a: a * c, b, tipps: ['Ziehe zuerst, was glatt aufgeht.', 'Dann teilweise die Wurzel aus dem Rest.'], weg: `${a} \\cdot ${c}\\sqrt{${b}}` }); },
  () => { const b = wahl([2, 3, 5]), a = zufall(2, 5); return wurzelTeil({ tex: `\\sqrt{${a * b}} \\cdot \\sqrt{${a}}`, a, b, tipps: ['Fasse unter einer Wurzel zusammen.', `\\(\\sqrt{${a * a * b}}\\)`], weg: `\\sqrt{${a * a * b}}` }); },
];
const E3 = [
  () => { const b = wahl([2, 3, 5, 6, 7]), k = zufall(1, 5); return wurzelTeil({ tex: `\\frac{${k * b}}{\\sqrt{${b}}}`, a: k, b, tipps: [`Erweitere mit \\(\\sqrt{${b}}\\). Dann wird der Nenner rational.`], weg: `\\frac{${k * b}\\sqrt{${b}}}{${b}}` }); },
  () => { const b = wahl(QF), x = zufall(2, 5), y = x + zufall(1, 3), plus = wahl([true, false]); return wurzelTeil({ tex: `\\sqrt{${x * x * b}} ${plus ? '+' : '-'} \\sqrt{${y * y * b}}`, a: plus ? x + y : x - y, b, tipps: ['Ziehe zuerst bei jeder Wurzel teilweise die Wurzel.', 'Danach haben beide dieselbe Wurzel.'], weg: `${wt(x, b)} ${plus ? '+' : '-'} ${wt(y, b)}` }); },
  () => { const a = zufall(2, 6), b = wahl([2, 3, 5, 7, 10, 11, 13]); return t(`(\\sqrt{${b}} + ${a})(\\sqrt{${b}} - ${a})`, b - a * a, ['Nutze die 3. binomische Formel.'], `${b} - ${a * a} = ${b - a * a}`); },
  () => { const b = wahl([2, 3, 5]), a = zufall(1, 4), w = (a + Math.sqrt(b)) ** 2; return zahlTeil({ tex: `(${a} + \\sqrt{${b}})^2`, frage: `Multipliziere \\((${a} + \\sqrt{${b}})^2\\) aus und runde auf zwei Nachkommastellen.`, soll: w, label: '\\approx', tol: 0.0051, tipps: ['1. binomische Formel: Das mittlere Glied nicht vergessen.'], loesung: `(${a} + \\sqrt{${b}})^2 = ${a * a + b} + ${2 * a}\\sqrt{${b}} \\approx ${z(w)}`, falsch: [{ wert: a * a + b, hinweis: 'Das gemischte Glied \\(2ab\\) fehlt.' }] }); },
];

const POOLS = { ziehen: { leicht: Z1, mittel: Z2, schwer: Z3 }, vereinfachen: { leicht: E1, mittel: E2, schwer: E3 } };
const V = 'Vereinfache. Wurzeln exakt als \\(a\\sqrt{b}\\) angeben (z. B. 3√2).';
const TEXTE = { ziehen: 'Berechne die Wurzeln.', vereinfachen: V, alle: 'Berechne und vereinfache.' };

export const arten = [
  { id: 'ziehen', titel: 'Wurzeln berechnen' },
  { id: 'vereinfachen', titel: 'Wurzeln vereinfachen' },
];
export const neueAufgabe = (stufe, art) => artAufgabe(POOLS, TEXTE, stufe, art);
