/* braucht: turmfalke */
/* Turmfalke, Weibchen: Kopf und Schwanz braun statt grau, oben dicht quergebändert, etwas größer */
{
  const m = ARTEN.turmfalke;
  art("turmfalke-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", laenge: 36,
    farbe: zonen([[p => p.s > .74 && linie([[.62, .0], [.55, -.6], [.42, -1.15]], p.kx, p.ky, .15) > .5, "#54402f", "#614c3a"], [p => p.s > .72 && p.ky < -.28 && p.kx > -.45, "#cfc0a6", "#dacdb6"], [p => p.s > .74, "#8f6c4a", "#9d7a57", { muster: ["#3f2c1e", 1, .20] }], [p => p.v > .32, "#86573a", "#956447", { muster: ["#2a1c14", 2, 2.4] }], [p => p.s < .22, "#dcc7a4", "#e3d1b2"], [immer, "#d3b68c", "#dfc49d", { muster: ["#4a3324", 1, .24] }]], .58),
    schwinge(g, i, n, seite) { if (seite === "u") return g === "ST" ? { c: t => t > .955 ? "#efe6d6" : t > .84 ? "#2b211b" : "#cbb795", muster: ["#7a614a", 2, 8] } : m.schwinge(g, i, n, seite); if (g === "ST") return { c: t => t > .955 ? "#e6dac6" : t > .84 ? "#241a14" : "#95694a", muster: ["#33241a", 2, 9] }; return g === "HS" || g === "HD" || g === "AS" ? m.schwinge(g, i, n, seite) : { c: M("#86573a", "#956447", i % 4 / 4), muster: ["#2a1c14", 2, 2.6] }; } });
}
