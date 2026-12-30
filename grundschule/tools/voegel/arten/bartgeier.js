/* Bartgeier. 110 cm, Spannweite 265 cm. Umriss nach Profilfotos abgemessen: Rücken in einem Zug bis zur Spitze des langen Keilschwanzes,
   weite Federhosen bis auf die Zehen, schwarze Maske mit Borstenbart, rot umrandetes Auge. Rahmfarben bis rostorange (Eisenocker aus Schlammbädern) */
{
  const HELL = "#e6dccb", RAHM = "#dcc09a", ROST = "#c4854f", SCHWARZ = "#17171b", RUECKEN = "#25262b", SCHAFT = "#cfc8ba";
  /* Zeichnung des Kopfs in Kopfhalbmessern: Maske vom Auge zum Schnabel, vorn an der Stirn schmaler, dünner Strich nach oben hinten, Strich an der Wange */
  const MASKE = [[-.10, .10], [-.12, .36], [.02, .50], [.34, .52], [.72, .42], [1.15, .26], [1.75, .12], [1.75, -.62], [1.22, -.52], [.86, -.24], [.44, -.10], [.16, -.08]];
  const kopffarbe = (kx, ky, w) => {
    const maske = Math.max(flaeche(MASKE, kx, ky, .05), linie([[.0, .42], [-.16, .62], [-.30, .84]], kx, ky, .075, .5), .8 * linie([[-.98, -.30], [-.62, -.20], [-.30, -.26]], kx, ky, .06, .7));
    /* unter dem Auge kurze, grau gestrichelte Federn, weiter hinten und unten in Rahm und Rost übergehend */
    const wange = oval(.42, -.42, .82, .40, kx, ky, .5), rost = weich(-.35, -1.15, ky + kx * .10) * .8 + weich(-.7, -1.7, kx) * .30;
    return M(M(M(M(M(HELL, "#f1eade", w), M(RAHM, ROST, w * .7 + .2), klemm(rost)), w > .55 ? "#6d6a6c" : "#c9c4be", wange * .75), SCHWARZ, maske), "#cf2f1a", 1 - weich(.26, .30, Math.hypot(kx - .22, ky - .16)));
  };
  /* Borstenbart: hängt vom Kinn schräg nach vorn herab. Darüber legen sich Borsten nach vorn über Nasenloch und Schnabelwurzel */
  const bart = v => {
    const k = v.kopf, r = k.r, g = wuerfel(23), b = KN - .001;
    const borste = (o, d, l, br, hang, z) => { d = V.norm(d); const n = V.norm([.12, .1, z]); v.feder(l, br, 7, 2, (t, x) => { const p = V.add(o, V.add(V.mul(d, l * t), [0, -hang * l * t * t, 0])), q = V.norm(V.cross(n, d)); return { p: V.add(p, V.mul(q, x * br * (1 - .45 * t))), n: V.norm(V.add(n, V.mul(q, x * .5))) }; }, t => F(t < .4 ? "#141416" : "#1f1f23"), { saat: g(), glanz: .4 }, b, 2); };
    for (const z of [1, -1]) {
      for (let i = 0; i < 46; i++) { const f = i / 45, s = g(); borste([k.x + r * (.92 + .42 * f), k.y - r * (.58 - .06 * f), z * r * (.02 + .20 * s)], [.30 + .25 * f + (g() - .5) * .3, -1, z * (g() - .35) * .30], r * (.55 + .50 * Math.sin(Math.PI * (.25 + .6 * f)) + .22 * g()), r * .030, .10, z * .8); }
      for (let i = 0; i < 30; i++) { const f = i / 29, y = .22 - .62 * f; borste([k.x + r * 1.10, k.y + r * y, z * r * (.10 + .22 * Math.sin(Math.PI * Math.min(1, .15 + f)))], [1, -.34 - .22 * f + (g() - .5) * .12, z * .02], r * (.42 + .18 * g()), r * .038, .12, z); }
    }
  };
  art("bartgeier", {
    name: "Bartgeier", latein: "Gypaetus barbatus", laenge: 110, groesse: 112, kreist: true, haken: true, steil: true,
    kette: [[-30, 14.6, 3.4, 1.1], [-19.8, 19.6, 7.4, 1.06], [-8, 26.2, 11.4, 1.04], [.6, 34.2, 11.5, 1.02], [5.2, 43.6, 8.8, 1], [7.0, 51.8, 6.5, .96], [10.0, 57.4, 4.9, .92]],
    halsAb: 3.4, kopfAb: 5.3,
    plus: [[13.6, 56.5, 0, 3.6, 2.75, 2.3, 2.2]],
    schnabel: { ort: [1.16, -.10], winkel: -9, laenge: 6.6, unter: .84, form: [[0, 1.45, -1.35, 1.35, -.55], [.3, 1.35, -1.30, 1.15, -.62], [.52, 1.6, -1.55, 1.0, -.72], [.72, 1.3, -1.4, .76, -1.05], [.88, .1, -1.9, .44, -1.9], [1, -1.75, -2.6, .1, -2.6]], nase: false, farbe: t => t < .82 ? M("#6c7076", "#8d8f92", weich(.2, .7, t)) : M("#8d8f92", "#5d5a58", weich(.82, 1, t)) },
    auge: { ort: [.22, .16], r: .215, farbe: "#ecd9a0", ring: "#e23a20", pupille: .30, vor: -.12 },
    bein: { ort: [-5, 20, 4.6], lauf: 2.0, dicke: 1.75, zehe: 7.4, farbe: "#7d858c", hose: 7.8, hoseFarbe: q => ({ c: M("#cf9a62", "#e2cda9", q), l: 1.15 }), hoseFeder: 7.5, fuss: [-1.5, 0], neig: 12 },
    feder: { kopf: 1.7, rumpf: 4.6 },
    farbe(p) {
      const { v, w, s, r } = p;
      return Vogel.fein(this, p, q => {
        const { kx, ky } = q; if (q.s > .80) { const nah = q.kx > -.9 && q.ky > -.8; return { c: kopffarbe(kx, ky, w), l: nah ? .8 : 1.35, b: .28, heb: nah ? .04 : .16 }; }
        /* lange, lanzettförmige Halsfedern */
        const oben = v - .30 + (r - .5) * .3, grenze = weich(.60, .68, s + (w - .5) * .06);
        if (oben > 0 && grenze < .5) return { c: M(RUECKEN, "#33343a", w), muster: [SCHAFT, 1, .07], saum: ["#3e3f46", .10], b: .34, glanz: .3 };
        if (s > .52) return { c: M(M(RAHM, "#e6cfa9", w), ROST, klemm(weich(.52, .62, s) * (1 - weich(.72, .84, s)) * .35 + .45 - v * .35 + (r - .5) * .5)), b: .30, l: 1.25, heb: .14 };
        /* einzelne schwarze Tupfen quer über die obere Brust */
        if (s > .47 && s < .52 && r > .90 && w > .5) return { c: t => t > .7 ? "#5a4438" : "#d9ab77", b: .34 };
        return { c: M(M(ROST, RAHM, w * .6 + .25), "#e2cda6", weich(.56, .10, s + (w - .5) * .1) * .7), b: .38, l: 1.1 };
      }, .8);
    },
    schwinge(g, i, n, seite) {
      const schaft = (c, b = .05) => ({ c, muster: ["#b9b3a8", 1, b] });
      if (seite === "u") switch (g) {
        case "HS": return { c: t => M(M("#8f857c", "#837a73", i / n), "#2c2928", weich(i < 6 ? .55 : .72, i < 6 ? .92 : 1.02, t)), muster: ["#b9aa9a", 1, .06] };
        case "AS": return { c: t => M("#837a73", "#4c4643", weich(.6, .98, t)), muster: ["#b9aa9a", 1, .06] };
        case "ST": return { c: t => M("#6e6661", "#3b3737", weich(.5, 1, t)), muster: ["#a79a8c", 1, .05] };
        case "UG": return { c: "#3f3a39", muster: ["#a89a88", 1, .08] };
        default: return { c: M("#241f1f", "#332c2a", i % 3 / 3), muster: ["#cdb793", 1, .10] };
      }
      switch (g) {
        case "HS": return schaft(M("#212225", "#47484b", i / n));
        case "HD": return schaft("#2a2b2e", .06);
        case "AS": return schaft("#4a4b4e");
        case "TF": return schaft("#424346", .05);
        case "ST": return schaft(M("#404144", "#2f3033", i / n));
        case "GD": return { c: "#3a3b3e", saum: ["#525356", .08], muster: [SCHAFT, 1, .07] };
        case "SF": return { c: M("#333437", "#45464a", i % 4 / 4), saum: ["#595a5e", .10], muster: [SCHAFT, 1, .06] };
        default: return { c: M("#1c1d21", "#28292e", i % 4 / 4), muster: ["#cdc6b9", 1, .075] };
      }
    },
    fluegel: { schulter: [8.6, 37.6], spitze: [-59, 7], aussen: 5, hoehe: 22, bogen: .035, schulterfedern: 1.15, schirm: .62, ende: .24 },
    offen: { ort: [9, 41, 7.8], arm: 54, hand: 25, hs: [45, 51.5, 53.5, 52, 48, 43.5, 40, 38, 37, 36.5], breite: 4.6, tiefe: 37.5, nAS: 20, winkel: [17, 84, .95], finger: 6, innen: .90 },
    schwanz: { ort: [-28, 14.9], dach: .35, n: 12, laengen: [50, 48.5, 45, 40.5, 35.5, 30], breite: 8.4, ruhe: 4, winkel: 17 },
    gleiten: { arm: 2, hand: -2, pfeil: -4, pfeilHand: 9, biegung: .08 },
    schlag: { amp: 26, hub: 5, falte: 22, pfeil: 5 },
    zusatz: bart, bilder: nachHinten(9),
    haltungen: { ruhe: { greift: false }, flug: { kette: [[-31, 38.4], [-21, 38.8, 6.8], [-9, 39.4, 10.4], [3, 40.2, 10.6], [13.5, 41.4, 8.6], [21.5, 42.8, 6.6], [27.5, 43.8]], schwanz: 12, beine: false, faecher: 34 } },
  });
}
