import { arten as ARTEN, neueAufgabe } from '../js/trainer/parameter-erkennen/index.js';
let fehler = 0, n = 0;
const s = (v) => `(${v})`;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 400); i++) {
  const a = neueAufgabe(stufe, art), g = a.g;
  const G = { quadratisch: `(x-${s(g.c)})^2`, kubisch: `(x-${s(g.c)})^3`, wurzel: `sqrt(x-${s(g.c)})`, exp: `${g.b}^x`, sin: `sin(${g.b}*(x-${s(g.c)}))`, log: `log2(x-${s(g.c)})` }[g.klasse];
  const term = `${s(g.a)}*${G}+${s(g.d)}`;
  const antw = { klasse: g.klasse, cd: { c: String(g.c), d: String(g.d) }, a: { a: String(g.a) }, d: { d: String(g.d) }, b: { b: String(g.b) }, c: { c: String(g.c + (g.T || 0) * (Math.random() < 0.5 ? 1 : 0)) }, term: { t: term } };
  const ctx = { antworten: {} }; let st;
  while ((st = a.naechster(ctx))) {
    n++;
    const r = st.pruefe(antw[st.id], ctx);
    if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', g.klasse, st.id, JSON.stringify(antw[st.id]), r.hinweis, g.tex); break; }
  }
  // Punkte liegen auf dem Graphen
  for (const p of a.grafik.punkte) if (Math.abs(g.f(p.x) - p.y) > 1e-9) { fehler++; console.log('Punkt nicht auf Graph', g.tex); }
}
console.log(fehler ? `Parameter: ${fehler} Fehler` : `Parameter: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
