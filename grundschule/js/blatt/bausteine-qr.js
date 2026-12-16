/* Arbeitsblatt – QR-Codes zum Vorlesen
   1. Baustein „QR-Code“: eigener Link oder eigener Text zum Vorlesen
   2. QR-Code an jeder Aufgabenstellung (b.vq): liest die Aufgabenstellung vor – auf Deutsch, erst Deutsch und dann
      die Übersetzung oder nur die Übersetzung (Sprache wie das Blatt oder je Aufgabe: b.vqSpr, b.vqArt)
   Gelesen wird auf der schlanken Seite v/ (Wurzel der Lernplattform) mit der besten Stimme des Geräts.
   Plan: plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 8. Erzeugt offline mit qrcode-lib.js (MIT). */
(() => {
"use strict";
const { satz, S, FARBE, r2, baustein } = AB;
/* Adresse des Portals: online die eigene, lokal (Entwicklung, exe) die veröffentlichte Seite */
const basis = () => /^https:/.test(location.protocol) && !/localhost|127\.0\.0\.1/.test(location.host) ? location.origin + location.pathname : "https://einmoritz-spec.github.io/Lernplattform/grundschule/";
const leser = () => basis().replace(/grundschule\/.*$/, "") + "v/";

/* ---------- Vorlese-Adresse: so kurz wie möglich (kleiner Code = sicher scannbar) ---------- */
const pct = s => encodeURIComponent(s).replace(/%20/g, "+");
const b64 = s => { let bin = ""; for (const x of new TextEncoder().encode(s)) bin += String.fromCharCode(x); return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
/* je Text die kürzere Schreibweise: Prozent (lateinische Schrift) oder base64url (arabische, kyrillische … Schrift) */
const feld = (k, s) => { const p = pct(s), b = b64(s); return p.length <= b.length ? `${k}=${p}` : `${k.toUpperCase()}=${b}`; };
/* Text so, wie er gesprochen wird: ohne Auszeichnung, Lücken als Pause */
const sprechbar = s => AB.ohneAuszeichnung(String(s || "")).replace(/_{2,}|\.{4,}/g, "…").replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
AB.vorleseLink = teile => {
  const t = teile.map(x => x && { l: x.l || "de", t: sprechbar(x.t) }).filter(x => x?.t); if (!t.length) return "";
  const p = []; if (t[0].l !== "de") p.push("l=" + t[0].l); p.push(feld("t", t[0].t));
  if (t[1]) p.push("m=" + t[1].l, feld("u", t[1].t));
  return leser() + "#" + p.join("&");
};

/* ---------- QR-Matrix und Zeichnung ---------- */
const MCACHE = new Map();
function matrix(text, stufe = "M") {
  if (typeof qrcode !== "function" || !text) return null;
  const key = stufe + text; if (MCACHE.has(key)) return MCACHE.get(key);
  qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
  const q = qrcode(0, stufe); q.addData(text, "Byte"); q.make();
  const n = q.getModuleCount(), m = [];
  for (let y = 0; y < n; y++) { m.push([]); for (let x = 0; x < n; x++) m[y].push(q.isDark(y, x)); }
  if (MCACHE.size > 300) MCACHE.clear();
  MCACHE.set(key, m); return m;
}
/* Fehlerkorrektur M; bei langen Adressen L, damit die Punkte groß genug bleiben */
const qrMatrix = text => { const m = matrix(text, "M"); return m && m.length > 45 ? matrix(text, "L") : m; };
const qrSvg = (m, x, y, g, rand = 2) => {
  const n = m.length, z = g / (n + 2 * rand); let p = "";
  for (let yy = 0; yy < n; yy++) for (let xx = 0; xx < n; xx++) if (m[yy][xx]) p += `M${r2(x + (xx + rand) * z)} ${r2(y + (yy + rand) * z)}h${r2(z)}v${r2(z)}h-${r2(z)}z`;
  return `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(g)}" height="${r2(g)}" fill="#fff"/><path d="${p}" fill="#000" shape-rendering="crispEdges"/>`;
};

/* ---------- QR an der Aufgabenstellung ---------- */
/* Sprache: b.vqSpr "" = wie das Blatt, "de" = nur Deutsch, sonst Sprachcode mit b.vqArt "zusatz" (erst Deutsch) | "nur" */
AB.vorleseSprache = (b, s) => {
  const spr = b.vqSpr || "";
  if (!spr) return s?.sprache && AB.SP?.[s.sprache] ? { code: s.sprache, nur: !!(s.spracheNur || s.spracheArt === "nur"), blatt: true } : null;
  return spr === "de" || !AB.SP?.[spr] ? null : { code: spr, nur: b.vqArt === "nur" };
};
/* Was der Code vorliest: [{l, t}], dazu, ob die Übersetzung fehlt oder unvollständig ist */
AB.vorleseTeile = (b, s) => {
  const text = (b.anw || "").trim(); if (!text) return { teile: [] };
  const L = AB.vorleseSprache(b, s), u = L ? AB.uebersetze?.(text, L.code) : null;
  if (!L) return { teile: [{ l: "de", t: text }] };
  if (!u) return { teile: [{ l: "de", t: text }], fehlt: L.code };
  if (L.nur) return { teile: [{ l: L.code, t: u.t }], teilweise: !u.voll, L };
  return { teile: [{ l: "de", t: text }, { l: L.code, t: u.t }], teilweise: !u.voll, L };
};
/* Größe: Punkte mindestens 0,36 mm (sicher mit jedem Handy), höchstens 24 mm */
const MODUL = .36;
AB.vorleseQr = (b, c) => {
  const { teile } = AB.vorleseTeile(b, c?.doc?.s), link = AB.vorleseLink(teile), m = link && qrMatrix(link);
  if (!m) return null;
  return { m, g: Math.min(24, Math.max(13, (m.length + 4) * MODUL)), link };
};
/* Einschnapp-Platz für ein Symbol neben dem QR-Code (Vorlesen, Video, Internet …): wird immer freigehalten,
   damit nichts springt; im Editor zeigt ein gestrichelter Platz, wo ein Symbol einrastet (Overlay, nicht gedruckt).
   Marker data-qrslot: Lage des Platzes für den Editor (symPlaetze) */
AB.qrPlatz = (x, y, s, key) => `<g data-qrslot="1" data-x="${r2(x)}" data-y="${r2(y)}" data-g="${r2(s)}"></g>` + (key && AB.SYM?.[key] ? AB.symbol(key, x, y, s) : "");
const LUFT = 1.6;
/* QR an der Aufgabenstellung: Code rechtsbündig, der Platz links daneben, mittig zur Höhe des Codes */
AB.vorleseQrMass = (q, d) => { if (!q) return null; const s = Math.min(d * 1.5, q.g * .5); return { s, w: q.g + LUFT + s + 2.4 }; };
AB.vorleseQrSvg = (q, x, y, s, key) => qrSvg(q.m, x, y, q.g) + AB.qrPlatz(x - LUFT - s, y + (q.g - s) / 2, s, key);

/* ---------- Baustein „QR-Code“ ---------- */
function inhalt(d) {
  if (d.ziel === "vorlesen") return AB.vorleseLink([{ l: d.sprache || "de", t: d.text }]);
  const u = (d.url || "").trim(); return u ? (/^[a-z]+:/i.test(u) ? u : "https://" + u) : "";
}
const SPRACHEN = () => [["de", "Deutsch"], ...(AB.SPRACHEN || []).map(([c, n]) => [c, n])];
baustein("qr", {
  name: "QR-Code", kat: "text", ic: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2",
  such: "qr code link vorlesen lösung handy tablet daz sprachausgabe",
  neu: () => ({ ziel: "vorlesen", url: "", text: "", sprache: "de", groesse: 28, align: "links", unter: "" }),
  anw: "",
  f: [{ t: "wahl", k: "ziel", l: "Der Code öffnet", o: [["vorlesen", "Vorlesen"], ["link", "Link"]] },
    { t: "lang", k: "text", l: "Text zum Vorlesen", zeilen: 4, wenn: d => d.ziel === "vorlesen" },
    { t: "wahl", k: "sprache", l: "Sprache des Texts", get o() { return SPRACHEN(); }, wenn: d => d.ziel === "vorlesen" },
    { t: "text", k: "url", l: "Adresse", wenn: d => d.ziel === "link" },
    { t: "zahl", k: "groesse", l: "Größe (mm)", min: 15, max: 70, step: 1 },
    { t: "wahl", k: "align", l: "Ausrichtung", o: [["links", "Links"], ["mitte", "Mitte"], ["rechts", "Rechts"]] },
    { t: "text", k: "unter", l: "Beschriftung" }],
  render(d, c) {
    const g = Math.max(15, Math.min(70, d.groesse || 28)), xx = d.align === "mitte" ? (c.w - g) / 2 : d.align === "rechts" ? c.w - g : 0;
    const text = inhalt(d), m = text && qrMatrix(text);
    let svg = m ? qrSvg(m, xx, 0, g) : S.rect(xx, 0, g, g, { farbe: FARBE.hell, strich: "2 1.5", fill: "#f7f8fa" });
    // Platz für ein Symbol: rechts neben dem Code (bei rechtsbündigem Code links davon)
    const ps = Math.max(6, Math.min(12, g * .32)), px = d.align === "rechts" ? xx - LUFT - ps : xx + g + LUFT;
    svg += AB.qrPlatz(px, (g - ps) / 2, ps, d.qrSym);
    let h = g;
    const unter = d.unter || "";
    if (unter) { const s = satz(unter, { w: Math.max(g, 40), size: c.size * .8, fam: c.fam, align: d.align === "rechts" ? "rechts" : d.align === "mitte" ? "mitte" : "links", x0: d.align === "rechts" ? c.w - Math.max(g, 40) : d.align === "mitte" ? (c.w - Math.max(g, 40)) / 2 : 0, y0: g + 1.5 }); svg += s.svg; h += s.h + 1.5; }
    return { h, svg };
  },
});
})();
