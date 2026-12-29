/* Kleiber. 14 cm, Spannweite 25 cm. Flach geduckt, Kopf ohne Hals, langer Meißelschnabel, kurzer Schwanz */
art("kleiber", singvogel(gestellt(vergroessert(KLEINVOGEL, 1.2), -13), {
  name: "Kleiber", latein: "Sitta europaea", laenge: 14, groesse: 46, nah: 5, singt: true,
  schnabel: { ort: [.94, -.02], winkel: 1, laenge: 1.75, unter: .97, form: [[0, .27, -.25, .24, -.03], [.4, .21, -.21, .17, -.03], [.8, .08, -.13, .08, -.03], [1, -.02, -.05, .01, -.03]], farbe: (t, h, z, ob) => ob ? M("#4c5661", "#30353c", t) : M("#8b949c", "#4a5058", t) },
  auge: { ort: [.42, .12], r: .135 },
  farbe(p) {
    const { x, y, v, kx, ky, w, r } = p;
    if (linie([[1.2, -.02], [.42, .10], [-.4, .10], [-1.1, -.10], [-1.75, -.50]], kx, ky, .16 - .05 * weich(.4, 1, kx)) > .5) return { c: M("#17191d", "#262a30", w), l: 1, b: .28 };
    if (kx > -1.75 ? ky > Math.min(.08, .10 + (kx + .4) * .36) : v > .25 + .1 * r) return flaum(M("#5f7280", "#728491", w), { l: 1.2 });
    if (kx > -1.2 && ky > -.95 + .25 * kx) return flaum(M("#d9d8d0", "#e8e6de", w), { l: 1.2 });
    const flanke = weich(.3, -1.6, x + (w - .5)) * weich(4.4, 2.6, y + (w - .5) * .6);
    if (x < -2.9 && v < -.35 && w > .5) return flaum((t) => t > .74 ? "#e2ddd2" : "#8a4526");
    return flaum(M(M("#c39c69", "#d0ad7d", w * .7 + r * .3), M("#8f4d2b", "#a15e39", w), flanke), { l: 1.4 });
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "ST" ? { c: t => t > .62 && t < .86 && i > 2 ? "#e2e2de" : "#4c5156" } : g === "HS" || g === "AS" ? { c: "#8a8e92" } : { c: g === "UK" ? "#c6ab86" : "#4f5358" };
    switch (g) {
      case "HS": return { c: "#3a4148", saum: ["#6d7a85", .08] };
      case "AS": return { c: (t, q) => q < 0 ? "#63798a" : "#414b55" };
      case "TF": return { c: M("#5f727f", "#54666f", i / n) };
      case "ST": return i < 1 ? { c: "#5f7689" } : { c: t => t > .66 && t < .88 && i > 2 ? "#e4e4df" : "#25292e" };
      case "HD": return { c: "#48535e" };
      default: return { c: M("#5f727f", "#6d7f8c", i % 4 / 4) };
    }
  },
  bein: { farbe: "#7d5f48", zehe: 1.35, dicke: .11, hoseFarbe: "#a5683f" },
  offen: { hs: [2.4, 4.6, 5.7, 5.9, 5.8, 5.5, 5.1, 4.8, 4.6, 4.4] },
  schwanz: { laengen: [4.1, 4.1, 4.1, 4.1, 4.0, 3.9], breite: .95 },
}));
