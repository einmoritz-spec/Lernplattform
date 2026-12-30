/* braucht: alpenschneehuhn */
/* Birkhuhn. Hahn 53 cm, Spannweite 75 cm: blauschwarz glänzend, äußere Schwanzfedern leierförmig nach außen und unten gebogen, weiße Unterschwanzdecken, weiße Flügelbinde, weißer Fleck am Flügelbug,
   große rote „Rosen“. Haltung „balz“: Hals flach vorgestreckt, Schwanz steil auf, das weiße Unterschwanzpolster als Fächer dahinter. Henne (birkhuhn-w) 42 cm, braun gebändert, Schwanz schwach gekerbt */
{
  const rose = p => p.kz > .30 && oval(.30, .55, .50, .27, p.kx, p.ky, .12) > .5, W = "#f3f1ec";
  /* Leierfedern: `P` Ansatz, Richtung nach hinten `d`, nach oben `o`. Jede Feder läuft erst gerade und biegt sich dann immer enger nach außen und unten */
  const leier = (v, S, w) => {
    const d = [-Math.cos(w), -Math.sin(w), 0], o = [-Math.sin(w), Math.cos(w), 0], P = [S.ort[0], S.ort[1], 0], n = 14;
    for (const z of [1, -1]) for (let k = 0; k < 4; k++) {
      const L = [15.5, 17.5, 19.5, 21][k], a = .05 + .075 * k, bieg = [.55, 1.15, 1.85, 2.35][k], M0 = [], R = []; let p = V.add(P, V.add(V.mul(o, .1 - k * .18), [0, 0, z * (.5 + .55 * k)]));
      for (let i = 0; i <= n; i++) { const t = i / n, w2 = a + bieg * Math.pow(Math.max(0, (t - .34) / .66), 1.5), r = V.norm(V.add(V.add(V.mul(d, Math.cos(w2)), V.mul(o, -Math.sin(w2) * .62 + .05)), [0, 0, Math.sin(w2) * .80 * z])); M0.push(p); R.push(r); p = V.add(p, V.mul(r, L / n)); }
      const b = 2.5 + .25 * k; v.feder(L, b, n, 2, (t, q) => { const i = Math.min(n, Math.round(t * n)), r = R[i], quer = V.norm(V.cross(o, r)), N = V.norm(V.cross(r, quer)); return { p: V.add(M0[i], V.mul(quer, q * b * .5)), n: V.mul(N, V.dot(N, o) < 0 ? -1 : 1) }; }, (t, q) => M("#101218", "#1b2130", Math.abs(q) * .6 + .2), { glanz: .8 }, 0, 2);
    }
  };
  /* weißes Polster unter dem Schwanz, reicht fast bis zu dessen Ende */
  const polster = (v, S, w0, offen) => {
    const w = w0 + .10, d = [-Math.cos(w), -Math.sin(w), 0], o = [-Math.sin(w), Math.cos(w), 0], g = wuerfel(9);
    for (let r = 0; r < 2; r++) for (let j = 0; j < 9; j++) { const u = (j - 4) / 4 + (r ? .1 : 0), s = u * (.24 + offen), L = (12.8 - 2.6 * u * u - r * 3.4) * (.95 + g() * .1), b = 2.6, r0 = V.norm(V.add(V.mul(d, Math.cos(s)), [0, 0, Math.sin(s)])), P = [S.ort[0] + 1.2, S.ort[1] - .7 - r * .5 - Math.abs(u) * .3, u * 1.5], quer = V.cross(r0, o); v.feder(L, b, 6, 2, (t, q) => ({ p: V.add(V.add(P, V.mul(r0, L * t)), V.add(V.mul(quer, q * b * .5), V.mul(o, -.9 * Math.sin(Math.PI * Math.min(1, t * 1.1)) - q * q * .15))), n: V.mul(o, -1) }), M("#eceae4", "#fbfaf7", g()), {}, 0, 2); }
  };
  art("birkhuhn", nach(ARTEN.alpenschneehuhn, 1.38, {
    name: "Birkhuhn", latein: "Lyrurus tetrix", laenge: 53, groesse: 74, singt: true,
    kette: [[-17.6, 11.4, .9, 1.5], [-10.4, 12.5, 3.6, 1.1], [-3.3, 13.7, 6.3, 1.06], [3, 15.5, 6.8, 1.04], [7.2, 19.8, 4.9, 1], [9.2, 24.2, 3.35, .98], [10, 27.3, 2.6, .96], [11.2, 29, 2.45, .92]],
    plus: [[12.3, 28.6, 0, 1.6, 1.45, 1.3, 1.1], [11.9, 30.4, 1.35, 1.15, .62, .5, .35]],
    schnabel: { laenge: 1.95, winkel: -18, farbe: t => M("#2c2a2b", "#161517", t) }, auge: { farbe: "#3a2318", ring: "#34343f", pupille: .5, r: .18 },
    bein: { ort: [-.4, 9, 2.7], lauf: 2.4, dicke: .62, zehe: 4.3, hose: 2.5, hoseFeder: 2, hoseFarbe: "#2b2829", farbe: "#554b45", kralle: "#1f1b1a", neig: 10 },
    feder: { kopf: .6, rumpf: 1.6 },
    farbe: zonen([
      [p => p.s > .80 && rose(p), "#cf1f17", "#ec3524", { l: .45, b: .6 }],
      [p => p.x < -8.6 + 1.2 * p.r && p.v < -.12, "#efede7", W],
      [p => p.s > .60, "#111520", "#1a2133", { glanz: .8 }],
      [p => p.v > .3, "#12151f", "#1b2130", { glanz: .75 }],
      [p => p.x > 1 && p.y > 14, "#12151e", "#1a1f2c", { glanz: .7 }],
      [immer, "#141418", "#1e1e24", { glanz: .5 }]], .58),
    schwinge: schwingen({
      HS: { c: "#2b2523", saum: ["#6b5f57", .06] }, AS: { c: t => t > .42 && t < .66 ? W : "#221d1c", saum: ["#4a403b", .05] }, HD: "#241f1e", TF: { c: "#1f1b1c", saum: ["#332c2b", .08] }, SF: ["#191a21", "#23222a", { glanz: .5 }], GD: { c: "#1e1b1c" },
      ST: { c: "#0f1117", glanz: .7 }, x: ["#1c191b", "#262225"],
    }, { HS: "#8a847e", AS: "#a39d96", ST: "#141418", x: "#f0eee9" }),
    fluegel: { schulter: [6.6, 18.6], spitze: [-12.6, 9.6], hoehe: 8.6, schulterfedern: 1.2, flanke: .12 },
    offen: { ort: [3.4, 17.6, 3.6], arm: 11.6, hand: 6.6, hs: [12.4, 14.9, 15.8, 15.6, 14.9, 14, 13.1, 12.4, 11.9, 11.6], tiefe: 12, breite: 1.7 },
    schwanz: { ort: [-14, 11.9], n: 12, laengen: [11.4, 11.6, 12.2, 13, 13.8, 14.6], breite: 2.9, winkel: 6, ruhe: 9 },
    zusatz(v, h) {
      const S = this.schwanz, w = ((h.schwanz ?? 0) + (S.winkel ?? 0)) * Math.PI / 180, hoch = klemm(-(h.schwanz ?? 0) / 60); leier(v, S, w); polster(v, S, w, .12 + .6 * hoch);
      if (h.fluegel) return; const F0 = this.fluegel.schulter;   // weißer Fleck am Flügelbug
      for (const z of [1, -1]) for (let j = 0; j < 7; j++) { const w0 = j * 2.399, r0 = Math.sqrt((j + .5) / 7), x = F0[0] - 1 + Math.cos(w0) * r0 * .5, y = F0[1] - 2 + Math.sin(w0) * r0 * .65, zz = v.seite(x, y) + .75, L = 1.15, b = .7; v.feder(L, b, 4, 2, (t, q) => ({ p: [x - L * t * .95, y - L * t * .28 + q * b * .55, (zz + .15 * t - q * q * .1) * z], n: V.norm([0, q * .2, z]) }), F("#f0eee8"), {}, Math.floor(v.hals * KN) * .7, 2); }
    },
    haltungen: {
      picken: { kette: [[-16.4, 20], [-9.8, 18.6], [-3, 16.6], [2.8, 15, 6.6], [7.6, 12.4, 4.8], [11, 9.2, 3.3], [13.2, 6.8, 2.55], [14.8, 4.8]], kopf: -70, schwanz: 6 },
      balz: { kette: [[-14.4, 15.2, .9], [-9.2, 14.6], [-3, 14], [3.4, 15, 7.2], [9.2, 17.2, 6.1], [14, 19.2, 4.6], [16.8, 20.6, 3.3], [19, 21.4]], kopf: 2, schnabel: 9, schwanz: -58, faecher: 60 },
      singen: { kette: [[-14.4, 15.2, .9], [-9.2, 14.6], [-3, 14], [3.4, 15, 7.2], [9.2, 17.2, 6.1], [14, 19.2, 4.6], [16.8, 20.6, 3.3], [19, 21.4]], kopf: 2, schnabel: 14, schwanz: -58, faecher: 60, nick: 0 },
      flug: { kette: [[-17.6, 18.6], [-10.4, 18.6, 3.6], [-3.3, 18.6, 6], [3, 18.9, 6.3], [8.6, 19.9, 4.6], [12.8, 21.2, 3.2], [15.6, 22.2, 2.5], [17.9, 23]], kopf: -8, beine: false, faecher: 20, schwanz: -8 },
    },
    gleiten: { arm: 9, hand: -8, pfeil: -2, pfeilHand: 12, biegung: .06 }, schlag: { amp: 40, hub: 12, falte: 30 },
    bilder(l) { const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe; return [...l, { id: "x0", haltung: { ...R, bein: [{ x: 2.8 }, { x: -2.9 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -1.2 }, { x: 2, y: 2.2 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }, { id: "x3", haltung: H.balz, blick: { gier: -40, neig: 6 } }]; },
  }));
  const S = skaliert(ARTEN.alpenschneehuhn, 1.2), braun = ["#7c5838", "#906b46"], binden = ["#452f20", 2, 5];
  art("birkhuhn-w", { ...S, name: "Birkhuhn, Henne", latein: "Lyrurus tetrix", laenge: 42, groesse: 64, singt: false,
    kette: [[-15.2, 8.6, .75, 1.5], [-8.9, 10, 3.0, 1.1], [-2.8, 11.4, 5.4, 1.06], [2.6, 13, 5.8, 1.04], [6.2, 16.8, 4.0, 1], [7.9, 20.4, 2.65, .98], [8.5, 23, 2.15, .96], [9.6, 24.5, 2.1, .92]], plus: [[10.6, 24.1, 0, 1.35, 1.25, 1.1, .95]],
    schnabel: { ...S.schnabel, laenge: 1.6, farbe: t => M("#4a423c", "#2a2624", t) }, auge: { ...S.auge, farbe: "#3c2415", ring: "#a58a66", r: .165 },
    bein: { ...S.bein, ort: [-.4, 7.6, 2.3], lauf: 2.2, dicke: .5, zehe: 3.6, hose: 2.0, hoseFarbe: "#a8967a", farbe: "#6e6055", kralle: "#2b2420" },
    fluegel: { ...S.fluegel, schulter: [5.8, 15.6], spitze: [-11, 8.4], hoehe: 7.6, schulterfedern: 1.3, flanke: .14 }, offen: { ...skaliert(ARTEN.alpenschneehuhn, 1.17).offen, ort: [3, 15, 3.2] },
    schwanz: { ...S.schwanz, ort: [-12.1, 9.3], laengen: [10.6, 10.7, 10.9, 11.2, 11.5, 11.7, 11.6], breite: 2.2, winkel: 12, ruhe: 6 },
    farbe: zonen([
      [p => p.s > .80 && p.kz > .25 && oval(.38, .47, .28, .07, p.kx, p.ky, .15) > .5, "#a8402c", "#b8503a", { l: .5 }],
      [p => p.s > .80 && p.ky > .5 + .3 * p.r, "#80603f", "#957149", { muster: ["#38281d", 2, 2] }],
      [p => p.s > .80, "#a07a4e", "#b58f61", { muster: ["#4a3323", 2, 1.8] }],
      [p => p.s > .60, "#a47a4c", "#bb9161", { muster: ["#2f2018", 2, 2.2] }],
      [p => p.x < -9 && p.v < -.2, "#ded3bd", "#eee5d2", { muster: ["#5b4331", 2, 1.6] }],
      [p => p.v < -.25, "#8f7354", "#a98d6b", { muster: ["#35261c", 2, 2.4], saum: ["#d9ccb2", .1] }],
      [p => p.x > -1 && p.v < .2, "#ab8052", "#c29768", { muster: ["#33231a", 2, 2.3], saum: ["#e2cfae", .1] }],
      [immer, ...braun, p => ({ muster: ["#2a1c14", 2, 2.3], saum: [p.w > .6 ? "#d2bb94" : "#a4845e", .12] })]], .58),
    schwinge: schwingen({
      HS: { c: "#6f5c4a", muster: ["#a48e70", 2, 7] }, AS: { c: t => t > .44 && t < .54 ? "#e6dfcf" : "#6a4e37", muster: ["#3a291d", 2, 6], saum: ["#e0d3bb", .07] }, HD: { c: "#6a513b", muster: ["#3a291d", 2, 4] },
      SF: [...braun, { muster: binden, saum: ["#d8c39c", .12] }], TF: { c: "#866243", muster: binden, saum: ["#dcc8a3", .12] }, ST: { c: "#9c6a3c", muster: ["#231712", 2, 8], saum: ["#d9c6a2", .1] }, x: [...braun, { muster: ["#452f20", 2, 4], saum: ["#c4ab82", .10] }],
    }, { HS: "#9c8f80", AS: "#a79b8b", ST: "#8d6643", x: "#e4ddcf" }),
  });
}
