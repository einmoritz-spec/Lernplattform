/* Wiedehopf. 28 cm, Spannweite 46 cm. Rötlich-sandfarben, langer gebogener Schnabel, schwarzweiß gebänderte breite runde Flügel, Federhaube mit schwarzen Spitzen (haube 0 = angelegt, 1 = aufgestellt; x0) */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("wiedehopf", {
  name: "Wiedehopf", latein: "Upupa epops", laenge: 28, groesse: 50, nah: 8, steil: true, schau: 1.2,
  kette: [[-5.4, 3.6, 1.05, 1], [-4, 4.3, 2.0, 1], [-1.4, 5.4, 2.6, 1.02], [1.4, 6.8, 2.55, 1.02], [3.6, 8.7, 1.85, 1], [4.8, 10.4, 1.4, .98], [5.6, 11.5, 1.32, .95]],
  halsAb: 3.7, kopfAb: 5.1,
  plus: [[6.5, 11.4, 0, 1.0, .75, .7, .6]],
  schnabel: { ort: [1.28, -.10], winkel: -10, laenge: 5.4, unter: .97, bogen: -.17, form: [[0, .36, -.32, .3, -.02], [.25, .24, -.22, .22, -.01], [.6, .14, -.14, .13, 0], [.92, .07, -.07, .07, 0], [1, .02, -.02, .03, 0]], farbe: t => M("#8f7a6c", "#2c2a2b", weich(.05, .5, t)) },
  auge: { ort: [.46, .10], r: .17, farbe: "#2a1a11", pupille: .5 },
  bein: { ort: [-.2, 3.4, 1.05], lauf: 1.7, dicke: .19, zehe: 1.7, farbe: "#7b726a", hose: .95, hoseFarbe: "#d3b698", fuss: [.7, 0], neig: 18 },
  feder: { kopf: .45, rumpf: 1.0 },
  farbe(p) {
    const { x, y, v, kx, ky, w, s } = p;
    if (s < .2 && v > .2) return { c: "#dcd6ca" };
    if (s < .34 && v < .1) return { c: M("#ddd3c4", "#d4c0a8", w), muster: w > .72 ? ["#6d6058", 1, .16] : null };
    if (v > .3 && s < .55) return { c: M("#a08470", "#927661", w) };
    return { c: M("#bd9172", "#b08464", w), b: .36 };
  },
  schwinge(g, i, n, seite) {
    const S = "#1e1c1e", W = "#e8e2d4";
    if (seite === "u") return g === "HS" ? { c: t => t > .68 && t < .84 ? W : "#38353a" } : g === "AS" ? { c: "#39363a", muster: [W, 2, 3.4] } : g === "ST" ? { c: t => t > .42 && t < .62 ? W : "#2c2a2d" } : { c: g === "UG" ? "#ddd4c5" : "#cfa88a" };
    switch (g) {
      case "HS": return { c: t => t > .66 && t < .82 ? W : S };
      case "HD": return { c: S };
      case "AS": return { c: t => t % .27 > .165 ? W : S };
      case "TF": return { c: (t, q) => t % .30 > .20 || q > .75 ? "#e3cfb3" : S };
      case "GD": return { c: t => t > .80 || t > .3 && t < .5 ? W : S };
      case "MD": return { c: t => t > .74 ? "#e5d6bf" : S };
      case "ST": return { c: t => t > .40 && t < .58 ? W : S };
      case "SF": return { c: t => t > .55 && t < .8 && i > 5 ? "#dcc3a4" : i > 5 ? "#3a3230" : "#a5805f" };
      default: return { c: M("#b08c74", "#a27e67", i % 4 / 4) };
    }
  },
  fluegel: { schulter: [3.4, 7.7], spitze: [-10, 2.4], hoehe: 4.6, bogen: .035, schulterfedern: 1, schirm: .74, ende: .24 },
  offen: { ort: [3.4, 10, 1.8], arm: 8.6, hand: 4.6, hs: [7, 10.4, 12.4, 13.2, 13.4, 13.2, 12.7, 12, 11.3, 10.7, 10.2, 9.8], breite: 1.35, tiefe: 9.4, nAS: 9, winkel: [16, 86, .85], innen: .95 },
  schwanz: { ort: [-5.2, 3.8], dach: .4, n: 10, laengen: [10.4, 10.4, 10.4, 10.3, 10.2], breite: 2.1, ruhe: 4, winkel: 20 },
  schlag: { amp: 50, hub: 12, falte: 34 },
  haltungen: { ruhe: {}, flug: { kette: [[-5.4, 9.4], [-4, 9.6, 1.8], [-1.4, 9.9, 2.35], [1.4, 10.2, 2.35], [4, 10.7, 1.75], [5.9, 11.2, 1.38], [7.2, 11.6]], schwanz: 0, beine: false, faecher: 16 } },
  /* Haube: zwei Reihen Federn vom Stirnansatz bis zum Nacken */
  zusatz(v, h) {
    const o = h.haube ?? 0, k = v.kopf, w = wuerfel(9), N = 13; for (let i = N - 1; i >= 0; i--) for (const z of [1, -1]) {
      const f = i / (N - 1), a = misch(52, 158, f) * G, zu = misch(167, 178, f) * G, ri = misch(zu, misch(48, 176, f) * G, o), l = misch(misch(5.0, 2.1, f), misch(2.6, 5.4, Math.sin(Math.PI * misch(.18, .80, f))), o) * (1 + (w() - .5) * .08), d = V.norm([Math.cos(ri), Math.sin(ri), z * (.015 + .13 * o)]), wo = [k.x + Math.cos(a) * k.r * .9, k.y + Math.sin(a) * k.r * .9, z * (.12 + .06 * (1 - o)) * k.r], n = [0, 0, z], q = V.norm(V.cross(n, d)), b = misch(.24, .44, o);
      v.feder(l, b, 8, 3, (t, x) => ({ p: V.add(V.add(wo, V.mul(d, l * t)), V.add(V.mul(q, x * b + (1 - o) * .10 * l * t * t * -z * 0), [0, 0, z * (.05 * i / N + .1 * (1 - x * x))])), n: V.norm(V.add(n, V.mul(q, x * .3))) }), t => F(t > .80 ? "#1d1a1b" : t > .70 ? "#e2cdb2" : "#b88f74"), { saat: w() }, KN - .001, 2);
    }
  },
  bilder(l) { return [...l, { id: "x0", haltung: { ...this.haltungen.ruhe, haube: 1, gier: -14 }, blick: { gier: -14, neig: 5 } }]; },
});
