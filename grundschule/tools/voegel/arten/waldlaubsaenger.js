/* braucht: zilpzalp */
/* Waldlaubsänger. 12 cm, Spannweite 22 cm. Oben gelblich grün, gelber Überaugenstreif, Kehle und Brust schwefelgelb, Bauch rein weiß,
   lange Flügel mit gelbgrünen Säumen, kurzer Schwanz, helle Beine; singt mit offenem Schnabel */
art("waldlaubsaenger", abart(ARTEN.zilpzalp, {
  name: "Waldlaubsänger", latein: "Phylloscopus sibilatrix", laenge: 12, groesse: 40, singt: true,
  bein: { ...ARTEN.zilpzalp.bein, farbe: "#a9826a", hoseFarbe: "#e6e8dc" },
  schnabel: { ...ARTEN.zilpzalp.schnabel, laenge: .88, farbe: (t, h) => h > .5 ? M("#4f4236", "#6a5642", h) : M("#e0a574", "#c98a5c", t) },
  fluegel: { ...ARTEN.zilpzalp.fluegel, spitze: [ARTEN.zilpzalp.fluegel.spitze[0] * 1.3, ARTEN.zilpzalp.fluegel.spitze[1] * .9], schirm: .6 },
  offen: { ...ARTEN.zilpzalp.offen, hs: ARTEN.zilpzalp.offen.hs.map(v => v * 1.14), arm: ARTEN.zilpzalp.offen.arm * 1.06 },
  schwanz: { ...ARTEN.zilpzalp.schwanz, laengen: ARTEN.zilpzalp.schwanz.laengen.map((v, i) => v * (.76 + i * .008)) },
  farbe: zonen([
    [strich([[.95, .32], [.40, .42], [-.30, .37], [-.82, .24]], .08), "#d9d04a", "#e8dd5c", { l: .8 }],
    [strich([[1.02, .10], [.42, .15], [-.55, .06], [-.95, -.05]], .065), "#474a2a", "#545730"],
    [p => p.s > .72 && p.ky > .12 && p.kx > -1.4, "#6d7532", "#7e863e"],
    [p => p.v > .18 + .12 * p.r && !(p.s > .60 && p.ky < .10 && p.kx > -.9), "#6b7433", "#7d8540"],
    [p => (p.s > .66 && p.ky < .14 && p.kx > -.75) || (p.x > .5 + .3 * p.r && p.y > 3.75 + .25 * p.r && p.y < 6), "#dcd35a", "#e8dd70"],
    [p => p.s > .66 && p.ky < .14 && p.kx <= -.75 && p.ky > -.9, "#8f9246", "#a0a152"],
    [p => p.x < -1.9 && p.y < 2.6, "#e9eac0", "#f1f1cf"],
    [immer, "#eef0ea", "#fbfcf8", { l: 1.2, b: .3 }]], .5),
  schwinge: schwingen({ HS: saum("#3f4028", "#a3b23a", .17), AS: saum("#41432a", "#a9b83e", .2), TF: saum("#3d3f28", "#c2c96c", .17), GD: saum("#4e5229", "#a8b540", .2), MD: ["#6c7a2c", "#798734"], KD: ["#72812a", "#808f34"], SF: ["#728128", "#829036"], ST: saum("#474830", "#8f9c38", .15), x: ["#6c7a2c", "#7a8934"] }, { x: "#e8ea9c" }),
  bilder: undefined,
}));
