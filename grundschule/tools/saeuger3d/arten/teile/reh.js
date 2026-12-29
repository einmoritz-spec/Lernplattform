/* Reh in allen Kleidern. Umrisse an Seitenfotos abgemessen: Widerrist 24 Einheiten = 70 cm, Kruppe etwas höher, Auge bei rund 31.
   reh({ id, name, w: Ricke, winter, kitz })  gibt ein fertiges Datenblatt zurück */
"use strict";
const { bau, auf, M } = require("../../koerper.js");
const mi = (a, b, t) => a + (b - a) * t, { hypot, abs, sign, min, max } = Math;
/* Stange aus Punkten: am Grund geperlt, Spitze blank. bast: dick, rund, samtig */
const stange = (P, R, perlen, farbe, spitze) => { const p = [], r = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < (i === P.length - 2 ? 4 : 3); k++) { const t = k / 3, u = i + t; p.push(P[i].map((x, m) => mi(x, P[i + 1][m], t))); r.push(max(.03, mi(R[i], R[i + 1], t) + (k % 2 ? perlen : -perlen * .4) * (u < 3.4 ? 1 : 0))); } return { p, r, farbe, spitze }; };
module.exports = ({ name, w = false, winter = false, kitz = false }) => {
  const K = kitz ? [-3.0, -.9] : [-2.9, -.9], k = (x, y) => [x + K[0], y + K[1]], k3 = (x, y, z) => [...k(x, y), z], fett = winter ? .35 : 0;
  /* Kopf: an der Ruhelage der alten Zeichnung bemaßt, k() schiebt ihn an seinen Platz */
  const kurz = kitz ? 1.7 : .8, N = k(24.5 - kurz, 32.75 + kurz * .15), mx = 22.7 - kurz + K[0], my = x => 32.05 + K[1] + kurz * .15 - .30 * (x - mx);
  const rumpf = kitz
    ? [[-18.2, 25.4, 21.6, 1.6], [-16.8, 27.6, 19.8, 2.6], [-13.2, 28.7, 19.8, 3.0], [-8, 28.3, 19.0, 3.1], [-1.5, 27.2, 18.2, 3.2], [3.6, 27.0, 17.4, 3.1], [7, 26.0, 18.2, 2.6], [8.8, 24.4, 20.0, 1.8]]
    : [[-18.4, 22.8, 18.6, 1.9], [-16.9, 25.0, 17.2, 3.05], [-13.2, 26.0, 17.3, 3.5], [-8, 25.6, 16.3, 3.7], [-1.5, 24.8, 14.9, 3.85], [3.6, 24.7, 14.2, 3.65], [7.4, 23.6, 15.0, 3.05], [9.4, 21.6, 17.0, 2.2]].map(([x, o, u, b]) => [x, o + 1.2 + fett * .6, u + 1.2 - fett, b + fett]);
  const hals = kitz
    ? [[5.0, 23.2, 3.7, 2.3], [8.3, 25.8, 2.8, 1.95], [10.4, 28.8, 2.2, 1.75], [12.0, 32.0, 1.95, 1.65]]
    : [[5.4, 20.2, 4.4, 2.7], [9.0, 23.2, 3.35, 2.25], [10.9, 26.9, 2.45, 1.85], [12.0, 30.9, 2.1, 1.72]].map(([x, y, h, b]) => [x, y + 1.2, h * (w ? .95 : 1.04) + fett * .8, b + fett * .7]);
  const vorn = kitz ? [[6.2, 21.6, 1.7], [4.2, 17.6, 2.0], [5.0, 8.9, 1.85], [5.3, 1.35, 1.85]] : [[6.9, 19.8, 1.9], [4.3, 15.9, 2.3], [5.2, 8.4, 2.1], [5.6, 1.35, 2.1]];
  const hint = kitz ? [[-14.0, 23.4, 1.5], [-11.2, 18.8, 2.1], [-16.4, 11.6, 1.9], [-15.0, 1.35, 1.9]] : [[-14.4, 21.6, 1.7], [-11.4, 17.1, 2.5], [-17.0, 10.7, 2.2], [-15.5, 1.35, 2.2]];
  const V2 = vorn[2], V3 = vorn[3], H0 = hint[0], H2 = hint[2], H3 = hint[3], d = kitz ? .9 : 1;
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
  const nah = p => hypot(p[0] - N[0], p[1] - N[1], p[2]);
  return bau({
    name, latein: "Capreolus capreolus", laenge_cm: kitz ? 65 : 110, massstab: kitz ? 1.75 : 2.75, bauart: "huf",
    rumpf, hals, halsweich: 2.8, halsgelenk: kitz ? [7.2, 23.6] : [8.0, 22.2], kopfgelenk: k(15.4, 34.4),
    kopf: [[15.7, 35.0, 1.8, 1.7], [17.5, 35.05, 2.05, 2.1], [19.3, 34.65, 1.98, 2.08], [21.2 - kurz * .4, 33.95, 1.68, 1.6], [22.9 - kurz * .8, 33.25, 1.33, 1.22], [23.9 - kurz, 32.7 + kurz * .15, 1.0, .98]].map(([x, y, a, b]) => [...k(x, y), a, b]),
    backen: [k3(18.7, 33.75, .85), [2.0, 1.55, 1.05], -25], nase: [N, kitz ? [.44, .48, .56] : [.50, .56, .66], -20],
    kopfgross: kitz ? 1.12 : .88, maul: { x: mx, y: my, kinn: N[0] - .62, dick: .50, zunge: [[N[0] - .6, my(N[0] - .6) - .35, 0], [.9, .14, .34]] },
    ohr: { ort: kitz ? k3(15.6, 37.75, 2.6) : k3(15.4, 38.6, 2.95), hoch: kitz ? 2.7 : 3.45, breit: kitz ? 1.5 : 1.8, dick: .24, neig: 16, aus: 33, dreh: 48, spitz: .42, fein: .5 },
    auge: { ort: k3(19.45, 35.2, 1.75), r: kitz ? .80 : .70, tief: .66, iris: [58, 34, 20], pupille: .47, ring: [14, 10, 8], um: kitz ? [74, 54, 38] : winter ? [44, 36, 30] : [48, 34, 25], richt: [.42, .04, .90] },
    vorn: { g: vorn, r: kitz ? [2.5, 1.35, .66, .47] : [3.0, 1.7, .66, .52], flach: .62, weich: 1.6, fuss: "huf", lang: 1.6, breit: .54, afterweit: .72 },
    hinten: { g: hint, r: kitz ? [3.6, 1.95, .72, .48] : [4.4, 2.5, .82, .56], flach: .60, weich: 1.8, fuss: "huf", lang: 1.6, breit: .54, afterweit: .72 },
    teile: [
      /* Keule bis zum Sitzbein, Achillessehne, Sprungbein, Vorderfußwurzel, Fesseln nur angedeutet */
      { k: "hinten0", z: [[H0[0] - 1.9, H0[1] + .2, 1.6], [H0[0] + .6, H0[1] - 5.6, 2.35], 2.8 * d, 1.5 * d, .7], w: 2.6, s: 1 },
      { k: "hinten1", z: [[H0[0] - 1.3, H2[1] + 6.8, 2.2], [H2[0] - .2, H2[1] + .8, H2[2]], 1.75 * d, .5 * d, .65], w: 1.6, s: 1 }, { k: "hinten2", e: [[H2[0] - .15, H2[1], H2[2]], [.66 * d, 1.25, .60 * d], 14], w: 1, s: 1 },
      { k: "vorn2", e: [[V2[0] + .1, V2[1], V2[2]], [.68 * d, 1.5, .60 * d], 0], w: 1.2, s: 1 }, { k: "vorn2", e: [[V3[0] - .3, 2.4, V3[2]], [.60 * d, .85, .60 * d], 0], w: .8, s: 1 }, { k: "hinten2", e: [[H3[0] - .4, 2.4, H3[2]], [.62 * d, .85, .60 * d], 0], w: .8, s: 1 },
      { k: "kopf", e: [k3(20.2, 33.35, 0), [2.4, 1.35, 1.2], -22], w: 1.2 },
    ],
    mittelfuss: [.25, .5],
    /* Schwanz ist beim Reh kaum zu sehen. Im Winter trägt die Ricke stattdessen die Schürze, ein Haarbüschel unten am Spiegel */
    schwanz: { g: (kitz ? [[-18.0, 24.6], [-18.4, 24.1], [-18.7, 23.6], [-18.9, 23.2], [-19.0, 22.8], [-19.1, 22.4]] : w && winter ? [[-18.6, 21.4], [-19.1, 20.8], [-19.4, 20.2], [-19.6, 19.6], [-19.7, 19.0], [-19.7, 18.4]] : [[-18.2, 23.4], [-18.6, 22.9], [-18.9, 22.4], [-19.0, 22.0], [-19.1, 21.6], [-19.1, 21.2]]).map(p => [...p, 0]), r: [.7, .6, .55, .5, .4, .28] },
    horn, hufe: [34, 29, 27], fein: { pfote: 13 }, beinstrich: [18, 14], haarab: .8, kopfmitte: k3(19, 36.2, 0), mitte: [0, 20, 0], radius: 48,
    fell(p, n, g, z) {
      const [x, y] = p, s = abs(p[2]), r = z.rauschen, f = r(.9) - .5, o = auf(-.4, .8, n[1]), grob = r(.35) - .5;
      let R0, R1, l, dd, steif = .05, dunkel;
      if (kitz) { R0 = [98, 68, 45]; R1 = [118, 84, 56]; l = 1.8; dd = .44; dunkel = 0; steif = -.08; }
      else if (winter) { R0 = [70, 59, 46]; R1 = [99, 84, 65]; l = 2.2; dd = .52; dunkel = .18; steif = .02; }
      else { R0 = [130, 89, 61]; R1 = [124, 83, 55]; l = 2.1; dd = .47; dunkel = 0; steif = -.08; }
      let a = M(R0, R0.map(c => c * .82), o), b = M(R1, R1.map(c => c * .86), o); { const t = 1 + grob * .16; a = a.map(c => c * t); b = b.map(c => c * t); }
      const hell = winter ? [[150, 138, 122], [196, 186, 170]] : [[158, 126, 92], [200, 168, 130]], stell = hint[0][1];
      /* Unterseite hell, Übergang an der Flanke weich */
      const u = auf(-.50, -.92, n[1] + f * .15); a = M(a, hell[0], u * .85); b = M(b, hell[1], u * .85); l *= 1 - .25 * u;
      const fl = auf(stell - .5, stell - 5, y) * .30 * (1 - g.hals); a = M(a, hell[0], fl); b = M(b, hell[1], fl);
      if (g.hals > 0) { const vor = auf(.2, .85, n[0]) * g.hals; const grau = winter ? [[96, 88, 78], [146, 136, 122]] : [[104, 76, 54], [142, 108, 80]]; a = M(a, grau[0], g.hals * .32); b = M(b, grau[1], g.hals * .32); a = M(a, hell[0], vor * .2); b = M(b, hell[1], vor * .2);
        /* heller Kehlfleck im Winter */ if (winter) { const q = auf(1, .55, hypot((y - 28.6) / 2.0, s / 1.9) + f * .3) * auf(.1, .5, n[0]) * g.hals; a = M(a, [168, 160, 148], q * .8); b = M(b, [214, 208, 196], q * .8); } }
      if (kitz) { /* Fleckenreihen: längs des Rückens, nach unten lockerer */ const ro = [28.0, 26.3, 24.2], zs = [.95, 2.3, 3.0]; let q = 0; for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const X = -17.0 + i * 2.6 + (j % 2) * 1.3 + ((i * 37 + j * 17) % 10) * .07, Y = ro[j] - auf(-9, 5, X) * 1.35 - auf(-13, -17.5, X) * 1.6 + ((i * 53 + j * 29) % 10) * .08; if (X > 5.5) continue; q = max(q, auf(1.15, .75, hypot((x - X) / .62, (y - Y) / .50, (s - zs[j]) / 1.3))); } q *= 1 - g.bein * .6; q *= 1 - g.hals * .5; a = M(a, [206, 192, 166], q); b = M(b, [238, 228, 206], q); }
      const auf1 = p[2] * n[2] >= 0;
      if (g.bein > 0) { const t = auf(16, 9, y), innen = auf(.1, -.7, n[2] * sign(p[2])) * auf(9.5, 13, y), L0 = winter ? [92, 78, 62] : [116, 82, 54], L1 = winter ? [134, 116, 94] : [150, 110, 76]; a = M(a, M(L0, hell[0], innen * .6), g.bein * mi(.35, 1, t)); b = M(b, M(L1, hell[1], innen * .6), g.bein * mi(.35, 1, t)); const ku = auf(17, 12.5, y); l += (mi(l, .62, ku) - l) * g.bein; dd += (mi(dd, .42, ku) - dd) * g.bein; dunkel *= 1 - g.bein * ku;
        /* Fesseln dunkler */ const fe = auf(4.2, 2.2, y) * g.bein * .5; a = M(a, [58, 46, 38], fe); b = M(b, [80, 64, 52], fe); }
      /* Spiegel: im Winter groß und reinweiß, im Sommer klein und gelblich */
      const my0 = kitz ? 23.4 : winter ? 22.1 : 21.8, sg = winter ? [2.9, 3.0] : [2.1, 2.3], sp = auf(winter ? -16.4 : -17.0, winter ? -17.5 : -18.2, x + f * .5) * auf(1.15, .88, hypot(s / sg[0], (y - my0) / sg[1]) + f * .14) * (winter ? 1 : kitz ? .4 : .5);
      a = M(a, winter ? [222, 216, 204] : [190, 166, 134], sp); b = M(b, winter ? [252, 248, 238] : [232, 214, 184], sp); if (winter) l += .5 * sp; dunkel *= 1 - sp;
      if (g.schwanz > 0) { const c = winter ? [[208, 196, 174], [246, 238, 220]] : [[170, 140, 106], [214, 188, 152]]; a = M(a, c[0], g.schwanz * .9); b = M(b, c[1], g.schwanz * .9); l += ((winter && w ? 2.4 : 1.0) - l) * g.schwanz; }
      if (g.kopf > 0) {
        const kn = nah(p), X = x - K[0], Y = y - K[1], G0 = winter ? [84, 74, 64] : kitz ? [98, 74, 52] : [112, 76, 50], G1 = winter ? [128, 116, 102] : kitz ? [134, 104, 76] : [146, 104, 72]; let c = G0, h1 = G1;
        /* Stirn und Nasenrücken dunkelgrau, Wangen fahler, Kehle hell */
        const st = auf(.45, .85, n[1]) * auf(1.7, .5, s) * auf(15.5, 17, X); c = M(c, [66, 56, 48], st * .75); h1 = M(h1, [98, 86, 74], st * .75);
        const grau = auf(6, 2.6, kn) * .55; c = M(c, [104, 90, 76], grau); h1 = M(h1, [142, 128, 110], grau);
        const um = auf(2.1, 1.2, hypot(X - 19.3, Y - 35.35)) * auf(.9, 1.4, s); c = M(c, winter ? [128, 114, 98] : [150, 122, 92], um * .4); h1 = M(h1, winter ? [168, 154, 136] : [186, 158, 124], um * .4);
        const kehl = auf(33.4, 32.3, Y + (X - 20) * .30) * auf(15, 17, X); c = M(c, hell[0], kehl * .75); h1 = M(h1, hell[1], kehl * .75);
        /* schwarzes Band um die Nase, dahinter weißer Fleck an der Oberlippe, Kinn weiß */
        const band = auf(1.55, 1.15, kn + f * .2) ; c = M(c, [32, 25, 22], band); h1 = M(h1, [48, 38, 33], band);
        const lippe = auf(1.2, 1.5, kn) * auf(2.3, 1.7, kn) * auf(.35, .75, s) * auf(my(x) + 1.15, my(x) + .4, y); c = M(c, [212, 200, 184], lippe * .75); h1 = M(h1, [240, 232, 218], lippe * .75);
        const kinn = auf(my(x) + .06, my(x) - .16, y) * auf(mx - 1.3, mx, x); c = M(c, [222, 214, 200], kinn); h1 = M(h1, [248, 243, 232], kinn);
        a = M(a, c, g.kopf); b = M(b, h1, g.kopf); const kl = auf(3, 8.5, kn) * (1 - auf(34.8, 33.8, Y) * auf(15, 16.5, X)); l += (mi(.5, winter ? 1.6 : 1.25, kl) - l) * g.kopf; dd += (mi(.36, .5, kl) - dd) * g.kopf; dunkel *= 1 - g.kopf * .7; steif = mi(steif, -.2, g.kopf);
      }
      /* Nacken kürzer, sonst stehen die Haare beim Äsen in der Halsbeuge auf */ l *= 1 - .45 * auf(.15, .5, n[1]) * auf(3.5, 5.5, x) * auf(12, 10, x) * (1 - g.kopf);
      /* Kieferwinkel und Kehle glatt, sonst wächst ein Bart */ if (g.kopf + g.hals > .2 && x - K[0] > 14 && y - K[1] < 34.4) l = min(l, mi(l, .5, auf(14, 15.2, x - K[0]) * auf(34.4, 33.5, y - K[1]) * max(auf(30.6, 32, y - K[1]), auf(16.2, 17.2, x - K[0]))));
      return { a, b, l, d: dd, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M([128, 108, 92], winter ? [214, 206, 190] : [206, 188, 160], auf(.30, .85, rand)) : M(winter ? [82, 72, 60] : [104, 72, 48], [38, 30, 26], auf(.45, .95, y) * .85),
    wesen: { bauch: kitz ? 6.3 : 7.4, formen: { wach: { hals: .06, brust: .03 } } },
  });
};
