/* braucht: waldkauz */
/* Sperlingskauz. 17 cm, Spannweite 35 cm. Kaum größer als ein Star: kleiner flacher Kopf, kleine gelbe Augen, kurze weiße Brauen, dunkelbraune Oberseite mit feinen hellen Punkten,
   weißliche Unterseite mit braunen Längsstrichen, verhältnismäßig langer Schwanz mit schmalen hellen Binden */
{
  /* Kopf samt Gesichtswülsten um seine Mitte vergrößern (f) und setzen (dy), sonst rutschen die Augen in die Stirnkerbe */
  const kopfMass = (W, f, dy, breit) => { const K = W.kette[6]; return { kette: W.kette.map((k, i) => i === 6 ? [k[0], k[1] + dy, k[2] * f, breit] : i === 5 ? [k[0], k[1] + dy * .45, k[2] * (1 + (f - 1) * .6), k[3]] : i ? [k[0] + (i < 4 ? .02 : 0), k[1], k[2] * (i < 4 ? 1.15 : .97), k[3] * 1.02] : k), plus: W.plus.map((e, i) => { if (!i) return e; const [x, y, z, rx, ry, rz, k, minus] = e; return [K[0] + (x - K[0]) * f, K[1] + dy + (y - K[1]) * f, z * f, rx * f, ry * f, rz * f, k * f, minus]; }) }; };
  const m = .43, W = skaliert(ARTEN.waldkauz, m);
  /* Schwingen dunkel mit Reihen kleiner heller Flecken, Schwanz mit schmalen Binden, nicht jede Decke getupft */
  const a = eule(m, { schleier: ["#7a6a59", "#c4bbaa"], rand: "#5a4534", braue: "#ece8dd", braueBreit: .075, augenring: "#54443a", augenweit: .28, randAb: .54, randBreit: .07, kehle: "#e6e2d8", ober: ["#4f3a2b", "#624a36"], kopfmuster: ["#d9cfbc", 8, .075], ruecken: ["#ddd4c1", 8, .075], strich: "#4a3424", saum: "#6f543c", unter: ["#e6e2d8", "#d9d4c7"], brust: ["#5d4432", 1, .28], bauch: ["#5d4432", 1, .22], schwinge: "#4d3a2c", band: "#d3c8b2", unten: "#d8cdb9" }, {
    name: "Sperlingskauz", latein: "Glaucidium passerinum", laenge: 17, groesse: 42, nah: 4.4,
    auge: { lid: { farbe: "#4d3b2d", oben: .42, neig: .20 }, farbe: "#e6bd24", ring: "#2a1e14", pupille: .38, r: .20 }, schnabel: { farbe: () => "#c9bd6e" }, bein: { hose: 1.15, hoseFeder: 1.0, hoseFarbe: "#d8d0c1", farbe: "#c2ac5c" },
    ...kopfMass(W, .92, .15, 1.12), schwanz: { laengen: [5.2, 5.2, 5.1, 5.0, 4.9, 4.7], breite: 1.7 },
  }), alt = a.schwinge;
  a.schwinge = function (g, i, n, seite) {
    if (seite === "u") return alt.call(this, g, i, n, seite);
    if (g === "ST") return { c: t => Math.sin(t * 27) > .72 ? "#d9d0bd" : "#46332a" };
    if (g === "HS" || g === "AS" || g === "TF") return { c: (t, q) => t > .2 && q > .2 && Math.sin(t * 19) > .72 ? "#d9cfba" : "#46332a" };
    return i % 3 ? { c: M("#4f3a2b", "#5f4633", i % 4 / 4), saum: ["#6f543c", .07] } : { c: (t, q) => Math.hypot((t - .7) * 3.2, q - .25) < .62 ? "#e2dac8" : "#513c2d" };
  };
  /* „Zweites Gesicht“: zwei dunkle Flecken mit hellem Rand am Hinterkopf */
  const haut = a.farbe;
  a.farbe = function (p) {
    if (p.s > .74 && p.kx < -.35) { const d = Math.hypot((p.kz - .40) * .9, p.ky - .10); if (d < .17) return { c: "#1f150f", b: .32 }; if (d < .30) return { c: M("#e6e0d2", "#cfc5b2", p.w), b: .3 }; }
    return haut.call(this, p);
  };
  art("sperlingskauz", a);
}
