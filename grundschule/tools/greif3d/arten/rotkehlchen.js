/* Rotkehlchen. Gerüst in _drosseln.js: rundlich und aufrecht, Gesicht, Kehle und Brust orange mit blaugrauem Saum, olivbraune Oberseite,
   weißer Bauch, beigebraune Flanken, große dunkle Augen, dünner dunkler Schnabel, dünne braune Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const OL = [100, 88, 64], OLD = [86, 76, 57], OR = [214, 112, 40], ORH = [226, 132, 58], GRAU = [120, 124, 122], WEISS = [234, 230, 221], BEIGE = [170, 150, 118];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: 1, breit: .20, heb: .08, ...extra });
/* Abstand zur orangen Fläche, < 0 innen: Gesicht um das Auge, unten in die Brust übergehend (x, y, z Welt) */
const orange = p => { const [x, y] = [p[0], p[1]], z = Math.abs(p[2]); const g = Math.hypot((x - 13.2) / 4.6, (y - 29.2) / 3.4, z / 9) - 1, b = Math.hypot((x - 13.0) / 6.6, (y - 22.6) / 7.6, z / 7.0) - 1; const h = Math.max(.4 - Math.abs(g - b), 0) / .4; return Math.min(g, b) - h * h * .1; };
const vorn = (p, r, z, grund) => { const d = orange(p) + (r - .5) * .10; if (d < 0) return feder(V.mi(V.mi(OR, ORH, z), [198, 96, 34], auf(-.25, 0, d) * .3), { kehle: 1 }); return feder(V.mi(V.mi(GRAU, [134, 137, 134], z), grund, mi(auf(.10, .34, d), 1, .85 * auf(30.5, 33.5, p[1]))), { breit: .19 }); };
const kopffarbe = ({ p, y, z, r }) => vorn(p, r, z, V.mi(OL, OLD, z));
const ruecken = ({ p, u, z, r }) => vorn(p, r, z, V.mi(V.mi(OL, OLD, z), [108, 92, 64], auf(2.5, 1, u)));
const unten = ({ p, u, z, r, v, mitte }) => { const s = auf(-.95, -.35, v + (r - .5) * .2), c = V.mi(WEISS, V.mi(BEIGE, [150, 132, 102], z), s * mi(1, .75, auf(2, 5, u))); return vorn(p, r, z, c); };
const hose = ({ z }) => feder(V.mi(BEIGE, [150, 134, 108], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(WEISS, [216, 206, 186], z));
const buerzel = ({ z }) => feder(V.mi([108, 92, 64], OL, z), { franse: .7 });
const GLSL = {
  konst: `const vec3 BR=vec3(.095,.068,.042),OL=vec3(.135,.102,.056),SAUM=vec3(.235,.170,.092),GB=vec3(.21,.185,.15),SP=vec3(.42,.27,.13);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.8+.25*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.55,.85,r)*(1.-smoothstep(.75,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.75,smoothstep(.5,1.,y));else{c=BR*(.85+.25*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.5,.85,r)*.8);if(g>5.5)c=mix(c,OL,.6);}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=OL*1.05;else if(ar<1.5)c=BR*(.8+.2*h1);else if(ar<2.5){c=mix(BR,OL,.6);c=mix(c,SAUM,smoothstep(.55,.9,r)*.6);c=mix(c,SP,smoothstep(.88,.96,y)*step(5.,i)*.6);}else c=OL*(.9+.2*h1);}
  else if(g<3.5)c=mix(SP*.8,GB*1.3,hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=GB*.8;else{c=mix(BR,OL,.25)*(.75+.2*h1);c=mix(c,SAUM*.7,step(0.,x)*smoothstep(.6,.9,r)*.6);}}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.05, .04, .03], bauch: [.45, .38, .30], lid: [[.10, .05, .025], [.22, .12, .06]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 11,
  iris: [40, 26, 18], pupille: .7, lippe: [120, 62, 30], ring: [150, 84, 38], horn: [58, 48, 42], spitz: [34, 29, 27], beinfarbe: [118, 82, 64],
  vh: { lied: "strophe", knicksen: 2, fluegelzucken: 1, flink: 2, bogenflug: .2 } }, kleid);
G.fl.buerzelAr = 10;
return { name: "Rotkehlchen", laenge_cm: 14, spannweite_cm: 21, mcm: 1.1429, ...G, glsl: GLSL };
};
