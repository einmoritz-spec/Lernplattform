// Aufgaben für quadratische Gleichungen – rückwärts aus den gewünschten Lösungen gebaut.

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';

const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const wahl = (l) => l[Math.floor(Math.random() * l.length)];
const nichtNull = (a, b) => { let z; do z = zufall(a, b); while (z === 0); return z; };
const aus = (...faktoren) => faktoren.reduce((p, q) => p.mal(q), new Polynom([1]));
const lin = (r) => new Polynom([Bruch.von(r).neg(), 1]);   // (x − r)

// Typen: rein · ausklammern · normal · allgemein · biquadratisch · umstellen
const STUFEN = {
  leicht: ['rein', 'ausklammern', 'normal', 'normal', 'normal'],
  mittel: ['rein', 'ausklammern', 'normal', 'allgemein', 'allgemein', 'normal'],
  schwer: ['allgemein', 'allgemein', 'biquadratisch', 'umstellen', 'umstellen', 'normal'],
};

export function erzeuge(stufe = 'mittel', art = null) {
  const typ = ['rein', 'ausklammern', 'normal', 'allgemein', 'biquadratisch', 'umstellen'].includes(art) ? art : wahl(STUFEN[stufe]);
  let poly, links = null, rechts = null;

  if (typ === 'rein') {
    // a·x² + c = 0
    const a = stufe === 'leicht' ? wahl([1, 1, 2, 3]) : wahl([1, 2, 3, 4, 5]);
    let k;
    if (stufe === 'leicht') k = wahl([1, 4, 9, 16, 25, 36, 49, 64, 81, 100]);
    else k = wahl([4, 9, 16, 25, 2, 3, 5, 7, 12, 18, -4]);
    poly = new Polynom([-a * k, 0, a]);
  } else if (typ === 'ausklammern') {
    // a·x² + b·x = 0  →  x(ax + b)
    const a = stufe === 'leicht' ? 1 : nichtNull(-4, 5);
    const r = stufe === 'leicht' ? nichtNull(-9, 9) : wahl([nichtNull(-8, 8), new Bruch(nichtNull(-7, 7), wahl([2, 3]))]);
    poly = aus(new Polynom([0, 1]), lin(r)).mal(a);
  } else if (typ === 'normal') {
    // x² + px + q = 0
    if (stufe === 'leicht') {
      let r1, r2; do { r1 = nichtNull(-8, 8); r2 = nichtNull(-8, 8); } while (r1 === r2 || r1 === -r2);
      poly = aus(lin(r1), lin(r2));
    } else {
      const fall = wahl(['ganz', 'doppelt', 'keine', 'wurzel', 'wurzel']);
      if (fall === 'ganz') { const r1 = nichtNull(-9, 9); const r2 = nichtNull(-9, 9); poly = aus(lin(r1), lin(r2)); }
      if (fall === 'doppelt') { const r = nichtNull(-7, 7); poly = aus(lin(r), lin(r)); }
      if (fall === 'keine') { const p = zufall(-6, 6); const q = Math.floor((p * p) / 4) + zufall(1, 6); poly = new Polynom([q, p, 1]); }
      if (fall === 'wurzel') {
        let p, q;
        do { p = zufall(-8, 8); q = zufall(-12, 8); } while ((p * p) / 4 - q <= 0 || Number.isInteger(Math.sqrt((p * p) / 4 - q) * 2));
        poly = new Polynom([q, p, 1]);
      }
    }
  } else if (typ === 'allgemein') {
    // a·x² + bx + c = 0 mit a ≠ 1
    const a = wahl([2, 3, 4, 5, -1, -2, -3, 0.5]);
    if (stufe === 'schwer' && Math.random() < 0.4) {
      let p, q; do { p = zufall(-6, 6); q = zufall(-8, 6); } while ((p * p) / 4 - q <= 0 || Number.isInteger(Math.sqrt((p * p) / 4 - q) * 2));
      poly = new Polynom([q, p, 1]).mal(a);
    } else {
      const r1 = wahl([nichtNull(-6, 6), new Bruch(nichtNull(-5, 5), 2)]);
      let r2; do r2 = nichtNull(-6, 6); while (Bruch.von(r1).eq(r2));
      poly = aus(lin(r1), lin(r2)).mal(a);
    }
  } else if (typ === 'biquadratisch') {
    // x⁴ + px² + q = 0 aus z-Lösungen
    const z1 = wahl([1, 4, 9, 16]);
    const z2 = wahl([4, 9, 16, 25, -1, -4, 0]);
    if (z1 === z2) return erzeuge(stufe, art);
    poly = aus(new Polynom([-z1, 0, 1]), new Polynom([-z2, 0, 1])).mal(wahl([1, 1, 2]));
  } else {
    // umstellen: Lösungen fest, Gleichung „unordentlich“ verteilt
    const r1 = nichtNull(-6, 6); let r2; do r2 = nichtNull(-6, 6); while (r2 === r1);
    const a = wahl([1, 2, -1, 3]);
    poly = aus(lin(r1), lin(r2)).mal(a);
    const form = wahl(['seiten', 'produkt']);
    if (form === 'produkt') {
      // x·(x + m) = k
      const m = poly.normiert().koef(1);
      const k = poly.normiert().koef(0).neg();
      poly = poly.normiert();
      links = `x\\left(x ${m.vz < 0 ? '-' : '+'} ${m.abs().tex()}\\right)`;
      if (m.null) links = 'x^{2}';
      rechts = k.tex();
    } else {
      // Teile auf beide Seiten verteilen
      const d = new Polynom([zufall(-6, 6), nichtNull(-4, 4)]);
      const L = poly.add(d), R = d;
      links = L.tex(); rechts = R.tex();
    }
  }

  return { typ, poly, links: links ?? poly.tex(), rechts: rechts ?? '0' };
}
