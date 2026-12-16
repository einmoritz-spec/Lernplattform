/* Arbeitsblatt – Lernen planen und Leistung (plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 6):
   Wochenplan (Pflicht- und Wahlaufgaben), Laufzettel für Stationen, Stationskarte (halbe oder ganze Seite),
   Punkte je Aufgabe und Auswertung mit Notenschlüssel (zählt die Punkte des Blatts zusammen). */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, baustein, smiley, stern } = AB;
const FEIN = "#9aa5b1";
const T = (text, o, c) => AB.satzSprache ? AB.satzSprache(text, o, c) : satz(text, o);
/* feste Texte für die Übersetzungsprüfung (tools/sprachen_pruefen.py) */
const FEST = ["Fach", "Aufgabe", "Material", "erledigt", "geprüft", "Station", "Pflichtaufgabe", "Wahlaufgabe", "Woche", "Unterschrift der Eltern", "Punkte", "Note", "Erreichte Punkte"];
AB.festeTexte = [...(AB.festeTexte || []), ...FEST];

/* Zeilen „A | B | C | P/W“ lesen */
const zeilenVon = (text, n) => String(text || "").split("\n").map(z => z.trim()).filter(Boolean).map(z => {
  const t = z.split("|").map(s => s.trim()); while (t.length < n) t.push(""); return t;
});
const istWahl = s => /^(w|wahl|★|\*)$/i.test(String(s || "").trim());

