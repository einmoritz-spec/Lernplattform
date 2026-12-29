/* Elster. 46 cm, davon 24 cm gestufter Schwanz, Spannweite 56 cm. Schwarzweiß, Flügel blau, Schwanz grün schillernd */
art("elster", singvogel(vergroessert(RABENVOGEL, .64), {
  name: "Elster", latein: "Pica pica", laenge: 46, groesse: 78, nah: 5.4, singt: true,
  farbe(p) {
    const { x, y, v, w, r } = p, s = flaum(M("#15161a", "#202229", w), { glanz: .6 });
    if (y > 11.6 + .5 * (w - .5) - .35 * (x - 3)) return s;
    if (v > .62 + .12 * w && x < 3) return x < -3.6 && x > -5.2 ? flaum(M("#b9bab8", "#cfd0cd", w)) : s;
    if (x < -4.3 + .5 * w || y < 5.6 + .4 * w && x < -1.5) return s;
    return flaum(M("#d9dbdb", "#e9e9e6", w), { l: 1.5 });
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" ? { c: (t, q) => t < .82 && Math.abs(q) < .62 ? "#d6d7d6" : "#2b2c30" } : { c: "#26272b" };
    switch (g) {
      case "HS": return { c: (t, q) => t < .80 && q > -.1 && q < .7 ? "#dcdddc" : M("#1c2c33", "#1b2030", t), glanz: .9 };
      case "AS": case "TF": return { c: M("#1d3a58", "#1b3049", i / n), glanz: 1.3 };
      case "GD": case "HD": return { c: "#1b3a55", glanz: 1.2 };
      case "SF": return { c: M("#d6d8d8", "#e6e6e3", i % 5 / 5) };
      case "ST": return { c: t => M(M("#143a30", "#1d4a3a", weich(.1, .5, t)), "#33244f", weich(.72, .92, t)), glanz: 1.4 };
      default: return { c: "#171a20", glanz: .7 };
    }
  },
  fluegel: { flanke: .16, spitze: [-11.5, 6.0], hoehe: 4.7, schulterfedern: .62, schirm: .74 },
  offen: { arm: 9, hand: 5.6, hs: [6, 8.6, 10.4, 11.6, 11.9, 11.6, 10.9, 10.2, 9.8, 9.5], tiefe: 9, winkel: [18, 85, .75], finger: 0 },
  schwanz: { laengen: [24, 23.6, 20.4, 17.2, 14.2, 11.4], breite: 2.3, ruhe: 2.6, winkel: 16 },
  bilder: nachHinten(5),
  bein: { lauf: 4.4, hoseFarbe: "#1a1b1f" },
  gleiten: { arm: 9, hand: -4, pfeil: 0, pfeilHand: 8, biegung: .06 }, schlag: { amp: 46, hub: 10, falte: 38 },
}));
