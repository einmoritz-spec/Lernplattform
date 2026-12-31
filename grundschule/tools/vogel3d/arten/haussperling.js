/* Haussperling, Männchen im Prachtkleid: graue Scheitelplatte, kastanienbraune Kopfseite, hellgraue Wange, schwarzer Latz und Schnabel, gestreifter Rücken, weiße Flügelbinde */
const GR = [114, 106, 102], KA = [116, 54, 36], WA = [182, 178, 170], SW = [34, 30, 30], D = [62, 48, 40], W = [232, 224, 208];
const strich = { art: "strich", farbe: [34, 26, 22], staerke: .95, abstand: .22 };
/* Kopf und Latz: latz = Größe des Latzes, saum = helle Federsäume darin (Winter) */
const kopf = (latz, blass) => o => { const { dx, dy, auf } = o, z = Math.abs(o.z), r = (o.zufall - .5) * .08;
  if (o.Z.kopf > .3) {
    /* Kastanie: Band hinter dem Auge, nach hinten breiter, bis in den Nacken hinab */
    const t = auf(-.15, -1.35, dx), oben = .24 + .02 * t, unt = -.05 - .72 * auf(-.55, -1.3, dx) + r;
    const k = auf(.02, -.20, dx) * auf(oben + .07, oben - .05, dy + r) * auf(unt - .08, unt + .08, dy);
    o.misch(KA, k * (1 - .45 * blass)); if (k > .5) o.m.staerke = 0;
    /* helle Wange */
    const wg = Math.hypot((dx + .12) / .92, (dy + .50) / .38); o.misch(WA, auf(1.12, .86, wg + r) * auf(-.13, -.24, dy));
    /* Zügel und Augenumgebung schwarz */
    const zg = Math.min(Math.hypot((dx - .46) / .52, (dy + .05 - .05 * dx) / .17), Math.hypot(dx / .29, dy / .25)); o.misch(SW, auf(1.15, .82, zg) * (1 - .35 * blass));
    o.misch([236, 232, 224], auf(.11, .05, Math.hypot(dx + .34, (dy - .15) * 1.4)) * (1 - blass));
  }
  const kinn = auf(.26, .48, dx + .25 * (dy + .5)) * auf(-.17, -.27, dy) * auf(.50, .30, z) * auf(-1.0, -.8, dy);
  const brust = auf(1.18, .82, Math.hypot((o.x - 2.45) / (.62 * latz), (o.y - 4.45) / (.62 * latz), z / (.78 * latz)) + r * 3);
  const l = Math.max(kinn, brust * (o.x > 1.7 ? 1 : 0));
  if (l > .05) { o.misch(blass && o.zufall > .62 ? [150, 142, 134] : SW, l * (kinn >= brust ? 1 : .95)); if (l > .4) o.m.staerke = 0; } };
