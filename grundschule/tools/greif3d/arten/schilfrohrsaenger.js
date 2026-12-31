/* Schilfrohrsänger. Gerüst in _drosseln.js, Bau wie der Teichrohrsänger: breiter rahmweißer Überaugenstreif, schwarzer Scheitelseitenstreif und gestreifte Scheitelmitte,
   dunkler Augenstreif, gestrichelter Rücken, ungestreifter rostgelber Bürzel, dunkle Flügel mit breiten hellen Säumen, gelbbeige Flanken */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js"), B = require("../bau.js");
module.exports = kleid => {
const jung = kleid === "jung";
const OL = jung ? [162, 128, 78] : [132, 106, 70], OLD = jung ? [146, 112, 66] : [116, 92, 60], DKL = [60, 46, 32], HELL = [176, 148, 102], ROST = [178, 126, 68], WEISS = [240, 235, 220], CREME = [234, 214, 170], BEIGE = jung ? [216, 164, 92] : [206, 162, 100], BRAUE = [240, 226, 188], SCHWARZ = [44, 34, 26];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .75, breit: .20, heb: .06, ...extra });
/* x, y vom Auge aus im Kopfmaß, q Abstand von der Mitte. Grenzen nach dem Ort der Feder */
function kopffarbe({ x: vorn, y, z, r, q }) {
  const x = vorn > 0 ? vorn * .74 : vorn; /* langer Zügel zwischen Auge und Schnabel */
  const rr = (r - .5) * .16;
  const kg = y + .95 + .8 * auf(1.0, 2.2, x) - .16 * x + (r - .5) * .4;
  /* Überaugenstreif: von der Schnabelwurzel bis in den Nacken, hinter dem Auge breiter */
  const u0 = .50 - .05 * x + .12 * auf(-1, -3, x), u1 = 1.38 - .10 * auf(.5, 3, x) + .25 * auf(0, -2.5, x);
  if (q > .95 && x > -3.9 && y + rr > u0 && y + rr < u1) return feder(V.mi(BRAUE, [226, 208, 164], z), { breit: .15, franse: .55 });
  if (y + rr >= u1 && x > -5.2) {
    if (q < .75) return feder(z < .5 ? [156, 128, 84] : [92, 72, 48], { breit: .13, franse: .6 });
    return feder(y < u1 + .75 || z < .65 ? V.mi(SCHWARZ, [64, 50, 34], z) : [112, 90, 60], { breit: .15, franse: .5 });
  }
  if (q > .95 && x > -3.4 && x < 2.8 && y + rr <= u0 && y + rr > -.42 + .10 * auf(.5, 2.5, x) - .10 * auf(-.8, -2.5, x)) return feder(V.mi([78, 58, 38], [96, 74, 48], z), { breit: .15, franse: .6 });
  if (kg < 0 && x > -3.6) return feder(V.mi(WEISS, CREME, auf(-.2, -2.2, x) * .8 + z * .2), { breit: .19, kehle: 1 });
  const wange = auf(.5, -.9, y + (r - .5) * .4) * auf(-3.6, -1.6, x);
  return feder(V.mi(V.mi(OL, OLD, z), [190, 160, 108], wange), { breit: .18, kehle: kg < .8 ? .4 : 0 });
}
/* Längsstreifen auf Mantel und Schultern, nach dem Ort der Feder */
const ruecken = ({ p, u, z, r }) => { const g = V.mi(V.mi(OL, OLD, z), ROST, auf(3.4, 2.0, u + (r - .5))); if (u + (r - .5) * .5 > 3.0) { const w = Math.cos(Math.abs(p[2]) * 4.8 + (r - .5) * 1.2); if (w > .55) return feder(V.mi(DKL, [84, 66, 44], z), { franse: .9, breit: .11 }); if (w < -.6) return feder(V.mi(HELL, g, .4 + z * .5), { franse: .85, breit: .13 }); } return feder(g, { franse: .7 }); };
const unten = ({ u, z, r, v }) => { const s = auf(-.85, -.15, v + (r - .5) * .25), flanke = V.mi(CREME, BEIGE, auf(5.4, 2.6, u)); let c = V.mi(V.mi(WEISS, CREME, auf(6.0, 4.0, u)), flanke, s); c = V.mi(c, OL, auf(.0, .42, v) * auf(2.0, 4.5, u) * .7); if (u > 6.2) c = V.mi(c, WEISS, auf(6.2, 7.0, u) * auf(.1, -.3, v)); return feder(c, { franse: .85, kehle: auf(5.8, 6.8, u) }); };
const hose = ({ z }) => feder(V.mi([200, 156, 100], [178, 138, 88], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi([232, 210, 166], [216, 188, 140], z), { franse: .85 });
const buerzel = ({ z }) => feder(V.mi(ROST, [160, 112, 60], z), { franse: .6 });
const lin = c => "vec3(" + c.map(v => Math.pow(v / 255, 2.2).toFixed(4)).join(",") + ")";
const GLSL = {
  konst: `const vec3 BR=${lin([66, 52, 38])},OL=${lin(OL)},SAUM=${lin([190, 160, 110])},GB=${lin([150, 136, 114])};`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.85+.25*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.45,.75,x)*(1.-smoothstep(.7,.92,y))*.8);}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.75,smoothstep(.5,1.,y));else{c=BR*(.9+.2*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.4,.85,x)*.75);if(g>5.5)c=mix(c,OL,.55);}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=OL;else if(ar<1.5){c=BR*(.8+.2*h1);c=mix(c,SAUM,smoothstep(.5,.75,abs(x)));}else if(ar<2.5){c=BR*(.6+.2*h1);c=mix(c,SAUM,max(smoothstep(.55,.78,abs(x)),smoothstep(.93,.98,y)));}else if(ar<5.5){c=mix(BR,OL,.25)*(.85+.2*h1);c=mix(c,SAUM*.7,smoothstep(.6,.95,abs(x))*.75);}else{c=mix(OL,BR,step(.55,h1)*(1.-smoothstep(.2,.5,abs(x)))*.8);}}
  else if(g<3.5)c=mix(GB,GB*1.4,hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=GB*.8;else{c=mix(BR,OL,.45)*(.85+.2*h1);c=mix(c,SAUM*.8,smoothstep(.6,.95,abs(x))*.5);}}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.06, .045, .03], bauch: [.52, .45, .34], lid: [[.14, .09, .05], [.52, .42, .27]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 53,
  achse: [[-10, 10.5, 1.5, 1.7, 1.7], [-7.8, 11.3, 2.7, 3.0, 2.7], [-5.2, 12.2, 3.9, 4.3, 3.9], [-2.2, 13.4, 5.0, 5.3, 4.8], [1.1, 15.0, 5.6, 5.9, 5.2], [4.1, 17.0, 5.6, 5.8, 5.1], [6.7, 19.3, 5.0, 4.8, 4.5], [8.6, 21.7, 4.1, 3.7, 3.7]],
  sk: { HALS_A: [5.0, 17.7], SCHWANZ: [-9.4, 10.6], HUEFTE: [.2, 10.5], KNIE: [2.4, 9.1, 2.9], FERSE: [-2.1, 5.3, 2.5] }, schenkel: 1.0,
  kopf: 1.09, kopfmitte: [11.3, 23.9], kopfbreit: .94,
  auge: .94, augenort: [6.75, 33.75], hoehle: [7.6, 33.4], kralle: [92, 78, 64], iris: [60, 38, 22], pupille: .62, ring: [208, 186, 142], ringbreit: .42, augeextra: { glanz: .8 },
  schnabelform: { lang: 4.8, hoch: 0.6, tief: 0.42, dick: 0.5, first: 1.35, kinn: 1.1, haken: .07 }, mundwinkel: 8.7, nacken: .8, schnabelwurzel: 1.35,
  schnabelfarbe: (t, hoch, oben) => V.mi(oben ? V.mi([84, 66, 54], [46, 38, 34], auf(.3, .85, hoch)) : [198, 146, 108], [62, 50, 42], auf(oben ? .6 : .75, 1, t)), horn: [92, 70, 54], lippe: [190, 120, 76], rachen: [212, 120, 60], zunge: [210, 130, 76],
  bug: [5.4, 18.3], flrichtung: [-.91, -.415], flz: .73, hand: .64, flbreit: .78, flschulter: [1.8, 2.5, 2.3], spann: 41.0, finger: 3,
  schwanz: 19, schwanzbreit: 1.45, stufe: .15, faecher: 38, schwanzrichtung: [-.90, -.436],
  beinfarbe: [134, 112, 90], fuss: 1.0, lauf: .70,
  vh: { lied: "rohrsaenger", flink: 2.3, picken_ast: .6, schlag: 12.5, schlagAbflug: 13.5, bremsschlag: 14, singen: { offen: .55, plust: .25, kn: .25 } } }, kleid);
