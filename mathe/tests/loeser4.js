// Löser Phase 4: trigonometrische Gleichungen, Ungleichungen, Parameter
import { einlesen, wertZahl } from '../js/core/symbolik.js';
import { loeseGleichung } from '../js/werkzeuge/loeser/gleichung.js';
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 12) console.log('✗', String(was).slice(0, 300)); } };
const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const nz = (lo, hi) => { let x = 0; while (!x) x = r(lo, hi); return x; };
const wahl = (l) => l[r(0, l.length - 1)];
const vz = (x) => (x < 0 ? `- ${-x}` : `+ ${x}`);

// Trigonometrie: alle Lösungen in [0, 2π) gegen dichte Abtastung prüfen
const WERTE = ['0', '1/2', '-1/2', 'sqrt(2)/2', '-sqrt(3)/2', '1', '-1', '0,3', '-0,7', '2'];
for (let i = 0; i < 400; i++) {
  const fn = wahl(['sin', 'cos', 'tan']), b = wahl([1, 1, 2, 3]), w = fn === 'tan' ? wahl(['1', '-1', 'sqrt(3)', '0', '2']) : wahl(WERTE);
  const grad = Math.random() < 0.3;
  const t = `${nz(1, 3)}${fn}(${b === 1 ? '' : b}x) = ${w.replace(/^/, '')}`;
  const tt = t.replace(/^(\d)/, '$1*');
  const baum = einlesen(tt);
  // rechte Seite mit dem Faktor multiplizieren: a·f(bx) = w  →  Lösungen von f(bx) = w/a
  let res;
  try { res = loeseGleichung(baum, { winkel: grad ? 'grad' : 'bogen' }); } catch (e) { pruef(false, `trig Fehler ${tt}: ${e.message}`); continue; }
  const ende = grad ? 360 : 2 * Math.PI;
  const f = (x) => wertZahl(baum.l, { x, __grad: grad }) - wertZahl(baum.r, { x, __grad: grad });
  const ref = [];
  const N = 20000;
  for (let k = 0; k < N; k++) {
    const a = (ende * k) / N, c = (ende * (k + 1)) / N, fa = f(a), fc = f(c);
    if (Math.abs(fa) < 1e-12) ref.push(a);
    else if (fa * fc < 0 && Math.abs(fa - fc) < 5) { let lo = a, hi = c; for (let j = 0; j < 60; j++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } ref.push((lo + hi) / 2); }
  }
  const ist = res.loesungen.map((l) => l.wert);
  pruef(ist.every((x) => Math.abs(f(x)) < 1e-7 && x >= -1e-9 && x < ende), `trig Lösung falsch ${tt} ${grad ? '°' : ''} → ${res.tex}`);
  pruef(ref.every((x) => ist.some((y) => Math.abs(x - y) < 1e-5)), `trig Lösung fehlt ${tt} ${grad ? '°' : ''} → ${res.tex} / Ref ${ref.map((x) => x.toFixed(4))}`);
}
// Ungleichungen: Punkte prüfen
function enthalten(tex, x) {
  // Intervall-TeX auswerten (nur für Tests)
  if (tex.includes('\\mathbb{R}') && !tex.includes('setminus')) return true;
  if (tex.includes('\\{\\,\\}')) return false;
  const teile = tex.split('\\cup');
  const zahl = (s) => { s = s.trim(); if (s === '-\\infty') return -Infinity; if (s === '\\infty') return Infinity; const m = /^(-?)\\frac\{(\d+)\}\{(\d+)\}$/.exec(s); if (m) return (m[1] ? -1 : 1) * m[2] / m[3]; return parseFloat(s.replace('{,}', '.')); };
  return teile.some((t) => {
    const pm = /\\\{([^}]*)\\\}/.exec(t);
    if (pm && !t.includes('\\left')) return Math.abs(zahl(pm[1]) - x) < 1e-9;
    const m = /\\left([\[\]])(.*);\\,(.*)\\right([\[\]])/.exec(t);
    if (!m) return false;
    const lo = zahl(m[2]), hi = zahl(m[3]);
    const okLo = m[1] === '[' ? x >= lo - 1e-9 : x > lo + 1e-9;
    const okHi = m[4] === ']' ? x <= hi + 1e-9 : x < hi - 1e-9;
    return okLo && okHi;
  });
}
const UG = [
  () => `${nz(-5, 5)}x ${vz(r(-9, 9))} ${wahl(['<', '>', '<=', '>='])} ${nz(-5, 5)}x ${vz(r(-9, 9))}`,
  () => { const a = r(-5, 5), b = r(-5, 5); return `(x ${vz(-a)})(x ${vz(-b)}) ${wahl(['<', '>', '<=', '>='])} 0`; },
  () => `x^2 ${vz(r(-9, 9))} ${wahl(['<', '>', '<=', '>='])} 0`,
  () => `(x ${vz(r(-5, 5))})/(x ${vz(r(-5, 5))}) ${wahl(['<', '>', '<=', '>='])} 0`,
  () => `|x ${vz(r(-5, 5))}| ${wahl(['<', '>', '<=', '>='])} ${r(1, 6)}`,
  () => `x^3 ${vz(-r(1, 9))}x ${wahl(['<', '>', '<=', '>='])} 0`,
];
for (let i = 0; i < 600; i++) {
  const t = wahl(UG)();
  let res;
  const baum = einlesen(t);
  try { res = loeseGleichung(baum); } catch (e) { pruef(false, `Ungleichung Fehler ${t}: ${e.message}`); continue; }
  const tex = res.tex.replace(/^.*\\qquad /, '');
  const rel = baum.rel;
  for (const x of [-9.5, -6.25, -3.1, -1.7, -0.6, 0.3, 1.45, 2.7, 4.2, 6.6, 8.9, ...Array.from({ length: 13 }, (_, k) => k - 6)]) {
    let d; try { d = wertZahl(baum.l, { x }) - wertZahl(baum.r, { x }); } catch { d = NaN; }
    const soll = Number.isFinite(d) && (rel === '<' ? d < -1e-12 : rel === '>' ? d > 1e-12 : rel === '≤' ? d <= 1e-12 : d >= -1e-12);
    const drin = res.intervalle.some((iv) => (iv.punkt ? Math.abs(iv.lo - x) < 1e-9 : (iv.loIn ? x >= iv.lo - 1e-9 : x > iv.lo + 1e-9) && (iv.hiIn ? x <= iv.hi + 1e-9 : x < iv.hi - 1e-9)));
    pruef(drin === soll, `Ungleichung ${t} bei x=${x}: ${tex}`);
  }
}
// Parameter: Fallunterscheidung vorhanden, Formel korrekt
for (let i = 0; i < 100; i++) {
  const b = nz(-6, 6), c = nz(-6, 6);
  const t = `x^2 ${vz(b)}x ${vz(c)}a = 0`;
  const res = loeseGleichung(einlesen(t), { nach: 'x' });
  pruef(res.parameter && res.schritte.some((s) => s.titel === 'Fallunterscheidung'), `Parameter ${t}`);
}
console.log(`Löser Phase 4: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;
