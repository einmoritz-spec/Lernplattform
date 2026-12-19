// Trainer: Wurzeln – Werte, teilweise Wurzelziehen, Rechenregeln, Nenner rational machen

import { zufall, wahl, mischen, zahlWert, dezTex, artZweig } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Wurzeln';
export const stufen = ['leicht', 'mittel', 'schwer'];

const QF = [2, 3, 5, 6, 7, 10, 11];

// Ergebnis der Form a·√b mit quadratfreiem b
function wurzelTeil({ tex, a, b, tipps, loesung }) {
  const soll = a * Math.sqrt(b);
  const ltx = `${a === 1 ? '' : a}\\sqrt{${b}}`;
  return {
    art: 'wurzel', tex, _wurzel: `${a === 1 ? '' : a}√${b}`, _wert: soll,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${tex} =`, breit: true }] },
    pruefe: (w) => {
      const e = w.v.replace(/\s/g, '').replace(/sqrt/g, '√').replace(/\*/g, '').replace(/·/g, '');
      const m = /^(\d*)√\(?(\d+)\)?$/.exec(e);
      const v = zahlWert(w.v.replace(/√\(?(\d+)\)?/g, 'sqrt($1)'));
      if (!Number.isFinite(v) || Math.abs(v - soll) > 1e-9) {
        if (Number.isFinite(v) && Math.abs(v - soll) < 0.006) return { ok: false, hinweis: `Bitte exakt mit Wurzel angeben, z. B. \\(${ltx}\\).` };
        return { ok: false, hinweis: tipps[0] };
      }
      if (!m) return { ok: false, hinweis: `Richtig – schreibe es in der Form \\(a\\sqrt{b}\\).` };
      const unter = +m[2];
      for (let q = 2; q * q <= unter; q++) if (unter % (q * q) === 0) return { ok: false, hinweis: `Unter der Wurzel steckt noch \\(${q * q}\\) – weiter teilweise Wurzel ziehen.` };
      return { ok: true };
    },
    tipps, loesung: `\\(${tex} = ${loesung || ltx}\\)`,
  };
}

const LEICHT = [
  () => { const n = zufall(4, 20); return zahlTeil({ tex: `\\sqrt{${n * n}}`, soll: n, tipps: [`Welche Zahl mal sich selbst ergibt \\(${n * n}\\)?`], loesung: `\\sqrt{${n * n}} = ${n}` }); },
  () => { const n = zufall(2, 6); return zahlTeil({ tex: `\\sqrt[3]{${n ** 3}}`, soll: n, tipps: ['Welche Zahl hoch 3 ergibt den Radikanden?'], loesung: `\\sqrt[3]{${n ** 3}} = ${n}` }); },
  () => { const z = zufall(1, 9), n = zufall(2, 9); return zahlTeil({ tex: `\\sqrt{\\frac{${z * z}}{${n * n}}}`, soll: z / n, tipps: ['Wurzel aus Zähler und Nenner einzeln.'], loesung: `\\frac{${z}}{${n}}` }); },
  () => { const n = zufall(2, 9); return zahlTeil({ tex: `\\sqrt{0{,}${String(n * n).padStart(2, '0')}}`, soll: n / 10, tipps: [`\\(0{,}${String(n * n).padStart(2, '0')} = \\frac{${n * n}}{100}\\)`], loesung: `0{,}${n}` }); },
  () => { const n = wahl([2, 3, 5, 7, 10, 20]); return zahlTeil({ tex: `\\sqrt{${n}}`, soll: Math.sqrt(n), runden: true, tipps: ['Taschenrechner, auf zwei Nachkommastellen runden.'], loesung: `\\sqrt{${n}} \\approx ${dezTex(Math.sqrt(n), 2)}` }); },
];

const MITTEL = [
  () => { const a = zufall(2, 6), b = wahl(QF); return wurzelTeil({ tex: `\\sqrt{${a * a * b}}`, a, b, tipps: [`Zerlege: \\(${a * a * b} = ${a * a} \\cdot ${b}\\).`] }); },
  () => { const b = wahl(QF), c = zufall(2, 5); return zahlTeil({ tex: `\\sqrt{${b}} \\cdot \\sqrt{${b * c * c}}`, soll: b * c, tipps: ['\\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}\\)'], loesung: `\\sqrt{${b * b * c * c}} = ${b * c}` }); },
  () => { const a = zufall(2, 5), b = wahl(QF); return zahlTeil({ tex: `\\frac{\\sqrt{${a * a * b}}}{\\sqrt{${b}}}`, soll: a, tipps: ['\\(\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}\\)'], loesung: `\\sqrt{${a * a}} = ${a}` }); },
  () => { const b = wahl(QF), p = zufall(2, 7), q = zufall(1, 6); return wurzelTeil({ tex: `${p}\\sqrt{${b}} + ${q}\\sqrt{${b}}`, a: p + q, b, tipps: ['Gleiche Wurzeln wie gleiche Variablen zusammenfassen.'] }); },
];

const SCHWER = [
  () => { const b = wahl([2, 3, 5, 6, 7]), k = zufall(1, 4); return wurzelTeil({ tex: `\\frac{${k * b}}{\\sqrt{${b}}}`, a: k, b, tipps: [`Mit \\(\\sqrt{${b}}\\) erweitern: Der Nenner wird \\(${b}\\).`], loesung: `\\frac{${k * b}\\sqrt{${b}}}{${b}} = ${k === 1 ? '' : k}\\sqrt{${b}}` }); },
  () => { const b = wahl(QF), x = zufall(2, 4), y = zufall(2, 5); return wurzelTeil({ tex: `\\sqrt{${x * x * b}} + \\sqrt{${y * y * b}}`, a: x + y, b, tipps: ['Erst jede Wurzel teilweise ziehen, dann zusammenfassen.'] }); },
  () => { const a = zufall(2, 6), b = zufall(2, 9); if (a * a === b) return SCHWER[2](); return zahlTeil({ tex: `(\\sqrt{${b}} + ${a})(\\sqrt{${b}} - ${a})`, soll: b - a * a, tipps: ['3. binomische Formel: \\((x + y)(x - y) = x^2 - y^2\\).'], loesung: `${b} - ${a * a} = ${b - a * a}` }); },
  () => { const b = wahl([2, 3, 5]), a = zufall(1, 4); const w = (a + Math.sqrt(b)) ** 2; return { ...zahlTeil({ tex: `(${a} + \\sqrt{${b}})^2`, soll: w, runden: true, tipps: ['1. binomische Formel, dann auf zwei Nachkommastellen runden.'], loesung: `${a * a + b} + ${2 * a}\\sqrt{${b}} \\approx ${dezTex(w, 2)}` }) }; },
];

function neueAufgabeStufe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  return teilAufgabe(stufe === 'leicht' ? 'Berechne die Wurzeln.' : 'Vereinfache. Wurzeln exakt als \\(a\\sqrt{b}\\) angeben (z. B. 3√2).', mischen(vorrat).slice(0, 4).map((g) => g()));
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'ziehen', titel: 'Wurzeln berechnen' },
  { id: 'vereinfachen', titel: 'Wurzeln vereinfachen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { ziehen: 'leicht', vereinfachen: 'mittel' }, stufe));
  return neueAufgabeStufe(stufe);
}
