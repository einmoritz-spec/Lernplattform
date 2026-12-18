// Fehler erkennen: Während ein Schritt eine Antwort prüft, merken sich gleichwertig() und gleicheZahl()
// den ersten Vergleich (Eingabe ↔ Lösung). Ist die Antwort falsch, sagt diagnose(), was typischerweise schiefging:
// Vorzeichen, Faktor, Zehnerpotenz (Komma, Einheit, Prozent), Kehrwert, konstanter Summand, Rundung, fehlende Variable.
// Die Aussagen sind symmetrisch, die Reihenfolge der Vergleichspartner spielt also keine Rolle.

import { auswerten } from './ausdruck.js';

let aufnahme = null;
export const beginne = () => { aufnahme = []; };
export function merke(v) { if (aufnahme && aufnahme.length < 1) aufnahme.push(v); }
export function ende() { const a = aufnahme; aufnahme = null; return a?.length ? diagnose(a[0]) : null; }

const nah = (a, b, rel = 1e-6) => Math.abs(a - b) <= rel * Math.max(1, Math.abs(a), Math.abs(b));
const konstant = (l, rel = 1e-6) => l.every((v) => nah(v, l[0], rel));
const ZEHN = { 1: 'Faktor 10', 2: 'Faktor 100', 3: 'Faktor 1000' };

function zehnerpotenz(k) {
  if (!(k > 0)) return 0;
  const n = Math.round(Math.log10(k));
  return n !== 0 && Math.abs(n) <= 3 && nah(k, 10 ** n, 1e-6) ? n : 0;
}

function zahl(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b) || nah(a, b, 1e-9)) return null;
  if (b !== 0 && nah(a, -b)) return 'Das Vorzeichen stimmt nicht.';
  if (a !== 0 && b !== 0) {
    const n = zehnerpotenz(a / b);
    if (n) return `Du liegst um den ${ZEHN[Math.abs(n)]} daneben – prüfe das Komma${Math.abs(n) === 2 ? ' (Prozent und Dezimalzahl verwechselt?)' : ' oder die Einheit'}.`;
    if (nah(a * b, 1) && !nah(Math.abs(a), 1)) return 'Das ist der Kehrwert – Zähler und Nenner sind vertauscht.';
    if (nah(a / b, 2) || nah(b / a, 2)) return 'Du liegst genau um den Faktor 2 daneben.';
  }
  if (b !== 0 && Math.abs(a - b) <= 0.02 * Math.abs(b)) return 'Ganz knapp daneben – vermutlich gerundet. Rechne mit genaueren Zwischenwerten und runde erst am Ende.';
  return null;
}

// a, b: Rechenbäume oder Funktionen (werte) => Zahl; stellen: optional feste x-Werte (Definitionsbereich der Aufgabe)
function term({ a, b, vars, xs: stellen }) {
  const wert = (t, w) => (typeof t === 'function' ? t(w) : auswerten(t, w));
  const xs = [], ys = [];
  for (let i = 0; i < 30 && xs.length < 8; i++) {
    const werte = {};
    if (stellen?.length) { if (i >= stellen.length) break; werte[vars[0]] = stellen[Math.floor((i * stellen.length) / 8) % stellen.length]; }
    else for (const v of vars) werte[v] = (i % 2 ? 1 : -1) * (0.7 + i * 0.53) + 0.11 * vars.indexOf(v);
    let x, y;
    try { x = wert(a, werte); y = wert(b, werte); } catch { continue; }
    if (Number.isFinite(x) && Number.isFinite(y)) { xs.push(x); ys.push(y); }
  }
  if (xs.length < 5 || xs.every((x, i) => nah(x, ys[i], 1e-7))) return null;
  const ohneVar = konstant(xs), sollVar = !konstant(ys);
  if (ohneVar && sollVar) return `In deinem Ergebnis fehlt ${vars.length === 1 ? `das \\(${vars[0]}\\)` : 'die Variable'}.`;
  if (!ohneVar && !sollVar) return `Das Ergebnis ist eine Zahl – in deinem steht noch ${vars.length === 1 ? `\\(${vars[0]}\\)` : 'eine Variable'}.`;
  if (ys.every((y) => Math.abs(y) > 1e-9)) {
    const q = xs.map((x, i) => x / ys[i]);
    if (konstant(q)) {
      if (nah(q[0], -1)) return 'Fast: Nur das Vorzeichen stimmt nicht.';
      const n = zehnerpotenz(Math.abs(q[0]));
      if (n) return `Fast: Du liegst um den ${ZEHN[Math.abs(n)]} daneben – prüfe das Komma.`;
      return 'Fast: Bis auf einen Faktor stimmt es – prüfe die Zahl vor dem Term.';
    }
    if (konstant(xs.map((x, i) => x * ys[i]))) return 'Das ist der Kehrwert – Zähler und Nenner sind vertauscht.';
  }
  if (konstant(xs.map((x, i) => x - ys[i]))) return 'Fast: Bis auf einen Summanden (eine Zahl) stimmt es.';
  return null;
}

export function diagnose(v) {
  let d = null;
  try { d = v.art === 'zahl' ? zahl(v.a, v.b) : term(v); } catch { return null; }
  if (d && v.wo) d = `Bei \\(${String(v.wo).replace(/\s*=\s*$/, '')}\\): ${d.charAt(0).toLowerCase()}${d.slice(1)}`;
  return d;
}
