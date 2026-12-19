import { neueAufgabe } from '../js/trainer/extremwert/index.js';
let fehler = 0, n = 0;
for (const art of [undefined, 'flaeche', 'volumen', 'wirtschaft', 'rand', 'extrempunkte', 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 150 : 300); i++) {
  const a = neueAufgabe(stufe, art);
  if (a.rand) {
    const R = a.rand, antw = { abl: { a1: R.d1.toString() }, kand: R.drin.length ? { keine: false, werte: R.drin.map(String) } : { keine: true, werte: [] }, werte: Object.fromEntries(R.werte.map((y, k) => [`w${k}`, String(y)])), antwort: { max: String(R.max), min: String(R.min) } };
    if (!R.stellen.every((x) => Number.isInteger(R.werte[R.stellen.indexOf(x)] * 2))) { fehler++; console.log('Werte nicht schön', a.tex); }
    let s; const ctx = { antworten: {} };
    while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗ rand', s.id, JSON.stringify(antw[s.id]), r.hinweis, a.tex); break; } a.nachSchritt(s.id); }
    continue;
  }
  if (a.loes) { let s; let k = 0; while ((s = a.naechster({ antworten: {} }))) k++; if (k !== 3) { fehler++; console.log('Extrempunkte: Schritte', k); } continue; }
  const w = a.werte, V = w.V;
  if (!Number.isFinite(w.xE)) { fehler++; console.log('keine Extremstelle', a.text); continue; }
  // Probe: numerisches Maximum im Bereich
  const [u, o] = V.grenzen; let best = -Infinity; for (let k = 1; k < 20000; k++) best = Math.max(best, w.ziel.wert(u + (o - u) * k / 20000));
  if (Math.abs(best - w.wert) > 1e-3 * Math.max(1, best)) { fehler++; console.log('Maximum falsch', a.text, best, w.wert); }
  const nf = V.neben ? V.neben.felder || [[V.neben.label, V.neben.term]] : [];
  if (V.name === 'G' && !(w.wert > 0)) { fehler++; console.log('Gewinn nicht positiv', a.text); }
  const antw = { neben: Object.fromEntries(nf.map(([, t], j) => [`n${j}`, t])), ziel: { z: w.ziel.toString() }, abl: { a1: w.abl.toString(), a2: w.abl2.toString() }, x: { x: w.xE.toFixed(3) }, wert: { w: w.wert.toFixed(3) } };
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗', s.id, antw[s.id], r.hinweis, a.text); break; } a.nachSchritt(s.id); }
}
console.log(fehler ? `Extremwert: ${fehler} Fehler` : `Extremwert: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
