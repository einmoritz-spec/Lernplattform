/* Arbeitsblatt – Merkkästen Mathematik: Regel mit Beispielrechnung (Vorbild: blaue Merkkästen in Duden „150 Rechenübungen“).
   Der Baustein „Merkkasten“ (typ mregel) steht nicht in der Bausteinliste; man erreicht ihn über die Sammlung
   „Arbeitsblätter“ eines Mathe-Bereichs (Ansicht „Regeln“) und als ersten Baustein jedes fertigen Blatts.
   AB.MREGELN[id] = { titel, text, bsp: [Zeile …], bereich, gruppe, kl, q, s }
   Eine bsp-Zeile ist ein Block oder eine Liste von Blöcken (nebeneinander). Blöcke:
     { z: [ … ] }  Rechenzeilen: Ziffern und Rechenzeichen stehen in gleicher Breite untereinander (rechts: true = rechtsbündig)
     { t: [ … ] }  Textzeilen (umbrechend)
     k: "…"        Beschriftung über dem Block (blau, wie „Lösungsweg 1:“ im Buch)
     { fig: "tabelle", zellen, kopf, kopfSp } · { fig: "hundertertafel" } · { fig: "hunderterfeld" }
     { fig: "strahl", von, bis, schritt, beschr, marken: [[wert, text]], pfeil } · { fig: "punkte", r, s }
     { fig: "gruppen", n, je } · { fig: "zeit", a, b, mitte, unterA, unterB } · { fig: "mauer", reihen }
     { fig: "bruch", ende, teile, einheit, pfeile: [[zähler, nenner]] }
   Zeilen-Auszeichnung: "--" Strich über die Blockbreite · "_" am Anfang: unterstrichen · "^" am Anfang: kleine
   Übertragsziffern · **fett** · {c|blau}. Titel und Text werden übersetzt (sprachen-neu-dre.js), Beispiele bleiben deutsch. */
