/* Kranich, nach Fotos von Grund auf gebaut (Dezember 2026). Etwa 115 cm lang und hoch, Spannweite rund 220 cm.
   Maße aus Seitenfotos: tiefer Rumpf (26 cm mit Flügel), Hals unten dick und oben schlank, großer langer Kopf, kräftige Beine mit grau befiederten Schenkeln, darüber die lockere Schleppe. */
art("kranich", {
  name: "Kranich", latein: "Grus grus", laenge: 116, groesse: 110, nah: 12, kreist: true, schraeglage: 14,
  /* Schwanzansatz, Rumpf, Hals, Scheitel */
  kette: [[-21, 58.6, 3.4, 1.05], [-15.5, 60.4, 7.2, .98], [-7, 62.6, 10.6, .9], [2, 65, 11.8, .86], [10.5, 68.6, 10.4, .86], [16.6, 74.2, 7.5, .9], [19.6, 81.6, 5.0, .94], [20.2, 90, 3.5, .95], [19.4, 98.4, 2.75, .95], [20.2, 105.6, 2.65, .92], [23.6, 109.6, 3.05, .8]],
  halsAb: 5, kopfAb: 9.2,
  /* langer flacher Vorderkopf, Bauch läuft sanft zum Schwanz */
  plus: [[26.6, 109.0, 0, 3.3, 2.15, 1.95, 1.5], [-9, 57.5, 0, 9, 5.6, 6.4, 4]],
  schnabel: { ort: [1.82, -.20], winkel: -9, laenge: 11.6, unter: .98, form: [[0, 1.25, -1.0, .95, -.2], [.18, 1.02, -.92, .76, -.15], [.55, .68, -.62, .5, -.05], [.88, .32, -.30, .24, 0], [1, .03, -.06, .05, -.02]], farbe: (t, h, z, ob) => M(M("#6f6a5e", "#9c927c", weich(.05, .4, t)), "#8a8069", weich(.7, 1, t)) },
  auge: { ort: [.78, .16], r: .19, farbe: "#c4512a", ring: "#1c1a1a", pupille: .42 },
  bein: { ort: [-.5, 56.5, 4.4], lauf: 26, dicke: .95, zehe: 8.4, farbe: q => "#34343a", fuss: [1.5, 0], neig: 4, flug: [-1.4, .02], hose: 3.2, hoseEnde: 1.38, hoseForm: .75,
    hoseFarbe: t => t < .5 ? { c: M("#959aa3", "#7a7f87", weich(.1, .5, t)), l: .8 } : { c: M("#5b5c60", "#38393d", weich(.5, .68, t)), l: .45 } },
  feder: { kopf: .8, rumpf: 4.0 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p, kurz = { b: .34, l: .72, heb: .02 };
    const schwarz = { c: M("#1c1d20", "#292a2e", w), ...kurz }, weiss = { c: M("#eeece6", "#dedcd6", w), ...kurz };
    /* unterster Rand der befiederten Schenkel, liegt schon am nackten Bein */
    if (y < 46) return { c: M("#8d9095", "#38393d", weich(44, 40, y)), l: .4, b: .4, heb: 0 };
    /* Kopf: schwarz, weißes Band vom Auge über die Wange in den Nacken, rote Haut auf dem Scheitel */
    if (s > .905) {
      if (ky > .60 && kx > -.95 && kx < .45) return { c: M("#b5322a", "#97271f", w), l: .45, b: .4, heb: 0 };
      const mitte = -.02 - .20 * weich(.3, -1.2, kx), halb = .16 + .42 * weich(.75, -.5, kx);
      if (kx < .62 && Math.abs(ky - mitte) < halb) return weiss;
      if (kx < -.35 && ky < mitte && v > .05) return weiss;
      return schwarz;
    }
    /* Hals: vorn und an den Seiten schwarz, hinten weiß, oben breit und nach unten schmaler; unten läuft beides ins Grau */
    if (s > .50) {
      const grau = M("#979ca5", "#8b919a", w), kante = misch(.42, .02, weich(.70, .92, s)) + (w - .5) * .10, vorn = weich(kante + .05, kante - .05, v), ende = weich(.655, .705, s + (w - .5) * .045 - .02 * v), hell = weich(.60, .78, s) * (.55 + .45 * weich(-.2, .5, v));
      return { c: M(M(grau, M("#eceae5", "#dddbd5", w), hell), M("#1d1e21", "#2b2c30", w), vorn * ende), b: .32, l: s > .62 ? .75 : misch(1, .5, weich(-.3, .3, v)), heb: .03 * weich(.4, -.2, v) };
    }
    /* Rumpf hellgrau, unten eine Spur heller, am Bürzel dunkler */
    const ruecken = weich(.1, .8, v), b = M(M("#8e949e", "#9ca1aa", weich(.2, -.7, v)), "#828892", ruecken * .7);
    return { c: M(b, "#a5abb4", (w - .5) * .4 + .1), saum: ["#a9aeb7", .06], b: .40, l: 1, ...(x < -12 && v > -.3 ? { heb: 0, l: .7 } : {}), /* Nacken und Vorderrücken kurz, sonst stehen sie beim Fressen als Kamm ab */ ...(s > .34 && v > -.3 ? { heb: 0, l: misch(1, .5, weich(.34, .46, s) * weich(-.3, .3, v)) } : {}) };
  },
  schwinge(g, i, n, seite) {
    const streu = (i * 7 % 5) / 5;
    /* Unterseite: Decken grau, Schwingen dunkelgrau, Handschwingen fast schwarz */
    if (seite === "u") return g === "HS" ? { c: t => M(M("#3a3b3f", "#5c5e62", Math.sqrt(i / n)), M("#1e1f22", "#424449", Math.sqrt(i / n)), weich(.2, .6, t)) } : g === "AS" ? { c: t => M("#55575b", "#393b3f", weich(.35, .95, t)), saum: ["#2a2b2f", .05] } : g === "ST" ? { c: "#54575b" } : g === "UG" ? { c: M("#8f9294", "#85888b", streu), saum: ["#6d7073", .10] } : { c: M("#a9abac", "#9b9ea0", streu), saum: ["#b7b9b9", .08] };
    switch (g) {
      case "HS": return { c: M("#1f2024", "#292b2f", i / n), glanz: .3 };
      case "AS": return { c: M("#292b2f", M("#3b3d42", "#34363b", streu), weich(0, 7, i)), saum: ["#55585d", .05] };
      case "HD": return { c: t => M("#686b70", "#3e4045", weich(.4, 1, t)), saum: ["#7d8084", .06] };
      case "TF": return { c: (t, q) => M(M("#8f9295", "#7d8084", streu), "#26272b", weich(.45, .85, t + Math.abs(q) * .10)), saum: ["#5a5d62", .06] };
      case "ST": return { c: t => M("#6a6d71", "#26282c", weich(.35, .8, t)) };
      case "GD": return { c: t => M(M("#8f9399", "#9da0a5", streu), "#a9acb0", weich(.55, 1, t)), saum: ["#b9bcbf", .08] };
      case "SF": return { c: t => M(M("#83878d", "#92969b", streu), "#9b9fa3", weich(.5, 1, t)), saum: ["#aeb1b4", .10] };
      default: return { c: t => M(M("#8b8f95", "#999da2", streu), "#a4a7ab", weich(.5, 1, t)), saum: ["#b4b7ba", .10] };
    }
  },
  fluegel: { schulter: [14.5, 71.5], spitze: [-27, 50.5], hoehe: 20, flanke: 0, bogen: .06, schulterfedern: 1, schirm: .98, ende: .46, dicke: .024, gd: .12 },
  offen: { ort: [14, 67, 6.4], arm: 45, hand: 21, hs: [35, 42, 45, 45.5, 44, 41, 39, 37.5, 36.5, 36, 36], breite: 4.5, tiefe: 37, nAS: 20, winkel: [14, 86, .85], finger: 6, knick: [.10, 9], decke: .52, unterdecke: .5 },
  schwanz: { ort: [-20, 59], n: 12, laengen: [18, 18, 17.6, 17, 16], breite: 5, dach: .6, ruhe: 9, winkel: 38 },
  gleiten: { arm: 7, hand: 1, pfeil: -3, pfeilHand: 6, biegung: .09 },
  schlag: { amp: 34, hub: 9, falte: 24 },
  haltungen: {
    ruhe: {},
    /* Fressen: Rumpf waagerecht, Hals in weitem Bogen zum Boden */
    picken: { kette: [[-23, 62.5], [-17, 63.2], [-8, 64], [2, 63.8], [11.8, 61.6, 10], [19.6, 56.4, 7], [25.4, 48.4, 5], [29, 39], [31, 29.4], [33, 20.4], [36, 14.4]], kopf: -62 },
    /* Flug: Hals und Beine in einer Linie gestreckt, Kopf eine Spur tiefer als der Rücken */
    flug: { kette: [[-24, 63.6], [-18.4, 63.9], [-9.4, 64.4], [0, 65], [9.4, 65.4], [18.4, 65], [27, 64], [35.6, 63], [44, 62.4], [51.4, 62.4], [56.6, 63]], kopf: -6, beine: "flug", faecher: 26 },
  },
  /* Schleppe: verlängerte innere Armschwingen, locker und zerschlissen, fallen in weichem Bogen über den Schwanz. Außen lang und schwarz, darüber kürzere graue mit dunkler Spitze.
     Im Flug (anflug 1) liegt sie eng am Rumpf und verschwindet unter dem Flügel */
  zusatz(v, h) {
    if (h.fluegel) return; const g = wuerfel(21), an = h.anflug || 0, N = 46;
    for (let i = 0; i < N; i++) for (const s of [1, -1]) {
      const lage = i / (N - 1), f = g(), aussen = 1 - lage, l = misch(33, 17, lage) * (.82 + g() * .36), x0 = misch(-13, -5, lage) + g() * 3 - 3 * f, y0 = misch(misch(56, 60, lage), misch(67, 71.5, lage), f) + g();
      const start = misch(212, 184, f) + (g() - .5) * 16, fall = misch(46, 92, f) * (.8 + g() * .45), kringel = g() < .3 ? 30 : 0, n = 12, P = []; let x = x0, y = y0;
      for (let j = 0; j <= n; j++) { const t = j / n, a = misch(start + fall * Math.pow(t, .75) + kringel * t * t * t, 184, an) * G; P.push([x, y, a]); x += Math.cos(a) * l / n; y += Math.sin(a) * l / n; }
      const z0 = misch(1, .25, f * f) * v.seite(x0, y0) + .6 + lage * 1.8, aus = (g() - .35) * .16, kurz = 1 - .80 * an, br = misch(1.15, .85, lage) + g() * .5, bu = Math.min(KN * .4, v.nah(x0, y0, 0)), hell = g(), sp = misch(.10, .40, lage), welle = (g() - .5) * 1.4;
      v.feder(l, br, n, 2, (t, q) => { const [X0, Y0, a] = P[Math.round(t * n)], X = x0 + (X0 - x0) * kurz, Y = y0 + (Y0 - y0) * kurz, b = br * q * (1 - .4 * an); return { p: [X - Math.sin(a) * b, Y + Math.cos(a) * b, s * misch(z0 + aus * l * t + welle * Math.sin(t * 5) + (1 - q * q) * .3, z0 * .55, an)], n: V.norm([-Math.sin(a) * q * .5, .25 + Math.cos(a) * q * .5, s]) }; },
        t => M(M(M("#7b7f85", "#8d9196", hell), "#5f6267", aussen * .7), M("#1f2024", "#33353a", hell * .7), weich(sp, sp + .34, t)), { saat: g(), saum: ["#5d6065", .06] }, bu, 3);
    }
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l.map(q => q.id === "s6" ? { ...q, haltung: { ...R, gier: -126, nick: -28 } } : q),
      { id: "x0", haltung: { ...R, bein: [{ x: 9 }, { x: -10 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -4 }, { x: 6, y: 9 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }];
  },
});
