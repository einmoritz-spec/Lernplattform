/* Arbeitsblatt – Basis-Bausteine */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, lineatur, lineaturGroesse, LINEATUR, PT, r2, mischen, x, smiley, stern, baustein, parse, ohneAuszeichnung } = AB;

const AUSRICHT = { t: "wahl", k: "align", l: "Ausrichtung", o: [["links", "Links"], ["mitte", "Mitte"], ["rechts", "Rechts"]] };
const LIN = (k = "lin", l = "Lineatur") => ({ t: "lin", k, l });
const linArt = (d, c, k = "lin") => d[k] && LINEATUR[d[k]] ? d[k] : c.lin;

/* ---------- Überschrift ---------- */
baustein("ueberschrift", {
  name: "Überschrift", kat: "text", ic: "M5 5v14M13 5v14M5 12h8M17 9l2-1.5V19",
  neu: () => ({ text: "Überschrift", stufe: "1", align: "links" }),
  f: [{ t: "text", k: "text", l: "Text" }, { t: "wahl", k: "stufe", l: "Größe", o: [["1", "Groß"], ["2", "Mittel"], ["3", "Klein"]] }, AUSRICHT],
  render(d, c) {
    const size = c.size * ({ 1: 1.55, 2: 1.28, 3: 1.1 }[d.stufe] || 1.3);
    const s = satz([{ t: d.text || "", b: true }], { w: c.w, size, fam: c.fam, lh: 1.25, align: d.align });
    return { h: s.h, svg: s.svg, zonen: [{ t: "text", k: "text", plain: true, einzeilig: true, b: true, x: 0, y: 0, w: c.w, h: s.h, size, lh: 1.25, align: d.align }] };
  },
  word: (d, c, W) => [W.p([{ t: d.text, b: true }], { size: c.size * ({ 1: 1.55, 2: 1.28, 3: 1.1 }[d.stufe] || 1.3), align: d.align, nach: 3 })],
});

/* ---------- Text ---------- */
const GR = { klein: .85, normal: 1, gross: 1.2, riesig: 1.5 };
baustein("text", {
  name: "Text", kat: "text", ic: "M5 6h14M5 10h14M5 14h14M5 18h9",
  neu: () => ({ text: "", align: "links", gr: "normal", zeilenNr: false }),
  anw: "",
  f: [{ t: "lang", k: "text", l: "Text", rich: true, zeilen: 7 }, AUSRICHT, { t: "wahl", k: "gr", l: "Schriftgröße", o: [["klein", "Klein"], ["normal", "Normal"], ["gross", "Groß"], ["riesig", "Sehr groß"]] }, { t: "an", k: "zeilenNr", l: "Zeilennummern" }],
  render(d, c) {
    const nr = d.zeilenNr ? 7 : 0;
    // Zeilenabstand wie bei der Aufgabenstellung; leer: im Editor ein grauer Platzhalter zum Hineinklicken, im Ausdruck nichts
    const lh = 1.3, leer = !String(d.text || "").trim();
    const s = satz(leer ? (c.editor ? "Text eingeben …" : "") : d.text, { w: c.w - nr, size: c.size * (GR[d.gr] || 1), fam: c.fam, lh, align: d.align, x0: nr, ...(leer ? { farbe: "#a7b0ba", ohneTx: true } : {}) });
    let svg = s.svg;
    /* gezählt werden nur Zeilen mit Text, Leerzeilen zwischen Absätzen nicht */
    let zn = 0; if (nr) s.zeilen.forEach(z => { if (!z.leer && ++zn % 5 === 0) svg += txt(0, z.grund, String(zn), { fam: AB.bs(), size: c.size * .6, farbe: FARBE.grau }); });
    return { h: s.h, svg, nw: s.breite + nr, br: s.zeilen.map(z => z.y1), zonen: [{ t: "text", k: "text", x: nr, y: 0, w: c.w - nr, h: Math.max(s.h, c.size * PT * lh), size: c.size * (GR[d.gr] || 1), lh, align: d.align }] };
  },
  word: (d, c, W) => W.text(d.text, { size: c.size * (GR[d.gr] || 1), align: d.align }),
});

/* ---------- Kasten ---------- */
const KASTEN = {
  merk: { name: "Merke", farbe: "#e0a400", fill: "#fff8de" },
  info: { name: "Info", farbe: "#2d6cdf", fill: "#eef4fd" },
  tipp: { name: "Tipp", farbe: "#23935a", fill: "#eaf6ef" },
  idee: { name: "Idee", farbe: "#d99a00", fill: "#fffaea", ecke: "idee" },
  rahmen: { name: "Rahmen", farbe: FARBE.linie, fill: "none" },
  strich: { name: "Gestrichelt", farbe: FARBE.grau, fill: "none", strich: "1.6 1.2" },
};
const kastenStil = d => {
  const st = KASTEN[d.stil] || KASTEN.merk;
  const kf = d.farbe ? AB.kastenFarben?.(d.farbe) : null;
  if (!kf) return { ...st, titelFarbe: st.farbe === FARBE.linie ? FARBE.tinte : st.farbe };
  const ohne = st.fill === "none";
  return { ...st, farbe: kf.farbe, fill: ohne ? "none" : kf.fill, titelFarbe: kf.titel };
};
baustein("kasten", {
  name: "Merkkasten", kat: "text", ic: "M4 4h16v16H4zM12 8v5.5M12 16.5v.01",
  neu: () => ({ titel: "Merke", text: "Nomen schreibt man **groß**.", stil: "merk", align: "links" }),
  f: [{ t: "text", k: "titel", l: "Titel" }, { t: "lang", k: "text", l: "Text", rich: true, zeilen: 5 },
    { t: "wahl", k: "stil", l: "Stil", o: Object.entries(KASTEN).map(([k, v]) => [k, v.name]) },
    { t: "farbe", k: "farbe", l: "Farbe", titel: "Merkkasten-Farbe", standard: "", standardLabel: "Stil-Standard", vorschau: d => (KASTEN[d.stil] || KASTEN.merk).farbe }, AUSRICHT],
  render(d, c) {
    const st = kastenStil(d), pad = 4, eg = st.ecke ? Math.max(8, c.size * PT * 1.7) : 0, rp = eg ? eg + 3 : 0;
    let y = pad, svg = "";
    const bg = st.fill === "none" ? (AB.farbeNorm?.(c.doc?.s?.bg) || "#fff") : st.fill, tf = st.titelFarbe, zonen = [];
    // Titel und Text in der Blattsprache: übersetzt wird, was ganz im Wörterbuch steht (Merksätze, Tipps, Anleitungen); Geschichten und Wörterlisten bleiben deutsch
    if (d.titel) { const t = AB.kopfSprache(d.titel, [{ t: d.titel, b: true, farbe: tf }], { w: c.w - 2 * pad - rp, size: c.size * 1.05, fam: c.fam, lh: 1.25, x0: pad, y0: y, farbe: tf }, c, { fett: true }); svg += t.svg; zonen.push({ t: "text", k: "titel", plain: true, einzeilig: true, b: true, farbe: tf, bg, x: pad, y, w: c.w - 2 * pad, h: t.h, size: c.size * 1.05, lh: 1.25 }); y += t.h + 1; }
    const s = AB.zeilenSprache(d.text || "", { w: c.w - 2 * pad - rp, size: c.size, fam: c.fam, lh: c.lh, x0: pad, y0: y, align: d.align }, c);
    zonen.push({ t: "text", k: "text", bg, x: pad, y, w: c.w - 2 * pad - rp, h: Math.max(s.h, c.size * PT * c.lh), size: c.size, lh: c.lh, align: d.align });
    y += s.h + pad;
    if (eg) y = Math.max(y, eg + 5);
    const ecke = eg ? AB.symbol(st.ecke, c.w - eg - 2.5, 2.5, eg, st.farbe) : "";
    return { h: y, svg: S.rect(.2, .2, c.w - .4, y - .4, { farbe: st.farbe, fill: st.fill, d: d.stil === "rahmen" ? .35 : .5, rx: 2.5, strich: st.strich }) + ecke + svg + s.svg, zonen };
  },
  word: (d, c, W) => {
    if (AB.hatZeilenUebersetzung?.([d.titel, d.text], c)) return null;   // mit Übersetzung: wie auf dem Blatt (Bild mit Textfeldern)
    const st = kastenStil(d);
    return [W.kasten([...(d.titel ? [W.p([{ t: d.titel, b: true, farbe: st.titelFarbe }], { size: c.size * 1.05 })] : []), ...W.text(d.text, { align: d.align })], { farbe: st.farbe, fill: st.fill, strich: !!st.strich })];
  },
});

