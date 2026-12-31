/* Strandpieper: etwas größer als der Wiesenpieper, dunkel olivbraun und verwaschen, Unterseite schmutzig hell mit breiten weichen Strichen, dunkle Beine,
   längerer Schnabel, schwacher Überaugenstreif, graue statt weißer Schwanzaußenfedern */
const OL = [100, 90, 66], HELL = [190, 178, 140], DU = [58, 48, 34];
const m = (art, staerke, abstand, gross) => ({ art, farbe: DU, staerke, abstand, gross });
module.exports = {
  id: "strandpieper", name: "Strandpieper", laenge_cm: 16.5, unruhe: 1,
  gestalt: { rumpf: [1.19, .73, .77], haltung: 9, kopf: .8, hals: [.36, .34], ruecken: .4, nacken: .2, kehle: 0, scheitel: -.02, bein: 1.12, beindicke: .80, zehe: 1.12, kralle: 1.6, woelbung: -.2 },
  schwanz: { l: 1.5, b: .9, winkel: -41, kerbe: .14 }, fluegel: { l: 1.08, spitz: .02, hoch: .6, fall: -.12, neig: -.075, g: 1.2 },
  schnabel: { l: 1.0, h: .84, b: .84, oben: [50, 40, 34], unten: [150, 118, 82], spitze: [40, 34, 30], spitzeab: .55 },
  auge: { r: .95, iris: [36, 24, 16], ring: [150, 140, 110] }, beinfarbe: [74, 58, 50], krallen: [56, 44, 36],
  farben: { ruecken: OL, schulter: [98, 88, 66], buerzel: [104, 94, 68], oberschwanz: [88, 78, 58], bauch: [200, 190, 156], brust: HELL, flanke: [158, 142, 104], steiss: [150, 142, 112], hose: [156, 142, 108], halsseite: [128, 116, 86], nacken: [102, 94, 72], kopf: [106, 98, 74], kehle: [204, 196, 160], wange: [112, 100, 74], scheitel: [94, 86, 64], stirn: [100, 92, 68], ueberauge: [140, 130, 98], zuegel: [110, 96, 70], ring: [150, 140, 108] },
  muster: { ruecken: m("strich", .5, .25, 1), schulter: m("strich", .5, .25, 1), buerzel: false, oberschwanz: false, bauch: false, brust: m("strich", .85, .22, 1), flanke: m("strich", .85, .24, 1.1), steiss: false, halsseite: m("strich", .6, .2, .7), nacken: false, kopf: false, scheitel: m("strich", .4, .16, .7), kehle: false, ueberauge: false, wange: false },
  schwinge: { hand: { c: [72, 62, 46], aussen: [116, 104, 74], aussenstark: .4 }, arm: { c: [70, 60, 44], saum: [132, 120, 88], saumbreit: .25 }, schirm: { c: [64, 54, 40], saum: [140, 126, 94], saumbreit: .28 }, handdecken: { c: [58, 50, 38] }, daumen: { c: [58, 50, 38] }, grosse: { c: [66, 56, 42], saum: [128, 116, 86], saumbreit: .25, spitze: [140, 130, 98], spitzelang: .12 }, mittlere: { c: [68, 58, 44], spitze: [142, 132, 100], spitzelang: .15 }, kleine: { c: [90, 80, 58] }, unter: { c: [170, 162, 140] } },
  schwanzfedern: { alle: { c: [60, 52, 42], aussen: [102, 92, 66] }, 4: { c: [56, 50, 42], spitze: [128, 122, 106], spitzelang: .18 }, aussen: { c: [112, 106, 92], aussen: [134, 128, 112], aussenstark: 1, basis: [64, 56, 46], basislang: .42 } },
  extra(o) { /* gestrichelter Rücken, weicher als beim Wiesenpieper */
    if (o.Z.kopf < .3 && o.oben > .5 && o.x > -1.2) o.m = { ...o.m, art: "strich", farbe: DU, staerke: .5, abstand: .25, gross: 1 };
    if (o.Z.kopf < .3) return; const still = () => { o.m = { ...o.m, staerke: 0 }; };
    /* dunkler Bartstreif, darüber heller Strich, dunkler Kehlseitenstreif */
    const bart = Math.exp(-Math.pow((o.dy + .36 - .34 * (o.dx - .55)) / .07, 2)) * o.auf(.80, .60, o.dx) * o.auf(-.25, .0, o.dx);
    const mal = Math.exp(-Math.pow((o.dy + .52 - .48 * (o.dx - .55)) / .08, 2)) * o.auf(.75, .55, o.dx) * o.auf(-.15, .05, o.dx);
    o.misch(HELL, Math.exp(-Math.pow((o.dy + .44 - .4 * (o.dx - .55)) / .06, 2)) * o.auf(.75, .5, o.dx) * o.auf(-.35, -.1, o.dx));
    const s = Math.max(bart * .65, mal * (.6 + .4 * (o.zufall > .3))); if (s > .15) { o.misch(DU, s); still(); }
    /* hinterer Rand der Ohrdecken */
    o.misch([70, 60, 42], Math.exp(-Math.pow((Math.hypot((o.dx + .42) / .50, (o.dy + .22) / .30) - 1) / .2, 2)) * o.auf(.0, -.3, o.dx) * .6); },
  wesen: { schlag: 17, gang: "laufen", wippen: .5, gewichte: { singen: 1.4 } }
};
