// Ganzrationale Terme in einer Variablen über ℚ zerlegen: Konstante · Π (Faktor)^Vielfachheit
// Lineare Faktoren werden ganzzahlig geschrieben (2x − 3), der Rest bleibt als unzerlegbarer Faktor.

import { Bruch, ggT, kgV } from './bruch.js';
import { Polynom } from './polynom.js';
import { MPoly } from './symbolik.js';

const teiler = (n) => { n = Math.abs(n); const t = []; for (let i = 1; i <= n && i <= 100000; i++) if (n % i === 0) t.push(i); return t; };

export const ausMPoly = (p, v) => new Polynom(Array.from({ length: Math.max(1, p.grad(v) + 1) }, (_, i) => p.koef(v, i)), v);
export const zuMPoly = (P, v = P.v) => new MPoly(P.k.map((c, i) => ({ c, e: i ? { [v]: i } : {} })));

// ganzzahlig und teilerfremd, Leitkoeffizient positiv → { primitiv, faktor }
export function primitiv(P) {
  const nenner = P.k.reduce((m, c) => kgV(m, c.n), 1);
  const ganz = P.k.map((c) => c.mul(nenner).z);
  let g = ganz.reduce((a, b) => ggT(a, b), 0) || 1;
  if (P.leit.vz < 0) g = -g;
  return { primitiv: new Polynom(ganz.map((z) => new Bruch(z, g)), P.v), faktor: new Bruch(g, nenner) };
}

// rationale Nullstelle finden (oder null)
export function rationaleNullstelle(P) {
  if (P.grad < 1) return null;
  if (P.koef(0).null) return new Bruch(0);
  const { primitiv: q } = primitiv(P);
  const a0 = q.koef(0).z, an = q.leit.z;
  const kand = [];
  for (const a of teiler(a0)) for (const b of teiler(an)) kand.push(new Bruch(a, b), new Bruch(-a, b));
  kand.sort((x, y) => Math.abs(x.wert) - Math.abs(y.wert) || y.wert - x.wert);
  return kand.find((r) => q.wertExakt(r).null) || null;
}

// Zerlegung: { konst: Bruch, faktoren: [{ p: Polynom (primitiv), mult }] }
export function zerlege(P) {
  if (P.grad < 1) return { konst: P.koef(0), faktoren: [] };
  const faktoren = [];
  const dazu = (f) => { const e = faktoren.find((x) => x.p.gleich(f)); if (e) e.mult++; else faktoren.push({ p: f, mult: 1 }); };
  let { primitiv: q, faktor: konst } = primitiv(P);
  for (let i = 0; i < 40 && q.grad >= 1; i++) {
    const r = rationaleNullstelle(q);
    if (!r) break;
    const lin = new Polynom([new Bruch(-r.z), new Bruch(r.n)], P.v); // n·x − z
    dazu(lin);
    const { q: rest } = q.teileDurchLinear(r);
    const pr = primitiv(rest.mal(new Bruch(1, r.n)));
    q = pr.primitiv; konst = konst.mul(pr.faktor);
  }
  if (q.grad >= 1) dazu(q); else konst = konst.mul(q.koef(0));
  faktoren.sort((a, b) => a.p.grad - b.p.grad || nullstelleVon(a.p) - nullstelleVon(b.p));
  return { konst, faktoren };
}
const nullstelleVon = (p) => (p.grad === 1 ? (p.koef(0).null ? -1e9 : -p.koef(0).wert / p.koef(1).wert) : 0);

export const ausmultiplizieren = (z, v) => z.faktoren.reduce((acc, f) => acc.mal(f.p.hoch(f.mult)), new Polynom([z.konst], v));

// kgV zweier Zerlegungen (Hauptnenner) und Quotient
export function kgVZerlegung(liste, v) {
  const faktoren = [];
  let konst = new Bruch(1);
  for (const z of liste) {
    konst = new Bruch(kgV(Math.abs(konst.z), Math.abs(z.konst.z)) || 1, 1);
    for (const f of z.faktoren) {
      const e = faktoren.find((x) => x.p.gleich(f.p));
      if (e) e.mult = Math.max(e.mult, f.mult); else faktoren.push({ p: f.p, mult: f.mult });
    }
  }
  faktoren.sort((a, b) => a.p.grad - b.p.grad || nullstelleVon(a.p) - nullstelleVon(b.p));
  return { konst, faktoren };
}
// a / b für Zerlegungen, wenn b Teiler von a ist
export function teileZerlegung(a, b) {
  const faktoren = a.faktoren.map((f) => ({ p: f.p, mult: f.mult - (b.faktoren.find((x) => x.p.gleich(f.p))?.mult || 0) })).filter((f) => f.mult > 0);
  return { konst: a.konst.div(b.konst), faktoren };
}
// gemeinsamer Teil (ggT)
export function ggTZerlegung(a, b) {
  const faktoren = a.faktoren.map((f) => ({ p: f.p, mult: Math.min(f.mult, b.faktoren.find((x) => x.p.gleich(f.p))?.mult || 0) })).filter((f) => f.mult > 0);
  return { konst: new Bruch(1), faktoren };
}

// TeX einer Zerlegung: 3x(x − 2)²(x² + 1)
export function zerlegungTex(z, { konstImmer = false } = {}) {
  if (z.faktoren.length === 1 && z.faktoren[0].mult === 1 && z.konst.eq(1) && !konstImmer) return z.faktoren[0].p.tex();
  const teile = z.faktoren.map((f) => {
    const nurX = f.p.grad === 1 && f.p.koef(0).null && f.p.koef(1).eq(1);
    const t = nurX ? f.p.v : `\\left(${f.p.tex()}\\right)`;
    return f.mult > 1 ? `${t}^{${f.mult}}` : t;
  });
  let k = '';
  if (konstImmer || !z.konst.eq(1) || !teile.length) k = z.konst.eq(-1) && teile.length ? '-' : z.konst.tex();
  if (teile.length && k && k !== '-' && /^\\left|^[a-z]/.test(teile[0]) === false) k += ' \\cdot ';
  return `${k}${teile.join('')}`;
}
