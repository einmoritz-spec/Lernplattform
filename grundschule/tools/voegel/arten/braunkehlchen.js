/* braucht: schwarzkehlchen */
/* Braunkehlchen. 12,5 cm, Spannweite 22 cm. Breiter weißer Überaugenstreif über dunkler Wange, orange Kehle. Weibchen blasser */
{
  const kleid = (wange, streif, brust) => zonen([[strich([[1.05, .34], [.4, .46], [-.5, .42], [-1.15, .18]], .12), ...streif], [strich([[.85, -.42], [.2, -.62], [-.6, -.72], [-1.0, -.55]], .085), ...streif], [p => p.kx > -1.15 && p.ky > -.6 && p.ky < .4, ...wange], [p => p.kx > -1.2 && p.ky >= .4 || p.v > .2 + .1 * p.r, "#5b4634", "#75604a", { muster: ["#2b211a", 1, .34] }], [p => p.x > -.4 && p.y > 3.6, ...brust], [immer, "#d3c0a4", "#dfd0b8"]], .5);
  art("braunkehlchen", nach(ARTEN.schwarzkehlchen, 1, { name: "Braunkehlchen", latein: "Saxicola rubetra", farbe: kleid(["#352a23", "#46382e"], ["#e0dcd0", "#ece8dd"], ["#bd7c49", "#ca8c59"]),
    schwinge: schwingen({ HS: (i, n) => n > 7 ? { c: t => t < .25 ? "#e2dfd8" : "#3b3029" } : "#3b3029", AS: saum("#3d322a", "#8b7257", .14), TF: saum("#3a2f27", "#a38a6b", .18), GD: (i) => i > 6 ? { c: "#e2dfd8" } : saum("#3d322a", "#98805f", .16), ST: { c: (t) => t < .5 ? "#e0dcd3" : "#33291f" }, x: { c: "#6a5540", muster: ["#2b211a", 1, .3] } }, { x: "#d6c5ab" }), schwanz: { laengen: [4.1, 4.2, 4.2, 4.2, 4.1, 3.9] } }));
  art("braunkehlchen-w", { ...ARTEN.braunkehlchen, name: "Braunkehlchen, Weibchen", farbe: kleid(["#6f5a45", "#7f6952"], ["#d0c2a6", "#dbcfb6"], ["#c49a70", "#cfa87f"]) });
}
