/* Arbeitsblatt – Sachunterricht (allgemeine Formate): Wissen, Gruppen, Kreislauf, Vergleich, Zeitleiste, Beobachtung, Karte, Stromkreis, Meinung, Beschriften */
(() => {
"use strict";
/* Aufgabenstellung je Aufbau: Standardtexte werden beim Umschalten ersetzt, eigene bleiben (siehe AB.anwAbgleich) */
const anwJe = (d, tab, k) => { if (!d.anw || Object.values(tab).includes(d.anw)) d.anw = tab[k] ?? Object.values(tab)[0]; };
const GR_ANW = { karten: "Sortiere in die richtigen Gruppen.", tabelle: "Zu welcher Gruppe gehört es? Kreuze an." };
const KL_ANW = { beschriften: "Schreibe die Stationen in die Kästchen.", nummern: "In welcher Reihenfolge passiert es? Nummeriere." };
const KA_ANW = { lesen: "Schau auf den Plan und antworte.", einzeichnen: "Zeichne in den Plan ein.", himmel: "Schau auf den Plan und antworte." };
const SK_ANW = { leuchtet: "Leuchtet die Lampe? Kreuze an.", zeichen: "Wie heißen die Schaltzeichen? Schreibe die Namen auf.", zeichnen: "Zeichne mit den Schaltzeichen einen Stromkreis, in dem die Lampe leuchtet." };
const ME_ANW = { barometer: "Was meinst du? Kreuze an.", procontra: "Was spricht dafür, was spricht dagegen? Schreibe Gründe auf." };
/* feste Texte auf dem Blatt – übersetzt in der Blattsprache (tools/sprachen_pruefen.py prüft sie) */
AB.festeTexte = [...(AB.festeTexte || []), "Meine Meinung:", "Bauteile:", "Dafür spricht (Pro)", "Dagegen spricht (Contra)", "Das weiß ich schon", "Das möchte ich wissen", "Das habe ich gelernt"];
const { satz, txt, txtBreite, S, FARBE, r2, baustein, lineatur, LINEATUR, mischen, zufall, umbrechen } = AB;
const L = FARBE.loes, G = FARBE.grau;
const K = c => c.size * AB.PT; // Schrifthöhe in mm
const g = (x, y, inner) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`;
const linArt = (d, c) => d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
const kurzArt = (d, c) => d.lin == null ? "4" : d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
/* Kurze Schreibfelder: ohne gespeicherte Wahl einfache Linie („4“), auch in schon vorhandenen Blättern; „wie das Blatt“ ist lin = "".
   Beim Zeichnen die Wahl festhalten, damit das Feld im Editor die richtige Kachel zeigt. */
const kurzLin = d => { if (d.lin == null) d.lin = "4"; };
const FARBEN = ["#2d6cdf", "#8b5cf6", "#0e9384", "#d97706", "#e5484d", "#22a35a"];
const hash = t => { let h = 7; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) % 100003; return h; };
const stabil = a => [...a].sort((x, y) => hash(x) - hash(y) || String(x).localeCompare(y));
const zeilenVon = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);
const wsBox = (y, woerter, c, label = "Wortspeicher: ", farben = null) => {
  const s = satz([{ t: label, b: true }, { t: woerter.join(" · ") }], { w: c.w - 6, size: c.size * .9, fam: c.fam, x0: 3, y0: y + 2.5 });
  /* farben: { fuell, rand } passend zum Baustein (z. B. Farbfamilie des Kreislaufs); ohne Angabe das übliche Gelb */
  const f = farben || { fuell: "#fff8de", rand: "#e0a400" };
  return { svg: S.rect(0, y, c.w, s.h + 5, { fill: f.fuell, farbe: f.rand, d: .35, rx: 2 }) + s.svg, h: s.h + 8 };
};
/* ---------- Kurze Schreibfelder (auch für andere Bausteine: AB.kurzFeld, AB.teileFuer, AB.nrKasten) ----------
   art: "4"/"5" einfache Linie, "k5"/"k7" kariert (jede Schreibzeile zwei Kästchen hoch), "0" frei (Kasten ohne Linien),
   "1"–"3" Vierliniensystem (mit Schreibhaus). Liefert { svg, h, grund: [Grundlinie je Zeile], x0, size: Schriftgröße der Musterlösung }. */
function kurzFeld(art, w, z, c, o = {}) {
  const l = LINEATUR[art] || LINEATUR["4"];
  if (l.karo) {
    const Lz = lineatur(art, w, z * 2, { ohneErweiterung: o.probe }), r = l.raster;
    return { ...Lz, grund: [...Array(z).keys()].map(i => (2 * i + 2) * r - r * .22), size: Math.min(c.size * 1.15, r * 1.55 * .78 / (.768 * AB.PT)) };
  }
  if (art === "0") {
    const Lz = lineatur(art, w, z, { ohneErweiterung: o.probe });
    return { ...Lz, svg: Lz.svg + (o.ohneRahmen ? "" : S.rect(.15, .15, w - .3, Lz.h - .3, { farbe: FARBE.hell, d: .3, rx: 1.5 })), x0: 1.5, grund: Lz.grund.map(y => y + .5), size: c.size };
  }
  const Lz = lineatur(art, w, z, { ohneErweiterung: o.probe });
  return { ...Lz, size: AB.lineaturGroesse(art, c.fam, c.size) };
}
/* Text auf Zeilen der Breite w verteilen (an Leerzeichen, nach Bindestrichen; ein zu langes Wort an Silbengrenzen),
   damit die Musterlösung in voller Größe stehen kann */
function teileFuer(t, w, size, fam) {
  /* Stücke: Wörter; Wörter mit Bindestrich zwischen zwei Teilen (Blauflügel-Prachtlibelle) auch nach dem Bindestrich trennbar */
  const tok = String(t).split(/\s+/).filter(Boolean).flatMap(wort => wort.split(/(?<=\p{L}-)(?=\p{L})/u).map((x, i) => ({ x, dran: i > 0 })));
  const z = []; let akt = "";
  for (const { x, dran } of tok) { const v = akt ? akt + (dran ? "" : " ") + x : x; if (akt && txtBreite(v, { fam, size }) > w) { z.push(akt); akt = x; } else akt = v; }
  if (akt) z.push(akt);
  return z.flatMap(teil => {
    if (txtBreite(teil, { fam, size }) <= w || !AB.silben || /\s/.test(teil)) return [teil];
    const sil = AB.silben(teil.replace(/-$/, "")), out = []; let a = "";
    for (const x of sil) { const v = a + x; if (a && txtBreite(v + "-", { fam, size }) > w) { out.push(a + "-"); a = x; } else a = v; }
    if (a) out.push(a + (teil.endsWith("-") ? "-" : "")); return out;
  });
}
/* Kasten für eine Zahl: "frei" = Kasten, "k5" = zwei Rechenkästchen; Lösung mittig bzw. je Ziffer ein Kästchen. Liefert { svg, w, h } */
function nrKasten(art, x, y, s, nr, c, loes) {
  const oz = { fam: c.fam, size: Math.min(c.size * .9, s / AB.PT * .62), farbe: L, b: true, anchor: "mitte" };
  if (art === "k5") {
    const k = 5, svg = S.karo(x, y, 2 * k, k, k, { farbe: "#7d8c99", d: .25 });
    const zi = String(nr ?? "").split("");
    /* wie in Rechenkästchen: Einer rechts */
    return { w: 2 * k, h: k, svg: svg + (loes ? zi.map((ch, i) => txt(x + k * (2 - zi.length + i + .5), y + k * .82, ch, { ...oz, size: k / AB.PT * .78 })).join("") : "") };
  }
  return { w: s, h: s, svg: S.rect(x, y, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 }) + (loes ? txt(x + s / 2, y + s / 2 + oz.size * AB.PT * .36, String(nr ?? ""), oz) : "") };
}
Object.assign(AB, { kurzFeld, teileFuer, nrKasten });
const chip = (x, y, w, h, t, f, o) => S.rect(x, y, w, h, { fill: f, farbe: "none", rx: h / 2 }) + txt(x + w / 2, y + h / 2 + o.size * .33, t, { ...o, farbe: "#fff", b: true, anchor: "mitte" });
/* Spalten mit Kopf und Schreiblinien; Lösung schreibt die Begriffe der Spalte untereinander */
function spalten(y0, c, namen, items, d, art, optionen = {}) {
  const k = namen.length, ab = 4, o = { fam: c.fam, size: c.size };
  /* Zu viele Gruppen für eine Zeile: als Raster in mehreren Reihen (nicht alle untereinander über die volle Breite) */
  const stapel = (c.w - (k - 1) * ab) / k < 40, rsp = stapel ? Math.max(1, Math.min(k, Math.floor((c.w + ab) / (48 + ab)))) : k, cw = (c.w - (rsp - 1) * ab) / rsp;
  let y = y0, svg = "", max = 0;
  const je = namen.map((_, i) => items.filter(it => it[1] === i));
  je.forEach(a => max = Math.max(max, a.length));
  /* feste Spaltenköpfe (optionen.uebersetzen) in der Blattsprache: „Nur Übersetzung“ ersetzt sie, sonst klein darunter im Balken */
  const SPR = optionen.uebersetzen ? AB.blattSprache?.(c) : null, ue = namen.map(n => SPR ? AB.zeilenUebersetzung?.(n, SPR.code) : null);
  const kopfText = namen.map((n, i) => ue[i] && SPR.nur ? null : n);
  let hh = 0; const kopfZ = kopfText.map(n => n == null ? [] : umbrechen(n, cw - 4, { ...o, size: c.size * .85, b: true }));
  const ueSvg = (i, x, y0, nur) => ue[i] ? AB.uebersetzungSvg(ue[i], { x0: x + 2, y0, w: cw - 4, size: c.size * (nur ? .85 : .62), farbe: "#fff", code: SPR.code, mitte: true, fett: nur }) : { svg: "", h: 0 };
  const ueH = namen.map((_, i) => ue[i] ? ueSvg(i, 0, 0, SPR.nur).h : 0);
  hh = Math.max(...kopfZ.map((z, i) => z.length * K(c) * 1.15 + ueH[i])) + (SPR && !SPR.nur && ue.some(Boolean) ? 5.5 : 4);
  const block = (i, x, yy) => {
    let s = S.rect(x, yy, cw, hh, { fill: optionen.farben?.[i] || FARBEN[i % FARBEN.length], farbe: "none", rx: 1.5 });
    const inhaltH = kopfZ[i].length * K(c) * 1.15 + ueH[i], oben = yy + (hh - inhaltH) / 2;
    kopfZ[i].forEach((z, j) => s += txt(x + cw / 2, oben + K(c) * .93 + j * K(c) * 1.15, z, { ...o, size: c.size * .85, b: true, farbe: "#fff", anchor: "mitte" }));
    if (ue[i]) s += ueSvg(i, x, oben + kopfZ[i].length * K(c) * 1.15 - (SPR.nur ? 0 : K(c) * .05), SPR.nur).svg;
    const n = Math.max(optionen.zeilen || 0, max, 1), Lz = lineatur(art, cw, n); s += g(x, yy + hh + 1, Lz.svg);
    if (c.loes) je[i].forEach((it, j) => { if (Lz.grund[j] != null) s += txt(x + (Lz.x0 || 0) + 1.5, yy + hh + 1 + Lz.grund[j], it[0], { fam: c.fam, size: AB.lineaturGroesse(art, c.fam, c.size), farbe: L }); });
    return { s, h: hh + 1 + Lz.h };
  };
  if (stapel) { for (let r = 0; r < k; r += rsp) { let hmax = 0; for (let i = r; i < Math.min(k, r + rsp); i++) { const b = block(i, (i - r) * (cw + ab), y); svg += b.s; hmax = Math.max(hmax, b.h); } y += hmax + 5; } y -= 5; }
  else { let hmax = 0; namen.forEach((_, i) => { const b = block(i, i * (cw + ab), y); svg += b.s; hmax = Math.max(hmax, b.h); }); y += hmax; }
  return { svg, h: y - y0 };
}

/* =====================================================================
   Weiß ich – will ich wissen – habe gelernt
   ===================================================================== */
/* eigener Typ „kwl“ – „wissen“ ist die Wissen-Karte der Duden-Textaufgaben (vorher überdeckte sie diesen Baustein) */
baustein("kwl", {
  name: "Weiß ich – will ich wissen", kat: "sache", such: "wissen vorwissen fragen gelernt kwl spalten thema einstieg abschluss",
  ic: "M4 4h16v16H4zM9.3 4v16M14.7 4v16M6 8h1.6M11 8h2M16.4 8h1.6",
  neu: () => ({ anw: "", thema: "", abschluss: true, zeilen: 6 }),
  f: [{ t: "text", k: "thema", l: "Thema (Überschrift)" }, { t: "an", k: "abschluss", l: "Dritte Spalte „Das habe ich gelernt“" }, { t: "zahl", k: "zeilen", l: "Zeilen je Spalte", min: 2, max: 14 }, { t: "lin", k: "lin", l: "Lineatur" }],
  render(d, c) {
    const art = linArt(d, c), o = { fam: c.fam, size: c.size };
    const namen = ["Das weiß ich schon", "Das möchte ich wissen"].concat(d.abschluss !== false ? ["Das habe ich gelernt"] : []);
    let y = 0, svg = "";
    if (d.thema) { svg += txt(0, y + 6, d.thema, { ...o, size: c.size * 1.3, b: true }); y += 10; }
    const s = spalten(y, c, namen, [], d, art, { zeilen: d.zeilen || 6, farben: ["#2d6cdf", "#8b5cf6", "#22a35a"], uebersetzen: true });
    return { h: y + s.h, svg: svg + s.svg, br: [] };
  },
});

/* =====================================================================
   In Gruppen sortieren
   ===================================================================== */
const GRUPPEN = {
  schwimmt: { name: "Schwimmt – sinkt", spalten: ["schwimmt", "sinkt"], items: [["Korken", 0], ["Holzklotz", 0], ["Apfel", 0], ["Knete als Boot", 0], ["Radiergummi aus Kunststoff", 0], ["Stein", 1], ["Glasmurmel", 1], ["Löffel aus Metall", 1], ["Knete als Kugel", 1], ["Schraube", 1]] },
  magnet: { name: "Magnetisch – nicht magnetisch", spalten: ["wird angezogen", "wird nicht angezogen"], items: [["Büroklammer", 0], ["Nagel aus Eisen", 0], ["Schraube aus Stahl", 0], ["Konservendose", 0], ["Alufolie", 1], ["Holzstück", 1], ["Plastiklöffel", 1], ["Papier", 1], ["Kupferdraht", 1], ["Glasmurmel", 1]] },
  stoffe: { name: "Stoffe: Holz, Metall, Kunststoff, Glas", spalten: ["Holz", "Metall", "Kunststoff", "Glas"], items: [["Zahnstocher", 0], ["Streichholz", 0], ["Brett", 0], ["Schlüssel", 1], ["Nagel", 1], ["Topf", 1], ["Legostein", 2], ["Zahnbürste", 2], ["Trinkflasche aus PET", 2], ["Fensterscheibe", 3], ["Trinkglas", 3], ["Marmeladenglas", 3]] },
  muell: { name: "Müll trennen", spalten: ["Papier", "Bioabfall", "Verpackung", "Restmüll"], items: [["Zeitung", 0], ["Eierkarton", 0], ["Pappkarton", 0], ["Apfelrest", 1], ["Bananenschale", 1], ["Kaffeesatz", 1], ["Joghurtbecher", 2], ["Konservendose", 2], ["Chipstüte", 2], ["Staubsaugerbeutel", 3], ["Kaugummi", 3], ["Asche", 3]] },
  lebendig: { name: "Lebt – lebt nicht", spalten: ["lebt", "lebt nicht"], items: [["Katze", 0], ["Baum", 0], ["Marienkäfer", 0], ["Pilz", 0], ["Kressesamen, keimend", 0], ["Stein", 1], ["Auto", 1], ["Wolke", 1], ["Stuhl", 1], ["Wasser", 1]] },
  // BZfE: Clevere Durstlöscher, S. 2; Milchforscher, Modul „Was gehört in den Kühlschrank?“
  durst: { name: "Durstlöscher – kein Durstlöscher", spalten: ["guter Durstlöscher", "kein Durstlöscher"], items: [["Leitungswasser", 0], ["Mineralwasser", 0], ["ungesüßter Kräutertee", 0], ["ungesüßter Früchtetee", 0], ["Saftschorle 1 : 3", 0], ["Limonade", 1], ["gesüßter Eistee", 1], ["Fruchtsaftgetränk", 1], ["Fruchtsaft", 1], ["Milch", 1]] },
  kuehl: { name: "In den Kühlschrank – nicht in den Kühlschrank", spalten: ["in den Kühlschrank", "nicht in den Kühlschrank"], items: [["Joghurt", 0], ["frische Milch", 0], ["Frischkäse", 0], ["Käse", 0], ["geöffnete H-Milch", 0], ["ungeöffnete H-Milch", 1], ["ungeöffnete H-Sahne", 1]] },
  // Tänzer u. a. (2014), S. 109, 122: wiederkehrende und einmalige Veränderungen
  zyklisch: { name: "Kehrt wieder – nur einmal", spalten: ["kehrt immer wieder", "geschieht nur einmal"], items: [["Tag und Nacht", 0], ["Jahreszeiten", 0], ["Wochentage", 0], ["Vollmond", 0], ["Ebbe und Flut", 0], ["eine Kerze brennt ab", 1], ["ein Mensch wird älter", 1], ["mein erster Schultag", 1], ["mein erster Zahn fällt aus", 1], ["meine Geburt", 1]] },
  eigen: { name: "Eigene Gruppen", spalten: [], items: [] },
};
function gruppeVon(d) {
  if (d.vorlage === "eigen") {
    const sp = String(d.eigenSpalten || "").split(",").map(s => s.trim()).filter(Boolean);
    const items = zeilenVon(d.eigenItems).map(z => { const m = z.split("="); return [m[0].trim(), Math.max(0, (parseInt(m[1], 10) || 1) - 1)]; }).filter(it => it[0] && it[1] < sp.length);
    return { spalten: sp.length ? sp : ["Gruppe 1", "Gruppe 2"], items };
  }
  return GRUPPEN[d.vorlage] || GRUPPEN.schwimmt;
}
baustein("gruppen", {
  name: "In Gruppen sortieren", kat: "sache", such: "sortieren gruppen zuordnen schwimmt sinkt magnet zeit wiederkehrend einmalig müll trennen stoffe lebendig kategorien",
  ic: "M3 5h7v7H3zM14 5h7v7h-7zM3 14h7v6H3zM14 14h7v6h-7z",
  neu: () => ({ anw: "Sortiere in die richtigen Gruppen.", vorlage: "schwimmt", modus: "karten", n: 8, items: [], eigenSpalten: "", eigenItems: "" }),
  f: [{ t: "wahl", k: "vorlage", l: "Thema", o: Object.entries(GRUPPEN).map(([k, v]) => [k, v.name]), gen: true },
    { t: "lang", k: "eigenSpalten", l: "Gruppen (mit Komma)", zeilen: 1, wenn: d => d.vorlage === "eigen", gen: true },
    { t: "lang", k: "eigenItems", l: "Begriffe (Begriff = Nummer der Gruppe)", zeilen: 6, wenn: d => d.vorlage === "eigen", gen: true },
    { t: "wahl", k: "modus", l: "Aufbau", o: [["karten", "Begriffe aufschreiben"], ["tabelle", "Ankreuzen"]] },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true }, { t: "wuerfel" }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus !== "tabelle" }],
  gen(d) {
    anwJe(d, GR_ANW, d.modus || "karten");
    const G0 = gruppeVon(d), k = G0.spalten.length, pool = mischen(G0.items), n = Math.max(2, Math.min(d.n || 8, pool.length || 2));
    const a = []; for (let i = 0; i < k; i++) { const e = pool.find(it => it[1] === i && !a.includes(it)); if (e) a.push(e); }
    for (const it of pool) { if (a.length >= n) break; if (!a.includes(it)) a.push(it); }
    d.items = mischen(a.slice(0, n));
  },
  render(d, c) {
    kurzLin(d);
    if (!d.items?.length && gruppeVon(d).items.length) this.gen(d);
    const G0 = gruppeVon(d), items = (d.items || []).filter(it => it[1] < G0.spalten.length), art = kurzArt(d, c), o = { fam: c.fam, size: c.size };
    let y = 0, svg = ""; const br = [];
    if (d.modus === "tabelle") {
      const k = G0.spalten.length, tw = Math.min(c.w * .4, Math.max(30, ...items.map(it => txtBreite(it[0], o) + 4))), cw = (c.w - tw) / k, zh = K(c) * 1.2 + 3.5, hz = Math.max(...G0.spalten.map(s => umbrechen(s, cw - 2, { ...o, size: c.size * .8, b: true }).length));
      const kh = hz * K(c) * 1.0 + 3.5;
      G0.spalten.forEach((s, i) => { svg += S.rect(tw + i * cw, 0, cw, kh, { fill: "#eef1f4", d: .3 }); umbrechen(s, cw - 2, { ...o, size: c.size * .8, b: true }).forEach((z, j) => svg += txt(tw + i * cw + cw / 2, 3.2 + K(c) * .45 + j * K(c) * 1.0, z, { ...o, size: c.size * .8, b: true, anchor: "mitte", farbe: FARBEN[i % FARBEN.length] })); });
      y = kh;
      items.forEach(([w, sp]) => {
        svg += S.rect(0, y, tw, zh, { d: .3 }) + txt(2, y + zh * .66, w, o);
        for (let i = 0; i < k; i++) { svg += S.rect(tw + i * cw, y, cw, zh, { d: .3 }); if (c.loes && sp === i) { const mx = tw + i * cw + cw / 2, my = y + zh / 2; svg += `<path d="M${r2(mx - 1.6)} ${r2(my - 1.6)}l3.2 3.2m0 -3.2l-3.2 3.2" fill="none" stroke="${L}" stroke-width=".55" stroke-linecap="round"/>`; } }
        y += zh;
      });
      return { h: y, svg, br: [] };
    }
    // Begriffskarten oben
    const chips = items.map(it => it[0]), ch = K(c) * 1.2 + 3.5; let x = 0;
    chips.forEach(t => { const w = txtBreite(t, o) + 6; if (x + w > c.w && x > 0) { x = 0; y += ch + 2.5; } svg += S.rect(x, y, w, ch, { fill: "#fff", d: .35, rx: 1.8, strich: "1.2 .8" }) + txt(x + 3, y + ch * .68, t, o); x += w + 2.5; });
    y += ch + 5;
    const s = spalten(y, c, G0.spalten, items, d, art); svg += s.svg; y += s.h;
    return { h: y, svg, br: [] };
  },
});

/* =====================================================================
   Kreislauf
   ===================================================================== */
const KREIS = {
  wasser: { name: "Wasserkreislauf", st: ["Wasser verdunstet", "Wolken entstehen", "Es regnet oder schneit", "Wasser versickert im Boden", "Wasser fließt in Bäche und Meere"] },
  pflanze: { name: "Leben einer Pflanze", st: ["Samen", "Keimling", "junge Pflanze", "blühende Pflanze", "Frucht mit Samen"] },
  schmetterling: { name: "Schmetterling", st: ["Ei", "Raupe", "Puppe", "Schmetterling"] },
  marienkaefer: { name: "Marienkäfer", st: ["Eier", "Larve", "Puppe", "Käfer"] },
  /* Vom Laich zum Frosch: Kaulquappe mit Kiemen und Schwanz, es wachsen zuerst die Hinterbeine, dann die Vorderbeine,
     der Jungfrosch geht an Land (Gewässerfibel S. 89; Gretler, Tiere und Pflanzen am Wasser S. 120–129) */
  frosch: { name: "Vom Laich zum Frosch", st: ["Laich", "Kaulquappe", "Kaulquappe mit Hinterbeinen", "Kaulquappe mit Hinter- und Vorderbeinen", "Jungfrosch", "Frosch"] },
  jahr: { name: "Jahreszeiten", st: ["Frühling", "Sommer", "Herbst", "Winter"] },
  eigen: { name: "Eigener Kreislauf", st: [] },
  leer: { name: "Leerer Kreislauf", st: [] },
};
/* leerer Kreislauf: Anzahl der Kästen frei wählbar; die Kästen werden so breit wie für ein langes Wort gemessen, bleiben aber leer */
const LEER_MASS = "Schmetterling";
const leerAnzahl = d => Math.max(3, Math.min(8, +d.anzahl || 4));
const stationen = d => d.vorlage === "leer" ? Array(leerAnzahl(d)).fill(LEER_MASS) : d.vorlage === "eigen" ? String(d.eigenSt || "").split(",").map(s => s.trim()).filter(Boolean) : (KREIS[d.vorlage] || KREIS.wasser).st;
const PFEIL = "#8f9ba7";
/* Farbfamilien: eine Grundfarbe (Farbton h, Sättigung s), die Kästen werden gleichmäßig in der Helligkeit abgestuft –
   Füllung von sehr hell nach mittelhell, Rand jeweils deutlich dunkler als die eigene Füllung, damit jede Stufe gleich weit springt. */
const FAMILIEN = {
  salbei: { name: "Grün", h: 135, s: 26, pfeil: "#8aa290", titel: "#6f8a76" },
  blau: { name: "Blau", h: 210, s: 42, pfeil: "#8b9db0", titel: "#6b8096" },
  rose: { name: "Rot (Altrosa)", h: 350, s: 40, pfeil: "#b0979d", titel: "#937a81" },
  gelb: { name: "Gelb", h: 42, s: 62, pfeil: "#ad9e78", titel: "#8f8058" },
};
const hexMix = (a, b, t) => "#" + [0, 2, 4].map(k => Math.round(parseInt(a.slice(1 + k, 3 + k), 16) * (1 - t) + parseInt(b.slice(1 + k, 3 + k), 16) * t).toString(16).padStart(2, "0")).join("");
const hsl = (h, s2, l) => { s2 /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s2 * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return "#" + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join(""); };
function farbVerlauf(fam, n) {
  const F = FAMILIEN[fam];
  if (!F) return { rand: Array(n).fill("#5b6670"), fuell: Array(n).fill("#fff"), pfeil: "#8a939d", titel: G };
  /* gleich große Helligkeitsschritte: Füllung 95 % → 80 %, Rand 30 Punkte dunkler, Sättigung steigt leicht mit */
  const t = i => n > 1 ? i / (n - 1) : .5;
  const fuell = [...Array(n).keys()].map(i => hsl(F.h, F.s * (.75 + .35 * t(i)), 95 - 15 * t(i)));
  const rand = [...Array(n).keys()].map(i => hsl(F.h, F.s * (.85 + .3 * t(i)), 66 - 16 * t(i)));
  return { rand, fuell, pfeil: F.pfeil, titel: F.titel };
}
Object.assign(AB, { farbVerlauf, FARBFAMILIEN: FAMILIEN });
/* gerader Pfeil von Kasten a nach Kasten b (Mittelpunkte, halbe Maße), an den Kastenrändern gekürzt */
function kastenPfeil(a, b, hw, hh, m = 2, farbe = PFEIL, hw2 = hw, hh2 = hh) {   // hw2/hh2: Halbmaße des Zielkastens, wenn er anders groß ist
  const dx = b[0] - a[0], dy = b[1] - a[1], aus = (w, h) => Math.min(Math.abs(dx) > 1e-6 ? (w + m) / Math.abs(dx) : 1e9, Math.abs(dy) > 1e-6 ? (h + m) / Math.abs(dy) : 1e9);
  const t1 = aus(hw, hh), t2 = 1 - aus(hw2, hh2); if (t2 - t1 < .02) return "";
  const p1 = [a[0] + dx * t1, a[1] + dy * t1], p2 = [a[0] + dx * t2, a[1] + dy * t2], ang = Math.atan2(dy, dx), s2 = 2;
  return S.linie(p1[0], p1[1], p2[0], p2[1], { farbe, d: .5 }) + S.pfad(`M${r2(p2[0] - s2 * Math.cos(ang - .5))} ${r2(p2[1] - s2 * Math.sin(ang - .5))}L${r2(p2[0])} ${r2(p2[1])}L${r2(p2[0] - s2 * Math.cos(ang + .5))} ${r2(p2[1] - s2 * Math.sin(ang + .5))}`, { farbe, d: .5 });
}
/* Kreis (Ellipse) für n Kästen bw × bh, Start oben, im Uhrzeigersinn.
   Gesucht werden die kleinsten Radien, bei denen sich keine Kästen berühren und zwischen Nachbarn ein sichtbarer Bogenpfeil bleibt.
   Schnell: Ergebnisse werden zwischengespeichert (Farbwechsel, Neuzeichnen rechnen nichts neu), der Radius wird grob gesucht und
   dann fein zurückverfolgt, und die Suche endet, sobald keine günstigere Ellipse mehr möglich ist – das Ergebnis bleibt dasselbe. */
const KREIS_CACHE = new Map();
function kreisPlan(n, ws, hs, wMax, titel = null) {
  const key = n + "|" + ws.map(x => x.toFixed(3)).join(",") + "|" + hs.map(x => x.toFixed(3)).join(",") + "|" + wMax.toFixed(3) + (titel ? "|" + titel.opt.map(o => o[0].toFixed(2) + "x" + o[1].toFixed(2)).join(",") : "");
  if (KREIS_CACHE.has(key)) return KREIS_CACHE.get(key);
  const r = kreisPlanRechnen(n, ws, hs, wMax, titel);
  if (KREIS_CACHE.size > 400) KREIS_CACHE.delete(KREIS_CACHE.keys().next().value);
  KREIS_CACHE.set(key, r);
  return r;
}
/* passt ein Titelfeld tw × th mittig in die Ellipse, ohne einen Kasten zu berühren? (Mittelpunkt 0/0, Abstand 4 bzw. 2 mm) */
const titelFrei = (P, ws, hs, tw, th, cx = 0, cy = 0) => P.every((p, i) => Math.abs(p[0] - cx) - ws[i] / 2 >= tw / 2 + 4 || Math.abs(p[1] - cy) - hs[i] / 2 >= th / 2 + 2);
function kreisPlanRechnen(n, ws, hs, wMax, titel) {
  const bw = Math.max(...ws);
  const bh = Math.max(...hs);
  const gx = 5, gy = 3.5, pfeilMin = 5.5;
  const pos = (R, ry) => [...Array(n).keys()].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [R * Math.cos(a), ry * Math.sin(a), a]; });
  const aus = (q, p, i, m = 1.4) => Math.abs(q[0] - p[0]) > ws[i] / 2 + m || Math.abs(q[1] - p[1]) > hs[i] / 2 + m;
  const bogen = (R, ry, P, i) => {
    const j = (i + 1) % n, a1 = P[i][2], a2 = a1 + 2 * Math.PI / n, pi = P[i], pj = P[j];
    const xi = ws[i] / 2 + 1.4, yi = hs[i] / 2 + 1.4, xj = ws[j] / 2 + 1.4, yj = hs[j] / 2 + 1.4;
    let t1 = null, t2 = null;
    for (let k = 0; k <= 120; k++) {
      const t = a1 + (a2 - a1) * k / 120, qx = R * Math.cos(t), qy = ry * Math.sin(t);
      if ((Math.abs(qx - pi[0]) > xi || Math.abs(qy - pi[1]) > yi) && (Math.abs(qx - pj[0]) > xj || Math.abs(qy - pj[1]) > yj)) { if (t1 == null) t1 = t; t2 = t; }
    }
    if (t1 == null) return null;
    const pt = t => [R * Math.cos(t), ry * Math.sin(t)];
    let L = 0; for (let k = 0; k < 12; k++) { const p = pt(t1 + (t2 - t1) * k / 12), q = pt(t1 + (t2 - t1) * (k + 1) / 12); L += Math.hypot(q[0] - p[0], q[1] - p[1]); }
    return { t1, t2, L };
  };
  /* 0 = passt, 1 = zu eng, 2 = zu breit */
  const pruefe = (R, ry) => {
    const P = pos(R, ry);
    if (P.some((p, i) => Math.abs(p[0]) + ws[i] / 2 > wMax / 2 + .01)) return { z: 2 };
    if (P.some((p, i) => P.some((q, j) => j > i && Math.abs(p[0] - q[0]) < (ws[i] + ws[j]) / 2 + gx && Math.abs(p[1] - q[1]) < (hs[i] + hs[j]) / 2 + gy))) return { z: 1 };
    /* Titel in der Mitte gewünscht: Innenraum muss für eine Zeile (bzw. zwei Zeilen) reichen */
    if (titel && !titel.opt.some(([tw, th]) => titelFrei(P, ws, hs, tw, th))) return { z: 1 };
    const B = []; for (let i = 0; i < n; i++) { const b = bogen(R, ry, P, i); if (!b || b.L < pfeilMin) return { z: 1 }; B.push(b); }
    return { z: 0, P, B };
  };
  const R0 = bw * .3, schritt = 8; /* grob in 4er-Schritten suchen, dann in halben Schritten zurück zum kleinsten passenden Radius */
  let best = null;
  for (let ry = 4; ry <= bh * 8 + 40; ry += .5) {
    /* untere Schranke: die Höhe ist mindestens 1,5 · ry – danach kann nichts Günstigeres mehr kommen */
    if (best && ry * 1.5 + bw * .35 > best.kosten) break;
    let treffer = null;
    for (let k = 0; ; k += schritt) {
      const g = pruefe(R0 + k * .5, ry);
      if (g.z === 1) continue;
      for (let k2 = Math.max(0, k - schritt + 1); k2 <= k; k2++) {
        const R = R0 + k2 * .5, f = k2 === k ? g : pruefe(R, ry);
        if (f.z === 2) break;
        if (f.z === 0) { treffer = { R, ...f }; break; }
      }
      break;
    }
    if (!treffer) continue;
    const { R, P, B } = treffer;
    const h = Math.max(...P.map((p, i) => p[1] + hs[i] / 2)) - Math.min(...P.map((p, i) => p[1] - hs[i] / 2)), w = Math.max(...P.map((p, i) => p[0] + ws[i] / 2)) - Math.min(...P.map((p, i) => p[0] - ws[i] / 2));
    const kosten = h + w * .35 + (w > h * 2.4 ? (w - h * 2.4) : 0);
    if (!best || kosten < best.kosten) best = { R, ry, P, B, h, w, kosten };
  }
  return best;
}
baustein("kreislauf", {
  name: "Kreislauf", kat: "sache", such: "kreislauf wasserkreislauf entwicklung metamorphose lebenszyklus jahreszeiten pflanze frosch laich kaulquappe schmetterling reihenfolge",
  ic: "M20 12a8 8 0 1 1-2.5-5.8M20 4v4h-4",
  neu: () => ({ anw: "Schreibe die Stationen in die Kästchen.", vorlage: "schmetterling", modus: "beschriften", wortspeicher: true, mitte: true, farbig: true, farbe: "salbei", mix: [], lin: "4" }),
  f: [{ t: "wahl", k: "vorlage", l: "Kreislauf", o: Object.entries(KREIS).map(([k, v]) => [k, v.name]), gen: true },
    { t: "text", k: "eigenSt", l: "Stationen (mit Komma, 3–8)", wenn: d => d.vorlage === "eigen", gen: true },
    { t: "wahl", k: "anzahl", l: "Anzahl Kästen", o: ["3", "4", "5", "6", "7", "8"].map(x => [x, x]), wenn: d => d.vorlage === "leer", gen: true },
    { t: "wahl", k: "modus", l: "Aufbau", o: [["beschriften", "Kästchen beschriften"], ["nummern", "Reihenfolge nummerieren"]], wenn: d => d.vorlage !== "leer" },
    { t: "an", k: "mitte", l: "Titel in der Mitte" },
    { t: "text", k: "titelText", l: "Titel", platzhalter: d => KREIS[d.vorlage] && !["leer", "eigen"].includes(d.vorlage) ? KREIS[d.vorlage].name : "", wenn: d => d.mitte !== false },
    { t: "an", k: "wortspeicher", l: "Wortspeicher", wenn: d => d.modus !== "nummern" || d.vorlage === "leer" },
    { t: "text", k: "wsWoerter", hilfe: true, l: "Wörter", platzhalter: d => d.vorlage === "leer" ? "Wörter mit Komma trennen" : stationen(d).join(", "), wenn: d => (d.modus !== "nummern" || d.vorlage === "leer") && d.wortspeicher !== false },
    { t: "an", k: "farbig", l: "Farbig", standard: true }, { t: "wahl", k: "farbe", l: "Farben", o: Object.entries(FAMILIEN).map(([k, v]) => [k, v.name]), wenn: d => d.farbig !== false },
    { t: "wuerfel", l: "Anordnung mischen", wenn: d => d.modus === "nummern" && d.vorlage !== "leer" }, { t: "lin", k: "lin", l: "Schreiblinien", wenn: d => d.modus !== "nummern" }],
  gen(d) { if (d.vorlage === "leer") { d.modus = "beschriften"; d.anzahl ||= "4"; } anwJe(d, KL_ANW, d.modus || "beschriften"); const n = stationen(d).length; d.mix = mischen([...Array(n).keys()]); if (n > 2 && d.mix.every((v, i) => v === i)) d.mix.push(d.mix.shift()); },
  render(d, c) {
    kurzLin(d);
    const st = stationen(d).slice(0, 8), n = st.length, o = { fam: c.fam, size: c.size };
    if (n < 3) return { h: 20, svg: txt(0, 8, "Mindestens drei Stationen eintragen.", { ...o, farbe: G }), br: [] };
    const leer = d.vorlage === "leer", nummern = !leer && d.modus === "nummern", pos = nummern ? (d.mix && d.mix.length === n ? d.mix : [...Array(n).keys()]) : [...Array(n).keys()];
    const art = kurzArt(d, c), probe = kurzFeld(art, 40, 1, c, { probe: true }), sz = probe.size, pad = 1.6, nrW = 7;
    const oz = { ...o, size: c.size * .9 };
    const extra = 2 * pad + (nummern ? nrW + 1 : (probe.x0 || 0) + 2.5);
    /* Layouts durchprobieren (Kreis, Schleife in zwei Reihen, zwei Spalten), jeweils mit normaler oder etwas kleinerer Schrift.
       Bedingungen: höchstens zwei Zeilen je Kasten, normale Wörter nie getrennt. Gewinner: niedrigste, ruhigste Anordnung. */
    const ofS = s => nummern ? { ...oz, size: oz.size * s } : { fam: c.fam, size: sz * s };
    const innenW = bw => bw - extra;
    const zeilenBei = (bw, s) => st.map(t => teileFuer(t, innenW(bw), ofS(s).size, c.fam));
    const hoeheBei = (zr, s = 1) => nummern ? zr * K(c) * .9 * s * 1.25 + 2 * pad + 1 : kurzFeld(art, 30, zr, c, { probe: true }).h + 2 * pad;
    const breiteVon = (z, s) => Math.max(...z.map(x => txtBreite(x, ofS(s)))) + extra;
    const amOrt = (arr, i) => arr[nummern ? pos[i] : i];
    /* Titel in der Mitte: Platz dafür wird bei der Kreisform eingeplant (eine Zeile oder zwei Zeilen) */
    const eigT = String(d.titelText ?? d.leerTitel ?? "").trim();
    const mTitel = d.mitte === false ? "" : eigT || (!leer && d.vorlage !== "eigen" && KREIS[d.vorlage] ? KREIS[d.vorlage].name : "");
    const ot = { fam: c.fam, size: c.size * .85, b: true }, tLh = K(c) * 1.05;
    let titelMass = null;
    if (mTitel) {
      const w1 = txtBreite(mTitel, ot), passt2 = w => { const z = teileFuer(mTitel, w, ot.size, c.fam); return z.length <= 2 && z.every(t => txtBreite(t, ot) <= w); };
      let lo = Math.max(...mTitel.split(/\s+/).map(w => txtBreite(w, ot))), hi = w1;
      for (let k = 0; k < 12 && hi - lo > .5; k++) { const m = (lo + hi) / 2; if (passt2(m)) hi = m; else lo = m; }
      /* Möglichkeiten: eine Zeile, zwei Zeilen (je Breite × Höhe, Zeilen) */
      const z2 = teileFuer(mTitel, hi + .5, ot.size, c.fam);
      titelMass = { opt: [[w1 + .5, tLh, [mTitel]], ...(z2.length === 2 ? [[Math.max(...z2.map(t => txtBreite(t, ot))) + .5, 2 * tLh, z2]] : [])] };
    }
    const kandidaten = [];
    for (const s of [1, .9, .8, .72]) {
      const wortMax = Math.max(...st.flatMap(t => t.split(/\s+/)).map(w => txtBreite(w, ofS(s)))), zeileMax = Math.max(...st.map(t => txtBreite(t, ofS(s))));
      const bwMin = Math.max(wortMax + extra, 28), strafe = (1 - s) * 140;
      if (bwMin > c.w * .9) continue;
      /* a) Kreis: Kasten nur so breit wie nötig, Obergrenze für die Zeilenlänge durchprobieren */
      const bwMax = Math.max(bwMin, Math.min(zeileMax + extra, c.w * .5));
      for (let k = 0; k <= 6; k++) {
        const cap = bwMax - (bwMax - bwMin) * k / 6, tl = zeilenBei(cap, s), zr = Math.max(...tl.map(x => x.length));
        if (zr > 2) continue;
        const bws = tl.map(z => Math.min(cap, Math.max(bwMin, breiteVon(z, s)))), hs = tl.map(z => hoeheBei(z.length, s));
        const kp = kreisPlan(n, pos.map((_, i) => amOrt(bws, i)), pos.map((_, i) => amOrt(hs, i)), c.w, titelMass) || (titelMass && kreisPlan(n, pos.map((_, i) => amOrt(bws, i)), pos.map((_, i) => amOrt(hs, i)), c.w));
        if (kp) kandidaten.push({ typ: "kreis", s, tl, kp, BW: pos.map((_, i) => amOrt(bws, i)), wert: kp.kosten + zr * 6 + strafe });
      }
      /* b) Schleife: oben nach rechts, unten zurück nach links */
      if (n >= 4) {
        const t = Math.ceil(n / 2), b = n - t, gx = 7, gy = 8, bw = Math.min((c.w - (t - 1) * gx) / t, Math.max(bwMin, zeileMax + extra));
        if (bw >= bwMin) {
          const tl = zeilenBei(bw, s), zr = Math.max(...tl.map(x => x.length));
          if (zr <= 2) {
            const bws = tl.map(z => Math.min(bw, Math.max(bwMin, breiteVon(z, s)))), BWo = pos.map((_, i) => amOrt(bws, i)), hI = i => hoeheBei(amOrt(tl, i).length, s);
            const h0 = Math.max(...[...Array(t).keys()].map(hI)), h1 = Math.max(...[...Array(b).keys()].map(j => hI(t + j)));
            const breite = t * bw + (t - 1) * gx, x0 = (c.w - breite) / 2, xc = k2 => x0 + bw / 2 + k2 * (bw + gx);
            const P = [...[...Array(t).keys()].map(k2 => [xc(k2), h0 / 2]), ...[...Array(b).keys()].map(j => [xc(b - 1 - j + (b < t ? .5 : 0)), h0 + gy + h1 / 2])];
            kandidaten.push({ typ: "schleife", s, tl, P, BW: BWo, h: h0 + gy + h1, wert: h0 + gy + h1 + breite * .35 + zr * 6 + strafe + 4 });
          }
        }
      }
      /* c) Rundweg in zwei Spalten (für schmale Breite): oben links Start, rechts hinunter, links wieder hinauf; gleich breite Kästen, Reihen gleich hoch */
      if (n >= 5) {
        const r = Math.ceil(n / 2), gx = 9, gy = 6, bw = Math.min((c.w - gx) / 2, Math.max(bwMin, zeileMax + extra));
        if (bw >= bwMin) {
          const tl = zeilenBei(bw, s), zr = Math.max(...tl.map(x => x.length));
          if (zr <= 3) {
            const reihe = i => i === 0 ? 0 : i <= r ? i - 1 : n - i, spalte = i => i >= 1 && i <= r ? 1 : 0;
            const hI2 = i => hoeheBei(amOrt(tl, i).length, s), rh = [...Array(r).keys()].map(k2 => Math.max(...[...Array(n).keys()].filter(i => reihe(i) === k2).map(hI2)));
            const yR = k2 => rh.slice(0, k2).reduce((a2, x) => a2 + x + gy, 0) + rh[k2] / 2, h = rh.reduce((a2, x) => a2 + x, 0) + gy * (r - 1);
            const x0 = (c.w - 2 * bw - gx) / 2;
            kandidaten.push({ typ: "spalten", s, tl, P: [...Array(n).keys()].map(i => [x0 + bw / 2 + spalte(i) * (bw + gx), yR(reihe(i))]), BW: pos.map(() => bw), h, wert: h + (2 * bw + gx) * .35 + zr * 6 + strafe + 6 });
          }
        }
      }
      if (false) {
        const tS = Math.ceil(n / 2), gy = 6, bw = (c.w - 12) / 2;
        if (bw >= bwMin) {
          const tl = zeilenBei(bw, s), zr = Math.max(...tl.map(x => x.length));
          if (zr <= 2) {
            const r = tS, b = n - 1 - r, reihe = [0, ...[...Array(r).keys()]];
            for (let j = 0; j < b; j++) reihe.push(b === r - 1 ? r - 1 - j : Math.round(r - 1 - j * (r - 2) / Math.max(1, b - 1)));
            const hI = i => hoeheBei(amOrt(tl, i).length, s), rh = [...Array(r).keys()].map(k2 => Math.max(...reihe.map((q, i) => q === k2 ? hI(i) : 0)));
            const yR = k2 => rh.slice(0, k2).reduce((a2, x) => a2 + x + gy, 0) + rh[k2] / 2, h = rh.reduce((a2, x) => a2 + x, 0) + gy * (r - 1);
            kandidaten.push({ typ: "spalten", s, tl, P: reihe.map((k2, i) => [i === 0 || i > r ? bw / 2 : c.w - bw / 2, yR(k2)]), BW: pos.map(() => bw), h, wert: h + c.w * .35 + zr * 6 + strafe + 10 });
          }
        }
      }
    }
    kandidaten.sort((a, b) => a.wert - b.wert);
    /* der Kreis ist die schönste Form: er gewinnt, solange er nicht deutlich höher ist als die beste andere Anordnung */
    { const kr = kandidaten.find(k => k.typ === "kreis"), an = kandidaten.find(k => k.typ !== "kreis");
      if (kr && an && kandidaten[0] !== kr && kr.kp.h <= Math.max(an.h * 1.3, c.w * .55)) kandidaten.unshift(kr); }
    let L0 = kandidaten[0];
    if (!L0) { // nichts passt ohne Trennung: zwei Spalten mit kleiner Schrift, wie es geht
      const s = .8, bw = (c.w - 12) / 2, tl = zeilenBei(bw, s), r = Math.ceil(n / 2), gy = 6, hI = i => hoeheBei(amOrt(tl, i).length, s);
      const P = []; let yl = 0, yr = 0; const hm = Math.max(...pos.map((_, i) => hI(i)));
      for (let i = 0; i < n; i++) { const rechts = i >= 1 && i <= r; P.push([rechts ? c.w - bw / 2 : bw / 2, 0]); }
      for (let k2 = 0; k2 < n; k2++) P[k2][1] = k2 === 0 ? hm / 2 : k2 <= r ? hm / 2 + (k2 - 1) * (hm + gy) : hm / 2 + (n - k2) * (hm + gy);
      void yl; void yr;
      L0 = { typ: "spalten", s, tl, P, BW: pos.map(() => bw) };
    }
    const s0 = L0.s, tl = L0.tl, BW = L0.BW, P0 = L0.P || null, szS = sz * s0, ozS = { ...oz, size: oz.size * s0 };
    const hI = i => hoeheBei(amOrt(tl, i).length, s0);
    /* Farben: ruhiger Verlauf einer Farbfamilie (Rand kräftiger als die Füllung) oder schwarz/grau */
    const FV = farbVerlauf(d.farbig === false ? null : d.farbe || "salbei", n), pfeilF = FV.pfeil;
    /* Nummerieren: Die Stationen liegen gemischt. Pfeile oder ein Farbverlauf würden eine falsche Reihenfolge vorgeben. */
    if (nummern) { FV.fuell = FV.fuell.map(() => FV.fuell[0]); FV.rand = FV.rand.map(() => FV.rand[0]); }
    let svg = "", P;
    if (L0.typ === "kreis") {
      const kp = L0.kp, cx = c.w / 2, cy = 0;
      P = kp.P.map(p => [cx + p[0], cy + p[1]]);
      const aus = (q, i, m = 1.6) => Math.abs(q[0] - P[i][0]) > BW[i] / 2 + m || Math.abs(q[1] - P[i][1]) > hI(i) / 2 + m;
      if (!nummern) kp.B.forEach((b0, i) => {
        const j = (i + 1) % n, pt = t => [cx + kp.R * Math.cos(t), cy + kp.ry * Math.sin(t)], a1 = kp.P[i][2], a2 = a1 + 2 * Math.PI / n;
        let t1 = null, t2 = null; for (let k = 0; k <= 160; k++) { const t = a1 + (a2 - a1) * k / 160, q = pt(t); if (aus(q, i) && aus(q, j)) { if (t1 == null) t1 = t; t2 = t; } }
        if (t1 == null) return;
        const p1 = pt(t1), p2 = pt(t2), ang = Math.atan2(kp.ry * Math.cos(t2), -kp.R * Math.sin(t2)), s2 = 2;
        svg += S.pfad(`M${r2(p1[0])} ${r2(p1[1])}A${r2(kp.R)} ${r2(kp.ry)} 0 0 1 ${r2(p2[0])} ${r2(p2[1])}`, { farbe: pfeilF, d: .5 });
        svg += S.pfad(`M${r2(p2[0] + s2 * Math.cos(ang + 2.6))} ${r2(p2[1] + s2 * Math.sin(ang + 2.6))}L${r2(p2[0])} ${r2(p2[1])}L${r2(p2[0] + s2 * Math.cos(ang - 2.6))} ${r2(p2[1] + s2 * Math.sin(ang - 2.6))}`, { farbe: pfeilF, d: .5 });
      });
      /* Titel in der Mitte (Platz ist bei der Kreisform eingeplant; sonst nur, wenn er frei Platz hat) */
      if (titelMass) {
        const op = titelMass.opt.find(([tw, th]) => titelFrei(P, BW, P.map((_, i) => hI(i)), tw, th, cx, cy)), ot2 = { ...ot, farbe: FV.titel };
        if (op) op[2].forEach((t, j) => { svg += txt(cx, cy + (j - (op[2].length - 1) / 2) * tLh + K(c) * .3, t, { ...ot2, anchor: "mitte" }); });
      }
    } else {
      P = P0;
      if (!nummern) for (let i = 0; i < n; i++) { const j = (i + 1) % n; svg += kastenPfeil(P[i], P[j], BW[i] / 2, hI(i) / 2, 1.4, pfeilF, BW[j] / 2, hI(j) / 2); }
    }
    /* Kästen: abgerundet, Rand etwas kräftiger als die Füllung, darin eine (bzw. zwei) Schreibzeilen */
    for (let i = 0; i < n; i++) {
      const zi = amOrt(tl, i).length, bhi = hI(i), bwi = BW[i], [px, py] = P[i], x = px - bwi / 2, y = py - bhi / 2;
      svg += `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(bwi)}" height="${r2(bhi)}" rx="2.2" fill="${FV.fuell[i]}" stroke="${FV.rand[i]}" stroke-width=".5"/>`;
      if (nummern) {
        const wer = pos[i], z = tl[wer], lh = K(c) * .9 * s0 * 1.25;
        z.forEach((t, j) => svg += txt(x + pad, py - (z.length - 1) * lh / 2 + j * lh + K(c) * .9 * s0 * .33, t, ozS));
        const nx = x + bwi - pad - nrW / 2 + .5;
        svg += S.kreis(nx, py, 2.8, { farbe: FARBE.tinte, d: .35, fill: "#fff" });
        if (c.loes) svg += txt(nx, py + K(c) * .28, String(wer + 1), { ...o, size: c.size * .8, farbe: L, anchor: "mitte", b: true });
      } else {
        const Lz = kurzFeld(art, bwi - 2 * pad, zi, c, { ohneRahmen: true });
        svg += g(x + pad, y + pad, Lz.svg);
        if (c.loes && !leer) tl[i].forEach((tt, j) => { svg += txt(x + pad + (Lz.x0 || 0) + 1, y + pad + Lz.grund[j], tt, { fam: c.fam, size: szS, farbe: L }); });
      }
    }
    /* tatsächliche Ober- und Unterkante: oben und unten keinen Leerraum lassen */
    const oben = Math.min(...P.map((p, i) => p[1] - hI(i) / 2)), unten = Math.max(...P.map((p, i) => p[1] + hI(i) / 2));
    svg = g(0, -oben, svg); const hoehe = unten - oben;
    let h = hoehe + 3;
    const wsEig = String(d.wsWoerter || "").split(",").map(x => x.trim()).filter(Boolean);
    const wsListe = wsEig.length ? wsEig : leer ? [] : stabil(st);
    if (!nummern && d.wortspeicher !== false && wsListe.length) {
      /* Wortspeicher in der Farbfamilie des Kreislaufs (aus: grau) */
      const wf = d.farbig === false ? { fuell: "#f4f5f6", rand: "#9aa3ab" } : { fuell: hexMix(FV.rand[0], "#ffffff", .9), rand: FV.rand[Math.floor((n - 1) / 2)] };
      const ws = wsBox(h, wsListe, c, undefined, wf); svg += ws.svg; h += ws.h;
    }
    return { h: h - 3, svg, br: [] };
  },
});

