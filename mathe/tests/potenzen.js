import * as P from '../js/trainer/potenzen/index.js';
import * as L from '../js/trainer/logarithmen/index.js';
import * as E from '../js/trainer/expgleichungen/index.js';
let fehler = 0, n = 0;
const fmt = (v) => String(+(+v).toFixed(4)).replace('.', ',');
for (const [name, M] of [['Potenzen', P], ['Logarithmen', L], ['Exponentialgl.', E]]) for (const art of [undefined, 'mix', ...M.arten.map((x) => x.id)]) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 400); i++) {
  const a = M.neueAufgabe(stufe, art); const ctx = { antworten: {} }; let s, j = 0;
  if (a.werte.teile.length < 2) { fehler++; console.log('✗ zu wenige Teile', name, art, stufe); }
  while ((s = a.naechster(ctx))) {
    n++;
    const t = a.werte.teile[j++];
    const antw = t._werte ? Object.fromEntries(t._werte.map((v, k) => [`v${k}`, fmt(v)])) : { v: t.art === 'term' ? soll(t) : fmt(zielwert(t)) };
    if (/NaN|undefined|Infinity/.test(JSON.stringify([s.frage, s.loesung, s.eingabe]))) { fehler++; console.log('✗ Text', name, art, s.frage, s.loesung); }
    if (t._werte && s.pruefe(Object.fromEntries(t._werte.map((v, k) => [`v${k}`, fmt(v + 1)])), ctx).ok) { fehler++; console.log('✗ falsch akzeptiert', name, art, s.frage); }
    const r = s.pruefe(antw, ctx);
    if (!r.ok) { fehler++; if (fehler < 8) console.log('✗', name, art, stufe, t.tex, JSON.stringify(antw), r.hinweis); break; }
  }
}
function soll(t) { return t._soll; }
function zielwert(t) { return t._wert; }
console.log(fehler ? `Potenzen/Logs: ${fehler} Fehler` : `Potenzen/Logs: alles richtig (${n} Teilaufgaben)`);
if (fehler) process.exitCode = 1;
