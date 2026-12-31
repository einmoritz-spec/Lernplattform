/* Gemeinsames der Gänse (keine eigene Art), baut auf _schwimmer.js auf: höher auf kräftigen Beinen, schwerer Körper, langer Hals, kurzer hoher Keilschnabel.
   Die Art gibt an: km [x, y] Kopfmitte, kopf (Größe), dick (Halsdicke), rumpf (Breite), schnabel (Teile von schnabelform), farbe(o), furchen (Stärke der Halsriefen),
   toene { rueck, saum, deck, hand, arm, vorn, schwanz, schwanzende, unten (sRGB), band (1 = Nonnengans: schwarze Binde mit weißem Saum) } für die großen Federn,
   dazu alles, was _schwimmer.js kennt. */
"use strict";
const { auf, V, mi, klemm } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js");
const A5 = [9.4, 21.8];
/* weißes Heck: Grenze läuft vom Bauch schräg nach hinten oben unter den Flügel */
const heck = ({ teil, p, r }, vor = -7.5) => teil !== "kopf" && teil !== "hals" && p[0] < vor - (p[1] - 16) * .75 + (r - .5) * 1.2;
/* helle Querbänder an den Flanken */
const quer = ({ p, r }, w = 1.7) => auf(.2, .8, Math.sin(p[0] * w + (p[1] - 18) * .5 + (r - .5) * .7));
/* wie weit vorn liegt die Halsmitte in dieser Höhe */
const halsmitte = km => { const P = [A5, [A5[0] + (km[0] - A5[0]) * .50, A5[1] + (km[1] - A5[1]) * .32], [A5[0] + (km[0] - .7 - A5[0]) * .80, A5[1] + (km[1] - 1 - A5[1]) * .66], [km[0] - .7, km[1] - 1]]; return y => { let i = 0; while (i < 2 && y > P[i + 1][1]) i++; return mi(P[i][0], P[i + 1][0], klemm((y - P[i][1]) / (P[i + 1][1] - P[i][1]))); }; };
function gans(G, kleid) {
  const km = G.km || [15.6, 39], KK = G.kopf || .9, D = G.dick || 1, BR = G.rumpf || 1, T = G.toene, hm = halsmitte(km), hals = (km[1] - A5[1]) / 16.2;
  const P = [A5, [A5[0] + (km[0] - A5[0]) * .50, A5[1] + (km[1] - A5[1]) * .32], [A5[0] + (km[0] - .7 - A5[0]) * .80, A5[1] + (km[1] - 1 - A5[1]) * .66]];
  const achse = [[-13.0, 20.2, 1.6, 2.2, 2.7], [-10, 19.5, 3.5, 4.3, 5.2], [-5.9, 18.9, 5.9, 7.1, 7.6], [-1, 18.8, 7.5, 8.6, 9.0], [5.2, 19.3, 7.6, 9.2, 8.9], [A5[0] + .3, A5[1] - .2, 6.0, 8.4, 7.2], [...P[1], 3.0 * D, 3.3 * D, 3.15 * D], [...P[2], 2.15 * D, 2.25 * D, 2.2 * D]];
  /* Halsriefen: senkrechte Rillen rund um den Hals, im Gefieder dunkler und kürzer */
  const rille = p => { const a = Math.atan2(Math.abs(p[2]), p[0] - hm(p[1])); return auf(.0, .75, Math.sin(a * 13 + p[1] * .22)) * auf(25, 28.5, p[1]) * auf(km[1] - 1.8, km[1] - 4.5, p[1]); };
  const farbe = o => G.farbe({ ...o, mitte2: hm(o.p[1]), rille: G.furchen && (o.teil === "hals" || o.teil === "kopf") ? rille(o.p) * G.furchen : 0, hoch: (o.p[1] - A5[1]) / (km[1] - A5[1]) });
  const SB = { x: 9.0, lang: 5.6, ab: 9.3, rund: .84, eck: .80, kante: [[0, 0], [.35, -.30], [.75, -.55], [1, -.85]], oben: [[0, 3.05], [.18, 2.4], [.42, 1.65], [.68, 1.12], [.86, .86], [1, .55]], unten: [[0, 1.15], [.3, .95], [.7, .62], [1, .36]], breit: [[0, 1.65], [.3, 1.38], [.6, 1.14], [.85, .98], [1, .80]], ...G.schnabel };
  /* Kopf länglich und flach, die Stirn läuft in den hohen Schnabel aus */
  const schaedel = (p, { kugel, kegel, weich }) => { const q = [p[0], p[1], Math.abs(p[2])];
    let d = kugel(p, [5.9, 33.9, 0], [3.7, 2.85, 2.6], -.05); d = weich(d, kugel(p, [6.3, 32.2, 0], [3.3, 2.6, 2.6], -.05), 1.4); d = weich(d, kugel(p, [8.1, 33.2, 0], [2.3, 1.85, 2.0], -.38), 1.3);
    d = weich(d, kegel(p, [8.4, 32.9, 0], [SB.ab + .1, 32.75, 0], 1.8, Math.max(.8, SB.breit[0][1] * .92))[0], .8);
    return -weich(-d, kugel(q, [7.75, 34.05, 2.75], [1.1, .7, .7], 0), .5); };
  /* Flanken: große breite Federn in schrägen Reihen, dunkle Mitte, heller Endsaum, wenig Zufall. Sie liegen über dem Kleingefieder. flanken = { c, saum, randb, farbe(x, y) → eigene Farbe oder nichts } */
  const flankenfedern = ({ normal, haft }) => { const F = G.flanken, R = []; if (!F) return R;
    [11.6, 13.2, 14.8, 16.3, 17.8, 19.2, 20.4].forEach((y0, r) => { for (let i = 0; i < 11; i++) for (const s of [1, -1]) {
      const x = 8.6 - i * 1.9 + (r % 2) * .95 + r * .12, y = y0 + .10 * i; if (x < -7.6 - (y - 16) * .7 || x > 9.6 - (y - 16) * .45) continue;
      let p = haft([x, y, s * 12]); const n = normal(p); p = V.p(p, n, .16 + .012 * r);
      const own = F.farbe?.(x, y), c = own || F.c, d = V.e(V.p([-1, -.20, 0], n, .09 + V.k([1, .20, 0], n)));
      R.push([p, { d, n, L: 3.5, fall: 0, f: { c: V.m(c, 1 + .03 * Math.sin(i * 12.9 + r * 7.7)), rand: own ? V.mi(own, F.saum, .12) : V.mi(F.saum, c, F.vornmatt ? auf(-4, 5, x) * F.vornmatt : 0), randb: F.randb ?? .2, mc: c, typ: 0, franse: .08, breit: .50, heb: 0 } }]); } });
    return R; };
  /* Halsfleck der Ringelgans: Halbring aus feinen Strichen an beiden Halsseiten */
  const halsstriche = ({ normal, haft }) => { const F = G.halsring, R = []; if (!F) return R;
    const y = A5[1] + F.hoch * (km[1] - A5[1]), cx = hm(y);
    for (let i = 0; i < F.n; i++) for (const s of [1, -1]) for (let k = 0; k < 1; k++) {
      const a = .75 + 1.45 * i / (F.n - 1), yy = y + .45 * (a - 1.4) ** 2 - k * .55 + (i % 2) * .12; let p = haft([cx + Math.cos(a) * 3, yy, s * Math.sin(a) * 3]); const n = normal(p); p = V.p(p, n, .30 - .06 * k);
      const d = V.e(V.p([-.25, -1, 0], n, -V.k([-.25, -1, 0], n))); R.push([p, { d, n, L: 1.15 + .25 * (i % 3 === 0), fall: 0, f: { c: [228, 226, 220], rand: [228, 226, 220], mc: [228, 226, 220], randb: 0, typ: 0, franse: .15, breit: .13, heb: 0 } }]); }
    return R; };
  const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
  const GLSL = {
    konst: `const vec3 RU=${L3(T.rueck)},SM=${L3(T.saum)},DE=${L3(T.deck)},HA=${L3(T.hand)},AS_=${L3(T.arm || T.hand)},VO=${L3(T.vorn || T.deck)},SW=${L3(T.schwanz)},SE=${L3(T.schwanzende)},UN=${L3(T.unten)},WS=${L3([236, 233, 226])},SZ=${L3([26, 26, 28])};
      vec3 querbinde(vec3 grau,float s){float f=fract(s/4.3);vec3 c=mix(grau,SZ,smoothstep(.36,.44,f));return mix(c,SM,smoothstep(.77,.81,f)*(1.-smoothstep(.96,1.,f)));}`,
    muster: `
  if(g<.5){c=un?mix(UN*.6,UN*.45,y):mix(HA*1.15,HA*.8,smoothstep(.4,1.,y)+.3*step(0.,x));}
  else if(g<1.5){if(un)c=mix(UN*.7,UN*.55,y);else{c=AS_;c=mix(c,SM,smoothstep(.72,.95,kr)*.8);}}
  else if(g>5.5&&g<7.5){/* Schirmfedern */c=mix(RU,RU*.75,smoothstep(.4,.1,ax));${T.band ? "c=querbinde(DE,i-(1.-y)*vL-ax*ax*.5);" : "c=mix(c,SM,smoothstep(.76,.93,kr)*.85);"}}
  else if(g<2.5){float h1=hs(vec2(z,3.));
    if(ar>9.5)c=mix(WS,WS*.86,h1);
    else if(un)c=mix(UN,UN*1.12,h1);
    else if(ar<1.5)c=mix(VO*.9,VO*.75,y);
    else{c=ar<4.5&&ar>2.5?mix(VO,RU,smoothstep(2.5,4.5,ar)):mix(RU,DE,h1);${T.band ? "if(ar>1.5)c=querbinde(DE,i-(1.-y)*vL-ax*ax*.5);" : "c=mix(c,c*.72,smoothstep(.45,.75,y)*.6);c=mix(c,SM,smoothstep(.73,.9,kr)*.92);"}}}
  else if(g<3.5)c=mix(UN,UN*.85,hs(vec2(z,5.)));
  else if(g<4.5){c=mix(SW,SE,smoothstep(.52,.72,r));c=mix(c,SE,smoothstep(.5,1.,abs(y-.5)*2.)*.3);}
  else c=mix(HA,DE,.4);
`,
    schaft: T.schaft || [.24, .21, .18], bauch: T.bauch || [.42, .39, .34], lid: T.lid || [[.10, .07, .045], [.22, .16, .10]], glanz: [1, 1, 1], hornglanz: .45,
    rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11]
  };
  const art = schwimmer({
    achse, halsdick: .92, zusatz: o => [...flankenfedern(o), ...halsstriche(o)], breit: BR, kopfmitte: km, kopf: KK, kopfbreit: 1, schaedel, schnabelform: SB, augenort: [7.55, 34.05], auge: G.auge || .50, winkel: 8.9,
    flanke: { m: [.0, 16.8, 3.9], r: [11.8, 6.2, 5.9] }, wl: 15.2, federn: 1.02, halsstreck: 1.0, schenkel: 2.5, lauf: 1.85, fuss: 1.08, haut: .9, masche: .45,
    bug: [9.0, 22.6], flz: .90, flhoch: 1.04, flbreit: 1.04, fbreit: .90, arm: 1.04, hand: 1.20, tief: .80, schulter: 1.08, schultertief: .05, schulterbreit: 1.08,
    schwanz: 8.4, schwanzbreit: 1.5, faecher: 40, gruendelt: true, gewichte: { tauchen: 0, gruendeln: 2, picken: 1.6, schwimmen: 5 },
    /* Füße im Flug dicht unter den Schwanz, Kopf beim Putzen und Schlafen weit zurück und tief (langer Hals) */
    ...G, vh: { flugfuss: [[-12.4, 1.8, 1.4], [7.0, -9.0, 3.0]], putz: { brust: { hv: .5, hh: -9.5, kn: -1.3 }, schulter: { hv: -8.5, hh: -11, hs: 4 }, ruecken: { hv: -11.5 * hals, hh: -9.2 * hals, hs: 2.6, kn: -.55 }, fluegel: { hv: -5, hh: -13, hs: 5 } }, ...G.vh }, farbe, schnabelfarbe: G.schnabelfarbe, schnabelform: SB, kopf: KK, breit: BR, sk: { HUEFTE: [-1.5, 17.2], KNIE: [.4, 13.4, 4.0], FERSE: [-2.4, 7.2, 3.6], FUSS: [.4, .45, 3.6], HALS_LANG: true, HALS_TA: [.55, .84], HALS_TH: [.20, .98], ...G.sk },
    laenge: ({ p, l, u, v, kopf, L }) => { const max = G.kurz?.({ p, l, u, kopf }); if (max) L = Math.min(L, max); /* unter den Flankenfedern kurz und glatt, damit nichts durchsticht */ if (G.flanken && kopf < .5 && u < 5 && v < .45 && p[0] < 9 && p[1] < 21) L = Math.min(L, 1.5); /* oben am Halsansatz kurz und anliegend, sonst sträubt sich beim Weiden ein Buckel */ if (kopf < .5 && u > 4.6 && u <= 5.7 && v > .35) return L * .65; if (kopf < .5 && u > 5.7) return Math.min(L, 1.35) * (1 - .35 * (G.furchen ? rille(p) : 0)); return L; },
  }, kleid);
  /* beim Weiden soll der Schnabel den Boden nur berühren */
  art.vh.weide = [art.vh.weide[0], art.vh.weide[1] + (G.weidehoch ?? 0), ...art.vh.weide.slice(2)];
  /* der gestreckte Hals braucht in der Flugansicht von der Seite etwas mehr Platz */
  const F = art.ansichten.flugs; art.ansichten.flugs = [F[0], F[1], [F[2][0] + 2, F[2][1], 0], 35, F[4]];
  for (const n of ["seite", "nass", "nass3"]) { const A = art.ansichten[n]; art.ansichten[n] = [A[0], A[1], [A[2][0] - .8, A[2][1], A[2][2]], A[3] * 1.07, A[4]]; }
  /* angelegt verschwinden die Enden der Armschwingen und Schirmfedern unter den Schulterfedern, sonst liegen hinten kurze Bündel quer */
  /* Schulterfedern etwas breiter, in der Binde der Nonnengans deckt jede Reihe die nächste zu ruhigen Querbändern */
  if (T.band) for (const f of art.fl.SCHULTER) f.B *= 1.3;
  /* Nonnengans: die Binden richten sich nach dem Ort am Körper, nicht nach der einzelnen Feder. Jede große Feder merkt sich dafür in i, wo ihre Spitze angelegt liegt */
  if (T.band) { for (const f of art.fl.SCHULTER) f.i = f.b[0]; for (const f of art.fl.FEDERN) if (f.g === 2 || f.g === 6) f.i = f.z.b[0]; }
  for (const f of art.fl.FEDERN) if (f.g === 1 || f.g === 6) f.z = { a: f.z.a, b: [f.z.a[0] + (f.z.b[0] - f.z.a[0]) * .72, f.z.a[1] + (f.z.b[1] - f.z.a[1]) * .45], h: f.z.h * .3 };
  return { ...art, glsl: GLSL, ...(km[1] + 3.9 * KK > 40.4 ? { fein: 550 } : {}) };
}
module.exports = { gans, heck, quer };
