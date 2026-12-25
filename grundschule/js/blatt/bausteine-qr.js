/* Arbeitsblatt – QR-Codes zum Vorlesen
   1. Baustein „QR-Code“: eigener Link oder eigener Text zum Vorlesen (Übersetzungen automatisch oder selbst eingetragen)
   Dazu AB.videoQr: fertiger Code zu einem Film, frei auf der Seite verschiebbar
   2. QR-Code an jeder Aufgabenstellung (b.vq): liest die Aufgabenstellung vor
   Sprachen bei beiden gleich: Standard wie die Lesehilfe des Blatts, sonst nur Deutsch, Deutsch und eine oder mehrere
   Übersetzungen nacheinander oder nur die Übersetzungen (b.vqModus, b.vqListe; siehe AB.vorleseWahl)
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
/* beliebig viele Teile: erster Teil t (Sprache l, Standard Deutsch), weitere m/u, m2/u2, m3/u3 … (alte Codes mit m/u lesen weiter) */
AB.vorleseLink = teile => {
  const t = teile.map(x => x && { l: x.l || "de", t: sprechbar(x.t) }).filter(x => x?.t); if (!t.length) return "";
  const p = []; if (t[0].l !== "de") p.push("l=" + t[0].l); p.push(feld("t", t[0].t));
  t.slice(1).forEach((x, i) => { const n = i ? i + 1 : ""; p.push(`m${n}=` + x.l, feld("u" + n, x.t)); });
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
/* Feld in der Mitte (k × k Punkte, mittig), gleiche Parität wie n */
const lochVon = (n, a) => { let k = Math.round(n * a); if ((n - k) % 2) k++; return { s: (n - k) / 2, k }; };
/* Mit Symbol: höchste Fehlerkorrektur H und ein Feld von 26 % der Breite in der Mitte; sehr lange Adressen Q mit 20 %.
   Geprüft mit allen Symbolen und verschiedenen Adressen mit ZXing (Android-Scanner) und OpenCV – scharf, klein, unscharf,
   verrauscht und schräg: liest so gut wie der Code ohne Feld. (Das alte zbar stolpert über große Umriss-Symbole.)
   Die Ecken gehen nicht – dort sitzen die drei Suchmuster, ohne die kein Handy den Code findet. */
/* zu viel Text für einen Code (die Bibliothek wirft dann einen Fehler): null */
AB.qrPlan = (text, mitSym) => { try { return qrPlan(text, mitSym); } catch { return null; } };
const qrPlan = (text, mitSym) => {
  if (!text) return null;
  if (!mitSym) { const m = qrMatrix(text); return m && { m, loch: null, platz: lochVon(m.length, .24) }; }
  let m = matrix(text, "H"), a = .26;
  if (m && m.length > 61) { m = matrix(text, "Q"); a = .2; }
  return m && { m, loch: lochVon(m.length, a), platz: lochVon(m.length, a) };
};
const RAND = 2, QR_SYM_FARBE = "#2f3a46", VIDEO_FARBE = "#1f5fd0";
/* Symbole für das Feld im Code: Medien zuerst (Auswahl beim Antippen des Felds) */
AB.QR_SYMBOLE = ["vorlesen", "video", "internet"];
/* Code zeichnen; mit Symbol ein hellgraues, abgerundetes Feld mit dem Symbol darin (heller Rahmen statt dunkler Linie:
   ein dunkler Kasten um ein kastenförmiges Symbol sähe für Scanner wie ein viertes Suchmuster aus).
   Marker data-qrslot: Lage des Felds für den Editor (Symbol einrasten lassen) */
AB.qrSvg = (plan, x, y, g, sym) => {
  const m = plan.m, n = m.length, z = g / (n + 2 * RAND), L = plan.loch; let p = "";
  const drin = (xx, yy) => L && xx >= L.s && xx < L.s + L.k && yy >= L.s && yy < L.s + L.k;
  for (let yy = 0; yy < n; yy++) for (let xx = 0; xx < n; xx++) if (m[yy][xx] && !drin(xx, yy)) p += `M${r2(x + (xx + RAND) * z)} ${r2(y + (yy + RAND) * z)}h${r2(z)}v${r2(z)}h-${r2(z)}z`;
  let svg = `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(g)}" height="${r2(g)}" fill="#fff"/><path d="${p}" fill="#000" shape-rendering="crispEdges"/>`;
  const P = plan.platz, i = .6 * z, fx = x + (RAND + P.s) * z + i, fy = y + (RAND + P.s) * z + i, fw = P.k * z - 2 * i;
  if (L && sym === "video") {
    // Film: gefüllter Abspielknopf, auf den ersten Blick als Video zu erkennen, auch schwarz-weiß gedruckt
    const kw = fw * .9, kh = kw * .7, kx = fx + (fw - kw) / 2, ky = fy + (fw - kh) / 2, t = kh * .29, mx = kx + kw / 2 + t * .15, my = ky + kh / 2;
    svg += `<rect x="${r2(kx)}" y="${r2(ky)}" width="${r2(kw)}" height="${r2(kh)}" rx="${r2(kh * .27)}" fill="${VIDEO_FARBE}"/><path d="M${r2(mx - t * .8)} ${r2(my - t)}L${r2(mx + t)} ${r2(my)}L${r2(mx - t * .8)} ${r2(my + t)}z" fill="#fff" stroke="#fff" stroke-width="${r2(t * .3)}" stroke-linejoin="round"/>`;
  } else if (L && sym && AB.SYM?.[sym]) {
    // hellgraues Kästchen, das das Symbol eng umschließt, mit weißem Rand zum Code
    const sg = fw * .7, kw = sg * 1.3, kx = fx + (fw - kw) / 2, ky = fy + (fw - kw) / 2;
    svg += `<rect x="${r2(kx)}" y="${r2(ky)}" width="${r2(kw)}" height="${r2(kw)}" rx="${r2(kw * .24)}" fill="#f1f3f5" stroke="#d3d8de" stroke-width="${r2(Math.max(.12, z * .22))}"/>`;
    svg += AB.symbol(sym, fx + (fw - sg) / 2, fy + (fw - sg) / 2, sg, QR_SYM_FARBE);
  }
  return svg + `<g data-qrslot="1" data-x="${r2(fx)}" data-y="${r2(fy)}" data-g="${r2(fw)}"></g>`;
};

/* ---------- Sprachen zum Vorlesen (QR an der Aufgabenstellung und Baustein „QR-Code“) ---------- */
/* b.vqModus: "blatt" (Standard: wie die Lesehilfe des Blatts) | "de" (nur Deutsch) | "zusatz" (erst Deutsch, dann die Sprachen)
   | "nur" (nur die Sprachen); b.vqListe: Sprachen in der Reihenfolge, in der sie gelesen werden (auch mehrere).
   Alte Einstellung b.vqSpr/b.vqArt (eine Sprache) wird weiter gelesen. Liefert {wahl, liste, modus, sprachen}:
   wahl/liste wie eingestellt, modus/sprachen so, wie tatsächlich gelesen wird. */
AB.vorleseWahl = (b, s) => {
  const ok = c => !!AB.SP?.[c];
  let wahl = b.vqModus, liste = (b.vqListe || []).filter(ok);
  if (!wahl) { const spr = b.vqSpr || ""; if (spr === "de") wahl = "de"; else if (ok(spr)) { wahl = b.vqArt === "nur" ? "nur" : "zusatz"; liste = [spr]; } else wahl = "blatt"; }
  let modus = wahl, sprachen = liste;
  if (wahl === "blatt") { if (s?.sprache && ok(s.sprache)) { modus = s.spracheNur || s.spracheArt === "nur" ? "nur" : "zusatz"; sprachen = [s.sprache]; } else { modus = "de"; sprachen = []; } }
  if (modus === "de" || !sprachen.length) { modus = "de"; sprachen = []; }
  return { wahl, liste, modus, sprachen };
};
/* Was der Code vorliest: [{l, t}]; o.text statt der Aufgabenstellung, o.texte = eigene Übersetzungen je Sprache.
   Sprachen ohne Übersetzung werden ausgelassen (fehlt); bleibt bei „nur“ nichts übrig, liest der Code Deutsch. */
AB.vorleseTeile = (b, s, o = {}) => {
  const text = String(o.text ?? b.anw ?? "").trim(), W = AB.vorleseWahl(b, s), fehlt = [], teilweise = [], ueb = [];
  for (const c of W.sprachen) {
    const eig = String(o.texte?.[c] || "").trim();
    if (eig) { ueb.push({ l: c, t: eig }); continue; }
    // Aufgabenstellung: eigene Übersetzung (b.anwUeb) vor dem Wörterbuch
    const u = !text ? null : o.text == null ? AB.anwUebersetzung?.(b, c) : AB.uebersetze?.(text, c);
    if (!u) { if (text) fehlt.push(c); continue; }
    if (!u.voll) teilweise.push(c);
    ueb.push({ l: c, t: u.t });
  }
  const de = text ? [{ l: "de", t: text }] : [];
  // „Nur Übersetzung“ mit Lücken: erst Deutsch, damit kein Satz verloren geht
  const teile = W.modus === "nur" && !teilweise.length ? (ueb.length ? ueb : de) : [...de, ...ueb];
  return { teile, fehlt, teilweise, W };
};
/* Größe: Punkte mindestens 0,36 mm (sicher mit jedem Handy), 13 bis 30 mm */
const MODUL = .36;
AB.vorleseQr = (b, c) => {
  const { teile } = AB.vorleseTeile(b, c?.doc?.s), link = AB.vorleseLink(teile), sym = b.qrSym && AB.SYM?.[b.qrSym] ? b.qrSym : null;
  const plan = link && AB.qrPlan(link, !!sym); if (!plan) return null;
  return { plan, sym, g: Math.min(30, Math.max(13, (plan.m.length + 2 * RAND) * MODUL)), link };
};
/* QR an der Aufgabenstellung: rechtsbündig, etwas Luft zum Text */
AB.vorleseQrMass = q => q ? { w: q.g + 2.4 } : null;
AB.vorleseQrSvg = (q, x, y) => AB.qrSvg(q.plan, x, y, q.g, q.sym);

/* ---------- Baustein „QR-Code“ ---------- */
/* alte Bausteine: „Sprache des Texts“ war die Sprache, in der der Text geschrieben ist → „Nur <Sprache>“ mit dem Text als eigener Übersetzung */
function altNorm(d) {
  if (d.sprache && d.sprache !== "de" && !d.vqModus && AB.SP?.[d.sprache]) { d.vqModus = "nur"; d.vqListe = [d.sprache]; d.vqTexte = { ...(d.vqTexte || {}), [d.sprache]: d.text || "" }; d.text = ""; }
  delete d.sprache;
}
AB.qrAltNorm = altNorm;
function inhalt(d, c) {
  if (d.ziel === "vorlesen") return AB.vorleseLink(AB.vorleseTeile(d, c?.doc?.s, { text: d.text || "", texte: d.vqTexte }).teile);
  const u = (d.url || "").trim(); return u ? (/^[a-z]+:/i.test(u) ? u : "https://" + u) : "";
}
baustein("qr", {
  name: "QR-Code", kat: "text", ic: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2",
  such: "qr code link vorlesen lösung handy tablet daz sprachausgabe",
  neu: () => ({ ziel: "vorlesen", url: "", text: "", groesse: 28, align: "links", unter: "" }),
  anw: "",
  f: [{ t: "wahl", k: "ziel", l: "Der Code öffnet", o: [["vorlesen", "Vorlesen"], ["link", "Link"]] },
    { t: "lang", k: "text", l: "Text zum Vorlesen", zeilen: 4, wenn: d => d.ziel === "vorlesen" },
    { t: "vorlese", l: "Sprache des Textes", wenn: d => d.ziel === "vorlesen" },
    { t: "text", k: "url", l: "Adresse", wenn: d => d.ziel === "link" },
    { t: "zahl", k: "groesse", l: "Größe (mm)", min: 15, max: 70, step: 1 },
    { t: "wahl", k: "align", wenn: d => !d.frei, l: "Ausrichtung", o: [["links", "Links"], ["mitte", "Mitte"], ["rechts", "Rechts"]] },
    { t: "text", k: "unter", l: "Beschriftung" }],
  render(d, c) {
    altNorm(d);
    const g = AB.qrMass(d).g; if (d.frei) c = { ...c, w: AB.qrMass(d).w }; const align = d.frei ? "mitte" : d.align, xx = align === "mitte" ? (c.w - g) / 2 : align === "rechts" ? c.w - g : 0;
    const text = inhalt(d, c), sym = d.qrSym && AB.SYM?.[d.qrSym] ? d.qrSym : null, plan = text && AB.qrPlan(text, !!sym);
    // Punkte unter 0,3 mm liest kaum ein Handy: dann lieber sagen, dass der Text zu lang ist
    const zuLang = text && (!plan || g / (plan.m.length + 2 * RAND) < .3);
    let svg = plan && !zuLang ? AB.qrSvg(plan, xx, 0, g, sym) : S.rect(xx, 0, g, g, { farbe: FARBE.hell, strich: "2 1.5", fill: "#f7f8fa" });
    if (zuLang) { const re = align !== "rechts", w = Math.max(30, re ? c.w - xx - g - 4 : xx - 4);
      svg += satz("Zu viel Text für einen QR-Code – bitte kürzen oder den Code größer machen.", { w, size: c.size * .7, fam: c.fam, x0: re ? xx + g + 4 : 0, y0: g / 2 - 3, farbe: FARBE.grau }).svg; }
    let h = g;
    const unter = d.unter || "";
    if (unter) { const s = satz(unter, { w: Math.max(g, 40), size: c.size * .8, fam: c.fam, align: align === "rechts" ? "rechts" : align === "mitte" ? "mitte" : "links", x0: align === "rechts" ? c.w - Math.max(g, 40) : align === "mitte" ? (c.w - Math.max(g, 40)) / 2 : 0, y0: g + 1.5 }); svg += s.svg; h += s.h + 1.5; }
    return { h, svg, ...(d.frei ? { nw: c.w } : {}) };
  },
});
/* Größe des Codes und Breite mit Beschriftung. Frei auf der Seite (d.frei) ist der Baustein nur so breit, die Schrift steht mittig darunter */
AB.qrMass = d => { const g = Math.max(15, Math.min(70, d.groesse || 28)); return { g, w: d.unter ? Math.max(g, 40) : g }; };
/* fertiger QR-Code zu einem Film: Video-Symbol in der Mitte, Titel darunter; öffnet die Filmseite f/ */
AB.videoQr = v => AB.vorschlagBaustein({ typ: "qr", d: { ziel: "link", url: basis().replace(/grundschule\/.*$/, "") + "f/#" + v.id, qrSym: "video", groesse: 30, align: "mitte", unter: v.titel } });
})();
