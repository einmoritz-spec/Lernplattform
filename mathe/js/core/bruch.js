// Exakte Brüche (Zähler/Nenner als ganze Zahlen)

const ggT = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
export const kgV = (a, b) => Math.abs(a * b) / ggT(a, b);
export { ggT };

export class Bruch {
  constructor(z, n = 1) {
    if (!Number.isInteger(z) || !Number.isInteger(n)) {
      const b = Bruch.ausDezimal(z / n);
      z = b.z; n = b.n;
    }
    if (n === 0) throw new Error('Division durch 0');
    if (n < 0) { z = -z; n = -n; }
    const g = ggT(z, n) || 1;
    this.z = z / g; this.n = n / g;
    if (Object.is(this.z, -0)) this.z = 0;
  }

  static von(x) { return x instanceof Bruch ? x : new Bruch(x); }

  // Dezimalzahl (bis 8 Stellen) → Bruch
  static ausDezimal(x) {
    if (Number.isInteger(x)) return new Bruch(x, 1);
    let n = 1;
    while (!Number.isInteger(Math.round(x * n * 1e9) / 1e9) && n < 1e8) n *= 10;
    return new Bruch(Math.round(x * n), n);
  }

  add(o) { o = Bruch.von(o); return new Bruch(this.z * o.n + o.z * this.n, this.n * o.n); }
  sub(o) { o = Bruch.von(o); return new Bruch(this.z * o.n - o.z * this.n, this.n * o.n); }
  mul(o) { o = Bruch.von(o); return new Bruch(this.z * o.z, this.n * o.n); }
  div(o) { o = Bruch.von(o); return new Bruch(this.z * o.n, this.n * o.z); }
  neg() { return new Bruch(-this.z, this.n); }
  abs() { return new Bruch(Math.abs(this.z), this.n); }
  pow(k) { let r = new Bruch(1); for (let i = 0; i < k; i++) r = r.mul(this); return r; }
  eq(o) { o = Bruch.von(o); return this.z === o.z && this.n === o.n; }
  get null() { return this.z === 0; }
  get ganz() { return this.n === 1; }
  get wert() { return this.z / this.n; }
  get vz() { return Math.sign(this.z); }

  // Anzeige: endliche Dezimalbrüche mit kleinem Nenner als Dezimalzahl, sonst Bruch
  istDezimal() { let n = this.n; while (n % 2 === 0) n /= 2; while (n % 5 === 0) n /= 5; return n === 1 && this.n <= 100; }

  toString() { return this.ganz ? String(this.z) : `${this.z}/${this.n}`; }

  // Deutsche Darstellung als Text
  text({ dezimal = false } = {}) {
    if (this.ganz) return String(this.z).replace('-', '−');
    if (dezimal && this.istDezimal()) return String(this.wert).replace('.', ',').replace('-', '−');
    return `${this.z}/${this.n}`.replace('-', '−');
  }

  tex({ dezimal = false } = {}) {
    if (this.ganz) return String(this.z);
    if (dezimal && this.istDezimal()) return String(this.wert).replace('.', '{,}');
    return `${this.z < 0 ? '-' : ''}\\frac{${Math.abs(this.z)}}{${this.n}}`;
  }
}

export const B = (z, n) => new Bruch(z, n);
