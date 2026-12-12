// Exakte Zahlen der Form r + s·√m  (r, s Brüche, m quadratfreie natürliche Zahl)
// Reicht für alle Lösungen quadratischer Gleichungen.

import { Bruch, kgV } from './bruch.js';

// √k = a·√m mit m quadratfrei
export function wurzelZerlegen(k) {
  let a = 1, m = k;
  for (let p = 2; p * p <= m; p++) {
    while (m % (p * p) === 0) { m /= p * p; a *= p; }
  }
  return { a, m };
}

export class Zahl {
  constructor(r, s = 0, m = 1) {
    this.r = Bruch.von(r);
    this.s = Bruch.von(s);
    this.m = m;
    if (this.m === 1) { this.r = this.r.add(this.s); this.s = new Bruch(0); }
    if (this.s.null) this.m = 1;
  }

  // √(Bruch) exakt, falls Radikand ≥ 0
  static wurzel(b) {
    b = Bruch.von(b);
    if (b.vz < 0) return null;
    if (b.null) return new Zahl(0);
    // √(z/n) = √(z·n)/n
    const { a, m } = wurzelZerlegen(b.z * b.n);
    return new Zahl(0, new Bruch(a, b.n), m);
  }

  get rational() { return this.s.null; }
  get wert() { return this.r.wert + this.s.wert * Math.sqrt(this.m); }

  add(o) {
    o = o instanceof Zahl ? o : new Zahl(o);
    if (!this.rational && !o.rational && this.m !== o.m) throw new Error('verschiedene Wurzeln');
    return new Zahl(this.r.add(o.r), this.s.add(o.s), this.rational ? o.m : this.m);
  }
  neg() { return new Zahl(this.r.neg(), this.s.neg(), this.m); }
  sub(o) { return this.add((o instanceof Zahl ? o : new Zahl(o)).neg()); }
  mul(o) {
    o = o instanceof Zahl ? o : new Zahl(o);
    if (!this.rational && !o.rational && this.m !== o.m) throw new Error('verschiedene Wurzeln');
    const m = this.rational ? o.m : this.m;
    // (r1 + s1√m)(r2 + s2√m) = r1r2 + s1s2·m + (r1s2 + r2s1)√m
    return new Zahl(this.r.mul(o.r).add(this.s.mul(o.s).mul(m)), this.r.mul(o.s).add(o.r.mul(this.s)), m);
  }
  mulB(b) { b = Bruch.von(b); return new Zahl(this.r.mul(b), this.s.mul(b), this.m); }

  // Darstellung als (A ± B√m)/d
  teile() {
    const d = kgV(this.r.n, this.s.n);
    return { A: this.r.z * (d / this.r.n), Bk: this.s.z * (d / this.s.n), d };
  }

  text() {
    if (this.rational) return this.r.text();
    const { A, Bk, d } = this.teile();
    const w = `${Math.abs(Bk) === 1 ? '' : Math.abs(Bk)}√${this.m}`;
    let s = A ? `${A} ${Bk < 0 ? '−' : '+'} ${w}` : `${Bk < 0 ? '−' : ''}${w}`;
    s = s.replace(/^-/, '−');
    return d === 1 ? s : `(${s})/${d}`;
  }

  tex() {
    if (this.rational) return this.r.tex();
    const { A, Bk, d } = this.teile();
    const w = `${Math.abs(Bk) === 1 ? '' : Math.abs(Bk)}\\sqrt{${this.m}}`;
    const zaehler = A ? `${A} ${Bk < 0 ? '-' : '+'} ${w}` : `${Bk < 0 ? '-' : ''}${w}`;
    return d === 1 ? zaehler : `\\frac{${zaehler}}{${d}}`;
  }
}
