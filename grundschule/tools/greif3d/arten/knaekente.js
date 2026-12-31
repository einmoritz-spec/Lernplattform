/* Knäkente: kleine Gründelente mit geradem, dunkelgrauem Schnabel. Erpel: rötlichbrauner, dunkel gestrichelter Kopf mit schwarzem Scheitel und breitem weißem Überaugenstreif bis in den Nacken,
   braune geschuppte Brust scharf gegen die hellgrauen Flanken abgesetzt, lange hängende Schulterfedern (schwarz, weiß, blaugrau), blaugrauer Vorderflügel, braungeflecktes Heck.
   Kleider: "" Erpel, "w" Weibchen (gestreiftes Gesicht), "schlicht" Erpel im Schlichtkleid (wie Weibchen, Vorderflügel blaugrau) */
"use strict";
const { auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), G = require("./_gruendel1.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht";
const WEISS = [238, 236, 230];
function farbeE({ teil, p, x, y, u, v, z, r, q }) {
  if (teil === "kopf" || teil === "hals" && y > -5.6) {
    /* Überaugenstreif: vom Zügel über das Auge im Bogen zum Nacken hinab, hinten schmaler */
    const [d, t] = G.zug(x, y, [[1.1, .75], [-.3, 1.25], [-2.0, 1.1], [-3.6, .1], [-4.8, -1.6], [-5.4, -3.0]]), br = .56 - .38 * auf(.3, 1, t);
    if (d < br) return { c: WEISS, typ: 0, franse: .4, breit: .24, heb: .1 };
    if (y > 1.3 - .25 * Math.max(0, -x - 1.5) && x < 1.8) return { c: V.mi([28, 20, 18], [48, 34, 26], z), typ: 0, franse: .6, breit: .2, heb: .1 };
    let c = V.mi([82, 46, 36], [108, 66, 50], z); c = V.mi(c, [52, 32, 28], auf(.9, 2.2, x) * .5);
    if (z > .84) c = [160, 122, 104]; /* feine helle Strichel */
    if (y < -2.6 && x > .2) c = V.mi(c, [34, 24, 22], .8);
    return { c, typ: 0, franse: .6, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "ruecken") return { c: V.mi([84, 66, 52], [62, 48, 38], z), typ: 0, rand: [160, 138, 112], randb: .18, franse: .35, breit: .42, heb: .1 };
  const brust = auf(4.45, 4.65, u + (r - .5) * .15 - .2 * v);
  if (brust > .5) return { c: z > .7 ? [58, 40, 30] : V.mi([106, 76, 56], [142, 108, 80], z), typ: 0, rand: [180, 148, 112], randb: .12, franse: .5, breit: .34, heb: .1 };
  if (teil === "steiss" || teil === "buerzel" || u < 1.6) return { c: V.mi([172, 148, 116], [204, 186, 156], z), typ: 1, mc: [62, 46, 34], w: 1.4, franse: .35, breit: .42, heb: .06 };
  if (teil === "hose") return { c: V.mi([200, 200, 198], [180, 180, 180], z), franse: .7, breit: .34, heb: .16, typ: 0 };
  const bauch = auf(-.55, -.9, v);
  return { c: V.mi(V.mi([200, 202, 204], [216, 217, 216], z), [230, 226, 214], bauch), typ: bauch > .6 ? 0 : 2, mc: [134, 136, 144], w: 6.5, franse: .55, breit: .40, heb: .05 };
}
const farbeW = G.braun({
  dunkel: schl ? [52, 40, 32] : [66, 50, 38], mittel: schl ? [104, 84, 66] : [124, 102, 78], hell: schl ? [156, 134, 108] : [182, 162, 130], saum: schl ? [180, 162, 136] : [206, 190, 160], bauch: [222, 214, 192],
  gesicht: ({ x, y, z, c }) => {
    const [ueber] = G.zug(x, y, [[1.6, .8], [-.3, 1.0], [-2.4, .8], [-4.4, -.3]]), [auge] = G.zug(x, y, [[2.1, .1], [0, 0], [-4.2, -.9]]), [wange] = G.zug(x, y, [[2.0, -1.5], [-.5, -1.9], [-3.0, -2.4]]);
    if (y > 1.55 - .2 * Math.max(0, -x - 1.5)) return { c: V.mi([54, 40, 30], [80, 62, 46], z), typ: 0 };
    if (auge < .45) return { c: V.mi([58, 42, 32], [84, 62, 46], z), typ: 0 };
    if (ueber < .46 || Math.hypot(x - 1.7, y + .7) < .8 || y < -2.8 && x > -1.2) return { c: V.mi(schl ? [212, 200, 178] : [228, 216, 190], [236, 228, 208], z), typ: 0 };
    if (wange < .4) return { c: [112, 88, 66], typ: 1, mc: [66, 50, 38] };
    return { typ: 1, c: V.mi(c, [204, 190, 164], .3), mc: [92, 72, 54] };
  }
});
const schnabelfarbe = ({ t, h }) => V.mi(erpel ? [38, 38, 44] : [62, 62, 66], erpel ? [58, 60, 68] : [88, 86, 86], auf(.5, .1, t) * auf(.7, .2, h));
const E_ = { rueck: [92, 74, 58], rand: [178, 160, 134], dunkel: [42, 34, 28], deck: [138, 160, 184], bug: [116, 138, 166] }, W_ = { rueck: [88, 70, 54], rand: [186, 164, 130], dunkel: [52, 40, 30], deck: schl ? [134, 154, 178] : [128, 126, 126] };
const glsl = G.glsl({
  ...(erpel ? E_ : W_), hs: [96, 86, 78], spiegel: erpel ? [[28, 108, 80], [20, 80, 70]] : [[66, 90, 68], [52, 70, 56]], vorn: [234, 232, 224], hinten: [234, 232, 224],
  buerzel: "mix(RU,RA,smoothstep(.7,.9,kr))",
  /* Erpel: lange Schmuckfedern, dunkel mit weißem Schaftstreif, die unteren mit blaugrauer Außenfahne */
  schulter: erpel ? "c=mix(DU,RU,h1*.5);c=mix(c,RA,smoothstep(.85,.97,kr)*.5);if(i>1.5){c=DU*.8;if(i>3.5&&h1>.5)c=mix(c,DE,.6);c=mix(c,WE,smoothstep(.34,.22,ax/max(pr,.3)));}" : G.SCHULTER_BRAUN,
  schwanz: G.SCHWANZ_BRAUN
}, { bauch: erpel ? [.58, .56, .52] : [.55, .50, .40], lid: erpel ? [[.08, .045, .03], [.18, .10, .065]] : [[.10, .07, .045], [.24, .18, .11]], glanz: [1, 1, 1], hornglanz: .4 });
/* lange, spitze Schulterfedern, die über Flanke und Flügel nach hinten unten hängen */
const haengend = ({ SK, haft }) => {
  if (!erpel) return [];
  const R = [];
  for (const s of [1, -1]) [[.5, 19.8, 9.0, -.36, 1], [-1.6, 19.4, 10.0, -.40, 0], [-3.8, 19.2, 9.6, -.34, 1], [-6.0, 18.8, 8.4, -.28, 0]].forEach(([x, y, L, ab, hell], k) => {
    R.push([[x, y, s * (9.6 - .3 * k)], { d: [-1, ab, -s * .12], n: [0, .35, s], L, fall: -.05, f: { c: hell ? [226, 226, 222] : [34, 28, 26], rand: hell ? [40, 34, 30] : [224, 222, 214], randb: .12, typ: 0, franse: 0, breit: .13, heb: 0 } }]);
  });
  return R;
};
return { name: "Knäkente", laenge_cm: 39, spannweite_cm: 63, mcm: .2475,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW, schnabelfarbe, zusatz: haengend, gruendelt: true, saat: 17, gewichte: { tauchen: 0 }, beinfarbe: [112, 112, 112], kralle: [44, 40, 36], lippe: [46, 46, 50],
    kopfmitte: [13.5, 28.3], kopf: erpel ? 1.01 : .97, halsdick: 1.05, breit: erpel ? .99 : .96, auge: .54, iris: [70, 40, 22], wl: 10.5,
    schnabelform: { lang: 6.7, oben: [[0, 2.0], [.15, 1.6], [.38, .98], [.62, .60], [.85, .46], [1, .34]], breit: [[0, 1.12], [.3, 1.02], [.6, 1.06], [.82, 1.14], [1, 1.02]] },
    spann: 43.6, arm: .82, hand: .98, schwanz: 9.0, schulter: erpel ? 1.14 : 1, schultertief: erpel ? -.2 : 0, schulterbreit: erpel ? .9 : 1 }, kleid),
  glsl };
};
