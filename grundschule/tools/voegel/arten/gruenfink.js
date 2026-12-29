/* Grünfink, Männchen. 15 cm, Spannweite 26 cm. Kräftig, großer Kopf, dicker heller Schnabel */
art("gruenfink", {
  name: "Grünfink", latein: "Chloris chloris", laenge: 15, groesse: 44, nah: 4.9, singt: true,
  kette: [[-3.7, 2.3, .55, 1.05], [-2.5, 2.65, 1.2, 1.05], [-1, 3.2, 1.86, 1.04], [.5, 4.1, 2.2, 1], [1.6, 5.2, 2, .98], [2.1, 6.3, 1.69, .95], [2.45, 7.05, 1.43, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[3.1, 6.98, 0, .91, .8, .77, .6], [1.75, 7.2, 0, 1.23, 1.2, 1.02, .5], [2.35, 4.6, 0, 1.55, 1.5, 1.5, .9]],
  schnabel: { ort: [.93, -.10], winkel: -5, laenge: 1.3, unter: .92, form: [[0, .6, -.52, .54, -.10], [.2, .58, -.49, .5, -.13], [.45, .46, -.4, .39, -.12], [.75, .22, -.25, .22, -.10], [.92, .04, -.16, .09, -.09], [1, -.07, -.09, .02, -.08]], farbe: (t, h, z, ob) => M(M("#b89a90", "#cbb0a5", h), "#7d6a66", weich(.7, 1, t) * (ob ? .8 : .3)) },
  auge: { ort: [.42, .14], r: .17, farbe: "#22150d" },
  bein: { ort: [-.35, 2.2, .85], lauf: 1.6, dicke: .1, zehe: 1, farbe: "#a87f74", hose: .62, hoseFarbe: "#a9a05e", hoseFeder: .5, fuss: [.35, 0], neig: 38 },
  feder: { kopf: .24, rumpf: .42 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;

    /* olivgrün, am Bauch gelber, Wangen und Nacken grau überhaucht, dunkler Zügel */
    if (oval(.62, .10, .34, .22, kx, ky) > .5 && kx < .95) return { c: M("#4c4c2c", "#5b5a34", w), b, l: .8 };
    if (kx > .15 + w * .5 && ky > .34 && ky < .72 || kx > .45 + w * .3 && ky > -.95 && ky < 0) return { c: M("#878235", "#938c40", w), b };
    if (kx > -1.5 && ky > -1.0) { const grau = oval(-.45, -.25, .75, .62, kx, ky, .5); return { c: M(M("#6d6c3c", "#777545", w), M("#75755f", "#7f7e69", w), grau * .85), b }; }
    if (v > .22 + q && x < 1.9) return x < -1.9 + q ? { c: M("#82803a", "#918e45", w), b } : { c: M("#5e5d3b", "#686643", w), b };
    const seit = weich(1.0, 1.7, p.z) * weich(1.2, -.8, x);
    return { c: M(M(M("#7a773c", "#888446", w), M("#989145", "#a49c4e", w), weich(3.4, 2, y) * .7), M("#84805c", "#918c6a", w), Math.max(seit * .7, weich(-1.4, -2.8, x) * .4)), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" ? { c: (t, q) => q > 0 && t < .75 ? "#c6b545" : "#8b897f" } : g === "AS" ? { c: "#8f8d83" } : g === "ST" ? { c: (t) => i > 1 && t < .6 ? "#c9b84a" : "#807d74" } : { c: "#bdb56a" };
    switch (g) {
      case "HS": return { c: (t, q) => q > -.1 && t < .84 ? M("#d0b52c", "#c2a828", i / n) : "#38362f" };
      case "AS": return { c: (t, q) => q > .25 ? "#83836e" : "#4c4a42" };
      case "TF": return { c: "#5a584d", saum: ["#8a8870", .28] };
      case "HD": return { c: (t, q) => q > .2 ? "#c2a92e" : "#4b4a3a" };
      case "GD": return { c: "#6d6d5a", saum: ["#82826a", .25] };
      case "ST": return i > 1 ? { c: (t, q) => t < .56 && (i > 3 || q > -.2) ? "#ccb233" : "#36342e" } : { c: "#3c3a33", saum: ["#74744f", .12] };
      case "SF": return { c: M("#5e5d3b", "#75723f", i % 5 / 5) };
      default: return { c: M("#65643b", "#6e6c42", i % 3 / 3) };
    }
  },
  fluegel: { schulter: [1.75, 4.65], spitze: [-5.3, 2], hoehe: 2.35, bogen: .065, schulterfedern: .75, schirm: .69, ende: .36, flanke: -.08 },
  offen: { ort: [1.4, 5.1, 1.5], arm: 3.3, hand: 1.9, hs: [6, 6.5, 6.6, 6.5, 6, 5.3, 4.9, 4.7, 4.5, 4.4], breite: .86, tiefe: 4.2, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-3.4, 2.45], n: 12, laengen: [4.6, 4.8, 5.1, 5.4, 5.7, 5.7], breite: .85, ruhe: 4, winkel: 16 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.8, 4.6], [-2.5, 4.65, 1.05], [-1, 4.8, 1.55], [.6, 5, 1.75], [1.9, 5.35, 1.36], [2.9, 5.65, 1.4], [3.5, 5.9]], schwanz: 0, beine: false, faecher: 20 } },
});
