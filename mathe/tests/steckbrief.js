import { arten as ARTEN, neueAufgabe, zeile, zeileText } from '../js/trainer/steckbrief/index.js';
let fehler = 0, n = 0;
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 400); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte;
  // Probe: Bedingungen erfüllt
  for (const b of w.bed) { const z = zeile(w.g, b.k, b.x); const v = z.reduce((s, c, j) => s + c * w.koef[j].wert, 0); if (Math.abs(v - b.w) > 1e-9) { fehler++; console.log('Bedingung falsch', b, a.text); } }
  const antw = { grad: String(w.g), abl: w.g === 2 ? { a1: '2ax+b' } : { a1: '3ax²+2bx+c', a2: '6ax+2b' }, lgs: Object.fromEntries(w.vars.map((v, j) => [v, w.koef[j].text().replace(/−/g, '-')])), term: { t: w.p.toString() } };
  w.bed.forEach((b, j) => { antw[`b${j}`] = { l: zeileText(zeile(w.g, b.k, b.x)) }; });
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 5) console.log('✗', s.id, antw[s.id], r.hinweis, a.text); break; } }
}
console.log(fehler ? `Steckbrief: ${fehler} Fehler` : `Steckbrief: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
