/* Rothirsch: eine Vorlage für alle Kleider. hirsch({ wer: "m" | "w" | "k", winter, geweih: "fertig" | "bast" })
   Hirsch und Hirschkuh: 5 cm je Einheit, Widerrist 25 Einheiten = 125 cm. Kalb: 3,2 cm je Einheit. */
"use strict";
const { bau, auf, M } = require("../../koerper.js"); require("../../../../js/saeuger3d-knochen.js"); const S3 = globalThis.Saeuger3D;
const mi = (a, b, t) => a + (b - a) * t, { hypot, abs, sign, max, min } = Math;
/* ---------- Geweih ---------- */
/* Weiche Stange durch wenige Punkte [x, y, z, Radius]. Wo die Stange fast senkrecht steht, wechselt der Bäcker das Gerüst der Ringe: dort wird geteilt, sonst schnürt sie sich ein */
const stange = (P, K, stufen = 4, perlen = .05) => {
  const g = i => P[min(P.length - 1, max(0, i))], L = [], n = P.length - 1;
  for (let i = 0; i < n; i++) for (let k = 0; k < stufen + (i === n - 1); k++) { const t = k / stufen, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], x = [0, 1, 2, 3].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t)); const u = (i + t) / n; x[3] = max(.05, mi(b[3], c[3], t) * (1 + (k % 2 ? perlen : -perlen) * (u < .75 ? 1 : 0))); L.push([...x, u]); }
  const e = L[L.length - 1]; if (!K.stumpf) e[3] = .03; else { const v = L[L.length - 2], d = [0, 1, 2].map(m => e[m] - v[m]); for (const [s, r] of [[.45, .72], [.7, .06]]) L.push([...d.map((x, m) => e[m] + x * s), e[3] * r, 1]); }
  const steil = i => { const a = L[max(0, i - 1)], b = L[min(L.length - 1, i + 1)], d = [0, 1, 2].map(m => b[m] - a[m]); return abs(d[1]) / hypot(...d) > .9; }, farbe = u => M(K.farbe, K.spitze, K.ab ? auf(K.ab, 1, u) : u * u);
  const aus = []; let an = 0; for (let i = 1; i <= L.length; i++) if (i === L.length || steil(i) !== steil(i - 1)) { const S = L.slice(max(0, an - 1), min(L.length, i + 1)); if (S.length > 1) aus.push({ p: S.map(x => x.slice(0, 3)), r: S.map(x => x[3]), farbe: farbe(S[0][4]), spitze: farbe(S[S.length - 1][4]) }); an = i; }
  return aus;
};
const GEWEIH = {
  /* Zwölfender: Aug-, Eis- und Mittelspross, oben die Krone. Die Stange geht nach hinten und außen, dann nach oben, die Spitzen wieder einwärts */
  fertig: () => { const K = { farbe: [72, 54, 40], spitze: [214, 196, 164], ab: .62 }, S = { farbe: [80, 60, 44], spitze: [222, 206, 176] }; return [
    { p: [[16.55, 35.0, 1.15], [16.45, 35.75, 1.3], [16.4, 35.9, 1.33], [16.35, 36.15, 1.4]], r: [.72, .74, .98, .7], farbe: K.farbe },
    ...stange([[16.4, 35.9, 1.3, .74], [15.4, 37.7, 2.7, .66], [13.4, 40.3, 5.6, .60], [12.1, 43.4, 8.5, .56], [12.0, 47.0, 10.0, .53], [12.9, 50.2, 9.7, .38], [14.2, 53.0, 8.2, .1]], K),
    ...stange([[16.2, 36.3, 1.6, .50], [18.4, 36.8, 2.5, .42], [20.6, 38.2, 3.3, .30], [21.7, 40.4, 3.6, .1]], S), ...stange([[15.3, 38.0, 2.7, .44], [17.0, 39.0, 4.1, .36], [18.4, 40.7, 4.9, .26], [18.8, 42.6, 5.1, .1]], S),
    ...stange([[12.7, 41.9, 7.1, .46], [14.8, 42.9, 8.6, .38], [16.6, 44.6, 9.3, .28], [17.2, 47.0, 9.1, .1]], S),
    ...stange([[12.0, 47.0, 10.0, .46], [10.9, 49.2, 11.5, .36], [10.9, 52.4, 11.8, .1]], S), ...stange([[12.3, 48.0, 9.95, .42], [14.7, 49.2, 10.8, .34], [16.4, 51.5, 10.4, .1]], S)]; },
  /* Bastgeweih im Frühsommer: kürzer, dick, stumpfe Enden, samtig */
  bast: () => { const K = { farbe: [112, 86, 64], spitze: [146, 118, 92], stumpf: 1 }; return [
    { p: [[16.55, 35.0, 1.15], [16.4, 35.9, 1.33], [16.3, 36.3, 1.45]], r: [.78, .92, .8], farbe: K.farbe },
    ...stange([[16.4, 35.8, 1.3, .84], [15.4, 37.6, 2.5, .78], [13.8, 39.9, 4.7, .74], [12.6, 42.5, 7.2, .72], [12.1, 44.7, 9.4, .70]], K, 4, 0), ...stange([[16.2, 36.4, 1.6, .60], [18.3, 37.0, 2.5, .54], [20.0, 38.2, 3.1, .46], [20.6, 39.5, 3.3, .40]], K, 4, 0),
    ...stange([[15.2, 38.0, 2.8, .52], [16.7, 39.0, 4.0, .46], [17.6, 40.2, 4.6, .40]], K, 4, 0), ...stange([[13.1, 41.4, 6.1, .54], [14.8, 42.4, 7.2, .50], [15.8, 43.7, 7.6, .44]], K, 4, 0), ...stange([[12.4, 43.7, 8.4, .62], [13.4, 45.0, 9.5, .58], [14.4, 46.0, 10.0, .50]], K, 4, 0)]; }
};
/* ---------- Körper ---------- */
const FORM = {
  m: { massstab: 5, laenge_cm: 205,
    rumpf: [[-19.9, 21.6, 16.6, 2.5], [-17.8, 23.3, 15.6, 3.4], [-13.5, 24.3, 15.4, 4.2], [-7, 24.3, 14.2, 4.5], [-1, 24.4, 12.8, 4.8], [4, 25.0, 12.2, 4.6], [8, 24.2, 13.4, 3.8], [10.9, 21.4, 15.8, 2.6]],
    hals: [[5.4, 19.4, 6.0, 4.0], [9.6, 22.4, 5.3, 3.4], [12.7, 26.6, 4.2, 2.85], [15.0, 31.4, 3.1, 2.3]], halsgelenk: [8.2, 20.2], kopfgelenk: [16.0, 32.0],
    vorn: [[7.0, 18.6, 2.6], [4.4, 14.2, 2.9], [5.5, 8.2, 2.6], [5.9, 1.45, 2.6]], vr: [2.5, 2.15, .82, .60], hinten: [[-14.6, 19.6, 2.1], [-12.2, 15.6, 3.1], [-18.3, 9.8, 2.7], [-16.9, 1.45, 2.7]], hr: [4.3, 2.4, .86, .62] },
  w: { massstab: 4.4, laenge_cm: 180,
    rumpf: [[-19.6, 22.1, 17.4, 2.4], [-17.6, 23.8, 16.2, 3.2], [-13.5, 24.7, 15.6, 3.9], [-7, 24.3, 14.2, 4.3], [-1, 24.1, 13.4, 4.5], [4, 24.6, 13.6, 4.0], [8, 23.8, 14.6, 3.1], [10.3, 21.8, 16.8, 2.1]],
    hals: [[6.0, 20.0, 4.8, 3.0], [10.2, 23.6, 3.4, 2.3], [13.0, 28.2, 2.6, 1.95], [15.0, 32.2, 2.3, 1.85]], halsgelenk: [8.4, 20.8], kopfgelenk: [16.0, 32.0],
    vorn: [[7.0, 18.8, 2.2], [4.4, 14.8, 2.5], [5.5, 8.5, 2.25], [5.9, 1.4, 2.25]], vr: [2.2, 1.8, .72, .54], hinten: [[-14.5, 20.0, 1.9], [-12.3, 16.0, 2.8], [-18.2, 10.0, 2.4], [-16.9, 1.4, 2.4]], hr: [4.1, 2.15, .78, .56] },
  k: { massstab: 3.1, laenge_cm: 95,
    rumpf: [[-18.7, 23.4, 18.6, 2.1], [-17.0, 25.0, 17.4, 2.9], [-13.3, 25.7, 17.0, 3.5], [-7, 25.2, 16.2, 3.7], [-1, 24.7, 15.4, 3.8], [4, 24.7, 15.3, 3.5], [7.6, 23.8, 16.6, 2.8], [9.6, 22.0, 18.2, 2.0]],
    hals: [[5.8, 20.6, 4.0, 2.6], [9.8, 24.2, 2.9, 2.1], [12.8, 28.6, 2.35, 1.85], [15.0, 32.4, 2.2, 1.8]], halsgelenk: [8.2, 21.6], kopfgelenk: [16.0, 32.2],
    vorn: [[6.6, 19.6, 1.9], [4.2, 16.0, 2.2], [5.4, 9.2, 2.0], [5.8, 1.35, 2.0]], vr: [2.0, 1.55, .76, .54], hinten: [[-14.2, 20.8, 1.7], [-12.2, 16.9, 2.4], [-17.4, 10.4, 2.1], [-16.2, 1.35, 2.1]], hr: [3.6, 1.8, .80, .56] }
};
/* Kopf der Hirsche: lang, gerader Nasenrücken. Das Kalb hat eine kurze Schnauze und eine runde Stirn */
const KOPF = {
  m: { kopf: [[15.6, 33.3, 2.3, 1.95], [17.8, 33.25, 2.45, 2.2], [20.0, 32.45, 2.15, 1.85], [22.4, 31.4, 1.64, 1.34], [24.4, 30.5, 1.36, 1.24]], backen: [[18.2, 32.0, .9], [2.0, 1.5, 1.15], -25], nase: [[25.4, 30.4], [.52, .56, .80], -25], maul: { linie: [58, 45, 39], x: 23.3, y: x => 29.78 - .22 * (x - 23.3), kinn: 25.0, dick: .66, zunge: [[23.6, 29.4, 0], [.9, .15, .4]] }, auge: { ort: [19.3, 33.35, 1.72], r: .68 }, ohr: { ort: [14.9, 35.9, 3.6], hoch: 3.0, breit: 1.25, dick: .24, neig: 24, aus: 54, dreh: 46, spitz: .6, fein: .62 }, gan: [[20.2, 31.25, 0], [2.6, 1.25, 1.2], -25] },
  k: { kopf: [[15.6, 33.4, 2.3, 2.05], [17.8, 33.5, 2.5, 2.3], [19.8, 32.8, 2.1, 1.9], [21.6, 31.8, 1.5, 1.3], [22.9, 31.15, 1.18, 1.08]], backen: [[18.2, 32.2, .9], [1.9, 1.5, 1.15], -25], nase: [[23.6, 31.0], [.62, .64, .78], -25], maul: { linie: [58, 45, 39], x: 22.0, y: x => 30.55 - .22 * (x - 22.0), kinn: 23.3, dick: .58, zunge: [[22.7, 30.2, 0], [.9, .14, .34]] }, auge: { ort: [19.2, 33.5, 1.9], r: .80 }, ohr: { ort: [15.0, 36.6, 3.2], hoch: 3.1, breit: 1.45, dick: .26, neig: 20, aus: 48, dreh: 40, spitz: .55, fein: .62 }, gan: [[19.8, 31.7, 0], [2.1, 1.2, 1.15], -25] }
};
KOPF.w = { ...KOPF.m, ohr: { ort: [15.2, 36.0, 3.0], hoch: 2.9, breit: 1.3, dick: .26, neig: 22, aus: 42, dreh: 42, spitz: .6, fein: .62 } };
/* ---------- Farben: a Grund, b Haarspitze ---------- */
const KLEID = {
  sommer: { ruecken: [[86, 60, 45], [95, 67, 50]], flanke: [[106, 75, 55], [115, 82, 61]], bauch: [[112, 88, 66], [140, 114, 88]], hals: [[92, 69, 55], [98, 75, 60]], kopf: [[98, 78, 63], [118, 97, 79]], bein: [[76, 60, 50], [94, 75, 62]], spiegel: [[182, 146, 98], [208, 176, 128]], rand: [58, 42, 33], l: 1.35, d: .50, st: -.05 },
  winter: { ruecken: [[74, 60, 50], [98, 82, 68]], flanke: [[88, 74, 62], [116, 99, 83]], bauch: [[70, 60, 52], [94, 82, 71]], hals: [[60, 48, 41], [86, 71, 59]], kopf: [[88, 74, 62], [112, 97, 82]], bein: [[62, 53, 47], [82, 71, 62]], spiegel: [[186, 158, 116], [212, 188, 148]], rand: [50, 40, 34], l: 1.9, d: .52, st: 0 }
};
function hirsch(W) {
  const F = FORM[W.wer], H = KOPF[W.wer], C = KLEID[W.winter ? "winter" : "sommer"], m = W.wer === "m", kalb = W.wer === "k", mt = (P, a, b, t) => M(P[a], P[b], t), NX = H.nase[0][0], NY = H.nase[0][1];
  const [, , VK, VB] = F.vorn, [, , HK, HB] = F.hinten, vc = F.vr[2], hc = F.hr[2], hl = F.rumpf[0];
  const B = bau({
    name: W.name, latein: "Cervus elaphus", laenge_cm: F.laenge_cm, massstab: F.massstab, bauart: "huf",
    rumpf: F.rumpf, hals: F.hals, halsweich: 3, halsgelenk: F.halsgelenk, kopfgelenk: F.kopfgelenk, kopf: H.kopf, backen: H.backen, nase: H.nase, nasenfarbe: [34, 29, 28], maul: H.maul, ohr: H.ohr,
    auge: { tief: .74, iris: [58, 36, 22], pupille: .47, ring: [16, 12, 10], um: W.winter ? [66, 54, 45] : [76, 58, 45], richt: [.40, .08, .90], ...H.auge },
    vorn: { g: F.vorn, r: F.vr, flach: .62, weich: 1.6, fuss: "huf", lang: m ? 1.9 : 1.7, breit: m ? .74 : .62, hufhoch: 1.05, afterweit: vc + .1 }, hinten: { g: F.hinten, r: F.hr, flach: .62, weich: 1.8, fuss: "huf", lang: m ? 1.9 : 1.7, breit: m ? .72 : .60, hufhoch: 1.05, afterweit: vc + .1 },
    teile: [
      /* Keule bis zum Sitzbein, Sprungbein, Handwurzel, Fesselköpfe, Bug, Ganasche */
      { k: "hinten0", z: [[-16.7, F.hinten[0][1] - .6, 1.9], [-16.2, F.hinten[1][1] - 1.4, 2.8], F.hr[0] * .72, F.hr[1] * .70, .7], w: 2.6, s: 1 }, { k: "hinten1", z: [[-14.6, F.hinten[1][1] - 1.0, 2.9], [HK[0] + .7, HK[1] + 1.8, 2.75], F.hr[1] * .78, hc * 1.25, .75], w: 1.8, s: 1 }, { k: "hinten2", e: [[HK[0] - .45, HK[1] + .1, HK[2]], [hc * .82, 1.35, hc * .80], 16], w: .9, s: 1 }, { k: "vorn2", e: [[VK[0] + .18, VK[1], VK[2]], [vc * .98, 1.5, vc * .98], 0], w: .9, s: 1 },
      { k: "brust", e: [[5.0, F.vorn[0][1] - .6, F.vorn[0][2] + .1], [3.0, 5.0, m ? 2.0 : 1.7], -14], w: 2.4, s: 1 },
      { k: "vorn2", e: [[VB[0] - .3, 2.7, VB[2]], [vc * .96, .9, vc * .92], 0], w: .6, s: 1 }, { k: "hinten2", e: [[HB[0] - .4, 2.7, HB[2]], [hc * .92, .9, hc * .88], 0], w: .6, s: 1 },
      { k: "kopf", e: H.gan, w: 1.2 },
      /* Unterlippe schließt das Maul vorn */
      { k: "kiefer", e: [[NX - .75, H.maul.y(NX - .75) - .34, 0], [.72, .40, NX > 25 ? .84 : .74], -12], w: .4 },
      /* Kehle: der Winkel zwischen Unterkiefer und Hals ist weich gefüllt */
      { k: "hals", e: [[H.gan[0][0] - 2.9, H.gan[0][1] - (m ? .9 : .7), 0], [2.6, m ? 2.1 : 2.0, 1.35], 40], w: 1.8 }
    ],
    mittelfuss: [.25, .5], schwanz: { g: [0, 1, 2, 3, 4, 5].map(i => [hl[0] + .5 - [0, .7, 1.1, 1.3, 1.4, 1.4][i], hl[1] - .2 - [0, .5, 1.1, 1.8, 2.5, 3.2][i], 0]), r: [.75, .7, .62, .55, .45, .32] },
    horn: W.geweih ? GEWEIH[W.geweih]() : [],
    hufe: [38, 32, 29], fein: { pfote: 13.5, netz: W.grob ? [1.0, .7, .45] : [.50, .34, .22] }, beinstrich: [19, 14], haarab: 2.1, kopfmitte: [19.5, m ? 37.5 : 34, 0], mitte: [0, m ? 24 : 20, 0], radius: m ? 62 : 50,
    fell(p, n, g, z) {
      const [x, y] = p, s = abs(p[2]), r = z.rauschen, f = (r(.8) - .5) * .8, f2 = r(.35) - .5, o = auf(-.1, .85, n[1]);
      let a = mt(C.flanke.concat(C.ruecken), 0, 2, o), b = mt(C.flanke.concat(C.ruecken), 1, 3, o), l = C.l, d = C.d, dunkel = 0, steif = C.st;
      const u = auf(-.45, -.95, n[1] + f * .15); a = M(a, C.bauch[0], u); b = M(b, C.bauch[1], u);
      /* Glattes Fell zeichnet die Haut selbst. Damit der Rumpf nicht glatt wirkt: Licht und Schatten der Muskeln (Schulterblatt, Rippenbogen, Flanke, Keule) und feine Strähnen */
      const fleck = (cx, cy, rx, ry, w) => { const c = Math.cos(w), q = Math.sin(w), X = x - cx, Y = y - cy; return auf(1, .1, hypot((X * c + Y * q) / rx, (Y * c - X * q) / ry)) * auf(.5, 1.6, s); }, rumpf = 1 - g.kopf, str = (r(1.7) - .5) * .16 + (r(3.1) - .5) * .10,
        ton = str + rumpf * (.20 * fleck(4.2, 20, 2.6, 4.6, .25) - .18 * fleck(.2, 18.5, 1.9, 5.5, .2) + .12 * fleck(-4.5, 20.5, 4.5, 3.2, 0) - .13 * fleck(-9.6, 17.0, 2.4, 4.4, -.35) + .20 * fleck(-14.2, 19.2, 3.2, 4.2, -.3) - .14 * fleck(-1, 14, 9, 1.8, 0)), ht = c => c.map(v => v * (1 + ton));
      const fl = f2 * .5; a = M(a, C.ruecken[0], max(0, fl)); b = M(b, C.ruecken[1], max(0, fl)); const aal = auf(.75, .2, s) * auf(.4, .8, n[1]) * (kalb ? .75 : .45); a = M(a, C.rand, aal); b = M(b, C.rand, aal * .8);
      if (kalb) { /* weiße Flecken in Reihen längs des Rückens */
        const bo = F.rumpf.reduce((q, R, i) => i && x > F.rumpf[i - 1][0] && x <= R[0] ? mi(F.rumpf[i - 1][1], R[1], (x - F.rumpf[i - 1][0]) / (R[0] - F.rumpf[i - 1][0])) : q, 24); let t = 0;
        [1.0, 3.3, 5.5].forEach((tief, i) => { const sch = 2.7, k = Math.round((x + i * 1.25) / sch), w = Math.sin(k * 12.9 + i * 78.2) * 43758.5, h = w - Math.floor(w), cx = k * sch - i * 1.25 + (h - .5) * 1.0, cy = bo - tief + (h * 7 % 1 - .5) * .9; t = max(t, auf(.78, .5, hypot((x - cx) * .85, y - cy) / (i > 1 ? .7 : .86))); });
        t *= .85 * auf(.55, 1.1, s) * auf(-17.5, -16, x) * auf(9, 7, x) * (1 - g.kopf) * (1 - g.hals) * (1 - g.bein * auf(17.5, 15.5, y)); a = M(a, [206, 190, 166], t); b = M(b, [232, 220, 200], t); }
      if (g.hals > 0) { /* Hals: Hirsche tragen eine Mähne, im Winter lang und dunkel */
        const h = g.hals, vor = auf(.3, -.6, n[1]); a = M(a, C.hals[0], h * .9); b = M(b, C.hals[1], h * .9); if (m && W.geweih !== "bast") { a = a.map(v => v * (1 - .16 * h)); b = b.map(v => v * (1 - .16 * h)); l = mi(l, W.winter ? 3.6 : 3.0, h * (.36 + .64 * vor)); d = mi(d, W.winter ? .52 : .48, h); dunkel = .06 * h * vor; steif = mi(steif, W.winter ? .10 : .06, h); } else l = mi(l, C.l * .92, h); }
      if (g.bein > 0) { const t = auf(17, 10, y), innen = auf(.1, -.7, n[2] * sign(p[2])) * auf(9.5, 14, y), A = M(a, C.bein[0], t), B = M(b, C.bein[1], t); a = M(a, M(A, C.bauch[1], innen * .5), g.bein); b = M(b, M(B, C.bauch[1], innen * .5), g.bein); l = mi(l, mi(1.4, .72, auf(15, 11, y)), g.bein); d = mi(d, mi(.50, .42, t), g.bein); dunkel *= 1 - g.bein * t; }
      /* Spiegel: gelblich, reicht bis über die Schwanzwurzel, dunkel gesäumt */
      const [sx, sy] = [hl[0], hl[1] - 1.6], q = hypot((s) / (kalb ? 2.3 : 3.0), (y - sy) / (y > sy ? 2.9 : 5.2)) + f * .10, hin = auf(sx + 4.6, sx + 3.0, x + f * .4 + .10 * (y - sy) * (y - sy)) * auf(.25, -.25, n[0] - max(0, n[1]) * .5), sp = auf(1.08, .92, q) * hin, saum = auf(1.42, 1.16, q) * auf(.9, 1.06, q) * hin; a = M(a, C.rand, saum * .55); b = M(b, C.rand, saum * .5); a = M(a, C.spiegel[0], sp); b = M(b, C.spiegel[1], sp);
      if (g.schwanz > 0) { const c = M(C.flanke[0], C.spiegel[0], .35), h = M(C.flanke[1], C.spiegel[1], .45); a = M(a, c, g.schwanz); b = M(b, h, g.schwanz); l = mi(l, 1.5, g.schwanz); }
      if (g.kopf > 0) {
        const kn = hypot(x - NX, y - NY, s), ax = H.auge.ort, ea = hypot(x - ax[0], y - ax[1]), len = NX - 15.5, vorw = (x - 15.5) / len; let [c, h] = C.kopf;
        const stirn = auf(.35, .75, n[1]) * auf(.75, .45, vorw), rueck = auf(.5, .9, n[1]) * auf(.35, .6, vorw); c = M(c, C.hals[0], stirn * .75 + rueck * .35); h = M(h, C.hals[1], stirn * .7 + rueck * .3); if (kalb) { c = M(c, C.rand, stirn * .45); h = M(h, C.rand, stirn * .35); }
        const wange = auf(H.gan[0][1] + .4, H.gan[0][1] - 1.1, y + (x - 20) * .4) * auf(23, 21, x); c = M(c, C.bauch[1], wange * .55); h = M(h, [178, 160, 136], wange * .5);
        const ring = auf(1.75, 1.0, ea) * auf(.45, .8, s / ax[2]); c = M(c, [160, 138, 112], ring * .15); h = M(h, [186, 166, 140], ring * .15);
        const band = auf(2.1, 1.3, kn); c = M(c, [66, 54, 47], band * .8); h = M(h, [86, 72, 62], band * .8);
        const lippe = auf(H.maul.y(x) + .62, H.maul.y(x) + .1, y) * auf(H.maul.x - 1.6, H.maul.x + .2, x); c = M(c, [160, 144, 124], lippe * .7); h = M(h, [184, 170, 150], lippe * .7);
        a = M(a, c, g.kopf); b = M(b, h, g.kopf); l = mi(l, .55 + (m && W.geweih !== "bast" ? 1.9 : .8) * auf(.24, -.02, vorw), g.kopf); d = mi(d, .36 + .12 * auf(3, 8, kn), g.kopf); dunkel *= 1 - g.kopf; steif = mi(steif, -.5, g.kopf);
      }
      a = ht(a); b = ht(b); return { a, b, l, d, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M(W.winter ? [150, 134, 118] : [158, 136, 116], [206, 190, 166], auf(.25, .8, rand)) : M(C.kopf[0], C.rand, auf(.5, .95, y) * .6),
    wesen: { gewichte: m ? { sichern: 3 } : {} }
  });
  /* Äsen: der Hals senkt sich, der Bug bleibt hoch und die Vorderläufe fast gestreckt. Halswinkel so suchen, dass die Nase den Boden erreicht */
  const f = { y: -.6, nick: -.03, lende: -.04, brust: -.32, kn: -1.12 }, G = S3.geruest(B.gelenke), nase = hals => { const h = S3.haltung(); h.y = f.y; h.nick = f.nick; h.brust[0] = f.brust; h.hals[0] = hals; h.kn = f.kn; h.pfoten.forEach((q, i) => { [q.x, , q.z] = G.stand(i); }); return G.punkt(G.rechne(h), "kopf", [NX, NY, 0])[1]; };
  let u = -2.2, o = 0; for (let i = 0; i < 26; i++) { const q = (u + o) / 2; if (nase(q) < H.nase[1][1] + .55) u = q; else o = q; } B.wesen.formen = { tief: { ...f, hals: o } }; if (process.env.GROB) console.log("Hals", o, nase(o)); return B;
}
module.exports = { hirsch };
