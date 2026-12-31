/* Fichtenkreuzschnabel, Männchen: ziegelrot, dunkelbraune Flügel und kurzer gekerbter Schwanz, großer Kopf, kräftiger Schnabel mit gekreuzten Spitzen */
const S = [62, 48, 42], SA = [70, 54, 46];
const fl = (farbe, staerke, abstand, gross) => ({ art: "tropfen", farbe, staerke, abstand, gross });
const gesicht = (farbe, a, hell, braun) => o => { const { dx, dy, auf } = o;
  /* scheckig: hellere und bräunliche Flecken */
  if (o.x < 3.2) { o.misch(hell, auf(.56, .74, o.rauschen(2.1)) * .55); o.misch(braun, auf(.55, .75, o.rauschen(1.7, 7)) * .55); }
  if (o.Z.kopf < .3) return;
  /* dunklerer Zügel und Ohrdecken, helles Aufleuchten am Wangenrand */
  o.misch(farbe, auf(1.2, .7, Math.hypot((dx + .52) / .60, (dy + .12 - .1 * (dx + .5)) / .24)) * a);
  o.misch(farbe, auf(.13, .07, Math.abs(dy + .04)) * auf(.08, .2, dx) * auf(1.0, .8, dx) * a);
};
module.exports = {
  id: "fichtenkreuzschnabel", name: "Fichtenkreuzschnabel", laenge_cm: 16.5,
  gestalt: { rumpf: [1.16, 0.84, 0.88], woelbung: -.22, haltung: 15, kopf: 0.88, hals: [0.36, 0.25], ruecken: .55, kehle: 0.1, scheitel: .02, stirn: .02, nacken: 0.3, bein: .84, beindicke: 1.15, kralle: 1.15 },
  schwanz: { l: 1.05, b: 1.0, winkel: -44, kerbe: .48 }, fluegel: { l: 1.26, spitz: .35, g: 1.22, hoch: 0.5, fall: -0.12 },
  schnabel: { l: 1.08, h: 1.8, b: 1.45, kegel: .80, bogen: .34, haken: .7, kreuz: 1.0, oben: [72, 62, 62], unten: [138, 118, 104], rand: [126, 110, 100], spitze: [44, 36, 36], spitzeab: .55 },
  auge: { r: .92, iris: [32, 20, 14], ring: [92, 58, 46] }, beinfarbe: [112, 84, 76],
  farben: { ruecken: [146, 64, 44], schulter: [130, 62, 44], buerzel: [214, 84, 48], oberschwanz: [130, 58, 44], bauch: [188, 120, 98], brust: [190, 74, 48], flanke: [170, 82, 60], steiss: [196, 176, 166], hose: [140, 100, 84], nacken: [156, 66, 46], halsseite: [164, 70, 50], kopf: [180, 68, 46], scheitel: [186, 70, 44], stirn: [190, 76, 48], kehle: [188, 80, 54], wange: [174, 70, 48], ohr: [132, 62, 48], zuegel: [120, 64, 52], ring: [166, 74, 54] },
  muster: { ruecken: fl([80, 40, 32], .7, .26, 1), schulter: fl([74, 40, 32], .7, .28, 1), flanke: fl([108, 62, 50], .45, .34, 1), bauch: false, brust: false, halsseite: false, kopf: false, kehle: false, wange: false, scheitel: false, stirn: false, nacken: false, steiss: fl([84, 66, 60], .8, .34, 1.2) },
  schwinge: { hand: { c: S, aussen: [104, 64, 52], aussenstark: .35 }, arm: { c: [66, 50, 42], aussen: [116, 68, 52], aussenstark: .4 }, schirm: { c: [70, 52, 44], saum: [138, 86, 66], saumbreit: .2 }, handdecken: { c: S }, daumen: { c: S }, grosse: { c: [66, 50, 44], spitze: [140, 76, 56], spitzelang: .1 }, mittlere: { c: SA, spitze: [150, 70, 50], spitzelang: .2 }, kleine: { c: [118, 62, 48] }, unter: { c: [160, 130, 120] } },
  schwanzfedern: { alle: { c: S, aussen: [118, 70, 54], aussenstark: .35 } },
  extra: gesicht([112, 58, 46], .55, [220, 108, 52], [126, 76, 54]),
  wesen: { schlag: 14, gewichte: { singen: 1.6 } },
  kleider: { w: {
    farben: { ruecken: [116, 112, 68], schulter: [108, 104, 64], buerzel: [192, 190, 62], oberschwanz: [112, 110, 64], bauch: [188, 184, 150], brust: [160, 154, 82], flanke: [140, 136, 98], steiss: [206, 202, 188], hose: [136, 132, 100], nacken: [126, 122, 76], halsseite: [146, 144, 100], kopf: [144, 140, 76], scheitel: [150, 146, 64], stirn: [160, 156, 72], kehle: [178, 176, 140], wange: [148, 144, 100], ohr: [118, 114, 84], zuegel: [112, 108, 82], ring: [156, 152, 104] },
    muster: { ruecken: fl([66, 62, 42], .75, .24, 1), schulter: fl([62, 58, 40], .7, .26, 1), scheitel: fl([84, 80, 44], .6, .2, .8), halsseite: false, kopf: false, kehle: false, wange: false, bauch: false, nacken: false, brust: { art: "strich", farbe: [88, 82, 52], staerke: .65, abstand: .24, gross: 1 }, flanke: { art: "strich", farbe: [86, 80, 52], staerke: .6, abstand: .26, gross: 1.1 }, steiss: fl([86, 80, 64], .8, .34, 1.2) },
    schwinge: { hand: { c: [66, 56, 44], aussen: [132, 128, 68] }, arm: { c: [70, 60, 46], aussen: [136, 132, 70] }, schirm: { c: [74, 64, 50], saum: [144, 140, 92] }, handdecken: { c: [66, 56, 44] }, daumen: { c: [66, 56, 44] }, grosse: { c: [70, 60, 46], spitze: [112, 108, 72] }, mittlere: { c: [74, 64, 50], spitze: [122, 118, 76] }, kleine: { c: [112, 108, 64] }, unter: { c: [166, 162, 138] } },
    schwanzfedern: { alle: { c: [68, 58, 46], aussen: [128, 124, 66] } },
    extra: gesicht([104, 100, 74], .7, [176, 172, 70], [104, 100, 80])
  } }
};
