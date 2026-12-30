// Genetik der Taufliege: Kopplung, Crossing-over nur beim Weibchen, Letalität. Ohne DOM, damit in Node prüfbar.
// Ein Tier: { s: 'w' | 'm', c: [X, 2, 3] }, je Chromosom zwei Homologe als Liste von 0 (Wildtyp) und 1 (mutiert). null = Y-Chromosom.
export const ORTE = [
  [{ id: 'w', cm: 1.5 }, { id: 'v', cm: 33.0 }, { id: 'B', cm: 57.0 }],
  [{ id: 'Cy', cm: 6.1 }, { id: 'b', cm: 48.5 }, { id: 'vg', cm: 67.0 }],
  [{ id: 'st', cm: 44.0 }, { id: 'e', cm: 70.7 }],
];
const PLATZ = {}; ORTE.forEach((o, c) => o.forEach((x, i) => { PLATZ[x.id] = [c, i]; }));

// Kosambi: aus Kartenabstand wird Rekombinationshäufigkeit (Doppel-Crossing-over mit Interferenz)
export const rekombination = (cM) => 0.5 * Math.tanh(cM / 50);
const RATEN = ORTE.map((o) => o.slice(1).map((x, i) => rekombination(x.cm - o[i].cm)));

// fliege('w', 'b vg / b vg'): beide Homologe als Text, ein Männchen bekommt vom X nur das erste
export function fliege(s, eins = '', zwei = eins) {
  const h = (t) => ORTE.map((o) => o.map((x) => +t.split(' ').includes(x.id)));
  const a = h(eins), b = h(zwei); if (s === 'm') b[0] = null;
  return { s, c: a.map((x, i) => [x, b[i]]) };
}
export const zahl = (f, id) => { const [c, i] = PLATZ[id]; return f.c[c].reduce((n, h) => n + (h ? h[i] : 0), 0); };
const nurX = (f) => f.c[0][1] === null;
const hat = (f, id) => zahl(f, id) === 2 || (PLATZ[id][0] === 0 && nurX(f) && zahl(f, id) === 1);
export const lebt = (f) => zahl(f, 'Cy') < 2;

export function phaeno(f) {
  const b = hat(f, 'b'), e = hat(f, 'e');
  return {
    auge: hat(f, 'w') ? 'weiss' : hat(f, 'v') || hat(f, 'st') ? 'hell' : 'rot',
    form: hat(f, 'B') ? 'band' : zahl(f, 'B') ? 'niere' : 'rund',
    fluegel: hat(f, 'vg') ? 'stummel' : zahl(f, 'Cy') ? 'curly' : 'normal',
    koerper: b && e ? 'tief' : b ? 'schwarz' : e ? 'ebenholz' : 'hell',
    sex: f.s,
  };
}

// Männchen: kein Crossing-over. Curly sitzt auf einem Balancer mit Inversionen, darum dort auch beim Weibchen keine Rekombinanten
const raten = (f, c) => f.s === 'm' || (c === 1 && zahl(f, 'Cy') === 1) ? RATEN[c].map(() => 0) : RATEN[c];

export function gamet(f, zufall = Math.random) {
  return f.c.map((h, c) => {
    let k = zufall() < 0.5 ? 0 : 1;
    if (!h[0] || !h[1]) return h[k];
    const r = raten(f, c);
    return h[0].map((_, i) => { if (i && zufall() < r[i - 1]) k = 1 - k; return h[k][i]; });
  });
}
export function kind(w, m, zufall = Math.random) {
  const a = gamet(w, zufall), b = gamet(m, zufall);
  return { s: b[0] ? 'w' : 'm', c: a.map((x, i) => [x, b[i]]) };
}
// n lebende Nachkommen; tot = abgestorbene Embryonen (Cy/Cy)
export function kreuze(w, m, n, zufall = Math.random) {
  const kinder = []; let tot = 0;
  while (kinder.length < n) { const k = kind(w, m, zufall); if (lebt(k)) kinder.push(k); else tot++; }
  return { kinder, tot };
}

// Alle Keimzellen mit Wahrscheinlichkeit, nur für die genannten Genorte und (falls x) das Geschlechtschromosom
export function keimzellen(f, orte, x) {
  let liste = [{ p: 1, c: [] }];
  f.c.forEach((h, c) => {
    const mit = ORTE[c].map((o, i) => (orte.includes(o.id) ? i : -1)).filter((i) => i >= 0);
    const alle = new Map(), r = raten(f, c);
    const rein = (hap, p) => { const y = hap === null; if (!mit.length && !(c === 0 && x)) hap = undefined; else if (!y) hap = ORTE[c].map((_, i) => (mit.includes(i) ? hap[i] : 0)); const k = JSON.stringify(hap) + ''; alle.set(k, { hap, p: (alle.get(k)?.p || 0) + p }); };
    if (!h[0] || !h[1]) h.forEach((y) => rein(y, 0.5));
    else for (let m = 0; m < 1 << h[0].length; m++) {
      let p = 0.5; const hap = h[0].map((_, i) => { const k = (m >> i) & 1; if (i) p *= k === ((m >> (i - 1)) & 1) ? 1 - r[i - 1] : r[i - 1]; return h[k][i]; });
      if (p > 0) rein(hap, p);
    }
    liste = liste.flatMap((l) => [...alle.values()].map((a) => ({ p: l.p * a.p, c: [...l.c, a.hap] })));
  });
  return liste;
}

// Übliche Schreibweise als Teile je Chromosom, z. B. ['w/Y', 'b vg/+ +']. orte: nur diese Genorte zeigen
export function genotyp(f, orte) {
  const teile = f.c.map((h, c) => {
    const i = ORTE[c].map((o, k) => k).filter((k) => (orte ? orte.includes(ORTE[c][k].id) : h.some((y) => y?.[k])));
    if (!i.length) return '';
    const paar = h.map((y) => (y ? i.map((k) => (y[k] ? ORTE[c][k].id : '+')).join(' ') : 'Y'));
    return (h[1] && paar[0] === [...paar[0]].map((z) => (z === ' ' ? ' ' : '+')).join('') ? paar.reverse() : paar).join('/');
  }).filter(Boolean);
  return teile.length ? teile : [f.s === 'm' ? '+/Y' : '+/+'];
}

// Chi-Quadrat: gezählt gegen ein Verhältnis, beide der Größe nach geordnet
const GRENZE = [0, 3.841, 5.991, 7.815], STRENG = [0, 6.635, 9.21, 11.345];
export function chiQuadrat(gezaehlt, teile) {
  const n = gezaehlt.reduce((a, b) => a + b, 0), summe = teile.reduce((a, b) => a + b, 0), df = teile.length - 1;
  const soll = [...teile].sort((a, b) => b - a).map((t) => (n * t) / summe);
  const ist = [...gezaehlt].sort((a, b) => b - a); while (ist.length < soll.length) ist.push(0);
  if (ist.length > soll.length) return null;
  const chi = ist.reduce((a, x, i) => a + (x - soll[i]) ** 2 / soll[i], 0);
  return { chi, df, grenze: GRENZE[df], passt: chi <= GRENZE[df], klar: chi > STRENG[df], soll, wenig: Math.min(...soll) < 5 };
}
