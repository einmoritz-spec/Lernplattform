/* braucht: turmfalke */
/* Wanderfalke. 43 cm, Spannweite 100 cm. Kräftig, schiefergrau, schwarze Haube mit breitem Bartstreif, weiße Wange, Bauch fein quergebändert; jagt im Sturzflug */
art("wanderfalke", nach(ARTEN.turmfalke, 1.36, {
  name: "Wanderfalke", latein: "Falco peregrinus", laenge: 43, groesse: 66, kreist: true, bein: { hoseFarbe: q => ({ c: "#d8d5cd", muster: ["#585d63", 2, 2.4] }), dicke: .5, zehe: 3.2 },
  farbe: zonen([[feld([[1.6, 1.4], [1.6, -.1], [.92, -.16], [.80, -.5], [.72, -1.05], [.30, -1.15], [.12, -.55], [.02, -.12], [-.6, -.06], [-1.0, -.5], [-1.9, -.7], [-2.6, 1.4]]), "#30353c", "#3b4149"], [p => p.s > .74, "#dcd8cf", "#e6e3db"], [p => p.v > (p.s > .6 ? 0 : .28), "#555d66", "#626b74", { saum: ["#76808a", .1] }], [p => p.y > 14.6, "#ddd5c8", "#e5dfd3", p => p.w > .7 ? { muster: ["#4d4a48", 1, .09] } : {}], [immer, "#d5d2ca", "#dfdcd5", { muster: ["#55585c", 2, 2.6] }]], .56),
  schwinge: schwingen({ HS: "#33383f", HD: "#3b4149", AS: { c: "#48505a", muster: ["#3c434c", 2, 5] }, ST: { c: t => t > .96 ? "#d5d3cc" : t > .86 ? "#2e3238" : "#6b747d", muster: ["#454c55", 2, 6] }, x: ["#535b64", "#616a73", { saum: ["#76808a", .1] }] }, { HS: { c: "#c3c1bc", muster: ["#76777a", 2, 7] }, AS: { c: "#c3c1bc", muster: ["#76777a", 2, 5] }, ST: { c: "#c0beb8", muster: ["#6a6c70", 2, 6] }, x: { c: "#d8d5cd", muster: ["#686b70", 2, 2.4] } }),
  schwanz: { laengen: [17.5, 17.4, 17.2, 16.8, 16.2, 15.6], breite: 3.6 }, fluegel: { spitze: [-13, -6.4] },
}));
