/* Arbeitsblatt – Erklärungen mit Pfeilen für Aufgabenformate mit fester Regel
   Zwei Arten (Feld „Erklärung“ beim Baustein): Erklärkasten mit Mini-Beispiel über der Aufgabe, oder Pfeile am ersten Element.
   Regeln nach PIKAS bzw. den jeweiligen Bausteinen (Zahlenmauer, Rechendreieck, Rechenquadrat mit Ohren, Mal-Plus-Haus,
   Zahlenhaus, Zauberquadrat, Zauberdreieck, Rechentabelle, Zahlengitter, Zahlenkette). */
(() => {
"use strict";
const { txt, satz, S, FARBE, PT, r2 } = AB;
const BLAU = "#2d6cdf", HELL = "#eef4fd", RAND = "#9cbbe9";

/* Zeichenhilfen: Rechenzeichen im Kreis und Pfeil */
function marke(x, y, z, fam, rr = 1.6) {
  const mal = z === "·";
  return S.kreis(x, y, rr, { fill: "#fff", farbe: BLAU, d: .35 }) + (mal ? S.kreis(x, y, rr * .17, { fill: BLAU, farbe: BLAU, d: .1 }) : `<path d="M${r2(x - rr * .5)} ${r2(y)}H${r2(x + rr * .5)}M${r2(x)} ${r2(y - rr * .5)}V${r2(y + rr * .5)}" stroke="${BLAU}" stroke-width="${r2(rr * .17)}" stroke-linecap="round" fill="none"/>`);
}
function pfeil(x1, y1, x2, y2, o = {}) {
  const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, sp = o.spitze || 1.6, b = sp * .45;
  const ex = x2 - ux * sp, ey = y2 - uy * sp, f = o.farbe || BLAU;
  return S.linie(x1, y1, ex, ey, { farbe: f, d: o.d || .4 }) + `<path d="M${r2(x2)} ${r2(y2)}L${r2(ex - uy * b)} ${r2(ey + ux * b)}L${r2(ex + uy * b)} ${r2(ey - ux * b)}Z" fill="${f}"/>`;
}
AB.erkl = { marke, pfeil, BLAU };

/* Mini-Bausteine für die Kästen (Maße in mm, Ursprung oben links) */
const U = 7;
const feld = (x, y, w, h, t, fam, o = {}) => S.rect(x, y, w, h, { d: .3, fill: o.fill || "#fff", farbe: FARBE.linie, rx: o.rx || 0 }) + (t !== "" && t != null ? txt(x + w / 2, y + h / 2 + 1.25, String(t), { fam, size: 9, anchor: "mitte", farbe: o.farbe || FARBE.tinte, ohneTx: true }) : "");
const Z = {
  zahlenmauer: {
    text: () => "Addiere zwei Steine, die nebeneinander liegen. Das Ergebnis steht im Stein darüber.",
    bild(d, fam) {
      const bw = 9, bh = 6.2, oy = 1;
      let s = feld(bw / 2, oy, bw, bh, 8, fam) + feld(0, oy + bh, bw, bh, 3, fam) + feld(bw, oy + bh, bw, bh, 5, fam);
      s += pfeil(bw, oy + bh + bh * .3, bw, oy + bh * .62) + marke(bw, oy + bh + bh * .62, "+", fam);
      return { svg: s, w: 2 * bw, h: oy + 2 * bh };
    },
  },
  rechendreieck: {
    text: () => "Addiere die zwei Zahlen innen an einer Seite. Das Ergebnis steht außen an dieser Seite.",
    bild(d, fam) {
      const sd = 26, hd = sd * Math.sqrt(3) / 2, A = [sd / 2, 0], B = [0, hd], C = [sd, hd], G = [sd / 2, hd * 2 / 3];
      const mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], fM = (E, P, Q) => { const a = mid(E, P), b = mid(E, Q); return [(E[0] + a[0] + b[0] + G[0]) / 4, (E[1] + a[1] + b[1] + G[1]) / 4]; };
      let s = `<path d="M${A.join(" ")}L${B.join(" ")}L${C.join(" ")}Z" fill="#fff" stroke="${FARBE.linie}" stroke-width=".35" stroke-linejoin="round"/>`;
      for (const M of [mid(A, B), mid(B, C), mid(C, A)]) s += S.linie(G[0], G[1], M[0], M[1], { d: .3 });
      const fb = fM(B, C, A), fc = fM(C, A, B), fa = fM(A, B, C);
      s += txt(fa[0], fa[1] + 1.2, "2", { fam, size: 9, anchor: "mitte", ohneTx: true }) + txt(fb[0], fb[1] + 1.2, "4", { fam, size: 9, anchor: "mitte", ohneTx: true }) + txt(fc[0], fc[1] + 1.2, "5", { fam, size: 9, anchor: "mitte", ohneTx: true });
      const M = mid(B, C), bw = 9, bh = 6.2;
      s += feld(M[0] - bw / 2, hd + 3.2, bw, bh, 9, fam) + marke(M[0], hd - 3.2, "+", fam) + pfeil(M[0], hd - 1, M[0], hd + 3);
      return { svg: s, w: sd, h: hd + 3.2 + bh };
    },
  },
  rechenquadrat: {
    text: () => "Addiere die Zahlen, die untereinander stehen. Das Ergebnis steht im Ohr auf dieser Seite.",
    bild(d, fam) {
      const k = U, r0 = k * .85, ox = r0 + 1, oy = .5, my = oy + k;
      const ohr = (x, rechts) => `<path d="M${r2(x)} ${r2(my - r0)}A${r2(r0)} ${r2(r0)} 0 0 ${rechts ? 1 : 0} ${r2(x)} ${r2(my + r0)}Z" fill="#fff" stroke="${FARBE.linie}" stroke-width=".35"/>`;
      let s = ohr(ox, false) + ohr(ox + 2 * k, true) + S.rect(ox, oy, 2 * k, 2 * k, { d: .35, fill: "#fff" }) + S.linie(ox + k, oy, ox + k, oy + 2 * k, { d: .3 }) + S.linie(ox, oy + k, ox + 2 * k, oy + k, { d: .3 });
      [[2, 5], [4, 3]].forEach((row, r) => row.forEach((v, j) => { s += txt(ox + j * k + k / 2, oy + r * k + k / 2 + 1.2, String(v), { fam, size: 9, anchor: "mitte", ohneTx: true }); }));
      s += txt(ox - r0 * .48, my + 1.2, "6", { fam, size: 9, anchor: "mitte", ohneTx: true }) + txt(ox + 2 * k + r0 * .48, my + 1.2, "8", { fam, size: 9, anchor: "mitte", ohneTx: true });
      s += marke(ox + k / 2, oy + k, "+", fam) + pfeil(ox + k / 2 - 2.3, my, ox + .1, my);
      return { svg: s, w: 2 * k + 2 * r0 + 2, h: 2 * k + 1 };
    },
  },
  malplushaus: {
    text: () => "Nimm zwei Kellerzahlen, die nebeneinander liegen, mal: Das Ergebnis steht in der Wohnung darüber. Die beiden Wohnungen zusammen ergeben das Dach.",
    bild(d, fam) {
      const kw = 7.5, hw = 3 * kw, bh = 6.2, dachH = 12;
      let s = S.pfad(`M-1 ${dachH}L${hw / 2} .5L${hw + 1} ${dachH}Z`, { d: .35, fill: "#fff" });
      s += feld(hw / 2 - 5, dachH - bh - .4, 10, bh - .4, 18, fam) + feld(0, dachH, hw / 2, bh, 6, fam) + feld(hw / 2, dachH, hw / 2, bh, 12, fam);
      [2, 3, 4].forEach((v, i) => { s += feld(i * kw, dachH + bh, kw, bh, v, fam, { fill: "#f3ede3" }); });
      s += marke(kw, dachH + bh + bh * .5, "·", fam) + marke(2 * kw, dachH + bh + bh * .5, "·", fam);
      s += marke(hw / 2, dachH + bh * .5, "+", fam) + pfeil(hw / 2, dachH + bh * .5 - 2.3, hw / 2, dachH - bh * .45);
      return { svg: s, w: hw, h: dachH + 2 * bh };
    },
  },
  zahlenhaus: {
    text: () => "In jedem Stockwerk ergeben die beiden Zahlen zusammen die Dachzahl.",
    bild(d, fam) {
      const w = 18, bh = 6.2, dachH = 8;
      let s = S.pfad(`M-1 ${dachH}L${w / 2} 0L${w + 1} ${dachH}Z`, { d: .35, fill: "#fff" }) + txt(w / 2, dachH - 1.6, "10", { fam, size: 9, anchor: "mitte", ohneTx: true });
      [[3, 7], [6, 4]].forEach(([a, b], r) => { s += feld(0, dachH + r * bh, w / 2, bh, a, fam) + feld(w / 2, dachH + r * bh, w / 2, bh, b, fam); });
      s += marke(w / 2, dachH + bh * .5, "+", fam) + `<path d="M${r2(w + 1.5)} ${r2(dachH + bh * .5)}C${r2(w + 6)} ${r2(dachH)} ${r2(w + 5)} ${r2(dachH - 4)} ${r2(w * .72)} ${r2(dachH - 4.2)}" fill="none" stroke="${BLAU}" stroke-width=".4"/>` + pfeil(w * .78, dachH - 4.3, w * .66, dachH - 4.1);
      return { svg: s, w: w + 6, h: dachH + 2 * bh };
    },
  },
  zauberquadrat: {
    text: () => "In jeder Zeile, jeder Spalte und in beiden Diagonalen ergibt sich dieselbe Summe – die Zauberzahl.",
    bild(d, fam) {
      const k = 6.2, q = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];
      let s = "";
      q.forEach((row, r) => row.forEach((v, j) => { s += feld(j * k, r * k, k, k, v, fam); }));
      s += pfeil(3 * k + .8, k * .5, 3 * k + 4.5, k * .5) + txt(3 * k + 5.2, k * .5 + 1.2, "15", { fam, size: 8.5, farbe: BLAU, ohneTx: true });
      s += pfeil(k * .5, 3 * k + .8, k * .5, 3 * k + 4.2) + txt(k * .5, 3 * k + 7.6, "15", { fam, size: 8.5, anchor: "mitte", farbe: BLAU, ohneTx: true });
      s += pfeil(3 * k - .5, 3 * k - .5, 3 * k + 3.2, 3 * k + 3.2) + txt(3 * k + 3.6, 3 * k + 6.6, "15", { fam, size: 8.5, farbe: BLAU, ohneTx: true });
      return { svg: s, w: 3 * k + 10, h: 3 * k + 8 };
    },
  },
  zauberdreieck: {
    text: () => "Auf jeder Seite ergeben die Zahlen zusammen dieselbe Summe – die Zaubersumme.",
    bild(d, fam) {
      const r = 3, P = [[13, 3], [3.5, 21], [22.5, 21]], M = [[8.25, 12], [13, 21], [17.75, 12]], wE = [1, 3, 5], wM = [6, 2, 4];
      let s = `<path d="M${P[0].join(" ")}L${P[1].join(" ")}L${P[2].join(" ")}Z" fill="none" stroke="${RAND}" stroke-width=".35"/>`;
      [...P.map((p, i) => [p, wE[i]]), ...M.map((p, i) => [p, wM[i]])].forEach(([p, v]) => { s += S.kreis(p[0], p[1], r, { fill: "#fff", d: .35 }) + txt(p[0], p[1] + 1.2, String(v), { fam, size: 9, anchor: "mitte", ohneTx: true }); });
      s += txt(13, 27.5, "1 + 6 + 3 = 10", { fam, size: 8, anchor: "mitte", farbe: BLAU, ohneTx: true });
      return { svg: s, w: 26, h: 28.5 };
    },
  },
  rechentabelle: {
    text: d => d.op === "·" ? "Nimm die Zahl oben und die Zahl links mal. Das Ergebnis steht im Feld, wo sich Zeile und Spalte kreuzen." : "Addiere die Zahl oben und die Zahl links. Das Ergebnis steht im Feld, wo sich Zeile und Spalte kreuzen.",
    bild(d, fam) {
      const k = 7, op = d.op === "·" ? "·" : "+", f = (a, b) => op === "·" ? a * b : a + b;
      let s = feld(0, 0, k, k, op, fam, { fill: "#eef1f4" }) + feld(k, 0, k, k, 2, fam, { fill: "#eef1f4" }) + feld(2 * k, 0, k, k, 5, fam, { fill: "#eef1f4" }) + feld(0, k, k, k, 3, fam, { fill: "#eef1f4" }) + feld(0, 2 * k, k, k, 4, fam, { fill: "#eef1f4" });
      [[3, 2], [3, 5], [4, 2], [4, 5]].forEach(([l, o], i) => { s += feld((i % 2 + 1) * k, (Math.floor(i / 2) + 1) * k, k, k, i ? "" : f(l, o), fam); });
      s += pfeil(k * 1.5, k * .95, k * 1.5, k * 1.45) + pfeil(k * .95, k * 1.5, k * 1.4, k * 1.5);
      return { svg: s, w: 3 * k, h: 3 * k };
    },
  },
  zahlengitter: {
    text: () => "Nach rechts kommt immer dieselbe Pluszahl dazu, nach unten eine andere. Die Zielzahl steht unten rechts.",
    bild(d, fam) {
      const k = 7, g = [[2, 5, 8], [7, 10, 13], [12, 15, 18]];
      let s = "";
      g.forEach((row, r) => row.forEach((v, j) => { s += feld(j * (k + 4), r * (k + 3.5), k, k, v, fam, { fill: r === 2 && j === 2 ? "#fff6d6" : "#fff" }); }));
      s += pfeil(k + .4, k / 2, k + 3.6, k / 2) + txt(k + 2, -1, "+3", { fam, size: 7.5, anchor: "mitte", farbe: BLAU, ohneTx: true });
      s += pfeil(k / 2, k + .4, k / 2, k + 3.1) + txt(-2.2, k + 2.6, "+5", { fam, size: 7.5, anchor: "rechts", farbe: BLAU, ohneTx: true });
      return { svg: `<g transform="translate(5 2)">${s}</g>`, w: 3 * k + 13, h: 3 * k + 9 };
    },
  },
  zahlenkette: {
    text: () => "Addiere die zwei Zahlen davor. Das Ergebnis ist die nächste Zahl der Kette.",
    bild(d, fam) {
      const k = 7.5, v = [3, 4, 7, 11, 18];
      let s = "";
      v.forEach((z, i) => { s += feld(i * k, 3, k, k * .85, z, fam); });
      s += `<path d="M${r2(k * .5)} ${r2(2.6)}Q${r2(k * 1.25)} ${r2(-2.4)} ${r2(k * 2.3)} ${r2(2)}" fill="none" stroke="${BLAU}" stroke-width=".4"/>` + pfeil(k * 2.2, 1.6, k * 2.5, 2.8);
      s += marke(k, 3 + k * .425, "+", fam, 1.9);
      return { svg: s, w: 5 * k, h: 3 + k * .85 };
    },
  },
};
AB.ERKL = Z;

