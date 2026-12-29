/* Kranich zur Brutzeit: Rücken und Schultern rostbraun, weil er sich dort mit Moorerde einfärbt; Kopf und Hals bleiben */
kleid("kranich", "pracht", "zur Brutzeit", a => { const fleck = (x, y) => .35 + .5 * rausch(x * .22 + 3, y * .22 + 7); return {
  farbe: uebermalt(a, (p, r) => p.s < .58 && p.v > -.15 ? getoent(r, "#7a5638", weich(-.15, .5, p.v) * fleck(p.x, p.y)) : r, .6),
  schwinge(g, i, n, seite) { const r = a.schwinge(g, i, n, seite); return seite === "u" || !/^(SF|KD|MD|GD)$/.test(g) ? r : { ...getoent(r, "#7d5a3c", (g === "SF" ? .55 : .42) * (.6 + .4 * ((i * 7) % 5) / 4)), saum: ["#a58d74", .08] }; } }; });
