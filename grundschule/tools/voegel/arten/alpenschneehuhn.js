/* braucht: rebhuhn */
/* Alpenschneehuhn. 35 cm, Spannweite 57 cm. Rundliches Raufußhuhn der Geröllfelder über der Baumgrenze: Beine und Zehen weiß befiedert, Flügel das ganze Jahr weiß, Schwanz schwarz.
   Sommer: Hahn graubraun und fein gewellt, Henne gelbbraun und schwarzbraun gebändert. Winter ganz weiß, nur der Hahn trägt einen schwarzen Zügel. Herbst grau gewellt mit viel Weiß */
{
  const WEISS = ["#f1efe9", "#fbfaf6"], weiss = extra => ({ c: M(WEISS[0], WEISS[1], .6), ...extra });
  /* Kopfzeichnungen: Zügel vom Schnabelgrund durchs Auge, roter Wulst darüber */
  const zuegel = strich([[1.04, .04], [.74, .11], [.44, .18], [.10, .17]], .115), rose = p => p.kz > .2 && oval(.38, .52, .40, .16, p.kx, p.ky, .15) > .5, schmal = p => p.kz > .2 && oval(.38, .52, .27, .10, p.kx, p.ky, .15) > .5;
  const bauch = p => p.x < -3.5 ? p.v < -.18 + .3 * p.r : p.y < 7.2 + 1.2 * p.r;
  /* Der angelegte Flügel ist fast ganz von braunen Schulterfedern bedeckt, unten schaut die weiße Schwinge als Kante hervor. Offen ist er weiß */
  const schwinge = (decke, muster, saumfarbe, schwanz, flecken) => schwingen({
    HS: weiss({ saum: ["#dcd8cf", .06] }), AS: weiss({ saum: ["#dcd8cf", .06] }), HD: weiss(), /* offener Flügel (andere Anzahl der Decken) ganz weiß, sonst liegen dort braune Klötze */ GD: (i, n) => n === 9 && i > 6 && decke ? { c: decke[0], muster, saum: saumfarbe } : weiss(), MD: (i, n) => n === 9 && i > 4 && decke ? { c: decke[1], muster, saum: saumfarbe } : weiss(),
    KD: (i, n) => n === 32 && i % 8 > 4 && decke && !(flecken && i * 5 % 7 < 3) ? { c: decke[0], muster, saum: saumfarbe } : weiss(), x: decke ? i => flecken && i * 7 % 5 < 2 ? weiss() : ({ c: decke[1], muster, saum: saumfarbe }) : weiss({ saum: ["#e2dfd7", .06] }),
    ST: (i) => i < 1 && schwanz ? schwanz : { c: t => t > .95 ? "#e8e4db" : "#17161a" },
  }, { HS: "#efede7", AS: "#efede7", x: "#f6f4ef", ST: "#19181b" });
  const grau = ["#7a7067", "#8c8176"], wellen = ["#564d46", 7, 10], fein = ["#5b524a", 7, 16];
  const form = {
    name: "Alpenschneehuhn", latein: "Lagopus muta helvetica", laenge: 35, groesse: 58,
    kette: [[-13, 6.6, .6, 1.5], [-7.4, 8.15, 2.55, 1.1], [-2.3, 9.4, 4.7, 1.06], [2.2, 10.8, 5.0, 1.05], [5.1, 13.7, 3.5, 1.02], [6.5, 16.3, 2.3, .98], [7.0, 18.1, 1.75, .96], [7.9, 19.3, 1.75, .92]],
    plus: [[8.7, 19.0, 0, 1.15, 1.05, .95, .8]],
    schnabel: { laenge: 1.08, winkel: -18, farbe: t => M("#3b3734", "#1d1b1b", t) }, auge: { farbe: "#4a2d1c", ring: "#6b5d50", pupille: .55, r: .185 },
    bein: { ort: [-.3, 6.2, 1.9], lauf: 1.5, dicke: .42, zehe: 2.5, hose: 1.75, hoseFeder: 1.5, hoseFarbe: "#f3f1ea", farbe: "#e6e2d8", kralle: "#2b2623", neig: 8 },
    feder: { kopf: .42, rumpf: 1.15 },
    fluegel: { schulter: [5.0, 13.1], spitze: [-9.4, 7], hoehe: 6.8, schulterfedern: 1.6, flanke: .3 },
    /* Schlagwirbel: kurzer, breiter Flügel, Spannweite 57 cm */
    offen: { ort: [2.6, 12.6, 2.8], arm: 8.6, hand: 4.9, hs: [9.6, 11.5, 12.2, 12.1, 11.6, 11, 10.4, 9.8, 9.3, 9, 8.7], tiefe: 9, breite: 1.25 },
    schwanz: { ort: [-10.2, 7.35], n: 16, laengen: [8.8, 8.8, 8.7, 8.5, 8.2, 7.8, 7.2], breite: 1.9, winkel: 14, ruhe: 5 },
    haltungen: {
      picken: { kette: [[-12, 14.4], [-7, 13], [-2, 11.6], [2.2, 10.4, 4.9], [5.7, 8.6, 3.5], [8.2, 6.6, 2.4], [9.7, 4.9, 1.8], [10.7, 3.5]], kopf: -70, schwanz: 4 },
      flug: { kette: [[-13, 13.6], [-7.4, 13.4, 2.7], [-2.2, 13.4, 4.5], [2.2, 13.6, 4.7], [5.9, 14.3, 3.4], [8.6, 15.2, 2.3], [10.2, 15.9, 1.75], [11.6, 16.5]], kopf: -8, beine: false, faecher: 26, schwanz: -12 },
    },
    bilder(l) { const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe; return [...l, { id: "x0", haltung: { ...R, bein: [{ x: 1.8 }, { x: -1.9 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -.8 }, { x: 1.3, y: 1.4 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }]; },
  };
  art("alpenschneehuhn", nach(ARTEN.rebhuhn, 1.14, { ...form,
    farbe: zonen([
      [p => p.s > .80 && rose(p), "#c9281d", "#e23c28", { l: .5, b: .6 }],
      [p => p.s > .80 && zuegel(p), "#1c1817", "#272120"],
      [p => p.s > .80 && p.ky < -.15 && p.kx > -.1, "#3a332e", "#e2dccf", p => ({ c: p.w > .45 ? M("#d8d1c3", "#ece7db", p.w) : M("#2c2522", "#463c35", p.w * 2) })],
      [p => p.s > .60 && p.v < .75, "#3a322d", "#544a42", p => ({ muster: [p.w > .3 ? "#cbbfab" : "#8d7f6e", 4, .15], saum: p.w > .55 ? ["#cfc6b5", .1] : undefined })],
      [p => p.s > .60, "#5f554c", "#776b60", { muster: ["#322b27", 2, 2.4], saum: ["#b3a793", .1] }],
      [bauch, ...WEISS],
      [p => p.v < .15 && p.x > 1.2 && p.w > .93, ...WEISS],
      [p => p.v < .2 && p.x > .5, "#564b43", "#6e6258", { muster: ["#302925", 2, 2.6], saum: ["#a99d8d", .09] }],
      [p => p.w > .985, ...WEISS],
      [immer, ...grau, { muster: wellen, saum: ["#a59b8d", .06] }]], .58),
    schwinge: schwinge(grau, fein, ["#a69c8e", .07], { c: "#6d645b", muster: ["#48413b", 7, 16] }),
  }));
  const H = ARTEN.alpenschneehuhn, gelb = ["#a8834f", "#bd9860"], binden = ["#241b16", 2, 2.4], ohneRose = { ...H.auge, ring: "#8f7c62" };
  /* Henne: jede Feder gelbbraun mit schwarzbraunen Binden und hellem Rand, oben dunkler als unten */
  art("alpenschneehuhn-w", { ...H, name: "Alpenschneehuhn, Weibchen", laenge: 34, auge: ohneRose,
    farbe: zonen([
      [p => p.s > .80 && schmal(p), "#b5452f", "#c4553c", { l: .5, b: .7 }],
      [p => p.s > .80 && p.ky > .55 + .3 * p.r, "#7a5f41", "#9c7d55", { muster: ["#2c211a", 2, 2] }],
      [p => p.s > .80, "#b59468", "#cbad80", { muster: ["#3f3024", 4, .15] }],
      [p => p.s > .60, "#a98a5e", "#c2a476", { muster: ["#2c211a", 2, 2] }],
      [p => p.y < 7 + .9 * p.r && p.x < 2.5, "#e6dcc6", "#f2ebdb", { muster: ["#8d7352", 2, 1.4] }],
      [p => p.v < .15, "#c3a270", "#dabd8e", { muster: ["#3a2c21", 2, 2.2], saum: ["#efe4cc", .1] }],
      [immer, "#6d5439", "#94744c", p => ({ muster: binden, saum: [p.w > .5 ? "#e4d3b0" : "#c4a46f", .13] })]], .58),
    schwinge: schwinge(["#6f563b", "#836645"], ["#32261d", 2, 5], ["#dcc79f", .14], { c: "#8f7049", muster: ["#231a15", 2, 7], saum: ["#ddcba8", .1] }),
  });
  /* Winter: rein weiß. Der schwarze Schwanz schaut unter den weißen Oberschwanzdecken nur am Rand und an der Spitze hervor */
  const schneeweiss = zug => zonen([...(zug ? [[p => p.s > .80 && schmal(p), "#b8392b", "#c94a38", { l: .5, b: .7 }], [p => p.s > .80 && zuegel(p), "#151213", "#201b1b"]] : []), [p => p.s > .8, "#f4f2ec", "#fcfbf7"], [immer, ...WEISS, { saum: ["#e3e0d8", .05] }]], .58);
  const warm = schwinge(null, null, null, weiss()), schneeschwinge = (g, ...x) => { const q = warm(g, ...x); return g === "ST" || typeof q !== "object" || typeof q.c === "function" ? q : { ...q, c: "#fffaf0", saum: ["#efeae0", .05] }; };
  art("alpenschneehuhn-winter", { ...H, name: "Alpenschneehuhn, Winterkleid", farbe: schneeweiss(true), schwinge: schneeschwinge });
  art("alpenschneehuhn-w-winter", { ...H, name: "Alpenschneehuhn, Weibchen im Winterkleid", laenge: 34, auge: { ...H.auge, ring: "#2a2422" }, farbe: schneeweiss(false), schwinge: schneeschwinge });
  /* Herbst: hellgrau und fein gewellt, dazwischen kommen überall schon weiße Federn. Größere weiße Flecken statt einzelner Punkte */
  const herbst = (kopf, oben, wellig, zug) => ({
    farbe: zonen([
      ...(zug ? [[p => p.s > .80 && schmal(p), "#b8392b", "#c94a38", { l: .5, b: .7 }], [p => p.s > .80 && zuegel(p), "#2a2523", "#38312e"]] : []),
      [p => p.s > .80 && p.ky < -.25, "#e6e3dc", "#f4f2ec", { muster: ["#8d867e", 4, .1] }],
      [p => p.s > .60, ...kopf, p => p.w > .58 ? { c: "#f1efe9" } : { muster: ["#6b655f", 2, 2.4], saum: ["#e8e5de", .16] }],
      [p => bauch(p) || p.v < -.1 + .5 * p.r, ...WEISS],
      [p => p.r + .5 * p.w > .55, ...WEISS],
      [immer, ...oben, { muster: wellig, saum: ["#dcd9d2", .1] }]], .58),
  });
  art("alpenschneehuhn-herbst", { ...H, name: "Alpenschneehuhn, Herbstkleid", ...herbst(["#918c87", "#a7a29c"], ["#8d8883", "#a39e98"], ["#5e5954", 7, 9], true), schwinge: schwinge(["#8d8883", "#a39e98"], ["#5a5550", 7, 13], ["#e2dfd8", .1], { c: "#8a8580", muster: ["#5a5550", 7, 14] }, true) });
  art("alpenschneehuhn-w-herbst", { ...H, name: "Alpenschneehuhn, Weibchen im Herbstkleid", laenge: 34, auge: ohneRose, ...herbst(["#978b7b", "#ada08e"], ["#918677", "#a89c8b"], ["#5e5348", 7, 8], false), schwinge: schwinge(["#887d6f", "#a09483"], ["#5a4f45", 7, 12], ["#e6e0d3", .1], { c: "#8f8475", muster: ["#5a4f45", 7, 14] }, true) });
}
