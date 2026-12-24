import { arten as ARTEN, neueAufgabe } from '../js/trainer/flaechen/index.js';
import { musterAntwort } from './antwort.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 300); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte || {};
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(musterAntwort(s, a, ctx), ctx); if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, art, s.id, r.hinweis, a.tex); break; } ctx.antworten[s.id] = r.wert ?? s.loesungWert; a.nachSchritt?.(s.id, ctx); }
  // Probe: Flächeninhalt numerisch nachrechnen
  const gr = w.grenzen ?? w.L?.map((z) => z.wert);
  if (gr?.length > 1 && w.f && w.flaeche && !w.tangenten) {
    const lo = gr[0], hi = gr.at(-1), N = 4000; let num = 0;
    for (let k = 0; k < N; k++) { const x = lo + (hi - lo) * (k + 0.5) / N; num += Math.abs(w.f.wert(x) - (w.g ? w.g.wert(x) : 0)) * (hi - lo) / N; }
    if (Math.abs(num - w.flaeche.wert) > 5e-3) { fehler++; if (fehler < 6) console.log('Fläche falsch', art, stufe, a.tex, num, w.flaeche.wert); }
  }
}
console.log(fehler ? `Flächen: ${fehler} Fehler` : `Flächen: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
