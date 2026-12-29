/* Schwanzmeise, weißköpfig. 14 cm, davon 8 cm Schwanz, Spannweite 17 cm */
art("schwanzmeise", singvogel(vergroessert(KLEINVOGEL, .84), {
  name: "Schwanzmeise", latein: "Aegithalos caudatus", laenge: 14.5, groesse: 46, nah: 5.2, singt: true,
  kette: [[-2.1, 1.95, .5, 1.05], [-1.35, 2.25, 1.05, 1.04], [-.4, 2.65, 1.52, 1.02], [.5, 3.2, 1.66, 1], [1.0, 3.9, 1.48, 1], [1.28, 4.5, 1.24, 1], [1.38, 4.85, 1.13, 1]],
  plus: [[1.72, 4.62, .25, .62, .6, .55, .5]],
  schnabel: { ort: [.90, -.17], winkel: -14, laenge: .42, unter: .92, bogen: -.1, form: [[0, .17, -.15, .15, 0], [.5, .13, -.09, .09, -.01], [1, -.02, -.03, .01, -.02]], farbe: () => "#1b1c1f" },
  auge: { ort: [.40, .02], r: .13, farbe: "#22150d", ring: "#7a4a35" },
  farbe(p) {
    const { x, y, v, kx, ky, w, r } = p;
    if (Math.hypot(kx, ky) < 1.15 || kx > -1 && ky > -1) return flaum(M("#dcdcd8", "#ebeae5", w), { l: 1.4 });
    if (v > .52 + .1 * w && kx < -.95) return flaum(M("#1b1b1e", "#2b292b", w), { l: 1.5 });
    if (v > .15 && x < -.2 + .4 * w) return flaum(M("#a4767a", "#c9a5a2", w));
    const rosa = weich(.4, -1.5, x + (w - .5) * .8) * weich(-1.1, .3, v + weich(-.8, -1.6, x)) * .8 + weich(-1.1, -1.9, x) * .4;
    return flaum(M(M("#dcd9d3", "#e9e6e0", w), "#b98a87", rosa), { l: 1.7, heb: .2 });
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "ST" ? { c: i > 2 ? "#dedcd8" : "#3b3a3c" } : g === "HS" || g === "AS" ? { c: "#8b8888" } : { c: "#d9d2ce" };
    switch (g) {
      case "HS": return { c: "#2c2a2b" };
      case "AS": return { c: "#312f30", saum: ["#d8d4ce", .12] };
      case "TF": return { c: "#353233", saum: ["#dedad3", .30] };
      case "ST": return { c: (t, q) => i > 2 && (q > -.05 || t > .93) ? "#e2e0dc" : "#19191c" };
      case "SF": return { c: M("#a77b7d", "#c6a19e", i % 5 / 5) };
      default: return { c: M("#232224", "#312e30", i % 3 / 3) };
    }
  },
  bein: { farbe: "#2c2624", hoseFarbe: "#d5c6c0" },
  fluegel: { schulter: [1.35, 3.45], spitze: [-2.75, 2.05], hoehe: 1.75 },
  offen: { ort: [.9, 4.1, 1.15], arm: 2.2, hand: 1.45, hs: [1.9, 2.9, 3.4, 3.7, 3.7, 3.6, 3.4, 3.2, 3.1, 3.0] },
  schwanz: { ort: [-1.95, 2.05], laengen: [8.0, 8.6, 8.7, 8.0, 6.9, 5.6], breite: .52, ruhe: 2.2, winkel: 24 },
  bilder: nachHinten(2.2),
}));
