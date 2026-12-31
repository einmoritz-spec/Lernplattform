/* Steinkauz: klein und gedrungen, breiter flacher Scheitel, zitronengelbe Augen unter strengen weißen Brauen, erdbraun mit weißen Tropfen, unten breit braun gestrichelt,
   lange dünn befiederte Beine; knickst und wippt (peilen). Gerüst in _eulen.js */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), eulen = require("./_eulen.js");
module.exports = kleid => {
const DU = [66, 50, 38], BR = [116, 90, 66], HB = [140, 112, 84], CREME = [220, 208, 184], WEISS = [234, 228, 212];
/* Oberkopf fein hell gestrichelt */
const scheitel = ({ z, zz, y }) => { const k = zz(); return { c: V.mi(BR, DU, z * .5), typ: k > .62 ? 1 : k > .34 ? 3 : 0, mc: CREME, w: 2.6, franse: .7, breit: .28, heb: .12 }; };
/* oben braun mit runden weißen Tropfen */
const ruecken = ({ z, zz }) => { const k = zz(); return { c: V.mi(BR, HB, z * z), typ: k > .7 ? 3 : 0, mc: WEISS, franse: .5, breit: .42, heb: .16 }; };
const unten = ({ u, v, z, zz }) => { const brust = auf(3.6, 6.0, u), k = zz(), strich = k < mi(.55, .8, brust); return { c: V.mi(V.mi(WEISS, CREME, z), BR, Math.max(auf(3.2, 5.6, u) * .9, auf(-.75, 0, v) * .85, .12)), typ: strich ? 1 : 0, mc: V.mi(V.mi(BR, DU, .3 + .5 * brust * z), CREME, brust * auf(.3, .7, z)), w: mi(mi(2.6, 1.3, brust), 1.2, auf(-.6, 0, v)), franse: .85, breit: mi(.28, .36, z), heb: .16 }; };
const hose = ({ z, zz }) => ({ c: V.mi(WEISS, CREME, z), typ: zz() > .85 ? 1 : 0, mc: BR, w: 3, franse: 1, breit: .24, heb: .22 });
const steiss = ({ z, zz }) => ({ c: V.mi(WEISS, CREME, z), typ: zz() > .8 ? 1 : 0, mc: BR, w: 2.6, franse: .8, breit: .26, heb: .12 });
const buerzel = ({ z }) => ({ c: V.mi(BR, HB, z), typ: 0, franse: .4, breit: .28, heb: .08 });
const art = { name: "Steinkauz", laenge_cm: 23, spannweite_cm: 56, mcm: .3711,
  ...eulen({ scheitel, ruecken, unten, hose, steiss, buerzel, saat: 43,
    schlank: 1.13, laufhoch: 1.8, kopf: 1.08, kopfmitte: [3.0, 23.8], schwanz: 12, fuss: 1.05, flz: .92,
    kopfform: { breit: 8.8, hoch: 6.6, scheitel: 5.0, wange: .4, grat: .45, mulde: .4 },
    schleier: { mitte: .4, umriss: [[0, 3.9], [30, 4.6], [60, 6.0], [95, 6.8], [130, 6.2], [180, 4.8]], farben: [[132, 110, 86], [186, 168, 142]], ringe: .2, auge: [96, 76, 56], augeweit: .14, augestark: .55, rand: [106, 84, 62], randbreit: .03, saum: [206, 192, 164], saumstark: .5, bart: [232, 224, 206], borste: [[232, 226, 210], [176, 158, 132]] },
    striche: [ /* strenge Brauen: von der Stirnmitte nach außen fast waagerecht über die Augen */ [[[.15, .5, .4], [.9, 1.95, .7], [2.5, 2.55, .75], [4.2, 2.9, .7], [5.7, 2.6, .45]], [244, 240, 228], 1], /* heller Bart unter den Augen */ [[[.6, -1.2, .5], [2.0, -2.0, .8], [4.0, -1.8, .55]], [228, 220, 202], .85] ],
    auge: 1.6, augenort: [.95, 2.65], augenrichtung: [.88, .08, .44], iris: [226, 208, 58], pupille: .46, ring: [46, 34, 24], lid: [[132, 108, 82], [164, 140, 112]],
    horn: [176, 166, 104], spitz: [206, 196, 134], schnabelform: { gross: .95, laenge: .95 },
    augeextra: {},
    befiedert: { bis: .92, reihen: 8, L: 1.3, B: .24, dick: .4, streu: .3 }, lauffarbe: [214, 204, 180], beinfarbe: [158, 142, 108],
    bauch: CREME, tarn: { dunkel: [58, 44, 34], braun: [112, 88, 64], hell: [160, 134, 104], weiss: WEISS, unten: [216, 204, 182], baender: [5, 4.5, 4], flecken: 1 },
    gewichte: { peilen: 5, schauen: 6, kopfdrehen: 1.2, schlafen: .8, rufen: 1.3 },
    /* gedehntes „guu-ik“, mehrmals */
    vh: { flink: 1.4, schlag: 3.6, schlagAbflug: 4.2, bremsschlag: 4.6, rufen: { offen: .24, kehle: .7, kn: .06, reihe: [[0, .55], [1.6, .55], [3.2, .55], [4.8, .45], [5.4, .22]] } }
  }, kleid) };
  /* runde weiße Tropfen auf Schultern und Decken */
  art.glsl.muster += `if(g>1.5&&g<3.&&!un){float p=length(vec2(x*2.1,(y-.70)/.13));c=mix(c,WE,smoothstep(1.15,.85,p)*step(.35,h1));}`;
  return art;
};
