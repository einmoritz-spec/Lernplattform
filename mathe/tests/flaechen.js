import { arten as ARTEN, neueAufgabe } from '../js/trainer/flaechen/index.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 400); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte;
  const antw = { ns: { keine: false, werte: w.L.map((z) => z.text().replace(/−/g, '-')) }, d: { d: w.d.toString() }, F: { F: w.F.toString() + '+C' }, A: { A: w.flaeche.wert.toFixed(2) } };
  w.teilI.forEach((I, j) => { antw[`I${j}`] = { I: I.wert.toFixed(4) }; });
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗', stufe, s.id, antw[s.id], r.hinweis, a.tex); break; } a.nachSchritt(s.id); }
  // Probe numerisch
  const lo = w.L[0].wert, hi = w.L[w.L.length - 1].wert; let num = 0; const N = 20000;
  for (let k = 0; k < N; k++) { const x = lo + (hi - lo) * (k + 0.5) / N; num += Math.abs(w.f.wert(x) - (w.g ? w.g.wert(x) : 0)) * (hi - lo) / N; }
  if (Math.abs(num - w.flaeche.wert) > 1e-3) { fehler++; console.log('Fläche falsch', a.tex, num, w.flaeche.wert); }
  if (stufe === 'mittel') { const c = { antworten: {} }; let q; while ((q = a.naechster(c)) && q.id !== 'A'); }
}
// Typischer Fehler: Gesamtintegral bei Vorzeichenwechsel
const b = neueAufgabe('mittel'); const c = { antworten: {} }; let q, s2; while ((q = b.naechster(c))) s2 = q;
const ges = b.werte.teilI.reduce((s, I) => s + I.wert, 0);
if (Math.abs(Math.abs(ges) - b.werte.flaeche.wert) > 0.02 && s2.pruefe({ A: Math.abs(ges).toFixed(3) }).ok) { fehler++; console.log('Gesamtintegral akzeptiert'); }
console.log(fehler ? `Flächen: ${fehler} Fehler` : `Flächen: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