module.exports = {
  id: "haussperling", name: "Haussperling", laenge_cm: 15,
  gestalt: { rumpf: [1.14, .76, .81], woelbung: -.22, haltung: 13, kopf: 0.85, hals: [0.42, 0.3], ruecken: .6, kehle: 0, scheitel: .02, stirn: .04, bein: .8, beindicke: 1, nacken: 0.2 },
  schwanz: { l: 1.28, b: 1.0, winkel: -46, kerbe: .14 }, fluegel: { l: 1.05, spitz: .1, g: 1.2, hoch: 0.45, fall: -0.12 },
  schnabel: { l: .86, h: 1.5, b: 1.34, kegel: .88, oben: [40, 38, 42], unten: [72, 68, 68] }, auge: { r: .94, iris: [52, 28, 18], ring: [52, 40, 36] }, beinfarbe: [146, 108, 92],
  farben: { ruecken: [146, 100, 66], schulter: [138, 88, 58], buerzel: [126, 114, 100], oberschwanz: [118, 102, 86], bauch: [188, 180, 170], brust: [170, 162, 154], flanke: [146, 130, 114], steiss: [214, 208, 198], hose: [160, 142, 124], halsseite: WA, kopf: [180, 172, 162], kehle: WA, wange: WA, ohr: WA, nacken: [128, 94, 68], scheitel: GR, stirn: [86, 76, 72], ring: [46, 36, 32] },
  muster: { ruecken: strich, schulter: strich, buerzel: false, oberschwanz: false, bauch: false, brust: false, flanke: false, steiss: false, halsseite: false, kopf: false, kehle: false, scheitel: false, nacken: strich },
  schwinge: { hand: { c: D, aussen: [150, 112, 76], aussenstark: .7 }, arm: { c: D, aussen: [164, 104, 64], aussenstark: .8, saum: [176, 120, 80], saumbreit: .18 }, schirm: { c: [44, 34, 32], saum: [178, 116, 72], saumbreit: .34 }, handdecken: { c: [58, 46, 40] }, daumen: { c: [58, 46, 40] }, grosse: { c: [52, 38, 34], aussen: [166, 100, 60], aussenstark: .9, saum: [186, 134, 92], saumbreit: .2, nach: i => i % 2 ? { c: [34, 28, 28], aussen: [120, 72, 46] } : {} }, mittlere: { c: [46, 34, 32], spitze: W, spitzelang: .27 }, kleine: { c: [130, 68, 44], nach: i => i % 3 == 1 ? { c: [98, 54, 38] } : i % 3 == 2 ? { c: [142, 82, 52] } : {} }, unter: { c: [190, 180, 166] } },
  schwanzfedern: { alle: { c: [72, 58, 48], saum: [124, 100, 78], saumbreit: .14 } },
  extra: kopf(1, 0),
  wesen: { schlag: 15, gewichte: { singen: 1.6 } },
  kleider: {
    w: { farben: { ruecken: [150, 122, 90], schulter: [142, 114, 84], buerzel: [138, 122, 100], oberschwanz: [128, 110, 90], bauch: [200, 190, 174], brust: [180, 168, 150], flanke: [172, 154, 130], halsseite: [170, 156, 136], kopf: [150, 134, 112], scheitel: [134, 116, 94], stirn: [124, 108, 90], nacken: [144, 124, 98], kehle: [200, 190, 172], wange: [168, 154, 134], ohr: [152, 136, 114], zuegel: [156, 142, 122], ueberauge: false, augenstrich: [88, 66, 48], ring: [176, 160, 136] },
      schnabel: { oben: [138, 116, 94], unten: [198, 170, 128], spitze: [96, 80, 68], spitzeab: .65 }, beinfarbe: [176, 136, 112],
      schwinge: { arm: { aussen: [160, 126, 88], saum: [180, 150, 112] }, schirm: { saum: [188, 154, 112] }, grosse: { c: [68, 52, 40], aussen: [164, 130, 92], saum: [196, 168, 128], nach: i => ({}) }, mittlere: { spitze: [220, 204, 172], spitzelang: .3 }, kleine: { c: [134, 108, 80], nach: i => i % 3 == 1 ? { c: [96, 76, 58] } : {} } },
      extra(o) { /* heller Überaugenstreif erst ab dem Auge nach hinten */
        if (o.Z.kopf > .3) { const { dx, dy, auf } = o, m = .29 - .14 * auf(-.4, -1.3, dx); o.misch([210, 192, 156], auf(.13, .06, Math.abs(dy - m)) * auf(.22, -.12, dx) * auf(-1.45, -1.1, dx)); } } },
    winter: { farben: { scheitel: [128, 116, 104], nacken: [128, 88, 62], brust: [182, 174, 164], bauch: [192, 184, 174] }, schnabel: { oben: [116, 98, 84], unten: [186, 160, 124], spitze: [70, 60, 54], spitzeab: .65 }, extra: kopf(.72, .7) }
  }
};
