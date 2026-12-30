/* Echter Frosch (Rana, Pelophylax). Bauhaltung: Leib waagerecht, Hinterbein halb gebeugt, damit Sitzen und Strecken gleich weit weg sind. Eine Länge von 10 = Schnauze bis Hinterende.
   A: grund, grund2, fleck, bauch, maske (0/1), rueckenstreif (Farbe oder 0), flecken (Dichte), leisten (Farbe), binden (Farbe), schwanz (0 bis 1, Jungfrosch), jung (0 bis 1), schallblasen */
"use strict";
const { auf, M, fuss, glatt, zellen } = require("../../teile.js"), mi = (a, b, t) => a + (b - a) * t, { hypot, abs, min, max, cos, sin, PI, atan2 } = Math;
module.exports = (A, mehr) => {
  const jg = A.jung || 0, kf = 1 + .10 * jg, sw = A.schwanz || 0, b = A.breit || 1;
  const vorn = [[1.45, 1.35, 1.25], [.95, 1.10, 3.0], [2.45, .42, 3.85], [2.95, .20, 4.0], [3.95, .12, 4.15]], hinten = [[-3.75, 1.72, .72], [-1.55, 1.55, 4.35], [-5.25, 1.0, 7.0], [-4.05, .26, 8.95], [-2.2, .14, 11.6]];
  const X = [[-5.0, 1.75, .22, .30], [-4.6, 1.78, .52, .66], [-3.8, 1.82, .84, 1.02], [-2.6, 1.88, 1.13, 1.45 * b], [-1.2, 1.88, 1.30, 1.88 * b], [.3, 1.88, 1.34, 2.02 * b], [1.5, 1.92, 1.27, 1.92 * b], [2.4, 1.95, 1.14, 1.86 * kf], [3.2, 1.92, .94, 1.66 * kf], [3.95, 1.86, .70, 1.26 * kf], [4.45, 1.83, .54, .98 * kf], [4.80, 1.82, .38, .70 * kf]].map(x => [x[0] > 2.9 ? 2.9 + (x[0] - 2.9) * (1 - .10 - .12 * jg) : x[0], ...x.slice(1)]), mitte = glatt(X);
  const HF = [.40, .56, .80, 1.0, .74], fh = fuss("h", hinten, { zehen: 5, faecher: 74, lang: 3.9, dick: .105, handr: .36, w: .08, laengen: HF, boden: .12, kuppe: .75 }), fv = fuss("v", vorn, { zehen: 4, faecher: 112, lang: 1.55, dick: .115, handr: .32, w: .08, laengen: [.78, .74, 1, .74], boden: .13, kuppe: .95 });
  /* Schwimmhaut zwischen den Zehen: außen von Spitze zu Spitze mit Bögen dazwischen */
  const O = fh.orte, an = (o, f) => o[0].map((x, i) => f < .5 ? mi(x, o[1][i], f * 2) : mi(o[1][i], o[2][i], f * 2 - 1)), rand = [], basis = [], haut = A.schwimmhaut || .72; O.forEach((o, i) => { rand.push(an(o, haut + .12)); basis.push(an(o, .02)); if (i < 4) { const p = an(o, haut * .74), q = an(O[i + 1], haut * .62); rand.push(p.map((x, k) => (x + q[k]) / 2)); basis.push(o[0].map((x, k) => (x + O[i + 1][0][k]) / 2)); } });
  /* Lage auf dem Bein: Abstand vom Rumpf entlang der Glieder, für die Binden */
  const lauf = (g, q) => { let best = 9, s = 0, L = 0; for (let i = 0; i < 4; i++) { const a = g[i], d = g[i + 1].map((x, k) => x - a[k]), l = hypot(...d), t = min(1, max(0, d.reduce((c, x, k) => c + x * (q[k] - a[k]), 0) / l / l)), r = hypot(...a.map((x, k) => q[k] - x - d[k] * t)); if (r < best) { best = r; s = L + t * l; } L += l; } return { s, r: best }; };
  const leiste = x => 1.12 - .16 * auf(1, -3.5, x) + .10 * auf(2.0, 2.9, x); /* Abstand der Rückenleisten von der Mitte */
  const AX = [...Array.from({ length: 8 }, (_, i) => { const l = mi(.10, .95, sw); return [-4.5 - (8 - i) * l, 1.75]; }), [-4.5, 1.76], [-2.6, 1.85], [-.6, 1.88], [1.1, 1.9], [2.2, 1.92], [5.0, 1.82]], sl = 8 * .95 * sw;
  const schw = sw ? { k: "A", rumpf: [[-4.5 - sl, 1.75, .04, .03], [-4.5 - sl * .7, 1.75, .16 * sw + .08, .10], [-4.5 - sl * .35, 1.76, .30, .24], [-4.4, 1.78, .52, .55]], w: .4 } : null;
  return {
    bauart: "frosch", netz: .072, tau: .17, feld: .8, korn: 7, bildweite: .62,
    gelenke: { achse: AX, vorn, hinten, kehle: [3.2, 1.35, 0], blase: [2.25, 1.35, 1.72 * kf], schulter: "W3" },
    teile: [{ k: "A", rumpf: X, w: .4 }, ...(schw ? [schw] : []), { k: "K", e: [[2.98, 2.68, .98 * kf], [.74 * kf, .56, .54], -6, 14], w: .34 }, /* Augenhügel */ { k: "K", e: [[3.78 - .14 * jg, 2.18, .34], [.8, .24, .34], -22, 8], w: .3 },
      { k: "v0", z: [vorn[0], vorn[1], .60, .42], w: .42 }, { k: "v1", z: [vorn[1], vorn[2], .44, .27], w: .2 }, ...fv,
      { k: "h0", z: [hinten[0], [-2.6, 1.62, 2.7], .92, .80], w: .5 }, { k: "h0", z: [[-2.6, 1.62, 2.7], hinten[1], .80, .44], w: .3 }, { k: "h1", z: [hinten[1], [-3.0, 1.33, 5.3], .44, .56], w: .22 }, { k: "h1", z: [[-3.0, 1.33, 5.3], hinten[2], .56, .27], w: .3 }, ...fh],
    falten(p) { const az = abs(p[2]), oben = auf(1.9, 2.3, p[1]), l = leiste(p[0]); return -.075 * oben * (1 - auf(.05, .20, abs(az - l))) * auf(-4.2, -3.0, p[0]) * auf(2.7, 2.2, p[0]) /* Rückenleisten */ + .045 * (1 - auf(0, .13, abs(p[1] - 1.62 + .05 * (p[0] - 3)))) * auf(1.95, 2.3, p[0]) * auf(2.6, 2.2, az) /* Maul */ + .045 * (1 - auf(0, .13, abs(hypot(p[0] - 1.92, p[1] - 2.12) - .40))) * auf(1.2, 1.5, az) * auf(2.4, 2.2, az); /* Trommelfell */ },
    loecher: [[[4.46 - .20 * jg, 2.12, .30], [.09, .06, .06], 0, 0, .06]],
    zonen: [{ k: "U", m: [3.1, 1.15, 0], r: [1.7, .75, 1.7], kern: .3, wo: p => auf(1.55, 1.25, p[1]) }],
    saeume: [{ paar: 1, k: "h3", basis, rand, n: 72, m: 7, farbe: (u, r) => ({ c1: M(A.grund2, A.haut || [150, 128, 92], r), alpha: mi(.9, .62, r), glanz: .7, licht: 1 }) }, ...(sw ? [1, -1].map(o => ({ basis: [[-4.2, 1.78 + o * .5], [-4.5 - sl * .4, 1.76 + o * .26], [-4.5 - sl * .97, 1.75]], rand: [[-4.2, 1.78 + o * .55], [-4.5 - sl * .4, 1.76 + o * (.26 + .55 * sw)], [-4.5 - sl * 1.03, 1.75]], n: 50, m: 6, farbe: (u, r) => ({ c1: M(A.grund, A.grund2, r), alpha: mi(.95, .5, r), glanz: .5, licht: 1 }) })) : [])],
    blasen: A.schallblasen ? [{ m: [2.25, 1.38, 1.62], r: 1.18, farbe: A.schallblasen }] : [],
    auge: { m: [3.06, 2.70, 1.15 * kf], r: .50 * (1 + .12 * jg), n: [.30, .10, .95], iris: A.iris, iris2: A.iris2, rand: [18, 14, 8], pupille: "oval", weite: .84, strich: A.strich || 0, lid: A.grund },
    farbe(p, n, z) {
      const [cy, ho, br] = mitte(p[0]), w = atan2(p[2] / br, (p[1] - cy) / ho) * 180 / PI, aw = abs(w), az = abs(p[2]), q = [p[0], p[1], az], a = z.rausch(.9), c = z.rausch(3), e = z.rausch(7) * .6 + z.rausch(14) * .4, bein = auf(.35, .7, z.bein), hi = p[0] < -.2 || az > 4.6, B = lauf(hi ? hinten : vorn, q);
      let c1 = M(M(A.grund, A.grund2, auf(.35, .7, a * .6 + c * .4)), A.sprenkel || A.fleck, .55 * auf(.52, .72, e)), f1 = -1, f2 = -1;
      const unten = bein > .5 ? auf(-.05, -.6, n[1]) : auf(104, 126, aw + (c - .5) * 14); c1 = M(c1, A.flanke || A.bauch, auf(78, 108, aw) * (1 - bein) * .65); c1 = M(c1, A.bauch, unten);
      if (A.leisten && !z.bein) c1 = M(c1, A.leisten, (1 - auf(.08, .24, abs(az - leiste(p[0])))) * auf(1.95, 2.3, p[1]) * auf(-4.3, -3.2, p[0]) * auf(2.6, 2.2, p[0]) * .8);
      if (A.rueckenstreif) c1 = M(c1, A.rueckenstreif, (1 - auf(.10, .22, az + (c - .5) * .10)) * auf(2.0, 2.4, p[1]) * (1 - bein) * .9);
      /* Flecken auf Rücken und Flanke, Binden auf den Beinen */
      if (bein < .5) { const s = zellen(p[0] + 30 + (c - .5) * .5, w / 57.3 * (ho + br) / 2 + (a - .5) * .5, 1.12, .8); f1 = s.z < A.flecken ? .20 + .22 * s.z / A.flecken - s.a + (c - .5) * .34 : -1; f1 = min(f1, (116 - aw) / 60, A.rueckenstreif ? az - .30 : 9, (3.0 - p[0]) * .5, (.42 - bein) * .5, p[0] > 1 ? (p[1] - 1.75) + max(0, 2 - p[0]) : 9); const lip = (p[1] - 1.62 + .05 * (p[0] - 3)); if (p[0] > 2 && lip < 0) c1 = M(c1, A.bauch, auf(-.06, -.3, lip) * .6); if (p[0] > 2.6 && abs(lip - .12) < .12 && !A.maske) c1 = M(c1, A.fleck, .35); }
      else { const T = hi ? 1.75 : 1.5, k = cos((B.s + (hi ? .3 : .55)) / T * 2 * PI + (c - .5) * 1.3); f1 = (k - .55) * .20 - auf(0, -.5, n[1]) * .5 - (hi && B.s > 12.6 ? .2 : 0); }
      if (A.maske) { /* dunkler Schläfenfleck vom Nasenloch über Auge und Trommelfell bis zur Schulter */ const x = p[0], tr = (a, b, ra, rb) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = min(1, max(0, ((x - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return mi(ra, rb, t) - hypot(x - a[0] - dx * t, p[1] - a[1] - dy * t); }; if (az > .3 && bein < .5) f2 = max(tr([2.75, 2.36], [1.85, 2.10], .30, .40), tr([1.85, 2.10], [.75, 1.62], .40, .06), az > .2 ? tr([3.45, 2.36], [4.55, 2.10], .10, .05) : -1) + (c - .5) * .12; f2 = f2 > -1 ? min(f2, (.42 - bein) * .5) : -1; const li = 1 - auf(.05, .17, abs(p[1] - 1.76)); if (x > 1.7 && az > .3 && f2 < 0) c1 = M(c1, A.bauch, li * .55 * auf(1.5, 2.1, x)); }
      const trommel = hypot(p[0] - 1.92, p[1] - 2.12); let c3 = M(A.fleck, A.grund, A.maske && trommel < .40 && az > 1 ? .42 : 0); if (!A.maske && az > 1.2 && trommel < .42) c1 = M(c1, A.trommel || A.fleck, .55);
      return { c1, c2: M(A.fleck, A.grund, .10 + .25 * c + .25 * bein), f1, w1: .035, c3, f2, w2: .035, glanz: A.glanz ?? .62, korn: .55, licht: .4 };
    }, ...mehr,
  };
};
