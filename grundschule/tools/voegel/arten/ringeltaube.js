/* Ringeltaube. 41 cm, Spannweite 75 cm. Größte Taube: kleiner Kopf, volle weinrote Brust, weißer Halsfleck, weißes Band quer über den Flügel */
art("ringeltaube", {
  name: "Ringeltaube", latein: "Columba palumbus", laenge: 41, groesse: 66, nah: 5.6, singt: true,
  kette: [[-10.4, 7.8, 1.5, 1.1], [-7.4, 8.6, 3.5, 1.08], [-2.6, 9.8, 5.2, 1.04], [2.2, 11.8, 5.7, 1], [5.7, 15, 4.3, .97], [7.0, 18.6, 2.6, .96], [8.1, 20.9, 2.1, .93]], halsAb: 3.8, kopfAb: 5.2,
  plus: [[9.3, 20.6, 0, 1.4, 1.2, 1.1, .9], [5.4, 11.8, 0, 3.4, 3.6, 3.6, 2]],
  schnabel: { ort: [1.0, -.16], winkel: -14, laenge: 2.1, unter: .9, form: [[0, .42, -.36, .38, -.06], [.3, .46, -.32, .34, -.06], [.55, .27, -.27, .23, -.07], [.82, .26, -.25, .18, -.08], [1, -.10, -.18, .04, -.14]], farbe: (t) => t < .34 ? "#dcd7cf" : M("#a8543a", "#c9a24a", weich(.4, .8, t)) },
  auge: { ort: [.46, .16], r: .175, farbe: "#d9cd8a", ring: "#6b7076", pupille: .42 },
  bein: { ort: [-.8, 7.4, 2], lauf: 2.6, dicke: .36, zehe: 2.6, farbe: "#a34e4a", hose: 1.7, hoseFarbe: "#a9adb2", hoseFeder: 1.1, fuss: [.8, 0], neig: 18 },
  feder: { kopf: .5, rumpf: 1.2 },
  farbe: zonen([[p => p.s > .60 && p.v > -.15 && p.v < .85 && oval(5.9, 16.8, 1.9, 1.7, p.x + (p.y - 16.8) * .3, p.y, .4) > .3 + .35 * p.r, "#e3e2de", "#efeeea"], [p => p.s > .60 && p.v > -.4 && p.y < 19.6 && p.y > 14.8, "#5d8478", "#7a7f98", { glanz: 1 }], [p => p.s > .74, "#7b858f", "#89939c"], [p => p.v > .28, "#7f868c", "#8c9399"], [p => p.x > 0, "#9c7f86", "#a98c92"], [p => p.x < -6, "#a7acb1", "#b3b8bc"], [immer, "#a89aa0", "#b4a7ac"]], .58),
  schwinge: schwingen({ HS: saum("#2f3237", "#c9cac8", .06), HD: "#33363b", AS: ["#585d63", "#63686e"], TF: ["#80858a", "#8a8f93"], /* weißes Band am offenen Flügel: die äußersten Decken am Handgelenk */ GD: (i, n) => n === 11 && i < 2 ? "#ecebe6" : ["#8a9298", "#959da2"], MD: (i, n) => n === 17 && i < 4 ? "#ecebe6" : ["#81888d", "#8d9498"], KD: (i, n) => n === 32 && i > 22 || n === 17 && i < 4 ? { c: "#e8e7e3" } : ["#878f95", "#929a9f"], ST: { c: t => t > .68 ? "#2b2e33" : "#7e868d" }, x: ["#81888d", "#8d9498"] }, { HS: "#6b7076", AS: "#7b8087", ST: { c: t => t > .75 ? "#33363a" : t > .5 ? "#b5b9bc" : "#6d7379" }, x: "#a0a6ab" }),
  fluegel: { schulter: [7.4, 13.8], spitze: [-14.6, 6.9], hoehe: 6.9, bogen: .035, schulterfedern: .8, schirm: .68, ende: .2, flanke: .08 },
  offen: { ort: [4.2, 18.6, 3.6], arm: 11, hand: 7.4, hs: [16.1, 15.6, 14.8, 13.9, 13.2, 12.6, 12.1, 11.7, 11.4, 11.2, 11, 11], breite: 1.7, tiefe: 11, nAS: 11, winkel: [20, 86, 1.2] },
  schwanz: { ort: [-9.6, 8.1], n: 12, laengen: [14.6, 14.6, 14.5, 14.3, 13.9, 13.3], breite: 3, ruhe: 3.5, winkel: 17 }, schlag: { amp: 44, hub: 10, falte: 32 },
  haltungen: { ruhe: {}, picken: { kette: [[-10.6, 11.6], [-7.6, 11.6], [-2.8, 11.2], [2.4, 10.8], [6.8, 10.6, 4], [10, 8.6, 2.5], [11.9, 6.6]], kopf: -62, schwanz: 6 }, flug: { kette: [[-11, 17, 1.5], [-7.8, 17.4, 3.4], [-2.4, 17.8, 4.7], [2.8, 18.4, 4.8], [7.2, 19.2, 3.5], [10.2, 20.1, 2.3], [12.4, 20.8]], beine: false, faecher: 26, schwanz: -13 } },
});
