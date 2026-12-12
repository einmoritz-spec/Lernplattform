// Neue Übungsaufgaben für „Selbst versuchen“ – je Typ zufällig, mit glatten Lösungen

const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const wahl = (l) => l[ri(0, l.length - 1)];
const vz = (n) => (n < 0 ? '-' : '+');

// „3x^2 - 4x + 5“ aus [[koef, potenz], …]
function poly(glieder, v = 'x') {
  let s = '';
  for (const [c, p] of glieder) {
    if (!c) continue;
    const a = Math.abs(c);
    const k = p === 0 ? String(a) : `${a === 1 ? '' : a}${v}${p === 1 ? '' : `^${p}`}`;
    s += s ? ` ${vz(c)} ${k}` : `${c < 0 ? '-' : ''}${k}`;
  }
  return s || '0';
}
const klammer = (b, v = 'x') => `(${poly([[1, 1], [b, 0]], v)})`;

export const TYPEN = [
  { id: 'linear', titel: 'Linear' },
  { id: 'klammern', titel: 'Klammern' },
  { id: 'bruch', titel: 'Brüche' },
  { id: 'quadratisch', titel: 'Quadratisch' },
  { id: 'substitution', titel: 'x⁴-Typ' },
  { id: 'nullprodukt', titel: 'Ausklammern' },
];

const GEN = {
  linear() {
    const s = wahl([-7, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8]);
    let a, c;
    do { a = ri(2, 9); c = ri(-3, 6); } while (a === c || c === 0);
    const b = ri(-9, 9);
    const dd = (a - c) * s + b; // a·s + b = c·s + dd
    return `${poly([[a, 1], [b, 0]])} = ${poly([[c, 1], [dd, 0]])}`;
  },
  klammern() {
    const s = wahl([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
    let a, c; do { a = ri(2, 5); c = ri(2, 4); } while (a === c);
    const b = ri(-6, 6) || 3, d = ri(-5, 5) || 2;
    const rechts = a * (s + b) - c * (s - d);
    const links = `${a}${klammer(b)} - ${c}${klammer(-d)}`;
    return `${links} = ${rechts}`;
  },
  bruch() {
    for (let i = 0; i < 400; i++) {
      const p = wahl([2, 3, 4, 5]), q = wahl([2, 3, 4, 5, 6]);
      if (p === q) continue;
      const s = ri(-6, 8), b = ri(-5, 5);
      const dz = s * (q - p) + q * b;
      if (dz % p) continue;
      const d = dz / p;
      if (Math.abs(d) > 9) continue;
      const z = (c) => (c ? `(${poly([[1, 1], [c, 0]])})` : 'x');
      return `${z(b)}/${p} = ${z(d)}/${q}`;
    }
    return 'x/2 + 1/3 = x - 1';
  },
  quadratisch() {
    const r = () => wahl([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
    const typ = ri(0, 9);
    if (typ === 0) { const p = ri(-4, 4) * 2, q = ri(p * p / 4 + 1, p * p / 4 + 6); return `${poly([[1, 2], [p, 1], [q, 0]])} = 0`; } // keine Lösung
    const x1 = r(), x2 = typ === 1 ? x1 : r();
    const p = -(x1 + x2), q = x1 * x2;
    if (typ >= 7) { const a = wahl([2, 3, -1]); return `${poly([[a, 2], [a * p, 1], [a * q, 0]])} = 0`; }
    if (typ >= 5) { const e = ri(1, 6); return `${poly([[1, 2], [p, 1], [q + e, 0]])} = ${e}`; }
    return `${poly([[1, 2], [p, 1], [q, 0]])} = 0`;
  },
  // Substitution: x^4 + b·x^2 + c = 0 mit z = x² ∈ {u, w}
  substitution() {
    const u = wahl([1, 4, 9]), w = wahl([4, 9, 16, 25].filter((x) => x !== u));
    return `${poly([[1, 4], [-(u + w), 2], [u * w, 0]])} = 0`;
  },
  // Ausklammern → Nullprodukt
  nullprodukt() {
    const k = wahl([2, 3, 4, 5, 6]), a = wahl([-6, -4, -3, -2, 2, 3, 4, 5, 6]);
    const typ = ri(0, 2);
    if (typ === 0) return `${poly([[1, 2], [-k, 1]])} = 0`;
    if (typ === 1) return `${poly([[1, 3], [-(k * k), 1]])} = 0`;
    return `${poly([[1, 3], [a, 2]])} = 0`;
  },
};

export function neueAufgabe(typ) { return (GEN[typ] || GEN.linear)(); }
