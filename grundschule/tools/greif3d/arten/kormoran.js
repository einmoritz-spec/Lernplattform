/* Kormoran. Schwarz mit blaugrünem Glanz, bronzebraune schwarz gesäumte Flügeldecken, kräftiger Hakenschnabel, gelbe nackte Kehlhaut, weiße Wange, grünes Auge, langer steifer Schwanz, alle vier Zehen verbunden.
   Kleider: "" Prachtkleid (weißer Schenkelfleck, weiße Fäden am Hinterkopf), "schlicht" (ohne Fleck, bräunlicher), "wasser" und "schlicht-wasser" schwimmend (liegt sehr tief).
   Steht aufrecht (Steher): Rumpfachse steil, waagerecht wird er erst im Flug (vh.nick). */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), { glsl } = require("./_saeger.js");
module.exports = kleid => {
  const nass = /wasser/.test(kleid), schl = /schlicht/.test(kleid);
  const SCHW = schl ? [27, 24, 22] : [16, 19, 22], GLANZ = schl ? [52, 46, 36] : [26, 54, 60], WEISS = [224, 220, 208], BRONZE = schl ? [68, 56, 44] : [72, 58, 42];
  function farbe({ teil, p, x, y, u, v, z, r }) {
    const c = V.mi(SCHW, [34, 36, 38], z * .5);
    if (teil === "kopf" || teil === "hals" && p[1] > (nass ? 29 : 27)) {
      /* weiße Wange und Kehle hinter der gelben Haut */
      const w = Math.hypot((x + .6) / 2.5, (y + 2.0 + .25 * x) / 1.45) + (z - .5) * .25;
      /* weich in das Schwarz auslaufend */
      const hell = auf(1.35, .7, w) * auf(2.0, 1.2, x); if (hell > .03) return { c: V.mi(c, V.mi(WEISS, [188, 178, 156], schl ? .35 : .2), hell), typ: 0, franse: .7, breit: .2, heb: .03 };
      if (!schl && x < -3 && y > -.6 && z > .9 && r > .45) return { c: WEISS, typ: 0, franse: .7, breit: .12, heb: .25 };
    }
    if (!schl && !nass && Math.abs(p[2]) > 1.5 && Math.hypot((p[0] - .4) / 2.4, (p[1] - 10.3) / 1.9) + (z - .5) * .15 < 1) return { c: WEISS, typ: 0, franse: .5, breit: .36, heb: .06 };
    if (teil === "ruecken" && u < 5.6 && u > 1.4) return { c: V.mi(BRONZE, [44, 38, 30], z), typ: 0, rand: [12, 14, 16], randb: .3, franse: .25, breit: .46, heb: .06 };
    return { c, typ: 0, rand: GLANZ, randb: z > .55 ? .12 : 0, franse: .5, breit: teil === "kopf" || teil === "hals" ? .24 : .4, heb: .05 };
  }
  const T = { HS: [20, 20, 22], AS: BRONZE, ASk: [22, 22, 24], TE: BRONZE, SI: BRONZE, SA: BRONZE, GD: BRONZE, DE: BRONZE, SW: [24, 25, 28], RU: SCHW, UN: [40, 38, 36] };
  const schaedel = (p, { kugel, kegel, weich }) => {
    let d = kugel(p, [6.0, 33.55, 0], [3.9, 2.45, 2.35], .02); d = weich(d, kugel(p, [6.4, 32.0, 0], [3.3, 2.3, 2.3], -.05), 1.3);
    d = weich(d, kugel(p, [3.8, 33.0, 0], [2.8, 2.5, 2.2], 0), 1.4); return weich(d, kegel(p, [8.0, 32.55, 0], [9.9, 32.35, 0], 1.75, 1.05)[0], .9);
  };
  const STAND = {
    bau: "steher", sk: { HALS_LANG: true, HUEFTE: [-1.2, 11.6], KNIE: [.9, 8.6, 2.9], FERSE: [-1.6, 4.4, 2.8], FUSS: [.8, .45, 3.0] },
    achse: [[-10.2, 6.6, 1.3, 1.6, 2.0], [-7.6, 8.8, 2.8, 3.4, 3.6], [-4.4, 11.8, 4.6, 5.2, 5.2], [-.6, 15.4, 5.6, 6.2, 6.1], [3.4, 19.2, 5.4, 6.0, 5.8], [6.4, 22.8, 4.2, 4.6, 4.5], [8.0, 26.0, 2.5, 2.8, 2.7], [7.4, 29.4, 1.9, 2.1, 2.1]],
    kopfmitte: [8.6, 32.8], schwanzrichtung: [-.78, -.62], flanke: null, bug: [5.4, 20.8], flrichtung: [-.73, -.68], wl: 9,
    strich: null, halsstreck: 1.22,
    vh: { nick: -.75, segeln: .5, schlag: 4.6, schlagAbflug: 5.4, trocknen: 4, flug: { kopf: [6.4, -2.6, 0] } },
    gewichte: { trocknen: 4, schreiten: .8, picken: 0, schauen: 4, putzen: 2 }, form: { halsFlug: [.73, .68], kopfFlug: [.73, .68], knieFlug: [2.0, 1.5, .25] }
  };
  const WASSER = {
    bau: "schwimmer", sk: { HALS_LANG: true },
    achse: [[-15.5, 14.2, 1.3, 1.8, 2.4], [-12, 14.0, 2.6, 3.6, 4.2], [-7, 13.4, 4.4, 5.6, 6.0], [-1, 13.2, 5.6, 7.0, 7.0], [4.8, 14.0, 5.6, 7.0, 6.8], [9.4, 17.2, 4.2, 5.0, 4.8], [12.2, 22.0, 2.6, 2.8, 2.7], [12.4, 27.6, 1.9, 2.1, 2.1]],
    kopfmitte: [14.0, 31.4], schwanzrichtung: [-.98, .19], wl: 15.1, kopfneig: .08, flanke: { m: [.5, 12.4, 3.0], r: [11, 5.2, 5.0] },
    vh: { segeln: .5, schlag: 4.6, schlagAbflug: 5.4 }, gewichte: { tauchen: 4.5, schwimmen: 5, picken: 0, trocknen: 0, putzen: 1.4, schlafen: .4 }
  };
  const M = schwimmer({ ...(nass ? WASSER : STAND), kopf: .94, halsdick: .8, schaedel, taucht: true, saat: 51,
    schwanz: 13, stufe: .22, schwanzbreit: 1.2, schulter: .82, schulterbreit: 1.25, fbreit: .9, faecher: 34, zu: 10, federzahl: 14, arm: .84, hand: .98, tief: .66, spann: 45.5, finger: 3,
    augenort: [8.2, 34.0], auge: .52, iris: [34, 150, 104], pupille: .42, ring: [46, 70, 56], winkel: 8.0,
    schnabelform: { lang: 6.8, rund: .94, eck: .86,
      kante: [[0, 0], [.45, -.25], [.82, -.28], [.93, -.5], [1, -1.75]],
      oben: [[0, 1.75], [.18, 1.25], [.45, .86], [.78, .72], [.91, .98], [1, .72]],
      unten: [[0, 1.15], [.35, .74], [.75, .55], [.92, .45], [1, .2]],
      breit: [[0, 1.4], [.25, 1.05], [.6, .72], [.85, .62], [1, .45]] },
    schnabelfarbe: ({ t, h, oben, w }) => oben ? V.mi(t < .25 && h < .5 ? [214, 168, 74] : [162, 154, 136], [58, 54, 50], auf(.55, .95, h) * (1 - w) + auf(.9, 1, t) * .4) : V.mi([224, 172, 48], [176, 166, 144], auf(.1, .5, t)),
    lippe: [150, 116, 50], rachen: [176, 140, 70],
    /* gelbe nackte Kehlhaut am Schnabelansatz */ kuppeln: [{ m: [8.0, 31.65, 0], r: [2.35, 1.35, 1.85], w: .12, farbe: p => V.mi([240, 184, 30], [214, 150, 26], auf(8.6, 7.0, p[0])) }],
    beinfarbe: [38, 38, 40], hautfarbe: [44, 44, 46], kralle: [24, 22, 20], lauf: 1.35, fuss: 1.05, zehen: [[.78, 3.8], [.30, 5.5], [-.20, 5.6], [-.72, 4.4]], hinterzehe: [.01, .01],
    farbe }, kleid);
  /* Flugansichten weiter weg (große Spannweite), stehend die Mitte auf den aufgerichteten Rumpf */
  if (!nass) for (const n of ["unten", "oben", "flug", "flugs", "flugv", "foben"]) M.ansichten[n][2] = [M.ansichten[n][2][0], 15, 0];
  M.ansichten.flugs[3] = 36;
  if (!nass) for (const n of ["fkopfs", "fkopfo", "fkopfu"]) M.ansichten[n][2] = [20, 15, 0];
  return { name: "Kormoran", laenge_cm: 86, spannweite_cm: 145, mcm: .168, ...M,
    glsl: glsl(T, { schuppe: true, teSaum: "0.", sa: 6, bauch: [.05, .055, .065], lid: [[.01, .02, .016], [.03, .07, .05]], glanz: schl ? [1, .95, .85] : [.8, 1.05, 1.15] }) };
};
