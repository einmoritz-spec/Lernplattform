import { neueAufgabe as nv, Phi, arten as nvA } from '../js/trainer/normalverteilung/index.js';
import { neueAufgabe as kg, arten as kgA } from '../js/trainer/kreisgleichung/index.js';
import { neueAufgabe as ae, arten as aeA } from '../js/trainer/aenderungsraten/index.js';
import { neueAufgabe as au, arten as auA } from '../js/trainer/aufleiten/index.js';
import { musterAntwort } from './antwort.js';
let fehler = 0, n = 0;
if (Math.abs(Phi(1.96) - 0.9750) > 1e-4 || Math.abs(Phi(-1) - 0.1587) > 1e-4) { fehler++; console.log('Phi'); }
for (const [name, f, arten] of [['nv', nv, nvA], ['kg', kg, kgA], ['ae', ae, aeA], ['au', au, auA]]) for (const art of [undefined, 'mix', ...arten.map((x) => x.id)]) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 80; i++) {
  const a = f(stufe, art), w = a.werte || {}; const ctx = { antworten: {} }; let s;
  // Lage der Geraden zum Kreis unabhängig nachrechnen
  if (name === 'kg' && ['tangente', 'sekante', 'passante'].includes(w.art) && w.dG !== undefined) { const d = w.dG, r = w.r; const ok = w.art === 'tangente' ? Math.abs(d - r) < 1e-3 : w.art === 'sekante' ? d < r - 1e-3 : d > r + 1e-3; if (!ok) { fehler++; console.log('Lage Gerade', w.art, d, r); } }
  while ((s = a.naechster(ctx))) {
    n++;
    const antw = musterAntwort(s, a, ctx), r = s.pruefe(antw, ctx);
    if (!r.ok) { fehler++; if (fehler < 8) console.log('✗', name, stufe, s.id, JSON.stringify(antw), r.hinweis); break; }
    ctx.antworten[s.id] = r.wert ?? antw; a.nachSchritt?.(s.id, ctx);
  }
}
console.log(fehler ? `Oberstufe 2: ${fehler} Fehler` : `Oberstufe 2: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
