/* braucht: bergfink */
/* Bergfink, Weibchen: grauer Kopf mit dunklen Scheitelseiten, Orange blasser */
{
  const m = ARTEN.bergfink;
  art("bergfink-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", 
    farbe: zonen([[p => p.s > .76 && linie([[.5, .72], [-.4, .74], [-1.3, .1]], p.kx, p.ky, .16) > .5, "#54473a", "#635547"], [p => p.s > .74 && p.kx > -1.4, "#99897a", "#a69788"], [p => p.v > .22 && p.x < -1.6, "#dedbd4", "#ebe9e3"], [p => p.v > .22, "#4d423a", "#5a4e44", { saum: ["#a08a6e", .18] }], [p => p.y > 2.9, "#b98359", "#c6936a"], [p => p.x < .2 && p.w > .7, "#e0dcd3", "#e8e4dc", { muster: ["#57504a", 4, .22] }], [immer, "#dcd7ce", "#e6e2da"]], .58),
    schwinge(g, i, n, seite) { if (seite === "u" || /HS|AS|HD|ST/.test(g)) return m.schwinge(g, i, n, seite); return g === "GD" ? { c: t => t > .78 ? "#cbab86" : "#3b332d" } : g === "MD" ? { c: "#d8c3a4" } : g === "KD" ? { c: M("#a3744f", "#94694a", i % 3 / 3) } : { c: "#4d423a", saum: ["#a08a6e", .2] }; } });
}
