/* Arbeitsblatt – eigene Formate aus dem Baustein-Designer
   Ein Format ist eine Karte mit frei platzierten Teilen; die Karte wiederholt sich je Eintrag der Inhaltsliste.
   Datenmodell: grundschule/plan/BAUSTEINDESIGNER_UMSETZUNG.md */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, mischen, baustein, schuetze, uid, parse, lineatur, lineaturGroesse, LINEATUR } = AB;

/* ---------- Format normalisieren ---------- */
const ARTEN = {
  text: { text: "", gr: 1, align: "links", b: false },
  bild: {},
  form: { form: "rechteck", strich: "voll", flaeche: false },
  symbol: { name: "" },
  antwort: { stil: "linie" },
  ankreuz: {},
  auswahl: { falsch: [], anordnung: "neben" },
  zeichnen: { rahmen: true },
  punkt: { seite: "links" },
};
const STD_GROESSE = { text: [40, 8], bild: [30, 24], form: [20, 14], symbol: [8, 8], antwort: [40, 8], ankreuz: [6, 6], auswahl: [50, 8], zeichnen: [40, 30], punkt: [4, 4] };
const FAECHER = ["text", "schreiben", "mathe", "deutsch", "sache", "quiz", "bewertung", "material"];
const zahl = (v, std) => Number.isFinite(+v) && v !== "" && v != null ? +v : std;

function formatNormal(f0) {
  const f = JSON.parse(JSON.stringify(f0 || {}));
  const k0 = f.karte || {};
  const karte = {
    w: Math.max(10, Math.min(186, zahl(k0.w, 80))), h: Math.max(6, Math.min(260, zahl(k0.h, 50))),
    rahmen: ["ohne", "linie", "strich", "flaeche"].includes(k0.rahmen) ? k0.rahmen : "linie",
    ton: TOENE[k0.ton] ? k0.ton : "grau",
  };
  const spalten = (Array.isArray(f.spalten) ? f.spalten : []).filter(s => s && s.k).map(s => ({ k: String(s.k), l: String(s.l || s.k), art: ["text", "bild", "zahl", "rf"].includes(s.art) ? s.art : "text" }));
  // doppelte Schlüssel und Namen (z. B. aus von Hand bearbeiteten Dateien) eindeutig machen; die erste Spalte behält ihren Namen
  const ks = new Set(), ls = new Set();
  for (const s of spalten) {
    while (ks.has(s.k)) s.k = "s" + uid();
    ks.add(s.k);
    if (ls.has(s.l)) { let n = 2; while (ls.has(`${s.l} ${n}`)) n++; s.l = `${s.l} ${n}`; }
    ls.add(s.l);
  }
  const teile = (Array.isArray(f.teile) ? f.teile : []).filter(t => t && typeof t === "object" && Object.hasOwn(ARTEN, t.art)).map(t => {
    const [sw, sh] = STD_GROESSE[t.art];
    const w = Math.max(1, Math.min(karte.w, zahl(t.w, sw))), h = Math.max(0, Math.min(karte.h, zahl(t.h, sh)));
    return { ...ARTEN[t.art], ...t, id: t.id || uid(), w, h,
      x: Math.max(0, Math.min(karte.w - w, zahl(t.x, 0))), y: Math.max(0, Math.min(karte.h - h, zahl(t.y, 0))) };
  });
  return {
    id: f.id || uid(), v: Math.max(1, zahl(f.v, 1)), name: String(f.name || ""),
    fach: FAECHER.includes(f.fach) ? f.fach : "text", bereich: String(f.bereich || ""), kl: ["1", "2", "3", "4"].includes(String(f.kl)) ? String(f.kl) : "",
    anw: String(f.anw || ""), wdh: f.wdh === "einmal" ? "einmal" : "eintrag",
    karte, spalten, teile, items: Array.isArray(f.items) ? f.items.filter(i => i && typeof i === "object") : [],
    ...(f.aus ? { aus: true } : {}),
  };
}

/* ---------- Farben: Töne einer Familie (Fläche pastell, Linie dunkler) ---------- */
const TOENE = {
  grau: ["#f1f3f5", "#8a939d"], blau: ["#eaf2fb", "#7d9fc7"], gruen: ["#eaf5ee", "#7fb08f"],
  gelb: ["#fdf6dc", "#c9a94a"], rosa: ["#fbecef", "#c98d9c"],
};
const ton = (fmt, farbe) => farbe === false ? ["none", FARBE.linie] : TOENE[fmt.karte.ton] || TOENE.grau;

