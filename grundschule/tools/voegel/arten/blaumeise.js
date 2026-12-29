/* Blaumeise. 11,5 cm, Spannweite 19 cm */
art("blaumeise", singvogel(KLEINVOGEL, {
  name: "Blaumeise", latein: "Cyanistes caeruleus", laenge: 11.5, groesse: 40, nah: 4.2, singt: true,
  kette: [[-2.75, 2.25, .5, 1.05], [-1.75, 2.66, 1.16, 1.04], [-.55, 3.12, 1.82, 1.03], [.85, 3.72, 2.1, 1.0], [1.6, 4.68, 1.7, .98], [1.75, 5.62, 1.33, 1.0], [1.83, 6.12, 1.25, 1.0]], plus: [[2.3, 5.85, .28, .72, .66, .6, .5], [1.62, 6.98, 0, .55, .30, .5, .8]],
  auge: { pupille: .52, farbe: "#24170f", lidfarbe: "#39404a" },
  farbe(p) {
    const { x, y, v, kx, ky, w, r } = p, kopf = Math.hypot(kx, ky) < 1.6 && ky > -1.0 - .35 * kx;
    if (kopf || ky > -.6 && kx > -1.3) {
      if (linie([[1.1, -.05], [.45, .08], [-.4, .10], [-1.15, -.14]], kx, ky, .105) > .5) return { c: M("#1c2430", "#29333f", w), l: .8, b: .3 };
      if (linie([[1.0, -.72], [.5, -.97], [-.2, -1.0], [-.85, -.74], [-1.15, -.18]], kx, ky, .13) > .5 || oval(1.2, -.80, .60, .30, kx + (w - .5) * .1, ky, .1) > .5 && p.kz < .7) return { c: M("#1c2536", "#2a3546", w), l: .8, b: .3 };
      if (ky > .52 - .10 * kx + .06 * (w - .5) && kx < .60 + .1 * w) return { c: M("#365f92", "#5079a6", w), l: 1.1, b: .28 };
      if (kx < -.95 - .1 * w && ky < .4) return { c: M("#6e8288", "#83948f", w), b: .28 };
      if (kx > -1.15 && ky > -.98 + .55 * Math.max(0, kx - .4)) return { c: M("#c4cdd2", "#dadfdf", w), l: 1.2, b: .28 };
    }
    if (v > .30 + .2 * r) return { c: M(M("#66754f", "#77845d", w), "#7f957f", weich(-1.4, -2.3, x)), l: 1.25, b: .26, heb: .13 };
    if (y < 3.2 && p.z < .22 + .12 * w && x > -.6) return { c: M("#5a5f55", "#8d8c62", w), l: 1.3, b: .24 };
    const hell = weich(.2, -1.5, x + (w - .5) * .8) * weich(3.4, 2.0, y);
    return { c: M(M("#b8ae3a", "#cbc45a", w * .7 + r * .3), "#cbcaa0", hell), l: 1.45, b: .24, heb: .17 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#98a1a6" } : { c: "#d9dbb8" };
    switch (g) {
      case "HS": return { c: (t, q) => q < -.45 ? "#8ba6b9" : "#37495c" };
      case "AS": return { c: (t, q) => q < -.1 ? "#456f96" : "#33485f", muster: ["#d6dcd9", 3, .96] };
      case "TF": return { c: M("#40617f", "#4c7296", i / n), muster: ["#dfe3de", 3, .90] };
      case "GD": return { c: M("#34567f", "#3f658f", i / n), muster: ["#e9ebe4", 3, .80] };
      case "HD": return { c: "#2f4f7a" };
      case "ST": return { c: (t, q) => i === 5 && q > .3 ? "#b9c8d0" : "#416a90", saum: ["#557fa4", .07] };
      case "SF": return { c: M("#6c7f58", "#7a8b66", i % 5 / 5) };
      default: return { c: M("#3f658f", "#4d759b", i % 3 / 3) };
    }
  },
}));
