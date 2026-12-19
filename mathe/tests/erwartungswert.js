import { arten as ARTEN, neueAufgabe } from '../js/trainer/erwartungswert/index.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 500); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte;
  const sum = w.ps.reduce((s, p) => s + p.wert, 0);
  if (Math.abs(sum - 1) > 1e-12) { fehler++; console.log('Summe ≠ 1', a.text); }
  const fair = w.E.null ? 'fair' : w.E.wert > 0 ? 'spieler' : 'betreiber';
  const antw = { fehlt: { p: w.Sz.fehlt !== undefined ? w.ps[w.Sz.fehlt].text() : '' }, vert: Object.fromEntries(w.ps.map((p, j) => [`p${j}`, p.text()])), E: { e: w.E.wert.toFixed(3) }, fair, einsatz: { e: (w.Sz.einsatz + w.E.wert).toFixed(2) }, V: { v: w.Var.wert.toFixed(3), s: w.sigma.toFixed(2) } };
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗', s.id, antw[s.id], r.hinweis, a.text); break; } }
}
console.log(fehler ? `Erwartungswert: ${fehler} Fehler` : `Erwartungswert: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
