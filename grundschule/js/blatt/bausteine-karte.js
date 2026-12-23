/* Arbeitsblatt – Pläne und Karten (Sachunterricht): Von oben gesehen, Wie weit ist es?, Unsere Schatzkarte
   Grundriss und Seitenansicht, Maßstabsleiste nach Hüttermann 1998 (S. 19–20), Schatzkarte nach Spitta 2016 (S. 197–200). Zeichnungen: eigene. */
(() => {
"use strict";
const { txt, satz, S, FARBE, PT, r2, baustein } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const L = FARBE.loes, G = "#222", GR = "#dfe5ea", fsz = c => c.size * PT;
const pf = (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}" stroke-linecap="round" stroke-linejoin="round"${o.s ? ` stroke-dasharray="${o.s}"` : ""}/>`;
const kr = (x, y, r, o = {}) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}"/>`;
const re = (x, y, w, h, o = {}) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${o.rx ?? 1.2}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}"/>`;
const satzT = (c, s, x, y, w, o = {}) => T(s, { w, fam: c.fam, size: o.size || c.size, x0: x, y0: y, lh: 1.3, farbe: o.farbe, align: o.align }, c);
/* Nummer im Kreis mit Text daneben */
function schritt(c, nr, text, y) {
  const t = satzT(c, text, 12, y + 1.2, c.w - 12), h = Math.max(9, t.h + 1.2);
  return { svg: (c.aufgabeNr ? txt(1.5, y + 6.6, AB.teilName(nr - 1), { fam: c.fam, size: c.size }) : kr(5, y + 4.4, 4, { d: .6 }) + txt(5, y + 6.6, String(nr), { fam: c.fam, size: c.size, anchor: "mitte" })) + t.svg, h };
}

/* =====================================================================
   1. Von oben gesehen – Seitenansicht und Grundriss
   ===================================================================== */
