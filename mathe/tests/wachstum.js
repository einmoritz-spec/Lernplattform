import { arten as ARTEN, neueAufgabe } from '../js/trainer/wachstum/index.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 400); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte;
  if (w?.b === undefined || w.tZiel === undefined) continue; // neue Arten: tests/muster.js
  const antw = { a: { a: String(w.a) }, b: { b: String(w.b).replace('.', ',') }, term: { t: `${w.a}*${w.b}^t` }, wert: { w: w.wert.toFixed(w.rund) }, zeit: { t: w.tZiel.toFixed(2) } };
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗', s.id, antw[s.id], r.hinweis, a.text); break; } }
  // typischer Fehler wird erkannt
  const a2 = neueAufgabe(stufe); const c2 = { antworten: {} }; a2.naechster(c2); const sb = a2.naechster(c2);
  const p = Math.round(Math.abs(a2.werte.b - 1) * 10000) / 100;
  if (sb.pruefe({ b: String(p) }).ok) { fehler++; console.log('p als Faktor akzeptiert'); }
}
console.log(fehler ? `Wachstum: ${fehler} Fehler` : `Wachstum: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
