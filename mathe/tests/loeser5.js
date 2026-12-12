// Löser Phase 5: Rückübersetzung, Selbst versuchen, Graph-Kontrolle
import { einlesen, tex, setzeDezimal, wertZahl, echteVariablen } from '../js/core/symbolik.js';
import { texZuEingabe } from '../js/core/texzueingabe.js';
import { pruefe, naechsterSchritt } from '../js/werkzeuge/loeser/versuch.js';
import { BEISPIELE } from '../js/werkzeuge/loeser/beispiele.js';
import { analysiere, loese } from '../js/werkzeuge/loeser/index.js';
import { graphHtml } from '../js/werkzeuge/loeser/graph.js';
globalThis.window ||= {};
window.katex ||= { renderToString: (t) => t };
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 12) console.log('✗', String(was).slice(0, 300)); } };

// 1) TeX → Eingabe → gleicher Wert
const wert = (k, env) => (k.t === 'gl' ? [wertZahl(k.l, env), wertZahl(k.r, env)] : [wertZahl(k, env)]);
for (const g of BEISPIELE) for (const b of g.liste) {
  setzeDezimal(/\d[.,]\d/.test(b.t));
  const k1 = einlesen(b.t), zur = texZuEingabe(tex(k1));
  let ok = !!zur;
  try {
    const k2 = einlesen(zur); ok = ok && k1.rel === k2.rel;
    for (const x of [0.37, 1.9, 3.3]) {
      const env = {}; echteVariablen(k1).forEach((v, i) => { env[v] = x + i; });
      const a = wert(k1, env), c = wert(k2, env);
      a.forEach((w, i) => { if (!(Number.isNaN(w) && Number.isNaN(c[i])) && Math.abs(w - c[i]) > 1e-9) ok = false; });
    }
  } catch { ok = false; }
  pruef(ok, `Rückübersetzung ${b.t} → ${zur}`);
}

// 2) Selbst versuchen: Musterschritte führen bei jedem Beispiel zum Ziel
for (const g of BEISPIELE) for (const b of g.liste) {
  if (b.m && b.m !== 'vereinfachen') continue;
  setzeDezimal(/\d[.,]\d/.test(b.t));
  const a = analysiere(b.t);
  if (a.formel || a.bruch) continue;
  let cur = b.t, fertig = false, grund = '';
  for (let i = 0; i < 15 && !fertig; i++) {
    const s = naechsterSchritt(cur, { grund: 'R' }, b.t);
    if (!s?.eingabe) { grund = `kein Schritt nach ${cur}`; break; }
    const r = pruefe(b.t, cur, s.eingabe, { grund: 'R' });
    if (!r.ok) { grund = `abgelehnt ${s.eingabe}: ${r.meldung}`; break; }
    cur = s.eingabe; fertig = r.fertig;
  }
  pruef(fertig, `Versuch ${b.t}: ${grund}`);
}

// 3) Feste Fälle mit Rückmeldung
const FAELLE = [
  ['3(x-2)+4=2x-1', '3x-6+4=2x-1', true, false], ['3(x-2)+4=2x-1', 'x=1', true, true], ['3(x-2)+4=2x-1', 'x=-1', false, false, /Vorzeichen/],
  ['x^2-5x+6=0', 'x=2;x=3', true, true], ['x^2-5x+6=0', 'x = 2 oder x = 3', true, true], ['x^2-5x+6=0', 'x=2', false, false, /verloren/],
  ['-2x<6', 'x<-3', false, false, /umzudrehen/], ['-2x<6', 'x>-3', true, true], ['x^2-4<0', '-2<x<2', true, true], ['x^2-4>=0', 'x<=-2; x>=2', true, true],
  ['2(a+3)-a', 'a+6', true, true], ['2(a+3)-a', '2a+6-a', true, false], ['(x+1)^2', 'x^2+1', false, false, /Probe/],
  ['x^2+1=0', 'keine Lösung', true, true], ['x^2-1=0', 'keine Lösung', false, false], ['2(x+1)=2x+2', '0=0', true, true],
  ['sqrt(x+5)=x-1', 'x+5=x^2-2x+1', true, false, /Probe/], ['sqrt(x+5)=x-1', 'x=4;x=-1', true, false, /Probe/], ['sqrt(x+5)=x-1', 'x=4', true, true],
  ['e^x=5', 'x=1,6094', true, true, /gerundet/], ['sin(x)=0.5', 'x=pi/6; x=5pi/6', true, true], ['x^2-5x+6=0', 'z=2', false, false, /Substitution/],
  ['2x+3=7', '2x+3', false, false],
];
for (const [a, e, ok, fertig, re] of FAELLE) {
  const r = pruefe(a, a, e, { grund: 'R' });
  pruef(r.ok === ok && !!r.fertig === fertig && (!re || re.test(r.meldung)), `Fall ${a} → ${e}: ${JSON.stringify(r)}`);
}

// 4) Graph: für alle Gleichungen/Ungleichungen ein sauberes SVG
const Z = { methodeT: 'vereinfachen', methodeG: 'passend', grund: 'R', winkel: 'bogen', bereich: 'intervall', divisor: 'x - 1', stelle: '2' };
for (const g of BEISPIELE) for (const b of g.liste) {
  if (!b.t.match(/[=<>]/)) continue;
  let r; try { r = loese({ ...Z, eingabe: b.t }); } catch { continue; }
  const h = graphHtml(r, r.analyse.baum);
  if (r.analyse.formel || r.parameter) { pruef(h === '', `Graph sollte fehlen: ${b.t}`); continue; }
  pruef(h.includes('<svg') && !/NaN|Infinity/.test(h), `Graph ${b.t}`);
  if (r.loesungen?.length && h) pruef((h.match(/#e11d48" stroke="#fff"/g) || []).length >= 1, `Schnittpunkt fehlt: ${b.t}`);
}

console.log(fehler ? `Löser Phase 5: ${fehler} von ${n} Prüfungen fehlgeschlagen` : `Löser Phase 5: ${n} Prüfungen ✓`);
if (fehler) process.exitCode = 1;
