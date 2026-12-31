/* Steinkauz: klein und gedrungen, breiter flacher Scheitel, zitronengelbe Augen unter strengen weißen Brauen, erdbraun mit weißen Tropfen, unten breit braun gestrichelt,
   lange dünn befiederte Beine; knickst und wippt (peilen). Gerüst in _eulen.js */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), eulen = require("./_eulen.js");
module.exports = kleid => {
const DU = [48, 35, 26], BR = [84, 63, 45], HB = [104, 80, 58], CREME = [220, 208, 184], WEISS = [234, 228, 212];
/* Oberkopf dunkel mit feinen hellen Punkten */
const scheitel = ({ z, zz }) => ({ c: V.mi(BR, DU, z * .6), typ: zz() > .5 ? 3 : 0, mc: CREME, franse: .6, breit: .28, heb: .12 });
/* oben braun mit runden weißen Tropfen */
const ruecken = ({ z, zz }) => { const k = zz(); return { c: V.mi(BR, HB, z * z), typ: k > .6 ? 3 : 0, mc: WEISS, franse: .5, breit: .42, heb: .16 }; };
/* Brust breit erdbraun gestrichelt auf hellem Grund, oben dichter */
const unten = ({ u, v, z, zz }) => { const brust = auf(3.6, 6.2, u), seite = auf(-.65, 0, v), strich = zz() < mi(.6, .82, Math.max(brust, seite)); return { c: V.mi(V.mi(WEISS, CREME, z), BR, Math.max(auf(5.4, 6.6, u) * .6, seite * .45)), typ: strich ? 1 : 0, mc: V.mi(BR, DU, .25 + .6 * z), w: mi(1.7, 1.0, Math.max(brust, seite)), franse: .8, breit: mi(.34, .42, z), heb: .15 }; };
const hose = ({ z, zz }) => ({ c: V.mi(WEISS, CREME, z), typ: zz() > .85 ? 1 : 0, mc: BR, w: 3, franse: 1, breit: .24, heb: .22 });
const steiss = ({ z, zz }) => ({ c: V.mi(WEISS, CREME, z), typ: zz() > .8 ? 1 : 0, mc: BR, w: 2.6, franse: .8, breit: .26, heb: .12 });
const buerzel = ({ z }) => ({ c: V.mi(BR, HB, z), typ: 0, franse: .4, breit: .28, heb: .08 });
const art = { name: "Steinkauz", laenge_cm: 23, spannweite_cm: 56, mcm: .3711,
  ...eulen({ scheitel, ruecken, unten, hose, steiss, buerzel, saat: 43,
    schlank: 1.05, laufhoch: 3.7, kopf: 1.08, kopfmitte: [3.0, 23.8], schwanz: 12, fuss: 1.05, flz: .92,
    kopfform: { breit: 8.8, hoch: 6.4, scheitel: 4.3, wange: .4, grat: .45, mulde: .15 },
    schleier: { mitte: .9, umriss: [[0, 3.3], [30, 4.1], [60, 6.0], [95, 6.8], [130, 6.2], [180, 4.8]], farben: [[124, 104, 82], [180, 164, 140]], ringe: .2, auge: [130, 108, 86], augeweit: 0, augestark: .2, rand: [90, 68, 48], randbreit: .03, saum: [206, 192, 164], saumstark: .5, bart: [232, 224, 206], borste: [[232, 226, 210], [176, 158, 132]] },
    striche: [ /* strenge Brauen: von der Stirnmitte nach außen fast waagerecht über die Augen */ [[[.15, 1.1, .4], [.9, 2.6, .7], [2.5, 3.2, .75], [4.2, 3.55, .7], [5.7, 3.2, .45]], [244, 240, 228], 1], /* heller Bart unter den Augen */ [[[.6, -1.2, .5], [2.0, -2.0, .8], [4.0, -1.8, .55]], [228, 220, 202], .85] ],
    rund: 1, augevor: .42, auge: 1.38, augenort: [1.6, 2.65], augenrichtung: [.94, .10, .17], iris: [226, 208, 58], pupille: .46, ring: [112, 90, 66], lid: [[132, 108, 82], [164, 140, 112]],
    horn: [176, 166, 104], spitz: [206, 196, 134], schnabelform: { gross: .95, laenge: .95 },
    augeextra: {},
    befiedert: { bis: .8, reihen: 7, L: 1.2, B: .24, dick: .4, streu: .3 }, lauffarbe: [214, 204, 180], beinfarbe: [158, 142, 108],
    bauch: CREME, tarn: { dunkel: [42, 31, 23], braun: [82, 62, 45], hell: [122, 99, 75], weiss: WEISS, unten: [216, 204, 182], baender: [5, 4.5, 4], flecken: 1 },
    gewichte: { peilen: 5, schauen: 6, kopfdrehen: 1.2, schlafen: .8, rufen: 1.3 },
    /* gedehntes „guu-ik“, mehrmals */
    vh: { flink: 1.4, schlag: 3.6, schlagAbflug: 4.2, bremsschlag: 4.6, rufen: { offen: .24, kehle: .7, kn: .06, reihe: [[0, .55], [1.6, .55], [3.2, .55], [4.8, .45], [5.4, .22]] } }
  }, kleid) };
  /* runde weiße Tropfen auf Schultern und Decken */
  art.glsl.muster += `if(g>1.5&&g<3.&&!un){float p=length(vec2(x*1.9,(y-.72)/.14));c=mix(c,WE,smoothstep(1.15,.9,p)*step(.25,h1));}`;
  return art;
};
