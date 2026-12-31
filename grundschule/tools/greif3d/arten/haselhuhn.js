/* Haselhuhn, Hahn. Gemeinsames Gerüst in _huehner.js. Kleines Waldhuhn mit Federschopf: schwarze Kehle weiß gerahmt, weißer Fleck am Zügel und Streif hinter dem Auge die Halsseite hinab,
   roter Augenwulst, Unterseite weiß mit dunklen Schuppen, rostrote Flanken, weißer Schulterstreif, grauer Bürzel und Schwanz mit schwarzer Endbinde */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), huhn = require("./_huehner.js");
module.exports = kleid => {
/* Umriss vom Foto abgenommen: Achse (Rumpf schlank und fast waagerecht, Hals abgesetzt), kleiner Kopf, Gelenke */
const ACHSE = [[-10.18, 11.36, 2.0, 2.4, 1.8], [-7.08, 11.84, 3.94, 4.67, 3.53], [-3.02, 12.75, 5.38, 7.07, 5.11], [1.52, 14.52, 6.3, 7.23, 5.54], [5.51, 17.03, 6.44, 6.79, 5.42], [8.84, 20.63, 5.25, 5.99, 4.61], [11.42, 24.37, 3.52, 4.52, 3.82], [13.66, 28.03, 2.6, 2.6, 2.4699999999999998]];
const FORM_A = { achse: ACHSE, kopfmitte: [14.41, 29.75], kopf: 0.73, auge: .66, bug: [9.14, 22.63], flrichtung: [-0.853, -0.522], flz: 0.746,
  sk: { HUEFTE: [0.5, 11.92], KNIE: [2.9, 7.7, 2.6], FERSE: [-0.6000000000000001, 4.3, 2.4], FUSS: [1.5, .5, 2.5], HALS_A: [9.24, 22.83], HALS_TA: [.6, .8], SCHWANZ: [-9.78, 11.66] } };
/* Gefiederfelder sind am Rumpf des Rebhuhns beschrieben: ref(u, v) Ort dort zur Lage auf der Achse, um(x, y) von dort auf diesen Rumpf */
const ALT = [[-9.5, 16.8, 2.0, 2.6], [-6.8, 16.5, 4.4, 5.6], [-3.6, 16.5, 6.6, 8.2], [0, 17.1, 7.7, 9.6], [3.7, 18.5, 7.9, 10.0], [7.0, 21.2, 7.0, 8.9], [9.2, 25.2, 5.4, 6.3], [10.2, 30.0, 3.7, 3.9], [10.9, 34.8, 2.8, 2.8]];
const stelle = (T, i) => { const a = T[Math.max(0, i - 1)], b = T[Math.min(T.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
const zwischen = (T, u) => { const i = Math.max(0, Math.min(T.length - 2, Math.floor(u))), t = Math.max(0, Math.min(1, u - i)), n0 = stelle(T, i), n1 = stelle(T, i + 1), m = k => T[i][k] + (T[i + 1][k] - T[i][k]) * t; return { c: [m(0), m(1)], n: [n0[0] + (n1[0] - n0[0]) * t, n0[1] + (n1[1] - n0[1]) * t], o: m(2), u: m(3) }; };
const ref = (u, v) => { const s = zwischen(ALT, u), r = v * (v > 0 ? s.o : s.u); return [s.c[0] + s.n[0] * r, s.c[1] + s.n[1] * r]; };
const NEU = [...ACHSE, [13.71, 28.75, 2.2, 2.2]];
const um = (x, y) => { let best = 0, d = 1e9; for (let u = 0; u <= 8; u += .05) { const s = zwischen(ALT, u), e = Math.hypot(x - s.c[0], y - s.c[1]); if (e < d) { d = e; best = u; } } const a = zwischen(ALT, best), b = zwischen(NEU, best), q = (x - a.c[0]) * a.n[0] + (y - a.c[1]) * a.n[1], r = q / (q > 0 ? a.o : a.u) * (q > 0 ? b.o : b.u); return [b.c[0] + b.n[0] * r, b.c[1] + b.n[1] * r]; };
const GRAU = [132, 133, 134], GRAU_D = [88, 84, 80], BRAUN = [110, 96, 82], BRAUN_D = [58, 44, 34], ROST = [160, 82, 38], WEISS = [206, 202, 192], SCHW = [22, 19, 19];
const flach = (c, extra) => ({ c, typ: 0, randb: 0, franse: .35, breit: .3, heb: .08, kehle: 0, ...extra });
/* Abstand zu einem Linienzug im Kopfmaß, x, y vom Auge aus */
const zug = (P, x, y) => { let d = 1e9; for (let i = 1; i < P.length; i++) { const [ax, ay] = P[i - 1], bx = P[i][0] - ax, by = P[i][1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by))); d = Math.min(d, Math.hypot(x - ax - t * bx, y - ay - t * by)); } return d; };
/* schwarze Kehle: unter Schnabel und Auge; der weiße Rahmen läuft außen herum */
const RAND = [[1.0, -.85], [-.2, -1.25], [-.8, -2.2], [-.5, -3.3], [.6, -3.9], [2.0, -3.9], [4, -3.3]];
const imKehlfleck = (x, y) => y < -.75 - .33 * Math.min(0, -(1.0 - x)) && y > -3.6 + .2 * Math.max(0, -x) && x > -.55 + .25 * Math.max(0, -y - 2.3);
function kopffarbe({ x, y, z, r }) {
  if (imKehlfleck(x, y) && zug(RAND, x, y) > .28) return flach(V.mi(SCHW, [34, 28, 26], z), { franse: .2 });
  if (zug(RAND, x, y) < .4 + (r - .5) * .12) return flach(WEISS);
  if (Math.hypot(x - 1.5, (y + .15) * 1.3) < .55) return flach(WEISS, { breit: .26 }); /* Zügelfleck */
  if (zug([[-1.0, -.5], [-2.0, -1.2], [-2.9, -2.6], [-3.3, -4.2]], x, y) < .3 + (r - .5) * .16) return flach(V.mi(WEISS, [206, 198, 184], z));
  if (y > .65 + (r - .5) * .4) return flach(V.mi([74, 56, 42], [56, 42, 32], z), { typ: 1, w: .35, mc: [108, 90, 72], franse: .6, breit: .24 });
  if (y > -2.2 && x < -.6) return flach(V.mi([122, 108, 92], [100, 88, 76], z), { typ: 2, w: 2.5, mc: [66, 54, 44], franse: .6, breit: .26 });
  return flach(V.mi([130, 116, 100], [104, 90, 76], z), { typ: 2, w: 3, mc: [62, 50, 40], franse: .6, breit: .26 });
}
const ruecken = ({ u, z, r }) => {
  if (u > 6.0 + (r - .5)) return { c: V.mi([126, 122, 116], [108, 102, 96], z), typ: 2, w: 2.6, mc: [70, 58, 48], franse: .5, breit: .3, heb: .1, randb: 0 };
  if (u < 3.0 + (r - .5) * 1.2) return { c: V.mi(GRAU, [146, 144, 140], z), typ: 2, w: 3, mc: [104, 100, 96], franse: .6, breit: .34, heb: .08, randb: 0 };
  return { c: V.mi(BRAUN, [126, 112, 96], z), typ: z > .82 ? 3 : 2, w: z > .82 ? .8 : 2.4 + r, mc: z > .82 ? [40, 30, 26] : BRAUN_D, randb: .1, rand: [160, 148, 128], franse: .4, breit: .38, heb: .12 };
};
/* geschuppt: jede Feder weiß mit großem dunklem Spitzenfleck und weißem Saum */
const schuppe = (grund, fleck, w, breit = .46) => ({ c: grund, typ: 3, w, mc: fleck, randb: .2, rand: WEISS, franse: .2, breit, heb: .16 });
function unten({ p, u, v, z, r }) {
  const q = ref(u, v), x = q[0] + (r - .5), y = q[1] + (r - .5);
  if (y < 10.2 || (x < -7 && v < -.1)) return { c: V.mi([196, 188, 172], WEISS, z), typ: z > .7 ? 3 : 0, w: .5, mc: [110, 88, 70], franse: .8, breit: .34, heb: .12, randb: 0 };
  if (y < 12.6 && x < 5) return schuppe(V.mi(WEISS, [210, 202, 188], z), [92, 74, 60], .55);
  if (u > 6.0) return schuppe(V.mi([200, 190, 174], [176, 164, 146], z), [46, 36, 30], .8, .38);
  return { ...schuppe(V.mi(WEISS, [212, 206, 196], z), V.mi([30, 24, 22], [68, 46, 34], z * z), .85), kehle: auf(5.6, 6.8, u) };
}
const hose = ({ z }) => ({ c: V.mi([196, 186, 168], [164, 148, 128], z), franse: 1, breit: .24, heb: .2, typ: 0 });
const steiss = ({ z }) => ({ c: V.mi([186, 176, 160], WEISS, z), typ: z > .45 ? 3 : 0, w: .7, mc: z > .8 ? ROST : [70, 56, 46], franse: .6, breit: .34, heb: .08, randb: .2, rand: WEISS });
const buerzel = ({ z }) => ({ c: V.mi(GRAU, [150, 147, 142], z), typ: 2, w: 2.6, mc: [96, 92, 88], franse: .55, breit: .34, heb: .08, randb: 0 });
/* Flanken: rostrote Federn mit dunkler Binde und breitem weißem Saum */
function lagen({ lege, seite, z }) {
  for (const s of [1, -1]) for (let r = 0; r < 7; r++) for (let i = 0; i < 13; i++) {
    const y = 12.2 + r * 1.15 + (i % 2) * .5, x = -5.2 + i * .95 + (y - 15) * .3 + (z() - .5) * .5; if (x > 6.4 || y > 19.5 - Math.max(0, -x) * .3 || y < 12.6 + .15 * x) continue;
    const a = z(), rost = a > .12;
    const a2 = um(x, y), b2 = um(x - 1, y - .36); lege(seite(a2[0], a2[1], s), [b2[0] - a2[0], b2[1] - a2[1], 0], 2.7, { c: rost ? V.mi(ROST, [138, 66, 32], z()) : [110, 88, 70], typ: rost ? 0 : 3, w: .8, mc: [36, 28, 24], franse: .2, breit: .42, heb: .18, randb: .3, rand: WEISS });
  }
}
const GLSL = {
  konst: huhn.HUHN_GLSL + `const vec3 BR=vec3(.135,.106,.080),BD=vec3(.046,.030,.020),HB=vec3(.46,.40,.31),GR=vec3(.21,.20,.19),GD=vec3(.085,.078,.072),SW=vec3(.012,.010,.010),WS=vec3(.74,.71,.64),RO=vec3(.30,.085,.022);`,
  muster: `
  if(g<.5){if(un)c=mix(GR,HB*.7,band(y,7.,.3,z)*.4);else{c=mix(BD*1.7,BR*.9,hs(vec2(z,2.)));c=mix(c,HB*.9,band(y,6.,.3,z)*.75*smoothstep(.95,.8,y));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GR,HB*.7,band(y,6.,.3,z)*.4);else{c=mix(BD*1.8,BR,welle(x,y,8.,z)*.7+.15);c=mix(c,HB*.8,band(y,3.,.16,z)*.7);}}
  else if(g<2.5){float h1=hs(vec2(z,3.));c=mix(BR*(.8+.6*h1),GD,welle(x,y,8.,z)*.55);
    c=mix(c,SW,smoothstep(.45,.6,y)*smoothstep(.85,.72,y)*smoothstep(.45,.2,ax/max(.2,pr))*step(.45,hs(vec2(z,7.)))*.85);
    c=mix(c,HB,strich(ax,y,.07)*.7);
    /* weißer Schulterstreif: die unteren Schulterfedern mit großer weißer Spitze außen */
    if(ar>4.5&&ar<5.5){c=mix(c,GR*.9,.35*step(i,1.5));if(i>2.5)c=mix(c,WS,smoothstep(.25,.4,y)*smoothstep(.42,.28,ax/max(.2,pr)));}
    else if(ar>1.5&&ar<3.5)c=mix(c,WS*.9,smoothstep(.80,.90,y)*step(.78,hs(vec2(z,9.))));
    if(ar>.5&&ar<2.5)c=mix(c,RO*.7,.25*step(.6,hs(vec2(z,11.))));}
  else if(g<3.5){c=mix(GR,HB*.85,hs(vec2(z,5.))*.5);c=mix(c,GD,band(y,3.,.3,z));}
  else if(g<4.5){/* Schwanz grau, breite schwarze Binde vor heller Spitze; das mittlere Paar braungrau gebändert */
    if(i<.5){c=mix(GR,BR*1.1,.5);c=mix(c,GD,welle(x,y,10.,z)*.7);c=mix(c,SW,band(y,5.,.12,z)*.6);}
    else{c=mix(GR*1.1,GR*.85,welle(x,y,9.,z)*.5);c=mix(c,SW,smoothstep(.66,.69,y));c=mix(c,vec3(.45,.44,.42),smoothstep(.90,.92,y));}if(un)c*=.85;}
  else if(g<5.5){c=mix(BD*1.4,BR,.5*(1.-r));c=mix(c,HB,strich(ax,y,.07));}
`,
  schaft: [.30, .24, .16], bauch: [.40, .37, .32], lid: [[.45, .030, .012], [.30, .05, .02]], glanz: [.55, .52, .48], hornglanz: .5,
  rund: [.40, .45, .55, .50, .85, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8]
};
const art = huhn({ ...FORM_A, vh: { nick: -.2, flug: { kopf: [1.6, -4.2, -.1] } }, kopffarbe, ruecken, unten, hose, steiss, buerzel, lagen, saat: 11,
    rose: { farbe: [196, 44, 26], dick: .3, lang: 1.15, hoch: .92 },
    /* kurze anliegende Haube: setzt den Scheitel nach hinten fort */
    schopf: { beide: false, x: 5.3, y: 35.6, z: 1.3, L: 1.4, n: 90, richtung: [-1, .08, 0], farbe: ({ z }) => ({ c: V.mi([70, 52, 40], [92, 72, 54], z), typ: z > .75 ? 1 : 0, w: .4, mc: [122, 104, 86], franse: .8, breit: .26, heb: .1, randb: 0, kehle: 0 }) }, haube: .3,
    schwanzform: "kurz", schwanz: 11.89, faecher: 52, schwanzbreit: 2.25, schwanzrichtung: [-0.994, 0.111],
    schnabelform: { lang: 3.3, hoch: 1.2, tief: .85, dick: .95, haken: .55 },
    horn: [62, 56, 54], spitz: [30, 27, 27], iris: [78, 42, 22], ring: [150, 60, 40], beinfarbe: [146, 134, 118],
    befiedert: { bis: .55, reihen: 5, rund: 11, L: 1.6, B: .3, dick: .25 },
    spann: 51 * 27 / 41,
    gewichte: { picken: 5, sichern: 2.5, rufen: 1.4 } }, kleid);
/* bei kurzem Schnabel ragt die Zunge des Gerüsts aus der Spitze: alles am Unterkiefer dahinter klemmen */
const spitzeX = art.app.box[0][1] - .9, s0 = art.schnabel;
art.schnabel = (f, n) => { const M = s0(f, n); M.P.forEach((p, i) => { if (M.K[i] === 7 && p[0] > spitzeX) p[0] = spitzeX; }); return M; };
/* die Schuppen der Unterseite sind groß: dort längere Federn */
const { laenge: l0 } = art.GF;
art.GF.laenge = (p, n, A) => { const w = art.K.lage(p); return l0(p, n, A) * (1 + .35 * auf(6.6, 5.6, w.u) * auf(.5, 1.5, w.u) * (p[1] < w.c[1] ? 1 : 0)); };
return { name: "Haselhuhn", laenge_cm: 36, spannweite_cm: 51, bezug_cm: 41, mcm: 0.3064,
  ...art,
  glsl: { ...GLSL, lauf: [.50, .44, .35] } };
};