// Feldgröße 36 x 32
const SEITE = {
  Becher: () => pf("M9 9 v17 q0 2 2 2 h11 q2 0 2-2 V9", { d: .7 }) + pf("M9 9 h15", { d: .7 }) + pf("M24 13 h3 q3 0 3 4.500 t-3 4.500 h-3", { d: .7 }),
  Tisch: () => re(3, 11, 30, 3.5, { d: .7, rx: .6 }) + pf("M6 14.500 V29 M30 14.500 V29 M11 14.500 V25 M25 14.500 V25", { d: .7 }),
  Stuhl: () => pf("M9.600 11 L11 18 V31 H14 V18 L12.600 11 Z", { d: .7, fill: "#fff" }) + `<g transform="rotate(-12 10.200 7.500)">${re(8.2, 1.8, 4, 11.4, { d: .7, rx: 2, fill: "#fff" })}</g>` + re(14, 25, 11, 1.8, { d: .5, rx: .3 }) + re(25, 20, 3, 11, { d: .7, rx: .4, fill: "#fff" }) + re(11, 17, 18, 3.4, { d: .7, fill: "#fff" }),
  Baum: () => pf("M16 29 V19 M20 29 V19", { d: .7 }) + pf("M11 20 q-7-1-5-7 q-1-7 7-7 q2-5 8-3 q7-2 8 5 q6 3 2 8 q1 6-6 5 q-4 3-7 0 q-4 2-7-1z", { d: .7, fill: "#fff" }),
  Haus: () => pf("M6 29 V15 L18 5 30 15 V29 Z", { d: .7 }) + re(15, 20, 6, 9, { d: .5, rx: .4 }) + re(9, 18, 4, 4, { d: .5, rx: .3 }) + re(23, 18, 4, 4, { d: .5, rx: .3 }),
  Schirm: () => pf("M3 15 Q18-1 33 15 q-3.750-3-7.500 0 q-3.750-3-7.500 0 q-3.750-3-7.500 0 q-3.750-3-7.500 0z", { d: .7 }) + pf("M18 7 V27 q0 3-3 3 t-3-3", { d: .7 }),
};
const OBEN = {
  Becher: () => kr(16, 16, 8.5, { farbe: L, d: .8 }) + kr(16, 16, 6.8, { farbe: L, d: .4 }) + re(24.5, 14.5, 6, 3, { farbe: L, d: .8 }),
  Tisch: () => re(3, 7, 30, 18, { farbe: L, d: .8 }),
  Stuhl: () => re(11, 8, 18, 17, { farbe: L, d: .8, rx: 1.5 }) + re(7, 8, 4, 17, { farbe: L, d: .8, rx: 1 }),
  Baum: () => pf("M11 24 q-7-1-5-7 q-1-7 7-8 q2-5 8-3 q7-1 8 5 q5 4 1 9 q1 6-6 5 q-4 4-8 1 q-3 1-5-2z", { farbe: L, d: .8 }),
  Haus: () => re(5, 7, 26, 18, { farbe: L, d: .8, rx: .3 }) + pf("M18 7 V25", { farbe: L, d: .8 }),
  Schirm: () => pf("M32 16 L25.900 25.900 16 30 6.100 25.900 2 16 6.100 6.100 16 2 25.900 6.100 Z", { farbe: L, d: .8 }) + pf("M16 2 V30 M2 16 H30 M6.100 6.100 25.900 25.900 M25.900 6.100 6.100 25.900", { farbe: L, d: .4 }),
};
const VS = "Von der Seite", VO = "Von oben", NACH = "Wo warst du dir nicht sicher? Schau von oben nach.", VON_ANW = "Wie sieht das von oben aus? Zeichne.";
baustein("vonoben", {
  name: "Von oben gesehen", kat: "sache", versteckt: true, ohneBeispiel: true, such: "plan karte grundriss draufsicht von oben zeichnen seitenansicht vogelperspektive",
  ic: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM15 16.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
  neu: () => ({ anw: VON_ANW, sym: ["zeichnen"], teil: "alle" }),
  anw: VON_ANW,
  f: [{ t: "wahl", k: "teil", l: "Dinge", o: [["alle", "Alle sechs (halbe Breite: vier)"], ["a", "Becher, Tisch, Stuhl"], ["b", "Baum, Haus, Schirm"]], std: "alle" }],
  render(d, c) {
    const halb = c.w < 120, lese = !!AB.blattSprache(c), br = [];
    const alle = Object.keys(SEITE);
    let namen = d.teil === "a" ? alle.slice(0, 3) : d.teil === "b" ? alle.slice(3) : alle;
    if (halb && namen.length > 3) namen = ["Becher", "Tisch", "Stuhl", "Haus"];
    const sp = halb ? 1 : 2, pw = halb ? c.w : 83, abst = halb ? 0 : c.w - 2 * 83;
    const k = halb ? (lese ? .8 : .95) : 1, box = 37.5, bh = halb ? (lese ? 27 : 32) : 37.5, x2 = halb ? pw - box - .3 : 45;   // halbe Breite: flachere Felder, damit alles auf eine Seite passt
    let s = "", y = 0;
    for (let i = 0; i < sp; i++) {
      const x = i * (pw + abst), a = satzT(c, VS, x, 0, box, { size: c.size * .85 }), b = satzT(c, VO, x + x2, 0, box, { size: c.size * .85 });
      s += a.svg + b.svg; y = Math.max(y, a.h, b.h);
    }
    y += 2;
    for (let i = 0; i < namen.length; i += sp) {
      let zh = 0;
      namen.slice(i, i + sp).forEach((n, j) => {
        const x = j * (pw + abst);
        s += re(x + .3, y, box - .3, bh, { rx: 3, d: .35, farbe: "#999" }) + `<g transform="translate(${r2(x + (box - 36 * k) / 2)} ${r2(y + (bh - 32 * k) / 2)}) scale(${k})">${SEITE[n]()}</g>`;
        const m = (box + x2) / 2;
        s += pf(`M${r2(x + m - 2)} ${r2(y + bh / 2)} h4 m-1.800-1.800 l1.800 1.800 -1.800 1.800`, { d: .5 });
        s += re(x + x2, y, box, bh, { rx: 3, d: .5, farbe: "#555" });
        if (c.loes) s += `<g transform="translate(${r2(x + x2 + (box - 32 * k) / 2)} ${r2(y + (bh - 32 * k) / 2)}) scale(${k})">${OBEN[n]()}</g>`;
        const t = satzT(c, n, x, y + bh + 1, box, { align: "mitte" }); s += t.svg; zh = Math.max(zh, t.h);
      });
      y += bh + 1 + zh + (halb ? (lese ? 2 : 3) : 5); br.push(y - 1.5);
    }
    const t = satzT(c, NACH, 0, y + 1, c.w); s += t.svg; y += 1 + t.h;
    const n = halb && lese ? 1 : 2;
    for (let i = 1; i <= n; i++) s += S.linie(0, y + i * 11, c.w, y + i * 11, { d: .3 });
    return { h: y + n * 11 + 1, svg: s, br };
  },
});

