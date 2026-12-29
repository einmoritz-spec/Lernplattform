/* braucht: sperber */
/* Sperber, Weibchen: deutlich größer, oben graubraun, unten grau statt rostrot gebändert, weißer Überaugenstreif */
{
  const m = ARTEN.sperber;
  art("sperber-w", { ...m, name: m.name.replace(/,.*| Männchen/, "") + ", Weibchen", laenge: 38, groesse: 57, bein: { ...m.bein, hoseFarbe: q => ({ c: "#dcd7cd", muster: ["#7c756d", 2, 2.4] }) },
    farbe: zonen([[strich([[.95, .44], [.3, .52], [-.6, .40]], .10), "#d8d3c8", "#e2ddd3"], [p => p.s > .74 && p.ky > -.30, "#5b564f", "#68625a"], [p => p.v > (p.s > .6 ? -.05 : .26), "#625d56", "#6f6962", { saum: ["#827b72", .08] }], [p => p.s < .2, "#e4ddd0", "#ece6da"], [immer, "#dcd7cd", "#e5e1d8", { muster: ["#7f776e", 2, 2.8] }]], .58),
    schwinge(g, i, n, seite) { if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? m.schwinge(g, i, n, seite) : { c: "#dcd7cd", muster: ["#8b837a", 2, 2.4] }; if (g === "ST") return { c: t => t > .97 ? "#d9d8d3" : t > .85 ? "#3b352f" : "#78716a", muster: ["#4b443d", 2, 4.4] }; return g === "HS" || g === "AS" ? { c: "#5c554e", muster: ["#453f39", 2, 5] } : { c: M("#625d56", "#6f6962", i % 4 / 4), saum: ["#847d74", .08] }; } });
}