(() => {
"use strict";
const { txt, txtBreite, S, FARBE, PT, r2, baustein } = AB;
const BAND = "#c7e5f7", HELL = "#e7f4fc", BLAU = "#1a8fcf", PUNKT = "#29a3e0";
const R = AB.MREGELN = AB.MREGELN || {};
AB.mregel = (id, r) => { R[id] = { ...r, id }; return id; };

/* ---------- Zeilen ---------- */
/* Text in Läufe: **fett** und {c|blau} */
const laeufe = t => String(t).split(/(\*\*[^*]+\*\*|\{c\|[^}]+\})/).filter(Boolean).map(p => p.startsWith("**") ? { t: p.slice(2, -2), b: true } : p.startsWith("{c|") ? { t: p.slice(3, -1), farbe: BLAU } : { t: p });
const ohne = t => String(t).replace(/\*\*/g, "").replace(/\{c\|([^}]*)\}/g, "$1");
/* Rechenzeile in Kästchenbreite: Ziffern, Rechenzeichen, Leerzeichen gleich breit; Buchstaben (Einheiten) natürlich breit */
const ZELLE = /^[0-9+\-−·:=<>≈?()., ]$/;
/* Wörter samt direkt folgendem Doppelpunkt/Komma/Punkt („aber:“) bleiben zusammen */
const TOK = /[A-Za-zÄÖÜäöüß€½¼¾⅛⅕][^0-9+\-−·:=<>≈?()., ]*[:.,]?|[0-9+\-−·:=<>≈?()., ]|[^0-9+\-−·:=<>≈?()., ]+/g;
function monoMass(z, o) {
  const a = txtBreite("0", o) * .98; let w = 0;
  for (const l of laeufe(z)) for (const tok of l.t.match(TOK) || []) w += ZELLE.test(tok) ? (tok === "," || tok === "." ? a * .45 : a) : txtBreite(tok, { ...o, b: l.b });
  return { w, a };
}
function monoZeile(z, x0, bl, o) {
  const { a } = monoMass(z, o); let x = x0, svg = "";
  for (const l of laeufe(z)) for (const tok of l.t.match(TOK) || []) {
    if (tok === "," || tok === ".") { svg += txt(x, bl, tok, { ...o, b: l.b, farbe: l.farbe || o.farbe }); x += a * .45; }
    else if (ZELLE.test(tok)) { if (tok !== " ") svg += txt(x + a / 2, bl, tok === "-" ? "−" : tok, { ...o, b: l.b, farbe: l.farbe || o.farbe, anchor: "mitte" }); x += a; }
    else { svg += txt(x, bl, tok, { ...o, b: l.b, farbe: l.farbe || o.farbe }); x += txtBreite(tok, { ...o, b: l.b }); }
  }
  return svg;
}
/* ein Block → { w (natürliche Breite), h, zeichne(x, y, w) } */
function block(b, c, max) {
  const fam = c.fam, sz = c.size * .9, o = { fam, size: sz }, d = sz * PT, lh = d * 1.42;
  const kopf = b.k ? { h: lh, svg: (x, y) => txt(x, y + d * .95, b.k, { ...o, farbe: BLAU }) } : null, kh = kopf ? kopf.h : 0, kw = b.k ? txtBreite(b.k, o) : 0;
  const mitKopf = (w, h, zeichne) => ({ w: Math.max(w, kw), h: h + kh, zeichne: (x, y, ww) => (kopf ? kopf.svg(x, y) : "") + zeichne(x, y + kh, ww) });
  /* Text und Rechenzeilen in einem Block: untereinander */
  if (b.t && b.z && b.z.length) {
    const o1 = block({ t: b.t }, c, max), o2 = block({ z: b.z, rechts: b.rechts }, c, max), gap = d * .2;
    return mitKopf(Math.max(o1.w, o2.w), o1.h + gap + o2.h, (x, y, ww) => o1.zeichne(x, y, ww) + o2.zeichne(x, y + o1.h + gap, ww));
  }
  if (b.z && b.z.length) {
    const zeilen = b.z.map(z => { const klein = z.startsWith("^"), unter = z.startsWith("_"), t = klein || unter ? z.slice(1) : z; return { t, klein, unter, strich: z === "--" }; });
    const masse = zeilen.map(z => z.strich ? { w: 0 } : monoMass(z.t, { ...o, size: z.klein ? sz * .62 : sz }));
    const w = Math.max(8, ...masse.map(m => m.w)), hz = z => z.strich ? d * .45 : z.klein ? d * .8 : lh;
    const h = zeilen.reduce((s, z) => s + hz(z), 0);
    return mitKopf(w, h, (x, y) => {
      let svg = "", yy = y;
      zeilen.forEach((z, i) => {
        if (z.strich) { svg += S.linie(x, yy + d * .2, x + w, yy + d * .2, { d: .3, farbe: FARBE.tinte }); yy += hz(z); return; }
        const zs = z.klein ? sz * .62 : sz, xs = b.rechts ? x + w - masse[i].w : x, bl = yy + (z.klein ? d * .7 : d * 1.02);
        svg += monoZeile(z.t, xs, bl, { fam, size: zs, farbe: FARBE.tinte });
        if (z.unter) svg += S.linie(xs, bl + d * .28, xs + masse[i].w, bl + d * .28, { d: .3, farbe: FARBE.tinte });
        yy += hz(z);
      });
      return svg;
    });
  }
  if (b.t) {
    const tw = Math.min(max, Math.max(...b.t.map(t => txtBreite(ohne(t), o))) + 1);
    const satzVon = (t, x, y) => AB.txPause(() => AB.satz(laeufe(t), { w: tw, size: sz, fam, lh: 1.32, x0: x, y0: y }));
    const hs = b.t.map(t => satzVon(t, 0, 0).h);
    return mitKopf(tw, hs.reduce((a, h) => a + h + d * .25, 0), (x, y) => { let yy = y, svg = ""; b.t.forEach((t, i) => { svg += satzVon(t, x, yy).svg; yy += hs[i] + d * .25; }); return svg; });
  }
  const f = FIG[b.fig];
  if (f) { const r = f(b, c, max, o); return mitKopf(r.w, r.h, (x, y) => `<g transform="translate(${r2(x)} ${r2(y)})">${r.svg}</g>`); }
  return { w: 0, h: 0, zeichne: () => "" };
}

