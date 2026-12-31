/* Drosselrohrsänger. Gerüst in _drosseln.js, Bau wie der Teichrohrsänger, aber groß und kräftig: dicker langer Schnabel mit leicht gebogener Spitze, deutlicher rahmweißer
   Überaugenstreif, dunkler Zügel, weiße Kehle mit feinen grauen Stricheln, oben warm olivbraun, unten rahmfarben mit ockerbeigen Flanken, lange Flügel und Schwanz, graue Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const jung = kleid === "jung";
const OL = jung ? [152, 108, 64] : [136, 108, 75], OLD = jung ? [138, 96, 56] : [119, 93, 64], ROST = [156, 116, 72], WEISS = [238, 233, 220], CREME = [228, 214, 182], BEIGE = jung ? [214, 164, 100] : [206, 168, 116];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .75, breit: .20, heb: .06, ...extra });
/* x, y vom Auge aus im Kopfmaß. Grenzen nach dem Ort der Feder */
function kopffarbe({ x, y, z, r, q }) {
  const oben = V.mi(OL, OLD, z);
  /* weiße Kehle: unter einer Linie vom Schnabelwinkel schräg nach hinten unten */
  const kg = y + .95 - .16 * x + (r - .5) * .45;
  if (kg < 0 && x > -3.6) { const strich = y < -1.1 && x < 1.2 && Math.cos(q * 4.2 + (r - .5) * 2.5) > 0 && z < .65; return feder(strich ? V.mi([112, 100, 88], [146, 134, 118], z) : V.mi(WEISS, CREME, auf(-.2, -2.6, x) * .5 + auf(-2.4, -3.6, y) * .4), { breit: strich ? .13 : .19, kehle: 1 }); }
  /* heller Strich vom Schnabel zum Auge, dahinter fast nichts */
  if (x > -2.3 && x < 3.0 && Math.abs(y + (r - .5) * .16 - .82 + .06 * x) < .31 - .14 * auf(-.4, -2.0, x)) return feder(V.mi([232, 218, 182], OL, auf(-.9, -2.4, x)), { breit: .14, franse: .55 });
  if (x > -2.0 && x < 2.9 && Math.abs(y - .02 + .12 * auf(0, -2, x)) < .34) return feder(V.mi([92, 70, 48], OL, auf(-.8, -2.0, x)), { breit: .15, franse: .7 });
  const wange = auf(.5, -.9, y + (r - .5) * .4) * auf(-3.6, -1.6, x);
  let c = V.mi(oben, [176, 154, 120], wange);
  if (y > 1.2) c = V.mi(c, [108, 87, 60], auf(1.0, 1.9, y) * .8);
  return feder(c, { breit: .18, kehle: kg < .8 ? .4 : 0 });
}
const ruecken = ({ u, z, r }) => feder(V.mi(V.mi(OL, OLD, z), ROST, auf(3.2, 1.2, u + (r - .5))), { franse: .7 });
const unten = ({ u, z, r, v }) => { const s = auf(-.85, -.20, v + (r - .5) * .25), flanke = V.mi(CREME, BEIGE, auf(5.2, 2.4, u)); let c = V.mi(V.mi(WEISS, CREME, auf(5.8, 3.5, u)), flanke, s); c = V.mi(c, OL, auf(.0, .42, v) * auf(2.0, 4.5, u) * .7); if (u > 6.2) c = V.mi(c, WEISS, auf(6.2, 7.0, u) * auf(.1, -.3, v)); return feder(c, { franse: .85, kehle: auf(5.8, 6.8, u) }); };
const hose = ({ z }) => feder(V.mi([196, 164, 116], [176, 144, 100], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi([232, 216, 182], [218, 196, 156], z), { franse: .85 });
const buerzel = ({ z }) => feder(V.mi(ROST, [154, 106, 60], z), { franse: .6 });
const lin = c => "vec3(" + c.map(v => Math.pow(v / 255, 2.2).toFixed(4)).join(",") + ")";
const GLSL = {
  konst: `const vec3 BR=${lin([92, 75, 56])},OL=${lin(OL)},SAUM=${lin([160, 134, 94])},GB=${lin([150, 136, 114])};`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.85+.25*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.45,.75,x)*(1.-smoothstep(.7,.92,y))*.8);}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.75,smoothstep(.5,1.,y));else{c=BR*(.9+.2*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.4,.85,x)*.75);if(g>5.5)c=mix(c,OL,.55);}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=OL;else if(ar<1.5)c=BR*(.85+.2*h1);else if(ar<2.5){c=mix(BR,OL,.55);c=mix(c,SAUM,smoothstep(.5,.9,abs(x))*.5);}else c=OL*(.92+.16*h1);}
  else if(g<3.5)c=mix(GB,GB*1.4,hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=GB*.8;else{c=mix(BR,OL,.45)*(.85+.2*h1);c=mix(c,SAUM*.8,smoothstep(.6,.95,abs(x))*.5);}}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.06, .045, .03], bauch: [.52, .45, .34], lid: [[.14, .09, .05], [.52, .42, .27]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 71,
  achse: [[-10, 11.6, 1.5, 1.7, 1.7], [-7.8, 12.4, 2.7, 2.9, 2.8], [-5.2, 13.3, 4.0, 4.4, 4.1], [-2.2, 14.5, 5.1, 5.7, 5.2], [1.1, 16.1, 5.7, 6.5, 5.8], [4.1, 18.1, 5.8, 6.4, 5.7], [6.7, 20.4, 5.2, 5.4, 5.0], [8.6, 22.8, 4.2, 4.1, 4.0]],
  sk: { HALS_A: [5.0, 18.8], SCHWANZ: [-9.4, 11.7], HUEFTE: [.2, 11.6], KNIE: [2.2, 10.2, 2.9], FERSE: [-1.4, 6.4, 2.5] }, schenkel: 1.25,
  kopf: 1.14, kopfmitte: [11.6, 25.2], kopfbreit: .94,
  auge: .92, augenort: [7.65, 33.75], iris: [84, 52, 26], pupille: .62, ring: [200, 176, 136], ringbreit: .42, augeextra: { glanz: .8 },
  schnabelform: { lang: 6.9, hoch: 1.15, tief: .82, dick: .92, first: 1.7, kinn: 1.15, haken: .2 }, mundwinkel: 8.7,
  schnabelfarbe: (t, hoch, oben) => V.mi(oben ? V.mi([98, 82, 74], [60, 52, 48], auf(.3, .85, hoch)) : [206, 150, 128], [70, 58, 52], auf(oben ? .6 : .75, 1, t)), horn: [80, 68, 60], lippe: [190, 120, 76], rachen: [212, 120, 60], zunge: [210, 130, 76],
  bug: [5.4, 19.4], flrichtung: [-.91, -.415], flz: .78, hand: .68, flbreit: .84, flschulter: [1.8, 2.5, 2.3], spann: 38.4, finger: 3,
  schwanz: 20.5, schwanzbreit: 1.55, stufe: .15, faecher: 38, schwanzrichtung: [-.90, -.436],
  beinfarbe: [132, 122, 114], fuss: 1.04, lauf: .80,
  vh: { schlag: 4.8, schlagAbflug: 5.4, bremsschlag: 5.8 } }, kleid);
G.fl.buerzelAr = 10;
return { name: "Drosselrohrsänger", laenge_cm: 19, spannweite_cm: 27, mcm: 0.8421, ...G, glsl: GLSL };
};
