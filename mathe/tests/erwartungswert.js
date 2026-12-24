import { arten as ARTEN, neueAufgabe } from '../js/trainer/erwartungswert/index.js';
import { musterAntwort } from './antwort.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 300); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte || {};
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(musterAntwort(s, a, ctx), ctx); if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, art, s.id, r.hinweis, a.tex); break; } ctx.antworten[s.id] = r.wert ?? s.loesungWert; a.nachSchritt?.(s.id, ctx); }
  if (w.ps && Math.abs(w.ps.reduce((q, p) => q + p.wert, 0) - 1) > 1e-12) { fehler++; console.log('Summe ≠ 1', a.text); }
}
console.log(fehler ? `Erwartungswert: ${fehler} Fehler` : `Erwartungswert: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
