/* braucht: kiebitz */
/* Wasserralle. 25 cm, Spannweite 42 cm. Langer roter Schnabel, schieferblaues Gesicht und Brust, schwarzweiß gebänderte Flanken, brauner Rücken mit schwarzen Streifen, kurzer Stelzschwanz; schleicht geduckt durchs Röhricht */
art("wasserralle", watvogel(.78, { lang: 4.2, kurz: true, schlank: 1, schwanz: [4.8, 4.7, 4.4, 4, 3.5] }, { name: "Wasserralle", latein: "Rallus aquaticus", laenge: 25, groesse: 46, schnabel: { farbe: t => M("#c9432c", "#5b2f28", weich(.6, .95, t)) }, bein: { farbe: "#a8705c" }, schlag: { amp: 44, hub: 6, falte: 28 },
  zone: [[p => p.v > .3 || p.s > .74 && p.ky > .45, "#7b5a34", "#8b683e", { muster: ["#241a12", 1, .35] }], [p => p.x < 0, "#2a2725", "#332f2c", { muster: ["#dcd8ce", 2, 2] }], [immer, "#5f6873", "#6d7681"]],
  schwinge: [{ HS: "#362b20", HD: "#4a3824", AS: "#4d3b27", ST: "#3a2c1c", x: { c: "#7b5a34", muster: ["#241a12", 1, .35] } }, { HS: "#55504a", x: "#4a4642" }] }));
