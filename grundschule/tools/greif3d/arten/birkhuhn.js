/* Birkhuhn, Hahn und Henne ("w"). Gemeinsames Gerüst in _huehner.js. Hahn: blauschwarz glänzend, große rote Rosen, leierförmiger Schwanz, leuchtend weiße Unterschwanzdecken,
   weiße Flügelbinde und weißer Fleck am Flügelbug, Balz. Henne: braun und fein quergebändert, leicht gekerbter Schwanz, schmale helle Flügelbinde */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), huhn = require("./_huehner.js");
module.exports = kleid => {
const W = kleid === "w", BEZUG = W ? 47 : 57;
/* Hennen stumpfer und dunkler: Federfarben zum Grau ziehen */
const matt = f => !W ? f : (...a) => { const o = f(...a), T = c => { const g = .3 * c[0] + .6 * c[1] + .1 * c[2]; return c.map(x => (x + (g - x) * .22) * .82); }; return { ...o, c: T(o.c), ...(o.mc ? { mc: T(o.mc) } : {}), ...(o.rand ? { rand: T(o.rand) } : {}) }; };
/* Querbänderung der Hennen nach dem Ort der Feder (Ruhelage), so laufen klare Binden um den Körper */
const bindig = f => !W ? f : a => { const o = f(a); if (o.typ !== 2) return o; const q = a.p, ph = (q[1] + .28 * q[0] + .2 * Math.sin(q[0] * 1.9 + Math.abs(q[2])) + (a.r - .5) * .12) / (a.u > 6 ? 1.0 : 1.6), dunkel = ph - Math.floor(ph) < .42; return { ...o, c: dunkel ? V.mi(o.mc, o.c, .2) : V.mi(o.c, HELL, .15), typ: 0, randb: 0, franse: .3 }; };
/* ---------- Hahn ---------- */
const SCHW = [15, 15, 18], SCHW_H = [24, 24, 28], BLAU = [22, 34, 62], VIOL = [24, 28, 54], WEISS = [236, 234, 228];
/* ---------- Henne ---------- */
const BRAUN = [142, 112, 80], ROSTIG = [154, 112, 74], GRAUB = [134, 118, 100], HELL = [226, 212, 184], DUNKEL = [22, 15, 11];
function kopffarbe({ x, y, z, r }) {
  if (W) { const scheitel = y > .9 + (r - .5) * 1.2;
    return { c: scheitel ? V.mi([130, 96, 64], [106, 78, 54], z) : V.mi([176, 140, 100], [154, 118, 82], z), typ: 2, w: 2.4, mc: DUNKEL, franse: .7, breit: .25, heb: .12, kehle: auf(-1.2, -2.4, y) }; }
  return { c: V.mi(SCHW, SCHW_H, z), typ: 0, franse: .5, breit: .25, heb: .1, rand: V.mi(BLAU, VIOL, auf(-1, -3, y)), randb: z > .7 ? .14 : 0, kehle: auf(-.9, -2.2, y) };
}
const glanz = (z, breit, b = .2) => ({ c: V.mi(SCHW, SCHW_H, z), typ: 0, randb: z > .5 ? b * .8 : 0, rand: V.mi(BLAU, VIOL, z), franse: .3, breit, heb: .08 });
const ruecken = W ? ({ u, z, r }) => ({ c: V.mi(BRAUN, u > 5.5 ? ROSTIG : GRAUB, z), typ: 2, w: u > 6 ? 1.8 : 1.3 + r * .4, mc: DUNKEL, randb: z > .78 ? .14 : 0, rand: HELL, franse: .45, breit: u > 6 ? .34 : .46, heb: .1 })
  : ({ u, z }) => glanz(z, u > 6 ? .28 : .4, u > 5.6 ? .14 : 0);
function unten({ p, u, v, z, r }) {
  const x = p[0] + (r - .5) * 1.2, y = p[1] + (r - .5) * 1.2;
  if (W) {
    if (u >= 5.4) return { c: V.mi(ROSTIG, [188, 146, 100], z), typ: 2, w: 1.6, mc: DUNKEL, franse: .5, breit: .36, heb: .11, kehle: auf(5.8, 6.8, u) };
    if (v < -.6 || y < 12.5) return { c: V.mi([170, 154, 132], HELL, z), typ: 2, w: 1.4, mc: DUNKEL, randb: .14, rand: [226, 218, 202], franse: .7, breit: .34, heb: .12 };
    return { c: V.mi([172, 138, 102], [210, 188, 154], z), typ: 2, w: 1.5, mc: DUNKEL, randb: 0, rand: [224, 212, 190], franse: .35, breit: .46, heb: .11 };
  }
  if (u > 4.4 + (r - .5)) return { ...glanz(z, .34, .28), kehle: auf(5.8, 7, u) };
  return { ...glanz(z, .4, 0), franse: .6 };
}
const hose = W ? ({ z }) => ({ c: V.mi(HELL, GRAUB, z), typ: 2, w: 1.6, mc: DUNKEL, franse: 1, breit: .22, heb: .2 }) : ({ z }) => ({ c: V.mi([32, 28, 28], z > .88 ? [200, 196, 190] : [58, 52, 50], z), franse: 1, breit: .22, heb: .22, typ: 0 });
const steiss = W ? ({ z }) => ({ c: V.mi(HELL, [236, 228, 212], z), typ: z > .55 ? 2 : 0, w: 1.3, mc: [110, 80, 56], franse: .7, breit: .36, heb: .08 }) : ({ z }) => ({ c: V.mi(WEISS, [252, 251, 246], z), typ: 0, franse: .7, breit: .46, heb: .14, randb: 0 });
const buerzel = W ? ({ z }) => ({ c: V.mi(BRAUN, GRAUB, z), typ: 2, w: 2.4, mc: DUNKEL, randb: .1, rand: HELL, franse: .5, breit: .36, heb: .08 }) : ({ z }) => glanz(z, .34);
/* Hahn: kleiner weißer Fleck am Flügelbug und das weiße Unterschwanzpolster, das unter der Leier hervorschaut und bei der Balz hochsteht */
const lagen = W ? undefined : ({ lege, seite, z }) => {
  const weiss = () => ({ c: V.mi(WEISS, [252, 251, 246], z()), typ: 0, randb: 0, franse: .45, breit: .42, heb: .1 });
  for (const s of [1, -1]) {
    for (let j = 0; j < 6; j++) { const a = j * 2.399, q = Math.sqrt((j + .5) / 6); lege(seite(8.0 + Math.cos(a) * q * .5, 22.4 + Math.sin(a) * q * .4, s), [-1, -.45, 0], 1.0, weiss(), 1.25); }
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) lege(seite(-10.2 + i * .55 - r * .3, 13.6 + r * .9 + i * .08 + z() * .3, s), [-1, .12 + .05 * r, 0], 3.4 - r * .2, weiss(), .15);
  }
};
const GLSL = W ? {
  konst: huhn.HUHN_GLSL + `const vec3 BR=vec3(.17,.108,.058),BD=vec3(.018,.012,.009),HB=vec3(.36,.28,.18),GR=vec3(.14,.12,.095),WS=vec3(.56,.52,.43);`,
  muster: `
  if(g<.5){if(un)c=mix(GR,HB,band(y,8.,.3,z)*.4);else{c=mix(BD*2.2,GR*.6,hs(vec2(z,2.)));c=mix(c,HB*.7,band(y,8.,.25,z)*.6);}}
  else if(g<1.5||g>5.5){if(un)c=mix(GR,WS,step(y,.45)*.8);else{c=mix(BR*.8,BR*1.1,hs(vec2(z,2.)));c=mix(c,BD,band(y,5.,.34,z)*.8);c=mix(c,WS,band(y-.5,1.,.07,0.)*step(abs(y-.5),.12));c=mix(c,WS*.95,smoothstep(.88,.96,kr)*.7);}}
  else if(g<2.5){float h1=hs(vec2(z,3.));c=mix(BR*(.8+.45*h1),HB*.8,step(.8,h1)*.6);c=mix(c,BD,band(y+ax*ax*.3,4.,.34,z)*.9);c=mix(c,HB,smoothstep(.82,.94,kr)*step(.45,h1)*.8);c=mix(c,HB,strich(ax,y,.045)*.5);}
  else if(g<3.5){c=mix(HB,WS,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz schwarzbraun, rostfarben quergebändert */c=mix(BD*1.3,BD*2.,hs(vec2(z,2.)));c=mix(c,BR*1.2,band(y*vL/1.9-ax*.3+z*.2,1.,.28,0.)*.9);c=mix(c,WS*.8,smoothstep(.95,.99,y)*.7);if(un)c*=.85;}
  else if(g<5.5){c=mix(BR,BD,band(y,4.,.34,z)*.8);c=mix(c,HB,strich(ax,y,.08)*.6);}
`,
  schaft: [.36, .26, .14], bauch: [.45, .36, .24], lid: [[.30, .17, .09], [.48, .31, .17]], glanz: [.55, .50, .44], hornglanz: .5,
  rund: [.40, .45, .60, .50, .85, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8], lauf: [.42, .34, .24]
} : {
  konst: huhn.HUHN_GLSL + `const vec3 SW=vec3(.0055,.0058,.010),SG=vec3(.007,.010,.022),BD=vec3(.022,.016,.014),WS=vec3(.82,.81,.77),GR=vec3(.13,.12,.12);`,
  muster: `
  if(g<.5){if(un)c=GR;else{c=mix(BD*.8,BD*1.5,hs(vec2(z,2.)));}}
  else if(g<1.5||g>5.5){/* Armschwingen: weiße Wurzelbinde, nur am offenen Flügel (angelegt wäre sie zerrissen) */if(un)c=mix(GR,WS,smoothstep(.62,.55,y));else{c=mix(BD*.7,BD*1.2,hs(vec2(z,2.)));c=mix(c,WS,smoothstep(.06,.12,y)*smoothstep(.76,.72,y)*smoothstep(.2,.5,falt));c=mix(c,GR*.6,smoothstep(.93,.99,kr)*.4);}}
  else if(g<2.5){float h1=hs(vec2(z,3.));c=mix(SW,SW*1.6,h1);c=mix(c,SG,smoothstep(.45,.95,kr)*.7*step(3.5,ar));if(ar<3.5)c=mix(c,BD,.75);if(ar>2.5&&ar<3.5)c=mix(c,WS,smoothstep(.66,.70,y)*smoothstep(.93,.89,y)*(1.-smoothstep(.2,.5,falt)));}
  else if(g<3.5){c=WS*(.9+.1*hs(vec2(z,5.)));}
  else if(g<4.5){c=mix(SW,SG*.6,hs(vec2(z,2.))*.5+.3*(1.-ax/max(.2,pr)));if(un)c*=.8;}
  else if(g<5.5){c=mix(SW*1.5,SG,.4*(1.-r));}
`,
  schaft: [.02, .02, .025], bauch: [.010, .010, .016], lid: [[.20, .012, .008], [.36, .022, .014]], glanz: [.24, .30, .46], hornglanz: .3,
  rund: [.40, .45, .65, .55, .95, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8], lauf: [.050, .040, .036]
};
/* die äußeren Leierfedern stehen auch angelegt nach außen ab, damit man den Bogen sieht */
const leier = art => { if (!W) for (const f of art.sw.federn) if (f.k >= 6) { const n = f.k - 5; f.w[0] = f.s * n * 9; f.hoch[0] -= n * .2; f.L *= 1 + n * .05; f.dach = [-f.s * n * .1, -f.s * n * .1]; f.sw *= 1.3; } return art; };
const fertig = { name: "Birkhuhn", laenge_cm: W ? 42 : 55, spannweite_cm: W ? 68 : 75, bezug_cm: BEZUG, mcm: W ? .2516 : .2154,
  ...leier(huhn({ kopffarbe: matt(kopffarbe), ruecken: matt(bindig(ruecken)), unten: matt(bindig(unten)), hose: matt(hose), steiss: matt(steiss), buerzel: matt(buerzel), lagen, saat: W ? 7 : 6,
    achse: (W ? [[-9.6, 15.8, 2.0, 2.4, 2.5], [-7.0, 16.2, 4.2, 5.2, 4.4], [-3.8, 16.6, 6.3, 7.8, 6.1], [-.2, 17.4, 7.3, 9.0, 6.9], [3.4, 19.0, 7.4, 9.2, 6.9], [6.4, 22.0, 6.3, 7.8, 5.9], [8.6, 26.0, 4.6, 5.4, 4.4], [9.8, 30.4, 3.2, 3.5, 3.2]]
      : [[-9.8, 16.0, 2.1, 2.5, 2.7], [-7.1, 16.4, 4.4, 5.2, 4.7], [-3.8, 17.0, 6.6, 7.8, 6.6], [0, 17.9, 7.6, 9.0, 7.3], [3.6, 19.8, 7.7, 9.2, 7.3], [6.8, 22.8, 6.6, 7.9, 6.3], [9.0, 26.8, 4.8, 5.6, 4.6], [10.2, 31.2, 3.3, 3.6, 3.3]])
      .map((a, i) => i > 5 ? [a[0], a[1], a[2] * .86, a[3] * .84, a[4] * .86] : i ? [a[0], a[1], a[2], a[3] * .9, a[4] * .95] : a),
    kopfmitte: W ? [11.6, 35.4] : [12.0, 36.2], kopf: W ? .86 : .90, auge: .70,
    sk: { HALS_A: [7.6, 23.8], SCHWANZ: [-9.3, 17.0] },
    schnabelform: W ? { lang: 3.0, hoch: 1.1, tief: .75, dick: .85, haken: .55 } : { lang: 3.3, hoch: 1.3, tief: .9, dick: 1.0, haken: .7 },
    horn: W ? [96, 84, 72] : [46, 42, 42], spitz: W ? [58, 50, 44] : [22, 20, 22], iris: [58, 34, 22], pupille: .6, ring: W ? [200, 176, 140] : [52, 46, 58],
    rose: W ? { farbe: [176, 62, 40], dick: .2, lang: 1.3, hoch: 1.05 } : { farbe: [204, 28, 20], dick: .85, lang: 2.3, hoch: 1.25 },
    beinfarbe: W ? [138, 120, 100] : [92, 82, 76], lauf: W ? .7 : .78, fuss: 1.02,
    befiedert: { bis: 1.04, reihen: 9, rund: 12, L: 1.7, B: .3, dick: W ? .72 : .8, hebt: .05, streu: .2 },
    bug: [8.0, 23.4], flrichtung: [-.945, -.327], flz: .64,
    schwanzform: W ? "kurz" : "leier", paare: W ? 8 : 9, schwanz: W ? 13 : 15, stufe: W ? -.16 : 0, schwanzbreit: W ? 2.0 : 2.0, faecher: W ? 40 : 76, leier: .6, schwanzrichtung: W ? [-.96, -.28] : [-.97, -.243],
    spann: (W ? 68 : 75) * 27 / BEZUG,
    gleiten: .45, gewichte: W ? { picken: 6, sichern: 2.5, rufen: .4 } : { picken: 4, sichern: 2.5, rufen: 1, balz: 1.5 },
    vh: { schlag: 8, schlagAbflug: 9.5, bremsschlag: 7.5, rufen: W ? { offen: .3, takt: .4, n: 4, kehle: .25 } : { offen: .35, takt: .5, n: 4, kehle: .7 }, schwirr: W ? 0 : 1, gang: { schritt: 8, dauer: .36, hub: 2.3, ruck: .8, max: 70 }, ...(W ? {} : { balz: { schwanz: 1.7, faecher: 1, hals: 2.4, nick: -.08, fluegel: .36, takt: .9 } }) },
    ansichten: { seite: [0, 3, [-3, 20, 0], 28, {}], links: [180, 3, [-3, 20, 0], 28, {}], schraeg: [38, 6, [-3, 20, 0], 28, { kd: -.2 }], nah: [0, 3, [6, 27, 0], 15, {}] }
  }, kleid)),
  glsl: GLSL };
/* Hennen: am Rumpf kürzere Federn, sonst zerreißen die Binden in Striche */
if (W) { const l0 = fertig.GF.laenge; fertig.GF.laenge = (p, n, A) => { const L = l0(p, n, A); return L > .9 && p[1] < 27 ? .9 + (L - .9) * .15 : L; }; }
return fertig;
};
