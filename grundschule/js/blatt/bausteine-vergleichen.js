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
    svg += S.rect(x, y, w, h, { d: .3, rx: 1.5, strich: "1.5 1", farbe: FARBE.hell });
    svg += txt(x + w / 2, y + h / 2 + 1, "Foto aufkleben oder zeichnen", { fam: c.fam, size: c.size * .66, anchor: "mitte", farbe: "#aab2bb", ohneHilfe: true });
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
const KLAR = "#8b949e", DUNKEL = "#4a5460";   // Quellen leise, Beschriftungen gut lesbar
const kopf = (x, y, w, t, c) => txt(x, y, t, { fam: c.fam, size: c.size * .8, farbe: DUNKEL, ohneHilfe: true });
const klein = (x, y, w, t, c) => satz(t, { w, fam: c.fam, size: Math.max(7, c.size * .46), farbe: KLAR, x0: x, y0: y, ohneHilfe: true });

/* Felder als ruhige Kästen: Beschriftung klein oben im Kasten, Platz zum Schreiben (Linien nur auf Wunsch).
   rows: Zeilen mit je 1–2 Feldern [{l, t, n, wt}] (l Beschriftung, t Lösungstext, n Schreibzeilen, wt Breitenanteil) */
function kaesten(rows, y0, c, linien) {
  const lh = 6.8, g = 3, pad = 2.2, fs = Math.min(c.size, 5.2 / PT) * .9, ls = fs * .8, lk = 6.4;
  let svg = "", y = y0;
  for (const row of rows) {
    const sum = row.reduce((a, f) => a + (f.wt || 1), 0), bw2 = c.w - g * (row.length - 1);
    let x = 0;
    const zz = row.map(f => { const w = bw2 * (f.wt || 1) / sum, lz = f.t ? umbrechen(f.t, w - 2 * pad, { fam: c.fam, size: fs }) : []; const r = { f, x, w, lz, n: Math.max(f.n || 1, c.loes ? lz.length : 0) }; x += w + g; return r; });
    const hh = lk + Math.max(...zz.map(z => z.n)) * lh + 0.8;
    for (const z of zz) {
      svg += S.rect(z.x, y, z.w, hh, { fill: "none", farbe: FARBE.hell, d: .25, rx: 1.6 });
      svg += txt(z.x + pad, y + 4.7, z.f.l, { fam: c.fam, size: ls, farbe: DUNKEL, ohneHilfe: true });
      if (linien) for (let k = 0; k < z.n; k++) svg += S.linie(z.x + pad, y + lk + (k + 1) * lh - 1.6, z.x + z.w - pad, y + lk + (k + 1) * lh - 1.6, { d: .2, farbe: FARBE.hell });
      if (c.loes) z.lz.forEach((l, k) => { svg += txt(z.x + pad, y + lk + (k + 1) * lh - 2.4, l, { fam: c.fam, size: fs, farbe: L, ohneHilfe: true }); });
    }
    y += hh + g;
  }
  return { svg, h: y - y0 - g };
}

function quelleZeile(t, y, c) { const q = klein(0, y, c.w, t, c); return { svg: q.svg, h: q.h }; }

baustein("scheinwirklich", {
  name: "Schein und Wirklichkeit", kat: "sache", such: "euro neue banknoten scheine geld vergleichen vogel vögel gebäude eu institutionen europa serie wirklichkeit eisvogel storch mauerläufer basstölpel säbelschnäbler bienenfresser",
  ic: "M3 7h8v10H3zM13 7h8v10h-8zM5.5 12h3M15.5 12h3M7 4.5h0M17 4.5h0",
  neu: () => ({ anw: ANW.vogel, modus: "vogel", wert: "10", alter: "alt", gleich: false, mehr: false, linien: false, frage: false, fz: 2, frageText: FRAGE.vogel }),
  anw: ANW.vogel,
  f: [
    { t: "wahl", k: "modus", l: "Vergleich", o: [["vogel", "Vogel"], ["gebaeude", "Gebäude"], ["serie", "Alte und neue Serie"]], gen: true },
    { t: "wahl", k: "wert", l: "Schein", o: WERTE.map(w => [String(w), euro(w)]), gen: true },
    { t: "wahl", k: "alter", l: "Foto", o: [["alt", "Männchen"], ["jung", "Jungvogel"]], wenn: d => d.modus === "vogel" && String(d.wert) === "10" },
    { t: "an", k: "gleich", l: "Felder „gleich“ und „anders“", gen: true },
    { t: "an", k: "mehr", l: "Weitere Felder", gen: true, wenn: d => d.modus !== "serie" },
    { t: "an", k: "linien", l: "Linien in den Feldern", gen: true },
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
    const rows = [], cap1 = x => cap(x);
    const U = t => t[0].toUpperCase() + t.slice(1);
    if (m === "vogel") {
      const v = n.vogel;
      rows.push(v.groesse ? [{ l: "Wo lebt der Vogel?", t: U(v.lebensraum), n: 2, wt: 2 }, { l: "Wie groß ist er?", t: `${v.groesse} lang`, n: 2 }] : [{ l: "Wo lebt der Vogel?", t: U(v.lebensraum), n: 2 }]);
      if (d.mehr) rows.push([{ l: "Was weißt du noch?", t: v.extra.join(" "), n: 2 }]);
    } else if (m === "gebaeude") {
      const g = n.gebaeude;
      rows.push([{ l: "Wie heißt das Gebäude?", t: g.name, n: 1 }, { l: "Wo steht es?", t: g.ort, n: 1 }], [{ l: "Wer arbeitet hier?", t: g.inst, n: 1 }]);
      if (d.mehr) rows.push([{ l: "Was ist besonders?", t: g.fakten.join(" "), n: 2 }]);
    } else {
      const a = E.serien.alt, ne = E.serien.neu;
      const z = (l, t1, t2, k) => [{ l, t: t1, n: k }, { l, t: t2, n: k }];
      rows.push(z("Vorderseite", cap(a.vorne), cap(`${n.vogel.artikel === "der" ? "den" : "die"} ${n.vogel.name} (${n.landschaft})`), 2),
        z("Rückseite", cap(a.hinten), cap(`${n.gebaeude.inst}, ${n.gebaeude.ort.replace(/ \(.*\)$/, "")}`), 2),
        z("Farbe", n.farbe.toLowerCase() === "grau" ? "Grau" : n.farbe, n.farbe, 1),
        z("Größe", a.groesse[n.wert], "noch nicht bekannt", 1),
        z("Im Umlauf", `seit ${a.seit[n.wert]}`, cap(ne.seit), 1));
    }
    if (d.gleich) rows.push([{ l: "Das ist gleich", n: 2 }, { l: "Das ist anders", n: 2 }]);
    const T = kaesten(rows, y, c, d.linien); svg += T.svg; y += T.h + 3;
    /* Quellen: eine leise Zeile */
    const bel = m === "vogel" ? `Quellen: EZB 2026; ${n.vogel.lq}${n.vogel.groesse ? "; " + n.vogel.gq : ""}; ${n.vogel.eq}`
      : m === "gebaeude" ? `Quellen: EZB 2026; ${n.gebaeude.q}`
      : `Quellen: ${[...new Set(`${E.serien.alt.q}; ${E.serien.neu.q}`.split("; "))].join("; ")}`;
    const q = quelleZeile(bel, y, c); svg += q.svg; y += q.h;
    return { h: y, svg, br };
  },
});
function cap(t) { return t ? t[0].toUpperCase() + t.slice(1) : t; }
})();
