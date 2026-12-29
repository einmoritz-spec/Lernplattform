/* Gänsesäger, Männchen im Prachtkleid. 64 cm, Spannweite 92 cm. Lang und tief im Wasser, dunkler Kopf mit vollem Nacken, schmaler roter Hakenschnabel */
{
/* helle Flächen ohne durchscheinende Haut: sie wird so hell wie die Federn */
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("gaensesaeger", {
  name: "Gänsesäger", latein: "Mergus merganser", laenge: 62, wasser: true, taucht: true, linie: 0,
  kette: [[-23.0, 4.0, 1.9, 1.35], [-17.0, 3.5, 3.9, 1.38], [-8, 2.8, 5.6, 1.36], [2, 2.6, 6.0, 1.32], [10.0, 3.4, 5.2, 1.2], [13.6, 7.2, 3.7, 1.05], [14.8, 11.6, 2.65, 1], [15.4, 15.4, 2.9, .96], [16.6, 16.6, 3.05, .9]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[18.5, 16.6, 0, 2.2, 1.8, 1.5, 1.6], [15.4, 18.4, 0, 2.7, 1.7, 1.75, 1.8], [13.0, 16.4, 0, 2.2, 2.5, 1.55, 1.6], [11.8, 14.8, 0, 1.0, 1.7, .9, 1.2]],
  strich: p => p[0] < 13.6 && p[1] > 12.4 ? [0, -.8, 0] : [0, 0, 0],
  schnabel: { ort: [1.20, -.14], winkel: -9, laenge: 6.0, unter: .97, form: [[0, 1.05, -.75, .80, -.18], [.2, .66, -.62, .58, -.2], [.55, .42, -.46, .42, -.12], [.85, .40, -.32, .36, -.04], [.95, .26, -.32, .28, -.12], [1, -.18, -.34, .10, -.32]], farbe: (t, h, z, ob) => t > .92 || ob && h > .90 ? "#2c1718" : M("#821b1c", "#9c2825", t) },
  auge: { lid: { farbe: "#0f2a20", oben: .72 }, ort: [.55, .16], r: .15, farbe: "#3a1c12" },
  bein: { ort: [-7, -1, 3], lauf: 4, dicke: .45, zehe: 6, farbe: "#c04a2c", schwimm: true, fuss: [-7, -7] },
  feder: { kopf: .7, rumpf: 2.0 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s + (w - .5) * .004 > .715) return { c: M(M("#0a1210", "#0f271e", weich(-.6, .7, ky) * .8 + w * .15), "#121318", weich(-.6, -1.6, ky) * .5), glanz: .65, b: .42, l: kx < -.9 ? 1.8 : 1.05 };
    if (x < -15 + (y - 3) * .3 + w * 1.6) return { c: M("#8d9093", "#a1a3a5", w), muster: ["#74777b", 7, 9], b: .44 };
    if (v > .60 && x < 7.5 + w * 2) return { c: x < -9 ? M("#74777b", "#85888b", w) : M("#111214", "#1b1c1f", w), glanz: .3 };
    return { c: glatt(M(M("#f2efe8", "#ebe7df", w), "#ecd9c4", weich(2.5, -3, y) * .7)), b: .46, l: 1.2, heb: .10 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" ? { c: "#7f7f80", saum: ["#69696a", .12] } : g === "AS" ? { c: "#d5d4d1" } : g === "ST" ? { c: "#8f9193" } : { c: "#ecebe7" };
    switch (g) {
      case "HS": return { c: "#1c1c1e", glanz: .2 };
      case "AS": return { c: "#f0eee9", saum: ["#cfccc6", .08] };
      case "TF": return i < 2 ? { c: "#151517", glanz: .2 } : { c: (t, q) => Math.abs(q) > .62 ? "#17181a" : "#efede7" };
      case "SF": return i < 12 ? { c: M("#111214", "#1c1d20", i % 6 / 6), glanz: .3 } : { c: "#f0ede6" };
      case "ST": return { c: "#808386", saum: ["#95989a", .1] };
      case "HD": return { c: "#1f1f21" };
      default: return { c: M("#efede8", "#e6e3dd", i % 4 / 4) };
    }
  },
  fluegel: { schulter: [8.2, 4.8], spitze: [-23.5, 6.0], hoehe: 5.6, flanke: .30, dicke: .018, bogen: .02, schulterfedern: 1.25, schirm: .74 },
  offen: { ort: [7.4, 5.2, 4.4], arm: 15.5, hand: 9.4, hs: [16, 16.6, 16.4, 15.6, 14.4, 13.3, 12.4, 11.7, 11.1, 10.7], breite: 1.3, tiefe: 11, nAS: 12, winkel: [7, 84, .8] },
  schwanz: { ort: [-22.2, 4.1], n: 18, laengen: [8.6, 8.5, 8.0, 7.2, 6.2, 5.0], breite: 1.9, ruhe: 14, winkel: -3, dach: .5 },
  schlag: { amp: 42, hub: 5, falte: 30 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 166, nick: -8, kette: [[-23.0, 4.0], [-17.0, 3.5], [-8, 2.8], [2, 2.6], [9.8, 3.4], [11.8, 6.2], [10.2, 8.6], [8.6, 9.8], [9.0, 10.6]] },
    tauchen: { beine: false, nick: -46, kette: [[-23.0, 2.6], [-17.0, 3.0], [-8, 3.2], [2, 3.4], [10.6, 3.6], [15.6, 4.6], [19.2, 4.2], [21.8, 2.4], [22.8, 1.6]] },
    flug: { beine: false, faecher: 16, kette: [[-23.0, 4.2, 1.7], [-17.0, 4.1, 3.5], [-8, 4.0, 5.0], [2, 4.0, 5.3], [10.0, 4.5, 4.4], [15.6, 5.3, 3.1], [20.6, 6.3, 2.5], [24.6, 7.0, 2.7], [26.2, 7.3]] },
  },
});
}
/* Weibchen: rotbrauner Kopf mit struppigem Schopf, scharf begrenzt, weißes Kinn, grauer Körper, Brust weißlich */
{
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("gaensesaeger-w", {
  ...ARTEN.gaensesaeger, name: "Gänsesäger, Weibchen",
  plus: [[18.3, 16.5, 0, 2.2, 1.7, 1.45, 1.6], [15.4, 17.9, 0, 2.6, 1.5, 1.6, 1.8], [13.0, 16.5, 0, 1.9, 1.7, 1.2, 1.5], [11.5, 15.7, 0, 1.4, .9, .7, 1.1], [12.2, 14.4, 0, 1.0, 1.1, .6, 1.1]],
  strich: p => p[0] < 13.8 && p[1] > 13 ? [-.9, p[1] > 15.4 ? .1 : -.7, 0] : [0, 0, 0],
  schnabel: { ...ARTEN.gaensesaeger.schnabel, farbe: (t, h, z, ob) => t > .92 ? "#2c1718" : M(M("#8f2b22", "#a8382c", t), "#4a2420", ob ? weich(.72, .92, h) * .8 : 0) },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s + (w - .5) * .004 > .705) {
      const kinn = flaeche([[1.5, -.42], [.75, -.50], [.25, -.78], [-.05, -1.3], [.6, -1.75], [1.6, -1.4]], kx, ky, .1);
      const schopf = kx < -.7 && ky > -1.1; return { c: M(M(M("#6b3d2a", "#7e4a32", w), "#573124", weich(.1, .9, ky) * .45), "#e8e2d8", kinn), glanz: .2, b: schopf ? .2 : .4, l: schopf ? 3 : 1.05, heb: schopf ? .16 : .1 };
    }
    const vorn = weich(7.5, 13, x + (5 - y) * .45 + w * 1.4);
    if (y < -.9 && x < 9) return { c: glatt("#ece7dd"), b: .46 };
    if (v > .6) return { c: M(M("#7f858a", "#8d9398", w), "#a3a7aa", vorn), saum: ["#9ea4a8", .09], b: .46 };
    return { c: glatt(M(M("#9ba1a5", "#8b9196", w), "#d6d5d1", vorn)), saum: [M("#b4b8bb", "#e6e4df", vorn), .13], b: .48, l: 1.25, heb: .08 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return ARTEN.gaensesaeger.schwinge(g, i, n, seite);
    switch (g) {
      case "HS": return { c: "#2c2d30", glanz: .2 };
      case "AS": return n === 8 ? { c: "#dfdeda", saum: ["#b9b9b7", .1] } : i > 4 ? { c: "#eceae5" } : { c: "#3a3b3e" };
      case "GD": return n === 9 ? { c: (t) => t > .8 ? "#d8d8d5" : "#858b90" } : { c: (t) => t > .55 ? "#e6e4df" : "#7d8388" };
      case "TF": return { c: M("#6e7479", "#80868b", i / n), saum: ["#989da1", .08] };
      case "SF": return { c: M("#7b8186", "#8b9196", i % 5 / 5), saum: ["#9fa4a8", .09], muster: ["#646a6f", 1, .05] };
      case "ST": return { c: "#777c81", saum: ["#93989c", .1] };
      case "HD": return { c: "#36373a" };
      default: return { c: M("#828890", "#8f959a", i % 4 / 4), saum: ["#a5aaad", .11] };
    }
  },
});
}
