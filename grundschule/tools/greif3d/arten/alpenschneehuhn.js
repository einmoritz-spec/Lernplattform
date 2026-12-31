/* Alpenschneehuhn (Lagopus muta). Gemeinsames Gerüst in _huehner.js. Rundes Raufußhuhn mit weiß befiederten Läufen und Zehen, weißen Flügeln und schwarzem Schwanz.
   Kleider: "" Hahn Sommer (graubraun fein gewellt, Bauch weiß), "w" Henne Sommer (gelbbraun gebändert), "winter" und "w-winter" (schneeweiß, nur der Hahn mit schwarzem Zügel),
   "herbst" und "w-herbst" (grau gewellt mit weißen Flecken). Der Hahn trägt eine rote Rose über dem Auge */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), huhn = require("./_huehner.js");
module.exports = kleid => {
/* Umriss vom Foto abgenommen: Achse (Rumpf schlank und fast waagerecht, Hals abgesetzt), kleiner Kopf, Gelenke */
const ACHSE = [[-11.09, 11.11, 1.89, 2.33, 1.73], [-8.12, 12.39, 3.07, 3.63, 2.75], [-5.08, 13.88, 4.18, 6.98, 4.58], [-1.4, 15.39, 4.87, 8.14, 5.33], [2.29, 16.9, 5.03, 7.69, 5.21], [5.5, 18.98, 4.73, 6.12, 4.45], [8.33, 22.69, 3.8, 3.8, 3.61], [9.5, 26.67, 3.45, 3.45, 3.28]];
const FORM_A = { achse: ACHSE, kopfmitte: [9.52, 30.13], kopf: 0.71, auge: .66, bug: [5.8, 20.98], flrichtung: [-0.853, -0.522], flz: 0.65,
  sk: { HUEFTE: [-1.0, 12.79], KNIE: [1.4, 6.9, 2.6], FERSE: [-2.1, 4.3, 2.4], FUSS: [0.0, .5, 2.5], HALS_A: [5.9, 21.18], HALS_TA: [.6, .8], SCHWANZ: [-10.69, 11.41] } };
/* Gefiederfelder sind am Rumpf des Rebhuhns beschrieben: ref(u, v) Ort dort zur Lage auf der Achse, um(x, y) von dort auf diesen Rumpf */
const ALT = [[-9.5, 16.8, 2.0, 2.6], [-6.8, 16.5, 4.4, 5.6], [-3.6, 16.5, 6.6, 8.2], [0, 17.1, 7.7, 9.6], [3.7, 18.5, 7.9, 10.0], [7.0, 21.2, 7.0, 8.9], [9.2, 25.2, 5.4, 6.3], [10.2, 30.0, 3.7, 3.9], [10.9, 34.8, 2.8, 2.8]];
const stelle = (T, i) => { const a = T[Math.max(0, i - 1)], b = T[Math.min(T.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
const zwischen = (T, u) => { const i = Math.max(0, Math.min(T.length - 2, Math.floor(u))), t = Math.max(0, Math.min(1, u - i)), n0 = stelle(T, i), n1 = stelle(T, i + 1), m = k => T[i][k] + (T[i + 1][k] - T[i][k]) * t; return { c: [m(0), m(1)], n: [n0[0] + (n1[0] - n0[0]) * t, n0[1] + (n1[1] - n0[1]) * t], o: m(2), u: m(3) }; };
const ref = (u, v) => { const s = zwischen(ALT, u), r = v * (v > 0 ? s.o : s.u); return [s.c[0] + s.n[0] * r, s.c[1] + s.n[1] * r]; };
const NEU = [...ACHSE, [8.82, 29.13, 2.2, 2.2]];
const um = (x, y) => { let best = 0, d = 1e9; for (let u = 0; u <= 8; u += .05) { const s = zwischen(ALT, u), e = Math.hypot(x - s.c[0], y - s.c[1]); if (e < d) { d = e; best = u; } } const a = zwischen(ALT, best), b = zwischen(NEU, best), q = (x - a.c[0]) * a.n[0] + (y - a.c[1]) * a.n[1], r = q / (q > 0 ? a.o : a.u) * (q > 0 ? b.o : b.u); return [b.c[0] + b.n[0] * r, b.c[1] + b.n[1] * r]; };
const k = kleid || "", W = k === "w" || k.startsWith("w-"), JZ = k.endsWith("winter") ? "winter" : k.endsWith("herbst") ? "herbst" : "sommer";
const WEISS = [236, 234, 228], WEISS2 = [248, 247, 242], SCHW = [20, 18, 19];
const flach = (c, extra) => ({ c, typ: 0, randb: 0, franse: .4, breit: .34, heb: .08, kehle: 0, ...extra });
const weiss = z => flach(V.mi(WEISS, WEISS2, z), { franse: .6 });
/* Grundgefieder je Kleid: Sommerhahn dunkel graubraun fein gewellt und hell gesprenkelt, Henne gelbbraun mit schwarzbraunen Binden, Herbst hellgrau gewellt */
function braun(z, r, fein, p) {
  if (JZ === "herbst") { const c = V.mi(W ? [144, 130, 112] : [126, 122, 116], W ? [168, 154, 134] : [150, 146, 140], z); return { c, typ: z > .9 ? 3 : 2, w: z > .9 ? .6 : 3.6, mc: W ? [74, 62, 50] : [68, 64, 60], randb: z > .5 ? .14 : 0, rand: [222, 220, 212], franse: .5, breit: fein ? .28 : .4, heb: .1 }; }
  if (W) { const a = (z * 7.13) % 1; return { c: V.mi([128, 104, 76], [166, 142, 106], z), typ: a > .82 ? 3 : 2, w: a > .82 ? .95 : 1.7 + r, mc: [36, 27, 20], randb: a > .45 ? .18 : 0, rand: [232, 214, 176], franse: .35, breit: fein ? .3 : .42, heb: .14 }; }
  const a = (z * 5.31) % 1; return { c: V.mi([58, 52, 48], [84, 74, 66], z), typ: a > .86 ? 3 : 2, w: a > .86 ? .8 : 3.8, mc: a > .86 ? [24, 20, 18] : [38, 32, 30], randb: a < .22 ? .12 : 0, rand: [184, 172, 152], franse: .5, breit: fein ? .28 : .4, heb: .1 };
}
/* weiße Flecken im Herbst, in größeren Gruppen */
const fleck = (p, schwelle) => JZ === "herbst" && rausch(p[0] * .55 + 3, p[1] * .55, p[2] * .55 + 7) > schwelle;
function kopffarbe({ x, y, z, r, q }) {
  const zuegel = !W && x > -1.8 && x < 2.6 && Math.abs(y + .05 - .1 * x + .25 * Math.max(0, -x - .6)) < (x > 0 ? .48 : .48 - .12 * -x);
  if (JZ === "winter") return zuegel ? flach(SCHW, { franse: .2, breit: .28 }) : weiss(z);
  if (zuegel) return flach(JZ === "herbst" ? [40, 36, 34] : SCHW, { franse: .2, breit: .28 });
  const c = braun(z, r, true);
  if (JZ === "herbst" && (y < -1.3 && x > -1.2 || z > .8)) return weiss(z);
  if (y < -1.1 && x > -.6 && z > (W ? .5 : .55)) return flach([222, 214, 198], { franse: .6, breit: .24 });
  return { ...c, franse: .6, breit: .25, heb: .1, randb: 0, w: c.typ === 3 ? .5 : 2.2, kehle: 0 };
}
const ruecken = ({ p, z, r }) => JZ === "winter" || fleck(p, .74) ? weiss(z) : braun(z, r, false);
function unten({ p, u, v, z, r }) {
  if (JZ === "winter") return { ...weiss(z), kehle: auf(5.6, 6.8, u) };
  const q = ref(u, v), x = q[0] + (r - .5) * 1.4, y = q[1] + (r - .5) * 1.4, bauch = x < -4 ? v < -.15 : y < (W ? 10.2 : JZ === "herbst" ? 15.5 : 14.2) - .12 * x && u < 5.6;
  if (bauch && !(W && JZ === "sommer" && z > .5)) return weiss(z);
  if (bauch) return flach(V.mi([214, 196, 160], WEISS, z), { typ: 2, w: 1.5, mc: [96, 76, 56], franse: .6 });
  if (fleck(p, .67)) return weiss(z);
  const c = braun(z, r, u > 5.5); if (W && JZ === "sommer") c.c = V.mi(c.c, [186, 164, 128], .3);
  return { ...c, kehle: auf(5.6, 6.8, u) };
}
const hose = ({ z }) => flach(V.mi(WEISS, [224, 221, 212], z), { franse: 1, breit: .24, heb: .2 });
const steiss = ({ z }) => weiss(z);
/* lange Oberschwanzdecken reichen weit über den schwarzen Schwanz */
const buerzel = ({ z }) => JZ === "winter" || JZ === "herbst" && z > .6 ? weiss(z) : { ...braun(z, .5, false), randb: 0 };
/* Gefieder der Flügeldecken und Schirmfedern, linear: im Sommer und Herbst braun wie der Rücken, Schwingen immer weiß */
const DECK = JZ === "winter" ? null : JZ === "herbst" ? (W ? "vec3(.30,.245,.18),vec3(.072,.052,.035)" : "vec3(.235,.22,.20),vec3(.060,.053,.047)") : W ? "vec3(.27,.185,.095),vec3(.018,.012,.008)" : "vec3(.070,.055,.044),vec3(.020,.017,.016)";
const decke = DECK ? `vec3 A=vec3(0),B=vec3(0);{vec3 T[2]=vec3[2](${DECK});A=T[0];B=T[1];}
    vec3 br=mix(A*(.8+.4*hs(vec2(z,3.))),B,${W && JZ === "sommer" ? "band(y-ax*ax*.6,3.5,.45,z)" : "welle(x,y,7.,z)*.75"});br=mix(br,vec3(.66,.60,.48),smoothstep(.86,.97,kr)*step(.5,hs(vec2(z,9.)))*.7);` : "";
const GLSL = {
  konst: huhn.HUHN_GLSL + `const vec3 WS=vec3(.80,.79,.75),WU=vec3(.66,.66,.64),SW=vec3(.010,.009,.010);`,
  muster: `
  ${decke}
  if(g<.5){c=un?WU:WS;if(!un)c=mix(c,vec3(.10,.085,.07),(1.-smoothstep(.006,.02,ax))*smoothstep(.95,.6,y)*.6);}
  else if(g<1.5||g>5.5){c=un?WU:WS;${DECK ? "if(!un&&g>5.5)c=br;" : ""}}
  else if(g<2.5){c=WS;${DECK ? "if(ar>4.5)c=br;" : ""}}
  else if(g<3.5){c=WU;}
  else if(g<4.5){/* Schwanz schwarz mit weißer Spitze, das mittlere Paar wie die Oberschwanzdecken */
    if(i<.5){c=WS;${DECK ? "c=br;" : ""}}else{c=mix(SW,SW*2.2,hs(vec2(z,2.)));c=mix(c,WU*.8,smoothstep(.94,.97,y));}}
  else if(g<5.5){c=WS;${DECK ? "c=br;" : ""}}
`,
  schaft: [.55, .53, .48], bauch: [.75, .74, .70], lid: JZ === "winter" || W ? [[.10, .07, .055], [.20, .15, .11]] : [[.08, .05, .04], [.16, .10, .07]], glanz: [.45, .45, .45], hornglanz: .35,
  rund: [.40, .45, .55, .50, .85, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8], lauf: [.78, .76, .70]
};
const art = huhn({ ...FORM_A, vh: { nick: -.2, flug: { kopf: [1.6, -4.2, -.1] } }, kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 13, 
    rose: W ? (JZ === "winter" ? undefined : { farbe: [176, 62, 40], dick: .16, lang: .9, hoch: .9 }) : { farbe: [206, 34, 22], dick: JZ === "sommer" ? .55 : .3, lang: 1.6, hoch: 1.05 },
    schwanzform: "kurz", schwanz: 12.54, faecher: 50, schwanzbreit: 2.3, schwanzrichtung: [-0.863, -0.505], buerzellang: 4.6,
    schnabelform: { lang: 3.1, hoch: 1.15, tief: .85, dick: .95, haken: .5 },
    horn: [48, 44, 42], spitz: [24, 22, 22], iris: [60, 34, 22], ring: W ? [120, 96, 72] : [88, 66, 52],
    befiedert: { bis: 1, reihen: 9, rund: 14, L: 1.7, B: .36, dick: .42 }, zehenfedern: 1, beinfarbe: [226, 221, 208], kralle: [52, 46, 42], lauf: .8,
    spann: 57 * 27 / 40,
    gewichte: { picken: 6, sichern: 2.5, rufen: W ? .5 : 1.2 } }, kleid);
/* bei kurzem Schnabel ragt die Zunge des Gerüsts aus der Spitze: alles am Unterkiefer dahinter klemmen */
const spitzeX = art.app.box[0][1] - .9, s0 = art.schnabel;
art.schnabel = (f, n) => { const M = s0(f, n); M.P.forEach((p, i) => { if (M.K[i] === 7 && p[0] > spitzeX) p[0] = spitzeX; }); return M; };
return { name: "Alpenschneehuhn" + { "": "", w: ", Weibchen", winter: ", Winterkleid", "w-winter": ", Weibchen im Winterkleid", herbst: ", Herbstkleid", "w-herbst": ", Weibchen im Herbstkleid" }[k],
  laenge_cm: W ? 34 : 35, spannweite_cm: 57, bezug_cm: 40, mcm: 0.2903,
  ...art,
  glsl: GLSL };
};