/* ---------- Aufgabe (frei oder aus dem Portal) ---------- */
baustein("aufgabe", {
  name: "Aufgabe", kat: "text", ic: "M3 7.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M11 6h10M11 10h7M3 15h18M3 19h13",
  neu: () => ({ anw: "Schreibe die Aufgabe hier hin.", loesung: "", niveau: 0, z: 2, lin: "" }),
  anw: "",
  anwLang: true,
  f: [{ t: "suche", l: "Aus dem Portal" }, { t: "lang", k: "loesung", l: "Lösung", zeilen: 2 }, { t: "zahl", k: "z", l: "Schreibzeilen", min: 0, max: 30 }, LIN()],
  render(d, c) {
    const art = linArt(d, c), zieh = { k: "z", min: 0, max: 30, schritt: LINEATUR[art].raster, name: "Schreibzeilen" };
    if (!d.z) { const h = d.loesung && c.loes ? satz(d.loesung, { w: c.w, size: c.size, fam: c.fam, farbe: FARBE.loes }).h : 0; return { h, svg: d.loesung && c.loes ? satz(d.loesung, { w: c.w, size: c.size, fam: c.fam, farbe: FARBE.loes }).svg : "", zieh }; }
    const L = lineatur(art, c.w, d.z);
    let svg = L.svg;
    if (c.loes && d.loesung) svg += loesAufLinien(d.loesung, L, art, c);
    return { h: L.h, svg, br: L.grund.map((g, i) => (i + 1) * L.l.raster), zonen: [{ t: "lin", k: "lin", x: 0, y: 0, w: c.w, h: L.h }], zieh };
  },
});
/* Lösungstext auf Linien setzen */
/* Die Lösung passt zur Lineatur: x-Höhe = Mittelband, Ober-/Unterlängen reichen an die Hilfslinien (nicht nur klein ins Mittelband).
   Nur wenn der Text sonst mehr Zeilen bräuchte, als da sind, wird er kleiner gesetzt. */
function loesAufLinien(text, L, art, c) {
  const x0 = L.x0 || 0, tx = ohneAuszeichnung(text), n = Math.max(1, L.grund.length);
  let size = lineaturGroesse(art, c.fam, c.size), zl = AB.umbrechen(tx, c.w - 3 - x0, { fam: c.fam, size });
  while (zl.length > n && size > c.size * .6) { size *= .94; zl = AB.umbrechen(tx, c.w - 3 - x0, { fam: c.fam, size }); }
  return zl.map((t, i) => {
    const g = L.grund[i] ?? (L.grund[L.grund.length - 1] + (i - L.grund.length + 1) * L.l.raster);
    return txt(x0 + 1.5, g, t, { fam: c.fam, size, farbe: FARBE.loes });
  }).join("");
}
AB.loesAufLinien = loesAufLinien;

/* ---------- Schreiblinien / Abschreiben / Nachspuren ---------- */
baustein("linien", {
  name: "Schreiblinien", kat: "text", ic: "M3 7h18M3 12h18M3 17h18",
  neu: () => ({ z: 4, lin: "", modus: "leer", text: "" }),
  anw: "",
  f: [LIN(), { t: "zahl", k: "z", l: "Zeilen", min: 1, max: 40 },
    { t: "wahl", k: "modus", l: "Inhalt", o: [["leer", "Leer"], ["abschreiben", "Abschreiben"], ["nachspuren", "Nachspuren"], ["vorgabe", "Vorgabe"]] },
    { t: "lang", k: "text", l: "Text", zeilen: 3, wenn: d => d.modus !== "leer" }],
  render(d, c) {
    const art = linArt(d, c), L0 = LINEATUR[art];
    const size = lineaturGroesse(art, c.fam, c.size);
    const x0 = L0.sys && AB.hausAn(art) && c.w >= AB.HAUS_MIN ? L0.sys[1] * 1.5 + 1.2 : 0;
    const textZeilen = d.modus !== "leer" && d.text ? AB.umbrechen(d.text, c.w - 3 - x0, { fam: c.fam, size }) : [];
    const schritt = d.modus === "abschreiben" ? 2 : 1;
    const z = Math.max(d.z, textZeilen.length * schritt);
    const L = lineatur(art, c.w, z);
    let svg = L.svg;
    textZeilen.forEach((t, i) => {
      const g = L.grund[i * schritt]; if (g == null) return;
      svg += txt(L.x0 + 1.5, g, t, { fam: c.fam, size, farbe: d.modus === "nachspuren" ? "#b6bcc4" : FARBE.tinte });
    });
    if (d.modus === "nachspuren" && textZeilen.length) for (let i = textZeilen.length; i < z; i++) { const t = textZeilen[i % textZeilen.length]; svg += txt(L.x0 + 1.5, L.grund[i], t, { fam: c.fam, size, farbe: "#b6bcc4" }); }
    return { h: L.h, svg, br: L.grund.map((_, i) => (i + 1) * L0.raster), zonen: [{ t: "lin", k: "lin", x: 0, y: 0, w: c.w, h: L.h }], zieh: { k: "z", min: 1, max: 40, schritt: L0.raster, name: "Zeilen" } };
  },
});

/* Bildplätze zum Hochladen (d.bilder[i] = { src, ratio }); n = Anzahl der Plätze */
const BP_IC = Object.fromEntries([["hoch", "M12 16V5M8 9l4-4 4 4M5 19h14"], ["gal", "M4 5h16v14H4zM8.500 10.500a1.500 1.500 0 1 0 0-.01M20 16l-5-5-9 8"], ["weg", "M6 6l12 12M18 6L6 18"]].map(([k, p]) => [k, `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg>`]));
const bilderFeld = (l, n, zusatz = {}) => ({ t: "eigen", k: "bilder", l, ...zusatz, html: d => `<div class="ab-bg-bilder">${Array.from({ length: n(d) }, (_, i) => { const b = (d.bilder || [])[i]; return `<div class="ab-bg-slot ${b?.src ? "" : "leer"}">${b?.src ? `<img src="${x(b.src)}" alt="Bild ${i + 1}">` : `<span>${n(d) > 1 ? i + 1 : ""}</span>`}<div class="ab-bg-wz"><button data-a="bgHoch" data-i="${i}" aria-label="Bild ${i + 1} hochladen" data-tip="Hochladen">${BP_IC.hoch}</button><button data-a="bgGalerie" data-i="${i}" aria-label="Bild ${i + 1} aus der Galerie" data-tip="Aus der Galerie">${BP_IC.gal}</button>${b?.src ? `<button data-a="bgWeg" data-i="${i}" aria-label="Bild ${i + 1} entfernen" data-tip="Entfernen">${BP_IC.weg}</button>` : ""}</div></div>`; }).join("")}</div>` });

