/* Auerhahn, etwa 85 cm (davon gut 30 cm Schwanz), Spannweite 105 cm. Schwarzgrauer Riese mit grünem Brustschild, braunen Flügeln, weißem Schulterfleck,
   rotem Wulst über dem Auge, Kinnbart und hellem Hakenschnabel. Haltung „balz“: Hals steil, Schnabel hoch, Schwanz als Rad. Henne: auerhuhn-w */
/* Kopf, Schwanz und Bart mit hellen Tupfen */
const auerSchwanz = (dunkel, hell) => (t, q) => (t > .50 && t < .66 && Math.abs(q) < .62 - Math.abs(t - .58) * 4) ? hell : dunkel;
art("auerhuhn", {
  name: "Auerhuhn", latein: "Tetrao urogallus", laenge: 86, groesse: 90, nah: 5.6, singt: true,
  kette: [[-19, 30, 4, 1.15], [-14, 29.6, 8.6, 1.12], [-6, 29, 13, 1.06], [3.5, 31, 13.4, 1.02], [11.5, 37.5, 10, .98], [15.8, 46, 6.4, .96], [18, 53.5, 4.6, .94], [20.4, 58, 4.3, .9]],
  halsAb: 4.2, kopfAb: 6.2,
  plus: [[23, 57.6, 0, 2.8, 2.6, 2.1, 1.8], [9, 31, 3, 7, 8, 6, 4], [21.4, 54.4, 0, 2.2, 2.4, 1.3, 1.6]],
  schnabel: { ort: [1.08, -.06], winkel: -14, laenge: 4.8, unter: .84, bogen: -.12, haken: true, nase: false, form: [[0, 1.35, -1.15, 1.05, -.2], [.3, 1.3, -1.0, .88, -.24], [.62, .9, -.82, .62, -.3], [.86, .28, -.66, .3, -.42], [1, -.55, -.62, .05, -.6]], farbe: (t, h) => M(M("#d8cda8", "#ece5cc", h), "#b9a87c", weich(.75, 1, t)) },
  auge: { ort: [.44, .14], r: .14, farbe: "#4a2c18", ring: "#14100e", pupille: .5 },
  bein: { ort: [-3, 24, 6], lauf: 10.5, dicke: 1.35, zehe: 8.6, farbe: "#6a5a4c", hose: 5, hoseFarbe: "#2a2422", hoseFeder: 4, fuss: [.5, 0], neig: 14, kralle: "#3a3028" },
  feder: { kopf: 1.35, rumpf: 3.4 },
  farbe: zonen([
    [p => p.s > .80 && oval(.34, .50, .42, .17, p.kx, p.ky, .15) > .5 && p.kz > .25, "#c3251b", "#de3a26", { l: .45, b: .6 }],
    [p => p.s > .76 && p.kx > -.1 && p.ky < -.6, "#0e0f12", "#1b1d22", { l: 2, b: .24, heb: .35 }],
    [p => p.s > .66, "#1f232c", "#343a46", { glanz: .5, muster: ["#353b47", 7, 4] }],
    [p => p.x > 3 && p.y > 27 && p.y < 45 && p.v < .5 && p.s < .72, "#0e342d", "#12483d", { glanz: 1.2, saum: ["#0c201f", .14] }],
    [p => p.y < 26 + 3 * p.r && p.x > -12 && p.x < 8 && p.w > .82, "#d9d7d0", "#efede6", { muster: ["#141416", 3, .55] }],
    [p => p.v < -.1, "#141417", "#232327"],
    [p => p.v > .45 && p.x < -9, "#2e333b", "#40464f", { muster: ["#4c535d", 7, 5] }],
    [p => p.v > .35, "#35302e", "#46403c", { muster: ["#4e4743", 7, 5] }],
    [immer, "#1b1c22", "#2a2b33"]], .64),
  schwinge(g, i, n, seite) {
    if (g === "ST") return { c: auerSchwanz("#101114", "#c9cbcb") , glanz: .25, saum: ["#24262d", .06] };
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#6e6660" } : g === "UK" || g === "UM" ? { c: (t) => t > .3 ? "#e6e4de" : "#8a847c" } : { c: "#b7b1a8" };
    switch (g) {
      case "HS": return { c: "#4d3f33", saum: ["#8b7a68", .07] };
      case "AS": return { c: "#4f3626", muster: ["#60422c", 7, 4], saum: ["#c8beae", .05] };
      case "TF": return { c: M("#56341f", "#6a4228", i % 3 / 3), muster: ["#452a1a", 7, 5] };
      case "HD": return { c: "#4a3425" };
      case "SF": return { c: M("#4e2d1b", "#633c24", i % 4 / 4), muster: ["#3f271a", 7, 5] };
      case "KD": return n === 32 && i < 8 ? { c: "#3b2a20" } : { c: M("#57331f", "#6b4128", i % 3 / 3), muster: ["#482c1c", 7, 4] };
      default: return { c: M("#53321f", "#66402a", i % 3 / 3), muster: ["#452a1a", 7, 5] };
    }
  },
  fluegel: { schulter: [12, 39.5], spitze: [-21, 27], hoehe: 17, bogen: .05, schulterfedern: .9, schirm: .8, ende: .28, flanke: .06, dicke: .022 },
  offen: { ort: [7, 41, 9], arm: 20, hand: 11, hs: [20, 25, 28, 29, 28.4, 27, 25.4, 24, 23, 22.4], breite: 3, tiefe: 21, nAS: 13, winkel: [15, 85, .82], finger: 5 },
  schwanz: { ort: [-17.5, 30], n: 18, laengen: [30, 30, 29.6, 29, 28, 26.5, 24.5], breite: 7.4, weite: 2.4, dach: .55, ruhe: 9, winkel: 9, spitz: false, bogen: -.02 },
  gleiten: { arm: 10, hand: -8, pfeil: -2, pfeilHand: 12, biegung: .07 }, schlag: { amp: 40, hub: 14, falte: 30 },
  /* weißer Schulterfleck am Flügelbug */
  zusatz(v, h) {
    if (h.fluegel) return; const W = this.fluegel.schulter;
    for (const z of [1, -1]) for (let j = 0; j < 13; j++) { const w0 = j * 2.399, r0 = Math.sqrt((j + .5) / 13), x = W[0] - 1.2 + Math.cos(w0) * r0 * 1.7, y = W[1] - 3 + Math.sin(w0) * r0 * 2.3, zz = v.seite(x, y) + 1.25, L = 3, b = 1.7; v.feder(L, b, 4, 2, (t, q) => ({ p: [x - L * t * .95, y - L * t * .28 + q * b * .55, (zz + .25 * t - q * q * .2) * z], n: V.norm([0, q * .2, z]) }), F("#f0eee8"), {}, Math.floor(v.hals * KN) * .7, 2); }
  },
  haltungen: {
    ruhe: {},
    picken: { kette: [[-20, 37], [-15, 36], [-6, 33.5], [4.5, 30.5, 13], [14, 26.5, 9.6], [21, 20, 6], [25.6, 14.6, 4.5], [29.4, 11]], kopf: -70, schwanz: 6 },
    balz: { kette: [[-19, 27.6], [-14, 28], [-6, 29], [3, 33], [9, 41, 10.4], [11.6, 51, 6.8], [11.8, 61, 4.9], [13.4, 67.4]], kopf: 46, schnabel: 20, schwanz: -82, faecher: 96 },
    flug: { kette: [[-20, 38], [-15, 38, 8], [-6, 37.6, 11.6], [4, 38, 12.2], [13, 40, 9.4], [20, 42.4, 6.2], [25, 44.6, 4.6], [30, 47]], kopf: -8, beine: false, faecher: 22, schwanz: -4 },
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l, { id: "x0", haltung: { ...R, bein: [{ x: 5 }, { x: -5 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -2 }, { x: 3.4, y: 4 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }, { id: "x3", haltung: H.balz, blick: { gier: -55, neig: 5 } }];
  },
});
/* Henne: viel kleiner, rostbraun und dunkel gebändert, leuchtend rostroter Brustfleck, rostroter gebänderter Schwanz, kein Bart */
{
  const a = skaliert(ARTEN.auerhuhn, .73);
  art("auerhuhn-w", {
    ...a, name: "Auerhuhn, Henne", laenge: 63, groesse: 76, singt: false,
    plus: [a.plus[0].map((v, i) => i > 2 && i < 6 ? v * .9 : v), a.plus[1]],
    schnabel: { ...a.schnabel, laenge: a.schnabel.laenge * .8, farbe: (t, h, z, ob) => M("#8f8676", "#bdb298", ob ? .1 : .8) },
    auge: { ...a.auge, farbe: "#3c2415", ring: "#b9a88a" },
    bein: { ...a.bein, hoseFarbe: "#a58a68", farbe: "#8a7660" },
    feder: { kopf: .85, rumpf: 2.3 },
    farbe: zonen([
      [p => p.s > .80 && oval(.34, .50, .36, .12, p.kx, p.ky, .2) > .5 && p.kz > .3, "#a8402c", "#b8503a", { l: .5 }],
      [p => p.s > .76, "#8c6a48", "#a27e58", { muster: ["#3a2a1e", 2, 2] }],
      [p => p.x > 4 && p.y > 17 && p.y < 34 && p.v < .42 && p.s < .76, "#b85f22", "#cc752e", { saum: ["#a14f1c", .08] }],
      [p => p.v < -.05 && p.x > -10, "#e3d8c2", "#efe7d4", p => ({ muster: ["#5b4331", 2, 1.6] })],
      [p => p.x > -1 && p.v < .2, "#b88a5c", "#cfa676", { muster: ["#39271c", 2, 2], saum: ["#e9dcc4", .1] }],
      [immer, "#7a5537", "#96704a", p => ({ muster: ["#2a1d14", 2, 2.2], saum: [p.w > .6 ? "#cdbb9c" : "#8c6a48", .1] })]], .62),
    schwinge(g, i, n, seite) {
      if (g === "ST") return { c: "#a85a2a", muster: ["#231712", 2, 7], saum: ["#e2d6c0", .1] };
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#9a8a78" } : { c: "#d9d0c0" };
      switch (g) {
        case "HS": return { c: "#6f5a47", muster: ["#b89c7c", 2, 7] };
        case "AS": case "HD": return { c: "#6a4e37", muster: ["#b58f66", 2, 6], saum: ["#e0d3bb", .06] };
        case "SF": return { c: M("#5b3f2b", "#77563a", i % 4 / 4), muster: ["#2a1c13", 2, 3], saum: ["#cbbb9c", .09] };
        case "GD": case "MD": return { c: M("#6d4d34", "#886244", i % 3 / 3), muster: ["#2c1e15", 2, 2.5], saum: ["#c3b091", .08] };
        default: return { c: M("#725038", "#8d684a", i % 3 / 3), muster: ["#2c1e15", 2, 2.5] };
      }
    },
    zusatz: undefined,
    bilder(l) { const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe; return [...l, { id: "x0", haltung: { ...R, bein: [{ x: 3.6 }, { x: -3.6 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -1.5 }, { x: 2.5, y: 2.9 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }]; },
  });
}
