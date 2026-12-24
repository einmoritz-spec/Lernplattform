import { arten as ARTEN, neueAufgabe } from '../js/trainer/stammfunktionen/index.js';
import { stammGleich } from '../js/trainer/gemeinsam.js';
import { musterAntwort } from './antwort.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 300); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte || {};
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(musterAntwort(s, a, ctx), ctx); if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, art, s.id, r.hinweis, a.tex); break; } ctx.antworten[s.id] = r.wert ?? s.loesungWert; a.nachSchritt?.(s.id, ctx); }
  // Ableitung statt Stammfunktion wird nicht akzeptiert
  for (const t of w.teile || []) if (t.abl && t.abl !== '0' && stammGleich(t.abl, t.F)) { fehler++; console.log('Ableitung akzeptiert', t); }
}
console.log(fehler ? `Stammfunktionen: ${fehler} Fehler` : `Stammfunktionen: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