/* =====================================================================
   Vergleich (Venn) – zwei Dinge vergleichen
   ===================================================================== */
const VENN = {
  baeume: { name: "Laubbaum – Nadelbaum", a: "Laubbaum", b: "Nadelbaum", items: [["breite Blätter", 0], ["Eiche, Buche", 0], ["meist kahl im Winter", 0], ["Nadeln", 2], ["Zapfen", 2], ["Fichte, Kiefer", 2], ["Stamm", 1], ["Wurzeln", 1], ["Äste", 1]] },
  haustiere: { name: "Hund – Katze", a: "Hund", b: "Katze", items: [["bellt", 0], ["Rudeltier", 0], ["Krallen nicht einziehbar", 0], ["schnurrt", 2], ["Krallen einziehbar", 2], ["jagt allein", 2], ["Säugetier", 1], ["Fell", 1], ["Haustier", 1], ["vier Beine", 1]] },
  eigen: { name: "Eigener Vergleich", a: "", b: "", items: [] },
};
function vennVon(d) {
  if (d.vorlage === "eigen") return { a: d.a || "A", b: d.b || "B", items: zeilenVon(d.eigenItems).map(z => { const m = z.split("="); return [m[0].trim(), { 1: 0, 2: 2, 3: 1 }[parseInt(m[1], 10)] ?? 1]; }).filter(i => i[0]) };
  return VENN[d.vorlage] || VENN.baeume;
}
baustein("venn", {
  name: "Vergleichen (Venn)", kat: "sache", such: "vergleichen venn gemeinsamkeiten unterschiede kreise gegenüberstellen",
  ic: "M9.5 5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM14.5 5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z",
  neu: () => ({ anw: "Was ist gleich? Was ist verschieden?", vorlage: "baeume", modus: "frei", a: "", b: "", eigenItems: "", wortspeicher: true }),
  f: [{ t: "wahl", k: "vorlage", l: "Vergleich", o: Object.entries(VENN).map(([k, v]) => [k, v.name]) },
    { t: "text", k: "a", l: "Links", wenn: d => d.vorlage === "eigen" }, { t: "text", k: "b", l: "Rechts", wenn: d => d.vorlage === "eigen" },
    { t: "lang", k: "eigenItems", l: "Begriffe (Begriff = 1 links, 2 rechts, 3 beide)", zeilen: 6, wenn: d => d.vorlage === "eigen" },
    { t: "wahl", k: "modus", l: "Aufbau", o: [["frei", "Kreise (frei ausfüllen)"], ["zuordnen", "Kreise (Begriffe zuordnen)"], ["tabelle", "Spalten (Begriffe zuordnen)"]] },
    { t: "an", k: "wortspeicher", l: "Wortspeicher", wenn: d => d.modus !== "frei" }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "tabelle" }],
  render(d, c) {
    kurzLin(d);
    const V = vennVon(d), o = { fam: c.fam, size: c.size }, art = kurzArt(d, c), words = V.items;
    let y = 0, svg = "";
    if (d.modus === "tabelle") {
      const items = words.map(([w, b]) => [w, b === 0 ? 0 : b === 1 ? 1 : 2]);
      const s = spalten(0, c, ["nur " + V.a, "beide", "nur " + V.b], items, d, art, { farben: ["#2d6cdf", "#8b5cf6", "#e5484d"], zeilen: 1 }); svg += s.svg; y += s.h + 4;
    } else {
      const r = Math.min(c.w * .86 / 3.1, 40), dd = r * 1.1, tot = 2 * r + dd, x0 = (c.w - tot) / 2, c1 = x0 + r, c2 = x0 + r + dd, cy = 7 + r;
      svg += txt(c1, 4.5, V.a, { ...o, b: true, anchor: "mitte", farbe: "#2d6cdf" }) + txt(c2, 4.5, V.b, { ...o, b: true, anchor: "mitte", farbe: "#e5484d" });
      svg += `<circle cx="${r2(c1)}" cy="${r2(cy)}" r="${r2(r)}" fill="#2d6cdf" fill-opacity=".08" stroke="#2d6cdf" stroke-width=".5"/><circle cx="${r2(c2)}" cy="${r2(cy)}" r="${r2(r)}" fill="#e5484d" fill-opacity=".08" stroke="#e5484d" stroke-width=".5"/>`;
      if (d.modus === "zuordnen" && c.loes) {
        const reg = [[c1 - r * .5, dd * .68], [(c1 + c2) / 2, 2 * r - dd - 6], [c2 + r * .5, dd * .68]], sz = c.size * .72;
        [0, 1, 2].forEach(b => {
          const lz = []; words.filter(w => w[1] === b).forEach(w => umbrechen(w[0], reg[b][1], { ...o, size: sz }).forEach((z, j, a) => lz.push([z, j === a.length - 1])));
          const lh = sz * .5; lz.forEach((z, j) => svg += txt(reg[b][0], cy - (lz.length - 1) * lh / 2 + j * lh + 1, z[0], { ...o, size: sz, farbe: L, anchor: "mitte" }));
        });
      }
      y = cy + r + 4;
    }
    if (d.modus !== "frei" && d.wortspeicher !== false) { const ws = wsBox(y, stabil(words.map(w => w[0])), c); svg += ws.svg; y += ws.h; }
    return { h: y - 2, svg, br: [] };
  },
});

