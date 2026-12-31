/* Nachtigall: warmes, schlichtes Braun, rostroter Schwanz, weich helle Kehle, großes dunkles Auge mit hellem Ring, lange Beine */
const S = (c, saum) => ({ c, saum, saumbreit: .14 });
module.exports = {
  id: "nachtigall", name: "Nachtigall", laenge_cm: 16.5,
  gestalt: { rumpf: [1.04, .78, .81], haltung: 25, kopf: .82, hals: [.51, .49], ruecken: .55, kehle: -.35, woelbung: -.32, scheitel: -.04, stirn: -.06, bein: 1.3, beindicke: .82 },
  schwanz: { l: 1.55, b: 1.02, winkel: -40, stufe: .16 },
  fluegel: { l: 1.02, spitz: .3, g: 1.22, hoch: .57, fall: -.04 },
  schnabel: { l: 1.02, h: 1.02, b: 1.02, bogen: .04, oben: [92, 72, 58], unten: [190, 152, 118] },
  auge: { r: 1.08, iris: [34, 20, 14], ring: [222, 208, 188] }, beinfarbe: [176, 134, 112],
  farben: { kopf: [142, 108, 78], ruecken: [138, 100, 70], schulter: [138, 100, 70], buerzel: [152, 98, 62], oberschwanz: [160, 90, 52], brust: [176, 164, 150], bauch: [212, 206, 196], flanke: [176, 158, 136], steiss: [212, 190, 158], kehle: [214, 206, 192], kinn: [208, 198, 182], halsseite: [164, 140, 114], nacken: [140, 104, 74], scheitel: [134, 96, 66], stirn: [138, 100, 70], zuegel: [150, 122, 96], ueberauge: [146, 114, 86], augenstrich: [138, 108, 82], ohr: [146, 114, 86], wange: [164, 140, 116], bart: [180, 160, 138], ring: [208, 192, 168] },
  schwinge: { hand: S([114, 84, 60], [142, 104, 72]), arm: S([126, 90, 62], [148, 106, 70]), schirm: S([130, 94, 66], [152, 116, 84]), handdecken: { c: [118, 84, 58] }, daumen: { c: [116, 84, 60] }, grosse: S([130, 92, 62], [154, 112, 76]), mittlere: { c: [134, 96, 66] }, kleine: { c: [138, 100, 70] }, unter: { c: [204, 180, 150] } },
  schwanzfedern: { alle: { c: [160, 84, 48] }, innen: { c: [148, 80, 48] }, aussen: { c: [168, 90, 52] } },
  extra(o) { /* helle Kehle mit weichem Rand unter dem Schnabel */
    const d = Math.hypot((o.dx - .40) / .80, (o.dy + .68) / .42) - 1;
    o.misch([222, 216, 204], o.auf(.7, -.6, d) * o.auf(-.24, -.40, o.dy) * o.auf(3.9, 4.3, o.y)); },
  wesen: { lied: "floete", schwanz: 0.7, gang: "huepfen", schlag: 12, wippen: .35, gewichte: { knicksen: 0.5, singen: 5, picken: 2 } },
};
