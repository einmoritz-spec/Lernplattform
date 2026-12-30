/* Alpenschneehase, gemeinsamer Bau: schneehase({ kleid: "sommer" | "winter" | "wechsel", name }). Vom Feldhasen abgeleitet: kürzere Ohren, runderer Kopf,
   gedrungener Rumpf, breite Pfoten, Schwanz ganz weiß. Im Fellwechsel sind Beine, Bauch und Flanken weiß, Rücken und Kopf noch oder schon braun. Einheit rund 1,35 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 20.5, NY = 18.65, AX = 16.3, AY = 20.4, DX = -3.6, DY = 3.1, k = (x, y, ...r) => [x + DX, y + DY, ...r];
const WEISS = [[214, 214, 214], [252, 252, 251]];
function schneehase({ kleid, name }) {
  const W = kleid === "winter", U = kleid === "wechsel", dick = W ? .35 : U ? .2 : 0;
  return bau({
    name, latein: "Lepus timidus varronis", laenge_cm: 52, massstab: 1.35, bauart: "hase",
    rumpf: [[-19.6, 12.2, 5.0, 2.3], [-18.0, 16.2, 3.4, 4.3], [-14, 19.5, 2.7, 5.7], [-8.5, 21.0, 3.8, 5.9], [-2, 20.8, 6.8, 5.9], [3, 20.3, 9.4, 5.4], [6.2, 19.8, 11.4, 4.6], [8.0, 18.8, 13.0, 3.5]].map(([x, o, u, b]) => [x, o + dick, u - dick * .6, b + dick]),
    hals: [[3.6, 15.8, 5.0, 4.6], [6.4, 18.8, 4.7, 4.2], [8.8, 21.6, 3.8, 3.4]], kopfgelenk: [9.2, 22.1], kopfgross: 1.18, kopfmitte: k(17, 21, 0),
    kopf: [k(13.0, 19.4, 2.8, 2.35), k(15.0, 19.35, 3.2, 2.6), k(17.0, 18.8, 2.95, 2.0), k(18.6, 18.15, 2.5, 1.45), k(19.4, 17.85, 2.15, 1.18)],
    backen: [k(15.2, 17.8, 1.1), [2.5, 2.25, 1.7], -10], nase: [k(NX, NY), [.32, .28, .46], -20], nasenfarbe: W ? [150, 118, 106] : [112, 84, 72],
    maul: { x: 19.6 + DX, y: x => 16.55 + DY + .10 * (x - DX - 19.6), kinn: 18.8 + DX, dick: .38, breit: .72, linie: W ? [176, 160, 152] : [140, 110, 90] },
    teile: [{ k: "kopf", e: [k(19.45, 17.65, .55), [1.2, 1.2, .82], -8], w: .5, s: 1 }],
    ohr: { ort: k(12.3, 25.3, 1.8), hoch: 4.5, breit: 1.45, dick: .32, neig: -8, aus: 9, dreh: 46, spitz: .25, fein: .7 },
    auge: { ort: k(AX, AY, 2.12), r: 1.0, tief: .70, iris: [112, 70, 36], ring: [26, 18, 13], um: W ? [176, 160, 146] : [124, 88, 58], pupille: .60, rund: .65, lid: .13, richt: [.48, .16, .86] },
    loecher: [[k(NX + .24, NY + .02, .27), [.2, .08, .12]], [k(NX - .05, NY - .95, 0), [.5, .70, .06]]],
    vorn: { g: [[5.8, 14.8, 2.2], [4.2, 10.0, 2.5], [6.0, 3.5, 2.2], [6.6, .9, 2.2]], r: [3.4, 2.0, 1.2, 1.0], flach: .7, fuss: "pfote", lang: 2.0, breit: 1.0 },
    hinten: { g: [[-13.4, 10.0, 3.4], [-6.4, 7.4, 4.6], [-16.6, 1.8, 4.0], [-8.4, .9, 4.1]], r: [6.3, 3.5, 1.25, 1.1], flach: .56, fuss: "pfote", lang: 3.0, breit: 1.18 }, mittelfuss: [.2, .5],
    schwanz: { g: [[-18.7, 10.4, 0], [-20.0, 10.8, 0], [-21.1, 11.0, 0], [-22.2, 11.0, 0], [-23.2, 10.8, 0], [-24.0, 10.4, 0]], r: [1.2, 1.55, 1.65, 1.55, 1.25, .8] },
    krallen: [72, 60, 52], kralle: .4, sohle: [170, 150, 126], fein: { pfote: 3.6, nah: 13.6 + DX }, schnurr: schnurr(20.0 + DX, 18.0 + DY, 1.3, 16, 4.0), beinstrich: [9, 6], haarab: W ? .7 : .85,
    fell(p, n, g, z) {
      let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.35, .85, n[1]), fl = r(.9) * .6 + r(2.6) * .4;
      /* Sommer: graubraun, weniger gescheckt als der Feldhase, Flanken grauer */
      let a = M([108, 94, 80], [84, 68, 54], o), b = M([158, 142, 124], [142, 119, 96], o), mel = .38 + .3 * o, l = 3.5, d = .70, dunkel = .3 + .3 * o, steif = .42;
      const u = auf(-.38, -.80, n[1] + f * .25) * (1 - .85 * auf(.45, .8, -n[0])); a = M(a, [198, 192, 182], u); b = M(b, [246, 243, 237], u); mel *= 1 - u; dunkel *= 1 - u;
      if (g.hals > 0) { const v = g.hals * (1 - u) * auf(.9, .0, n[1]) * auf(1, 9, x); a = M(a, [112, 92, 74], v * .6); b = M(b, [162, 138, 114], v * .6); l += (3.1 - l) * g.hals; }
      if (g.bein > 0) { const t = auf(8.5, 3.5, y) * g.bein, inn = auf(.1, -.5, p[2] < 0 ? -n[2] : n[2]) * g.bein; a = M(a, [136, 118, 100], t); b = M(b, [188, 170, 148], t); a = M(a, [194, 184, 172], inn * .8); b = M(b, [238, 232, 222], inn * .8); l += (mi(2.4, 1.2, auf(7.5, 4, y)) - l) * g.bein; d += (mi(.6, .42, auf(8, 3, y)) - d) * g.bein; steif *= 1 - .6 * g.bein; mel *= 1 - .8 * t; dunkel *= 1 - t; }
      if (g.pfote > 0) { l += (1.05 - l) * g.pfote; d += (.44 - d) * g.pfote; steif *= 1 - g.pfote; }
      if (g.schwanz > 0) { a = M(a, [218, 216, 212], g.schwanz); b = M(b, WEISS[1], g.schwanz); l += (1.8 - l) * g.schwanz; d += (.5 - d) * g.schwanz; mel *= 1 - g.schwanz; dunkel *= 1 - g.schwanz; }
      let X = x, Y = y, e = 9, kn = 9;
      if (g.kopf > 0) {
        X = x - DX; Y = y - DY; kn = Math.hypot(X - NX, Y - NY, s); let c = [112, 88, 68], h = [160, 128, 98]; const st = auf(20.4, 21.8, Y); c = M(c, [92, 70, 53], st); h = M(h, [142, 111, 84], st);
        e = Math.hypot((X - AX) / 1.75, (Y - AY) / 1.35); const li = auf(1.05, .75, e) * auf(.8, 1.2, s); c = M(c, [188, 168, 142], li * .5); h = M(h, [226, 210, 186], li * .5);
        const sch = auf(2.9, 1.2, kn) * auf(18.7, 17.4, Y) * .8; c = M(c, [180, 160, 138], sch); h = M(h, [220, 206, 186], sch); const un = auf(16.8, 15.9, Y + f * .3 - auf(15.5, 12.5, X) * .6); c = M(c, [206, 200, 190], un); h = M(h, [247, 244, 238], un);
        a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.36 + (1.2 - .75 * un) * auf(2.5, 9, kn) * auf(.9, 2.6, Math.hypot(X - AX, Y - AY)) - l) * g.kopf; d += (.26 + .24 * auf(2, 9, kn) - d) * g.kopf; mel += (.35 * st * auf(2, 5, kn) - mel) * g.kopf; dunkel += (.2 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
      }
      const dk = auf(.40, .26, fl) * mel, hk = auf(.62, .76, fl) * mel; b = M(b, [80, 64, 50], dk * .85); b = M(b, [198, 180, 154], hk * .55); a = M(a, [64, 52, 42], dk * .5);
      /* Weiß: im Winter ganz, nur zartes Grau im Grund. Im Wechsel von unten her, mit unruhiger Grenze */
      let w = 0;
      if (W) w = 1; else if (U) { const q = (r(4.2) - .5) * .9 + (r(2.0) - .5) * .7 + (r(.8) - .5) * .35, h = mi(1 - auf(5, 22, y) * .78, .26 + .30 * auf(18.4, 16.0, Y) + .22 * auf(17, 13.5, X), g.kopf); w = auf(.40, .66, h + q * mi(1, .55, g.kopf) + .4 * g.bein * auf(9, 6, y)) * .94; w = Math.max(w, u); }
      if (w > 0) { const k2 = 1 - .10 * auf(.55, .3, fl); a = M(a, WEISS[0].map(v => v * k2), w); b = M(b, WEISS[1].map((v, i) => v * (1 - .05 * auf(.5, .3, fl))), w); dunkel *= 1 - w; if (g.kopf > 0) { const t = w * g.kopf, li = auf(1.0, .72, e) * .35 + auf(1.6, .7, kn) * .22; a = M(a, [150, 128, 112], li * t); b = M(b, [206, 190, 176], li * t); } if (W) { l *= 1.06; } }
      return { a, b, l, d, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => { const sp = auf(.58, .72, y), a = innen ? [176, 154, 144] : W ? [226, 226, 225] : U ? [186, 172, 156] : [108, 90, 74], b = innen ? [228, 218, 206] : W ? [250, 250, 249] : U ? [226, 218, 206] : [142, 121, 100]; return M(innen ? M(a, b, auf(.35, .9, rand)) : M(a, b, auf(.2, -.7, y)), [28, 24, 23], sp); },
    wesen: { formen: { hoch: { nick: 1.12, lende: -.05, brust: -.05 }, tief: { nick: -.20, brust: -.42, hals: -.62, kn: -.80 } } },
  });
}
module.exports = { schneehase };
