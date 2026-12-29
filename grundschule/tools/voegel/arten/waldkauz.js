/* Waldkauz. 39 cm, Spannweite 98 cm. Rundlich, großer runder Kopf, schwarze Augen, dunkel gerandeter Gesichtsschleier mit weißen Brauen, längs gestrichelt, weiße Schulterflecken */
{
  const K = [3, 25.2, 5.5], A = [.06, .40];                                                    // Kopfmitte und Halbmesser, Auge (hoch, seitlich)
  art("waldkauz", {
    name: "Waldkauz", latein: "Strix aluco", laenge: 39, groesse: 62, nah: 4.6, steil: true, haken: true,
    kette: [[-6.6, 3.4, 2.2, 1], [-5, 6.2, 4.8, 1.02], [-2.2, 10.4, 6.4, 1.05], [.2, 15, 6.9, 1.07], [1.8, 19.4, 6.3, 1.06], [2.6, 22.6, 5.6, 1.06], [K[0], K[1], K[2], 1.06]],
    halsAb: 4.1, kopfAb: 5,
    plus: [[-.4, 5.6, 2.3, 3.4, 3.4, 2.5, 2.4], [5.6, 25, 2.5, 2.35, 4.4, 3.2, 1.6], [8.7, 25.4, 2.5, .8, 2.6, 2.1, 1.1, true]],
    schnabel: { ort: [.92, -.20], winkel: -52, laenge: 2.2, unter: .74, form: [[0, .75, -.5, .6, -.2], [.3, .75, -.5, .55, -.24], [.6, .5, -.45, .38, -.3], [.8, .1, -.42, .24, -.42], [.93, -.3, -.7, .12, -.7], [1, -.7, -.85, .04, -.85]], farbe: () => "#bdb183", nase: false },
    auge: { ort: [A[1], A[0]], r: .235, farbe: "#2a1a12", ring: "#1a110d", pupille: .5, vor: -.42, vorn: {}, lid: { farbe: "#5b4636", oben: .52, neig: .16 } },
    bein: { ort: [-1, 7.3, 2.8], lauf: 1.6, dicke: .75, zehe: 2.8, farbe: "#a89b86", hose: 2.3, hoseFarbe: "#b3a083", fuss: [.9, 0], neig: 6 },
    feder: { kopf: .95, rumpf: 2.4 },
    strich(p, s) { const kx = (p[0] - K[0]) / K[2]; if (s < .86 || kx < .42) return [0, 0, 0]; const y = (p[1] - K[1]) / K[2] - A[0], z = Math.abs(p[2]) / K[2] - A[1], l = Math.hypot(y, z) || 1; return [0, y / l * 5, z / l * 5 * Math.sign(p[2] || 1)]; },
    farbe(p) {
      const { x, y, v, kx, ky, kz, w, s, r } = p;
      const g = eulengesicht(this, p, A, { schleier: ["#a8937a", "#cbbca2"], ringe: .8, augenring: "#5d4635", augenweit: .33, braue: "#e6dfd0", rand: "#3d2a1d", saumhell: "#c9b797", randAb: .60, randBreit: .13 }); if (g) return g;
      if (s > .70 && s < .80 && v < .5) return { c: M(kx > .1 ? "#b8a07f" : "#7c5e44", "#9a7c5a", w), muster: ["#3f2d21", 1, .2], b: .3, l: 1.7, heb: .22 };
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
        case "SF": return i % 6 > 3 && i > 5 ? { c: (t, q) => q > .1 && t > .30 ? "#e2dacb" : "#7d5f45", muster: ["#3a2a1f", 1, .2] } : { c: M("#7a5c43", "#96775a", i % 4 / 4), muster: ["#3f2d21", 9, 3.4] };
        case "GD": return { c: (t, q) => i % 2 && t > .78 && q > .2 ? "#ded5c4" : "#8a6b50", muster: ["#46321f", 9, 3] };
        case "MD": return { c: (t, q) => i % 3 === 1 && t > .72 && q > .1 ? "#e2dacb" : "#80624a", muster: ["#3f2d21", 9, 2.6] };
        default: return { c: M("#6e523b", "#8a6a4d", i % 4 / 4), muster: ["#3a2a1f", 9, 2.2] };
      }
    },
    fluegel: { schulter: [2.8, 19.8], spitze: [-12.2, -7], aussen: 2.8, hoehe: 10.4, bogen: .05, schulterfedern: 1.1, schirm: .72, ende: .26 },
    offen: { ort: [5, 26, 4.4], arm: 19, hand: 8, hs: [17, 21, 23.5, 25, 25.6, 25.2, 24, 22.6, 21.4, 20.6, 20, 19.6], breite: 2.4, tiefe: 19.5, nAS: 11, winkel: [12, 84, .85], innen: .95 },
    schwanz: { ort: [-6.4, 3.8], dach: .5, n: 12, laengen: [12.6, 12.6, 12.5, 12.4, 12.1, 11.6], breite: 4.2, ruhe: 5, winkel: 62 },
    schlag: { amp: 38, hub: 8, falte: 28 },
    haltungen: { ruhe: { greift: true, gier: -58 }, flug: { kette: [[-9, 25.4], [-6, 25.7, 4.3], [-1.6, 26, 5.7], [3, 26.3, 5.9], [7, 26.7, 5.6], [10, 27, 5.4], [12, 27.2]], schwanz: -3, beine: false, faecher: 34 } },
    bilder: l => l.map(b => ({ s1: { ...b, haltung: { ...b.haltung, gier: -86 } }, s2: { ...b, haltung: { ...b.haltung, gier: -10 } }, s3: { ...b, haltung: { ...b.haltung, gier: -46 } }, s4: { ...b, haltung: { ...b.haltung, gier: -60 } }, s6: { ...b, haltung: { ...b.haltung, gier: -120 } }, s7: { ...b, haltung: { ...b.haltung, gier: -8 } }, s8: { ...b, haltung: { ...b.haltung, gier: -135 } } })[b.id] || b),
  });
}
