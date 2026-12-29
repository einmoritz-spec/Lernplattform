/* Schleiereule. 35 cm, Spannweite 90 cm. Schlank und langbeinig, weißes herzförmiges Gesicht mit goldbraunem Rand, kleine dunkle Augen, oben goldgelb mit grauem Perlmuster, unten hell */
{
  const K = [3, 23.8, 4.5], A = [.08, .33];
  art("schleiereule", {
    name: "Schleiereule", latein: "Tyto alba", laenge: 35, groesse: 60, nah: 4.8, steil: true, haken: true,
    kette: [[-5.4, 4.8, 1.7, 1], [-4.2, 7.2, 3.6, 1.02], [-2, 10.8, 4.9, 1.04], [.2, 14.8, 5.3, 1.05], [1.7, 18.6, 4.8, 1.05], [2.5, 21.4, 4.4, 1.06], [K[0], K[1], K[2], 1.08]],
    halsAb: 4.1, kopfAb: 5,
    plus: [[-.2, 7.4, 1.6, 2.3, 3.0, 1.7, 1.8], [5.1, 23.5, 1.9, 2.0, 4.0, 2.6, 1.3], [7.75, 23.8, 1.9, .75, 2.9, 1.75, .8, true]],
    schnabel: { ort: [.98, -.14], winkel: -60, laenge: 2.2, unter: .74, form: [[0, .55, -.4, .42, -.16], [.3, .55, -.4, .4, -.2], [.6, .4, -.36, .3, -.24], [.8, .1, -.34, .2, -.34], [.93, -.22, -.55, .1, -.55], [1, -.55, -.68, .04, -.68]], farbe: () => "#d9c8b6", nase: false },
    auge: { ort: [A[1], A[0]], r: .20, farbe: "#22160f", ring: "#1b120e", pupille: .5, vor: -.42, vorn: {}, lid: { farbe: "#a98a72", oben: .50, neig: .12 } },
    bein: { ort: [-.8, 8.2, 2.1], lauf: 3, dicke: .5, zehe: 2.5, farbe: "#b3a596", hose: 2, hoseFarbe: "#ddd4c4", fuss: [.8, 0], neig: 8 },
    feder: { kopf: .8, rumpf: 1.8 },
    strich(p, s) { const kx = (p[0] - K[0]) / K[2]; if (s < .86 || kx < .42) return [0, 0, 0]; const y = (p[1] - K[1]) / K[2] - A[0], z = Math.abs(p[2]) / K[2] - A[1], l = Math.hypot(y, z) || 1; return [0, y / l * 5, z / l * 5 * Math.sign(p[2] || 1)]; },
    farbe(p) {
      const { x, y, v, kx, ky, kz, w, s, r } = p;
      const g = eulengesicht(this, p, A, { schleier: ["#e9e5dd", "#f4f1ea"], ringe: .15, augenring: "#b98f73", augenweit: .22, zuegel: "#a9805f", zuegelBreit: .075, braue: "#f4f1ea", brauen: [[[.0, -.05], [.03, .55]]], braueBreit: .05, rand: "#a9713c", randAb: 0, randBreit: .10,
        form: (y, z) => vieleck([[-.3, .60], [.0, .62], [.14, .84], [.42, .96], [.72, .80], [.88, .42], [.84, .0], [.62, -.45], [.30, -.86], [0, -1.02], [-.3, -1]], z, y) }); if (g) return g;
      if (s > .70 && s < .80 && v < .5) return { c: M("#ded6c8", "#cba678", weich(-.1, .4, v)), b: .3, l: 1.6, heb: .2 };
      if (v > (s > .7 ? -.25 : .18) || s > .8 && kx < .2 && ky > -.7) return { c: M(M("#b98f5c", "#c9a26d", w), M("#a09890", "#8a827b", w), weich(.45, .75, r) * (s > .8 ? .35 : .85)), muster: w > .72 ? ["#efe7d8", 8, .06] : w < .2 ? ["#5b4a3c", 8, .06] : null, b: .36 };
      return { c: M("#ddd6c9", "#d3c2a4", weich(.55, .9, r) * .8), muster: w > .84 ? ["#5d4c40", 4, .08] : null, b: .42 };
    },
    schwinge(g, i, n, seite) {
      if (seite === "u") return { c: "#e4dfd5", muster: g === "HS" ? ["#c3b8a8", 2, 4] : null };
      switch (g) {
        case "HS": return { c: "#b8925f", muster: ["#8b6f55", 2, 4.5] };
        case "AS": case "TF": return { c: M("#b8925f", "#b0946f", i % 3 / 3), muster: ["#8b7560", 2, 4] };
        case "ST": return { c: "#cfae7e", muster: ["#8f7860", 2, 4.4] };
        default: return { c: t => M(M("#b98f5c", "#a99c8c", (i * 7 % 5) / 5), "#8f8780", weich(.45, .9, t) * .5), muster: i % 3 === 1 ? ["#efe7d8", 8, .035] : i % 3 ? ["#6d5d50", 8, .03] : null, saum: ["#c4a273", .08] };
      }
    },
    fluegel: { schulter: [2.6, 18.8], spitze: [-11, -5], aussen: 2.0, hoehe: 8.2, bogen: .045, schulterfedern: 1.1, schirm: .66, ende: .22 },
    offen: { ort: [4.4, 25, 3.4], arm: 17.5, hand: 8, hs: [21, 23.4, 24.2, 23.6, 22.4, 21, 19.6, 18.4, 17.4, 16.6, 16, 15.6], breite: 2.1, tiefe: 15.6, nAS: 11, winkel: [10, 84, .85], innen: .95 },
    schwanz: { ort: [-5.2, 5.2], dach: .5, n: 12, laengen: [11.4, 11.4, 11.5, 11.5, 11.4, 11.2], breite: 3, ruhe: 5, winkel: 62 },
    schlag: { amp: 40, hub: 10, falte: 28 },
    haltungen: { ruhe: { greift: true, gier: -58 }, flug: { kette: [[-7.6, 24.6], [-5, 24.8, 3.3], [-1.2, 25, 4.4], [2.8, 25.2, 4.6], [6.2, 25.6, 4.4], [8.8, 25.9, 4.2], [10.6, 26.1]], schwanz: -3, beine: false, faecher: 30 } },
    bilder: l => l.map(b => ({ s1: { ...b, haltung: { ...b.haltung, gier: -86 } }, s2: { ...b, haltung: { ...b.haltung, gier: -10 } }, s3: { ...b, haltung: { ...b.haltung, gier: -46 } }, s4: { ...b, haltung: { ...b.haltung, gier: -60 } }, s6: { ...b, haltung: { ...b.haltung, gier: -120 } }, s7: { ...b, haltung: { ...b.haltung, gier: -8 } }, s8: { ...b, haltung: { ...b.haltung, gier: -135 } } })[b.id] || b),
  });
}
