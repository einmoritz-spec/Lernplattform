/* Heckenbraunelle: bleigrauer Kopf und Brust, brauner Scheitel und Ohrfleck, gestrichelter Rücken und Flanken, dünner Schnabel, rotbraune Iris, orange Beine, geduckt waagerecht */
const GR = [94, 99, 107], BR = [118, 82, 56], DU = [40, 29, 23], RO = [140, 98, 64];
const strich = (staerke, abstand, gross) => ({ art: "strich", farbe: DU, staerke, abstand, gross });
module.exports = {
  id: "heckenbraunelle", name: "Heckenbraunelle", laenge_cm: 14.5, unruhe: 1.1,
  gestalt: { woelbung: -.28, rumpf: [1.14, .78, .81], haltung: 8, kopf: .86, hals: [.30, .18], ruecken: .4, kehle: .15, nacken: .4, scheitel: -.03, bein: .98, beindicke: .85 },
  schwanz: { l: 1.38, b: 1.15, winkel: -40, kerbe: .1 }, fluegel: { l: 1.02, spitz: .08, hoch: .45, fall: -.12, g: 1.2 },
  schnabel: { l: .80, h: .86, b: .84, oben: [50, 42, 40], unten: [92, 70, 58], spitze: [44, 36, 34], spitzeab: .65 },
  auge: { r: .92, iris: [128, 58, 30], ring: [104, 82, 68] }, beinfarbe: [140, 96, 74], krallen: [80, 60, 48],
  farben: { ruecken: [128, 92, 62], schulter: [124, 88, 58], buerzel: [120, 94, 66], oberschwanz: [104, 84, 62], bauch: [178, 172, 162], brust: GR, flanke: [150, 122, 94], steiss: [178, 164, 142], hose: [140, 118, 96], halsseite: GR, nacken: [112, 108, 104], kopf: GR, kehle: [114, 118, 122], wange: GR, scheitel: [106, 88, 72], stirn: [106, 96, 86], ueberauge: [98, 104, 112], zuegel: [92, 90, 90], ring: [120, 112, 106] },
  muster: { ruecken: strich(1, .23, 1.05), schulter: strich(1, .23, 1.05), buerzel: false, oberschwanz: false, bauch: false, brust: false, flanke: strich(.7, .25, 1.1), steiss: strich(.5, .3, 1), nacken: strich(.45, .22, .8), halsseite: false, kopf: false, scheitel: strich(.8, .17, .7), kehle: false, ueberauge: false },
  schwinge: { hand: { c: [72, 58, 48], aussen: [118, 88, 62], aussenstark: .6 }, arm: { c: [62, 48, 40], saum: [132, 90, 56], saumbreit: .28 }, schirm: { c: [48, 36, 30], saum: [142, 96, 58], saumbreit: .34 }, handdecken: { c: [70, 54, 42] }, daumen: { c: [68, 52, 40] }, grosse: { c: [60, 46, 36], saum: [134, 94, 60], saumbreit: .25, spitze: [196, 168, 128], spitzelang: .12 }, mittlere: { c: [66, 48, 36], saum: RO, saumbreit: .3, spitze: [186, 158, 120], spitzelang: .12 }, kleine: { c: BR }, unter: { c: [160, 148, 132] } },
  schwanzfedern: { alle: { c: [88, 70, 54], aussen: [108, 86, 64] } },
  extra(o) { const k = o.Z.kopf;
    /* Ohrdecken braun mit hellen Schäften, klar umrissen */
    const ohr = o.auf(1.12, .86, Math.hypot((o.dx + .48) / .50, (o.dy + .20) / .28)) * o.auf(-.10, -.22, o.dx);
    if (k > .3) { o.misch(o.zufall > .76 ? [156, 128, 98] : [98, 72, 54], ohr * .95);
      /* graue Teile fein gesprenkelt */
      if (ohr < .5 && o.dy < .3 && o.zufall > .80) o.misch([128, 130, 132], .45); }
    /* brauner Rücken mit Längsstrichen bis zum Bürzel */
    if (k < .3 && o.oben > .5 && o.x > -1.35) { const w = o.auf(-1.35, -.75, o.x); o.misch([128, 90, 60], w * .9); if (w > .4) o.m = { ...o.m, art: "strich", farbe: DU, staerke: 1, abstand: .23, gross: 1.05 }; }
    /* Brust seitlich bräunlich überlaufen */
    if (o.unten > .3) o.misch([132, 104, 80], o.auf(3.5, 2.7, o.y) * o.auf(.5, 1.1, o.z) * .5); },
  wesen: { zucken: 2, lied: "fein", schlag: 17, gewichte: { singen: 1.6 } }
};
