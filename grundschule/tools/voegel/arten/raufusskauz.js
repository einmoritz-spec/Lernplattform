/* braucht: waldkauz */
/* Raufußkauz. 25 cm, Spannweite 55 cm. Großer, eckiger Kopf mit hellem Gesichtsschleier, hochgezogenen Brauen (schaut erstaunt), dunklem Rand oben außen und schwarzem Fleck zwischen Auge und Schnabel,
   gelbe Augen, braune Oberseite mit weißen Flecken, weiße Unterseite verwaschen braun gefleckt, dicht weiß befiederte Füße */
{
  const m = .63, W = skaliert(ARTEN.waldkauz, m), A = [.06, .40];
  const kopfMass = (W, f, dy, breit) => { const K = W.kette[6]; return { kette: W.kette.map((k, i) => i === 6 ? [k[0], k[1] + dy, k[2] * f, breit] : i === 5 ? [k[0], k[1] + dy * .45, k[2] * (1 + (f - 1) * .6), k[3]] : i ? [k[0] + (i < 4 ? .02 : 0), k[1], k[2] * (i < 4 ? 1.15 : .97), k[3] * 1.02] : k), plus: W.plus.map(([x, y, z, rx, ry, rz, k, minus]) => [K[0] + (x - K[0]) * f, K[1] + dy + (y - K[1]) * f, z * f, rx * f, ry * f, rz * f, k * f, minus]) }; };   // Kopf samt Gesichtswülsten um seine Mitte, sonst rutschen die Augen zusammen
  const F0 = { ober: ["#5a3f2e", "#6d503a"], strich: "#4a3424", saum: "#7d6048" };
  /* Schwingen dunkel mit Reihen kleiner heller Flecken, Schwanz mit schmalen Binden, nicht jede Decke getupft */
  const a = eule(m, { ...F0, kopfmuster: ["#e5ded0", 4, .14], ruecken: ["#e5ded0", 4, .17], schwinge: "#5f4734", band: "#d8cebb", unten: "#ddd3c2" }, {
    name: "Raufußkauz", latein: "Aegolius funereus", laenge: 25, groesse: 50, nah: 4.4,
    auge: { farbe: "#efc41f", ring: "#14100c", pupille: .46, r: .185 }, schnabel: { farbe: () => "#d2c57e" }, bein: { hose: 1.8, hoseFeder: 1.7, hoseFarbe: "#e8e2d5", farbe: "#d8cfbd" },
    ...kopfMass(W, 1.10, .35, 1.10), schwanz: { laengen: [6.4, 6.4, 6.3, 6.2, 6.0, 5.8] },
    farbe(p) { return Vogel.fein(this, p, p => {
      const { kx, ky, kz, w, s, v, r } = p;
      if (s > .74 && kx > .25 && ky > -1.2) {
        /* Schleier: nach oben außen hochgezogen */
        const dy = ky - A[0] - .10 - Math.max(0, kz - .3) * .18, d = Math.hypot(dy * (dy > 0 ? .80 : 1.02), kz - A[1] - .02);
        if (Math.hypot(ky - A[0], kz - A[1]) < .23) return { c: "#2a2019", b: .3, l: .6 };
        if (oval(.19, .10, .11, .17, kz, ky, .25) > .5) return { c: "#2b211b", b: .3, l: .6 };
        if (kz < .09) return { c: ky > .46 ? F0.ober[0] : "#cfc8ba", b: .3, l: .65 };
        if (d < .54 && kx > .36) return { c: M("#c6c1b6", "#e0dcd1", w), muster: d > .34 ? ["#8a7c6b", 1, .12] : null, b: .26, l: .85 };
        if (d < .70) return { c: dy > -.1 ? M("#1f1611", "#35251a", w) : M("#7a624b", "#cfc5b2", w), b: .3, l: .7 };
      }
      if (s > .74) return { c: M(...F0.ober, w), muster: ["#e5ded0", 4, .14], b: .4 };
      if (v > .3) return { c: M(...F0.ober, w), muster: r > .5 ? ["#e8e1d3", 4, .17] : null, saum: [F0.saum, .1] };
      /* Unterseite: weiß mit verwaschenen braunen Längsflecken */
      if (r > .56) return { c: M("#85674d", "#a58a6e", w), saum: ["#e6dfd1", .16], b: .42 };
      return { c: M("#ece7dc", "#ddd5c5", w), muster: w > .5 ? ["#85674d", 1, .2] : null, b: .42, l: 1.05 };
    }); },
  }), alt = a.schwinge;
  a.schwinge = function (g, i, n, seite) {
    if (seite === "u") return alt.call(this, g, i, n, seite);
    if (g === "ST") return { c: t => Math.sin(t * 22) > .62 ? "#ddd5c4" : "#5a4232" };
    if (g === "HS" || g === "AS" || g === "TF") return { c: (t, q) => t > .2 && q > .2 && Math.sin(t * 19) > .55 ? "#e3dccd" : "#58402f" };
    return i % 3 ? { c: M("#5a3f2e", "#6b4e39", i % 4 / 4), saum: ["#7d6048", .07] } : { c: (t, q) => Math.hypot((t - .7) * 3.2, q - .25) < .80 ? "#ece6da" : "#5c422f" };
  };
  art("raufusskauz", a);
}
