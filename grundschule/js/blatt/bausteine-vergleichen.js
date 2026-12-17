/* Arbeitsblatt – Schein und Wirklichkeit: neue Euro-Banknoten (Entwurf „Flüsse und Vögel“, EZB 2026)
   mit der Wirklichkeit vergleichen: Vogel auf dem Schein ↔ echter Vogel, Gebäude auf dem Schein ↔ echtes Gebäude,
   Europa-Serie ↔ neue Serie. Daten und Belege: euro-neu-daten.js. Zwei Bildersätze für „Bild und Wort“ (Vorder- und Rückseiten). */
(() => {
"use strict";
const { txt, satz, S, FARBE, PT, r2, baustein, umbrechen } = AB;
const L = FARBE.loes, GRAU = FARBE.grau;
const D = () => AB.EURO_NEU;
const WERTE = [5, 10, 20, 50, 100, 200];
const note = w => D().noten.find(n => n.wert === +w) || D().noten[0];

/* ---------- Bildersätze für „Bild und Wort“: die zwölf Entwürfe ---------- */
const bw = (f, w, a) => ({ f, w, a });
AB.bildsatz("euro-neu-vorne", {
  name: "Neue Euro-Scheine: Vögel (Vorderseiten)", kat: "Geld", ordner: "bilder/geld/neu/", endung: ".webp", quelle: "Entwurf der EZB (Atelier Goppel-Toperngpong), 2026",
  modi: ["verbinden", "beschriften", "bildwahl", "wortwahl", "karten"], vor: { gr: 46 },
  items: D().noten.map(n => bw(n.wert + "-v", n.vogel.name, n.vogel.artikel)),
});
AB.bildsatz("euro-neu-hinten", {
  name: "Neue Euro-Scheine: Gebäude (Rückseiten)", kat: "Geld", ordner: "bilder/geld/neu/", endung: ".webp", quelle: "Entwurf der EZB (Atelier Goppel-Toperngpong), 2026",
  modi: ["verbinden", "beschriften", "bildwahl", "wortwahl", "karten"], vor: { gr: 46 },
  items: D().noten.map(n => bw(n.wert + "-r", n.gebaeude.inst, "das")),
});

/* ---------- Texte ---------- */
const ANW = {
  vogel: "Vergleiche den Vogel auf dem Schein mit dem echten Vogel.",
  gebaeude: "Vergleiche das Gebäude auf dem Schein mit dem echten Gebäude.",
  serie: "Vergleiche die Europa-Serie mit der neuen Serie.",
};
const FRAGE = {
  vogel: "Was ist auf dem Schein anders als in der Natur?",
  gebaeude: "Warum zeigt der Schein ein echtes Gebäude?",
  serie: "Welche Serie gefällt dir besser und warum?",
};
AB.festeTexte = (AB.festeTexte || []).concat(Object.values(ANW), Object.values(FRAGE));
const euro = w => `${w} €`;

/* ---------- Zeichnen ---------- */
/* Bild in einen Rahmen setzen (mittig, ganz sichtbar); fehlt das Bild: gestrichelter Rahmen mit Hinweis */
function rahmen(x, y, w, h, o, c, loes) {
  let svg = S.rect(x, y, w, h, { fill: "#fff", farbe: FARBE.hell, d: .25, rx: 1.2 });
  if (o && o.src) {
    const f = Math.min((w - 2) / o.w, (h - 2) / o.h), bw2 = o.w * f, bh2 = o.h * f;
    svg += S.bild(o.src, x + (w - bw2) / 2, y + (h - bh2) / 2, bw2, bh2);
  } else {
    svg += S.rect(x, y, w, h, { d: .3, rx: 1.5, strich: "1.5 1" });
    svg += txt(x + w / 2, y + h / 2 + 1, "Foto aufkleben oder zeichnen", { fam: c.fam, size: c.size * .72, anchor: "mitte", farbe: GRAU, ohneHilfe: true });
  }
  return svg;
}
/* Schreibzeilen mit (rotem) Lösungstext; Rückgabe: Höhe */
function zelle(x, y, w, zeilen, text, c, lh) {
  const fs = Math.min(c.size, 5.2 / PT) * .92;
  const lz = text ? umbrechen(text, w - 1, { fam: c.fam, size: fs }) : [];
  const n = Math.max(zeilen, lz.length);
  let svg = "";
  for (let i = 0; i < n; i++) svg += S.linie(x, y + (i + 1) * lh - 1.6, x + w, y + (i + 1) * lh - 1.6, { d: .25, farbe: FARBE.hell });
  if (c.loes) lz.forEach((z, i) => { svg += txt(x + .5, y + (i + 1) * lh - 2.4, z, { fam: c.fam, size: fs, farbe: L, ohneHilfe: true }); });
  return { svg, h: n * lh };
}
const kopf = (x, y, w, t, c) => txt(x, y, t, { fam: c.fam, size: c.size * .8, b: true, farbe: GRAU, ohneHilfe: true });
const klein = (x, y, w, t, c) => satz(t, { w, fam: c.fam, size: c.size * .62, farbe: GRAU, x0: x, y0: y, ohneHilfe: true });

/* Zeilen einer Tabelle: [Beschriftung, links, rechts, Zeilen] – links/rechts: Text (Lösung) oder null (nur Linien), "-" = Spalte leer.
   Eine Spalte (rechts === undefined): volle Breite */
function tabelle(rows, y0, c, spalten) {
  const lh = 7.6, lw = 40, g = 3, bw2 = (c.w - lw - g * (spalten - 1)) / spalten;
  let svg = "", y = y0;
  const fs = Math.min(c.size, 5.2 / PT) * .92;
  for (const [t, a, b, z] of rows) {
    const zl = z || 1;
    const bl = umbrechen(t, lw - 2, { fam: c.fam, size: fs, b: true });
    let hh = 0, teile = "";
    if (spalten === 2 && b !== undefined) {
      const A = a === "-" ? { svg: "", h: lh * zl } : zelle(lw, y, bw2, zl, a, c, lh), B = zelle(lw + bw2 + g, y, bw2, zl, b, c, lh);
      teile = A.svg + B.svg; hh = Math.max(A.h, B.h);
    } else {
      const A = zelle(lw, y, c.w - lw, zl, a, c, lh); teile = A.svg; hh = A.h;
    }
    hh = Math.max(hh, bl.length * lh);
    bl.forEach((z2, i) => { svg += txt(0, y + (i + 1) * lh - 2.4, z2, { fam: c.fam, size: fs, b: true, ohneHilfe: true }); });
    svg += teile; y += hh + 2.2;
  }
  return { svg, h: y - y0 - 2.2 };
}

function quelleZeile(t, y, c) { const q = klein(0, y, c.w, t, c); return { svg: q.svg, h: q.h }; }

baustein("scheinwirklich", {
  name: "Schein und Wirklichkeit", kat: "sache", such: "euro neue banknoten scheine geld vergleichen vogel vögel gebäude eu institutionen europa serie wirklichkeit eisvogel storch mauerläufer basstölpel säbelschnäbler bienenfresser",
  ic: "M3 7h8v10H3zM13 7h8v10h-8zM5.5 12h3M15.5 12h3M7 4.5h0M17 4.5h0",
  neu: () => ({ anw: ANW.vogel, modus: "vogel", wert: "10", alter: "alt", gleich: true, frage: false, fz: 2, frageText: FRAGE.vogel }),
  anw: ANW.vogel,
  f: [
    { t: "wahl", k: "modus", l: "Vergleich", o: [["vogel", "Vogel"], ["gebaeude", "Gebäude"], ["serie", "Alte und neue Serie"]], gen: true },
    { t: "wahl", k: "wert", l: "Schein", o: WERTE.map(w => [String(w), euro(w)]), gen: true },
    { t: "wahl", k: "alter", l: "Foto", o: [["alt", "Männchen"], ["jung", "Jungvogel"]], wenn: d => d.modus === "vogel" && String(d.wert) === "10" },
    { t: "an", k: "gleich", l: "Zeilen „gleich“ und „anders“", gen: true },
  ],
  gen(d) {
    const m = d.modus in ANW ? d.modus : "vogel";
    if (!d.anw || Object.values(ANW).includes(d.anw)) d.anw = ANW[m];
    if (!d.frageText || Object.values(FRAGE).includes(d.frageText)) d.frageText = FRAGE[m];
  },
  render(d, c) {
    if (!(d.modus in ANW)) d.modus = "vogel";
    const n = note(d.wert), m = d.modus, E = D();
    const iw = Math.min(86, (c.w - 8) / 2), ih = iw * 9 / 16, x2 = c.w - iw;
    let svg = "", y = 0;
    const vorne = E.ordner + n.wert + "-v.webp", hinten = E.ordner + n.wert + "-r.webp";
    const bildLinks = m === "gebaeude" ? hinten : m === "serie" ? `bilder/geld/${n.wert}euro.webp` : vorne;
    const bildRechts = m === "gebaeude" ? n.gebaeude.foto : m === "serie" ? { src: vorne, w: 960, h: 540 } : (d.alter === "jung" && n.vogel.fotoJung) || n.vogel.foto;
    const t1 = m === "serie" ? E.serien.alt.name : "Auf dem Schein", t2 = m === "serie" ? E.serien.neu.name + " (Entwurf)" : "In Wirklichkeit";
    svg += kopf(0, y + 3.6, iw, t1, c) + kopf(x2, y + 3.6, iw, t2, c); y += 6;
    /* links immer 16:9 – die Europa-Serie hat andere Maße: eigenes Verhältnis nach Bundesbank-Größen */
    const rl = m === "serie" ? E.serien.alt.groesse[n.wert].match(/\d+/g).map(Number) : [16, 9];
    const lh2 = m === "serie" ? iw * rl[1] / rl[0] : ih, hMax = Math.max(lh2, ih);
    svg += S.bild(bildLinks, 0, y + (hMax - lh2) / 2, iw, lh2) + S.rect(0, y + (hMax - lh2) / 2, iw, lh2, { farbe: "#00000033", d: .15, rx: .4 });
    svg += rahmen(x2, y + (hMax - ih) / 2, iw, ih, bildRechts, c, c.loes);
    y += hMax + 1.2;
    /* Quellen der Bilder, ganz klein */
    const qL = m === "serie" ? "Europa-Serie: Bundesbank" : E.quelleSchein, f = bildRechts && bildRechts.von ? `Foto: ${bildRechts.von}${bildRechts.q ? ", aus " + bildRechts.q : ""}` : m === "serie" ? E.quelleSchein : "";
    const a1 = klein(0, y, iw, qL, c), a2 = f ? klein(x2, y, iw, f, c) : { h: 0, svg: "" };
    svg += a1.svg + a2.svg; y += Math.max(a1.h, a2.h) + 4;
    const br = [y];
    const rows = [];
    if (m === "vogel") {
      const v = n.vogel;
      rows.push(["Wo lebt der Vogel?", v.lebensraum[0].toUpperCase() + v.lebensraum.slice(1), undefined, 2]);
      if (v.groesse) rows.push(["Wie groß ist er?", `${v.groesse} lang`, undefined, 1]);
      rows.push(["Was weißt du noch?", v.extra.join(" "), undefined, 2]);
    } else if (m === "gebaeude") {
      const g = n.gebaeude;
      rows.push(["Wie heißt das Gebäude?", g.name, undefined, 1], ["Wer arbeitet hier?", g.inst, undefined, 1], ["Wo steht es?", g.ort, undefined, 1], ["Was ist besonders?", g.fakten.join(" "), undefined, 2]);
    } else {
      const a = E.serien.alt, ne = E.serien.neu;
      rows.push(["Die Vorderseite zeigt", cap(a.vorne), cap(`${n.vogel.artikel === "der" ? "den" : "die"} ${n.vogel.name} (${n.landschaft})`), 2],
        ["Die Rückseite zeigt", cap(a.hinten), cap(`${n.gebaeude.inst}, ${n.gebaeude.ort.replace(/ \(.*\)$/, "")}`), 2],
        ["Die Farbe ist", n.farbe.toLowerCase() === "grau" ? "Grau" : n.farbe, n.farbe, 1],
        ["Die Größe ist", a.groesse[n.wert], "noch nicht bekannt", 1],
        ["Im Umlauf", `seit ${a.seit[n.wert]}`, cap(ne.seit), 2]);
    }
    const T = tabelle(rows, y, c, 2); svg += T.svg; y += T.h + 4;
    if (d.gleich) {
      const T2 = tabelle([["Das ist gleich:", null, undefined, 2], ["Das ist anders:", null, undefined, 2]], y, c, 1); svg += T2.svg; y += T2.h + 3;
    }
    /* Beleg der Angaben */
    const bel = m === "vogel" ? `Angaben: EZB 2026 (Schein); ${n.vogel.lq} (Lebensraum)${n.vogel.groesse ? "; " + n.vogel.gq + " (Größe)" : ""}; ${n.vogel.eq} (Weiteres)`
      : m === "gebaeude" ? `Angaben: EZB 2026 (Gebäude auf dem Schein); ${n.gebaeude.q}`
      : `Angaben: ${E.serien.alt.q}; ${E.serien.neu.q}`;
    const q = quelleZeile(bel, y, c); svg += q.svg; y += q.h;
    return { h: y, svg, br };
  },
});
function cap(t) { return t ? t[0].toUpperCase() + t.slice(1) : t; }
})();
