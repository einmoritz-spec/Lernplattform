/* Wintergoldhähnchen: winzige Kugel, großer Kopf, blasses Gesicht mit hellem Augenring, gelber Scheitel (Männchen orange Mitte) zwischen schwarzen Streifen, feiner Schnabel, zwei helle Flügelbinden mit schwarzem Fleck */
const W = [236, 234, 212], S = [22, 22, 18], GELB = [246, 206, 30], ORANGE = [238, 128, 24], FAHL = [184, 176, 146], D = [46, 42, 32], KANTE = [172, 172, 58];
const kopf = mann => function (o) {
  const { dx, dy, z } = o, r = (o.zufall - .5) * .05;
  if (o.Z.kopf > .15 || o.y > 4.3) {
    /* helles Feld rund ums Auge, weißlicher Ring */
    const e = Math.hypot(dx, dy * 1.08);
    o.misch(FAHL, .65 * o.auf(.78, .44, e + r) * o.auf(.3, .5, z));
    o.misch([224, 220, 200], .85 * o.auf(.50, .38, e + r) * o.auf(.4, .55, z));
    /* schmaler dunkler Bartstreif und Zügelschatten */
    { const t = Math.max(0, Math.min(1, (.74 - dx) / .72)), b = dy - (-.16 - .34 * t); o.misch([78, 70, 52], .7 * o.auf(.075, .025, Math.abs(b) + r * .4) * o.auf(-.06, .12, dx) * o.auf(.90, .74, dx) * o.auf(.3, .5, z)); }
    /* Scheitel: schwarze Seiten, in der Mitte gelb */
    const h = dy - .06 * dx + r, lang = o.auf(-1.22, -.98, dx + r) * o.auf(.86, .68, dx);
    o.misch(S, o.auf(.28, .35, h) * lang);
    const m = o.auf(.52, .44, z + r) * o.auf(.41, .46, h) * o.auf(-1.12, -.9, dx + r) * o.auf(.66, .50, dx);
    o.misch(GELB, m);
    if (mann) o.misch(ORANGE, m * o.auf(.28, .18, z + r) * o.auf(.42, .22, dx)); else o.misch([238, 196, 8], m * .8);
  }
  /* Flanken gelblich-oliv */ o.misch([162, 156, 92], .55 * o.auf(.9, 1.3, o.z) * o.auf(3.6, 3.0, o.y) * o.auf(1.6, .6, o.x));
};
module.exports = {
  id: "wintergoldhaehnchen", name: "Wintergoldhähnchen", laenge_cm: 9, feder: .95, unruhe: 1.1,
  gestalt: { rumpf: [.91, 1.02, 1.02], haltung: 14, kopf: 1.10, hals: [-.08, -.10], nacken: .8, scheitel: -.02, stirn: .02, bein: 1.02, beindicke: .68, kehle: 1.3 },
  schwanz: { l: 1.14, b: .80, winkel: -30, kerbe: .22 }, fluegel: { hoch: .4, fall: -.12, g: 1.15, l: 1.16, spitz: .08 },
  schnabel: { l: .52, h: .66, b: .72, kegel: .15, bogen: .26, oben: [26, 26, 26], unten: [44, 40, 36] }, auge: { r: 1.16, x: -.03, iris: [22, 14, 10], ring: [52, 44, 34] }, beinfarbe: [128, 100, 72], krallen: [150, 112, 66],
  farben: { ruecken: [116, 116, 46], schulter: [122, 120, 46], buerzel: [138, 142, 54], oberschwanz: [104, 106, 50], bauch: [204, 197, 170], brust: [196, 184, 154], flanke: [176, 168, 122], steiss: [192, 188, 156], hose: [150, 140, 100], halsseite: [138, 128, 84], kopf: [142, 130, 94], nacken: [124, 120, 70], kehle: [204, 192, 164], wange: [182, 172, 142], stirn: [156, 134, 88], ring: [206, 200, 176] },
  schwinge: { hand: { c: [40, 36, 30], aussen: [166, 160, 54], aussenstark: .55 }, arm: { c: [36, 33, 26], aussen: [180, 174, 52], aussenstark: .6, basis: S, basislang: .48, spitze: W, spitzelang: .05 }, schirm: { c: [40, 36, 30], saum: [176, 170, 104], saumbreit: .14, spitze: W, spitzelang: .16 }, handdecken: { c: [50, 46, 36] }, daumen: { c: [72, 64, 66] }, grosse: { c: [40, 36, 28], spitze: W, spitzelang: .26 }, mittlere: { c: [76, 76, 36], spitze: W, spitzelang: .18 }, kleine: { c: [112, 112, 46] }, unter: { c: [208, 204, 176] } },
  schwanzfedern: { alle: { c: [74, 68, 46], aussen: [164, 164, 66], aussenstark: .8 } },
  extra: kopf(true),
  wesen: { schwanz: .3, hang: .3, schlag: 24, zittern: .3, gewichte: { knicksen: .6, singen: 1.6, picken: 2.4 } },
  kleider: { w: { extra: kopf(false) } }
};
