/* Vorgaben für jedes Datenblatt: Hier steht, was gilt, wenn eine Art nichts anderes sagt. 1 heißt immer: wie beim Zaunkönig. */
const d = [58, 48, 42], b = [96, 80, 66];
module.exports = {
  laenge_cm: 14, sparen: 1.5, feder: 1, farbtreue: 1, unruhe: 1,
  gestalt: { rumpf: [1, 1, 1], haltung: 0, kopf: 1, hals: [0, 0], nacken: 0, woelbung: -.05, ruecken: .7, kehle: .7, scheitel: 0, stirn: 0, haube: 0, haubeauf: 1, haubespitz: 0, bein: 1, beindicke: 1, kralle: 1, zehe: 1, borsten: 0 },
  schwanz: { l: 1, b: 1, winkel: -45, kerbe: 0, stufe: 0, spiess: 0 },
  fluegel: { l: 1, spitz: 0, g: 1 },
  schnabel: { l: 1, h: 1, b: 1, kegel: 0, bogen: 0, haken: 0, kreuz: 0, oben: [52, 42, 38], unten: [120, 96, 78] },
  auge: { r: 1, x: 0, y: 0, iris: [38, 24, 16], ring: [58, 48, 40] }, beinfarbe: [108, 84, 68], krallen: [60, 48, 42],
  farben: { ruecken: [110, 90, 70], bauch: [200, 190, 175] }, muster: {},
  schwinge: { hand: { c: d }, arm: { c: d }, schirm: { c: b }, handdecken: { c: d }, daumen: { c: d }, grosse: { c: b }, mittlere: { c: b }, kleine: { c: b }, unter: { c: [170, 160, 148] } },
  schwanzfedern: { alle: { c: d } },
  wesen: { gang: "huepfen", schlag: 15, wippen: 0, unruhe: 1, schwanz: .3, hang: .3, lied: "strophe", gewichte: {} }
};
