/* Mandarinente. Erpel: breiter weißer Augenstreif bis in den Schopf, orangefarbener Backenbart, roter Schnabel, violette Brust mit zwei weißen Streifen, ockerfarbene Flanken, zwei orangefarbene Segelfedern am Rücken.
   Kleider: "" Erpel, "w" Weibchen (grauer Kopf mit weißem Augenring und Strich, hell getropfte Brust und Flanken) */
"use strict";
const B = require("../bau.js"), { mi, auf, V, klemm } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), G = require("./_gruendel2.js");
module.exports = kleid => {
const erpel = !kleid;
function farbeE({ teil, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && y > -5) {
    const f = { typ: 0, franse: .7, breit: .2, heb: .12, kehle: auf(-1.2, -2.2, y) }, ya = y + (r - .5) * .25;
    const oben = 1.25 + .14 * Math.min(0, x), unten = x > -.8 ? -.65 : -.65 + .22 * (x + .8);
    if (ya > oben) return { ...f, c: x > -1.2 ? V.mi([16, 50, 44], [22, 68, 56], z) : V.mi([116, 44, 40], [146, 60, 40], z) };
    if (ya > unten && x > -6 && x < 1.9) return { ...f, c: V.mi([238, 226, 196], [250, 244, 226], z) };
    if (x < -4.2 && ya > -3.4) return { ...f, c: V.mi([20, 44, 62], [40, 34, 66], z) };
    if (ya > -1.7 && x > -1.6) return { ...f, c: V.mi([204, 142, 92], [220, 168, 116], z) };
    return { ...f, c: V.mi([134, 62, 32], [166, 86, 42], z) };
  }
  if (teil === "steiss" || teil === "buerzel") return { c: V.mi([44, 34, 28], [66, 48, 34], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  const q = u - .12 * v;
  if (teil === "hals" || q > 5.0) return { c: V.mi([62, 34, 54], [80, 42, 62], z), typ: 0, franse: .4, breit: .36, heb: .08 };
  if (v < -.66) return { c: V.mi([232, 228, 220], [244, 242, 236], z), typ: 0, franse: .5, breit: .42, heb: .06 };
  if (q > 4.05 && v < .62) { const hell = q > 4.72 || q > 4.22 && q < 4.45; return { c: hell ? [244, 242, 236] : [22, 20, 30], typ: 0, franse: 0, breit: .42, heb: .03 }; }
  if (teil === "ruecken") return { c: V.mi([66, 56, 38], [58, 50, 34], z), typ: 0, franse: .35, breit: .42, heb: .1 };
  if (teil === "hose") return { c: V.mi([214, 196, 160], [190, 170, 136], z), franse: .7, breit: .34, heb: .16, typ: 0 };
  if (u < 1.75) return u > 1.5 ? { c: [240, 236, 226], typ: 0, franse: .2, breit: .36, heb: .06 } : { c: V.mi([30, 26, 30], [52, 40, 34], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  return { c: V.mi([164, 124, 76], [180, 140, 90], z), typ: 2, mc: [132, 96, 58], w: 7, franse: .5, breit: .40, heb: .05 };
}
const farbeW = o => {
  const { teil, x, y, u, v, z, r } = o;
  if (teil === "kopf" || teil === "hals" && y > -5) {
    const e = Math.hypot(x, y), weiss = e > .55 && e < 1.05 || x < -.8 && x > -3.6 && Math.abs(y + .12 + .12 * x) < .24 || y < -2.2 && x > -.8 || x > 2.0 && y < -.5;
    return { c: weiss ? [234, 232, 226] : V.mi([104, 100, 100], [130, 124, 120], z), typ: 0, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "steiss" || teil === "buerzel") return { c: teil === "steiss" ? V.mi([224, 218, 206], [240, 236, 226], z) : V.mi([84, 68, 52], [104, 86, 66], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  if (teil === "ruecken") return { c: V.mi([88, 72, 54], [106, 88, 66], z), typ: 0, rand: [130, 112, 88], randb: .12, franse: .3, breit: .44, heb: .1 };
  if (v < -.62) return { c: V.mi([232, 228, 218], [244, 242, 234], z), typ: 0, franse: .5, breit: .42, heb: .06 };
  /* helle Tropfen: ganze Federn, in versetzten Reihen */
  const tropf = o.zz() > .66 && u < 5.6;
  return { c: tropf ? V.mi([200, 186, 160], [222, 210, 186], z) : V.mi([96, 78, 60], [124, 104, 82], z), typ: 0, rand: [206, 192, 168], randb: tropf ? 0 : .10, franse: .3, breit: .46, heb: .1 };
};
/* lange Federn: Backenbart über die Brust, hängender Schopf */
const zusatz = ({ W, haft, normal, V }) => {
  if (!erpel) return [-.7, 0, .7].map((z, i) => [W([3.6, 34.4 - .2 * Math.abs(z), z]), { d: [-.93, -.36, z * .1], n: [-.36, .93, z * .3], L: 2.6 + .3 * (i === 1), fall: .2, f: { c: [108, 104, 102], typ: 0, franse: .7, breit: .22, heb: .15 } }]);
  const R = [], FARBEN = [[152, 74, 36], [178, 96, 46], [128, 58, 30], [196, 126, 70]];
  let k = 0;
  for (const s of [1, -1]) for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const q = W([7.9 - .75 * i - .25 * r, 33.0 - .75 * r - .12 * i, s * 2.6]), p = haft(q), n = normal(p);
    R.push([V.p(p, n, .25 + .08 * r), { d: [-.55 - .05 * i, -.83, s * .04], n, L: 4.6 + .35 * i + .3 * r, fall: -.04, f: { c: FARBEN[k++ % 4], typ: 0, franse: .2, breit: .09, heb: .05 } }]); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const z = (i - 2) * .72, p = W([4.4 - r * 1.1, 35.6 - 1.5 * r - .18 * z * z, z]);
    R.push([p, { d: [-.82, -.56, z * .06], n: [-.56, .82, z * .3], L: 7.4 - .4 * Math.abs(z) - .5 * r, fall: .12, f: { c: r === 0 ? (i % 2 ? [116, 46, 36] : [20, 56, 48]) : r === 1 ? (i % 2 ? [112, 44, 36] : [228, 214, 186]) : [26, 40, 60], typ: 0, franse: .3, breit: .13, heb: .06 } }]); }
  return R;
};
/* Segel: je Seite ein großes Dreieck als glatte Fläche (zwei Seiten), vorn schmaler weißer Saum und dunkler Rand, sonst orange. Hängt starr am Rumpf */
const segel = art => { if (!erpel) return art; const alt = art.schnabel;
  art.schnabel = (feld, normal) => { const M = alt(feld, normal), gitter = B.gitter(M), bez = (a, b, c, t) => [0, 1].map(i => (1 - t) ** 2 * a[i] + 2 * t * (1 - t) * b[i] + t * t * c[i]);
    const vorn = [[0.6, 18.8], [-1.4, 27.5], [-8.6, 29.4]], hinten = [[-11.0, 17.0], [-10.6, 23.0], [-8.6, 29.4]], QU = [0, .03, .06, .065, .15, .25, .255, .3, .42, .54, .66, .78, .86, .93, .935, 1];
    for (const s of [1, -1]) for (const seite of [1, -1]) { const P = [], mitte = [], H = 24;
      for (let i = 0; i < H; i++) { const u = i / (H - 1) * .93, a = bez(...vorn, u), b = bez(...hinten, u), dick = .09 * (1 - .6 * u); for (const q of QU) { const x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q, z = s * (5.6 - 2.6 * u + .5 * Math.sin(Math.PI * q) * (1 - u)); P.push([x, y, z + seite * dick]); mitte.push([x, y, z]); } }
      gitter(P, QU.length, (p, j) => { const q = QU[j % QU.length], u = Math.floor(j / QU.length) / (H - 1); return q < .062 ? [236, 230, 214] : q < .252 ? [40, 32, 46] : q > .932 ? [206, 160, 100] : V.mi([150, 70, 26], [190, 104, 36], klemm(u * 1.2 - .1 + .12 * Math.sin(q * 26))); }, 0, j => mitte[j]); }
    return M; };
  return art; };
const schnabelfarbe = erpel ? ({ t, h }) => t > .86 ? [236, 196, 176] : V.mi([214, 56, 56], [184, 42, 52], h) : ({ t, h }) => t > .88 ? [222, 196, 180] : V.mi([150, 106, 104], [104, 86, 88], h);
const glsl = G.glsl({ HS: [84, 72, 60], RU: erpel ? [68, 56, 36] : [96, 80, 60], RA: erpel ? [130, 108, 70] : [138, 118, 94], DU: [34, 28, 30], DE: erpel ? [74, 62, 44] : [98, 82, 62], SP: [28, 82, 86], TE: erpel ? [52, 46, 36] : [88, 74, 58] }, {
  arm: `float sp=smoothstep(1.5,2.5,i);c=mix(HS,SP,sp*smoothstep(.55,.75,y)*${erpel ? ".6" : "1."});c=mix(c,WE,smoothstep(.93,.96,y)*sp);`,
  schirm: erpel ? `c=mix(RU,TE,smoothstep(.3,.8,r));` : `c=mix(TE,RA,smoothstep(.6,.95,r)*.5);`,
  schulter: erpel ? `c=mix(RU,RU*1.18,h1*.5);` : `c=mix(RU,DU*1.5,h1*.3);c=mix(c,RA,smoothstep(.75,.92,kr)*.6);`,
  buerzel: `c=mix(RU,DU,.3);`,
  gross: `c=mix(DE,DU,smoothstep(.7,.9,y)*.4);`,
  decken: `c=mix(DE,DE*1.16,h1);c=mix(c,RA,smoothstep(.75,.95,kr)*.35);`,
  schwanz: `c=mix(RU*.9,RA,smoothstep(.6,.9,r)*.4);`
}, erpel ? {} : { bauch: [.55, .52, .46] });
const len = erpel ? 45 : 43;
return { name: "Mandarinente", laenge_cm: len, spannweite_cm: 70, mcm: 0.1987,
  ...segel(schwimmer({ farbe: erpel ? farbeE : farbeW, zusatz, schnabelfarbe, lippe: erpel ? [150, 40, 40] : [96, 72, 72], gruendelt: true, saat: 14, beinfarbe: erpel ? [222, 130, 44] : [196, 150, 80], spann: 42, arm: .80, iris: [40, 26, 20], schwanz: 11,
    kopfmitte: [13.2, 28.9], halsdick: 1.12, kopf: erpel ? 1.04 : .96,
    kopfkugeln: erpel ? [{ m: [6.6, 34.6, 0], r: [3.1, 2.8, 2.6], w: 0 }, { m: [3.7, 33.3, 0], r: [3.7, 2.7, 2.8], w: -.35 }, { m: [4.4, 31.6, 0], r: [2.6, 2.6, 2.9], w: 0 }] : [{ m: [4.6, 34.0, 0], r: [2.9, 2.3, 2.3], w: -.2 }],
    ...(erpel ? { laenge: ({ l, u, v, kopf, L }) => kopf > .5 && l[0] < 8.2 ? L * (l[1] < 33 ? 1.9 : l[0] < 6 ? 1.8 : 1) : kopf < .5 && u > 3.8 && u < 5.3 ? Math.min(L, .8) : L } : {}),
    schnabelform: { lang: 4.7, kante: [[0, 0], [.35, -.55], [.75, -.95], [1, -1.2]], oben: [[0, 2.1], [.2, 1.55], [.45, 1.0], [.7, .68], [.9, .52], [1, .38]], breit: [[0, 1.25], [.3, 1.05], [.6, 1.02], [.82, .95], [1, .65]] },
    gewichte: { tauchen: 0 } }, kleid)),
  glsl };
};
