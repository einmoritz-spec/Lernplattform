/* Arbeitsblatt – Zeit (Sachunterricht): Schätzen und Messen, Mein Tag (24-Stunden-Kreis oder Tagesstreifen), Eine Uhr erfinden; Bildersatz „Uhren“.
   Inhalte nach Tänzer / Schomaker / Heran-Dörr (2014), S. 62, 70, 97, 102 (Tag), S. 151–156, 169 (Schätzen, Uhr erfinden), S. 139–144, 167 (Uhren). Zeichnungen: eigene. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, baustein, lineatur, LINEATUR } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const fsz = c => c.size * PT;
const g = (x, y, s) => `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`;
const linArt = (d, c) => d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
const F = 'fill="#fff"', G = 'fill="#cfd5da" stroke="none"', V = `fill="${FARBE.tinte}" stroke-width="1"`;
/* Zeichnung (Breite × Höhe der Vorlage, Inhalt) in Breite w setzen */
const bild = ([bw, bh, s], x, y, w) => `<g transform="translate(${r2(x)} ${r2(y)}) scale(${Math.round(w / bw * 1e4) / 1e4})" fill="none" stroke="${FARBE.tinte}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${s}</g>`;
const quelle = (d, c, r, s) => {
  if (d.quelle === false) return r;
  const q = satz("Nach: Tänzer u. a. (2014), Sachunterricht vielperspektivisch planen, S. " + s, { w: c.w, fam: c.fam, size: c.size * .58, farbe: FARBE.grau, lh: 1.25, x0: 0, y0: r.h + fsz(c) * .6, ohneHilfe: true });
  return { h: r.h + q.h + fsz(c) * .7, svg: r.svg + q.svg, br: r.br };
};
const QUELLE_F = { t: "an", k: "quelle", l: "Quelle angeben" };
/* Mehrfachauswahl als Knöpfe; gewählt wird in fester Reihenfolge */
const auswahl = (k, l, liste, sp = 2) => ({ t: "eigen", k, l, html: d => { const an = new Set(d[k] || []); return `<div class="ab-seg mehr raster" style="--sp:${sp}" data-mehrliste="${k}">${liste.map(([v, n]) => `<button data-v="${v}" class="${an.has(v) ? "an" : ""}">${n}</button>`).join("")}</div>`; } });
const frageMitLinien = (text, y, n, d, c) => { const t = T(text, { w: c.w, fam: c.fam, size: c.size, x0: 0, y0: y }, c), Lz = lineatur(linArt(d, c), c.w, n); return { svg: t.svg + g(0, y + t.h + 1, Lz.svg), h: t.h + 1 + Lz.h }; };

/* ---------- Bildersatz Uhren ---------- */
AB.bildsatz("uhren", {
  name: "Uhren", kat: "Zeit", ordner: "bilder/sachunterricht/zeit/", endung: ".webp",
  items: [
    { f: "sonnenuhr", w: "Sonnenuhr", a: "die" }, { f: "wasseruhr", w: "Wasseruhr", a: "die" }, { f: "sanduhr", w: "Sanduhr", a: "die" },
    { f: "kerzenuhr", w: "Kerzenuhr", a: "die" }, { f: "pendeluhr", w: "Pendeluhr", a: "die" }, { f: "digitaluhr", w: "Digitaluhr", a: "die" },
    { f: "wecker", w: "Wecker", a: "der" }, { f: "armbanduhr", w: "Armbanduhr", a: "die" }, { f: "stoppuhr", w: "Stoppuhr", a: "die" },
  ],
});

/* =====================================================================
   1. Schätzen und Messen (S. 70, 151, 154, 169)
   ===================================================================== */
