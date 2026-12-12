import { neueAufgabe } from '../js/trainer/extremwert/index.js';
let fehler = 0, n = 0;
for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 300; i++) {
  const a = neueAufgabe(stufe), w = a.werte, V = w.V;
  if (!Number.isFinite(w.xE)) { fehler++; console.log('keine Extremstelle', a.text); continue; }
  // Probe: numerisches Maximum im Bereich
  const [u, o] = V.grenzen; let best = -Infinity; for (let k = 1; k < 20000; k++) best = Math.max(best, w.ziel.wert(u + (o - u) * k / 20000));
  if (Math.abs(best - w.wert) > 1e-3 * Math.max(1, best)) { fehler++; console.log('Maximum falsch', a.text, best, w.wert); }
  const nf = V.neben.felder || [[V.neben.label, V.neben.term]];
  const antw = { neben: Object.fromEntries(nf.map(([, t], j) => [`n${j}`, t])), ziel: { z: w.ziel.toString() }, abl: { a1: w.abl.toString(), a2: w.abl2.toString() }, x: { x: w.xE.toFixed(3) }, wert: { w: w.wert.toFixed(3) } };
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗', s.id, antw[s.id], r.hinweis, a.text); break; } a.nachSchritt(s.id); }
}
console.log(fehler ? `Extremwert: ${fehler} Fehler` : `Extremwert: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