/* ---------- Bild ---------- */
baustein("bild", {
  name: "Bild", kat: "text", ic: "M4 5h16v14H4zM8.5 10.5a1.5 1.5 0 1 0 0-.01M20 16l-5-5-9 8",
  neu: () => ({ src: "", ratio: .75, breite: 60, align: "mitte", rahmen: false, unter: "", bmm: 0, loesung: "" }),
  anw: "",
  f: [{ t: "bild", k: "src" }, { t: "lang", k: "loesung", l: "Lösung (nur auf dem Lösungsblatt)", zeilen: 2 }, bilderFeld("Lösungsbild (statt des Bildes auf dem Lösungsblatt)", () => 1),
    { t: "zahl", k: "breite", l: "Breite (%)", min: 10, max: 100, step: 5, wenn: d => !(+d.bmm > 0) }, { t: "zahl", k: "bmm", l: "Genaue Breite in mm (0 = aus)", min: 0, max: 280, gruppe: "aussehen" }, AUSRICHT, { t: "text", k: "unter", l: "Bildunterschrift" }, { t: "an", k: "rahmen", l: "Rahmen" }],
  render(d, c) {
    const w = +d.bmm > 0 ? Math.min(c.w, +d.bmm) : c.w * Math.min(100, d.breite || 60) / 100, h = w * (d.ratio || .75), lb = c.loes && d.bilder?.[0]?.src;
    const xx = d.align === "links" ? 0 : d.align === "rechts" ? c.w - w : (c.w - w) / 2;
    let svg = lb || d.src ? S.bild(lb || d.src, xx, 0, w, h) : S.rect(xx, 0, w, h, { farbe: FARBE.hell, strich: "2 1.5", fill: "#f7f8fa" }) + AB.txPause(() => txt(xx + w / 2, h / 2 + 2, "Bild wählen", { fam: AB.bs(), size: 11, farbe: FARBE.grau, anchor: "mitte" })) + `<rect data-bildwahl="src" x="${r2(xx)}" y="0" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0" style="cursor:pointer"/>`;
    if (d.rahmen) svg += S.rect(xx, 0, w, h, { d: .35 });
    let hh = h;
    if (d.unter) { const s = satz(d.unter, { w, size: c.size * .8, fam: c.fam, align: "mitte", x0: xx, y0: h + 1 }); svg += s.svg; hh += s.h + 1; }
    if (c.loes && String(d.loesung || "").trim()) { const s = satz(d.loesung, { w: c.w, size: c.size, fam: c.fam, farbe: FARBE.loes, y0: hh + 1.5 }); svg += s.svg; hh += s.h + 1.5; }
    return { h: hh, svg };
  },
});

/* ---------- Tabelle ---------- */
const zellText = t => { // [x] = Lücke mit Lösung
  const runs = []; let rest = String(t ?? "");
  const re = /\[([^\]]*)\]/g; let m, last = 0;
  while ((m = re.exec(rest))) { if (m.index > last) runs.push(...parse(rest.slice(last, m.index))); runs.push({ leer: true, loes: m[1] }); last = re.lastIndex; }
  if (last < rest.length) runs.push(...parse(rest.slice(last)));
  return runs;
};
/* Tabelle: Zellen direkt auf dem Blatt bearbeiten (Tab springt weiter), Zeilen passen sich dem Inhalt an */
const TAB_FARBEN = { grau: ["#eef1f4", "EEF1F4", "#f6f8f9"], blau: ["#e3edfb", "E3EDFB", "#f0f5fd"], gruen: ["#e4f3e9", "E4F3E9", "#f1f9f3"], gelb: ["#fdf3d6", "FDF3D6", "#fef9ea"], rot: ["#fbe6e3", "FBE6E3", "#fdf2f0"] };
const tabFarbe = f => {
  if (TAB_FARBEN[f]) return TAB_FARBEN[f];
  const kf = AB.kastenFarben?.(f);
  return kf ? [kf.fill, kf.fill.replace("#", "").toUpperCase(), kf.hell] : TAB_FARBEN.grau;
};
const tabMass = (b, n, m) => { const Z = (b.zellen || [[""]]).map(r => [...r]); const sp = Math.max(1, m ?? Math.max(...Z.map(r => r.length))), zl = Math.max(1, n ?? Z.length);
  while (Z.length < zl) Z.push([]); Z.length = zl; b.zellen = Z.map(r => { const x = r.slice(0, sp); while (x.length < sp) x.push(""); return x; }); };
