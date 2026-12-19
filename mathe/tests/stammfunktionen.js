import { arten as ARTEN, neueAufgabe } from '../js/trainer/stammfunktionen/index.js';
import { stammGleich } from '../js/trainer/gemeinsam.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 400); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte;
  const antw = { F: { F: w.F + '+C' }, C: { C: String(+w.C.toFixed(4)) } };
  w.teile.forEach((t, j) => { antw[`s${j}`] = { s: t.F }; });
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗', s.id, antw[s.id], r.hinweis, a.tex); break; } }
  // Ableitung statt Stammfunktion wird nicht akzeptiert
  for (const t of w.teile) if (t.abl && t.abl !== '0' && stammGleich(t.abl, t.F)) { fehler++; console.log('Ableitung akzeptiert', t); }
}
console.log(fehler ? `Stammfunktionen: ${fehler} Fehler` : `Stammfunktionen: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
