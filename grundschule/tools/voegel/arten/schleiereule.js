/* Schleiereule. 35 cm, Spannweite 90 cm. Schlank und langbeinig, weißes herzförmiges Gesicht mit goldbraunem Rand, kleine dunkle Augen, oben goldgelb mit grauem Perlmuster, unten hell */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
{
  const K = [3, 23.8, 4.5], A = [.08, .33];
  art("schleiereule", {
    name: "Schleiereule", latein: "Tyto alba", laenge: 35, groesse: 60, nah: 4.8, steil: true, haken: true,
    kette: [[-5.4, 4.8, 1.7, 1], [-4.2, 7.2, 3.6, 1.02], [-2, 10.8, 4.9, 1.04], [.2, 14.8, 5.3, 1.05], [1.7, 18.6, 4.8, 1.05], [2.5, 21.4, 4.4, 1.06], [K[0], K[1], K[2], 1.08]],
    halsAb: 4.1, kopfAb: 5,
    plus: [[5.1, 23.5, 1.9, 2.0, 4.0, 2.6, 1.3], [7.75, 23.8, 1.9, .75, 2.9, 1.75, .8, true]],
    schnabel: { ort: [.98, -.14], winkel: -60, laenge: 2.2, unter: .74, form: [[0, .55, -.4, .42, -.16], [.3, .55, -.4, .4, -.2], [.6, .4, -.36, .3, -.24], [.8, .1, -.34, .2, -.34], [.93, -.22, -.55, .1, -.55], [1, -.55, -.68, .04, -.68]], farbe: () => "#cdb9a2" },
    auge: { ort: [.88, A[0]], r: .15, farbe: "#17100d", ring: "#2b1f18", pupille: .6, vor: -.3 },
    bein: { ort: [-.8, 8.2, 2.1], lauf: 3, dicke: .5, zehe: 2.5, farbe: "#b3a596", hose: 2, hoseFarbe: "#ddd4c4", fuss: [.8, 0], neig: 8 },
    feder: { kopf: .8, rumpf: 1.8 },
    strich(p, s) { const kx = (p[0] - K[0]) / K[2]; if (s < .86 || kx < .42) return [0, 0, 0]; const y = (p[1] - K[1]) / K[2] - A[0], z = Math.abs(p[2]) / K[2] - A[1], l = Math.hypot(y, z) || 1; return [0, y / l * 5, z / l * 5 * Math.sign(p[2] || 1)]; },
    farbe(p) {
      const { x, y, v, kx, ky, kz, w, s, r } = p;
      if (s > .72 && kx > .26 && ky > -1.35) {
        /* Herz: oben zwei Bögen mit Kerbe in der Mitte, unten spitz */
        const herz = vieleck([[-.2, .60], [.0, .62], [.14, .84], [.42, .96], [.72, .80], [.88, .42], [.84, .0], [.62, -.45], [.30, -.86], [0, -1.02], [-.2, -1]], kz, ky);
        if (herz < -.05) { const d = Math.hypot(ky - A[0], kz - A[1]), t = linie([[A[1], A[0] - .1], [.12, -.22]], kz, ky, .10); return { c: M(d < .24 ? "#c3a78c" : "#dcd8d0", "#b08a68", t * .8), b: .26, l: .85 }; }
        if (herz < .15) return { c: M("#a8743f", "#835530", w), b: .34, l: .6 };
      }
      if (v > (s > .7 ? -.25 : .18) || s > .8 && kx < .2 && ky > -.7) return { c: M(M("#b98f5c", "#c9a26d", w), M("#a09890", "#8a827b", w), weich(.45, .75, r) * (s > .8 ? .35 : .85)), muster: w > .86 ? ["#e4d8c2", 4, .07] : w < .08 ? ["#5b4a3c", 4, .07] : null, b: .36 };
      return { c: M("#ddd6c9", "#d3c2a4", weich(.55, .9, r) * .8), muster: w > .84 ? ["#5d4c40", 4, .08] : null, b: .42 };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return { c: "#e4dfd5", muster: g === "HS" ? ["#c3b8a8", 2, 4] : null };
      switch (g) {
        case "HS": return { c: "#b8925f", muster: ["#8b6f55", 2, 4.5] };
        case "AS": case "TF": return { c: M("#b8925f", "#b0946f", i % 3 / 3), muster: ["#8b7560", 2, 4] };
        case "ST": return { c: "#cfae7e", muster: ["#8f7860", 2, 4.4] };
        default: return { c: t => M(M("#b98f5c", "#a99c8c", (i * 7 % 5) / 5), "#8f8780", weich(.35, .8, t) * .75), muster: i % 4 === 1 ? ["#e9e0cf", 4, .06] : null, saum: ["#c4a273", .08] };
      }
    },
    fluegel: { schulter: [2.6, 18.8], spitze: [-11, -5], hoehe: 8.2, bogen: .045, schulterfedern: 1.1, schirm: .66, ende: .22 },
    offen: { ort: [4.4, 25, 3.4], arm: 17.5, hand: 8, hs: [21, 23.4, 24.2, 23.6, 22.4, 21, 19.6, 18.4, 17.4, 16.6, 16, 15.6], breite: 2.1, tiefe: 15.6, nAS: 11, winkel: [10, 84, .85], innen: .95 },
    schwanz: { ort: [-5.2, 5.2], dach: .5, n: 12, laengen: [11.4, 11.4, 11.5, 11.5, 11.4, 11.2], breite: 3, ruhe: 5, winkel: 62 },
    schlag: { amp: 40, hub: 10, falte: 28 },
    haltungen: { ruhe: { greift: true, gier: -58 }, flug: { kette: [[-7.6, 24.6], [-5, 24.8, 3.3], [-1.2, 25, 4.4], [2.8, 25.2, 4.6], [6.2, 25.6, 4.4], [8.8, 25.9, 4.2], [10.6, 26.1]], schwanz: -3, beine: false, faecher: 30 } },
    zusatz(v) { if (v.augen) return; v.augen = 1; for (const q of v.ges.P) if (q.e === 7) q.p = [q.p[0] + .25, q.p[1], q.p[2] - Math.sign(q.p[2]) * .55]; },
    bilder: l => l.map(b => ({ s1: { ...b, haltung: { ...b.haltung, gier: -86 } }, s2: { ...b, haltung: { ...b.haltung, gier: -10 } }, s3: { ...b, haltung: { ...b.haltung, gier: -46 } }, s4: { ...b, haltung: { ...b.haltung, gier: -60 } }, s6: { ...b, haltung: { ...b.haltung, gier: -120 } }, s7: { ...b, haltung: { ...b.haltung, gier: -8 } }, s8: { ...b, haltung: { ...b.haltung, gier: -135 } } })[b.id] || b),
  });
}