/* Spaltenbreiten in mm: gleich, nach dem längsten Inhalt oder eigene Werte (d.spB „30, 60, 40“; leer oder 0 = Rest teilen), immer auf die volle Breite verteilt */
function tabBreiten(d, c, Z, sp, size, pad, fett) {
  if (d.breiten === "eigen") {
    const v = String(d.spB || "").split(/[,;\s]+/).filter(Boolean).map(t => Math.max(0, parseFloat(t) || 0)), w = Array.from({ length: sp }, (_, i) => v[i] || 0), offen = w.filter(a => !a).length, summe = w.reduce((a, b) => a + b, 0);
    if (summe) { const rest = offen ? Math.max(12, (c.w - summe) / offen) : 0, b = w.map(a => a ? Math.max(6, a) : rest), ges = b.reduce((a, q) => a + q, 0); return b.map(a => a * c.w / ges); }
  }
  if (d.breiten === "inhalt") {
    /* je Spalte: längstes Wort (darf nie umbrechen) und Wunschbreite (ganze Zeile, höchstens gut die halbe Tabelle) */
    const rein = t => ohneAuszeichnung(t).replace(/[\[\]]/g, ""), mb = (t, ri, ci) => txtBreite(t, { fam: c.fam, size, b: fett(ri, ci) });
    const minW = Array.from({ length: sp }, (_, ci) => Math.max(12, Math.max(...Z.map((r, ri) => Math.max(0, ...rein(r[ci]).split(/\s+/).map(w => mb(w, ri, ci))))) + 2 * pad + 1));
    const nat = minW.map((m, ci) => Math.max(m, Math.min(c.w * .55, Math.max(0, ...Z.map((r, ri) => Math.max(0, ...rein(r[ci]).split("\n").map(z => mb(z, ri, ci))))) + 2 * pad + 1)));
    const sMin = minW.reduce((a, x) => a + x, 0), sNat = nat.reduce((a, x) => a + x, 0);
    if (sNat <= c.w) return nat.map(x => x * c.w / sNat);
    if (sMin >= c.w) return minW.map(x => x * c.w / sMin);
    const rest = c.w - sMin, ueber = sNat - sMin; return minW.map((m, ci) => m + (nat[ci] - m) * rest / ueber);
  }
  return Array(sp).fill(c.w / sp);
}
/* Inhalt einer Zelle: Lücken nur auf dem Lösungsblatt; „☐[x]“ wird dort zum angekreuzten Kästchen */
const zellRuns = (t, loes, fett) => zellText(loes ? String(t ?? "").replace(/☐\s?\[\s*[xX✓✗]\s*\]/g, "[☒]") : t ?? "").map(r => r.leer ? { t: loes ? r.loes : "", farbe: FARBE.loes } : fett ? { ...r, b: true } : r).filter(r => r.nl || r.t);
baustein("tabelle", {
  name: "Tabelle", kat: "text", ic: "M4 5h16v14H4zM4 10h16M4 15h16M10 5v14M15 5v14",
  neu: () => ({ zellen: [["Wort", "Einzahl", "Mehrzahl"], ["", "", ""], ["", "", ""]], zl: 3, sp: 3, kopf: true, zh: 0, kh: 0, align: "links", breiten: "gleich", spB: "", ganz: false, linien: "alle", farbe: "grau" }),
  anw: "",
  f: [
    { t: "zahl", k: "zl", l: "Zeilen", min: 1, max: 40 },
    { t: "zahl", k: "sp", l: "Spalten", min: 1, max: 10 },
    { t: "info", gruppe: "aufgabe", l: "[Apfel] steht nur auf dem Lösungsblatt. ☐[x] wird dort angekreuzt." },
    { t: "an", k: "kopf", l: "Kopfzeile hervorheben" },
    { t: "an", k: "kopfSp", l: "Erste Spalte hervorheben" },
    { t: "farbe", k: "farbe", l: "Farbe", titel: "Tabellenfarbe", standard: "grau", standardLabel: "Standard (Grau)", vorschau: d => tabFarbe(d.farbe)[0], namen: { grau: "Grau", blau: "Blau", gruen: "Grün", gelb: "Gelb", rot: "Rot" }, wenn: d => d.kopf || d.kopfSp || d.zebra },
    { t: "an", k: "zebra", l: "Zeilen abwechselnd getönt" },
    { t: "wahl", k: "breiten", l: "Spaltenbreite", o: [["gleich", "Gleich breit"], ["inhalt", "Nach Inhalt"], ["eigen", "Eigene"]] },
    { t: "text", k: "spB", l: "Breiten in mm (mit Komma, 0 = Rest)", platzhalter: "z. B. 30, 0, 50", gruppe: "aussehen", wenn: d => d.breiten === "eigen" },
    { t: "wahl", k: "linien", l: "Linien", o: [["alle", "Alle"], ["waag", "Waagerecht"], ["innen", "Nur innen"]] },
    AUSRICHT,
    { t: "wahl", k: "senk", l: "Senkrecht", o: [["mitte", "Mitte"], ["oben", "Oben"]], std: "mitte" },
    { t: "zahl", k: "zh", l: "Zeilenhöhe mindestens (mm)", min: 0, max: 80 },
    { t: "zahl", k: "kh", l: "Kopfhöhe (mm, 0 = passend)", min: 0, max: 80, gruppe: "aussehen", wenn: d => d.kopf },
    { t: "an", k: "ganz", l: "Nicht auf zwei Seiten verteilen", gruppe: "aussehen" },
  ],
  render(d, c) {
    if (!Array.isArray(d.zellen) || !d.zellen.length) d.zellen = [[""]];
    tabMass(d, +d.zl || null, +d.sp || null); d.zl = d.zellen.length; d.sp = d.zellen[0].length;
    const Z = d.zellen, sp = Math.max(...Z.map(r => r.length)), pad = 1.8, size = c.size * .95, d0 = size * PT;
    const [farbe, , hell] = tabFarbe(d.farbe), kopfZ = ri => d.kopf && ri === 0, kopfS = ci => d.kopfSp && ci === 0;
    const runsVon = (t, ri, ci) => zellRuns(t, c.loes, kopfZ(ri) || kopfS(ci));
    const bw = tabBreiten(d, c, Z, sp, size, pad, (ri, ci) => kopfZ(ri) || kopfS(ci));
    const xs = [0]; bw.forEach(w => xs.push(xs[xs.length - 1] + w));
    let y = 0, svg = ""; const zeilenH = [], zonen = [];
    Z.forEach((row, ri) => {
      const inhalte = []; let h = Math.max((kopfZ(ri) && +d.kh) || +d.zh || 0, d0 * 1.45 + 2 * pad);
      for (let ci = 0; ci < sp; ci++) {
        const sz = satz(runsVon(row[ci], ri, ci), { w: bw[ci] - 2 * pad, size, fam: c.fam, align: kopfZ(ri) ? "mitte" : d.align, x0: xs[ci] + pad, y0: 0 });
        inhalte.push(sz); h = Math.max(h, sz.h + 2 * pad);
      }
      if (!row.some(t => String(t ?? "").trim()) && !(+d.zh)) h = Math.max(h, 9);       // leere Zeile: Platz zum Schreiben
      if (kopfZ(ri)) svg += S.rect(0, y, c.w, h, { fill: farbe, farbe: "none" });
      else if (d.zebra && ri % 2 === (d.kopf ? 0 : 1)) svg += S.rect(0, y, c.w, h, { fill: hell, farbe: "none" });
      if (d.kopfSp && !kopfZ(ri)) svg += S.rect(0, y, bw[0], h, { fill: farbe, farbe: "none" });
      inhalte.forEach((sz, ci) => {
        const oy = d.senk === "oben" ? pad : (h - sz.h) / 2;
        svg += `<g transform="translate(0 ${r2(y + oy)})">${sz.svg}</g>`;
        zonen.push({ t: "text", k: "zellen", plain: true, voll: true, tab: true, x: xs[ci] + .3, y: y + .3, w: bw[ci] - .6, h: h - .6, size, lh: 1.45, align: kopfZ(ri) ? "mitte" : d.align,
          b: kopfZ(ri) || kopfS(ci), lies: b => b.zellen?.[ri]?.[ci] ?? "", schreib: (b, v) => { tabMass(b); b.zellen[ri][ci] = v; } });
      });
      zeilenH.push(h); y += h;
    });
    const L = { d: .3 }, aussen = d.linien !== "innen";
    let yy = 0; zeilenH.forEach((h, i) => { if (i || aussen) svg += S.linie(0, yy, c.w, yy, L); yy += h; });
    if (aussen) svg += S.linie(0, y, c.w, y, L);
    if (d.linien !== "waag") xs.forEach((x, i) => { if (aussen || (i > 0 && i < xs.length - 1)) svg += S.linie(x, 0, x, y, L); });
    let acc = 0;
    if (c.editor && sp > 1) svg += `<rect data-tabsp="${bw.map(r2).join(",")}" x="0" y="0" width="${r2(c.w)}" height="${r2(y)}" fill="none" pointer-events="none"/>`;   // Maß für die Ziehgriffe der Spalten
    return { h: y, svg, zonen, br: zeilenH.map(h => (acc += h)), zieh: { name: "Zeilen", min: 1, max: 60, schritt: Math.max(+d.zh || 0, 9), wert: b => (b.zellen || [[""]]).length, setze: (b, n) => { tabMass(b, n); b.zl = n; } } };
  },
  word: (d, c, W) => {
    const Z = d.zellen || [[""]], sp = Math.max(...Z.map(r => r.length)), [, wf] = tabFarbe(d.farbe);
    return [W.tab(Z.map((row, ri) => Array.from({ length: sp }, (_, ci) => {
      const kz = d.kopf && ri === 0, ks = d.kopfSp && ci === 0;
      const runs = zellRuns(row[ci], c.loes, kz || ks);
      return { inhalt: [W.p(runs, { align: kz ? "mitte" : d.align, size: c.size * .95 })], fill: kz || ks || (d.zebra && ri % 2 === (d.kopf ? 0 : 1)) ? wf : null };
    })), { zeilenH: +d.zh || undefined, kopfH: d.kopf && +d.kh || undefined, spalten: tabBreiten(d, c, Z, sp, c.size * .95, 1.8, (ri, ci) => (d.kopf && ri === 0) || (d.kopfSp && ci === 0)), rahmen: true, breite: c.w })];
  },
});

/* ---------- Linie / Schneidelinie ---------- */
baustein("linie", {
  name: "Trennlinie", kat: "text", ic: "M3 12h6M15 12h6M12 9.5l2.5 2.5-2.5 2.5-2.5-2.5z",
  neu: () => ({ art: "linie" }),
  f: [{ t: "wahl", k: "art", l: "Art", o: [["linie", "Linie"], ["strich", "Gestrichelt"], ["schere", "Schneiden"], ["punkte", "Punkte"]] }],
  render(d, c) {
    const y = 3;
    if (d.art === "schere") {
      const sch = AB.symbol("schneiden", 0, y - 3, 6);
      return { h: 6, svg: sch + S.linie(7, y, c.w, y, { strich: "1.5 1", d: .3 }) };
    }
    return { h: 6, svg: S.linie(0, y, c.w, y, { d: d.art === "linie" ? .4 : .35, strich: d.art === "strich" ? "2 1.2" : d.art === "punkte" ? ".1 1.2" : null, rund: d.art === "punkte", farbe: d.art === "punkte" ? FARBE.linie : undefined }) };
  },
});

