/* Zwergdommel. 35 cm (Hals gestreckt), Spannweite 55 cm. Kleinster Reiher Europas: Scheitel, Rücken und Schwingen schwarz, großes helles Feld im Flügel, gelber Dolchschnabel, grüngelbe Beine mit langen Zehen.
   Weibchen mit braunem, hell gesäumtem Rücken und gestricheltem Hals. Umriss in den Punkten eines Profilfotos: [x, y nach unten], Hüfte bei x 370, Boden bei y 642 */
{
const c = .0375, P = (x, y, ...r) => [(x - 370) * c, (642 - y) * c, ...r], K = (x, y, r, b) => [...P(x, y), r * c, b];
const zone = (Q, p, w = 5) => flaeche(Q, p.x / c + 370, 642 - p.y / c, w) > .5;
/* Vorderhals: helle Längsbahnen, beim Weibchen dunkler gestrichelt */
const bahn = p => -Math.cos(Math.atan2(p.z, 2.6 - p.v * .8) * 13);
const eigen = w => ({
  latein: "Ixobrychus minutus", laenge: 35, groesse: 60,
  kette: [K(196, 336, 20, 1), K(262, 333, 60, .86), K(345, 326, 106, .78), K(450, 320, 134, .74), K(550, 314, 122, .74), K(626, 296, 94, .76), K(680, 272, 72, .8), K(716, 254, 56, .82)],
  halsAb: 4.3, kopfAb: 6.4,
  plus: [[...P(748, 262), 0, 1.7, 1.15, 1.05, 1], [-.5, 9.3, 1.25, 1.15, 2.1, .95, 1]],
  schnabel: { ort: [.86, -.22], winkel: -17, laenge: 6.6, unter: .98, form: [[0, .62, -.52, .50, -.10], [.12, .54, -.49, .42, -.09], [.5, .34, -.32, .26, -.04], [.85, .14, -.15, .12, 0], [1, .01, -.03, .02, 0]], farbe: (t, h, z, ob) => ob ? M(h > .6 ? "#7c5a2a" : "#d29a3c", "#a98038", t) : M("#dba648", "#c9a045", t) },
  auge: { ort: [.26, -.10], r: .20, farbe: "#e6b033", ring: "#3a2c18", pupille: .40 },
  bein: { ort: [-.2, 10.4, 1.3], lauf: 4.6, dicke: .34, zehe: 4.6, farbe: "#8f8f48", fuss: [1.2, 0], neig: 14, flug: [-1.35, -.02] },
  feder: { kopf: .55, rumpf: 1.7 },
  farbe(p) {
    const { x, y, s, v, kx, ky, kz, w: q } = p;
    /* Heck und Bürzel kurz, sonst stehen Federn neben dem Schwanz ab */
    if (s < .09) return { c: w ? "#3a2c22" : "#1a1d22", b: .3, l: .45, heb: 0 };
    if (s > .80 && ky > .30 - Math.max(0, kx) * .06 + Math.max(0, -kx - .6) * .10 && kx < 1.35 && kx > -2.6 && kz < .86) return { c: w ? M("#2b2320", "#3a2e27", q) : M("#14171d", "#1e222a", q), b: .3, l: 1.15, glanz: .4 };
    if (s > .74) {
      if (ky < -.42 && kx > -.4) return { c: M("#efe9dc", "#e4dac6", q), b: .3, l: .8 };
      if (kx > .55 && kz < .42 && ky > -.05) return { c: w ? "#2f2621" : "#171a20", b: .28, l: .5 };
      if (kx > .62 && ky > -.26 && ky < .10) return { c: "#c8a45c", b: .26, l: .4 };
      return { c: w ? M("#b98d63", "#c79b70", q) : M("#b9a598", "#c6b2a2", q), b: .3, l: 1.1, muster: w && q > .5 ? ["#8b6240", 1, .2] : null };
    }
    if (v < -.12 && x > 2.2) { const b = bahn(p); if (w) return b > .3 ? { c: M("#b98c5c", "#a37445", q), b: .2, l: 1.7 } : { c: M("#eadcc0", "#dfcba6", q), b: .24, l: 1.7 }; return { c: b > .1 ? M("#d3b98f", "#dcc49c", q) : M("#efe6d2", "#e6d8bc", q), b: .24, l: 1.7 }; }
    if (zone([[150, 352], [215, 335], [300, 292], [430, 278], [540, 248], [606, 212], [600, 150], [400, 140], [120, 300]], p)) return w ? { c: M("#4a3526", "#5a412e", q), saum: ["#b08a5c", .16], b: .4 } : { c: M("#14171c", "#1d2128", q), b: .36, glanz: .5 };
    if (s > .5) return { c: w ? M("#bb8f62", "#ad8055", q) : M("#c0aa97", "#cbb59c", q), b: .3, l: 1.3, muster: w ? ["#8b6240", 1, .2] : null };
    return { c: w ? M("#dcc6a0", "#cfb68c", q) : M("#dcc8a4", "#e5d6b8", q), b: .32, l: 1.2, muster: w && q > .4 && x > -1 ? ["#9a744c", 1, .16] : null };
  },
  schwinge(g, i, n, seite) {
    const hell = w ? "#c39c6c" : "#dfca9f", dunkel = w ? "#2f2824" : "#15181e";
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#5d5c5e" } : g === "ST" ? { c: "#3a3a3c" } : { c: M("#e9ddc6", "#ddcba9", i % 3 / 3) };
    switch (g) {
      case "HS": case "HD": case "AS": return { c: dunkel, glanz: .4 };
      case "ST": return { c: dunkel, glanz: .5 };
      case "TF": case "SF": return w ? { c: M("#46311f", "#573f2b", i % 3 / 3), saum: ["#b99263", .16] } : { c: M("#14171c", "#1c2027", i % 3 / 3), glanz: .5 };
      case "GD": return { c: w ? M("#cdb086", "#bf9c6c", i % 3 / 3) : M("#e6e1d4", "#e6dac0", i % 3 / 3), saum: [w ? "#dcc49c" : "#efece4", .1] };
      default: return { c: w ? M("#bd9260", "#a97d4e", i % 3 / 3) : M(hell, "#e6d5b0", i % 3 / 3), saum: [w ? "#d8bb8d" : "#eadcbd", .12], muster: w && i % 2 ? ["#7d5834", 1, .14] : null };
    }
  },
  fluegel: { schulter: P(548, 282), spitze: P(160, 340), hoehe: 6.6, flanke: 0, bogen: .05, schulterfedern: 1.35, schirm: .86, ende: .16, gd: .50, dicke: .02 },
  offen: { ort: [5.2, 13.6, 2.7], arm: 10.4, hand: 5.4, hs: [11.2, 12.2, 12.2, 11.6, 10.8, 10, 9.4, 8.9, 8.6, 8.4], breite: 1.35, tiefe: 9.2, nAS: 13, winkel: [12, 84, .8] },
  schwanz: { ort: P(238, 334), n: 10, laengen: [4.6, 4.6, 4.4, 4.1, 3.7], breite: 1.5, dach: .5, ruhe: 5, winkel: 4 },
  schlag: { amp: 44, hub: 8, falte: 28 },
  /* x1 lauern, x2 zustoßen, x5 Pfahlstellung: dieselben Namen wie bei der Rohrdommel */
  bilder(l) { const H = this.haltungen, k = { gier: -20, neig: 6 }; return [...l, { id: "x1", haltung: H.lauern, blick: k }, { id: "x2", haltung: H.stoss, blick: k }, { id: "x5", haltung: H.pfahl, blick: k }]; },
  haltungen: {
    ruhe: {},
    /* Pfahlstellung: ganzer Vogel senkrecht und schmal, Schnabel zum Himmel */
    pfahl: { kette: [[-3.4, 4.2], [-2.9, 6.6, 1.9], [-1.7, 10.0, 3.0], [-.2, 14.0, 3.5], [1.0, 18.0, 2.8], [1.7, 21.8, 1.9], [2.1, 25.4, 1.6], [2.6, 28.4]], kopf: 96 },
    /* halb aufgerichtet, schaut sich um */
    hoch: { kette: [[-5.6, 8.2], [-4.0, 9.2], [-1.2, 11.2], [2.2, 13.6], [4.6, 16.4, 4.0], [5.6, 19.6, 2.8], [5.7, 22.6, 2.2], [6.7, 24.6]], kopf: 12 },
    lauern: { kette: [[-6.2, 12.4], [-4.0, 12.2], [-.9, 11.8], [3.0, 11.4], [6.6, 10.8, 4.0], [10.4, 10.4, 2.6], [13.8, 9.8, 2.1], [16.4, 9.0]], kopf: -22 },
    stoss: { kette: [[-6.0, 13.6], [-3.8, 13.0], [-.7, 12.0], [2.9, 10.8], [6.2, 9.0, 3.8], [9.2, 6.6, 2.5], [11.6, 3.6, 2.0], [13.0, .8]], kopf: -52 },
    picken: { kette: [[-6.0, 13.4], [-3.8, 12.9], [-.7, 12.0], [2.9, 11.0], [6.2, 9.6, 4.0], [9.0, 7.6, 2.8], [10.8, 5.4, 2.2], [11.8, 4.2]], kopf: -48 },
    flug: { kette: [[-6.6, 12.0, .6], [-4.2, 12.2, 1.9], [-.9, 12.4, 3.1], [3.0, 12.4, 3.8], [6.6, 12.2, 3.7], [9.4, 12.2, 3.1], [11.4, 13.0, 2.6], [13.2, 13.9]], kopf: 14, beine: "flug", faecher: 18 },
    schlaf: { gier: 160, nick: -10, beine: false, kette: [[-6.4, 11.4], [-4.0, 11.6], [-.9, 11.9], [3.0, 12.2], [5.6, 13.4], [6.0, 15.6], [5.0, 16.8], [4.4, 17.2]] },
  },
});
art("zwergdommel", { name: "Zwergdommel", ...eigen(false) });
art("zwergdommel-w", { name: "Zwergdommel, Weibchen", ...eigen(true) });
}
