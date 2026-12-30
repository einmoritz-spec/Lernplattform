/* braucht: mauersegler */
/* Alpensegler, immer in der Luft. 22 cm, Spannweite 55 cm. Bau wie der Mauersegler, ein Drittel größer und kräftiger. Oben braun, unten leuchtend weißer Bauch,
   davor ein braunes Brustband und ein kleiner weißer Kehlfleck, Unterschwanz wieder braun. Langsamere, tiefere Schläge, viel Gleiten */
{
  const m = 1.31;
  art("alpensegler", nach(ARTEN.mauersegler, m, {
    name: "Alpensegler", latein: "Tachymarptis melba", laenge: 22, groesse: 64, nah: 6.4,
    kette: [[-4.8, 4.5, .6, 1.1], [-3.4, 4.6, 1.15, 1.14], [-1.4, 4.72, 1.66, 1.14], [.8, 4.92, 1.86, 1.12], [2.6, 5.12, 1.68, 1.1], [3.9, 5.33, 1.44, 1.08], [4.6, 5.42, 1.30, 1.06]].map(([x, y, r, z]) => [x * m, y * m, r * m, z]),
    farbe(p) {
      const { v, w, r } = p, b = .34;
      return Vogel.fein(this, p, q => {
        const x = q.x / m, n = (w - .5) * .16, kx = q.kx + n, ky = q.ky + n, braun = M("#5c4c3f", "#705e4f", w);
        /* Kehlfleck unter dem Schnabel, Brustband, weißer Bauch bis vor den Schwanz. Die Grenze an den Flanken liegt tief */
        const kehle = weich(-.28, -.44, ky) * weich(-.35, -.10, kx), bauch = weich(3.0, 2.72, x + n) * weich(-2.7, -2.3, x + n) * weich(.02, -.16, v + (r - .5) * .16);
        const maske = oval(.62, .06, .34, .20, q.kx, q.ky, .5);
        return { c: M(M(M(braun, "#94816e", kx > -.2 && ky > .1 ? weich(.3, 1.1, kx) * .5 : 0), "#3e332b", maske * .7), "#eeebe5", Math.max(kehle * .92, bauch)), saum: Math.max(kehle, bauch) > .4 ? ["#dcd8d0", .05] : ["#7c6a58", .10], b, glanz: .15 };
      }, .5);
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#7d7065", saum: ["#655a50", .1] } : g === "ST" ? { c: "#5f5348" } : { c: M("#54483d", "#65574a", i % 3 / 3), saum: ["#8c7c6b", .12] };
      switch (g) {
        case "HS": return { c: i < 4 ? "#4d4137" : M("#53473c", "#625548", i / n) };
        case "AS": return { c: "#5c4e42", saum: ["#746353", .08] };
        case "ST": return { c: "#51453a" };
        default: return { c: M("#5d4e41", "#6e5d4e", i % 4 / 4), saum: ["#8d7a67", .12] };
      }
    },
    schnabel: { ...ARTEN.mauersegler.schnabel, laenge: .66, form: ARTEN.mauersegler.schnabel.form.map(([t, ...q]) => [t, ...q.map(x => x * 1.75)]) },
    auge: { ort: [.46, .08], r: .20, farbe: "#2a1b12", lid: { farbe: "#3a2f28", oben: .62, neig: -.12 } },
    schwanz: { ort: [-4.5 * m, 4.55 * m], laengen: [5.2, 5.5, 6.1, 7.1, 8.6], breite: 1.15 },
    offen: { arm: 2.2, hand: 4, hs: [22.2, 18.9, 16.4, 14.6, 13.1, 12, 11, 10.2, 9.5, 8.9, 8.4, 8, 7.6, 7.2, 6.9, 6.7, 6.4, 6.2, 6, 5.9, 5.7, 5.6, 5.5, 5.4, 5.3, 5.3, 5.2, 5.2], breite: 1.1, tiefe: 5.2, winkel: [30, 88, 1.25] },
    schlag: { amp: 40, hub: 4, falte: 26, pfeil: 9 },
  }));
}
