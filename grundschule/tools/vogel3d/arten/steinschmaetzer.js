/* Steinschmätzer: aufrecht auf langen Beinen, grauer Rücken, schwarze Maske, schwarze Flügel, Schwanz weiß mit schwarzem umgedrehtem T */
/* Abstand zu einem Pfad mit wechselnder Breite, Punkte [dx, dy, Halbbreite] in Kopfmaßen vom Auge */
const weg = (x, y, P) => { let d = 9; for (let i = 0; i + 1 < P.length; i++) { const [ax, ay, ar] = P[i], [bx, by, br] = P[i + 1], vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy))); d = Math.min(d, Math.hypot(x - ax - vx * t, y - ay - vy * t) - ar - (br - ar) * t); } return d; };
/* Stützstellen [x, Wert] geradlinig verbunden */
const linie = (x, P) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, u] = P[i - 1], [b, v] = P[i]; return u + (v - u) * (x - a) / (b - a); } return P[P.length - 1][1]; };
const glatt = o => { o.m = { ...o.m, staerke: 0 }; };
const M = { grau: [144, 153, 166], scheitel: [150, 158, 170], maske: [22, 21, 23], streif: [248, 247, 243], stirn: [236, 235, 230], kehle: [238, 205, 154], brust: [236, 201, 150], bauch: [245, 241, 232], w: false };
const W = { grau: [156, 138, 116], scheitel: [150, 132, 111], maske: [98, 78, 62], streif: [240, 229, 208], stirn: [190, 172, 148], kehle: [230, 180, 122], brust: [222, 164, 108], bauch: [243, 230, 208], w: true };
function kopfzeichnung(o, F) {
  const { dx, dy, x, y } = o, weich = .028;
  /* Unterseite: ockergelb an Kehle und Brust, zum Bauch hin fast weiß */
  const vorn = o.auf(-.10, .10, x - linie(y, [[2.6, -.3], [3.6, .35], [4.3, .95], [5.0, 1.45], [5.3, 2.0]]));
  if (vorn > 0 && y < 5.45) { o.misch(F.bauch, vorn); o.misch(F.brust, vorn * o.auf(1.9, 4.3, y)); o.misch(F.kehle, vorn * o.auf(4.0, 4.8, y)); }
  /* Oberseite: Grau vom Scheitel über Nacken und Halsseite bis an den Flügel */
  const oben = (1 - vorn) * o.auf(3.0, 3.5, y) * o.auf(-1.25, -.85, x);
  o.misch(F.grau, oben); o.misch(F.scheitel, oben * o.auf(.1, .4, dy));
  if (o.Z.kopf > .2 || dy > -.6) {
    const s = weg(dx, dy, [[.95, .20, .05], [.45, .29, .095], [-.1, .31, .10], [-.6, .26, .09], [-1.05, .16, .03]]);
    o.misch(F.stirn, o.auf(.45, .75, dx) * o.auf(.12, .28, dy));
    o.misch(F.streif, o.auf(weich, -weich, s));
    const d = weg(dx, dy, [[1.0, .0, .085], [.45, .01, .14], [0, -.01, .19], [-.42, -.14, .27], [-.72, -.24, .22]]);
    o.misch(F.maske, o.auf(weich, -weich, d) * (F.w ? o.auf(.6, -.2, dx) * .7 + .3 : 1));
  }
  glatt(o);
}
module.exports = {
  id: "steinschmaetzer", name: "Steinschmätzer", laenge_cm: 15.5,
  gestalt: { rumpf: [.92, .84, .86], haltung: 30, kopf: .92, hals: [.53, .42], ruecken: .5, kehle: -.35, woelbung: -.32, bein: 1.35, beindicke: .85 },
  schwanz: { l: 1.12, b: 1.0, winkel: -46 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .40, fall: -.12 },
  schnabel: { l: 1.0, h: .95, b: .95, oben: [27, 26, 27], unten: [32, 30, 31] },
  auge: { r: .95, iris: [30, 20, 14], ring: [30, 28, 28] }, beinfarbe: [28, 27, 28],
  farben: { kopf: [222, 206, 180], ruecken: [150, 154, 160], schulter: [150, 154, 160], buerzel: [246, 245, 241], oberschwanz: [246, 245, 241], brust: [238, 212, 174], bauch: [244, 239, 229], flanke: [241, 224, 198], steiss: [245, 240, 231], kehle: [239, 218, 184], kinn: [241, 226, 199], halsseite: [226, 200, 164], nacken: [150, 154, 160], scheitel: [154, 158, 164], stirn: [226, 224, 218], zuegel: [28, 27, 28], ueberauge: [244, 243, 239], augenstrich: [28, 27, 28], ohr: [30, 28, 29], wange: [232, 210, 178], bart: [240, 220, 188] },
  schwinge: { hand: { c: [42, 38, 37], saum: [86, 79, 73] }, arm: { c: [40, 37, 36], saum: [104, 94, 85] }, schirm: { c: [40, 37, 36], saum: [126, 112, 98] }, handdecken: { c: [36, 33, 33] }, daumen: { c: [32, 30, 30] }, grosse: { c: [38, 35, 35], saum: [104, 94, 85] }, mittlere: { c: [35, 32, 32] }, kleine: { c: [36, 34, 34] }, unter: { c: [150, 146, 142] } },
  schwanzfedern: { alle: { c: [246, 245, 241], spitze: [30, 28, 29] }, innen: { c: [30, 28, 29], basis: [246, 245, 241] }, aussen: { c: [246, 245, 241], spitze: [30, 28, 29] } },
  extra(o) { kopfzeichnung(o, M); },
  wesen: { schwanz: 0.5, gang: "laufen", schlag: 12, wippen: .9, gewichte: { knicksen: 3.5, singen: 1.2, picken: 2.4 } },
  kleider: { w: { extra(o) { kopfzeichnung(o, W); }, farben: { ruecken: [160, 142, 120], schulter: [160, 142, 120], nacken: [160, 143, 122], scheitel: [156, 139, 118], stirn: [178, 160, 137], zuegel: [120, 102, 85], augenstrich: [112, 94, 77], ohr: [142, 118, 94], wange: [220, 194, 160], ueberauge: [238, 226, 206], brust: [232, 202, 162] }, schwinge: { hand: { c: [78, 67, 57], saum: [140, 122, 101] }, arm: { c: [82, 70, 60], saum: [156, 136, 112] }, schirm: { c: [84, 72, 61], saum: [176, 154, 127] }, handdecken: { c: [76, 65, 56] }, daumen: { c: [70, 60, 52] }, grosse: { c: [84, 72, 61], saum: [170, 148, 121] }, mittlere: { c: [92, 79, 67], saum: [168, 146, 120] }, kleine: { c: [116, 101, 85] } } } },
};
