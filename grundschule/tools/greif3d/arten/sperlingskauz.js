/* Sperlingskauz: winzig, kleiner runder Kopf mit kaum erkennbarem Schleier, kurze weiße Brauen, kleine gelbe Augen, dunkelbraun fein hell gepunktet, unten weiß mit braunen
   Längsstrichen, verhältnismäßig langer Schwanz mit weißen Binden, schlägt und wippt mit dem Schwanz. Gerüst in _eulen.js */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), eulen = require("./_eulen.js");
module.exports = kleid => {
const DU = [62, 46, 36], BR = [100, 76, 58], HB = [122, 96, 74], CREME = [222, 213, 196], WEISS = [238, 234, 224];
const scheitel = ({ z, zz }) => ({ c: V.mi(BR, DU, z * .6), typ: zz() > .5 ? 3 : 0, mc: CREME, franse: .7, breit: .28, heb: .12 });
const ruecken = ({ z, zz }) => ({ c: V.mi(BR, HB, z * z), typ: zz() > .82 ? 3 : 0, mc: CREME, franse: .5, breit: .40, heb: .15 });
/* Brust seitlich dicht braun, Mitte und Bauch weiß mit klaren Stricheln */
const unten = ({ u, v, z, zz }) => { const seite = auf(-.65, -.05, v), brust = auf(5.6, 6.6, u), c = V.mi(V.mi(WEISS, CREME, z), BR, seite * .75); return { c, typ: zz() < .62 ? 1 : 0, mc: V.mi(BR, DU, .3 * z), w: mi(2.6, 1.6, Math.max(seite, brust)), franse: .85, breit: mi(.26, .34, z), heb: .15 }; };
const hose = ({ z, zz }) => ({ c: V.mi(WEISS, CREME, z), typ: zz() > .8 ? 1 : 0, mc: BR, w: 3, franse: 1, breit: .24, heb: .2 });
const steiss = ({ z, zz }) => ({ c: V.mi(WEISS, CREME, z), typ: zz() > .65 ? 1 : 0, mc: BR, w: 2.8, franse: .8, breit: .26, heb: .12 });
const buerzel = ({ z }) => ({ c: V.mi(BR, HB, z), typ: 0, franse: .4, breit: .28, heb: .08 });
const art = { name: "Sperlingskauz", laenge_cm: 17, spannweite_cm: 36, mcm: .4237,
  ...eulen({ scheitel, ruecken, unten, hose, steiss, buerzel, saat: 71,
    schlank: .95, kopf: .80, kopfmitte: [2.9, 22.0], fluegel: .84, flz: .82, schwanz: 18, schwanzbreit: 1.9, stufe: .12, fuss: 1.0,
    kopfform: { breit: 8.0, hoch: 6.8, scheitel: 6.0, wange: .35, rand: .08, grat: .35, mulde: .35 },
    schleier: { mitte: .6, umriss: [[0, 4.0], [40, 5.5], [95, 6.4], [140, 5.6], [180, 4.6]], farben: [[152, 134, 114], [206, 192, 170]], ringe: .5, auge: [84, 66, 50], augeweit: .12, augestark: .4, rand: [104, 82, 62], randbreit: .0, saum: [170, 150, 128], saumstark: 0, bart: [230, 224, 210], borste: [[228, 222, 208], [160, 142, 118]] },
    striche: [ /* kurze weiße Brauen */ [[[.3, .9, .28], [1.0, 2.35, .55], [2.5, 3.1, .58], [4.0, 2.9, .3]], [248, 246, 238], 1], [[[.6, -1.0, .35], [1.9, -1.6, .45], [3.2, -1.3, .25]], [224, 216, 198], .7] ],
    rund: 1, augevor: .52, auge: 1.45, augenort: [.9, 2.55], augenrichtung: [.95, .04, .17], iris: [232, 196, 40], pupille: .46, ring: [44, 30, 20], lid: [[112, 90, 70], [150, 128, 104]],
    horn: [180, 168, 98], spitz: [212, 200, 136], schnabelform: { gross: .85, laenge: .85 }, borsten: 1.6,
    lauffarbe: [222, 214, 196], beinfarbe: [190, 168, 96],
    befiedert: { bis: .95, reihen: 6, L: 1.8, B: .34, dick: .52 },
    bauch: CREME, tarn: { dunkel: [50, 37, 29], braun: [92, 70, 53], hell: [128, 104, 82], weiss: WEISS, unten: [220, 212, 196], baender: [5, 4.5, 4.5], flecken: .55 },
    gewichte: { schwanz: 0, peilen: 1.6, schauen: 7, kopfdrehen: 1.4, schlafen: .7, rufen: 1.4 },
    /* gleichmäßige weiche Pfiffe „djü … djü“, dazwischen Schwanzschlagen (Tätigkeit schwanz) */
    vh: { schwanzschlag: 1, flink: 1.6, schlag: 4.4, schlagAbflug: 5.0, bremsschlag: 5.4, rufen: { offen: .2, kehle: .6, kn: .06, reihe: [[0, .25], [1.6, .25], [3.2, .25], [4.8, .25], [6.4, .25]] } }
  }, kleid) };
  /* Schwanz dunkel mit schmalen weißen Binden, oben und unten */
  art.glsl.muster += `if(g>3.5&&g<4.5){float b=band(y*vL/17.,5.,.20,0.);c=mix(un?BR*.9:DU*1.15,WE*.92,b*smoothstep(.18,.3,y));}`;
  return art;
};
