/* Auerhuhn, Hahn und Henne ("w"). Gemeinsames Gerüst in _huehner.js. Hahn: mächtig, schiefergrau bis schwarz, blaugrün glänzender Brustschild, dunkelbraune Flügel,
   weißer Fleck am Flügelbug, rote Rose, struppiger Kehlbart, elfenbeinfarbener Hakenschnabel, befiederte Läufe, langer runder Schwanz, Balz mit steilem Rad.
   Henne: rostbraun dunkel gebändert, ungebänderte rostorange Brust, rostroter gebänderter Schwanz */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), huhn = require("./_huehner.js");
module.exports = kleid => {
const W = kleid === "w", BEZUG = W ? 66 : 90;
/* Hennen stumpfer und dunkler: Federfarben zum Grau ziehen */
const matt = f => !W ? f : (...a) => { const o = f(...a), T = c => { const g = .3 * c[0] + .6 * c[1] + .1 * c[2]; return c.map(x => (x + (g - x) * .22) * .84); }; return { ...o, c: T(o.c), ...(o.mc ? { mc: T(o.mc) } : {}), ...(o.rand ? { rand: T(o.rand) } : {}) }; };
/* Querbänderung der Hennen nach dem Ort der Feder (Ruhelage), so laufen klare Binden um den Körper */
const bindig = f => !W ? f : a => { const o = f(a); if (o.typ !== 2) return o; const q = a.p, ph = (q[1] + .28 * q[0] + .2 * Math.sin(q[0] * 1.9 + Math.abs(q[2])) + (a.r - .5) * .12) / (a.u > 6 ? 1.0 : 1.6), dunkel = ph - Math.floor(ph) < .42; return { ...o, c: dunkel ? V.mi(o.mc, o.c, .2) : V.mi(o.c, HELL, .15), typ: 0, randb: 0, franse: .3 }; };
/* ---------- Hahn ---------- */
const SCHIEF = [50, 54, 62], SCHIEF_H = [72, 76, 84], NACHT = [22, 23, 28], BRAUN = [72, 48, 36], GRUEN = [8, 44, 46], BLAUGL = [18, 84, 92], WEISS = [226, 224, 216];
/* ---------- Henne ---------- */
const ROST = [132, 52, 24], ORANGE = [164, 74, 32], BRAUNH = [128, 92, 62], HELL = [224, 208, 178], DUNKEL = [22, 14, 10];
function kopffarbe({ x, y, z, r }) {
  if (W) { const scheitel = y > .9 + (r - .5) * 1.2;
    return { c: scheitel ? V.mi([120, 88, 60], [96, 70, 50], z) : V.mi([168, 130, 90], [146, 110, 76], z), typ: 2, w: 2.2, mc: DUNKEL, franse: .7, breit: .25, heb: .14, kehle: auf(-1.2, -2.4, y) }; }
  const kehl = auf(-.9, -2.2, y);
  return { c: V.mi(V.mi(SCHIEF, [34, 36, 42], z * .7), NACHT, Math.max(kehl, auf(-.3, 1.2, y) * .45)), typ: kehl > .5 || y > .6 ? 0 : 2, w: 2.6, mc: SCHIEF_H, franse: .8, breit: .24, heb: .16 + .2 * kehl, randb: 0, kehle: kehl };
}
const ruecken = W ? ({ u, z, r }) => ({ c: V.mi(BRAUNH, u > 5.5 ? [160, 112, 74] : [98, 68, 46], z * .8), typ: 2, w: u > 6 ? 1.7 : 1.2 + r * .3, mc: DUNKEL, randb: z > .72 ? .16 : 0, rand: HELL, franse: .45, breit: u > 6 ? .34 : .48, heb: .12 })
  : ({ u, z, r }) => {
    if (u > 5.2 + (r - .5)) return { c: V.mi(SCHIEF, [60, 66, 76], z), typ: 2, w: 3, mc: [30, 32, 38], franse: .65, breit: .28, heb: .1 };
    if (u < 2.4 + (r - .5)) return { c: V.mi([38, 38, 44], [52, 52, 58], z), typ: 2, w: 3.2, mc: [76, 76, 80], franse: .7, breit: .3, heb: .1 };
    return { c: V.mi([58, 46, 40], [46, 42, 44], z), typ: 2, w: 3, mc: [84, 70, 60], franse: .5, breit: .4, heb: .1 };
  };
function unten({ p, u, v, z, r }) {
  const x = p[0] + (r - .5) * 1.4, y = p[1] + (r - .5) * 1.3;
  if (W) {
    if (u > 4.4 + (r - .5) * .8 && u < 6.6 + (r - .5) && x > 7) return { c: V.mi(ORANGE, ROST, z), typ: 0, randb: z > .8 ? .12 : 0, rand: HELL, franse: .6, breit: .36, heb: .1, kehle: auf(5.8, 6.8, u) };
    if (u >= 6.2) return { c: V.mi([164, 116, 76], [180, 134, 90], z), typ: 2, w: 2.2, mc: DUNKEL, franse: .7, breit: .27, heb: .12, kehle: auf(5.6, 6.8, u) };
    if (v < -.55 || y < 13) return { c: V.mi(HELL, [224, 210, 186], z), typ: 2, w: 1.2, mc: [56, 36, 24], randb: 0, rand: [232, 224, 206], franse: .45, breit: .46, heb: .12 };
    return { c: V.mi([158, 106, 66], [200, 162, 122], z), typ: 2, w: 1.3, mc: DUNKEL, randb: .08, rand: [222, 210, 188], franse: .35, breit: .48, heb: .12 };
  }
  /* grün glänzender Brustschild, darunter schwarz mit wenigen weißen Spitzen, Hals schiefergrau */
  if (x > 9.5 && y > 17.6 && u < 6.7 + (r - .5) * .6) return { c: V.mi(GRUEN, [6, 32, 40], z), typ: 0, randb: .26, rand: V.mi(BLAUGL, [20, 70, 62], z), franse: .35, breit: .4, heb: .08, kehle: auf(5.8, 7, u) };
  if (u > 5.2) return { c: V.mi(SCHIEF, [62, 68, 80], z), typ: 2, w: 3, mc: [28, 32, 40], franse: .7, breit: .27, heb: .1, kehle: auf(5.6, 6.8, u) };
  const fleck = v < -.35 && x < 7 && z > .9;
  return { c: V.mi(NACHT, [32, 32, 38], z), typ: fleck ? 3 : 0, w: .7, mc: WEISS, franse: .7, breit: .4, heb: .12 };
}
const hose = W ? ({ z }) => ({ c: V.mi(HELL, BRAUNH, z), typ: 2, w: 1.5, mc: DUNKEL, franse: 1, breit: .24, heb: .2 }) : ({ z }) => ({ c: V.mi([34, 30, 30], z > .9 ? [190, 186, 180] : [62, 56, 52], z), franse: 1, breit: .22, heb: .24, typ: 0 });
const steiss = W ? ({ z }) => ({ c: V.mi(HELL, [176, 128, 84], z), typ: 2, w: 1.4, mc: DUNKEL, randb: .2, rand: [232, 224, 208], franse: .7, breit: .36, heb: .08 }) : ({ z }) => ({ c: V.mi([20, 20, 26], [30, 30, 36], z), typ: z > .72 ? 3 : 0, w: .5, mc: WEISS, franse: .8, breit: .32, heb: .08 });
const buerzel = W ? ({ z }) => ({ c: V.mi([150, 92, 52], [120, 80, 52], z), typ: 2, w: 1.8, mc: DUNKEL, randb: .12, rand: HELL, franse: .5, breit: .38, heb: .08 }) : ({ z }) => ({ c: V.mi([34, 34, 42], [50, 50, 58], z), typ: 2, w: 3, mc: [80, 80, 86], franse: .7, breit: .3, heb: .08 });
/* weißer Fleck am Flügelbug: kleine Federn über dem angelegten Flügel */
const lagen = W ? undefined : ({ lege, seite, z }) => { for (const s of [1, -1]) for (let j = 0; j < 9; j++) { const a = j * 2.399, q = Math.sqrt((j + .5) / 9); lege(seite(9.4 + Math.cos(a) * q * .85, 23.2 + Math.sin(a) * q * .65, s), [-1, -.45, 0], 1.3, { c: V.mi(WEISS, [246, 244, 238], z()), typ: 0, randb: 0, franse: .4, breit: .4, heb: .08 }, 1.3); } };
const GLSL = W ? {
  konst: huhn.HUHN_GLSL + `const vec3 BR=vec3(.14,.082,.042),BD=vec3(.022,.014,.010),HB=vec3(.36,.27,.17),RO=vec3(.25,.085,.022),SD=vec3(.25,.19,.13);`,
  muster: `
  if(g<.5){if(un)c=mix(SD,HB,band(y,8.,.3,z)*.6);else{c=mix(BD*1.8,BR*.7,hs(vec2(z,2.)));c=mix(c,HB*.8,band(y,8.,.3,z)*.7);}}
  else if(g<1.5||g>5.5){if(un)c=mix(SD*.8,HB,band(y,6.,.3,z)*.5);else{c=mix(BR,BR*1.4,hs(vec2(z,2.)));c=mix(c,BD,band(y,4.,.34,z)*.85);c=mix(c,HB,welle(x,y,9.,z)*.25);c=mix(c,HB*1.1,smoothstep(.82,.94,kr)*.8);}}
  else if(g<2.5){float h1=hs(vec2(z,3.));c=mix(BR*(.75+.6*h1),BD,band(y+ax*ax*.3,3.5,.34,z)*.92);c=mix(c,HB*1.15,smoothstep(.78,.92,kr)*step(.3,h1));c=mix(c,HB,strich(ax,y,.05)*.6);}
  else if(g<3.5){c=mix(SD,HB,hs(vec2(z,5.))*.6);}
  else if(g<4.5){/* Schwanz rostrot mit schwarzen Binden, heller Spitzensaum */c=mix(RO,RO*1.35,hs(vec2(z,2.)));c=mix(c,BD,band(y*vL/2.3-ax*.35+z*.2,1.,.34,0.)*.9);c=mix(c,HB*1.1,smoothstep(.93,.985,y));if(un)c*=.8;}
  else if(g<5.5){c=mix(BR,BD,band(y,4.,.34,z)*.8);c=mix(c,HB,strich(ax,y,.08)*.7);}
`,
  schaft: [.36, .24, .12], bauch: [.45, .34, .22], lid: [[.30, .14, .07], [.45, .26, .13]], glanz: [.55, .50, .44], hornglanz: .5,
  rund: [.40, .45, .60, .50, .85, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8], lauf: [.22, .165, .11]
} : {
  konst: huhn.HUHN_GLSL + `const vec3 BR=vec3(.070,.036,.020),BD=vec3(.020,.012,.010),SG=vec3(.040,.042,.052),SW=vec3(.008,.009,.012),GR=vec3(.20,.19,.18),WS=vec3(.75,.74,.70);`,
  muster: `
  if(g<.5){if(un)c=GR*.7;else{c=mix(BD*1.3,BR*.6,hs(vec2(z,2.)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GR*.6,WS*.8,step(y,.35)*.6);else{c=mix(BR*.75,BR*1.1,hs(vec2(z,2.)));c=mix(c,BD,welle(x,y,7.,z)*.35);c=mix(c,GR,smoothstep(.93,.99,kr)*.5);}}
  else if(g<2.5){/* Schultern und Decken dunkelbraun, fein gewellt */float h1=hs(vec2(z,3.));c=mix(BR*(.8+.45*h1),BD,welle(x,y,8.,z)*.4);c=mix(c,SG,step(.82,h1)*.5);}
  else if(g<3.5){c=mix(GR*.55,GR*.8,hs(vec2(z,5.)));if(ar<.5)c=mix(c,WS*.75,.8);}
  else if(g<4.5){/* Schwanz schwarz, unregelmäßige weiße Tupfen als lockeres Band */c=mix(SW,SG*.6,hs(vec2(z,2.)));float t=smoothstep(.07,.03,abs(y-.66-.05*sin(z*37.)-ax*.04))*step(.35,hs(vec2(z,9.)))*smoothstep(.75,.45,ax/max(.2,pr));c=mix(c,WS,t*.9);c=mix(c,SG*1.6,welle(x,y,13.,z)*step(y,.5)*.25);}
  else if(g<5.5){c=mix(BD*1.5,BR,.6*(1.-r));}
`,
  schaft: [.06, .05, .045], bauch: [.020, .020, .026], lid: [[.20, .012, .008], [.36, .022, .014]], glanz: [.40, .52, .66], hornglanz: .7,
  rund: [.40, .45, .65, .55, .95, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8], lauf: [.075, .062, .052]
};
const S = W ? { achse: [[-11.5, 15.4, 2.1, 2.5, 2.6], [-8.6, 16.0, 4.2, 5.0, 4.5], [-5.0, 16.8, 6.4, 7.4, 6.3], [-.6, 17.8, 7.5, 8.6, 7.4], [3.8, 19.4, 7.6, 8.8, 7.4], [7.8, 22.0, 6.6, 7.6, 6.4], [11.0, 25.6, 4.6, 5.4, 4.6], [13.4, 30.0, 3.1, 3.4, 3.1]], kopfmitte: [17.0, 35.0] }
  : { achse: [[-12.5, 14.8, 2.2, 2.8, 3.0], [-9.5, 15.8, 4.4, 5.2, 4.9], [-5.6, 17.0, 6.6, 7.6, 6.8], [-1.0, 18.4, 7.8, 9.0, 7.8], [4.0, 20.2, 8.0, 9.2, 7.8], [8.6, 22.8, 7.0, 8.0, 6.8], [12.6, 26.8, 4.9, 5.8, 4.9], [15.8, 31.4, 3.4, 3.7, 3.4]], kopfmitte: [19.8, 36.0] };
if (W) S.achse = S.achse.map((a, i) => i > 5 ? [a[0], a[1], a[2] * .86, a[3] * .84, a[4] * .86] : i ? [a[0], a[1], a[2], a[3] * .9, a[4] * .95] : a);
const fertig = { name: "Auerhuhn", laenge_cm: W ? 63 : 86, spannweite_cm: W ? 90 : 112, bezug_cm: BEZUG, mcm: W ? .1583 : .1064,
  ...huhn({ kopffarbe: matt(kopffarbe), ruecken: matt(bindig(ruecken)), unten: (a) => { const o = bindig(unten)(a); return W && a.u > 4 && a.u < 6.8 && unten(a).typ === 0 ? o : matt(() => o)(); }, hose: matt(hose), steiss: matt(steiss), buerzel: matt(buerzel), lagen, saat: W ? 5 : 4, ...S,
    kopf: W ? .84 : .94, auge: .66, kopfbreit: 1.02,
    sk: { HUEFTE: [0, 14.6], KNIE: [2.5, 11.6, 3.1], FERSE: [-1.0, 6.4, 3.0], FUSS: [1.2, .5, 3.1], HALS_A: W ? [9.4, 23.6] : [10.6, 24.6], HALS_TA: [.6, .8], HALS_TH: [.45, .893], SCHWANZ: [W ? -11.0 : -12.0, W ? 15.8 : 15.4] },
    schenkel: [3.2, 1.3],
    schnabelform: W ? { lang: 3.7, hoch: 1.3, tief: .9, dick: 1.0, first: 1.6, haken: .8 } : { lang: 4.9, hoch: 2.15, tief: 1.45, dick: 1.45, first: 1.9, haken: 1.15, kinn: 1.8 },
    horn: W ? [128, 116, 98] : [222, 212, 180], spitz: W ? [84, 74, 62] : [176, 162, 128],
    iris: [72, 44, 26], pupille: .55, ring: W ? [190, 164, 128] : [40, 30, 30],
    rose: W ? undefined : { farbe: [196, 34, 24], dick: .55, lang: 1.9, hoch: 1.15 },
    bart: W ? undefined : { L: 3.6, n: 90, farbe: ({ z }) => ({ c: V.mi([16, 17, 22], [44, 48, 56], z), typ: 0, franse: .9, breit: .22, heb: .5, randb: 0, kehle: 1 }) },
    beinfarbe: W ? [140, 120, 98] : [108, 96, 86], lauf: W ? .8 : .95, fuss: W ? 1.1 : 1.22,
    befiedert: { bis: 1.06, reihen: 11, rund: 14, L: 1.9, B: .3, dick: W ? .84 : .9, hebt: .05, streu: .2 },
    bug: [W ? 9.2 : 10.4, W ? 23.6 : 24.4], flrichtung: [-.94, -.34], flz: .68, flhoch: .68,
    schwanzform: "faecher", paare: 9, schwanz: W ? 14.5 : 18.5, schwanzbreit: W ? 2.3 : 2.8, faecher: W ? 60 : 90, stufe: .08, schwanzrichtung: W ? [-.93, -.37] : [-.86, -.51], buerzellang: 4.4,
    spann: (W ? 90 : 112) * 27 / BEZUG,
    gleiten: .45, gewichte: W ? { picken: 6, sichern: 2.5, rufen: .4 } : { picken: 4, sichern: 2.5, rufen: .6, balz: 1.5 },
    vh: { schlag: 6.5, schlagAbflug: 8, bremsschlag: 6.5, rufen: W ? { offen: .3, takt: .4, n: 4, kehle: .25 } : { offen: .5, takt: .3, n: 5, kehle: .5 }, schwirr: 0, gang: { schritt: 9, dauer: .44, hub: 2.6, ruck: .7, max: 80 }, ...(W ? {} : { balz: { schwanz: 2.2, faecher: 1, hals: 3, nick: .35, fluegel: .3, takt: .8 } }) },
    ansichten: { seite: [0, 3, [-1, 19, 0], 29, {}], links: [180, 3, [-1, 19, 0], 29, {}], schraeg: [38, 6, [-2, 19, 0], 29, { kd: -.2 }], nah: [0, 3, [10, 28, 0], 15, {}] }
  }, kleid),
  glsl: GLSL };
/* Hennen: am Rumpf kürzere Federn, sonst zerreißen die Binden in Striche */
if (W) { const l0 = fertig.GF.laenge; fertig.GF.laenge = (p, n, A) => { const L = l0(p, n, A); return L > .9 && p[1] < 27 ? .9 + (L - .9) * .15 : L; }; }
return fertig;
};
