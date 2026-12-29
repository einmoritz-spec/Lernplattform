/* braucht: haubentaucher */
/* Sterntaucher im Winterkleid. 60 cm, Spannweite 105 cm. Hält Kopf und Schnabel leicht nach oben, Rücken grau mit feinen weißen Sternchen; taucht lange im Meer */
{
  const H = ARTEN.haubentaucher, m = 1.26, B = skaliert(H, m), kette = B.kette.map((p, i) => i > 4 ? [p[0], p[1] - [0, 0, 0, 0, 0, 0, 1.4, 3.4, 3.6][i], p[2] * 1.28, p[3]] : [p[0] * 1.1, p[1], p[2], p[3]]);
  art("sterntaucher", nach(H, m, { name: "Sterntaucher", latein: "Gavia stellata", laenge: 60, strich: undefined, kette, plus: [[15.4, 22.6, 0, 2.6, 1.5, 1.5, 1.6]], schnabel: { ort: [1.16, -.06], laenge: 6.0, winkel: 10, bogen: .05, farbe: () => "#73777a" }, auge: { farbe: "#8a2a1e", ring: "#c9c7c2", pupille: .45 },
    farbe: zonen([[p => p.s > .80 && p.ky > .28 + p.kx * .1, "#6e7073", "#7d7f82", { muster: ["#a9abac", 1, .1] }], [p => p.s > .52 && p.v > .30, "#6b6d70", "#7a7c7f"], [p => p.s > .52, "#e2e0db", "#ebe9e5"], [p => p.v > .10, "#4d4c4e", "#5c5b5d", { muster: ["#d9d8d4", 4, .14] }], [immer, "#dedcd7", "#e8e6e2"]], .56),
    schwinge: schwingen({ HS: "#302e2f", AS: "#3b393a", x: { c: "#504f51", muster: ["#d9d8d4", 4, .12] } }, { HS: "#a19f9d", x: "#e4e2de" }) }));
}
