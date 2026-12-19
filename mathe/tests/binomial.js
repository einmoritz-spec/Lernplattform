import { arten as ARTEN, neueAufgabe, bin, kum } from '../js/trainer/binomial/index.js';
let fehler = 0, n = 0;
// Kern gegen bekannte Werte
if (Math.abs(bin(10, 0.5, 5) - 0.24609375) > 1e-12 || Math.abs(kum(10, 0.5, 10) - 1) > 1e-12) { fehler++; console.log('bin/kum'); }
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < (art ? 80 : 500); i++) {
  const a = neueAufgabe(stufe, art), w = a.werte;
  const antw = {
    gleich: { p: bin(w.n, w.p, w.k1).toFixed(4) }, hoechstens: { p: kum(w.n, w.p, w.kLe).toFixed(4) },
    mindestens: { p: (100 * (1 - kum(w.n, w.p, w.kGe - 1))).toFixed(2) + '%' }, zwischen: { p: (kum(w.n, w.p, w.b) - kum(w.n, w.p, w.a - 1)).toFixed(4) },
    kenn: { m: w.mu.toFixed(2), s: w.sigma.toFixed(2) }, mindestN: { n: String(w.nMin) },
  };
  // Probe: nMin ist minimal
  if (!(1 - (1 - w.p) ** w.nMin >= w.ziel - 1e-12 && 1 - (1 - w.p) ** (w.nMin - 1) < w.ziel)) { fehler++; console.log('nMin'); }
  const ctx = { antworten: {} }; let s;
  while ((s = a.naechster(ctx))) { n++; const r = s.pruefe(antw[s.id], ctx); if (!r.ok) { fehler++; if (fehler < 6) console.log('✗', stufe, s.id, antw[s.id], r.hinweis, a.tex); break; } a.nachSchritt(s.id); }
}
console.log(fehler ? `Binomial: ${fehler} Fehler` : `Binomial: alles richtig (${n} Schritte)`);
if (fehler) process.exitCode = 1;
