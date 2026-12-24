import { arten as ARTEN, neueAufgabe } from '../js/trainer/vektoren/index.js';
import { musterAntwort } from './antwort.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 300); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte || {};
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(musterAntwort(s, a, ctx), ctx); if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, art, s.id, r.hinweis, a.tex); break; } ctx.antworten[s.id] = r.wert ?? s.loesungWert; a.nachSchritt?.(s.id, ctx); }
  // Kreuzprodukt senkrecht zu beiden Seiten?
  if (w.n && w.AB && w.AC) for (const v of [w.AB, w.AC]) if (w.n[0] * v[0] + w.n[1] * v[1] + w.n[2] * v[2] !== 0) { fehler++; console.log('Kreuzprodukt falsch'); }
}
console.log(fehler ? `Vektoren: ${fehler} Fehler` : `Vektoren: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
