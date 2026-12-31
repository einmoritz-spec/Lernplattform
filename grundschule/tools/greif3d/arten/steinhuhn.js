/* Steinhuhn (Alectoris graeca). Gemeinsames Gerüst in _huehner.js. Blaugraues Feldhuhn der Felshänge: weiße Kehle mit scharfem schwarzem Rahmen von der Stirn durchs Auge bis auf die Brust,
   roter Schnabel, Augenring und Beine, kräftige senkrechte Flankenbänder, rostgelber Bauch, rostrote äußere Schwanzfedern. Geschlechter gleich */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), huhn = require("./_huehner.js");
module.exports = kleid => {
/* Umriss vom Foto abgenommen: Achse (Rumpf schlank und fast waagerecht, Hals abgesetzt), kleiner Kopf, Gelenke */
const ACHSE = [[-11.91, 10.69, 2.0, 2.4, 1.8], [-8.63, 11.75, 4.84, 5.23, 4.13], [-5.27, 13.24, 6.2, 7.88, 5.77], [-1.45, 14.89, 7.02, 8.81, 6.49], [2.44, 16.97, 6.99, 9.21, 6.64], [5.96, 19.55, 6.6, 8.04, 6.0], [8.52, 23.18, 5.53, 4.14, 4.59], [9.0, 27.79, 3.74, 2.6, 2.84]];
const FORM_A = { achse: ACHSE, kopfmitte: [10.14, 32.02], kopf: 0.82, bug: [6.26, 21.55], flrichtung: [-0.847, -0.531], flz: 0.705,
  sk: { HUEFTE: [0.0, 12.29], KNIE: [2.4, 7.7, 2.6], FERSE: [-1.1, 4.3, 2.4], FUSS: [1.0, .5, 2.5], HALS_A: [6.36, 21.75], HALS_TA: [.6, .8], SCHWANZ: [-11.51, 10.99] } };
/* Gefiederfelder sind am Rumpf des Rebhuhns beschrieben: ref(u, v) Ort dort zur Lage auf der Achse, um(x, y) von dort auf diesen Rumpf */
const ALT = [[-9.5, 16.8, 2.0, 2.6], [-6.8, 16.5, 4.4, 5.6], [-3.6, 16.5, 6.6, 8.2], [0, 17.1, 7.7, 9.6], [3.7, 18.5, 7.9, 10.0], [7.0, 21.2, 7.0, 8.9], [9.2, 25.2, 5.4, 6.3], [10.2, 30.0, 3.7, 3.9], [10.9, 34.8, 2.8, 2.8]];
const stelle = (T, i) => { const a = T[Math.max(0, i - 1)], b = T[Math.min(T.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
const zwischen = (T, u) => { const i = Math.max(0, Math.min(T.length - 2, Math.floor(u))), t = Math.max(0, Math.min(1, u - i)), n0 = stelle(T, i), n1 = stelle(T, i + 1), m = k => T[i][k] + (T[i + 1][k] - T[i][k]) * t; return { c: [m(0), m(1)], n: [n0[0] + (n1[0] - n0[0]) * t, n0[1] + (n1[1] - n0[1]) * t], o: m(2), u: m(3) }; };
const ref = (u, v) => { const s = zwischen(ALT, u), r = v * (v > 0 ? s.o : s.u); return [s.c[0] + s.n[0] * r, s.c[1] + s.n[1] * r]; };
const NEU = [...ACHSE, [9.440000000000001, 31.020000000000003, 2.4, 2.4]];
const um = (x, y) => { let best = 0, d = 1e9; for (let u = 0; u <= 8; u += .05) { const s = zwischen(ALT, u), e = Math.hypot(x - s.c[0], y - s.c[1]); if (e < d) { d = e; best = u; } } const a = zwischen(ALT, best), b = zwischen(NEU, best), q = (x - a.c[0]) * a.n[0] + (y - a.c[1]) * a.n[1], r = q / (q > 0 ? a.o : a.u) * (q > 0 ? b.o : b.u); return [b.c[0] + b.n[0] * r, b.c[1] + b.n[1] * r]; };
const GRAU = [136, 142, 148], GRAU_D = [118, 124, 132], OBEN = [134, 126, 118], SCHW = [20, 17, 17], WEISS = [234, 230, 220], CREME = [226, 208, 172], ROST = [134, 62, 32], GELB = [200, 160, 108];
const flach = (c, extra) => ({ c, typ: 0, randb: 0, franse: .2, breit: .34, heb: .05, kehle: 0, ...extra });
/* Rahmen als Linienzug im Kopfmaß, x, y vom Auge aus, von der Schnabelwurzel durchs Auge die Halsseite hinab nach vorn auf die Brust */
const RAHMEN = [[1.9, .25], [.6, .15], [-.6, -.1], [-1.6, -.9], [-2.05, -2.2], [-2.0, -3.6], [-1.35, -5.0], [-.3, -6.1], [1.0, -6.8], [3.0, -7.4], [5, -7.6]];
const zug = (x, y) => { let d = 1e9; for (let i = 1; i < RAHMEN.length; i++) { const [ax, ay] = RAHMEN[i - 1], bx = RAHMEN[i][0] - ax, by = RAHMEN[i][1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by))); d = Math.min(d, Math.hypot(x - ax - t * bx, y - ay - t * by)); } return d; };
const rahmenX = y => { for (let i = 1; i < RAHMEN.length; i++) { const a = RAHMEN[i - 1], b = RAHMEN[i]; if (y <= a[1] && y >= b[1]) return mi(a[0], b[0], (a[1] - y) / (a[1] - b[1] || 1)); } return y > .25 ? 9 : 5; };
const innen = (x, y) => y < .2 && y > -7.6 && x > rahmenX(y);
function kopf1(x, y, z) {
  const breit = y > -.4 ? .42 : .62;
  if (zug(x, y) < breit) return flach(V.mi(SCHW, [34, 30, 30], z));
  if (x > 1.35 && y < .7 && y > -.45) return flach(SCHW); /* Zügel bis zur Stirn */
  if (innen(x, y)) return flach(V.mi(WEISS, [220, 214, 200], z * .7), { franse: .5 });
  return null;
}
function kopffarbe({ x, y, z, r }) {
  const k = kopf1(x, y, z); if (k) return k;
  if (y > .2 && y < 1.55 && x < 1.8 && x > -2.6 && Math.abs(y - .85 + .12 * Math.max(0, -x)) < .34) return flach([206, 204, 198], { franse: .5, breit: .24 }); /* heller Überaugenstreif */
  if (x < -1.2 && y < -.2 && y > -1.8 && x > -3.4) return flach(V.mi([150, 130, 110], GRAU, z), { franse: .7, breit: .26 });
  return flach(V.mi(GRAU, GRAU_D, z), { franse: .65, breit: .26, heb: .1 });
}
const ruecken = ({ u, v, z, r }) => {
  if (u > 6.4 + (r - .5)) return flach(V.mi(GRAU, GRAU_D, z), { franse: .55, breit: .34 });
  if (u > 4.4 + (r - .5) * 1.4) return flach(V.mi([140, 128, 122], [128, 116, 112], z), { franse: .5, breit: .38 });
  return flach(V.mi(OBEN, [146, 136, 124], z), { franse: .55, breit: .38, heb: .1 });
};
function unten({ p, u, v, z, r }) {
  const q = ref(u, v), x = q[0] + (r - .5) * 1.0, y = q[1] + (r - .5) * 1.0;
  if (x > 5.0 + .25 * (y - 18) && y > 15.2 - .1 * x) return flach(V.mi(GRAU, [146, 150, 154], z), { franse: .5, breit: .36, heb: .08, kehle: auf(5.6, 6.8, u) });
  if (y < 13.4 || v < -.7) return flach(V.mi(GELB, [216, 184, 134], z), { franse: .75, breit: .36, heb: .12 });
  return flach(V.mi([158, 150, 142], [170, 160, 148], z), { franse: .6 });
}
const hose = ({ z }) => flach(V.mi(GELB, [178, 140, 96], z), { franse: 1, breit: .24, heb: .2 });
const steiss = ({ z }) => flach(V.mi([184, 128, 76], [204, 156, 100], z), { franse: .7, breit: .32, heb: .08 });
const buerzel = ({ z }) => flach(V.mi([132, 132, 130], [146, 144, 138], z), { franse: .5, breit: .36, heb: .08 });
/* Flankenfedern hängen schräg nach unten, jede Spalte hat eine Farbe: so laufen die Bänder durch */
function lagen({ lege, seite, z }) {
  const BAND = [SCHW, SCHW, CREME, CREME, CREME, ROST, SCHW, SCHW, CREME, CREME, CREME], N = 52;
  for (const s of [1, -1]) for (let r = 0; r < 12; r++) for (let i = 0; i < N; i++) {
    const y = 11.6 + r * .66, t = y - 15.5, x = -7.0 + i * .28 + t * .2 - .055 * t * t; if (x > 6.1 + .15 * (y - 14) || y > 19.8 - Math.max(0, -x) * .25 || y < 12.0 + .06 * (x - 1) * (x - 1)) continue;
    const c = x < -5.4 ? GELB : BAND[i % BAND.length], a = um(x, y + (z() - .5) * .06), b = um(x - .26 + .1 * t, y - 1);
    lege(seite(a[0], a[1], s), [b[0] - a[0], b[1] - a[1], 0], 1.9, { c, typ: 0, franse: .1, breit: .2, heb: .12, randb: 0, kehle: 0 });
  }
}
const GLSL = {
  konst: huhn.HUHN_GLSL + `const vec3 GB=vec3(.20,.215,.235),BG=vec3(.235,.200,.165),DK=vec3(.075,.062,.052),SA=vec3(.45,.35,.22),RO=vec3(.31,.080,.022);`,
  muster: `
  if(g<.5){if(un)c=mix(GB,SA*.8,.3);else{c=mix(DK*1.3,BG*.7,hs(vec2(z,2.)));c=mix(c,SA,smoothstep(.02,.0,x)*smoothstep(.3,.45,y)*smoothstep(.9,.75,y)*.8);}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,SA,.3);else{c=mix(BG*.85,BG*1.1,hs(vec2(z,2.)));c=mix(c,SA*.9,smoothstep(.72,.9,kr)*.5);}}
  else if(g<2.5){float h1=hs(vec2(z,3.));c=mix(BG*(.95+.2*h1),GB,smoothstep(.0,1.,h1)*.3);if(ar>4.5&&ar<5.5&&i<1.5)c=mix(c,vec3(.24,.17,.16),.5);c=mix(c,SA*.8,smoothstep(.85,1.,kr)*.25);}
  else if(g<3.5){c=mix(GB,SA,hs(vec2(z,5.))*.4);}
  else if(g<4.5){/* Schwanz: Mitte graubraun, außen rostrot mit grauer Wurzel */if(i<1.5)c=mix(BG,GB,.5);else{c=mix(GB,RO,smoothstep(.34,.45,y));}if(un)c*=.85;}
  else if(g<5.5){c=mix(BG,GB,.3);}
`,
  schaft: [.20, .16, .12], bauch: [.45, .30, .14], lid: [[.50, .040, .018], [.55, .07, .03]], glanz: [.6, .6, .6], hornglanz: .8,
  rund: [.40, .45, .55, .50, .85, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8]
};
const art = huhn({ ...FORM_A, vh: { nick: -.2, flug: { kopf: [1.6, -4.2, -.1] } }, kopffarbe, ruecken, unten, hose, steiss, buerzel, lagen, saat: 12, flsitz: .40, flhoch: .58,
    schwanzform: "kurz", schwanz: 10.5, faecher: 52, schwanzbreit: 2.3, schwanzrichtung: [-0.958, -0.286],
    schnabelform: { lang: 3.7, hoch: 1.25, tief: .95, dick: 1.0, haken: .6 },
    horn: [204, 62, 42], spitz: [172, 46, 34], lippe: [130, 36, 28], iris: [118, 52, 26], ring: [204, 56, 34], ringbreit: 1.15, beinfarbe: [198, 80, 58], kralle: [84, 46, 36], lauf: .72,
    spann: 50 * 27 / 40,
    gewichte: { picken: 5, sichern: 3, rufen: 1.8 } }, kleid);
/* Rahmen auch dort, wo schon Rumpf und Brust zählen: nach dem Ort der Feder, kurz und dicht, so bleibt die Kante glatt */
const KK = 0.82, rel = (p, A) => [(p[0] - A.ort[0]) / KK, (p[1] - A.ort[1]) / KK], nahe = (p, A) => { const [x, y] = rel(p, A); if (y < -10 || x < -4) return 0; return 1 - auf(.7, 1.5, zug(x, y)); };
const { farbe: f0, laenge: l0, abstand: a0 } = art.GF; let auge = null;
art.GF.laenge = (p, n, A) => { auge = A; const L = l0(p, n, A), k = nahe(p, A); return mi(L, Math.min(L, .7), k); };
art.GF.abstand = p => a0(p) * (auge ? 1 - .22 * nahe(p, auge) : 1);
art.GF.farbe = (p, n, A, zz) => { const c = f0(p, n, A, zz); const [x, y] = rel(p, A), k = y < 1 && y > -10 && x > -4 ? kopf1(x, y, zz()) : null; return k || c; };
/* bei kurzem Schnabel ragt die Zunge des Gerüsts aus der Spitze: alles am Unterkiefer dahinter klemmen */
const spitzeX = art.app.box[0][1] - .9, s0 = art.schnabel;
art.schnabel = (f, n) => { const M = s0(f, n); M.P.forEach((p, i) => { if (M.K[i] === 7 && p[0] > spitzeX) p[0] = spitzeX; }); return M; };
return { name: "Steinhuhn", laenge_cm: 35, spannweite_cm: 50, bezug_cm: 40, mcm: 0.3079, ...art, glsl: GLSL };
};
