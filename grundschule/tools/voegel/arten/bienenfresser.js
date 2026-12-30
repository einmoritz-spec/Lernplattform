/* Bienenfresser. 27 cm, Spannweite 46 cm. Bunt wie ein Papagei: rostroter Scheitel, gelbe Kehle, türkisblauer Bauch, langer gebogener Schnabel und Schwanzspieße. Brütet in Steilwänden, auch in Sachsen-Anhalt */
{
  art("bienenfresser", singvogel(gestellt(vergroessert(DROSSEL, .84), 16), {
    name: "Bienenfresser", latein: "Merops apiaster", laenge: 27, groesse: 58, nah: 6.6,
    schnabel: { laenge: 3.7, winkel: -6, bogen: -.13, unter: .96, form: [[0, .38, -.35, .30, -.03], [.3, .29, -.27, .22, -.03], [.7, .16, -.15, .12, -.02], [1, .01, -.02, .02, 0]], farbe: () => "#19191b" }, auge: { farbe: "#a3261f", ring: "#141416", pupille: .5, r: .17 },
    bein: { lauf: 1.1, farbe: "#6b554c", hoseFarbe: "#3f8f96" },
    farbe: zonen([[feld([[1.6, .24], [.6, .30], [-.3, .22], [-1.15, -.08], [-1.2, -.34], [-.4, -.26], [.3, -.18], [1.6, -.18]]), "#141416", "#222225"], [p => p.kx > .72 && p.ky > -.1 && p.ky < .8, "#dfe6e2", "#cfe0e0"], [p => p.kx > .3 && p.ky > .28 && p.ky < .5, "#6fb3a8", "#80c0b4"], [p => p.kx > -.35 && p.ky < -.2 && p.ky > -1.55, "#d3ac20", "#e0bc36"], [p => p.kx > -.75 && p.ky < -1.45 && p.ky > -1.72, "#141416", "#222225"], [p => p.kx > -1.6 && p.ky > .1 || p.v > .25 && p.x > .4, "#7e3a1f", "#8f492a"], [p => p.v > .25, "#b58a3a", "#c49a4a"], [immer, "#3a92a0", "#4ba3ad", { glanz: .4, l: 1.35, b: .28 }]], .5),
    schwinge: schwingen({ HS: { c: t => t > .9 ? "#1b1c1f" : "#28686f", glanz: .5 }, AS: { c: t => t > .86 ? "#1b1c1f" : "#a0552f" }, TF: { c: "#3a8f86", glanz: .7 }, HD: { c: "#2f8580", glanz: .7 }, GD: ["#96502c", "#a35c36"], MD: ["#8f4a28", "#9d5732"], KD: { c: "#3d8c74", glanz: .5 }, SF: ["#c29a44", "#cfa952"], ST: { c: "#2f8078", glanz: .8 }, x: "#b58a3a" }, { HS: { c: t => t > .88 ? "#3a3431" : "#c08f66" }, AS: { c: t => t > .86 ? "#3a3431" : "#c4946a" }, x: "#c99a72", ST: "#7d8a86" }),
    schwanz: { laengen: [10.8, 8.4, 8.4, 8.3, 8.2, 8.0], breite: 1.2, spitz: true, winkel: 34 }, fluegel: { schirm: .6, spitze: [-7.4, 1.6] },
    offen: { hs: [10.8, 10.3, 9.7, 9.1, 8.6, 8.1, 7.7, 7.4, 7.2, 7, 6.9, 6.9, 6.9, 7], arm: 5.5, hand: 4, tiefe: 7, winkel: [22, 87, 1.25] }, gleiten: { arm: 8, hand: -8, pfeil: -2, pfeilHand: 14, biegung: .05 }, schlag: { amp: 40, hub: 8, falte: 34 },
  }));
}
