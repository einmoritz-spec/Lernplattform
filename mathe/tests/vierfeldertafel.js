import { arten as ARTEN, neueAufgabe } from '../js/trainer/vierfeldertafel/index.js';
let fehler = 0, n = 0, unab = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 500); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte; if (w.istUnab) unab++;
  const V = w.voll; const sum = V[2][2];
  if (Math.abs(V[0][2] + V[1][2] - sum) > 1e-9 || Math.abs(V[2][0] + V[2][1] - sum) > 1e-9 || (!w.absolut && Math.abs(sum - 1) > 1e-9)) { fehler++; console.log('Summen'); }
  if (w.absolut && V.flat().some((x) => !Number.isInteger(x) || x < 0)) { fehler++; console.log('nicht ganzzahlig', V); }
  const tab = {}; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const k = `r${r}c${c}`; if (!(k in w.fest)) tab[k] = String(+V[r][c].toFixed(6)).replace('.', ','); }
  const antw = { tab, schnitt: { p: String(w.pAB) }, bedingt: { p: w.PaB.toFixed(4) }, bayes: { p: w.PbA.toFixed(4) }, gegen: { p: (w.PnbnA * 100).toFixed(2) + ' %' }, unab: w.istUnab ? 'ja' : 'nein' };
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, s.id, antw[s.id], r.hinweis); break; } }
}
console.log(fehler ? `Vierfeldertafel: ${fehler} Fehler` : `Vierfeldertafel: alles richtig (${n} Schritte, ${unab} unabhängig)`);
if (fehler) process.exitCode = 1;
