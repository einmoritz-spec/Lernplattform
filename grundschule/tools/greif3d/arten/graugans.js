/* Graugans, Vorbild der Gänse (Gerüst in _gaense.js). Braungrau, Kopf etwas brauner, Hals mit dunklen senkrechten Riefen, helle Brust, Rücken und Flanken mit hellen Querbändern aus Federsäumen,
   weißes Heck, orangerosa Schnabel mit hellem Nagel, rosa Beine. Männchen und Weibchen gleich. */
"use strict";
const { auf, V } = require("../rechnen.js"), { gans, heck, quer } = require("./_gaense.js");
function farbe(o) {
  const { teil, x, y, p, u, v, z, r, rille, hoch } = o, M = V.mi;
  if (teil === "kopf" || teil === "hals") {
    let c = M([112, 100, 90], [128, 119, 109], auf(.95, .45, hoch));
    if (teil === "kopf") c = M(c, [94, 82, 72], auf(.2, 1.6, y) * .6);
    c = M(c, [58, 51, 46], rille * .9);
    c = M(c, [156, 151, 142], auf(.40, .12, hoch));
    return { c: M(c, V.m(c, 1.12), z * .6), typ: 0, franse: .7, breit: .24, heb: .04, kehle: auf(-1.2, -2.2, y) };
  }
  if (heck(o)) return { c: M([238, 236, 230], [222, 219, 210], z), typ: 0, franse: .5, breit: .4, heb: .08 };
  if (teil === "ruecken") return { c: M([86, 76, 66], [100, 89, 77], z), rand: [168, 160, 146], randb: .14, typ: 0, franse: .25, breit: .46, heb: .08 };
  if (teil === "hose") return { c: M([172, 167, 158], [150, 143, 132], z), typ: 0, franse: .6, breit: .36, heb: .14 };
  if (u > 4.6 && p[0] > 8) return { c: M([148, 141, 130], [163, 156, 145], z), rand: [176, 170, 158], randb: .08, typ: 0, franse: .5, breit: .4, heb: .06 };
  const bauch = auf(-.55, -.85, v), band = quer(o) * auf(9, 4, p[0]) * (1 - bauch);
  return { c: M(M(M([106, 96, 85], [122, 111, 99], z * .7), [180, 174, 162], band * .75), [178, 173, 163], bauch), rand: [170, 163, 150], randb: .07, typ: 0, franse: .35, breit: .46, heb: .08 };
}
const schnabelfarbe = ({ t, h, w }) => t > .86 ? [226, 206, 188] : V.mi([232, 126, 56], [226, 134, 104], auf(.35, .8, t));
module.exports = kleid => ({ name: "Graugans", laenge_cm: 80, spannweite_cm: 165, mcm: .136,
  ...gans({ km: [15.2, 38], kopf: .90, furchen: 1, farbe, schnabelfarbe, lippe: [170, 100, 70], rachen: [176, 100, 92], iris: [50, 30, 18], ring: [204, 110, 52], ringbreit: .6, beinfarbe: [216, 132, 112], kralle: [110, 92, 78], saat: 21, spann: 55.7,
    toene: { rueck: [84, 74, 65], saum: [170, 162, 148], deck: [100, 91, 81], hand: [48, 43, 40], arm: [60, 53, 48], vorn: [142, 146, 150], schwanz: [96, 86, 76], schwanzende: [238, 235, 228], unten: [150, 150, 150] } }, kleid) });
