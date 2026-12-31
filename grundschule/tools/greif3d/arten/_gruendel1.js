/* Gemeinsames der kleinen Gründelenten (Krickente, Knäkente, Löffelente): braungeflecktes Kleid der Weibchen und Schlichtkleider, Flügel- und Schwanzmuster. Keine eigene Art. */
"use strict";
const { auf, V } = require("../rechnen.js");
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;

/* Braungeflecktes Federkleid. P: dunkel, mittel, hell, saum; gesicht(o, c) färbt den Kopf um */
const braun = P => o => {
  const { teil, x, y, u, v, z, r, q } = o, DU = P.dunkel, HE = P.hell, SA = P.saum;
  if (teil === "kopf" || teil === "hals" && y > -5.5) {
    let c = V.mi(P.kopf || HE, SA, .2 + .6 * z), typ = 1, mc = DU;
    const g = P.gesicht({ x, y, z, r, c }); if (g) { c = g.c; typ = g.typ ?? 0; mc = g.mc || DU; }
    return { c, typ, mc, w: 1.3, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  /* heller Keil seitlich am Schwanz (Krickenten-Weibchen) */
  if (P.keil && u < 2 && teil !== "ruecken" && teil !== "buerzel" && (u < .5 ? teil === "steiss" && q > .5 : v > -.5 + .1 * u && v < .08 - .1 * u)) return { c: P.keil, typ: 0, franse: .35, breit: .4, heb: .06 };
  /* dunkle Federmitte mit hellem Saum: Schuppen, zum Bauch hin heller und glatter */
  const feder = (mitte, saum, randb, breit) => ({ c: mitte, typ: 0, rand: saum, randb, franse: .3, breit, heb: .08 });
  if (teil === "steiss" || teil === "buerzel") return feder(V.mi(teil === "steiss" && P.heck && q > .75 ? P.heck : DU, P.mittel, z * .6), V.mi(SA, P.mittel, .3), .24, .4);
  if (teil === "ruecken") return feder(V.mi(DU, P.mittel, z * .25), V.mi(SA, P.mittel, .45), .2, .44);
  const bauch = auf(-.5, -.9, v);
  return feder(V.mi(V.mi(DU, P.mittel, .2 + .4 * z), P.bauch || SA, bauch * .8), V.mi(SA, HE, .4 + .4 * z), .34, .36);
};

/* Flügel, Schultern, Schwanz. F: hs Handschwingen, deck, spiegel [zwei Farben], vorn/hinten Binden (Farbe), schulter (GLSL), schirm, schwanz, buerzel, unter */
const glsl = (F, mehr) => ({
  konst: `const vec3 WE=${L3([232, 230, 224])},SZ=${L3([20, 22, 26])},HS=${L3(F.hs)},DE=${L3(F.deck)},SP=${L3(F.spiegel[0])},SV=${L3(F.spiegel[1])},VB=${L3(F.vorn)},HB_=${L3(F.hinten)},RU=${L3(F.rueck)},RA=${L3(F.rand)},DU=${L3(F.dunkel)},BD=${L3(F.bug || F.deck)};`,
  muster: `
  if(g<.5){c=un?mix(HS*1.9,HS*1.3,smoothstep(.3,1.,y)):mix(HS*1.15,HS*.8,smoothstep(.4,1.,y)+.3*step(0.,x));}
  else if(g<1.5){if(un)c=mix(HS*2.2,HS*1.6,y);else{float sp=smoothstep(.5,1.5,i);c=mix(HS,mix(SP,SV,smoothstep(.2,.9,ax)*.5+.3*hs(vec2(z,1.))),sp);c=mix(c,SZ,smoothstep(.74,.80,y)*sp);c=mix(c,HB_,smoothstep(.87,.91,y)*sp);glz=2.0;}}
  else if(g>5.5&&g<7.5){c=${F.schirm || "mix(mix(RU,RA,smoothstep(.6,.95,r)*.3),DU,.35+.3*smoothstep(.5,.1,ax))"};}
  else if(g<2.5){float h1=hs(vec2(z,3.));
    if(ar>4.5&&ar<5.5){${F.schulter}}
    else if(ar>9.5){c=${F.buerzel};}
    else if(ar<1.5)c=mix(HS*1.1,HS*.85,y);
    else if(ar<2.5){c=DE;c=mix(c,VB,smoothstep(.58,.64,y));}
    else{c=mix(DE,BD,.4+.6*h1);c=mix(c,RA,smoothstep(.82,.97,kr)*.2);${F.vorderfl || ""}}}
  else if(g<3.5)c=mix(WE*.86,WE*.72,hs(vec2(z,5.)));
  else if(g<4.5){${F.schwanz}}
  else c=mix(HS,DE,.4);
`,
  schaft: [.30, .26, .20], rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11], ...mehr
});
const SCHULTER_BRAUN = "c=mix(DU,RU,h1*.6);c=mix(c,mix(RU,RA,.6),smoothstep(.84,.95,kr));";
const SCHWANZ_BRAUN = "c=mix(RU*1.1,RA,smoothstep(.55,.85,r));c=mix(c,RA,smoothstep(.2,.0,abs(fract(y*3.)-.5)-.18)*.4);";
/* Abstand eines Kopfpunkts (vom Auge aus) zu einem Linienzug [[x, y], …], dazu die Lage 0 bis 1 daran */
function zug(x, y, P) {
  let d = 1e9, t = 0; for (let i = 1; i < P.length; i++) { const [ax, ay] = P[i - 1], bx = P[i][0] - ax, by = P[i][1] - ay, s = Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by))), e = Math.hypot(x - ax - s * bx, y - ay - s * by); if (e < d) { d = e; t = (i - 1 + s) / (P.length - 1); } }
  return [d, t];
}
/* Schulterfedern nach ihrer Lage färben statt nach Zufall: i = wahl(u Mitte der Feder, Höhe als Winkel, 0 seitlich, 1.5 oben). Und eigene lange Federn auf der Hülle: [u, Winkel] Anfang und Ende */
const huelle = art => globalThis.Greif3d.huellen(art.fl).quer;
function lagen(art, wahl) {
  const quer = huelle(art);
  for (const f of art.fl.SCHULTER) { const u = (f.a[0] + f.b[0]) / 2, w = (f.a[1] + f.b[1]) / 2; let best = 0, d = 1e9; for (let a = -.8; a <= 1.6; a += .02) { const e = Math.abs(quer(Math.max(0, u), a) - w); if (e < d) { d = e; best = a; } } f.i = wahl(u, best); }
}
function feder(art, i, [u0, a0], [u1, a1], B, h) {
  const quer = huelle(art);
  art.fl.SCHULTER.push({ a: [u0, quer(Math.max(0, u0), a0)], b: [u1, quer(Math.max(0, u1), a1)], h, B, r: 4, i });
}
module.exports = { braun, glsl, zug, lagen, feder, L3, SCHULTER_BRAUN, SCHWANZ_BRAUN };
