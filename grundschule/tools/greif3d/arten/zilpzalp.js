/* Zilpzalp und zugleich die schlanke Zweigsänger-Gestalt (laub()), aus der auch fitis, waldlaubsaenger, berglaubsaenger und moenchsgrasmuecke gebaut sind.
   Gerüst in _drosseln.js, gegenüber dem Rotkehlchen um den Hüftpunkt flacher gekippt und deutlich schlanker: kleiner Kopf, feiner Schnabel, schmaler Schwanz, dünne Beine.
   Zilpzalp: matt olivbraun, heller Überaugenstreif, dunkler Augenstrich, unterbrochener heller Lidring, beigeweiße Unterseite mit Gelbstich, dunkle Beine, kurze Flügel */
"use strict";
const { mi, auf, V, klemm } = require("../rechnen.js"), drossel = require("./_drosseln.js");
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .8, breit: .20, heb: .06, ...extra });
const lin = c => "vec3(" + c.map(x => Math.pow(x / 255, 2.2).toFixed(4)).join(",") + ")";

/* P: Maße (kipp Grad flacher als Rotkehlchen, breit, kopf, …) und Farben. P.zeichne(f, {x, y, z, r, p}) darf die Kopffarbe übermalen */
function laub(P) {
  const C = P.farben;
  const w = P.kipp * Math.PI / 180, c = Math.cos(w), s = Math.sin(w);
  const T = P.tief ?? 2.2;
  const dreh = (x, y) => [x * c + (y - 17) * s, 17 - T - x * s + (y - 17) * c], richt = (x, y) => [x * c + y * s, -x * s + y * c];
  const br = P.breit, achse = [[-11, 11.8, 1.8, 2.0, 2.1], [-8.8, 13.0, 3.5, 3.6, 3.8], [-6.0, 14.6, 5.3, 5.7, 5.7], [-2.6, 16.4, 6.9, 7.4, 7.2], [1.2, 18.3, 7.9, 8.6, 8.0], [4.4, 20.6, 8.1, 8.9, 8.1], [6.6, 23.4, 7.6, 8.0, 7.4], [7.5, 26.4, 6.5, 6.1, 5.9]].map(a => [...dreh(a[0], a[1]), ...a.slice(2)]);
  const km = dreh(9.0, 29.8), kopfmitte = [km[0] + (P.kopfvor || 0), km[1] + (P.kopfhoch || 0)];

  /* Gesicht in x, y vom Auge aus (Kopfmaß). Grenzen nach dem Ort der Feder, das Rauschen nur ganz wenig */
  const kopffarbe = ({ p, x, y, z, r }) => {
    const n = (r - .5);
    /* Scheitel – Wange – Kehle */
    let col = V.mi(C.scheitel, C.ruecken, z * .5), extra = { franse: .6, breit: .17 };
    const unterAuge = auf(.15, -.55, y + n * .25 + .10 * x);
    col = V.mi(col, V.mi(C.wange, C.ohr, z), unterAuge);
    const kehlK = (P.kehlkante ?? -1.35) + .18 * Math.max(0, -x) * -1 + .10 * Math.max(0, x);
    const kehl = auf(kehlK + .25, kehlK - .25, y + n * .3) * auf(-3.6, -2.4, x);
    if (kehl > .5) { col = V.mi(C.kehle, C.kinn || C.kehle, z); extra = { kehle: 1, breit: .18 }; }
    else col = V.mi(col, C.kehle, kehl);
    const vorn = auf(-3.9, -2.7, x);
    /* Augenstrich: vom Zügel durch das Auge nach hinten */
    const as = auf(.42, .18, Math.abs(y + .02 - .06 * Math.min(0, x + 1) + n * .08)) * vorn * (P.strich ?? 1);
    col = V.mi(col, C.strich, klemm(as));
    /* Überaugenstreif: vom Schnabel über das Auge bis hinter die Ohrdecken */
    const ub = 1.42 - .05 * x * x * (x > 0 ? 1.4 : .25);
    const us = auf(.42, .16, Math.abs(y - ub + n * .08)) * vorn * auf(3.2, 2.2, x) * (P.streif ?? 1);
    col = V.mi(col, C.streif, klemm(us));
    /* Lidring oben und unten */
    const d = Math.hypot(x, y), rg = auf(1.62, 1.38, d) * auf(.9, 1.1, d) * auf(.35, .65, Math.abs(y)) * (y < 0 ? 1 : .6);
    col = V.mi(col, C.lidring || C.streif, klemm(rg * (P.lidring ?? .8)));
    let f = feder(col, extra);
    return P.zeichne ? P.zeichne(f, { x, y, z, r, p }) : f;
  };
  const ruecken = ({ u, z, r }) => feder(V.mi(V.mi(C.ruecken, C.ruecken2, z), C.buerzel, auf(2.8, 1.2, u + (r - .5) * .4)), { franse: .75 });
  const unten = ({ u, z, r, v, h }) => {
    /* längs: Kehle → Brust → Bauch, seitlich: Flanke */
    let col = V.mi(C.bauch, C.brust, auf(3.6, 5.2, u + (r - .5) * .5));
    col = V.mi(col, C.kehle, auf(5.9, 6.8, h));
    const fl = auf(-.75, -.2, v + (r - .5) * .25);
    col = V.mi(col, V.mi(C.flanke, C.flanke2 || C.flanke, z), fl * auf(6.6, 5.4, u));
    col = V.m(col, .965 + .07 * z);
    if (P.brustfarbe) return P.brustfarbe(col, { u, z, r, v, h });
    return feder(col, { franse: .95, kehle: auf(5.8, 6.6, u) });
  };
  const hose = ({ z }) => feder(V.mi(C.hose, C.flanke, z), { franse: 1 });
  const steiss = ({ z }) => feder(V.mi(C.steiss, C.bauch, z * .5));
  const buerzel = ({ z }) => feder(V.mi(C.buerzel, C.ruecken, z * .35), { franse: .7 });

  /* Flügel und Schwanz: dunkle Federn mit farbigen Außensäumen */
  const F = P.feder;
  const GLSL = {
    konst: `const vec3 BR=${lin(F.dunkel)},OL=${lin(F.deck)},SAUM=${lin(F.saum)},GB=${lin(F.unter)},SR=${lin(F.schirm)},SW=${lin(F.schwanz)};`,
    muster: `
  float h1=hs(vec2(z,3.)); float aus=step(0.,x);
  if(g<.5){if(un)c=mix(GB,GB*.65,smoothstep(.5,1.,y));else{c=BR*(.85+.25*h1);c=mix(c,SAUM,aus*smoothstep(${F.kante},${F.kante}+.25,r)*(1.-smoothstep(.72,.95,y)));}}
  else if(g<1.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.9+.25*h1);c=mix(c,SAUM,aus*smoothstep(${F.kante}-.1,${F.kante}+.15,r)*(1.-smoothstep(.85,.98,y)));}}
  else if(g>5.5){if(un)c=GB;else{c=mix(BR,OL,.15)*(.9+.2*h1);c=mix(c,SR,smoothstep(.55,.8,r));}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=OL;else if(ar<1.5)c=mix(BR,OL,.15)*(.85+.2*h1);else if(ar<3.5){c=mix(BR,OL,.45);c=mix(c,SAUM,smoothstep(.45,.85,r)*.8);}else c=OL*(.92+.16*h1);}
  else if(g<3.5)c=GB*(.85+.3*hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=mix(GB,BR,.45);else{c=BR*(.85+.25*h1);c=mix(c,SW,smoothstep(.35,.8,r)*.85);}}
  else if(g<5.5)c=un?GB:mix(BR,OL,.3);
`,
    schaft: [.05, .04, .03], bauch: P.hautbauch || [.45, .42, .32], lid: P.lid || [[.10, .07, .03], [.30, .24, .11]], glanz: [.35, .35, .35], hornglanz: .3,
    rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
  };
  const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: P.saat,
    breit: br, achse, kopf: P.kopf, kopfmitte, sk: { HALS_A: dreh(5.0, 21.6), SCHWANZ: dreh(-10.4, 11.9), HUEFTE: [.2, 13.4 - T], KNIE: [2.2, 12.0 - T, 3.2 * br], FERSE: [-1.4, 7.7 - .65 * T, 2.7 * br] }, schwanzrichtung: richt(-.900, -.436), flrichtung: richt(-.896, -.443),
    bug: dreh(5.4, 22.4), flbreit: 1.2 * br * (P.flweit || 1), schenkel: P.schenkel || 1.05,
    auge: P.auge || 1.08, augenort: P.augenort, iris: [44, 26, 16], pupille: .75, ring: P.ring, ringaussen: P.ringaussen, ringbreit: .28,
    schnabelform: P.schnabel, horn: P.horn, spitz: P.spitz, schnabelfarbe: P.schnabelfarbe, lippe: P.lippe,
    flz: P.flz, hand: P.hand, spann: +(P.spannweite_cm * 27 / P.laenge_cm).toFixed(1), schwanz: P.schwanz, schwanzbreit: P.schwanzbreit, stufe: P.stufe,
    beinfarbe: P.beine, fuss: P.fuss || .80, lauf: P.lauf || .52, vh: P.vh || { schwanzwippen: .5, schlag: 9, schlagAbflug: 10, bremsschlag: 9.5 } }, "");
  G.fl.buerzelAr = 10;
  return { name: P.name, laenge_cm: P.laenge_cm, spannweite_cm: P.spannweite_cm, mcm: +(16 / P.laenge_cm).toFixed(4), ...G, glsl: GLSL };
}

