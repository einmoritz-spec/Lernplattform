// Längsschnitt durch eine Spule: Feldlinien aus dem Feld vieler Kreisströme berechnet, B innen = μ0·μr·N·I/l
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const MU0 = 4e-7 * Math.PI, R = 1; // Spulenradius als Längeneinheit
// Feld (entlang der Achse x, quer y) eines Kreisrings bei x = x0, durch Aufsummieren kurzer Leiterstücke (Biot-Savart)
const W = Array.from({ length: 40 }, (_, i) => [Math.cos(((i + 0.5) * Math.PI) / 40), Math.sin(((i + 0.5) * Math.PI) / 40)]);
function feld(ringe, x, y) {
  let u = 0, v = 0;
  for (const x0 of ringe) {
    const dx = x - x0;
    for (const [c, s] of W) { const r2 = dx * dx + (y - R * c) ** 2 + (R * s) ** 2, k = 1 / Math.max(0.02, r2) ** 1.5; u += (R - y * c) * k; v += dx * c * k; }
  }
  return [u, v];
}
function linie(ringe, y0, richtung, xm, ym) {
  const p = [[0, y0]]; let x = 0, y = y0; const h = 0.09;
  for (let i = 0; i < 260; i++) {
    let [u, v] = feld(ringe, x, y), l = Math.hypot(u, v);
    [u, v] = feld(ringe, x + (richtung * h * u) / (2 * l), y + (richtung * h * v) / (2 * l)); l = Math.hypot(u, v);
    x += (richtung * h * u) / l; y += (richtung * h * v) / l; p.push([x, y]);
    if (Math.abs(x) > xm || Math.abs(y) > ym) break;
  }
  return p;
}
const cache = new Map();
function linien(halb, xm, ym) {
  const key = `${halb.toFixed(2)} ${xm.toFixed(1)} ${ym.toFixed(1)}`;
  if (!cache.has(key)) {
    const ringe = Array.from({ length: 12 }, (_, i) => -halb + (2 * halb * i) / 11), l = [];
    for (const y0 of [0, 0.25, -0.25, 0.5, -0.5, 0.72, -0.72]) l.push([...linie(ringe, y0, -1, xm, ym).reverse(), ...linie(ringe, y0, 1, xm, ym).slice(1)]);
    cache.set(key, l);
  }
  return cache.get(key);
}
const SATT = 1.8; // Eisen sättigt, darüber wächst B kaum noch
const roh = (s) => (MU0 * (s.kern === 'eisen' ? 500 : 1) * s.N * s.I) / (s.l / 100);
const B = (s) => Math.max(-SATT, Math.min(SATT, roh(s)));
export default (el) => sim(el, {
  alt: 'Längsschnitt durch eine stromdurchflossene Spule mit Feldlinien. Innen verlaufen sie parallel.',
  hoehe: (b) => Math.max(250, Math.min(340, b * 0.55)),
  wahl: [{ id: 'kern', name: 'Kern', werte: { luft: 'Luft', eisen: 'Eisen (μr = 500)' }, wert: 'luft' }],
  regler: [{ id: 'I', name: 'Stromstärke I', min: -3, max: 3, schritt: 0.5, wert: 2, einheit: 'A' }, { id: 'N', name: 'Windungszahl N', min: 100, max: 1000, schritt: 100, wert: 500 }, { id: 'l', name: 'Spulenlänge l', min: 20, max: 60, schritt: 5, wert: 40, einheit: 'cm' }],
  anzeige: (s) => { const b = Math.abs(B(s)); return [['Flussdichte im Inneren', Math.abs(roh(s)) > SATT ? `etwa ${de(SATT)} T (gesättigt)` : b >= 0.1 ? `${de(b, 2)} T` : `${de(b * 1000, 2)} mT`], ['Nordpol', s.I > 0 ? 'rechts' : s.I < 0 ? 'links' : 'kein Feld']]; },
  zeichne(c, s) {
    const k = Math.min(c.h / 5.2, c.b / 7.2), mx = c.b / 2, my = c.h / 2, halb = (s.l / 60) * 2.3, P = (x, y) => [mx + x * k, my - y * k];
    if (s.kern === 'eisen') { c.ctx.globalAlpha = 0.45; c.kasten(mx - (halb + 0.15) * k, my - 0.82 * k, (2 * halb + 0.3) * k, 1.64 * k, c.F.metall); c.ctx.globalAlpha = 1; }
    const r = Math.sign(s.I);
    if (r) {
      // Dichte der Linien wächst mit |B| (nur angedeutet)
      const n = s.kern === 'eisen' ? 7 : Math.max(1, Math.min(7, 1 + 2 * Math.round(Math.sqrt(Math.abs(B(s)) * 1000))));
      for (const p of linien(halb, c.b / 2 / k + 0.3, c.h / 2 / k + 0.3).slice(0, n)) {
        c.zug(p.map(([x, y]) => P(x, y)), c.F.tuerkis, 1.6);
        const i = p.findIndex(([x]) => x > 0);
        if (i > 0) { const [x, y] = P(...p[i]); c.zug([[x + 7 * r, y], [x - 4 * r, y - 5], [x - 4 * r, y + 5]], c.F.tuerkis, 0, { zu: true, fuell: c.F.tuerkis }); }
      }
      const e = (halb + 0.45) * k;
      c.text(r > 0 ? 'S' : 'N', mx - e, my - 1.55 * k, { fett: true, gr: 18, farbe: r > 0 ? c.F.gruen : c.F.rot, grund: true });
      c.text(r > 0 ? 'N' : 'S', mx + e, my - 1.55 * k, { fett: true, gr: 18, farbe: r > 0 ? c.F.rot : c.F.gruen, grund: true });
    }
    // Windungen im Schnitt: oben kommt der Strom bei I > 0 aus dem Bild, unten geht er hinein
    const n = Math.round(5 + s.N / 100), q = Math.min(8, (halb * k) / n);
    for (let i = 0; i < n; i++) for (const oben of [1, -1]) {
      const [x, y] = P(-halb + (2 * halb * i) / (n - 1), oben * R);
      c.kreis(x, y, q, c.F.karte, c.F.orange, 2);
      if (r * oben > 0) c.kreis(x, y, q * 0.38, c.F.orange);
      if (r * oben < 0) { const a = q * 0.62; c.linie(x - a, y - a, x + a, y + a, c.F.orange, 1.8); c.linie(x - a, y + a, x + a, y - a, c.F.orange, 1.8); }
    }
  },
});
