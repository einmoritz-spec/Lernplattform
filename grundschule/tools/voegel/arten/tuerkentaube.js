/* braucht: ringeltaube */
/* Türkentaube. 32 cm, Spannweite 51 cm. Zierlich, sandfarben mit schwarzem Halbring im Nacken und langem Schwanz; ruft vom Dach */
art("tuerkentaube", nach(ARTEN.ringeltaube, .7, {
  name: "Türkentaube", latein: "Streptopelia decaocto", laenge: 32, groesse: 56, auge: { farbe: "#7d2820", ring: "#dcd8d0", pupille: .55 }, schnabel: { laenge: 1.5, farbe: () => "#26272a" }, bein: { hoseFarbe: "#b6a9a0" },
  farbe: zonen([[p => p.s > .66 && p.s < .80 && p.v > .02 && Math.abs((p.y - 12.3) - (p.x - 4.4) * -.5) < .30, "#1c1c1f", "#28282b"], [p => p.s > .72, "#b3a69d", "#bfb2a9"], [p => p.v > .28, "#a29384", "#ae9f90"], [p => p.x > 0, "#b7a59d", "#c3b1a9"], [immer, "#b3aba4", "#bfb7b0"]], .56),
  schwinge: schwingen({ HS: "#4b443e", HD: "#574f48", AS: "#968f8b", GD: ["#a8a4a2", "#b3afac"], ST: (i) => i > 2 ? { c: t => t > .5 ? "#dfdcd6" : "#8f8378" } : "#a39586", x: ["#a29384", "#ae9f90"] }, { HS: "#9a938c", AS: "#a8a29c", ST: { c: t => t > .55 ? "#e3e0da" : "#3a3633" }, x: "#ccc6c0" }),
  schwanz: { laengen: [13.6, 13.5, 13.2, 12.8, 12.2, 11.4], breite: 2.3, winkel: 15 }, bilder: nachHinten(2),
}));
