/* Bergpieper im Winterkleid: oben graubraun, unten weißlich mit deutlicher Strichelung an Brust und Flanken */
kleid("bergpieper", "winter", "Winterkleid", () => ({ farbe: zonen([
  [strich([[.72, .36], [.25, .42], [-.7, .34]], .06), "#bfb5a0", "#cdc4b1"],
  [p => p.s > .8 && p.ky < -.50, "#d8d1c2", "#e5dfd2"],
  [p => p.s > .78 && p.ky > -.50, "#685b4b", "#776a58", { muster: ["#473b2f", 1, .16] }],
  [p => p.v > .26, "#665947", "#756755", { muster: ["#43382c", 1, .2] }],
  [p => p.y > 3.4, "#d6cebd", "#e4ddcf", p => p.w > .42 ? { muster: ["#5b4b3a", 1, .32], l: 1.4, b: .26 } : { l: 1.4 }],
  [immer, "#dcd6c9", "#e9e4d9", { l: 1.4 }]], .56) }));