/* =====================================================================
   Zeitleiste
   ===================================================================== */
const ZEIT = {
  erfindungen: { name: "Erfindungen", von: 1400, bis: 2000, schritt: 100, ev: [[1450, "Buchdruck (Gutenberg)"], [1817, "Laufmaschine (Drais)"], [1876, "Telefon (Bell)"], [1886, "Auto (Benz)"], [1941, "Computer Z3 (Zuse)"]] },
  leben: { name: "Mein Leben (Alter)", von: 0, bis: 10, schritt: 1, ev: [] },
  eigen: { name: "Eigene Ereignisse", von: 0, bis: 0, schritt: 1, ev: [] },
};
function zeitVon(d) {
  if (d.vorlage === "leben") { const a = Math.max(3, Math.min(14, d.alter || 10)); return { alter: true, von: 0, bis: a, schritt: 1, ev: [...Array(a + 1).keys()].map(i => [i, ""]) }; }
  if (d.vorlage === "eigen") {
    const ev = zeilenVon(d.eigenEv).map(z => { const m = z.split("|"); return [parseInt(m[0], 10), (m[1] || "").trim()]; }).filter(e => Number.isFinite(e[0])).sort((a, b) => a[0] - b[0]);
    const vs = ev.map(e => e[0]), von = d.von ?? (vs.length ? Math.floor(Math.min(...vs) / 10) * 10 : 0), bis = d.bis || (vs.length ? Math.ceil(Math.max(...vs) / 10) * 10 : 10);
    return { von, bis: Math.max(bis, von + 1), schritt: Math.max(1, d.schritt || 10), ev };
  }
  return ZEIT[d.vorlage] || ZEIT.erfindungen;
}
baustein("zeitleiste", {
  name: "Zeitleiste", kat: "sache", such: "zeitleiste zeitstrahl geschichte früher heute jahr ereignisse erfindungen lebenslauf alter",
  ic: "M3 12h18M5 9v6M12 9v6M19 9v6M3 12l2-2M21 12l-2-2",
  neu: () => ({ anw: "Trage die Ereignisse in die Zeitleiste ein.", vorlage: "erfindungen", modus: "ereignisse", alter: 10, von: 0, bis: 0, schritt: 10, eigenEv: "", wortspeicher: true }),
  f: [{ t: "wahl", k: "vorlage", l: "Zeitleiste", o: Object.entries(ZEIT).map(([k, v]) => [k, v.name]) },
    { t: "zahl", k: "alter", l: "Bis Alter", min: 3, max: 14, wenn: d => d.vorlage === "leben" },
    { t: "zeilen", k: "eigenEv", l: "Ereignisse", n: 2, neu: "Ereignis", wenn: d => d.vorlage === "eigen", sp: [{ i: 0, art: "zahl", l: "Jahr" }, { i: 1, art: "text", l: "Ereignis", haupt: true }] },
    { t: "zahl", k: "schritt", l: "Schrittweite (Jahre)", min: 1, max: 500, wenn: d => d.vorlage === "eigen" },
    { t: "wahl", k: "modus", l: "Aufbau", o: [["ereignisse", "Ereignisse eintragen"], ["jahre", "Jahre eintragen"]], wenn: d => d.vorlage !== "leben" },
    { t: "an", k: "wortspeicher", l: "Wortspeicher", wenn: d => d.vorlage !== "leben" }, { t: "lin", k: "lin", l: "Lineatur" }],
  render(d, c) {
    kurzLin(d);
    const Z = zeitVon(d), o = { fam: c.fam, size: c.size }, art = kurzArt(d, c), ev = Z.ev, n = ev.length, jahre = d.modus === "jahre" && !Z.alter;
    if (!n) return { h: 18, svg: txt(0, 8, "Ereignisse eintragen (Jahr | Text).", { ...o, farbe: G }), br: [] };
    const sz = AB.lineaturGroesse(art, c.fam, c.size); let svg = "", y = 0;
    const lbl = j => Z.alter ? String(j) : String(j);
    // Inhalt eines Ereigniskastens (Höhe wächst mit dem Text)
    const kasten = (x, yy, w, [j, t], oben) => {
      let s = "", h;
      if (Z.alter) { const Lz = lineatur(art, w - 4, 2); h = Lz.h + 9; s += S.rect(x, yy, w, h, { fill: "#fff", farbe: "#2d6cdf", d: .45, rx: 2 }) + txt(x + 2.5, yy + 4.6, `Mit ${j} ${j === 1 ? "Jahr" : "Jahren"}:`, { ...o, size: c.size * .75, b: true, farbe: "#2d6cdf" }) + g(x + 2, yy + 6, Lz.svg); return { s, h }; }
      if (jahre) { const q = satz(t, { w: w - 5, size: c.size * .85, fam: c.fam, x0: x + 2.5, y0: yy + 2.5 }), Lz = lineatur(art, w - 4, 1); h = q.h + 4 + 3 + Lz.h; s += S.rect(x, yy, w, h, { fill: "#fff", farbe: "#2d6cdf", d: .45, rx: 2 }) + q.svg + g(x + 2, yy + q.h + 5, Lz.svg) + txt(x + 3, yy + q.h + 4.2, "Jahr:", { ...o, size: c.size * .65, farbe: G }); if (c.loes) s += txt(x + 2 + (Lz.x0 || 0) + 10, yy + q.h + 5 + (Lz.grund[0] ?? 0), String(j), { fam: c.fam, size: sz, farbe: L }); return { s, h }; }
      const x0l = lineatur(art, w - 4, 1).x0 || 0, tz = umbrechen(t, w - 6 - x0l, { fam: c.fam, size: sz }), Lz = lineatur(art, w - 4, Math.max(2, tz.length)); h = Lz.h + 9; s += S.rect(x, yy, w, h, { fill: "#fff", farbe: "#2d6cdf", d: .45, rx: 2 }) + txt(x + 2.5, yy + 4.6, String(j), { ...o, size: c.size * .8, b: true, farbe: "#2d6cdf" }) + g(x + 2, yy + 6, Lz.svg);
      if (c.loes) tz.forEach((z, q) => s += txt(x + 2 + (Lz.x0 || 0) + 1, yy + 6 + (Lz.grund[q] ?? 0), z, { fam: c.fam, size: sz, farbe: L }));
      return { s, h };
    };
    if (c.w < 110) { // senkrecht
      const ax = 6; let yy = 0;
      ev.forEach((e, i) => { const k = kasten(ax + 8, yy, c.w - ax - 8, e); svg += k.s + S.kreis(ax, yy + 6, 2, { fill: "#2d6cdf", farbe: "none" }) + S.linie(ax + 2, yy + 6, ax + 8, yy + 6, { farbe: "#2d6cdf", d: .4 }); svg += S.linie(ax, i === 0 ? yy + 6 : yy - 3, ax, i === n - 1 ? yy + 6 : yy + k.h + 3, { farbe: "#2d6cdf", d: .5 }); yy += k.h + 6; });
      y = yy - 6;
    } else { // waagerecht
      const seiten = [ev.filter((_, i) => i % 2 === 0), ev.filter((_, i) => i % 2 === 1)];
      const bw = Math.min(64, Math.max(34, c.w / Math.ceil(n / 2) - 4)); const mx = j => 4 + (j - Z.von) / (Z.bis - Z.von) * (c.w - 8);
      const ks = seiten.map(a => { let px = -1e9; const r = a.map(e => { const xx = Math.max(px + bw + 3, mx(e[0]) - bw / 2); px = xx; return { e, x: xx }; }); let lim = c.w - bw; for (let i = r.length - 1; i >= 0; i--) { r[i].x = Math.min(r[i].x, lim); lim = r[i].x - bw - 3; } return r; });
      const hoehe = ks.map(a => Math.max(0, ...a.map(k => kasten(0, 0, bw, k.e).h)));
      const oben = hoehe[0], achse = oben + 14;
      // Kästen oben/unten
      seiten.forEach((arr, si) => arr.forEach((e, q) => {
        const x = Math.max(0, ks[si][q].x), kk = kasten(x, 0, bw, e), by = si === 0 ? oben - kk.h : achse + 14, k2 = kasten(x, by, bw, e);
        svg += S.linie(mx(e[0]), achse, x + bw / 2, si === 0 ? oben : by, { farbe: "#9aa6b2", d: .35, strich: "1 .8" }) + k2.s;
      }));
      // Achse
      svg += S.linie(0, achse, c.w, achse, { farbe: FARBE.tinte, d: .6 }) + S.pfad(`M${r2(c.w - 2.4)} ${r2(achse - 1.6)}L${r2(c.w)} ${r2(achse)}L${r2(c.w - 2.4)} ${r2(achse + 1.6)}`, { farbe: FARBE.tinte, d: .6 });
      for (let j = Z.von; j <= Z.bis; j += Z.schritt) { const x = mx(j); svg += S.linie(x, achse - 1.6, x, achse + 1.6, { farbe: FARBE.tinte, d: .5 }); const tw = txtBreite(lbl(j), { ...o, size: c.size * .68 }) + 1.6; svg += S.rect(x - tw / 2, achse + 2.4, tw, 4.6, { fill: "#fff", farbe: "none" }) + txt(x, achse + 6, lbl(j), { ...o, size: c.size * .68, anchor: "mitte", farbe: G }); }
      ev.forEach(e => svg += S.kreis(mx(e[0]), achse, 1.3, { fill: "#e5484d", farbe: "none" }));
      y = achse + 14 + hoehe[1] + (hoehe[1] ? 0 : -14);
    }
    if (!Z.alter && d.wortspeicher !== false) { y += 4; const ws = wsBox(y, stabil(jahre ? ev.map(e => String(e[0])) : ev.map(e => e[1])), c); svg += ws.svg; y += ws.h - 3; }
    return { h: y, svg, br: [] };
  },
});

