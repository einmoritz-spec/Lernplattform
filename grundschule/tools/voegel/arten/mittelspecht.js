/* braucht: buntspecht */
/* Mittelspecht. 21 cm, Spannweite 34 cm. Wie ein kleiner Buntspecht, aber mit ganz roter Kappe (ohne schwarzen Rand), viel Weiß im Gesicht, schwarzem Streif, der den Schnabel nicht erreicht,
   gestrichelten Flanken und rosa Unterschwanz, der weich in den gelblichen Bauch übergeht. Beide Geschlechter sehen fast gleich aus */
{
  const m = .92, B = ARTEN.buntspecht;
  art("mittelspecht", nach(B, m, { name: "Mittelspecht", latein: "Dendrocoptes medius", laenge: 21, groesse: 44,
    schnabel: { laenge: 2.05, farbe: t => M("#6a7178", "#34383e", t) }, auge: { r: .17, ort: [.40, .12], farbe: "#571c12", pupille: .42 },
    farbe(p) { return Vogel.fein(this, p, p => {
      const { v, kx, ky, kz, w, s, r } = p;
      if (s > .60) {
        if (ky > .40 + Math.max(0, kx - .2) * .2 && kx < .60 && kx > -1.25 - (ky - .4) * .3) return { c: M("#c2342a", "#a92c27", w), b: .32, l: 1.1, heb: .2 };
        if (linie([[.20, -.60], [-.45, -.76], [-1.05, -.62], [-1.45, -.05]], kx, ky, .14) > .5 || linie([[-.9, -.74], [-1.2, -1.35], [-1.0, -1.95]], kx, ky, .19) > .5) return { c: "#1b1c20", b: .34 };
        if (kx > .55 && ky > 0) return { c: M("#c3ad8c", "#cfbb9a", w), b: .3 };
        if (kx < -1.2 && v > .15) return { c: "#1a1c22", glanz: .5, b: .36 };
        if (ky > -.8) return { c: M("#e6e2d6", "#d8d4c8", w), b: .34 };
      }
      if (v > .24) return { c: "#1b1d22", glanz: .5 };
      /* Bauch: oben weißlich, dann gelblich-beige, hinten rosarot; Flanken mit feinen dunklen Strichen */
      const rosa = weich(.36, .14, s + (r - .5) * .12) * weich(.4, .15, v);
      const grund = V.mix(M("#ded7c8", "#d6bd92", weich(.66, .42, s)), F("#bd4a48"), rosa);
      return { c: M(grund, rosa > .5 ? "#a83b3c" : "#c8b595", w * .6), muster: s < .72 && s > .2 && v > -.75 && w > .2 ? ["#3a302a", 1, .22] : null, b: .38 };
    }); },
    schwinge(g, i, n, seite) {
      const o = B.schwinge.call(this, g, i, n, seite);
      if (seite === "o" && (g === "TF" || g === "AS")) return { c: (t, q) => t > .2 && Math.abs(q) > .15 && Math.sin(t * 17) > .25 ? "#e9e6dc" : "#1c1d21" };
      return o;
    },
    bilder(l) { return B.bilder.call(this, l).map(b => b.id === "x1" ? { ...b, haltung: { ...b.haltung, kette: b.haltung.kette.map(p => p && [p[0] * m, p[1] * m]) } } : b); },
  }));
}
