/* braucht: waldkauz */
/* Waldohreule. 36 cm, Spannweite 95 cm. Schlank, lange Federohren, orange Augen, rostgelber Schleier; im Winter sitzen mehrere gemeinsam im Schlafbaum */
{
  const m = .9, W = skaliert(ARTEN.waldkauz, m);
  art("waldohreule", eule(m, { schleier: ["#b98f5b", "#c69d69"], rand: "#2f241b", braue: "#d8cfbd", augenring: "#5b4430", ober: ["#74583d", "#8a6b4a"], strich: "#2c2119", saum: "#b8986b", unter: ["#bc9762", "#cba876"], brust: ["#33271c", 1, .30], bauch: ["#3e2f22", 1, .15], schwinge: "#b38c58", band: "#574027", unten: "#ddd0b8", tupfen: "#d3c4a6", ruecken: ["#2c2119", 1, .17] }, {
    name: "Waldohreule", latein: "Asio otus", laenge: 36, auge: { farbe: "#dd7f1f", ring: "#1d1511", pupille: .48, r: .185 }, schnabel: { farbe: () => "#3a3a3a" }, bein: { hoseFarbe: "#c39f6a" },
    kette: W.kette.map((k, i) => [k[0], k[1], k[2] * [.9, .82, .80, .80, .82, .84, .93][i], k[3]]), offen: { hs: W.offen.hs.map((v, i) => v * (i < 5 ? 1.14 : 1)), tiefe: W.offen.tiefe * .86 }, fluegel: { spitze: [-13, -9] },
  }, [5.4, 1.5, ["#2a2019", "#b38c58"]]));
}
