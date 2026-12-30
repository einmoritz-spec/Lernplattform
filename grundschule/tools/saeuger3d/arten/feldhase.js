/* Feldhase, Vorlage für Hasen und Nager. Ruhe = hockend: hohe runde Kruppe, langer Hinterfuß flach am Boden. Einheit rund 1,5 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 21.1, NY = 18.55, AX = 16.4, AY = 20.45;
/* Kopf als Ganzes verschieben: k(x, y, …) */
const DX = -3.2, DY = 3.7, k = (x, y, ...r) => [x + DX, y + DY, ...r];
module.exports = bau({
  name: "Feldhase", latein: "Lepus europaeus", laenge_cm: 60, massstab: 1.5, bauart: "hase",
  /* aufmerksam sitzend: Schultern höher als die Kruppe, lange Vorderläufe */
  rumpf: [[-19.8, 12.4, 5.2, 2.2], [-18.2, 16.2, 3.6, 4.0], [-14, 19.4, 2.9, 5.3], [-8.5, 21.0, 4.2, 5.5], [-2, 21.1, 7.6, 5.6], [3, 20.8, 10.2, 5.1], [6.4, 20.3, 12.2, 4.3], [8.2, 19.2, 13.8, 3.3]],
  hals: [[3.6, 16.2, 4.8, 4.3], [6.6, 19.3, 4.5, 3.9], [9.2, 22.3, 3.6, 3.1]], kopfgelenk: [9.6, 22.8], kopfgross: 1.16, kopfmitte: k(17, 21, 0),
  kopf: [k(13.0, 19.5, 2.75, 2.2), k(15.1, 19.3, 3.1, 2.45), k(17.2, 18.75, 2.95, 1.85), k(19.0, 18.05, 2.5, 1.34), k(19.9, 17.75, 2.15, 1.1)],
  backen: [k(15.3, 17.8, 1.0), [2.5, 2.2, 1.6], -10], nase: [k(NX, NY), [.32, .28, .46], -20], nasenfarbe: [134, 104, 84],
  maul: { x: 20.1 + DX, y: x => 16.45 + DY + .10 * (x - DX - 20.1), kinn: 19.3 + DX, dick: .38, breit: .72, linie: [150, 120, 92] },
  teile: [{ k: "kopf", e: [k(20.0, 17.55, .55), [1.2, 1.2, .80], -8], w: .5, s: 1 }],
  ohr: { ort: k(12.2, 26.9, 1.75), hoch: 6.0, breit: 1.5, dick: .3, neig: -10, aus: 7, dreh: 46, spitz: .3, fein: .7 },
  auge: { ort: k(AX, AY, 2.0), r: 1.0, tief: .70, iris: [138, 84, 38], ring: [26, 18, 13], um: [124, 94, 64], pupille: .56, rund: .65, lid: .13, richt: [.48, .16, .86] },
  loecher: [[k(NX + .24, NY + .02, .27), [.2, .08, .12]], [k(NX - .05, NY - .95, 0), [.5, .70, .06]]],
  vorn: { g: [[5.8, 15.2, 2.1], [4.2, 10.4, 2.4], [6.0, 3.6, 2.1], [6.6, .85, 2.1]], r: [3.3, 1.9, 1.08, .88], flach: .7, fuss: "pfote", lang: 1.8, breit: .85 },
  hinten: { g: [[-13.4, 10.2, 3.3], [-6.4, 7.6, 4.4], [-16.6, 1.8, 3.8], [-8.6, .85, 3.9]], r: [6.2, 3.4, 1.15, .95], flach: .55, fuss: "pfote", lang: 2.6, breit: .95 },
  mittelfuss: [.2, .5],
  schwanz: { g: [[-18.9, 10.6, 0], [-20.3, 10.9, 0], [-21.5, 11.0, 0], [-22.9, 11.0, 0], [-24.2, 10.8, 0], [-25.3, 10.4, 0]], r: [1.1, 1.4, 1.5, 1.4, 1.15, .7] },
  krallen: [58, 46, 38], kralle: .4, sohle: [150, 118, 84], fein: { pfote: 3.6, nah: 13.8 + DX }, schnurr: schnurr(20.5 + DX, 17.9 + DY, 1.25, 16, 4.0),
  beinstrich: [9, 6], haarab: .85,
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.35, .85, n[1]), fl = r(.9) * .6 + r(2.6) * .4;
    /* ocker mit schwarzen und hellen Haarspitzen: jedes Büschel anders */
    let a = M([122, 96, 68], [84, 66, 48], o), b = M([172, 143, 108], [154, 128, 94], o), mel = .55 + .45 * o, l = 3.6, d = .70, dunkel = .4 + .45 * o, steif = .42;
    const u = auf(-.40, -.80, n[1] + f * .25) * (1 - .85 * auf(.45, .8, -n[0])); a = M(a, [196, 186, 172], u); b = M(b, [246, 241, 232], u); mel *= 1 - u; dunkel *= 1 - u;
    if (g.hals > 0) { const v = g.hals * (1 - u) * auf(.9, .0, n[1]) * auf(1, 9, x); a = M(a, [128, 98, 70], v * .7); b = M(b, [180, 143, 105], v * .7); l += (3.2 - l) * g.hals; }
    if (g.bein > 0) { const t = auf(8.5, 3.5, y) * g.bein, inn = auf(.1, -.5, p[2] < 0 ? -n[2] : n[2]) * g.bein; a = M(a, [138, 106, 74], t); b = M(b, [190, 154, 112], t); a = M(a, [190, 176, 158], inn * .8); b = M(b, [238, 228, 212], inn * .8); l += (mi(2.4, 1.1, auf(7.5, 4, y)) - l) * g.bein; d += (mi(.6, .4, auf(8, 3, y)) - d) * g.bein; steif *= 1 - .6 * g.bein; mel *= 1 - .8 * t; dunkel *= 1 - t; }
    if (g.pfote > 0) { l += (.92 - l) * g.pfote; d += (.42 - d) * g.pfote; steif *= 1 - g.pfote; }
    if (g.schwanz > 0) { const ob = auf(-.05, .4, n[1] + f * .1); a = M(a, M([222, 216, 206], [30, 25, 22], ob), g.schwanz); b = M(b, M([252, 249, 243], [46, 38, 33], ob), g.schwanz); l += (1.7 - l) * g.schwanz; d += (.5 - d) * g.schwanz; mel *= 1 - g.schwanz; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY;
      const kn = Math.hypot(x - NX, y - NY, s); let c = [120, 94, 66], h = [176, 142, 102]; const st = auf(20.4, 21.8, y); c = M(c, [96, 72, 48], st); h = M(h, [160, 122, 80], st);
      const ba = Math.exp(-Math.pow((x - 15.4) / 2, 2) - Math.pow((y - 18) / 1.3, 2)); c = M(c, [134, 100, 66], ba * .6); h = M(h, [188, 148, 104], ba * .6);
      const e = Math.hypot((x - AX) / 1.75, (y - AY) / 1.35), li = auf(1.05, .75, e) * auf(.8, 1.2, s); c = M(c, [186, 162, 124], li * .55); h = M(h, [228, 208, 172], li * .55);
      const sch = auf(2.9, 1.2, kn) * auf(18.7, 17.4, y) * .8; c = M(c, [184, 162, 132], sch); h = M(h, [222, 204, 176], sch);
      const un = auf(16.7, 15.9, y + f * .3 - auf(15.5, 12.5, x) * .6); c = M(c, [206, 196, 182], un); h = M(h, [248, 243, 234], un);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.34 + (1.15 - .75 * un) * auf(2.5, 9, kn) * auf(.9, 2.6, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.26 + .24 * auf(2, 9, kn) - d) * g.kopf; mel += (.55 * st * auf(2, 5, kn) + .25 * auf(6, 8, kn) * (1 - un) - mel) * g.kopf; dunkel += (.25 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    const dk = auf(.40, .26, fl) * mel, hk = auf(.62, .76, fl) * mel; b = M(b, [78, 59, 42], dk * .9); b = M(b, [212, 184, 140], hk * .6); a = M(a, [66, 51, 38], dk * .5);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => { const sp = auf(.60, .72, y); return M(innen ? M([158, 132, 114], [206, 186, 158], auf(.35, .9, rand)) : M([132, 102, 70], [168, 134, 94], auf(.2, -.7, y)), [26, 21, 19], sp); },
  wesen: { formen: { hoch: { nick: 1.12, lende: -.05, brust: -.05 }, tief: { nick: -.20, brust: -.42, hals: -.62, kn: -.80 } } },
});