/* =====================================================================
   Beobachtungsbogen
   ===================================================================== */
const WSYM = {
  sonne: (x, y, s, f) => S.kreis(x, y, s * .22, { farbe: f, d: .45 }) + [...Array(8).keys()].map(i => { const a = i * Math.PI / 4; return S.linie(x + Math.cos(a) * s * .32, y + Math.sin(a) * s * .32, x + Math.cos(a) * s * .46, y + Math.sin(a) * s * .46, { farbe: f, d: .45 }); }).join(""),
  wolke: (x, y, s, f) => S.pfad(`M${r2(x - s * .36)} ${r2(y + s * .16)}a${r2(s * .16)} ${r2(s * .16)} 0 0 1 ${r2(s * .04)} ${r2(-s * .3)}a${r2(s * .22)} ${r2(s * .22)} 0 0 1 ${r2(s * .4)} ${r2(-s * .06)}a${r2(s * .17)} ${r2(s * .17)} 0 0 1 ${r2(s * .27)} ${r2(s * .36)}z`, { farbe: f, d: .45 }),
  regen: (x, y, s, f) => WSYM.wolke(x, y - s * .1, s * .9, f) + [-.2, 0, .2].map(k => S.linie(x + k * s - s * .04, y + s * .22, x + k * s - s * .12, y + s * .4, { farbe: "#2d6cdf", d: .5 })).join(""),
  schnee: (x, y, s, f) => [0, 1, 2].map(i => { const a = i * Math.PI / 3 + Math.PI / 2; return S.linie(x + Math.cos(a) * s * .36, y + Math.sin(a) * s * .36, x - Math.cos(a) * s * .36, y - Math.sin(a) * s * .36, { farbe: f, d: .45 }); }).join(""),
  wind: (x, y, s, f) => [-.2, 0, .2].map((k, i) => S.pfad(`M${r2(x - s * .38)} ${r2(y + k * s)}h${r2(s * (.5 - i % 2 * .1))}a${r2(s * .08)} ${r2(s * .08)} 0 1 0 ${r2(-s * .08)} ${r2(-s * .08)}`, { farbe: f, d: .45 })).join(""),
};
const WNAME = { sonne: "sonnig", wolke: "bewölkt", regen: "Regen", schnee: "Schnee", wind: "windig" };
const BEOB = {
  wetter: { name: "Wetter", rows: 7, hoehe: 11 }, pflanze: { name: "Pflanze (Wachstum)", rows: 6, hoehe: 22 }, muell: { name: "Mülltagebuch", rows: 7, hoehe: 16 }, frei: { name: "Eigene Spalten", rows: 7, hoehe: 10 },
};
/* Tonnenfarben wie im Thema Müll (je nach Ort etwas anders); Glas kommt in den Container */
const TONNE = { "Gelbe Tonne": "#f2c230", Papier: "#3f78b5", Glas: "#7fb08a", Biotonne: "#8a5a34", "Restmüll": "#5d656d" };
const tonne = (x, y, h, f) => { const b = h * .7; return S.pfad(`M${r2(x - b * .42)} ${r2(y + h * .24)}L${r2(x - b * .32)} ${r2(y + h)}L${r2(x + b * .32)} ${r2(y + h)}L${r2(x + b * .42)} ${r2(y + h * .24)}Z`, { fill: f, d: .35 }) + S.rect(x - b * .52, y + h * .08, b * 1.04, h * .16, { fill: f, d: .35, rx: .5 }) + S.rect(x - b * .16, y - h * .04, b * .32, h * .12, { fill: "#fff", d: .3, rx: .4 }); };
const BEOB_ANW = { wetter: "Beobachte und trage ein.", muell: "Mache für jedes Teil, das du wegwirfst, einen Strich." };
baustein("beobachtung", {
  name: "Beobachtungsbogen", kat: "sache", such: "beobachtung wetter müll mülltagebuch tabelle tagebuch pflanze wachstum messen tage woche protokoll",
  ic: "M4 5h16v14H4zM4 10h16M9.5 5v14M15 5v14",
  gen(d) { if (!d.anw || Object.values(BEOB_ANW).includes(d.anw)) d.anw = BEOB_ANW[d.art] || BEOB_ANW.wetter; },
  neu: () => ({ anw: "Beobachte und trage ein.", art: "wetter", n: 7, tage: "wochentage", eigenSp: "Datum, Beobachtung, Bemerkung" }),
  f: [{ t: "wahl", k: "art", l: "Beobachtung", o: Object.entries(BEOB).map(([k, v]) => [k, v.name]), gen: true },
    { t: "text", k: "eigenSp", l: "Spalten (mit Komma)", wenn: d => d.art === "frei" },
    { t: "wahl", k: "tage", l: "Tage", o: [["wochentage", "Wochentage vorgeben"], ["frei", "Datum selbst eintragen"]], wenn: d => d.art === "wetter" || d.art === "muell" },
    { t: "zahl", k: "n", l: "Anzahl Zeilen", min: 2, max: 21 }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.art === "pflanze" }],
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, n = Math.max(2, d.n || 7), art = d.art || "wetter", zh = BEOB[art]?.hoehe || 10;
    let svg = "", y = 0; const kopfS = { fill: "#eef1f4", d: .3 }, os = { ...o, size: c.size * .78, b: true, anchor: "mitte" };
    let cols; // [Name, Breite, Art]
    if (art === "wetter") { const sw = Math.max(9, Math.min(13, c.w * .075)), tg = Math.max(18, Math.min(26, c.w * .15)), tp = Math.max(18, Math.min(24, c.w * .14)); cols = [["Tag", tg, "tag"], ...Object.keys(WSYM).map(k => [k, sw, "sym"]), ["Temperatur in °C", tp, "frei"], ["Bemerkung", c.w - tg - 5 * sw - tp, "frei"]]; }
    else if (art === "pflanze") { const dw = Math.min(26, c.w * .18), hw = Math.min(24, c.w * .16), zw = Math.min(46, c.w * .3); cols = [["Datum", dw, "frei"], ["Höhe in cm", hw, "frei"], ["Zeichnung", zw, "frei"], ["Das sehe ich", c.w - dw - hw - zw, "frei"]]; }
    else if (art === "muell") { const tg = Math.max(12, Math.min(26, c.w * .13)), mw = (c.w - tg) / 5; cols = [["Tag", tg, "tag"], ...["Gelbe Tonne", "Papier", "Glas", "Biotonne", "Restmüll"].map(t => [t, mw, "frei"])]; }
    else { const sp = String(d.eigenSp || "").split(",").map(s => s.trim()).filter(Boolean); const k = Math.max(2, sp.length); cols = (sp.length ? sp : ["Datum", "Beobachtung"]).map((s, i) => [s, (c.w) / k, "frei"]); }
    const kh = art === "wetter" ? 13 : art === "muell" ? 21 : 10, ky = art === "muell" ? 16 : kh / 2; let x = 0;
    const xs = cols.map(cc => { const a = x; x += cc[1]; return a; });
    cols.forEach(([nm, w, ar], i) => {
      svg += S.rect(xs[i], 0, w, kh, kopfS);
      if (ar === "sym") svg += WSYM[nm](xs[i] + w / 2, kh / 2, Math.min(w * .95, 9), FARBE.tinte) ;
      else { if (TONNE[nm] && art === "muell") svg += tonne(xs[i] + w / 2, 2, 9, TONNE[nm]); const z = umbrechen(nm, w - 2, os), ks = { ...os, size: Math.min(os.size, ...z.map(t => (w - 1.6) / txtBreite(t, { ...os, size: 1 }))) }; z.forEach((t, j) => svg += txt(xs[i] + w / 2, ky + K(c) * .33 - (z.length - 1) * K(c) * .45 + j * K(c) * .9, t, ks)); }
    });
    y = kh; const WT = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
    for (let r = 0; r < n; r++) {
      cols.forEach(([nm, w, ar], i) => { svg += S.rect(xs[i], y, w, zh, { d: .3 }); if (ar === "tag" && d.tage !== "frei") svg += txt(xs[i] + 2, y + zh * .65, WT[r % 7], { ...o, size: c.size * .9, farbe: G }); });
      y += zh;
    }
    if (art === "muell") {
      cols.forEach(([, w], k) => { svg += S.rect(xs[k], y, w, 12, { d: .3, fill: "#eef1f4" }); });
      svg += txt(xs[0] + cols[0][1] / 2, y + 6 + K(c) * .33, "Summe", { ...os, size: Math.min(os.size, (cols[0][1] - 1.6) / txtBreite("Summe", { ...os, size: 1 })) }); y += 12;
    }
    return { h: y, svg, br: [] };
  },
});

