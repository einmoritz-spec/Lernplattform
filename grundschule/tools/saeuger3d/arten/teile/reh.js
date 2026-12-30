/* Reh in allen Kleidern. Umrisse an Seitenfotos abgemessen: Widerrist 28 Einheiten = 70 cm, Kruppe höher, Rumpf kaum länger als hoch.
   Das Fell liegt glatt an: fast alles zeichnet die Haut (haarab), nur Spiegel und Schürze haben Büschel.
   reh({ name, w: Ricke, winter, kitz })  gibt ein fertiges Datenblatt zurück */
"use strict";
const { bau, auf, M } = require("../../koerper.js"); require("../../../../js/saeuger3d-knochen.js"); const S3 = globalThis.Saeuger3D;
const mi = (a, b, t) => a + (b - a) * t, { hypot, abs, sign, min, max } = Math;
/* Stange aus Punkten: am Grund geperlt, Spitze blank. bast: dick, rund, samtig */
const stange = (P, R, perlen, farbe, spitze) => { const p = [], r = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < (i === P.length - 2 ? 4 : 3); k++) { const t = k / 3, u = i + t; p.push(P[i].map((x, m) => mi(x, P[i + 1][m], t))); r.push(max(.03, mi(R[i], R[i + 1], t) + (k % 2 ? perlen : -perlen * .4) * (u < 3.4 ? 1 : 0))); } return { p, r, farbe, spitze }; };
const FORM = {
  reh: { massstab: 2.5, laenge_cm: 110, K: [-2.9, 2.6], gross: .92,
    rumpf: [[-17.7, 25.6, 21.4, 1.7], [-16.2, 28.1, 19.4, 2.8], [-13, 29.9, 18.4, 3.45], [-8, 30.0, 17.2, 3.7], [-1.5, 29.2, 15.8, 3.8], [4, 28.7, 15.2, 3.55], [7.4, 27.6, 16.4, 2.8], [9.2, 25.0, 18.6, 1.9]],
    hals: [[5.2, 23.4, 4.9, 2.6], [8.5, 27.0, 3.5, 2.1], [10.6, 31.4, 2.2, 1.65], [12.2, 36.0, 1.85, 1.6]], halsgelenk: [7.8, 24.6],
    vorn: [[6.7, 22.6, 1.8], [4.3, 18.2, 2.1], [5.2, 9.6, 1.95], [5.6, 1.3, 1.95]], vr: [2.2, 1.55, .56, .42], hinten: [[-14.3, 24.2, 1.7], [-11.4, 18.2, 2.4], [-18.0, 9.7, 2.05], [-16.6, 1.3, 2.05]], hr: [4.1, 2.35, .62, .44],
    kopf: [[15.6, 34.7, 1.9, 1.75], [17.4, 34.85, 2.15, 2.25], [19.3, 34.3, 2.0, 2.2], [21.0, 33.85, 1.5, 1.6], [22.3, 33.25, 1.42, 1.36], [23.3, 32.85, 1.28, 1.25]], N: [24.2, 33.05], nr: [.40, .42, .84], auge: [19.35, 35.2, 1.85], ar: .78, mx: 22.95, my: 32.0, ohr: { ort: [15.4, 38.2, 2.95], hoch: 3.75, breit: 1.45 } },
  kitz: { massstab: 1.55, laenge_cm: 65, K: [-3.0, 2.6], gross: 1.0,
    rumpf: [[-16.9, 27.2, 23.6, 1.6], [-15.8, 29.2, 22.0, 2.5], [-13.0, 30.2, 21.8, 2.9], [-8, 30.0, 21.4, 3.0], [-1.5, 29.1, 20.4, 3.1], [3.6, 28.6, 19.8, 2.9], [6.8, 27.4, 20.4, 2.3], [8.4, 25.6, 21.8, 1.6]],
    hals: [[4.8, 24.8, 3.7, 2.1], [8.0, 27.8, 2.8, 1.75], [10.3, 31.8, 2.0, 1.55], [12.1, 36.1, 1.8, 1.55]], halsgelenk: [7.0, 25.4],
    vorn: [[6.1, 24.4, 1.6], [4.0, 20.4, 1.85], [4.9, 10.8, 1.75], [5.2, 1.3, 1.75]], vr: [1.9, 1.3, .60, .44], hinten: [[-13.9, 25.6, 1.5], [-11.2, 19.6, 2.1], [-17.0, 10.8, 1.85], [-15.6, 1.3, 1.85]], hr: [3.4, 1.9, .64, .46],
    kopf: [[15.7, 34.8, 1.95, 1.9], [17.5, 35.0, 2.3, 2.35], [19.2, 34.5, 2.1, 2.2], [20.6, 33.75, 1.55, 1.5], [21.8, 33.25, 1.18, 1.14]], N: [22.65, 33.25], nr: [.34, .36, .52], auge: [19.1, 35.1, 1.95], ar: .80, mx: 21.65, my: 32.45, ohr: { ort: [15.5, 37.8, 2.7], hoch: 3.15, breit: 1.35 } }
};
/* a Grund, b Haarspitze */
const KLEID = {
  sommer: { ruecken: [[104, 69, 46], [122, 82, 55]], flanke: [[126, 85, 57], [142, 98, 67]], bauch: [[150, 118, 86], [186, 154, 118]], hals: [[116, 82, 58], [134, 97, 70]], kopf: [[112, 82, 58], [138, 104, 75]], bein: [[116, 82, 55], [140, 102, 70]], spiegel: [[186, 160, 124], [224, 202, 168]], l: 1.05 },
  winter: { ruecken: [[70, 58, 47], [92, 77, 62]], flanke: [[90, 76, 62], [113, 97, 79]], bauch: [[128, 114, 96], [166, 152, 132]], hals: [[86, 75, 62], [108, 95, 79]], kopf: [[84, 72, 60], [114, 100, 84]], bein: [[88, 73, 57], [112, 95, 76]], spiegel: [[226, 222, 212], [254, 252, 246]], l: 1.3 },
  kitz: { ruecken: [[92, 62, 42], [110, 76, 52]], flanke: [[114, 80, 55], [132, 95, 67]], bauch: [[150, 122, 92], [188, 160, 126]], hals: [[108, 78, 56], [126, 93, 68]], kopf: [[108, 82, 60], [134, 105, 79]], bein: [[118, 86, 60], [142, 107, 77]], spiegel: [[186, 164, 132], [220, 202, 172]], l: 1.05 }
};
module.exports = ({ name, w = false, winter = false, kitz = false }) => {
  const F = FORM[kitz ? "kitz" : "reh"], C = KLEID[kitz ? "kitz" : winter ? "winter" : "sommer"], K = F.K, k = (x, y) => [x + K[0], y + K[1]], k3 = (x, y, z) => [...k(x, y), z], dick = winter ? .22 : 0;
  const N = k(...F.N), mx = F.mx + K[0], my = x => F.my + K[1] - .24 * (x - mx), hl = F.rumpf[0], [, , VK, VB] = F.vorn, [H0, HN, HK, HB] = F.hinten, vc = F.vr[2], hc = F.hr[2];
  /* Bock Sommer: Sechsergehörn. Winter: im Bast, dick und stumpf, die Rosen noch weich */
  const ST = [66, 50, 38], SP = [190, 172, 142], BA = [84, 74, 63], BS = [118, 106, 92], h = L => L.map(p => k3(...p));
  const horn = w || kitz ? [] : winter ? [
    stange(h([[16.8, 36.6, .85], [16.75, 37.9, 1.05], [16.7, 39.4, 1.35], [16.6, 40.9, 1.6], [16.2, 42.2, 1.7], [15.9, 42.9, 1.7]]), [.60, .60, .58, .56, .50, .30], 0, BA, BS),
    stange(h([[16.75, 39.6, 1.4], [17.6, 40.4, 1.55], [18.0, 41.1, 1.6]]), [.42, .42, .24], 0, BA, BS), stange(h([[16.4, 41.1, 1.6], [15.5, 41.8, 1.75], [15.1, 42.2, 1.8]]), [.38, .36, .22], 0, BA, BS),
  ] : [
    { p: h([[16.75, 36.7, .9], [16.75, 37.15, .92], [16.75, 37.5, .95]]), r: [.62, .86, .46], farbe: ST },
    stange(h([[16.8, 36.7, .85], [16.8, 37.9, 1.05], [16.9, 39.4, 1.3], [17.0, 40.9, 1.5], [16.7, 42.3, 1.65], [16.0, 44.2, 1.6]]), [.54, .52, .46, .38, .27, .03], .08, ST, SP),
    stange(h([[16.95, 40.2, 1.42], [17.8, 41.1, 1.5], [18.3, 42.5, 1.5]]), [.31, .23, .03], .02, ST, SP), stange(h([[16.8, 41.8, 1.6], [16.0, 42.4, 1.7], [14.9, 43.5, 1.75]]), [.28, .19, .03], .02, ST, SP),
  ];
  const B = bau({
    name, latein: "Capreolus capreolus", laenge_cm: F.laenge_cm, massstab: F.massstab, bauart: "huf",
    rumpf: F.rumpf.map(([x, o, u, b]) => [x, o + dick, u - dick, b + dick]), hals: F.hals.map(([x, y, h, b]) => [x, y, h * (w || kitz ? .97 : 1.03) + dick, b + dick]), halsweich: 3.4, halsgelenk: F.halsgelenk, kopfgelenk: k(15.4, 34.5), /* steiler Hals: sonst hinge das Kinn halb am Hals und stünde beim Äsen ab */ kopfachse: [.8, .6, 0],
    kopf: F.kopf.map(([x, y, a, b]) => [...k(x, y), a, b]), backen: [k3(18.4, 33.6, .85), [2.0, 1.4, 1.15], -6], nase: [N, F.nr, -22], nasenfarbe: [30, 27, 27],
    kopfgross: F.gross, maul: { x: mx, y: my, kinn: N[0] - .4, dick: .31, bogen: -.02, linie: winter ? [104, 94, 83] : [116, 96, 78], zunge: [[N[0] - .7, my(N[0] - .7) - .36, 0], [.8, .13, .34]] },
    ohr: { dick: .24, neig: 14, aus: 27, dreh: 42, spitz: .55, fein: .5, ...F.ohr, ort: k3(...F.ohr.ort) },
    auge: { ort: k3(...F.auge), r: F.ar * 1.24, tief: .76, lid: .03, schraeg: .13, weite: 1.12, braue: .35, lidrand: .05, ho: winter ? [62, 52, 44] : [78, 52, 36], hu: winter ? [80, 70, 60] : [104, 74, 52], iris: [54, 32, 19], pupille: .47, ring: [14, 10, 8], um: winter ? [46, 38, 32] : [54, 39, 29], richt: [.42, -.02, .90] },
    vorn: { g: F.vorn, r: F.vr, flach: .62, weich: 1.7, fuss: "huf", lang: 1.5, breit: .47, afterweit: vc + .06 },
    hinten: { g: F.hinten, r: F.hr, flach: .60, weich: 2, fuss: "huf", lang: 1.5, breit: .47, afterweit: vc + .06 },
    teile: [
      /* Keule: langer Keil vom Sitzbein bis in die Achillessehne */
      { k: "hinten0", z: [[-16.8, H0[1] - .8, 1.6], [-15.4, HN[1] - .6, 2.3], F.hr[0] * .66, F.hr[1] * .72, .66], w: 2.6, s: 1 },
      { k: "hinten1", z: [[-15.6, HN[1] + .4, 2.25], [HK[0] + .35, HK[1] + 1.2, HK[2] + .05], F.hr[1] * .95, hc * .95, .68], w: 2, s: 1 }, { k: "hinten2", e: [[HK[0] - .30, HK[1] + .15, HK[2]], [hc * .85, 1.2, hc * .85], 16], w: .9, s: 1 },
      { k: "vorn2", e: [[VK[0] + .1, VK[1], VK[2]], [vc * 1.02, 1.5, vc * 1.0], 0], w: 1.1, s: 1 }, { k: "vorn2", e: [[VB[0] - .2, 2.5, VB[2]], [vc * .95, .85, vc * .92], 0], w: .7, s: 1 }, { k: "hinten2", e: [[HB[0] - .3, 2.5, HB[2]], [hc * .88, .85, hc * .84], 0], w: .7, s: 1 },
      /* Bug, Ganasche, Unterlippe, Kehle */
      { k: "brust", e: [[5.2, F.vorn[0][1] - .4, F.vorn[0][2] + .1], [2.6, 4.6, 1.5], -14], w: 2.6, s: 1 }, /* der Unterkiefer ist unter dem Auge am tiefsten und steigt gerade zum Kinn */ { k: "kopf", e: [k3(18.7, 33.05, 0), [3.0, 1.6, 1.2], 2], w: 1.8 },
      { k: "kiefer", e: [[N[0] - .62, my(N[0] - .62) - (kitz ? .24 : .08), 0], [.70, kitz ? .42 : .50, F.nr[2] * .92], -12], w: .4 }, { k: "hals", e: [k3(16.3, 31.9, 0), [2.4, 1.8, 1.25], 45], w: 2.4 },
    ],
    mittelfuss: [.25, .5],
    /* Der Schwanz ist beim Reh kaum zu sehen. Im Winter trägt die Ricke die Schürze, ein Haarbüschel unten am Spiegel */
    schwanz: { g: [0, 1, 2, 3, 4, 5].map(i => w && winter ? [hl[0] - .1 - [0, .4, .65, .8, .85, .85][i], hl[1] - 3.2 - i * .55, 0] : /* sonst steckt er im Rumpf, damit er beim Heben nicht an der Haut zieht */ [hl[0] + 4.6 - i * .15, hl[1] - 1.6 - i * .3, 0]), r: w && winter ? [.7, .6, .55, .5, .4, .28] : [.3, .3, .3, .3, .25, .2] },
    horn, hufe: [34, 29, 27], fein: { pfote: 13, netz: process.env.GROB ? [1, .6, .36] : kitz ? [.34, .32, .20] : [.52, .34, .21] }, beinstrich: [21, 16], haarab: 2.1, kopfmitte: k3(18.6, 35.9, 0), mitte: [0, 21, 0], radius: 50,
    fell(p, n, g, z) {
      const [x, y] = p, s = abs(p[2]), r = z.rauschen, f = r(.9) - .5, f2 = r(.35) - .5, o = auf(-.2, .85, n[1]);
      let a = M(C.flanke[0], C.ruecken[0], o), b = M(C.flanke[1], C.ruecken[1], o), l = C.l * .5, dd = .5, dunkel = 0, steif = 0;
      const u = auf(-.45, -.92, n[1] + f * .15); a = M(a, C.bauch[0], u * .9); b = M(b, C.bauch[1], u * .9);
      /* Licht und Schatten der Muskeln: Schulterblatt, Rippen, Flanke, Keule. Dazu feine Strähnen */
      const Y0 = F.rumpf[4][1] - 28.3, fleck = (cx, cy, rx, ry, w) => { const c = Math.cos(w), q = Math.sin(w), X = x - cx, Y = y - cy - Y0; return auf(1, .1, hypot((X * c + Y * q) / rx, (Y * c - X * q) / ry)) * auf(.5, 1.6, s); }, rumpf = 1 - g.kopf;
      const ton = (r(1.7) - .5) * .12 + (r(3.1) - .5) * .09 + f2 * .12 + rumpf * (.16 * fleck(4.4, 23, 2.4, 4.4, .25) - .17 * fleck(.6, 21.6, 1.7, 5, .2) + .10 * fleck(-4.5, 24.4, 4.2, 3, 0) - .15 * fleck(-9.3, 21.4, 2.1, 4, -.35) + .16 * fleck(-14, 23.4, 3, 4, -.3) - .12 * fleck(-1, 18.2, 8, 1.6, 0));
      if (g.hals > 0) { const h = g.hals, vor = auf(.25, .9, n[0]) * auf(.2, -.3, n[1]); a = M(a, C.hals[0], h * .7); b = M(b, C.hals[1], h * .7); a = M(a, C.bauch[0], h * vor * .22); b = M(b, C.bauch[1], h * vor * .22);
        if (winter) { /* heller Kehlfleck */ const q = auf(1.1, .5, hypot((y - 33) / 1.9, s / 1.5) + f * .4) * auf(.1, .5, n[0]) * h; a = M(a, [150, 141, 128], q * .7); b = M(b, [186, 178, 164], q * .7); } }
      if (kitz) { /* kleine runde Tupfen in drei Reihen längs des Rückens */
        const bo = F.rumpf.reduce((q, R, i) => i && x > F.rumpf[i - 1][0] && x <= R[0] ? mi(F.rumpf[i - 1][1], R[1], (x - F.rumpf[i - 1][0]) / (R[0] - F.rumpf[i - 1][0])) : q, 28); let t = 0;
        [.75, 2.7, 4.7].forEach((tief, i) => { const sch = 2.5, m = Math.round((x + i * 1.0) / sch), v = Math.sin(m * 12.9 + i * 78.2) * 43758.5, h = v - Math.floor(v), cx = m * sch - i * 1.0 + (h - .5) * .9, cy = bo - tief + (h * 7 % 1 - .5) * .8; t = max(t, auf(.56, .34, hypot(x - cx, y - cy))); });
        t *= .9 * auf(.45, .9, s) * auf(-16.8, -15.6, x) * auf(7, 5.5, x) * (1 - g.kopf) * (1 - g.hals * .8) * (1 - g.bein * auf(23, 21, y)); a = M(a, [212, 200, 178], t); b = M(b, [240, 232, 214], t); }
      if (g.bein > 0) { const t = auf(21, 13, y) * g.bein, innen = auf(.1, -.7, n[2] * sign(p[2])) * auf(11, 17, y) * g.bein, fe = auf(3.6, 1.8, y) * g.bein * .45; a = M(a, C.bein[0], t); b = M(b, C.bein[1], t); a = M(a, C.bauch[0], innen * .5); b = M(b, C.bauch[1], innen * .5); a = M(a, [58, 46, 38], fe); b = M(b, [80, 64, 52], fe); l = mi(l, .45, auf(21, 14, y) * g.bein); }
      /* Spiegel: im Winter groß und reinweiß, im Sommer klein und gelblich */
      const [sr, so, su] = winter ? [3.6, 3.3, 4.6] : [2.3, 2.4, 3.2], sy = hl[1] - 2.2, q = hypot(s / sr, (y - sy) / (y > sy ? so : su)) + f * .16, sp = auf(1.08, winter ? .94 : .6, q) * auf(hl[0] + (winter ? 4.6 : 3.0), hl[0] + (winter ? 3.4 : 1.0), x + f * .4) * auf(.2, -.3, n[0] - max(0, n[1]) * .3) * (winter ? 1 : kitz ? .35 : .55);
      a = M(a, C.spiegel[0], sp); b = M(b, C.spiegel[1], sp); if (winter) { l = mi(l, 2.35, auf(.5, .9, sp)); dd = mi(dd, .46, sp); steif = -.05; }
      if (g.schwanz > 0) { a = M(a, C.spiegel[0], g.schwanz * .9); b = M(b, C.spiegel[1], g.schwanz * .9); if (winter && w) l = mi(l, 2.8, g.schwanz); }
      a = a.map(c => c * (1 + ton * (1 - sp))); b = b.map(c => c * (1 + ton * (1 - sp)));
      if (g.kopf > 0) {
        const kn = hypot(x - N[0], y - N[1], p[2]), X = x - K[0], Y = y - K[1], [ax, ay, az] = F.auge; let [c, h1] = C.kopf; const gr = winter ? [[62, 54, 46], [92, 82, 70]] : [[74, 60, 48], [104, 88, 72]];
        /* Stirn und Nasenrücken grau, Ring ums Auge fahl, Kehle hell */
        const st = auf(.4, .85, n[1]) * auf(1.9, .6, s) * auf(15.5, 17, X); c = M(c, gr[0], st * .7); h1 = M(h1, gr[1], st * .7);
        const grau = auf(5, 2, kn) * .5; c = M(c, [100, 88, 76], grau); h1 = M(h1, [136, 124, 108], grau);
        const um = auf(1.9, 1.1, hypot(X - ax, Y - ay)) * auf(.5, .8, s / az) * auf(ay + .5, ay - .1, Y); c = M(c, C.bauch[0], um * .2); h1 = M(h1, C.bauch[1], um * .2);
        const kehl = auf(33.0, 32.0, Y + (X - 20) * .30) * auf(15, 17, X); c = M(c, C.bauch[0], kehl * .7); h1 = M(h1, C.bauch[1], kehl * .7);
        /* schmales dunkles Band hinter dem Nasenspiegel, weiße Oberlippe seitlich, weißes Kinn */
        const nb = kitz ? .8 : 1, band = auf(1.35 * nb, .85 * nb, kn + f * .15) * auf(my(x) + .25, my(x) + .7, y); c = M(c, [40, 33, 30], band * .9); h1 = M(h1, [56, 47, 42], band * .9);
        const lippe = auf(my(x) + 1.0, my(x) + .35, y) * auf(mx - .2, mx + .6, x) * auf(.1, .5, s) * (1 - band); c = M(c, [196, 184, 168], lippe * .5); h1 = M(h1, [228, 219, 204], lippe * .5);
        const kinn = auf(my(x) + .1, my(x) - .1, y) * auf(mx + .1, mx + 1.1, x) * auf(kitz ? .7 : .85, .3, s) * (.72 + .28 * auf(-.2, -.8, n[1])); c = M(c, [176, 158, 136], kinn * .8); h1 = M(h1, [214, 200, 178], kinn * .8);
        const t = 1 + ((r(1.7) - .5) * .10 + (r(3.1) - .5) * .10) * (1 - kinn); a = M(a, c.map(v => v * t), g.kopf); b = M(b, h1.map(v => v * t), g.kopf); l = mi(l, .40 + .08 * auf(3, 8, kn), g.kopf); dd = mi(dd, .42, g.kopf);
      }
      return { a, b, l, d: dd, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M([128, 108, 92], winter ? [214, 206, 190] : [206, 188, 160], auf(.30, .85, rand)) : M(winter ? [82, 72, 60] : [104, 74, 51], [38, 30, 26], auf(.45, .95, y) * .85),
    wesen: { bauch: kitz ? 6.3 : 7.2 },
  });
  /* Äsen: Hals senkt sich, der Bug bleibt hoch, damit die Vorderläufe fast gestreckt stehen. Halswinkel so suchen, dass die Nase den Boden erreicht. Das Kitz hat einen kurzen Hals und zupft an den Spitzen, sonst knickt es ein */
  const f = kitz ? { y: -1.2, nick: -.06, lende: -.05, brust: -.50, kn: -.90 } : { y: -.1, nick: .06, lende: -.05, brust: -.60, kn: -1.10 }, G = S3.geruest(B.gelenke), nase = hals => { const h = S3.haltung(); h.y = f.y; h.nick = f.nick; h.brust[0] = f.brust; h.hals[0] = hals; h.kn = f.kn; h.pfoten.forEach((q, i) => { [q.x, , q.z] = G.stand(i); }); return G.punkt(G.rechne(h), "kopf", [N[0], N[1], 0])[1]; };
  let u = -1.8, o = 0; /* tiefer käme der Kopf zwischen die Läufe */ for (let i = 0; i < 26; i++) { const q = (u + o) / 2; if (nase(q) < (kitz ? 4 : 1.2)) u = q; else o = q; } B.wesen.formen = { liegen: { fuss: [6, 1.2], lauf: [{ n: -1.571, k: 1.15, kipp: 0, pol: [-.2, .35, .8] }, { n: 0, k: 0, kipp: 1.276, pol: [.3, .5, .8] }] }, wach: { hals: .0, brust: .02 }, tief: { ...f, hals: o } }; if (process.env.GROB) console.log("Hals", o, nase(o)); return B;
};
