/* Netze als Zahlen, ohne Zeichnen. Ein Netz ist eine Liste von Flächen in der Ebene (x, z):
   { p: Eckpunkte, eltern: Nummer der Nachbarfläche (-1 = liegt fest), a, b: Enden der Faltkante, winkel: Faltwinkel, form, … }
   Gefaltet wird nach oben (+y), die Unterseite wird außen. */

/* ---------- Würfelnetze ---------- */
const schluessel = z => z.map(c => c.join()).sort().join(";");
const anfang = z => { const x = Math.min(...z.map(c => c[0])), y = Math.min(...z.map(c => c[1])); return z.map(c => [c[0] - x, c[1] - y]); };
export const drehe = (z, k, spiegel) => { let l = spiegel ? z.map(([x, y]) => [-x, y]) : z; for (let i = 0; i < k; i++) l = l.map(([x, y]) => [-y, x]); return anfang(l); };
/* Gedrehte und gespiegelte Netze zählen als dasselbe */
export const kennung = z => [0, 1, 2, 3].flatMap(k => [schluessel(drehe(z, k)), schluessel(drehe(z, k, true))]).sort()[0];
const NEBEN = [[1, 0], [-1, 0], [0, 1], [0, -1]];
export const nachbarn = z => { const da = new Set(z.map(String)), l = new Map(); for (const [x, y] of z) for (const [dx, dy] of NEBEN) { const c = [x + dx, y + dy]; if (!da.has(String(c))) l.set(String(c), c); } return [...l.values()]; };
export const zusammen = z => { if (!z.length) return true; const offen = [z[0]], da = new Set(z.map(String)); da.delete(String(z[0])); while (offen.length) { const [x, y] = offen.pop(); for (const [dx, dy] of NEBEN) { const k = String([x + dx, y + dy]); if (da.delete(k)) offen.push([x + dx, y + dy]); } } return !da.size; };

/* Faltet Quadrate zum Würfel. richtung[i] = Außenseite, auf der Quadrat i landet; doppelt = Quadrate, deren Platz schon belegt ist;
   fehlt = Seiten, die offen bleiben; block = vier Quadrate um eine Ecke, da müsste man schneiden. */
