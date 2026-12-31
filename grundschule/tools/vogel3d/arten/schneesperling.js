/* Schneesperling im Prachtkleid: grauer Kopf, schwarzer Schnabel und Kehlfleck, erdbrauner gestrichelter Rücken, weißlicher Bauch, großes weißes Flügelfeld neben schwarzen Handschwingen, weißer Schwanz mit schwarzer Mitte. Größer und gestreckter als der Haussperling */
const W = [240, 238, 230], S = [38, 35, 36], G = [142, 146, 150], BR = [134, 98, 68], U = [226, 222, 212];
const st = (farbe, staerke, abstand, gross = 1) => ({ art: "strich", farbe, staerke, abstand, gross });
const kopf = (latz, kalt) => o => { const { dx, dy, auf } = o, r = (o.zufall - .5) * .1;
  if (o.Z.kopf > .3) { o.misch([86, 84, 84], auf(1.15, .75, Math.hypot((dx - .42) / .42, (dy + .02) / .15)) * .75); /* dunkler Zügel */
    o.misch([214, 212, 204], auf(1.1, .7, Math.hypot((dx + .28) / .2, (dy + .16) / .09)) * .6); }
  const l = auf(1.1, .75, Math.hypot((dx - .52) / .44, (dy + .62) / .42) + r) * auf(.66, .4, Math.abs(o.z)) * latz; o.misch([42, 40, 43], l); };
module.exports = {
  id: "schneesperling", name: "Schneesperling", laenge_cm: 18,
  gestalt: { rumpf: [1.2, .76, .81], woelbung: -.28, haltung: 14, kopf: 0.79, hals: [0.44, 0.35], ruecken: .55, kehle: 0.1, scheitel: -.02, stirn: .0, bein: .95, beindicke: 1.05, nacken: 0.2 },
  schwanz: { l: 1.48, b: 1.05, winkel: -46, kerbe: .1 }, fluegel: { l: 1.24, spitz: .3, g: 1.26, hoch: .5, fall: -.12 },
  schnabel: { l: .92, h: 1.16, b: 1.02, kegel: .74, oben: [38, 36, 38], unten: [54, 50, 50] },
  auge: { r: .94, iris: [40, 26, 18], ring: [96, 96, 96] }, beinfarbe: [44, 39, 38], krallen: [26, 22, 22],
  farben: { ruecken: BR, schulter: BR, buerzel: [112, 92, 74], oberschwanz: [70, 60, 54], bauch: U, brust: [214, 210, 202], flanke: [218, 212, 202], steiss: W, hose: [206, 200, 190], nacken: [136, 130, 124], halsseite: [176, 176, 174], kopf: G, wange: [156, 159, 161], ohr: [146, 149, 152], scheitel: [130, 134, 139], stirn: [128, 131, 136], kehle: [206, 205, 200], zuegel: [110, 110, 112], kinn: [120, 120, 120], ring: [140, 143, 146] },
  muster: { ruecken: st([76, 52, 36], .6, .24), schulter: st([76, 52, 36], .5, .26), buerzel: false, flanke: false, brust: false, bauch: false, kopf: false, kehle: false, nacken: false, halsseite: false },
  schwinge: { hand: { c: S, saum: [96, 88, 80], saumbreit: .1 }, arm: { c: W, nach: i => i < 2 ? { c: S, saum: [170, 140, 106], saumbreit: .2 } : {} }, schirm: { c: [52, 44, 40], saum: [178, 146, 108], saumbreit: .26 }, handdecken: { c: W, spitze: S, spitzelang: .3 }, daumen: { c: S }, grosse: { c: W, nach: i => i < 2 ? { c: [92, 70, 52], saum: [180, 150, 114], saumbreit: .25 } : {} }, mittlere: { c: W, nach: i => i < 2 ? { c: BR } : {} }, kleine: { c: [150, 134, 116] }, unter: { c: W } },
  schwanzfedern: { alle: { c: W, spitze: S, spitzelang: .1 }, innen: { c: S, saum: [130, 118, 106], saumbreit: .1 }, aussen: { c: W } },
  extra: kopf(1),
  wesen: { lied: "schwatz", schlag: 13, gang: "laufen", zittern: .5, gewichte: { singen: 1, picken: 2.6 } },
  kleider: { winter: { farben: { kopf: [156, 151, 143], scheitel: [142, 134, 124], stirn: [142, 134, 124], wange: [172, 167, 158], ohr: [158, 152, 143], kehle: [222, 218, 208], kinn: [206, 202, 192], halsseite: [188, 183, 174], ruecken: [144, 110, 80], schulter: [144, 110, 80] }, schnabel: { oben: [226, 154, 50], unten: [236, 172, 70], spitze: [88, 66, 44], spitzeab: .8 }, extra: kopf(.12) } }
};
