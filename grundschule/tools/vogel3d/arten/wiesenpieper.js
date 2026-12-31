/* Wiesenpieper: schlank, olivbraun gestrichelter Rücken, helle Brust mit dunklen Tropfen in Reihen, feiner Schnabel mit hellem Grund, rosa Beine, lange Hinterkralle, weiße Schwanzaußenfedern */
const OL = [134, 116, 76], HELL = [222, 208, 170], DU = [66, 50, 32];
const m = (art, staerke, abstand, gross) => ({ art, farbe: DU, staerke, abstand, gross });
module.exports = {
  id: "wiesenpieper", name: "Wiesenpieper", laenge_cm: 15, unruhe: 1,
  gestalt: { rumpf: [1.18, .72, .76], haltung: 9, kopf: .81, hals: [.36, .34], ruecken: 0.4, nacken: .2, kehle: 0, scheitel: -.02, bein: 1.24, beindicke: .78, zehe: 1.1, kralle: 1.9, woelbung: -.2 },
  schwanz: { l: 1.5, b: .9, winkel: -34, kerbe: .14 }, fluegel: { l: 1.2, spitz: .08, hoch: .5, fall: -.12, g: 1.2 },
  schnabel: { l: .88, h: .82, b: .84, oben: [74, 60, 48], unten: [206, 156, 112], spitze: [62, 50, 42], spitzeab: .65 },
  auge: { r: .95, iris: [40, 26, 18], ring: [200, 186, 150] }, beinfarbe: [164, 126, 106], krallen: [130, 100, 82],
  farben: { ruecken: OL, schulter: [130, 112, 74], buerzel: [134, 118, 78], oberschwanz: [116, 100, 68], bauch: [228, 220, 192], brust: HELL, flanke: [206, 184, 134], steiss: [226, 218, 196], hose: [196, 178, 138], halsseite: [172, 154, 108], nacken: [138, 120, 80], kopf: [146, 128, 84], kehle: [230, 220, 182], wange: [156, 136, 90], scheitel: [128, 110, 70], stirn: [136, 116, 76], ueberauge: [186, 170, 120], zuegel: [180, 162, 114], ring: [220, 206, 164] },
  muster: { ruecken: m("strich", .9, .23, 1), schulter: m("strich", .9, .23, 1), buerzel: m("strich", .35, .3, 1), oberschwanz: false, bauch: false, brust: m("strich", 1, .20, .7), flanke: m("strich", .9, .22, .85), steiss: false, halsseite: m("strich", .7, .2, .6), nacken: m("strich", .6, .2, .8), kopf: false, scheitel: m("strich", .95, .16, .75), kehle: false, ueberauge: false, wange: false },
  schwinge: { hand: { c: [96, 82, 60], aussen: [150, 134, 90], aussenstark: .5 }, arm: { c: [88, 74, 54], saum: [172, 154, 108], saumbreit: .3 }, schirm: { c: [76, 62, 44], saum: [186, 166, 118], saumbreit: .36 }, handdecken: { c: [70, 58, 44] }, daumen: { c: [70, 58, 44] }, grosse: { c: [78, 64, 46], saum: [166, 146, 100], saumbreit: .3, spitze: [220, 208, 170], spitzelang: .16 }, mittlere: { c: [80, 66, 46], spitze: [222, 210, 174], spitzelang: .22 }, kleine: { c: [118, 102, 66] }, unter: { c: [206, 194, 166] } },
  schwanzfedern: { alle: { c: [72, 60, 46], aussen: [130, 114, 80] }, 4: { c: [66, 55, 44], spitze: [224, 220, 208], spitzelang: .22 }, aussen: { c: [200, 196, 184], aussen: [230, 227, 216], aussenstark: 1, basis: [78, 66, 52], basislang: .32 } },
  extra(o) { /* gestrichelter Rücken bis zum Bürzel */
    if (o.Z.kopf < .3 && o.oben > .5 && o.x > -1.2) o.m = { ...o.m, art: "strich", farbe: DU, staerke: .9, abstand: .23, gross: 1 };
    if (o.Z.kopf < .3) return; const still = () => { o.m = { ...o.m, staerke: 0 }; };
    /* dunkler Bartstreif, darüber heller Strich, dunkler Kehlseitenstreif */
    const bart = Math.exp(-Math.pow((o.dy + .36 - .34 * (o.dx - .55)) / .07, 2)) * o.auf(.80, .60, o.dx) * o.auf(-.25, .0, o.dx);
    const mal = Math.exp(-Math.pow((o.dy + .52 - .48 * (o.dx - .55)) / .08, 2)) * o.auf(.75, .55, o.dx) * o.auf(-.15, .05, o.dx);
    o.misch(HELL, Math.exp(-Math.pow((o.dy + .44 - .4 * (o.dx - .55)) / .06, 2)) * o.auf(.75, .5, o.dx) * o.auf(-.35, -.1, o.dx));
    const s = Math.max(bart * .65, mal * (.6 + .4 * (o.zufall > .3))); if (s > .15) { o.misch(DU, s); still(); }
    /* hinterer Rand der Ohrdecken */
    o.misch([96, 80, 52], Math.exp(-Math.pow((Math.hypot((o.dx + .42) / .50, (o.dy + .22) / .30) - 1) / .2, 2)) * o.auf(.0, -.3, o.dx) * .6); },
  wesen: { schlag: 17, gang: "laufen", wippen: .5, gewichte: { singen: 1.4 } }
};
