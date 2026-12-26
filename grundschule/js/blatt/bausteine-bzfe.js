/* Arbeitsblatt – Bildersätze aus BZfE-Material (CC BY-NC-SA 4.0): Obst und Gemüse (Zeichnungen aus „Mein Obst- und Gemüsetag“, AB 1 und 2)
   und Getreideprodukte (Fotos aus „Mein Getreidetag“). Die Bausteine selbst liefert „Bild und Wort“ (bausteine-bild.js). */
(() => {
"use strict";
const Z = "bilder/sachunterricht/obst-gemuese/zeichnungen/";
const it = s => s.split(";").map(e => { const [f, w, a] = e.split(","); return { f, w, a }; });
AB.bildsatz("obst-zeichnungen", {
  name: "Obst", kat: "Obst, Gemüse und Getreide", ordner: Z, endung: ".webp", quelle: "Zeichnungen: BZfE, Mein Obst- und Gemüsetag, CC BY-NC-SA 4.0",
  items: it("apfel,Apfel,der;banane,Banane,die;kiwi,Kiwi,die;blaubeeren,Blaubeeren,die;grapefruit,Grapefruit,die;mirabelle,Mirabelle,die;wassermelone,Wassermelone,die;apfelsine,Apfelsine,die;traube,Traube,die;johannisbeeren,Johannisbeeren,die;birne,Birne,die;kirschen,Kirschen,die;aprikose,Aprikose,die;pflaume,Pflaume,die;erdbeere,Erdbeere,die;walnuss,Walnuss,die;zitrone,Zitrone,die;haselnuss,Haselnuss,die;himbeere,Himbeere,die;ananas,Ananas,die;mandarine,Mandarine,die;pfirsich,Pfirsich,der;brombeere,Brombeere,die;feige,Feige,die"),
});
AB.bildsatz("gemuese-zeichnungen", {
  name: "Gemüse", kat: "Obst, Gemüse und Getreide", ordner: Z, endung: ".webp", quelle: "Zeichnungen: BZfE, Mein Obst- und Gemüsetag, CC BY-NC-SA 4.0",
  items: it("tomate,Tomate,die;paprika,Paprika,der;zwiebel,Zwiebel,die;kuerbis,Kürbis,der;chinakohl,Chinakohl,der;zuckermais,Zuckermais,der;radieschen,Radieschen,das;kohlrabi,Kohlrabi,der;feldsalat,Feldsalat,der;lauch,Lauch,der;zucchini,Zucchini,die;brokkoli,Brokkoli,der;kohl,Kohl,der;fenchel,Fenchel,der;aubergine,Aubergine,die;spinat,Spinat,der;pilz,Pilz,der;blumenkohl,Blumenkohl,der;gurke,Gurke,die;moehre,Möhre,die;salat,Salat,der;erbsen,Erbsen,die;sellerie,Sellerie,der;bohnen,Bohnen,die"),
});
AB.bildsatz("getreideprodukte", {
  name: "Getreideprodukte", kat: "Obst, Gemüse und Getreide", ordner: "bilder/sachunterricht/getreide-brot/", endung: ".webp", quelle: "Fotos: BZfE, Mein Getreidetag, CC BY-NC-SA 4.0",
  items: it("baguette,Baguette,das;broetchen,Brötchen,das;croissant,Croissant,das;fladenbrot,Fladenbrot,das;haferflocken,Haferflocken,die;knaeckebrot,Knäckebrot,das;laugengebaeck,Laugengebäck,das;maisflocken,Maisflocken,die;mischbrot,Mischbrot,das;nudeln,Nudeln,die;popcorn,Popcorn,das;reis,Reis,der;semmelknoedel,Semmelknödel,der;toastbrot,Toastbrot,das;vollkornbroetchen,Vollkornbrötchen,das;vollkornbrot-grob,Vollkornbrot,das;vollkornnudeln,Vollkornnudeln,die;vollkornreis,Vollkornreis,der;weissbrot,Weißbrot,das"),
});

/* ---------- Saisonkalender ----------
   Angebot an heimischem Obst und Gemüse je Monat: 4 sehr groß, 3 groß, 2 mittel, 1 klein, 0 keins.
   Werte abgelesen aus dem Obst- und Gemüsekalender in BZfE, Agrarkultur erleben, S. 15 (CC BY-NC-SA 4.0). */
const { txt, txtBreite, S, FARBE, PT, r2, mischen, baustein, umbrechen } = AB;
const KAL = {"obst":{"Äpfel":[4,4,4,4,3,3,1,1,2,3,3,4],"Aprikosen":[0,0,0,0,0,1,1,1,0,0,0,0],"Birnen":[1,1,1,0,0,0,0,1,2,2,2,2],"Brombeeren":[0,0,0,0,0,1,2,3,2,1,0,0],"Erdbeeren":[0,0,0,1,2,4,3,1,1,1,1,1],"Himbeeren":[0,0,0,0,1,2,4,2,2,1,1,0],"Johannisbeeren":[0,0,0,0,0,1,4,2,1,1,0,0],"Kirschen, sauer":[0,0,0,0,0,1,4,4,0,0,0,0],"Kirschen, süß":[0,0,0,0,0,2,4,1,0,0,0,0],"Pfirsiche, Nektarinen":[0,0,0,0,0,0,1,1,1,0,0,0],"Pflaumen, Zwetschgen":[0,0,0,0,0,1,2,4,4,1,0,0],"Trauben":[0,0,0,0,0,0,0,1,1,1,0,0]},"gemuese":{"Blumenkohl":[0,0,0,1,1,4,3,2,4,4,1,1],"Bohnen":[0,0,0,0,1,1,4,4,4,2,0,0],"Brokkoli":[0,0,0,0,1,4,4,4,4,4,2,1],"Champignons":[4,4,4,4,4,4,4,4,4,4,4,4],"Chinakohl":[4,4,1,0,3,3,3,3,3,3,3,4],"Erbsen":[0,0,0,0,0,4,4,2,1,1,0,0],"Feldsalat":[2,1,1,1,4,2,1,1,2,4,4,4],"Gemüsefenchel":[0,0,0,0,1,4,4,4,4,4,1,1],"Gemüsepaprika":[0,0,1,1,1,1,1,1,1,1,1,0],"Gurken":[0,0,1,2,3,4,4,4,2,1,0,0],"Kohlrabi":[0,0,0,1,3,4,4,4,4,3,2,1],"Kopfsalat":[0,1,1,2,4,3,3,3,3,3,1,1],"Möhren":[1,1,1,1,1,1,2,2,2,2,2,4],"Porree, Lauch":[2,2,1,1,1,1,2,3,4,4,4,3],"Radieschen":[0,0,1,2,4,4,3,2,2,2,1,1],"Spinat":[0,0,1,3,4,4,4,4,3,3,2,1],"Tomaten":[0,0,1,2,3,4,4,4,3,2,2,1],"Weißkohl":[3,4,4,3,3,3,2,2,4,4,4,4],"Zucchini":[0,0,0,0,1,2,4,3,2,1,0,0]}};
const MON = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const KAL_ANW = { viel: "In welchen Monaten gibt es besonders viel davon aus unserer Region? Male die Kästchen an.", alle: "Wann gibt es das aus unserer Region? Male die Kästchen an." };
const kalPool = d => (d.art === "gemuese" ? Object.keys(KAL.gemuese) : d.art === "beides" ? [...Object.keys(KAL.obst), ...Object.keys(KAL.gemuese)] : Object.keys(KAL.obst))
  .filter(n => d.stufe === "alle" || kalWert(n).some(v => v >= 3));
const kalWert = n => KAL.obst[n] || KAL.gemuese[n] || [];
baustein("saisonkalender", {
  name: "Saisonkalender", kat: "sache", versteckt: true, such: "saison saisonkalender obstkalender gemüsekalender regional monate jahreszeit obst gemüse ernte einkaufen",
  ic: "M4 5h16v15H4zM4 9h16M8 3v4M16 3v4M7 12h2M11 12h2M15 12h2M7 16h2M11 16h2",
  neu: () => ({ anw: KAL_ANW.viel, sym: ["malen"], art: "obst", stufe: "viel", n: 6, items: [], fest: false }),
  anw: KAL_ANW.viel,
  f: [
    { t: "wahl", k: "art", l: "Was?", o: [["obst", "Obst"], ["gemuese", "Gemüse"], ["beides", "Obst und Gemüse"]], gen: true },
    { t: "wahl", k: "stufe", l: "Gesucht", o: [["viel", "Besonders viel (großes Angebot)"], ["alle", "Alle Monate mit Angebot"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 12, gen: true },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "eigen", k: "items", l: "Auswahl", html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="items">${kalPool(d).map(w => `<button data-v="${w}" class="${an.has(w) ? "an" : ""}">${w}</button>`).join("")}</div>`; } },
  ],
  gen(d) {
    const p = kalPool(d), n = Math.max(2, Math.min(p.length, +d.n || 6));
    let l = (d.items || []).filter(w => p.includes(w));
    const sig = JSON.stringify([d.art, +d.n]);
    if (!l.length || d._sig && JSON.parse(d._sig)[0] !== d.art || sig === d._sig && JSON.stringify(l) === JSON.stringify(d._items)) l = mischen(p).slice(0, n);
    else if (l.length > n) l = l.slice(0, sig === d._sig ? 12 : n);   // von Hand dazugewählt: Anzahl wächst mit
    else if (l.length < n && d._sig !== sig) l = [...l, ...mischen(p.filter(w => !l.includes(w))).slice(0, n - l.length)];
    d.items = p.filter(w => l.includes(w)); d.n = d.items.length; d._items = [...d.items]; d._sig = JSON.stringify([d.art, d.n]);
    if (!d.anw || Object.values(KAL_ANW).includes(d.anw)) d.anw = KAL_ANW[d.stufe] || KAL_ANW.viel;
  },
  render(d, c) {
    if (!d.items || !d.items.length) this.gen(d);
    if (Object.values(KAL_ANW).includes(d.anw) && d.anw !== KAL_ANW[d.stufe]) d.anw = KAL_ANW[d.stufe] || KAL_ANW.viel;
    const o = { fam: c.fam, size: c.size }, K = c.size * PT, l = d.items;
    const tb = Math.max(...l.map(w => txtBreite(w, o))), nw = Math.min(c.w * .4, tb + 4), sk = Math.min(1, (nw - 3.5) / tb), on = { ...o, size: c.size * sk };
    const cw = Math.min(11, (c.w - nw) / 12), ms = Math.min(c.size * .8, c.size * .8 * cw / 6), zh = Math.max(cw * .8, K * 1.25 + 3);
    const kh = K * .9 + 3.5, grenze = d.stufe === "alle" ? 1 : 3;
    let svg = `<rect data-bsp="1" x="${r2(nw)}" y="${r2(kh)}" width="${r2(12 * cw)}" height="${r2(zh)}" fill="none" stroke="none"/>`, y = kh;   // Beispiel = ganze erste Zeile
    MON.forEach((m, i) => { svg += S.rect(nw + i * cw, 0, cw, kh, { fill: "#eef1f4", d: .3 }) + txt(nw + i * cw + cw / 2, kh / 2 + K * .3, m, { ...o, size: ms, b: true, anchor: "mitte" }); });
    l.forEach(w => {
      svg += S.rect(0, y, nw, zh, { d: .3 }) + txt(2, y + zh / 2 + K * sk * .33, w, on);
      const v = kalWert(w);
      MON.forEach((_, i) => {
        svg += S.rect(nw + i * cw, y, cw, zh, { d: .3 });
        if (c.loes && v[i] >= grenze) svg += S.rect(nw + i * cw + .8, y + .8, cw - 1.6, zh - 1.6, { fill: FARBE.loes, farbe: "none" }).replace("<rect", `<rect fill-opacity="${d.stufe === "alle" ? (.2 + v[i] * .15).toFixed(2) : .55}"`);
      });
      y += zh;
    });
    svg += txt(0, y + K * .75 + 1.5, "Quelle: Obst- und Gemüsekalender, BZfE (CC BY-NC-SA 4.0)", { ...o, size: c.size * .55, farbe: FARBE.grau });
    return { h: y + K * .75 + 2.5, svg, br: [] };
  },
});

/* ---------- Zucker in Getränken: Zuckerwürfel zeichnen ----------
   Idee aus BZfE, Clevere Durstlöscher, S. 2: Zuckergehalt auf dem Etikett lesen und mit Zuckerwürfeln darstellen.
   Keine Werte vorgegeben (außer Leitungswasser): die Lehrkraft trägt Getränke und Gramm vom Etikett ein. */
const ZUCKER_ANW = "Lies auf dem Etikett, wie viel Zucker in 100 ml ist. Ein Zuckerwürfel wiegt etwa 3 g. Wie viele Würfel sind das? Male sie.";
const zuckerZeilen = d => String(d.liste || "").split("\n").map(z => z.trim()).filter(Boolean).map(z => { const [n, g] = z.split("="); const gr = g != null && g.trim() !== "" ? parseFloat(g.replace(",", ".")) : null; return { n: n.trim(), g: Number.isFinite(gr) ? gr : null }; });
baustein("zucker", {
  name: "Zucker in Getränken", kat: "mathe", versteckt: true, such: "zucker zuckerwürfel getränke etikett gramm durstlöscher limonade saft trinken rechnen teilen",
  ic: "M5 9h6v6H5zM13 9h6v6h-6zM9 3h6v6H9zM9 15h6v6H9z",
  neu: () => ({ anw: ZUCKER_ANW, sym: ["malen"], liste: "Leitungswasser = 0\nLimonade =\nApfelsaft =\nSaftschorle 1 : 3 =\nKakao =", wuerfel: 3, angabe: true }),
  anw: ZUCKER_ANW,
  f: [
    { t: "lang", k: "liste", l: "Getränke (Getränk = Gramm Zucker in 100 ml; leer lassen = selbst ablesen)", zeilen: 6 },
    { t: "zahl", k: "wuerfel", l: "Gramm je Zuckerwürfel", min: 1, max: 6 },
    { t: "an", k: "angabe", l: "Gramm-Werte auf dem Blatt angeben" },
  ],
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, K = c.size * PT, z = zuckerZeilen(d), gw = +d.wuerfel || 3;
    if (!z.length) return { h: 10, svg: txt(0, 6, "Getränke eintragen.", { ...o, farbe: FARBE.grau }), br: [] };
    /* Spalten: feste Breiten, bei schmalem Baustein anteilig (die Würfel-Spalte braucht Platz zum Malen) */
    let nw = Math.min(c.w * .3, Math.max(txtBreite("Getränk", { ...o, b: true }), ...z.map(e => txtBreite(e.n, o))) + 4), gwid = 24, ww = 18, mw = c.w - nw - gwid - ww;
    if (mw < c.w * .3) { nw = c.w * .3; gwid = c.w * .2; ww = c.w * .16; mw = c.w - nw - gwid - ww; }
    const ko = { ...o, size: c.size * .7, b: true }, kopf = ["Getränk", "Zucker in 100 ml", "Würfel", "So viele Zuckerwürfel"];
    const xs = [0, nw, nw + gwid, nw + gwid + ww], bs = [nw, gwid, ww, mw];
    const kh = AB.kopfHoehe(kopf.map((t, i) => [t, bs[i]]), ko, K * 1.6 + 3), zh = Math.max(14, K * 1.3 + 6);
    let svg = "", y = 0;
    kopf.forEach((t, i) => { svg += S.rect(xs[i], 0, bs[i], kh, { fill: "#eef1f4", d: .3 }) + AB.kopfZelle(xs[i], 0, bs[i], kh, t, ko); });
    y = kh;
    z.forEach(e => {
      bs.forEach((b, i) => svg += S.rect(xs[i], y, b, zh, { d: .3 }));
      const fit = (t, w) => ({ ...o, size: Math.min(o.size, (w - 3) / Math.max(1, txtBreite(t, { ...o, size: 1 }))) });
      svg += AB.kopfZelle(0, y, nw, zh, e.n, { ...o, anchor: "links" }, 2);
      const gText = e.g == null ? "" : String(e.g).replace(".", ",") + " g";
      if (e.g != null && d.angabe !== false) svg += txt(nw + gwid / 2, y + zh / 2 + K * .33, gText, { ...fit(gText, gwid), anchor: "mitte" });
      else if (c.loes && e.g != null) svg += txt(nw + gwid / 2, y + zh / 2 + K * .33, gText, { ...fit(gText, gwid), anchor: "mitte", farbe: FARBE.loes });
      if (c.loes && e.g != null) {
        const n = Math.round(e.g / gw), s = Math.min(5, (zh - 4)), proZ = Math.max(1, Math.floor((mw - 3) / (s + 1.2)));
        const nT = !n ? "0" : Math.abs(n * gw - e.g) < 1e-9 ? String(n) : "etwa " + n; svg += txt(nw + gwid + ww / 2, y + zh / 2 + K * .33, nT, { ...o, size: Math.min(o.size, (ww - 2) / txtBreite(nT, { ...o, size: 1 })), anchor: "mitte", farbe: FARBE.loes });
        const zeilen = Math.ceil(n / proZ), ss = Math.min(s, (zh - 2) / Math.max(1, zeilen) - 1);
        for (let i = 0; i < n; i++) { const r = Math.floor(i / proZ), q = i % proZ; svg += S.rect(xs[3] + 2 + q * (ss + 1.2), y + 1.5 + r * (ss + 1), ss, ss, { farbe: FARBE.loes, d: .35, rx: .4 }); }
      }
      y += zh;
    });
    return { h: y, svg, br: [] };
  },
});

/* ---------- Bausteine nach Fach und Thema ---------- */
const BW = [["verbinden", "Bild und Wort verbinden", "M5 4.6a1.4 1.4 0 1 0 .01 0M19 16.6a1.4 1.4 0 1 0 .01 0M7.2 7.1C10.5 8.8 14 14 16.8 16"],
  ["beschriften", "Bilder beschriften", "M3 4h8v8H3zM14 7h7M3 17h18"], ["luecke", "Lückenwörter", "M4 12h3M10 12h4M17 12h3M4 16h16"],
  ["karten", "Memory-Kärtchen", "M3 5h8v10H3zM13 9h8v10h-8z"]];
const ein = satz => BW.map(([modus, name, ic]) => ({ name, typ: "bildwort", ic, d: { satz, modus, n: modus === "karten" ? 6 : 6, ...(modus === "karten" ? { kart: "paare" } : {}) } }));
AB.themenBausteine ||= [];
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "obst-gemuese", themaName: "Obst und Gemüse",
  eintraege: [...ein("obst-zeichnungen").map(e => ({ ...e, name: "Obst: " + e.name })), ...ein("gemuese-zeichnungen").map(e => ({ ...e, name: "Gemüse: " + e.name })),
    { name: "Der Weg der Möhre: Reihenfolge", typ: "ernte", ic: "M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10", d: { modus: "reihe", was: "moehre" } },
    { name: "Richtig Hände waschen: Reihenfolge", typ: "ernte", ic: "M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10", d: { modus: "reihe", was: "haende" } }] });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "saison-region", themaName: "Saison und Region",
  eintraege: [["obst", "Saisonkalender: Obst"], ["gemuese", "Saisonkalender: Gemüse"]].map(([art, name]) => ({ name, typ: "saisonkalender", ic: "M4 5h16v15H4zM4 9h16M8 3v4M16 3v4", d: { art, n: 6 } })) });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "getreide-brot", themaName: "Getreide und Brot",
  eintraege: ein("getreideprodukte") });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "trinken", themaName: "Trinken",
  eintraege: [{ name: "Zucker in Getränken", typ: "zucker", ic: "M5 9h6v6H5zM13 9h6v6h-6zM9 3h6v6H9zM9 15h6v6H9z", d: {} }, { name: "Durstlöscher sortieren", typ: "gruppen", ic: "M3 5h7v7H3zM14 5h7v7h-7zM3 14h7v6H3zM14 14h7v6h-7z", d: { vorlage: "durst", modus: "karten", n: 8 } }] });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "milch", themaName: "Milch",
  eintraege: [{ name: "Aus Milch wird Quark: Reihenfolge", typ: "ernte", ic: "M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10", d: { modus: "reihe", was: "quark" } },
    { name: "Kühlschrank oder nicht?", typ: "gruppen", ic: "M3 5h7v7H3zM14 5h7v7h-7zM3 14h7v6H3zM14 14h7v6h-7z", d: { vorlage: "kuehl", modus: "tabelle", n: 8 } }] });
})();