/* ---------- Abstand / Seitenumbruch ---------- */
/* ---------- Zeichenfeld ----------
   Freier Platz zum Zeichnen: 1 bis 4 Felder nebeneinander, Höhe am Rand ziehbar, auf Wunsch mit Überschriften und Schreibzeilen darunter */
const ZF_GRUND = [["", "Leer"], ["punkte", "Punkte"], ["karo", "Kästchen 5 mm"], ["cm", "Kästchen 1 cm"]];
function zeichenGrund(art, x0, y0, w, h, genau) {
  if (!art) return "";
  if (art === "cm" || (genau && art === "karo")) {
    // genau: das Raster füllt das Feld von Rand zu Rand, 10 cm sind 10 cm
    const k = art === "cm" ? 10 : 5, e = genau ? .01 : -.5, nx = Math.floor((w + e) / k), ny = Math.floor((h + e) / k), ax = genau ? x0 : x0 + (w - nx * k) / 2, ay = genau ? y0 : y0 + (h - ny * k) / 2;
    let p = ""; for (let i = 0; i <= nx; i++) p += `M${r2(ax + i * k)} ${r2(ay)}v${ny * k}`; for (let i = 0; i <= ny; i++) p += `M${r2(ax)} ${r2(ay + i * k)}h${nx * k}`;
    return `<path d="${p}" fill="none" stroke="#c3cad3" stroke-width=".18"/>`;
  }
  // ganze 5-mm-Schritte, mittig im Feld; Punkte bleiben vom Rahmen weg
  const rand = art === "karo" ? .5 : 5, nx = Math.floor((w - rand) / 5), ny = Math.floor((h - rand) / 5), ax = x0 + (w - nx * 5) / 2, ay = y0 + (h - ny * 5) / 2;
  let p = "";
  if (art === "karo") {
    for (let i = 0; i <= nx; i++) p += `M${r2(ax + i * 5)} ${r2(ay)}v${ny * 5}`;
    for (let i = 0; i <= ny; i++) p += `M${r2(ax)} ${r2(ay + i * 5)}h${nx * 5}`;
    return `<path d="${p}" fill="none" stroke="#c3cad3" stroke-width=".18"/>`;
  }
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) p += `M${r2(ax + i * 5)} ${r2(ay + j * 5)}h.01`;
  return `<path d="${p}" fill="none" stroke="#98a1ac" stroke-width=".55" stroke-linecap="round"/>`;
}
baustein("zeichnen", {
  name: "Zeichenfeld", kat: "text", such: "malen zeichnen skizze malfeld rahmen platz bild vorher nachher", ic: "M4 5h16v14H4zM8 15.5l1-3 5.5-5.5 2 2L11 14.5z",
  neu: () => ({ n: 1, h: 70, fb: 0, rahmen: "voll", grund: "", titel: "", z: 0, lin: "" }),
  anw: "Zeichne.",
  f: [{ t: "lang", k: "titel", l: "Überschriften (eine Zeile je Feld)", zeilen: 2 },
    { t: "zahl", k: "n", l: "Felder nebeneinander", min: 1, max: 4 }, { t: "zahl", k: "z", l: "Schreibzeilen darunter", min: 0, max: 8, gruppe: "umfang" },
    { t: "zahl", k: "h", l: "Höhe (mm)", min: 20, max: 220, step: 5 }, { t: "zahl", k: "fb", l: "Breite je Feld (mm, 0 = ganze Breite)", min: 0, max: 270, step: 5, gruppe: "aussehen" },
    { t: "wahl", k: "rahmen", l: "Rahmen", o: [["voll", "Linie"], ["strich", "Gestrichelt"], ["ohne", "Ohne"]] },
    { t: "wahl", k: "grund", l: "Hintergrund", o: ZF_GRUND, gruppe: "aussehen" }, LIN()],
  render(d, c) {
    const n = Math.max(1, Math.min(4, d.n || 1)), lue = 5, wv = (c.w - lue * (n - 1)) / n, w = +d.fb > 0 ? Math.min(wv, Math.max(10, +d.fb)) : wv, genau = +d.fb > 0, xr = (c.w - n * w - lue * (n - 1)) / 2, h = Math.max(20, d.h || 70), o = { fam: c.fam, size: c.size };
    const titel = String(d.titel || "").split("\n").slice(0, n).map(t => t.trim()), art = linArt(d, c);
    const kopf = titel.map(t => t ? satz([{ t, b: true }], { w, ...o, lh: 1.25 }) : null), kh = Math.max(0, ...kopf.map(s => s ? s.h + 1.5 : 0));
    let svg = "", unten = kh + h;
    for (let i = 0; i < n; i++) {
      const x0 = xr + i * (w + lue);
      if (kopf[i]) svg += `<g transform="translate(${r2(x0)} ${r2(kh - 1.5 - kopf[i].h)})">${kopf[i].svg}</g>`;
      svg += zeichenGrund(d.grund, x0, kh, w, h, genau);
      const e = genau ? 0 : .2;
      if (d.rahmen !== "ohne") svg += S.rect(x0 + e, kh + e, w - 2 * e, h - 2 * e, { farbe: FARBE.linie, fill: "none", d: .4, rx: genau ? 0 : 2, strich: d.rahmen === "strich" ? "2 1.5" : "" });
      if (d.z > 0) { const L = lineatur(art, w, d.z); svg += `<g transform="translate(${r2(x0)} ${r2(kh + h + 3)})">${L.svg}</g>`; unten = kh + h + 3 + L.h; }
    }
    return { h: unten, svg, zieh: { k: "h", min: 20, max: 220, schritt: 1, name: "Höhe (mm)" } };
  },
});
baustein("abstand", {
  name: "Abstand", kat: "text", ic: "M5 3h14M5 21h14M12 7v10M9 9.5l3-3 3 3M9 14.5l3 3 3-3",
  neu: () => ({ h: 15 }),
  f: [{ t: "zahl", k: "h", l: "Höhe (mm)", min: 2, max: 200, step: 1 }],
  render: d => ({ h: d.h || 10, svg: "", zieh: { k: "h", min: 2, max: 200, schritt: 1, name: "Abstand (mm)" } }),
  word: (d, c, W) => [W.leer(d.h)],
});
baustein("umbruch", {
  name: "Seitenumbruch", kat: "text", ic: "M5 3v6h14V3M5 21v-6h14v6M3 12h3M9 12h2M14 12h2M19 12h2",
  neu: () => ({}), f: [{ t: "wahl", k: "fmt", l: "Folgende Seiten", o: [["", "wie bisher"], ["hoch", "Hochformat"], ["quer", "Querformat"]], std: "" }], umbruch: true,
  render: () => ({ h: 0, svg: "" }),
});

/* ---------- Feedback (früher Selbsteinschätzung) ----------
   Growth Mindset: vom Samen zur Blüte – „noch nicht“ ist ein Anfang, kein Scheitern. Die Kinder kreuzen ihre Stufe an. */
