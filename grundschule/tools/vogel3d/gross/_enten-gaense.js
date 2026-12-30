/* Gemeinsames für Enten und Gänse in 3D. Warum: die Werkstatt-Maße sind für die Seitenzeichnung. In 3D standen die Flügel als
   Platten über Rücken und Schwanz, die Entenköpfe wirkten von vorn als schmale Walze. */
"use strict";
/* angelegter Flügel flach auf den Rücken: tiefere Spitze, schmaleres Band, weniger hochgezogene Schulterfedern */
const fluegel = (alt, { hoch = .87, spitze = .36, schulter = .08, sf = 1 } = {}) => { const W = alt.fluegel, h = W.hoehe; return { schirm: (W.schirm ?? .74) - .12, schulter: [W.schulter[0], W.schulter[1] - h * schulter], spitze: [W.spitze[0] + h * .15, W.spitze[1] - h * spitze], hoehe: h * hoch, schulterfedern: Math.min(sf, W.schulterfedern ?? 1) }; };
/* kürzerer, breiterer Schwanz statt eines Stäbchens */
const schwanz = (alt, l = .84, b = 1.18) => alt.schwanz && { laengen: alt.schwanz.laengen.map(x => x * l), breite: alt.schwanz.breite * b };
/* runder Kopf mit Backen (von vorn eine Birne), Schnabel am Grund höher */
function kopf(alt, { backe = 1, hoch = 1.14, breit = 1, zs = 1 } = {}) {
  const n = alt.kette.length - 1, K = alt.kette[n], r = K[2], kette = alt.kette.map((p, i) => i === n ? [p[0], p[1], p[2], zs] : i === n - 1 ? [p[0], p[1], p[2], (p[3] ?? 1) * 1.04] : p);
  const plus = [...alt.plus, [K[0] + .10 * r, K[1] - .40 * r, .34 * r * backe, .74 * r, .58 * r, .66 * r * backe, .32 * r]];
  const S = alt.schnabel, form = S.form.map(([t, o, u, b, m]) => { const f = 1 + (hoch - 1) * (1 - t * .7); return [t, o * f, u * f, b * breit, m * f]; });
  return { kette, plus, schnabel: { ...S, form } };
}
/* Am angelegten Flügel kippt die Oberkante nach innen, man sah die helle Unterseite als Streifen auf dem Rücken. Die Unterseite der
   Oberflügeldecken (n = 4, 9, 10, 18, 32) bekommt deshalb die Farbe von oben; die Unterflügeldecken (andere n) bleiben */
const OBEN = { UG: "GD", UM: "MD", UK: "KD" };
const ruecken = alt => (g, i, n, s) => s === "u" && OBEN[g] && [4, 9, 10, 18, 32].includes(n) ? alt.schwinge(n === 18 ? "SF" : n === 4 ? "TF" : n === 10 ? "HD" : OBEN[g], i, n, "o") : alt.schwinge(g, i, n, s);
/* Gänse: Flügel wie bei den Enten angelegt, Schwanz kurz und breit statt eines Paddels am Stiel. Gänse tauchen nicht */
/* die dunklen Armschwingen schauten als schwarzes Rechteck unter den Decken vor: sie nehmen die Farbe der Schirmfedern */
const gansFluegel = alt => { const s = ruecken(alt); return (g, i, n, seite) => g === "AS" && seite !== "u" ? alt.schwinge("TF", i % 4, 4, seite) : s(g, i, n, seite); };
const gans = alt => ({ fluegel: { ...fluegel(alt, { hoch: .96, spitze: .22, schulter: .04 }), schirm: (alt.fluegel.schirm ?? .74) + .08 },
  /* das kleine dunkle Auge ging im Kopf unter */ auge: { r: alt.auge.r * 1.38 }, schwinge: gansFluegel(alt), schwanz: { ...schwanz(alt, .68, 1.3), winkel: -13 }, d3: { wesen: { gewichte: { tauchen: 0 } } } });
/* Enten auf der Startseite: Gründelenten nicken nicht und tauchen nicht */
const WESEN = { gewichte: { tauchen: 0 } };
module.exports = { fluegel, schwanz, kopf, ruecken, gans, WESEN };
