/* Reihererpel im Schlichtkleid: Kopf und Brust stumpf schwarzbraun, Flanken graubraun statt weiß, Schopf kurz, Auge gelb */
erpel("reiherente", (m, w) => ({ plus: w.plus, farbe(p) { const r = m.farbe.call(this, p), { x, y, s, w: z } = p; if (s > .70) return { c: M("#211a17", "#2d231d", z), glanz: .25, l: p.kx < -1.05 ? 1.5 : 1 };
  if (flaeche([[7.6, -5], [8.0, 1.2], [7.0, 4.0], [3.5, 4.6], [-3, 3.7], [-8.6, 2.6], [-10.2, 0], [-9.4, -5]], x + z, y, .6) > .5) return { c: M("#8d7c6c", "#a39383", z), saum: ["#b5a797", .12], b: .46, l: 1.25, heb: .06 }; return getoent(r, "#3f2f25", .5); } }));