const TROPFEN = (x, y) => `<path d="M${x} ${y}c3 4 3.5 7 0 8.5c-3.5-1.5-3-4.5 0-8.5Z" ${V}/>`;
const GLAS = `<path d="M32 34H78L74 72H36Z" ${G}/><path d="M28 10L36 73H74L82 10"/><path d="M31 34c5-3 10 3 16 0s10 3 16 0 10 3 16 0" stroke-width="2.2"/>`;
const TUN = [
  ["abc", "Abc", "das ganze Abc schreiben", [100, 80, `<path d="M16 8H66V72H16Z" ${F}/><path d="M24 58H48M24 66H40" stroke="#aab2b9" stroke-width="2"/><path d="M24 30L30 14L36 30M26 25H34M41 14V30H46C52 30 52 22 46 22H41M46 22C51 22 51 14 46 14H41M60 17C54 11 52 33 60 27" stroke-width="2.2"/><path d="M58 62L62 50L86 26L94 34L70 58Z" ${F}/><path d="M62 50L70 58M81 31L89 39" stroke-width="2.2"/>`]],
  ["flieger", "Papierflieger", "einen Papierflieger falten", [100, 80, `<path d="M8 38L92 10L56 70L42 50Z" ${F}/><path d="M42 50L40 68L50 61" ${F}/><path d="M42 50L92 10"/>`]],
  ["haende", "Hände waschen", "die Hände mit Seife waschen", [100, 80, `<path d="M10 24H50C64 24 70 32 70 44H56C56 40 54 38 50 38H10Z" ${F}/><path d="M34 24V14M24 12H44"/><path d="M8 18V44"/>${TROPFEN(63, 51)}${TROPFEN(63, 64)}<rect x="14" y="58" width="34" height="16" rx="7" ${F}/><circle cx="82" cy="62" r="6" ${F} stroke-width="2"/><circle cx="91" cy="52" r="3.5" ${F} stroke-width="2"/><circle cx="80" cy="49" r="2.5" ${F} stroke-width="2"/>`]],
  ["zucker", "Würfelzucker", "ein Stück Würfelzucker in Wasser auflösen", [110, 80, GLAS + `<path d="M46 57L56 53L66 57V67L56 71L46 67Z" ${F}/><path d="M46 57L56 61L66 57M56 61V71" stroke-width="2.2"/>`]],
  ["schuhe", "Schuhe", "die Schuhe zubinden", [100, 80, `<path d="M12 20C18 25 30 25 36 20L58 40C66 46 88 44 92 58V64H12Z" ${F}/><path d="M10 64H93V71H10Z" ${F}/><path d="M42 26L34 34M49 32L41 40M56 38L48 46" stroke-width="2.2"/><path d="M42 26C44 12 58 12 55 20C53 25 46 27 42 26C52 24 66 24 64 31C62 36 50 32 42 26" stroke-width="2.2"/>`]],
  ["trinken", "Wasser trinken", "ein Glas Wasser trinken", [110, 80, GLAS]],
  ["brot", "Pausenbrot", "das Pausenbrot essen", [100, 80, `<path d="M12 46C12 26 88 26 88 46Z" ${F}/><path d="M8 52C14 47 20 57 28 52S42 57 50 52 64 57 72 52 86 57 92 52" /><path d="M12 58H88V62C88 67 84 70 79 70H21C16 70 12 67 12 62Z" ${F}/><path d="M34 38h.1M48 35h.1M62 38h.1" stroke-width="3.5"/>`]],
  ["bein", "Ein Bein", "auf einem Bein stehen, so lange du kannst", [100, 80, `<circle cx="50" cy="14" r="8" ${F}/><path d="M50 22V48M50 30L28 24M50 30L72 24M50 48V74H58M50 48L64 56L52 63"/>`]],
];
const TUN_NACH = Object.fromEntries(TUN.map(t => [t[0], t]));
const ZS_ANW = ["Wie lange dauert das? Schätze zuerst. Miss dann."];
const VERSCH = "Wobei hast du dich am meisten verschätzt?";
AB.festeTexte = [...(AB.festeTexte || []), "geschätzt", "gemessen", VERSCH, ...TUN.map(t => t[2])];
baustein("zeitschaetzen", {
  name: "Schätzen und Messen: Zeit", kat: "sache", versteckt: true, such: "zeit dauer schätzen messen stoppuhr minute sekunde zeitgefühl wie lange dauert das",
  ic: "M12 7a7 7 0 1 0 .01 0M12 10v4l2.5 1.5M10 3h4M12 3v4",
  neu: () => ({ anw: ZS_ANW[0], sym: ["schreiben"], items: ["abc", "flieger", "haende", "zucker"], leer: 1, einheit: "", bilder: true, frage: true, quelle: true }),
  anw: ZS_ANW[0],
  f: [
    auswahl("items", "Tätigkeiten", TUN),
    { t: "zahl", k: "leer", l: "Leere Zeilen", min: 0, max: 6 },
    { t: "wahl", k: "einheit", l: "Einheit", o: [["", "Offen"], ["s", "Sekunden"], ["min", "Minuten"]], std: "" },
    { t: "an", k: "bilder", l: "Bilder" },
    { t: "an", k: "frage", l: "Frage am Schluss" },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.frage !== false },
    QUELLE_F,
  ],
  render(d, c) {
    const eng = c.w < 120, o = { fam: c.fam, size: c.size * (eng ? .85 : 1) }, mb = d.bilder !== false, bw = eng ? 11 : 20, sp = eng ? 18 : 31, bx = mb ? bw + (eng ? 2 : 6) : 0, tw = c.w - 2 * sp - bx - 2;
    const zeilen = [...TUN.filter(t => (d.items || []).includes(t[0])), ...Array(Math.max(0, Math.min(6, +d.leer || 0))).fill(null)];
    if (!zeilen.length) zeilen.push(null);
    let y = 0, svg = ""; const br = [], ko = { ...o, size: c.size * (eng ? .72 : .9), w: sp - 1, align: "mitte", y0: 0 };
    const k = ["geschätzt", "gemessen"].map((t, i) => T(t, { ...ko, x0: c.w - (2 - i) * sp + .5 }, c)); svg += k.map(q => q.svg).join(""); y = Math.max(...k.map(q => q.h)) + 1.5;
    const y0 = y, min = mb ? bw * .8 + 4 : fsz(c) * 2.6;
    zeilen.forEach(t => {
      svg += S.linie(0, y, c.w, y, { farbe: FARBE.hell, d: .3 });
      let h = min;
      if (t) { const q = T(t[2], { ...o, w: tw, x0: 0, y0: 0 }, c); h = Math.max(min, q.h + 4); svg += g(bx, y + (h - q.h) / 2, q.svg); if (mb) svg += bild(t[3], 0, y + (h - bw * t[3][1] / t[3][0]) / 2, bw); }
      else { if (mb) svg += S.rect(0, y + 2, bw, h - 4, { farbe: FARBE.hell, d: .3, rx: 1.5, strich: "1.2 1" }); svg += S.linie(bx, y + h * .72, bx + tw - 4, y + h * .72, { farbe: FARBE.linie, d: .3 }); }
      if (d.einheit) for (let i = 0; i < 2; i++) svg += txt(c.w - (1 - i) * sp - 1.5, y + h / 2 + fsz(c) * .35, d.einheit, { ...o, anchor: "rechts", farbe: FARBE.grau });
      y += h; br.push(y);
    });
    svg += S.linie(0, y, c.w, y, { farbe: FARBE.hell, d: .3 }) + [2, 1].map(i => S.linie(c.w - i * sp, y0, c.w - i * sp, y, { farbe: FARBE.hell, d: .3 })).join("");
    if (d.frage !== false) { y += 5; const q = frageMitLinien(VERSCH, y, 1, d, c); svg += q.svg; y += q.h; }
    return quelle(d, c, { h: y, svg, br }, "70, 151, 154");
  },
});

