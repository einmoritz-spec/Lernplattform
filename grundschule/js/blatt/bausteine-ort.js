/* Arbeitsblatt – Unser Ort (Sachunterricht): Spuren suchen, Straße kartieren, Früher und heute, Viertel planen.
   Aufgabenformate nach Krautter (2016): Unser Ort verändert sich, S. 121 (Spuren), 122 (Bildpaare), 124 (Kartierung), 125–126 (Viertel planen). Zeichnungen: eigene. */
(() => {
"use strict";
const { txt, satz, S, FARBE, PT, r2, baustein, lineatur, LINEATUR, esc } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const fsz = c => c.size * PT, ROT = FARBE.loes, TI = FARBE.tinte;
const g = (x, y, s) => `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`;
const linArt = (d, c) => d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
const zahl = (v, std, a, b) => Math.max(a, Math.min(b, v == null || v === "" || isNaN(+v) ? std : +v));

/* ---------- Zeichenhilfen (Vorlagen in eigenen Einheiten, werden auf Blattbreite skaliert) ---------- */
const F = 'fill="#fff"', G = 'fill="#cfd5da"', D = 'fill="#8f99a3"', d2 = 'stroke-width="2"';
const r = (x, y, w, h, f = F, rx = 0, e = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${f} ${e}/>`;
const p = (d, f = "", e = "") => `<path d="${d}" ${f} ${e}/>`;
const k_ = (x, y, q, f = F, e = "") => `<circle cx="${x}" cy="${y}" r="${q}" ${f} ${e}/>`;
const fl = x => `fill="${x}"`;
/* Zeichnung mit Breite bw in w Millimeter setzen */
const bild = (bw, s, x, y, w) => `<g transform="translate(${r2(x)} ${r2(y)}) scale(${Math.round(w / bw * 1e4) / 1e4})" fill="none" stroke="${TI}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${s}</g>`;
/* Schrift innerhalb einer Zeichnung: Größe in Einheiten der Vorlage */
const wort = (c, x, y, s, px, dick) => `<g stroke="${dick ? TI : "none"}" stroke-width="${dick || 0}">${txt(x, y, s, { fam: c.fam, size: px / PT, anchor: "mitte", ohneHilfe: true })}</g>`;
const QUELLE_F = { t: "an", k: "quelle", l: "Quelle angeben" };
const quelle = (d, c, res, s) => {
  if (d.quelle === false) return res;
  const q = satz("Nach: Krautter (2016), Unser Ort verändert sich, S. " + s, { w: c.w, fam: c.fam, size: c.size * .58, farbe: FARBE.grau, lh: 1.25, x0: 0, y0: res.h + fsz(c) * .6, ohneHilfe: true });
  return { h: res.h + q.h + fsz(c) * .7, svg: res.svg + q.svg, br: res.br };
};
const frage = (text, y, n, d, c, x = 0, w = c.w, loes = "") => { const t = T(text, { w, fam: c.fam, size: c.size, x0: x, y0: y }, c); if (!n) return { svg: t.svg, h: t.h }; const Lz = lineatur(linArt(d, c), w, n); return { svg: t.svg + g(x, y + t.h + 1, Lz.svg + (loes ? AB.loesAufLinien(loes, Lz, linArt(d, c), { ...c, w }) : "")), h: t.h + 1 + Lz.h }; };
const rot = (c, x, y, s, o = {}) => txt(x, y, s, { fam: c.fam, size: c.size * .85, farbe: ROT, ...o });
const lin = (x1, y, x2) => S.linie(x1, y, x2, y, { farbe: FARBE.grau, d: .35 });

/* =====================================================================
   1. Spuren suchen (S. 121)
   ===================================================================== */
const BODEN = p("M8 122H172");
const SPUREN = {
  kran: ["Baustelle mit Kran", () => BODEN + r(20, 72, 66, 50) + r(28, 82, 14, 14, G) + r(50, 82, 14, 14, G) + p("M20 72V58M36 72V60M52 72V58M68 72V60M86 72V58", "", d2) +
    p("M124 122V20M138 122V20M124 106L138 92L124 78L138 64L124 50L138 36L124 24", "", d2) + p("M112 122H150") + p("M36 20H164M124 20L131 6L138 20M131 6L52 20M131 6L158 20") + r(148, 20, 14, 13, D) + p("M56 20V42", "", d2) + r(46, 42, 20, 9, G)],
  leer: ["Zu vermieten", c => BODEN + r(24, 18, 132, 104) + r(24, 18, 132, 20, G) + r(36, 50, 66, 56) + p("M42 58L58 50M42 72L66 50", "", 'stroke="#aab2b9" stroke-width="2"') + r(116, 50, 28, 72) + k_(121, 88, 1.6, fl(TI)) + r(42, 60, 54, 36, F, 2) + wort(c, 69, 76, "zu", 11) + wort(c, 69, 89, "vermieten", 11)],
  schild: ["Bauschild", c => BODEN + p("M46 122V84M134 122V84") + r(26, 16, 128, 68, F, 3) + p("M40 72V50L58 38L76 50V72ZM76 72V44H100V72M100 72V54H122V72", "", d2) + p("M50 72V60H58V72M83 52H92M83 61H92M107 62H114", "", 'stroke-width="1.8"') + wort(c, 90, 31, "Hier entsteht …", 12) + p("M14 122q3-9 6 0M150 122q3-9 6 0M158 122q3-7 6 0", "", d2)],
  geruest: ["Haus mit Gerüst", () => BODEN + p("M46 122V52L90 22L134 52V122Z", F) + r(62, 66, 16, 20, G) + r(102, 66, 16, 20, G) + r(82, 96, 18, 26, G) + p("M34 122V34M58 122V34M90 122V34M122 122V34M146 122V34M28 92H152M28 60H152", "", d2) + p("M34 92L58 60M122 92L146 60M34 122L58 92M122 122L146 92", "", 'stroke-width="1.6"')],
  schliesst: ["Geschäft schließt", c => BODEN + p("M26 38V122H154V38", F) + p("M20 38L28 18H152L160 38Z", F) + p("M46 38L51 18M72 38L75 18M108 38L105 18M134 38L129 18", "", d2) + p("M20 38q7 9 14 0q7 9 13 0q7 9 13 0q7 9 15 0q7 9 15 0q7 9 15 0q7 9 13 0q7 9 13 0q7 9 13 0q7 9 16 0", F, d2) + r(34, 56, 72, 50) + r(118, 56, 28, 66) + k_(123, 92, 1.6, fl(TI)) + r(44, 64, 52, 34, G, 2) + wort(c, 70, 79, "Wir", 10.5) + wort(c, 70, 91, "schließen", 10.5)],
  strasse: ["Straßenbaustelle", () => BODEN + p("M8 122L52 60H128L172 122Z", G) + p("M90 66V74M90 82V92M90 102V116", "", 'stroke="#fff" stroke-width="4"') + p("M36 104H76M40 90H76M42 112V84M72 112V84") + p("M44 90l6 14M54 90l6 14M64 90l6 14", "", d2) + p("M126 116L136 78L146 116Z", F) + p("M131 98H141M128.500 108H143.500M120 116H152", "", d2) + p("M104 58V34") + p("M104 3L127 40H81Z", F) + k_(100, 15, 2.6, fl(TI), 'stroke-width="1"') + p("M100 20L98 28L94 35M98 28L102 35M100 21L106 25M103 21L112 33", "", 'stroke-width="2.4"') + p("M108 36c2-6 10-5 12 0Z", fl(TI), 'stroke-width="1"')],
};
const SP_ANW = "Wo verändert sich euer Ort? Geht los und sucht Spuren.", SP_EIGEN = "Diese Spur haben wir selbst entdeckt:";
const auswahl = (k, l, liste, sp = 2) => ({ t: "eigen", k, l, html: d => { const an = new Set(d[k] || []); return `<div class="ab-seg mehr raster" style="--sp:${sp}" data-mehrliste="${k}">${liste.map(([v, n]) => `<button data-v="${v}" class="${an.has(v) ? "an" : ""}">${n}</button>`).join("")}</div>`; } });
AB.festeTexte = [...(AB.festeTexte || []), "Wo?", SP_EIGEN];
baustein("ortspuren", {
  name: "Spuren suchen im Ort", kat: "sache", versteckt: true, such: "ort veränderung spuren spurensuche lerngang baustelle leerstand bauschild gerüst stadt dorf erkunden",
  ic: "M10.500 4a6.500 6.500 0 1 0 .01 0M15.300 15.300L20 20",
  neu: () => ({ anw: SP_ANW, sym: ["schreiben"], items: Object.keys(SPUREN), wo: true, eigen: true, quelle: true }),
  anw: SP_ANW,
  f: [
    auswahl("items", "Bilder", Object.entries(SPUREN).map(([v, s]) => [v, s[0]])),
    { t: "an", k: "wo", l: "Zeilen „Wo?“" },
    { t: "an", k: "eigen", l: "Feld für eine eigene Spur" },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.eigen !== false },
    QUELLE_F,
  ],
  render(d, c) {
    const liste = Object.keys(SPUREN).filter(x => (d.items || []).includes(x)), sp = c.w >= 140 ? 3 : 2, gap = c.w >= 140 ? 6 : 4, w = (c.w - gap * (sp - 1)) / sp, bh = w * 130 / 180;
    let y = 0, svg = ""; const br = [];
    for (let i = 0; i < liste.length; i += sp) {
      let h = bh;
      liste.slice(i, i + sp).forEach((x, j) => {
        const x0 = j * (w + gap); svg += bild(180, SPUREN[x][1](c), x0, y, w);
        if (d.wo !== false) {
          const eng = c.w < 120, s = 5.2, q = T("Wo?", { w: w - s - 3, fam: c.fam, size: c.size, x0: x0 + s + 2.5, y0: y + bh + 2 }, c), by = y + bh + 2 + fsz(c) * 1.05;
          svg += S.rect(x0 + .2, by - s + .8, s, s, { farbe: TI, d: .4, rx: .9 }) + q.svg + lin(x0 + s + 2.5 + txt_b("Wo?", c) + 2.5, by + .8, x0 + w) + (eng ? "" : lin(x0, by + 10.5, x0 + w));
          h = Math.max(h, bh + 2 + fsz(c) * 1.05 + (eng ? 1.5 : 12));
        }
      });
      const ab = c.w < 120 ? 3.5 : 6; y += h + ab; br.push(y - ab / 2);
    }
    if (d.eigen !== false) {
      const eng = c.w < 140, bw = eng ? c.w : c.w * .4, hh = eng ? 28 : 46;
      svg += S.rect(.2, y + .2, bw - .4, hh, { farbe: FARBE.grau, d: .45, rx: 2.5, strich: "2 1.6" });
      const x = eng ? 0 : bw + 7, yy = eng ? y + hh + 3 : y + 2, q = frage(SP_EIGEN, yy, eng ? 1 : 3, d, c, x, c.w - x);
      svg += q.svg; y = Math.max(y + hh, yy + q.h) + 1; br.push(y);
    } else y -= 4;
    return quelle(d, c, { h: y, svg, br }, "121");
  },
});
const txt_b = (t, c) => AB.txtBreite(t, { fam: c.fam, size: c.size });

/* =====================================================================
   2. Straße kartieren (S. 124)
   ===================================================================== */
const ST_ANW = "Was ist in den Häusern? Erfindet eine Legende und malt den Plan aus.";
const ST = { name: "Straße:", leg: "Unsere Legende", anz: "Anzahl", frage: "Was fällt euch auf?" };
AB.festeTexte.push(...Object.values(ST));
/* n Häuser auf vier Straßenseiten-Abschnitte verteilen (Kreuzung bei x 476–532) */
function strasse(c, n) {
  let s = r(0, 150, 784, 70, fl("#e6e9ec"), 0, 'stroke="none"') + r(476, 0, 56, 370, fl("#e6e9ec"), 0, 'stroke="none"') + p("M0 150H476V0M532 0V150H784M0 220H476V370M532 370V220H784", "", d2) + p("M14 185H462M546 185H770", "", 'stroke="#fff" stroke-width="4" stroke-dasharray="22 16"');
  const oben = Math.ceil(n / 2), unten = n - oben; let nr = 1;
  const HOCH = [112, 98, 118, 92, 104, 116], HU = [104, 116, 96, 110, 92, 116];
  [[oben, true], [unten, false]].forEach(([m, o]) => {
    const li = m <= 1 ? m : Math.max(1, Math.min(m - 1, Math.round(m * 462 / 700))), re = m - li;
    [[14, 462, li], [550, 220, re]].forEach(([x0, W, a]) => {
      if (!a) return;
      const w = Math.min(150, (W - (a - 1) * 0) / a);
      for (let i = 0; i < a; i++) {
        const h = (o ? HOCH : HU)[(nr - 1) % 6], bw = w - (i % 2 ? 12 : 4), x = x0 + i * w, y = o ? 132 - h + (i % 3 === 1 ? 0 : 0) : 238;
        const yy = o ? y + h : y;
        s += r(x, y, bw, h) + p(`M${x + bw / 2 - 9} ${yy}H${x + bw / 2 + 9}`, "", 'stroke="#fff" stroke-width="5"') + p(`M${x + bw / 2 - 9} ${yy}v${o ? -9 : 9}M${x + bw / 2 + 9} ${yy}v${o ? -9 : 9}`, "", d2) + wort(c, x + bw / 2, y + h / 2 + (o ? 5 : 18), String(nr), 30);
        nr++;
      }
    });
  });
  return s;
}
baustein("ortstrasse", {
  name: "Straße kartieren", kat: "sache", versteckt: true, such: "straße kartieren karte plan legende geschäfte häuser läden ort erkunden zählen",
  ic: "M3 9h18M3 15h18M10 3v18M14 3v18",
  neu: () => ({ anw: ST_ANW, sym: ["malen"], haeuser: 12, legende: 8, anzahl: true, frage: true, zeilen: 2, quelle: true }),
  anw: ST_ANW,
  f: [
    { t: "zahl", k: "haeuser", l: "Häuser", min: 4, max: 12 },
    { t: "zahl", k: "legende", l: "Felder der Legende", min: 2, max: 10 },
    { t: "an", k: "anzahl", l: "Kästchen für die Anzahl" },
    { t: "an", k: "frage", l: "Frage am Schluss" },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen", min: 1, max: 6, wenn: d => d.frage !== false },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.frage !== false },
    QUELLE_F,
  ],
  render(d, c) {
    let y = 0, svg = ""; const br = [];
    const q = T(ST.name, { w: c.w * .5, fam: c.fam, size: c.size, x0: 0, y0: 0 }, c); svg += q.svg + lin(txt_b(ST.name, c) + 4, fsz(c) * 1.2, c.w); y = q.h + 4;
    svg += bild(784, strasse(c, zahl(d.haeuser, 12, 4, 12)), 0, y, c.w); y += c.w * 370 / 784 + 6; br.push(y - 3);
    const n = zahl(d.legende, 8, 2, 10), sp = c.w >= 120 ? 2 : 1, gap = 10, w = (c.w - gap * (sp - 1)) / sp, je = Math.ceil(n / sp), zh = 11.5, anz = d.anzahl !== false;
    for (let s = 0; s < sp; s++) {
      const x = s * (w + gap), k = T(ST.leg, { w: w - (anz ? 17 : 0), fam: c.fam, size: c.size * .85, x0: x, y0: y }, c);
      if (!s) svg += k.svg;
      if (anz) svg += T(ST.anz, { w: 20, fam: c.fam, size: c.size * .85, x0: x + w - 20, y0: y, align: "mitte" }, c).svg;
    }
    y += fsz(c) * 1.7;
    for (let i = 0; i < n; i++) {
      const s = Math.floor(i / je), z = i % je, x = s * (w + gap), yy = y + z * zh;
      svg += S.rect(x + .2, yy + 1.5, 8, 8, { farbe: TI, d: .45, rx: 1.4 }) + lin(x + 11, yy + 9.5, x + w - (anz ? 23 : 0));
      if (anz) svg += S.rect(x + w - 17, yy + 1, 14, 9, { farbe: FARBE.grau, d: .35, rx: 1.2 });
    }
    y += je * zh + 2; br.push(y);
    if (d.frage !== false) { y += 4; const f = frage(ST.frage, y, zahl(d.zeilen, 2, 1, 6), d, c); svg += f.svg; y += f.h; }
    return quelle(d, c, { h: y, svg, br }, "124");
  },
});

/* =====================================================================
   3. Früher und heute (S. 122)
   ===================================================================== */
const baum = (x, y, k) => p(`M${x} ${y}V${y - 30 * k}M${x} ${y - 22 * k}L${x + 7 * k} ${y - 32 * k}`, "", `stroke-width="${2.4 + 1.6 * k}"`) + p(`M${x - 16 * k} ${y - 30 * k}c${-14 * k} ${-4 * k} ${-12 * k} ${-22 * k} ${2 * k} ${-23 * k}c${1 * k} ${-17 * k} ${27 * k} ${-17 * k} ${29 * k} 0c${14 * k} ${1 * k} ${15 * k} ${19 * k} ${1 * k} ${23 * k}c${-9 * k} ${6 * k} ${-23 * k} ${6 * k} ${-32 * k} 0Z`, G);
function platz(neu) {
  let s = "";
  s += p("M222 150V104L262 84L302 104V150Z", F) + p("M190 150V62H222V150Z", F) + p("M186 62L206 14L226 62Z", G) + p("M206 14V4M202 8H210", "", d2) + k_(206, 78, 8, F, d2) + p("M206 78V73M206 78L209.500 80", "", 'stroke-width="1.6"') + p("M201 108v-8a5 5 0 0 1 10 0v8Z", G, d2) + p("M236 134v-14a6 6 0 0 1 12 0v14ZM276 134v-14a6 6 0 0 1 12 0v14Z", G, d2) + p("M198 150v-14a8 8 0 0 1 16 0v14", F, d2);
  s += p("M16 66L58 34L100 66Z", G) + r(20, 66, 76, 84) + p("M20 106H96M20 66L38 106M96 66L78 106M38 66V106M78 66V106", "", d2) + r(50, 76, 17, 20, G, 0, d2);
  if (neu) s += r(26, 114, 40, 28, G, 1, d2) + r(74, 114, 16, 36, F, 0, d2) + p("M18 106H98L102 114H14Z", F, d2) + p("M42 60L50 47H66L74 60ZM46 53.500H70M53 47L50 60M58 47V60M63 47L66 60", D, 'stroke-width="1.6"');
  else s += r(28, 116, 16, 18, G, 0, d2) + p("M50 150V116H68V150M59 116V150", F, d2) + r(74, 116, 16, 18, G, 0, d2) + p("M74 44V28H84V51", F, d2) + p("M79 22c-5-5 4-7 0-13", "", 'stroke="#8f99a3" stroke-width="2"');
  if (neu) {
    s += r(318, 46, 104, 104);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) s += r(328 + i * 24, 56 + j * 24, 15, 14, G, 0, 'stroke-width="1.8"');
    s += r(326, 112, 56, 30, G, 1, d2) + r(392, 108, 22, 42, F, 0, d2) + p("M403 108V150", "", d2);
  } else s += p("M326 104L368 78L410 104Z", G) + r(332, 104, 72, 46) + p("M352 150V118H384V150M352 118L384 150M384 118L352 150", F, d2) + p("M404 118H424V150M404 118L424 118", F, d2);
  s += p("M4 150H436");
  if (neu) {
    s += p("M4 172H436M4 226H436", "", d2) + p("M20 199H420", "", 'stroke="#8f99a3" stroke-width="3" stroke-dasharray="22 18"');
    s += baum(140, 152, 1.55);
    s += r(232, 166, 122, 42, F, 6);
    for (let i = 0; i < 4; i++) s += r(240 + i * 20, 173, 16, 14, G, 2, 'stroke-width="1.8"');
    s += r(322, 172, 14, 34, F, 1, 'stroke-width="1.8"') + p("M354 176h-12v14h12", G, 'stroke-width="1.8"') + p("M232 195H322", "", 'stroke-width="1.8"') + k_(258, 209, 8) + k_(258, 209, 2.4) + k_(312, 209, 8) + k_(312, 209, 2.4);
    s += k_(56, 206, 11) + k_(90, 206, 11) + p("M56 206L66 188H82L90 206M66 188L74 206H56M74 206L82 188M80 182H87M61 184H70M82 188L80 182M66 188L65 184", "", 'stroke-width="2.2"');
    s += p("M310 150V98c0-6 14-6 14 0", "", 'stroke-width="2.4"') + p("M318 98h12l-2 6h-8Z", G, 'stroke-width="1.8"');
  } else {
    /* Kopfsteinpflaster */
    [170, 190, 228].forEach((y, j) => { for (let x = 14, i = 0; x < 420; x += 36, i++) s += p(`M${x + ((i * 7 + j * 5) % 11) - 5} ${y}q7-7 14 0`, "", 'stroke="#aab2b9" stroke-width="2"'); });
    s += baum(140, 152, .72);
    s += '<g transform="translate(66 26)">' + r(36, 176, 44, 16, F, 2) + p("M44 176V150H54V176Z", F, 'stroke-width="2.2"') + p("M44 156H34V163M54 153L68 148L72 160M42 150H56L49 143Z", "", 'stroke-width="2.2"') + "</g>";
    s += p("M172 150V106M166 150H178", "", 'stroke-width="2.4"') + p("M165 90H179L176 106H168ZM163 90L172 82L181 90Z", G, 'stroke-width="1.8"');
    s += p("M210 176H262V200H216Z", F) + p("M210 176C206 164 214 154 230 154H250V176", G) + k_(224, 206, 14) + k_(256, 208, 11) + p("M224 192V220M210 206H238M214 196L234 216M234 196L214 216M256 197V219M245 208H267", "", 'stroke-width="1.6"') + p("M264 192L300 188", "", 'stroke-width="2.2"');
    s += p("M300 180C312 176 330 178 338 178C344 172 346 162 352 156L356 151L358 156C364 158 369 164 372 168L368 174L359 171C356 180 354 188 350 192L352 220H346L343 198C332 201 322 201 312 198L309 220H303L304 198C298 192 297 186 300 180Z", F) + p("M300 182C292 186 293 196 294 204M348 162C343 166 340 172 337 177M322 199L320 220M334 199L336 220", "", 'stroke-width="2.2"') + k_(361, 163, 1.2, fl(TI), 'stroke-width="1"');
  }
  return s;
}
const FH_ANW = { zeichnung: "Vergleiche die Bilder.", fotos: "Vergleiche die Fotos." };
const FH = { alt: "früher", neu: "heute", gleich: "Das ist gleich geblieben:", anders: "Das hat sich verändert:", frage: "Was davon ändert sich schnell? Was dauert lange?" };
const FH_L = { gleich: ["die Kirche", "Fachwerkhaus"], anders: ["Pumpe weg, Straße geteert", "Bus und Rad statt Kutsche", "Wohnhaus statt Scheune", "Laden im Fachwerkhaus", "Baum größer"], frage: "Schnell: z. B. ein neuer Laden.\nLange: ein Baum wächst." };
AB.festeTexte.push(...Object.values(FH));
const fhAnw = d => { const a = FH_ANW[d.modus === "fotos" ? "fotos" : "zeichnung"]; if (!d.anw || Object.values(FH_ANW).includes(d.anw)) d.anw = a; };
const fotoWahl = { t: "eigen", k: "bilder", l: "Eigene Fotos (früher, heute)", wenn: d => d.modus === "fotos", html: d => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${["Früher", "Heute"].map((n, i) => { const b = (d.bilder || [])[i]; return `<div style="display:flex;flex-direction:column;gap:6px"><b style="font-weight:600">${n}</b>${b?.src ? `<img src="${esc(b.src)}" alt="" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px">` : ""}<button class="knopf" data-a="bgHoch" data-i="${i}">Hochladen</button><button class="knopf" data-a="bgGalerie" data-i="${i}">Galerie</button>${b?.src ? `<button class="knopf" data-a="bgWeg" data-i="${i}">Entfernen</button>` : ""}</div>`; }).join("")}</div>` };
baustein("fruehheute", {
  name: "Früher und heute vergleichen", kat: "sache", versteckt: true, such: "früher heute vergleichen bildpaar ort wandel verändert gleich geblieben fotos",
  ic: "M3 5h8v14H3zM13 5h8v14h-8zM6 9h2M16 9h2",
  neu: () => ({ anw: FH_ANW.zeichnung, sym: ["schreiben"], modus: "zeichnung", lage: "neben", zeilen: 5, frage: true, quelle: true, bilder: [] }),
  anw: FH_ANW.zeichnung,
  f: [
    { t: "wahl", k: "modus", l: "Bilder", o: [["zeichnung", "Zeichnung"], ["fotos", "Eigene Fotos"]], gen: true },
    fotoWahl,
    { t: "wahl", k: "lage", l: "Anordnung", o: [["neben", "Nebeneinander"], ["unter", "Groß untereinander"]], std: "neben" },
    { t: "zahl", k: "zeilen", l: "Zeilen je Kasten", min: 0, max: 8 },
    { t: "an", k: "frage", l: "Frage am Schluss" },
    { t: "lin", k: "lin", l: "Lineatur" },
    QUELLE_F,
  ],
  gen: fhAnw,
  render(d, c) {
    let y = 0, svg = ""; const br = [];
    const foto = d.modus === "fotos", neben = d.lage !== "unter" && c.w >= 120, gap = 6, w = neben ? (c.w - gap) / 2 : c.w;
    const paar = [0, 1].map(i => (d.bilder || [])[i]);
    const ra = foto ? Math.min(.8, Math.max(.6, Math.min(...paar.map(b => b?.ratio || .7)))) : 236 / 440, bh = w * ra;
    let lh = 0, yu = y;
    [0, 1].forEach(i => {
      const x = neben ? i * (w + gap) : 0, yy = neben ? y : yu;
      if (foto) {
        const b = paar[i];
        if (b?.src) { const rb = b.ratio || .75; let bw = w, hh = w * rb; if (hh > bh) { hh = bh; bw = bh / rb; } svg += S.bild(b.src, x + (w - bw) / 2, yy + (bh - hh) / 2, bw, hh) + S.rect(x, yy, w, bh, { farbe: TI, d: .45, rx: 1.5 }); }
        else svg += S.rect(x + .2, yy, w - .4, bh, { farbe: FARBE.grau, d: .45, rx: 2, strich: "2 1.6" });
      } else svg += bild(440, platz(i), x + 1, yy + 1, w - 2) + S.rect(x + .2, yy, w - .4, bh + 2, { farbe: TI, d: .5, rx: 2 });
      const lab = T(i ? FH.neu : FH.alt, { w, fam: c.fam, size: c.size, x0: x, y0: yy + bh + 3, align: "mitte" }, c); svg += lab.svg;
      lh = Math.max(lh, lab.h);
      if (!neben) { yu = yy + bh + 3 + lab.h + 3; br.push(yu - 1.5); }
    });
    y = (neben ? y + bh + 3 + lh + 3 : yu) + 2; br.push(y - 1);
    const nw = zahl(d.zeilen, 5, 0, 8), n = c.w < 110 ? Math.ceil(nw * .6) : nw, sp = c.w >= 110 ? 2 : 1, kw = (c.w - gap * (sp - 1)) / sp, loes = c.loes && !foto;
    let kx = 0, ky = y, hmax = 0;
    [["gleich", FH.gleich], ["anders", FH.anders]].forEach(([art, t], i) => {
      const pad = 3, teile = FH_L[art], l = loes && n ? (teile.length <= n ? teile.join("\n") : teile.join(", ")) : "";
      const q = frage(t, ky + pad, n, d, c, kx + pad, kw - 2 * pad, l), h = q.h + 2 * pad + 1;
      hmax = Math.max(hmax, h); svg += q.svg;
      if (sp === 2) kx += kw + gap; else { svg += S.rect(.2, ky, c.w - .4, h, { farbe: FARBE.grau, d: .45, rx: 2.5 }); ky += h + 4; br.push(ky - 2); }
    });
    if (sp === 2) { svg += S.rect(.2, y, kw - .4, hmax, { farbe: FARBE.grau, d: .45, rx: 2.5, fill: "none" }) + S.rect(kw + gap, y, kw - .2, hmax, { farbe: FARBE.grau, d: .45, rx: 2.5, fill: "none" }); y += hmax; br.push(y + 1); }
    else y = ky - 4;
    if (d.frage !== false) {
      y += 5; const f = frage(FH.frage, y, c.w < 110 && !loes ? 1 : 2, d, c, 0, c.w, loes ? FH_L.frage : ""); svg += f.svg; y += f.h;
    }
    return quelle(d, c, { h: y, svg, br }, "122");
  },
});

/* =====================================================================
   4. Viertel planen (S. 125–126)
   ===================================================================== */
const BUNT = { um: "#eef0f2", gras: "#cfe3c0", wasser: "#b5d7ea", dach: "#f3c9ad", dachs: "#e3a987", bes: "#fbe6a6", besS: "#f0d078", weg: "#f4ead6", platz: "#f4ead6", krone: "#a9cc93", beet: "#dcc7a4", bo: "#eef6e8" };
const SW = { um: "#eef0f2", gras: "#e4e8eb", wasser: "#cfd5da", dach: "#fff", dachs: "#cfd5da", bes: "#c3cad0", besS: "#a5aeb7", weg: "#fff", platz: "#fff", krone: "#cfd5da", beet: "#cfd5da", bo: "#fff" };
/* Dach von oben: First und schattige Seite; bes = besonderes Gebäude, n = Reihenhaus-Teilung */
function dach(P, x, y, w, h, q = null, wink = 0, bes = false, n = 1) {
  if (q === null) q = h > w;
  const [A, B] = bes ? [P.bes, P.besS] : [P.dach, P.dachs];
  let b = r(x, y, w, h, fl(A), 0, 'stroke="none"');
  b += q ? r(x + w / 2, y, w / 2, h, fl(B), 0, 'stroke="none"') + p(`M${x + w / 2} ${y}V${y + h}`, "", 'stroke-width="1.7"') : r(x, y + h / 2, w, h / 2, fl(B), 0, 'stroke="none"') + p(`M${x} ${y + h / 2}H${x + w}`, "", 'stroke-width="1.7"');
  for (let i = 1; i < n; i++) b += p(q ? `M${x} ${y + h * i / n}H${x + w}` : `M${x + w * i / n} ${y}V${y + h}`, "", d2);
  return `<g transform="rotate(${wink} ${x + w / 2} ${y + h / 2})">${b}${r(x, y, w, h, 'fill="none"')}</g>`;
}
const tree = (P, x, y, q) => k_(x, y, q, fl(P.krone), d2) + k_(x, y, 1.5, fl(TI), 'stroke="none"');
const i2 = 'stroke-width="1.9"';
const buchstabe = (c, ch, px, dy, dick) => wort(c, 0, dy, ch, px, dick);
const IC = {
  spiel: () => p("M-9 9L-6 -8H6L9 9M-2.500 -8V3.500M3 -8V3.500M-4.500 3.500H5", "", i2),
  laden: () => p("M-9.500 -2H9.500L7 8.500H-7ZM-5.500 -2L-1.500 -9M5.500 -2L1.500 -9M-3 1.500V5M0 1.500V5M3 1.500V5", "", i2),
  schule: c => buchstabe(c, "Abc", 13, 4.5, .7), arzt: () => p("M-3 -9H3V-3H9V3H3V9H-3V3H-9V-3H-3Z", "", i2),
  bus: c => k_(0, 0, 9.5, 'fill="none"', i2) + buchstabe(c, "H", 14, 5, .8), park: c => buchstabe(c, "P", 21, 7, 1.4),
  bank: () => p("M-10 -6H10M-10 -2H10M-10 3H10M-7 -6V9M7 -6V9", "", i2),
  ball: () => k_(0, 0, 9, 'fill="none"', i2) + p("M0 -4L4 -1L2.500 3.500H-2.500L-4 -1ZM0 -4V-9M4 -1L8.500 -2.500M2.500 3.500L5.500 7M-2.500 3.500L-5.500 7M-4 -1L-8.500 -2.500", "", 'stroke-width="1.5"'),
  cafe: () => p("M-9 -2H5V3a5 5 0 0 1-5 5H-4a5 5 0 0 1-5-5ZM5 0h1.500a2.800 2.800 0 0 1 0 5.500H4.500M-5 -5.500c-1.500-1.500 1.500-2.500 0-4.500M0 -5.500c-1.500-1.500 1.500-2.500 0-4.500", "", i2),
  garten: () => p("M0 9V-3M0 -1C-8 -1 -9 -8 -9 -8C-2 -9 0 -5 0 -1M0 3C8 3 9 -4 9 -4C2 -5 0 -1 0 3", "", i2),
  buch: () => p("M0 -5C-3 -8 -7 -8 -10 -7V6C-7 5 -3 5 0 8C3 5 7 5 10 6V-7C7 -8 3 -8 0 -5ZM0 -5V8", "", i2),
  kita: () => k_(-6, -6, 3.4, 'fill="none"', i2) + k_(6, -6, 3.4, 'fill="none"', i2) + k_(0, 1, 8.4, F, i2) + k_(-3, -.5, .9, fl(TI), 'stroke="none"') + k_(3, -.5, .9, fl(TI), 'stroke="none"') + p("M-2.500 4q2.500 2 5 0", "", i2),
};
const ic = (c, n, x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${r(-15, -15, 30, 30, F, 7, i2)}${IC[n](c)}</g>`;
const str_ = ds => ds.map(d => p(d, "", 'stroke-width="37" stroke-linecap="round"')).join("") + ds.map(d => p(d, "", 'stroke="#fff" stroke-width="32" stroke-linecap="round"')).join("");
const mitte = ds => ds.map(d => p(d, "", 'stroke="#aab2b9" stroke-width="2" stroke-dasharray="10 10"')).join("");
const weg = (P, ds, w = 13) => ds.map(d => p(d, "", `stroke-width="${w + 4}" stroke-linecap="butt"`)).join("") + ds.map(d => p(d, "", `stroke="${P.weg}" stroke-width="${w}" stroke-linecap="butt"`)).join("");
const PL = "M138 24H520C556 92 606 104 640 152S690 258 760 296V420H138Z", PL_R = "M30 24H754V524H30Z";
const BACH = "M556 -12C592 66 640 74 676 128S726 232 796 262";
const BSP = {
  1: { name: "Park in der Mitte",
    leg: [["haus", "Wohnhaus"], ["spiel", "Spielplatz"], ["bank", "Bank"], ["schule", "Schule"], ["laden", "Laden"], ["arzt", "Arztpraxis"]],
    wer: [["ein Kind", "einen Spielplatz,", "einen Teich"], ["eine Oma", "viele Bänke,", "eine Arztpraxis"], ["ein Papa", "eine Schule,", "einen Laden"]],
    zeichne: (c, P, H) => {
      const RI = "M214 128Q214 94 248 94H486C536 94 560 132 588 178S626 352 578 352H248Q214 352 214 318Z";
      let s = p(RI, fl(P.gras), 'stroke="none"') + weg(P, ["M214 214C300 214 300 250 360 262S430 300 452 352", "M360 262C400 240 420 180 432 94", "M408 206C470 198 520 214 600 230", "M590 330H660"]);
      s += str_([RI, "M130 214H214", "M452 352V426"]) + mitte([RI]) + r(488, 240, 66, 50, fl(P.weg), 14, d2);
      s += p("M286 146c26-14 64-10 74 10s-8 40-38 40-62-34-36-50Z", fl(P.wasser), d2) + p("M308 164q4.500-5 9 0t9 0M326 180q4.500-5 9 0t9 0", "", 'stroke="#fff" stroke-width="2.4"');
      [[266, 150, 10], [392, 130, 9], [264, 290, 13], [300, 300, 10], [338, 296, 12], [470, 150, 12], [508, 170, 10], [574, 300, 11], [552, 196, 9], [398, 312, 9], [476, 312, 10], [268, 246, 9]].forEach(a => s += tree(P, ...a));
      s += ic(c, "spiel", 521, 265) + ic(c, "bank", 322, 214) + ic(c, "bank", 392, 166);
      [150, 204, 258, 312, 366, 420].forEach(x => s += H(x, 36, 42, 32)); s += H(470, 40, 42, 32, null, 10);
      [88, 140, 250, 302].forEach(y => s += H(150, y, 32, 38)); [152, 206, 260].forEach(x => s += H(x, 380, 42, 30));
      s += H(314, 378, 104, 32, null, 0, true) + ic(c, "arzt", 366, 394) + H(490, 378, 100, 32, null, 0, true) + ic(c, "laden", 540, 394);
      s += H(644, 304, 100, 44, null, 0, true) + H(694, 348, 50, 52, true, 0, true) + ic(c, "schule", 669, 326) + tree(P, 660, 388, 12) + tree(P, 630, 396, 8) + H(609, 153, 31, 33, null, -30) + H(636, 212, 32, 34, null, -24);
      return s;
    } },
  2: { name: "Ohne Autos",
    leg: [["haus4", "Reihenhaus"], ["garten", "Garten"], ["cafe", "Café"], ["buch", "Bücherei"], ["laden", "Laden"], ["park", "Parkplatz"]],
    wer: [["eine Schülerin", "Wege ohne Autos,", "eine Bücherei"], ["ein Nachbar", "einen Garten,", "einen Parkplatz"], ["eine Rentnerin", "ein Café,", "einen Laden"]],
    zeichne: (c, P, H) => {
      let s = weg(P, ["M226 214H700", "M400 14V214", "M400 214C400 300 452 310 452 372", "M400 214C470 300 560 335 780 350", "M400 214C330 290 260 330 130 332", "M400 214C470 170 540 130 640 96"], 13);
      s += r(120, 184, 112, 60, F, 4, d2) + [156, 175, 194, 213].map(x => p(`M${x} 184v14M${x} 244v-14`, "", 'stroke-width="1.7"')).join("");
      s += r(398, 364, 108, 70, F, 4, d2) + [414, 430, 474, 490].map(x => p(`M${x} 364v14`, "", 'stroke-width="1.700"')).join("");
      s += k_(400, 214, 56, fl(P.platz)) + k_(400, 214, 40, 'fill="none"', 'stroke="#8f99a3" stroke-width="1.4" stroke-dasharray="5 6"') + tree(P, 400, 214, 18);
      s += H(310, 126, 58, 36, null, 0, true) + ic(c, "cafe", 339, 144) + H(420, 112, 62, 36, null, -14, true) + ic(c, "buch", 450, 130) + H(480, 228, 68, 36, null, 0, true) + ic(c, "laden", 514, 246);
      s += H(150, 36, 150, 32, null, 0, false, 4) + H(150, 126, 150, 32, null, 0, false, 4) + H(316, 36, 66, 32, null, 0, false, 2) + H(418, 36, 88, 32, null, 0, false, 2);
      s += H(150, 254, 126, 30, null, 0, false, 3) + H(150, 374, 150, 32, null, 0, false, 4) + H(570, 376, 170, 30, null, 0, false, 4) + H(576, 232, 108, 30, null, 0, false, 3);
      const beet = (x, y, n) => Array.from({ length: n }, (_, i) => r(x + i * 22, y, 16, 30, fl(P.beet), 2, 'stroke-width="1.7"') + p(`M${x + i * 22 + 8} ${y + 6}v18`, "", 'stroke-width="1.8" stroke-dasharray="1 5"')).join("");
      s += beet(152, 82, 2) + beet(256, 82, 2) + ic(c, "garten", 226, 97) + beet(320, 82, 3) + beet(318, 340, 1) + beet(340, 340, 1) + ic(c, "garten", 340, 316);
      s += ic(c, "park", 184, 214, .85) + ic(c, "park", 452, 396, .85);
      [[524, 60, 9], [530, 92, 10], [540, 176, 12], [596, 180, 11], [614, 140, 9], [330, 392, 11], [362, 398, 9], [372, 330, 9], [520, 340, 12], [526, 396, 10], [716, 316, 10], [650, 296, 9], [292, 268, 9], [600, 290, 9]].forEach(a => s += tree(P, ...a));
      return s;
    } },
  3: { name: "Am Bach",
    leg: [["block", "Wohnungen"], ["kita", "Kita"], ["ball", "Bolzplatz"], ["bank", "Bank"], ["bus", "Haltestelle"], ["laden", "Laden"]],
    wer: [["ein Kind", "einen Bolzplatz,", "Platz am Bach"], ["eine Mama", "eine Kita,", "einen Spielplatz"], ["ein Opa", "eine Haltestelle,", "eine Bank"]],
    zeichne: (c, P, H) => {
      let s = p("M462 14C480 122 536 140 566 196S626 300 668 330H790V14Z", fl(P.gras), 'stroke="none"') + p("M462 14C480 122 536 140 566 196S626 300 668 330", "", d2);
      const ST_ = ["M130 214H396Q452 214 452 270V426", "M286 214V52", "M452 330H730"];
      s += weg(P, ["M494 14C514 112 560 124 592 178S648 270 690 330", "M440 232C480 200 520 178 566 146"], 11) + str_(ST_) + mitte(ST_);
      s += '<g transform="translate(436 112) rotate(-24)">' + r(-27, -43, 54, 86, fl(P.gras), 2) + p("M-27 0H27M-10 -43V-33H10V-43M-10 43V33H10V43", "", 'stroke="#fff" stroke-width="2"') + r(-27, -43, 54, 86, 'fill="none"', 2) + "</g>" + ic(c, "ball", 436, 112);
      const block = (x, y, w, h, t = 26) => H(x, y, w, t, false) + H(x, y + h - t, w, t, false) + H(x, y + t, t, h - 2 * t, true);
      s += block(154, 38, 106, 146) + block(154, 250, 110, 150) + block(284, 250, 130, 150);
      [[216, 92, 11], [232, 124, 9], [216, 302, 12], [240, 340, 9], [350, 304, 12], [380, 342, 10], [340, 346, 8]].forEach(a => s += tree(P, ...a));
      s += H(316, 40, 62, 38, null, 0, true) + ic(c, "kita", 347, 59) + tree(P, 330, 106, 10) + tree(P, 366, 110, 9) + r(316, 130, 60, 46, fl(P.weg), 12, d2) + ic(c, "spiel", 346, 153);
      s += H(486, 360, 100, 44, null, 0, true) + ic(c, "laden", 536, 382) + H(606, 362, 60, 42) + H(684, 362, 60, 42);
      s += H(484, 266, 56, 38) + H(560, 274, 50, 34);
      s += ic(c, "bus", 404, 178, .8) + ic(c, "bank", 566, 118) + ic(c, "bank", 652, 206);
      [[526, 54, 10], [544, 88, 9], [612, 142, 12], [624, 176, 9], [676, 250, 11], [700, 284, 11], [738, 300, 9], [520, 224, 12], [556, 240, 9], [496, 160, 8]].forEach(a => s += tree(P, ...a));
      return s;
    } },
};
/* Haus der Nachbarschaft und Baumkrone (immer schwarz-weiß) */
const haus = (x, y, w, h, q = 0, wink = 0) => `<g transform="rotate(${wink} ${x + w / 2} ${y + h / 2})">${r(x, y, w, h)}${q ? r(x + w / 2, y, w / 2, h, G, 0, 'stroke="none"') + p(`M${x + w / 2} ${y}V${y + h}`, "", d2) : r(x, y + h / 2, w, h / 2, G, 0, 'stroke="none"') + p(`M${x} ${y + h / 2}H${x + w}`, "", d2)}${r(x, y, w, h, 'fill="none"')}</g>`;
const krone = (x, y, q) => k_(x, y, q, fl("#dfe3e7"), d2) + k_(x, y, 1.6, fl(TI), 'stroke="none"');
/* Liegt (x, y) auf der freien Fläche? Die schräge Seite als Vieleck genähert */
const ECKEN = [[138, 24], [520, 24], [543, 58], [570, 84], [604, 112], [640, 152], [664, 196], [690, 240], [722, 272], [760, 296], [760, 420], [138, 420]];
const drin = (x, y) => ECKEN.reduce((in_, [ax, ay], i) => { const [bx, by] = ECKEN[(i + ECKEN.length - 1) % ECKEN.length]; return (ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax ? !in_ : in_; }, false);
let clipNr = 0;
function plan(c, P, ex, punkte, umgebung) {
  const W = 784, Hh = 548, id = "ovpl" + (++clipNr), mit = umgebung !== "rahmen", flaeche = mit ? PL : PL_R;
  let s = "";
  if (mit) {
    s += `<clipPath id="${id}r"><rect x="0" y="0" width="${W}" height="${Hh}"/></clipPath><g clip-path="url(#${id}r)">` + r(0, 0, W, Hh, fl(P.um), 0, 'stroke="none"') + p(BACH, "", 'stroke-width="31"') + p(BACH, "", `stroke="${P.wasser}" stroke-width="26"`);
    [[576, 20], [603, 58], [646, 96], [679, 132], [703, 173], [731, 216], [764, 246]].forEach(([x, y]) => s += p(`M${x - 9} ${y}q4.500-6 9 0t9 0`, "", 'stroke="#fff" stroke-width="2.6"'));
    const R = "M92 -12V398Q92 460 154 460H796", St = "M92 214H140M452 460V418";
    s += p(R, "", 'stroke-width="41"') + p(St, "", 'stroke-width="37" stroke-linecap="butt"') + p(R, "", 'stroke="#fff" stroke-width="36"') + p(St, "", 'stroke="#fff" stroke-width="32" stroke-linecap="butt"');
    s += p("M92 8V398Q92 460 154 460H780", "", 'stroke="#aab2b9" stroke-width="2.4" stroke-dasharray="15 13"');
    [[111.25, 196.75, 1, -1], [111.25, 231.25, 1, 1], [434.75, 440.75, -1, -1], [469.25, 440.75, 1, -1]].forEach(([x, y, a, b]) => s += p(`M${x} ${y + 12 * b}V${y}H${x + 12 * a}`, "", 'stroke="#fff" stroke-width="5" stroke-linejoin="miter" stroke-linecap="butt"') + p(`M${x} ${y + 12 * b}Q${x} ${y} ${x + 12 * a} ${y}`));
    s += "</g>";
  }
  s += `<clipPath id="${id}"><path d="${flaeche}"/></clipPath>` + p(flaeche, F, 'stroke="none"');
  if (punkte) {
    let pk = "";
    for (let x = mit ? 156 : 54; x < (mit ? 745 : 740); x += 24) for (let y = 42; y < (mit ? 420 : 515); y += 24) if (!mit || (drin(x, y) && drin(x + 4, y - 4))) pk += `<circle cx="${x}" cy="${y}" r="1.500" fill="#aab2b9" stroke="none"/>`;
    if (!ex) s += pk;
  }
  if (ex) s += `<g clip-path="url(#${id})">${p(flaeche, fl(P.bo), 'stroke="none"')}${ex}</g>`;
  s += p(flaeche, "", 'stroke-width="3" stroke-dasharray="13 9"');
  if (mit) {
    s += p("M138 200.500V227.500M438.500 420H465.500", "", 'stroke="#fff" stroke-width="7" stroke-linecap="butt"');
    [[14, 18, 42, 54, 1], [20, 92, 36, 44, 1], [12, 158, 44, 58, 1, 4], [18, 240, 38, 46, 1], [12, 306, 44, 56, 1], [20, 380, 38, 48, 1, -5], [24, 478, 56, 40, 0, -14], [118, 496, 60, 38, 0], [196, 492, 46, 42, 0], [262, 492, 74, 34, 0], [356, 492, 50, 42, 0], [428, 496, 58, 38, 0], [544, 492, 92, 44, 0], [656, 496, 50, 38, 0], [724, 492, 48, 42, 0]].forEach(h => s += haus(...h));
    s += r(304, 520, 32, 20, G);
    [[516, 514, 13], [100, 527, 9], [636, 30, 17], [672, 58, 14], [716, 40, 19], [752, 84, 15], [706, 92, 13], [744, 140, 18], [764, 186, 13], [766, 28, 13]].forEach(t => s += krone(...t));
    s += r(1.3, 1.3, W - 2.6, Hh - 2.6, 'fill="none"');
  }
  return s;
}
function zeichen(c, P, q) {
  if (q === "haus") return dach(P, 7, 11, 32, 24);
  if (q === "haus4") return dach(P, 7, 11, 32, 24, null, 0, false, 4);
  if (q === "block") return dach(P, 7, 7, 32, 11, false) + dach(P, 7, 28, 32, 11, false) + dach(P, 7, 18, 11, 10, true);
  return `<g transform="translate(23 23) scale(1.55)">${IC[q](c)}</g>`;
}
const VP_ANW = { fragen: "Hier soll ein neues Viertel entstehen. Fragt drei Menschen, was sie dort brauchen.", ohne: "Hier soll ein neues Viertel entstehen." };
const VP = { wer: "Wer?", plan: "Plant das Viertel auf der freien Fläche. Zeichnet auch Straßen und Wege. Erfindet eine Legende.", bsp: "Beispiel" };
AB.festeTexte.push(...Object.values(VP));
const vpAnw = d => { if (!d.anw || Object.values(VP_ANW).includes(d.anw)) d.anw = VP_ANW[d.fragen === false ? "ohne" : "fragen"]; };
baustein("viertelplanen", {
  name: "Ein neues Viertel planen", kat: "sache", versteckt: true, such: "viertel planen stadt dorf neubau straßen häuser legende wünsche befragen zukunft plan zeichnen",
  ic: "M3 11l5-4 5 4v8H3zM15 19V5h6v14M2 19h20",
  neu: () => ({ anw: VP_ANW.fragen, sym: ["zeichnen"], fragen: true, punkte: false, umgebung: "mit", legende: 6, muster: "1", farbe: true, quelle: true }),
  anw: VP_ANW.fragen,
  f: [
    { t: "an", k: "fragen", l: "Kärtchen zum Befragen", standard: true, gen: true },
    { t: "wahl", k: "umgebung", l: "Plan", o: [["mit", "Mit Umgebung"], ["rahmen", "Leerer Rahmen"]], std: "mit" },
    { t: "an", k: "punkte", l: "Punkte einblenden" },
    { t: "zahl", k: "legende", l: "Felder der Legende", min: 0, max: 9 },
    { t: "wahl", k: "muster", l: "Beispiel in der Lösung", o: [["1", "Park in der Mitte"], ["2", "Ohne Autos"], ["3", "Am Bach"]], std: "1" },
    { t: "an", k: "farbe", l: "Beispiel bunt", standard: true },
    QUELLE_F,
  ],
  gen: vpAnw,
  render(d, c) {
    let y = 0, svg = ""; const br = [];
    const B = BSP[d.muster] || BSP[1], P = d.farbe === false ? SW : BUNT, loes = !!c.loes;
    if (d.fragen !== false) {
      const sp = c.w >= 120 ? 3 : 1, gap = 5, w = (c.w - gap * (sp - 1)) / sp, pad = 3, zh = 10;
      let hmax = 0;
      for (let i = 0; i < 3; i++) {
        const x = sp === 3 ? i * (w + gap) : 0, yy = sp === 3 ? y : y + i * (fsz(c) * 1.6 + 2 * zh + 2 * pad + 3);
        const q = T(VP.wer, { w: w - 2 * pad, fam: c.fam, size: c.size, x0: x + pad, y0: yy + pad }, c), by = yy + pad + fsz(c) * 1.2, wx = x + pad + txt_b(VP.wer, c) + 3, h = fsz(c) * 1.6 + 2 * zh + 2 * pad;
        svg += S.rect(x + .2, yy + .2, w - .4, h, { farbe: FARBE.grau, d: .45, rx: 2.5 }) + q.svg + lin(wx, by + .8, x + w - pad) + lin(x + pad, by + zh + 1, x + w - pad) + lin(x + pad, by + 2 * zh + 1, x + w - pad);
        if (loes) svg += rot(c, wx + 1, by, B.wer[i][0]) + rot(c, x + pad + 1, by + zh, B.wer[i][1]) + rot(c, x + pad + 1, by + 2 * zh, B.wer[i][2]);
        hmax = Math.max(hmax, h);
      }
      y += sp === 3 ? hmax + 5 : 3 * (hmax + 3) + 2; br.push(y - 2.5);
    }
    const t = T(VP.plan, { w: c.w, fam: c.fam, size: c.size, x0: 0, y0: y }, c); svg += t.svg; y += t.h + 2.5;
    const mit = d.umgebung !== "rahmen", ph = c.w * 548 / 784;
    let ex = null;
    if (loes) {
      ex = B.zeichne(c, P, (...a) => dach(P, ...a));
      if (!mit) ex = `<g transform="translate(-88 46) scale(1.04)">${ex}</g>`;
    }
    svg += bild(784, plan(c, P, ex, !!d.punkte, d.umgebung), 0, y, c.w);
    if (loes) { const tw = txt_b(VP.bsp + ": " + B.name, c) * .85; svg += S.rect(2, y + ph - 9, tw + 6, 7, { fill: "#fff", farbe: ROT, d: .4, rx: 1.5 }) + rot(c, 5, y + ph - 4, VP.bsp + ": " + B.name); }
    y += ph; br.push(y + 1);
    const n = zahl(d.legende, 6, 0, 9);
    if (n || loes) {
      y += 4;
      const sp = c.w >= 120 ? 3 : 2, gap = 7, w = (c.w - gap * (sp - 1)) / sp, zh = 12, m = loes ? Math.max(n, B.leg.length) : n;
      for (let i = 0; i < m; i++) {
        const x = (i % sp) * (w + gap), yy = y + Math.floor(i / sp) * zh;
        svg += S.rect(x + .2, yy + .5, 9.6, 9.6, { farbe: TI, d: .45, rx: 1.6 }) + lin(x + 12.5, yy + 10, x + w);
        if (loes && B.leg[i]) svg += bild(46, zeichen(c, P, B.leg[i][0]), x + .7, yy + 1, 8.6) + rot(c, x + 14, yy + 8.6, B.leg[i][1]);
      }
      y += Math.ceil(m / sp) * zh;
    }
    return quelle(d, c, { h: y, svg, br }, "125–126");
  },
});

/* ---------- Im Editor: Sachunterricht → Ortsgeschichte, Früher und heute ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "ortsgeschichte", themaName: "Unser Ort verändert sich", eintraege: [
  E("Spuren suchen", "ortspuren", {}),
  E("Eine Straße kartieren", "ortstrasse", {}),
  E("Früher und heute vergleichen", "fruehheute", {}),
  E("Ein neues Viertel planen", "viertelplanen", {}),
] });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "frueher-heute", themaName: "Früher und heute", eintraege: [
  E("Früher und heute: Bilder", "fruehheute", {}),
  E("Früher und heute: eigene Fotos", "fruehheute", { modus: "fotos", anw: FH_ANW.fotos }),
] });
})();