/* flaches, spitz zulaufendes Profil: Stirn und Scheitel als Ebene vom Schnabelansatz nach hinten oben abgeschnitten (wie beim Star) */
const KM = [11.3, 23.9], KK = 1.09, W = l => [KM[0] + KK * (l[0] - 6.2), KM[1] + KK * (l[1] - 33.4)];
const a = W([10.45, 32.95]), b = W([8.3, 36.3]), e = [a[1] - b[1], b[0] - a[0]], le = Math.hypot(...e), nn = e[1] < 0 ? [-e[0] / le, -e[1] / le] : [e[0] / le, e[1] / le];
const alt = G.K.feld, neu = B.feld(p => { const d = alt(p), h = (p[0] - a[0]) * nn[0] + (p[1] - a[1]) * nn[1]; const nase = ((p[0] - W([10.3, 0])[0]) * .74 + (p[1] - W([0, 32.65])[1]) * .67), kinn = (p[0] - W([10.0, 0])[0]) * .66 + (W([0, 31.95])[1] - p[1]) * .75; /* Stirn und Zügel laufen schräg in den Schnabel aus, keine Kante */ return p[0] > KM[0] - 6 && p[1] > KM[1] - 1.5 ? -B.weich(B.weich(B.weich(-d, -nase, .9), -kinn, .9), -h, 1.6) : d; }, G.K.KISTE);
G.K.feld = neu.feld; G.K.normal = neu.normal;
G.fl.buerzelAr = 10;
/* Unterschwanzdecken (die ersten 49 Federn der Reihen) kurz und anliegend */
const reihen = G.GF.reihen;
G.GF.reihen = (feld, normal) => reihen(feld, normal).map((f, i) => i < 49 ? [f[0], { ...f[1], L: f[1].L * .72 }] : f);
return { name: "Schilfrohrsänger", laenge_cm: 12.5, spannweite_cm: 19, mcm: 1.2800, ...G, glsl: GLSL };
};
