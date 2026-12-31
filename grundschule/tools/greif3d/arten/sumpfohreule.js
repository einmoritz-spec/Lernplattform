/* Sumpfohreule. Gerüst _eulen.js: blass gelbbraun, heller runder Schleier, gelbe Augen in schwarzen Flecken, Federohren nur Stummel, sitzt schräg,
   Brust kräftig längs gestrichelt, Bauch hell mit feinen Strichen. Lange schmale Flügel mit dunklem Handgelenkfleck, gleitet viel mit gehobenen Flügeln */
"use strict";
const { klemm, mi, auf, V } = require("../rechnen.js"), eulen = require("./_eulen.js");
module.exports = kleid => {
const DU = [62, 44, 30], BR = [138, 106, 72], GELB = [200, 166, 114], CREME = [224, 206, 170], WEISS = [236, 230, 214];
const scheitel = ({ z, zz }) => { const k = zz(); let c = V.mi(BR, GELB, z); if (k > .78) c = [198, 176, 138]; return { c, typ: k > .7 ? 0 : 1, mc: DU, w: 2.8, franse: .75, breit: .26, heb: .14 }; };
const ruecken = ({ z, zz, r }) => { const fleck = r + (zz() - .5) * .25 > .52; return { c: fleck ? V.mi(DU, [92, 66, 42], z) : V.mi([206, 170, 112], CREME, z * z), typ: fleck ? 0 : 1, mc: DU, w: 1.6, rand: [214, 184, 132], randb: fleck ? .05 : .10, franse: .4, breit: .46, heb: .18 }; };
const unten = ({ u, v, z, r, zz }) => { const brust = auf(3.2, 5.4, u), k = zz(), kraft = zz(); let c = V.mi([230, 218, 190], CREME, z); c = V.mi(c, GELB, Math.min(.85, brust * .75 * auf(.15, .6, r) + .12 * z + brust * .2));
  const strich = k < mi(.20, .66, brust);
  return { c, typ: strich ? 1 : 0, mc: V.mi(DU, [110, 82, 56], (1 - brust) * .6 + z * .3), w: mi(4.2, mi(2.4, 1.3, kraft), brust), randb: 0, franse: .85, breit: mi(.28, .36, z), heb: .15 }; };
const hose = ({ z }) => ({ c: V.mi(GELB, [184, 148, 98], z * .7), franse: 1, breit: .24, heb: .2 });
const steiss = ({ z }) => ({ c: V.mi(CREME, GELB, z * .7), franse: .8, breit: .26, heb: .12 });
const buerzel = ({ z, zz }) => ({ c: V.mi(BR, GELB, z), typ: zz() > .5 ? 1 : 0, mc: DU, w: 1.4, franse: .4, breit: .28, heb: .08 });
/* schräge Haltung: der Rumpf kippt um die Körpermitte nach vorn, Kopf vor, Schwanz nach hinten */
const K = .24, kipp = (x, y) => x + K * (y - 14);
const ACHSE = [[-7.2, 2.6, 1.9, 2.6, 3.0], [-5.9, 5.0, 3.4, 4.5, 5.2], [-4.2, 7.9, 5.1, 6.4, 6.9], [-2.2, 11.2, 6.6, 7.5, 8.2], [-.2, 14.5, 7.2, 7.7, 8.5], [1.4, 17.4, 7.3, 7.3, 8.4], [2.3, 19.7, 7.1, 6.7, 8.1], [2.7, 21.6, 6.8, 6.2, 7.9]].map(a => [kipp(a[0], a[1]), a[1] - 1.7 * klemm((15 - a[1]) / 8), a[2], a[3], a[4]]);
const art = eulen({ scheitel, ruecken, unten, hose, steiss, buerzel, saat: 14, gewichte: { schlafen: .7, peilen: 2.2 }, gleiten: .6,
  schlank: .85, kopf: .93, achse: ACHSE, laufhoch: -1.0, kopfmitte: [4.3, 21.6], bug: [kipp(2.2, 19), 18], flrichtung: [-.66, -.75], schwanzrichtung: [-.74, -.67],
  sk: { SCHWANZ: [kipp(-6.8, 3.2), 3.6], HUEFTE: [-2.6, 5.6], FERSE: [-2.2, 2.5, 2.8] },
  kopfform: { breit: 8.0, hoch: 7.0, scheitel: 6.6, wange: .5, grat: .45 },
  schleier: { umriss: [[0, 4.9], [20, 5.6], [40, 6.2], [65, 6.6], [95, 6.6], [125, 6.3], [150, 5.7], [180, 5.2]], farben: [[180, 162, 132], [218, 204, 176]], ringe: .5, auge: [26, 18, 12], augeweit: .65, augestark: 1, rand: [96, 70, 46], randbreit: .07, saum: [236, 226, 202], saumstark: .8, bart: [214, 196, 166], borste: [[226, 218, 198], [130, 112, 90]] },
  striche: [ /* schwarze Augenflecken: nach innen oben und außen unten ausgezogen */ [[[.75, 2.4, .25], [1.6, 2.4, .9], [2.8, 2.2, .8], [3.5, 1.4, .35]], [28, 20, 14], .55],
    /* helle Brauen und Zügel */ [[[.4, -.6, .4], [.5, 1.4, .3], [.9, 3.6, .3], [1.9, 5.0, .25]], [238, 232, 214], .9] ],
  rund: 1, augevor: .42, auge: 1.42, augenort: [1.0, 2.55], augenrichtung: [.95, .02, .17], iris: [242, 204, 30], pupille: .68, ring: [18, 12, 10],
  schnabelform: { gross: .9, laenge: 1 }, horn: [50, 46, 46], spitz: [34, 32, 34],
  ohren: { laenge: 1.1, ort: [3.2, 6.1, 1.7], richtung: [.05, .96, .28], breit: .8, zahl: 7, farben: [[84, 60, 40], [190, 162, 116]] },
  lauffarbe: [190, 158, 108], beinfarbe: [176, 148, 104], fuss: .9, befiedert: { L: 1.9, dick: .55 },
  schwanz: 14, fluegel: 1.14, flz: 1.0, tief: .76,
  tarn: { dunkel: [58, 40, 28], braun: [136, 104, 70], hell: [214, 180, 124], weiss: [238, 228, 204], unten: [236, 226, 204], flecken: 1.1, baender: [4.5, 4, 4.5], unterband: .55 },
  vh: { schlag: 2.4, nick: -.70, flug: { hub: [.28, .12, .28], amp: [.66, .80, .44], hand: .28 }, rufen: { reihe: [...Array(9)].map((_, i) => [i * .34, .16]), offen: .14, kehle: .7 } }
}, kleid);
/* Handgelenk: die Handdecken oben und unten fast schwarz, das Kennzeichen im Flug; Handschwingen am Grund hell */
art.glsl.muster += `if(g>1.5&&g<2.5&&ar!=1.){float f=step(.5,hs(vec2(z,floor(y*2.6+x))));c=mix(c,mix(HE*.95,DU*1.05,f),.6);}if(g<.5&&!un)c=mix(c,HE*1.2,smoothstep(.5,.3,y)*.7);if(g>1.5&&g<2.5&&ar>.5&&ar<1.5)c=mix(c,DU*.75,.92);if(g>2.5&&g<3.5&&ar>4.5&&ar<5.5)c=mix(c,DU*.8,.92);`;
return { name: "Sumpfohreule", laenge_cm: 38, spannweite_cm: 100, mcm: .2669, ...art };
};
