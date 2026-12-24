import { arten as ARTEN, neueAufgabe, bin, kum } from '../js/trainer/binomial/index.js';
import { musterAntwort } from './antwort.js';
let fehler = 0, n = 0;
// Kern gegen bekannte Werte
if (Math.abs(bin(10, 0.5, 5) - 0.24609375) > 1e-12 || Math.abs(kum(10, 0.5, 10) - 1) > 1e-12) { fehler++; console.log('bin/kum'); }
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 300); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte || {};
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(musterAntwort(s, a, ctx), ctx); if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, art, s.id, r.hinweis, a.tex); break; } ctx.antworten[s.id] = r.wert ?? s.loesungWert; a.nachSchritt?.(s.id, ctx); }
}
console.log(fehler ? `Binomial: ${fehler} Fehler` : `Binomial: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
