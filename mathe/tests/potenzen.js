import { neueAufgabe as pot } from '../js/trainer/potenzen/index.js';
import { neueAufgabe as log } from '../js/trainer/logarithmen/index.js';
import { neueAufgabe as expg } from '../js/trainer/expgleichungen/index.js';
let fehler = 0, n = 0;
for (const [name, f] of [['Potenzen', pot], ['Logarithmen', log], ['Exponentialgl.', expg]]) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 400; i++) {
  const a = f(stufe); const ctx = { antworten: {} }; let s, j = 0;
  while ((s = a.naechster(ctx))) {
    n++;
    const t = a.werte.teile[j++];
    const antw = t.art === 'term' ? soll(t) : String(+zielwert(t).toFixed(4)).replace('.', ',');
    const r = s.pruefe({ v: antw }, ctx);
    if (!r.ok) { fehler++; if (fehler < 8) console.log('✗', name, stufe, t.tex, antw, r.hinweis); break; }
  }
}
function soll(t) { return t._soll; }
function zielwert(t) { return t._wert; }
console.log(fehler ? `Potenzen/Logs: ${fehler} Fehler` : `Potenzen/Logs: alles richtig (${n} Teilaufgaben)`);
if (fehler) process.exitCode = 1;
