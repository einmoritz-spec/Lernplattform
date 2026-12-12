import { neueAufgabe as py } from '../js/trainer/pythagoras/index.js';
import { neueAufgabe as ko } from '../js/trainer/koerper/index.js';
let fehler = 0, n = 0;
for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 400; i++) {
  for (const f of [py, ko]) {
    const a = f(stufe), w = a.werte; const ctx = { antworten: {} }; let s, j = 0;
    if (w.D && (!Number.isFinite(w.D[w.ges]) || Math.abs(w.D.a ** 2 + w.D.b ** 2 - w.D.c ** 2) > 1e-6)) { fehler++; console.log('Dreieck falsch', w.D); }
    while ((s = a.naechster(ctx))) {
      n++;
      let antw;
      if (s.id === 'gl') antw = w.ges; else if (s.id === 'wert') antw = { x: w.D[w.ges].toFixed(2) }; else antw = { v: String(+w.teile[j]._wert.toFixed(3)).replace('.', ',') };
      if (s.id.startsWith('t')) j++;
      const r = s.pruefe(antw, ctx);
      if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, s.id, antw, r.hinweis); break; }
      a.nachSchritt?.(s.id);
    }
  }
}
console.log(fehler ? `Pythagoras/Körper: ${fehler} Fehler` : `Pythagoras/Körper: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
