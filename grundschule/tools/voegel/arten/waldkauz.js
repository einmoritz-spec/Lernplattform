/* Waldkauz. 39 cm, Spannweite 98 cm. Rundlich, großer runder Kopf, schwarze Augen, dunkel gerandeter Gesichtsschleier mit weißen Brauen, längs gestrichelt, weiße Schulterflecken */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
{
  const K = [3, 25.2, 5.5], A = [.06, .40];                                                    // Kopfmitte und Halbmesser, Auge (hoch, seitlich)
  art("waldkauz", {
    name: "Waldkauz", latein: "Strix aluco", laenge: 39, groesse: 62, nah: 4.6, steil: true, haken: true,
    kette: [[-6.6, 3.4, 2.2, 1], [-5, 6.2, 4.8, 1.02], [-2.2, 10.4, 6.4, 1.05], [.2, 15, 6.9, 1.07], [1.8, 19.4, 6.3, 1.06], [2.6, 22.6, 5.6, 1.06], [K[0], K[1], K[2], 1.06]],
    halsAb: 4.1, kopfAb: 5,
    plus: [[5.6, 25, 2.5, 2.35, 4.4, 3.2, 1.6], [8.7, 25.4, 2.5, .8, 2.6, 2.1, 1.1, true]],
    schnabel: { ort: [.92, -.20], winkel: -52, laenge: 2.3, unter: .74, form: [[0, .75, -.5, .6, -.2], [.3, .75, -.5, .55, -.24], [.6, .5, -.45, .38, -.3], [.8, .1, -.42, .24, -.42], [.93, -.3, -.7, .12, -.7], [1, -.7, -.85, .04, -.85]], farbe: () => "#c3b473" },
    auge: { ort: [.86, A[0]], r: .175, farbe: "#1c130f", ring: "#2a1d17", pupille: .6, vor: -.35 },
    bein: { ort: [-1, 7.3, 2.8], lauf: 1.6, dicke: .75, zehe: 2.8, farbe: "#a89b86", hose: 3, hoseFarbe: "#b3a083", fuss: [.9, 0], neig: 6 },
    feder: { kopf: .95, rumpf: 2.4 },
    strich(p, s) { const kx = (p[0] - K[0]) / K[2]; if (s < .86 || kx < .42) return [0, 0, 0]; const y = (p[1] - K[1]) / K[2] - A[0], z = Math.abs(p[2]) / K[2] - A[1], l = Math.hypot(y, z) || 1; return [0, y / l * 5, z / l * 5 * Math.sign(p[2] || 1)]; },
    farbe(p) {
      const { x, y, v, kx, ky, kz, w, s, r } = p;
      if (s > .74 && kx > .30 && ky > -1.2) {
        const d = Math.hypot((ky - A[0]) * .92, kz - A[1]);
        if (linie([[.06, .02], [.13, .45], [.34, .86]], kz, ky, .085) > .5 || linie([[.10, -.18], [.22, -.42]], kz, ky, .09) > .5) return { c: "#d9d2c2", b: .3, l: .8, heb: .16 };
        if (kz < .11) return { c: ky > .1 ? "#6b4d36" : "#b9a78c", b: .3, l: .7 };
        if (d < .25) return { c: "#6b5441", b: .3, l: .6 };
        if (d < .55 && kx > .42) return { c: M("#ae9a80", "#c4b398", .5 + .5 * Math.sin(d * 34) * .6 + (w - .5) * .3), b: .26, l: .85 };
        if (d < .72) return { c: w > .8 ? "#d3c4a8" : M("#4a3425", "#5e4431", w), b: .3, l: .7 };
      }
      if (s > .74) return { c: M("#7c5e44", "#94744f", w), muster: ["#38281d", 1, .24], saum: ["#b99e7c", .10], b: .4 };
      if (v > .3) return { c: M("#7d5f45", "#8f6f50", w), muster: ["#3a2a1f", 1, .26], saum: ["#ad9170", .12] };
      return { c: (t, q) => Math.abs(q) > .5 && w > .35 ? "#d6cab4" : M("#b8a07f", "#a68a68", w), muster: ["#4a3425", 1, .15], b: .40, l: 1.05 };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return g === "HS" || g === "AS" ? { c: "#d6cab5", muster: ["#8b7359", 2, g === "HS" ? 6 : 4.5] } : g === "ST" ? { c: "#cdbfa8", muster: ["#8f785e", 2, 6] } : { c: M("#d9cdb6", "#c0aa89", i % 3 / 3), muster: ["#7f6349", 1, .12] };
      switch (g) {
        case "HS": return { c: "#b39a78", muster: ["#5a412f", 2, 6] };
        case "AS": case "TF": return { c: "#a1845f", muster: ["#5a412f", 2, 5] };
        case "ST": return { c: "#a58a68", muster: ["#6b4f39", 2, 6] };
        case "SF": return { c: i % 6 > 3 && i > 5 ? (t, q) => q > .1 && t > .35 ? "#ded5c4" : "#7d5f45" : M("#7d5f45", "#8f6f50", i % 4 / 4), muster: ["#3a2a1f", 1, .2] };
        case "GD": case "MD": return { c: (t, q) => i % 2 && t > .74 && q > .2 ? "#ded5c4" : "#80624a", muster: ["#3f2d21", 1, .2] };
        default: return { c: M("#755840", "#8a6a4d", i % 4 / 4), muster: ["#3a2a1f", 1, .28] };
      }
    },
    fluegel: { schulter: [2.8, 19.8], spitze: [-12.2, -7], hoehe: 10.4, bogen: .05, schulterfedern: 1.1, schirm: .72, ende: .26 },
    offen: { ort: [5, 26, 4.4], arm: 19, hand: 8, hs: [17, 21, 23.5, 25, 25.6, 25.2, 24, 22.6, 21.4, 20.6, 20, 19.6], breite: 2.4, tiefe: 19.5, nAS: 11, winkel: [12, 84, .85], innen: .95 },
    schwanz: { ort: [-6.4, 3.8], dach: .5, n: 12, laengen: [12.6, 12.6, 12.5, 12.4, 12.1, 11.6], breite: 4.2, ruhe: 5, winkel: 62 },
    schlag: { amp: 38, hub: 8, falte: 28 },
    haltungen: { ruhe: { greift: true, gier: -58 }, flug: { kette: [[-9, 25.4], [-6, 25.7, 4.3], [-1.6, 26, 5.7], [3, 26.3, 5.9], [7, 26.7, 5.6], [10, 27, 5.4], [12, 27.2]], schwanz: -3, beine: false, faecher: 34 } },
    zusatz(v) { if (v.augen) return; v.augen = 1; for (const q of v.ges.P) if (q.e === 7) q.p = [q.p[0] + .35, q.p[1], q.p[2] - Math.sign(q.p[2]) * 1.2]; },
    bilder: l => l.map(b => ({ s1: { ...b, haltung: { ...b.haltung, gier: -86 } }, s2: { ...b, haltung: { ...b.haltung, gier: -10 } }, s3: { ...b, haltung: { ...b.haltung, gier: -46 } }, s4: { ...b, haltung: { ...b.haltung, gier: -60 } }, s6: { ...b, haltung: { ...b.haltung, gier: -120 } }, s7: { ...b, haltung: { ...b.haltung, gier: -8 } }, s8: { ...b, haltung: { ...b.haltung, gier: -135 } } })[b.id] || b),
  });
}
