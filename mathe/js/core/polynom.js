// Ganzrationale Terme mit exakten Bruch-Koeffizienten (aufsteigend: k[0] + k[1]x + …)

import { Bruch } from './bruch.js';

export class Polynom {
  constructor(k = [], v = 'x') {
    this.k = k.map((c) => Bruch.von(c));
    this.v = v;
    while (this.k.length > 1 && this.k[this.k.length - 1].null) this.k.pop();
    if (!this.k.length) this.k = [new Bruch(0)];
  }

  get grad() { return this.k.length === 1 && this.k[0].null ? -Infinity : this.k.length - 1; }
  koef(i) { return this.k[i] || new Bruch(0); }
  get leit() { return this.k[this.k.length - 1]; }

  add(o) { const n = Math.max(this.k.length, o.k.length); return new Polynom(Array.from({ length: n }, (_, i) => this.koef(i).add(o.koef(i))), this.v); }
  sub(o) { return this.add(o.mal(-1)); }
  mal(b) {
    if (b instanceof Polynom) {
      const r = Array.from({ length: this.k.length + b.k.length - 1 }, () => new Bruch(0));
      this.k.forEach((a, i) => b.k.forEach((c, j) => { r[i + j] = r[i + j].add(a.mul(c)); }));
      return new Polynom(r, this.v);
    }
    return new Polynom(this.k.map((c) => c.mul(b)), this.v);
  }
  hoch(n) { let r = new Polynom([1], this.v); for (let i = 0; i < n; i++) r = r.mal(this); return r; }
  ableitung() { return new Polynom(this.k.slice(1).map((c, i) => c.mul(i + 1)), this.v); }
  wert(x) { return this.k.reduce((s, c, i) => s + c.wert * x ** i, 0); }
  wertExakt(x) { x = Bruch.von(x); let r = new Bruch(0); for (let i = this.k.length - 1; i >= 0; i--) r = r.mul(x).add(this.k[i]); return r; }
  normiert() { return this.mal(new Bruch(1).div(this.leit)); }
  gleich(o) { return this.k.length === o.k.length && this.k.every((c, i) => c.eq(o.k[i])); }

  // Polynomdivision durch (x − r)
  teileDurchLinear(r) {
    r = Bruch.von(r);
    const n = this.k.length - 1;
    const q = new Array(n);
    let rest = new Bruch(0);
    for (let i = n; i >= 0; i--) {
      rest = rest.mul(r).add(this.k[i]);
      if (i > 0) q[i - 1] = rest;
    }
    return { q: new Polynom(q, this.v), rest };
  }

  // Text/LaTeX absteigend: ¼x³ − ⅜x² − 3/2 x + 2
  _glieder(texModus, opt = {}) {
    const teile = [];
    for (let i = this.k.length - 1; i >= 0; i--) {
      const c = this.k[i];
      if (c.null && !(i === 0 && teile.length === 0)) continue;
      const neg = c.vz < 0;
      const a = c.abs();
      const pot = i === 0 ? '' : i === 1 ? this.v : texModus ? `${this.v}^{${i}}` : `${this.v}^${i}`;
      let koef;
      if (i > 0 && a.eq(1)) koef = '';
      else koef = texModus ? a.tex(opt) : a.text(opt);
      teile.push({ neg, s: koef + pot });
    }
    return teile;
  }

  tex(opt) {
    return this._glieder(true, opt).map((g, i) => (i === 0 ? (g.neg ? '-' : '') + g.s : `${g.neg ? '-' : '+'} ${g.s}`)).join(' ');
  }

  text(opt) {
    return this._glieder(false, opt).map((g, i) => (i === 0 ? (g.neg ? '−' : '') + g.s : `${g.neg ? '−' : '+'} ${g.s}`)).join(' ');
  }

  // für den Parser lesbar (ASCII)
  toString() {
    return this._glieder(false).map((g, i) => (i === 0 ? (g.neg ? '-' : '') + g.s : `${g.neg ? '-' : '+'} ${g.s}`)).join(' ').replace(/−/g, '-');
  }
}

// Termbaum → Polynom (oder null, wenn nicht ganzrational in v)
export function alsPolynom(k, v = 'x') {
  switch (k.t) {
    case 'zahl': return new Polynom([k.b], v);
    case 'var': return k.name === v ? new Polynom([0, 1], v) : null;
    case 'konst': return null;
    case 'fn': return null;
    case 'neg': { const a = alsPolynom(k.a, v); return a && a.mal(-1); }
    case 'op': {
      const a = alsPolynom(k.a, v);
      if (!a) return null;
      if (k.op === '^') {
        const e = alsPolynom(k.b, v);
        if (!e || e.grad > 0 || !e.koef(0).ganz || e.koef(0).z < 0 || e.koef(0).z > 12) return null;
        return a.hoch(e.koef(0).z);
      }
      const b = alsPolynom(k.b, v);
      if (!b) return null;
      if (k.op === '+') return a.add(b);
      if (k.op === '-') return a.sub(b);
      if (k.op === '*') return a.mal(b);
      if (k.op === '/') return b.grad <= 0 && !b.koef(0).null ? a.mal(new Bruch(1).div(b.koef(0))) : null;
    }
  }
  return null;
}
