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
};
const STD_GROESSE = { text: [40, 8], bild: [30, 24], form: [20, 14], symbol: [8, 8], antwort: [40, 8], ankreuz: [6, 6], auswahl: [50, 8], zeichnen: [40, 30] };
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
  const teile = (Array.isArray(f.teile) ? f.teile : []).filter(t => t && ARTEN[t.art]).map(t => {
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
function textTeil(t, fmt, item, c, s) {
  const x0 = t.x * s, y0 = t.y * s, w = t.w * s, h = t.h * s;
  if (!String(t.text || "").trim() || !textLaeufe(t, fmt, item, c, c.size).some(r => r.luecke != null || String(r.t || "").trim())) return "";
  const basis = c.size * (+t.gr || 1) * s, o0 = { w, fam: c.fam, lh: 1.25, align: t.align, x0, loes: c.loes };
  let sz = basis, st = null;
  for (let f = 1; f >= .6 - 1e-9; f -= .05) {
    sz = basis * f;
    st = satz(textLaeufe(t, fmt, item, c, sz), { ...o0, size: sz, y0 });
    if (st.h <= h + .01) break;
  }
  if (st.h < h) st = satz(textLaeufe(t, fmt, item, c, sz), { ...o0, size: sz, y0: y0 + (h - st.h) / 2 });
  return st.svg;
}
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
  const st = satz(schuetze(String(text)), { w, size, fam: c.fam, lh: 1.2, align, x0, y0, farbe: FARBE.loes, ohneHilfe: true, ohneTx: true });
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
  const bw = breiten(size), luft = unter ? 0 : Math.max(LUFT, (w - bw.reduce((a, b) => a + b, 0)) / Math.max(1, n - 1));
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
const ZEICHNER = { text: textTeil, bild: bildTeil, form: formTeil, symbol: symbolTeil, antwort: antwortTeil, ankreuz: ankreuzTeil, auswahl: auswahlTeil, zeichnen: zeichnenTeil };
function teilZeichnen(t, fmt, item, c, s = 1, o = {}) {
  const z = ZEICHNER[t.art];
  return z ? z(t, fmt, item, c, s, o) : "";
}

/* ---------- Karte ---------- */
function karteZeichnen(fmt, item, c, s, o) {
  const k = fmt.karte, w = k.w * s, h = k.h * s, [fl, li] = ton(fmt, o.farbe);
  let svg = "";
  if (k.rahmen !== "ohne") {
    const fill = k.rahmen === "flaeche" && fl !== "none" ? fl : "none";
    svg += S.rect(.2, .2, w - .4, h - .4, { farbe: o.farbe === false ? FARBE.linie : li, fill, d: .35, rx: 2.5, strich: k.rahmen === "strich" ? "1.6 1.2" : undefined });
  }
  const bsp = !c.loes && o.beispiel && o.karteNr === 0, ct = bsp ? { ...c, loes: true } : c;
  let teile = "";
  for (const t of fmt.teile) teile += teilZeichnen(t, fmt, item, ct, s, o);
  return svg + (bsp ? teile.split(FARBE.loes).join(FARBE.tinte) : teile);
}

/* ---------- Ganzer Baustein: Karten im Raster ---------- */
const ABST = 6;       // Abstand zwischen Karten (mm), rückt beim Schmalziehen bis 60 % zusammen
const ABST_Y = 5;     // Abstand zwischen Kartenreihen
function formatZeichnen(fmt, items, c, o = {}) {
  const k = fmt.karte, einmal = fmt.wdh === "einmal";
  const liste = einmal ? [null] : (items && items.length ? items : [null]);
  const n = liste.length, fest = /^[1-6]$/.test(String(o.sp || "")) ? +o.sp : 0;
  const zelleW = fest ? Math.max(k.w, (c.w - (fest - 1) * ABST) / fest) : k.w;
  const r = AB.raster(n, c.w, Math.min(zelleW, c.w), ABST);
  const s = r.sp === 1 && c.w < k.w ? c.w / k.w : 1;
  const reiheH = k.h * s + ABST_Y;
  let svg = "";
  liste.forEach((item, i) => {
    const p = r.pos(i), y = p.z * reiheH;
    svg += `<g transform="translate(${r2(p.x)} ${r2(y)})">${karteZeichnen(fmt, item, c, s, { ...o, karteNr: i })}</g>`;
  });
  const reihen = Math.ceil(n / r.sp), h = reihen * reiheH - ABST_Y;
  const br = Array.from({ length: reihen - 1 }, (_, i) => r2(i * reiheH + k.h * s + ABST_Y / 2));
  if (c.editor && !(items && items.length) && !einmal) svg += AB.txt ? AB.txt(2, k.h * s / 2, "Noch keine Einträge", { fam: AB.bs(), size: c.size * .6, farbe: FARBE.grau }) : "";
  return { h, svg, br, zonen: [], s, sp: r.sp, reiheH, anzahl: n };
}

/* ---------- Baustein „eigen“ ---------- */
baustein("eigen", {
  name: "Eigenes Format", kat: "text", versteckt: true, ic: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM15 15l4 4M13 17.5h4",
  neu: () => ({ fmt: formatNormal({}), liste: [], ohne: [], n: 12, misch: false, sp: "auto", farbe: true }),
  anw: "",
  f: [],
  gen(d) {
    const ohne = new Set(d.ohne || []);
    let l = (d.liste || []).filter((_, i) => !ohne.has(i));
    if (d.misch) l = mischen(l);
    d.items = l.slice(0, Math.max(0, +d.n || l.length));
    const aw = (d.fmt?.teile || []).filter(t => t.art === "auswahl");
    if (aw.length) for (const it of d.items) {
      const keys = aw.flatMap(auswahlKeys);
      if (!Array.isArray(it._o) || it._o.length !== keys.length || keys.some(k => !it._o.includes(k))) it._o = mischen(keys);
    }
  },
  render(d, c) {
    const fmt = formatNormal(d.fmt);
    return formatZeichnen(fmt, d.items || [], c, { sp: d.sp, farbe: d.farbe !== false, beispiel: !!c.beispiel });
  },
});

Object.assign(AB, { formatNormal, formatLuecken, teilZeichnen, formatZeichnen, FORMAT_TOENE: TOENE, FORMAT_ARTEN: ARTEN, FORMAT_GROESSE: STD_GROESSE });
})();
