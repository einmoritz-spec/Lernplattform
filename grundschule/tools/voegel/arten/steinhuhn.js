/* braucht: alpenschneehuhn */
/* Steinhuhn. 35 cm, Spannweite 50 cm. Feldhuhn sonniger Felshänge: weiße Kehle, scharf schwarz gerahmt vom Schnabelgrund durchs Auge bis auf die Brust, roter Schnabel, Augenring und Beine,
   Rücken und Brust blaugrau, Flanken senkrecht schwarz, weiß und rotbraun gebändert, Bauch rostgelb, äußere Schwanzfedern rostrot. Beide Geschlechter gleich */
{
  /* schwarzer Rahmen, vom Schnabel über das Auge die Halsseite hinab und vorn auf der Brust geschlossen (in Kopfhalbmessern) */
  const rahmen = [[1.04, .20], [.76, .24], [.44, .20], [.08, .14], [-.24, -.10], [-.42, -.55], [-.38, -1.15], [-.12, -1.75], [.30, -2.15], [.75, -2.3], [1.4, -2.35]];
  const breit = p => p.ky > -.05 ? .17 : .21, kehle = [...rahmen, [1.9, -1], [1.5, .2]];
  /* Flankenbinden laufen über alle Federn durch: weiß, schwarz, schmal rotbraun, unten leicht nach hinten geneigt */
  const flanke = (x, y, dicht) => { const u = (x * .92 - (y - 9) * .2) * dicht, f = u - Math.floor(u); return f < .44 ? "#efe6d2" : f < .74 ? "#1d1817" : f < .90 ? "#8a4527" : "#c9b79a"; };
  const aufFlanke = p => p.s < .66 && p.x > -5.6 && p.x < 4.3 - .16 * (p.y - 9) ** 2 * (p.y > 9 ? .35 : .5) && p.y > 6 + .10 * (p.x + 1) ** 2 && p.v < .52 && p.kz > .9;
  const zeichnung = zonen([
    [p => p.s > .64 && p.kz >= 0 && linie(rahmen, p.kx, p.ky, breit(p)) > .5, "#17140f", "#201c18"],
    [p => p.s > .64 && p.kx > .96 && p.ky > -.42 && p.ky < -.14, "#17140f", "#201c18"],
    [p => p.s > .62 && flaeche(kehle, p.kx, p.ky, .03) > .5, "#f0ebdf", "#f8f4ea"],
    [p => p.s > .80 && linie([[.95, .50], [.55, .56], [.10, .46], [-.30, .22]], p.kx, p.ky, .11) > .5, "#d6d4d0", "#e2e0db"],
    [p => p.s > .72, "#8b8e94", "#9c9ea2"],
    [aufFlanke, "#efe6d2"],
    [p => p.v > .42 && p.x > 1.5, "#8f8580", "#a0958e"],
    [p => p.v > .34, "#888a8e", "#999a9c"],
    [p => p.y < 7.2 + .8 * p.r && p.x > -4.5 && p.x < 3.4, "#d3a86c", "#dfb981"],
    [p => p.x <= -4.5 && p.v < -.25, "#c08a55", "#cd9b66"],
    [p => p.x > -1, "#8e949c", "#9ea3a9"],
    [immer, "#a09c96", "#aeaaa2"]], .58);
  const grau = ["#8b8783", "#9b9791"], sand = ["#9d9084", .08];
  art("steinhuhn", abart(ARTEN.alpenschneehuhn, {
    name: "Steinhuhn", latein: "Alectoris graeca saxatilis", laenge: 35, groesse: 58,
    kette: [[-12.4, 7.2, .6, 1.5], [-7.2, 8.6, 2.45, 1.1], [-2.3, 9.8, 4.4, 1.05], [2.0, 11.2, 4.75, 1.04], [4.9, 14.0, 3.2, 1.02], [6.2, 16.7, 2.05, .98], [6.7, 18.7, 1.66, .96], [7.6, 20.1, 1.75, .92]],
    plus: [[8.4, 19.8, 0, 1.15, 1.05, .95, .8]],
    schnabel: { laenge: 1.42, winkel: -16, farbe: t => M("#c92c1f", "#d9412c", t) }, auge: { farbe: "#6a3520", ring: "#d23a27", pupille: .5, r: .20 },
    bein: { ort: [-.4, 7.4, 1.6], lauf: 3.9, dicke: .34, zehe: 2.9, hose: 1.35, hoseFeder: 1.3, hoseFarbe: "#c9a06a", farbe: "#c4402e", kralle: "#4a2f28", neig: 16 },
    fluegel: { schulter: [3.7, 13.4], spitze: [-9.2, 8.0], hoehe: 5.0, schulterfedern: 1.2, flanke: .16 },
    offen: { ort: [2.4, 12.8, 2.7], arm: 7.7, hand: 4.3, hs: [8.2, 10, 10.6, 10.5, 10, 9.4, 8.9, 8.4, 8.1, 7.9], tiefe: 8.2, breite: 1.1 },
    schwanz: { ort: [-9.8, 7.9], n: 14, laengen: [8.6, 8.6, 8.5, 8.3, 8, 7.6, 7], breite: 1.9, winkel: 15, ruhe: 5 },
    farbe(p) { const r = zeichnung.call(this, p); if (!aufFlanke(p) || p.s > .66) return r; const x = p.x, y = p.y, l = this.feder.rumpf; return { b: this.d3 ? .2 : .4, l: this.d3 ? .8 : 1, c: this.d3 ? flanke(x, y, .84) : (t, q) => flanke(x - (t === .6 && !q ? 0 : (t - .7) * l * .55), y - (t === .6 && !q ? 0 : (t - .7) * l * .35), .92) }; },
    schwinge: schwingen({
      HS: { c: (t, q) => q > .5 && t > .3 && t < .85 ? "#ab9b80" : "#7a6f65" }, AS: { c: "#857b71", saum: ["#b7a88f", .08] }, HD: "#7b7169",
      SF: [...grau, { saum: ["#b59a82", .10] }], TF: { c: "#928a83", saum: ["#b8a78f", .1] }, ST: i => i < 2 ? { c: "#94928f" } : { c: (t) => t > .35 ? "#a4522f" : "#94908b" }, x: [...grau, { saum: sand }],
    }, { HS: "#a29a8e", AS: "#a39b90", x: "#cfc6b6", ST: "#a4583a" }),
    haltungen: {
      picken: { kette: [[-11.4, 15], [-6.8, 13.6], [-2, 12], [2, 10.8, 4.6], [5.4, 8.9, 3.2], [7.9, 6.8, 2.1], [9.4, 5.1, 1.7], [10.5, 3.7]], kopf: -70, schwanz: 4 },
      flug: { kette: [[-12.4, 13.6], [-7.2, 13.4, 2.5], [-2.2, 13.4, 4.2], [2.1, 13.6, 4.4], [5.7, 14.3, 3.1], [8.3, 15.1, 2.05], [9.9, 15.8, 1.66], [11.3, 16.4]], kopf: -8, beine: false, faecher: 28, schwanz: -12 },
    },
  }));
}
