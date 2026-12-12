import { neueAufgabe as terme } from '../js/trainer/terme/index.js';
import { neueAufgabe as bino } from '../js/trainer/binomisch/index.js';
import { neueAufgabe as proz } from '../js/trainer/prozent/index.js';
let fehler = 0, n = 0;
const ausTex = (t) => t.replace(/^\\\(.*? = /, '').replace(/\\\)$/, '').replace(/\^\{(\d+)\}/g, '^$1').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)').replace(/\s/g, '');
for (const [name, f] of [['Terme', terme], ['Binomisch', bino], ['Prozent', proz]]) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 400; i++) {
  const a = f(stufe); const ctx = { antworten: {} }; let s, j = 0;
  while ((s = a.naechster(ctx))) {
    n++;
    const t = a.werte.teile[j++];
    const antw = t.art === 'term' ? ausTex(t.loesung) : String(+t._wert.toFixed(4)).replace('.', ',');
    const r = s.pruefe({ v: antw }, ctx);
    if (!r.ok) { fehler++; if (fehler < 8) console.log('✗', name, stufe, t.tex, '|', antw, '|', r.hinweis); break; }
    // unvereinfachte Aufgabe selbst darf nicht akzeptiert werden
    if (t.art === 'term') {
      const roh = ausTex(`\\(${t.tex} = ${t.tex}\\)`).replace(/\\cdot/g, '*');
      const r2 = s.pruefe({ v: roh }, ctx);
      if (r2.ok && roh !== antw) { fehler++; if (fehler < 12) console.log('Aufgabe selbst akzeptiert', name, stufe, roh); }
    }
  }
}
console.log(fehler ? `Terme/Prozent: ${fehler} Fehler` : `Terme/Prozent: alles richtig (${n} Teilaufgaben)`);
if (fehler) process.exitCode = 1;
