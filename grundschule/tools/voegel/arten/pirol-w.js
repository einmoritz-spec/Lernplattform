/* braucht: pirol */
/* Pirol, Weibchen: grünlich statt goldgelb, Unterseite hell und fein gestrichelt, dadurch im Laub fast unsichtbar */
{
  const m = ARTEN.pirol;
  art("pirol-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", 
    farbe: zonen([[strich([[1.15, .04], [.55, .10]], .10), "#5b5a3c", "#6a6948"], [p => p.x < -3.4 && p.v > -.1, "#b0a13a", "#bdae48"], [p => p.v > .02 || p.s > .74 && p.ky > -.35, "#808036", "#8d8d42"], [p => p.x < -2.6, "#c2b04a", "#cdbc5a"], [immer, "#cfcdb4", "#dbd9c4", { muster: ["#77765a", 1, .14], l: 1.3 }]], .58),
    schwinge(g, i, n, seite) { if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#6b6a5c" } : { c: "#bdb258" }; return g === "HS" || g === "HD" ? { c: "#4a4838", saum: ["#8f8d62", .1] } : g === "ST" ? { c: t => i && t > .84 - i * .07 ? "#bfae42" : "#5a5938" } : g === "AS" || g === "TF" ? { c: "#5c5b3c", saum: ["#96945c", .14] } : { c: M("#7a7a35", "#878740", i % 4 / 4) }; } });
}
