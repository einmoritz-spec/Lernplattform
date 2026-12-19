import { neueAufgabe, arten as ARTEN } from '../js/trainer/trigonometrie/index.js';
let fehler = 0, n = 0;
const RAD = Math.PI / 180;
for (const art of [undefined, ...(ARTEN || []).map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 60 : 500); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte, T = w.T || w.D;
  // Probe: Dreieck konsistent (Kosinussatz und Winkelsumme)
  const c2 = T.a ** 2 + T.b ** 2 - 2 * T.a * T.b * Math.cos(T.gamma * RAD);
  if (Math.abs(c2 - T.c ** 2) > 1e-6 * T.c ** 2 || Math.abs(T.alpha + T.beta + T.gamma - 180) > 1e-6) { fehler++; console.log('inkonsistent', stufe, T); }
  if (Math.abs(T.a / Math.sin(T.alpha * RAD) - T.c / Math.sin(T.gamma * RAD)) > 1e-6) { fehler++; console.log('Sinussatz', T); }
  const antw = { fkt: null, satz: null };
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) {
    n++;
    let x = s.loesungWert;
    if (s.id === 'wert') x = { x: T[w.gesucht[0]].toFixed(2) };
    if (s.id === 'rest') { const k = ['a', 'b', 'c'].find((q) => !w.bekannt.includes(q) && !w.gesucht.includes(q)); x = { x: T[k].toFixed(2), b: T.beta.toFixed(1) }; }
    if (['alpha', 'gamma', 'c', 'a'].includes(s.id)) x = { x: T[s.id].toFixed(2), w: T.alpha.toFixed(1) };
    const r = s.pruefe(x, ctx);
    if (!r.ok) { fehler++; if (fehler < 8) console.log('✗', stufe, s.id, x, r.hinweis, w.fall, T); break; }
    a.nachSchritt(s.id);
  }
}
console.log(fehler ? `Trigonometrie: ${fehler} Fehler` : `Trigonometrie: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
