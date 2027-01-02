/* Arbeitsblatt – Steckbriefe (Waldfibel u. a.): einzelne Steckbriefe auswählen, kombinieren, ausfüllen lassen, drucken.
   Daten kommen aus den Themen (## Steckbriefe) über steckbrief-daten.js, erzeugt von tools/build.py. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, baustein } = AB;
const L = FARBE.loes, GRUEN = "#0f5a3c", HELL = "#bfe0b5";
const ALLE = () => (AB.STECKBRIEFE || []).filter(s => !AB.steckbriefAus?.(s));
const ROH = () => AB.STECKBRIEFE || [];
const finde = id => ROH().find(s => s.id === id);
const gruppen = () => [...new Set(ALLE().map(s => s.gruppe).filter(Boolean))];
const hit = (i, x, y, w, h) => `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(1, w))}" height="${r2(Math.max(1, h))}" fill="#fff" fill-opacity="0"/>`;
const bildPfad = b => "bilder/" + b;

/* ein Steckbrief auf Breite w im Stil der Waldfibel; liefert { h, svg } */
const SERIF = "Serif4";
const bildBox = (src, x, y, w, h, ausr = "xMidYMax") => `<image href="${src}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" preserveAspectRatio="${ausr} meet"/>`;
function steckbrief(s, d, c, w, i, gFest, fest = {}) {
  const fs = c.size * (w < 110 ? .9 : 1), fz = fs * PT, o = { fam: c.fam, size: fs };
  const ausfuellen = d.modus === "ausfuellen";
  const bl = d.bild === "keins" ? [] : (s.bilder || []);
  const oben = bl.length > 1 ? bl[0] : null, unten = d.bild === "eins" ? (oben ? null : bl[0]) : (bl.length > 1 ? bl[1] : bl[0]);
  /* Titel: „Die“ in kleinem grünem Kasten, darunter der Name groß */
  /* ohne Balken: Titel schlicht in Blattschrift, kein Schild */
  if (d.balken === false) return steckbriefSchlicht(s, d, c, w, i, gFest, fest, { fs, fz, o, ausfuellen, oben, unten });
  const pad = 2.6, ngMax = fs * 3.1, nb1 = txtBreite(s.name, { fam: SERIF, size: 1 });
  const ng = fest.ng ?? Math.max(fs * 1.4, Math.min(ngMax, (w * (oben ? .62 : .92) - 2 * pad) / nb1)), nz = ng * PT;
  const ag = ng * .62, az = ag * PT;
  const artW = s.art ? txtBreite(s.art, { fam: SERIF, size: ag }) + 2 * pad : 0, artH = s.art ? az * 1.25 + 1.2 : 0;
  const nameW = nb1 * ng + 2 * pad, nameH = nz * 1.12 + 1.6;
  let svg = hit(i, 0, 0, w, artH + nameH);
  if (s.art) svg += S.rect(0, 0, artW, artH + .3, { fill: GRUEN, farbe: "none" }) + txt(pad, artH - 1.6, s.art, { fam: SERIF, size: ag, farbe: "#fff" });
  svg += S.rect(0, artH, nameW, nameH, { fill: GRUEN, farbe: "none" }) + txt(pad, artH + nameH - nz * .3 - .8, s.name, { fam: SERIF, size: ng, farbe: "#fff" });
  if (s.latein) {
    const lt = [...s.latein].join(" "), lg = fs * .78, lx = (s.art ? artW : nameW) + 3;
    if (lx + txtBreite(lt, { fam: SERIF, size: lg }) < (oben ? w * .62 : w)) svg += txt(lx, s.art ? artH - 2 : artH - 1, lt, { fam: SERIF, size: lg, i: true, farbe: GRUEN });
  }
  let y = artH + nameH;
  if (oben) { const bx = nameW + 3; svg += bildBox(bildPfad(oben), bx, 0, w - bx, y + 4.5, "xMaxYMax"); }
  /* Schild STECKBRIEF */
  const sg = fs * .72, sT = [..."STECKBRIEF"].join(" "), sw = txtBreite(sT, { fam: c.fam, size: sg, b: true }) + 7;
  y += 1.6;
  svg += S.rect(0, y, sw, sg * PT * 1.6, { fill: HELL, farbe: "none" }) + txt(3.5, y + sg * PT * 1.18, sT, { fam: c.fam, size: sg, b: true, farbe: GRUEN });
  y += sg * PT * 1.6;
  /* Zeilen „Lebensalter: bis 800 Jahre“ mit Trennlinien */
  svg += S.linie(0, y, w, y, { d: .45, farbe: "#1a1a1a" });
  for (const [k, v] of s.felder || []) {
    let rh;
    if (ausfuellen) {
      const kb = txtBreite(k + ":", { ...o, b: true }) + 2;
      rh = fz * 2.1;
      svg += txt(0, y + rh - 2.2, k + ":", { ...o, b: true }) + S.linie(kb, y + rh - 1.6, w, y + rh - 1.6, { d: .25, farbe: FARBE.hell, strich: "1.2 1" });
      if (c.loes) { const vs = Math.min(fs, fs * (w - kb - 2) / Math.max(1, txtBreite(v, o))); svg += txt(kb + 1, y + rh - 2.2, v, { ...o, size: vs, farbe: L }); }
    } else {
      const t = satz(`**${k}:** ${v}`, { w, ...o, x0: 0, y0: 0 });
      rh = t.h + 2.4;
      svg += `<g transform="translate(0 ${r2(y + 1.2)})">${t.svg}</g>`;
    }
    y += rh; svg += S.linie(0, y, w, y, { d: .3, farbe: "#1a1a1a" });
  }
  /* großes Bild unten – in einer Reihe für alle auf derselben Höhe */
  const yTab = y;
  if (fest.yBild != null) y = Math.max(y, fest.yBild);
  if (unten) { const g = gFest ?? (+d.gr || 70); y += 3; svg += bildBox(bildPfad(unten), 0, y, w, g, "xMidYMid"); y += g; }
  if (d.text && s.text) { y += 2; const t = satz(s.text, { w, fam: c.fam, size: fs * .85, x0: 0, y0: 0, farbe: FARBE.grau }); svg += `<g transform="translate(0 ${r2(y)})">${t.svg}</g>`; y += t.h; }
  return { h: y, svg, ng, yTab };
}

function steckbriefSchlicht(s, d, c, w, i, gFest, fest, { fs, fz, o, ausfuellen, oben, unten }) {
  const tf = FARBE.tinte, ngMax = fs * 2.2, nb1 = txtBreite((s.art ? s.art + " " : "") + s.name, { fam: c.fam, size: 1, b: true });
  const ng = fest.ng ?? Math.max(fs * 1.2, Math.min(ngMax, (w * (oben ? .62 : .92)) / nb1)), nz = ng * PT;
  let svg = hit(i, 0, 0, w, nz * 1.4);
  const titel = (s.art ? s.art + " " : "") + s.name;
  svg += txt(0, nz * 1.02, titel, { fam: c.fam, size: ng, b: true, farbe: tf });
  let y = nz * 1.35;
  if (s.latein) { const lg = fs * .78; svg += txt(0, y + lg * PT * .9, s.latein, { fam: c.fam, size: lg, i: true, farbe: FARBE.grau }); y += lg * PT * 1.4; }
  if (oben) { const bx = Math.min(w * .62, txtBreite(titel, { fam: c.fam, size: ng, b: true }) + 4); svg += bildBox(bildPfad(oben), bx, 0, w - bx, y + 4.5, "xMaxYMax"); }
  y += 1.6;
  svg += S.linie(0, y, w, y, { d: .45, farbe: "#1a1a1a" });
  for (const [k, v] of s.felder || []) {
    let rh;
    if (ausfuellen) {
      const kb = txtBreite(k + ":", { ...o, b: true }) + 2;
      rh = fz * 2.1;
      svg += txt(0, y + rh - 2.2, k + ":", { ...o, b: true }) + S.linie(kb, y + rh - 1.6, w, y + rh - 1.6, { d: .25, farbe: FARBE.hell, strich: "1.2 1" });
      if (c.loes) { const vs = Math.min(fs, fs * (w - kb - 2) / Math.max(1, txtBreite(v, o))); svg += txt(kb + 1, y + rh - 2.2, v, { ...o, size: vs, farbe: L }); }
    } else {
      const t = satz(`**${k}:** ${v}`, { w, ...o, x0: 0, y0: 0 });
      rh = t.h + 2.4;
      svg += `<g transform="translate(0 ${r2(y + 1.2)})">${t.svg}</g>`;
    }
    y += rh; svg += S.linie(0, y, w, y, { d: .3, farbe: "#1a1a1a" });
  }
  const yTab = y;
  if (fest.yBild != null) y = Math.max(y, fest.yBild);
  if (unten) { const g = gFest ?? (+d.gr || 70); y += 3; svg += bildBox(bildPfad(unten), 0, y, w, g, "xMidYMid"); y += g; }
  if (d.text && s.text) { y += 2; const t = satz(s.text, { w, fam: c.fam, size: fs * .85, x0: 0, y0: 0, farbe: FARBE.grau }); svg += `<g transform="translate(0 ${r2(y)})">${t.svg}</g>`; y += t.h; }
  return { h: y, svg, ng, yTab };
}


/* =====================================================================
   Darstellung „Karte“ – Steckbrief-Karten für die Buch-Steckbriefe (WERKE, z. B. "tpw")
   1, 2 oder 4 Karten pro A4-Seite; die Karten füllen die Seite exakt, alle Karten einer Seite haben dieselbe Schriftgröße.
   Fotos werden nie beschnitten: Der Rahmen richtet sich nach dem Seitenverhältnis des Fotos (Paare nebeneinander oder
   untereinander, sonst ruhige Fläche um das ganze Foto).
   ===================================================================== */