/* Tabelle mit Kopfzeile; Spalten: { k: Kopf, w: Breite (mm) oder 0 = Rest, art: "text" | "box" | "art" | "smiley" | "nr" } */
function tabelle(c, spalten, zeilen, o = {}) {
  const fs = c.size, pad = 1.6, minH = o.minH || 9;
  const fest = spalten.reduce((a, s) => a + (s.w || 0), 0), rest = spalten.filter(s => !s.w).length;
  const ws = spalten.map(s => s.w || Math.max(14, (c.w - fest) / Math.max(1, rest)));
  const xs = ws.reduce((a, v) => (a.push(a[a.length - 1] + v), a), [0]);
  let svg = "", y = 0;
  // Kopf
  const kopf = spalten.map((s, i) => s.k ? T(s.k, { fam: c.fam, size: fs * .82, w: ws[i] - 2 * pad, x0: 0, y0: 0, farbe: FARBE.tinte, align: s.art && s.art !== "text" ? "mitte" : "links" }, c) : null);
  const kh = Math.max(7, ...kopf.map(k => k ? k.h + 2 * pad : 0));
  svg += S.rect(0, 0, c.w, kh, { fill: FARBE.flaeche, farbe: "none" });
  kopf.forEach((k, i) => { if (k) svg += S.g(xs[i] + pad, (kh - k.h) / 2, k.svg); });
  if (o.smileyKopf) spalten.forEach((s, i) => { if (s.art === "smiley") svg += smiley(xs[i] + ws[i] / 2, kh / 2, Math.min(3, kh / 2 - .8), s.smiley, FARBE.linie); });
  y = kh;
  const linien = [0, kh];
  zeilen.forEach((z, zi) => {
    const teile = spalten.map((s, i) => s.art === "text" || !s.art ? satz(String(z[i] ?? ""), { fam: c.fam, size: fs, w: ws[i] - 2 * pad, x0: 0, y0: 0 }) : null);
    const h = Math.max(minH, ...teile.map(t => t ? t.h + 2 * pad : 0));
    spalten.forEach((s, i) => {
      const cx = xs[i] + ws[i] / 2, cy = y + h / 2;
      if (teile[i]) svg += S.g(xs[i] + pad, y + pad, teile[i].svg);
      else if (s.art === "box") svg += S.rect(cx - 2.5, cy - 2.5, 5, 5, { farbe: FARBE.linie, d: .35, rx: .6 });
      else if (s.art === "art") svg += z[i] === "-" ? "" : istWahl(z[i]) ? stern(cx, cy, 2.4, "none", FARBE.linie) : S.kreis(cx, cy, 1.6, { fill: FARBE.linie, farbe: FARBE.linie });
      else if (s.art === "smiley") svg += smiley(cx, cy, Math.min(2.8, h / 2 - 1), s.smiley, FEIN);
      else if (s.art === "nr") { svg += S.kreis(cx, cy, 3.2, { farbe: FARBE.linie, d: .35 }); svg += txt(cx, cy + fs * PT * .33, String(z[i] ?? zi + 1), { fam: c.fam, size: fs * .9, anchor: "mitte", b: true }); }
    });
    y += h; linien.push(y);
  });
  svg += linien.map(l => S.linie(0, l, c.w, l, { d: l === 0 || l === y ? .4 : .25 })).join("");
  svg += xs.map(x0 => S.linie(x0, 0, x0, y, { d: x0 === 0 || x0 >= c.w - .01 ? .4 : .25 })).join("");
  return { svg, h: y, br: linien.slice(2, -1) };
}
/* Kopf mit Name und Woche; Fuß mit Legende und Unterschrift */
function namenZeile(c, y, mitWoche) {
  const fs = c.size; let svg = txt(0, y + 5, "Name:", { fam: c.fam, size: fs });
  const nw = txtBreite("Name:", { fam: c.fam, size: fs }) + 2, ende = mitWoche ? c.w * .52 : c.w * .6;
  svg += S.linie(nw, y + 5.4, ende, y + 5.4, { farbe: FEIN, d: .3 });
  if (mitWoche) {
    const w = AB.satzSprache ? AB.satzSprache("Woche", { fam: c.fam, size: fs, w: 30, x0: 0, y0: 0 }, c) : satz("Woche", { fam: c.fam, size: fs, w: 30 });
    const x0 = ende + 5; svg += S.g(x0, y + 5 - fs * PT * .9, w.svg); const lx = x0 + txtBreite("Woche", { fam: c.fam, size: fs }) + 3;
    svg += S.linie(lx, y + 5.4, c.w, y + 5.4, { farbe: FEIN, d: .3 });
  }
  return { svg, h: 9 };
}
function legende(c, y) {
  const fs = c.size * .82; let x0 = 0, svg = "";
  svg += S.kreis(x0 + 1.6, y + 2.4, 1.4, { fill: FARBE.linie, farbe: FARBE.linie }); x0 += 4.5;
  const a = T("Pflichtaufgabe", { fam: c.fam, size: fs, w: 60, x0, y0: y }, c); svg += a.svg; x0 += Math.min(60, txtBreite("Pflichtaufgabe", { fam: c.fam, size: fs })) + 8;
  svg += stern(x0 + 1.8, y + 2.4, 2.1, "none", FARBE.linie); x0 += 5;
  const b = T("Wahlaufgabe", { fam: c.fam, size: fs, w: 60, x0, y0: y }, c); svg += b.svg;
  return { svg, h: Math.max(a.h, b.h) + 1 };
}
function unterschrift(c, y) {
  const fs = c.size, t = T("Unterschrift der Eltern", { fam: c.fam, size: fs * .9, w: c.w * .45, x0: 0, y0: y + 2 }, c);
  const lx = Math.min(c.w * .45, txtBreite("Unterschrift der Eltern", { fam: c.fam, size: fs * .9 })) + 4;
  return { svg: t.svg + S.linie(lx, y + 6.5, c.w * .8, y + 6.5, { farbe: FEIN, d: .3 }), h: Math.max(10, t.h + 3) };
}
/* Breite der Abhak-Spalten: so, dass „erledigt“/„geprüft“ in einer Zeile stehen */
const BOX = c => Math.max(14, Math.min(24, Math.max(txtBreite("erledigt", { fam: c.fam, size: c.size * .82 }), txtBreite("geprüft", { fam: c.fam, size: c.size * .82 })) + 4));
const SMILEYS = ["gut", "mittel", "schlecht"].map(s => ({ k: "", w: 7.5, art: "smiley", smiley: s }));

