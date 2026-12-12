// Löser: Terme vereinfachen und Gleichungen lösen
import { Bruch } from '../js/core/bruch.js';
import { einlesen, alsPoly, tex, ausPoly } from '../js/core/symbolik.js';
import { vereinfache } from '../js/werkzeuge/loeser/vereinfachen.js';
import { loeseGleichung } from '../js/werkzeuge/loeser/gleichung.js';
import { loese, analysiere } from '../js/werkzeuge/loeser/index.js';
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 10) console.log('✗', was); } };
const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const nz = (lo, hi) => { let x = 0; while (!x) x = r(lo, hi); return x; };
const vz = (x) => (x < 0 ? `- ${-x}` : `+ ${x}`);
const wahl = (l) => l[r(0, l.length - 1)];

const BAUSTEINE = [
  () => `${nz(-6, 6)}(${nz(-4, 4)}x ${vz(nz(-9, 9))})`,
  () => `(${nz(-3, 3)}x ${vz(nz(-6, 6))})(${nz(-3, 3)}x ${vz(nz(-6, 6))})`,
  () => `(${nz(-4, 4)}x ${vz(nz(-6, 6))})^2`,
  () => { const a = nz(1, 5), b = nz(1, 7); return `(${a}x + ${b})(${a}x - ${b})`; },
  () => `${nz(-9, 9)}x`, () => `${nz(-20, 20)}`, () => `${nz(-5, 5)}x^2`,
  () => `${nz(2, 5)}(${nz(-4, 4)}(x ${vz(nz(-5, 5))}) ${vz(nz(-6, 6))}x)`,
  () => `(${nz(-6, 6) * 2}x ${vz(nz(-5, 5) * 2)})/2`,
  () => `x(x ${vz(nz(-6, 6))})`, () => `${nz(2, 6)}x * ${nz(2, 6)}x`,
  () => `(x ${vz(nz(-3, 3))})^3`,
];
const termAus = (k) => Array.from({ length: k }, (_, i) => { const b = wahl(BAUSTEINE)(); return i === 0 ? b : `${wahl(['+', '-'])} ${b}`; }).join(' ');

// Terme
for (let i = 0; i < 2500; i++) {
  const t = termAus(r(1, 4));
  let res;
  try { res = vereinfache(einlesen(t)); } catch (e) { pruef(false, `Fehler bei ${t}: ${e.message}`); continue; }
  const p0 = alsPoly(einlesen(t));
  pruef(res.schritte.every((s) => alsPoly(s.knoten).gleich(p0)), `Schritt nicht gleichwertig: ${t}`);
  pruef(tex(res.ergebnis) === tex(ausPoly(p0)), `Endform: ${t} → ${tex(res.ergebnis)}`);
  pruef(res.schritte.every((s, j) => j === 0 || s.tex !== res.schritte[j - 1].tex), `Leerschritt: ${t}`);
  pruef(res.schritte.length <= 14, `zu viele Schritte (${res.schritte.length}): ${t}`);
  pruef(res.schritte.every((s) => s.zeilen.length > 0 && s.titel), `Erklärung fehlt: ${t}`);
}
// mehrere Variablen
for (let i = 0; i < 600; i++) {
  const t = `${nz(-5, 5)}a ${vz(nz(-5, 5))}b ${vz(nz(-5, 5))}(a ${vz(nz(-4, 4))}b) - (${nz(-3, 3)}a + b)^2`;
  const res = vereinfache(einlesen(t));
  pruef(alsPoly(res.ergebnis).gleich(alsPoly(einlesen(t))) && tex(res.ergebnis) === tex(ausPoly(alsPoly(einlesen(t)))), `mehrere Variablen ${t}`);
}