const BLUME_STUFEN = [["Samen", "Ich fange an."], ["Keimling", "Ich übe noch."], ["Knospe", "Fast geschafft!"], ["Blüte", "Ich kann es!"]];
function blumeStufe(i, cx, boden, g) {
  // g = Höhe der Zeichnung in mm; Boden als flacher Hügel, darüber die Pflanze in der jeweiligen Stufe
  const ERDE = "#8b6a4a", ERDE_H = "#efe4d6", STIEL = "#3f8f3f", BLATT = "#7cc25a", r2l = v => r2(v);
  let o = `<path d="M${r2l(cx - g * .42)} ${r2l(boden)}Q${r2l(cx)} ${r2l(boden - g * .16)} ${r2l(cx + g * .42)} ${r2l(boden)}Z" fill="${ERDE_H}" stroke="${ERDE}" stroke-width=".35"/>`;
  const stiel = h => `<path d="M${r2l(cx)} ${r2l(boden - g * .07)}C${r2l(cx - g * .03)} ${r2l(boden - h * .5)} ${r2l(cx + g * .03)} ${r2l(boden - h * .7)} ${r2l(cx)} ${r2l(boden - h)}" fill="none" stroke="${STIEL}" stroke-width=".6" stroke-linecap="round"/>`;
  const blatt = (y, s, seite) => { const x2 = cx + seite * g * .2 * s, yy = y - g * .08 * s; return `<path d="M${r2l(cx)} ${r2l(y)}Q${r2l(cx + seite * g * .04 * s)} ${r2l(yy - g * .09 * s)} ${r2l(x2)} ${r2l(yy)}Q${r2l(cx + seite * g * .12 * s)} ${r2l(y + g * .03 * s)} ${r2l(cx)} ${r2l(y)}Z" fill="${BLATT}" stroke="${STIEL}" stroke-width=".3"/>`; };
  if (i === 0) {
    // Samen in der Erde
    o += `<ellipse cx="${r2l(cx)}" cy="${r2l(boden - g * .045)}" rx="${r2l(g * .07)}" ry="${r2l(g * .045)}" fill="#a0703c" stroke="#6b4a26" stroke-width=".3" transform="rotate(-20 ${r2l(cx)} ${r2l(boden - g * .045)})"/>`;
  } else if (i === 1) {
    o += stiel(g * .32) + blatt(boden - g * .3, .9, -1) + blatt(boden - g * .3, .9, 1);
  } else if (i === 2) {
    const h = g * .72;
    o += stiel(h) + blatt(boden - g * .28, 1.1, -1) + blatt(boden - g * .45, 1, 1);
    o += `<path d="M${r2l(cx)} ${r2l(boden - h - g * .2)}C${r2l(cx + g * .1)} ${r2l(boden - h - g * .1)} ${r2l(cx + g * .08)} ${r2l(boden - h + g * .02)} ${r2l(cx)} ${r2l(boden - h + g * .02)}C${r2l(cx - g * .08)} ${r2l(boden - h + g * .02)} ${r2l(cx - g * .1)} ${r2l(boden - h - g * .1)} ${r2l(cx)} ${r2l(boden - h - g * .2)}Z" fill="#f2a7bd" stroke="#c45d7c" stroke-width=".35"/>`;
    o += `<path d="M${r2l(cx - g * .06)} ${r2l(boden - h + g * .01)}Q${r2l(cx)} ${r2l(boden - h - g * .08)} ${r2l(cx + g * .06)} ${r2l(boden - h + g * .01)}" fill="${BLATT}" stroke="${STIEL}" stroke-width=".3"/>`;
  } else {
    const h = g * .7, fy = boden - h - g * .08;
    o += stiel(h) + blatt(boden - g * .26, 1.1, -1) + blatt(boden - g * .42, 1, 1);
    for (let k = 0; k < 8; k++) { const w = k * Math.PI / 4, px = cx + Math.cos(w) * g * .12, py = fy + Math.sin(w) * g * .12; o += `<ellipse cx="${r2l(px)}" cy="${r2l(py)}" rx="${r2l(g * .085)}" ry="${r2l(g * .05)}" transform="rotate(${r2l(w * 180 / Math.PI)} ${r2l(px)} ${r2l(py)})" fill="#ffd34d" stroke="#d99a00" stroke-width=".3"/>`; }
    o += S.kreis(cx, fy, g * .075, { fill: "#f08a24", farbe: "#c0661a", d: .3 });
  }
  return o;
}
baustein("selbst", {
  name: "Feedback", kat: "text", such: "selbsteinschätzung feedback rückmeldung growth mindset blume samen smileys ampel sterne", ic: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M8 14.5c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4M9 9.5v.5M15 9.5v.5",
  neu: () => ({ text: "So gut konnte ich das:", art: "blumen" }),
  f: [{ t: "wahl", k: "art", l: "Darstellung", o: [["blumen", "Samen bis Blüte"], ["smileys", "Smileys"], ["sterne", "Sterne"], ["ampel", "Ampel"]] },
    { t: "an", k: "saetze", l: "Sätze unter den Blumen", standard: true, wenn: d => (d.art || "smileys") === "blumen" }],
  render(d, c) {
    const fz = c.size * PT;
    if (d.art === "blumen") {
      const t = satz(d.text || "", { w: c.w, size: c.size * .95, fam: c.fam, y0: 0 });
      const zonen = [{ t: "text", k: "text", plain: true, einzeilig: true, x: 0, y: 0, w: c.w, h: Math.max(t.h, fz * 1.3), size: c.size * .95, lh: 1.45 }];
      const g = Math.max(24, fz * 4.6), sw = Math.min(c.w / 4, g * 1.6), x0 = (c.w - sw * 4) / 2, y0 = t.h + 2, boden = y0 + g, cs = c.size * .7;
      let svg = t.svg, y = boden, extra = 0;
      BLUME_STUFEN.forEach(([name, satzT], i) => {
        const cx = x0 + sw * i + sw / 2;
        svg += blumeStufe(i, cx, boden, g);
        // Ankreuzkreis unter der Pflanze, darunter klein der Satz
        svg += S.kreis(cx, boden + 4, 1.8, { d: .35 });
        if (d.saetze !== false) {
          const L = AB.blattSprache?.(c), u = L ? AB.uebersetze(satzT, L.code) : null;
          if (u && L.nur) svg += AB.uebersetzungSvg(u, { x0: cx - sw / 2 + 1, y0: boden + 8 - cs * PT * .55, w: sw - 2, size: cs, farbe: FARBE.grau, code: L.code, mitte: true }).svg;
          else {
            svg += txt(cx, boden + 8 + cs * PT * .4, satzT, { fam: c.fam, size: cs, anchor: "mitte", farbe: FARBE.grau });
            if (u) { const k = AB.uebersetzungSvg(u, { x0: cx - sw / 2 + 1, y0: boden + 8 + cs * PT * .75, w: sw - 2, size: cs * .85, code: L.code, mitte: true }); svg += k.svg; extra = Math.max(extra, k.h); }
          }
        }
        void name;
      });
      y = boden + 6 + (d.saetze !== false ? cs * PT * 1.6 + 2 + extra : 0);
      return { h: y, svg, zonen };
    }
    const h = 12, cy = h / 2;
    const s = satz(d.text || "", { w: c.w - 45, size: c.size * .95, fam: c.fam });
    let svg = `<g transform="translate(0 ${r2(cy - s.h / 2)})">${s.svg}</g>`, xx = Math.min(s.breite + 6, c.w - 40);
    const zonen = [{ t: "text", k: "text", plain: true, einzeilig: true, x: 0, y: cy - s.h / 2, w: Math.max(10, xx - 4), h: s.h, size: c.size * .95, lh: 1.45 }];
    if (d.art === "smileys" || !d.art) ["gut", "mittel", "schlecht"].forEach((a, i) => { svg += smiley(xx + 5 + i * 12, cy, 4.5, a); });
    else if (d.art === "sterne") for (let i = 0; i < 3; i++) svg += stern(xx + 5 + i * 11, cy, 4.6, "none", FARBE.linie);
    else ["#e74c3c", "#f1c40f", "#2ecc71"].forEach((f, i) => { svg += S.kreis(xx + 5 + i * 11, cy, 4.2, { d: .35 }) + S.kreis(xx + 5 + i * 11, cy, 3, { farbe: f, d: .5 }); });
    return { h, svg, zonen };
  },
});