/* ---------- Abbildungen ---------- */
const FIG = {
  tabelle(b, c, max, o) {
    const Z = b.zellen, sp = Math.max(...Z.map(r => r.length)), d = o.size * PT, pad = 1.6;
    const bw = Array.from({ length: sp }, (_, j) => Math.max(b.min || 7, ...Z.map(r => (String(r[j] ?? "").split("\n").reduce((m, t) => Math.max(m, txtBreite(ohne(t), { ...o, b: /\*\*/.test(t) })), 0)) + 2 * pad)));
    let s = bw.reduce((a, x) => a + x, 0); if (s > max) { const f = max / s; bw.forEach((x, i) => bw[i] = x * f); s = max; }
    const zh = Z.map(r => Math.max(...r.map(t => String(t ?? "").split("\n").length)) * d * 1.25 + d * .9);
    let svg = "", y = 0;
    Z.forEach((r, i) => {
      let x = 0;
      for (let j = 0; j < sp; j++) {
        const kopf = (b.kopf && i === 0) || (b.kopfSp && j === 0) || (b.kopfZeilen || []).includes(i);
        svg += S.rect(x, y, bw[j], zh[i], { d: .3, farbe: BLAU, fill: "#fff" });
        String(r[j] ?? "").split("\n").forEach((t, k, a) => { svg += txt(x + bw[j] / 2, y + zh[i] / 2 + d * .35 + (k - (a.length - 1) / 2) * d * 1.25, ohne(t), { ...o, anchor: "mitte", b: /\*\*/.test(t), farbe: kopf ? BLAU : FARBE.tinte }); });
        x += bw[j];
      }
      y += zh[i];
    });
    return { w: s, h: y, svg };
  },
  hundertertafel(b, c, max, o) {
    const k = Math.min(6.4, max / 10), fs = Math.min(o.size * .82, k * .46 / PT);
    let svg = "";
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10), s = i % 10, grau = (r < 5) === (s < 5);
      svg += S.rect(s * k, r * k, k, k, { d: .25, farbe: "#8a939d", fill: grau ? "#d9dde1" : "#fff" }) + txt(s * k + k / 2, r * k + k * .66, String(i + 1), { fam: c.fam, size: fs, anchor: "mitte" });
    }
    svg += S.linie(5 * k, 0, 5 * k, 10 * k, { d: .55, farbe: PUNKT }) + S.linie(0, 5 * k, 10 * k, 5 * k, { d: .55, farbe: PUNKT });
    return { w: 10 * k, h: 10 * k, svg };
  },
  hunderterfeld(b, c, max) {
    const k = Math.min(3.4, max / 11), lu = k * .5, rr = k * .36;
    let svg = S.rect(0, 0, 10 * k + lu, 10 * k + lu, { d: .3, farbe: "#8a939d", fill: "#fff" });
    for (let r = 0; r < 10; r++) for (let s = 0; s < 10; s++) svg += S.kreis(s * k + k / 2 + (s >= 5 ? lu : 0), r * k + k / 2 + (r >= 5 ? lu : 0), rr, { fill: PUNKT, farbe: "none" });
    return { w: 10 * k + lu, h: 10 * k + lu, svg };
  },
  strahl(b, c, max, o) {
    const n = Math.round((b.bis - b.von) / b.schritt), w = Math.min(max, b.breite || max), x0 = 2, x1 = w - (b.pfeil === false ? 2 : 6), dx = (x1 - x0) / n, d = o.size * PT * .9, y = (b.marken?.length ? d * 1.6 : 0) + 3;
    let svg = S.linie(x0 - 1, y, b.pfeil === false ? x1 + 1 : x1 + 5, y, { d: .4, farbe: FARBE.tinte });
    if (b.pfeil !== false) svg += S.pfad(`M${r2(x1 + 3)} ${r2(y - 1.4)}L${r2(x1 + 5.2)} ${r2(y)}L${r2(x1 + 3)} ${r2(y + 1.4)}`, { d: .4, farbe: FARBE.tinte });
    const zahl = v => v >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(v);
    for (let i = 0; i <= n; i++) {
      const xx = x0 + i * dx, gross = i % (b.beschr || 1) === 0, mittel = !gross && b.mitte && i % b.mitte === 0;
      svg += S.linie(xx, y - (gross ? 2.2 : mittel ? 1.7 : 1.1), xx, y + (gross ? 2.2 : mittel ? 1.7 : 1.1), { d: gross ? .35 : .22, farbe: FARBE.tinte });
      if (gross && (!b.nur || b.nur.includes(b.von + i * b.schritt))) svg += txt(xx, y + 2.4 + d, zahl(b.von + i * b.schritt), { fam: c.fam, size: o.size * .8, anchor: "mitte", farbe: BLAU });
    }
    (b.marken || []).forEach(([v, t]) => { const xx = x0 + (v - b.von) / b.schritt * dx; svg += S.linie(xx, y - 1.6, xx, y + 1.6, { d: .35, farbe: FARBE.tinte }) + txt(xx + .6, y - 2.2, t ?? String(v), { fam: c.fam, size: o.size * .8, farbe: BLAU }); });
    return { w, h: y + 3 + d * 1.3, svg };
  },
  punkte(b) {
    const k = 3.6; let svg = "";
    for (let r = 0; r < b.r; r++) for (let s = 0; s < b.s; s++) svg += S.kreis(s * k + k / 2, r * k + k / 2, k * .4, { fill: PUNKT, farbe: "none" });
    return { w: b.s * k, h: b.r * k, svg };
  },
  gruppen(b) {
    const gw = 17, gh = 13, gap = 3; let svg = "";
    for (let g = 0; g < b.n; g++) {
      const ox = g * (gw + gap);
      svg += `<ellipse cx="${r2(ox + gw / 2)}" cy="${r2(gh / 2)}" rx="${r2(gw / 2)}" ry="${r2(gh / 2)}" fill="none" stroke="#6b7680" stroke-width=".3"/>`;
      for (let i = 0; i < b.je; i++) { const a = i / b.je * Math.PI * 2 + g, rr = i % 2 ? 2.6 : 4.4; svg += S.kreis(ox + gw / 2 + Math.cos(a) * rr * 1.3, gh / 2 + Math.sin(a) * rr * .8, 1.15, { fill: PUNKT, farbe: "none" }); }
    }
    return { w: b.n * gw + (b.n - 1) * gap, h: gh, svg };
  },
  zeit(b, c, max, o) {
    const d = o.size * PT, fo = { fam: c.fam, size: o.size * .9 }, bw = Math.max(txtBreite(b.a, fo), txtBreite(b.b, fo)) + 4, bh = d * 1.7, w = Math.min(max, b.breite || max);
    let svg = S.rect(0, 0, bw, bh, { d: .35, farbe: BLAU, fill: "#fff" }) + txt(bw / 2, bh * .68, b.a, { ...fo, anchor: "mitte", farbe: BLAU })
      + S.rect(w - bw, 0, bw, bh, { d: .35, farbe: BLAU, fill: "#fff" }) + txt(w - bw / 2, bh * .68, b.b, { ...fo, anchor: "mitte", farbe: BLAU });
    const ya = bh / 2 + (b.mitteOben ? 0 : 1.2);
    svg += S.linie(bw + 4, ya, w - bw - 4, ya, { d: .35, farbe: BLAU }) + S.pfad(`M${r2(w - bw - 6)} ${r2(ya - 1.2)}L${r2(w - bw - 4)} ${r2(ya)}L${r2(w - bw - 6)} ${r2(ya + 1.2)}`, { d: .35, farbe: BLAU });
    let h = bh;
    if (b.mitte) svg += txt(w / 2, bh + d * 1.1, b.mitte, { ...fo, size: o.size * .85, anchor: "mitte" });
    if (b.unterA) svg += txt(bw / 2, bh + d * 1.1, b.unterA, { ...fo, size: o.size * .85, anchor: "mitte" });
    if (b.unterB) svg += txt(w - bw / 2, bh + d * 1.1, b.unterB, { ...fo, size: o.size * .85, anchor: "mitte" });
    if (b.mitte || b.unterA) h += d * 1.5;
    return { w, h, svg };
  },
  mauer(b, c, max, o) {
    const R0 = b.reihen, n = R0[0].length, sw = 13, sh = 7; let svg = "";
    R0.forEach((reihe, r) => reihe.forEach((v, i) => { const x = (r * sw) / 2 + i * sw, y = (R0.length - 1 - r) * sh; svg += S.rect(x, y, sw, sh, { d: .35, farbe: BLAU, fill: "#fff" }) + (v !== "" && v != null ? txt(x + sw / 2, y + sh * .68, String(v), { fam: c.fam, size: o.size * .9, anchor: "mitte", farbe: r === R0.length - 1 && b.deckBlau !== false ? BLAU : FARBE.tinte }) : ""); }));
    return { w: n * sw, h: R0.length * sh, svg };
  },
  bruch(b, c, max, o) {
    /* Strecke von 0 bis „ende“ in gleiche Teile, darunter Pfeile für Bruchteile (¼, ½, ¾ …) */
    const w = Math.min(max, 92), x0 = 2, x1 = w - 8, t = b.teile || 4, dx = (x1 - x0) / t, d = o.size * PT * .85, fo = { fam: c.fam, size: o.size * .78 };
    let y = 2.5, svg = S.linie(x0, y, x1, y, { d: .45, farbe: BLAU });
    for (let i = 0; i <= t; i++) { svg += S.linie(x0 + i * dx, y - 2, x0 + i * dx, y + 2, { d: .4, farbe: BLAU }); if (b.alle || i === 0 || i === t) svg += txt(x0 + i * dx, y + 2.2 + d, b.alle ? b.alle[i] : i === 0 ? "0" : b.ende, { ...fo, anchor: "mitte", farbe: BLAU }); }
    y += 3 + d * 1.4;
    (b.pfeile || []).forEach(([z, nn]) => {
      const xe = x0 + (x1 - x0) * z / nn;
      svg += S.linie(x0, y, xe, y, { d: .35, farbe: FARBE.tinte }) + S.pfad(`M${r2(xe - 1.6)} ${r2(y - 1)}L${r2(xe)} ${r2(y)}L${r2(xe - 1.6)} ${r2(y + 1)}`, { d: .35, farbe: FARBE.tinte });
      svg += S.linie(xe, 2.5, xe, y, { d: .25, farbe: "#8a939d", strich: ".8 .8" }) + txt(xe + 1.2, y + d * .35, `${z}/${nn}${b.einheit ? " " + b.einheit : ""}`, fo);
      y += d * 1.5;
    });
    return { w, h: y, svg };
  },
};