module.exports = kleid => laub({
  name: "Zilpzalp", laenge_cm: 11, spannweite_cm: 18, saat: 31,
  kipp: 13, breit: .78, kopf: 1.13, kopfvor: -.3, kopfhoch: -.1,
  schnabel: { lang: 3.7, hoch: .56, tief: .42, dick: .46, first: 1.3, haken: .12 }, horn: [50, 42, 36], spitz: [30, 26, 26],
  schnabelfarbe: (t, q, oben) => oben ? V.mi([66, 50, 38], [30, 26, 26], auf(.25, .7, t)) : V.mi([180, 128, 80], [48, 38, 32], auf(.4, .9, t)),
  lippe: [150, 108, 62], ring: [120, 98, 62], ringaussen: [150, 130, 90],
  flz: .72, hand: .62, schwanz: 16.5, schwanzbreit: 1.15, stufe: -.045, beine: [62, 48, 40],
  farben: { ruecken: [102, 91, 62], ruecken2: [92, 83, 57], buerzel: [114, 105, 62], scheitel: [90, 80, 54], wange: [150, 134, 96], ohr: [120, 106, 74],
    kehle: [218, 208, 174], kinn: [228, 222, 196], brust: [176, 164, 122], bauch: [212, 207, 184], flanke: [150, 134, 94], flanke2: [138, 124, 88], steiss: [212, 202, 160], hose: [124, 108, 72],
    strich: [74, 62, 40], streif: [178, 160, 106], lidring: [218, 206, 164] },
  feder: { dunkel: [70, 60, 42], deck: [100, 89, 60], saum: [128, 120, 68], unter: [190, 180, 148], schirm: [120, 107, 74], schwanz: [92, 84, 56], kante: .58 }
});
module.exports.laub = laub;
