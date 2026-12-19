import { neueAufgabe } from '../js/trainer/kurvendiskussion/index.js';
let fehler = 0, n = 0;
const txt = (z) => z.text().replace(/−/g, '-');
const ptxt = (q) => ({ x: q.xTex.replace(/\\sqrt\{(\d+)\}/g, 'sqrt($1)').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)').replace(/\\approx /, ''), y: q.yTex.replace(/\\sqrt\{(\d+)\}/g, 'sqrt($1)').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)').replace(/\\approx /, '') });
for (const art of [undefined, 'extrema', 'wende', 'monotonie', 'symmetrie', 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 500); i++) {
  const a = neueAufgabe(stufe, art), L = a.loes;
  if (!L.hp.length && !L.tp.length) { fehler++; console.log('keine Extrema', a.tex); }
  if ([...L.hp, ...L.tp, ...L.wp].some((q) => /approx/.test(q.xTex + q.yTex))) { fehler++; if (fehler < 5) console.log('nicht exakt', a.tex, JSON.stringify([...L.hp, ...L.tp, ...L.wp].map((q) => [q.xTex, q.yTex]))); }
  const antw = {
    sym: L.sym, unendlich: { 0: L.plus, 1: L.minus }, y: { y: L.f0.toString() },
    ns: L.ns.length ? { keine: false, werte: L.ns.map(txt) } : { keine: true, werte: [] },
    abl: { a1: L.d1.toString(), a2: L.d2.toString() },
    hp: L.hp.length ? { keine: false, punkte: L.hp.map(ptxt) } : { keine: true, punkte: [] },
    tp: L.tp.length ? { keine: false, punkte: L.tp.map(ptxt) } : { keine: true, punkte: [] },
    wp: L.wp.length ? { keine: false, punkte: L.wp.map(ptxt) } : { keine: true, punkte: [] },
    mono: Object.fromEntries(L.steigt.map((s, k) => [k, s ? 'steigt' : 'faellt'])),
  };
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) {
    n++;
    const r = s.pruefe(antw[s.id], ctx);
    if (!r.ok) { fehler++; if (fehler < 8) console.log('✗', stufe, s.id, JSON.stringify(antw[s.id]), r.hinweis, a.tex); break; }
    a.nachSchritt(s.id);
  }
  // y-Werte stimmen
  for (const q of [...L.hp, ...L.tp, ...L.wp]) if (Math.abs(a.poly.wert(q.x) - q.y) > 1e-9) { fehler++; console.log('y falsch', a.tex); }
}
console.log(fehler ? `Kurvendiskussion: ${fehler} Fehler` : `Kurvendiskussion: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