/* ---------- der Kasten ---------- */
function kasten(r, c, farbe) {
  const w = c.w, pad = 3, tw = w - 2 * pad, fam = c.fam, sz = c.size * .92, d = sz * PT;
  const band = d * 2.1;
  const titel = AB.satzSprache(`**${r.titel}**`, { w: tw, size: sz, fam, x0: pad, y0: (band - d * 1.15) / 2, lh: 1.2 }, c, { schluessel: r.titel });
  let y = Math.max(band, titel.h + 1.6) + d * .55, svg = "";
  if (r.text) { const t = AB.satzSprache(laeufe(r.text), { w: tw, size: sz, fam, x0: pad, y0: y, lh: 1.32 }, c, { schluessel: ohne(r.text) }); svg += t.svg; y += t.h + d * .5; }
  for (const zeile of r.bsp || []) {
    /* {p: "…"}: weiterer Regeltext (übersetzt), über die ganze Breite */
    if (zeile && zeile.p) { const t = AB.satzSprache(laeufe(zeile.p), { w: tw, size: sz, fam, x0: pad, y0: y, lh: 1.32 }, c, { schluessel: ohne(zeile.p) }); svg += t.svg; y += t.h + d * .5; continue; }
    const bl = (Array.isArray(zeile) ? zeile : [zeile]), gap = 6, ein = zeile.ein ?? (Array.isArray(zeile) ? 0 : 5);
    const bs = bl.map(b => block(b, c, tw - ein));
    const summe = bs.reduce((a, b) => a + b.w, 0) + gap * (bs.length - 1);
    /* nebeneinander, wenn es passt: Lücken gleichmäßig; sonst untereinander */
    if (summe <= tw - ein) {
      const extra = bs.length > 1 && bl.some(b => b.verteilen) ? (tw - ein - summe) / (bs.length - 1) : 0;
      let x = pad + ein; const h = Math.max(...bs.map(b => b.h));
      bs.forEach(b => { svg += b.zeichne(x, y, b.w); x += b.w + gap + extra; });
      y += h + d * .55;
    } else bs.forEach(b => { svg += b.zeichne(pad + ein, y, b.w); y += b.h + d * .45; });
  }
  y += pad * .4;
  const kf = farbe ? AB.kastenFarben?.(farbe) : null;
  const rahmen = S.rect(0, 0, w, y, { fill: kf ? kf.fill : HELL, farbe: "none" }) + `<rect x="0" y="0" width="${r2(w)}" height="${r2(Math.max(band, titel.h + 1.6))}" fill="${kf ? kf.band : BAND}"/>`;
  return { h: y, svg: rahmen + titel.svg + svg };
}
AB.mregelKasten = kasten;

const gruppen = () => { const g = {}; for (const r of Object.values(R)) if (!AB.quelleAus?.(r.q)) (g[(r.bereich || "Mathe") + " · " + r.gruppe] ||= []).push([r.id, r.titel + (r.s ? " (S. " + r.s + ")" : "")]); return Object.entries(g); };
baustein("mregel", {
  name: "Merkkasten", kat: "mathe", nurSammlung: true, ic: "M4 5h16v14H4zM4 9h16M8 13h8M8 16h5",
  neu: () => ({ r: Object.keys(R)[0] || "" }),
  f: [{ t: "katwahl", k: "r", l: "Regel", get o() { return gruppen(); } },
    { t: "farbe", k: "farbe", l: "Kastenfarbe", titel: "Merkkasten-Farbe", standard: "", standardLabel: "Standard", vorschau: () => BAND }],
  render(d, c) { const r = R[d.r] || Object.values(R)[0]; return r ? kasten(r, c, d.farbe) : { h: 8, svg: "" }; },
});
AB.mregelnIn = bereich => Object.values(R).filter(r => r.bereich === bereich && !AB.quelleAus?.(r.q));
})();