const KG = "#1f6b45", KGD = "#164f35", KTINT = "#e8f1ea", KPANEL = "#eff4f0", KLINIE = "#d3dcd5", KGRAU = "#7e8a83", KFAM = "Andika";
const LRM = [
  ["T", "Teich", "#2f8a4e", "#e4f2e8", '<ellipse cx="12" cy="16" rx="10" ry="4.5"/><path d="M9 16V6"/><rect x="7.7" y="3" width="2.6" height="5" rx="1.3"/><path d="M14 15c0-3 1-5 3-7"/>'],
  ["S", "See", "#16808a", "#e0f1f2", '<path d="M2 12.5 7 6l3.5 4 2.5-3 9 5.5"/><path d="M2 16.5c2.5 0 3.5-1.2 5-1.2s2.5 1.2 5 1.2 3.5-1.2 5-1.2 2.5 1.2 5 1.2"/><path d="M5 20.5c2 0 2.8-1 4-1s2 1 4 1 2.8-1 4-1 2 1 3 1"/>'],
  ["B", "Bach", "#3c9fd6", "#e5f3fb", '<path d="M2 10c2.5 0 3-3 5.5-3S10 12 13 12s3-3.5 5.5-3.5H22"/><ellipse cx="6.5" cy="17.5" rx="2.4" ry="1.5"/><ellipse cx="13.5" cy="18.5" rx="2.8" ry="1.7"/><ellipse cx="19.8" cy="16.8" rx="1.7" ry="1.2"/>'],
  ["F", "Fluss", "#2566b0", "#e2ebf6", '<path d="M2 7.5c3 0 3-3 6-3s3 6 6 6 2-3 4-3"/><path d="M2 14.5c3 0 3-3 6-3s3 6 6 6 2-3 4-3"/><path d="M19 11h3.5m-2-2 2 2-2 2"/>'],
  ["W", "Wald", "#2f7a45", "#e3f1e6", '<path d="M12 3 6.5 10h2.6L4.5 16h15l-4.6-6h2.6z"/><path d="M12 16v5"/>'],
  ["G", "Garten und Park", "#5f7d1c", "#eef4dc", '<path d="M12 21v-9"/><path d="M12 12c0-4.5 3-7 8-7 0 4.5-3 7-8 7zM12 15c0-3.5-2.5-5.5-7-5.5 0 3.5 2.5 5.5 7 5.5z"/>'],
  ["D", "Dorf und Stadt", "#96582a", "#f7ebe1", '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5M10 20v-5.5h4V20"/>'],
  ["H", "Haus und Wohnung", "#75558a", "#f1eaf5", '<rect x="5" y="3.5" width="14" height="14.5" rx="1.5"/><path d="M12 3.5V18M5 10.5h14M3 21h18"/>'],
  ["O", "Feld und Wiese", "#8f6b00", "#f8f0d3", '<path d="M12 21V6M12 9c-2.6 0-4-1.6-4-4 2.6 0 4 1.6 4 4zM12 9c2.6 0 4-1.6 4-4-2.6 0-4 1.6-4 4zM12 15c-2.6 0-4-1.6-4-4 2.6 0 4 1.6 4 4zM12 15c2.6 0 4-1.6 4-4-2.6 0-4 1.6-4 4z"/>'],
  ["A", "See und Fluss", "#16808a", "#e0f1f2", '<path d="M2 12.5 7 6l3.5 4 2.5-3 9 5.5"/><path d="M2 16.5c2.5 0 3.5-1.2 5-1.2s2.5 1.2 5 1.2 3.5-1.2 5-1.2 2.5 1.2 5 1.2"/><path d="M5 20.5c2 0 2.8-1 4-1s2 1 4 1 2.8-1 4-1 2 1 3 1"/>'],
  ["M", "Meer", "#1d4f91", "#e1e8f3", '<path d="M2 18c2.5 0 3.5-1.5 5-1.5S9.5 18 12 18s3.5-1.5 5-1.5 2.5 1.5 5 1.5"/><path d="M3 14c1-5 5-9 10-9 4 0 6 3 4.5 5.5-1 1.6-3.5 1.6-4-.5"/>'],
];
/* Bücher mit eigenen Steckbriefen: Quellenangabe auf dem Blatt */
const WERKE = { tpw: "Th. Gretler, Tiere und Pflanzen am Wasser, Kosmos 2023", wfd: "H. Haag, Was fliegt denn da?, Kosmos 2022",
  wgv: "H. Haag, Welcher Gartenvogel ist das?, Kosmos 2024", kda: "B. Oftring, Was krabbelt denn da?, Kosmos 2022",
  tpf: "A. van Saan, H. Haag, B. Oftring, Tier- und Pflanzenführer, Kosmos 2022",
  wbl: "U. Stichmann-Marny, Was blüht denn da?, Kosmos 2022", wba: "H. Haag, Welcher Baum ist das?, Kosmos 2022", wes: "K. Hecker, Welche essbare Pflanze ist das?, Kosmos 2024",
  wpi: "B. Oftring, Welcher Pilz ist das?, Kosmos 2022", wst: "R. Hochleitner, Welcher Stein ist das?, Kosmos 2023",
  wsr: "S. und T. Dambeck, Welcher Stern ist das?, Kosmos 2022",
  wsm: "J. Poschadel, Welcher Schmetterling ist das?, Kosmos 2023", wtp: "A. Linstadt, Welche Tierspur ist das?, Kosmos 2020" };
const FELD_REIHE = ["Größe", "Aussehen", "Lebt", "Wächst", "Frisst", "Blüte", "Alltag", "Herkunft", "Achtung"];
const FELD_REIHE_BUCH = ["Was ist das", "Hellster Stern", "Größe", "Härte", "Strichfarbe", "Aussehen", "Besteht aus", "Zeit", "Geruch", "Stimme", "Lebt", "Lebensweise", "Wächst", "Entsteht", "Fundorte", "Bau", "Nest", "Netz", "Frisst", "Nachwuchs", "Eier", "Trittsiegel", "Losung", "Gewölle", "Fraßspuren", "Nutzen", "Blätter", "Blüte", "Blüht", "Früchte", "Sammelzeit", "Verwenden", "Alltag", "Zu sehen", "Unterwegs", "Zu finden", "Partner", "Heute", "Verwendung", "Schutz", "Speisepilz", "Herkunft", "Achtung", "Vorsicht"];   // freie Steckbriefe behalten ihre eigene Reihenfolge
const FELD_STD = ["Größe", "Aussehen", "Lebt", "Wächst", "Frisst", "Trittsiegel", "Losung", "Gewölle", "Fraßspuren", "Blüte", "Blätter", "Früchte", "Blüht", "Sammelzeit", "Verwenden", "Vorsicht", "Härte", "Besteht aus", "Zeit", "Lebensweise", "Entsteht", "Verwendung", "Speisepilz"];
const FELD_STD_GROSS = ["Alltag", "Stimme", "Nest", "Bau", "Netz", "Eier", "Nachwuchs", "Zu sehen", "Unterwegs", "Strichfarbe", "Fundorte", "Heute", "Geruch", "Partner", "Zu finden", "Schutz"];   // in Büchern zusätzlich, wenn eine Karte die Seite füllt (Alltag auch bei zwei)
/* Sterne und Weltraum: jede Karte hat eigene Felder, deshalb alle; nur bei vier Karten auf der Seite die wichtigsten */
const FELD_HIMMEL_4 = ["Was ist das", "Hellster Stern", "Größe", "Aussehen", "Zu sehen", "So findest du es", "Ein Jahr dauert"];
const istZeichnung = f => /^Zeichnung/.test(f?.foto || ""), stehtFrei = f => f?.frei || istZeichnung(f);   // freigestellt: ohne grauen Kasten
const WUSST = "Wusstest du";
let KID = 0;

/* Daten aus daten/arten/<werk>.json (Lebensraum, Maße der Fotos, Untergruppe) – kern.js lädt sie vor dem Zeichnen;
   ohne sie: Lebensraum leer, Fotos im Format 16:9 angenommen */
const tpwDaten = () => AB.artDaten;

/* Kartenmodell einer Art: Foto(s) mit Seitenverhältnis, Lebensraum, Felder */
function kModell(s, d, ps) {
  const t = tpwDaten().get(s.id) || {};
  const alle = (t.bilder?.length ? t.bilder : (s.bilder || []).map((b, i) => { const m = (s.masse || [])[i] || []; return { src: "bilder/" + b, foto: (s.fotos || [])[i] || "", b: m[0], h: m[1] }; }))
    .map(b => ({ src: b.src.startsWith("bilder/") ? b.src : "bilder/" + b.src, r: b.b && b.h ? b.b / b.h : 16 / 9, foto: b.foto || "", frei: b.frei }));
  const w = String(d.foto || "auto");
  let fotos = alle.slice(0, 2);
  if (w === "1") fotos = alle.slice(0, 1); else if (w === "2") fotos = alle.slice(1, 2).length ? alle.slice(1, 2) : alle.slice(0, 1);
  else if (w === "auto" && (ps === 2 || (ps === 4 && stehtFrei(alle[0])))) fotos = alle.slice(0, 1);
  const f = new Map((s.felder || []).filter(x => x[1]).map(x => [x[0], x[1]]));
  const wu = s.text || f.get(WUSST) || ""; f.delete(WUSST);
  return { id: s.id, name: s.name, art: /^(der|die|das)$/i.test(s.art || "") ? s.art.toLowerCase() : (s.art || ""), latein: s.latein || "", lr: s.lr || t.lr || [], fotos, f, wusst: wu,
    motiv: kMotiv(s), zeichnung: !s.werk, werk: s.werk || "", quelle: s.quelle || "" };
}
/* Was soll im Malrahmen („Ohne Foto“) stehen? Freie Steckbriefe kennen ihre Gruppe nur als Wort (z. B. „Laubbäume“, „Landtechnik“). */
function kMotiv(s) {
  if (s.gruppe === "Pflanzen") return "Male die Pflanze.";
  if (/^(Pilze|Mineralien|Edelsteine|Gesteine|Fossilien|Sternbilder|Sonnensystem|Sterne und Galaxien|Raumfahrt)$/.test(s.gruppe)) return "Male ein Bild dazu.";
  if (s.werk) return "Male das Tier.";
  const g = s.gruppe || "";
  if (/lebensmittel|getränk|süß|eiweiß|technik|pilz/i.test(g)) return "Male ein Bild dazu.";
  if (/pflanz|baum|bäume|obst|beere|blume|staude|kraut|kräut|gemüse|kohl|salat|apfel|getreide|grünland|wein|hopfen|ureinwohner/i.test(g)) return "Male die Pflanze.";
  return "Male das Tier.";
}
/* Felder, die bei den gewählten Arten vorkommen, in fester Reihenfolge */
function kFeldKeys(l) {
  const k = new Set(); for (const s of l) for (const [n, v] of s.felder || []) if (v && n !== WUSST) k.add(n);
  const R = l.length && l.every(s => s.werk) ? FELD_REIHE_BUCH : FELD_REIHE;
  return [...R.filter(x => k.has(x)), ...[...k].filter(x => !R.includes(x))];
}
/* Buch-Steckbriefe: feste Standardfelder; freie Steckbriefe (Fibeln) haben eigene Feldnamen – dort alle Felder (jede Karte zeigt nur ihre eigenen) */
const kStdFelder = (ps, l) => {
  const k = kFeldKeys(l), buch = l.every(s => s.werk), std = l.length && l.every(s => s.werk === "wsr") ? k.filter(x => ps !== 4 || FELD_HIMMEL_4.includes(x)) : k.filter(x => FELD_STD.includes(x) || (ps !== 4 && x === "Alltag") || (buch && ps === 1 && FELD_STD_GROSS.includes(x)));
  const basis = std.length >= 2 || l.every(s => s.werk) ? std : k;
  return [...basis, ...(ps === 4 || !l.some(s => s.text || (s.felder || []).some(f => f[0] === WUSST && f[1])) ? [] : [WUSST])];
};

