/* Blässgans, Gerüst in _gaense.js. Dunkler und brauner als die Graugans, weiße Blesse rund um den Schnabelansatz bis auf die Stirn, rosa Schnabel, unregelmäßige schwarze Querbänder am Bauch, weißes Heck,
   orange Beine. Altvogel; Männchen und Weibchen gleich. */
"use strict";
const { auf, V, klemm } = require("../rechnen.js"), { gans, heck, quer } = require("./_gaense.js");
function farbe(o) {
  const { teil, x, y, p, u, v, z, r, rille, hoch } = o, M = V.mi;
  if (teil === "kopf" || teil === "hals") {
    /* Blesse: Stirn und Zügel vor einer Linie, die schräg zum Mundwinkel läuft */
    if (teil === "kopf" && x > .72 - .45 * klemm(y, -.4, 1.3) + (r - .5) * .2 && y > -1.35 && y < 1.75) return { c: [240, 238, 232], typ: 0, franse: .3, breit: .4, heb: .02 };
    let c = M([84, 70, 60], [122, 110, 100], auf(.85, .35, hoch));
    if (teil === "kopf") c = M(c, [66, 54, 46], Math.max(auf(.2, 1.6, y) * .6, auf(-1.2, .6, x) * .55));
    c = M(c, [50, 42, 37], rille * .55);
    c = M(c, [158, 148, 136], auf(.34, .08, hoch));
    return { c: M(c, V.m(c, 1.12), z * .6), typ: 0, franse: .7, breit: .24, heb: .04, kehle: auf(-1.2, -2.2, y) };
  }
  if (heck(o)) return { c: M([238, 236, 230], [222, 219, 210], z), typ: 0, franse: .5, breit: .4, heb: .08 };
  if (teil === "ruecken") return { c: M([78, 66, 56], [92, 79, 68], z), rand: [156, 143, 126], randb: .12, typ: 0, franse: .25, breit: .46, heb: .08 };
  /* Bauchbänder: breite, unregelmäßig unterbrochene schwarze Flecken quer unter dem Bauch bis auf die untere Brust */
  const bi = auf(.1, .45, Math.sin(p[0] * 1.35 + Math.sin(p[1] * .9 + p[2] * .5) * 1.3 + (r - .5) * 1.4)) * auf(19.6 + (r - .5) * 3, 16.8, p[1]) * auf(-7.5, -4.5, p[0]) * auf(13.5, 11, p[0]);
  if (bi > .5) return { c: M([30, 26, 24], [46, 40, 36], z), typ: 0, franse: .4, breit: .46, heb: .06 };
  if (teil === "hose") return { c: M([190, 182, 170], [168, 158, 146], z), typ: 0, franse: .6, breit: .36, heb: .14 };
  if (u > 4.6 && p[0] > 8) return { c: M([142, 132, 120], [160, 150, 138], z), rand: [174, 165, 152], randb: .08, typ: 0, franse: .5, breit: .4, heb: .06 };
  const bauch = auf(-.55, -.85, v), band = quer(o) * auf(9, 4, p[0]) * (1 - bauch) * auf(17, 19, p[1]);
  return { c: M(M(M([100, 87, 75], [118, 104, 91], z * .7), [164, 154, 140], band * .65), [190, 184, 172], Math.max(bauch, auf(17.5, 15, p[1]) * .7)), rand: [160, 150, 136], randb: .08, typ: 0, franse: .35, breit: .46, heb: .08 };
}
const schnabelfarbe = ({ t }) => t > .86 ? [236, 226, 212] : V.mi([224, 140, 134], [232, 158, 146], auf(.2, .7, t));
module.exports = kleid => ({ name: "Blässgans", laenge_cm: 72, spannweite_cm: 145, mcm: .1546,
  ...gans({ km: [15.0, 37.6], kopf: .90, furchen: .6, farbe, schnabelfarbe, schnabel: { lang: 5.2 }, lippe: [160, 92, 86], rachen: [176, 100, 92], iris: [44, 28, 18], ring: [120, 90, 60], ringbreit: .5, beinfarbe: [226, 116, 46], kralle: [120, 100, 84], saat: 22, weidehoch: .9, spann: 54.4,
    toene: { rueck: [76, 65, 56], saum: [160, 148, 132], deck: [88, 77, 68], hand: [42, 37, 34], arm: [52, 45, 40], vorn: [112, 112, 116], schwanz: [70, 61, 53], schwanzende: [238, 235, 228], unten: [116, 112, 108] } }, kleid) });
