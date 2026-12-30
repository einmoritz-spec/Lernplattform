/* braucht: rabenkraehe */
/* Alpendohle. 38 cm, Spannweite 75 cm. Ganz schwarz mit kleinem Kopf, gelbem Schnabel und roten Beinen; segelt in Trupps um die Gipfel */
art("alpendohle", nach(ARTEN.rabenkraehe, .77, {
  name: "Alpendohle", latein: "Pyrrhocorax graculus", laenge: 38, groesse: 66,
  schnabel: { laenge: 2.9, form: [[0, .50, -.46, .42, -.06], [.3, .46, -.38, .34, -.06], [.6, .30, -.28, .22, -.08], [.85, .06, -.20, .11, -.11], [1, -.20, -.23, .02, -.20]], farbe: (t, h) => M("#d9a923", "#f0cb4a", h * .8) },
  auge: { farbe: "#3a2418", ring: "#1a1b1f", pupille: .5, r: .16 }, bein: { farbe: "#cf4a30", hoseFarbe: "#17181c" },
  farbe(p) { const { w, r } = p; return flaum(M(M("#141519", "#1c1d23", w), "#1a1b24", r * .5), { glanz: .35 }); },
  schwinge(g, i, n, seite) { if (seite === "u") return { c: g === "HS" || g === "AS" || g === "ST" ? "#46464a" : "#17181b" }; return { c: g === "HS" || g === "HD" ? "#18191e" : M("#15171d", "#1c1e26", i % 4 / 4), saum: ["#2b2d35", .06], glanz: .5 }; },
  offen: { hs: [9.5, 13.4, 15.6, 16.6, 16.8, 16.2, 15.2, 14.4, 13.9, 13.6], finger: 5 },
  schwanz: { laengen: [15.4, 15.4, 15.2, 14.8, 14.1, 13.2], breite: 2.1 },
}));
