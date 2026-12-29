/* Rotkehlchen. 14 cm, Spannweite 21 cm. Kugelig und aufrecht auf dünnen, langen Beinen, großes Auge */
art("rotkehlchen", singvogel(gestellt(vergroessert(KLEINVOGEL, 1.16), 7, .75), {
  name: "Rotkehlchen", latein: "Erithacus rubecula", laenge: 14, groesse: 46, nah: 4.4, singt: true,
  schnabel: { ort: [.94, -.08], winkel: -6, laenge: .98, unter: .95, bogen: -.03, form: [[0, .17, -.17, .18, -.02], [.45, .12, -.12, .11, -.02], [.85, .04, -.07, .05, -.02], [1, -.03, -.04, .01, -.03]], farbe: t => M("#3a332e", "#221f1e", t) },
  auge: { ort: [.42, .14], r: .175, farbe: "#1e130c" },
  farbe(p) {
    const { x, y, v, kx, ky, w, r } = p;
    const rand = vieleck([[1.6, .72], [.75, .60], [.40, .42], [.08, .18], [-.02, -.2], [-.12, -.7], [-.45, -1.4], [-.75, -2.1], [-.2, -2.75], [.9, -3.0], [3, -2.4], [3, .8]], kx, ky) + (w - .5) * .10;
    if (rand < 0) return flaum(M(M("#b8692a", "#c98038", w * .7 + r * .3), "#ab5a24", weich(-.6, .3, ky)), { l: 1.4 });
    if (rand < .42 + .25 * weich(-.8, -2, ky) && ky < .9 && v < .75) return flaum(M("#83898a", "#989b96", w));
    if (v > .05 + .2 * r || ky > -.9 && kx > -1.4) return flaum(M("#625843", "#746a53", w), { l: 1.25 });
    return flaum(M(M("#d8d5ca", "#e6e3da", w), "#a3916f", weich(-.7, 0, v + (w - .5) * .4) * .8), { l: 1.55, heb: .19 });
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#9a9184" } : { c: "#cfc0a4" };
    switch (g) {
      case "HS": return { c: "#51463a", saum: ["#7f7058", .10] };
      case "AS": return { c: "#5a4e3f", saum: ["#81735a", .12] };
      case "TF": return { c: "#5f5342" };
      case "GD": return { c: "#625541", muster: ["#b0935f", 3, .92] };
      case "ST": return { c: "#5f4f3b", saum: ["#77664e", .08] };
      default: return { c: M("#655740", "#73644c", i % 4 / 4) };
    }
  },
  bein: { lauf: 2.35, dicke: .075, farbe: "#6e4d3a", hoseFarbe: "#b9ad95", fuss: [.65, 0], neig: 20, zehe: 1.1 },
  offen: { hs: [2.6, 3.8, 4.5, 4.7, 4.7, 4.5, 4.3, 4.1, 4, 3.9] },
  schwanz: { laengen: [5.1, 5.3, 5.4, 5.4, 5.3, 5.1], breite: .85, winkel: 22 },
}));
