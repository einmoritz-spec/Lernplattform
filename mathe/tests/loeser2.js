// Löser Phase 2: Polynomgleichungen, Nullprodukt, Bruchterme, Bruchgleichungen, Formeln
import { Bruch } from '../js/core/bruch.js';
import { einlesen, alsRational, wertBruch, MPoly, echteVariablen } from '../js/core/symbolik.js';
import { loesePolynom } from '../js/core/loesen.js';
import { ausMPoly } from '../js/core/faktor.js';
import { loeseGleichung } from '../js/werkzeuge/loeser/gleichung.js';
import { vereinfacheBruchterm } from '../js/werkzeuge/loeser/bruchterm.js';
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 12) console.log('✗', was); } };
const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const nz = (lo, hi) => { let x = 0; while (!x) x = r(lo, hi); return x; };
const wahl = (l) => l[r(0, l.length - 1)];
const lin = (a, b) => `(${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)})`.replace('(1x', '(x').replace('(-1x', '(-x');
const mengeGleich = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-6);
const sortU = (l) => [...l].sort((x, y) => x - y).filter((x, i, s) => i === 0 || Math.abs(x - s[i - 1]) > 1e-7);

// Referenz: Lösungen aus Zähler von L − R, ohne Nennernullstellen
function referenz(t) {
  const b = einlesen(t);
  const ra = alsRational({ t: 'add', a: [{ s: 1, k: b.l }, { s: -1, k: b.r }] });
  const Z = ausMPoly(ra.z, 'x');
  if (Z.grad < 1) return null;
  const nst = loesePolynom(Z).loesungen.map((z) => z.wert);
  return sortU(nst.filter((x) => { try { wertBruch(b.l, { x: Bruch.ausDezimal(Number(x.toFixed(9))) }); wertBruch(b.r, { x: Bruch.ausDezimal(Number(x.toFixed(9))) }); return true; } catch { return false; } }));
}

