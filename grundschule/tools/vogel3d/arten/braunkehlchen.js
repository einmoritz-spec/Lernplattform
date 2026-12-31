/* Braunkehlchen: heller Überaugenstreif, dunkle Wange, orangebeige Kehle und Brust, gestrichelter brauner Rücken, kurzer Schwanz */
/* Abstand zu einem Pfad mit wechselnder Breite, Punkte [dx, dy, Halbbreite] in Kopfmaßen vom Auge */
const weg = (x, y, P) => { let d = 9; for (let i = 0; i + 1 < P.length; i++) { const [ax, ay, ar] = P[i], [bx, by, br] = P[i + 1], vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy))); d = Math.min(d, Math.hypot(x - ax - vx * t, y - ay - vy * t) - ar - (br - ar) * t); } return d; };
/* Stützstellen [x, Wert] geradlinig verbunden */
const linie = (x, P) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, u] = P[i - 1], [b, v] = P[i]; return u + (v - u) * (x - a) / (b - a); } return P[P.length - 1][1]; };
const glatt = o => { o.m = { ...o.m, staerke: 0 }; };
const M = { wange: [48, 36, 29], streif: [249, 246, 236], brust: [232, 152, 82], kehle: [234, 158, 88], bauch: [244, 232, 208], scheitel: [78, 59, 44], mitte: [150, 118, 84] };
const W = { wange: [124, 96, 70], streif: [240, 222, 188], brust: [230, 172, 112], kehle: [236, 190, 140], bauch: [242, 229, 204], scheitel: [112, 87, 63], mitte: [184, 152, 112] };
function zeichnung(o, F) {
  const { dx, dy, x, y } = o, weich = .03, strich = o.m.staerke;
  const vorn = o.auf(-.10, .10, x - linie(y, [[2.6, -.5], [3.6, .45], [4.3, 1.1], [4.9, 1.55], [5.3, 2.3]]));
  if (vorn > 0 && y < 5.4) { o.misch(F.bauch, vorn); o.misch(F.brust, vorn * o.auf(1.8, 3.1, y)); o.misch(F.kehle, vorn * o.auf(4.3, 4.8, y)); }
  if (vorn > .3 || o.unten > .35) glatt(o);
  if (o.unten > .35 && vorn < 1 && y < 3.6) o.misch(F.bauch, (1 - vorn) * o.auf(.35, .8, o.unten) * o.auf(.2, -.6, x));
  if (o.Z.kopf > .2 || dy > -.75) {
    const oben = o.auf(.20, .34, dy) * o.auf(-1.6, -1.2, dx);
    if (oben > .3) { o.misch(F.scheitel, oben); o.misch(F.mitte, oben * o.auf(.16, .05, o.z) * .8); }
    const wange = weg(dx, dy, [[.92, .0, .08], [.4, -.03, .18], [-.1, -.10, .29], [-.6, -.22, .30], [-1.0, -.26, .15]]);
    const u = weg(dx, dy, [[.86, -.17, .045], [.42, -.34, .085], [-.1, -.53, .095], [-.6, -.66, .085], [-.95, -.70, .03]]);
    const s = weg(dx, dy, [[.90, .19, .07], [.35, .30, .12], [-.2, .31, .11], [-.75, .24, .10], [-1.25, .12, .045]]);
    const g = Math.max(o.auf(weich, -weich, wange), o.auf(weich, -weich, u), o.auf(weich, -weich, s));
    o.misch(F.wange, o.auf(weich, -weich, wange)); o.misch(F.streif, o.auf(weich, -weich, u)); o.misch(F.streif, o.auf(weich, -weich, s));
    o.misch(F.streif, o.auf(.68, .82, dx) * o.auf(-.15, -.24, dy) * o.auf(.32, .15, o.z) * o.auf(-.55, -.35, dy) * .7);
    if (g > .3 || (dy < .2 && dx > -.9)) glatt(o);
  }
}
module.exports = {
  id: "braunkehlchen", name: "Braunkehlchen", laenge_cm: 13.5,
  gestalt: { rumpf: [.91, .85, .87], haltung: 28, kopf: .96, hals: [.49, .33], ruecken: .5, kehle: -.15, woelbung: -.26, scheitel: -.04, bein: 1.1, beindicke: .78 },
  schwanz: { l: 1.1, b: .92, winkel: -46 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .42, fall: -.12 },
  schnabel: { l: .85, h: .95, b: 1.0, oben: [28, 26, 26], unten: [34, 31, 31] },
  auge: { r: .98, iris: [30, 20, 14], ring: [44, 36, 31] }, beinfarbe: [32, 29, 29],
  farben: { kopf: [70, 54, 42], ruecken: [150, 120, 86], schulter: [148, 118, 85], buerzel: [172, 138, 98], oberschwanz: [170, 138, 100], brust: [226, 152, 92], bauch: [242, 226, 200], flanke: [232, 188, 140], steiss: [241, 222, 192], kehle: [230, 162, 104], kinn: [243, 236, 222], halsseite: [214, 156, 104], nacken: [138, 109, 78], scheitel: [98, 76, 56], stirn: [108, 85, 62], zuegel: [60, 47, 38], ueberauge: [245, 240, 228], augenstrich: [54, 42, 34], ohr: [70, 54, 42], wange: [66, 51, 40], bart: [243, 237, 224] },
  muster: { ruecken: { art: "strich", farbe: [58, 44, 34], staerke: 1 }, schulter: { art: "strich", farbe: [58, 44, 34], staerke: .9 }, scheitel: { art: "strich", farbe: [54, 42, 33], staerke: .7 }, nacken: { art: "strich", farbe: [62, 48, 37], staerke: .7 }, buerzel: { art: "tropfen", farbe: [66, 50, 38], staerke: .6 } },
  schwinge: { hand: { c: [72, 59, 48], saum: [130, 107, 80] }, arm: { c: [74, 60, 48], saum: [156, 127, 93] }, schirm: { c: [66, 53, 43], saum: [178, 145, 104] }, handdecken: { c: [66, 54, 45], basis: [240, 237, 230] }, daumen: { c: [58, 47, 39] }, grosse: { c: [70, 56, 45], saum: [170, 138, 99] }, mittlere: { c: [236, 232, 223], nach: i => (i > 3 ? { c: [78, 62, 49], saum: [170, 138, 99] } : {}) }, kleine: { c: [104, 83, 61] }, unter: { c: [214, 194, 166] } },
  schwanzfedern: { alle: { c: [66, 53, 43], basis: [242, 239, 232], saum: [190, 162, 126] }, innen: { c: [62, 50, 41], basis: [240, 236, 228] }, aussen: { c: [66, 53, 43], basis: [242, 239, 232], saum: [190, 162, 126] } },
  extra(o) { zeichnung(o, M); },
  wesen: { zucken: 1, schwanz: 0.4, gang: "huepfen", schlag: 14, wippen: .8, gewichte: { knicksen: 2.5, singen: 2, picken: 1 } },
  kleider: { w: { extra(o) { zeichnung(o, W); }, farben: { ohr: [142, 113, 82], wange: [138, 109, 79], zuegel: [150, 122, 92], augenstrich: [116, 92, 68], ueberauge: [236, 218, 186], brust: [228, 178, 128], kehle: [236, 200, 156], scheitel: [128, 101, 73], bart: [238, 220, 190] }, schwinge: { mittlere: { c: [116, 94, 70], spitze: [226, 210, 184] }, handdecken: { c: [70, 58, 48] } } } },
};