/* =====================================================================
   2. Mein Tag: Kreis mit 24 Stunden oder Streifen mit sechs Tageszeiten (S. 62, 97, 102)
   ===================================================================== */
const TAETIG = ["schlafen", "Schule", "essen", "spielen", "helfen", "Hausaufgaben", "Sport", "lesen", "Bildschirmzeit", "mit der Familie"].map(x => [x, x]);
const ZEITEN = ["früh", "vormittags", "mittags", "nachmittags", "abends", "nachts"];
const MT_ANW = { "kreis-schule": "Was machst du an einem Schultag? Wähle für jede Tätigkeit eine Farbe und male deinen Tag aus.", "kreis-frei": "Was machst du an einem freien Tag? Wähle für jede Tätigkeit eine Farbe und male deinen Tag aus.",
  "streifen-schule": "Was machst du an einem Schultag? Male oder schreibe.", "streifen-frei": "Was machst du an einem freien Tag? Male oder schreibe." };
const MT_FRAGE = "Vergleicht eure Tage. Was fällt euch auf?";
AB.festeTexte.push(MT_FRAGE, ...ZEITEN, ...TAETIG.map(t => t[0]));
const mtAnw = d => { const k = (d.modus === "streifen" ? "streifen" : "kreis") + (d.tag === "frei" ? "-frei" : "-schule"); if (!d.anw || Object.values(MT_ANW).includes(d.anw)) d.anw = MT_ANW[k]; };
baustein("meintag", {
  name: "Mein Tag", kat: "sache", versteckt: true, such: "tag tagesablauf tagesuhr tageskreis tagesstreifen 24 stunden zeit einteilen morgens mittags abends freizeit schultag",
  ic: "M12 3a9 9 0 1 0 .01 0M12 12V3M12 12l7.8 4.500M12 12l-7.8 4.5",
  neu: () => ({ anw: MT_ANW["kreis-schule"], sym: ["malen"], modus: "kreis", tag: "schule", items: ["schlafen", "Schule", "essen", "spielen", "helfen"], leer: 2, gross: 110, hoehe: 40, frage: true, quelle: true }),
  anw: MT_ANW["kreis-schule"],
  f: [
    { t: "wahl", k: "modus", l: "Form", o: [["kreis", "Kreis"], ["streifen", "Streifen"]], gen: true },
    { t: "wahl", k: "tag", l: "Tag", o: [["schule", "Schultag"], ["frei", "Freier Tag"]], gen: true },
    { ...auswahl("items", "Tätigkeiten", TAETIG), wenn: d => d.modus !== "streifen" },
    { t: "zahl", k: "leer", l: "Leere Felder", min: 0, max: 6, wenn: d => d.modus !== "streifen" },
    { t: "zahl", k: "gross", l: "Größe (mm)", min: 60, max: 170, step: 5, wenn: d => d.modus !== "streifen" },
    { t: "zahl", k: "hoehe", l: "Höhe (mm)", min: 20, max: 120, step: 5, wenn: d => d.modus === "streifen" },
    { t: "an", k: "frage", l: "Frage am Schluss" },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.frage !== false },
    QUELLE_F,
  ],
  gen: mtAnw,
  render(d, c) {
    const o = { fam: c.fam, size: c.size }; let y = 0, svg = "";
    if (d.modus === "streifen") {
      /* schmale Blätter: zwei Reihen mit je drei Tageszeiten */
      const kopf = { ...o, size: c.size * .85 }, sp = c.w / 6 < Math.max(...ZEITEN.map(t => txtBreite(t, kopf))) + 1.5 ? 3 : 6, w = c.w / sp, H = Math.max(20, Math.min(120, +d.hoehe || 40));
      for (let r = 0; r < 6 / sp; r++) {
        const q = ZEITEN.slice(r * sp, (r + 1) * sp).map((t, i) => T(t, { ...kopf, w, x0: i * w, y0: y + 1.5, align: "mitte" }, c));
        svg += S.rect(.2, y + .2, c.w - .4, H, { farbe: FARBE.tinte, d: .45, rx: 2 }) + q.map((x, i) => x.svg + (i ? S.linie(i * w, y + .4, i * w, y + H, { farbe: FARBE.hell, d: .35 }) : "")).join("");
        y += H + 3;
      }
      y -= 2;
    } else {
      const zs = Math.min(c.size, 16), rand = zs * PT * 1.55, liste = [...TAETIG.map(t => t[0]).filter(t => (d.items || []).includes(t)), ...Array(Math.max(0, Math.min(6, +d.leer || 0))).fill("")];
      const kasten = 6, zeile = Math.max(kasten + 3.5, fsz(c) * 2), lw = liste.length ? Math.max(38, ...liste.map(t => txtBreite(t, o) + kasten + 4)) : 0;
      let D = Math.min(Math.max(60, Math.min(170, +d.gross || 110)), c.w); const daneben = lw && D + 6 + lw <= c.w, R = D / 2 - rand, cx = daneben || !lw ? (daneben ? D / 2 : c.w / 2) : c.w / 2;
      const legende = (x0, yy, w, spalten) => { let s = "", h = 0; const je = Math.ceil(liste.length / spalten), sw = w / spalten;
        liste.forEach((t, i) => { const x = x0 + Math.floor(i / je) * sw, z = yy + (i % je) * zeile;
          s += S.rect(x, z, kasten, kasten, { farbe: FARBE.tinte, d: .45, rx: 1 }) + (t ? AB.labelSprache(x + kasten + 3, z + kasten / 2 + fsz(c) * .33, t, o, c, sw - kasten - 4).svg : S.linie(x + kasten + 3, z + kasten, x + sw - 3, z + kasten, { farbe: FARBE.linie, d: .3 })); h = Math.max(h, (i % je + 1) * zeile); });
        return { s, h }; };
      const lg = daneben ? legende(D + 6, 0, c.w - D - 6, 1) : null, H = Math.max(D, lg ? lg.h : 0), cy = H / 2;
      for (let h = 0; h < 24; h++) {
        const a = (h * 15 - 90) * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), haupt = h % 6 === 0, gr = haupt ? zs : zs * .8;
        svg += S.linie(cx, cy, cx + R * co, cy + R * si, { farbe: haupt ? "#5b6670" : "#b9c0c7", d: haupt ? .4 : .28 });
        svg += txt(cx + (R + rand * .52) * co, cy + (R + rand * .52) * si + gr * PT * .34, String(h), { ...o, size: gr, anchor: "mitte" });
      }
      svg += S.kreis(cx, cy, R, { farbe: FARBE.tinte, d: .55 }) + S.kreis(cx, cy, .9, { fill: FARBE.tinte, farbe: "none" });
      if (lg) svg += g(0, (H - lg.h + zeile - kasten) / 2, lg.s);
      y = H;
      if (lw && !daneben) { y += 3; const q = legende(0, y, c.w, Math.max(1, Math.floor(c.w / (lw + 4)))); svg += q.s; y += q.h; }
    }
    if (d.frage !== false) { y += 4; const q = frageMitLinien(MT_FRAGE, y, 1, d, c); svg += q.svg; y += q.h; }
    return quelle(d, c, { h: y, svg, br: [] }, d.modus === "streifen" ? "102" : "62, 97");
  },
});

