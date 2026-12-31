/* Schleiereule, mitteleuropäisch (guttata): weißes Herzgesicht mit feinem rostbraunem Rand, schwarze Augen, schlank und langbeinig, oben goldgelb mit grauem Perlmuster,
   unten rostgelb mit feinen Punkten, Flügel und Schwanz nur zart gebändert. Gerüst in _eulen.js */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), eulen = require("./_eulen.js");
module.exports = kleid => {
const GOLD = [198, 150, 92], HELL = [218, 180, 126], GRAU = [142, 138, 134], DU = [62, 50, 44], WEISS = [240, 234, 222], ROSTG = [218, 180, 130], BLASS = [234, 214, 180], lin = eulen.lin;
/* Perlen: kleine Tupfen nahe der Spitze (typ 3), weiß oder dunkel */
const perl = (k, c, weiss, dunkel) => k < weiss ? { c, typ: 3, mc: WEISS } : k > 1 - dunkel ? { c, typ: 3, mc: DU } : { c, typ: 0, mc: DU };
const oben = ({ z, zz, r }) => ({ ...perl(zz(), V.mi(V.mi(GOLD, HELL, z), GRAU, auf(.28, .58, r) * .95), .10, .09), franse: .7, breit: .27, heb: .15 });
const unten = ({ u, v, z, zz, y }) => { const c = V.mi(V.mi(ROSTG, BLASS, auf(5.2, 2.5, u) * .7 + .2 * z), GOLD, auf(-.3, .3, v) * .6); return { c, typ: zz() > .88 ? 3 : 0, mc: [96, 76, 62], franse: .9, breit: .28, heb: .14 }; };
const hose = ({ z }) => ({ c: V.mi(WEISS, BLASS, z), typ: 0, franse: 1, breit: .2, heb: .2 });
const steiss = ({ z }) => ({ c: V.mi(WEISS, BLASS, z), typ: 0, franse: .85, breit: .26, heb: .12 });
const buerzel = ({ z }) => ({ c: V.mi(GOLD, HELL, z), typ: 0, franse: .5, breit: .28, heb: .08 });
const v3 = c => `vec3(${lin(c).map(x => x.toFixed(4)).join(",")})`;
/* große Federn: gold, außen grau überhaucht, wenige weiche Binden, helle Perlen mit dunklem Hof an den Decken, unten fast weiß */
const muster = `float kz=krizel(x,y,z),h2=hs(vec2(z,8.));vec3 GO=${v3(GOLD)},HG=${v3(HELL)},GR=${v3(GRAU)};
  if(un){c=UN*(1.-.12*ax);if(g<1.5||(g>3.5&&g<4.5))c=mix(c,GR*.8,band(y,4.,.3,z*.2)*.3*smoothstep(.3,.6,y));}
  else{c=mix(GO,HG,.2+.5*kz);
    if(g<1.5||(g>3.5&&g<4.5)){c=mix(c,GR,smoothstep(.55,.9,y)*.55+step(x,0.)*.25);c=mix(c,DU*1.3,band(g>3.5&&g<4.5?y*vL/17.:y,4.5,.26,z*.2)*.55);if(g<.5)c=mix(c,GR*.8,smoothstep(.82,.98,y)*.6);}
    else{c=mix(c,GR,smoothstep(.15,.65,kz+h2*.5-.2)*.8);float p=length(vec2(x*5.,(y-.82)/.035));c=mix(c,DU,smoothstep(1.7,1.0,p)*step(.45,h2)*.7);c=mix(c,WE,smoothstep(.95,.55,p)*step(.45,h2)*.9);}}
`;
return { name: "Schleiereule", laenge_cm: 35, spannweite_cm: 92, mcm: .2799,
  ...eulen({ scheitel: oben, ruecken: oben, unten, hose, steiss, buerzel, saat: 31,
    schlank: .84, laufhoch: 3.0, kopf: .94, fluegel: 1.04, flz: .96, schwanz: 12.5, fuss: .95,
    kopfform: { breit: 7.6, wange: .3, rand: .5, grat: .9, mulde: .45 },
    schleier: { mitte: .6, umriss: [[0, 4.5], [14, 5.9], [35, 7.0], [62, 6.7], [95, 5.9], [125, 5.6], [150, 5.9], [180, 6.6]], farben: [[232, 228, 220], [246, 243, 236]], ringe: .06, auge: [205, 170, 140], augeweit: .28, augestark: .7, rand: [150, 92, 50], randbreit: .05, saum: [240, 226, 200], saumstark: 0, bart: [236, 230, 218], borste: [[240, 236, 228], [222, 212, 196]] },
    striche: [ /* rostiger Schatten am inneren Augenwinkel */ [[[1.0, 1.0, .5], [1.35, -.2, .28]], [176, 128, 94], .6] ],
    rund: 1, auge: 1.3, augenort: [1.0, 2.5], augenrichtung: [.95, .02, .17], iris: [20, 13, 11], pupille: .82, ring: [70, 46, 38], lid: [[196, 160, 138], [222, 198, 176]], lippe: [200, 170, 150],
    horn: [214, 192, 164], spitz: [232, 218, 192], schnabelform: { gross: .9, laenge: 1.2 }, borsten: 1.7,
    befiedert: { bis: .55, reihen: 6, L: 1.5, B: .24, dick: .34, streu: .3 }, lauffarbe: [228, 220, 204], beinfarbe: [176, 156, 134],
    bauch: BLASS, tarn: { dunkel: DU, braun: GOLD, hell: HELL, weiss: WEISS, unten: [236, 230, 218] },
    glsl: { muster },
    gewichte: { schlafen: 1.8, kopfdrehen: 2.2, peilen: 2.8, rufen: 1.1 },
    /* kein Ruf mit Silben, sondern ein langes raues Kreischen, das zweite kürzer */
    vh: { schlag: 2.6, rufen: { offen: .36, kehle: .6, kn: .02, reihe: [[0, 1.8], [3.3, 1.2]] } }
  }, kleid) };
};