/* =====================================================================
   2. Wie weit ist es? – Messen auf dem Plan mit der Maßstabsleiste (2 mm = 1 m bei voller Breite)
   ===================================================================== */
const PAPIER = ["Markiere zwei Punkte auf einem Papierstreifen.", "Lege den Streifen an die Leiste."].join(" ");
const WEGE = [["Vom Tor bis zum Baum:", 25], ["Vom Baum bis zum Sandkasten:", 30], ["Vom Sandkasten bis zum Klettergerüst:", 20], ["Von der Bank bis zum Klettergerüst:", 15]];
const RUTSCHE = "Zeichne eine Rutsche ein, die 10 Meter vom Baum entfernt ist.", KREIS = "Zum Beispiel: irgendwo auf dem roten Kreis", METER = "Meter", MISS_ANW = "Miss die Wege auf dem Plan.";
function plan(c, halb) {
  const k = halb ? (c.w - .6) / 173.4 : AB.blattSprache(c) ? .86 : 1, P = v => r2(v * k), size = c.size * (halb ? .66 : .82);
  const name = (x, y, t, a = "mitte") => txt(P(x), P(y) + (halb ? .6 : 0), t, { fam: c.fam, size, anchor: a });
  let s = re(.3, .3, halb ? c.w - .6 : 173.4 * k, 98 * k, { rx: 3, d: .6 });
  s += re(P(146), P(46), P(24), P(46), { d: .6, fill: GR }) + name(158, 67, "Schule") + re(P(146), P(80), P(2.5), P(8), { d: .5, fill: "#fff", rx: .3 });
  s += pf(`M${P(26)} ${P(98)} V${P(84)} H${P(146)} M${P(26)} ${P(84)} V${P(34)} H${P(86)} V${P(74)} H${P(56)} V${P(84)}`, { d: .5, s: "1.6 1.6", farbe: "#888" });
  s += pf(`M${P(17)} ${P(90)} v${P(-10)} M${P(35)} ${P(90)} v${P(-10)} M${P(17)} ${P(80)} h${P(4)} M${P(31)} ${P(80)} h${P(4)}`, { d: .9 }) + name(45, 93, "Tor");
  s += kr(P(26), P(34), P(8), { fill: "#fff", d: .6 }) + name(26, 22, "Baum");
  s += re(P(78), P(27), P(16), P(14), { d: .6, fill: "#fff" }) + [81, 84.5, 88, 91].map((x, i) => kr(P(x), P(31 + (i % 2) * 4), .35 * Math.max(k, .7), { fill: G }) + kr(P(x - 1), P(37 - (i % 2) * 2), .35 * Math.max(k, .7), { fill: G })).join("") + name(86, 20, "Sandkasten");
  s += re(P(78), P(68), P(16), P(12), { d: .6, fill: "#fff", rx: .4 }) + pf(`M${P(82)} ${P(68)} v${P(12)} M${P(86)} ${P(68)} v${P(12)} M${P(90)} ${P(68)} v${P(12)} M${P(78)} ${P(74)} h${P(16)}`, { d: .4 }) + name(halb ? 97 : 111, 70, "Klettergerüst", halb ? "start" : "mitte");
  s += re(P(49), P(71.5), P(14), P(5), { d: .6, fill: "#fff", rx: .6 }) + pf(`M${P(49)} ${P(72.8)} h${P(14)}`, { d: .4 }) + name(56, 65, "Bank");
  [[26, 84], [26, 34], [86, 34], [86, 74], [56, 74]].forEach(([x, y]) => s += kr(P(x), P(y), halb ? .9 : 1.3, { fill: "#fff", d: halb ? .5 : .7 }));
  /* Maßstabsleiste: 10 m = 20 Planeinheiten */
  let y = 98 * k + (halb ? 4 : 6);
  const x0 = halb ? 3 : 6;
  for (let i = 0; i < 4; i++) s += re(x0 + i * 20 * k, y, 20 * k, halb ? 2.6 : 3.5, { rx: 0, d: .5, fill: i % 2 ? "#fff" : G });
  ["0", "10 m", "20 m", "30 m", "40 m"].forEach((t, i) => s += txt(r2(x0 + i * 20 * k), y + (halb ? 6.8 : 9.5), t, { fam: c.fam, size: c.size * (halb ? .62 : .85), anchor: "mitte" }));
  y += halb ? 9 : 12;
  return { s, y, k };
}
baustein("wieweit", {
  name: "Wie weit ist es?", kat: "sache", versteckt: true, ohneBeispiel: true, such: "plan karte maßstab massstab maßstabsleiste entfernung messen meter schulhof",
  ic: "M3 6h18v9H3zM6 19h12M6 17v4M10 18v2M14 18v2M18 17v4",
  neu: () => ({ anw: MISS_ANW, sym: [] }),
  anw: MISS_ANW,
  f: [],
  render(d, c) {
    const halb = c.w < 120, br = [], P = plan(c, halb);
    const einzug = halb ? 0 : (c.w - .6 - 173.4 * P.k) / 2;   // mit Lesehilfe ist der Plan kleiner und steht in der Mitte
    let s = `<g transform="translate(${r2(einzug)} 0)">${P.s}</g>`, y = P.y + (halb ? 3 : 5); br.push(y - 2);
    let t = schritt(c, 1, PAPIER, y); s += t.svg; y += t.h + 4;
    const wege = halb && AB.blattSprache(c) ? WEGE.filter((w, i) => i !== 2) : WEGE;   // halbe Breite mit Lesehilfe: drei Strecken, sonst passt es nicht auf eine Seite
    for (const [frage, meter] of wege) {
      const zahl = (x, yy) => c.loes ? txt(x, yy, String(meter), { fam: c.fam, size: c.size, anchor: "mitte", farbe: L }) : "";
      const einzeilig = !halb && AB.txtBreite(frage, { fam: c.fam, size: c.size }) < 104;
      const q = satzT(c, frage, halb ? 0 : 12, y, halb ? c.w : einzeilig ? 108 : c.w - 12); s += q.svg;
      const meter_ = (x, yy) => (AB.labelSprache ? AB.labelSprache(x, yy, METER, { fam: c.fam, size: c.size }, c, c.w - x) : { svg: txt(x, yy, METER, { fam: c.fam, size: c.size }) }).svg;
      if (halb) {
        y += q.h + .5;
        s += S.linie(2, y + fsz(c) * 1.1, 27, y + fsz(c) * 1.1, { d: .3 }) + zahl(14.5, y + fsz(c) * .95) + meter_(30, y + fsz(c) * .95);
        y += fsz(c) * 1.2 + (AB.blattSprache(c) ? 1.5 : 3);
      } else {
        s += S.linie(122, y + fsz(c) * 1.15, 146, y + fsz(c) * 1.15, { d: .3 }) + zahl(134, y + fsz(c)) + meter_(148, y + fsz(c));
        y += Math.max(q.h, fsz(c) * 1.4) + (AB.blattSprache(c) ? 1.5 : 3.5);
      }
      br.push(y - 1.5);
    }
    y += 2;
    t = schritt(c, 2, RUTSCHE, y); s += t.svg; y += t.h + 2;
    if (c.loes) {
      s += kr(r2(einzug + 26 * P.k), r2(34 * P.k), r2(20 * P.k), { farbe: L, d: .5 });
      const l = satzT(c, KREIS, halb ? 0 : 12, y, c.w - (halb ? 0 : 12), { farbe: L, size: c.size * .9 }); s += l.svg; y += l.h;
    }
    return { h: y + 2, svg: s, br };
  },
});

