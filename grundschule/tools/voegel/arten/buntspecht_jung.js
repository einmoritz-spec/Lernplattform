/* braucht: buntspecht */
/* Junge Spechte (Nestlinge und frisch Ausgeflogene). Hier die gemeinsamen Teile (Vogel.jung) und der junge Buntspecht:
   ganz roter Scheitel mit schwarzem Rahmen, kein roter Nackenfleck, blassrosa Unterschwanz, matteres Gefieder mit bräunlichem Schwarz und schmutzigem Weiß.
   Zum Betteln: s5 Schnabel offen, x5 weit offen, x6 weit offen und zum Betrachter gedreht (x7 ebenso, Schnabel zu). Junge Vögel tauchen nur auf, wo eine Szene sie ausdrücklich holt */
{
  /* helle Schnabelwinkel und bei offenem Schnabel der rote Rachen. Der Motor dreht die Teile mit dem Ober- (5) und Unterschnabel (6) */
  const maul = function (v, h) {
    const S = this.schnabel, k = v.kopf, W = (S.winkel ?? 0) * G, ca = Math.cos(W), sa = Math.sin(W), o = [k.x + S.ort[0] * k.r, k.y + S.ort[1] * k.r], KS = KN - .001;
    const schnitt = t => { const P = S.form; let j = 1; while (j < P.length - 1 && P[j][0] < t) j++; const A = P[j - 1], B = P[j], f = klemm((t - A[0]) / (B[0] - A[0] || 1)); return A.map((a, q) => misch(a, B[q] ?? 0, f)); };
    const ort = (t, z, hoch, ob) => { const q = schnitt(Math.max(0, t)), lx = t * S.laenge * (ob ? 1 : S.unter ?? .96), y = (q[4] || 0) + hoch; return [o[0] + lx * ca - y * sa, o[1] + lx * sa + y * ca, z * q[3]]; };
    const flaeche = (n, m, f, norm) => { const i0 = v.n; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const [p, c, e] = f(i / n, j / m); v.punkt(p, norm(p), 0, 0, F(c), { glanz: .3 }, KS, e); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i0 + i * (m + 1) + j, b = a + m + 1; v.I.push(a, b, a + 1, a + 1, b, b + 1); } };
    const offen = h.schnabel > 6;
    for (const z of [1, -1]) {   // Schnabelwinkel: blass gelblicher Wulst an beiden Seiten
      for (const ob of [true, false]) flaeche(6, 2, (a, b) => { const t = -.07 + a * .38, dick = (offen ? .15 : .11) * (1 - a * .85); return [ort(t, z * (1.05 + .14 * Math.sin(Math.PI * b)), (ob ? 1 : -1) * dick * b, ob), M("#ecd596", "#d2bc8c", a), ob ? 5 : 6]; }, () => [0, 0, z]);
      /* Haut zwischen Ober- und Unterschnabel im Winkel: sie spannt sich beim Sperren auf */
      if (offen) flaeche(4, 4, (a, b) => { const t = a * .34, ob = b > .5, q = ort(t * (ob ? b - .5 : .5 - b) * 2, z * .93, 0, ob); return [q, b === .5 ? "#a8434a" : M("#e8c488", "#b9545a", a * 1.5), b === .5 ? 5 : ob ? 5 : 6]; }, () => [0, 0, z]);
    }
    if (!offen) return;
    for (const ob of [true, false]) flaeche(10, 4, (a, b) => { const t = a * .80; return [ort(t, (b * 2 - 1) * .92, (ob ? 1 : -1) * .02, ob), M("#8a2a34", "#dc7a70", a * 1.1), ob ? 5 : 6]; }, () => [-sa * (ob ? -1 : 1), ca * (ob ? -1 : 1), .5]);
  };
  const BRAUN = "#4a3f34";
  /* bräunlich matt: alle Farben einer Zeichnung Richtung Braun, ohne Glanz */
  const matt = (g, wie = .13, ton = BRAUN) => { if (g.c === undefined) g = { c: g }; const c = g.c; return { ...g, glanz: 0, c: typeof c === "function" ? (t, q) => V.mix(F(c(t, q)), F(ton), wie) : V.mix(F(c), F(ton), wie) }; };
  Vogel.jung = (vorlage, eigen) => ({ ...vorlage, singt: true, zusatz: maul, ...eigen,
    bilder(l) {
      /* x6 und x7 sehen aus dem Stamm heraus zum Betrachter (der ganze Vogel ist gedreht), x7 mit geschlossenem Schnabel */
      const S = this.haltungen.sitz, k = { gier: -14, neig: 3, kipp: this.stamm }, vorn = { ...k, gier: -48 }, bild = (id, nick, schnabel, gier = 0, blick = k) => ({ id, haltung: { ...S, nick, schnabel, gier }, blick });
      return [...vorlage.bilder.call(this, l).map(b => b.id === "s5" ? bild("s5", -62, 24) : b), bild("x5", -70, 44), bild("x6", -80, 42, -15, vorn), bild("x7", -80, 0, -15, vorn)];
    },
  });
  Vogel.jung.matt = matt;

  const A = ARTEN.buntspecht;
  art("buntspecht-jung", Vogel.jung(A, { name: "Buntspecht, Jungvogel",
    schnabel: { ...A.schnabel, laenge: 2.35, farbe: t => M("#757a7e", "#3b3f44", t) }, auge: { ...A.auge, farbe: "#35241c", pupille: .5 },
    farbe(p) { return Vogel.fein(this, p, p => {
      const { v, kx, ky, kz, w, s, x } = p;
      if (s < .22 && v < .35) return { c: M("#d99a90", "#cf8c84", w), b: .36 };
      if (s > .60) {
        /* roter Scheitel von der Stirn bis zum Hinterkopf, rundum schwarz gerahmt */
        if (ky > .50 + Math.max(0, kx - .4) * .25 && kx < .82 && kx > -.85 && kz < .72) return { c: M("#c4362c", "#a92c26", w), b: .32, l: 1.08, heb: .18 };
        if (ky > .34 && kx < .80 && kx > -1.3) return { c: "#1c1b1d", b: .32 };
        if (linie([[.85, -.40], [.1, -.62], [-.8, -.80], [-1.3, -.55], [-1.5, .1]], kx, ky, .14) > .5 || linie([[-.8, -.80], [-1.0, -1.5], [-.7, -2.1]], kx, ky, .15) > .5) return { c: "#262322", b: .34 };
        if (kx > .68 && ky > -.05) return { c: "#c4b294", b: .3 };
        if (kx < -1.2 && v > .1) return { c: "#211f21", b: .36 };
        if (ky > -.75) return { c: M("#ded8c8", "#d0c8b6", w), b: .36 };
      }
      if (v > .22) return { c: M("#26221f", "#2d2824", w) };
      return { c: M("#cfc2a9", "#bfb198", w), muster: s > .22 && s < .58 && v > -.55 && w > .6 ? ["#5a4c40", 1, .16] : null, b: .4, l: 1.06 };
    }); },
    schwinge(g, i, n, seite) { const o = A.schwinge.call(this, g, i, n, seite); return seite === "u" ? o : matt(o); },
  }));
}