/* =====================================================================
   Karte und Plan (Planquadrate)
   ===================================================================== */
const KSYM = {
  Haus: (x, y, s, f) => S.rect(x - s * .3, y - s * .05, s * .6, s * .4, { farbe: f, d: .5 }) + S.pfad(`M${r2(x - s * .38)} ${r2(y - s * .05)}L${r2(x)} ${r2(y - s * .38)}L${r2(x + s * .38)} ${r2(y - s * .05)}z`, { farbe: f, d: .5 }) + S.rect(x - s * .07, y + s * .15, s * .14, s * .2, { farbe: f, d: .4 }),
  Baum: (x, y, s, f) => S.kreis(x, y - s * .12, s * .28, { farbe: f, d: .5 }) + S.linie(x, y + s * .16, x, y + s * .4, { farbe: f, d: .8 }),
  Schule: (x, y, s, f) => S.rect(x - s * .4, y - s * .08, s * .8, s * .42, { farbe: f, d: .5 }) + S.linie(x, y - s * .08, x, y - s * .42, { farbe: f, d: .4 }) + S.pfad(`M${r2(x)} ${r2(y - s * .42)}h${r2(s * .22)}l${r2(-s * .06)} ${r2(s * .09)}l${r2(s * .06)} ${r2(s * .09)}h${r2(-s * .22)}`, { farbe: f, d: .4 }) + S.rect(x - s * .07, y + s * .14, s * .14, s * .2, { farbe: f, d: .4 }),
  Kirche: (x, y, s, f) => S.rect(x - s * .22, y - s * .02, s * .44, s * .38, { farbe: f, d: .5 }) + S.pfad(`M${r2(x - s * .22)} ${r2(y - s * .02)}L${r2(x)} ${r2(y - s * .28)}L${r2(x + s * .22)} ${r2(y - s * .02)}`, { farbe: f, d: .5 }) + S.linie(x, y - s * .28, x, y - s * .46, { farbe: f, d: .4 }) + S.linie(x - s * .07, y - s * .39, x + s * .07, y - s * .39, { farbe: f, d: .4 }),
  Teich: (x, y, s, f) => `<ellipse cx="${r2(x)}" cy="${r2(y + s * .05)}" rx="${r2(s * .4)}" ry="${r2(s * .26)}" fill="${f === FARBE.tinte ? "#bfe0f5" : "none"}" stroke="${f}" stroke-width=".5"/>` + S.pfad(`M${r2(x - s * .18)} ${r2(y + s * .05)}q${r2(s * .09)} ${r2(-s * .08)} ${r2(s * .18)} 0t${r2(s * .18)} 0`, { farbe: f, d: .35 }),
  Spielplatz: (x, y, s, f) => S.linie(x - s * .36, y + s * .38, x - s * .2, y - s * .34, { farbe: f, d: .55 }) + S.linie(x + s * .36, y + s * .38, x + s * .2, y - s * .34, { farbe: f, d: .55 }) + S.linie(x - s * .24, y - s * .34, x + s * .24, y - s * .34, { farbe: f, d: .6 }) + S.linie(x - s * .09, y - s * .34, x - s * .09, y + s * .16, { farbe: f, d: .3 }) + S.linie(x + s * .09, y - s * .34, x + s * .09, y + s * .16, { farbe: f, d: .3 }) + S.linie(x - s * .15, y + s * .17, x + s * .15, y + s * .17, { farbe: f, d: .7 }),
};
const KNAMEN = Object.keys(KSYM), ART = { Haus: "das Haus", Baum: "der Baum", Schule: "die Schule", Kirche: "die Kirche", Teich: "der Teich", Spielplatz: "der Spielplatz" }, ARTN = { Haus: "ein Haus", Baum: "einen Baum", Schule: "die Schule", Kirche: "die Kirche", Teich: "einen Teich", Spielplatz: "einen Spielplatz" };
const DAT = { Haus: "dem Haus", Baum: "dem Baum", Schule: "der Schule", Kirche: "der Kirche", Teich: "dem Teich", Spielplatz: "dem Spielplatz" };
const BU = "ABCDEFGH", RICHT = { Norden: [0, -1], Osten: [1, 0], Süden: [0, 1], Westen: [-1, 0] };
baustein("karte", {
  name: "Karte und Plan", kat: "sache", such: "karte plan planquadrat gitter orientierung himmelsrichtungen kompass legende raster koordinaten",
  ic: "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14",
  neu: () => ({ anw: "Schau auf den Plan und antworte.", modus: "lesen", sp: 5, zl: 5, n: 4, map: [], fragen: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["lesen", "Was liegt wo? (ablesen)"], ["einzeichnen", "Einzeichnen"], ["himmel", "Himmelsrichtungen"]], gen: true },
    { t: "zahl", k: "sp", l: "Spalten (A–…)", min: 4, max: 8, gen: true }, { t: "zahl", k: "zl", l: "Zeilen", min: 4, max: 8, gen: true }, { t: "zahl", k: "n", l: "Anzahl Aufgaben", min: 2, max: 8, gen: true }, { t: "wuerfel" }],
  gen(d) {
    anwJe(d, KA_ANW, d.modus || "lesen");
    const sp = d.sp || 5, zl = d.zl || 5, n = d.n || 4, zellen = mischen([...Array(sp * zl).keys()]).map(i => [i % sp, Math.floor(i / sp)]);
    d.map = KNAMEN.map((k, i) => [k, zellen[i][0], zellen[i][1]]);
    const at = (x, yy) => d.map.find(m => m[1] === x && m[2] === yy), F = [];
    if (d.modus === "einzeichnen") { const z2 = mischen(zellen); for (let i = 0; i < n; i++) F.push(["zeichne", KNAMEN[zufall(0, KNAMEN.length - 1)], z2[i][0], z2[i][1]]); }
    else if (d.modus === "himmel") {
      const kand = []; d.map.forEach(m => Object.entries(RICHT).forEach(([r, v]) => { const t = at(m[1] + v[0], m[2] + v[1]); if (t) kand.push(["richtung", m[0], r, t[0]]); }));
      F.push(...mischen(kand).slice(0, n)); const rest = mischen(d.map); while (F.length < n && rest.length) { const m = rest.pop(); F.push(["was", m[1], m[2], m[0]]); }
    } else { const m2 = mischen(d.map); for (let i = 0; i < n && i < m2.length; i++) F.push(i % 2 ? ["wo", m2[i][0], m2[i][1], m2[i][2]] : ["was", m2[i][1], m2[i][2], m2[i][0]]); }
    d.fragen = F;
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, sp = d.sp || 5, zl = d.zl || 5, map = d.modus === "einzeichnen" ? [] : (d.map || []), F = d.fragen || [];
    const lw = 6, cs = Math.min(20, (c.w - lw - 2) / sp * (c.w > 140 ? .62 : 1)), gw = lw + sp * cs;
    let svg = "", y = 0;
    for (let i = 0; i < sp; i++) svg += txt(lw + (i + .5) * cs, 4, BU[i], { ...o, b: true, anchor: "mitte", farbe: "#2d6cdf" });
    for (let j = 0; j < zl; j++) svg += txt(lw / 2, 8 + (j + .5) * cs - 4 + K(c) * .36, String(j + 1), { ...o, b: true, anchor: "mitte", farbe: "#2d6cdf" });
    svg += S.rect(lw, 7, sp * cs, zl * cs, { fill: "#fafcf7", d: .4 });
    for (let i = 1; i < sp; i++) svg += S.linie(lw + i * cs, 7, lw + i * cs, 7 + zl * cs, { farbe: "#b9c4b0", d: .25 });
    for (let j = 1; j < zl; j++) svg += S.linie(lw, 7 + j * cs, lw + sp * cs, 7 + j * cs, { farbe: "#b9c4b0", d: .25 });
    const farbe = { Haus: "#8a4b2a", Baum: "#2e7d32", Schule: "#b02a37", Kirche: "#5c4a8a", Teich: "#1565c0", Spielplatz: "#a35f00" };
    map.forEach(([k, x, yy]) => { if (x < sp && yy < zl) svg += KSYM[k](lw + (x + .5) * cs, 7 + (yy + .5) * cs, cs * .8, farbe[k]); });
    if (c.loes && d.modus === "einzeichnen") F.forEach(f => { if (f[0] === "zeichne" && f[2] < sp && f[3] < zl) svg += KSYM[f[1]](lw + (f[2] + .5) * cs, 7 + (f[3] + .5) * cs, cs * .8, L); });
    let gy = 7 + zl * cs + 2;
    // Legende (rechts, wenn Platz, sonst unter dem Plan)
    const lg = d.modus === "einzeichnen" || d.modus === "lesen" ? KNAMEN : (d.modus === "himmel" ? [] : KNAMEN), lh = 8;
    let rx = gw + 8, ry = 7;
    const rechts = c.w - gw >= 50;
    if (d.modus === "himmel") { // Kompassrose
      const kx = rechts ? gw + (c.w - gw) / 2 : c.w - 16, ky = rechts ? 22 : 18, r = 10;
      svg += S.pfad(`M${r2(kx)} ${r2(ky - r)}L${r2(kx + 2.4)} ${r2(ky)}L${r2(kx)} ${r2(ky + r)}L${r2(kx - 2.4)} ${r2(ky)}z`, { farbe: FARBE.tinte, d: .4 }) + S.pfad(`M${r2(kx - r)} ${r2(ky)}L${r2(kx)} ${r2(ky - 2.4)}L${r2(kx + r)} ${r2(ky)}L${r2(kx)} ${r2(ky + 2.4)}z`, { farbe: FARBE.tinte, d: .4 });
      [["N", 0, -r - 3], ["O", r + 3.5, 1.2], ["S", 0, r + 5.5], ["W", -r - 3.5, 1.2]].forEach(([t, dx, dy]) => svg += txt(kx + dx, ky + dy, t, { ...o, b: true, anchor: "mitte", size: c.size * .8 }));
    } else if (rechts) { lg.forEach((k, i) => { svg += KSYM[k](rx + 4, ry + i * lh + 4, 7, farbe[k]) + txt(rx + 11, ry + i * lh + 5.2, k, { ...o, size: c.size * .82 }); }); }
    else { gy += 1; let lx = 0; lg.forEach(k => { const w = txtBreite(k, { ...o, size: c.size * .82 }) + 12; if (lx + w > c.w) { lx = 0; gy += lh; } svg += KSYM[k](lx + 4, gy + 3.5, 6.5, farbe[k]) + txt(lx + 10, gy + 4.7, k, { ...o, size: c.size * .82 }); lx += w + 2; }); gy += lh + 1; }
    y = Math.max(gy, rechts ? 7 + (d.modus === "himmel" ? 40 : lg.length * lh) : 0) + 4;
    // Aufgaben
    F.forEach((f, i) => {
      let t, a;
      if (f[0] === "was") { t = `Was liegt in ${BU[f[1]]}${f[2] + 1}?`; a = f[3]; }
      else if (f[0] === "wo") { t = `In welchem Feld liegt ${ART[f[1]]}?`; a = BU[f[2]] + (f[3] + 1); }
      else if (f[0] === "richtung") { t = `Was liegt ${{ Norden: "nördlich", Osten: "östlich", Süden: "südlich", Westen: "westlich" }[f[2]]} von ${DAT[f[1]]}?`; a = f[3]; }
      else { t = `Zeichne ${ARTN[f[1]]} in ${BU[f[2]]}${f[3] + 1}.`; a = ""; }
      const w = txtBreite(`${i + 1}) ${t}`, o);
      svg += txt(0, y + 5, `${i + 1}) ${t}`, o);
      if (f[0] !== "zeichne") { svg += S.linie(w + 3, y + 5.3, Math.min(c.w, w + 3 + 42), y + 5.3, { farbe: FARBE.linie, d: .3 }); if (c.loes) svg += txt(w + 4.5, y + 4.2, a, { ...o, farbe: L }); }
      y += 9;
    });
    return { h: y, svg, br: [] };
  },
});

