// Löser Phase 3: Wurzel-, Betrags-, Exponential-, Logarithmusgleichungen
import { einlesen, wertZahl } from '../js/core/symbolik.js';
import { loeseGleichung } from '../js/werkzeuge/loeser/gleichung.js';
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 12) console.log('✗', String(was).slice(0, 300)); } };
const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const nz = (lo, hi) => { let x = 0; while (!x) x = r(lo, hi); return x; };
const wahl = (l) => l[r(0, l.length - 1)];
const vz = (x) => (x < 0 ? `- ${-x}` : `+ ${x}`);

// numerische Referenz: Vorzeichenwechsel von L − R (wo beide Seiten definiert sind)
function referenz(b) {
  const f = (x) => wertZahl(b.l, { x }) - wertZahl(b.r, { x });
  const nst = [];
  const N = 5000, a = -60, e = 60;
  let px = a, py = f(a);
  for (let i = 1; i <= N; i++) {
    const x = a + ((e - a) * i) / N, y = f(x);
    if (Number.isFinite(py) && Number.isFinite(y)) {
      if (y === 0 && py !== 0 && f(x + (e - a) / N) !== 0) nst.push(x);
      else if (py * y < 0) {
        let lo = px, hi = x, fl = py;
        for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2, fm = f(m); if (!Number.isFinite(fm)) break; if (fl * fm <= 0) hi = m; else { lo = m; fl = fm; } }
        const m = (lo + hi) / 2;
        if (Math.abs(f(m)) < 1e-6) nst.push(m);
      }
    }
    px = x; py = y;
  }
  return nst.filter((x, i) => i === 0 || Math.abs(x - nst[i - 1]) > 1e-6);
}
const gleich = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-5);

