/* Igel (Braunbrustigel). Ein Stachelkleid wie eine Kappe, darunter ein Fellsaum bis fast zum Boden, spitzes Gesicht. Einheit rund 0,6 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 21.75, NY = 7.15, AX = 17.1, AY = 9.7;
/* Unterkante der Stacheln: hinten tief, an der Flanke waagerecht, zum Kopf hoch bis über die Stirn */
const kante = (x, s) => x > 4 ? mi(6.2, 12.4 + 1.2 * auf(2, 3.6, s), auf(4, 13.6, x)) : mi(6.6, 4.6, auf(-13, -20, x));
module.exports = bau({
  name: "Igel", latein: "Erinaceus europaeus", laenge_cm: 26, massstab: .6, bauart: "igel",
  rumpf: [[-20.2, 13.0, 4.0, 4.2], [-18.0, 18.0, 2.8, 7.2], [-13.5, 21.7, 2.2, 9.4], [-6.5, 23.0, 2.2, 10.1], [0, 21.8, 2.4, 9.5], [5, 19.0, 3.0, 8.3], [9, 16.0, 4.0, 6.8]],
  hals: [[5.5, 10.8, 5.6, 6.6], [9.5, 10.4, 5.0, 5.6], [12.4, 9.9, 4.4, 4.7]], kopfgelenk: [12.2, 10.2], kopfgross: 1.06, kopfmitte: [15.5, 9.5, 0],
  kopf: [[12.6, 9.9, 4.1, 4.4], [14.9, 9.3, 3.5, 3.6], [17.2, 8.3, 2.5, 2.45], [19.0, 7.5, 1.8, 1.7], [20.4, 7.05, 1.25, 1.18]],
  backen: [[14.8, 8.0, 1.7], [2.6, 2.2, 1.9], -14], nase: [[NX, NY], [.72, .66, .78], 6], nasenfarbe: [30, 25, 24],
  maul: { x: 18.0, y: x => 6.05 + .02 * (x - 18.4), kinn: 18.9, dick: .5, breit: .9, linie: [58, 44, 36] },
  ohr: { ort: [12.7, 12.9, 3.9], hoch: 1.95, breit: 1.75, dick: .34, neig: -12, aus: 30, dreh: 48, fein: .6 },
  auge: { ort: [AX, AY, 2.2], r: .84, tief: .50, iris: [34, 22, 15], ring: [16, 12, 10], um: [52, 39, 31], pupille: .62, rund: .9, weite: 1.15, lidrand: .07, ho: [62, 47, 37], hu: [58, 44, 35], richt: [.60, .22, .77] },
  loecher: [[[NX + .55, NY - .02, .42], [.4, .2, .2]]],
  vorn: { g: [[6.4, 9.4, 4.0], [4.4, 6.2, 4.7], [6.4, 2.6, 4.5], [7.0, 1.1, 4.5]], r: [3.0, 1.9, 1.1, .95], fuss: "hand", lang: 2.3, breit: 1.25, dick: .95 },
  hinten: { g: [[-12.4, 9.4, 4.6], [-8.6, 6.4, 5.7], [-13.2, 2.6, 5.0], [-10.6, 1.1, 5.1]], r: [4.0, 2.5, 1.25, 1.05], fuss: "hand", lang: 2.6, breit: 1.25, dick: .95 },
  schwanz: { g: [[-19.8, 6.6, 0], [-20.6, 6.2, 0], [-21.4, 5.8, 0], [-22.1, 5.4, 0], [-22.7, 5.0, 0], [-23.2, 4.6, 0]], r: [.7, .65, .6, .5, .4, .25] },
  krallen: [70, 58, 48], kralle: .75, sohle: [84, 66, 56], fein: { pfote: 3.6 }, schnurr: schnurr(19.9, 7.2, .95, 18, 3.6), beinstrich: [8, 5],
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5;
    const st = auf(-.35, .35, y - kante(x, s) + f * 1.6) * (1 - Math.min(1, g.bein * 2)) * auf(15.8, 14.6, x + (12.9 - y) * .3) * (1 - g.schwanz);
    /* Saum: langes, borstiges Fell */
    let a = [92, 74, 56], b = [170, 144, 112], l = 3.9, d = .78, steif = .3, dunkel = .25; const u = auf(-.3, -.8, n[1]); a = M(a, [104, 84, 64], u); b = M(b, [176, 152, 122], u); l -= 1.0 * u;
    const vorn = auf(3, 11, x); a = M(a, [108, 88, 70], vorn * .7); b = M(b, [184, 162, 134], vorn * .7);
    if (g.bein > 0) { const t = auf(6.5, 2.8, y); a = M(a, [66, 52, 43], g.bein * t); b = M(b, [112, 92, 76], g.bein * t); l += (mi(2.4, .9, t) - l) * g.bein; d += (mi(.62, .42, t) - d) * g.bein; }
    if (g.pfote > 0) { a = M(a, [70, 55, 47], g.pfote); b = M(b, [104, 86, 73], g.pfote); l += (.55 - l) * g.pfote; }
    if (g.schwanz > 0) l += (1.1 - l) * Math.min(1, g.schwanz * 1.5);
    if (g.kopf > 0) {
      const kn = Math.hypot(x - NX, y - NY, s); let c = [100, 82, 66], h = [160, 138, 113];
      const ba = auf(10.2, 8.4, y) * auf(19.5, 16.5, x); c = M(c, [124, 104, 84], ba * .7); h = M(h, [192, 172, 146], ba * .7);
      /* dunkler Zug vom Auge zur Nase */ const e = Math.hypot((x - AX - .9) / 2.6, (y - AY + .55) / 1.35), zug = Math.max(auf(1.15, .55, e) * auf(.9, 1.6, s) * .9, auf(4.6, 2.2, kn) * .85); c = M(c, [62, 47, 38], zug); h = M(h, [98, 77, 61], zug);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.45 + 1.75 * auf(3, 9.5, kn) * auf(.9, 2.6, Math.hypot(x - AX, y - AY)) * (1 - .65 * auf(6.6, 5.6, y) * auf(14, 16.5, x)) - l) * g.kopf; d += (.28 + .26 * auf(2, 9, kn) - d) * g.kopf; steif += (.25 - steif) * g.kopf; dunkel *= 1 - g.kopf;
    }
    if (st > .5) { const w = r(2.2); return { a: M([50, 38, 30], [76, 59, 45], w), b: M([184, 160, 124], [216, 197, 162], r(1.7)), l: mi(3.5, 1.9, auf(5, 14.5, x)), d: mi(.86, .70, auf(6, 13, x)), dunkel: 0, steif: .55, stachel: 1 }; }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([92, 70, 60], [120, 96, 78], auf(.5, .95, rand)) : M([96, 74, 58], [140, 114, 90], auf(.8, 1, rand)),
  wesen: { formen: {
    /* Kugel: Becken kippt nach hinten unten, der Rücken rollt sich ein, Kopf und Pfoten verschwinden im Bauch */
    igelkugel: { y: -2.6, vor: 0, nick: .55, lende: -1.05, brust: -.95, hals: -.55, kn: -2.5, hand: [1.5, 9.5, 2.6, 0, -.6, 0, .8], flosse: [-1.5, 8.5, 3.2, 0, .6, 0, .8] },
    liegen: { vorn: -5 },
  } },
});
