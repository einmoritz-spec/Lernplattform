/* Bergpieper: im Prachtkleid Kopf grau mit hellem Überaugenstreif, Brust zart rosa und fast ungestreift, dunkle Beine, weiße Schwanzaußenfedern.
   Im Winter oben graubraun, unten weißlich mit Strichelung */
const OL = [128, 113, 95], ROSA = [226, 192, 168], HELL = [232, 227, 217], DU = [70, 58, 48];
const m = (art, staerke, abstand, gross) => ({ art, farbe: DU, staerke, abstand, gross });
/* Gesicht: breiter heller Überaugenstreif, dunkler Zügel, Ohrdecken dunkler, heller Augenring */
const gesicht = (o, streif, ohr, bart) => {
  /* gestrichelter Rücken, weich */
  if (o.Z.kopf < .3 && o.oben > .5 && o.x > -1.2) o.m = { ...o.m, art: "strich", farbe: DU, staerke: .45, abstand: .25, gross: 1 };
  if (o.Z.kopf < .3) return; const { dx, dy, auf, zufall } = o, ruhig = () => { o.m = { ...o.m, staerke: 0 }; };
  o.misch(ohr, .75 * auf(1.12, .75, Math.hypot((dx + .46) / .56, (dy + .22) / .30)) * auf(.0, -.2, dx));
  o.misch([84, 76, 70], .65 * auf(.12, .05, Math.abs(dy - .02 * dx)) * auf(.95, .75, dx) * auf(-1.0, -.6, dx));
  const u = auf(.15, .06, Math.abs(dy - .26 + .10 * auf(-.3, -1.2, dx)) + (zufall - .5) * .06) * auf(.80, .45, dx) * auf(-1.25, -.75, dx) * .66; o.misch(streif, u); if (u > .3) ruhig();
  if (bart) { const b = Math.exp(-Math.pow((dy + .50 - .42 * (dx - .55)) / .08, 2)) * auf(.78, .55, dx) * auf(-.35, -.05, dx); o.misch(DU, b * bart); if (b > .2) ruhig(); }
  const r = Math.hypot(dx, dy); o.misch(streif, .3 * auf(.31, .26, r) * auf(.19, .23, r) * auf(-.04, -.12, dy));
};
module.exports = {
  id: "bergpieper", name: "Bergpieper", laenge_cm: 16.5, unruhe: 1,
  gestalt: { rumpf: [1.2, .72, .76], haltung: 12, kopf: .79, hals: [.4, .38], ruecken: .4, nacken: .2, kehle: 0, scheitel: -.02, bein: 1.12, beindicke: .78, zehe: 1.12, kralle: 1.7, woelbung: -.2 },
  schwanz: { l: 1.5, b: .88, winkel: -39, kerbe: .14 }, fluegel: { l: 1.2, spitz: .08, hoch: .55, fall: -.12, g: 1.2 },
  schnabel: { l: 1.0, h: .82, b: .82, oben: [44, 38, 36], unten: [92, 74, 60], spitze: [36, 32, 30], spitzeab: .45 },
  auge: { r: .95, iris: [36, 24, 16], ring: [190, 182, 168] }, beinfarbe: [66, 52, 46], krallen: [48, 40, 36],
  farben: { ruecken: OL, schulter: [126, 111, 93], buerzel: [132, 118, 100], oberschwanz: [112, 100, 86], bauch: HELL, brust: ROSA, flanke: [222, 208, 192], steiss: [234, 230, 222], hose: [204, 190, 172], halsseite: [178, 160, 146], nacken: [132, 128, 124], kopf: [138, 134, 130], kehle: [232, 214, 196], kinn: [232, 222, 208], wange: [150, 142, 134], ohr: [130, 124, 118], scheitel: [128, 125, 122], stirn: [130, 126, 122], ueberauge: [224, 218, 206], zuegel: [120, 112, 104], ring: [214, 206, 192] },
  muster: { ruecken: m("strich", .45, .25, 1), schulter: m("strich", .45, .25, 1), buerzel: false, oberschwanz: false, bauch: false, brust: false, flanke: m("strich", .4, .30, .7), steiss: false, halsseite: false, nacken: false, kopf: false, scheitel: m("strich", .3, .16, .6), kehle: false, ueberauge: false, wange: false },
  schwinge: { hand: { c: [96, 83, 71], aussen: [146, 132, 114], aussenstark: .5 }, arm: { c: [92, 79, 67], saum: [168, 154, 134], saumbreit: .28 }, schirm: { c: [86, 73, 61], saum: [186, 170, 148], saumbreit: .32 }, handdecken: { c: [92, 79, 67], saum: [128, 113, 96], saumbreit: .2 }, daumen: { c: [92, 79, 67], saum: [128, 113, 96], saumbreit: .2 }, grosse: { c: [88, 75, 63], saum: [158, 142, 122], saumbreit: .26, spitze: [216, 206, 188], spitzelang: .15 }, mittlere: { c: [88, 75, 63], spitze: [208, 197, 178], spitzelang: .18 }, kleine: { c: [116, 102, 86] }, unter: { c: [204, 196, 182] } },
  schwanzfedern: { alle: { c: [66, 57, 50], aussen: [126, 112, 96] }, 4: { c: [62, 54, 48], spitze: [230, 227, 220], spitzelang: .2 }, aussen: { c: [232, 230, 224], aussen: [238, 236, 230], aussenstark: 1, basis: [70, 60, 52], basislang: .32 } },
  extra(o) { gesicht(o, [230, 224, 212], [124, 118, 112], 0);
    /* Kehle geht ohne Kante in die rosa Brust über */
    if (o.Z.kopf > .3) o.misch([228, 203, 183], o.auf(-.45, -.80, o.dy) * o.auf(-.9, -.4, o.dx) * o.auf(.05, .3, o.unten) * .95);
    /* Rosa läuft über Kehle und Brust und verliert sich zum weißlichen Bauch */
    if (o.unten > .1 && o.Z.kopf < .6 && o.x > .2) o.misch(ROSA, .75 * o.auf(2.9, 3.6, o.y) * o.auf(.1, .5, o.unten) * o.auf(.2, 1, o.x)); },
  wesen: { schlag: 15, gang: "laufen", wippen: .45, gewichte: { singen: 1.4, picken: 2 } },
  kleider: { winter: {
    farben: { ruecken: [118, 105, 88], schulter: [116, 103, 86], buerzel: [122, 109, 92], brust: [226, 218, 202], bauch: [234, 230, 220], flanke: [212, 200, 182], halsseite: [160, 147, 128], nacken: [118, 106, 91], kopf: [126, 113, 97], kehle: [234, 229, 218], kinn: [234, 229, 218], wange: [142, 129, 111], ohr: [118, 106, 90], scheitel: [112, 100, 85], stirn: [116, 104, 88], ueberauge: [214, 205, 186], zuegel: [112, 100, 86] },
    muster: { brust: m("strich", .85, .21, .9), flanke: m("strich", .8, .24, 1), halsseite: m("strich", .6, .2, .7), scheitel: m("strich", .4, .16, .7) },
    extra(o) { gesicht(o, [220, 211, 192], [112, 100, 85], .75); } } }
};
