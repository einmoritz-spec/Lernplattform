// Polynomgleichungen p(x) = 0 exakt lösen – mit den Schulverfahren.
// Ergebnis: { loesungen: [Zahl] (aufsteigend), exakt: true|false, verfahren: [..] }

import { Bruch, kgV } from './bruch.js';
import { Zahl } from './zahl.js';
import { Polynom } from './polynom.js';

const teiler = (n) => {
  n = Math.abs(n);
  const t = [];
  for (let i = 1; i <= n; i++) if (n % i === 0) t.push(i);
  return t;
};

// pq-Formel: x² + px + q = 0
export function pq(p, q) {
  p = Bruch.von(p); q = Bruch.von(q);
  const halb = p.div(2).neg();
  const D = p.div(2).pow(2).sub(q);
  if (D.vz < 0) return { D, loesungen: [] };
  if (D.null) return { D, loesungen: [new Zahl(halb)] };
  const w = Zahl.wurzel(D);
  return { D, loesungen: [new Zahl(halb).add(w.neg()), new Zahl(halb).add(w)] };
}

function eindeutig(liste) {
  const s = [...liste].sort((a, b) => a.wert - b.wert);
  return s.filter((z, i) => i === 0 || Math.abs(z.wert - s[i - 1].wert) > 1e-12);
}

// Numerische Nullstellen (Rückfall)
export function nullstellenNumerisch(f, a = -50, b = 50, n = 20000) {
  const r = [];
  let px = a, py = f(a);
  for (let i = 1; i <= n; i++) {
    const x = a + ((b - a) * i) / n, y = f(x);
    if (Math.abs(y) < 1e-12) r.push(x);
    else if (Number.isFinite(py) && Number.isFinite(y) && py * y < 0) {
      let lo = px, hi = x, flo = py;
      for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2, fm = f(m); if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } }
      r.push((lo + hi) / 2);
    }
    px = x; py = y;
  }
  return r.filter((x, i) => i === 0 || Math.abs(x - r[i - 1]) > 1e-7);
}

export function loesePolynom(poly) {
  const verfahren = [];
  let p = poly;
  const loes = [];

  if (p.grad <= 0) return { loesungen: [], exakt: true, verfahren: [p.koef(0).null ? 'allgemeingültig' : 'keine'], allgemein: p.koef(0).null };

  // x ausklammern
  let k = 0;
  while (p.koef(k).null) k++;
  if (k > 0) {
    verfahren.push('ausklammern');
    loes.push(new Zahl(0));
    p = new Polynom(p.k.slice(k), p.v);
  }

  const fertig = (exakt = true) => ({ loesungen: eindeutig(loes), exakt, verfahren });

  const loeseRest = (q) => {
    if (q.grad <= 0) return true;
    if (q.grad === 1) {
      verfahren.push('linear');
      loes.push(new Zahl(q.koef(0).neg().div(q.koef(1))));
      return true;
    }
    if (q.grad === 2) {
      verfahren.push('pq');
      const n = q.normiert();
      loes.push(...pq(n.koef(1), n.koef(0)).loesungen);
      return true;
    }
    // biquadratisch: nur gerade Potenzen, Grad 4
    if (q.grad === 4 && q.koef(1).null && q.koef(3).null) {
      verfahren.push('substitution');
      const n = q.normiert();
      const zs = pq(n.koef(2), n.koef(0)).loesungen;
      for (const z of zs) {
        if (z.wert < 0) continue;
        if (!z.rational) return false;
        const w = Zahl.wurzel(z.r);
        if (w.wert === 0) loes.push(new Zahl(0));
        else loes.push(w.neg(), w);
      }
      return true;
    }
    // rationale Nullstelle raten → Polynomdivision
    const nenner = q.k.reduce((m, c) => kgV(m, c.n), 1);
    const ganz = q.k.map((c) => c.mul(nenner).z);
    const kandidaten = [];
    for (const a of teiler(ganz[0])) for (const b of teiler(ganz[ganz.length - 1])) kandidaten.push(new Bruch(a, b), new Bruch(-a, b));
    kandidaten.sort((a, b) => Math.abs(a.wert) - Math.abs(b.wert));
    for (const r of kandidaten) {
      if (q.wertExakt(r).null) {
        verfahren.push('polynomdivision');
        loes.push(new Zahl(r));
        return loeseRest(q.teileDurchLinear(r).q);
      }
    }
    return false;
  };

  if (loeseRest(p)) return fertig(true);

  // nicht exakt lösbar mit Schulmitteln → numerisch
  verfahren.push('numerisch');
  const f = (x) => poly.wert(x);
  return { loesungen: nullstellenNumerisch(f).map((x) => ({ wert: x, rational: false, text: () => String(+x.toFixed(4)).replace('.', ','), tex: () => `\\approx ${String(+x.toFixed(4)).replace('.', '{,}')}` })), exakt: false, verfahren };
}