/* ---------- Richtig oder falsch ---------- */
const zeilen = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);
baustein("richtigfalsch", {
  name: "Richtig oder falsch", kat: "quiz", ic: "M4 6h10M4 12h10M4 18h10M17 5l1.5 1.5L21 4M17 11l4 4M21 11l-4 4",
  neu: () => ({ anw: "Kreuze an: richtig oder falsch?", text: "Der Igel hält Winterschlaf. = r\nSpinnen haben sechs Beine. = f\nDer Wal ist ein Säugetier. = r" }),
  anw: "Kreuze an: richtig oder falsch?",
  f: [{ t: "lang", k: "text", l: "Aussagen (je Zeile, am Ende = r oder = f)", zeilen: 6 }],
  render(d, c) {
    const items = zeilen(d.text).map(z => { const m = /^(.*?)\s*=\s*([rf])\s*$/i.exec(z); return m ? { t: m[1], r: m[2].toLowerCase() === "r" } : { t: z, r: null }; });
    const sp = 16, tw = c.w - 2 * sp, kb = 5;
    let y = 0, svg = txt(tw + sp / 2, 4, "richtig", { fam: c.fam, size: c.size * .75, anchor: "mitte", farbe: FARBE.grau }) + txt(tw + sp * 1.5, 4, "falsch", { fam: c.fam, size: c.size * .75, anchor: "mitte", farbe: FARBE.grau });
    y = 6; const br = [];
    // neben einem höheren Nachbarn: Zeilen etwas weiter auseinander (höchstens 6 mm mehr je Zeile)
    const ex = AB.dehnExtra(this, d, c, items.length, 6);
    for (const it of items) {
      const s = satz(it.t, { w: tw - 3, size: c.size, fam: c.fam, y0: y + ex / 2 });
      const h = Math.max(s.h, 8) + ex, my = y + h / 2;
      svg += s.svg;
      [true, false].forEach((v, i) => {
        const cx = tw + sp / 2 + i * sp;
        svg += S.rect(cx - kb / 2, my - kb / 2, kb, kb, { d: .35, rx: .6 });
        if (c.loes && it.r === v) svg += S.pfad(`M${r2(cx - 1.8)} ${r2(my - 1.8)}l3.6 3.6M${r2(cx + 1.8)} ${r2(my - 1.8)}l-3.6 3.6`, { farbe: FARBE.loes, d: .55 });
      });
      svg += S.linie(0, y + h + .8, c.w, y + h + .8, { farbe: "#dde2e7", d: .2 });
      y += h + 1.6; br.push(y);
    }
    return { h: y, svg, br };
  },
});

AB.B.richtigfalsch.word = (d, c, W) => {
  const items = zeilen(d.text).map(z => { const m = /^(.*?)\s*=\s*([rf])\s*$/i.exec(z); return m ? { t: m[1], r: m[2].toLowerCase() === "r" } : { t: z, r: null }; });
  const kb = an => [W.p([{ t: c.loes && an ? "☒" : "☐", font: "Segoe UI Symbol", size: c.size * 1.15, farbe: c.loes && an ? FARBE.loes : undefined }], { align: "mitte" })];
  const klein = t => [W.p([{ t, grau: true, size: c.size * .75 }], { align: "mitte" })];
  return [W.tab([[{ inhalt: [W.p("")] }, { inhalt: klein("richtig") }, { inhalt: klein("falsch") }], ...items.map(it => [{ inhalt: W.text(it.t) }, { inhalt: kb(it.r === true) }, { inhalt: kb(it.r === false) }])],
    { breite: c.w, spalten: [c.w - 36, 18, 18], linien: true, zeilenH: 8 })];
};

/* ---------- Ankreuzen (Auswahl) ----------
   [Bild 1] im Text setzt das erste eigene Bild ein: allein als Bildantwort, mit Text daneben als Bild mit Wort, in der Frage groß darunter */
