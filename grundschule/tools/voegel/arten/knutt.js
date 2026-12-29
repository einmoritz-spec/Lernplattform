/* braucht: kiebitz */
/* Knutt im Schlichtkleid. 24 cm, Spannweite 59 cm. Rundlich und grau geschuppt; bildet dichte, wolkenartige Schwärme über dem Watt */
art("knutt", watvogel(.80, { lang: 4.3, kurz: true, dick: 1.1 }, { name: "Knutt", latein: "Calidris canutus", laenge: 24, groesse: 49, schnabel: { farbe: () => "#212223" }, bein: { farbe: "#6d6f58", dicke: .2 },
  zone: [[strich([[.95, .14], [.4, .42], [-.5, .38]], .10), "#d3d2ce", "#dddcd8"], [p => p.s > .74 && p.ky > -.1 || p.v > .34, "#8a8e90", "#989c9e", { muster: ["#5f6365", 1, .1] }], [p => p.y > 10 && p.x > -5 && p.v < .34, "#c6c5c1", "#d2d1cd", { muster: ["#8e9091", 5, .5] }], [immer, "#dddcd8", "#e6e5e2"]],
  schwinge: [{ HS: "#3d3e40", HD: "#3d3e40", AS: { c: t => t > .84 ? "#dfdeda" : "#66696b" }, GD: { c: t => t > .86 ? "#dfdeda" : "#84888a" }, ST: "#9ea1a2", x: ["#888c8e", "#979b9d", { saum: ["#cfd0ce", .12] }] }, { HS: "#a3a4a4", x: { c: "#d7d6d3", muster: ["#b5b5b3", 5, .5] } }] }));
