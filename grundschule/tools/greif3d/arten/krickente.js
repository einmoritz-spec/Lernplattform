/* Krickente: kleinste Gründelente, kurzer Hals, runder Kopf, zierlicher Schnabel. Erpel: kastanienbrauner Kopf mit grünem, rahmgelb gesäumtem Augenfeld, gelbliche getupfte Brust, grau gewellter Rumpf,
   weißer Längsstrich über dem Flügel, gelbes Dreieck in schwarzem Rahmen am Heck. Kleider: "" Erpel, "w" Weibchen, "schlicht" Erpel im Schlichtkleid */
"use strict";
const { auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), G = require("./_gruendel1.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht";
const KAST = [92, 46, 30], GELB = [214, 186, 132], SCHWARZ = [20, 21, 24];
function farbeE({ teil, p, x, y, u, v, z, r, q }) {
  if (teil === "kopf" || teil === "hals" && y > -5.6) {
    /* grünes Feld: um das Auge, nach hinten breiter und zum Nacken hinab */
    const [d, t] = G.zug(x, y, [[.35, .1], [-1.2, .05], [-2.8, -.55], [-4.2, -1.7], [-5.0, -2.9]]), br = .55 + .85 * Math.sin(Math.PI * Math.min(1, t * 1.15));
    const [dv] = G.zug(x, y, [[.9, -.2], [1.6, -1.0], [2.1, -1.9]]);
    let c = V.mi(KAST, [66, 32, 24], z * .7); c = V.mi(c, [52, 26, 22], auf(1.4, 2.6, y) * .5); c = V.mi(c, [40, 24, 22], auf(1.2, 2.2, x) * .6); c = V.mi(c, [30, 20, 22], auf(-2.6, -3.8, y));
    if (d < br) c = V.mi(V.mi([20, 112, 66], [10, 62, 44], z * .8), [18, 32, 56], auf(-2.8, -4.4, x));
    else if (d < br + .34 && x > -3.6 || dv < .2) c = GELB;
    return { c, typ: 0, rand: c, randb: 0, franse: .55, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  /* Heck: gelbes Dreieck (Spitze vorn), schwarz gerahmt */
  if (teil === "steiss" && u < .5) { const c = q > .7 ? GELB : SCHWARZ; return { c, typ: 0, franse: .35, breit: .42, heb: .06 }; }
  if (teil === "buerzel") return { c: V.mi(SCHWARZ, [56, 52, 48], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  if (u < 2.1 && teil !== "ruecken" && teil !== "hose") {
    const t = auf(2.0, .3, u), mitte = -.22, drin = u < 1.85 && u > .3 && Math.abs(v - mitte - .05 * t) < .10 + .42 * t;
    return { c: drin ? V.mi(GELB, [196, 160, 100], z * .6) : SCHWARZ, typ: 0, franse: .3, breit: .34, heb: .05 };
  }
  const brust = auf(4.95, 5.05, u - .25 * v);
  if (brust > .5 && teil !== "ruecken") return { c: V.mi([212, 198, 168], [224, 212, 186], z), typ: z > .42 ? 3 : 0, mc: [66, 50, 40], franse: .25, breit: .5, heb: .03 };
  if (teil === "ruecken") return { c: V.mi([146, 146, 148], [160, 160, 160], z), typ: 2, mc: [66, 66, 72], w: 6.5, franse: .5, breit: .40, heb: .05 };
  if (teil === "hose") return { c: V.mi([186, 186, 184], [164, 164, 164], z), franse: .7, breit: .34, heb: .16, typ: 0 };
  const bauch = auf(-.5, -.85, v);
  return { c: V.mi(V.mi([148, 148, 150], [166, 166, 165], z), [224, 222, 214], bauch), typ: bauch > .6 ? 0 : 2, mc: [68, 68, 74], w: 6.5, franse: .55, breit: .40, heb: .05 };
}
const farbeW = G.braun({
  dunkel: schl ? [50, 40, 32] : [62, 46, 34], mittel: schl ? [96, 80, 62] : [128, 102, 74], hell: schl ? [148, 130, 106] : [180, 154, 118], saum: schl ? [150, 132, 108] : [176, 154, 120], bauch: [196, 182, 154], heck: [206, 192, 160], keil: schl ? null : [214, 202, 172],
  gesicht: ({ x, y, z, c }) => {
    const [auge] = G.zug(x, y, [[2.0, .1], [0, 0], [-3.6, -.5]]);
    if (y > 1.35 - .1 * Math.abs(x) || auge < .42) return { c: V.mi([54, 40, 30], [84, 64, 46], z), typ: 0 };
    if (y < -2.2 && x > -.8) return { c: V.mi(c, [220, 204, 172], .7), typ: 0 };
    return { c: schl ? V.mi(c, [134, 116, 96], .4) : c, typ: 1, mc: [76, 58, 44] };
  }
});
const schnabelfarbe = erpel ? () => [30, 31, 36] : ({ t, h }) => V.mi([60, 58, 56], schl ? [96, 74, 50] : [188, 122, 56], auf(.5, .1, t) * auf(.7, .2, h));
const GRAU = { rueck: [116, 116, 116], rand: [142, 140, 136], dunkel: [58, 52, 48], deck: [108, 102, 96] }, BR_ = { rueck: [74, 58, 44], rand: [150, 126, 96], dunkel: [46, 36, 28], deck: [84, 70, 58] };
const glsl = G.glsl({
  ...(erpel ? GRAU : BR_), hs: [86, 74, 64], spiegel: [[16, 128, 82], [10, 90, 70]], vorn: erpel ? [216, 184, 132] : [206, 182, 146], hinten: [230, 228, 220],
  buerzel: erpel ? "SZ*1.5" : "mix(RU,RA,smoothstep(.7,.9,kr))",
  /* Erpel: Schultern grau gewellt wie die Flanke, der weiße Längsstrich und der schwarze darunter sind eigene Federn (i 7 und 8) */
  schulter: erpel ? "if(i<6.5){c=RU*(1.+.34*smoothstep(-.3,.3,sin((y*vL-ax*ax*.8)*13.))-.26);}else if(i<7.5)c=WE*1.06;else c=SZ;" : G.SCHULTER_BRAUN,
  schirm: erpel ? "mix(vec3(.10,.095,.09),RU,smoothstep(.5,.9,ax)*.5)" : null,
  schwanz: erpel ? "c=mix(RU*.85,DE*1.3,smoothstep(1.,3.2,3.-i)*.6);c=mix(c,RA,smoothstep(.6,.95,r)*.5);" : G.SCHWANZ_BRAUN
}, { bauch: erpel ? [.45, .44, .41] : [.50, .42, .30], lid: erpel ? [[.010, .045, .025], [.030, .090, .050]] : [[.10, .07, .045], [.24, .18, .11]], glanz: [1, 1.05, 1], hornglanz: .4 });
const art = { name: "Krickente", laenge_cm: 36, spannweite_cm: 61, mcm: .2319,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW, schnabelfarbe, gruendelt: true, saat: 11, gewichte: { tauchen: 0 }, beinfarbe: [112, 108, 102], kralle: [44, 38, 34], lippe: [44, 42, 42],
    kopfmitte: [13.7, 28.5], kopf: erpel ? 1.04 : .99, halsdick: 1.12, breit: erpel ? 1 : .96, auge: .54, iris: [52, 30, 18],
    schnabelform: { lang: 6.1, oben: [[0, 2.05], [.15, 1.65], [.38, .98], [.62, .58], [.85, .44], [1, .32]], breit: [[0, 1.05], [.3, .92], [.6, .94], [.82, 1.0], [1, .90]] },
    spann: 45.7, schwanz: 9.0, wl: 10.4,
    /* kurze Federn an der Brust: Tupfen statt Striche */
    laenge: ({ u, v, kopf, L }) => erpel && kopf < .4 && u - .25 * v > 4.7 && u < 7.8 ? Math.min(L * .62, 1.0) : L }, kleid),
  glsl };
/* weißer Längsstrich, darunter der schwarze: je eine durchgehende Kette langer Federn */
if (erpel) for (const [i, a, B, h] of [[7, .44, .52, 1.55], [8, .22, .66, 1.45]]) [[6.0, 12.5], [9.5, 16.0], [13.0, 19.0]].forEach(([u0, u1], k) => G.feder(art, i, [u0, a + .03 - .02 * k], [u1, a + .01 - .02 * k], B * (k > 1 ? .8 : 1), h - .04 * k));
return art;
};
