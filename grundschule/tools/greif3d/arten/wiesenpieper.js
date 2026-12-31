/* Wiesenpieper: schlank, aber kräftiger als die Stelzen, leicht aufgerichtet, kürzerer Schwanz, sehr lange Hinterkralle. Olivbraun mit dunklen Streifen auf dem Rücken,
   helle Unterseite mit dunklen Strichen in Reihen auf Brust und Flanken, heller Überaugenstreif und Augenring, dunkler Bartstreif, zweifarbiger Schnabel, rosa Beine, weiße Schwanzaußenfedern.
   pieper(P, kleid) baut auch Bergpieper und Strandpieper: P gibt Farben, Stärke der Zeichnung und Maße */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js"), { feld, stutz, binden } = require("./bachstelze.js");
const KK = 1.12, KM = [12.5, 22.3];
const AUGE = p => [(p[0] - (KM[0] + KK * 1.3)) / KK, (p[1] - KM[1]) / KK];
const koerper = {
  kopf: KK, kopfmitte: KM, kopfbreit: .95, auge: .86, augenort: [7.55, 33.4], ringbreit: .34,
  achse: [[-8.6, 12.8, 1.6, 1.8, 1.9], [-6.3, 13.2, 2.8, 3.3, 3.2], [-3.5, 13.6, 4.1, 4.9, 4.7], [-.4, 14.2, 5.2, 6.2, 5.7], [2.8, 15.0, 5.9, 7.0, 6.3], [5.8, 16.3, 6.1, 6.8, 6.1], [8.3, 18.2, 5.6, 5.8, 5.3], [10.1, 20.3, 4.6, 4.5, 4.2]],
  sk: { HUEFTE: [1.2, 11.6], KNIE: [3.7, 9.7, 2.5], FERSE: [.2, 5.6, 2.1], FUSS: [3.8, .5, 2.2], HALS_A: [6.8, 16.3], SCHWANZ: [-8.3, 12.7] },
  schenkel: 1.2, lauf: .6, fuss: 1.04, schwanzrichtung: [-.975, -.22], bug: [7.2, 16.7], flrichtung: [-.955, -.297], flz: .66, flbreit: .97, mundwinkel: 8.7
};
const DEF = {
  name: "Wiesenpieper", laenge: 15, spann: 24, saat: 34,
  ruecken: [[116, 102, 66], [132, 116, 76]], streif: [72, 58, 38], rueckstreif: .7, kopf: [[118, 106, 70], [134, 120, 82]], ohr: [106, 90, 60],
  brust: [[224, 210, 170], [234, 222, 186]], bauch: [[234, 228, 204], [242, 238, 218]], flanke: [[196, 176, 128], [210, 192, 146]], steiss: [[232, 224, 200], [220, 208, 180]], kehle: [[236, 228, 198], [244, 238, 214]],
  dunkel: [62, 48, 32], strich: .85, breite: .15, ueber: [224, 212, 168], uebers: 1, lied: "triller", ring: [222, 212, 180], bart: 1,
  oben: [[72, 56, 44], [48, 38, 32]], unten: [[222, 160, 108], [70, 52, 40]], schnabel: { lang: 3.8, hoch: .62, tief: .5, dick: .54, first: 1.45, haken: .09 },
  bein: [178, 128, 100], kralle: [2.0, 2.0], schwanz: 17,
  /* linear: Schwungfeder dunkel, Saum, Armsaum, Binde, Deckgefieder, Außenfeder */
  SW: ".022,.016,.009", DK: ".048,.034,.018", SAUM: ".23,.175,.060", SCHIRM: ".36,.28,.12", BINDE: ".56,.49,.29", RU: ".165,.135,.052", AUSSEN: ".80,.79,.72"
};
const pieper = (P, kleid) => {
  P = { ...DEF, ...P };
  const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .7, breit: .22, heb: .06, ...extra });
  const paar = (f, z) => V.mi(f[0], f[1], z);
  /* Streifen: Bahnen um den Körper (Winkel um die Achse), in Stücke zerlegt, Ränder durch das Rauschen weich. 0 bis 1 */
  const bahn = (bogen, laengs, r, breite, teil) => { const s = bogen + (r - .5) * .35, n = Math.floor(s), f = Math.abs(s - n - .5); if (f > breite) return 0; const t = laengs + n * .43 + (r - .5) * .5, k = auf(breite + .08, breite - .08, f); return t - Math.floor(t) < teil ? k : 0; };
  const zeichnung = (p, z, r) => {
    const [x, y] = AUGE(p), j = (r - .5) * .16; if (x < -6.5 || y < -8 || p[0] < 6) return null;
    const ueber = [[1.6, .85], [.4, 1.34], [-1.0, 1.36], [-2.6, .7], [-3.2, .2], [-2.4, .25], [-1.0, .9], [.4, .84], [1.6, .5]];
    if (P.uebers && feld(ueber, x, y) + j * .6 > (P.uebers < 1 ? .08 : -.02)) return feder(V.mi(P.ueber, V.m(P.ueber, 1.05), z), { franse: .45, breit: .2 });
    /* dunkler Bartstreif, darunter vom hellen Kehlfeld getrennt */
    if (P.bart && feld([[1.7, -1.35], [.4, -1.9], [-.7, -2.7], [-1.6, -3.7], [-1.4, -4.4], [-.6, -3.7], [.4, -2.7], [1.7, -1.85]], x, y) + j > 0 && z < P.bart) return feder(V.mi(P.dunkel, P.streif, z), { franse: .5 });
    if (feld([[3.5, -.75], [1.0, -.95], [-.6, -1.5], [-2.0, -2.4], [-2.2, -3.0], [-1.0, -2.6], [.6, -1.75], [3.5, -1.45]], x, y) + j > 0) return feder(paar(P.kehle, z), { kehle: 1 });
    return null;
  };
  const kopffarbe = ({ p, z, r }) => { const m = zeichnung(p, z, r); if (m) return m;
    const [x, y] = AUGE(p), j = (r - .5) * .4;
    if (x > -4 && y < -1.4 - .12 * Math.max(0, -x) + j && p[0] > 8) { const s = y < -3.0 && bahn(p[2] / 1.0 + .5, p[1] / 1.6, r, P.breite, .6) * (P.strich > .4 ? P.strich * .8 : 0); const g = paar(y > -3.4 ? P.kehle : P.brust, z); return feder(V.mi(g, V.mi(P.dunkel, P.streif, z), s), { kehle: 1 }); }
    let c = paar(P.kopf, z);
    /* Ohrdecken mit dunklem Hinterrand */
    const o = Math.hypot((x + 1.6) / 1.9, (y + .55) / 1.0); c = V.mi(c, P.ohr, auf(1.1, .7, o)); c = V.mi(c, P.streif, auf(.3, .1, Math.abs(o - 1.05)) * auf(-.6, -1.8, x) * .7);
    /* Scheitel fein gestrichelt */
    if (y > 1.45 && bahn(p[2] / .95 + .5, p[0] / 1.7, r, .2, .75)) c = V.mi(c, P.streif, P.rueckstreif);
    return feder(c, { franse: .55 }); };
  const ruecken = ({ p, u, z, r }) => { const m = zeichnung(p, z, r); if (m) return m;
    let c = paar(P.ruecken, z);
    if (u > 2.2) { const s = bahn(p[2] / 1.55 + .5, p[0] / 3.2, r, .24, .72); if (s > 0) c = V.mi(c, P.streif, P.rueckstreif * s); else c = V.mi(c, P.brust[1], .3 * P.rueckstreif * bahn(p[2] / 1.55, p[0] / 2.6, r, .12, .6)); }
    return feder(c, { breit: .20 }); };
  const unten = ({ p, u, z, r, v }) => { const m = zeichnung(p, z, r); if (m) return m;
    const s = v + (r - .5) * .25, cy = 16 + Math.max(0, p[0] - 3) * .7, bogen = Math.atan2(Math.abs(p[2]), cy - p[1]) * 6.2;
    let c = V.mi(paar(P.bauch, z), paar(P.brust, z), auf(3.6, 5.0, u));
    const fl = auf(-.8, -.4, s); c = V.mi(c, paar(P.flanke, z), fl * auf(1.5, 2.6, u));
    c = V.mi(c, paar(P.ruecken, z), auf(.0, .3, s));
    /* Striche: dicht auf der Brust, lang auf den Flanken, Bauchmitte und Steiß frei */
    const wo = Math.max(auf(3.9, 4.9, u), auf(2.6, 4.4, bogen) * auf(1.6, 2.4, u));
    if (wo > z * .6 + .2 && s < .05) c = V.mi(c, V.mi(P.dunkel, P.streif, .3 + .7 * z), P.strich * bahn(bogen / 1.15 + .1, (p[0] * .75 + p[1] * .66) / (u > 4.6 ? 1.8 : 3.0), r, P.breite, u > 4.6 ? .6 : .8));
    return feder(c); };
  const hose = ({ z }) => feder(V.mi(P.flanke[0], V.m(P.flanke[0], .85), z), { franse: 1 });
  const steiss = ({ z }) => feder(paar(P.steiss, z), { franse: .35 });
  const buerzel = ({ z }) => feder(paar(P.ruecken, z), { franse: .6 });
  const GLSL = {
    konst: `const vec3 SW=vec3(${P.SW}),DK=vec3(${P.DK}),SAUM=vec3(${P.SAUM}),SCHIRM=vec3(${P.SCHIRM}),WS=vec3(${P.BINDE}),RU=vec3(${P.RU}),AU=vec3(${P.AUSSEN}),HG=vec3(.28,.24,.17);`,
    muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(HG*1.2,DK*2.,smoothstep(.4,1.,y));else{c=mix(SW,DK,h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.65,.88,r)*(1.-smoothstep(.7,.9,y)));}}
  else if(g<1.5){if(un)c=mix(HG*1.2,DK*2.,smoothstep(.5,1.,y));else{c=mix(SW,DK,h1);c=mix(c,SAUM,smoothstep(.62,.85,r)*step(0.,x));}}
  else if(g>5.5){if(un)c=HG;else{c=mix(SW,DK,h1);c=mix(c,SCHIRM,smoothstep(.55,.75,r));}}
  else if(g<2.5){if(un)c=HG*1.3;else if(ar>9.5){c=mix(SW,RU*.95,smoothstep(.18,.42,ax+.06*(h1-.5)));}else if(ar<1.5)c=DK;else if(ar<3.5){c=mix(SW,DK,h1);c=mix(c,SAUM,smoothstep(.6,.85,r));c=mix(c,WS,smoothstep(.77,.81,y));}else{c=mix(DK,RU,smoothstep(.2,.7,r));}}
  else if(g<3.5)c=mix(WS*.6,HG,hs(vec2(z,5.))*.6);
  else if(g<4.5){if(i>4.5){c=AU*(un?.95:1.);if(!un)c=mix(c,SW,step(x,0.)*smoothstep(.15,.4,r)*(1.-smoothstep(.55,.75,y)));}else{c=un?DK*1.8:mix(SW,DK,h1);if(!un)c=mix(c,SAUM,smoothstep(.7,.92,r)*.7);if(i>3.5)c=mix(c,AU,smoothstep(.72,.85,y));}}
  else if(g<5.5)c=un?HG:DK;
