/* Gemeinsames der Lappentaucher und des Sterntauchers, keine eigene Art. Baut auf _schwimmer.js auf: Dolchschnabel, flacher Schädel, fast kein Schwanz (weiches Büschel), tief im Wasser,
   Beine ganz hinten, breite Zehen ohne Schwimmhaut. T gibt Körper (achse), Kopf, Schnabel, farbe(o), Flügeltöne und eigene Federn an */
"use strict";
const { auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js");
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
/* Kopf im Kopfmaß: flacher, länglicher Schädel, Stirn läuft in den Schnabel. hoch: Scheitel höher, stirn: steile Stirn, dick: Breite */
const schaedel = ({ hoch = 0, stirn = 0, dick = 1, gipfel = 6.2, wange = 1, kragen = 0, eck = 0 } = {}) => (p, { kugel, kegel, weich }) => {
  let d = kugel(p, [6.0, 33.15, 0], [3.3, 2.5, 2.2 * dick], -.06);
  d = weich(d, kugel(p, [5.9, 32.0, 0], [2.9 * wange, 2.45, 2.25 * dick], 0), 1.2);
  if (hoch) d = weich(d, kugel(p, [gipfel, 34.1 + hoch * .5, 0], [2.0, 1.5 + hoch * .5, 1.6 * dick], 0), 1.0);
  if (stirn) d = weich(d, kugel(p, [8.0, 33.6 + stirn * .5, 0], [1.6, 1.4 + stirn * .4, 1.4 * dick], 0), .8);
  /* voller Backenkragen, leicht eckiger Hinterkopf */
  if (kragen) d = weich(d, kugel([p[0], p[1], Math.abs(p[2])], [4.3, 32.3, .7], [2.0 * kragen, 2.8 * kragen, 2.3 * kragen], -.25), .9);
  if (eck) d = weich(d, kugel(p, [4.3, 34.2, 0], [1.6, 1.3, 1.7 * dick], 0), .7 * eck);
  return weich(d, kegel(p, [6.8, 32.75, 0], [10.3, 32.3, 0], 2.05 * dick, .72)[0], 1.0);
};
/* Federbüschel aus einzelnen Federn. Orte im Kopfmaß, liste [[x, y, z, dx, dy, dz, L, farbe, B]], beide Seiten */
const bueschel = liste => ({ W, KK, normal, feld }) => liste.flatMap(([x, y, z, dx, dy, dz, L, c, extra]) => [1, -1].map(s => {
  let p = W([x, y, z * s]); for (let i = 0; i < 8; i++) p = V.p(p, normal(p), -(feld(p) - (extra?.ab ?? -.05)) * .8);
  const d = V.e([dx, dy, dz * s]), n = V.e(V.p(normal(p), [0, .2, 0]));
  return [p, { d, n, L: L * KK, fall: -.2, f: { c, rand: c, randb: 0, typ: 0, franse: .9, breit: .2, heb: .06, ...extra } }];
}));
module.exports = (T, kleid) => {
  const F = T.fluegel, gew = { gruendeln: 0, picken: 0, tauchen: 4.5, schwimmen: 5, putzen: 2, fluegelschlagen: .4, schuetteln: .5, ...T.gewichte };
  const sp = T.spann, k = sp / 46;
  const S = {
    achse: T.achse, sk: { HALS_LANG: T.halslang ?? true, HUEFTE: [-9, 11.5], KNIE: [-8.0, 9.2, 3.0], FERSE: [-12.6, 5.4, 2.8], FUSS: [-10.4, .45, 3.0], ...T.sk },
    flanke: { m: [-3.5, 12.6, 3.0], r: [11.5, 5.2, 4.6], ...T.flanke }, schwanzrichtung: [-1, .04], wl: T.wl ?? 13,
    kopfmitte: T.km, kopf: T.kk || 1, halsdick: T.halsdick ?? .8, kopfneig: T.kopfneig || 0, schaedel: schaedel(T.schaedel),
    augenort: T.augenort || [8.0, 33.35], auge: T.auge || .52, iris: T.iris, pupille: T.pupille || .45, ring: T.ring || [30, 26, 24], ringbreit: .5,
    schnabelform: T.schnabel, schnabelfarbe: T.schnabelfarbe, winkel: 9.1, lippe: T.lippe || [70, 46, 40], kopffedern: T.kopffedern || 1,
    farbe: T.farbe, zusatz: T.zusatz, federn: T.federn || .95,
    /* Schwanz nur als weiches Büschel */
    schwanz: T.schwanz || 2.6, schwanzbreit: .8, faecher: 30, federzahl: 10, stufe: .05, schwanzdecken: T.schwanzdecken || .72,
    /* schmale, kurze Flügel, angelegt unter den Flanken- und Schulterfedern */
    arm: .84 * k * (T.arm || 1), hand: .98 * k, tief: T.tief || .54, spann: sp, fbreit: .8, flz: T.flz || .74, flrichtung: T.flrichtung, bug: T.bug, laenge: T.laenge,
    beinfarbe: T.beinfarbe || [78, 82, 64], kralle: [50, 50, 44], schwimmhaut: false, lauf: .9,
    zehen: [[.55, 5.0], [0, 5.4], [-.55, 4.4]], bein: { zehR: [.62, .5, .14], krallen: [.3, .3, .3], hinterzehe: [.9, .4] },
    taucht: true, gewichte: gew, vh: T.vh, saat: T.saat
  };
  const G = F, GLSL = {
    konst: `const vec3 HS=${L3(G.hand)},DE=${L3(G.deck)},RU=${L3(G.ruecken)},RA=${L3(G.rand)},SW=${L3(G.spiegel || G.hand)},UF=${L3(G.unter || [222, 220, 214])},ST=${L3(G.schwanz || G.ruecken)},PT=${L3(G.punkt || G.ruecken)};`,
    muster: `
  if(g<.5){c=un?mix(HS*1.8,HS*1.3,smoothstep(.3,1.,y)):mix(HS,HS*.75,smoothstep(.4,1.,y));}
  else if(g<1.5){if(un)c=mix(UF,UF*.9,y);else c=mix(DE,mix(SW,SW*.9,y),smoothstep(.5,1.5,i)*(1.-smoothstep(6.5,7.5,i)));}
  else if(g>5.5&&g<7.5){c=mix(RU,RA,smoothstep(.6,.95,r)*.5);${G.punkt ? "c=mix(c,PT,step(.8,fract(y*7.))*step(.45,abs(ax/max(pr,.05)))*step(abs(ax/max(pr,.05)),.72)*.85);" : ""}}
  else if(g<2.5){float h1=hs(vec2(z,3.));
    if(ar>4.5&&ar<5.5){c=mix(RU*1.05,RU*.75,h1);c=mix(c,RA,smoothstep(.8,.95,kr)*.45);${G.punkt ? "c=mix(c,PT,step(.78,fract(y*6.+h1))*step(.4,abs(ax/max(pr,.05)))*step(abs(ax/max(pr,.05)),.68)*.9);" : ""}}
    else if(ar>9.5){c=mix(RU,RA,smoothstep(.7,.95,kr)*.4);}
    else c=mix(DE,DE*.82,h1);}
  else if(g<3.5)c=mix(UF,UF*.85,hs(vec2(z,5.)));
  else if(g<4.5){c=mix(ST,ST*1.25,smoothstep(.55,.9,r));}
  else c=DE;
`,
    schaft: [.20, .16, .12], bauch: [.62, .60, .56], lid: [[.02, .016, .014], [.06, .045, .035]], glanz: [.85, .9, 1], hornglanz: .5,
    rund: [.3, .32, .40, .42, .34, .40], kerbe: [1, 1, .5, .6, 1], atem: [16, 10]
  };
  const R = schwimmer(S, kleid), alt = R.K.knochen, HA = R.K.SK.HALS_A[0];
  /* Der hohe Rücken gehört zum Rumpf: das Gerüst zählt ihn sonst zum Hals, dann ziehen sich die Rückenfedern beim Tauchen und im Flug zu langen Strichen */
  R.K.knochen = (p, seite) => { const r = alt(p, seite); if (r[0] >= 6 || r[1] >= 8 || R.K.kopf(p) < 1.6) return r; const w = auf(HA - 3.5, HA + .5, p[0]); return w >= 1 ? r : [0, r[2] > .5 ? r[1] : r[0], w]; };
  /* mehr Rand, wenn das Heck sonst angeschnitten wird */
  if (T.rand) { R.app.box[0][0] -= 2; for (const n of ["nass", "nassl", "nass3", "nassv", "nassh", "nasso", "seite", "links", "schraeg"]) R.ansichten[n][3] *= T.rand; }
  return { spannweite_cm: T.spannweite_cm, laenge_cm: T.laenge_cm, mcm: T.mcm, name: T.name, ...R, glsl: GLSL };
};
module.exports.bueschel = bueschel;
