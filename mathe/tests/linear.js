import { steigungAufgabe, geradenAufgabe, schnittAufgabe } from '../js/trainer/lineare-funktionen/index.js';
let fehler = 0, n = 0;
const t = (b) => b.text().replace('−', '-');
for (const [name, f] of [['Steigung', steigungAufgabe], ['Gerade', geradenAufgabe], ['Schnitt', schnittAufgabe]]) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 400; i++) {
  const a = f(stufe), w = a.werte;
  if (name === 'Steigung' && (w.y1.n !== 1 || w.y2.n !== 1)) { fehler++; console.log('kein Gitterpunkt', w); }
  if (name === 'Schnitt' && !w.parallel && Math.abs(w.m1.wert * w.xs.wert + w.n1.wert - (w.m2.wert * w.xs.wert + w.n2.wert)) > 1e-9) { fehler++; console.log('Schnitt falsch'); }
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) {
    n++;
    const antw = { m: { m: t(w.m || w.m1) }, n: { n: t(w.n || w.n1) }, f: { f: `${t(w.m || w.m1)}*x+(${t(w.n || w.n1)})` }, x: { x: w.xs && t(w.xs) }, y: { y: w.ys && t(w.ys) }, art: w.parallel ? 'nein' : 'ja' }[s.id];
    const r = s.pruefe(antw, ctx);
    if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', name, stufe, s.id, antw, r.hinweis); break; }
    ctx.antworten[s.id] = r.wert ?? antw; a.nachSchritt(s.id);
  }
}
console.log(fehler ? `Lineare Funktionen: ${fehler} Fehler` : `Lineare Funktionen: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