/* =====================================================================
   3. Eine Uhr erfinden: bauen, prüfen, verbessern (S. 152–156)
   ===================================================================== */
const MAT = [
  ["Becher", `<path d="M16 14H54L49 60H21Z" ${F}/><path d="M13 14H57"/>`],
  ["Glas mit Deckel", `<rect x="20" y="8" width="30" height="9" rx="2" ${F}/><path d="M22 17C22 22 15 22 15 29V56C15 60 18 62 21 62H49C52 62 55 60 55 56V29C55 22 48 22 48 17" ${F}/>`],
  ["Strohhalm", `<path d="M22 63L38 24L56 16L53.5 10L33 19L16 61Z" ${F}/><path d="M33 19L38 24" stroke-width="2"/>`],
  ["Trichter", `<path d="M10 14H60L40 40V60L30 56V40Z" ${F}/>`],
  ["Klebeband", `<circle cx="35" cy="34" r="24" ${F}/><circle cx="35" cy="34" r="14" ${F}/><path d="M35 58H60V52"/>`],
  ["Schnur", `<ellipse cx="35" cy="32" rx="24" ry="15" ${F}/><ellipse cx="35" cy="32" rx="12" ry="6" ${F}/><ellipse cx="35" cy="32" rx="18" ry="10.5" stroke-width="2"/><path d="M52 43C58 52 48 58 56 63"/>`],
  ["Perlen", `<circle cx="20" cy="46" r="10" ${F}/><circle cx="20" cy="46" r="2.5"/><circle cx="48" cy="48" r="10" ${F}/><circle cx="48" cy="48" r="2.5"/><circle cx="34" cy="25" r="10" ${F}/><circle cx="34" cy="25" r="2.5"/>`],
  ["Sand", `<path d="M8 58C18 54 26 28 35 28S52 54 62 58Z" ${F}/><path d="M28 46h.1M36 38h.1M42 48h.1M34 53h.1M22 54h.1M49 54h.1" stroke-width="3.5"/>`],
  ["Wasser", `<path d="M35 8C46 24 54 34 54 44A19 18 0 0 1 16 44C16 34 24 24 35 8Z" ${F}/><path d="M25 45C26 51 30 54 35 54" stroke-width="2.2"/>`],
];
const UE_ANW = ["Erfinde eine Uhr. Du musst nicht alles benutzen."];
const SOLL = ["Sie misst mindestens eine Minute.", "Sie misst jedes Mal gleich lang."], KOPF = { soll: "Das soll deine Uhr können:", bild: "So sieht meine Uhr aus:", test: "Prüfe deine Uhr mit der Stoppuhr:", besser: "Das möchte ich verbessern:" };
AB.festeTexte.push(...SOLL, ...Object.values(KOPF), "Versuch", ...MAT.map(m => m[0]));
baustein("uhrerfinden", {
  name: "Eine Uhr erfinden", kat: "sache", versteckt: true, such: "uhr erfinden bauen sanduhr wasseruhr zeitmesser technik minute stoppuhr material konstruieren verbessern",
  ic: "M7 3h10M7 21h10M8 3c0 5 3 6 3 9s-3 4-3 9M16 3c0 5-3 6-3 9s3 4 3 9",
  neu: () => ({ anw: UE_ANW[0], sym: ["zeichnen"], items: ["Becher", "Glas mit Deckel", "Strohhalm", "Trichter", "Klebeband", "Schnur", "Sand", "Wasser"], hoehe: 45, versuche: 3, zeilen: 2, soll: true, quelle: true }),
  anw: UE_ANW[0],
  f: [
    auswahl("items", "Material", MAT.map(m => [m[0], m[0]])),
    { t: "an", k: "soll", l: "Bedingungen zum Abhaken" },
    { t: "zahl", k: "hoehe", l: "Zeichenfeld (mm)", min: 30, max: 150, step: 5 },
    { t: "zahl", k: "versuche", l: "Prüfversuche", min: 0, max: 5 },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen", min: 0, max: 8 },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => +d.zeilen !== 0 },
    QUELLE_F,
  ],
  render(d, c) {
    const o = { fam: c.fam, size: c.size }; let y = 0, svg = ""; const br = [];
    const kopf = t => { const q = T(t, { ...o, w: c.w, x0: 0, y0: y }, c); svg += q.svg; y += q.h + 1.5; };
    const mat = MAT.filter(m => (d.items || []).includes(m[0]));
    if (mat.length) {
      /* so viele nebeneinander, dass die Wörter in höchstens zwei Zeilen passen */
      const ko = { ...o, size: c.size * .75 }, br1 = Math.max(...mat.flatMap(m => m[0].split(" ")).map(w => txtBreite(w, ko))) + 2, je = Math.max(2, Math.min(mat.length, Math.floor(c.w / Math.max(17, br1)))), sw = c.w / je, bw = Math.min(16, sw - 2);
      for (let r = 0; r < mat.length; r += je) { let h = 0; mat.slice(r, r + je).forEach((m, i) => { const q = T(m[0], { ...ko, w: sw, x0: i * sw, y0: y + bw + 1, align: "mitte", lh: 1.15 }, c); svg += bild([70, 70, m[1]], i * sw + (sw - bw) / 2, y, bw) + q.svg; h = Math.max(h, q.h); }); y += bw + 1 + h + 2; }
      y += 2; br.push(y - 1);
    }
    if (d.soll !== false) {
      kopf(KOPF.soll); const s = 5;
      SOLL.forEach(t => { const q = T(t, { ...o, w: c.w - s - 3, x0: s + 3, y0: y }, c); svg += S.rect(0.2, y + (fsz(c) * 1.35 - s) / 2, s, s, { farbe: FARBE.tinte, d: .4, rx: .9 }) + q.svg; y += Math.max(s, q.h) + 1.2; });
      y += 2.5; br.push(y - 1);
    }
    kopf(KOPF.bild); const H = Math.max(30, Math.min(150, +d.hoehe || 45)); svg += S.rect(.2, y, c.w - .4, H, { farbe: FARBE.tinte, d: .45, rx: 2 }); y += H + 4; br.push(y - 1);
    const n = Math.max(0, Math.min(5, d.versuche == null ? 3 : +d.versuche || 0));
    if (n) {
      kopf(KOPF.test); const sw = c.w / n, q = Array.from({ length: n }, (_, i) => AB.kopfSprache(`${i + 1}. Versuch`, null, { ...o, size: c.size * .9, w: sw, x0: i * sw, y0: y + 1.5, align: "mitte" }, c)), kh = Math.max(...q.map(x => x.h)) + 3, zh = Math.max(10, fsz(c) * 2.2);
      svg += q.map(x => x.svg).join("") + S.rect(.2, y, c.w - .4, kh + zh, { d: .35 }) + S.linie(.2, y + kh, c.w - .2, y + kh, { d: .35 }) + q.slice(1).map((_, i) => S.linie((i + 1) * sw, y, (i + 1) * sw, y + kh + zh, { d: .35 })).join("");
      y += kh + zh + 4; br.push(y - 1);
    }
    const z = Math.max(0, Math.min(8, +d.zeilen || 0));
    if (z) { const q = frageMitLinien(KOPF.besser, y, z, d, c); svg += q.svg; y += q.h; } else y -= 3;
    return quelle(d, c, { h: y, svg, br }, "152–156");
  },
});

/* ---------- Im Editor: Sachunterricht → Zeit erleben und messen ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "zeit-kalender", themaName: "Zeit erleben und messen", eintraege: [
  E("Wie lange dauert das? Schätzen und messen", "zeitschaetzen", {}),
  E("Mein Tag als Kreis", "meintag", { modus: "kreis" }),
  E("Mein Tag als Streifen", "meintag", { modus: "streifen" }),
  E("Eine Uhr erfinden", "uhrerfinden", {}),
  E("Uhren: Namen darunterschreiben", "bildwort", { satz: "uhren", modus: "beschriften", n: 6 }),
  E("Uhren: Bild und Wort verbinden", "bildwort", { satz: "uhren", modus: "verbinden", n: 6 }),
  E("Uhren: Memory", "memory", { satz: "uhren", s1: "bild", s2: "wort" }),
  E("Kehrt wieder oder nur einmal?", "gruppen", { vorlage: "zyklisch", n: 8 }),
] });
})();