export function falte(z) {
  const n = z.length, neben = z.map(([x, y]) => NEBEN.map(([a, b]) => z.findIndex(c => c[0] === x + a && c[1] === y + b)));
  const baum = w => { const tiefe = Array(n).fill(-1), eltern = Array(n).fill(-1), folge = [w]; tiefe[w] = 0; for (const i of folge) for (const j of neben[i]) if (j >= 0 && tiefe[j] < 0) { tiefe[j] = tiefe[i] + 1; eltern[j] = i; folge.push(j); } return { eltern, folge, tief: Math.max(...tiefe) * 100 + tiefe.reduce((a, b) => a + b, 0) }; };
  const b = z.map((_, i) => baum(i)).reduce((a, c) => c.tief < a.tief ? c : a), lage = [], neg = v => v.map(a => -a || 0);
  const belegt = new Map(), doppelt = [];
  for (const i of b.folge) {
    const e = b.eltern[i];
    if (e < 0) lage[i] = { n: [0, -1, 0], r: [1, 0, 0], u: [0, 0, 1] };
    else { const { n, r, u } = lage[e], dx = z[i][0] - z[e][0], dy = z[i][1] - z[e][1]; lage[i] = dx === 1 ? { n: r, r: neg(n), u } : dx === -1 ? { n: neg(r), r: n, u } : dy === 1 ? { n: u, r, u: neg(n) } : { n: neg(u), r, u: n }; }
    const k = String(lage[i].n); if (belegt.has(k)) doppelt.push(i); else belegt.set(k, i);
  }
  const alle = [[0, -1, 0], [0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
  return { eltern: b.eltern, wurzel: b.folge[0], richtung: lage.map(l => l.n), doppelt, fehlt: alle.filter(a => !belegt.has(String(a))),
    block: z.some(([x, y]) => [[1, 0], [0, 1], [1, 1]].every(([a, c]) => z.some(q => q[0] === x + a && q[1] === y + c))), gut: n === 6 && !doppelt.length };
}
/* Alle Figuren aus sechs Quadraten: 35 Stück, davon 11 Würfelnetze */
const SECHS = (() => { let stufe = [[[0, 0]]]; for (let n = 1; n < 6; n++) { const neu = new Map(); for (const f of stufe) for (const c of nachbarn(f)) { const g = [...f, c]; neu.set(kennung(g), anfang(g)); } stufe = [...neu.values()]; } return stufe; })();
const breit = z => { const a = drehe(z, 0), b = drehe(z, 1), w = l => Math.max(...l.map(c => c[0])); return w(a) >= w(b) ? a : b; };
const reihe = z => Math.max(...[0, 1, 2, 3, 4].map(y => z.filter(c => c[1] === y).length));
export const NETZE = SECHS.filter(z => falte(z).gut).map(breit).sort((a, b) => reihe(b) - reihe(a));
export const KEINE = SECHS.filter(z => !falte(z).gut).map(breit);

const RECHTS = Math.PI / 2, AUGE = { "0,-1,0": 6, "0,1,0": 1, "0,0,1": 2, "0,0,-1": 5, "1,0,0": 3, "-1,0,0": 4 };
export function wuerfelnetz(zellen, { mittig = true } = {}) {
  const f = falte(zellen); let sx = 0, sz = 0;
  if (mittig) { const m = i => (Math.min(...zellen.map(c => c[i])) + Math.max(...zellen.map(c => c[i]))) / 2; sx = -Math.round(m(0)); sz = -Math.round(m(1)); }
  const z = zellen.map(([x, y]) => [x + sx, y + sz]);
  const flaechen = z.map(([x, y], i) => {
    const e = f.eltern[i], F = { p: [[x - .5, y - .5], [x + .5, y - .5], [x + .5, y + .5], [x - .5, y + .5]], eltern: e, winkel: e < 0 ? 0 : RECHTS, form: "Quadrat", auge: AUGE[f.richtung[i]], doppelt: f.doppelt.includes(i) };
    if (e >= 0) { const [ex, ey] = z[e], mx = (x + ex) / 2, my = (y + ey) / 2; [F.a, F.b] = ex === x ? [[mx - .5, my], [mx + .5, my]] : [[mx, my - .5], [mx, my + .5]]; }
    F.gegen = f.gut ? f.richtung.findIndex(r => r.every((v, k) => v === -f.richtung[i][k] || (!v && !f.richtung[i][k]))) : -1;
    return F;
  });
  const [wx, wz] = z[f.wurzel];
  return { art: "wuerfel", zellen: z, flaechen, faltung: f, luecken: f.fehlt.map(n => ({ n, mitte: [wx + n[0] / 2, .5 + n[1] / 2, wz + n[2] / 2] })) };
}

/* ---------- Andere Körper ---------- */
const flaeche = (p, form, eltern = -1, a, b, winkel = 0, gegen = -1) => ({ p, form, eltern, a, b, winkel, gegen });
const eck = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const kreis = (x, z, r) => Array.from({ length: 72 }, (_, i) => [x + Math.sin(i / 36 * Math.PI) * r, z + Math.cos(i / 36 * Math.PI) * r]);
export const KOERPER = {
  wuerfel: { name: "Würfel", zahlen: "6 Flächen, 12 Kanten, 8 Ecken", netz: () => wuerfelnetz([[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]]) },
  quader: { name: "Quader", zahlen: "6 Flächen, 12 Kanten, 8 Ecken", netz: () => ({ flaechen: [
    flaeche(eck(-1.5, -1.5, 1.5, .5), "Rechteck", -1, 0, 0, 0, 3),
    flaeche(eck(-1.5, .5, 1.5, 1.5), "Rechteck", 0, [-1.5, .5], [1.5, .5], RECHTS, 2),
    flaeche(eck(-1.5, -2.5, 1.5, -1.5), "Rechteck", 0, [-1.5, -1.5], [1.5, -1.5], RECHTS, 1),
    flaeche(eck(-1.5, 1.5, 1.5, 3.5), "Rechteck", 1, [-1.5, 1.5], [1.5, 1.5], RECHTS, 0),
    flaeche(eck(1.5, -1.5, 2.5, .5), "Rechteck", 0, [1.5, -1.5], [1.5, .5], RECHTS, 5),
    flaeche(eck(-2.5, -1.5, -1.5, .5), "Rechteck", 0, [-1.5, -1.5], [-1.5, .5], RECHTS, 4)] }) },
  prisma: { name: "Prisma", zahlen: "5 Flächen, 9 Kanten, 6 Ecken", netz: () => { const h = Math.sqrt(3); return { flaechen: [
    flaeche(eck(-1.5, -1, 1.5, 1), "Rechteck"),
    flaeche(eck(-1.5, 1, 1.5, 3), "Rechteck", 0, [-1.5, 1], [1.5, 1], Math.PI * 2 / 3),
    flaeche(eck(-1.5, -3, 1.5, -1), "Rechteck", 0, [-1.5, -1], [1.5, -1], Math.PI * 2 / 3),
    flaeche([[1.5, -1], [1.5 + h, 0], [1.5, 1]], "Dreieck", 0, [1.5, -1], [1.5, 1], RECHTS),
    flaeche([[-1.5, -1], [-1.5 - h, 0], [-1.5, 1]], "Dreieck", 0, [-1.5, -1], [-1.5, 1], RECHTS)] }; } },
  pyramide: { name: "Pyramide", zahlen: "5 Flächen, 8 Kanten, 5 Ecken", netz: () => { const a = 1, s = 2.1, w = Math.acos(-a / s), d = (p, q, t) => flaeche([p, q, t], "Dreieck", 0, p, q, w); return { flaechen: [
    flaeche(eck(-a, -a, a, a), "Quadrat"), d([-a, a], [a, a], [0, a + s]), d([a, a], [a, -a], [a + s, 0]), d([a, -a], [-a, -a], [0, -a - s]), d([-a, -a], [-a, a], [-a - s, 0])] }; } },
  zylinder: { name: "Zylinder", zahlen: "3 Flächen, 2 gekrümmte Kanten, keine Ecke", netz: () => { const r = .85, h = 2.2, H = h / 2; return { rund: { art: "zylinder", r, h, form: "Mantel" }, flaechen: [
    flaeche(kreis(0, H + r, r), "Kreis", -1, [-1, H], [1, H], RECHTS), flaeche(kreis(0, -H - r, r), "Kreis", -1, [-1, -H], [1, -H], RECHTS)] }; } },
  kegel: { name: "Kegel", zahlen: "2 Flächen, 1 gekrümmte Kante, 1 Spitze", netz: () => { const r = .95, s = 2.7, z0 = -1.8; return { rund: { art: "kegel", r, s, z0, form: "Mantel" }, flaechen: [
    flaeche(kreis(0, z0 + s + r, r), "Kreis", -1, [-1, z0 + s], [1, z0 + s], Math.acos(-r / s))] }; } },
};

/* ---------- Falten im Raum ---------- */
/* Punkt p um die Faltkante a–b der Fläche drehen; „hinein“ ist die Richtung der Fläche von der Kante weg */
const plus = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const punkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export function achse(F) {
  const mx = F.p.reduce((s, q) => s + q[0], 0) / F.p.length, mz = F.p.reduce((s, q) => s + q[1], 0) / F.p.length, kx = F.b[0] - F.a[0], kz = F.b[1] - F.a[1], l = Math.hypot(kx, kz);
  let d = [-kz / l, 0, kx / l]; if ((mx - F.a[0]) * d[0] + (mz - F.a[1]) * d[2] < 0) d = d.map(v => -v);
  return { o: [F.a[0], 0, F.a[1]], v: kreuz(d, [0, 1, 0]) };
}
const dreheUm = (q, v, w) => { const c = Math.cos(w), s = Math.sin(w), k = kreuz(v, q), m = punkt(v, q) * (1 - c); return [0, 1, 2].map(i => q[i] * c + k[i] * s + v[i] * m); };
/* Wohin kommt ein Punkt der Fläche i, wenn die Flächen zu den Anteilen t gefaltet sind? richtung = nur die Drehung */
export function hin(fl, i, q, t, richtung) {
  for (let j = i; j >= 0; j = fl[j].eltern) { const F = fl[j]; if (!F.winkel) continue; const { o, v } = achse(F), w = F.winkel * (typeof t === "number" ? t : t[j]); q = richtung ? dreheUm(q, v, w) : plus(dreheUm(plus(q, o, -1), v, w), o); }
  return q;
}
/* Nachbarkanten im fertigen Körper: je Fläche und Kante der Faltwinkel dort (für die Gehrung der Pappe) und die Partnerkante */
export function kanten(fl) {
  const l = [];
  fl.forEach((F, i) => { if (F.p.length < 9 && !F.doppelt) F.p.forEach((a, k) => { const b = F.p[(k + 1) % F.p.length]; l.push({ i, k, m: hin(fl, i, [(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2], 1), flach: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n: hin(fl, i, [0, -1, 0], 1, true) }); }); });
  const paare = [];
  for (const e of l) for (const f of l) if (e.i < f.i && Math.hypot(...plus(e.m, f.m, -1)) < 1e-6) {
    e.winkel = f.winkel = Math.acos(Math.max(-1, Math.min(1, punkt(e.n, f.n)))); if (Math.hypot(e.flach[0] - f.flach[0], e.flach[1] - f.flach[1]) > 1e-6) paare.push([[e.i, e.k], [f.i, f.k]]);
  }
  return { paare, winkel: (i, k) => l.find(e => e.i === i && e.k === k)?.winkel };
}
/* Vieleck je Kante um w nach innen rücken */
export function einruecken(p, w) {
  const n = p.length, fl = p.reduce((s, a, i) => { const b = p[(i + 1) % n]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) > 0 ? 1 : -1;
  const g = p.map((a, i) => { const b = p[(i + 1) % n], x = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(x, z), nx = -z / l * fl, nz = x / l * fl; return [nx, nz, nx * a[0] + nz * a[1] + (typeof w === "number" ? w : w[i])]; });
  return p.map((_, i) => { const [a, b, c] = g[(i + n - 1) % n], [d, e, f] = g[i], q = a * e - b * d; return [(c * e - b * f) / q, (a * f - c * d) / q]; });
}
