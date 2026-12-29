/* braucht: buntspecht */
/* Gartenbaumläufer. 12,5 cm, Spannweite 19 cm. Rindenbraun gestrichelt mit weißer Unterseite und gebogenem Pinzettenschnabel, rutscht wie eine Maus den Stamm hinauf */
art("gartenbaumlaeufer", nach(ARTEN.buntspecht, .52, {
  name: "Gartenbaumläufer", latein: "Certhia brachydactyla", laenge: 12.5, groesse: 40, auge: { farbe: "#1d130c", ring: "#d5cbb8" },
  schnabel: { laenge: 1.7, bogen: -.16, winkel: -10, form: [[0, .16, -.15, .15, -.02], [.4, .11, -.10, .09, -.02], [.8, .05, -.05, .04, -.02], [1, -.01, -.02, .01, -.02]], farbe: (t, h, z, ob) => ob ? "#3a302a" : "#a8917a" }, bein: { farbe: "#8d7566", hoseFarbe: "#d8d3c9", dicke: .07 },
  farbe: zonen([[strich([[.95, .28], [.3, .42], [-.6, .34], [-1.1, .1]], .11), "#d5ccba", "#e0d8c8"], [p => p.kx > -1.3 && p.ky > -.12, "#5b4737", "#705a47", p => p.w > .4 ? { muster: ["#c4b49b", 1, .22] } : {}], [p => p.x < -1.7 && p.v > .2, "#8f6c4b", "#9d7a58"], [p => p.v > .25, "#5e4a3a", "#735d4a", { muster: ["#cdbfa7", 1, .24] }], [immer, "#dad7d0", "#e7e4de"]], .55),
  schwinge: schwingen({ HS: { c: t => t > .4 && t < .55 ? "#c9b08a" : t > .94 ? "#d5ccba" : "#42352b" }, AS: { c: t => t > .45 && t < .62 ? "#c9b08a" : t > .93 ? "#d5ccba" : "#42352b" }, TF: spitze("#4d3e32", "#d9d0be", .84), GD: spitze("#4a3b30", "#d9d0be", .8), MD: spitze("#5c4939", "#d9d0be", .72), ST: saum("#6b5644", "#8a735c", .1), x: ["#5e4a3a", "#715b48", { muster: ["#cdbfa7", 1, .22] }] }, { x: "#d9d5cc" }),
  schwanz: { laengen: [5.6, 5.4, 5.0, 4.5, 3.8], breite: .62 },
}));
