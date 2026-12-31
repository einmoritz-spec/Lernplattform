/* Braunkehlchen. Gerüst in _drosseln.js: kurzschwänzig, großköpfig, aufrecht; breiter weißer Überaugenstreif, dunkle Maske, weißer Bartstreif,
   orangebeige Kehle und Brust, heller Bauch, kräftig gestrichelter brauner Rücken, weißes Flügelfeld, weißer Schwanzansatz.
   Unten stehen auch die Helfer für die Verwandten (Haltung, Kopfmaß an jedem Ort, Flügel- und Schwanzfarben) */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
/* Haltung: Rumpf um dreh Grad aufrichten (um [0, 16]) und um heb anheben; alles, was an der Achse hängt, geht mit */
function haltung({ dreh = 0, heb = 0, kopf = 1.32, kopfmitte = [9.0, 29.8] } = {}) {
  const a = dreh * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), R = ([x, y]) => [x * c - (y - 16) * s, x * s + (y - 16) * c + 16 + heb], D = ([x, y]) => [x * c - y * s, x * s + y * c];
  const KM = R(kopfmitte);
  return { KM, KK: kopf, kopf, kopfmitte: KM,
    achse: [[-11, 11.8, 1.8, 2.0, 2.1], [-8.8, 13.0, 3.7, 4.0, 4.0], [-6.0, 14.6, 5.5, 6.3, 6.0], [-2.6, 16.4, 7.0, 8.0, 7.4], [1.2, 18.3, 8.0, 9.3, 8.2], [4.4, 20.6, 8.2, 9.6, 8.3], [6.6, 23.4, 7.7, 8.4, 7.5], [7.5, 26.4, 6.6, 6.2, 6.0]].map(q => [...R(q), q[2], q[3], q[4]]),
    bug: R([5.4, 22.4]), flrichtung: D([-.896, -.443]), schwanzrichtung: D([-.900, -.436]),
    sk: { HALS_A: R([5.0, 21.6]), SCHWANZ: R([-10.4, 11.9]), HUEFTE: [.2, 13.4 + heb], KNIE: [2.2, 12.0 + heb, 3.2], FERSE: [-1.6, 7.7 + heb * .6, 2.7] },
    nick: -.47 - a };
}
/* Ort in der Welt → Kopfmaß vom Auge aus, wie in kopffarbe */
const amkopf = H => p => [(p[0] - H.KM[0]) / H.KK - 1.3, (p[1] - H.KM[1]) / H.KK];
/* Abstand zu einem Pfad mit wechselnder Breite, Punkte [x, y, Halbbreite]; < 0 innen */
const weg = (x, y, P) => { let d = 99; for (let i = 0; i + 1 < P.length; i++) { const [ax, ay, ar] = P[i], [bx, by, br] = P[i + 1], vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy))); d = Math.min(d, Math.hypot(x - ax - vx * t, y - ay - vy * t) - ar - (br - ar) * t); } return d; };
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .85, breit: .22, heb: .08, ...extra });
/* Flügel und Schwanz im Shader, Farben sRGB. F: hand, handsaum, arm, armsaum, schirm, schirmsaum, handdecken, grosse, grossesaum, mittlere, kleine, daumen, unter, schwanz; extra und schwanzmuster sind GLSL */
const lin = c => "vec3(" + c.map(x => Math.pow(x / 255, 2.2).toFixed(4)).join(",") + ")";
const gefieder = F => ({
  konst: ["hand", "handsaum", "arm", "armsaum", "schirm", "schirmsaum", "handdecken", "grosse", "grossesaum", "mittlere", "kleine", "daumen", "unter", "schwanz"].map(n => `const vec3 F_${n}=${lin(F[n])};`).join("") + `const vec3 F_sch=${lin(F.schulter ? F.schulter[0] : F.kleine)},F_schm=${lin(F.schulter ? F.schulter[1] : F.kleine)};const float F_STR=${F.schulter ? "1." : "0."},F_FL=${F.glatt ? "0." : "1."};const vec3 WS=${lin([238, 234, 226])};`,
  muster: `
  float h1=hs(vec2(z,3.)),au=step(0.,x);
  if(g<.5){if(un)c=mix(F_unter,F_unter*.55,smoothstep(.5,1.,y));else c=mix(F_hand*(.85+.25*h1),F_handsaum,au*smoothstep(.5,.85,r)*(1.-smoothstep(.7,.92,y)));}
  else if(g<1.5){if(un)c=mix(F_unter,F_unter*.65,smoothstep(.5,1.,y));else c=mix(F_arm*(.85+.25*h1),F_armsaum,au*smoothstep(.45,.75,r));}
  else if(g>5.5){if(un)c=F_unter;else c=mix(F_schirm*(.85+.25*h1),F_schirmsaum,max(smoothstep(.5,.72,r)*au,smoothstep(.82,.95,y)*.6));}
  else if(g<2.5){if(un)c=F_unter;else if(ar>9.5)c=F_kleine;else if(ar<1.5)c=F_handdecken*(.85+.25*h1);else if(ar<2.5){c=F_grosse*(.85+.25*h1);c=mix(c,F_grossesaum,max(au*smoothstep(.6,.85,r),smoothstep(.84,.93,y)));}
    else if(ar<3.5){c=mix(F_mittlere*(.85+.25*h1),F_grossesaum,smoothstep(.78,.92,y));}else c=F_kleine*(.85+.3*h1);}
  else if(g<3.5)c=mix(F_unter*.8,F_unter*1.3,hs(vec2(z,5.)));
  else if(g<4.5){c=F_schwanz*(.85+.25*h1);if(un)c*=1.5;}
  else if(g<5.5)c=un?F_unter:F_daumen;
  if(!un&&g>1.5&&g<2.5&&F_STR>0.){float mitte=smoothstep(.62,.30,ax)*smoothstep(.12,.40,y)*(1.-smoothstep(.86,.97,y));
    if(ar>9.5||i>99.)c=mix(F_sch*(.85+.3*h1),F_schm,mitte);else if(ar>2.5&&F_FL>0.)c=mix(mix(c,F_sch,.55*step(.45,hs(vec2(z,9.)))),F_schm,mitte*.85);}
  ${F.extra || ""}
`,
  schaft: [.04, .03, .02], bauch: [.50, .40, .30], lid: [[.06, .035, .02], [.20, .13, .08]], glanz: [.4, .4, .4], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
});
/* Schulterfedern für den Shader kennzeichnen (i > 99) und die Unterschwanzdecken (die ersten 49 Federn der Reihen) kürzer halten, sonst stehen seitlich helle Fransen ab */
const zurichten = (G, kurz = .72) => { for (const S of G.fl.SCHULTER) if (S.i < 100) S.i += 100; const R = G.GF.reihen; G.GF = { ...G.GF, reihen: (f, n) => R(f, n).map((e, i) => i < 49 ? [e[0], { ...e[1], L: e[1].L * kurz }] : e) }; };
module.exports = kleid => {
const w = kleid === "w";
const H = haltung({ dreh: 9, heb: -1.2, kopf: 1.38, kopfmitte: [9.2, 29.7] }), E = amkopf(H);
const C = w ? { scheitel: [104, 80, 56], maske: [110, 82, 58], streif: [236, 214, 176], bart: [236, 218, 188], brust: [226, 168, 108], kehle: [234, 196, 146], bauch: [240, 228, 204], flanke: [224, 188, 140], ruecken: [170, 132, 88], fleck: [62, 46, 32] }
  : { scheitel: [76, 54, 38], maske: [44, 32, 26], streif: [250, 248, 240], bart: [248, 244, 232], brust: [232, 156, 94], kehle: [234, 160, 98], bauch: [244, 234, 212], flanke: [232, 182, 126], ruecken: [164, 122, 78], fleck: [44, 32, 24] };
const streifig = (z, r, extra = {}) => feder(V.mi(C.ruecken, V.m(C.ruecken, .8), z), { typ: 1, mc: C.fleck, w: 1.1 + 1.2 * ((z * 7) % 1), breit: .26, franse: .75, randb: .05, rand: [204, 170, 122], ...extra });
/* alles nach dem Ort: x, y vom Auge aus */
const farbe = (p, z, r, grund) => {
  const [x, y] = E(p), j = (r - .5) * .16;
  const streif = weg(x, y, [[1.95, .42, .12], [.9, 1.02, .34], [-.3, 1.22, .40], [-1.8, 1.05, .36], [-3.3, .5, .12]]) + j * .5;
  if (streif < 0 && Math.abs(p[2]) > .5) return feder(V.mi(C.streif, V.m(C.streif, .96), z), { breit: .15, franse: .5 });
  const maske = weg(x, y, [[1.9, -.35, .34], [.6, -.25, .66], [-.8, -.55, .95], [-2.2, -.8, .85], [-3.2, -.85, .3]]) + j;
  if (maske < 0) return feder(V.mi(C.maske, V.m(C.maske, .82), z), { breit: .16, franse: .6 });
  const bart = weg(x, y, [[1.9, -1.1, .14], [.6, -1.45, .24], [-.8, -2.05, .34], [-2.3, -2.4, .34], [-3.3, -2.3, .1]]) + j;
  if (bart < 0) return feder(C.bart, { breit: .17, franse: .7 });
  /* Grenze zwischen Oberseite und Unterseite: hinter dem Ohr schräg hinab zur Schulter */
  const vorn = x > -2.9 + .55 * (y + 2) * (y > -2 ? 1.6 : .3) + (r - .5) * .9 && y < -.6;
  if (vorn) { let c = V.mi(C.kehle, C.brust, auf(-2.4, -4.2, y)); const b = auf(-6.0, -9.0, y + (r - .5) * 1.4); c = V.mi(c, C.bauch, b); return feder(V.m(c, .95 + .08 * z), { kehle: auf(-1.5, -2.5, y) * auf(-4.5, -3, y), franse: .9 }); }
  return grund(x, y);
};
const kopffarbe = ({ p, z, r }) => farbe(p, z, r, (x, y) => y > .9 - .25 * Math.min(0, x + 1) || x > -.5 && y > .5 ? feder(V.mi(C.scheitel, V.m(C.scheitel, .8), z), { typ: z < .5 ? 1 : 0, mc: C.fleck, w: 1.5, breit: .18, randb: .05, rand: [160, 128, 90] }) : streifig(z, r, { breit: .2 }));
const ruecken = ({ p, z, r, u }) => farbe(p, z, r, () => u < 2.0 ? feder(V.mi([184, 130, 78], C.ruecken, z), { typ: z < .5 ? 3 : 0, mc: C.fleck }) : streifig(z, r));
const unten = ({ p, z, r, u, v }) => farbe(p, z, r, () => v + (r - .5) * .3 > .05 ? streifig(z, r, { typ: z < .5 ? 1 : 0 }) : feder(V.mi(V.mi(C.bauch, C.flanke, auf(-.75, -.2, v)), C.bauch, auf(2.6, 1.6, u)), { franse: .9 }));
const hose = ({ z }) => feder(V.mi(C.flanke, C.bauch, z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(C.bauch, [226, 196, 156], z));
const buerzel = ({ z }) => feder(V.mi([184, 130, 78], C.ruecken, z), { typ: z < .5 ? 3 : 0, mc: C.fleck, franse: .7 });
const F = { hand: [62, 48, 38], handsaum: [142, 112, 80], arm: [66, 50, 38], armsaum: [178, 136, 90], schirm: [52, 39, 30], schirmsaum: [196, 154, 104], handdecken: [56, 43, 34], grosse: [56, 42, 32], grossesaum: [184, 142, 96], mittlere: [58, 43, 32], kleine: [70, 52, 38], daumen: [44, 34, 28], schulter: [w ? [196, 154, 104] : [176, 132, 86], [38, 28, 20]], unter: [170, 152, 132], schwanz: [62, 48, 38],
  extra: (w ? "" : `if(!un&&g>1.5&&g<2.5&&ar>2.5&&ar<4.5&&i>2.5)c=WS;if(!un&&g>1.5&&g<2.5&&ar>1.5&&ar<2.5&&i>7.5&&y<.75)c=WS;`) + `
  if(!un&&g>.5&&g<2.5&&ar>.5&&ar<1.5&&y<.42)c=WS;
  if(g>3.5&&g<4.5){if(y<.55&&i>.5)c=WS;c=mix(c,vec3(.30,.20,.11),smoothstep(.92,.99,y)*.7);}` };
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 12,
  ...H, breit: .88, auge: 1.08, augenort: [7.5, 33.4], iris: [42, 26, 16], pupille: .72, ring: w ? [170, 134, 96] : [66, 46, 34],
  schnabelform: { lang: 3.7, hoch: .74, tief: .56, dick: .66, first: 1.6 }, lippe: [62, 46, 40], horn: [34, 30, 30], spitz: [22, 20, 22], beinfarbe: [50, 42, 40], lauf: .66,
  schwanz: 13.5, schwanzbreit: 1.4, stufe: .02, flz: .83, hand: .72, spann: 23 * 27 / 13.5, vh: { nick: H.nick, lied: "schwatz", flink: 2.2, knicksen: 1, schwanzwippen: 1.2, fluegelzucken: 1, bogenflug: .4 } }, kleid);
G.fl.buerzelAr = 10; zurichten(G);
return { name: "Braunkehlchen", laenge_cm: 13.5, spannweite_cm: 23, mcm: 1.1852, ...G, glsl: gefieder(F) };
};
Object.assign(module.exports, { haltung, amkopf, weg, feder, gefieder, zurichten });