/* ---------- Wochenplan ---------- */
baustein("wochenplan", {
  name: "Wochenplan", kat: "material", ic: "M4 4h16v16H4zM4 9h16M9 9v11M13 13h4M13 16.5h3",
  such: "wochenplan arbeitsplan pflicht wahl freiarbeit lernplan abhaken",
  neu: () => ({ anw: "Bearbeite die Aufgaben. Hake ab, was du geschafft hast.", kopf: true,
    zeilen: "Mathematik | Buch S. 34, Nr. 1–3 | Buch | P\nDeutsch | Lies den Text „Der Igel“. | Arbeitsblatt | P\nSachunterricht | Steckbrief zum Igel | Sachbuch | W",
    material: true, kontrolle: true, gefuehl: false, legende: true, eltern: false, leer: 2 }),
  f: [{ t: "lang", k: "zeilen", l: "Aufgaben (je Zeile: Fach | Aufgabe | Material | P oder W)", zeilen: 7 },
    { t: "zahl", k: "leer", l: "Leere Zeilen", min: 0, max: 10, step: 1 },
    { t: "an", k: "kopf", l: "Name und Woche" }, { t: "an", k: "material", l: "Spalte Material" },
    { t: "an", k: "kontrolle", l: "Spalte „geprüft“ (Lehrkraft)" }, { t: "an", k: "gefuehl", l: "Smileys zur Selbsteinschätzung" },
    { t: "an", k: "legende", l: "Legende Pflicht/Wahl" }, { t: "an", k: "eltern", l: "Unterschrift der Eltern" }],
  render(d, c) {
    let svg = "", y = 0;
    if (d.kopf !== false) { const k = namenZeile(c, y, true); svg += k.svg; y += k.h + 2; }
    const roh0 = zeilenVon(d.zeilen, 4), fachW = Math.max(22, Math.min(40, c.w * .24, Math.max(0, ...roh0.map(t => txtBreite(t[0], { fam: c.fam, size: c.size }))) + 4));
    const sp = [{ k: "Fach", w: fachW }, { k: "Aufgabe", w: 0 }, ...(d.material !== false ? [{ k: "Material", w: Math.min(32, c.w * .18) }] : []),
      { k: "", w: 8, art: "art" }, { k: "erledigt", w: BOX(c), art: "box" }, ...(d.kontrolle !== false ? [{ k: "geprüft", w: BOX(c), art: "box" }] : []), ...(d.gefuehl ? SMILEYS : [])];
    const roh = roh0.map(t => d.material !== false ? t : [t[0], t[1], t[3]]);
    const zeilen = [...roh.map(t => sp.map((s, i) => s.art === "art" ? t[d.material !== false ? 3 : 2] || "P" : s.art ? "" : t[i] ?? "")), ...Array(Math.max(0, d.leer || 0)).fill(sp.map(s => s.art === "art" ? "-" : ""))];
    const tab = tabelle(c, sp, zeilen, { smileyKopf: true });
    // leere Zeilen: ohne Pflicht-Punkt (wird beim Eintragen selbst gesetzt)
    svg += S.g(0, y, tab.svg); const br = tab.br.map(b => b + y); y += tab.h + 2.5;
    if (d.legende !== false) { const l = legende(c, y); svg += l.svg; y += l.h + 1; }
    if (d.eltern) { const u = unterschrift(c, y); svg += u.svg; y += u.h; }
    return { h: y, svg, br };
  },
});