`,
    schaft: [.025, .018, .010], bauch: P.hautfarbe || [.55, .46, .28], lid: [[.03, .02, .012], [.20, .15, .07]], glanz: [.38, .36, .32], hornglanz: .3,
    rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
  };
  const g = P.bezug || 15, G = drossel({ ...koerper, ...P.koerper, kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: P.saat,
    schnabelform: P.schnabel, schnabelfarbe: (t, h, o) => V.mi((o ? P.oben : P.unten)[0], (o ? P.oben : P.unten)[1], auf(.45, .95, t)),
    iris: [34, 22, 16], pupille: .72, lippe: P.unten[1], ring: P.ring, horn: P.oben[0], spitz: P.oben[1], beinfarbe: P.bein,
    schwanz: P.schwanz, schwanzbreit: 1.2, stufe: -.03, faecher: 30, spann: P.spann * 27 / g, vh: { laufen: 1, schritt: { nick: .6 }, schwanzwippen: .6, wippweit: .2, bogenflug: .6, flink: 2, schlag: 13, nick: -.2, lied: P.lied },
    ansichten: { seite: [0, 3, [-3, 13.5, 0], 25.5, {}], links: [180, 3, [-3, 13.5, 0], 25.5, {}], schraeg: [38, 6, [-2, 13.5, 0], 25.5, { kd: -.2 }], schulter: [-38, 12, [-2, 13.5, 0], 25.5, { kd: .9 }] } }, kleid);
  G.fl.buerzelAr = 10; stutz(G, .55); binden(G);
  G.bein.hinten = [G.bein.hinten[0] * P.kralle[0] / 2, G.bein.hinten[1] * P.kralle[1]];
  G.bein.kralle = P.krallfarbe || [96, 72, 56];
  return { name: P.name, laenge_cm: P.laenge, spannweite_cm: P.spann, bezug_cm: g, mcm: +(16 / P.laenge).toFixed(4), ...G, glsl: GLSL };
};
module.exports = kleid => pieper({}, kleid);
Object.assign(module.exports, { pieper, koerper });
