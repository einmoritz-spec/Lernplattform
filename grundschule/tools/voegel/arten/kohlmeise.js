/* Kohlmeise, Männchen. 14 cm, Spannweite 23 cm */
art("kohlmeise", singvogel(vergroessert(KLEINVOGEL, 1.18), {
  name: "Kohlmeise", latein: "Parus major", laenge: 14, groesse: 46, nah: 4.4, singt: true,
  farbe(p) {
    const { x, y, z, v, kx, ky, w, r } = p, k = M("#14171d", "#232a33", w * .8), nah = Math.hypot(kx, ky) < 1.75;
    if (nah || kx > -1.2 && ky > -1.2) {
      if (flaeche([[.50, -.08], [.1, .0], [-.5, .04], [-.88, -.10], [-.95, -.38], [-.70, -.66], [-.2, -.70], [.3, -.48]], kx, ky, .1) > .5) return flaum(M("#d2d7d8", "#e3e6e3", w), { l: 1.2, b: .28 });
      if (kx < -1.02 && ky < .35 && ky > -.7) return flaum(M("#a9ad62", "#8f985a", w));
      if (kx > -1.15 && ky > -1.25 && (ky > -1 || kx > -.7)) return { c: k, l: 1.1, b: .28, glanz: .25 };
    }
    if (z < (.55 - .28 * weich(2.5, 5.5, y)) + .18 * w && v < 0 && x > -1.6) return flaum(k);
    if (v > .30 + .2 * r) return { c: M(M("#687647", "#7a8752", w), "#71838a", weich(-.6, -2.2, x)), l: 1.25, b: .26, heb: .13 };
    return flaum(M(M("#b9a932", "#cbbd4c", w * .7 + r * .3), "#d2d2b4", weich(-1.6, -2.8, x)), { l: 1.45, heb: .17 });
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "ST" ? { c: i > 4 ? "#dcdedb" : "#6b737a" } : g === "HS" || g === "AS" ? { c: "#8d949a" } : { c: "#cfd2c6" };
    switch (g) {
      case "HS": return { c: (t, q) => q < -.45 ? "#93a4af" : "#2e353e" };
      case "AS": return { c: (t, q) => q < -.1 ? "#6d8494" : "#2f3741" };
      case "TF": return { c: "#363e46", saum: ["#c3cbb9", .16] };
      case "GD": return { c: "#3b464f", muster: ["#dfe3de", 3, .80] };
      case "HD": return { c: "#3a454f" };
      case "ST": return { c: (t, q) => i === 5 && q > -.1 ? "#dfe3e2" : i < 1 ? "#4f6878" : "#3b4b58", saum: ["#5d7484", .07] };
      case "SF": return { c: M("#6b794a", "#6d8078", i % 5 / 5) };
      default: return { c: M("#566c7c", "#64798a", i % 3 / 3) };
    }
  },
  schwanz: { laengen: [5.9, 6.0, 6.0, 5.9, 5.8, 5.6] },
}));