/* ---------- Laufzettel für Stationen ---------- */
baustein("laufzettel", {
  name: "Laufzettel", kat: "material", ic: "M6 3h12v18H6zM9 7h.01M12 7h4M9 11h.01M12 11h4M9 15h.01M12 15h4",
  such: "laufzettel stationen stationenlernen lernzirkel werkstatt abhaken",
  neu: () => ({ anw: "Bearbeite die Stationen. Hake ab, was du geschafft hast.", kopf: true,
    zeilen: "Messen mit dem Lineal | P\nLängen schätzen | P\nMaßband-Rallye | W", kontrolle: true, gefuehl: true, legende: true }),
  f: [{ t: "lang", k: "zeilen", l: "Stationen (je Zeile: Name | P oder W)", zeilen: 8 },
    { t: "an", k: "kopf", l: "Name" }, { t: "an", k: "kontrolle", l: "Spalte „geprüft“ (Lehrkraft)" },
    { t: "an", k: "gefuehl", l: "Smileys zur Selbsteinschätzung" }, { t: "an", k: "legende", l: "Legende Pflicht/Wahl" }],
  render(d, c) {
    let svg = "", y = 0;
    if (d.kopf !== false) { const k = namenZeile(c, y, false); svg += k.svg; y += k.h + 2; }
    const sp = [{ k: "", w: 10, art: "nr" }, { k: "Station", w: 0 }, { k: "", w: 8, art: "art" }, { k: "erledigt", w: BOX(c), art: "box" },
      ...(d.kontrolle !== false ? [{ k: "geprüft", w: BOX(c), art: "box" }] : []), ...(d.gefuehl !== false ? SMILEYS : [])];
    const zeilen = zeilenVon(d.zeilen, 2).map((t, i) => sp.map(s => s.art === "nr" ? String(i + 1) : s.art === "art" ? t[1] || "P" : s.art ? "" : t[0]));
    const tab = tabelle(c, sp, zeilen, { smileyKopf: true, minH: 10 });
    svg += S.g(0, y, tab.svg); const br = tab.br.map(b => b + y); y += tab.h + 2.5;
    if (d.legende !== false) { const l = legende(c, y); svg += l.svg; y += l.h + 1; }
    return { h: y, svg, br };
  },
});

/* ---------- Stationskarte (halbe Seite = zwei Karten je Blatt, mit Schneidelinie) ---------- */
const SOZ = [["allein", "Einzelarbeit"], ["partner", "Partnerarbeit"], ["gruppe", "Gruppenarbeit"], ["", "ohne"]];
const nutzHoehe = c => {
  const s = c.doc?.s || {}, M = AB.masse ? AB.masse(s) : { W: 210, H: 297 }, rand = (s.rand ?? 14) + (s.loch ? 6 : 0);
  const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h : 0;
  return M.H - 2 * rand - kopfH - 14;
};
baustein("stationskarte", {
  name: "Stationskarte", kat: "material", ic: "M4 5h16v14H4zM8.5 9.5a1.8 1.8 0 1 0 0-.01M12 9h5M7 14h10",
  such: "station stationskarte lernzirkel werkstatt auftragskarte",
  neu: () => ({ nr: 1, titel: "Messen mit dem Lineal", auftrag: "Miss die Länge von fünf Gegenständen auf deinem Tisch.\nSchreibe die Ergebnisse in dein Heft.", material: "Lineal, Heft", sozial: "allein", zeit: 10, hoehe: "halb" }),
  f: [{ t: "zahl", k: "nr", l: "Nummer", min: 1, max: 30, step: 1 }, { t: "text", k: "titel", l: "Titel" },
    { t: "lang", k: "auftrag", l: "Auftrag", zeilen: 5 }, { t: "text", k: "material", l: "Material" },
    { t: "wahl", k: "sozial", l: "Sozialform", o: SOZ }, { t: "zahl", k: "zeit", l: "Zeit (Min., 0 = ohne)", min: 0, max: 90, step: 5 },
    { t: "wahl", k: "hoehe", l: "Größe", o: [["halb", "Halbe Seite (2 je Blatt)"], ["ganz", "Ganze Seite"]] }],
  render(d, c) {
    const H = d.hoehe === "ganz" ? nutzHoehe(c) : (nutzHoehe(c) - 8) / 2, pad = 6, fs = c.size;
    let svg = S.rect(.3, .3, c.w - .6, H - .6, { farbe: FARBE.linie, d: .6, rx: 4 });
    // Kopf: Nummer im Kreis, Titel, Sozialform
    const r = 7.5; svg += S.kreis(pad + r, pad + r, r, { fill: FARBE.flaeche, farbe: FARBE.linie, d: .5 });
    svg += txt(pad + r, pad + r + fs * 1.5 * PT * .34, String(d.nr || 1), { fam: c.fam, size: fs * 1.5, anchor: "mitte", b: true });
    const symW = d.sozial ? 12 : 0, tx = pad + 2 * r + 5;
    const t = satz([{ t: d.titel || "", b: true }], { fam: c.fam, size: fs * 1.35, w: c.w - tx - pad - symW - 3, x0: tx, y0: pad + r - fs * 1.35 * PT * .75 });
    svg += t.svg;
    if (d.sozial) svg += AB.symbol(d.sozial, c.w - pad - symW, pad + r - symW / 2, symW, FARBE.linie);
    let y = pad + 2 * r + 4;
    svg += S.linie(pad, y, c.w - pad, y, { farbe: FARBE.hell, d: .3 }); y += 5;
    const a = satz(d.auftrag || "", { fam: c.fam, size: fs * 1.2, w: c.w - 2 * pad, x0: pad, y0: y, lh: 1.45 }); svg += a.svg;
    // Fuß: Material und Zeit
    const fy = H - pad - 4;
    if (d.material) { svg += AB.symbol("material", pad, fy - 4.5, 6, FARBE.grau); svg += satz(d.material, { fam: c.fam, size: fs * .95, w: c.w * .6, x0: pad + 8, y0: fy - 4 }).svg; }
    if (d.zeit) { const zt = `${d.zeit} Min.`, zw = txtBreite(zt, { fam: c.fam, size: fs * .95 }); svg += AB.symbol("zeit", c.w - pad - zw - 8, fy - 4.5, 6, FARBE.grau); svg += txt(c.w - pad, fy, zt, { fam: c.fam, size: fs * .95, anchor: "rechts" }); }
    let h = H;
    if (d.hoehe !== "ganz") { svg += AB.symbol("schneiden", 0, H + 1, 6) + S.linie(7, H + 4, c.w, H + 4, { strich: "1.5 1", d: .3 }); h = H + 8; }
    return { h, svg };
  },
});

