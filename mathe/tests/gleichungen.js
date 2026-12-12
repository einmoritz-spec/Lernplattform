import { neueAufgabe } from '../js/trainer/gleichungen/index.js';
let fehler = 0, n = 0;
for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 500; i++) {
  const a = neueAufgabe(stufe), x0 = a.werte.G.x0;
  const ctx = { antworten: {} }; let s, schritte = 0;
  while ((s = a.naechster(ctx))) {
    n++; schritte++;
    // Musterlösung als Text eintippen (mit Rechenbefehl)
    const t = s.loesung.replace(/^\\\(|\\\)$/g, '').replace(/\\frac\{(-?\d+)\}\{(\d+)\}/g, '($1/$2)').replace(/\\cdot/g, '*');
    const r = s.pruefe({ g: t + ' | Rechenbefehl' }, ctx);
    if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, s.id, t, r.hinweis, a.tex); break; }
    ctx.antworten[s.id] = r.wert;
  }
  if (schritte > 4) { fehler++; console.log('zu viele Schritte', a.tex, schritte); }
  const last = ctx.antworten[`u${schritte - 1}`];
  if (!last || Math.abs(last.R[1] - x0) > 1e-9) { fehler++; console.log('Ende falsch', a.tex, last); }
  // Fehler werden erkannt
  const b = neueAufgabe(stufe); const c = { antworten: {} }; const q = b.naechster(c);
  if (q.pruefe({ g: `x = ${b.werte.G.x0 + 1}` }).ok) { fehler++; console.log('falsche Lösung akzeptiert'); }
  if (!q.pruefe({ g: `x = ${b.werte.G.x0}` }).ok) { fehler++; console.log('direkte Lösung abgelehnt'); }
}
console.log(fehler ? `Gleichungen: ${fehler} Fehler` : `Gleichungen: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
