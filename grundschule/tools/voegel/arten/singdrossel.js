/* Singdrossel. 22 cm, Spannweite 35 cm. Oben warm graubraun, Brust gelblich mit dunklen Tropfen in Reihen */
art("singdrossel", singvogel(gestellt(vergroessert(DROSSEL, .92), 5), {
  name: "Singdrossel", latein: "Turdus philomelos", laenge: 22, groesse: 56, nah: 5, singt: true,
  schnabel: { farbe: (t, h, z, ob) => ob ? M("#5d4c3a", "#3d342b", t) : M("#b5945c", "#6d583c", t) },
  auge: { r: .185, ring: "#b7a07a", pupille: .5 },
  farbe(p) {
    const { x, y, z, v, kx, ky, w, r } = p, tropfen = (h, g) => w < g ? flaum(t => t > .50 ? M("#3a2b1f", "#4d3a2a", r) : h, { b: .34, l: 1.0, heb: .16 }) : flaum(h);
    if (kx > -1.1 && ky > -1.15) {
      if (linie([[.98, .12], [.55, .30], [.2, .32]], kx, ky, .09) > .5) return flaum(M("#b09b78", "#bfab88", w));
      if (kx > -.1 && linie([[.95, -.42], [.3, -.72], [-.3, -.95]], kx, ky, .09) > .5) return flaum("#54412f");
      if (ky < -.38 && kx > -.2) return flaum(M("#cfc2a6", "#ddd2ba", w));
      if (ky < .28 && kx < .75) return flaum(M("#84705a", "#a08c70", w), w > .7 ? { muster: ["#4e3c2b", 1, .4] } : {});
      return flaum(M("#6a573f", "#796549", w));
    }
    if (v > .18 + .15 * r) return flaum(M("#695740", "#79664c", w * .7 + r * .3));
    const gelb = weich(5.0, 8.2, y) * .9 + weich(.3, 1, z / 3) * .15, h = M(M("#d9d5ca", "#e4e0d6", w), "#c6a873", gelb * .75);
    return tropfen(h, x < -3 ? .04 : .21 * weich(3.6, 5.2, y) + .05);
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#9b8e7c" } : { c: "#c79a5c" };
    switch (g) {
      case "HS": return { c: "#55473a", saum: ["#8c775c", .10] };
      case "GD": case "MD": return { c: "#665440", muster: ["#b39460", 3, .92] };
      case "ST": return { c: "#645441", saum: ["#7a6850", .07] };
      default: return { c: M("#66543f", "#74614a", i % 4 / 4), saum: ["#867154", .08] };
    }
  },
  bein: { farbe: "#b08f77", hoseFarbe: "#cbbfa8" }, schwanz: { laengen: [8.1, 8.2, 8.2, 8.1, 7.9, 7.6], winkel: 22 },
}));