/* =====================================================================
   Stromkreis (Schaltzeichen nach DIN EN 60617, vereinfacht für die Grundschule)
   ===================================================================== */
const batterieZ = (x, y, f, senkr = true) => senkr ? S.linie(x - 4, y - 1.5, x + 4, y - 1.5, { farbe: f, d: .45 }) + S.linie(x - 2, y + 1.5, x + 2, y + 1.5, { farbe: f, d: 1.1 }) : S.linie(x - 1.5, y - 4, x - 1.5, y + 4, { farbe: f, d: .45 }) + S.linie(x + 1.5, y - 2, x + 1.5, y + 2, { farbe: f, d: 1.1 });
const lampeZ = (x, y, f) => S.kreis(x, y, 3.6, { farbe: f, d: .45 }) + S.linie(x - 2.5, y - 2.5, x + 2.5, y + 2.5, { farbe: f, d: .4 }) + S.linie(x + 2.5, y - 2.5, x - 2.5, y + 2.5, { farbe: f, d: .4 });
const schalterZ = (x, y, f, zu) => S.kreis(x - 5, y, .7, { fill: f, farbe: f, d: .2 }) + S.kreis(x + 5, y, .7, { fill: f, farbe: f, d: .2 }) + (zu ? S.linie(x - 5, y, x + 5, y, { farbe: f, d: .45 }) : S.linie(x - 5, y, x + 4, y - 5, { farbe: f, d: .45 }));
function kreis(x0, y0, w, h, o, f) {
  const xm = x0 + w / 2, ym = y0 + h / 2, ln = (a, b, c2, dd) => S.linie(a, b, c2, dd, { farbe: f, d: .45 });
  let s = "";
  // oben: Lampe
  s += ln(x0, y0, xm - 3.6, y0) + ln(xm + 3.6, y0, x0 + w, y0) + lampeZ(xm, y0, f);
  // links: Batterie
  if (o.batterie === false) s += ln(x0, y0, x0, y0 + h); else s += ln(x0, y0, x0, ym - 1.5) + ln(x0, ym + 1.5, x0, y0 + h) + batterieZ(x0, ym, f);
  // rechts: evtl. Lücke
  if (o.luecke) s += ln(x0 + w, y0, x0 + w, ym - 4) + ln(x0 + w, ym + 4, x0 + w, y0 + h); else s += ln(x0 + w, y0, x0 + w, y0 + h);
  // unten: Schalter
  if (o.schalter === "keiner" || !o.schalter) s += ln(x0, y0 + h, x0 + w, y0 + h);
  else s += ln(x0, y0 + h, xm - 5, y0 + h) + ln(xm + 5, y0 + h, x0 + w, y0 + h) + schalterZ(xm, y0 + h, f, o.schalter === "zu");
  return s;
}
const leuchtet = o => o.batterie !== false && !o.luecke && o.schalter !== "offen";
const SCHALT = [["Batterie", (x, y, f) => `${S.linie(x - 10, y, x - 1.5, y, { farbe: f, d: .45 })}${batterieZ(x, y, f, false)}${S.linie(x + 1.5, y, x + 10, y, { farbe: f, d: .45 })}`], ["Lampe", (x, y, f) => `${S.linie(x - 10, y, x - 3.6, y, { farbe: f, d: .45 })}${lampeZ(x, y, f)}${S.linie(x + 3.6, y, x + 10, y, { farbe: f, d: .45 })}`], ["Schalter offen", (x, y, f) => S.linie(x - 10, y, x - 5, y, { farbe: f, d: .45 }) + S.linie(x + 5, y, x + 10, y, { farbe: f, d: .45 }) + schalterZ(x, y, f, false)], ["Schalter geschlossen", (x, y, f) => S.linie(x - 10, y, x - 5, y, { farbe: f, d: .45 }) + S.linie(x + 5, y, x + 10, y, { farbe: f, d: .45 }) + schalterZ(x, y, f, true)]];
baustein("stromkreis", {
  name: "Stromkreis", kat: "sache", such: "stromkreis strom schaltzeichen lampe batterie schalter elektrizität schaltung leuchtet",
  ic: "M4 7h16v10H4zM10 7V4.5M14 7V5.5M12 14.5a2.5 2.5 0 1 0 0-.01",
  neu: () => ({ anw: "Leuchtet die Lampe? Kreuze an.", modus: "leuchtet", n: 4, items: [], hoch: 60 }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["leuchtet", "Leuchtet die Lampe?"], ["zeichen", "Schaltzeichen benennen"], ["zeichnen", "Stromkreis zeichnen"]] },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 8, gen: true, wenn: d => d.modus === "leuchtet" }, { t: "zahl", k: "hoch", l: "Höhe des Zeichenfelds (mm)", min: 40, max: 120, wenn: d => d.modus === "zeichnen" },
    { t: "wuerfel", wenn: d => d.modus === "leuchtet" }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "zeichen" }],
  gen(d) {
    anwJe(d, SK_ANW, d.modus || "leuchtet");
    const n = d.n || 4, art = [{ }, { schalter: "zu" }, { schalter: "offen" }, { schalter: "zu", luecke: true }, { schalter: "zu", batterie: false }, { schalter: "keiner" }, { schalter: "offen", luecke: false }, { schalter: "keiner", luecke: true }];
    const gut = mischen(art.filter(leuchtet)), schlecht = mischen(art.filter(a => !leuchtet(a))), a = [];
    for (let i = 0; i < n; i++) a.push(i % 2 ? schlecht[Math.floor(i / 2) % schlecht.length] : gut[Math.floor(i / 2) % gut.length]);
    d.items = mischen(a);
  },
  render(d, c) {
    kurzLin(d);
    const o = { fam: c.fam, size: c.size }, art = kurzArt(d, c);
    let svg = "", y = 0;
    if (d.modus === "zeichen") {
      const r = AB.raster(4, c.w, 40, 4), cw = r.zw, Lz = lineatur(art, cw, 1), bh = 18, sz = AB.lineaturGroesse(art, c.fam, c.size);
      SCHALT.forEach(([nm, fn], i) => { const p = r.pos(i), x = p.x, yy = p.z * (bh + Lz.h + 8); svg += S.rect(x, yy, cw, bh, { d: .3, rx: 1.5 }) + fn(x + cw / 2, yy + bh / 2, FARBE.tinte) + g(x, yy + bh + 2, Lz.svg); if (c.loes) svg += txt(x + (Lz.x0 || 0) + 1.5, yy + bh + 2 + (Lz.grund[0] ?? 0), nm, { fam: c.fam, size: Math.min(sz, sz * (cw - 4) / Math.max(1, txtBreite(nm, { fam: c.fam, size: sz }))), farbe: L }); });
      y = r.zeilen * (bh + Lz.h + 8) - 4; const ws = wsBox(y + 4, SCHALT.map(s2 => s2[0]), c); svg += ws.svg; y += 4 + ws.h - 3;
      return { h: y, svg, br: [] };
    }
    if (d.modus === "zeichnen") {
      const hh = d.hoch || 60; let x = 0;
      const bt = AB.labelSprache(0, 4.5, "Bauteile:", { ...o, b: true, size: c.size * .85 }, c, c.w * .4); svg += bt.svg; x = bt.w + 6;
      [SCHALT[0], SCHALT[1], SCHALT[2], SCHALT[3]].forEach(([nm, fn]) => { svg += fn(x + 10, 4, FARBE.tinte); x += 25; if (x + 25 > c.w) x = c.w; });
      svg += S.rect(0, 11, c.w, hh, { d: .35, rx: 2, strich: "1.4 1" });
      if (c.loes) { const w = Math.min(c.w - 30, 90), h = Math.min(hh - 24, w * .55); svg += kreis((c.w - w) / 2, 11 + (hh - h) / 2, w, h, { schalter: "zu" }, L); }
      return { h: 11 + hh, svg, br: [] };
    }
    const items = d.items || [], r = AB.raster(items.length, c.w, 58, 6), cw = r.zw, gw = Math.min(cw - 14, 54), gh = gw * .5, ah = 8, rowH = gh + 14 + ah + 8;
    items.forEach((it, i) => {
      const p = r.pos(i), x = p.x, yy = p.z * rowH, ox = x + (cw - gw) / 2;
      svg += `<rect data-item="${i}" x="${r2(x)}" y="${r2(yy)}" width="${r2(cw)}" height="${r2(rowH - 4)}" fill="#fff" fill-opacity="0"/>` + txt(x, yy + 4.5, String.fromCharCode(97 + i) + ")", { ...o, b: true, size: c.size * .85, farbe: "#2d6cdf" }) + kreis(ox, yy + 9, gw, gh, it, FARBE.tinte);
      const ay = yy + gh + 14;
      [["leuchtet", true], ["leuchtet nicht", false]].forEach(([t, ok], k) => {
        const aw = cw / 2 - 1; svg += S.rect(x + k * (aw + 2), ay, aw, ah, { d: .35, rx: 1.2 }) + txt(x + k * (aw + 2) + aw / 2, ay + ah * .66, t, { ...o, size: c.size * .75, anchor: "mitte" });
        if (c.loes && leuchtet(it) === ok) svg += S.rect(x + k * (aw + 2) - .4, ay - .4, aw + .8, ah + .8, { farbe: L, d: .8, rx: 1.4 });
      });
    });
    return { h: r.zeilen * rowH - 4, svg, br: [] };
  },
});

