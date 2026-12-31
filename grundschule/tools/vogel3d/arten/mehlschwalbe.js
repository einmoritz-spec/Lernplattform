/* Mehlschwalbe: oben blauschwarz mit matt braunschwarzen Flügeln, reinweißer Bürzel und Unterseite, weiß befiederte Füße, kurze Gabel */
const B = [34, 42, 68], W = [242, 241, 236], F = [54, 48, 46];
module.exports = {
  id: "mehlschwalbe", name: "Mehlschwalbe", laenge_cm: 14, feder: .85,
  gestalt: { ruecken: .3, kehle: .1, rumpf: [1.22, .68, .75], haltung: 6, kopf: .74, hals: [.55, .2], scheitel: -.05, stirn: -.05, bein: .5, beindicke: 1.25, nacken: 0 },
  schwanz: { l: 1.0, b: .9, winkel: -50, kerbe: .7 }, fluegel: { breit: .72, l: 1.22, spitz: .55, hoch: .4, fall: -.13, g: 1.36 },
  schnabel: { l: .5, h: .8, b: 1.8, kegel: .1, haken: .05, oben: [28, 27, 30], unten: [38, 34, 36] },
  auge: { r: .92, iris: [62, 40, 28], ring: [62, 58, 64] }, beinfarbe: [222, 196, 186], beinfedern: [244, 242, 236],
  farben: { ruecken: B, schulter: B, buerzel: B, oberschwanz: [36, 38, 50], brust: W, bauch: W, flanke: [236, 234, 228], steiss: W, hose: W, halsseite: W, nacken: B, kopf: B, scheitel: B },
  schwinge: { hand: { c: F }, arm: { c: F }, schirm: { c: F }, handdecken: { c: [46, 42, 46] }, daumen: { c: F }, grosse: { c: [48, 45, 50] }, mittlere: { c: B, schiller: .15 }, kleine: { c: B, schiller: .18 }, unter: { c: [214, 208, 200], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [184, 179, 174] } } },
  schwanzfedern: { alle: { c: [40, 38, 44] } },
  extra(o) { /* gerade Grenze unter dem Auge, breiter weißer Bürzel */
    const kopf = o.auf(4.15, 4.4, o.y) * o.auf(.2, .6, o.x), weiss = o.auf(-.15, -.21, o.dy + .03 * o.dx - .7 * Math.min(0, o.dx + .55)) * kopf * o.auf(-1.75, -1.3, o.dx);
    const buerzel = o.auf(-1.2, -1.45, o.x) * o.auf(-2.45, -2.15, o.x) * o.auf(3.0, 3.3, o.y), hals = o.auf(.35, .75, o.x) * o.auf(4.45, 4.2, o.y), w = Math.max(weiss, buerzel, hals);
    if (w > 0) { o.misch(W, w); o.schiller *= 1 - w; } },
  wesen: { lied: "schwatz", gang: "laufen", schlag: 7, flugschwanz: -.1, gleiten: .5, schwanz: .3, hang: .3, gewichte: { laufen: 0, huepfen: 0, picken: 0, putzen: 2.5, strecken: 1, singen: 2 } },
  schiller: { ueberall: .16, a: [36, 66, 130], b: [46, 50, 124], bauch: 0, brust: 0, flanke: 0, steiss: 0, hose: 0, halsseite: 0 }
};
