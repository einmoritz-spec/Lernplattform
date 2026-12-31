/* Graugans, Vorbild der Gänse (Gerüst in _gaense.js). Braungrau, Kopf etwas brauner, Hals mit dunklen senkrechten Riefen, helle Brust, Rücken und Flanken mit hellen Querbändern aus Federsäumen,
   weißes Heck, orangerosa Schnabel mit hellem Nagel, rosa Beine. Männchen und Weibchen gleich. */
"use strict";
const { auf, V } = require("../rechnen.js"), { gans, heck } = require("./_gaense.js");
function farbe(o) {
  const { teil, x, y, p, u, v, z, r, rille, hoch } = o, M = V.mi;
  if (teil === "kopf" || teil === "hals") {
    let c = M([92, 83, 76], [106, 99, 92], auf(.95, .45, hoch));
    if (teil === "kopf") c = M(c, [76, 66, 59], auf(.2, 1.6, y) * .6);
    c = M(c, [46, 41, 37], rille * .9);
    c = M(c, [134, 130, 123], auf(.40, .12, hoch));
    return { c: M(c, V.m(c, 1.12), z * .6), typ: 0, franse: .7, breit: .24, heb: .04, kehle: auf(-1.2, -2.2, y) };
  }
  if (heck(o)) return { c: M([238, 236, 230], [222, 219, 210], z), typ: 0, franse: .5, breit: .4, heb: .08 };
  if (teil === "ruecken") return { c: M([70, 62, 55], [82, 73, 64], z), rand: [146, 138, 126], randb: .14, typ: 0, franse: .25, breit: .46, heb: .08 };
  if (teil === "hose") return { c: M([150, 145, 137], [132, 126, 116], z), typ: 0, franse: .6, breit: .36, heb: .14 };
  if (u > 4.6 && p[0] > 8) return { c: M([124, 117, 108], [140, 133, 123], z), rand: [154, 148, 138], randb: .08, typ: 0, franse: .5, breit: .4, heb: .06 };
  const bauch = auf(-.55, -.85, v);
  return { c: M(M([98, 88, 78], [110, 100, 89], z * .5), [156, 151, 142], bauch), rand: [140, 133, 122], randb: .07, typ: 0, franse: .35, breit: .46, heb: .08 };
}
const schnabelfarbe = ({ t, h, w }) => t > .86 ? [208, 192, 176] : V.mi([204, 116, 66], [196, 120, 98], auf(.35, .8, t));
module.exports = kleid => ({ name: "Graugans", laenge_cm: 80, spannweite_cm: 165, mcm: .136,
  ...gans({ km: [15.2, 38], kopf: .90, furchen: 1, farbe, schnabelfarbe, schnabel: { oben: [[0, 3.55], [.18, 2.8], [.42, 1.85], [.68, 1.2], [.86, .9], [1, .55]] }, flanken: { c: [96, 86, 76], saum: [178, 170, 156], randb: .2 }, lippe: [170, 100, 70], rachen: [176, 100, 92], iris: [50, 30, 18], ring: [176, 100, 56], ringbreit: .6, beinfarbe: [186, 122, 108], kralle: [110, 92, 78], saat: 21, spann: 55.7,
    toene: { rueck: [68, 60, 53], saum: [148, 141, 129], deck: [80, 72, 65], hand: [40, 36, 33], arm: [50, 44, 40], vorn: [118, 122, 128], schwanz: [78, 70, 62], schwanzende: [238, 235, 228], unten: [150, 150, 150] } }, kleid) });
