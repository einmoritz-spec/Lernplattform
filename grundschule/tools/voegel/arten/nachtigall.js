/* braucht: gartenrotschwanz */
/* Nachtigall. 16,5 cm, Spannweite 24 cm. Schlicht warmbraun mit rostrotem Schwanz und großem hell umrandetem Auge; singt auch nachts */
art("nachtigall", nach(ARTEN.gartenrotschwanz, 1.15, {
  name: "Nachtigall", latein: "Luscinia megarhynchos", laenge: 16.5, groesse: 50, auge: { r: .195, ring: "#cbb899" }, bein: { farbe: "#a88672", hoseFarbe: "#c6b69e" }, schnabel: { farbe: (t, h, z, ob) => ob ? "#4d3d31" : "#a98d70" },
  farbe: zonen([[p => p.x < -1.9 && p.v > -.1, "#74462e", "#835339"], [p => p.kx > -1.3 && p.ky > -.05 || p.v > .15 + .15 * p.r, "#63503f", "#725d4a"], [p => p.kx > -.9 && p.ky > -.62, "#937962", "#a08670"], [p => p.kx > -.6 && p.ky > -1.7, "#d3c8b5", "#dfd6c5"], [p => p.z > .9 || p.x > 1.2, "#b8a48c", "#c5b29b"], [immer, "#d1c6b3", "#ddd4c4"]]),
  schwinge: schwingen({ HS: saum("#4f3a2b", "#7d614a", .16), AS: saum("#533c2c", "#80644c", .18), TF: saum("#5d432f", "#7d614a", .16), ST: ["#7a472d", "#8a5538"], x: ["#63503f", "#725d4a"] }, { x: "#cbb9a0", ST: "#8f6248" }), schwanz: { winkel: 26 },
}));
