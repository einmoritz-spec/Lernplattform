import { neueAufgabe as rat } from '../js/trainer/rationale/index.js';
import { neueAufgabe as wur } from '../js/trainer/wurzeln/index.js';
import { neueAufgabe as bt } from '../js/trainer/bruchterme/index.js';
import { neueAufgabe as kr } from '../js/trainer/kreis/index.js';
import { neueAufgabe as lp } from '../js/trainer/laplace/index.js';
import { neueAufgabe as bd } from '../js/trainer/baumdiagramm/index.js';
import { neueAufgabe as st } from '../js/trainer/strahlensaetze/index.js';
import { neueAufgabe as pa } from '../js/trainer/parabeln/index.js';
import { neueAufgabe as bp } from '../js/trainer/boxplot/index.js';
import { musterAntwort } from './antwort.js';
let fehler = 0, n = 0;
const frac = (x) => { for (let d = 1; d <= 2000; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-9) return `${Math.round(x * d)}/${d}`; return String(+x.toFixed(4)).replace('.', ','); };
const ausTex = (t) => t.replace(/^.*= /, '').replace(/\\\)$/, '').replace(/\^\{(\d+)\}/g, '^$1').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)').replace(/\\left\(|\\right\)/g, '').replace(/\s/g, '');
const tt = (b) => b.text().replace('−', '-');
for (const [name, f] of Object.entries({ rat, wur, bt, kr, lp, bd, st, pa, bp })) for (const art of [undefined, 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 100 : 300); i++) {
  const a = f(stufe, art), w = a.werte; const ctx = { antworten: {} }; let s, j = 0;
  while ((s = a.naechster(ctx))) {
    n++;
    let antw;
    if (s.id.startsWith('t') && w.teile) {
      const t = w.teile[j++];
      antw = { v: t.art === 'term' ? ausTex(t.loesung) : t.art === 'wurzel' ? t._wurzel : frac(t._wert) };
    } else if (name === 'st' && !w?.L) antw = s.eingabe.art === 'auswahl' ? s._soll : Object.fromEntries(s._soll.map((v, k) => [`v${k}`, String(+v.toFixed(4)).replace('.', ',')]));
    else if (name === 'st') antw = s.id === 'satz' ? 'r' : { x: w.L[w.gesucht].toFixed(2) };
    else if (name === 'pa') antw = { s: { x: tt(w.d), y: tt(w.e) }, a: { a: tt(w.a) }, form: { f: `${tt(w.a)}*(x-(${tt(w.d)}))^2+(${tt(w.e)})` }, nst: String(w.nst) }[s.id];
    else if (name === 'bp' && w?.mw !== undefined) antw = { minmax: { a: String(w.mn), b: String(w.mx) }, median: { m: String(w.q2) }, quartile: { a: String(w.q1), b: String(w.q3) }, streu: { a: String(w.mx - w.mn), b: String(w.q3 - w.q1) }, mittel: { m: w.mw.toFixed(2) } }[s.id];
    if (name === 'bp' && (antw === undefined || !w?.q2)) antw = musterAntwort(s, a, ctx);
    const r = s.pruefe(antw, ctx);
    if (!r.ok) { fehler++; if (fehler < 10) console.log('✗', name, stufe, s.id, JSON.stringify(antw), r.hinweis, w.teile?.[j - 1]?.tex); break; }
    ctx.antworten[s.id] = r.wert ?? antw; a.nachSchritt?.(s.id);
  }
}
console.log(fehler ? `Kl. 7–9: ${fehler} Fehler` : `Kl. 7–9: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
