import { arten as ARTEN, neueAufgabe } from '../js/trainer/vektoren/index.js';
const W = (u) => ({ v1: String(u[0]).replace('.', ','), v2: String(u[1]).replace('.', ','), v3: String(u[2]).replace('.', ',') });
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 400); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte;
  const antw = { AB: W(w.AB), AC: W(w.AC), mitte: W(w.M), laenge: { l: w.lAB.toFixed(2) }, skalar: { s: String(w.s) }, winkel: { w: w.winkel.toFixed(1) }, kreuz: W(w.n), flaeche: { A: w.flaeche.toFixed(2) } };
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗', s.id, antw[s.id], r.hinweis, a.tex); break; } }
  // Kreuzprodukt senkrecht?
  if (w.n[0] * w.AB[0] + w.n[1] * w.AB[1] + w.n[2] * w.AB[2] !== 0) { fehler++; console.log('Kreuzprodukt falsch'); }
  // A − B wird erkannt
  const b = neueAufgabe(stufe), q = b.naechster({ antworten: {} });
  if (q.pruefe(W(b.werte.AB.map((x) => -x))).ok && b.werte.AB.some((x) => x)) { fehler++; console.log('Gegenvektor akzeptiert'); }
}
console.log(fehler ? `Vektoren: ${fehler} Fehler` : `Vektoren: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
