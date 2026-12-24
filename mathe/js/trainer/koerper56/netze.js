// Würfelnetze: alle Sechslinge aufzählen und durch Falten prüfen (11 sind Würfelnetze, 24 nicht)

const schluessel = (z) => z.map((c) => c.join(',')).sort().join(';');
const normiert = (z) => { const x0 = Math.min(...z.map((c) => c[0])), y0 = Math.min(...z.map((c) => c[1])); return z.map(([x, y]) => [x - x0, y - y0]); };
export const drehe = (z, k, spiegeln = false) => {
  let l = spiegeln ? z.map(([x, y]) => [-x, y]) : z;
  for (let i = 0; i < k; i++) l = l.map(([x, y]) => [-y, x]);
  return normiert(l);
};
const kanonisch = (z) => { const l = []; for (let k = 0; k < 4; k++) for (const s of [false, true]) l.push(schluessel(drehe(z, k, s))); return l.sort()[0]; };

// alle Figuren aus 6 Quadraten (bis auf Drehen und Spiegeln)
function sechslinge() {
  let stufe = [[[0, 0]]];
  for (let n = 1; n < 6; n++) {
    const neu = new Map();
    for (const f of stufe) for (const [x, y] of f) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const c = [x + dx, y + dy];
      if (f.some((q) => q[0] === c[0] && q[1] === c[1])) continue;
      const g = normiert([...f, c]);
      neu.set(kanonisch(g), g);
    }
    stufe = [...neu.values()];
  }
  return stufe;
}

const neg = (v) => v.map((a) => -a || 0);
/* Faltet die Figur: Jedes Quadrat bekommt die Außenrichtung der Würfelfläche, auf der es landet.
   Ergebnis: Liste der Richtungen, oder null, wenn es kein Würfelnetz ist. */
export function falte(zellen) {
  const nachbarn = zellen.reduce((s, [x, y]) => s + zellen.filter(([a, b]) => Math.abs(a - x) + Math.abs(b - y) === 1).length, 0) / 2;
  if (zellen.length !== 6 || nachbarn !== 5) return null;
  const lage = [{ n: [0, 0, -1], r: [1, 0, 0], u: [0, 1, 0] }], offen = [0];
  while (offen.length) {
    const i = offen.pop(), { n, r, u } = lage[i];
    zellen.forEach(([x, y], j) => {
      if (lage[j]) return;
      const dx = x - zellen[i][0], dy = y - zellen[i][1];
      if (Math.abs(dx) + Math.abs(dy) !== 1) return;
      lage[j] = dx === 1 ? { n: r, r: neg(n), u } : dx === -1 ? { n: neg(r), r: n, u } : dy === 1 ? { n: u, r, u: neg(n) } : { n: neg(u), r, u: n };
      offen.push(j);
    });
  }
  const richtungen = lage.map((l) => l.n);
  return new Set(richtungen.map(String)).size === 6 ? richtungen : null;
}
// Nummer der gegenüberliegenden Fläche zu jedem Quadrat
export function gegenueber(zellen) {
  const n = falte(zellen);
  return n.map((v) => n.findIndex((w) => String(w) === String(neg(v))));
}

const ALLE = sechslinge();
export const NETZE = ALLE.filter((f) => falte(f));
export const KEINE = ALLE.filter((f) => !falte(f));
// „Band mit vier Quadraten und je eines oben und unten“: die bekannten Netze
export const EINFACH = NETZE.filter((f) => [0, 1].some((k) => { const g = drehe(f, k); return [0, 1, 2].some((y) => g.filter((c) => c[1] === y).length === 4); }));
