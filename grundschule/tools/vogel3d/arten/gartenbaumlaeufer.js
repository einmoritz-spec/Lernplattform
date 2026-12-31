/* Gartenbaumläufer: schlank, dünner abwärts gebogener Schnabel, rindenbraun mit hellen Längsflecken, weißlicher Überaugenstreif,
   weißliche Unterseite mit bräunlichen Flanken, gestufte beige Flügelbinde, langer steifer Stützschwanz, lange Hinterkralle.
   `bau` wird vom Waldbaumläufer mitbenutzt: gleiche Gestalt, andere Töne. */
/* Gestalt für den senkrechten Stamm, nach Fotos: runder Rücken, kurzer Hals, Bauch dicht an der Rinde auf kurzen Beinen, große Flügel über den Flanken,
   der lange Schwanz stützt mit der Spitze. Ein gestreckter Hals (hals über 1) gibt am Stamm einen weißen Buckel. Ansehen mit gekippter Kamera (Vogelschau) */
const zug = (P, x, y) => { let d = 9, s = 0; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))), h = Math.hypot(x - a - u * t, y - b - v * t); if (h < d) { d = h; s = i - 1 + t; } } return [d, s]; };
function bau(T) {
  T.matt = T.BI.map((x, i) => Math.round(x * .72 + T.DU[i] * .28)); // Flügelbinde, etwas gedämpft
  T.decke = T.BR.map((x, i) => Math.round(x * .5 + T.DU[i] * .5));
  const { BR, DU, HE, BI, FL, U } = T, fl = { c: DU, basis: T.matt, basislang: .5, spitze: BI, spitzelang: .05 };
  const fleck = (abstand, gross, staerke = .95) => ({ art: "tropfen", farbe: HE, staerke, abstand, gross }), strich = (abstand, staerke) => ({ art: "strich", farbe: HE, staerke, abstand });
  return {
    gestalt: { rumpf: [1.05, .74, .80], haltung: 3, kopf: .79, hals: [.45, -.2], ruecken: .9, kehle: .2, nacken: .1, scheitel: -.04, stirn: -.06, bein: .42, beindicke: .80, zehe: 1.15, kralle: 1.9 },
    schwanz: { l: 1.95, b: 1.1, winkel: -52, stufe: .80 }, fluegel: { hoch: .20, fall: 0, neig: 0, g: 1.36, l: 1.02, spitz: 0, breit: .90, innen: .20, dach: .75 },
    auge: { r: .90, iris: [40, 24, 16], ring: [86, 66, 50] }, beinfarbe: [156, 124, 102], krallen: [92, 72, 58],
    farben: { ruecken: BR, schulter: BR, buerzel: T.buerzel, oberschwanz: T.buerzel, bauch: U, brust: U, flanke: FL, steiss: T.steiss, hose: FL, halsseite: U, nacken: BR, kopf: BR, scheitel: DU, stirn: DU, kehle: T.kehle || [238, 236, 230], wange: U },
    muster: { ruecken: fleck(.23, .85, .8), schulter: fleck(.24, .85, .8), nacken: strich(.17, .7), kopf: strich(.19, .45), scheitel: strich(.15, .8), stirn: strich(.2, .3), buerzel: fleck(.27, .75, .45), oberschwanz: false, bauch: false, brust: false, flanke: false, kehle: false, wange: false, halsseite: false, hose: false, steiss: false },
    schwinge: { hand: { ...fl, nach: i => i > 6 ? { basis: null } : {} }, arm: fl, schirm: { c: DU, saum: T.matt, saumbreit: .2, spitze: BI, spitzelang: .08 }, handdecken: { c: DU, spitze: BI, spitzelang: .10 }, daumen: { c: DU }, grosse: { c: DU, spitze: T.matt, spitzelang: .20 }, mittlere: { c: DU, spitze: BI, spitzelang: .20 }, kleine: { c: T.decke, spitze: BI, spitzelang: .22 }, unter: { c: [214, 206, 190] } },
    schwanzfedern: { alle: { c: T.schwanz, aussen: T.saum, aussenstark: .7 } },
    extra(o) {
      const { dx, dy, z } = o, r = (o.zufall - .5) * .08, weg = w => { if (w > .5) o.m = { ...o.m, staerke: 0 }; };
      /* Rindenmuster: dunkle und helle Flecken auf der Oberseite */
      if (o.oben > .5 && o.x > -2.3) { o.misch(DU, .8 * o.auf(.55, .68, o.rauschen(4.2, 3))); o.misch(BI, .55 * o.auf(.66, .74, o.rauschen(5, 9))); }
      if (o.Z.kopf > .1 || o.y > 3.9) {
        /* dunkle Maske vom Zügel über die Ohrdecken, darunter weiße Kehle */
        const [dm] = zug([[.75, -.02], [.1, -.03], [-.45, -.14], [-1.05, -.22]], dx, dy), maske = o.auf(.23, .12, dm + r);
        const unter = o.auf(-.14, -.26, dy + r - .12 * Math.max(0, dx)) * o.auf(-1.2, -.85, dx + .25 * (dy + .5) + r);
        o.misch(T.kehle || [238, 236, 230], unter * (T.kehle ? .9 : 1)); o.misch(T.ohr, maske * .92); o.misch(HE, .5 * maske * o.auf(.60, .72, o.rauschen(9))); weg(Math.max(unter, maske));
        /* Überaugenstreif */
        const [d, s] = zug(T.streif, dx, dy + r * .4), br = o.auf(T.breit + .045, T.breit - .03, d) * (s < .8 ? T.vorn : 1);
        o.misch(T.weiss, br); weg(br);
      }
    },
    wesen: { lied: "fein", schwanz: .3, hang: .3, klettern: 1, faecher: .3, schlag: 19, gewichte: { singen: 1.4, picken: 2.6, putzen: 0 } }
  };
}
module.exports = {
  id: "gartenbaumlaeufer", name: "Gartenbaumläufer", laenge_cm: 12.5,
  ...bau({
    BR: [106, 88, 68], DU: [70, 57, 45], HE: [210, 200, 182], BI: [190, 165, 128], U: [198, 191, 178], FL: [162, 146, 122], buerzel: [126, 100, 74], steiss: [196, 176, 148], schwanz: [112, 90, 70], saum: [146, 120, 92], ohr: [92, 74, 60],
    kehle: [220, 214, 200], weiss: [214, 206, 188], streif: [[.72, .14], [.15, .29], [-.55, .28], [-1.25, .08]], breit: .075, vorn: .5
  }),
  schnabel: { l: 2.05, h: .74, b: .72, bogen: .85, oben: [64, 50, 42], unten: [188, 164, 140], spitze: [70, 56, 46], spitzeab: .7 },
  bau
};
