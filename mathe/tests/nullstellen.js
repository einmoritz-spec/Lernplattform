import { neueAufgabe, arten as ARTEN } from '../js/trainer/nullstellen/index.js';
import { Polynom } from '../js/core/polynom.js';
import { pq } from '../js/core/loesen.js';
let fehler = 0, n = 0;
const txt = (z) => z.text().replace(/−/g, '-');
for (const art of [undefined, ...(ARTEN || []).map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 600); i++) {
  const a = neueAufgabe(stufe, art), p = a.poly, g = a.g;
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) {
    n++;
    let antw;
    if (s.id === 'methode') antw = g.methoden[0];
    if (s.id === 'klammer') antw = { t: new Polynom(p.k.slice(g.k)).toString() };
    if (s.id === 'pq') { const rest = g.typ === 'quadratisch' ? p : g.typ === 'division' ? g.quotient : new Polynom(p.k.slice(g.k || 0)); const nn = rest.normiert(); antw = { p: nn.koef(1).toString(), q: nn.koef(0).toString() }; }
    if (s.id === 'zl') { const nn = p.normiert(); const zl = pq(nn.koef(2), nn.koef(0)).loesungen; antw = zl.length ? { keine: false, werte: zl.map(txt) } : { keine: true, werte: [] }; }
    if (s.id === 'raten') { const r = a.loesungen.find((z) => z.rational && z.r.ganz); antw = { x0: r.r.toString() }; }
    if (s.id === 'div') antw = { t: g.quotient.toString() };
    if (s.id === 'L') antw = a.loesungen.length ? { keine: false, werte: a.loesungen.map(txt) } : { keine: true, werte: [] };
    const r = s.pruefe(antw, ctx);
    if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', g.typ, s.id, JSON.stringify(antw), r.hinweis, a.tex); break; }
    ctx.antworten[s.id] = r.wert ?? antw;
  }
  for (const z of a.loesungen) if (Math.abs(p.wert(z.wert)) > 1e-7) { fehler++; console.log('falsch', a.tex); }
  if (!loesbar(a)) { fehler++; }
}
function loesbar(a) { return a.loesungen.every((z) => z.tex); }
console.log(fehler ? `Nullstellen: ${fehler} Fehler` : `Nullstellen: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