/* ---------- kleine Zeichner ---------- */
/* Sperrschrift Zeichen für Zeichen (auch im PDF zuverlässig) */
function kSperrBreite(t, sz, ls) { const z = [...t]; return z.reduce((a, ch) => a + txtBreite(ch, { fam: KFAM, size: sz, b: true }), 0) + ls * Math.max(0, z.length - 1); }
function kSperr(x0, y, t, sz, farbe, anchor) {
  const ls = sz * PT * .17, z = [...t], w = kSperrBreite(t, sz, ls);
  let xx = anchor === "rechts" ? x0 - w : x0, s = "";
  for (const ch of z) { if (ch !== " ") s += txt(xx, y, ch, { fam: KFAM, size: sz, b: true, farbe, ohneTx: true, ohneHilfe: true }); xx += txtBreite(ch, { fam: KFAM, size: sz, b: true }) + ls; }
  return { svg: s, w };
}
function kSym(inner, x, y, g, farbe, sw = 1.9) { return `<g transform="translate(${r2(x)} ${r2(y)}) scale(${r2(g / 24 * 1000) / 1000})" fill="none" stroke="${farbe}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`; }
const kGlühbirne = '<path d="M9.2 18.5h5.6M10 21.5h4M12 2.8a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.4v.5h5v-.5c0-1 .4-1.8 1.1-2.4A6 6 0 0 0 12 2.8z"/>';

/* Lebensraum-Marken: nur die zutreffenden (Teich, See, Bach, Fluss, Meer), rechtsbündig */
function kMarken(lr, ph, wMax) {
  const L = LRM.filter(m => lr.includes(m[0]));
  const sz = Math.max(5, ph / PT * .4), g = ph * .62, pad = ph * .3, ab = ph * .3;
  const voll = L.map(m => ({ m, w: pad + g + ph * .22 + txtBreite(m[1], { fam: KFAM, size: sz }) + pad }));
  const wVoll = voll.reduce((a, p) => a + p.w, 0) + ab * Math.max(0, L.length - 1), kompakt = wVoll > wMax;
  const breiten = kompakt ? L.map(() => ph * 1.45) : voll.map(p => p.w), wGes = L.length ? breiten.reduce((a, b) => a + b, 0) + ab * (L.length - 1) : 0;
  return {
    w: wGes,
    zeichne(xr, y) {
      let xx = xr - wGes, s = "";
      L.forEach((m, i) => {
        const f = m[3], fc = m[2], bw = breiten[i];
        s += `<rect x="${r2(xx)}" y="${r2(y)}" width="${r2(bw)}" height="${r2(ph)}" rx="${r2(ph / 2)}" fill="${f}"/>`;
        if (kompakt) s += kSym(m[4], xx + (bw - g) / 2, y + (ph - g) / 2, g, fc);
        else { s += kSym(m[4], xx + pad, y + (ph - g) / 2, g, fc); s += txt(xx + pad + g + ph * .22, y + ph / 2 + sz * PT * .36, m[1], { fam: KFAM, size: sz, farbe: fc, ohneTx: true, ohneHilfe: true }); }
        xx += bw + ab;
      });
      return s;
    },
  };
}

/* Name: Artikel klein, Name groß (Serif4); zu lange Namen verkleinern nur den Namen, zuletzt zweizeilig */
function kName(cd, w, fs, ngCap, lh) {
  const FS = "Serif4", a1 = cd.art ? txtBreite(cd.art, { fam: FS, size: 1 }) : 0, n1 = txtBreite(cd.name, { fam: FS, size: 1 });
  const aPro = cd.art ? a1 * .5 + PT * .3 : 0;
  let ng = Math.min(ngCap, w / (n1 + aPro)), zeilen = [cd.name];
  const ngMin = Math.min(ngCap, fs * 1.55);
  if (ng < ngMin) {
    // beste Teilung an Leerzeichen/Bindestrichen
    const teile = []; const re = /[ -]/g; let m; while ((m = re.exec(cd.name))) teile.push(m[0] === "-" ? m.index + 1 : m.index);
    let best = null;
    for (const p of teile) { const a = cd.name.slice(0, p).trim(), b = cd.name.slice(p).trim(); if (!a || !b) continue; const k = Math.max(txtBreite(a, { fam: FS, size: 1 }) + aPro, txtBreite(b, { fam: FS, size: 1 })); if (!best || k < best.k) best = { k, a, b }; }
    if (best) { zeilen = [best.a, best.b]; ng = Math.min(ngCap * .86, w / best.k); }
    ng = Math.max(ng, fs * .9);
  }
  const zh = ng * PT * 1.12, h = zh * zeilen.length;
  return {
    h, ng,
    zeichne(x, y) {
      let s = "", ax = x;
      if (cd.art) { s += txt(x, y + ng * PT * .82, cd.art, { fam: FS, size: ng * .5, farbe: "#5f7f6c", ohneHilfe: true }); ax = x + txtBreite(cd.art, { fam: FS, size: ng * .5 }) + ng * PT * .3; }
      zeilen.forEach((z, i) => { s += txt(i ? x : ax, y + ng * PT * .82 + i * zh, z, { fam: FS, size: ng, ...(lh ? {} : { farbe: KGD }) }); });
      return s;
    },
  };
}

/* Kopf: STECKBRIEF + Lebensraum-Marken, Name, Latein */
function kKopf(cd, w, fs, P, ngCap) {
  const ph = fs * PT * 1.62, sz1 = fs * .62, g1 = fs * PT * .55;
  const nm = kName(cd, w, fs, ngCap, P.lh), latSz = fs * .88, latH = P.latein && cd.latein ? latSz * PT * 1.35 : 0;
  const tw = kSperrBreite("STECKBRIEF", sz1, sz1 * PT * .17);
  const mk = P.marken ? kMarken(cd.lr, ph, w - tw - 4) : null;
  const h = ph + g1 + nm.h + (latH ? latH + .4 : 0) + fs * PT * .75;
  return {
    h,
    zeichne(x, y) {
      let s = kSperr(x, y + ph / 2 + sz1 * PT * .36, "STECKBRIEF", sz1, KG).svg;
      if (mk) s += mk.zeichne(x + w, y);
      let yy = y + ph + g1;
      s += nm.zeichne(x, yy); yy += nm.h + .4;
      if (latH) s += txt(x, yy + latSz * PT * .95, cd.latein, { fam: "Serif4", size: latSz, i: true, farbe: KGRAU, ohneHilfe: true });
      return kZk("kopf", "Name", s);
    },
  };
}

/* Feldname in kleinen grünen Großbuchstaben (mit Lesehilfe normal geschrieben), Übersetzung klein darunter */
function kLabel(text, wMax, fs, P) {
  const c = P.c, sz = fs * .64, ls = sz * PT * .17, lh = sz * PT * 1.5;
  const L = P.sprache, u = L && AB.uebersetze ? AB.uebersetze(text, L.code) : null;
  let zeilen = [], breite = 0, svgF;
  if (P.lh) {
    const gs = fs * .85, o = { fam: c.fam, size: gs, b: true };
    zeilen = AB.umbrechen(text, wMax, o);
    breite = Math.max(...zeilen.map(z => txtBreite(z, o)));
    svgF = (x, y) => zeilen.map((z, i) => txt(x, y + gs * PT * 1.0 + i * gs * PT * 1.4, z, { ...o, farbe: KG })).join("");
    const h = zeilen.length * gs * PT * 1.4;
    return kLabelFertig(h, gs * PT * 1.0, breite, svgF, u, wMax, fs, P);
  }
  const worte = text.toUpperCase().split(" "); let z = "";
  for (const wo of worte) { const t = z ? z + " " + wo : wo; if (z && kSperrBreite(t, sz, ls) > wMax) { zeilen.push(z); z = wo; } else z = t; }
  zeilen.push(z);
  breite = Math.max(...zeilen.map(t => kSperrBreite(t, sz, ls)));
  svgF = (x, y) => zeilen.map((t, i) => kSperr(x, y + sz * PT * .74 + i * lh, t, sz, KG).svg).join("");
  return kLabelFertig(zeilen.length * lh, sz * PT * .74, breite, svgF, u, wMax, fs, P);
}
function kLabelFertig(h, base, breite, svgF, u, wMax, fs, P) {
  if (!u || !P.sprache) return { h, base, w: breite, zeichne: svgF };
  const sz = fs * .56;
  if (P.sprache.nur) { const t = AB.uebersetzungSvg(u, { x0: 0, y0: 0, w: wMax, size: fs * .75, farbe: KG, code: P.sprache.code }); return { h: t.h, base: fs * .75 * PT * .9, w: wMax, zeichne: (x, y) => `<g transform="translate(${r2(x)} ${r2(y)})">${t.svg}</g>` }; }
  const t = AB.uebersetzungSvg(u, { x0: 0, y0: 0, w: wMax, size: sz, farbe: KGRAU, code: P.sprache.code });
  return { h: h + t.h + .3, base, w: Math.max(breite, wMax * .5), zeichne: (x, y) => svgF(x, y) + `<g transform="translate(${r2(x)} ${r2(y + h + .3)})">${t.svg}</g>` };
}
function kLabelBreite(rows, W, fs, P) {
  const sz = fs * .64, ls = sz * PT * .17, labs = rows.map(r => r.label.toUpperCase());
  const wort = Math.max(...labs.flatMap(l => l.split(" ").map(w => kSperrBreite(w, sz, ls))), 0), voll = Math.max(...labs.map(l => kSperrBreite(l, sz, ls)), 0);
  return Math.min(W * .36, Math.max(wort, Math.min(voll, W * .28))) + fs * PT * 1.1;
}

/* Zettel-Anker: ein Zettel an diesem Teil hängt an genau dieser Art (und diesem Kasten), egal wo und wie groß sie auf dem Blatt steht – gemeinsam/zettel.js */
const kZk = (k, name, inhalt, attr = "") => `<g data-zk="${kEsc(String(k).replace(/\//g, "∕"))}" data-zk-name="${kEsc(name)}"${attr ? " " + attr : ""}>${inhalt}</g>`;

/* Wusstest-du-Kasten mit Glühbirne */
function kBox(text, w, fs, P, hMin = 0) {
  const c = P.c, p = fs * PT * .75, bw = fs * PT * 1.5;
  const t = satz([{ t: "Wusstest du? ", b: true, farbe: KG }, { t: text }], { w: w - 2 * p - bw - p * .4, size: fs * .98, fam: c.fam, lh: 1.32, x0: 0, y0: 0 });
  const h = Math.max(t.h + 2 * p, hMin);
  return {
    h, nat: t.h + 2 * p,
    zeichne(x, y, hh = h) {
      return kZk("wusst", "Wusstest du?", S.rect(x, y, w, hh, { fill: KTINT, farbe: "none", rx: 2.4 }) + kSym(kGlühbirne, x + p, y + (hh - bw) / 2, bw, KG, 1.7)
        + `<g transform="translate(${r2(x + p + bw + p * .4)} ${r2(y + (hh - t.h) / 2)})">${t.svg}</g>`);
    },
  };
}