// lineare Gleichungen
for (let i = 0; i < 3000; i++) {
  const links = termAus(r(1, 3)).replace(/\^2|\^3|x \* \d+x|x\(x[^)]*\)|\(\d*x [^)]*\)\(\S*x[^)]*\)/g, 'x');
  const rechts = wahl([`${nz(-9, 9)}x ${vz(nz(-9, 9))}`, `${nz(-20, 20)}`, `${nz(1, 4)}/${nz(2, 5)}x ${vz(nz(-5, 5))}`, `(x ${vz(nz(-6, 6))})/${nz(2, 4)}`, `${nz(1, 5)}/${nz(2, 6)} - (x ${vz(nz(-5, 5))})/${nz(2, 5)}`]);
  const t = `${links} = ${rechts}`;
  let b, res;
  try { b = einlesen(t); res = loeseGleichung(b); } catch (e) { pruef(false, `Fehler ${t}: ${e.message}`); continue; }
  const D = alsPoly(b.l).sub(alsPoly(b.r));
  const g = D.grad('x');
  if (g >= 2) continue;
  if (g === 1) {
    const x = D.koef('x', 0).neg().div(D.koef('x', 1));
    pruef(res.art === 'eindeutig' && res.loesungen[0].z.r.eq(x), `Lösung falsch: ${t}`);
    pruef(res.probe?.every((p) => p.ok), `Probe: ${t}`);
    pruef(res.schritte.filter((s) => s.op).length <= 5, `zu viele Umformungen: ${t}`);
  } else pruef(res.art === (D.null ? 'unendlich' : 'keine'), `Sonderfall ${t}`);
}
// Grundmengen
for (let i = 0; i < 800; i++) {
  const a = nz(-6, 6), x = new Bruch(nz(-12, 12), wahl([1, 1, 2, 3]));
  const c = r(-9, 9);
  const t = `${a}x ${vz(c)} = ${x.mul(a).add(c).toString()}`.replace('+ -', '- ');
  for (const g of ['N', 'Z', 'Q', 'R']) {
    const res = loeseGleichung(einlesen(t), { grund: g });
    const soll = g === 'R' || g === 'Q' || (g === 'Z' && x.ganz) || (g === 'N' && x.ganz && x.z >= 0);
    pruef((res.art === 'eindeutig') === soll, `Grundmenge ${g}: ${t}`);
  }
}
// quadratische Gleichungen über alle Methoden
for (let i = 0; i < 900; i++) {
  const x1 = r(-8, 8), x2 = r(-8, 8), a = nz(-3, 3);
  const t = `${a}(x ${vz(-x1)})(x ${vz(-x2)}) = ${r(-3, 3)}x`.replace(/[+-] 0\)/g, ')');
  for (const m of ['pq', 'abc', 'qe']) {
    const b = einlesen(t), D = alsPoly(b.l).sub(alsPoly(b.r));
    const res = loeseGleichung(b, { methode: m });
    const disk = D.koef('x', 1).pow(2).sub(D.koef('x', 2).mul(D.koef('x', 0)).mul(4));
    const anz = disk.vz > 0 ? 2 : disk.null ? 1 : 0;
    pruef((res.art === 'keine' ? 0 : res.tex.split(';').length) === anz, `Anzahl quadratisch ${m}: ${t} → ${res.tex}`);
    if (res.probe) pruef(res.probe.every((p) => p.ok), `Probe quadratisch: ${t}`);
  }
}
// Werkzeug-Ebene inkl. Faktorisieren / Division / Horner
const z = { methodeT: 'vereinfachen', methodeG: 'pq', grund: 'R', divisor: 'x - 1', stelle: '2' };
for (const [e, m] of [['x^3 - 4x', 'faktorisieren'], ['a^2 - 9', 'faktorisieren'], ['x^3 - 6x^2 + 11x - 6', 'division'], ['x^3 - 6x^2 + 11x - 6', 'horner'], ['3(x-2) - (x+4)', 'vereinfachen']]) {
  const res = loese({ ...z, eingabe: e, methodeT: m });
  pruef(res.schritte.length > 0 && res.tex, `Werkzeug ${m}: ${e}`);
}
pruef(loese({ ...z, eingabe: 'a^2 - 9', methodeT: 'faktorisieren' }).tex.includes('a + 3'), 'Faktorisieren mit anderer Variable');
pruef(analysiere('x^2 = 4').grad === 2 && analysiere('2(x+1) = 3').grad === 1 && analysiere('3a + b').art === 'term', 'Erkennung');
// Fehleingaben
for (const e of ['3(x', 'x)', '2 + * 3', '=', 'x = ', '1/0 + x', '$x']) {
  let geworfen = false; try { loese({ ...z, eingabe: e }); } catch { geworfen = true; }
  pruef(geworfen, `Fehleingabe nicht erkannt: ${e}`);
}
for (const e of []) {
  let msg = ''; try { loese({ ...z, eingabe: e }); } catch (er) { msg = er.message; }
  pruef(msg.length > 10, `verständliche Meldung fehlt: ${e}`);
}
pruef(Math.abs(loese({ ...z, eingabe: 'x^x = 8' }).loesungen[0].wert - 2.3884) < 1e-3, 'x^x genähert');
pruef(loese({ ...z, eingabe: 'x/x = 1' }).art === 'unendlich' && loese({ ...z, eingabe: 'x + y = 3' }).typ === 'Formel umstellen', 'x/x und Formel');
console.log(`Löser: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;
