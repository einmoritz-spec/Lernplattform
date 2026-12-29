/* Trauerschnäpper: Männchen schwarzweiß mit weißem Stirnfleck und großem weißen Flügelfeld, Weibchen graubraun. Kurze Beine, aufrechter Sitz, zuckt mit einem Flügel */
module.exports = {
  id: "trauerschnaepper", name: "Trauerschnäpper", laenge_cm: 13,
  gestalt: { rumpf: [.98, .86, .88], haltung: 36, kopf: .90, hals: [.15, .25], ruecken: .5, kehle: .8, scheitel: .02, stirn: .05, bein: .82, beindicke: .75 },
  schwanz: { l: 1.22, b: .95, winkel: -58 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .5, fall: .05 },
  schnabel: { l: .80, h: .92, b: 1.15, oben: [26, 25, 27], unten: [30, 29, 31] },
  auge: { r: 1.05, iris: [30, 20, 14], ring: [28, 26, 28] }, beinfarbe: [28, 27, 28],
  farben: { ruecken: [34, 32, 35], schulter: [34, 32, 35], buerzel: [74, 72, 76], oberschwanz: [32, 31, 34], brust: [244, 243, 239], bauch: [245, 244, 240], flanke: [236, 234, 229], steiss: [246, 245, 241], kehle: [245, 244, 240], kinn: [245, 244, 240], halsseite: [240, 239, 235], nacken: [34, 32, 35], scheitel: [31, 30, 33], stirn: [244, 243, 239], zuegel: [30, 29, 32], ueberauge: [31, 30, 33], augenstrich: [30, 29, 32], ohr: [32, 31, 34], wange: [36, 34, 37], bart: [240, 239, 235] },
  schwinge: { hand: { c: [54, 48, 46], saum: [82, 74, 70] }, arm: { c: [46, 42, 42], basis: [243, 242, 238] }, schirm: { c: [40, 37, 39], aussen: [244, 243, 239] }, handdecken: { c: [38, 35, 37] }, daumen: { c: [36, 34, 36] }, grosse: { c: [244, 243, 239], basis: [40, 38, 40] }, mittlere: { c: [36, 34, 37] }, kleine: { c: [34, 32, 35] }, unter: { c: [196, 194, 190] } },
  schwanzfedern: { innen: { c: [32, 31, 34] }, aussen: { c: [36, 34, 37], aussen: [243, 242, 238] } },
  wesen: { gang: "huepfen", schlag: 14, wippen: .6, gewichte: { schauen: 6, knicksen: 2, singen: 1.6, warnen: 1, picken: .4 } },
  kleider: { w: { farben: { ruecken: [136, 121, 105], schulter: [136, 121, 105], buerzel: [130, 116, 101], oberschwanz: [96, 84, 73], brust: [228, 220, 206], bauch: [244, 241, 234], flanke: [224, 214, 198], halsseite: [178, 163, 145], nacken: [136, 121, 105], scheitel: [130, 116, 100], stirn: [150, 135, 118], zuegel: [172, 157, 139], ueberauge: [152, 137, 120], augenstrich: [124, 109, 94], ohr: [142, 127, 110], wange: [164, 149, 131], bart: [196, 181, 162], kehle: [240, 234, 223], kinn: [242, 237, 227] }, auge: { ring: [218, 206, 188] }, schwinge: { hand: { c: [86, 75, 66], saum: [118, 104, 90] }, arm: { c: [84, 73, 64], basis: [238, 233, 222] }, schirm: { c: [82, 71, 62], aussen: [238, 233, 222] }, handdecken: { c: [84, 73, 64] }, daumen: { c: [80, 70, 61] }, grosse: { c: [106, 92, 80], spitze: [240, 235, 225] }, mittlere: { c: [118, 104, 90] }, kleine: { c: [128, 113, 98] } }, schwanzfedern: { innen: { c: [76, 66, 58] }, aussen: { c: [80, 70, 61], aussen: [240, 236, 227] } } } },
};
