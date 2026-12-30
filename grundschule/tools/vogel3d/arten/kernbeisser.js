/* Kernbeißer: riesiger Kegelschnabel, großer orangebrauner Kopf, schwarzer Zügel und Kinnfleck, graues Nackenband, dunkelbrauner Rücken, weißes Schulterfeld, blauschwarze Schwingen, kurzer Schwanz mit weißer Spitze */
const KO = [178, 108, 50], GR = [166, 158, 154], UN = [190, 144, 124], RB = [80, 46, 32], SW = [28, 30, 44], W = [238, 234, 226], SZ = [24, 20, 20];
module.exports = {
  id: "kernbeisser", name: "Kernbeißer", laenge_cm: 17.5,
  gestalt: { rumpf: [1.14, .95, 1.0], haltung: 17, kopf: .98, hals: [0.16, 0.18], ruecken: 0.5, kehle: 1.1, nacken: 0.45, scheitel: -.02, stirn: .08, bein: .92, beindicke: 1.1 },
  schwanz: { l: .96, b: 1.02, winkel: -47, kerbe: .18 }, fluegel: { l: 1.11, spitz: .2, g: 1.2, hoch: 0.45, fall: -0.1 },
  schnabel: { l: 1.02, h: 2.05, b: 1.95, kegel: .95, oben: [188, 174, 158], unten: [208, 194, 176], rand: [128, 104, 96], spitze: [110, 100, 104], spitzeab: .72 },
  auge: { r: .95, iris: [146, 80, 66], ring: [60, 40, 34] }, beinfarbe: [188, 134, 120], krallen: [96, 74, 64],
  farben: { ruecken: RB, schulter: [78, 46, 32], buerzel: [164, 112, 68], oberschwanz: [174, 110, 58], bauch: [200, 164, 142], brust: UN, flanke: [176, 130, 104], steiss: W, hose: UN, halsseite: [178, 138, 116], kopf: KO, kehle: [192, 130, 80], wange: [186, 118, 58], ohr: [170, 104, 52], nacken: [106, 66, 44], scheitel: [164, 92, 42], stirn: [196, 134, 70], zuegel: KO, ueberauge: KO, ring: KO },
  schwinge: { hand: { c: SW, schiller: .45, basis: W, basislang: .34, nach: i => i > 6 ? { basis: null } : {} }, arm: { c: [32, 36, 62], schiller: .6 }, schirm: { c: [88, 56, 40], saum: [112, 74, 50], saumbreit: .2 }, handdecken: { c: SZ }, daumen: { c: SZ }, grosse: { c: [230, 222, 212], nach: i => i < 3 ? { c: [150, 108, 78] } : i > 7 ? { c: SZ } : {} }, mittlere: { c: W }, kleine: { c: [84, 52, 38] }, unter: { c: [210, 200, 190] } },
  schwanzfedern: { alle: { c: SZ, spitze: W, spitzelang: .32 }, innen: { c: [150, 98, 58], spitze: W, spitzelang: .22 }, 1: { c: [66, 46, 36] } },
  extra(o) { if (!(o.Z.kopf > .3 || (o.x > 1.6 && o.y > 4.1))) return;
    const { dx, dy } = o, a = o.auf, z = Math.abs(o.z);
    /* graues Nackenband als Ring um den Hinterkopf, darunter beginnt gleich der dunkelbraune Mantel */ const t = dx + 1.18 + .50 * dy, band = a(.11, .0, Math.abs(t) - .19) * a(-1.20, -.75, dy) * a(.50, .28, dy); o.misch(RB, a(-.10, -.26, t) * a(-.75, -.35, dy) * (o.oben > .3 ? .95 : 0)); o.misch(GR, band);
    /* schwarzer Zügel: vom Auge zum Schnabelgrund, dazu ein schmaler Rand über dem Schnabel */ const zg = a(-.14, .02, dx) * a(.20, .12, dy - .02 * dx) * a(-.18, -.10, dy + .12 * dx); const rand = a(.58, .68, dx) * a(.34, .24, dy) * a(-.30, -.18, dy);
    /* Kinnfleck: breit unter dem Schnabel, nach unten rund */ const kinn = a(.08, -.05, Math.hypot((dx - .82) / .52, (dy + .40) / .46) - 1) * a(.62, .46, z) * a(.0, -.10, dy);
    o.misch(SZ, Math.max(zg, rand, kinn)); },
  wesen: { lied: "fein", schlag: 15, gewichte: { singen: 1 } }
};
