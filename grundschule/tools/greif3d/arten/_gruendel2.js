/* Gemeinsames von Schnatter-, Pfeif-, Spieß- und Mandarinente (keine eigene Art): Muster der großen Federn und kleine Helfer. */
"use strict";
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
/* f: Farben { HS Handschwingen, RU Rücken, RA Rand, DU dunkel, DE Decken, WE weiß, SZ schwarz }, weitere Namen als Konstanten.
   Teile als GLSL (setzen c): arm (Armschwingen), schirm, schulter, buerzel, gross (große Decken), decken (übrige), schwanz */
const glsl = (f, t, extra = {}) => ({
  konst: "const vec3 " + Object.entries({ WE: [232, 230, 224], SZ: [20, 22, 26], ...f }).map(([n, c]) => n + "=" + L3(c)).join(",") + ";",
  muster: `
  if(g<.5){c=un?mix(HS*1.9,HS*1.3,smoothstep(.3,1.,y)):mix(HS*1.15,HS*.8,smoothstep(.4,1.,y)+.3*step(0.,x));}
  else if(g<1.5){if(un)c=mix(HS*2.2,HS*1.6,y);else{${t.arm}}}
  else if(g>5.5&&g<7.5){${t.schirm}}
  else if(g<2.5){float h1=hs(vec2(z,3.));
    if(ar>4.5&&ar<5.5){${t.schulter}}
    else if(ar>9.5){${t.buerzel}}
    else if(ar<1.5)c=mix(HS*1.1,HS*.85,y);
    else if(ar<2.5){${t.gross}}
    else{${t.decken}}}
  else if(g<3.5)c=mix(WE*.86,WE*.72,hs(vec2(z,5.)));
  else if(g<4.5){${t.schwanz}}
  else c=mix(HS,DE,.4);
`,
  schaft: [.30, .26, .20], bauch: [.42, .40, .36], lid: [[.10, .07, .045], [.22, .16, .10]], glanz: [1, 1, 1], hornglanz: .55,
  rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11], ...extra
});
/* gesprenkeltes Braun der Weibchen: HE Grund, SA hell, DU dunkel */
const weibchen = ({ HE, SA, DU, BAUCH, kopf }, { V, auf, mi }) => o => {
  const { teil, x, y, u, v, z, r } = o;
  if (teil === "kopf" || teil === "hals" && y > -6) return kopf(o);
  if (teil === "steiss" || teil === "buerzel") return { c: V.mi(HE, SA, z), typ: 1, mc: DU, w: 1.2, rand: SA, randb: .1, franse: .3, breit: .42, heb: .06 };
  if (teil === "ruecken") return { c: V.mi(DU, V.mi(DU, HE, .35), z), typ: 0, rand: V.mi(SA, HE, z), randb: .20, franse: .3, breit: .44, heb: .1 };
  if (teil === "hose") return { c: V.mi(HE, SA, z), typ: 1, mc: DU, w: 1, franse: .7, breit: .34, heb: .16 };
  const bauch = auf(-.35, -.75, v) * auf(5.2, 4.4, u), c = V.mi(V.mi(HE, SA, z * .7), BAUCH || SA, bauch);
  return { c, typ: z > .15 + .7 * bauch ? 1 : 0, mc: V.mi(DU, HE, z * .4), w: mi(.8, 1.3, auf(3.5, 6, u)), rand: V.mi(SA, BAUCH || SA, bauch), randb: .12, franse: .35, breit: .46, heb: .12 };
};
/* kürzere Federn an den Farbgrenzen des Rumpfes (Lage u), damit die Kante klar bleibt */
const kanten = (...K) => ({ u, v, kopf, L }) => kopf < .5 && K.some(k => Math.abs(u - .25 * v - k) < .32) ? L * .62 : L;
module.exports = { L3, glsl, weibchen, kanten };
