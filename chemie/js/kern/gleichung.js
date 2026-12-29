// Reaktionsgleichungen: zerlegen, Atome zählen, prüfen und mit den kleinsten ganzen Zahlen ausgleichen
import { leseFormel } from './formel.js';

/** „2 H2 + O2 -> 2 H2O“ → { links: [{f, n}], rechts: [{f, n}] } */
export function leseGleichung(t) {
  const [l, r, ...zuviel] = String(t).split(/\s*(?:->|→|⟶|⇌|<=>)\s*/);
  if (!r || zuviel.length) return null;
  const seite = (s) => s.split(/\s+\+\s+/).map((x) => { const m = /^(\d+)?\s*(.+)$/.exec(x.trim()); return m && leseFormel(m[2]) ? { f: m[2].trim(), n: Number(m[1] || 1) } : null; });
  const links = seite(l), rechts = seite(r);
  return links.includes(null) || rechts.includes(null) ? null : { links, rechts };
}

/** Atome (und Ladung) einer Seite zusammenzählen */
export function zaehle(seite) {
  const atome = {}; let ladung = 0;
  for (const { f, n } of seite) {
    const a = leseFormel(f);
    for (const [s, k] of Object.entries(a.atome)) atome[s] = (atome[s] || 0) + k * n;
    ladung += a.ladung * n;
  }
  return { atome, ladung };
}

const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));

/** → { ausgeglichen, kleinste, tabelle: [{ symbol, links, rechts }], ladung: [l, r] } */
export function pruefeGleichung(g) {
  const l = zaehle(g.links), r = zaehle(g.rechts);
  const tabelle = [...new Set([...Object.keys(l.atome), ...Object.keys(r.atome)])].map((symbol) => ({ symbol, links: l.atome[symbol] || 0, rechts: r.atome[symbol] || 0 }));
  const ausgeglichen = tabelle.every((z) => z.links === z.rechts) && l.ladung === r.ladung;
  return { ausgeglichen, kleinste: ausgeglichen && [...g.links, ...g.rechts].map((x) => x.n).reduce(ggt) === 1, tabelle, ladung: [l.ladung, r.ladung] };
}

/** Kleinste ganzzahlige Faktoren (Gauß mit Brüchen); null, wenn es keine eindeutige Lösung gibt */
export function gleicheAus(g) {
  const alle = [...g.links.map((x) => [x.f, 1]), ...g.rechts.map((x) => [x.f, -1])].map(([f, v]) => ({ a: leseFormel(f), v }));
  const symbole = [...new Set(alle.flatMap((x) => Object.keys(x.a.atome)))];
  let m = symbole.map((s) => alle.map((x) => [x.v * (x.a.atome[s] || 0), 1]));
  if (alle.some((x) => x.a.ladung)) m.push(alle.map((x) => [x.v * x.a.ladung, 1]));
  const k = ([p, q]) => { const d = ggt(p, q) || 1; return q < 0 ? [-p / d, -q / d] : [p / d, q / d]; };
  const mal = (a, b) => k([a[0] * b[0], a[1] * b[1]]), minus = (a, b) => k([a[0] * b[1] - b[0] * a[1], a[1] * b[1]]), durch = (a, b) => k([a[0] * b[1], a[1] * b[0]]);
  const spalten = alle.length, pivot = [];
  let z = 0;
  for (let s = 0; s < spalten && z < m.length; s++) {
    const p = m.findIndex((r, i) => i >= z && r[s][0]);
    if (p < 0) continue;
    [m[z], m[p]] = [m[p], m[z]];
    m[z] = m[z].map((x) => x).map((x, _, r) => durch(x, r[s]));
    m = m.map((r, i) => (i !== z && r[s][0] ? r.map((x, j) => minus(x, mal(r[s], m[z][j]))) : r));
    pivot.push(s); z++;
  }
  if (pivot.length !== spalten - 1) return null;
  const frei = [...Array(spalten).keys()].find((s) => !pivot.includes(s));
  const x = Array(spalten).fill([1, 1]);
  pivot.forEach((s, i) => { x[s] = k([-m[i][frei][0], m[i][frei][1]]); });
  const kgv = x.reduce((a, [, q]) => (a * q) / ggt(a, q), 1);
  const n = x.map(([p, q]) => (p * kgv) / q), t = n.reduce(ggt);
  const erg = n.map((v) => v / t);
  return erg.every((v) => v > 0) ? erg : null;
}