/* ---------- Inhalte ---------- */
/* [Spaltenname] → Inhalt der Spalte; im Modus „einmal“ oder ohne Eintrag bleibt die Stelle leer */
function einsetzen(text, fmt, item) {
  return String(text || "").replace(/\[([^\]]+)\]/g, (m, name) => {
    const sp = fmt.spalten.find(s => s.l === name);
    if (!sp) return m;
    const v = item ? item[sp.k] : "";
    return v == null || v === true || v === false ? "" : schuetze(String(v));
  });
}
const wert = (fmt, item, k) => (item && k != null ? item[k] : undefined);

/* ---------- Teile zeichnen ---------- */
/* Lücken: {…} im Text; {[Wort]} ist eine Lücke mit dem Inhalt der Spalte */
function formatLuecken(text) {
  const out = [], re = /\{([^{}]*)\}/g; let i = 0, m;
  const add = (t, luecke) => { if (t) out.push({ t, luecke }); };
  while ((m = re.exec(text))) { add(text.slice(i, m.index), false); out.push({ t: m[1], luecke: true }); i = re.lastIndex; }
  add(text.slice(i), false);
  return out;
}
/* Text eines Teils als Läufe für satz(): Spalten eingesetzt, Lücken mit Lösung */
function textLaeufe(t, fmt, item, c, size) {
  const runs = [];
  for (const st of formatLuecken(String(t.text || ""))) {
    const inhalt = einsetzen(st.t, fmt, item);
    if (!st.luecke) { for (const r of parse(t.b ? `**${inhalt}**` : inhalt)) runs.push(r); continue; }
    const loes = AB.ohneAuszeichnung(inhalt);
    const w = Math.max(size * PT * 2.2, txtBreite(loes, { fam: c.fam, size }) * 1.3 + 2);
    runs.push({ luecke: w, loes });
  }
  return runs;
}
/* Schriftgröße für ein Textteil: von 100 % in 5-%-Schritten bis 60 %, bis die Höhe passt */
function textMass(t, fmt, item, c, s) {
  const x0 = t.x * s, y0 = t.y * s, w = t.w * s, h = t.h * s;
  if (!String(t.text || "").trim() || !textLaeufe(t, fmt, item, c, c.size).some(r => r.luecke != null || String(r.t || "").trim())) return null;
  const basis = c.size * (+t.gr || 1) * s, o0 = { w, fam: c.fam, lh: 1.25, align: t.align, x0, loes: c.loes };
  let sz = basis, st = null;
  AB.txPause(() => {   // ohne Direktbearbeitungs-Zähler ausprobieren
    for (let f = 1; f >= .6 - 1e-9; f -= .05) {
      sz = basis * f;
      st = satz(textLaeufe(t, fmt, item, c, sz), { ...o0, size: sz, y0 });
      if (st.h <= h + .01) break;
    }
  });
  return { sz, o0, y0, h, stH: st.h, ueber: st.h > h + .01 };
}
function textTeil(t, fmt, item, c, s) {
  const m = textMass(t, fmt, item, c, s); if (!m) return "";
  return satz(textLaeufe(t, fmt, item, c, m.sz), { ...m.o0, size: m.sz, y0: m.y0 + (m.ueber ? 0 : Math.max(0, (m.h - m.stH) / 2)) }).svg;
}
/* läuft ein Textteil auch verkleinert über? (Designer markiert es rot) */
const teilUeberlauf = (t, fmt, item, c) => t.art === "text" && !!textMass(t, fmt, item, c, 1)?.ueber;
function bildTeil(t, fmt, item, c, s) {
  const src = t.sp ? wert(fmt, item, t.sp) : t.src;
  const x0 = t.x * s, y0 = t.y * s, w = t.w * s, h = t.h * s;
  if (!src) return c.editor ? S.rect(x0, y0, w, h, { farbe: FARBE.hell, strich: "1 1" }) : "";
  return S.bild(src, x0, y0, w, h);
}
function formTeil(t, fmt, item, c, s, o) {
  const x0 = t.x * s, y0 = t.y * s, w = t.w * s, h = t.h * s;
  const [fl, li] = ton(fmt, o.farbe), strich = t.strich === "gestrichelt" ? "1.6 1.2" : undefined;
  const fill = t.flaeche && fl !== "none" ? fl : "none", farbe = o.farbe === false ? FARBE.linie : li;
  if (t.form === "kreis") return `<ellipse cx="${r2(x0 + w / 2)}" cy="${r2(y0 + h / 2)}" rx="${r2(w / 2)}" ry="${r2(h / 2)}" fill="${fill}" stroke="${farbe}" stroke-width=".35"${strich ? ` stroke-dasharray="${strich}"` : ""}/>`;
  if (t.form === "linie" || t.form === "pfeil") {
    let svg = S.linie(x0, y0, x0 + w, y0 + h, { farbe, d: .4, strich, rund: true });
    if (t.form === "pfeil") {
      const a = Math.atan2(h, w), L = 2.4, b = .45;
      const p = (d) => `${r2(x0 + w - L * Math.cos(a + d))} ${r2(y0 + h - L * Math.sin(a + d))}`;
      svg += `<path d="M${p(-b)}L${r2(x0 + w)} ${r2(y0 + h)}L${p(b)}" fill="none" stroke="${farbe}" stroke-width=".4" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    return svg;
  }
  return S.rect(x0, y0, w, h, { farbe, fill, d: .35, rx: 1.2, strich });
}
function symbolTeil(t, fmt, item, c, s) {
  const g = Math.min(t.w, t.h) * s;
  return AB.symbol(t.name || Object.keys(AB.SYM)[0], t.x * s + (t.w * s - g) / 2, t.y * s + (t.h * s - g) / 2, g);
}
/* Lösungstext (rot) zentriert in eine Fläche, Größe passend */
function loesText(text, x0, y0, w, h, c, size, align = "mitte") {
  if (text == null || text === "") return "";
  const st = AB.txPause(() => satz(schuetze(String(text)), { w, size, fam: c.fam, lh: 1.2, align, x0, y0, farbe: FARBE.loes, ohneHilfe: true, ohneTx: true }));
  return satz(schuetze(String(text)), { w, size, fam: c.fam, lh: 1.2, align, x0, y0: y0 + Math.max(0, (h - st.h) / 2), farbe: FARBE.loes, ohneHilfe: true, ohneTx: true }).svg;
}
const loesWert = (fmt, item, k) => { const v = wert(fmt, item, k); return v == null || typeof v === "boolean" ? "" : String(v); };
function antwortTeil(t, fmt, item, c, s) {
  const x0 = t.x * s, y0 = t.y * s, w = t.w * s, h = t.h * s, loes = c.loes ? loesWert(fmt, item, t.sp) : "";
  if (t.stil === "lineatur") {
    const art = LINEATUR[c.lin] ? c.lin : "2", L = LINEATUR[art], z = Math.max(1, Math.floor(t.h / L.raster + .001));
    const li = lineatur(art, t.w, z, { ohneErweiterung: true, ohneHaus: true });
    let svg = li.svg;
    if (loes) svg += txt(li.x0 + 1.5, li.grund[0], loes, { fam: c.fam, size: lineaturGroesse(art, c.fam, c.size), farbe: FARBE.loes });
    return `<g transform="translate(${r2(x0)} ${r2(y0)}) scale(${r2(s * 1e4) / 1e4})">${svg}</g>`;
  }
  const size = Math.min(c.size * s, h / PT / 1.25);
  if (t.stil === "kasten") return S.rect(x0, y0, w, h, { farbe: FARBE.linie, d: .35, rx: 1 }) + loesText(loes, x0 + 1, y0, w - 2, h, c, size);
  if (t.stil === "kaestchen") { const k = 5 * s; return S.karo(x0, y0, w - (w % k), h - (h % k), k) + loesText(loes, x0 + 1, y0, w - 2, h, c, size); }
  const g = y0 + h - .6;
  return S.linie(x0, g, x0 + w, g, { farbe: FARBE.linie, d: .3 }) + (loes ? txt(x0 + w / 2, g - .9, loes, { fam: c.fam, size, farbe: FARBE.loes, anchor: "mitte" }) : "");
}
const wahr = v => v === true || /^(ja|x|1|wahr|richtig|stimmt)$/i.test(String(v ?? "").trim());
function ankreuzTeil(t, fmt, item, c, s) {
  const g = Math.min(t.w, t.h) * s, x0 = t.x * s + (t.w * s - g) / 2, y0 = t.y * s + (t.h * s - g) / 2;
  let svg = S.rect(x0, y0, g, g, { farbe: FARBE.linie, d: .35, rx: .6 });
  if (c.loes && wahr(wert(fmt, item, t.sp))) { const p = g * .2; svg += `<path data-loes="kreuz" d="M${r2(x0 + p)} ${r2(y0 + p)}L${r2(x0 + g - p)} ${r2(y0 + g - p)}M${r2(x0 + g - p)} ${r2(y0 + p)}L${r2(x0 + p)} ${r2(y0 + g - p)}" stroke="${FARBE.loes}" stroke-width=".5" stroke-linecap="round"/>`; }
  return svg;
}
const auswahlKeys = t => [t.richtig, ...(t.falsch || [])].filter(Boolean);
function auswahlTeil(t, fmt, item, c, s) {
  const keys = (item && Array.isArray(item._o) && item._o.length ? item._o : auswahlKeys(t)).filter(k => loesWert(fmt, item, k));
  if (!keys.length) return "";
  const x0 = t.x * s, y0 = t.y * s, w = t.w * s, h = t.h * s, unter = t.anordnung === "unter", n = keys.length;
  const texte = keys.map(k => loesWert(fmt, item, k)), zh = unter ? h / n : h, LUFT = 3 * s;
  /* Größe: passt in die Höhe; nebeneinander zusätzlich alle Wörter mit Luft in die Breite – sonst kleiner (bis 60 %) */
  let size = Math.min(c.size * s, zh / PT / 1.35);
  const breiten = sz => texte.map(tx => txtBreite(tx, { fam: c.fam, size: sz }));
  const passt = sz => unter ? Math.max(...breiten(sz)) <= w : breiten(sz).reduce((a, b) => a + b, 0) + LUFT * (n - 1) <= w;
  for (let f = 1; f > .6 && !passt(size); f -= .05) size = Math.min(c.size * s, zh / PT / 1.35) * (f - .05);
  const bw = breiten(size), luft = unter ? 0 : Math.max(LUFT, Math.min(10 * s, (w - bw.reduce((a, b) => a + b, 0)) / Math.max(1, n - 1)));   // gleichmäßige, aber nicht übergroße Abstände
  const gesamt = bw.reduce((a, b) => a + b, 0) + luft * (n - 1);
  let svg = "", xx = x0 + (unter ? 0 : Math.max(0, (w - gesamt) / 2));
  texte.forEach((text, i) => {
    const cx = unter ? x0 + w / 2 : xx + bw[i] / 2, cy = unter ? y0 + zh * (i + .5) : y0 + h / 2;
    svg += txt(cx, cy + size * PT * .3, text, { fam: c.fam, size, anchor: "mitte" });
    if (c.loes && keys[i] === t.richtig) {
      const rx = bw[i] / 2 + Math.min(1.6, luft / 2 - .1), ry = Math.min(size * PT * .75, zh / 2);
      svg += `<ellipse data-loes="kreis" cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="none" stroke="${FARBE.loes}" stroke-width=".45"/>`;
    }
    xx += bw[i] + luft;
  });
  return svg;
}
function zeichnenTeil(t, fmt, item, c, s) {
  return t.rahmen === false ? "" : S.rect(t.x * s, t.y * s, t.w * s, t.h * s, { farbe: FARBE.linie, d: .35, rx: 1.5 });
}
/* Verbindungspunkt: gefüllter Kreis in der Mitte des Teils */
function punktTeil(t, fmt, item, c, s) {
  return `<circle cx="${r2((t.x + t.w / 2) * s)}" cy="${r2((t.y + t.h / 2) * s)}" r="${r2(Math.min(1, Math.min(t.w, t.h) / 2) * s)}" fill="${FARBE.tinte}"/>`;
}
/* Verbinden: Punkt rechts oder gemischte Teile → Karten untereinander, rechte Seite in gemischter Reihenfolge */
const formatHatVerbinden = fmt => (fmt?.teile || []).some(t => (t.art === "punkt" && t.seite === "rechts") || t.gemischt);
/* Reihenfolge ohne Fixpunkt (bei einem Eintrag nicht möglich) */
function verbindenReihe(n) {
  if (n < 2) return n ? [0] : [];
  let p; do p = mischen([...Array(n).keys()]); while (p.some((x, i) => x === i));
  return p;
}
const ZEICHNER = { punkt: punktTeil, text: textTeil, bild: bildTeil, form: formTeil, symbol: symbolTeil, antwort: antwortTeil, ankreuz: ankreuzTeil, auswahl: auswahlTeil, zeichnen: zeichnenTeil };
function teilZeichnen(t, fmt, item, c, s = 1, o = {}) {
  const z = ZEICHNER[t.art];
  return z ? z(t, fmt, item, c, s, o) : "";
}

/* ---------- Karte ---------- */
function rahmenZeichnen(fmt, s = 1, o = {}) {
  const k = fmt.karte, w = k.w * s, h = k.h * s, [fl, li] = ton(fmt, o.farbe);
  if (k.rahmen === "ohne") return "";
  const fill = k.rahmen === "flaeche" && fl !== "none" ? fl : "none";
  return S.rect(.2, .2, w - .4, h - .4, { farbe: o.farbe === false ? FARBE.linie : li, fill, d: .35, rx: 2.5, strich: k.rahmen === "strich" ? "1.6 1.2" : undefined });
}
function karteZeichnen(fmt, item, c, s, o) {
  const svg = rahmenZeichnen(fmt, s, o);
  const bsp = !c.loes && o.beispiel && o.karteNr === 0, ct = bsp ? { ...c, loes: true } : c;
  let teile = "";
  for (const t of fmt.teile) teile += teilZeichnen(t, fmt, t.gemischt ? o.item2 : item, ct, s, o);
  return svg + (bsp ? teile.split(FARBE.loes).join(FARBE.tinte) : teile);
}

/* ---------- Ganzer Baustein: Karten im Raster ---------- */
const ABST = 6;       // Abstand zwischen Karten (mm), rückt beim Schmalziehen bis 60 % zusammen
const ABST_Y = 5;     // Abstand zwischen Kartenreihen
function formatZeichnen(fmt, items, c, o = {}) {
  const k = fmt.karte, einmal = fmt.wdh === "einmal", verb = formatHatVerbinden(fmt) && !einmal;
  const liste = einmal ? [null] : (items && items.length ? items : [null]);
  const n = liste.length, fest = verb ? 1 : /^[1-6]$/.test(String(o.sp || "")) ? +o.sp : 0;
  const zelleW = fest ? Math.max(k.w, (c.w - (fest - 1) * ABST) / fest) : k.w;
  const r = AB.raster(n, c.w, Math.min(zelleW, c.w), ABST);
  const s = r.sp === 1 && c.w < k.w ? c.w / k.w : 1;
  const reiheH = k.h * s + ABST_Y;
  /* Verbinden in Gruppen, die sicher auf eine Seite passen: zwischen den Gruppen darf umbrochen werden,
     die Linien bleiben innerhalb ihrer Gruppe */
  let gruppen = [[0, n]];
  if (verb) {
    const sd = c.doc?.s || {}, H = (AB.masse ? AB.masse(sd).H : 297) || 297, nutz = H - 2 * (sd.rand ?? 14) - 40;
    const G = Math.max(2, Math.floor((nutz + ABST_Y) / reiheH));
    if (n > G) {
      /* Seiten möglichst füllen: volle Gruppen, Rest am Ende; ein einzelner Rest bekommt einen Partner aus der Gruppe davor */
      gruppen = [];
      for (let a = 0; a < n; a += G) gruppen.push([a, Math.min(n, a + G)]);
      const l = gruppen[gruppen.length - 1];
      if (l[1] - l[0] === 1) { gruppen[gruppen.length - 2][1]--; l[0]--; }
    }
  }
  /* gemischte Reihenfolge je Gruppe: aus dem Baustein (gen), sonst um eins verschoben; bei mehreren Gruppen
     bestimmt perm nur die Reihenfolge, daraus wird je Gruppe ein Ring (nie ein Eintrag auf seinem Platz) */
  let perm = null;
  if (verb) {
    const gueltig = Array.isArray(o.perm) && o.perm.length === n;
    if (gruppen.length === 1 && gueltig) perm = o.perm;
    else {
      perm = [];
      for (const [a, b] of gruppen) {
        const idx = Array.from({ length: b - a }, (_, i) => a + i);
        const sig = gueltig ? [...idx].sort((x, y) => o.perm[x] - o.perm[y]) : idx;
        sig.forEach((i, kk) => { perm[i] = sig[(kk + 1) % sig.length]; });
      }
    }
  }
  let svg = "";
  const pos = [];
  liste.forEach((item, i) => {
    const p = r.pos(i), y = p.z * reiheH;
    pos.push({ x: p.x, y });
    svg += `<g transform="translate(${r2(p.x)} ${r2(y)})">${karteZeichnen(fmt, item, c, s, { ...o, karteNr: i, item2: perm ? liste[perm[i]] : item })}</g>`;
  });
  const reihen = Math.ceil(n / r.sp), h = reihen * reiheH - ABST_Y;
  /* Umbruch: normal nach jeder Kartenreihe, bei Verbinden nur zwischen den Gruppen */
  const br = verb ? gruppen.slice(0, -1).map(([, b]) => r2(b * reiheH - ABST_Y / 2)) : Array.from({ length: reihen - 1 }, (_, i) => r2(i * reiheH + k.h * s + ABST_Y / 2));
  /* Lösungslinien: linker Punkt von Karte i → rechter Punkt der Karte j mit perm[j] = i */
  const linien = [];
  const pl = fmt.teile.find(t => t.art === "punkt" && t.seite !== "rechts"), pr = fmt.teile.find(t => t.art === "punkt" && t.seite === "rechts");
  if (perm && pl && pr && items && items.length && (c.loes || o.beispiel)) {
    const mitte = t => [(t.x + t.w / 2) * s, (t.y + t.h / 2) * s];
    const [lx, ly] = mitte(pl), [rx, ry] = mitte(pr);
    for (let i = 0; i < n; i++) {
      const j = perm.indexOf(i); if (j < 0) continue;
      if (!c.loes && i !== 0) continue;   // Beispiel: nur die erste Linie, in Tinte
      linien.push({ von: i, nach: j });
      svg += `<line data-loes="linie" x1="${r2(pos[i].x + lx)}" y1="${r2(pos[i].y + ly)}" x2="${r2(pos[j].x + rx)}" y2="${r2(pos[j].y + ry)}" stroke="${c.loes ? FARBE.loes : FARBE.tinte}" stroke-width=".45" stroke-linecap="round"/>`;
    }
  }
  if (c.editor && !(items && items.length) && !einmal) svg += AB.txt ? AB.txt(2, k.h * s / 2, "Noch keine Einträge", { fam: AB.bs(), size: c.size * .6, farbe: FARBE.grau }) : "";
  return { h, svg, br, zonen: [], s, sp: r.sp, reiheH, anzahl: n, linien, gruppen };
}

/* ---------- Baustein „eigen“ ---------- */
baustein("eigen", {
  name: "Eigenes Format", kat: "text", versteckt: true, beispiel: true, ic: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM15 15l4 4M13 17.5h4",
  neu: () => ({ fmt: formatNormal({}), liste: [], ohne: [], n: 12, misch: false, sp: "auto", farbe: true }),
  anw: "",
  f: [
    { t: "fmtliste", k: "liste", l: "Inhalte", wenn: d => d.fmt?.wdh !== "einmal" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 200, gen: true, wenn: d => d.fmt?.wdh !== "einmal" },
    { t: "an", k: "misch", l: "Mischen", gen: true, wenn: d => d.fmt?.wdh !== "einmal" },
    { t: "wahl", k: "sp", l: "Karten pro Reihe", o: [["auto", "Auto"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"]], wenn: d => d.fmt?.wdh !== "einmal" },
    { t: "an", k: "farbe", l: "Farben", standard: true },
    { t: "wuerfel", l: "Neu mischen", wenn: d => formatHatVerbinden(d.fmt) || !!d.misch },
  ],
  gen(d) {
    if (d.fmtId) { const f = formatHolen(d.fmtId); delete d.fmtId; if (f) Object.assign(d, formatBaustein(f)); }
    const ohne = new Set(d.ohne || []);
    let l = (d.liste || []).filter((_, i) => !ohne.has(i));
    if (d.misch) l = mischen(l);
    if (l.length && !(+d.n <= l.length)) d.n = l.length;   // Anzahl nie größer als die Liste
    d.items = l.slice(0, Math.max(0, +d.n || l.length));
    if (formatHatVerbinden(d.fmt) && (!Array.isArray(d.perm) || d.perm.length !== d.items.length)) d.perm = verbindenReihe(d.items.length);
    const aw = (d.fmt?.teile || []).filter(t => t.art === "auswahl");
    if (aw.length) for (const it of d.items) {
      const keys = aw.flatMap(auswahlKeys);
      if (!Array.isArray(it._o) || it._o.length !== keys.length || keys.some(k => !it._o.includes(k))) it._o = mischen(keys);
    }
  },
  render(d, c) {
    const fmt = formatNormal(d.fmt);
    return formatZeichnen(fmt, d.items || [], c, { sp: d.sp, farbe: d.farbe !== false, beispiel: !!c.beispiel, perm: d.perm });
  },
});

/* ---------- Startvorlagen: nur Aufbau (Spalten, Teile, Aufgabenstellung), keine Inhalte ----------
   Aufgabenstellungen nur aus den schon übersetzten Sätzen (sprachen-*.js), damit sie mitübersetzt werden */
const V = (id, name, anw, karte, spalten, teile) => ({ id, name, fmt: { id: "vorlage-" + id, v: 0, name: "", anw, wdh: "eintrag", karte: { rahmen: "linie", ton: "grau", ...karte }, spalten, items: [], teile } });
const SP = (k, l, art = "text") => ({ k, l, art });
const FORMAT_VORLAGEN = [
  V("bildwort", "Bild und Wort schreiben", "Schreibe das Wort unter das Bild.", { w: 50, h: 44 }, [SP("bild", "Bild", "bild"), SP("wort", "Wort")], [
    { id: "b", art: "bild", x: 5, y: 3, w: 40, h: 26, sp: "bild" },
    { id: "a", art: "antwort", x: 5, y: 34, w: 40, h: 8, sp: "wort", stil: "linie" }]),
  V("frage", "Frage und Antwort", "Beantworte die Fragen.", { w: 180, h: 34 }, [SP("frage", "Frage"), SP("antwort", "Antwort")], [
    { id: "f", art: "text", x: 2, y: 2, w: 176, h: 8, text: "[Frage]" },
    { id: "a", art: "antwort", x: 2, y: 12, w: 176, h: 20, sp: "antwort", stil: "lineatur" }]),
  V("richtigfalsch", "Richtig oder falsch", "Kreuze an.", { w: 180, h: 12, rahmen: "ohne" }, [SP("satz", "Satz"), SP("stimmt", "Stimmt", "rf")], [
    { id: "s", art: "text", x: 2, y: 2, w: 160, h: 8, text: "[Satz]" },
    { id: "k", art: "ankreuz", x: 168, y: 2.5, w: 7, h: 7, sp: "stimmt" }]),
  V("einkreisen", "Wort einkreisen", "Kreise ein.", { w: 120, h: 26 }, [SP("bild", "Bild", "bild"), SP("wort", "Wort"), SP("f1", "Falsch 1"), SP("f2", "Falsch 2")], [
    { id: "b", art: "bild", x: 2, y: 2, w: 22, h: 22, sp: "bild" },
    { id: "w", art: "auswahl", x: 30, y: 8, w: 86, h: 10, richtig: "wort", falsch: ["f1", "f2"], anordnung: "neben" }]),
  V("verbinden", "Bild und Wort verbinden", "Verbinde das Bild mit dem passenden Wort.", { w: 120, h: 22, rahmen: "ohne" }, [SP("bild", "Bild", "bild"), SP("wort", "Wort")], [
    { id: "b", art: "bild", x: 2, y: 2, w: 18, h: 18, sp: "bild" },
    { id: "pl", art: "punkt", x: 26, y: 9, w: 4, h: 4, seite: "links" },
    { id: "pr", art: "punkt", x: 78, y: 9, w: 4, h: 4, seite: "rechts" },
    { id: "t", art: "text", x: 84, y: 6, w: 34, h: 10, text: "[Wort]", align: "links", gemischt: true }]),
];

/* ---------- Gespeicherte Formate (ABSpeicher, art "format") ---------- */
const formate = () => (window.ABSpeicher?.eigene?.("format") || []);
const formatHolen = id => formate().find(f => f.id === id) || null;
/* fertiger Baustein (ohne id/typ) aus einem Format: Inhaltsliste = Startinhalte, alle gezeigt */
function formatBaustein(f0) {
  const fmt = formatNormal(f0); delete fmt.aus;
  const liste = JSON.parse(JSON.stringify(fmt.items));
  return { typ: "eigen", fmt, liste, items: JSON.parse(JSON.stringify(liste)), ohne: [], n: Math.max(1, liste.length), misch: false, sp: "auto", farbe: true, anw: fmt.anw };
}
/* neue Fassung übernehmen: Inhalte bleiben, soweit ihre Spalten noch existieren */
function formatAktualisieren(b, f0) {
  const fmt = formatNormal(f0); delete fmt.aus;
  const keys = new Set(fmt.spalten.map(s0 => s0.k));
  b.fmt = fmt;
  b.liste = (b.liste || []).map(it => Object.fromEntries(Object.entries(it).filter(([k]) => k === "bq" || keys.has(k))));
  b.items?.forEach(it => delete it._o);
  return b;
}
const neuereFassung = b => { const f = b?.typ === "eigen" && b.fmt?.id ? formatHolen(b.fmt.id) : null; return f && (+f.v || 1) > (+b.fmt.v || 1) ? f : null; };
/* Zeilen für die Bausteinliste: je Fach die Bereiche mit ihren Formaten; ohne Bereich → „Eigene Formate“ */
function formatExtra(fach) {
  const gr = new Map();
  for (const f of formate()) {
    if (f.aus || (f.fach || "text") !== fach) continue;
    const ber = f.bereich || "Eigene Formate", name = f.name || "Ohne Namen";
    if (!gr.has(ber)) gr.set(ber, []);
    gr.get(ber).push({ art: "rec", rec: { typ: "eigen", vor: JSON.stringify({ fmtId: f.id }), name, kl: f.kl || "", eigenFmt: f.id, such: (name + " eigenes format").toLowerCase() } });
  }
  return [...gr].map(([bereich, zeilen]) => ({ bereich, kl: "", zeilen }));
}

/* ---------- Inhaltsliste (Seitenleiste am Baustein und Designer) ----------
   Spalten aus fmt.spalten; Häkchen „verwenden“ je Zeile (ohne = Indizes), Einfügen aus Tabellen (Tab = Spalte, Zeile = Eintrag) */
const ex = AB.x;
function fmtListeHtml(fmt, liste, o = {}) {
  const sp = fmt.spalten || [], ohne = new Set(o.ohne || []), mitOhne = o.ohne !== undefined;
  const zelle = (it, r, s0) => {
    const v = it?.[s0.k];
    if (s0.art === "rf") return `<td class="rf"><input type="checkbox" data-r="${r}" data-sp="${ex(s0.k)}" ${v === true ? "checked" : ""} aria-label="${ex(s0.l)}"></td>`;
    if (s0.art === "bild") return `<td class="bild"><button data-bild data-r="${r}" data-sp="${ex(s0.k)}" data-tip="Bild wählen">${v ? `<img src="${ex(v)}" alt="">` : "+"}</button></td>`;
    return `<td><input type="text"${s0.art === "zahl" ? ' inputmode="decimal"' : ""} data-r="${r}" data-sp="${ex(s0.k)}" value="${ex(v ?? "")}" aria-label="${ex(s0.l)}"></td>`;
  };
  if (!sp.length) return `<div class="ab-fmtliste" data-fmtliste><p class="leer">Keine Spalten</p></div>`;
  return `<div class="ab-fmtliste" data-fmtliste tabindex="-1"><div class="ab-fmtliste-box"><table>
    <thead><tr>${mitOhne ? "<th></th>" : ""}${sp.map(s0 => `<th>${ex(s0.l)}</th>`).join("")}<th></th></tr></thead>
    <tbody>${liste.map((it, r) => `<tr data-r="${r}" class="${ohne.has(r) ? "aus" : ""}${o.aktiv === r ? " aktiv" : ""}">${mitOhne ? `<td class="ein"><button data-ohne="${r}" class="${ohne.has(r) ? "" : "an"}" data-tip="${ohne.has(r) ? "Verwenden" : "Nicht verwenden"}"></button></td>` : ""}${sp.map(s0 => zelle(it, r, s0)).join("")}<td class="weg"><button data-weg="${r}" data-tip="Zeile löschen">×</button></td></tr>`).join("")}</tbody>
  </table></div><button class="ab-fmtliste-neu" data-neu>+ Zeile</button></div>`;
}
/* holen() → { liste, ohne }; aendern(struktur) nach jeder Änderung (struktur: Zeilen hinzu/weg → Liste neu zeichnen) */
function fmtListeBinden(el, fmt, holen, aendern, o = {}) {
  const sp = fmt.spalten || [];
  const anzahlFolgt = (fn) => { const { liste, ohne } = holen(), vorher = liste.length - ohne.length; fn(liste, ohne); return vorher; };
  const strukturell = (fn) => { o.vorher?.(true); const vorher = anzahlFolgt(fn); aendern(true, vorher); };
  el.addEventListener("input", e => {
    const i = e.target.closest("input[data-r]"); if (!i) return;
    o.vorher?.(false);
    const { liste } = holen(), r = +i.dataset.r, it = liste[r] || (liste[r] = {});
    it[i.dataset.sp] = i.type === "checkbox" ? i.checked : i.value;
    aendern(false);
  });
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) { const tr = e.target.closest("tr[data-r]"); if (tr && o.zeile) o.zeile(+tr.dataset.r); return; }
    if (b.dataset.ohne != null) return strukturell((l, ohne) => { const r = +b.dataset.ohne, k = ohne.indexOf(r); k < 0 ? ohne.push(r) : ohne.splice(k, 1); ohne.sort((a, c) => a - c); });
    if (b.dataset.weg != null) return strukturell((l, ohne) => { const r = +b.dataset.weg; l.splice(r, 1); const neu = ohne.filter(x => x !== r).map(x => x > r ? x - 1 : x); ohne.length = 0; ohne.push(...neu); });
    if (b.hasAttribute("data-neu")) return strukturell(l => l.push({}));
    if (b.hasAttribute("data-bild") && o.galerie) o.galerie(res => { if (!res?.src) return; o.vorher?.(true); const { liste } = holen(), r = +b.dataset.r, sp = b.dataset.sp, z = liste[r] ||= {}; z[sp] = res.src; z.bq = { ...(z.bq || {}) }; if (res.bq) z.bq[sp] = res.bq; else delete z.bq[sp]; if (!Object.keys(z.bq).length) delete z.bq; aendern(true); });
  });
  el.addEventListener("paste", e => {
    const t = e.clipboardData?.getData("text/plain") || "";
    if (!/[\t\n]/.test(t.trim())) return;
    e.preventDefault();
    const zeilen = t.replace(/\r/g, "").split("\n").filter(z => z.trim());
    strukturell(l => { for (const z of zeilen) { const it = {}; z.split("\t").forEach((v, i) => { const s0 = sp[i]; if (!s0) return; it[s0.k] = s0.art === "rf" ? /^(ja|x|1|wahr|richtig|stimmt)$/i.test(v.trim()) : v.trim(); }); l.push(it); } });
  });
}

Object.assign(AB, { FORMAT_VORLAGEN, formatHatVerbinden, teilUeberlauf, formatRahmen: rahmenZeichnen, formatHolen, formatBaustein, formatAktualisieren, formatNeuer: neuereFassung, formatExtra, fmtListeHtml, fmtListeBinden, formatNormal, formatLuecken, teilZeichnen, formatZeichnen, FORMAT_TOENE: TOENE, FORMAT_ARTEN: ARTEN, FORMAT_GROESSE: STD_GROESSE });
})();