// quadratisch: alle Methoden
for (let i = 0; i < 1200; i++) {
  const a = nz(-3, 3), b = r(-8, 8), c = r(-8, 8);
  const t = `${a}x^2 + ${b}x + ${c} = 0`.replace(/\+ -/g, '- ');
  const ref = referenz(t);
  for (const m of ['passend', 'pq', 'abc', 'qe', 'faktor']) {
    const res = loeseGleichung(einlesen(t), { methode: m });
    pruef(mengeGleich(res.loesungen.map((l) => l.wert), ref || []), `quadratisch ${m}: ${t} → ${res.tex}`);
    pruef(!res.probe || res.probe.every((p) => p.ok), `Probe ${m} ${t}`);
  }
}
// Nullprodukt
for (let i = 0; i < 800; i++) {
  const k = r(2, 3), fs = Array.from({ length: k }, () => wahl([lin(nz(-3, 3), r(-6, 6)), `x`, `(x^2 - ${r(1, 9)})`, `${lin(1, r(-5, 5))}^2`]));
  const t = `${nz(-3, 3)}${fs.join('')} = 0`;
  const res = loeseGleichung(einlesen(t));
  pruef(res.typ === 'nullprodukt', `Nullprodukt erkannt: ${t}`);
  const ref = sortU(fs.flatMap((f) => referenz(`${f} = 0`) || []));
  pruef(mengeGleich(res.loesungen.map((l) => l.wert), ref), `Nullprodukt ${t} → ${res.tex}`);
}
// höhere Grade (ausmultipliziert)
for (let i = 0; i < 700; i++) {
  const roots = Array.from({ length: r(3, 4) }, () => r(-5, 5));
  let p = new MPoly([{ c: new Bruch(nz(-2, 2)), e: {} }]);
  roots.forEach((x0) => { p = p.mul(new MPoly([{ c: new Bruch(1), e: { x: 1 } }, { c: new Bruch(-x0), e: {} }])); });
  const t = `${p.sortiert().map((m, j) => `${m.c.vz < 0 ? '-' : j ? '+' : ''} ${m.c.abs().toString()}${m.e.x ? `x^${m.e.x}` : ''}`).join(' ')} = 0`;
  const res = loeseGleichung(einlesen(t));
  pruef(mengeGleich(res.loesungen.map((l) => l.wert), sortU(roots)), `Grad ≥3: ${t} → ${res.tex}`);
  pruef(res.loesungen.every((l) => l.z), `exakt: ${t}`);
}
for (let i = 0; i < 300; i++) {
  const u = r(1, 5), w = r(1, 6);
  const t = `x^4 - ${u * u + w * w}x^2 + ${u * u * w * w} = 0`;
  const res = loeseGleichung(einlesen(t));
  pruef(mengeGleich(res.loesungen.map((l) => l.wert), sortU([u, -u, w, -w])) && res.schritte.some((s) => s.titel === 'Substitution'), `biquadratisch ${t}`);
}
// Bruchgleichungen
const BG = [
  () => `${nz(-5, 5)}/(x ${wahl(['+', '-'])} ${r(1, 5)}) = ${nz(-4, 4)}`,
  () => `(x ${wahl(['+', '-'])} ${r(0, 5)})/(x ${wahl(['+', '-'])} ${r(1, 5)}) = ${nz(-3, 3)}`,
  () => { const p = r(1, 4), q = r(1, 4); return `${nz(-4, 4)}/(x - ${p}) + ${nz(-4, 4)}/(x + ${q}) = ${nz(-6, 6)}/(x^2 + ${q - p}x - ${p * q})`.replace('+ 0x', '').replace('+ -', '- '); },
  () => `x/(x - ${r(1, 4)}) = ${nz(-4, 4)}/(x - ${r(1, 4)}) + ${r(0, 3)}`,
  () => `${nz(1, 5)}/x + ${nz(1, 5)}/(${nz(2, 3)}x) = ${nz(1, 6)}`,
];
for (let i = 0; i < 1500; i++) {
  const t = wahl(BG)();
  let res;
  try { res = loeseGleichung(einlesen(t)); } catch (e) { pruef(false, `Bruchgleichung Fehler ${t}: ${e.message}`); continue; }
  if (res.art === 'unendlich') continue;
  const ref = referenz(t);
  pruef(mengeGleich(res.loesungen.map((l) => l.wert), ref || []), `Bruchgleichung ${t} → ${res.tex} / ${JSON.stringify(ref)}`);
  pruef(!res.probe || res.probe.every((p) => p.ok), `Probe Bruchgleichung ${t}`);
  pruef(res.schritte.some((s) => s.titel === 'Definitionsmenge'), `D fehlt: ${t}`);
}
// Bruchterme: Ergebnis wertgleich
const BT = [
  () => { const a = r(-5, 5); return `(x^2 - ${a * a})/(x ${a < 0 ? '-' : '+'} ${Math.abs(a)})`; },
  () => `${nz(-4, 4)}/(x - ${r(1, 4)}) + ${nz(-4, 4)}/(x + ${r(1, 4)})`,
  () => `${nz(1, 5)}/x - ${nz(1, 5)}/(x + ${r(1, 5)})`,
  () => `(${nz(1, 4)}x + ${nz(1, 6)})/(${nz(1, 3)}x^2 + ${r(1, 6)}x)`,
  () => `(x/(x + ${r(1, 4)})) * ((x + ${r(1, 4)})/x^2)`,
  () => { const a = r(1, 5); return `(x^2 - ${2 * a}x + ${a * a})/(${nz(1, 3)}x - ${a})`; },
  () => `(x^2 - 9)/(x - 3) - x`,
];
for (let i = 0; i < 1500; i++) {
  const t = wahl(BT)();
  let res;
  try { res = vereinfacheBruchterm(einlesen(t)); } catch (e) { pruef(false, `Bruchterm Fehler ${t}: ${e.message}`); continue; }
  const b = einlesen(t);
  let ok = true;
  for (const xb of [new Bruch(7), new Bruch(-11), new Bruch(13, 3)]) {
    let w; try { w = wertBruch(b, { x: xb }); } catch { continue; }
    const e = res.zP.wertExakt(xb).div(res.nP.wertExakt(xb));
    if (!e.eq(w)) ok = false;
  }
  pruef(ok, `Bruchterm wertgleich ${t} → ${res.tex}`);
  pruef(res.schritte.some((s) => s.titel === 'Definitionsmenge'), `D fehlt ${t}`);
}
// Formeln: Ergebnis einsetzen
const FO = [['A = pi r^2', 'r'], ['u = 2a + 2b', 'a'], ['u = 2a + 2b', 'b'], ['v = s/t', 't'], ['v = s/t', 's'], ['A = 1/2 g h', 'h'], ['A = 1/2 g h', 'g'], ['E = 1/2 m v^2', 'v'], ['E = 1/2 m v^2', 'm'], ['V = a b c', 'b'], ['y = m x + n', 'x'], ['y = m x + n', 'm'], ['R = U/I', 'I'], ['A = (a + c)/2 h', 'c'], ['A = (a + c)/2 h', 'h'], ['V = 1/3 pi r^2 h', 'r'], ['V = 1/3 pi r^2 h', 'h'], ['s = 1/2 a t^2 + v t', 'a'], ['F = m a', 'a'], ['p = F/A', 'A'], ['O = 2 a b + 2 a c + 2 b c', 'a'], ['V = a^3', 'a'], ['K = k (1 + p/100)', 'p']];
for (const [t, ziel] of FO) {
  for (let i = 0; i < 40; i++) {
    const res = loeseGleichung(einlesen(t), { nach: ziel });
    const b = einlesen(t);
    const werte = { π: Math.PI };
    echteVariablen(b).filter((v) => v !== ziel).forEach((v) => { werte[v] = r(2, 9); });
    const { num, den, n: pot } = res.formel;
    const wert = (num.auswerten(werte) / den.auswerten(werte)) ** (1 / pot);
    werte[ziel] = wert;
    const ra = alsRational({ t: 'add', a: [{ s: 1, k: b.l }, { s: -1, k: b.r }] });
    const d = ra.z.auswerten(werte) / ra.n.auswerten(werte);
    pruef(Number.isFinite(wert) && Math.abs(d) < 1e-6 * Math.max(1, Math.abs(ra.z.auswerten({ ...werte }))), `Formel ${t} nach ${ziel}: ${res.tex}`);
  }
}
console.log(`Löser Phase 2: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;