/* =====================================================================
   3. Unsere Schatzkarte – erste Karte, Probesuche, bessere Karte
   ===================================================================== */
const SK_ANW = "Zeichnet eine Schatzkarte.";
const ERSTE = ["Versteckt einen Schatz.", "Zeichnet eine Karte, mit der andere ihn finden."], BESSER = ["Zeichnet eure Karte noch einmal.", "Diesmal noch besser."];
const TAUSCH = "Tauscht die Karten und sucht.", FEHLTE = "Was hat auf der Karte gefehlt?", NORD = "Wo ist Norden?", ZEICHEN = "Unsere Zeichen";
const FEHLBSP = "Zum Beispiel: Wo man anfängt. In welche Richtung man gehen muss. Was die Zeichen bedeuten.";
const truhe = (x, y) => pf(`M${x} ${y + 8} q0-8 13-8 t13 8z`, { d: .7, fill: GR }) + re(x, y + 8, 26, 11, { d: .7, fill: "#fff", rx: .6 }) + pf(`M${x} ${y + 12} h26`, { d: .4 }) + re(x + 10.5, y + 6, 5, 6.5, { d: .6, fill: "#fff", rx: .8 }) + kr(x + 13, y + 9.2, .8, { fill: G });
/* Lösung zur zweiten Karte: ein kleiner Beispielplan (Bezugsgröße 174 x 140) */
function beispiel(c, k) {
  const t = (x, y, s) => txt(x, y, s, { fam: c.fam, size: c.size * .8 / Math.sqrt(k), anchor: "mitte", farbe: L });
  const l = { farbe: L, d: .8 };
  let s = re(12, 12, 46, 34, l) + pf("M12 29 H58", { ...l, d: .5 }) + t(35, 23, "Schule");
  for (const [x, y] of [[96, 30], [112, 22], [132, 98]]) s += kr(x, y, 8, l) + kr(x, y, 1, l);
  s += re(20, 92, 34, 26, l) + [26, 33, 40, 47].map((x, i) => kr(x, 100 + (i % 2) * 9, .6, l)).join("") + t(37, 127, "Sandkasten");
  s += pf("M35 46 V70 H112 V98 H122", { ...l, s: "3 3" }) + kr(35, 49, 2.2, { farbe: L, fill: L }) + t(50, 66, "Start");
  s += pf("M127 93 l10 10 M137 93 l-10 10", { farbe: L, d: 1.6 }) + t(132, 119, "Schatz");
  return s;
}
baustein("schatzkarte", {
  name: "Unsere Schatzkarte", kat: "sache", versteckt: true, ohneBeispiel: true, such: "plan karte schatzkarte schatz schulhof norden legende zeichen team",
  ic: "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM13 9l3 3M16 9l-3 3M6 15h.01M8 13h.01M10 11h.01",
  neu: () => ({ anw: SK_ANW, sym: ["zeichnen"], teil: "erste" }),
  anw: SK_ANW,
  f: [{ t: "wahl", k: "teil", l: "Blatt", o: [["erste", "Erste Karte"], ["bessere", "Bessere Karte"]], std: "erste" }],
  render(d, c) {
    const halb = c.w < 120, lese = !!AB.blattSprache(c), erste = d.teil !== "bessere", br = [];
    const tx = halb ? 4 : 36, tw = c.w - tx - 4, gr = { size: c.size * (halb ? 1 : 1.2) };
    let s = "", y = halb ? 3 : 5;
    for (const satzStr of (erste ? ERSTE : BESSER)) { const t = satzT(c, satzStr, tx, y, tw, gr); s += t.svg; y += t.h; }
    const kh = Math.max(halb ? y + 3 : 27, y + 3);
    s = re(.3, .3, c.w - .6, kh, { rx: 4, d: .7 }) + (halb ? "" : truhe(6, (kh - 19) / 2 + .5)) + s;
    y = kh + 6; br.push(y - 3);
    const feld = erste ? (halb ? (lese ? 105 : 125) : 128) : (halb ? (lese ? 95 : 115) : 128);
    s += re(.3, y, c.w - .6, feld, { rx: 3, d: .5, farbe: "#555" });
    if (!erste) {
      const r = halb ? 7 : 10, nx = c.w - (halb ? 13 : 14);
      s += kr(nx, y + r + 4, r, { d: .5, fill: "#fff" }) + kr(nx, y + r + 4, .8, { fill: G });
      const q = satzT(c, NORD, nx - 14, y + 2 * r + 5, halb ? 26 : 28, { size: c.size * .75, align: "mitte" }); s += q.svg;
      if (c.loes) {
        const k = Math.min((c.w - 4) / 160, feld / 140);
        s += `<g transform="translate(2 ${r2(y + (feld - 140 * k) / 2)}) scale(${r2(k * 1000) / 1000})">${beispiel(c, k)}</g>`;
        s += pf(`M${nx} ${y + 6} v${2 * r - 4} m${-r * .35} ${-2 * r + 4 + r * .5} l${r * .35} ${-r * .5} ${r * .35} ${r * .5}`, { farbe: L, d: .8 }) + txt(nx + r * .55, y + 9, "N", { fam: c.fam, size: c.size * .8, farbe: L });
      }
    }
    y += feld + (erste ? 6 : 5); br.push(y - 3);
    if (erste) {
      let t = schritt(c, 1, TAUSCH, y); s += t.svg; y += t.h + 2;
      t = schritt(c, 2, FEHLTE, y); s += t.svg; y += t.h + 1;
      const n = halb && lese ? 2 : 3;
      if (c.loes) { const q = satzT(c, FEHLBSP, 2, y + 2, c.w - 4, { farbe: L, size: c.size * .9 }); s += q.svg; y += Math.max(q.h + 3, n * 11 + 1); }
      else { for (let i = 1; i <= n; i++) s += S.linie(0, y + i * 11, c.w, y + i * 11, { d: .3 }); y += n * 11 + 1; }
      return { h: y, svg: s, br };
    }
    const u = satzT(c, ZEICHEN, 0, y, c.w); s += u.svg; y += u.h + 2;
    const n = halb ? 4 : 6, cw = c.w / 2;
    const leg = ["Haus", "Baum", "Weg", "Schatz"];
    for (let i = 0; i < n; i++) {
      const x = (i % 2) * (cw + 3), yy = y + Math.floor(i / 2) * 14, w = halb ? 11 : 16;
      s += re(x + .3, yy, w, 12, { rx: 2, d: .5 }) + S.linie(x + w + 4, yy + 10, x + cw - (halb ? 3 : 8), yy + 10, { d: .3 });
      if (c.loes && i < 4) {
        const mx = x + w / 2 + .3, my = yy + 6, l = { farbe: L, d: .7 };
        s += [re(mx - 4, my - 3, 8, 6, l), kr(mx, my, 3.5, l), pf(`M${mx - 4.5} ${my} h9`, { ...l, s: "2 1.6" }), pf(`M${mx - 3} ${my - 3} l6 6 M${mx + 3} ${my - 3} l-6 6`, { ...l, d: 1 })][i];
        s += txt(x + w + 6, yy + 9, leg[i], { fam: c.fam, size: c.size * .85, farbe: L });
      }
    }
    return { h: y + Math.ceil(n / 2) * 14 + 1, svg: s, br };
  },
});

AB.festeTexte = [...(AB.festeTexte || []), ...Object.keys(SEITE), VS, VO, NACH, PAPIER, ...WEGE.map(w => w[0]), RUTSCHE, KREIS, METER, ...ERSTE, ...BESSER, TAUSCH, FEHLTE, NORD, ZEICHEN, FEHLBSP];

/* ---------- Im Editor: Sachunterricht → Pläne und Karten ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "plaene-karten", themaName: "Pläne und Karten", eintraege: [
  E("Von oben gesehen", "vonoben", {}),
  E("Wie weit ist es?", "wieweit", {}),
  E("Schatzkarte: erste Karte", "schatzkarte", { teil: "erste" }),
  E("Schatzkarte: bessere Karte", "schatzkarte", { teil: "bessere" }),
  E("Karte und Plan", "karte", {}),
] });
})();