const BILD_RE = /\[Bild (\d+)\]/;
const bildAus = t => { const m = BILD_RE.exec(t); return { i: m ? +m[1] - 1 : -1, t: m ? t.replace(BILD_RE, " ").replace(/\s+/g, " ").trim() : t }; };
function auswahlBild(d, c, i, x0, y0, hMax, wMax) {
  const b = (d.bilder || [])[i], q = b?.ratio || .75; let h = hMax, w = h / q; if (w > wMax) { w = wMax; h = w * q; }
  return { w, h, svg: b?.src ? S.bild(b.src, x0, y0, w, h) : c.editor ? S.rect(x0, y0, w, h, { farbe: FARBE.hell, strich: "2 1.5", fill: "#f7f8fa" }) + AB.txPause(() => txt(x0 + w / 2, y0 + h / 2 + 1, `Bild ${i + 1}`, { fam: AB.bs(), size: 10, farbe: FARBE.grau, anchor: "mitte" })) : "" };
}
function auswahlMitBildern(d, c, fragen) {
  let y = 0, svg = ""; const br = [], o = { fam: c.fam, size: c.size }, K = c.size * PT, kb = K * .72, lh = K * 1.55, bh = Math.max(10, +d.bh || 25), gap = 8;
  const kreuz = (x0, y0, r) => S.rect(x0, y0, kb, kb, { d: .35, rx: .5 }) + (c.loes && r ? S.pfad(`M${r2(x0 + .8)} ${r2(y0 + .8)}l${r2(kb - 1.6)} ${r2(kb - 1.6)}M${r2(x0 + kb - .8)} ${r2(y0 + .8)}l${r2(1.6 - kb)} ${r2(kb - 1.6)}`, { farbe: FARBE.loes, d: .55 }) : "");
  for (const q of fragen) {
    const f = bildAus(q.t);
    if (f.t) { const s = satz(f.t, { w: c.w, ...o, y0: y }); svg += s.svg; y += s.h; }
    if (f.i >= 0) { const b = auswahlBild(d, c, f.i, 3, y + 1, bh * 1.6, c.w - 6); svg += b.svg; y += b.h + 3; }
    /* Antworten in Reihen: Kästchen, Bild, Wort darunter; das Kästchen steht mittig neben dem Bild */
    const teile = q.a.map(a => { const z = bildAus(a.t), b = z.i >= 0 ? auswahlBild(d, c, z.i, 0, 0, bh, c.w - 6 - kb - 2) : null, wmax = b ? Math.max(b.w, 30) : c.w - 6 - kb - 2, s = z.t ? satz(z.t, { w: wmax, ...o }) : null;
      return { a, z, b, s, w: kb + 2 + Math.max(b ? b.w : 0, s ? s.breite : 0), h: b ? b.h + (s ? s.h + .5 : 0) : Math.max(lh, s ? s.h : 0) }; });
    let reihe = [], rw = 0;
    const raus = () => {
      if (!reihe.length) return; const rh = Math.max(...reihe.map(t => t.h)); let xx = 3;
      y += 1;
      for (const t of reihe) {
        const y0 = y + (t.b ? 0 : (rh - t.h) / 2), innen = t.w - kb - 2, bx = xx + kb + 2;
        svg += kreuz(xx, t.b ? y0 + (t.b.h - kb) / 2 : y0 + (t.s ? t.s.LH : lh) / 2 - kb * .5, t.a.r);
        if (t.b) svg += auswahlBild(d, c, t.z.i, bx + (innen - t.b.w) / 2, y0, bh, c.w - 6 - kb - 2).svg;
        if (t.s) svg += satz(t.z.t, { w: Math.max(innen, t.s.breite) + .05, ...o, x0: bx, y0: y0 + (t.b ? t.b.h + .5 : 0), align: t.b ? "mitte" : "links" }).svg;
        xx += t.w + gap;
      }
      y += rh + 2; reihe = []; rw = 0;
    };
    for (const t of teile) { if (reihe.length && (!d.nebeneinander || rw + t.w > c.w - 3)) raus(); reihe.push(t); rw += t.w + gap; }
    raus(); y += 2.5; br.push(y);
  }
  return { h: y, svg, br };
}
baustein("auswahl", {
  name: "Ankreuzen", kat: "quiz", ic: "M4 5h4v4H4zM4 15h4v4H4zM11 7h9M11 17h9M5 16l2 2",
  neu: () => ({ anw: "Kreuze die richtige Antwort an.", text: "Wie viele Beine hat ein Käfer?\n- vier\n+ sechs\n- acht\nWelches Tier legt Eier?\n+ das Huhn\n- die Kuh\n- das Pferd", nebeneinander: true, bilder: [], bh: 25 }),
  anw: "Kreuze die richtige Antwort an.",
  f: [{ t: "lang", k: "text", l: "Fragen und Antworten (+ richtig, − falsch)", zeilen: 8 }, bilderFeld("Eigene Bilder (im Text als [Bild 1], [Bild 2] …)", d => Math.min(12, Math.max(4, Math.ceil(((d.bilder || []).findLastIndex(b => b?.src) + 2) / 4) * 4))),
    { t: "an", k: "nebeneinander", l: "Antworten nebeneinander" }, { t: "zahl", k: "bh", l: "Bildhöhe (mm)", min: 10, max: 90, gruppe: "aussehen", wenn: d => BILD_RE.test(d.text || "") }],
  /* neues Bild: als weitere Antwort in den Text setzen, wenn es dort noch nicht vorkommt */
  nachBild(d, i) { if (!String(d.text || "").includes(`[Bild ${i + 1}]`)) d.text = String(d.text || "").replace(/\s+$/, "") + `\n- [Bild ${i + 1}]`; },
  render(d, c) {
    const fragen = []; let f = null;
    for (const z of zeilen(d.text)) {
      const m = /^([+-])\s*(.*)$/.exec(z);
      if (m) { if (!f) { f = { t: "", a: [] }; fragen.push(f); } f.a.push({ t: m[2], r: m[1] === "+" }); }
      else { f = { t: z, a: [] }; fragen.push(f); }
    }
    if (BILD_RE.test(d.text || "")) return auswahlMitBildern(d, c, fragen);
    let y = 0, svg = ""; const br = [], kb = c.size * PT * .72;
    const ex = AB.dehnExtra(this, d, c, fragen.length - 1, 10);
    for (const q of fragen) {
      if (q.t) { const s = satz(q.t, { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s.svg; y += s.h; }
      const lh = c.size * PT * 1.55;
      let xx = 3, zeileY = y;
      for (const a of q.a) {
        const tw = txtBreite(a.t, { fam: c.fam, size: c.size }) + kb + 3;
        if (!d.nebeneinander || xx + tw > c.w) { if (xx > 3) { zeileY += lh; } xx = 3; }
        const bl = zeileY + lh * .72;
        svg += S.rect(xx, bl - kb * .95, kb, kb, { d: .35, rx: .5 });
        if (c.loes && a.r) svg += S.pfad(`M${r2(xx + .8)} ${r2(bl - kb * .95 + .8)}l${r2(kb - 1.6)} ${r2(kb - 1.6)}M${r2(xx + kb - .8)} ${r2(bl - kb * .95 + .8)}l${r2(-(kb - 1.6))} ${r2(kb - 1.6)}`, { farbe: FARBE.loes, d: .55 });
        if (d.nebeneinander) { svg += txt(xx + kb + 2, bl, a.t, { fam: c.fam, size: c.size }); xx += tw + 8; }
        else { /* lange Antworten umbrechen statt das ganze Blatt zu verkleinern */
          const s = satz(a.t, { w: c.w - xx - kb - 2, size: c.size, fam: c.fam, x0: xx + kb + 2, y0: zeileY + lh * .72 - c.size * PT * .95 }); svg += s.svg; zeileY += Math.max(lh, s.h + lh * .3); }
      }
      y = (d.nebeneinander ? zeileY + lh : zeileY) + 2.5 + (q !== fragen[fragen.length - 1] ? ex : 0); br.push(y);
    }
    return { h: y, svg, br };
  },
});

/* ---------- Zuordnen / Verbinden ---------- */
/* rechts mehrere Ziele möglich: „die Katze = Kann ich anfassen | Kann ich sehen oder zählen“ (mehrere Linien gehen ab) */
const zuZiele = z => z.split("=").slice(1).join("=").split(" | ").map(x => x.trim()).filter(Boolean);
const zuRechts = t => [...new Set(zeilen(t).flatMap(zuZiele))];
baustein("zuordnen", {
  name: "Verbinden", kat: "quiz", ic: "M4 6h5M4 12h5M4 18h5M15 6h5M15 12h5M15 18h5M9 6l6 12M9 18l6-6M9 12l6-6",
  neu: () => ({ anw: "Verbinde, was zusammengehört.", text: "Hund = bellen\nKatze = miauen\nKuh = muhen\nEnte = quaken", reihe: [] }),
  anw: "Verbinde, was zusammengehört.",
  f: [{ t: "lang", k: "text", l: "Paare (links = rechts)", zeilen: 6, gen: true }, { t: "wuerfel", l: "Rechts neu mischen" }],
  /* gleiche Begriffe rechts stehen nur einmal da (mehrere Linien führen hin): reihe mischt die verschiedenen rechten Begriffe */
  gen(d) { const n = zuRechts(d.text).length; let r = mischen([...Array(n).keys()]); if (n > 2) for (let k = 0; k < 10 && r.some((v, i) => v === i); k++) r = mischen(r); d.reihe = r; },
  render(d, c) {
    const paare = zeilen(d.text).map(z => [z.split("=")[0].trim(), zuZiele(z).join(" | "), zuZiele(z)]), rechts = zuRechts(d.text);
    if (!d.reihe || d.reihe.length !== rechts.length) this.gen(d);
    // Spalten nach der Textlänge; reicht der Platz nicht, wird die Schrift kleiner
    let size = c.size, lw, rw;
    for (let k = 0; k < 8; k++) {
      lw = Math.max(0, ...paare.map(p => AB.mess(p[0], c.fam, size))); rw = Math.max(0, ...rechts.map(r => AB.mess(r, c.fam, size)));
      if (lw + rw + 8 + 22 <= c.w || size <= c.size * .62) break;
      size *= .92;
    }
    /* sehr viele Paare (z. B. 24): Zeilenabstand enger, damit der Baustein auf eine Seite passt */
    const lh0 = Math.min(Math.max(9, size * PT * 1.9), Math.max(195 / Math.max(1, paare.length), size * PT * 1.25));
    const lh = c.hoehe > 0 && paare.length > 1 ? Math.max(lh0, Math.min(lh0 * 1.6, c.hoehe / paare.length)) : lh0, luecke = Math.max(22, Math.min(55, c.w - lw - rw - 8));
    const start = Math.max(0, (c.w - (lw + rw + 8 + luecke)) / 2), sw = start + lw + 4, rx = sw + luecke;
    let svg = "";
    const H = paare.length * lh, rh = H / Math.max(1, rechts.length), ry = j => rechts.length === paare.length ? j * lh + lh / 2 : j * rh + rh / 2;
    paare.forEach((p, i) => { const y = i * lh + lh / 2; svg += txt(sw - 4, y + size * PT * .3, p[0], { fam: c.fam, size, anchor: "rechts" }) + S.kreis(sw, y, 1, { fill: FARBE.linie, farbe: "none" }); });
    rechts.forEach((_, j) => { const y = ry(j), rp = rechts[d.reihe[j]]; svg += S.kreis(rx, y, 1, { fill: FARBE.linie, farbe: "none" }) + txt(rx + 4, y + size * PT * .3, rp ?? "", { fam: c.fam, size }); });
    if (c.loes) paare.forEach((p, i) => p[2].forEach(r => { const j = d.reihe.indexOf(rechts.indexOf(r)); svg += S.linie(sw + 1.5, i * lh + lh / 2, rx - 1.5, ry(j), { farbe: FARBE.loes, d: .45 }); }));
    return { h: H, svg };
  },
});
})();
