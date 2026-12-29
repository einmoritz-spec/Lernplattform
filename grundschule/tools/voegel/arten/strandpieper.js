/* braucht: wiesenpieper */
/* Strandpieper. 16 cm, Spannweite 25 cm. Dunkler und verwaschener als der Wiesenpieper, dunkle Beine; sucht zwischen angespültem Tang */
art("strandpieper", nach(ARTEN.wiesenpieper, 1.08, { name: "Strandpieper", latein: "Anthus petrosus", laenge: 16, bein: { farbe: "#4a3a34" }, schnabel: { farbe: () => "#3a332d" }, bilder: wippend(4, 20),
  farbe: zonen([[p => p.s > .8 && p.ky < -.55, "#b9b096", "#c6bda4"], [p => p.s > .78 || p.v > .2, "#66604d", "#746e5a", { muster: ["#494434", 1, .16] }], [immer, "#a89f86", "#b8af97", p => p.w > .3 ? { muster: ["#5e5845", 1, .34], l: 1.4 } : { l: 1.3 }]], .56),
  schwinge: schwingen({ HS: "#453f35", AS: "#4c463a", ST: i => ({ c: i > 4 ? "#a49c88" : "#3d372d" }), x: ["#645e4b", "#726c58", { saum: ["#8d866f", .1] }] }, { HS: "#8c857a", x: "#a9a08c" }) }));
