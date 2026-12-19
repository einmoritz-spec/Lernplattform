import { neueAufgabe as nv, Phi } from '../js/trainer/normalverteilung/index.js';
import { neueAufgabe as kg } from '../js/trainer/kreisgleichung/index.js';
import { neueAufgabe as ae } from '../js/trainer/aenderungsraten/index.js';
import { neueAufgabe as au } from '../js/trainer/aufleiten/index.js';
let fehler = 0, n = 0;
if (Math.abs(Phi(1.96) - 0.9750) > 1e-4 || Math.abs(Phi(-1) - 0.1587) > 1e-4) { fehler++; console.log('Phi'); }
for (const art of [undefined, 'A', 'B', 'C', 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 400); i++) {
  for (const [name, f] of [['nv', nv], ['kg', kg], ['ae', ae], ['au', au]]) {
    const ARTN = { nv: { A: 'einseitig', B: 'intervall', C: 'quantil' }, kg: { A: 'ablesen', B: 'ergaenzung', C: 'lage' }, ae: { A: 'funktion', B: 'sachaufgabe', C: 'funktion' }, au: {} }[name];
    const a = f(stufe, art === 'mix' ? 'mix' : ARTN[art]), w = a.werte; const ctx = { antworten: {} }; let s;
    if (name === 'kg' && stufe === 'schwer') { const d = w.dG, r = w.r; const ok = w.art === 'tangente' ? Math.abs(d - r) < 1e-3 : w.art === 'sekante' ? d < r - 1e-3 : d > r + 1e-3; if (!ok) { fehler++; console.log('Lage Gerade', w.art, d, r); } }
    while ((s = a.naechster(ctx))) {
      n++;
      let antw;
      if (name === 'nv') antw = { le: { p: w.P.le.toFixed(4) }, ge: { p: w.P.ge.toFixed(4) }, zw: { p: (w.P.zw * 100).toFixed(2) + '%' }, sig: { p: w.P.sig.toFixed(3) }, quantil: { c: w.q.toFixed(2) } }[s.id];
      if (name === 'kg') antw = { M: { x: String(w.a), y: String(w.b) }, r: { r: w.r.toFixed(2) }, P: w.lageP, g: w.art }[s.id];
      if (name === 'ae') { const f2 = (x) => w.p.wert(x); antw = { werte: { a: String(f2(w.x1)), b: String(f2(w.x2)) }, ms: { m: w.ms.toFixed(3) }, mt: { m: w.mt.toFixed(3) }, hoch: { t: String(w.sach?.tS) } }[s.id]; }
      if (name === 'au') antw = { ex: w.doppelt ? { keine: true, werte: [] } : { keine: false, werte: w.ex.map((x) => String(x.wert)) }, art: Object.fromEntries(w.ex.map((x, j) => [j, w.art(x.wert)])), wp: { keine: false, werte: [String((w.p + w.q) / 2)] }, mono: w.f.wert(w.q + 1) > 0 ? 'steigt' : 'faellt' }[s.id];
      const r = s.pruefe(antw, ctx);
      if (!r.ok) { fehler++; if (fehler < 8) console.log('✗', name, stufe, s.id, JSON.stringify(antw), r.hinweis); break; }
      ctx.antworten[s.id] = r.wert ?? antw; a.nachSchritt(s.id);
    }
  }
}
console.log(fehler ? `Oberstufe 2: ${fehler} Fehler` : `Oberstufe 2: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
