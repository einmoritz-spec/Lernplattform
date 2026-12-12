import { neueAufgabe as abst } from '../js/trainer/abstaende/index.js';
import { neueAufgabe as formen } from '../js/trainer/ebenenformen/index.js';
import * as R from '../js/core/raum.js';
let fehler = 0, n = 0;
const P = (p) => ({ x: String(p[0]), y: String(p[1]), z: String(p[2]) });
const V = (v, k) => Object.fromEntries(v.map((x, i) => [`${k}${i}`, String(x)]));
for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 500; i++) {
  const a = abst(stufe), w = a.werte;
  // Probe mit dem Kern
  if (w.art === 'pe' && Math.abs(R.punktEbene(w.P, { n: w.n, d: w.d0 }).abstand - w.dist) > 1e-9) { fehler++; console.log('PE'); }
  const antw = { betrag: { b: String(w.l) }, d: { d: w.dist.toFixed(3) }, t: { t: String(w.t0) }, F: w.F && P(w.F), n: w.n && V(w.n.map((x) => -2 * x), 'n') };
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 6) console.log('✗ Abstand', stufe, s.id, antw[s.id], r.hinweis); break; } a.nachSchritt?.(s.id); }
  const b = formen(stufe), f = b.werte;
  const k = f.d * 3;
  const antw2 = { uv: { ...V(f.u || [0, 0, 0], 'u'), ...V(f.v || [0, 0, 0], 'v') }, n: V(f.n.map((x) => 3 * x), 'n'), koord: { a: String(3 * f.n[0]), b: String(3 * f.n[1]), c: String(3 * f.n[2]), d: String(k) }, sp: f.achsen && Object.fromEntries(f.achsen.map(([x, v]) => [x, String(v)])) };
  if (f.achsen) for (const [, , p] of f.achsen) if (Math.abs(R.skalar(f.n, p) - f.d) > 1e-9) { fehler++; console.log('Spurpunkt liegt nicht in E'); }
  if (f.A && Math.abs(R.skalar(f.n, R.add(f.A, f.u)) - f.d) > 1e-9) { fehler++; console.log('B nicht in E'); }
  const c2 = { antworten: {} };
  while ((s = b.naechster(c2))) { n++; const r = s.pruefe(antw2[s.id], c2); if (!r.ok) { fehler++; if (fehler < 10) console.log('✗ Formen', stufe, s.id, antw2[s.id], r.hinweis); break; } b.nachSchritt(s.id); }
}
console.log(fehler ? `Abstände/Ebenen: ${fehler} Fehler` : `Abstände/Ebenen: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
