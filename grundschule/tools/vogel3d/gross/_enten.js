/* Schwimmenten, Tauchenten und Säger in 3D: Körper nach Fotos schwimmender Vögel neu geformt.
   Warum: die Maße der Werkstatt gelten für kleine Seitenbilder. In 3D war der Rumpf zu lang und flach, der Kopf zu klein, das Ergebnis sah
   aus wie eine Lockente aus Holz. Hier bekommt jede Art eine neue Körperlinie in cm, der Wasserspiegel ist y = 0. Farben, Muster, Schmuck
   und Haltungen der Werkstatt werden auf die neue Form umgerechnet, ihre Koordinaten bleiben also gültig. */
"use strict";
const mi = (a, b, t) => a + (b - a) * t;
/* Rumpf der Stockente [x, y, Halbmesser, Breite], Schwanzansatz bis Halsgrund */
const RUMPF = {
  schwimm: [[-20.5, 7.2, 2.0, 1.45], [-16, 6.0, 4.4, 1.36], [-8.5, 4.7, 7.4, 1.24], [0, 4.4, 8.7, 1.16], [8, 4.8, 8.0, 1.12], [13.6, 7.4, 5.7, 1.04]],
  tauch: [[-20.5, 3.4, 1.9, 1.5], [-16, 3.7, 4.2, 1.42], [-8.5, 3.6, 7.5, 1.3], [0, 3.6, 9.0, 1.22], [8, 3.9, 8.3, 1.16], [13.4, 6.6, 5.9, 1.06]],
  saeger: [[-23, 3.0, 1.8, 1.5], [-17.5, 3.1, 3.7, 1.42], [-9, 2.9, 6.3, 1.32], [1, 2.9, 7.4, 1.24], [10, 3.4, 6.6, 1.16], [14.8, 6.0, 4.5, 1.06]],
};
/* o: typ, m Maßstab zur Stockente, lang/hoch Streckung des Rumpfs, tief Verschiebung nach unten, kopf [x, y, Halbmesser, Breite],
   hals [Halbmesser unten, oben], schwung (Hals nach hinten gebogen, cm), schnabel (Länge gegenüber der Werkstatt), backe, fluegel, schwanz ... */
