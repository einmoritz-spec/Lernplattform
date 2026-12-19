import { arten as ARTEN, neueAufgabe } from '../js/trainer/lagebeziehungen/index.js';
import * as R from '../js/core/raum.js';
let fehler = 0, n = 0; const arten = {};
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 500); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte; arten[w.typ + ':' + w.art] = (arten[w.typ + ':' + w.art] || 0) + 1;
  // Probe gegen den Geometrie-Kern
  if (w.typ === 'gg') { const l = R.geradeGerade(w.g, w.h); if (l.art !== w.art) { fehler++; console.log('Art falsch', w.art, l.art); } if (w.S && R.betrag(R.sub(w.S, R.add(w.g.p, R.mal(w.g.v, w.t0)))) > 1e-9) { fehler++; console.log('S/t0'); } }
  else { const l = R.geradeEbene(w.g, { n: w.n, d: w.d }); if (l.art !== w.art) { fehler++; console.log('Art GE falsch', w.art, l.art); } }
  const P = (p) => ({ x: String(p[0]), y: String(p[1]), z: String(p[2]) });
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) {
    n++;
    let antw = s.loesungWert;
    if (s.id === 'ts') antw = { t: String(w.t0), s: String(w.s0) };
    if (s.id === 'S') antw = P(w.S);
    if (s.id === 'nv') antw = { s: String(w.nv) };
    if (s.id === 't') antw = { t: String(w.t0) };
    if (s.id === 'winkel') antw = { w: w.winkel.toFixed(1) };
    const r = s.pruefe(antw, ctx);
    if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, s.id, antw, r.hinweis); break; }
    ctx.antworten[s.id] = r.wert ?? antw;
  }
  if (!ctx.antworten.lage) { fehler++; console.log('kein Ergebnisschritt', w.typ, w.art); }
}
console.log(fehler ? `Lagebeziehungen: ${fehler} Fehler` : `Lagebeziehungen: alles richtig (${n} Schritte, ${JSON.stringify(arten)})`);
if (fehler) process.exitCode = 1;
