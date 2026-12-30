/* braucht: mehlschwalbe */
/* Felsenschwalbe. 14,5 cm, Spannweite 33 cm. Kräftige, breitflügelige Schwalbe: oben matt graubraun, Kehle und Brust schmutzig weiß ohne Brustband, zum Schwanz hin immer dunkler.
   Dunkle Unterflügeldecken, Schwanz fast gerade mit weißen Flecken, die nur beim Fächern aufleuchten. Gleitet viel an Felswänden entlang */
{
  const m = 1.07, braun = w => M("#6d6054", "#7f7265", w);
  /* weißer Fleck vor der Spitze, nicht auf den mittleren und den äußersten Federn */
  const schwanz = (c, i) => i < 1 || i > 4 ? { c } : { c: (t, q) => M(c, "#f1ede4", oval(.70, -.12, .085, .58, t, q, .4)) };
  art("felsenschwalbe", nach(ARTEN.mehlschwalbe, m, {
    name: "Felsenschwalbe", latein: "Ptyonoprogne rupestris", laenge: 14.5, groesse: 45, nah: 5.1,
    kette: [[-3.3, 1.45, .45, 1.1], [-2.3, 1.85, 1.0, 1.1], [-.95, 2.5, 1.58, 1.08], [.45, 3.4, 1.80, 1.05], [1.4, 4.45, 1.56, 1.01], [1.95, 5.4, 1.34, 1], [2.3, 5.98, 1.22, .98]].map(([x, y, r, z]) => [x * m, y * m, r * m, z]),
    plus: [[2.9 * m, 5.82 * m, 0, .85 * m, .60 * m, .78 * m, .6 * m], [2.0 * m, 3.9 * m, 0, 1.15 * m, 1.2 * m, 1.25 * m, .8 * m]],
    bein: { farbe: "#a8867a", hoseFarbe: "#a3978a" },
    auge: { r: .185, farbe: "#1f140e" },
    farbe(p) {
      return Vogel.fein(this, p, q => {
        const { v, w, r, s } = p, n = (w - .5) * .16, kx = q.kx + n, ky = q.ky + n;
        /* Kappe bis unter das Auge, Kinn fein gestrichelt, Kehle und Brust hell, Bauch grau, Unterschwanz dunkel */
        const oben = Math.max(weich(-.34, -.16, ky + Math.max(0, -kx) * .28) * weich(-1.9, -1.5, kx), weich(.06, .26, v + (r - .5) * .2));
        const hell = M(M("#e4ded3", "#d3cbbf", w), M("#a89b8d", "#978a7c", w), weich(.62, .30, s + (r - .5) * .12)), unten = M(hell, "#64584d", weich(.24, .06, s));
        const kinn = weich(.35, .8, kx) * weich(-.95, -.5, ky) * (w > .5 ? .6 : .2), maske = oval(.72, -.02, .36, .20, q.kx, q.ky, .6) * .55;
        return { c: M(M(M(unten, "#8a7c6e", kinn), braun(w), oben), "#3f362f", maske), b: .32 };
      }, .5);
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#8f857b", saum: ["#776d63", .1] } : g === "ST" ? schwanz("#6b6056", i) : { c: M("#4d433a", "#5a4f45", i % 3 / 3) };
      switch (g) {
        case "HS": return { c: M("#453c34", "#4e443b", i / n), saum: ["#6d6156", .06] };
        case "AS": case "TF": return { c: "#574c42", saum: ["#7f7265", .10] };
        case "ST": return schwanz("#4d433a", i);
        default: return { c: M("#675b4f", "#766a5d", i % 4 / 4), saum: ["#8f8273", .10] };
      }
    },
    fluegel: { schulter: [1.55 * m, 4.05 * m], spitze: [-7.4 * m, 1.05 * m], hoehe: 1.95 * m },
    offen: { hs: [9.3, 9.2, 8.7, 8.0, 7.3, 6.6, 6.0, 5.5, 5.2, 5.0], tiefe: 5.3, arm: 3.1, hand: 2.7, breite: 1.15 },
    schwanz: { laengen: [4.9, 4.95, 5.0, 5.1, 5.2, 5.3], breite: .95 },
    schlag: { amp: 40, hub: 8, falte: 34, pfeil: 4 },
    haltungen: { ruhe: {}, flug: { ...skaliert(ARTEN.mehlschwalbe, m).haltungen.flug, faecher: 30 } },
  }));
}