function form(alt, X, o) {
  const { rahmen, V } = X, KN = 60, m = o.m, T = RUMPF[o.typ || "schwimm"], lx = m * (o.lang ?? 1), hy = m * (o.hoch ?? 1), tief = o.tief ?? 0;
  const K = o.kopf, rumpf = T.map(p => [p[0] * lx, p[1] * hy - tief, p[2] * hy, p[3] * (o.breit ?? 1)]), B = rumpf[5], h = o.hals || [K[2] * .9, K[2] * .86], sg = o.schwung ?? .25 * m;
  const kette = [...rumpf, [mi(B[0], K[0], .42) - sg * .6, mi(B[1], K[1], .46), h[0], 1], [mi(B[0], K[0], .72) - sg, mi(B[1], K[1], .78), h[1], .97], [K[0], K[1], K[2], K[3] ?? .96]];
  /* alt → neu: am Kopf starr, am Rumpf entlang der Körperlinie */
  const A = alt.kette, kA = A.at(-1), f = K[2] / kA[2], Ro = rahmen(A.map(p => [p[0], p[1], p[2], p[3] ?? 1])), Rn = rahmen(kette);
  const amKopf = p => [K[0] + (p[0] - kA[0]) * f, K[1] + (p[1] - kA[1]) * f, ...p.slice(2)], zurueckKopf = (x, y) => [kA[0] + (x - K[0]) / f, kA[1] + (y - K[1]) / f];
  const zurueck = (x, y, S) => { const s = Math.min(KN - 1e-6, Math.max(0, S * KN)), i = s | 0, t = s - i, g = (R, k, j) => mi(R[i][k][j], R[i + 1][k][j], t), q = mi(Ro[i].r, Ro[i + 1].r, t) / mi(Rn[i].r, Rn[i + 1].r, t), dx = x - g(Rn, "c", 0), dy = y - g(Rn, "c", 1), a = (dx * g(Rn, "t", 0) + dy * g(Rn, "t", 1)) * q, b = (dx * g(Rn, "u", 0) + dy * g(Rn, "u", 1)) * q; return [g(Ro, "c", 0) + a * g(Ro, "t", 0) + b * g(Ro, "u", 0), g(Ro, "c", 1) + a * g(Ro, "t", 1) + b * g(Ro, "u", 1), q]; };
  const dreh = o.farbe || alt.farbe, farbe = p => { const [x, y, q] = zurueck(p.x, p.y, p.s); let c = dreh.call(alt, { ...p, x, y, z: p.z * q, X: p.x, Y: p.y }); /* Lidhaut: gross.js fragt dafür genau eine Stelle ab. Bei glänzenden Köpfen heller, sie glänzt selbst nicht mit und stand als schwarzer Fleck ums Auge */
    if (Math.abs(p.x - lid[0]) < 1e-6 && Math.abs(p.y - lid[1]) < 1e-6 && c.glanz > .4) return { c: V.mul(wert(c), 2.1) };
    return unterm(putz(c && c.c ? { ...c } : { c }, p), p); };
  /* Unter dem angelegten Flügel kurzes, glattes Gefieder, sonst stechen die Körperfedern durch Spiegel und Schirmfedern */
  const unterm = (c, p) => { if (p.s > .66 || fluegel.flanke > .3) return c; const a = fluegel.schulter, b = fluegel.spitze, L = Math.hypot(b[0] - a[0], b[1] - a[1]), ex = (b[0] - a[0]) / L, ey = (b[1] - a[1]) / L, u = ((p.x - a[0]) * ex + (p.y - a[1]) * ey) / L, w = Math.abs(-(p.x - a[0]) * ey + (p.y - a[1]) * ex) / fluegel.hoehe; return u > .2 && u < .95 && w < .55 ? { ...c, l: .45, b: .7, heb: 0 } : c; };
  /* Federn an Farbgrenzen kürzer, sonst franst jede Kante wie ein Sägeblatt aus. Glänzende Köpfe dichter, sonst blitzt dunkle Haut durch */
  const wert = c => { const q = c && c.c ? c.c : c; return X.F(typeof q === "function" ? q(.7, 0) : q); }, roh = p => { const [x, y, q] = zurueck(p.x, p.y, p.s); return wert(dreh.call(alt, { ...p, x, y, z: p.z * q, X: p.x, Y: p.y })); };
  const putz = (c, p) => { const amK = p.s > .72, e = amK ? K[2] * .16 : 1.5 * m; let d = 0; const c0 = wert(c); for (const [a, b] of [[e, 0], [-e, 0], [0, e], [0, -e]]) { const g = roh(amK ? { ...p, x: p.x + a, y: p.y + b, kx: p.kx + a / K[2], ky: p.ky + b / K[2] } : { ...p, x: p.x + a, y: p.y + b, s: Math.min(1, Math.max(0, p.s + a * dichteS)) }); d = Math.max(d, Math.abs(g[0] - c0[0]) + Math.abs(g[1] - c0[1]) + Math.abs(g[2] - c0[2])); }
    if (d > .45) { c.l = Math.min(c.l || 1, 1) * .55; c.b = Math.max(c.b || .4, .55); c.heb = .02; } else if (amK && (c.glanz || 0) > .4 && !(c.l > 1.3)) { c.l = (c.l || 1) * 1.2; c.b = Math.max(c.b || .4, .58); }
    /* rund ums Auge kurz, sonst ragen dunkle Zacken ins Auge */ if (amK) { const a = Math.hypot(p.x - K[0] - alt.auge.ort[0] * K[2], p.y - K[1] - alt.auge.ort[1] * K[2]) / er; if (a < 2.3) { c.l = Math.min(c.l || 1, 1) * .9; c.b = .95; c.heb = .01; } }
    /* Weibchen: Muster feiner, sonst überwiegt der helle Saum */ if (o.weib && !amK && c.muster && c.muster[1] === 4) c.muster = [c.muster[0], 4, c.muster[2] * (o.muster ?? .85)];
    return o.feder ? o.feder(c, p, wert) || c : c; }, dichteS = .125 / (8.4 * lx);
  const er = alt.auge.r * (o.auge ?? 1.08) * K[2], lid = [K[0] + alt.auge.ort[0] * K[2] - er * 1.5, K[1] + alt.auge.ort[1] * K[2] + er * .6];
  const kopfTeil = p => p[0] > A[5][0] - 6 * (kA[2] / 3) && p[1] > A[4][1];
  const plus = [...(o.plus0 || alt.plus || []).map(p => kopfTeil(p) ? [...amKopf(p).slice(0, 2), ...p.slice(2, 7).map(x => x * f), ...p.slice(7)] : [kette[0][0] + (p[0] - A[0][0]) * m, kette[0][1] + (p[1] - A[0][1]) * m, ...p.slice(2)]),
    /* Backen: von vorn eine Birne */ ...(o.backe === 0 ? [] : [[K[0] + .10 * K[2], K[1] - .40 * K[2], .30 * K[2], .78 * K[2], .60 * K[2], .62 * K[2] * (o.backe ?? 1), .36 * K[2]]]),
    /* Rumpf läuft als flacher Keil in den Schwanz aus */ [kette[0][0] - .9 * m, kette[0][1] - .1 * m, 0, 3.4 * m, 1.25 * hy, 2.3 * m, 1.4 * m], ...(o.plus || []).map(p => p)];
  const S = alt.schnabel, sl = f * (o.schnabel ?? 1), sh = f * (o.schnabelhoch ?? 1.1), schnabel = { ...S, ...(o.schnabelort ? { ort: o.schnabelort } : {}), laenge: S.laenge * sl, form: S.form.map(([t, a, b, c, d]) => [t, a * mi(sh, f, t * .7), b * mi(sh, f, t * .7), c * f * (o.schnabelbreit ?? 1), d * mi(sh, f, t * .7)]) };
  /* Haltungen: dieselbe Auslenkung gegenüber der Ruhe, Rumpf wie neu geformt */
  const haltungen = {}; for (const [n, H] of Object.entries(alt.haltungen)) { if (!H.kette) continue; haltungen[n] = { ...H, kette: H.kette.map((p, i) => { const g = i < 6 ? m : f * .5 + m * .5; return [kette[i][0] + (p[0] - A[i][0]) * g, kette[i][1] + (p[1] - A[i][1]) * g, kette[i][2] * (p[2] ?? A[i][2]) / A[i][2]]; }) };
    /* Hals höchstens um die Hälfte dehnen, sonst reißt das Gefieder auf */ const Q = haltungen[n].kette, mx = n === "gruendeln" ? 1.5 : n === "flug" ? 1.12 : 1.35; for (let i = 6; i < 9; i++) { const l0 = Math.hypot(kette[i][0] - kette[i - 1][0], kette[i][1] - kette[i - 1][1]), dx = Q[i][0] - Q[i - 1][0], dy = Q[i][1] - Q[i - 1][1], l = Math.hypot(dx, dy), g = Math.min(1, l0 * mx / l); if (g < 1) for (let j = i; j < 9; j++) { Q[j][0] -= dx * (1 - g); Q[j][1] -= dy * (1 - g); } } }
  const sx = x => x * lx, unten = rumpf[3][1] - rumpf[3][2], W = o.fluegel || {}, F = alt.fluegel, off = alt.offen, bs = alt.bein, tauch = o.typ && o.typ !== "schwimm";
  const fluegel = { ...F, schulter: [sx(8.6), 8.6 * hy - tief], spitze: [sx(-24), (tauch ? 6.6 : 9.2) * hy - tief], hoehe: 7.2 * hy, flanke: .28, bogen: .03, schulterfedern: 1.5, schirm: .86, ende: .55, armEnde: .60, gd: -.05, hd: .004, ...W };
  const alt1 = o.schwinge || alt.schwinge, dunkler = c => V.mul(wert(c), .72), alt0 = (g, i, n, s) => { /* innerste Armschwingen sind Schirmfedern, sonst liegt im Flug farbiger Spiegel quer auf dem Rücken */ if (g === "AS" && i > n * .66) { g = "TF"; i = 0; n = 4; } const c = alt1(g, i, n, s); return s !== "u" && ["GD", "MD", "KD"].includes(g) && !(c && (c.saum || c.muster)) && !(typeof (c && c.c ? c.c : c) === "function") ? { ...(c && c.c ? c : { c }), saum: [dunkler(c), .05] } : c; }, OBEN = { UG: "GD", UM: "MD", UK: "KD" };
  /* Unterseite der Oberflügeldecken wie oben, sonst schimmern helle Streifen auf dem Rücken */
  const schwinge = (g, i, n, s) => s === "u" && OBEN[g] && [4, 9, 10, 18, 32].includes(n) ? alt0(n === 18 ? "SF" : n === 4 ? "TF" : n === 10 ? "HD" : OBEN[g], i, n, "o") : alt0(g, i, n, s);
  const Z = alt.schwanz, so = o.schwanz || {}, schwanz = { ...Z, ort: [kette[0][0] + .6 * m, kette[0][1] + .2 * m], laengen: Z.laengen.map(l => l * (so.lang ?? .92)), breite: Z.breite * (so.breit ?? 1.35), ruhe: Math.max(Z.ruhe ?? 4, so.ruhe ?? 12), winkel: so.winkel ?? (tauch ? 2 : -7), dach: so.dach ?? .25 };
  return { kette, linie: 0, plus, schnabel, farbe, schwinge, haltungen, fluegel, schwanz,
    auge: { r: alt.auge.r * (o.auge ?? 1.08) }, feder: { kopf: alt.feder.kopf * (o.kopffeder ?? 1), rumpf: alt.feder.rumpf * (o.rumpffeder ?? (o.weib ? 1.25 : .85)) },
    strich: alt.strich ? p => alt.strich([...zurueckKopf(p[0], p[1]), p[2] / f]) : undefined,
    bein: { ...bs, ort: [sx(-2.5), unten + 3 * m, 3.9 * m], fuss: [sx(-1.5), unten - 3.2 * m], lauf: 4.6 * m },
    offen: { ...off, ort: [sx(7), 9 * hy - tief, 6.6 * m] },
    ...(o.zusatz ? { zusatz: o.zusatz } : alt.zusatz ? { zusatz(v, h) { /* Schmuckfedern am Kopf der Werkstatt mitnehmen */ const i0 = v.n; alt.zusatz.call(alt, v, h); for (const p of v.P.slice(i0)) p.p = [...amKopf(p.p).slice(0, 2), p.p[2] * f]; } } : {}),
    d3: { federn: 6400, huelle: .07, wesen: { gewichte: { tauchen: 0 } }, ...o.d3 } };
}
/* Verhalten: Tauchenten und Säger tauchen, statt zu gründeln, und picken nicht an Land */
const WESEN = require("./_tauchvoegel.js").WESEN;
module.exports = { form, RUMPF, WESEN };