/* =====================================================================
   Meinung: Barometer und Pro/Contra
   ===================================================================== */
const MEINUNG = {
  schule: { name: "Schule", s: ["In der Pause sollen alle Kinder auf den Schulhof gehen.", "Hausaufgaben helfen beim Lernen.", "Unsere Klasse soll ein Klassentier haben.", "Jede Woche soll es einen Lesetag geben.", "Wir sollen im Unterricht öfter in Gruppen arbeiten."] },
  zusammen: { name: "Zusammenleben", s: ["Kinder sollen bei Entscheidungen in der Klasse mitbestimmen.", "Streit löst man am besten durch Reden.", "Jede Klasse braucht Regeln.", "Alle Kinder dürfen beim Spielen mitmachen.", "Wer etwas kaputt macht, soll es wieder in Ordnung bringen."] },
  medien: { name: "Medien", s: ["Kinder sollen ein eigenes Handy haben.", "Beim Essen sollen alle Geräte aus sein.", "Kinder sollen Videospiele spielen dürfen.", "Man soll nur Dinge ins Internet stellen, die alle sehen dürfen.", "Vor dem Schlafen soll kein Bildschirm mehr an sein."] },
  umwelt: { name: "Umwelt", s: ["Wir sollen in der Schule den Müll trennen.", "Kurze Wege gehe ich zu Fuß oder fahre ich mit dem Fahrrad.", "Jede Klasse soll ein Beet im Schulgarten pflegen.", "Wir sollen im Klassenzimmer Strom sparen.", "Wir sollen Pausenbrote ohne Plastikverpackung mitbringen."] },
};
baustein("meinung", {
  name: "Meinung und Pro/Contra", kat: "sache", such: "meinung barometer pro contra argumente stellung nehmen demokratie diskutieren stimmt",
  ic: "M4 5h16v10H9l-5 4zM8 9h8M8 12h5",
  neu: () => ({ anw: "Was meinst du? Kreuze an.", modus: "barometer", thema: "schule", n: 4, items: [], frage: "Sollen Kinder ein eigenes Handy haben?", zeilen: 3 }),
  f: [{ t: "wahl", k: "modus", l: "Aufbau", o: [["barometer", "Meinungsbarometer (ankreuzen)"], ["procontra", "Pro und Contra"]] },
    { t: "wahl", k: "thema", l: "Thema", o: Object.entries(MEINUNG).map(([k, v]) => [k, v.name]), gen: true, wenn: d => d.modus === "barometer" },
    { t: "zahl", k: "n", l: "Anzahl Aussagen", min: 1, max: 5, gen: true, wenn: d => d.modus === "barometer" }, { t: "wuerfel", wenn: d => d.modus === "barometer" },
    { t: "text", k: "frage", l: "Frage oder These", wenn: d => d.modus === "procontra" }, { t: "zahl", k: "zeilen", l: "Zeilen je Spalte", min: 2, max: 8, wenn: d => d.modus === "procontra" }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "procontra" }],
  gen(d) { anwJe(d, ME_ANW, d.modus || "barometer"); d.items = mischen(MEINUNG[d.thema]?.s || MEINUNG.schule.s).slice(0, Math.max(1, d.n || 4)); },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, art = linArt(d, c);
    if (d.modus === "procontra") {
      let y = 0, svg = "";
      const q = satz([{ t: d.frage || "", b: true }], { w: c.w, size: c.size * 1.1, fam: c.fam, y0: 0 }); svg += q.svg; y += q.h + 3;
      const s = spalten(y, c, ["Dafür spricht (Pro)", "Dagegen spricht (Contra)"], [], d, art, { zeilen: d.zeilen || 3, farben: ["#22a35a", "#e5484d"], uebersetzen: true }); svg += s.svg; y += s.h + 4;
      svg += AB.labelSprache(0, y + 4, "Meine Meinung:", { ...o, b: true, farbe: "#2d6cdf" }, c, c.w).svg; y += 5; const Lz = lineatur(art, c.w, 2); svg += g(0, y, Lz.svg); y += Lz.h;
      return { h: y, svg, br: [] };
    }
    const T = AB.kreuzTabelle(c, (d.items || []).map(t => [t, -1]), ["stimmt genau", "stimmt eher", "stimmt eher nicht", "stimmt gar nicht"], { zeile: 11 });
    return T;
  },
});