/* Fotos: nie beschneiden. Einzel, Paar nebeneinander (halbbreite Fotos) oder untereinander, in Höhe/Breite einpassen. */
function kBildBlock(fotos, W, Hmax) {
  const gap = 1.6, n = fotos.length;
  if (!n || W <= 0 || Hmax <= 0) return { w: 0, h: 0, items: [] };
  const sk = (w, h, items) => { const k = Math.min(1, W / w, Hmax / h); return { w: w * k, h: h * k, items: items.map(i => ({ ...i, x: i.x * k, y: i.y * k, w: i.w * k, h: i.h * k })) }; };
  if (n === 1) { const f = fotos[0]; return sk(W, W / f.r, [{ f, x: 0, y: 0, w: W, h: W / f.r }]); }
  const [a, b] = fotos, h0 = (W - gap) / (a.r + b.r);
  const nb = sk(W, h0, [{ f: a, x: 0, y: 0, w: a.r * h0, h: h0 }, { f: b, x: a.r * h0 + gap, y: 0, w: b.r * h0, h: h0 }]);
  if (a.r <= 1.3 && b.r <= 1.3) return nb;
  const ha = W / a.r, hb = W / b.r, ue = sk(W, ha + gap + hb, [{ f: a, x: 0, y: 0, w: W, h: ha }, { f: b, x: 0, y: ha + gap, w: W, h: hb }]);
  return ue.w * ue.h > nb.w * nb.h ? ue : nb;
}
function kBildSvg(it, x, y) {
  const id = "kc" + (++KID);
  return `<clipPath id="${id}"><rect x="${r2(x)}" y="${r2(y)}" width="${r2(it.w)}" height="${r2(it.h)}" rx="1.6"/></clipPath><image href="${it.f.src}" x="${r2(x)}" y="${r2(y)}" width="${r2(it.w)}" height="${r2(it.h)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
}
/* Foto-Fläche: Block mittig auf ruhiger Fläche; „ohne Foto“: Rahmen zum Malen im gleichen Format */
function kFoto(...a) { return kZk("foto", "Foto", kFotoRoh(...a)); }
function kFotoRoh(cd, bb, x, y, w, h, P, oben) {
  let s = "";
  if (P.modus === "ohnefoto") {
    const r = cd.fotos[0]?.r || 16 / 9, bw = Math.min(w, h * r), bh = bw / r, bx = x + (w - bw) / 2, by = y + (h - bh) / 2;
    s += S.rect(bx, by, bw, bh, { farbe: KG, d: .4, rx: 1.8, strich: "1.8 1.4" });
    const mt = cd.motiv, u = P.sprache && AB.uebersetze ? AB.uebersetze(mt, P.sprache.code) : null, o = { fam: P.c.fam, size: P.fs, farbe: "#b3bdb7", anchor: "mitte", ohneTx: true, ohneHilfe: true };
    if (u && P.sprache.nur) s += AB.uebersetzungSvg(u, { x0: bx + 2, y0: by + bh / 2 - P.fs * PT * .6, w: bw - 4, size: P.fs, farbe: "#b3bdb7", code: P.sprache.code, mitte: true }).svg;
    else { s += txt(bx + bw / 2, by + bh / 2 + P.fs * PT * (u ? -.1 : .3), mt, o); if (u) s += AB.uebersetzungSvg(u, { x0: bx + 2, y0: by + bh / 2 + P.fs * PT * .25, w: bw - 4, size: P.fs * .75, farbe: "#b3bdb7", code: P.sprache.code, mitte: true }).svg; }
    return s;
  }
  if (bb.w < w * .92 && !cd.zeichnung && !stehtFrei(bb.items[0]?.f)) s += S.rect(x, y, w, h, { fill: KPANEL, farbe: "none", rx: 1.8 });   /* Zeichnungen stehen frei auf Weiß */
  const ox = x + (w - bb.w) / 2, oy = oben ? y : y + (h - bb.h) / 2;
  for (const it of bb.items) s += kBildSvg(it, ox + it.x, oy + it.y);
  if (!P.quelle) {
    const fo = [...new Set(bb.items.map(i => i.f.foto).filter(Boolean))].join(", ");
    if (fo) s += txt(ox + bb.w, oy + bb.h + 2.3, (istZeichnung(bb.items[0]?.f) ? "" : "Foto: ") + fo, { fam: KFAM, size: 4.6, farbe: KGRAU, anchor: "rechts", ohneTx: true, ohneHilfe: true });
  }
  return s;
}
const kCredit = (P, bb) => !P.quelle && bb.items.some(i => i.f.foto) ? 3 : 0;

/* ---------- Felder ---------- */
function kRows(cd, P, dr) {
  const rows = [], m = P.modus;
  for (const k of P.keys) {
    if (k === WUSST) continue;
    const v = cd.f.get(k); if (!v) continue;
    if (k === "Alltag" && dr.alltag) continue;
    rows.push({ k, label: k, v, leer: m === "ausfuellen" || m === "forscher" || (m === "gemischt" && P.leer.has(k)) });
  }
  const wu = P.keys.includes(WUSST) && cd.wusst && !dr.box;
  if (wu && (m === "ausfuellen" || (m === "gemischt" && P.leer.has(WUSST)))) rows.push({ k: WUSST, label: "Wusstest du?", v: cd.wusst, leer: true });
  if (m === "forscher" && P.ps < 4) rows.push({ k: "Spannend", label: "Das finde ich spannend", v: "", leer: true, n: 2 });
  return rows;
}
const kBoxText = (cd, P, dr) => P.keys.includes(WUSST) && cd.wusst && !dr.box && ["voll", "ohnefoto", "gemischt"].includes(P.modus) && !(P.modus === "gemischt" && P.leer.has(WUSST)) ? cd.wusst : "";

/* Zeilen für Schreiblinien: Anzahl nach der Länge der Musterlösung, Musterlösung passend zum ganzen Liniensystem */
function kLinien(r, vw, P) {
  const c = P.c, art = P.art, gs = AB.lineaturGroesse(art, c.fam, c.size), probe = AB.lineatur(art, vw, 1, { ohneErweiterung: true }), x0 = probe.x0 || 0;
  const wl = vw - x0 - 3;
    /* Musterlösung in der Schriftgröße der übrigen Kartentexte (etwas größer), gleichmäßiger Zeilenabstand */
  const K = Math.min(1, (P.fs || gs * .66) / gs), schritt = gs * K * PT * 1.32;
  let n = r.n || 1, zeilen = [];
  if (r.v) {
    const wrap = kk => AB.umbrechen(r.v, wl, { fam: c.fam, size: gs * kk });
    zeilen = wrap(K);
    n = Math.max(n, Math.min(P.nCap ?? 4, wrap(1).length));
  }
  let lin = AB.lineatur(art, vw, n, { ohneErweiterung: true });
  /* so viel Schreibraum, dass die Musterlösung mit gleichmäßigem Zeilenabstand hineinpasst */
  while (zeilen.length > 1 && lin.grund[0] + (zeilen.length - 1) * schritt + gs * K * PT * .35 > lin.h && n < 8) lin = AB.lineatur(art, vw, ++n, { ohneErweiterung: true });
  /* Schreibraum ohne eigene Schreiblinien: die grauen Trennlinien der Felder reichen, Linien kosten nur Platz */
  let svg = "";
  if (P.c.loes && r.v) zeilen.forEach((z, i) => { svg += txt((lin.x0 || 0) + 1.5, lin.grund[0] + i * schritt, z, { fam: c.fam, size: gs * K, farbe: FARBE.loes }); });
  return { h: lin.h, svg, grund: lin.grund[0] };
}

function kZelle(r, w, fs, P, stil, lw) {
  const c = P.c, lab = kLabel(r.label, stil === "links" ? lw - fs * PT * 1.1 : w, fs, P), vw = stil === "links" ? w - lw : w;
  let vh, vsvg, vbase;
  if (r.leer) { const l = kLinien(r, vw, P); vh = l.h; vsvg = l.svg; vbase = l.grund; }
  else { const t = satz(r.v, { w: vw, size: fs, fam: c.fam, lh: 1.32, x0: 0, y0: 0 }); vh = t.h; vsvg = t.svg; vbase = null; }
  const pad = fs * PT * (r.leer ? (stil === "oben" ? .4 : .12) : .42), lg = stil === "oben" ? .8 : 0;
  const h = (stil === "links" ? Math.max(r.leer && vbase != null ? vbase - lab.base + lab.h : lab.h, vh) : lab.h + lg + vh) + 2 * pad;
  return {
    h, vh,
    zeichne(x, y, hh, zh = hh) {
      let s = "";
      if (stil === "links") {
        const yv = y + (hh - vh) / 2;
        const yl = r.leer && vbase != null ? yv + vbase - lab.base : y + (hh - lab.h) / 2;
        s += lab.zeichne(x, yl) + `<g transform="translate(${r2(x + lw)} ${r2(yv)})">${vsvg}</g>`;
      } else {
        const y0 = y + (hh - zh) / 2 + pad;
        s += lab.zeichne(x, y0) + `<g transform="translate(${r2(x)} ${r2(y0 + lab.h + lg)})">${vsvg}</g>`;
      }
      return kZk("feld:" + r.k, r.label, s);
    },
  };
}

function kTabelle(rows, W, fs, P, stil) {
  const c = P.c, gut = fs * PT * 1.0, lw = stil === "links" && rows.length ? kLabelBreite(rows, W, fs, P) : 0;
  const zeilen = [];
  if (stil === "links") rows.forEach(r => zeilen.push({ cells: [{ r, x: 0, w: W }] }));
  else {
    const cw = (W - gut) / 2, kurz = r => r.leer ? !r.v || (txtBreite(r.v, { fam: c.fam, size: AB.lineaturGroesse(P.art, c.fam, c.size) }) < cw * 1.5) && !r.n : txtBreite(r.v, { fam: c.fam, size: fs }) <= cw * 1.7;
    for (let i = 0; i < rows.length;) {
      if (kurz(rows[i]) && i + 1 < rows.length && kurz(rows[i + 1])) { zeilen.push({ cells: [{ r: rows[i], x: 0, w: cw }, { r: rows[i + 1], x: cw + gut, w: cw }] }); i += 2; }
      else { zeilen.push({ cells: [{ r: rows[i], x: 0, w: W }] }); i++; }
    }
  }
  for (const z of zeilen) { for (const ce of z.cells) ce.m = kZelle(ce.r, ce.w, fs, P, stil, lw); z.h = Math.max(...z.cells.map(ce => ce.m.h)); }
  const h = zeilen.reduce((a, z) => a + z.h, 0);
  return {
    h, n: zeilen.length,
    zeichne(x, y, extra = 0) {
      const e = zeilen.length ? extra / zeilen.length : 0;
      let s = S.linie(x, y, x + W, y, { farbe: KG, d: .5 });
      zeilen.forEach(z => {
        const hh = z.h + e;
        for (const ce of z.cells) s += ce.m.zeichne(x + ce.x, y, hh, z.h);
        if (z.cells.length > 1) s += S.linie(x + z.cells[1].x - gut / 2, y + hh * .14, x + z.cells[1].x - gut / 2, y + hh * .86, { farbe: KLINIE, d: .2 });
        y += hh; s += S.linie(x, y, x + W, y, { farbe: KLINIE, d: .22 });
      });
      return s;
    },
  };
}

/* ---------- eine Karte bauen: Hochformat (Foto oben) ---------- */
function kBauenHoch(cd, fs, G, P, dr, phFix) {
  const ps = G.ps, pad = ps === 1 ? 6 : ps === 4 ? 3.6 : 4.5, wi = G.W - 2 * pad, hi = G.H - 2 * pad;
  const stil = ps === 1 && wi >= 120 ? "oben" : "links";
  const rows = kRows(cd, P, dr), bt = kBoxText(cd, P, dr);
  const gapA = fs * PT * .9, gapB = fs * PT * .8;
  const kopf = kKopf(cd, wi, fs, P, fs * (ps === 1 ? 3.3 : 2.35));
  const tab = kTabelle(rows, wi, fs, P, stil), bx = bt ? kBox(bt, wi, fs, P) : null;
  const rest = kopf.h + tab.h + gapA + (bx ? gapB + bx.h : 0);
  const capH = hi * (ps === 1 ? .56 : .5), nat = kBildBlock(cd.fotos, wi, 1e6);
  const budget = P.force ? Math.max(hi * .12, Math.min(hi - rest, capH)) : Math.min(hi - rest, capH);
  const minPh = Math.min(nat.h || hi * .2, hi * (P.phMin ?? (ps === 1 ? .3 : ps === 4 ? .34 : .3)));
  if (phFix && budget < phFix - .01) return { ok: false };
  const slot = phFix || budget, bb = kBildBlock(cd.fotos, wi, slot - (P.quelle ? 0 : 3.2));
  if (!P.force && !phFix && (budget < minPh || (cd.fotos.length && bb.h < minPh - .01))) return { ok: false };
  const cr = kCredit(P, bb);
  const hSlot = phFix ? phFix : bb.h + cr;
  let extra = hi - rest - hSlot;
  if (extra < -.01) { if (!P.force) return { ok: false }; extra = 0; }
  const pg = 0;
  let zf = 0;
  if (P.zeichen && ps === 1) { zf = Math.max(0, Math.min(extra - pg - tab.n * 3, 70)); if (zf < 24) zf = 0; }
  const re = extra - pg - zf;
  return {
    ok: true, budget, nat: nat.h,
    draw() {
      let s = "", y = pad;
      const ph = hSlot + pg;
      s += kFoto(cd, bb, pad, y, wi, ph - cr, P, true);
      y += ph + gapA;
      s += kopf.zeichne(pad, y); y += kopf.h;
      s += tab.zeichne(pad, y, re); y += tab.h + re;
      if (zf) { s += S.rect(pad, y + gapB, wi, zf - gapB * 0 - 0, { farbe: KG, d: .35, rx: 2, strich: "1.8 1.4" }) + txt(pad + 3, y + gapB + 4.5, "Hier ist Platz für deine Zeichnung.", { fam: KFAM, size: fs * .7, farbe: "#b3bdb7", ohneTx: true, ohneHilfe: true }); y += zf; }
      if (bx) s += bx.zeichne(pad, y + gapB);
      return s;
    },
  };
}

/* ---------- Querformat: Foto links, Kopf und Felder rechts ---------- */
function kBauenQuer(cd, fs, G, P, dr, wlFix) {
  const pad = G.ps === 2 ? 4.5 : 3.6, wi = G.W - 2 * pad, hi = G.H - 2 * pad, gut = fs * PT * 1.3, gap = fs * PT * .8;
  const rows = kRows(cd, P, dr), bt = kBoxText(cd, P, dr);
  const ngCap = fs * (G.ps === 2 ? 2.7 : 2.3);
  const kand = []; if (wlFix) kand.push(wlFix); else for (let wl = wi * .56; wl >= wi * .3; wl -= 2) kand.push(wl);
  let A = null, B = null, C = null;
  if (P.force) kand.reverse();
  for (const wl of kand) {
    const wr = wi - wl - gut;
    const kopf = kKopf(cd, wr, fs, P, ngCap), tab = kTabelle(rows, wr, fs, P, "links");
    const need = kopf.h + tab.h;
    if (need > hi + .01 && !P.force) continue;
    const bb = kBildBlock(cd.fotos, wl, hi - 3.2), cr = kCredit(P, bb);
    const o = { wl, wr, kopf, tab, bb, cr, need };
    if (!bt) { if (!C) C = o; if (!wlFix) break; continue; }
    const bl = kBox(bt, wl, fs, P);
    if (bb.h + cr + gap + bl.nat <= hi + .01) { if (!A) A = { ...o, bl }; if (!wlFix) break; continue; }
    const br = kBox(bt, wr, fs, P);
    if (need + gap + br.nat <= hi + .01 && !B) B = { ...o, br };
  }
  const o = A || B || C; if (!o) return { ok: false };
  const droppedBox = !!bt && !A && !B;
  return {
    ok: true, wl: o.wl, droppedBox,
    draw() {
      let s = "";
      const xr = pad + o.wl + gut;
      // links: Foto oben, Kasten unten bündig; ohne Kasten Foto mittig in der Spalte
      if (A) {
        const frei = hi - A.bb.h - A.cr - gap - A.bl.nat, bh = Math.min(frei + A.bl.nat, A.bl.nat * 3.6), y0 = pad;
        s += kFoto(cd, A.bb, pad, y0, o.wl, A.bb.h + A.cr, P) + A.bl.zeichne(pad, y0 + A.bb.h + A.cr + gap, bh);
      } else s += kFoto(cd, o.bb, pad, pad, o.wl, o.bb.h + o.cr, P, true);
      // rechts
      let y = pad; s += o.kopf.zeichne(xr, y); y += o.kopf.h;
      const bR = B ? B.br : null, ex = hi - o.need - (bR ? gap + bR.h : 0);
      s += o.tab.zeichne(xr, y, Math.max(0, ex)); y += o.tab.h + Math.max(0, ex);
      if (bR) s += bR.zeichne(xr, y + gap, bR.h);
      return s;
    },
  };
}

/* ---------- eine Seite: größte Schrift, bei der überall alles passt ----------
   Reihenfolge der Zugeständnisse: Lineatur des Blatts behalten; erst das Foto etwas kleiner (nie beschnitten), dann weniger Schreibzeilen,
   dann die nächstkleinere Lineatur; zuletzt „Wusstest du“, dann „Alltag“ weglassen – nie abschneiden. */
function kSeite(cards, G, P) {
  const gr = G.ps === 4 ? 8.5 : 9, chain = P.hatLeer ? [...new Set([P.artL, "3", "4", "5"])] : [P.artL];
  const bau = (cd, fs, dr, wl, ph, st) => G.quer ? kBauenQuer(cd, fs, G, { ...P, fs, ...st }, dr, wl) : kBauenHoch(cd, fs, G, { ...P, fs, ...st }, dr, ph);
  const keine = { box: false, alltag: false }, stufen = [];
  const runde1 = P.hatLeer ? [[.36, 2], [.32, 2], [.28, 2], [.28, 1]] : [[.34, 4], [.27, 4]], runde2 = P.hatLeer ? [[.21, 2], [.16, 2], [.16, 1]] : [[.21, 4], [.16, 4]];
  for (const runde of [runde1, runde2]) for (const art of chain) for (const [phMin, nCap] of runde) stufen.push({ art, nCap, phMin });
  const ok = pl => pl.every(p => p.ok && !p.droppedBox);
  for (const st of stufen) {
    if (!ok(cards.map(cd => bau(cd, gr, keine, undefined, undefined, st)))) continue;
    let best = null;
    for (let fs = 13; fs >= gr - .01; fs -= .5) { const pl = cards.map(cd => bau(cd, fs, keine, undefined, undefined, st)); if (ok(pl)) { best = { fs, pl }; break; } }
    const b2 = (cd, f, dr, wl, ph) => bau(cd, f, dr, wl, ph, st);
    return kSeiteFertig(cards, G, { ...P, ...st }, best.fs, best.pl, b2, cards.map(() => keine));
  }
  const st = stufen[stufen.length - 1], b3 = (cd, f, dr, wl, ph) => bau(cd, f, dr, wl, ph, st), drs = cards.map(() => ({ box: false, alltag: false })), pl = [];
  cards.forEach((cd, i) => {
    for (const dr of [{ box: true, alltag: false }, { box: true, alltag: true }]) { const p = b3(cd, gr, dr); if (p.ok) { drs[i] = dr; pl[i] = p; return; } }
    drs[i] = { box: true, alltag: true }; pl[i] = b3(cd, gr, drs[i]); if (!pl[i].ok) pl[i] = bau(cd, gr, drs[i], undefined, undefined, { ...st, force: true });
  });
  return kSeiteFertig(cards, G, { ...P, ...st }, gr, pl, b3, drs);
}
function kSeiteFertig(cards, G, P, fs, pl, bau, drs) {
  if (!G.quer && G.ps > 1 && pl.length > 1 && pl.every(p => p.ok) && P.modus !== "ohnefoto") {
    /* gleiche Fotohöhe je Reihe (nebeneinander stehende Karten), damit freier Platz dem Foto zugutekommt statt Lücken */
    const reihe = i => G.ps === 4 ? Math.floor(i / 2) : 0, pl2 = cards.map((cd, i) => {
      const r = pl.filter((_, j) => reihe(j) === reihe(i));
      return bau(cd, fs, drs[i], undefined, Math.min(Math.min(...r.map(p => p.budget)), Math.max(...r.map(p => p.nat))));
    });
    if (pl2.every(p => p.ok)) pl = pl2;
  }
  if (G.quer && pl.length > 1 && pl.every(p => p.ok)) {
    const wl = Math.min(...pl.map(p => p.wl)), pl2 = cards.map((cd, i) => bau(cd, fs, drs[i], wl));
    if (pl2.every(p => p.ok && !p.droppedBox)) pl = pl2;
  }
  return { fs, pl, drs, art: P.art };
}

/* ---------- Seiten aufbauen ---------- */
function kQuellenZeile(chunk, W, P) {
  /* je Werk die Seiten bündeln: „Gretler …, S. 12, 14“ bzw. „Haustierfibel, S. 6–7, 12–13“; Fibeln vom BMLEH */
  const werke = new Map();
  for (const cd of chunk) {
    for (const q of (cd.quelle || "").split(" · ")) {   // Steckbriefe mit Webquellen nennen mehrere Werke
      const m = /^(.*?) S\. (.*)$/.exec(q), name = cd.zeichnung ? (m ? m[1] : q) : WERKE[cd.werk] || (m ? m[1] : q);
      if (!name) continue;
      if (!werke.has(name)) werke.set(name, new Set());
      if (m) werke.get(name).add(m[2]);
    }
  }
  const fibel = [...werke.keys()].some(n => /fibel/i.test(n));
  const teile = [...werke].map(([n, s]) => n + (s.size ? ", S. " + [...s].join(", ") : ""));
  const nachweise = P.modus === "ohnefoto" ? [] : [...new Set(chunk.flatMap(cd => cd.fotos.map(f => f.foto)).filter(Boolean))];
  const fotos = nachweise.filter(f => !istZeichnung({ foto: f })), gez = nachweise.filter(f => istZeichnung({ foto: f })).map(f => f.replace(/^Zeichnung: /, ""));
  const bau = (sz, nF, lang) => "Quelle: " + teile.join(" · ") + (fibel ? (lang ? " (Bundesministerium für Landwirtschaft, Ernährung und Heimat)" : " (BMLEH)") : "")
    + (gez.length ? " · Zeichnungen: " + gez.join(", ") : "") + (fotos.length ? " · Fotos: " + fotos.slice(0, nF).join(", ") + (fotos.length > nF ? " u. a." : "") : "");
  for (const lang of [true, false]) for (let nF = fotos.length; nF >= 0; nF--) for (let sz = 6; sz >= 4.8; sz -= .4) {
    const t = bau(sz, nF, lang); if (txtBreite(t, { fam: KFAM, size: sz }) <= W) return { t, sz };
  }
  return { t: bau(4.8, 0, false), sz: 4.8 };
}

function kartenRender(d, c, l) {
  const ps = [1, 2, 4].includes(+d.proSeite) ? +d.proSeite : 2;
  const st = c.doc?.s || {}, M = AB.masse ? AB.masse(st) : { W: 210, H: 297 }, rand = st.rand ?? 14;
  const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h : 0;
  const Hp = M.H - 2 * rand - (st.seitenzahl ? 4 : 0) - (st.loch && st.lochSeite === "oben" ? Math.max(0, (st.heft ?? 25) - rand) : 0) - 1.2 - (kopfH ? kopfH + 5 : 0);
  const modus = ["voll", "ausfuellen", "gemischt", "forscher", "ohnefoto"].includes(d.modus) ? d.modus : "voll";
  const cards = l.map(s => kModell(s, d, ps));
  const alle = kFeldKeys(l), sel = d.felder || kStdFelder(ps, l);
  const leer = new Set(d.leer || KLEER_STD);
  const quelle = d.quelle !== false, schnitt = !!d.schnitt, qH = quelle ? 5 : 0;
  const R = ps === 1 ? 1 : 2, C = ps === 4 ? 2 : 1, gap = schnitt ? 4 : 5, inset = schnitt ? 1.8 : 0;
  const top = .8, cellW = (c.w - (C - 1) * gap) / C, cellH = (Hp - qH - top - (R - 1) * gap) / R;
  const G = { ps, W: cellW - 2 * inset, H: cellH - 2 * inset }; G.quer = G.W / G.H > 1.15;
  const P = { c, modus, ps, latein: d.latein !== false, marken: d.marken !== false, keys: [...alle.filter(k => sel.includes(k)), ...(sel.includes(WUSST) ? [WUSST] : [])], leer, quelle, zeichen: !!d.zeichen,
    hatLeer: ["ausfuellen", "forscher"].includes(modus) || (modus === "gemischt" && cards.some(cd => [...cd.f.keys(), WUSST].some(k => leer.has(k)))),
    lh: !!AB.lesehilfeVon?.(c.doc, d), sprache: AB.blattSprache?.(c) || null, artL: c.lin, art: c.lin };
  let svg = "", br = [], hinweise = [];
  for (let pi = 0; pi * ps < cards.length; pi++) {
    const chunk = cards.slice(pi * ps, pi * ps + ps), y0 = pi * Hp;
    const res = kSeite(chunk, G, P);
    if (pi) br.push(y0);
    chunk.forEach((cd, i) => {
      const row = ps === 4 ? Math.floor(i / 2) : i, col = ps === 4 ? i % 2 : 0, x = col * (cellW + gap), y = y0 + top + row * (cellH + gap);
      if (row && !br.includes(y - top)) br.push(y - top);
      let s = "";
      if (schnitt) s += S.rect(-0, -0, cellW, cellH, { farbe: "#9aa5a0", d: .25, strich: "1.6 1.2", rx: 3 }).replace(/x="[^"]*" y="[^"]*"/, `x=".15" y=".15"`);
      s += `<g transform="translate(${r2(inset)} ${r2(inset)})">${S.rect(.25, .25, G.W - .5, G.H - .5, { farbe: KG, d: .45, rx: ps === 1 ? 5 : 4 })}${res.pl[i].draw()}</g>`;
      const dr = res.drs[i];
      const weg = [dr.box && P.keys.includes(WUSST) && cd.wusst && "Wusstest du", dr.alltag && P.keys.includes("Alltag") && cd.f.has("Alltag") && "Alltag"].filter(Boolean);
      const lin = false && P.hatLeer && res.art !== P.artL ? "Lineatur " + (AB.LINEATUR[res.art]?.kurz || res.art) + " statt " + (AB.LINEATUR[P.artL]?.kurz || P.artL) : "";
      if (c.editor && (weg.length || lin)) {
        /* Hinweis nur im Editor: als kleines Schild auf dem unteren Kartenrand, verdeckt keinen Inhalt */
        const ht = [weg.length && "Kein Platz: " + weg.join(", ") + " entfällt", lin && "Lineatur passt nicht: " + lin].filter(Boolean).join(" · "), hw = txtBreite(ht, { fam: KFAM, size: 6 }) + 3;
        s += S.rect(inset + 6, cellH - inset - 2.1, hw, 3.6, { fill: "#fff", farbe: "none" });
        s += txt(inset + 7.5, cellH - inset + .9, ht, { fam: KFAM, size: 6, farbe: "#d9822b", ohneTx: true, ohneHilfe: true });
      }
      if (false) s += txt(0, 0, [weg.length && "Kein Platz: " + weg.join(", ") + " entfällt", lin && "Lineatur passt nicht: " + lin].filter(Boolean).join(" · "), { fam: KFAM, size: 6, farbe: "#d9822b", ohneTx: true, ohneHilfe: true });
      svg += kZk("sb:" + cd.id, "Steckbrief " + cd.name, s, `transform="translate(${r2(x)} ${r2(y)})"`);
    });
    if (quelle) { const q = kQuellenZeile(chunk, c.w, P); svg += txt(0, y0 + Hp - .9, q.t, { fam: KFAM, size: q.sz, farbe: KGRAU, ohneTx: true, ohneHilfe: true }); }
  }
  void hinweise;
  const pages = Math.max(1, Math.ceil(cards.length / ps));
  return { h: pages * Hp, svg, br: br.sort((a, b) => a - b) };
}
const KLEER_STD = ["Aussehen", "Frisst", "Blüte", "Alltag"];

/* ---------- Arten-Auswahl im Pop-up (mit Fotos, gruppiert, Suche, Kernarten zuerst) ---------- */
function kPopupCss() {
  if (document.getElementById("karten-css")) return;
  const st = document.createElement("style"); st.id = "karten-css";
  st.textContent = `
.kp-ueber{position:fixed;inset:0;z-index:10050;background:rgba(18,32,24,.46);display:flex;align-items:center;justify-content:center;padding:18px}
.kp{background:#fff;border-radius:14px;box-shadow:0 18px 60px rgba(0,0,0,.35);width:min(980px,96vw);max-height:90vh;display:flex;flex-direction:column;font-family:Nunito,system-ui,sans-serif;color:#1c2b22}
.kp-kopf{display:flex;gap:12px;align-items:center;padding:14px 16px;border-bottom:1px solid #dde6df}
.kp-kopf b{font-size:17px;white-space:nowrap}
.kp-kopf input{flex:1;min-width:0;border:1px solid #c7d4ca;border-radius:9px;padding:8px 11px;font:inherit;font-size:14px}
.kp-kopf .kp-n{color:#5b6d61;font-size:13px;white-space:nowrap}
.kp-kopf button{border:0;background:#1f6b45;color:#fff;border-radius:9px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer}
.kp-koerper{overflow:auto;padding:6px 16px 16px;scrollbar-width:thin;scrollbar-color:#9db3a4 #eef3ef}
.kp-koerper::-webkit-scrollbar{width:10px}.kp-koerper::-webkit-scrollbar-thumb{background:#9db3a4;border-radius:6px}.kp-koerper::-webkit-scrollbar-track{background:#eef3ef}
.kp details{border-bottom:1px solid #e5ece7}
.kp details details{border:0;margin-left:14px}
.kp summary{cursor:pointer;padding:10px 2px;font-weight:700;list-style:none;display:flex;gap:8px;align-items:baseline}
.kp summary::-webkit-details-marker{display:none}
.kp summary::before{content:"\\25B8";color:#1f6b45;font-size:12px;transition:transform .15s}
.kp details[open]>summary::before{transform:rotate(90deg)}
.kp summary small{font-weight:400;color:#6a7a70}
.kp details details summary{font-weight:600;font-size:14px;padding:7px 2px}
.kp-raster{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px;padding:4px 0 12px}
.kp-t{position:relative;border:2px solid #e0e8e2;border-radius:10px;background:#fff;padding:0;cursor:pointer;text-align:left;font:inherit;overflow:hidden}
.kp-t:hover{border-color:#9cc3a9}
.kp-t.an{border-color:#1f6b45;box-shadow:0 0 0 1px #1f6b45}
.kp-t .kp-f{height:78px;background:#eef3ef;display:flex;align-items:center;justify-content:center}
.kp-t img{max-width:100%;max-height:100%;display:block}
.kp-t span{display:block;padding:5px 7px 6px;font-size:12.5px;line-height:1.25}
.kp-t i{display:none;position:absolute;right:5px;top:5px;width:20px;height:20px;border-radius:50%;background:#1f6b45;color:#fff;font-style:normal;font-size:13px;line-height:20px;text-align:center}
.kp-t.an i{display:block}
.kp-t em{position:absolute;left:5px;top:5px;font-style:normal;font-size:10px;background:rgba(255,255,255,.9);color:#1f6b45;border-radius:7px;padding:1px 6px;font-weight:700}
.kp-leer{padding:30px;text-align:center;color:#6a7a70}
.ab-karten-wahl{width:100%;margin:6px 0 2px;border:1px solid #1f6b45;color:#1f6b45;background:#fff;border-radius:9px;padding:8px 10px;font:inherit;font-weight:700;cursor:pointer}
.ab-karten-wahl:hover{background:#eaf3ed}
.ab-karten-chips button{display:inline-flex!important;align-items:center;gap:6px;padding:3px 8px 3px 3px!important}
.ab-karten-chips img{width:30px;height:22px;object-fit:contain;background:#eef3ef;border-radius:4px}
`;
  document.head.appendChild(st);
}
const kBildDe = s => { const t = tpwDaten().get(s.id); return t?.bilder?.[0]?.src || "bilder/" + (s.bilder || [])[0]; };
const kEsc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const kSeg = () => document.querySelector('[data-mehrliste="items"]');
const kAuswahl = () => new Set([...(kSeg()?.querySelectorAll("button.an") || [])].map(b => b.dataset.v));
function kPopup() {
  kPopupCss(); document.querySelector(".kp-ueber")?.remove();
  const T = tpwDaten();
  /* freie Steckbriefe (Fibeln): Auswahl aus den Themen der schon gewählten Karten, nach deren Gruppen */
  const gew = [...kAuswahl()].map(finde).filter(Boolean), frei = gew.length && gew.every(s => !s.werk), themen = new Set(gew.map(s => s.thema)), buecher = new Set(gew.map(s => s.werk).filter(Boolean));
  const arten = frei ? ALLE().filter(s => !s.werk && themen.has(s.thema)).map(s => ({ s, t: {} })) : ALLE().filter(s => s.werk && (buecher.size ? buecher.has(s.werk) : s.werk === "tpw")).map(s => ({ s, t: T.get(s.id) || {} }));
  const GRP = frei ? [...new Set(arten.map(a => a.s.gruppe))] : ["Säugetiere", "Vögel", "Reptilien und Amphibien", "Fische", "Wirbellose", "Pflanzen"];
  const grp = {}; for (const a of arten) ((grp[a.s.gruppe] ||= {})[a.t.untergruppe || "Weitere"] ||= []).push(a);
  const sortiere = l => frei ? l : l.sort((a, b) => (b.t.kern ? 1 : 0) - (a.t.kern ? 1 : 0) || a.s.name.localeCompare(b.s.name, "de"));
  let sel = kAuswahl();
  const kachel = a => `<button class="kp-t${sel.has(a.s.id) ? " an" : ""}" data-id="${kEsc(a.s.id)}" data-such="${kEsc((a.s.name + " " + (a.s.latein || "") + " " + (a.s.gruppe || "") + " " + (a.t.untergruppe || "")).toLowerCase())}"><div class="kp-f"><img loading="lazy" alt="" src="${kEsc(kleinBild(kBildDe(a.s)))}"></div>${a.t.kern ? "<em>Kernart</em>" : ""}<i>✓</i><span>${kEsc(a.s.name)}</span></button>`;
  const rasterHtml = l => `<div class="kp-raster">${sortiere(l).map(kachel).join("")}</div>`;
  const kern = sortiere(arten.filter(a => a.t.kern));
  const gruppenHtml = [frei ? "" : `<details data-g="kern"><summary>Kernarten <small>${kern.length}</small></summary>${rasterHtml(kern)}</details>`,
    ...GRP.filter(g => grp[g]).map(g => {
      const un = Object.entries(grp[g]).sort((a, b) => (b[1].some(x => x.t.kern) ? 1 : 0) - (a[1].some(x => x.t.kern) ? 1 : 0) || a[0].localeCompare(b[0], "de")), n = un.reduce((x, u) => x + u[1].length, 0);
      return `<details data-g="${kEsc(g)}"><summary>${kEsc(g)} <small>${n}</small></summary>${un.length === 1 ? rasterHtml(un[0][1]) : un.map(([u, l]) => `<details><summary>${kEsc(u)} <small>${l.length}</small></summary>${rasterHtml(l)}</details>`).join("")}</details>`;
    })].join("");
  const ue = document.createElement("div"); ue.className = "kp-ueber";
  ue.innerHTML = `<div class="kp" role="dialog" aria-label="${frei ? "Steckbriefe" : "Arten"} wählen"><div class="kp-kopf"><b>${frei ? "Steckbriefe" : "Arten"} wählen</b><input type="search" placeholder="Suchen: Name oder Gruppe" aria-label="Suchen"><span class="kp-n"></span><button type="button" data-fertig>Fertig</button></div><div class="kp-koerper">${gruppenHtml}<div class="kp-suche" hidden></div></div></div>`;
  document.body.appendChild(ue);
  const $ = (s, w = ue) => w.querySelector(s), $$ = (s, w = ue) => [...w.querySelectorAll(s)];
  const zaehl = () => { $(".kp-n").textContent = sel.size + " gewählt"; $$(".kp-t").forEach(b => b.classList.toggle("an", sel.has(b.dataset.id))); };
  zaehl();
  const zu = () => { ue.remove(); document.removeEventListener("keydown", taste, true); };
  const taste = e => { if (e.key === "Escape") { e.stopPropagation(); zu(); } };
  document.addEventListener("keydown", taste, true);
  $("[data-fertig]").onclick = zu;
  ue.addEventListener("pointerdown", e => { if (e.target === ue) zu(); });
  const such = $("input");
  such.oninput = () => {
    const q = such.value.trim().toLowerCase(), box = $(".kp-suche"), alle = $$(".kp-koerper>details");
    if (!q) { box.hidden = true; alle.forEach(x => x.hidden = false); return; }
    alle.forEach(x => x.hidden = true); box.hidden = false;
    const tr = sortiere(arten.filter(a => q.split(/\s+/).every(w => (a.s.name + " " + (a.s.latein || "") + " " + (a.s.gruppe || "") + " " + (a.t.untergruppe || "")).toLowerCase().includes(w)))).slice(0, 120);
    box.innerHTML = tr.length ? rasterHtml(tr).replace(/<div class="kp-raster">/, `<div class="kp-raster" style="padding-top:10px">`) : `<div class="kp-leer">Nichts gefunden.</div>`;
    zaehl();
  };
  ue.addEventListener("click", e => {
    const b = e.target.closest(".kp-t"); if (!b) return;
    const id = b.dataset.id, seg = kSeg(); if (!seg) return;
    const an = sel.has(id); an ? sel.delete(id) : sel.add(id);
    if (!sel.size) { sel.add(id); return; }   // mindestens eine Karte bleibt
    zaehl();
    const bt = document.createElement("button"); bt.dataset.v = id; seg.appendChild(bt); bt.click();
    setTimeout(() => { sel = kAuswahl(); zaehl(); }, 80);
  });
  setTimeout(() => $("input")?.focus(), 30);
}
kPopupCss();
document.addEventListener("click", e => { if (e.target.closest?.("[data-karten-wahl]")) { e.preventDefault(); kPopup(); } });

/* in den vorhandenen Baustein „Steckbrief“ einhängen: Art „Tier/Pflanze/Ich/Buch“ (zum Ausfüllen) oder eine Sammlung fertiger Steckbriefe */
const ST = AB.B.steckbrief;
if (ST) {
  const FIB = "fibel:", istFib = d => String(d.art || "").startsWith(FIB), gruppe = d => String(d.art).slice(FIB.length).replace(/@.*/, ""),
    /* „fibel:Vögel@wfd“: Gruppe eines bestimmten Buchs; ohne Zusatz wie bisher tpw oder ein freier Steckbrief */
    buchVon = d => (/@(.+)$/.exec(String(d.art || "")) || [])[1] || "", artWert = s => FIB + s.gruppe + (s.werk && s.werk !== "tpw" ? "@" + s.werk : ""),
    inGruppe = d => { const a = String(d.art || ""); return s => artWert(s) === a; };
  const artF = ST.f.find(f => f.k === "art"), alt = artF.o, altRender = ST.render.bind(ST);
  const quellen = {}; for (const s of ALLE()) (quellen[s.quelle.replace(/ S\. .*/, "")] ||= new Map()).set(artWert(s), s.gruppe);
  const altNeu = ST.neu; ST.neu = () => ({ ...altNeu(), modus: "voll", spalten: "0", bilder: "alle", gr: 70, text: false, quelle: true });
  /* Karte: Buch-Steckbriefe (werk: "tpw"); die alte Fibel-Darstellung bleibt für alle übrigen Steckbriefe */
  const tpwGruppe = d => istFib(d) && ALLE().some(s => s.werk && inGruppe(d)(s));
  const karte = d => d.darst === "karte" || (d.darst == null && tpwGruppe(d));
  const tpwSel = d => (d.items || []).some(id => finde(id)?.werk) || tpwGruppe(d);
  const karteListe = d => (d.items || []).map(finde).filter(Boolean);
  const vorwahl = d => { const l = ALLE().filter(inGruppe(d)), T = tpwDaten(); return [...l].sort((a, b) => (T.get(b.id)?.kern ? 1 : 0) - (T.get(a.id)?.kern ? 1 : 0)).slice(0, 2).map(s => s.id); };
  /* Feldauswahl bleibt „automatisch“, solange sie nicht von Hand geändert wurde (folgt dann Arten und Karten pro Seite) */
  const kSync = d => {
    const ps = [1, 2, 4].includes(+d.proSeite) ? +d.proSeite : 2, auto = JSON.stringify(kStdFelder(ps, karteListe(d)));
    if (!d.felder || JSON.stringify(d.felder) === d._fAuto) { d.felder = JSON.parse(auto); d._fAuto = auto; }
    if (!d.leer) { const k = kFeldKeys(karteListe(d)); d.leer = k.some(x => KLEER_STD.includes(x)) ? [...KLEER_STD] : k.filter((_, i) => i % 2); }
  };
  /* bei Wechsel der Sammlung die ersten zwei Steckbriefe vorwählen */
  const altGen = ST.gen;
  ST.gen = function (d) { altGen?.call(this, d);
    if (istFib(d) && d.darst == null && tpwGruppe(d)) d.darst = "karte";
    if (istFib(d)) {
      const g = gruppe(d) + (buchVon(d) && "@" + buchVon(d));
      if (karte(d)) { if ((d._g !== undefined && d._g !== g) || !(d.items || []).length) d.items = vorwahl(d); }   /* Karten dürfen Arten mehrerer Gruppen mischen */
      else if (!(d.items || []).some(id => finde(id) && inGruppe(d)(finde(id)))) d.items = ALLE().filter(inGruppe(d)).slice(0, 2).map(s => s.id);
      d._g = g;
    }
    if (karte(d)) kSync(d); };
  artF.gen = true;
  artF.t = "katwahl";
  artF.o = [["Zum Ausfüllen", alt], ...Object.entries(quellen).map(([q, g]) => [q, [...g]])];
  for (const f of ST.f) if (f !== artF) { const w = f.wenn; f.wenn = d => !istFib(d) && !karte(d) && (!w || w(d)); }
  const wennF = d => istFib(d) && !karte(d), wennK = d => karte(d), wennKA = d => karte(d) && ["ausfuellen", "gemischt", "forscher"].includes(d.modus);
  const keys = d => kFeldKeys(karteListe(d)).concat(kFeldKeys(karteListe(d)).length ? [WUSST] : []);
  const chips = d => `<div class="ab-seg mehr raster ab-karten-chips" style="--sp:1" data-mehrliste="items">${karteListe(d).map(s => `<button data-v="${s.id}" class="an" title="Entfernen"><img alt="" src="${kleinBild(kBildDe(s))}">${s.name}</button>`).join("")}</div><button class="ab-karten-wahl" data-karten-wahl>${karteListe(d).every(s => !s.werk) ? "Steckbriefe" : "Arten"} wählen …</button>`;
  ST.f.push(
    { t: "wahl", k: "darst", l: "Aussehen", o: [["karte", "Karte"], ["fibel", "Waldfibel-Stil"]], gen: true, wenn: d => tpwSel(d) || (istFib(d) && d.darst != null) },
    { t: "wahl", k: "modus", l: "Darstellung", o: [["voll", "Fertiger Steckbrief"], ["ausfuellen", "Zum Ausfüllen"]], wenn: wennF },
    { t: "wahl", k: "modus", l: "Inhalt", o: [["voll", "Ausgefüllt"], ["ausfuellen", "Zum Ausfüllen"], ["gemischt", "Gemischt"], ["forscher", "Forscherkarte"], ["ohnefoto", "Ohne Foto"]], gen: true, wenn: wennK },
    { t: "wahl", k: "proSeite", l: "Karten pro Seite", o: [["1", "1"], ["2", "2"], ["4", "4"]], std: "2", gen: true, wenn: wennK },
    { t: "eigen", k: "items", l: "Arten", wenn: wennK, html: chips },
    { t: "eigen", k: "felder", l: "Felder", wenn: wennK, html: d => { kSync(d); const an = new Set(d.felder);
      return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="felder">${keys(d).map(k => `<button data-v="${k}" class="${an.has(k) ? "an" : ""}">${k}</button>`).join("")}</div>`; } },
    { t: "eigen", k: "leer", l: "Leer lassen (Rest vorgegeben)", wenn: d => karte(d) && d.modus === "gemischt", html: d => { kSync(d); const an = new Set(d.leer);
      return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="leer">${keys(d).filter(k => d.felder.includes(k)).map(k => `<button data-v="${k}" class="${an.has(k) ? "an" : ""}">${k}</button>`).join("")}</div>`; } },
    { t: "wahl", k: "foto", l: "Foto", o: [["auto", "Auto"], ["1", "1."], ["2", "2."], ["beide", "Beide"]], std: "auto", wenn: wennK },
    { t: "an", k: "latein", l: "Lateinischer Name", standard: true, wenn: wennK },
    { t: "an", k: "marken", l: "Lebensraum-Marken", standard: true, wenn: wennK },
    { t: "an", k: "zeichen", l: "Zeichenfeld (nur 1 pro Seite)", wenn: d => karte(d) && +d.proSeite === 1 },
    { t: "an", k: "schnitt", l: "Schnittlinien", wenn: wennK },
    { t: "an", k: "quelle", l: "Quelle angeben", standard: true, wenn: wennK },
    { t: "lin", k: "lin", l: "Lineatur der Schreiblinien", wenn: wennKA },
    { t: "wahl", k: "spalten", l: "Pro Zeile", o: [["0", "Auto"], ["1", "1"], ["2", "2"], ["3", "3"]], wenn: wennF },
    { t: "wahl", k: "bilder", l: "Bilder", o: [["alle", "Alle"], ["eins", "Nur eins"], ["keins", "Keine"]], wenn: wennF },
    { t: "zahl", k: "gr", l: "Bildhöhe unten (mm)", min: 20, max: 140, step: 2, wenn: wennF },
    { t: "an", k: "balken", l: "Grüne Titelbalken", standard: true, wenn: wennF },
    { t: "an", k: "text", l: "Kurzer Hinweistext", wenn: wennF },
    { t: "an", k: "quelle", l: "Quelle angeben", standard: true, wenn: wennF },
  );
  /* alte Auswahl der Steckbriefe (Fibel-Stil) */
  ST.f.splice(ST.f.findIndex(f => f.k === "modus" && f.wenn === wennF) + 1, 0,
    { t: "eigen", k: "items", l: "Steckbriefe auswählen", wenn: wennF, html: d => { const an = new Set(d.items || []);
      const l = ALLE().filter(s => inGruppe(d)(s) || an.has(s.id));
      return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="items">${l.map(s => `<button data-v="${s.id}" class="${an.has(s.id) ? "an" : ""}">${s.name}</button>`).join("")}</div>`; } });
  ST.such += " waldfibel wald baum bäume laubbaum nadelbaum eiche buche fichte reh fuchs eichhörnchen luchs pilze beeren blumen farn moos fertig";
  /* Steckbriefe allein auf dem Blatt: Querformat ohne Blattkopf */
  ST.blatt = d => karte(d) ? { titel: "", kopf: {}, format: "hoch" } : istFib(d) ? { titel: "", kopf: {}, format: "quer" } : null;
  ST.render = function (d, c) {
    if (karte(d)) {
      let l = karteListe(d);
      if (!l.length) { const s = ALLE().find(s => s.werk); l = s ? vorwahl({ art: artWert(s) }).map(finde).filter(Boolean) : []; }
      return l.length ? kartenRender(d, c, l) : { h: 10, svg: "" };
    }
    if (!istFib(d)) return altRender(d, c);
    let l = (d.items || []).map(finde).filter(s => s);
    if (!l.length) { d.items = ALLE().filter(inGruppe(d)).slice(0, 2).map(s => s.id); l = d.items.map(finde).filter(Boolean); }
    if (!l.length) return { h: 10, svg: "" };
    const e = { ...d, bild: d.bilder || "alle", gr: d.gr || 70 };
    const gap = 12, sp = +d.spalten || (l.length === 1 ? 1 : (c.w >= 150 ? 2 : 1)), w = (c.w - (sp - 1) * gap) / sp;
    const st = c.doc?.s || {}, M = AB.masse ? AB.masse(st) : { W: 210, H: 297 };
    /* nutzbare Höhe einer Seite wie im Layout: Rand oben/unten, Seitenzahl, Heftrand oben; Blattkopf nur auf Seite 1 */
    const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h + 5 : 0;
    const seiteH = M.H - 2 * (st.rand ?? 14) - (st.seitenzahl ? 4 : 0) - (st.loch && st.lochSeite === "oben" ? Math.max(0, (st.heft ?? 25) - (st.rand ?? 14)) : 0) - 1.5;
    const reihen = Math.ceil(l.length / sp), qH = d.quelle !== false ? 6.5 : 0;
    const frei = z => seiteH - (z === 0 ? kopfH : 7) - (z === reihen - 1 ? qH : 0);
    let svg = "", y = 0; const br = [];
    for (let z = 0; z * sp < l.length; z++) {
      const teil = l.slice(z * sp, z * sp + sp);
      /* Reihe angleichen: gleiche Titelgröße (die kleinste), Bilder unter der längsten Tabelle */
      const zeichne = (g, f) => teil.map((s, k) => steckbrief(s, e, c, w, z * sp + k, g, f));
      const fest = { ng: Math.min(...zeichne().map(r => r.ng)) };
      fest.yBild = Math.max(...zeichne(undefined, fest).map(r => r.yTab));
      let reihe = zeichne(undefined, fest), h = Math.max(...reihe.map(r => r.h));
      if (h > frei(z)) { const g = Math.max(25, e.gr - (h - frei(z))); reihe = zeichne(g, fest); h = Math.max(...reihe.map(r => r.h)); }
      reihe.forEach((r, k) => { svg += kZk("sb:" + teil[k].id, "Steckbrief " + teil[k].name, r.svg, `transform="translate(${r2(k * (w + gap))} ${r2(y)})"`); });
      y += h; br.push(y); y += 7;
    }
    y -= 7;
    if (d.quelle !== false) {
      const fibel = [...new Set(l.filter(s => !s.werk).map(s => s.quelle.replace(/ S\. .*/, "")).filter(Boolean))].join(", ");
      const buecher = [...new Set(l.filter(s => s.werk).map(s => WERKE[s.werk] || s.quelle.replace(/ S\. .*/, "")))];
      const nachweise = [...new Set(l.flatMap(s => (s.fotos || []).slice(0, e.bild === "keins" ? 0 : e.bild === "eins" ? 1 : 2)).filter(Boolean))];
      const fotos = nachweise.filter(f => !/^Zeichnung/.test(f)), gez = nachweise.filter(f => /^Zeichnung/.test(f)).map(f => f.replace(/^Zeichnung: /, ""));
      const q = [fibel && fibel + (/fibel/i.test(fibel) ? " (Bundesministerium für Landwirtschaft, Ernährung und Heimat)" : ""), ...buecher, gez.length && "Zeichnungen: " + gez.join(", "), fotos.length && "Fotos: " + fotos.join(", ")].filter(Boolean).join(" · ");
      if (q) { svg += txt(0, y + 4.5, "Quelle: " + q, { fam: c.fam, size: c.size * .62, farbe: FARBE.grau }); y += 6; }
    }
    return { h: y, svg, br };
  };
}

/* ---------- Bildersätze aus den Steckbrief-Zeichnungen ----------
   Je Thema eine Kategorie: jede Gruppe ab vier Bildern, dazu „Alle – Thema“ und bei Bäumen „Blätter und Früchte“.
   Im Sammelsatz keine Einträge wie „Der Hund ist / spielbereit“ (Körpersprache). */
if (AB.bildsatz) {
  const slug = t => t.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const artikel = a => /^(der|die|das)$/i.test(a || "") ? a.toLowerCase() : "";
  const item = (s, b) => ({ f: b.replace(/\.webp$/, ""), w: s.name, a: artikel(s.art) });
  const quelle = l => {   // Fotos nennen Urheber und Lizenz, die Zeichnungen stammen aus den Fibeln
    const z = l.filter(s => !s.fotos?.length), f = [...new Set(l.flatMap(s => s.fotos || []))];
    const werke = [...new Set(z.map(s => (s.quelle || "").replace(/ S\. .*/, "")).filter(Boolean))];
    return [werke.length && "Zeichnungen: " + werke.join(", ") + " (Bundesministerium für Landwirtschaft, Ernährung und Heimat)", f.length && "Fotos: " + f.join("; ")].filter(Boolean).join(" · ");
  };
  const satz = (id, name, kat, l, bild = s => s.bilder[0]) => AB.bildsatz(id, { name, kat, thema: l[0].fach + "/" + l[0].thema, ordner: "bilder/", endung: ".webp", quelle: quelle(l), get qs() { return [...new Set(l.map(s => AB.quelleVonSteckbrief?.(s)).filter(Boolean))]; }, items: l.map(s => item(s, bild(s))) });
  const themen = {};
  for (const s of ROH()) if (s.bilder?.length && !s.werk) (themen[s.thema] ||= { titel: s.themaTitel, l: [] }).l.push(s);
  for (const [tid, t] of Object.entries(themen)) {
    const gr = {};
    for (const s of t.l) (gr[s.gruppe || ""] ||= []).push(s);
    for (const [g, l] of Object.entries(gr)) if (g && l.length >= 4) satz(`sb-${tid}-${slug(g)}`, g, t.titel, l);
    const nomen = t.l.filter(s => !s.art || artikel(s.art));
    if (Object.keys(gr).length > 1 && nomen.length >= 4) satz(`sb-${tid}-alle`, "Alle – " + t.titel, t.titel, nomen);
    const blatt = t.l.filter(s => s.bilder.some(b => /-blatt\.webp$/.test(b)));
    if (blatt.length >= 4) satz(`sb-${tid}-blaetter`, "Blätter und Früchte", t.titel, blatt, s => s.bilder.find(b => /-blatt\.webp$/.test(b)));
  }
}
})();
