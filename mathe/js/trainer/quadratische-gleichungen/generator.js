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

// p und q so, dass die Lösungen irrational sind
function krumm() {
  let p, q;
  do { p = zufall(-8, 8); q = zufall(-12, 8); } while ((p * p) / 4 - q <= 0 || Number.isInteger(Math.sqrt((p * p) / 4 - q) * 2));
  return new Polynom([q, p, 1]);
}
function ohneLoesung() {
  const p = zufall(-6, 6);
  return new Polynom([Math.floor((p * p) / 4) + zufall(1, 6), p, 1]);
}
function verschieden(a, b) {
  const r1 = nichtNull(a, b);
  let r2; do r2 = nichtNull(a, b); while (r2 === r1);
  return [r1, r2];
}
const vzTex = (b) => `${b.vz < 0 ? '-' : '+'} ${b.abs().tex()}`;

export function erzeuge(stufe = 'mittel', art = null) {
  const typ = ['rein', 'ausklammern', 'normal', 'allgemein', 'biquadratisch', 'umstellen'].includes(art) ? art : wahl(STUFEN[stufe]);
  let poly, links = null, rechts = null;

  if (typ === 'rein') {
    // a·x² + c = 0
    let a, k;
    if (stufe === 'leicht') { a = wahl([1, 1, 2, 3]); k = wahl([1, 4, 9, 16, 25, 36, 49, 64, 81, 100]); }
    if (stufe === 'mittel') { a = wahl([2, 3, 4, 5]); k = wahl([4, 9, 16, 25, 36, 49, 2, 3, 5, 7, -4]); }
    if (stufe === 'schwer') {
      // gebrochene oder unbequeme Werte für x², auch ohne Lösung
      const [z, n] = wahl([[9, 4], [25, 9], [1, 16], [49, 4], [4, 25], [12, 1], [18, 1], [-9, 4], [5, 2], [27, 4]]);
      const f = wahl([1, 2, -1]);
      return fertig(typ, new Polynom([-z * f, 0, n * f]));
    }
    poly = new Polynom([-a * k, 0, a]);
  } else if (typ === 'ausklammern') {
    // a·x² + b·x = 0  →  x(ax + b)
    let a, r;
    if (stufe === 'leicht') { a = 1; r = nichtNull(-9, 9); }
    else if (stufe === 'mittel') { a = wahl([2, 3, 4, 5, -1, -2]); r = nichtNull(-8, 8); }
    else { a = wahl([2, 3, 4, 6, -3, 0.5]); r = new Bruch(wahl([-7, -5, -1, 1, 5, 7, 11]), wahl([2, 3, 4])); }
    poly = aus(new Polynom([0, 1]), lin(r)).mal(a);
  } else if (typ === 'normal') {
    // x² + px + q = 0
    if (stufe === 'leicht') {
      let r1, r2; do { r1 = nichtNull(-8, 8); r2 = nichtNull(-8, 8); } while (r1 === r2 || r1 === -r2);
      poly = aus(lin(r1), lin(r2));
    } else if (stufe === 'mittel') {
      const fall = wahl(['ganz', 'ganz', 'doppelt', 'keine']);
      if (fall === 'ganz') poly = aus(...verschieden(-12, 12).map(lin));
      if (fall === 'doppelt') { const r = nichtNull(-9, 9); poly = aus(lin(r), lin(r)); }
      if (fall === 'keine') poly = ohneLoesung();
    } else {
      const fall = wahl(['wurzel', 'wurzel', 'wurzel', 'halb', 'doppelt']);
      if (fall === 'wurzel') poly = krumm();
      if (fall === 'halb') { const r1 = new Bruch(wahl([-9, -7, -5, -3, -1, 1, 3, 5, 7, 9]), 2); const r2 = nichtNull(-7, 7); poly = aus(lin(r1), lin(r2)); }
      if (fall === 'doppelt') { const r = new Bruch(wahl([-7, -5, -3, 3, 5, 7]), 2); poly = aus(lin(r), lin(r)); }
    }
  } else if (typ === 'allgemein') {
    // a·x² + bx + c = 0 mit a ≠ 1
    if (stufe === 'leicht') {
      poly = aus(...verschieden(-5, 5).map(lin)).mal(wahl([2, 3, -1]));
    } else if (stufe === 'mittel') {
      const a = wahl([2, 3, 4, 5, -1, -2, -3, 0.5]);
      const r1 = wahl([nichtNull(-6, 6), new Bruch(wahl([-5, -3, -1, 1, 3, 5]), 2)]);
      let r2; do r2 = nichtNull(-6, 6); while (Bruch.von(r1).eq(r2));
      poly = aus(lin(r1), lin(r2)).mal(a);
    } else if (Math.random() < 0.4) {
      poly = krumm().mal(wahl([2, 3, -2, 0.5]));
    } else {
      const r1 = new Bruch(wahl([-5, -4, -2, -1, 1, 2, 4, 5]), 3), r2 = new Bruch(wahl([-7, -5, -3, -1, 1, 3, 5, 7]), 2);
      poly = aus(lin(r1), lin(r2)).mal(wahl([6, -6, 12]));
    }
  } else if (typ === 'biquadratisch') {
    // x⁴ + px² + q = 0 aus z-Lösungen
    let z1, z2, a = 1;
    if (stufe === 'leicht') { [z1, z2] = wahl([[1, 4], [1, 9], [4, 9], [1, 16], [4, 16], [9, 16], [4, 25], [1, 25], [9, 25]]); a = wahl([1, 1, 2]); }
    else if (stufe === 'mittel') { z1 = wahl([1, 4, 9, 16, 25]); z2 = wahl([-1, -4, -9, 0]); }
    else { z1 = wahl([2, 3, 5, 7]); z2 = wahl([1, 4, 9, -2, -3].filter((v) => v !== z1)); a = wahl([2, 3, -1]); }
    poly = aus(new Polynom([-z1, 0, 1]), new Polynom([-z2, 0, 1])).mal(a);
  } else {
    // umstellen: Lösungen fest, Gleichung „unordentlich“ verteilt
    const [r1, r2] = verschieden(-6, 6);
    const norm = aus(lin(r1), lin(r2));
    const p = norm.koef(1), q = norm.koef(0);
    if (stufe === 'leicht') {
      // x² = −p·x − q
      poly = norm;
      links = 'x^{2}';
      rechts = new Polynom([q.neg(), p.neg()]).tex();
    } else if (stufe === 'mittel') {
      if (Math.random() < 0.5 && !p.null) {
        poly = norm;
        links = `x\\left(x ${vzTex(p)}\\right)`;
        rechts = q.neg().tex();
      } else {
        poly = norm.mal(wahl([1, 2, -1]));
        const d = new Polynom([zufall(-6, 6), nichtNull(-4, 4)]);
        links = poly.add(d).tex(); rechts = d.tex();
      }
    } else {
      // (x + m)² = b·x + c
      const m = nichtNull(-5, 5);
      poly = norm;
      const L = aus(lin(-m), lin(-m));
      links = `\\left(x ${m < 0 ? '-' : '+'} ${Math.abs(m)}\\right)^{2}`;
      rechts = new Polynom([L.koef(0).sub(q), L.koef(1).sub(p)]).tex();
    }
  }

  return { typ, poly, links: links ?? poly.tex(), rechts: rechts ?? '0' };
}
function fertig(typ, poly) { return { typ, poly, links: poly.tex(), rechts: '0' }; }
