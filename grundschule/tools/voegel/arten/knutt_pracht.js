/* Knutt im Prachtkleid (Mai bis August, auf dem Zug im Watt): Gesicht, Brust und Bauch ziegelrot, Rücken schwarz, rostrot und silbern gefleckt */
/* braucht: knutt */
kleid("knutt", "pracht", "Prachtkleid", a => ({
  farbe(p) { const { s, v, kx, ky, x, w } = p; if (s > .74 && ky > .42 && kx < .75) return { c: M("#8a6242", "#9c7350", w), muster: ["#33251b", 1, .28], b: .36 };
    if (s <= .74 && v > .34) return { c: M(w > .5 ? "#2f2621" : "#a5572f", "#4a372a", w * .3), saum: ["#cfc3b1", .1], b: .4 };
    if (x < -5 && v < .2) return { c: M("#e2d6c8", "#ece3d8", w), muster: ["#8d6a50", 5, .6], b: .4 }; return { c: M("#ad5a34", "#bd6a40", w), b: .4 }; },
  schwinge(g, i, n, seite) { const r = a.schwinge(g, i, n, seite); return seite === "o" && (g === "SF" || g === "TF" || g === "KD" && i % 3 === 0) ? { c: i % 2 ? "#2c2420" : "#8f4c2b", saum: ["#cbbfae", .12] } : r; } }));