/* ---------- Punkte je Aufgabe ---------- */
baustein("punkte", {
  name: "Punkte", kat: "bewertung", ic: "M4 8h16v8H4zM14 8v8",
  such: "punkte bewertung test lernzielkontrolle klassenarbeit",
  neu: () => ({ p: 4, align: "rechts" }),
  f: [{ t: "zahl", k: "p", l: "Höchstpunktzahl", min: .5, max: 50, step: .5 }, { t: "wahl", k: "align", l: "Ausrichtung", o: [["links", "Links"], ["rechts", "Rechts"]] }],
  render(d, c) {
    const fs = c.size * .9, t = `/ ${String(d.p).replace(".", ",")}`, tw = txtBreite(t, { fam: c.fam, size: fs }), w = tw + 14, h = 7.5;
    const x0 = d.align === "links" ? 0 : c.w - w;
    return { h: h + 1, svg: S.rect(x0, .5, w, h, { farbe: FARBE.linie, d: .35, rx: 1.2 }) + txt(x0 + w - 2.5, .5 + h / 2 + fs * PT * .33, t, { fam: c.fam, size: fs, anchor: "rechts" }) };
  },
});

/* ---------- Auswertung mit Notenschlüssel ---------- */
const punkteSumme = c => (c.doc?.bs || []).filter(b => b.typ === "punkte").reduce((a, b) => a + (+b.p || 0), 0);
baustein("auswertung", {
  name: "Auswertung und Notenschlüssel", kat: "bewertung", ic: "M4 4h16v16H4zM4 10h16M10 10v10M14 14h3M14 17h3",
  such: "notenschlüssel note punkte auswertung test lernzielkontrolle klassenarbeit",
  neu: () => ({ art: "noten", grenzen: "95, 80, 65, 50, 25", gesamt: 0, eltern: true }),
  f: [{ t: "wahl", k: "art", l: "Auswertung", o: [["noten", "Noten 1–6"], ["smileys", "Smileys (ohne Noten)"], ["punkte", "Nur Punkte"]] },
    { t: "text", k: "grenzen", l: "Mindestens erreichte Prozent für Note 1 bis 5 (wie an der Schule festgelegt)", wenn: d => d.art === "noten" },
    { t: "text", k: "grenzenS", l: "Mindestens erreichte Prozent für gut und mittel", wenn: d => d.art === "smileys" },
    { t: "zahl", k: "gesamt", l: "Gesamtpunkte (0 = aus den Punkte-Kästchen des Blatts)", min: 0, max: 300, step: .5 },
    { t: "an", k: "eltern", l: "Unterschrift der Eltern" }],
  render(d, c) {
    const fs = c.size, ges = +d.gesamt || punkteSumme(c), z = v => String(v).replace(".", ",");
    let svg = "", y = 0;
    // Erreichte Punkte
    const ep = T("Erreichte Punkte", { fam: c.fam, size: fs, w: c.w * .45, x0: 0, y0: 1 }, c); svg += ep.svg;
    const lx = Math.min(c.w * .45, txtBreite("Erreichte Punkte", { fam: c.fam, size: fs })) + 4;
    svg += S.rect(lx, 0, 22, 8, { farbe: FARBE.linie, d: .35, rx: 1.2 }) + txt(lx + 25, 5.6, `/ ${ges ? z(ges) : "___"}`, { fam: c.fam, size: fs });
    if (d.art === "noten") {
      const nx = c.w * .62, nt = T("Note", { fam: c.fam, size: fs, w: 30, x0: nx, y0: 1 }, c); svg += nt.svg;
      svg += S.rect(nx + txtBreite("Note", { fam: c.fam, size: fs }) + 4, 0, 12, 8, { farbe: FARBE.linie, d: .35, rx: 1.2 });
    }
    y = Math.max(9, ep.h + 2) + 3;
    if (d.art !== "punkte" && ges) {
      const pz = String(d.art === "noten" ? d.grenzen || "95, 80, 65, 50, 25" : d.grenzenS || "80, 50").split(/[,;\s]+/).map(Number).filter(v => v > 0 && v <= 100);
      const stufen = d.art === "noten" ? [1, 2, 3, 4, 5, 6] : ["gut", "mittel", "schlecht"];
      const ab = pz.map(p => Math.ceil(ges * p / 100 * 2 - 1e-9) / 2); // halbe Punkte zählen
      const bereiche = stufen.map((s, i) => { const hi = i === 0 ? ges : ab[i - 1] - .5, lo = i < ab.length ? ab[i] : 0; return [s, lo, hi]; }).filter(b => b[2] >= b[1]);
      const n = bereiche.length, kw = c.w / n, kh = 7, zh = 7.5;
      svg += S.rect(0, y, c.w, kh, { fill: FARBE.flaeche, farbe: "none" });
      bereiche.forEach(([s, lo, hi], i) => {
        const cx = i * kw + kw / 2;
        if (d.art === "noten") svg += txt(cx, y + kh / 2 + fs * .9 * PT * .33, String(s), { fam: c.fam, size: fs * .9, anchor: "mitte", b: true });
        else svg += smiley(cx, y + kh / 2, 2.6, s, FARBE.linie);
        svg += txt(cx, y + kh + zh / 2 + fs * .85 * PT * .33, lo === hi ? z(lo) : `${z(lo)} – ${z(hi)}`, { fam: c.fam, size: fs * .85, anchor: "mitte" });
      });
      for (let i = 0; i <= n; i++) svg += S.linie(i * kw, y, i * kw, y + kh + zh, { d: i === 0 || i === n ? .4 : .25 });
      svg += S.linie(0, y, c.w, y, { d: .4 }) + S.linie(0, y + kh, c.w, y + kh, { d: .25 }) + S.linie(0, y + kh + zh, c.w, y + kh + zh, { d: .4 });
      const pk = T("Punkte", { fam: c.fam, size: fs * .75, w: 40, x0: 0, y0: y + kh + zh + 1, farbe: FARBE.grau }, c);
      svg += pk.svg; y += kh + zh + pk.h + 3;
    }
    if (d.eltern !== false) { const u = unterschrift(c, y); svg += u.svg; y += u.h; }
    return { h: y, svg };
  },
});
})();