const ERZ = {
  wurzel: () => wahl([
    `sqrt(${nz(1, 4)}x ${vz(r(-8, 12))}) = ${wahl(['', '-'])}${nz(1, 3)}x ${vz(r(-6, 6))}`,
    `sqrt(x ${vz(r(-5, 10))}) ${vz(r(-6, 6))} = x`,
    `${nz(1, 3)}sqrt(x) = x ${vz(r(-8, 4))}`,
    `sqrt(x^2 ${vz(r(-9, 9))}) = ${r(1, 6)}`,
    `sqrt(x + ${r(3, 12)}) = sqrt(x) + ${r(1, 3)}`,
  ]),
  betrag: () => wahl([
    `|${nz(-3, 3)}x ${vz(r(-8, 8))}| = ${r(1, 9)}`,
    `${nz(1, 3)}|x ${vz(r(-5, 5))}| ${vz(r(-4, 4))} = ${r(1, 12)}`,
    `|${nz(-3, 3)}x ${vz(r(-6, 6))}| = ${nz(-2, 2)}x ${vz(r(-6, 6))}`,
    `|x ${vz(r(-5, 5))}| = |${nz(-3, 3)}x ${vz(r(-5, 5))}|`,
    `|x^2 ${vz(-r(1, 9))}| = ${r(1, 9)}`,
  ]),
  exp: () => wahl([
    `${wahl([2, 3, 5, 10])}^(${nz(-3, 3)}x ${vz(r(-4, 4))}) = ${wahl([1, 2, 4, 8, 9, 25, 27, 100, 1000, 7, 0.5])}`,
    `${nz(1, 4)} * ${wahl([2, 3])}^x ${vz(r(-6, 6))} = ${r(-3, 50)}`,
    `e^(${nz(-3, 3)}x) = ${r(1, 20)}`,
    `${wahl([2, 4, 8])}^x = ${wahl([2, 4, 8, 16])}^(x ${vz(r(-3, 3))})`,
    `${wahl([2, 3])}^(x ${vz(r(-2, 2))}) = ${wahl([5, 7])}^x`,
    () => { const a = r(1, 6), b = r(1, 6); return `e^(2x) ${vz(-(a + b))}e^x + ${a * b} = 0`; },
    () => { const a = r(1, 8), b = r(-8, -1); return `4^x ${vz(-(a + b))} * 2^x ${vz(a * b)} = 0`; },
    `(x ${vz(r(-6, 6))})(x ${vz(r(-6, 6))})e^(${nz(-2, 2)}x) = 0`,
  ]),
  log: () => wahl([
    `log_${wahl([2, 3, 5])}(${nz(-3, 3)}x ${vz(r(-8, 8))}) = ${r(-2, 4)}`,
    `ln(${nz(1, 3)}x ${vz(r(-5, 5))}) = ${r(-2, 3)}`,
    `lg(x ${vz(r(-5, 5))}) = ${r(0, 3)}`,
    `ln(x) + ln(x ${vz(r(-4, 4))}) = ln(${r(2, 30)})`,
    `log_2(x) + log_2(x ${vz(r(-6, 6))}) = ${r(1, 6)}`,
    `${r(2, 3)}ln(x) = ln(${wahl([4, 9, 16, 25, 8, 27])})`,
    `lg(x ${vz(r(1, 5))}) - lg(x) = 1`,
  ]),
  naeh: () => wahl([`2^x = x + ${r(2, 5)}`, `e^x = ${r(2, 6)} - x`, `ln(x) = x - ${r(2, 4)}`]),
};
for (const [art, erz] of Object.entries(ERZ)) {
  for (let i = 0; i < (art === 'naeh' ? 12 : 90); i++) {
    let t = erz(); if (typeof t === 'function') t = t();
    let b, res;
    try { b = einlesen(t); res = loeseGleichung(b); } catch (e) { pruef(false, `${art} Fehler ${t}: ${e.message}`); continue; }
    if (res.art === 'unendlich') { pruef(art === 'betrag' || art === 'exp', `${art}: unendlich ${t}`); continue; }
    const ist = res.loesungen.map((l) => l.wert).sort((a, c) => a - c);
    // jede Lösung erfüllt die Gleichung
    pruef(ist.every((x) => { const l = wertZahl(b.l, { x }), rr = wertZahl(b.r, { x }); return Math.abs(l - rr) < 1e-6 * Math.max(1, Math.abs(l)); }), `${art}: Lösung stimmt nicht ${t} → ${res.tex}`);
    const ref = referenz(b);
    // Berührlösungen (ohne Vorzeichenwechsel) findet die Referenz nicht – nur prüfen, dass alle Referenzlösungen dabei sind
    pruef(ref.every((x) => ist.some((y) => Math.abs(x - y) < 1e-5)), `${art}: Lösung fehlt ${t} → ${res.tex} / Ref ${ref.map((x) => x.toFixed(4))}`);
    pruef(art === 'naeh' || res.typ !== 'naeherung', `${art}: nur genähert ${t}`);
    pruef(res.schritte.length >= 2 && res.schritte.every((s) => s.titel), `${art}: Schritte ${t}`);
  }
}
for (const [t, soll] of [['|x - 5| = |5 - x|', '\\mathbb{R}'], ['|x| = x', '\\left[0'], ['|x - 2| = 2 - x', '2\\right]'], ['|2x + 4| = -2x - 4', '-2\\right]']]) { const res = loeseGleichung(einlesen(t)); pruef(res.art === 'unendlich' && res.tex.includes(soll), `Intervall ${t} → ${res.tex}`); }
console.log(`Löser Phase 3: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;

// ---------- Fälle aus der Durchsicht: feste Aufgaben mit bekannter Lösung ----------
{
  const { loese } = await import('../js/werkzeuge/loeser/index.js');
  const L = (eingabe, extra = {}) => loese({ eingabe, grund: 'R', methodeG: 'passend', methodeT: 'vereinfachen', winkel: 'bogen', bereich: 'intervall', ...extra });
  const n0 = n, f0 = fehler;
  const hat = (e, stueck, extra) => { let t; try { t = L(e, extra).tex; } catch (x) { t = x.message; } pruef(t.replace(/\s/g, '').includes(stueck.replace(/\s/g, '')), `${e} → ${t} (erwartet ${stueck})`); };
  const werte = (e, soll, extra) => { let w; try { w = L(e, extra).loesungen.map((x) => x.wert); } catch (x) { w = [NaN]; } pruef(w.length === soll.length && w.every((x, i) => Math.abs(x - soll[i]) < 1e-3), `${e} → ${w} (erwartet ${soll})`); };
  // ganze Bereiche als Lösung
  hat('sqrt(x^2)=x', '[0;\\,\\infty');
  hat('sqrt((x-1)^2)=x-1', '[1;\\,\\infty');
  hat('|x+1|+|x-1|=2', '[-1;\\,1\\right]');
  hat('2ln(x)=ln(x^2)', ']0;\\,\\infty');
  hat('1^x=1', '\\mathbb{R}');
  // Zahlen ohne Variable
  werte('log_2(16)=x', [4]);
  werte('x=sqrt(16)', [4]);
  werte('|-2|x=4', [2]);
  werte('sqrt(2)x=4', [2 * Math.SQRT2]);
  werte('log_x(8)=3', [2]);
  werte('3ln(x-3)-2=-2', [4]);
  // Winkel
  werte('sin(pi*x)=0', [0, 1, 2, 3, 4, 5, 6]);
  werte('sin(x)=cos(x)', [Math.PI / 4, 5 * Math.PI / 4]);
  werte('sin(x)*cos(x)=0', [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2]);
  werte('2sin(x)^2+3cos(x)=0', [2 * Math.PI / 3, 4 * Math.PI / 3]);
  werte('sin(x)=sin(2x)', [0, Math.PI / 3, Math.PI, 5 * Math.PI / 3]);
  werte('x=cos(x)', [0.739085]);
  werte('x+sin(x)=1', [0.982788], { winkel: 'grad' });
  hat('sin(x)^2+cos(x)^2=1', '\\mathbb{R}');
  // Ungleichungen
  hat('sin(x)>0,5', ']30^\\circ;\\,150^\\circ\\right[', { winkel: 'grad' });
  pruef(!L('sin(x)>0,5', { winkel: 'grad' }).tex.includes('infty'), 'Winkelungleichung bleibt in einer Runde');
  hat('sin(x)>0', ']0;\\,\\pi\\right[', { bereich: 'alle' });
  hat('tan(x)>0', ']0;\\,\\frac{\\pi}{2}\\right[');
  hat('|x|<=x', '[0;\\,\\infty');
  hat('|x-2|<=2-x', ']-\\infty;\\,2\\right]');
  hat('|x+1|+|x-1|<=2', '[-1;\\,1\\right]');
  hat('x^(1/2)<=2', '[0;\\,4\\right]');
  // Terme
  hat('sqrt(x^2)', '\\left|x\\right|');
  hat('|-5|+3', '8');
  hat('ln(e^3)', '3');
  console.log(`Feste Fälle: ${n - n0} Prüfungen, ${fehler - f0} Fehler`);
  if (fehler > f0) process.exitCode = 1;
}