/* Erklärkasten über dem Baustein: Mini-Beispiel links, Text rechts (bei wenig Platz untereinander) */
function kasten(b, c) {
  const e = Z[b.typ]; if (!e) return null;
  const fam = c.fam, pad = 3, roh = e.bild(b, fam), text = e.text(b), sc = 1.35 * Math.max(.85, Math.min(1.25, c.size / 15));
  const bild = { w: roh.w * sc, h: roh.h * sc, svg: `<g transform="scale(${r2(sc * 1e3) / 1e3})">${roh.svg}</g>` };
  const neben = c.w - bild.w - 3 * pad >= 50;
  const tw = neben ? c.w - bild.w - 3 * pad : c.w - 2 * pad;
  const t = (AB.satzSprache || ((x, o) => satz(x, o)))(text, { w: tw, size: c.size * .85, fam, lh: 1.3, x0: 0, y0: 0 }, c);
  const h = neben ? Math.max(bild.h, t.h) + 2 * pad : bild.h + t.h + 3 * pad;
  let svg = S.rect(.2, .2, c.w - .4, h - .4, { fill: HELL, farbe: RAND, d: .35, rx: 2.5 });
  if (neben) { svg += `<g transform="translate(${r2(pad)} ${r2(pad + (h - 2 * pad - bild.h) / 2)})">${bild.svg}</g><g transform="translate(${r2(2 * pad + bild.w)} ${r2(pad + (h - 2 * pad - t.h) / 2)})">${t.svg}</g>`; }
  else { svg += `<g transform="translate(${r2((c.w - bild.w) / 2)} ${r2(pad)})">${bild.svg}</g><g transform="translate(${r2(pad)} ${r2(2 * pad + bild.h)})">${t.svg}</g>`; }
  return { h, svg };
}
/* einen gerenderten Baustein um den Erklärkasten ergänzen */
AB.mitErklaerung = (b, c, r) => {
  if (b.erkl !== "kasten" || !r) return r;
  const k = AB.txPause ? AB.txPause(() => kasten(b, c)) : kasten(b, c); if (!k) return r;
  const off = k.h + 3, sh = z => ({ ...z, y: (z.y || 0) + off });
  return { ...r, h: r.h + off, svg: k.svg + `<g transform="translate(0 ${r2(off)})">${r.svg}</g>`, br: (r.br || []).map(y => y + off), zonen: (r.zonen || []).map(sh) };
};
AB.erklArten = typ => Z[typ] ? (["zahlenmauer", "rechendreieck", "rechenquadrat", "malplushaus"].includes(typ) ? [["", "Aus"], ["element", "Am ersten"], ["kasten", "Erklärkasten"]] : [["", "Aus"], ["kasten", "Erklärkasten"]]) : null;
/* Pfeile direkt am ersten Element (Geometrie kommt aus der jeweiligen Renderfunktion) */
AB.erklEl = (typ, g) => {
  const f = g.fam;
  if (typ === "zahlenmauer") {
    const yy = g.oy + g.mh - g.bh, x = g.ox + g.bw, rr = Math.min(1.9, g.bh * .27), my = yy + g.bh * .55;
    return pfeil(x, my - rr, x, yy - g.bh * .17, { spitze: 1.3 }) + marke(x, my, "+", f, rr);
  }
  if (typ === "rechendreieck") {
    const { ox, oy, A, Bp, G, seite } = g, M = seite.M, P = [G[0] + (M[0] - G[0]) * .55, G[1] + (M[1] - G[1]) * .55];
    let nx = M[0] - G[0], ny = M[1] - G[1]; const l = Math.hypot(nx, ny); nx /= l; ny /= l;
    const rr = 2, s0 = [P[0] + nx * rr, P[1] + ny * rr], e = [M[0] + nx * (g.abst - .15), M[1] + ny * (g.abst - .15)];
    return pfeil(ox + s0[0], oy + s0[1], ox + e[0], oy + e[1], { spitze: 1.4 }) + marke(ox + P[0], oy + P[1], "+", f, rr);
  }
  if (typ === "rechenquadrat") {
    const { ox, oy, k, my } = g, rr = Math.min(2, k * .18), y = oy + k;
    if (Math.abs(y - my) < .1) return pfeil(ox + k / 2 - rr, y, ox + .15, y, { spitze: 1.3 }) + marke(ox + k / 2, y, "+", f, rr);
    return `<path d="M${r2(ox + k / 2 - rr * .8)} ${r2(y + rr * .6)}Q${r2(ox + k * .12)} ${r2(my)} ${r2(ox + 1.4)} ${r2(my)}" fill="none" stroke="${BLAU}" stroke-width=".4"/>` + pfeil(ox + 1.5, my, ox + .15, my, { spitze: 1.3 }) + marke(ox + k / 2, y, "+", f, rr);
  }
  if (typ === "malplushaus") {
    const { ox, oy, kw, hw, bh, dachH } = g, rr = Math.min(1.8, bh * .21), yk = oy + dachH + bh * 1.5, yw = oy + dachH + bh * .5;
    return marke(ox + kw, yk, "·", f, rr) + marke(ox + 2 * kw, yk, "·", f, rr) + pfeil(ox + hw / 2, yw - rr, ox + hw / 2, oy + dachH - .9, { spitze: 1.3 }) + marke(ox + hw / 2, yw, "+", f, rr);
  }
  return "";
};

/* Feld „Erklärung“ und Erklärkasten an die Bausteine hängen */
for (const typ of Object.keys(Z)) {
  const def = AB.B[typ]; if (!def || def.erklDran) continue; def.erklDran = true;
  const arten = AB.erklArten(typ), w = def.f.findIndex(x => x.t === "wuerfel");
  def.f.splice(w < 0 ? def.f.length : w, 0, { t: "wahl", k: "erkl", l: "Erklärung", o: arten, std: "" });
  const orig = def.render;
  def.render = function (d, c) { return AB.mitErklaerung(d, c, orig.call(this, d, c)); };
}
})();