/* =====================================================================
   Bild beschriften
   ===================================================================== */
const PFLANZE = (w, h) => {
  const u = w / 100, p = (v) => r2(v * u), gr = "#2e7d32", lb = "#8fd18f";
  let s = `<line x1="${p(4)}" y1="${p(80)}" x2="${p(96)}" y2="${p(80)}" stroke="#8a5a2b" stroke-width="${p(1.1)}"/>`;
  [[12, 86], [26, 91], [74, 88], [88, 84], [18, 98], [82, 98]].forEach(([x, y]) => s += `<circle cx="${p(x)}" cy="${p(y)}" r="${p(1)}" fill="#c9a37a"/>`);
  s += `<path d="M${p(50)} ${p(80)}V${p(36)}" stroke="${gr}" stroke-width="${p(2.4)}" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M${p(50)} ${p(62)}C${p(62)} ${p(50)} ${p(78)} ${p(50)} ${p(88)} ${p(58)}C${p(78)} ${p(72)} ${p(62)} ${p(72)} ${p(50)} ${p(62)}z" fill="${lb}" stroke="${gr}" stroke-width="${p(.9)}"/>`;
  s += `<path d="M${p(50)} ${p(52)}C${p(38)} ${p(40)} ${p(22)} ${p(40)} ${p(12)} ${p(48)}C${p(22)} ${p(62)} ${p(38)} ${p(62)} ${p(50)} ${p(52)}z" fill="${lb}" stroke="${gr}" stroke-width="${p(.9)}"/>`;
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; s += `<circle cx="${p(50 + 9 * Math.cos(a))}" cy="${p(26 + 9 * Math.sin(a))}" r="${p(6.5)}" fill="#f7b6c8" stroke="#c9577a" stroke-width="${p(.7)}"/>`; }
  s += `<circle cx="${p(50)}" cy="${p(26)}" r="${p(6)}" fill="#ffd23f" stroke="#b58900" stroke-width="${p(.7)}"/>`;
  [["M50 80V112"], ["M50 88Q38 98 28 112"], ["M50 88Q62 98 72 112"], ["M50 98Q44 106 40 120"], ["M50 98Q58 106 62 120"]].forEach(([dd]) => { s += `<path d="${dd.replace(/([\d.]+) ([\d.]+)|([\d.]+)/g, (m, a, b) => b !== undefined ? `${p(+a)} ${p(+b)}` : p(+m))}" stroke="#a0693a" stroke-width="${p(1.3)}" fill="none" stroke-linecap="round"/>`; });
  return s;
};
const PKTE = { pflanze: "Blüte | 50 | 21\nBlatt | 74 | 47\nStängel | 50 | 56\nWurzel | 35 | 86" };
const pktVon = d => zeilenVon(d.pkte).map(z => { const m = z.split("|").map(t => t.trim()); return { w: m[0], x: Math.max(0, Math.min(100, parseFloat(m[1]) || 50)), y: Math.max(0, Math.min(100, parseFloat(m[2]) || 50)) }; }).filter(p => p.w);
baustein("beschriften", {
  name: "Bild beschriften", kat: "sache", such: "beschriften bild schaubild pflanze teile bezeichnen abbildung beschriftung wortspeicher",
  ic: "M4 5h9v9H4zM13 9.5l7-4.5M13 11l7 1M13 12.5l6 5",
  neu: () => ({ anw: "Beschrifte das Bild.", bildart: "pflanze", pkte: PKTE.pflanze, modus: "wort", ratio: .8 }),
  f: [{ t: "wahl", k: "bildart", l: "Bild", o: [["pflanze", "Pflanze (Teile)"], ["eigen", "Eigenes Bild"]] },
    { t: "bild", k: "src", wenn: d => d.bildart === "eigen" },
    { t: "zeilen", k: "pkte", l: "Beschriftungen", n: 3, neu: "Beschriftung", leerZeile: ["", "50", "50"], sp: [{ i: 0, art: "text", l: "Wort", haupt: true }, { i: 1, art: "zahl", l: "links %" }, { i: 2, art: "zahl", l: "oben %" }] },
    { t: "wahl", k: "modus", l: "Aufbau", o: [["leer", "Linien (leer)"], ["wort", "Mit Wortspeicher"], ["nummern", "Nummern zuordnen"]] }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "nummern" }],
  render(d, c) {
    kurzLin(d);
    const o = { fam: c.fam, size: c.size }, P = pktVon(d), eigen = d.bildart === "eigen", ratio = eigen ? (d.ratio || .75) : .8, art = kurzArt(d, c);
    let ih = Math.min(105, c.w * (ratio > 1 ? .6 : .5) / ratio), iw = ih * ratio;   // breite Bilder (Szenen) dürfen größer sein
    if (iw > c.w - 90) { iw = Math.max(30, c.w - 90); ih = iw / ratio; }   // Platz für die Schreiblinien links und rechts
    const ix = (c.w - iw) / 2, lw = (c.w - iw) / 2 - 7, nm = d.modus === "nummern";
    let svg = "";
    if (!eigen) svg += g(ix, 0, PFLANZE(iw, ih));
    else if (d.src) svg += S.bild(d.src, ix, 0, iw, ih);
    else svg += S.rect(ix, 0, iw, ih, { d: .35, strich: "1.4 1", rx: 2 }) + AB.txPause(() => txt(ix + iw / 2, ih / 2, "Bild wählen", { ...o, anchor: "mitte", farbe: "#b6bcc4" })) + `<rect data-bildwahl="src" x="${r2(ix)}" y="0" width="${r2(iw)}" height="${r2(ih)}" fill="#fff" fill-opacity="0" style="cursor:pointer"/>`;
    const pts = P.map(p => ({ ...p, px: ix + p.x / 100 * iw, py: p.y / 100 * ih })); let tie = 0;
    pts.forEach(p => p.seite = Math.abs(p.x - 50) < .5 ? (tie++ % 2 ? 0 : 1) : (p.x < 50 ? 0 : 1));
    const sz = AB.lineaturGroesse(art, c.fam, c.size);
    let ende = ih;
    if (nm) {
      pts.forEach((p, i) => { svg += S.kreis(p.px, p.py, 2.7, { fill: "#fff", farbe: FARBE.tinte, d: .4 }) + txt(p.px, p.py + K(c) * .3, String(i + 1), { ...o, size: c.size * .72, anchor: "mitte", b: true }); });
      let y = ih + 6; const r = AB.raster(pts.length, c.w, 52, 4), Lz = lineatur(art, r.zw - 8, 1);
      pts.forEach((p, i) => { const q = r.pos(i), yy = y + q.z * (Lz.h + 5); svg += txt(q.x, yy + Lz.grund[0] * 1, String(i + 1), { ...o, b: true, size: c.size * .8, farbe: "#2d6cdf" }) + g(q.x + 7, yy, Lz.svg); if (c.loes) svg += txt(q.x + 7 + (Lz.x0 || 0) + 1.5, yy + (Lz.grund[0] ?? 0), p.w, { fam: c.fam, size: sz, farbe: L }); });
      ende = y + r.zeilen * (Lz.h + 5);
    } else {
      [0, 1].forEach(si => {
        const a = pts.filter(p => p.seite === si).sort((p, q) => p.py - q.py); let last = -99;
        a.forEach(p => { const ly = Math.max(p.py, last + 11); last = ly; const lx = si === 0 ? 0 : c.w - lw, ex = si === 0 ? lx + lw : lx;
          svg += S.kreis(p.px, p.py, .9, { fill: "#e5484d", farbe: "none" }) + S.linie(p.px, p.py, ex + (si === 0 ? 1.5 : -1.5), ly, { farbe: "#7a8794", d: .35 }) + S.linie(lx, ly, lx + lw, ly, { farbe: FARBE.tinte, d: .35 });
          if (c.loes) svg += txt(lx + lw / 2, ly - 1.4, p.w, { fam: c.fam, size: Math.min(sz, sz * (lw - 2) / Math.max(1, txtBreite(p.w, { fam: c.fam, size: sz }))), farbe: L, anchor: "mitte" });
          ende = Math.max(ende, ly + 3); });
      });
    }
    let h = ende + 2;
    if (d.modus === "wort" && pts.length) { const ws = wsBox(h + 4, stabil(pts.map(p => p.w)), c); svg += ws.svg; h += 4 + ws.h - 3; }
    return { h, svg, br: [] };
  },
});
})();
