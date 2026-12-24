import { neueAufgabe, arten as ARTEN } from '../js/trainer/tangente/index.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...(ARTEN || []).map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 400); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte;
  const antw = { y0: { y: w.y0.text() }, abl: { a: w.d.toString() }, m: { m: w.m.text() }, n: { n: w.n.text() }, t: { t: `${w.m.text()}*x+(${w.n.text()})` }, normale: { g: `${w.mN.text()}*x+(${w.nN.text()})` }, xs: { x: w.xT.text() } };
  Object.assign(antw, w.antworten || {});
  for (const k in antw) for (const f in antw[k]) antw[k][f] = antw[k][f].replace(/−/g, '-');
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗', s.id, antw[s.id], r.hinweis, a.tex); break; } a.nachSchritt(s.id); }
  // Normale mit Tangentensteigung wird erkannt
  if (stufe !== 'leicht') { const b = neueAufgabe(stufe); const c = { antworten: {} }; let q; while ((q = b.naechster(c)) && q.id !== 'normale'); const r = q.pruefe({ g: `${b.werte.m.text().replace(/−/g, '-')}*x+(${b.werte.n.text().replace(/−/g, '-')})` }); if (r.ok) { fehler++; console.log('Tangente als Normale akzeptiert'); } }
}
console.log(fehler ? `Tangente: ${fehler} Fehler` : `Tangente: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
