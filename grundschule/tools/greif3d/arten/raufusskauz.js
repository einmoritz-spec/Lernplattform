/* Raufußkauz: großer eckiger Kopf, fast weißer Schleier mit schwarzem Rahmen, hoch gezogene Brauen (staunender Blick), gelbe Augen, dunkler Fleck zum Schnabel hin,
   schokoladenbraun mit weißen Tropfen, unten weiß verwaschen braun gefleckt, dick weiß befiederte Füße. Gerüst in _eulen.js */
"use strict";
const { klemm, mi, auf, V } = require("../rechnen.js"), eulen = require("./_eulen.js");
module.exports = kleid => {
const DU = [62, 46, 36], BR = [104, 80, 62], HB = [128, 102, 80], CREME = [226, 218, 202], WEISS = [238, 234, 224];
/* Oberkopf dunkel mit feinen weißen Perlen */
const scheitel = ({ z, zz }) => ({ c: V.mi(BR, DU, z * .7), typ: zz() > .3 ? 3 : 0, mc: WEISS, franse: .7, breit: .3, heb: .12 });
const ruecken = ({ z, zz }) => ({ c: V.mi(BR, HB, z * z), typ: zz() > .8 ? 3 : 0, mc: WEISS, franse: .5, breit: .42, heb: .16 });
const unten = ({ u, v, z, r, zz }) => { const fleck = auf(.45, .62, r), k = zz(), brust = auf(5.4, 6.6, u); const c = V.mi(V.mi(WEISS, CREME, z), [122, 88, 64], klemm(auf(.36, .56, r) * .85 + brust * .3 + auf(-.35, .25, v) * .25)); return { c, typ: k < .3 + .25 * brust ? 1 : 0, mc: [118, 92, 70], w: 1.8, franse: .9, breit: mi(.28, .36, z), heb: .16 }; };
const hose = ({ z }) => ({ c: V.mi(WEISS, CREME, z), typ: 0, franse: 1, breit: .24, heb: .24 });
const steiss = ({ z, zz }) => ({ c: V.mi(WEISS, CREME, z), typ: zz() > .8 ? 1 : 0, mc: BR, w: 2.6, franse: .8, breit: .26, heb: .12 });
const buerzel = ({ z }) => ({ c: V.mi(BR, HB, z), typ: 0, franse: .4, breit: .28, heb: .08 });
const art = { name: "Raufußkauz", laenge_cm: 25, spannweite_cm: 56, mcm: .2892,
  ...eulen({ scheitel, ruecken, unten, hose, steiss, buerzel, saat: 57,
    kopf: 1.14, kopfmitte: [3.0, 23.6], fluegel: .9, schwanz: 13.5, fuss: 1.08,
    kopfform: { breit: 8.7, hoch: 7.6, scheitel: 6.0, wange: .5, rand: .22, mulde: .45, grat: .5 },
    schleier: { mitte: .7, umriss: [[0, 2.0], [11, 2.7], [22, 4.4], [31, 6.7], [46, 7.5], [65, 7.2], [95, 6.6], [125, 6.4], [155, 5.5], [180, 4.9]], farben: [[158, 150, 141], [224, 218, 208]], ringe: .12, auge: [92, 78, 68], augeweit: .22, augestark: .55, rand: [44, 30, 22], randbreit: .11, saum: [240, 236, 226], saumstark: 0, bart: [142, 118, 98], borste: [[186, 168, 148], [86, 66, 54]] },
    striche: [ /* dunkler Schatten vom inneren Augenwinkel zum Schnabel */ [[[.6, -1.4, .35], [1.0, .3, .6], [1.45, 1.9, .5], [2.2, 3.1, .35]], [66, 48, 38], .85], /* helles V zwischen Stirnkeil und Auge */ [[[.35, 1.2, .25], [.9, 2.8, .32], [1.6, 4.6, .4]], [226, 218, 204], .75], /* schwarze Ecken oben am Rahmen */ [[[2.9, 6.6, .55], [4.6, 6.4, .8], [6.2, 5.2, .7]], [40, 28, 21], .9] ],
    rund: 1, auge: 1.5, augenort: [1.0, 2.75], augenrichtung: [.95, .03, .17], iris: [236, 196, 36], pupille: .66, ring: [20, 14, 11], lid: [[150, 132, 112], [190, 176, 156]],
    horn: [198, 184, 124], spitz: [224, 212, 160],
    befiedert: { bis: 1, reihen: 8, L: 2.5, B: .5, dick: .78 }, lauffarbe: [232, 227, 214], beinfarbe: [214, 206, 188],
    bauch: CREME, tarn: { dunkel: [52, 39, 30], braun: [96, 74, 57], hell: [134, 108, 86], weiss: WEISS, unten: [218, 208, 190], baender: [4.5, 4, 4], flecken: 1 },
    gewichte: { schlafen: 1.8, kopfdrehen: 2, peilen: 1.4, rufen: 1.5 },
    /* die Balzstrophe: rasche Reihe von „po po po“ */
    vh: { flink: 1.2, schlag: 3.3, schlagAbflug: 3.8, bremsschlag: 4.2, rufen: { offen: .12, kehle: 1, kn: .04, reihe: [[0, .14], [.22, .14], [.44, .14], [.66, .14], [.88, .14], [1.10, .14], [1.32, .14], [1.54, .18]] } }
  }, kleid) };
  /* weiße Tropfen auf Schultern und Decken */
  art.glsl.muster += `if(g>1.5&&g<3.&&!un){float p=length(vec2(x*2.3,(y-.72)/.11));c=mix(c,WE,smoothstep(1.15,.85,p)*step(.55,h2));}`;
  return art;
};
