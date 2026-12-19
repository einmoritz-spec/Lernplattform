import { neueAufgabe, arten } from '../js/trainer/lgs/index.js';
const W = (r) => ({ a: String(r[0]), b: String(r[1]), c: String(r[2]), d: String(r[3]) });
let fehler = 0, n = 0;
const zaehl = { eindeutig: 0, keine: 0, unendlich: 0 };
for (const aart of [undefined, 'mix', ...arten.map((x) => x.id)]) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (aart ? 100 : 500); i++) {
  const a = neueAufgabe(stufe, aart), { Z, L, art } = a.werte; zaehl[art]++;
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) {
    n++;
    let antw;
    if (s.id === 'art') antw = art;
    else if (s.id === 'loes') antw = { x: String(L[0]), y: String(L[1]), z: String(L[2]) };
    else antw = W(s.loesungWert.map((v) => v * (i % 2 ? -2 : 1)));
    const r = s.pruefe(antw, ctx);
    if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, s.id, antw, r.hinweis, Z); break; }
    ctx.antworten[s.id] = r.wert ?? antw;
  }
  // Probe: Lösung erfüllt System
  if (art === 'eindeutig' && Z.some((z) => z[0] * L[0] + z[1] * L[1] + z[2] * L[2] !== z[3])) { fehler++; console.log('Lösung falsch'); }
  // Fehler: Rechte Seite vergessen
  const b = neueAufgabe(stufe), c = { antworten: {} }, q = b.naechster(c);
  const r = [...q.loesungWert]; r[3] += 1;
  if (q.pruefe(W(r), c).ok) { fehler++; console.log('falsche rechte Seite akzeptiert'); }
}
console.log(fehler ? `LGS: ${fehler} Fehler` : `LGS: alles richtig (${n} Schritte, ${JSON.stringify(zaehl)})`);
if (fehler) process.exitCode = 1;
