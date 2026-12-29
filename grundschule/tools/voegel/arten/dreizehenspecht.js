/* braucht: buntspecht */
/* Dreizehenspecht. 22 cm, Spannweite 35 cm. Dunkler Specht ohne jedes Rot: schwarz-weiß gestreifter Kopf, weißer, dunkel gebänderter Streif vom Nacken über den Rücken,
   fast schwarze Flügel mit feinen weißen Punkten (kein weißes Schulterfeld), dicht gebänderte Flanken. Männchen mit gelbem, Weibchen mit grau-weiß gestricheltem Scheitel.
   Nur drei Zehen: zwei nach vorn, eine nach hinten (bein.vorn) */
{
  const m = .955, B = ARTEN.buntspecht, schwarz = "#1b1b1e", weiss = "#e8e6de";
  /* jung: nur ein Fleck Gelb auf dem Scheitel, Schwarz bräunlich, Weiß schmutzig */
  const kleid = (mann, jung) => function (p0) { return Vogel.fein(this, p0, p => {
    const g = zeichnen(jung ? { ...p, jung } : p, mann); return jung ? { ...g, c: V.mix(F(g.c), F("#54483a"), .14), glanz: 0, l: (g.l || 1) * 1.05 } : g;
  }); };
  const zeichnen = (p, mann) => {
    const { x, y, z, v, kx, ky, kz, w, s } = p, dunkel = { c: M("#1c1c20", "#242428", w), glanz: .4, b: .36 };
    if (s > .62 && (kx > -1.55 || ky > -.3)) {
      if (p.jung && ky > .48 && kx > -.9 && kx < .85) {
        if (oval(.22, .88, .42, .36, kx, ky) > .5 && kz < .65) return { c: M("#d4b43a", "#b39530", w), b: .3, heb: .16, muster: w > .65 ? ["#4a3c18", 1, .2] : null };
        return { c: w > .8 ? "#9a958a" : M("#26221f", "#332e29", w), b: .3, heb: .1 };
      }
      /* Scheitel: beim Männchen zitronengelb, beim Weibchen schwarz mit feinen weißgrauen Strichen */
      if (ky > .50 + Math.max(0, kx - .4) * .2 && kx < .80 && kx > -.55 && kz < .72) {
        if (mann) return { c: M("#d9b830", "#bf981f", w), b: .3, heb: .14, muster: w > .82 ? ["#5a4a14", 1, .14] : null };
        return { c: Math.sin(kx * 17 + kz * 9) + (w - .5) * 1.4 > .35 ? "#c9c9c4" : M("#232327", "#4a4a4e", w), b: .3, heb: .1 };
      }
      if (ky > .50 && kx > -.9) return { c: w > .8 && kx < .7 ? "#a9a9a6" : "#1b1b1f", b: .3 };
      /* weißer Streif hinter dem Auge in den Nacken */
      if (linie([[.24, .34], [-.35, .38], [-.95, .26], [-1.6, .34]], kx, ky, .10) > .5) return { c: weiss, b: .3 };
      /* weißer Bartstreif von der Schnabelwurzel unter dem Auge an den Halsseiten hinab */
      if (linie([[1.08, -.17], [.55, -.26], [-.15, -.36], [-.75, -.50], [-1.15, -.85], [-1.35, -1.35]], kx, ky, .12) > .5) return { c: weiss, b: .3 };
      /* schwarzer Kinnstreif darunter, läuft in die Brustseite aus */
      if (linie([[1.0, -.44], [.35, -.58], [-.30, -.74], [-.75, -1.05], [-.9, -1.55], [-.8, -2.1]], kx, ky, .13) > .5) return { c: schwarz, b: .32 };
      if (ky > -.45 - Math.max(0, -kx - .4) * .5 && (kx > -1.2 || v > -.1)) return dunkel;
      if (kx > -.3 && ky <= -.45) return { c: M("#eceae2", "#dedbd1", w), b: .34 };
    }
    /* Rückenstreif: weiß mit dunklen Querbinden, mitten zwischen den Flügeln */
    if (v > .50 && s > .24 && s < .74 && z < 1.25 + Math.max(0, s - .55) * 2) return Math.sin(x * 3.6 + z * 1.2) + (w - .5) * .9 > .45 ? { c: "#2a2a2e" } : { c: M(weiss, "#d6d3c9", w), b: .38 };
    if (v > .24) return { c: M("#1b1b1f", "#232327", w), glanz: .4 };
    /* Unterseite: Kehle und Brustmitte weiß, Brustseiten gestrichelt, Flanken, Bauch und Unterschwanz dunkel gebändert, kein Rot */
    const hell = M("#e2ded2", "#d4cfc1", w);
    const quer = Math.sin(x * 4.6 - y * 1.6 + p.r * 2.2);
    if (s > .56) return { c: hell, muster: z > 1.0 && w > .25 ? ["#242428", 1, .34] : null, b: .38 };
    const flanke = weich(-.95, -.55, v);
    if (quer > .3 - flanke * .35 && (flanke > .25 || s < .25)) return { c: M("#35343a", "#4a484c", w), b: .34 };
    return { c: hell, muster: flanke > .2 && w > .6 ? ["#3b393d", 2, 2] : null, b: .36 };
  };
  const schwinge = function (g, i, n, seite) {
    if (seite === "u") return B.schwinge.call(this, g, i, n, seite);
    /* feine weiße Punktreihen auf Schwingen und Decken, sonst alles schwarz */
    const punkte = (f, t0, ab) => ({ c: (t, q) => t > t0 && Math.abs(q) > ab && Math.sin(t * f) > .35 ? weiss : "#1b1b1e" });
    const tupfen = t0 => ({ c: (t, q) => t > t0 && t < t0 + .2 && q > -.1 && q < .75 ? "#d6d4cc" : "#1c1c20" });
    switch (g) {
      case "HS": return punkte(21, .12, .2);
      case "AS": return punkte(18, .28, .28);
      case "TF": return punkte(14, .4, .4);
      case "GD": return i % 2 ? tupfen(.64) : { c: "#1c1c20" };
      case "MD": return i % 3 === 1 ? tupfen(.6) : { c: "#1c1c20" };
      case "ST": return i < 3 ? { c: "#1b1b1e" } : { c: t => t < .45 ? "#1b1b1e" : Math.sin(t * 26) > 0 ? "#dcd8cc" : "#1b1b1e" };
      default: return { c: "#1c1c20", glanz: .4 };
    }
  };
  Vogel.dreizehenJung = kleid(true, true);
  art("dreizehenspecht", nach(B, m, { name: "Dreizehenspecht", latein: "Picoides tridactylus", laenge: 22, groesse: 45,
    schnabel: { laenge: 2.65, farbe: t => M("#6d737a", "#34383e", t) }, auge: { farbe: "#4a1a14", pupille: .45 },
    bein: { farbe: "#6c706c", hoseFarbe: "#8d8a84", vorn: [-.3, .3] }, farbe: kleid(true), schwinge,
    bilder(l) { return B.bilder.call(this, l).map(b => b.id === "x1" ? { ...b, haltung: { ...b.haltung, kette: b.haltung.kette.map(q => q && [q[0] * m, q[1] * m]) } } : b); },
  }));
  art("dreizehenspecht-w", { ...ARTEN.dreizehenspecht, name: "Dreizehenspecht, Weibchen", farbe: kleid(false) });
}
