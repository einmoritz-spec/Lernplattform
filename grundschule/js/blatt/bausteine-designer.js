/* Arbeitsblatt – eigene Formate aus dem Baustein-Designer
   Ein Format ist eine Karte mit frei platzierten Teilen; die Karte wiederholt sich je Eintrag der Inhaltsliste.
   Datenmodell: grundschule/plan/BAUSTEINDESIGNER_UMSETZUNG.md */
(() => {
"use strict";
const { satz, S, FARBE, PT, r2, mischen, baustein, schuetze, uid } = AB;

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
function textTeil(t, fmt, item, c, s) {
  const x0 = t.x * s, y0 = t.y * s, w = t.w * s, h = t.h * s;
  const inhalt = einsetzen(t.text, fmt, item);
  if (!inhalt.trim()) return "";
  const basis = c.size * (+t.gr || 1) * s;
  let sz = basis, st = null;
  for (let f = 1; f >= .6 - 1e-9; f -= .05) {
    sz = basis * f;
    st = satz(t.b ? `**${inhalt}**` : inhalt, { w, size: sz, fam: c.fam, lh: 1.25, align: t.align, x0, y0 });
    if (st.h <= h + .01) break;
  }
  if (st.h < h) st = satz(t.b ? `**${inhalt}**` : inhalt, { w, size: sz, fam: c.fam, lh: 1.25, align: t.align, x0, y0: y0 + (h - st.h) / 2 });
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
const ZEICHNER = { text: textTeil, bild: bildTeil, form: formTeil, symbol: symbolTeil };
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
  for (const t of fmt.teile) svg += teilZeichnen(t, fmt, item, c, s, o);
  return svg;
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
  },
  render(d, c) {
    const fmt = formatNormal(d.fmt);
    return formatZeichnen(fmt, d.items || [], c, { sp: d.sp, farbe: d.farbe !== false, beispiel: !!c.beispiel });
  },
});

Object.assign(AB, { formatNormal, teilZeichnen, formatZeichnen, FORMAT_TOENE: TOENE, FORMAT_ARTEN: ARTEN, FORMAT_GROESSE: STD_GROESSE });
})();
