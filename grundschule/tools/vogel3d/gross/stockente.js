const E = require("./_enten-gaense.js");
module.exports = (alt, kleid) => {
  const k = E.kopf(alt);
  /* Erpellocken am Bürzel dicker, sonst nur ein Strich */
  if (!kleid) k.plus = k.plus.map(p => p[0] < -20 ? [p[0], p[1], p[2], p[3] * 1.35, p[4] * 1.35, p[5] * 1.5, p[6]] : p);
  /* blauer Spiegel mit weißen Rändern: die Armschwingen liegen verdeckt, auf den Fotos ist er aber das Kennzeichen beider */
  const s = E.ruecken(alt), schwinge = (g, i, n, seite) => g === "GD" && seite !== "u" && i >= 4 && i <= 7 ? { c: t => t > .91 ? "#e8e6e0" : t > .84 ? "#15161c" : t > .42 ? "#2e3f8c" : kleid === "w" ? "#5d4c3c" : "#766d65", glanz: .8 } : s(g, i, n, seite);
  return { ...k, fluegel: E.fluegel(alt), schwinge, schwanz: E.schwanz(alt), d3: { wesen: E.WESEN } };
};
