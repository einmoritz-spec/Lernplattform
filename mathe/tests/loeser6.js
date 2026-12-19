// Löser Phase 6: Exponential-, Wurzel- und Potenzgleichungen ohne Näherung, mit richtigen Lösungen
import { einlesen, wertZahl, setzeDezimal } from '../js/core/symbolik.js';
import { loese } from '../js/werkzeuge/loeser/index.js';
globalThis.window ||= {};
window.katex ||= { renderToString: (t) => t };
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 15) console.log('✗', was); } };
const loeseT = (e) => loese({ eingabe: e, grund: 'R', methodeG: 'passend', methodeT: 'vereinfachen', winkel: 'bogen', bereich: 'intervall' });

// [Gleichung, erwartete Lösungen, erwarteter Typ (Teilstring)]
const FAELLE = [
  ['2^(x+1)+2^x=24', [3], 'Exponential'], ['3^(x+1)-3^x=18', [2], 'Exponential'], ['2^(x+3)-2^x=56', [3], 'Exponential'],
  ['4^x+2^(x+1)=8', [1], 'Exponential'], ['e^x-2e^(-x)=1', [Math.log(2)], 'Exponential'], ['x^2*e^x-4e^x=0', [-2, 2], 'Exponential'],
  ['2^x*3^x=36', [2], 'Exponential'], ['3*2^x=5*3^x', [Math.log(5 / 3) / Math.log(2 / 3)], 'Exponential'], ['e^(x^2)=e^4', [-2, 2], 'Exponential'],
  ['2^x=sqrt(2)', [0.5], 'Exponential'], ['2^sqrt(x)=8', [9], 'Exponential'], ['5*e^(-0.2x)=2', [5 * Math.log(2.5)], 'Exponential'],
  ['2^(2x)=4^(x+1)', [], 'Exponential'], ['9^x-10*3^x+9=0', [0, 2], 'Exponential'], ['e^(2x)=e^x+6', [Math.log(3)], 'Exponential'],
  ['2^(x+1)=2^(3x-5)', [3], 'Exponential'], ['100*1.05^x=200', [Math.log(2) / Math.log(1.05)], 'Exponential'], ['2^x=-4', [], 'Exponential'],
  ['sqrt(x+7)-sqrt(x)=1', [9], 'Wurzel'], ['sqrt(x+3)+sqrt(x)=3', [1], 'Wurzel'], ['sqrt(3x+1)-sqrt(x-1)=2', [1, 5], 'Wurzel'],
  ['sqrt(x)*sqrt(x+5)=6', [4], 'Wurzel'], ['sqrt(x)/2=3', [36], 'Wurzel'], ['1/sqrt(x)=2', [0.25], 'Wurzel'], ['sqrt(x)^3=8', [4], 'Wurzel'],
  ['(sqrt(x))^2=9', [9], 'Wurzel'], ['sqrt(2^x)=4', [4], 'Wurzel'], ['root(3,x)=2', [8], 'Wurzel'], ['root(3,x+1)=-2', [], 'Wurzel'],
  ['x^(1/2)=4', [16], 'Wurzel'], ['x^(3/2)=8', [4], 'Potenz'], ['2x^(1/3)=6', [27], 'Potenz'], ['x^(2/3)=4', [8], 'Potenz'], ['x^(-1)=4', [0.25], 'Bruch'],
  ['sqrt(x+5)=x-1', [4], 'Wurzel'], ['x-5sqrt(x)+6=0', [4, 9], 'Wurzel'], ['sqrt(x)=-2', [], 'Wurzel'], ['log(2,x)=3', [8], 'Logarithmus'],
  ['x^(-1/2)=2', [0.25], 'Potenz'], ['sqrt(x-1)=sqrt(2x-6)', [5], 'Wurzel'],
];
for (const [e, soll, typ] of FAELLE) {
  setzeDezimal(/\d[.,]\d/.test(e));
  try {
    const r = loeseT(e);
    const ist = (r.loesungen || []).map((l) => l.wert).sort((a, b) => a - b);
    const ok = ist.length === soll.length && ist.every((x, i) => Math.abs(x - soll[i]) < 1e-6);
    pruef(ok, `${e}: ${ist.join('; ')} statt ${soll.join('; ')}`);
    pruef(r.typ.includes(typ), `${e}: Typ ${r.typ} statt ${typ}`);
  } catch (x) { pruef(false, `${e}: ${x.message}`); }
}

// Zufallsgleichungen mit bekannter Lösung: Lösung wird gefunden, keine falsche Lösung, keine Näherung
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const BAU = [
  () => { const b = R(2, 5), k = R(1, 4), x = R(-2, 4), c = R(-3, 3), m = x + c; return [`${k}*${b}^(x${c >= 0 ? '+' : ''}${c})=${m >= 0 ? k * b ** m : `${k}/${b ** -m}`}`, x]; },
  () => { const b = R(2, 3), x = R(0, 3), a = R(1, 3); return [`${b}^(x+${a})+${b}^x=${(b ** a + 1) * b ** x}`, x]; },
  () => { const b = R(2, 3), x = R(1, 3), a = R(1, 3); return [`${b}^(x+${a})-${b}^x=${(b ** a - 1) * b ** x}`, x]; },
  () => { const b = R(2, 3), p = R(1, 3), q = p + R(1, 2); return [`${b}^(2x)-${b ** p + b ** q}*${b}^x+${b ** (p + q)}=0`, p]; },
  () => { const x = R(0, 12), a = R(-3, 6); return x + a >= 0 ? [`sqrt(x${a >= 0 ? '+' : ''}${a})=sqrt(${x + a})`, x] : null; },
  () => { const w = R(1, 6), a = R(-3, 3); const x = w * w - a; return [`sqrt(x${a >= 0 ? '+' : ''}${a})=x${-x + w >= 0 ? '+' : ''}${-x + w}`, x]; },
  () => { const x = R(0, 10) ** 2, a = R(1, 4) ** 2 - x; const s1 = Math.sqrt(x + a), s2 = Math.sqrt(x); return Number.isInteger(s1) && a > 0 ? [`sqrt(x+${a})-sqrt(x)=${s1 - s2}`, x] : null; },
  () => { const q = R(3, 4), x = R(0, 3) ** q; return [`root(${q},x)=${Math.round(x ** (1 / q))}`, x]; },
  () => { const p = R(1, 4), q = R(2, 3), w = R(1, 3); if (p === q) return null; const x = w ** q; return [`x^(${p}/${q})=${w ** p}`, x]; },
];
for (let i = 0; i < 800; i++) {
  const b = BAU[R(0, BAU.length - 1)]();
  if (!b) continue;
  const [e, x] = b;
  setzeDezimal(false);
  let r;
  try { r = loeseT(e); } catch (err) { pruef(false, `${e}: ${err.message}`); continue; }
  const L = r.loesungen || [];
  pruef(L.some((l) => Math.abs(l.wert - x) < 1e-6), `${e}: ${x} fehlt (${L.map((l) => l.wert).join('; ')})`);
  pruef(!/Näherung/.test(r.typ), `${e}: nur Näherung`);
  const k = einlesen(e);
  for (const l of L) { const a = wertZahl(k.l, { x: l.wert }), c = wertZahl(k.r, { x: l.wert }); pruef(Math.abs(a - c) < 1e-6 * Math.max(1, Math.abs(a)), `${e}: falsche Lösung ${l.wert}`); }
}
console.log(fehler ? `Löser Phase 6: ${fehler} Fehler von ${n}` : `Löser Phase 6: ${n} Prüfungen ✓`);
if (fehler) process.exitCode = 1;
