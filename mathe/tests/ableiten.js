import { neueAufgabe } from '../js/trainer/ableiten/index.js';
import { einlesen, auswerten } from '../js/core/ausdruck.js';
let fehler = 0, n = 0;
// numerische Kontrolle: abl ist wirklich die Ableitung von f
const pruefAbl = (f, abl) => { for (const x of [0.7, 1.3, 2.1]) { const h = 1e-5; const F = einlesen(f), A = einlesen(abl); const num = (auswerten(F, { x: x + h }) - auswerten(F, { x: x - h })) / (2 * h); if (Math.abs(num - auswerten(A, { x })) > 1e-4 * Math.max(1, Math.abs(num))) return false; } return true; };
for (const art of [undefined, 'potenz', 'wurzelbruch', 'trigexp', 'produkt', 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 120 : 500); i++) {
  const a = neueAufgabe(stufe, art);
  if (!pruefAbl(a.f, a.loesung)) { fehler++; console.log('falsche Ableitung', a.f, a.loesung); }
  if (a.teile) for (const t of a.teile) if (!pruefAbl(t.a, t.abl)) { fehler++; console.log('Summand falsch', t.a, t.abl); }
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) {
    n++;
    let antw;
    if (s.id === 'uv') { const m = /u = (.*?)\\\)/.exec(s.frage); antw = null; }
    if (s.id.startsWith('s')) antw = { t: a.teile[+s.id.slice(1)].abl };
    if (s.id === 'f1') antw = { t: a.loesung };
    if (s.id === 'uv') { ctx.antworten.uv = true; continue; }
    const r = s.pruefe(antw, ctx);
    if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, s.id, antw, r.hinweis, a.tex); break; }
    // falsche Typen werden abgelehnt
    if (s.id.startsWith('s') && a.teile[+s.id.slice(1)].abl !== '0' && !a.teile[+s.id.slice(1)].a.includes('e^x') && s.pruefe({ t: a.teile[+s.id.slice(1)].a }).ok) { fehler++; console.log('f statt f\' akzeptiert', a.teile[+s.id.slice(1)].a); }
  }
}
console.log(fehler ? `Ableiten: ${fehler} Fehler` : `Ableiten: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
