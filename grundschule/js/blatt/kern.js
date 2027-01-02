/* Arbeitsblatt – Kern: Schriften, Textsatz, Zeichenhilfen (alle Maße in mm) */
window.AB = (() => {
"use strict";
const PT = 0.3528;                       // 1 pt in mm
const FAM = { grundschrift: "GS", grundlinie: "GSL", andika: "Andika", times: "Times" };
const FAM_NAME = { grundschrift: "Grundschrift", grundlinie: "Grundschrift mit Grundlinie", andika: "Andika", times: "Times" };
const WORD_FONT = { GS: "Grundschrift", GSL: "Grundschrift Grundlinie", Andika: "Andika", Times: "Times New Roman", GSB: "Grundschrift Illustrationen", Serif4: "Source Serif 4", Krimi: "Andika" };
// Maße relativ zur Schriftgröße
const METRIK = { GS: { xh: .451, cap: .768, desc: .28 }, GSL: { xh: .451, cap: .768, desc: .28 }, Andika: { xh: .5, cap: .71, desc: .23 }, Times: { xh: .459, cap: .655, desc: .216 } };
// Schriften mit echtem Fett/Kursiv (Grundschrift: Kontur bzw. Schrägstellung)
const ECHT = f => f === "Andika" || f === "Times" || f === "Serif4";
// Beschriftungsschrift (Nummern, Hilfstexte, Zeilenzahlen …): immer die Schrift des gerade gesetzten Bausteins bzw. Blatts
let BSF = null;
const bs = () => BSF || "Andika";
function mitBs(f, fn) { const alt = BSF; BSF = f || alt; try { return fn(); } finally { BSF = alt; } }
const ZEICHEN = {
  GS: new Set(" !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]_abcdefghijklmnopqrstuvwxyz{|}¢£§«°¶·»ÄÖÜßäöü‘’‚“”„•‹›€−∕∙≤≥"),
  Andika: null,
  Times: null,
};
const FARBE = { tinte: "#16202b", loes: "#d22f27", grau: "#8a939d", hell: "#c9ced4", linie: "#2f3a46", flaeche: "#eef1f4", mark: "#fff0a0" };
const SONDER = { "·": "malpunkt", "☐": "box", "□": "box", "★": "stern", "☆": "sternleer", "✓": "haken", "✔": "haken", "○": "kreis", "◯": "kreis", "☒": "boxkreuz" };

const x = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const r2 = n => Math.round(n * 100) / 100;
const uid = () => Math.random().toString(36).slice(2, 10);
const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const mischen = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wahl = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Messen ---------- */
const cv = document.createElement("canvas").getContext("2d");
cv.fontKerning = "none";   // wie jsPDF und Word: ohne Unterschneidung, sonst schrumpfen Wortlücken im PDF
const messCache = new Map();
function cssFont(fam, b, i) {
  return `${i && ECHT(fam) ? "italic " : ""}${b && ECHT(fam) ? "700 " : "400 "}100px ${fam}`;
}
function mess(t, fam, size, b, i) {   // Breite in mm, size in pt
  if (!t) return 0;
  if (SPAET[fam] && !SPAET[fam].da) schriftSpaet(fam, true);
  const k = fam + "|" + (b ? 1 : 0) + (i ? 1 : 0) + "|" + t;
  let w = messCache.get(k);
  if (w == null) { cv.font = cssFont(fam, b, i); w = cv.measureText(t).width / 100; messCache.set(k, w); if (messCache.size > 20000) messCache.clear(); }
  return w * size * PT * (b && !ECHT(fam) ? 1.02 : 1);
}
/* Schriften: die Grundausstattung wird immer geladen; Times (4 Dateien, 1,5 MB) und Noto Arabisch nur, wenn ein Blatt sie braucht.
   Noto und die Lautbilder (GSB, zusammen 430 KB) kommen vorab, wenn das Blatt sie braucht, sonst kurz nach dem Öffnen im Hintergrund.
   Wird eine davon trotzdem früher zum Messen gebraucht, lädt mess() sie nach, verwirft die Zwischenergebnisse und zeichnet den Editor neu. */
const SCHRIFTEN_BASIS = ["400 10px GS", "400 10px GSL", "400 10px Andika", "700 10px Andika", "italic 400 10px Andika", "italic 700 10px Andika", "400 10px Serif4", "italic 400 10px Serif4"];
const SPAET = {
  Times: { f: ["400 10px Times", "700 10px Times", "italic 400 10px Times", "italic 700 10px Times"], da: false, p: null },
  NotoAr: { f: ["400 10px NotoAr"], da: false, p: null },
  Noto: { f: ["400 10px Noto"], da: false, p: null },
  GSB: { f: ["400 10px GSB"], da: false, p: null },
  Krimi: { f: ["400 10px Krimi"], da: false, p: null },
};
const RTL_SPRACHEN = new Set(["ar", "fa", "ps", "ckb", "ur"]);
function schriftSpaet(fam, neuZeichnen) {
  const L = SPAET[fam]; if (!L || L.da) return Promise.resolve();
  const erste = !L.p;
  L.p ||= Promise.all(L.f.map(f => document.fonts.load(f).catch(() => {}))).then(() => { L.da = true; messCache.clear(); });
  if (neuZeichnen && erste) L.p.then(() => { AB.cacheLeeren?.(); window.ABEditor?.neuZeichnen?.(); });
  return L.p;
}
/* welche Schriften braucht dieses Blatt zusätzlich? */
const MIT_NOTO = /"typ":"(vielwort|tierruf|schriften|regionalwort)"|"vq":true/, MIT_GSB = /"typ":"(anlaut|lautelegen|lautwo|zauberwort)"/;
function spaetFuer(doc) {
  const out = [];
  if (!doc) return out;
  if (doc.s?.schrift === "times" || (doc.bs || []).some(b => b.fam === "times" || b.fam === "Times")) out.push("Times");
  if (RTL_SPRACHEN.has(doc.s?.sprache)) out.push("NotoAr");
  if (doc.s?.sprache || MIT_NOTO.test(JSON.stringify(doc.bs || []))) out.push("Noto");
  if (MIT_GSB.test(JSON.stringify(doc.bs || []))) out.push("GSB");
  if ((doc.bs || []).some(b => b.typ === "krimi")) out.push("Krimi");
  return out;
}
/* Artdaten (Lebensraum, Fotos) vorab per fetch laden: synchrones XHR geht am Service Worker vorbei, offline blieben die Bausteine leer.
   Ein Fehlschlag wird nicht gemerkt, beim nächsten Öffnen wird wieder geladen. */
const artDaten = new Map(), WEITERE_ARTEN = ["wfd", "wgv", "kda", "tpf", "wbl", "wba", "wes", "wpi", "wst", "wsr", "wsm", "wtp"];
let artP = null;
const artenHolen = () => { const v = window.ABVorab; window.ABVorab = null; return v || fetch("daten/arten/tpw.json"); };   // app.js holt sie beim direkten Öffnen schon vorab
const artenLaden = () => artP ||= artenHolen().then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(async j => {
    const weitere = await Promise.all(WEITERE_ARTEN.map(w => fetch(`daten/arten/${w}.json`).then(r => r.ok ? r.json() : null).catch(() => null)));   // geschützte Bücher: ohne Code leer
    for (const d of [j, ...weitere]) for (const a of d?.arten || []) artDaten.set(a.id, a);
    window.AB?.cacheLeeren?.(); })
  .catch(e => { artP = null; console.warn("Artdaten", e); });
let basisDa = null;
async function schriftenLaden(doc) {
  const arten = artenLaden();
  const neu = !basisDa;
  basisDa ||= Promise.all(SCHRIFTEN_BASIS.map(f => document.fonts.load(f).catch(() => {})));
  await basisDa;
  await Promise.all(spaetFuer(doc).map(f => schriftSpaet(f)));
  if (doc && /"typ":"liedblatt"/.test(JSON.stringify(doc.bs || []))) await AB.musikLaden?.();   // Noten des Liedblatts, sonst fehlen sie beim Drucken
  if (neu) { messCache.clear(); setTimeout(() => { schriftSpaet("GSB"); schriftSpaet("Noto"); }, 3000); }
  await arten;
}

/* ---------- Auszeichnung: **fett**  *kursiv*  __unterstrichen__  ==markiert== ---------- */
/* Schreiblinien im Text („Name: ______“): drei und mehr Unterstriche sowie ein einzelnes „__“ ohne Gegenstück sind keine Auszeichnung und bleiben stehen */
function linienSchuetzen(s) {
  if (!s.includes("__")) return s;
  s = s.replace(/(?<![\\_])_{3,}/g, m => "\\_".repeat(m.length));
  const paare = [...s.matchAll(/(?<!\\)__/g)];
  if (paare.length % 2) { const i = paare[paare.length - 1].index; s = s.slice(0, i) + "\\_\\_" + s.slice(i + 2); }
  return s;
}
function parse(s) {
  s = linienSchuetzen(String(s));
  const runs = []; let st = { b: false, i: false, u: false, m: false }, buf = "";
  const flush = () => { if (buf) runs.push({ t: buf, ...st }); buf = ""; };
  for (let p = 0; p < s.length; p++) {
    const c = s[p], n = s[p + 1];
    if (c === "\\" && n && "*_=\\".includes(n)) { buf += n; p++; continue; }
    if (c === "*" && n === "*") { flush(); st = { ...st, b: !st.b }; p++; continue; }
    if (c === "_" && n === "_") { flush(); st = { ...st, u: !st.u }; p++; continue; }
    if (c === "=" && n === "=") { flush(); st = { ...st, m: !st.m }; p++; continue; }
    if (c === "*") { flush(); st = { ...st, i: !st.i }; continue; }
    if (c === "\n") { flush(); runs.push({ nl: true }); continue; }
    buf += c;
  }
  flush();
  return runs;
}
const ohneAuszeichnung = s => linienSchuetzen(String(s || "")).replace(/\\([*_=\\])|\*\*|__|==|\*/g, (m, e) => e || "");
// Reiner Text → Auszeichnung mit Escapes (damit z. B. „3 * 4“ nichts umschaltet)
const schuetze = t => String(t).replace(/\\(?=[*_=\\]|$)/g, "\\\\").replace(/\*/g, "\\*").replace(/__/g, "\\_\\_").replace(/==/g, "\\=\\=");
// Läufe {t,b,i,u,m}|{nl} → Auszeichnung; schließt alles sauber
function ausLaeufen(runs) {
  let out = "", st = { b: false, i: false, u: false, m: false };
  const M = { b: "**", u: "__", m: "==", i: "*" };
  const nach = z => { for (const k of ["i", "m", "u", "b"]) if (st[k] && !z[k]) out += M[k]; for (const k of ["b", "u", "m", "i"]) if (!st[k] && z[k]) out += M[k]; st = { b: !!z.b, i: !!z.i, u: !!z.u, m: !!z.m }; };
  for (const r of runs) { if (r.nl) { nach({}); out += "\n"; continue; } if (!r.t) continue; nach(r); out += schuetze(r.t); }
  nach({}); return out;
}
// HTML aus dem Portal (em, b, br …) in Auszeichnung
function ausHtml(h) {
  const runs = [], st = { b: 0, i: 0, u: 0, m: 0 }, T = { b: "b", strong: "b", em: "i", i: "i", u: "u", mark: "m" };
  const ent = t => t.replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
  for (const teil of String(h || "").split(/(<[^>]+>)/)) {
    const tag = teil.match(/^<(\/?)([a-z0-9]+)/i);
    if (!tag) { if (teil) runs.push({ t: ent(teil), b: st.b > 0, i: st.i > 0, u: st.u > 0, m: st.m > 0 }); continue; }
    const n = tag[2].toLowerCase();
    if (n === "br") runs.push({ nl: true });
    else if (T[n]) st[T[n]] = Math.max(0, st[T[n]] + (tag[1] ? -1 : 1));
  }
  return ausLaeufen(runs);
}

/* Schrift je Zeichen: Hauptschrift, sonst Andika, Sonderzeichen gezeichnet */
function teileNachSchrift(t, fam) {
  const out = []; let cur = null;
  for (const ch of t) {
    let f = fam;
    if (SONDER[ch]) f = "#" + SONDER[ch];
    else if (!ECHT(fam) && !ZEICHEN.GS.has(ch)) f = "Andika";
    if (f.startsWith("#")) { out.push({ t: ch, f }); cur = null; continue; }
    if (cur && cur.f === f) cur.t += ch; else { cur = { t: ch, f }; out.push(cur); }
  }
  return out;
}
const sonderBreite = (size, art) => size * PT * (art === "malpunkt" ? .5 : .82);

/* ---------- Textsatz ----------
   runs: [{t, b, i, u, m, farbe, nl, luecke:mm, loes:"Text", bogen, sonder}] oder Auszeichnungs-Text
   o: {w, size(pt), fam, lh(Faktor), align, farbe, loes, einzug} */
/* Lesehilfe (Silbenbögen, Silbenfarben, Vokale): wird während des Zeichnens eines Bausteins gesetzt */
let LESEHILFE = null;
const setzeLesehilfe = lh => { LESEHILFE = lh || null; };
const mitLesehilfe = (lh, fn) => { const alt = LESEHILFE; LESEHILFE = lh || null; try { return fn(); } finally { LESEHILFE = alt; } };
/* Trennstellen eines langen Wortes: nach vorhandenen Bindestrichen und an Silbengrenzen */
function trennStellen(wort) {
  const out = [];
  for (const teil of wort.split(/(?<=-)/)) {
    const m = /^([^A-Za-zÄÖÜäöüß]*)([A-Za-zÄÖÜäöüß]+)(.*)$/.exec(teil);
    if (!m || !AB.silben || m[2].length < 5) { out.push(teil); continue; }
    const sil = AB.silben(m[2]);
    sil.forEach((x, k) => out.push((k ? "" : m[1]) + x + (k === sil.length - 1 ? m[3] : "")));
  }
  return out;
}
/* Leerzeichen, an denen nicht umgebrochen werden darf, durch geschützte ersetzen:
   Zahl + Einheit/Währung (2,50 €, 13 kg, 8 Uhr), Tausendergruppen (13 600), Abkürzungen (z. B., S. 6), Gedankenstrich nie am Zeilenanfang */
const EINHEIT = "€|Euro|Cent|ct|%|‰|°C|°|mm|cm|dm|km|m²|m³|cm²|cm³|dm³|km²|m|mg|kg|g|t|ml|cl|l|h|min|s|Std\\.|Uhr|Min\\.|Sek\\.|Stück|Jahre?n?|Monate?n?|Wochen?|Tage?n?|Stunden?|Minuten?|Sekunden?|Kilometer|Meter|Zentimeter|Millimeter|Kilogramm|Gramm|Tonnen?|Liter|Milliliter";
const BINDE = [
  [new RegExp("([\\d½¼¾⅓⅔⅛]) (?=(?:" + EINHEIT + ")(?![A-Za-zÄÖÜäöüß]))", "g"), "$1\u00a0"],
  [/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0"],
  [/(^|[\s(])(z|d|u|o|S|Nr|Kl|ca|bzw|Abb|Bsp|vgl)\. (?=[0-9A-Za-zÄÖÜäöü])/g, "$1$2.\u00a0"],
  [/(\S) ([–—-]) /g, "$1\u00a0$2 "],
  [/(€|Euro) (?=\d)/g, "$1\u00a0"],
  // Zahl + Nomen (108 000 Personen, 83 Schulanfänger) und Rechenausdrücke (1 : 200) zusammenhalten
  [/(\d) (?=\p{Lu}\p{Ll})/gu, "$1\u00a0"],
  [/(\d) ([:+−=×·]) (?=\d)/g, "$1\u00a0$2\u00a0"],
  // ganz kurze Stücke mit Satzzeichen („t)“, „l.“) nicht allein an den Zeilenanfang
  [/ (?=[^\s]{1,2}[).,;:!?](?:\s|$))/g, "\u00a0"],
];
function binde(t) {
  if (!t || t.length < 3) return t;
  for (const [re, z] of BINDE) t = t.replace(re, z);
  // kein einzelnes Wort allein in der letzten Zeile (Absatz mit mindestens 5 Wörtern)
  return t.split("\n").map(a => { const ws = a.trim().split(/ +/); if (ws.length < 5) return a; const i = a.lastIndexOf(" "), last = a.slice(i + 1); return i > 0 && last.replace(/[^\p{L}\d]/gu, "").length <= 9 ? a.slice(0, i) + "\u00a0" + last : a; }).join("\n");
}
/* ---------- Umbruch nach Sinneinheiten ---------- */
// nach diesen Wörtern nicht umbrechen: sie gehören zum folgenden Wort (Artikel, Präpositionen, Begleiter)
const BINDEWORT = new RegExp("^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|kein\\p{L}*|mein\\p{L}*|dein\\p{L}*|sein|seine|seinen|seinem|seiner|seines|ihr|ihre|ihren|ihrem|ihrer|ihres|unser\\p{L}*|euer|eure\\p{L}*|jede|jeden|jedem|jeder|jedes|diese|diesen|diesem|dieser|dieses|alle|allen|beide|beiden|viele|vielen|wie|wie viel|an|am|auf|aus|bei|beim|bis|durch|für|gegen|hinter|in|im|ins|mit|nach|neben|ohne|seit|über|um|unter|von|vom|vor|zu|zum|zur|zwischen|je|pro|ca\\.|etwa|rund|fast|genau|insgesamt|noch|nur|sehr|zu|Frau|Herr|Familie)$", "iu");
const KONJ = /^(und|oder|aber|weil|dass|wenn|denn|damit|sodass|als|ob|während|nachdem|bevor|wo|was|wer|wie|welche\p{L}*|bis)$/iu;
function sinnUmbruch(woerter, W0, sp) {
  const Wk = typeof W0 === "function" ? W0 : () => W0;
  const n = woerter.length, tx = woerter.map(wo => wo.teile.map(t => t.t || "").join("")), ws = woerter.map(wo => wo.w);
  // Strafe für einen Umbruch nach Wort i (negativ = guter Umbruch)
  const strafe = i => {
    const t = tx[i], nx = tx[i + 1] || "";
    if (/[.!?]["“)]?$/.test(t)) return -900;
    if (/[,;:]["“)]?$/.test(t)) return -500;
    if (/[–—-]$/.test(t)) return -200;
    if (KONJ.test(nx)) return -250;
    if (BINDEWORT.test(t)) return 30000;
    if (/^\p{Lu}/u.test(nx) && /^\p{Ll}+$/u.test(t) && t.length <= 4) return 300; // kurzes Wort vor Nomen
    return 0;
  };
  // kleinste Zeilenzahl (einfacher Umbruch)
  let gl = 1, x = 0; for (let i = 0; i < n; i++) { const neu = x ? x + sp + ws[i] : ws[i]; if (neu > Wk(gl - 1) + .01 && x) { gl++; x = ws[i]; } else x = neu; }
  if (gl < 2 || gl > 30) return null;
  const breite = (a, b) => { let s = 0; for (let i = a; i <= b; i++) s += ws[i]; return s + sp * (b - a); };
  // eine Zeile mehr nur, wenn sich damit eine zerrissene Wortgruppe vermeiden lässt
  const A = sinnDP(gl), B2 = gl + 1 <= n ? sinnDP(gl + 1) : null;
  return B2 && B2.kosten + 2200 < A.kosten ? B2.br : A.br;
  function sinnDP(gl) {
  // dp[k][j]: beste Kosten, wenn Zeile k mit Wort j endet
  const INF = 1e12, dp = Array.from({ length: gl }, () => new Float64Array(n).fill(INF)), von = Array.from({ length: gl }, () => new Int32Array(n).fill(-1));
  for (let j = 0; j < n; j++) { const W = Wk(0), w = breite(0, j); if (w > W + .01) break; dp[0][j] = (gl > 1 ? (W - w) ** 2 + strafe(j) : 0); }
  for (let k = 1; k < gl; k++) for (let j = k; j < n; j++) {
    for (let i = j; i >= k; i--) { // Zeile k = Wörter i..j
      const W = Wk(k), w = breite(i, j); if (w > W + .01) break;
      if (dp[k - 1][i - 1] >= INF) continue;
      const letzte = k === gl - 1, c = dp[k - 1][i - 1] + (letzte ? (w < W * .3 ? (W * .3 - w) ** 2 : 0) : (W - w) ** 2 + strafe(j));
      if (c < dp[k][j]) { dp[k][j] = c; von[k][j] = i; }
    }
  }
  if (dp[gl - 1][n - 1] >= INF) return { kosten: INF, br: null };
  const br = []; let j = n - 1;
  for (let k = gl - 1; k >= 0; k--) { br.unshift(j); j = k ? von[k][j] - 1 : -1; }
  return { kosten: dp[gl - 1][n - 1], br };
  }
}
function satz(inhalt, o) { return mitGruppe(inhalt, o, i => satzRoh(i, o)); }
function satzRoh(inhalt, o) {
  let runs = typeof inhalt === "string" ? parse(inhalt) : inhalt;
  const lh = !o.ohneHilfe && LESEHILFE && AB.lesehilfeRuns ? LESEHILFE : null;
  if (lh) runs = AB.lesehilfeRuns(runs, lh);
  const size = o.size, fam = o.fam, lhF = Math.max(o.lh || 1.45, lh && (lh.boegen || lh.vokale === "punkt") ? 1.75 : 0), LH = size * PT * lhF, sp = mess(" ", fam, size);
  // Absätze → Wörter aus Stücken
  const absaetze = [[]];
  for (const r of runs) {
    if (r.nl) { absaetze.push([]); continue; }
    if (r.luecke != null || r.box) { absaetze[absaetze.length - 1].push({ ...r, w: r.luecke ?? r.box }); continue; }
    const st = { b: r.b, i: r.i, u: r.u, m: r.m, farbe: r.farbe, bogen: r.bogen, bogenFarbe: r.bogenFarbe, grau: r.grau, size: r.size, extra: r.extra, strich: r.strich, ziel: r.ziel };
    // Lesehilfe: ganzes Wort als ein Stück mit Abschnitten
    if (r.lh) { const f0 = r.fam || fam; absaetze[absaetze.length - 1].push({ ...st, t: r.t, f: f0, lh: r.lh, w: mess(r.t, f0, st.size || size, st.b, st.i) }); continue; }
    for (const teil0 of binde(r.t).split(/( )/)) {
      if (teil0 === "") continue;
      if (teil0 === " ") { absaetze[absaetze.length - 1].push({ sp: true }); continue; }
      // geschützte Leerzeichen: Abstand, aber kein Zeilenumbruch (2,50 €, 13 600, z. B.)
      teil0.split("\u00a0").forEach((teil, ki) => {
      if (ki) absaetze[absaetze.length - 1].push({ ...st, kleb: true, t: "", f: r.fam || fam, w: sp });
      if (teil === "") return;
      for (const s of teileNachSchrift(teil, r.fam || fam)) absaetze[absaetze.length - 1].push({ ...st, t: s.t, f: s.f, w: s.f.startsWith("#") ? sonderBreite(st.size || size, s.f.slice(1)) : mess(s.t, s.f, st.size || size, st.b, st.i) });
      });
    }
  }
  const zeilen = [];
  // Umfluss: Zeilen neben einem Bild (oben) sind schmaler, darunter volle Breite
  const WZ = zi => o.umfluss && zi * LH < o.umfluss.h - .01 ? o.umfluss.w : o.w, wMin = o.umfluss ? Math.min(o.w, o.umfluss.w) : o.w;
  for (const abs of absaetze) {
    // Aufzählung
    let einzug = 0, punkt = false;
    if (abs[0] && !abs[0].sp && /^[-•]$/.test(abs[0].t) && abs[1]?.sp) { abs.splice(0, 2); punkt = true; einzug = size * PT * 1.1; }
    // Wörter bilden
    const woerter = []; let w = null;
    for (const s of abs) { if (s.sp) { w = null; continue; } if (!w) { w = { teile: [], w: 0 }; woerter.push(w); } w.teile.push(s); w.w += s.w; }
    // geschützte Leerzeichen nur, solange das Stück in die Zeile passt (schmale Spalten)
    for (let i = woerter.length - 1; i >= 0; i--) {
      const wo = woerter[i]; if (wo.w <= wMin - einzug + .01 || !wo.teile.some(t => t.kleb)) continue;
      const neu = []; let cur = null;
      for (const t of wo.teile) { if (t.kleb) { cur = null; continue; } if (!cur) { cur = { teile: [], w: 0 }; neu.push(cur); } cur.teile.push(t); cur.w += t.w; }
      woerter.splice(i, 1, ...neu);
    }
    if (!woerter.length) { zeilen.push({ woerter: [], w: 0, leer: true, einzug: 0 }); continue; }
    // Umbruch nach Sinneinheiten: gleiche Zeilenzahl wie beim einfachen Umbruch, aber die Trennstellen so gewählt,
    // dass Wortgruppen zusammenbleiben (in ihr Sparschwein, jeden Monat) und lieber nach Satzzeichen umbrochen wird
    if (!o.einfach && woerter.length > 3 && woerter.every(wo => wo.w <= wMin - einzug + .01)) {
      const z0 = zeilen.length, br = sinnUmbruch(woerter, k => WZ(z0 + k) - einzug, sp);
      if (br) {
        let a0 = 0;
        br.forEach((e, li) => { const ws = woerter.slice(a0, e + 1); zeilen.push({ woerter: ws, w: ws.reduce((x, wo) => x + wo.w, 0) + sp * (ws.length - 1), einzug, ...(li === 0 ? { punkt } : {}) }); a0 = e + 1; });
        continue;
      }
    }
    let z = { woerter: [], w: 0, einzug, punkt };
    const breite = () => WZ(zeilen.length) - z.einzug;
    for (const wo of woerter) {
      const neu = z.woerter.length ? z.w + sp + wo.w : wo.w;
      if (neu > breite() + .01 && z.woerter.length) { zeilen.push(z); z = { woerter: [], w: 0, einzug }; }
      if (wo.w > breite() && wo.teile.length === 1 && wo.teile[0].t && !wo.teile[0].f.startsWith("#")) {
        // überlanges Wort trennen: an Bindestrichen und Silbengrenzen (mit Trennstrich), nur notfalls zeichenweise
        const t0 = wo.teile[0], tm = t => mess(t, t0.f, size, t0.b, t0.i), stuecke = trennStellen(t0.t);
        let i = 0;
        while (i < stuecke.length) {
          const frei = breite() - (z.woerter.length ? z.w + sp : 0);
          // möglichst viele Silben in diese Zeile
          let j = i, best = -1;
          while (j < stuecke.length) { const t = stuecke.slice(i, j + 1).join("") + (j < stuecke.length - 1 && !/-$/.test(stuecke[j]) ? "-" : ""); if (tm(t) <= frei + .01) best = j; else break; j++; }
          if (best < 0 && z.woerter.length) { zeilen.push(z); z = { woerter: [], w: 0, einzug }; continue; }
          let t;
          if (best < 0) {
            // selbst eine Silbe passt nicht: zeichenweise
            if (AB._diag) AB._diag.push(stuecke[i]);
            ZERHACK++;
            const r = stuecke[i]; let n = r.length; while (n > 1 && tm(r.slice(0, n)) > frei) n--;
            t = r.slice(0, n); if (n < r.length) stuecke[i] = r.slice(n); else i++;
          } else { t = stuecke.slice(i, best + 1).join("") + (best < stuecke.length - 1 && !/-$/.test(stuecke[best]) ? "-" : ""); i = best + 1; }
          const st = { ...t0, t, w: tm(t) };
          if (z.woerter.length) z.w += sp;
          z.woerter.push({ teile: [st], w: st.w }); z.w += st.w;
          if (i < stuecke.length) { zeilen.push(z); z = { woerter: [], w: 0, einzug }; }
        }
        continue;
      }
      z.w = z.woerter.length ? z.w + sp + wo.w : wo.w; z.woerter.push(wo);
    }
    zeilen.push(z);
  }
  // zeichnen
  let svg = "", y = o.y0 || 0;
  const x0 = o.x0 || 0, farbe = o.farbe || FARBE.tinte, d = size * PT;
  const grund = y0 => y0 + (LH - d) / 2 + d * .8;
  const zInfo = [];
  for (const z of zeilen) {
    const bl = grund(y);
    let xx = x0 + z.einzug;
    if (o.align === "mitte") xx += (o.w - z.einzug - z.w) / 2;
    else if (o.align === "rechts") xx += o.w - z.einzug - z.w;
    if (z.punkt) svg += `<circle cx="${r2(x0 + z.einzug * .4)}" cy="${r2(bl - d * .25)}" r="${r2(d * .09)}" fill="${farbe}"/>`;
    z.woerter.forEach((wo, wi) => {
      if (wi) xx += sp;
      for (const s of wo.teile) {
        const f = s.loes != null ? FARBE.loes : s.grau ? FARBE.grau : (s.farbe || farbe), sz = s.size || size;
        if (s.m) svg += `<rect x="${r2(xx - .3)}" y="${r2(bl - d * .82)}" width="${r2(s.w + .6)}" height="${r2(d * 1.08)}" fill="${FARBE.mark}"/>`;
        if (s.luecke != null) {
          svg += `<line x1="${r2(xx)}" x2="${r2(xx + s.w)}" y1="${r2(bl + d * .16)}" y2="${r2(bl + d * .16)}" stroke="${FARBE.linie}" stroke-width=".3"/>`;
          if (o.loes && s.loes) svg += textEl(xx + s.w / 2, bl, s.loes, { fam, size: sz, farbe: FARBE.loes, anchor: "mitte" });
        } else if (s.box != null) {
          const kh = o.boxH || d * 1.1; svg += `<rect x="${r2(xx)}" y="${r2(bl - d * .3 - kh / 2)}" width="${r2(s.w)}" height="${r2(kh)}" fill="none" stroke="${FARBE.linie}" stroke-width=".3" rx=".6"/>`;
          if (o.loes && s.loes) svg += textEl(xx + s.w / 2, bl, s.loes, { fam, size: sz, farbe: FARBE.loes, anchor: "mitte" });
        } else if (s.kleb) { /* geschütztes Leerzeichen: nur Abstand */ }
        else if (s.lh) svg += lhWort(s, xx, bl, sz, f, d);
        else if (s.f.startsWith("#")) svg += sonder(s.f.slice(1), xx, bl, sz, f);
        else svg += textEl(xx, bl, s.t, { fam: s.f, size: sz, b: s.b, i: s.i, farbe: f });
        if (s.u) svg += `<line x1="${r2(xx)}" x2="${r2(xx + s.w)}" y1="${r2(bl + d * .14)}" y2="${r2(bl + d * .14)}" stroke="${f}" stroke-width="${r2(d * .055)}"/>`;
        if (s.strich === "immer" || (s.strich && o.loes)) svg += `<line x1="${r2(xx - .4)}" x2="${r2(xx + s.w + .4)}" y1="${r2(bl - d * .3)}" y2="${r2(bl - d * .3)}" stroke="${s.strich === "immer" ? "#333" : FARBE.loes}" stroke-width="${r2(d * .07)}"/>`;
        if (s.bogen) svg += `<path d="M${r2(xx + .3)} ${r2(bl + d * .2)} Q${r2(xx + s.w / 2)} ${r2(bl + d * .2 + Math.min(d * .5, s.w * .35))} ${r2(xx + s.w - .3)} ${r2(bl + d * .2)}" fill="none" stroke="${s.bogenFarbe || FARBE.linie}" stroke-width=".35"/>`;
        if (o.nachStueck) svg += o.nachStueck(s, xx, bl, d) || "";
        xx += s.w;
      }
    });
    zInfo.push({ y0: y, y1: y + LH, grund: bl, leer: !!z.leer });
    y += LH;
  }
  return { h: zeilen.length * LH, svg, zeilen: zInfo, LH, breite: Math.max(0, ...zeilen.map(z => z.w + z.einzug)) };
}

/* einzelnes Textelement; fett bei Grundschrift über Kontur, kursiv über Schrägstellung */
/* Wort mit Lesehilfe: ein <text> mit farbigen Abschnitten, darunter Silbenbögen und Vokalpunkte */
function lhWort(s, xx, bl, sz, farbe, d) {
  const pos = []; let vor = "";
  for (const g of s.lh) { const a = mess(vor, s.f, sz, s.b, s.i); vor += g.t; pos.push([a, mess(vor, s.f, sz, s.b, s.i)]); }
  const k = s.w / (pos.length ? pos[pos.length - 1][1] || 1 : 1);
  const el = textEl(xx, bl, s.t, { fam: s.f, size: sz, b: s.b, i: s.i, farbe });
  const spans = s.lh.map(g => g.farbe ? `<tspan fill="${g.farbe}"${!ECHT(s.f) && s.b ? ` stroke="${g.farbe}"` : ""}>${x(g.t)}</tspan>` : x(g.t)).join("");
  // Einzelne Buchstaben farbig: Ligaturen ausschalten, sonst färbt der Browser ganze Buchstabengruppen
  const einzeln = s.lh.some(g => g.t.length === 1 && g.farbe);
  let out = el.replace(/>([^<]*)<\/text>/, `${einzeln ? ' style="font-variant-ligatures:none;font-feature-settings:&apos;liga&apos; 0,&apos;clig&apos; 0,&apos;calt&apos; 0"' : ""}>${spans}</text>`);
  // Bogen etwas tiefer als die Grundlinie, flach genug, dass auch kurze Silben (I-gel) keinen spitzen Haken bekommen
  const y0 = bl + d * .3;
  const bogen = (a, b) => { a -= .15; b += .15; if (b - a < d * .8) { const m = (a + b) / 2; a = m - d * .4; b = m + d * .4; } const bw = b - a; return `<path d="M${r2(a + .3)} ${r2(y0)} Q${r2(a + bw / 2)} ${r2(y0 + Math.min(d * .6, Math.max(d * .32, bw * .3)))} ${r2(b - .3)} ${r2(y0)}" fill="none" stroke="#5b6670" stroke-width="${r2(Math.max(.28, d * .045))}" stroke-linecap="round"/>`; };
  let i = 0;
  while (i < s.lh.length) {
    const g = s.lh[i];
    if (g.sb) { let j = i; while (j + 1 < s.lh.length && s.lh[j + 1].sb === g.sb) j++; out += bogen(xx + pos[i][0] * k, xx + pos[j][1] * k); i = j + 1; } else i++;
  }
  s.lh.forEach((g, j) => { if (g.vp) out += `<circle cx="${r2(xx + (pos[j][0] + pos[j][1]) / 2 * k)}" cy="${r2(bl + d * .17)}" r="${r2(d * .065)}" fill="${g.vp}"/>`; });
  return out;
}
/* ---------- Direkt bearbeiten: jedes Textelement eines Bausteins bekommt eine Nummer ----------
   Änderungen stehen im Baustein unter b.tx[nr] = {o: Originaltext, t, b, i, u, m, farbe} und gelten nur,
   solange der Originaltext noch passt (nach „Neu würfeln“ verfallen sie von selbst). */
let TX = null, ZERHACK = 0;
const zerhackt = () => ZERHACK;
const txStart = (b, def) => { TX = { b, def, ov: b.tx || {}, n: 0, li: 0, rst: null, info: [], meta: null, g: 0, grp: null, gr: {} }; };
const txPause = fn => { const t = TX; TX = null; try { return fn(); } finally { TX = t; } };
const txEnde = () => { const t = TX; TX = null; return t ? { info: t.info, gr: t.gr } : null; };
/* Textgruppen: alles, was ein satz()- oder txt()-Aufruf schreibt (Satz, Absatz, Beschriftung), lässt sich als Ganzes bearbeiten.
   Änderung steht in b.tx["s<nr>"] = {o: Originaltext, t: neuer Text} und wird vor dem Setzen eingesetzt (Zeilen brechen neu um). */
function mitGruppe(inhalt, o, fn) {
  if (!TX || TX.grp || o.ohneTx || o.farbe === FARBE.loes) return fn(inhalt);
  const k = "s" + TX.g++, fest = typeof inhalt !== "string" && (inhalt || []).some(r => r.luecke != null || r.box);
  const quelle = typeof inhalt === "string" ? inhalt : (inhalt || []).map(r => r.nl ? "\n" : r.t ?? "").join("");
  const v = TX.ov[k]; if (v && v.o === quelle && v.t != null && !fest) inhalt = v.t;
  TX.gr[k] = { o: quelle, fest }; TX.grp = k;
  try { return fn(inhalt); } finally { TX.grp = null; }
}
const txMeta = m => { if (TX) TX.meta = m; };
const txN = () => TX ? TX.n : 0;
// Zahlen, die zusammenhängen oder aus einem Muster kommen, dürfen nicht einzeln geändert werden
const ZUSAMMEN = new Set(["zahlenmauer", "rechendreieck", "zahlenhaus", "zauberdreieck", "zauberquadrat", "rechenquadrat", "malplushaus", "malbus", "zahlenkette", "rechenschlange", "zahlengitter", "rechentabelle", "hundertertafel", "stellenwert", "wuerfelmaterial", "schriftlich", "ziffernkarten", "werbinich", "zahlenstrahl", "rechenstrich", "zwanzigerfeld", "geld", "uhr", "groessen", "sachaufgabe", "daten"]);
const RAETSEL = new Set(["suchsel", "kreuzwort", "buchstabensalat", "lesespur", "silben", "abc", "satzbau", "sudoku", "krimi"]);
function sperrGrund(T, t) {
  const b = T.b, def = T.def; if (!def?.gen || T.meta?.frei) return "";
  const s = String(t).trim(); if (!s) return "";
  if (!/\p{L}/u.test(s)) {
    if (def.kat !== "mathe" && !/\d/.test(s)) return "";
    if (def.zahlEdit && T.meta?.z && !(def.zahlSperre?.(b))) return "";
    if (def.selbst && !b.eigen) return "Für eigene Zahlen im Bearbeiten-Bereich „Eigene Zahlen“ einschalten";
    if (b.aufbau && b.aufbau !== "zufall") return "Teil des Musters – über die Einstellungen ändern";
    if (ZUSAMMEN.has(b.typ)) return "Hängt mit den anderen Zahlen zusammen – über die Einstellungen ändern oder neu würfeln";
    return "Wird aus den Einstellungen erzeugt – dort ändern oder neu würfeln";
  }
  if (RAETSEL.has(b.typ) && !/:$/.test(s)) return [...s].length <= 2 ? "Gehört zum Rätsel – sonst stimmt die Lösung nicht mehr" : "Gehört zur Aufgabe – Wörter über die Einstellungen ändern";
  return "";
}
function textEl(xx, y, t, o) {
  /* Unterstriche als Schreiblinie: durchgezogen zeichnen, in manchen Schriften haben die Zeichen Lücken */
  if (/_{3}/.test(t) && !(o.anchor && o.anchor !== "links")) {
    const d = o.size * PT; let aus = "";
    for (const teil of String(t).split(/(_{3,})/)) {
      if (!teil) continue;
      const w = mess(teil, o.fam, o.size, o.b, o.i);
      aus += teil.startsWith("___") ? `<line x1="${r2(xx)}" x2="${r2(xx + w)}" y1="${r2(y + d * .16)}" y2="${r2(y + d * .16)}" stroke="${FARBE.linie}" stroke-width=".3"/>` : textEl(xx, y, teil, o);
      xx += w;
    }
    return aus;
  }
  let ov = null, n = -1;
  if (TX && !o.ohneTx && o.farbe !== FARBE.loes) {
    n = TX.n++;
    const v = TX.ov[n], orig = t;
    if (v && v.o === t) { ov = v; if (v.t != null) t = v.t; o = { ...o, b: v.b ?? o.b, i: v.i ?? o.i, farbe: v.farbe || o.farbe }; }
    TX.info[n] = { t: orig, fam: o.fam || "GS", size: o.size || 14, b: !!o.b, i: !!o.i, u: !!ov?.u, m: !!ov?.m, farbe: o.farbe || FARBE.tinte, sperre: sperrGrund(TX, orig), meta: TX.meta, g: TX.grp };
  }
  const el = textElRoh(xx, y, t, o, n >= 0 ? ` data-b="${x(TX.b.id)}" data-ti="${n}"` : "");
  if (!ov || !(ov.u || ov.m) || !el) return el;
  const fam = o.fam || "GS", d = (o.size || 14) * PT; let w = mess(t.trim(), fam, o.size || 14, o.b, o.i), x0 = xx;
  if (o.anchor === "mitte") x0 -= w / 2; else if (o.anchor === "rechts") x0 -= w;
  const vorn = /^ +/.exec(t); if (vorn) x0 += mess(vorn[0], fam, o.size || 14, o.b, o.i);
  const f = o.farbe || FARBE.tinte;
  return (ov.m ? `<rect x="${r2(x0 - .3)}" y="${r2(y - d * .82)}" width="${r2(w + .6)}" height="${r2(d * 1.08)}" fill="${FARBE.mark}"/>` : "") + el
    + (ov.u ? `<line x1="${r2(x0)}" x2="${r2(x0 + w)}" y1="${r2(y + d * .14)}" y2="${r2(y + d * .14)}" stroke="${f}" stroke-width="${r2(d * .055)}"/>` : "");
}
function textElRoh(xx, y, t, o, attrZusatz = "") {
  const fam = o.fam || "GS", size = (o.size || 14) * PT, farbe = o.farbe || FARBE.tinte;
  let w = 0;
  if (o.anchor === "mitte" || o.anchor === "rechts") { w = mess(t, fam, o.size || 14, o.b, o.i); xx -= o.anchor === "mitte" ? w / 2 : w; }
  const vorn = /^ +/.exec(t); if (vorn) { xx += mess(vorn[0], fam, o.size || 14, o.b, o.i); t = t.slice(vorn[0].length); }
  t = t.replace(/ +$/, ""); if (!t) return "";
  const andika = ECHT(fam);
  const attr = `font-family="${fam}" font-size="${r2(size)}" fill="${farbe}"${andika && o.b ? ' font-weight="bold"' : ""}${andika && o.i ? ' font-style="italic"' : ""}${!andika && o.b ? ` stroke="${farbe}" stroke-width="${r2(size * .045)}" stroke-linejoin="round"` : ""}`;
  if (!andika && o.i) return `<g transform="translate(${r2(xx)} ${r2(y)}) skewX(-11)"><text x="0" y="0" ${attr}${attrZusatz}>${x(t)}</text></g>`;
  return `<text x="${r2(xx)}" y="${r2(y)}" ${attr}${attrZusatz}>${x(t)}</text>`;
}
/* Rechenaufgabe mit genau einer Lücke lösen: "4 + 3 = {}", "{} + 3 = 7", "12 {o} 9" → Lösungstext oder null */
/* Rechenaufgabe aus einer getippten Zeile lesen: „34 + 28“, „34+28=“, „12 · 5“, „3 x 4“, „1 000 − 250“ → { zs: [34, 28], op: "+" } */
function leseAufgabe(t) {
  const s = String(t || "").replace(/=.*$/, "").replace(/(\d)[ .\u202f](?=\d{3}(?!\d))/g, "$1").trim();
  const m = s.match(/^\d+(\s*[-+−–·×*xX:÷]\s*\d+)+$/); if (!m) return null;
  const ops = [...new Set((s.match(/[-+−–·×*xX:÷]/g) || []).map(o => ({ "-": "−", "–": "−", "×": "·", "*": "·", x: "·", X: "·", "÷": ":" })[o] || o))];
  if (ops.length !== 1) return null;
  return { zs: s.split(/[-+−–·×*xX:÷]/).map(x => +x.trim()), op: ops[0] };
}
function loeseAufgabe(t) {
  t = String(t || "");
  { const m = t.match(/^\s*([\d .\u202f]+?)\s*:\s*([\d .\u202f]+?)\s*=\s*\{\}\s*R\s*\{\}\s*$/); if (m) { const a = +m[1].replace(/\D/g, ""), b = +m[2].replace(/\D/g, ""); return b > 0 ? [String(Math.floor(a / b)), String(a % b)] : null; } }
  const n = (t.match(/\{o?\}/g) || []).length; if (n !== 1) return null;
  const tausend = /\d[ .\u202f]\d{3}/.test(t);
  const norm = s => s.replace(/(\d)[ .\u202f](?=\d{3}(?!\d))/g, "$1").replace(/[·×]/g, "*").replace(/:/g, "/").replace(/[−–]/g, "-").replace(/,/g, ".").replace(/\s+/g, "");
  const ev = s => { s = norm(s); if (!s || !/^[\d+\-*/().]+$/.test(s)) return NaN; try { const v = Function("return (" + s + ")")(); return typeof v === "number" && isFinite(v) ? Math.round(v * 1e6) / 1e6 : NaN; } catch { return NaN; } };
  const aus = v => { if (!Number.isInteger(v) && Math.abs(v * 100 - Math.round(v * 100)) > 1e-6) return null; const s = Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, "").replace(".", ","); return tausend && Math.abs(v) >= 1000 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s; };
  if (t.includes("{o}")) { const [a, b] = t.split("{o}"); const va = ev(a), vb = ev(b); return isNaN(va) || isNaN(vb) ? null : va < vb ? "<" : va > vb ? ">" : "="; }
  const teile = t.split("="); if (teile.length !== 2) return null;
  const [l, r] = teile;
  if (r.trim() === "{}") { const v = ev(l); return isNaN(v) ? null : aus(v); }
  if (l.trim() === "{}") { const v = ev(r); return isNaN(v) ? null : aus(v); }
  const ziel = ev(r.includes("{}") ? l : r), seite = r.includes("{}") ? r : l;
  if (isNaN(ziel)) return null;
  for (let v = 0; v <= 100000; v++) if (ev(seite.replace("{}", v)) === ziel) return aus(v);
  return null;
}
/* einzeilige Beschriftung mit Schriftwechsel für fehlende Zeichen */
function txt(xx, y, t, o = {}) { return mitGruppe(String(t), o, tt => txtRoh(xx, y, tt, o)); }
function txtRoh(xx, y, t, o = {}) {
  // Lesehilfe (Silbenbögen, Silbenfarben, Vokale) auch für einzeilige Texte – in allen Bausteinen, nicht nur im Fließtext
  if (LESEHILFE && AB.lesehilfeRuns && !o.ohneHilfe && o.farbe !== FARBE.loes && /[A-Za-zÄÖÜäöüß]{2}/.test(String(t))) {
    const size = o.size || 14, fam = o.fam || "GS", d = size * PT, lhF = LESEHILFE.boegen || LESEHILFE.vokale === "punkt" ? 1.75 : 1;
    const breite = txtBreite(String(t), { fam, size, b: o.b, i: o.i });
    if (o.anchor === "mitte") xx -= breite / 2; else if (o.anchor === "rechts") xx -= breite;
    const off = (size * PT * lhF - d) / 2 + d * .8;
    return satzRoh([{ t: String(t), b: o.b, i: o.i, farbe: o.farbe }], { w: 1e5, size, fam, lh: lhF, farbe: o.farbe, x0: xx, y0: y - off }).svg;
  }
  const fam = o.fam || "GS", teile = teileNachSchrift(String(t), fam), size = o.size || 14;
  const breite = teile.reduce((s, p) => s + (p.f.startsWith("#") ? sonderBreite(size, p.f.slice(1)) : mess(p.t, p.f, size, o.b, o.i)), 0);
  if (o.anchor === "mitte") xx -= breite / 2; else if (o.anchor === "rechts") xx -= breite;
  let out = "";
  for (const p of teile) {
    if (p.f.startsWith("#")) { out += sonder(p.f.slice(1), xx, y, size, o.farbe || FARBE.tinte); xx += sonderBreite(size, p.f.slice(1)); continue; }
    out += textEl(xx, y, p.t, { ...o, fam: p.f, anchor: null }); xx += mess(p.t, p.f, size, o.b, o.i);
  }
  return out;
}
/* einfacher Zeilenumbruch für schlichten Text (ohne Auszeichnung) */
function umbrechen(text, w, o = {}) {
  const out = [];
  for (const abs of String(text || "").split("\n")) {
    let z = "";
    for (const wo of binde(abs).split(/[ \t]+/).filter(Boolean)) { const t = z ? z + " " + wo : wo; if (txtBreite(t.replace(/\u00a0/g, " "), o) > w && z) { out.push(z); z = wo; } else z = t; }
    out.push(z);
  }
  return out.map(z => z.replace(/\u00a0/g, " "));
}
/* Umbruch mit Silbentrennung: Wörter, die allein nicht in die Breite passen, an Silbengrenzen mit „-“ teilen */
function umbrechenGetrennt(text, w, o) {
  const out = []; let z = "";
  const passt = t => txtBreite(t, o) <= w;
  for (const wo of String(text || "").split(/\s+/).filter(Boolean)) {
    const t = z ? z + " " + wo : wo;
    if (passt(t)) { z = t; continue; }
    if (z) { out.push(z); z = ""; }
    if (passt(wo) || !AB.silben) { z = wo; continue; }
    let rest = AB.silben(wo), teil = "";
    /* Trennung: am Wortanfang mindestens zwei, am Wortende mindestens drei Buchstaben („An-zahl“, nicht „Brombee-re“) */
    while (rest.length > 1 && rest[rest.length - 1].replace(/[^\p{L}]/gu, "").length < 3) rest = [...rest.slice(0, -2), rest[rest.length - 2] + rest[rest.length - 1]];
    while (rest.length > 1 && rest[0].replace(/[^\p{L}]/gu, "").length < 2) rest = [rest[0] + rest[1], ...rest.slice(2)];
    while (rest.length) {
      const s0 = rest[0];
      if (teil && !passt(teil + s0 + (rest.length > 1 ? "-" : ""))) { out.push(teil + "-"); teil = ""; }
      teil += s0; rest = rest.slice(1);
    }
    z = teil;
  }
  if (z) out.push(z);
  return out;
}
/* Text für eine Tabellenzelle: 1. normal umbrechen, 2. mit Silbentrennung, 3. erst dann verkleinern (Höhe hMax beachten) */
function kopfZeilen(t, w, o, max = 3, hMax = Infinity) {
  let size = o.size || 14;
  const ok = (z, sz) => z.length <= max && z.every(s => txtBreite(s, { ...o, size: sz }) <= w) && z.length * sz * PT * 1.15 <= hMax;
  /* zuerst ohne Trennung bis auf 80 % verkleinern, dann mit Silbentrennung von voller Größe abwärts */
  for (let sz = size; sz >= size * .8 - .01; sz *= .95) { const z = umbrechen(t, w, { ...o, size: sz }); if (ok(z, sz)) return { z, size: sz }; }
  for (let k = 0, sz = size; k < 16; k++, sz *= .93) {
    let z = umbrechenGetrennt(t, w, { ...o, size: sz }); if (ok(z, sz)) return { z, size: sz };
    z = umbrechen(t, w, { ...o, size: sz }); if (ok(z, sz)) return { z, size: sz };
  }
  const sz = size * Math.pow(.93, 16);
  return { z: umbrechenGetrennt(t, w, { ...o, size: sz }), size: sz };
}
/* Höhe eines Kopfes mit diesen Zellen [text, breite] */
const kopfHoehe = (zellen, o, min = 0) => Math.max(min, ...zellen.map(([t, w]) => { const k = kopfZeilen(t, w - 2, o); return k.z.length * k.size * PT * 1.15 + 3; }));
/* Zelle: Text mittig (oder mit anchor "links" ab x + 2) in [x, x+w] × [y, y+h], höchstens max Zeilen */
function kopfZelle(x, y, w, h, t, o, max = 3) {
  const links = o.anchor === "links", k = kopfZeilen(t, w - (links ? 3 : 2), o, max, h - 1.5), lh = k.size * PT * 1.15, y0 = y + h / 2 - (k.z.length - 1) * lh / 2 + k.size * PT * .33;
  return k.z.map((s, j) => textEl(links ? x + 2 : x + w / 2, y0 + j * lh, s, { ...o, size: k.size, anchor: links ? null : "mitte" })).join("");
}
const txtBreite = (t, o = {}) => teileNachSchrift(String(t), o.fam || "GS").reduce((s, p) => s + (p.f.startsWith("#") ? sonderBreite(o.size || 14, p.f.slice(1)) : mess(p.t, p.f, o.size || 14, o.b, o.i)), 0);

function sonder(art, xx, bl, size, farbe) {
  const d = size * PT, s = d * .7, y = bl - d * .62, cx = xx + d * .41;
  if (art === "malpunkt") return `<circle cx="${r2(xx + d * .25)}" cy="${r2(bl - d * .3)}" r="${r2(d * .075)}" fill="${farbe}"/>`;
  if (art === "boxkreuz") { const k = s * .22; return sonder("box", xx, bl, size, farbe) + `<path d="M${r2(cx - s / 2 + k)} ${r2(y + k)}l${r2(s - 2 * k)} ${r2(s - 2 * k)}M${r2(cx + s / 2 - k)} ${r2(y + k)}l${r2(2 * k - s)} ${r2(s - 2 * k)}" fill="none" stroke="${farbe}" stroke-width="${r2(d * .09)}" stroke-linecap="round"/>`; }
  if (art === "box") return `<rect x="${r2(cx - s / 2)}" y="${r2(y)}" width="${r2(s)}" height="${r2(s)}" fill="none" stroke="${farbe}" stroke-width="${r2(d * .05)}" rx="${r2(d * .05)}"/>`;
  if (art === "kreis") return `<circle cx="${r2(cx)}" cy="${r2(y + s / 2)}" r="${r2(s / 2)}" fill="none" stroke="${farbe}" stroke-width="${r2(d * .05)}"/>`;
  if (art === "haken") return `<path d="M${r2(cx - s * .4)} ${r2(y + s * .55)}l${r2(s * .3)} ${r2(s * .3)} ${r2(s * .5)} ${r2(-s * .75)}" fill="none" stroke="${farbe}" stroke-width="${r2(d * .09)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return stern(cx, y + s / 2, s * .62, art === "sternleer" ? "none" : farbe, farbe);
}
function stern(cx, cy, r, fill, stroke = fill) {
  let p = "";
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p += (i ? "L" : "M") + r2(cx + rr * Math.cos(a)) + " " + r2(cy + rr * Math.sin(a)); }
  return `<path d="${p}Z" fill="${fill}" stroke="${stroke}" stroke-width="${r2(r * .12)}" stroke-linejoin="round"/>`;
}

/* ---------- Zeichenhilfen ---------- */
const S = {
  linie: (x1, y1, x2, y2, o = {}) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${o.farbe || FARBE.linie}" stroke-width="${o.d || .3}"${o.strich ? ` stroke-dasharray="${o.strich}"` : ""}${o.rund ? ' stroke-linecap="round"' : ""}/>`,
  rect: (xx, y, w, h, o = {}) => `<rect x="${r2(xx)}" y="${r2(y)}" width="${r2(Math.max(0, w))}" height="${r2(Math.max(0, h))}" fill="${o.fill || "none"}"${o.farbe !== "none" ? ` stroke="${o.farbe || FARBE.linie}" stroke-width="${o.d || .3}"` : ""}${o.rx ? ` rx="${o.rx}"` : ""}${o.strich ? ` stroke-dasharray="${o.strich}"` : ""}/>`,
  kreis: (cx, cy, r, o = {}) => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${o.fill || "none"}"${o.farbe !== "none" ? ` stroke="${o.farbe || FARBE.linie}" stroke-width="${o.d || .3}"` : ""}/>`,
  pfad: (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.farbe || FARBE.linie}" stroke-width="${o.d || .3}" stroke-linecap="round" stroke-linejoin="round"${o.strich ? ` stroke-dasharray="${o.strich}"` : ""}/>`,
  bild: (src, xx, y, w, h) => svgBild(src, xx, y, w, h) || `<image href="${x(src)}" x="${r2(xx)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" preserveAspectRatio="xMidYMid meet"/>`,
  g: (xx, y, inhalt) => `<g transform="translate(${r2(xx)} ${r2(y)})">${inhalt}</g>`,
  // Kästchen/Karo-Raster
  karo: (xx, y, w, h, k, o = {}) => {
    let s = ""; const f = o.farbe || "#9fb0bf", d = o.d || .18;
    for (let i = 0; i <= Math.round(w / k); i++) s += S.linie(xx + i * k, y, xx + i * k, y + h, { farbe: f, d });
    for (let j = 0; j <= Math.round(h / k); j++) s += S.linie(xx, y + j * k, xx + w, y + j * k, { farbe: f, d });
    return s;
  },
  // Rechenkästchen wie die Karo-Lineatur: nur ganze 5-mm-Kästchen, ohne Rahmen; Zeilenzahl aus der gewünschten Höhe → { svg, h }
  rechenKaro: (xx, y, w, h) => {
    const k = 5, z = Math.max(1, Math.round(h / k)), bw = Math.floor((w + .01) / k) * k;
    return { svg: S.karo(xx, y, bw, z * k, k), h: z * k };
  },
};

/* ---------- Lineaturen ---------- */
const LINEATUR = {
  // Vierliniensystem (Ober-, Mittel-, Unterband) wie in den Schulheften; dazwischen ein deutlicher Zwischenraum, damit man die Zeilen klar trennt
  "1": { name: "Lineatur 1", kurz: "1", raster: 24, sys: [5, 5, 5] },
  "2": { name: "Lineatur 2", kurz: "2", raster: 20, sys: [4, 4, 4] },
  // Lineatur 3 (Heft Kl. 3): nur zwei Linien um das 3,5 mm hohe Mittelband, 21 Systeme auf A4 (≈ 13 mm je Zeile); Ober- und Unterlängen ohne eigene Linie
  "3": { name: "Lineatur 3", kurz: "3", raster: 13, sys: [4.5, 3.5, 4.5], zwei: true },
  // Lineatur 4 (Heft Kl. 4): einfache Linien im Abstand von 9 mm
  "4": { name: "Lineatur 4", kurz: "4", raster: 9, einfach: true },
  "5": { name: "Linien 8 mm", kurz: "5", raster: 8, einfach: true },
  "k7": { name: "Karo 7 mm", kurz: "▦7", raster: 7, karo: 7 },
  "k5": { name: "Karo 5 mm", kurz: "▦5", raster: 5, karo: 5 },
  "0": { name: "ohne Linien", kurz: "leer", raster: 10 },
};
/* Eigene Linienabstände je Blatt: doc.s.lm<Art><ob|mi|un|ab> (mm); verändert LINEATUR an Ort und Stelle */
const LIN_STD = JSON.parse(JSON.stringify(LINEATUR));
function linStd(art) { const l = LIN_STD[art]; if (!l) return null; if (l.sys) { const [ob, mi, un] = l.sys; return { ob, mi, un, ab: l.raster - ob - mi - un }; } return l.einfach ? { ab: l.raster } : null; }
/* Schreibhaus (Schreiblernhaus) am Zeilenanfang: Dach = Oberband, Erdgeschoss = Mittelband, Keller = Unterband.
   doc.s.haus: undefined = nur bei Lineatur 1 und nicht ab Klasse 2, true = bei allen Vierliniensystemen, false = aus */
let HAUS = null, HAUS_AB2 = false;
/* Mittelband farbig (Standard) oder weiß: doc.s.band = "aus" → weiß; je Baustein b.band = "an"/"aus" */
let BAND = true;
/* Mindestlänge einer Schreibzeile (mm), ab der das Schreibhaus davor steht – reicht auch für 4 Aufgaben nebeneinander */
const HAUS_MIN = 30;
const hausAn = art => HAUS === true ? !!LINEATUR[art]?.sys : HAUS === null && art === "1" && !HAUS_AB2;
function setzeLinEigen(s = {}) {
  HAUS = s.haus === true || s.haus === "an" ? true : s.haus === false || s.haus === "aus" ? false : null;
  HAUS_AB2 = +s.klasse >= 2;
  BAND = s.band !== "aus";
  let sig = "h" + (HAUS === null ? (HAUS_AB2 ? "2" : "s") : +HAUS) + ";b" + (+BAND) + ";";
  for (const art of Object.keys(LIN_STD)) {
    const std = LIN_STD[art], l = LINEATUR[art], m = linStd(art);
    if (!m) continue;
    const w = k => { const v = +s["lm" + art + k]; return v > 0 || (k === "ab" && v === 0 && std.sys) ? v : m[k]; };
    if (std.sys) { l.sys = [w("ob"), w("mi"), w("un")]; l.raster = l.sys[0] + l.sys[1] + l.sys[2] + w("ab"); }
    else l.raster = w("ab");
    if (l.raster !== std.raster || (l.sys && l.sys.join() !== std.sys.join())) sig += art + ":" + l.raster + "/" + (l.sys || []).join(",") + ";";
  }
  return sig;
}
/* Schreibhaus (Schreiblernhaus) für ein System: das Haus steht AUF den vier Linien, die Linien sind seine Stockwerke.
   Dach = Oberband (Spitze an der Oberlinie, Dachkante auf der Mittellinie), Erdgeschoss = Mittelband (zwischen Mittel- und Grundlinie),
   Keller = Unterband (zwischen Grundlinie und Unterlinie). Die Linien laufen ohne Lücke weiter. */
function schreibhaus(hw, yo, ym, yg, yu) {
  const wl = .5, wr = hw - .5, m = (wl + wr) / 2, st = "#5d4a36", sw = .3;
  let s = "";
  // Keller: unter der Erde (Grundlinie bis Unterlinie), eine Treppe führt vom Erdgeschoss hinunter
  s += `<rect x="${r2(wl)}" y="${r2(yg)}" width="${r2(wr - wl)}" height="${r2(yu - yg)}" fill="#d9c3a3"/>`;
  const st3 = 4, tb = (wr - wl) / st3, th = (yu - yg) / st3, tx = wl;
  let tr = `M${r2(tx)} ${r2(yg)}`;
  for (let i = 0; i < st3; i++) tr += `H${r2(tx + (i + 1) * tb)}V${r2(yg + (i + 1) * th)}`;
  s += `<path d="${tr}H${r2(tx)}Z" fill="#a57a4f" stroke="${st}" stroke-width=".18" stroke-linejoin="round"/>`;
  // Erdgeschoss: Wände zwischen Mittel- und Grundlinie (gelb wie das Mittelband), Tür und Fenster
  s += `<rect x="${r2(wl)}" y="${r2(ym)}" width="${r2(wr - wl)}" height="${r2(yg - ym)}" fill="#fbe39a"/>`;
  const mh = yg - ym, ww = wr - wl;
  s += `<rect x="${r2(wl + ww * .14)}" y="${r2(yg - mh * .64)}" width="${r2(ww * .28)}" height="${r2(mh * .64)}" fill="#c98b52" stroke="${st}" stroke-width=".18"/>`;
  s += `<rect x="${r2(wl + ww * .56)}" y="${r2(ym + mh * .22)}" width="${r2(ww * .3)}" height="${r2(mh * .36)}" fill="#d7ecfa" stroke="${st}" stroke-width=".18"/>`;
  // Wände (senkrecht von der Mittellinie bis zur Unterlinie)
  s += S.linie(wl, ym, wl, yu, { farbe: st, d: sw }) + S.linie(wr, ym, wr, yu, { farbe: st, d: sw });
  // Dach: Dreieck im Oberband, steht auf der Mittellinie, Spitze auf der Oberlinie
  s += `<path d="M${r2(wl - .5)} ${r2(ym)}L${r2(m)} ${r2(yo)}L${r2(wr + .5)} ${r2(ym)}Z" fill="#e8806f" stroke="#8f3a2f" stroke-width="${sw}" stroke-linejoin="round"/>`;
  return s;
}
/* Zeichnet z Zeilen einer Lineatur, gibt {svg,h,grund:[y je Zeile],x0,l} zurück; x0 = wo das Schreiben beginnt (hinter dem Schreibhaus).
   Die ganze Fläche ist auf dem Blatt anklickbar (data-lin), um die Lineatur zu wechseln. */
function lineatur(art, w, z, o = {}) {
  const l = LINEATUR[art] || LINEATUR["2"];
  /* jede Lineatur-Fläche eines Bausteins lässt sich einzeln nach unten verlängern (b.zlm[Nummer] = zusätzliche Zeilen) */
  const lk = TX && TX.b && !o.ohneErweiterung ? TX.li++ : -1;
  if (lk >= 0) z += Math.max(0, Math.min(40, +TX.b.zlm?.[lk] || 0));
  const hit = h => `<rect data-lin="${TX ? x(TX.b.id) : 1}"${lk >= 0 ? ` data-lk="${lk}" data-lr="${r2(l.raster)}"` : ""} x="0" y="0" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
  let svg = "", grund = [];
  if (l.karo) {
    const h = z * l.raster; svg += hit(h) + S.karo(0, 0, w - (w % l.karo), h, l.karo);
    for (let i = 0; i < z; i++) grund.push((i + 1) * l.raster - l.raster * .2);
    return { svg, h, grund, l, x0: 0 };
  }
  const bh = TX?.b?.haus, haus = l.sys && !o.ohneHaus && (bh === "an" ? true : bh === "aus" ? false : hausAn(art)) && w >= HAUS_MIN;
  const hw = haus ? r2(l.sys[1] * 1.5) : 0, xs = haus ? hw + 1.2 : 0;
  const bb = TX?.b?.band, band = !o.ohneBand && (bb === "an" ? true : bb === "aus" ? false : BAND);
  svg += hit(z * l.raster);
  for (let i = 0; i < z; i++) {
    const y0 = i * l.raster;
    if (l.einfach) { const g = y0 + l.raster - 1.5; svg += S.linie(0, g, w, g, { farbe: "#6f7b87", d: .3 }); grund.push(g); continue; }
    if (!l.sys) { grund.push(y0 + l.raster * .7); continue; }
    const [ob, mi, un] = l.sys, luft = (l.raster - ob - mi - un) / 2;
    const yo = y0 + luft, ym = yo + ob, yg = ym + mi, yu = yg + un;
    if (band) svg += `<rect x="0" y="${r2(ym)}" width="${r2(w)}" height="${mi}" fill="#fdf1c7"/>`;
    if (haus) svg += schreibhaus(hw, yo, ym, yg, yu);
    // Lineatur 3 ohne Schreibhaus: ein sauber geschlossenes Rechteck um das Mittelband (eine Linie, gleiche Stärke, saubere Ecken)
    if (l.zwei && !haus) { const d = .35; svg += `<rect x="${r2(d / 2)}" y="${r2(ym)}" width="${r2(w - d)}" height="${r2(mi)}" fill="none" stroke="#2f3a46" stroke-width="${d}" stroke-linejoin="miter"/>`; }
    // Linien über die volle Breite – beim Schreibhaus bilden sie dessen Stockwerke
    else svg += (l.zwei && !haus ? "" : S.linie(0, yo, w, yo, { farbe: "#aeb8c2", d: .2 })) + S.linie(0, ym, w, ym, { farbe: l.zwei ? "#2f3a46" : "#8c97a3", d: l.zwei ? .3 : .22 }) + S.linie(0, yg, w, yg, { farbe: "#2f3a46", d: .4 }) + (l.zwei && !haus ? "" : S.linie(0, yu, w, yu, { farbe: "#aeb8c2", d: .2 }));
    if (haus) svg += `<path d="M${r2(.5 - .5)} ${r2(ym)}L${r2(hw / 2)} ${r2(yo)}L${r2(hw)} ${r2(ym)}" fill="none" stroke="#8f3a2f" stroke-width=".3" stroke-linejoin="round"/>`;
    grund.push(yg);
  }
  return { svg, h: z * l.raster, grund, l, x0: xs };
}
/* Schriftgröße (pt), die zum Mittelband einer Lineatur passt */
function lineaturGroesse(art, fam, fallback) {
  const l = LINEATUR[art];
  if (!l || !l.sys) return l?.einfach ? Math.min(fallback * 1.2, l.raster / PT * .55) : fallback;
  return l.sys[1] / (METRIK[fam] || METRIK.GS).xh / PT;
}

/* ---------- Eigene SVG-Bilder mit Wörtern: in der Schrift des Blatts ----------
   Ein SVG in <image> kennt die Schriften des Blatts nicht und zeigt Arial. Darum wird es als verschachteltes <svg> eingesetzt.
   Nur aus einer festen Liste von Elementen und Merkmalen neu aufgebaut (Blätter kommen auch von anderen, kein fremder Code);
   ist etwas anderes darin, bleibt es ein gewöhnliches Bild. Ersetzt werden nur Arial, Andika, sans-serif und fehlende Angaben:
   Wer eine andere Schrift nennt (Georgia auf einem Zifferblatt, Helvetica auf einem Plakat), meint sie und behält sie. */
const SVGB_EL = new Set("svg g path line rect text tspan circle ellipse polygon polyline defs use image title desc".split(" "));
const SVGB_AT = new Set("viewBox transform d x y x1 x2 y1 y2 dx dy cx cy r rx ry points width height id href fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity font-size text-anchor preserveAspectRatio".split(" "));
const SVGB_WEG = new Set("xmlns xmlns:xlink version class role aria-label aria-hidden font-family font-weight font-style xml:space".split(" "));
const svgbCache = new Map(); let svgbNr = 0;
/* Eingesetzte SVG-Bilder mit Foto darin: Nummer am <svg> → ursprüngliche Adresse (bildquellen.js sucht damit die Quelle) */
const svgbFotos = [], svgbFotoNr = new Map();
const fotoNr = src => { let n = svgbFotoNr.get(src); if (!n) { svgbFotoNr.set(src, n = svgbFotos.push(src)); } return n; };
function svgBild(src, xx, y, w, h) {
  if (typeof src !== "string" || !/^data:image\/svg\+xml/i.test(src) || typeof DOMParser === "undefined") return "";
  const fam = bs(), key = fam + "|" + src;
  if (SPAET[fam] && !SPAET[fam].da) svgbCache.delete(key);   // Schrift lädt noch: danach neu messen
  if (!svgbCache.has(key)) { if (svgbCache.size > 80) svgbCache.clear(); let v = null; try { v = svgbLesen(src, fam); } catch { v = null; } svgbCache.set(key, v); }
  const v = svgbCache.get(key); if (!v) return "";
  const id = "sb" + (svgbNr = (svgbNr + 1) % 1e6) + "-";
  return `<svg data-svgbild="1"${v.innen.includes("<image") ? ` data-foto="${fotoNr(src)}"` : ""} x="${r2(xx)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" viewBox="${v.vb}" preserveAspectRatio="xMidYMid meet" pointer-events="none"><g fill="#000" stroke="none" stroke-width="1">${v.innen.replace(/\u0001/g, id)}</g></svg>`;
}
function svgbLesen(src, fam) {
  const k = src.indexOf(","), roh = /;base64/i.test(src.slice(0, k)) ? new TextDecoder().decode(Uint8Array.from(atob(src.slice(k + 1)), c => c.charCodeAt(0))) : decodeURIComponent(src.slice(k + 1));
  if (!/<text[\s>]/.test(roh)) return null;
  const el = new DOMParser().parseFromString(roh, "image/svg+xml").documentElement;
  if (el.localName !== "svg" || el.querySelector("parsererror")) return null;
  const vb = el.getAttribute("viewBox") || `0 0 ${parseFloat(el.getAttribute("width")) || 0} ${parseFloat(el.getAttribute("height")) || 0}`;
  if (!/^\s*-?[\d.]+([\s,]+-?[\d.]+){3}\s*$/.test(vb) || +vb.trim().split(/[\s,]+/)[2] <= 0) return null;
  const nein = () => { throw new Error("SVG bleibt ein Bild"); };
  const bau = (e, ctx) => {
    const n = e.localName; if (!SVGB_EL.has(n) || (n === "svg" && e !== el)) nein();
    if (n === "title" || n === "desc") return "";
    let at = "", o = { ...ctx };
    for (const a of e.attributes) {
      const name = a.name === "xlink:href" ? "href" : a.name, v = a.value;
      if (name === "font-size") o.fs = parseFloat(v) || nein();
      if (name === "fill") o.fill = v;
      if (name === "font-weight") o.fett = v === "bold" || +v >= 600;
      if (name === "font-style") o.kursiv = v === "italic";
      if (name === "font-family" && !/^\s*["']?(arial|andika|sans-serif)\b/i.test(v)) nein();
      if (SVGB_WEG.has(name)) continue;
      if (!SVGB_AT.has(name) || /url\(|javascript:/i.test(v)) nein();
      if (e === el && ["viewBox", "width", "height", "x", "y", "preserveAspectRatio"].includes(name)) continue;
      if (name === "href" && n === "image") { if (!/^data:image\/(png|jpe?g|webp);base64,[\w+/=\s]+$/i.test(v)) nein(); at += ` href="${v.replace(/\s+/g, "")}"`; continue; }   // eingebettetes Foto
      if (name === "href") { if (v[0] !== "#") nein(); at += ` href="#\u0001${x(v.slice(1))}"`; continue; }
      if (name === "id") { at += ` id="\u0001${x(v)}"`; continue; }
      if (name === "font-size" && (n === "text" || n === "tspan")) continue;
      at += ` ${name}="${x(v)}"`;
    }
    if (n !== "text") { const innen = [...e.children].map(q => bau(q, o)).join(""); return e === el ? `<g${at}>${innen}</g>` : `<${n}${at}>${innen}</${n}>`; }
    /* Text: Schrift des Blatts, so breit wie vorher in Arial (die Grundschrift wirkt bei gleicher Größe kleiner), höchstens 12 % größer; Großbuchstaben und Ziffern sind schon hoch genug */
    const stuecke = [...e.childNodes].map(q => q.nodeType === 3 ? { t: q.data } : q.nodeType === 1 && q.localName === "tspan" && !q.children.length ? { t: q.textContent, q } : q.nodeType === 8 ? null : nein()).filter(Boolean);
    const t = stuecke.map(s => s.t).join("").replace(/\s+/g, " ").replace(/…/g, "...").trim(), f = teileNachSchrift(t, fam).some(p => p.f !== fam) ? "Andika" : fam;
    if (f === "Andika" && teileNachSchrift(t, "Andika").some(p => p.f !== "Andika" && !SONDER[p.t])) nein();
    messCtx ||= document.createElement("canvas").getContext("2d");
    messCtx.font = `${o.fett ? "bold " : ""}100px Arial, sans-serif`; const arial = messCtx.measureText(t).width, neu = mess(t, f, 100 / PT * 1, o.fett, o.kursiv) * 1;
    const fs = (o.fs || 16) * Math.min(/[a-zäöüß]/.test(t) ? 1.12 : 1, neu ? arial / neu : 1), fett = o.fett && !ECHT(f);
    if (fett) at = at.replace(/ stroke="none"/, "");
    const ta = ` font-family="${f}" font-size="${r2(fs)}"${ECHT(f) && o.fett ? ' font-weight="bold"' : ""}${ECHT(f) && o.kursiv ? ' font-style="italic"' : ""}${fett && !/ stroke="/.test(at) ? ` stroke="${x(o.fill || "#000")}" stroke-width="${r2(fs * .045)}" stroke-linejoin="round"` : ""}`;
    const teil = s => { if (!s.q) return x(s.t.replace(/\s+/g, " ").replace(/…/g, "...")); let a2 = ""; for (const a of s.q.attributes) { if (SVGB_WEG.has(a.name) || a.name === "font-size") continue; if (!["x", "y", "dx", "dy", "fill", "text-anchor"].includes(a.name) || /url\(/i.test(a.value)) nein(); a2 += ` ${a.name}="${x(a.value)}"`; } return `<tspan${a2}>${x(s.t)}</tspan>`; };
    return `<text${at}${ta}>${stuecke.map(teil).join("")}</text>`;
  };
  return { vb: vb.trim(), innen: bau(el, {}) };
}
let messCtx = null;

/* ---------- Arbeitsanweisungs-Symbole (10 × 10) ---------- */
/* Arbeitsanweisungs-Symbole: einheitlich auf einem 24er-Raster, nur Linien mit runden Enden.
   [Name, Pfad, Raster, wofür] – „wofür“ erscheint beim Überfahren in der Auswahl */
const RR = (x, y, w, h, r = 2) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1-${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r}-${r}z`;
const KR = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0`;
const SYM = {
  // Arbeitsform
  allein: ["Einzelarbeit", KR(12, 7.5, 3.5) + "M5 20.5c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5", 24, "Arbeite allein."],
  partner: ["Partnerarbeit", KR(8.5, 8, 3) + KR(16, 8, 3) + "M2.5 20c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6M14.3 14.6c.5-.1 1.1-.2 1.7-.2 3.3 0 5.5 2.2 5.5 5.6", 24, "Arbeitet zu zweit."],
  gruppe: ["Gruppenarbeit", KR(12, 7.5, 2.8) + KR(5.5, 9.5, 2.2) + KR(18.5, 9.5, 2.2) + "M7 20c0-3.1 2.2-5.2 5-5.2s5 2.1 5 5.2M2 18.5c0-2.3 1.3-3.9 3.5-3.9 1 0 1.8.3 2.4.8M22 18.5c0-2.3-1.3-3.9-3.5-3.9-1 0-1.8.3-2.4.8", 24, "Arbeitet in der Gruppe."],
  // Schreiben, Lesen, Sprechen
  schreiben: ["Schreiben", "M16.2 3.8a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L8.5 19.5 3.5 20.5l1-5zM14 6l4 4", 24, "Schreibe auf."],
  heft: ["Ins Heft", RR(5, 3, 14, 18, 1.8) + "M8.5 3v18M11.5 8h4.5M11.5 11.5h4.5", 24, "Schreibe in dein Heft."],
  lesen: ["Lesen", "M12 6.5C10.3 5.2 7.6 4.6 3 5v13.5c4.6-.4 7.3.2 9 1.5 1.7-1.3 4.4-1.9 9-1.5V5c-4.6-.4-7.3.2-9 1.5zM12 6.5V20", 24, "Lies den Text."],
  hoeren: ["Hören", "M4 15.5v-3.5a8 8 0 0 1 16 0v3.5M4 15.5a2 2 0 0 1 2-2h1.5v6.5H6a2 2 0 0 1-2-2zM20 15.5a2 2 0 0 0-2-2h-1.5v6.5H18a2 2 0 0 0 2-2z", 24, "Hör genau zu."],
  sprechen: ["Sprechen", "M5 4.5h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-7.5L7 20.5V17H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2zM8 10.8h.01M12 10.8h.01M16 10.8h.01", 24, "Erzähle oder sprecht darüber."],
  fragen: ["Fragen", KR(12, 12, 9) + "M9.3 9.4a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.3-2.7 4.1M12 17.6h.01", 24, "Stelle Fragen oder finde Antworten."],
  denkblase: ["Denkblase", "M8 15.6C5.6 15.6 3.8 14 3.8 12c0-1.7 1.3-3.1 3-3.5.4-2.6 2.6-4.5 5.3-4.5 2.1 0 3.9 1.1 4.8 2.8 2.5.1 4.4 2 4.4 4.4 0 2.5-2 4.4-4.5 4.4z", 24, "Überlege im Kopf, bevor du schreibst.", false, "M5.8 18.8a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M3.7499999999999996 21a0.85 0.85 0 1 0 1.7 0a0.85 0.85 0 1 0-1.7 0M2.2 22.7a0.5 0.5 0 1 0 1.0 0a0.5 0.5 0 1 0-1.0 0"],
  denken: ["Nachdenken", "M9.2 17v-.9c0-1.2-.5-2.1-1.4-3A5.6 5.6 0 0 1 12 3.5a5.6 5.6 0 0 1 4.2 9.6c-.9.9-1.4 1.8-1.4 3v.9zM9.6 20h4.8M10.8 22.6h2.4M10.4 11.6 12 13.4l1.6-1.8M12 13.4V17", 24, "Denke nach, erkläre oder begründe."],
  merken: ["Merken", "M7 3.5h10a1 1 0 0 1 1 1V21l-6-4-6 4V4.5a1 1 0 0 1 1-1z", 24, "Merke dir das."],
  // Bearbeiten auf dem Blatt
  ankreuzen: ["Ankreuzen", RR(4, 4, 16, 16, 2.5) + "M8.5 8.5l7 7M15.5 8.5l-7 7", 24, "Kreuze an."],
  einkreisen: ["Einkreisen", "M15.5 5.6C19 6.6 21 8.9 21 11.8 21 15.8 17 19 12 19s-9-3.2-9-7.2C3 7.8 7 4.6 12 4.6c1 0 1.9.1 2.8.3M7.5 12.6c1-1.6 2-1.6 3 0s2 1.6 3 0 2-1.6 3 0", 24, "Kreise ein."],
  unterstreichen: ["Unterstreichen", "M7.5 15.5 11 5.5h2l3.5 10M8.8 12h6.4M4 19.5h16", 24, "Unterstreiche."],
  markieren: ["Markieren", "M14.5 4.2l5.3 5.3-8.6 8.6H6.3v-4.9zM11.8 6.9l5.3 5.3M4 20.5h16", 24, "Markiere mit dem Textmarker."],
  verbinden: ["Verbinden", KR(5.5, 7, 2) + KR(18.5, 17, 2) + "M7.4 7.8c3.6 1.3 5.6 3 7 5.6.6 1.1 1.4 1.9 2.4 2.5", 24, "Verbinde, was zusammengehört."],
  nummerieren: ["Ordnen", "M10.5 6h9.5M10.5 12h9.5M10.5 18h9.5M4 4.5l1.5-1v5M4 14.2a1.5 1.5 0 0 1 3 .2c0 1-1 1.6-3 3.6h3", 24, "Nummeriere oder bringe in die richtige Reihenfolge."],
  rechnen: ["Rechnen", RR(3.5, 3.5, 17, 17, 2.5) + "M7 8.5h4M9 6.5v4M13.5 8.5h3.5M7.4 14l3.2 3.2M10.6 14l-3.2 3.2M13.5 14.6h3.5M13.5 17h3.5", 24, "Rechne."],
  zeichnen: ["Zeichnen", "M2.5 18.5h19L12 7.5zM9.4 18.5a2.6 2.6 0 0 1 5.2 0M12 13.2v1.3", 24, "Zeichne mit Lineal oder Geodreieck."],
  malen: ["Malen", "M20 3.5c-1 3.1-5 8-8.2 10.5l-2.3-2.3C12 8.5 16.9 4.5 20 3.5zM9.2 12.3c-2.2 0-3.7 1.5-3.7 3.5 0 1.4-.8 2.6-2.1 3.2 3.4 1.1 8.1-.1 8.1-4.4", 24, "Male aus."],
  schneiden: ["Ausschneiden", "M8.11 6.89L8.01 6.37L7.82 5.86L7.55 5.40L7.26 5.05L6.86 4.69L6.47 4.44L5.98 4.23L5.46 4.11L4.92 4.08L4.39 4.14L3.95 4.26L3.46 4.48L3.02 4.78L2.63 5.16L2.32 5.59L2.08 6.08L1.94 6.59L1.88 7.12L1.91 7.66L2.03 8.18L2.24 8.67L2.54 9.12L2.90 9.52L3.33 9.84L3.73 10.06L4.17 10.21L4.62 10.30L5.08 10.32L5.53 10.28L5.98 10.17L6.41 9.99L6.78 9.77L11.32 12.00L6.78 14.23L6.34 13.98L5.83 13.79L5.31 13.69L4.77 13.68L4.24 13.77L3.73 13.94L3.33 14.16L2.90 14.48L2.63 14.76L2.45 15.00L2.24 15.33L2.11 15.60L2.01 15.89L1.92 16.27L1.88 16.57L1.88 16.95L1.91 17.26L1.99 17.63L2.11 18.00L2.24 18.27L2.40 18.54L2.63 18.84L2.90 19.12L3.20 19.35L3.59 19.59L4.02 19.77L4.47 19.88L4.92 19.92L5.38 19.90L5.83 19.81L6.27 19.66L6.61 19.48L6.98 19.22L7.37 18.84L7.68 18.41L7.89 18.00L8.05 17.48L8.12 17.03L8.11 16.49L8.03 16.04L13.49 13.07L20.90 16.72L21.15 16.77L21.40 16.75L21.63 16.64L21.84 16.43L21.96 16.15L21.96 15.85L21.84 15.57L21.63 15.36L15.46 12.00L21.67 8.61L21.78 8.51L21.90 8.34L21.96 8.15L21.97 7.95L21.95 7.80L21.87 7.61L21.75 7.45L21.63 7.36L21.50 7.28L21.30 7.23L21.10 7.23L20.90 7.28L13.49 10.93L8.03 7.96L8.12 7.43zM6.57 7.35L6.51 7.66L6.39 7.94L6.22 8.20L6.00 8.42L5.74 8.59L5.46 8.71L5.15 8.77L4.85 8.77L4.54 8.71L4.26 8.59L4.00 8.42L3.78 8.20L3.61 7.94L3.49 7.66L3.43 7.35L3.43 7.05L3.49 6.74L3.61 6.46L3.78 6.20L4.00 5.98L4.26 5.81L4.54 5.69L4.85 5.63L5.15 5.63L5.46 5.69L5.74 5.81L6.00 5.98L6.22 6.20L6.39 6.46L6.51 6.74L6.57 7.05zM6.58 16.80L6.54 17.11L6.46 17.40L6.31 17.68L6.11 17.91L5.88 18.11L5.60 18.26L5.31 18.34L5.00 18.38L4.69 18.34L4.40 18.26L4.12 18.11L3.89 17.91L3.69 17.68L3.54 17.40L3.46 17.11L3.42 16.80L3.46 16.49L3.54 16.20L3.69 15.92L3.89 15.69L4.12 15.49L4.40 15.34L4.69 15.26L5.00 15.22L5.31 15.26L5.60 15.34L5.88 15.49L6.11 15.69L6.31 15.92L6.46 16.20L6.54 16.49zM13.97 12.03L13.92 12.22L13.80 12.38L13.63 12.47L13.44 12.50L13.25 12.45L13.09 12.33L13.00 12.16L12.97 11.97L13.02 11.78L13.14 11.62L13.31 11.53L13.50 11.50L13.69 11.55L13.85 11.67L13.94 11.84z", 24, "Schneide aus.", true],
  kleben: ["Kleben", "M4 15.3 11.1 8.3 15.7 12.9 8.7 20zM11.7 8.9 14.2 6.4C15.5 5.1 18.9 8.5 17.6 9.8L15.1 12.3M7.9 11.4 12.6 16.1M15 20.5h5.5", 24, "Klebe auf."],
  // Erkunden und Üben
  beobachten: ["Beobachten", "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" + KR(12, 12, 3), 24, "Beobachte genau."],
  forschen: ["Forschen", KR(10.5, 10.5, 6.5) + "M15.2 15.2 20.5 20.5", 24, "Probiere aus und finde es heraus."],
  material: ["Material", KR(7.5, 7.5, 3) + KR(16.5, 7.5, 3) + KR(7.5, 16.5, 3) + RR(13.5, 13.5, 6, 6, 1), 24, "Lege mit Material."],
  spielen: ["Spielen", RR(4, 4, 16, 16, 3) + "M8.5 8.5h.01M12 12h.01M15.5 15.5h.01M15.5 8.5h.01M8.5 15.5h.01", 24, "Spielt zusammen."],
  zeit: ["Zeit", KR(12, 13.5, 7.5) + "M12 9.5v4l2.6 1.8M10 2.5h4M12 2.5v3.5", 24, "Achte auf die Zeit."],
  pruefen: ["Kontrollieren", KR(12, 12, 9) + "M8 12.4l2.8 2.8L16.3 9.6", 24, "Kontrolliere dein Ergebnis."],
  puzzle: ["Puzzle", "M2.5 7.5h4.6a2.7 2.7 0 1 1 5.4 0h4.6v4.6a2.7 2.7 0 1 1 0 5.4v4.6h-4.6a2.7 2.7 0 1 0-5.4 0H2.5v-4.6a2.7 2.7 0 1 0 0-5.4z", 24, "Lege das Puzzle zusammen."],
  idee: ["Idee", "M9.4 18v-1c0-1.3-.6-2.3-1.5-3.2A5.4 5.4 0 0 1 12 4.8a5.4 5.4 0 0 1 4.1 9c-.9.9-1.5 1.9-1.5 3.2v1zM9.8 20.6h4.4M10.9 23h2.2M12 .8v1.6M4.4 4l1.1 1.1M19.6 4l-1.1 1.1M2.2 10.6h1.6M20.2 10.6h1.6", 24, "Hier ist eine Idee."],
  // Medien (auch für den Platz neben QR-Codes)
  vorlesen: ["Anhören", "M3.5 9.5h3.2l5.3-4.3v13.6l-5.3-4.3H3.5zM15.8 9.2a4 4 0 0 1 0 5.6M18.6 6.4a8 8 0 0 1 0 11.2", 24, "Scanne den Code und hör dir die Aufgabe an."],
  video: ["Video", RR(2.5, 4.5, 19, 15, 3.5) + "M10.2 9.3v5.4a.6.6 0 0 0 .9.5l4.3-2.7a.6.6 0 0 0 0-1l-4.3-2.7a.6.6 0 0 0-.9.5z", 24, "Schau dir das Video an."],
  internet: ["Internet", KR(12, 12, 9) + "M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z", 24, "Schau im Internet nach."],
  digital: ["Tablet", RR(5, 2.5, 14, 19, 2) + "M10.5 18.5h3", 24, "Arbeite am Tablet oder Computer."],
};
function symbol(name, xx, y, g = 6, farbe = FARBE.linie) {
  const s = SYM[name]; if (!s) return "";
  const raster = s[2] || 10, k = g / raster;
  // gefüllte Symbole (Schere): Fläche statt Linie
  if (s[4]) return `<g transform="translate(${r2(xx)} ${r2(y)}) scale(${r2(k * 1000) / 1000})"><path d="${s[1]}" fill="${farbe}" fill-rule="evenodd" stroke="none"/></g>`;
  return `<g transform="translate(${r2(xx)} ${r2(y)}) scale(${r2(k * 1000) / 1000})"><path d="${s[1]}" fill="none" stroke="${farbe}" stroke-width="${r2(1.55 * raster / 24)}" stroke-linecap="round" stroke-linejoin="round"/>${s[5] ? `<path d="${s[5]}" fill="none" stroke="${farbe}" stroke-width="${r2(.75 * raster / 24)}"/>` : ""}</g>`;
}
/* Smileys für die Selbsteinschätzung */
function smiley(cx, cy, r, art, farbe = FARBE.linie) {
  const m = art === "gut" ? `M${r2(cx - r * .45)} ${r2(cy + r * .2)}Q${r2(cx)} ${r2(cy + r * .75)} ${r2(cx + r * .45)} ${r2(cy + r * .2)}`
    : art === "mittel" ? `M${r2(cx - r * .4)} ${r2(cy + r * .38)}H${r2(cx + r * .4)}`
      : `M${r2(cx - r * .45)} ${r2(cy + r * .55)}Q${r2(cx)} ${r2(cy + r * .05)} ${r2(cx + r * .45)} ${r2(cy + r * .55)}`;
  return S.kreis(cx, cy, r, { farbe, d: .35 }) + S.kreis(cx - r * .35, cy - r * .25, r * .08, { fill: farbe, farbe }) + S.kreis(cx + r * .35, cy - r * .25, r * .08, { fill: farbe, farbe }) + S.pfad(m, { farbe, d: .35 });
}

/* Ankreuz-Tabelle: Aussage links, Ankreuzspalten rechts. Wird es schmal, rücken erst die Spalten zusammen
   und ihre Köpfe brechen um (zweizeilig), die Aussage behält genug Platz; erst ganz zuletzt wird die Schrift kleiner. */
function kreuzTabelle(c, zeilen, kopf, o = {}) {
  const ot = { fam: c.fam, size: c.size }, hs0 = c.size * .85, s = 5, g = 3, n = kopf.length;
  const wortMax = (t, oo) => Math.max(0, ...String(t).split(/\s+/).map(w => txtBreite(w, oo)));
  const nat = hs => kopf.map(t => Math.max(s + 2, txtBreite(t, { fam: c.fam, size: hs }) + 2));
  const wmin = hs => kopf.map(t => Math.max(s + 2, wortMax(t, { fam: c.fam, size: hs }) + 2));
  const sum = a => a.reduce((x, y) => x + y, 0) + g * (n - 1);
  const langWort = Math.max(...zeilen.map(z => wortMax(z[0], ot)));
  const textMin = Math.min(Math.max(c.w * .3, Math.min(langWort, c.w * .45)), c.w * .5);
  // Platz für die Aussagen zuerst (bis etwa zur Hälfte). Reihenfolge beim Schmalerwerden:
  // Spalten rücken zusammen → Köpfe etwas kleiner → Köpfe an Silben getrennt → erst dann wird die Aussage schmaler
  const textNat = Math.max(...zeilen.map(z => txtBreite(String(z[0]), ot))), twZiel = Math.max(textMin, Math.min(textNat, c.w * .55));
  const silMin = hs => kopf.map(t => Math.max(s + 2, ...String(t).split(/\s+/).flatMap(w => trennStellen(w).map(x => txtBreite(x + "-", { fam: c.fam, size: hs }) + 1))));
  const verteile = tw => {
    const A = c.w - tw - 4;
    for (const f of [1, .88, .75]) { const h = hs0 * f, mn = wmin(h); if (sum(mn) <= A) { const nt = nat(h), extra = A - sum(mn), bed = nt.reduce((q, v, k) => q + v - mn[k], 0); return [h, mn.map((m, k) => m + (bed > 0 ? Math.min(1, extra / bed) * (nt[k] - m) : 0))]; } }
    for (const f of [.88, .75]) { const h = hs0 * f, mn = silMin(h); if (sum(mn) <= A) { const je = Math.max(...mn, (A - g * (n - 1)) / n); if (je * n + g * (n - 1) <= A + .01) return [h, kopf.map(() => je)]; return [h, mn]; } }
    return null;
  };
  let hs = hs0, bw = nat(hs);
  if (c.w - sum(bw) < twZiel + 4) {
    const r = verteile(twZiel) || verteile((twZiel + textMin) / 2) || verteile(textMin) || (ZERHACK++, [hs0 * .75, silMin(hs0 * .75)]); // passt nicht: Mindestbreite greift
    hs = r[0]; bw = r[1];
  }
  const xs = []; let x = c.w - sum(bw); bw.forEach((w, k) => { xs.push(x); x += w + g; });
  const tw = Math.max(8, xs[0] - 4);
  // Aussagen: nur wenn ein einzelnes Wort nicht passt, etwas kleiner (höchstens auf 85 %)
  const tsz = langWort > tw ? Math.max(c.size * .85, c.size * tw / langWort) : c.size, oz = { fam: c.fam, size: tsz };
  let y = 0, svg = ""; const br = [];
  if (o.hinweis) { const t = satz([{ t: o.hinweis, b: true }], { w: c.w, fam: c.fam, size: hs0, farbe: FARBE.grau, x0: 0, y0: 0 }); svg += t.svg; y = t.h + 1; }
  const kt = kopf.map((t, k) => satz(t, { w: bw[k], fam: c.fam, size: hs, lh: 1.15, align: "mitte", farbe: FARBE.grau, x0: xs[k], y0: 0 }));
  const kh = Math.max(...kt.map(t => t.h)); kt.forEach(t => svg += `<g transform="translate(0 ${r2(y + kh - t.h)})">${t.svg}</g>`);
  y += kh + 2;
  const box = (x0, y0) => S.rect(x0, y0, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 });
  const kreuz = (cx, cy, q) => S.linie(cx - q * .35, cy - q * .35, cx + q * .35, cy + q * .35, { farbe: FARBE.loes, d: .6 }) + S.linie(cx + q * .35, cy - q * .35, cx - q * .35, cy + q * .35, { farbe: FARBE.loes, d: .6 });
  const os = { fam: c.fam, size: hs0 };
  zeilen.forEach(([t, a, k], i) => {
    const tt = satz(t, { w: tw, ...oz, x0: 0, y0: 0 }), h0 = Math.max(o.zeile || 10, tt.h + 4), rh = h0 + (o.korr ? 8 : 0), my = y + h0 / 2;
    svg += `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(c.w)}" height="${r2(rh)}" fill="#fff" fill-opacity="0"/>` + `<g transform="translate(0 ${r2(y + (h0 - tt.h) / 2)})">${tt.svg}</g>`;
    xs.forEach((x0, q) => { const cx = x0 + bw[q] / 2; svg += box(cx - s / 2, my - s / 2); if (c.loes && a === q) svg += kreuz(cx, my, s * 1.3); });
    if (o.korr) {
      const ly = y + h0 + 5.5, w0 = txtBreite("Berichtigung:", os);
      svg += txt(0, ly - 1, "Berichtigung:", { ...os, farbe: FARBE.grau }) + S.linie(w0 + 2, ly, c.w, ly, { farbe: FARBE.linie, d: .3 });
      if (c.loes && a === 1 && k) { const av = c.w - w0 - 4, tb = txtBreite(k, os); svg += txt(w0 + 3.5, ly - 1.2, k, { ...os, size: tb > av ? os.size * av / tb : os.size, farbe: FARBE.loes }); }
    }
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}

/* Buchstaben-Zuordnung: links Begriff oder Bild mit Kästchen, rechts „A) Beschreibung“.
   Wird es so schmal, dass die Beschreibungen kaum Platz hätten, stehen die Begriffe mit Kästchen oben
   (nebeneinander, soweit es passt) und die Beschreibungen darunter über die volle Breite. */
function buchstabenTabelle(c, n, o) {
  const ot = { fam: c.fam, size: c.size }, d = c.size * PT, s = Math.min(8, d * 2), BU = "ABCDEFGHIJKLMNOP";
  const box = (x0, y0) => S.rect(x0, y0, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 });
  const loesT = (cx, cy, i) => c.loes ? txt(cx, cy + d * .36, o.loes(i), { ...ot, anchor: "mitte", b: true, farbe: FARBE.loes }) : "";
  const bild = o.bild, lw0 = bild ? bild.w : Math.max(...Array.from({ length: n }, (_, i) => txtBreite(o.links(i), ot)));
  const lw = Math.min(lw0, c.w * .45), bx = lw + 4, rx = bx + s + 6, rw = c.w - rx;
  const hit = (i, x0, y0, w, h) => `<rect data-item="${i}" x="${r2(x0)}" y="${r2(y0)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
  const links = (i, x0, y0, h) => bild ? S.bild(bild.src(i), x0, y0 + (h - bild.h) / 2, bild.w, bild.h)
    : (() => { const t = satz(o.links(i), { w: lw, ...ot, x0, y0: 0 }); return `<g transform="translate(0 ${r2(y0 + (h - t.h) / 2)})">${t.svg}</g>`; })();
  const lh = i => bild ? bild.h : satz(o.links(i), { w: lw, ...ot }).h;
  let y = 0, svg = ""; const br = [];
  if (rw >= Math.max(c.w * .42, 32)) {
    for (let i = 0; i < n; i++) {
      const t = satz(`${BU[i]})  ${o.rechts(i)}`, { w: rw, ...ot, x0: 0, y0: 0 }), rh = Math.max(s + 4, lh(i) + 4, t.h + 4);
      svg += hit(i, 0, y, c.w, rh) + links(i, 0, y, rh) + box(bx, y + (rh - s) / 2) + loesT(bx + s / 2, y + rh / 2, i);
      svg += `<g transform="translate(${r2(rx)} ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>` + S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 });
      y += rh; br.push(y);
    }
    return { h: y, svg, br };
  }
  // gestapelt: Begriffe mit Kästchen im Raster, darunter die Beschreibungen
  const zw = lw + 4 + s, R = raster(n, c.w, zw, 8);
  const hz = Math.max(s + 4, ...Array.from({ length: n }, (_, i) => lh(i) + 4));
  for (let i = 0; i < n; i++) {
    const p = R.pos(i), x0 = p.x + (R.zw - zw) / 2, y0 = p.z * hz;
    svg += hit(i, p.x, y0, R.zw, hz) + links(i, x0, y0, hz) + box(x0 + lw + 4, y0 + (hz - s) / 2) + loesT(x0 + lw + 4 + s / 2, y0 + hz / 2, i);
    if (i % R.sp === R.sp - 1 || i === n - 1) br.push(y0 + hz);
  }
  y = R.zeilen * hz + 3;
  svg += S.linie(0, y - 1.5, c.w, y - 1.5, { farbe: FARBE.hell, d: .25 });
  for (let i = 0; i < n; i++) {
    const t = satz(`${BU[i]})  ${o.rechts(i)}`, { w: c.w, ...ot, x0: 0, y0: 0, einzug: 0 });
    svg += `<g transform="translate(0 ${r2(y + 1)})">${t.svg}</g>`; y += t.h + 2; br.push(y);
  }
  return { h: y, svg, br };
}

/* ---------- Baustein-Register ---------- */
const B = {};
const KAT = [
  ["text", "Text und Gestaltung"], ["mathe", "Mathematik"], ["deutsch", "Deutsch"], ["sache", "Sachunterricht"],
  ["quiz", "Rätsel und Quiz"], ["bewertung", "Bewertung und Checklisten"], ["material", "Klasse und Schulalltag"], ["portal", "Aus dem Portal"],
];
/* Anzahl-Felder: Bausteine mit einer Aufgabenliste (items) sind nicht auf wenige Aufgaben begrenzt.
   Gibt der Generator weniger her (kleiner Vorrat), springt die Anzahl auf das echte Maximum zurück. */
const ANZAHL_MAX = 40, ANZAHL_FELD = ["n", "anzahl"];
function anzahlOffen(def) {
  if (!def.f || !def.neu) return def;
  const fs = def.f.filter(f => f.t === "zahl" && ANZAHL_FELD.includes(f.k) && f.max != null && f.max < ANZAHL_MAX && !f.fest);
  if (!fs.length) return def;
  // Nur Bausteine, deren Generator wirklich eine Aufgabenliste (items) zur Anzahl liefert, werden freigegeben
  let liste = false; try { const t = def.neu(); t[fs[0].k] = ANZAHL_MAX; def.gen?.call(def, t); liste = Array.isArray(t.items) && t.items.length > 0; } catch { }
  if (!liste) return def;
  const gen0 = def.gen;
  return { ...def, f: def.f.map(f => fs.includes(f) ? { ...f, max: ANZAHL_MAX } : f), gen: gen0 && function (d) {
    gen0.call(this, d);
    if (Array.isArray(d.items) && d.items.length) for (const f of fs) if ((!f.wenn || f.wenn(d)) && +d[f.k] > d.items.length) d[f.k] = d.items.length;
  } };
}

/* ---------- Figuren-Editor in der Seitenleiste (eigene Figuren zeichnen) ----------
   Speichert in d[key] = [{ p: [[x, y] …], zu }] und d[key + "Idx"]. o = { w, h, offen (Linien dürfen offen bleiben), achsen: { rechts, unten }, wort: "Figur" | "Linie" } */
const figEd = (() => {
  const liste = (d, key) => { if (!Array.isArray(d[key]) || !d[key].length) d[key] = [{ p: [], zu: false }]; d[key + "Idx"] = Math.max(0, Math.min(d[key].length - 1, +d[key + "Idx"] || 0)); return d[key]; };
  function pruefe(p, zu, offen) {
    if (offen) return !p || p.length < 2 ? "Setze mindestens zwei Punkte." : "";
    if (!p || p.length < 3) return "Setze mindestens drei Eckpunkte.";
    if (!zu) return "Klicke zum Schließen wieder auf den ersten Punkt.";
    const n = p.length, o = (a, b, c2) => Math.sign((b[0] - a[0]) * (c2[1] - a[1]) - (b[1] - a[1]) * (c2[0] - a[0]));
    const kreuz = (a, b, c2, d2) => o(a, b, c2) * o(a, b, d2) < 0 && o(c2, d2, a) * o(c2, d2, b) < 0;
    for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (kreuz(p[i], p[(i + 1) % n], p[j], p[(j + 1) % n])) return "Zwei Seiten kreuzen sich."; }
    let a = 0; for (let i = 0; i < n; i++) { const q = p[i], r = p[(i + 1) % n]; a += q[0] * r[1] - r[0] * q[1]; }
    return Math.abs(a) < .5 ? "Die Figur hat keine Fläche." : "";
  }
  const fertig = (d, key, offen) => liste(d, key).filter(e => !pruefe(e.p, e.zu, offen));
  function html(d, key, o) {
    const alle = liste(d, key), ix = d[key + "Idx"], akt = alle[ix], p = akt.p || [], zu = !!akt.zu, wort = o.wort || "Figur";
    // groß genug zum bequemen Anklicken, aber nicht höher als nötig (Bearbeiten-Bereich ist schmal)
    const cs = Math.max(12, Math.min(48, Math.floor(236 / Math.max(o.w, 1)), Math.floor(340 / Math.max(o.h, 1)))), W = o.w * cs, H = o.h * cs, fehler = pruefe(p, zu, o.offen);
    const reiter = alle.map((e, i) => `<button class="knopf ab-fig-reiter${i === ix ? " an" : ""}${pruefe(e.p, e.zu, o.offen) ? " offen" : ""}" data-a="figEgWahl" data-key="${key}" data-i="${i}">${wort} ${i + 1}</button>`).join("");
    const pfad = p.length ? `<path d="M${p.map(q => `${q[0] * cs} ${q[1] * cs}`).join("L")}${zu ? "z" : ""}" fill="${zu && !fehler && !o.offen ? "rgba(45,108,223,.08)" : "none"}" stroke="#1d2733" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` : "";
    const andere = alle.map((e, i) => i === ix || !(e.p || []).length ? "" : `<path d="M${e.p.map(q => `${q[0] * cs} ${q[1] * cs}`).join("L")}${e.zu ? "z" : ""}" fill="none" stroke="#9fb0c3" stroke-width="1.6" stroke-linejoin="round"/>`).join("");
    let gitter = ""; for (let x = 0; x <= o.w; x++) gitter += `<line x1="${x * cs}" y1="0" x2="${x * cs}" y2="${H}"/>`; for (let y = 0; y <= o.h; y++) gitter += `<line x1="0" y1="${y * cs}" x2="${W}" y2="${y * cs}"/>`;
    const ach = (o.achsen?.rechts ? `<line x1="${W}" y1="-6" x2="${W}" y2="${H + 6}"/>` : "") + (o.achsen?.links ? `<line x1="0" y1="-6" x2="0" y2="${H + 6}"/>` : "")
      + (o.achsen?.unten ? `<line x1="-6" y1="${H}" x2="${W + 6}" y2="${H}"/>` : "") + (o.achsen?.oben ? `<line x1="-6" y1="0" x2="${W + 6}" y2="0"/>` : "");
    if (o.brett) gitter = "";
    let pk = ""; for (let y = 0; y <= o.h; y++) for (let x = 0; x <= o.w; x++) { const i = p.findIndex(q => q[0] === x && q[1] === y); pk += `<button class="ab-fig-pkt${i === 0 ? " start" : i > 0 ? " an" : ""}" data-a="figEgPunkt" data-key="${key}" data-offen="${o.offen ? 1 : ""}" data-x="${x}" data-y="${y}" style="left:${x * cs}px;top:${y * cs}px"></button>`; }
    const ok = !fehler;
    return `<div class="ab-fig-knoepfe ab-fig-reihe">${reiter}<button class="knopf" data-a="figEgPlus" data-key="${key}">+ ${wort}</button></div>
      <div class="ab-fig-ed${o.brett ? " brett" : ""}" style="width:${W}px;height:${H}px"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g stroke="#c8d3e0" stroke-width="1">${gitter}</g><g stroke="#2d6cdf" stroke-width="2.4">${ach}</g>${andere}${pfad}</svg>${pk}</div>
      <div class="ab-fig-status ${ok ? "ok" : ""}">${ok ? `${wort} ${ix + 1} passt.` : x(fehler)}</div>
      <div class="ab-fig-knoepfe"><button class="knopf" data-a="figEgZurueck" data-key="${key}" ${p.length ? "" : "disabled"}>Letzten Punkt weg</button><button class="knopf" data-a="figEgNeu" data-key="${key}" ${p.length ? "" : "disabled"}>Neu zeichnen</button>${alle.length > 1 ? `<button class="knopf" data-a="figEgWeg" data-key="${key}">${wort} ${ix + 1} löschen</button>` : ""}</div>`;
  }
  const aktion = {
    figEgPunkt(d, ds) {
      const key = ds.key, e = liste(d, key)[d[key + "Idx"]], x0 = +ds.x, y0 = +ds.y, p = e.p = [...(e.p || [])], offen = !!ds.offen;
      if (e.zu) { e.p = [[x0, y0]]; e.zu = false; return; }
      if (p.length >= (offen ? 2 : 3) && p[0][0] === x0 && p[0][1] === y0) { e.zu = true; return; }
      if (!offen && p.some(q => q[0] === x0 && q[1] === y0)) return;
      const l = p[p.length - 1]; if (l && l[0] === x0 && l[1] === y0) return;
      p.push([x0, y0]);
    },
    figEgZurueck(d, ds) { const key = ds.key, e = liste(d, key)[d[key + "Idx"]]; if (e.zu) e.zu = false; else e.p = (e.p || []).slice(0, -1); },
    figEgNeu(d, ds) { const key = ds.key, e = liste(d, key)[d[key + "Idx"]]; e.p = []; e.zu = false; },
    figEgWahl(d, ds) { const key = ds.key; liste(d, key); d[key + "Idx"] = Math.max(0, Math.min(d[key].length - 1, +ds.i || 0)); },
    figEgPlus(d, ds) { const key = ds.key, a = liste(d, key); a.push({ p: [], zu: false }); d[key + "Idx"] = a.length - 1; },
    figEgWeg(d, ds) { const key = ds.key, a = liste(d, key); if (a.length > 1) { a.splice(d[key + "Idx"], 1); d[key + "Idx"] = Math.max(0, d[key + "Idx"] - 1); } },
  };
  return { html, aktion, fertig, pruefe, liste };
})();
/* Zufall: nie dieselbe Aufgabe direkt neben (oder kurz nach) derselben – sonst neu würfeln, beste Variante behalten */
const doppelNah = d => {
  if (!Array.isArray(d.items) || d.items.length < 2 || d.eigenAn) return 0;
  const k = d.items.map(q => { try { return JSON.stringify(q); } catch { return Math.random(); } });
  let n = 0; for (let i = 0; i < k.length; i++) for (let j = i + 1; j < Math.min(k.length, i + 5); j++) if (k[i] === k[j]) n++;
  return n;
};
function ohneDoppel(def) {
  const g = def.gen; if (!g) return def;
  return { ...def, gen: function (d) {
    g.call(this, d); let n = doppelNah(d); if (!n) return;
    let best = JSON.stringify(d), bn = n;
    for (let t = 0; t < 25 && bn; t++) { g.call(this, d); n = doppelNah(d); if (n < bn) { bn = n; best = JSON.stringify(d); } }
    if (doppelNah(d) > bn) { const b = JSON.parse(best); for (const k of Object.keys(d)) delete d[k]; Object.assign(d, b); }
  } };
}
/* Aufgabenformat je Aufgabe (d.iv = { Nummer: { Feld: [Wert, Bausteinwert beim Festlegen] } }): nach jedem Erzeugen
   bekommen diese Aufgaben ihr eigenes Format wieder (frisch erzeugt mit dem eigenen Wert). Wurde das Feld inzwischen
   für den ganzen Baustein umgestellt, gilt das wieder für alle. Bei Mustern (Entdecken …) und eigenen Inhalten nie. */
const teilWert = (d, i, k) => { const w = d?.iv?.[i]?.[k]; return Array.isArray(w) && d[k] === w[1] ? w[0] : d?.[k]; };
/* nurBild: Felder, die nur beim Zeichnen wirken (def.teil) – für sie wird nichts neu erzeugt */
function teilAnwenden(g, d, nurBild = new Set()) {
  if (!d?.iv) return;
  if (!Array.isArray(d.items) || (d.aufbau && d.aufbau !== "zufall") || d.eigen || d.eigenAn) { delete d.iv; return; }
  const gruppen = new Map();
  for (const [i, ov] of Object.entries(d.iv)) {
    if (!(+i < d.items.length)) { delete d.iv[i]; continue; }
    for (const [k, w] of Object.entries(ov)) if (!Array.isArray(w) || d[k] !== w[1] || d[k] === w[0]) delete ov[k];
    if (!Object.keys(ov).length) { delete d.iv[i]; continue; }
    const gen = Object.entries(ov).filter(([k]) => !nurBild.has(k)); if (!gen.length) continue;
    const sig = JSON.stringify(gen.map(([k, w]) => [k, w[0]]).sort());
    (gruppen.get(sig) || gruppen.set(sig, []).get(sig)).push(+i);
  }
  if (!Object.keys(d.iv).length) { delete d.iv; return; }
  for (const [sig, is] of gruppen) {
    const c = JSON.parse(JSON.stringify(d)); delete c.iv; for (const [k, v] of JSON.parse(sig)) c[k] = v;
    try { g.call(this, c); } catch { continue; }
    is.forEach(i => { if (c.items?.[i] !== undefined) d.items[i] = c.items[i]; });
  }
}
function mitTeilen(def) {
  const g = def.gen; if (!g) return def;
  const nurBild = new Set(Object.keys(def.teil || {}));
  return { ...def, gen: function (d, ...r) { const res = g.call(this, d, ...r); teilAnwenden.call(this, g, d, nurBild); return res; } };
}
function baustein(typ, def) {
  if (def.eigen) def = mitEigenen(def, typ);
  if (def.selbst) def = mitSelbst(def);
  def = anzahlOffen(def);
  def = ohneDoppel(def);
  def = mitTeilen(def);
  // Bausteine mit Aufgabenstellung (anw in den Startwerten) zeigen sie auch an – sonst fehlt sie auf dem Blatt
  if (def.anw === undefined && def.neu) { try { if (def.neu().anw !== undefined) def = { ...def, anw: "" }; } catch { } }
  /* Inhalte aus einem Buch (d.buch): fest wie im Buch, Erzeugen lässt sie stehen – erst Neu würfeln oder
     eine Einstellung, die neu erzeugt, gibt sie frei (AB.genFrei) */
  if (def.gen) { const g = def.gen; def = { ...def, gen(d, ...r) { if (d && d.buch) return; return g.call(this, d, ...r); } }; }
  B[typ] = { typ, ...def };
  anwSchutz(B[typ]);
}
/* ---------- Aufgabenstellung und Forscherfrage folgen dem Aufgabentyp ----------
   Wer den Aufgabentyp umschaltet (Geheimschrift: Selbstlaute vertauscht → Rückwärts, Nomen: Mehrzahl → Artikel …),
   bekommt die passende Aufgabenstellung – auch wenn sie aus einem Buch oder einem Thema stammt (Duden-Wortlaut).
   Selbst geschriebene Texte (d.anwEigen / d.frageEigen, gesetzt beim Bearbeiten) bleiben immer stehen, auch beim Neu-Erzeugen. */
const ANW_TEXTE = [["anw", "anwEigen"], ["frageText", "frageEigen"]];
function anwSchutz(def) {
  const huelle = f => f && function (d, ...r) {
    const halten = d && typeof d === "object" ? ANW_TEXTE.filter(([k, e]) => d[e] && String(d[k] ?? "").trim()).map(([k]) => [k, d[k]]) : [];
    try { return f.call(this, d, ...r); } finally { for (const [k, v] of halten) d[k] = v; }
  };
  // als Eigenschaft: auch gen-Funktionen, die später ersetzt werden (bausteine-deutsch7.js …), sind geschützt
  let h = huelle(def.gen);
  Object.defineProperty(def, "gen", { configurable: true, enumerable: true, get: () => h || undefined, set: f => { h = huelle(f); } });
}
/* Standard-Aufgabenstellung und -Forscherfrage für den jetzigen Zustand: an einer Kopie neu erzeugt (ohne Buch-Inhalt) */
function anwStandard(b) {
  const def = B[b?.typ]; if (!def?.gen) return null;
  let n0 = {}; try { n0 = def.neu?.() || {}; } catch { }
  const k = JSON.parse(JSON.stringify(b)); delete k.buch;
  for (const [x, e] of ANW_TEXTE) { delete k[e]; const st = n0[x] ?? (x === "anw" ? def.anw : undefined); if (st === undefined) delete k[x]; else k[x] = st; }
  try { def.gen(k); } catch { return null; }
  return Object.fromEntries(ANW_TEXTE.map(([x]) => [x, k[x]]));
}
/* nach dem Umschalten einer Einstellung: vor = Kopie des Bausteins davor */
const anwAbgleich = (b, vor) => {
  if (!vor || !B[b?.typ]?.gen) return false;
  const sV = anwStandard(vor), sN = anwStandard(b); if (!sV || !sN) return false;
  let geaendert = false;
  for (const [k, e] of ANW_TEXTE) {
    if (sN[k] === undefined || sV[k] === sN[k]) continue;   // diese Einstellung ändert die Aufgabenstellung nicht
    if (b[e] && String(b[k] ?? "").trim()) continue;         // selbst geschrieben: bleibt
    // eigener Wortlaut einer Vorlage (Buch, Thema) wird gemerkt und kommt beim Zurückschalten wieder
    const alt = vor[k], merk = (b.anwVorlage ||= {}), m = (merk[k] ||= {});
    if (alt && alt !== sV[k] && sV[k] != null) m[sV[k]] = alt;
    b[k] = m[sN[k]] ?? sN[k];
    if (!Object.keys(m).length) delete merk[k];
    geaendert = true;
  }
  if (b.anwVorlage && !Object.keys(b.anwVorlage).length) delete b.anwVorlage;
  return geaendert;
};
/* Aufgabenstellung oder Forscherfrage von Hand bearbeitet: ab jetzt fest (leer = wieder automatisch) */
const anwEigenMerken = (b, k, v) => { const e = ANW_TEXTE.find(([x]) => x === k)?.[1]; if (!e || !b) return; if (String(v ?? "").trim()) b[e] = true; else delete b[e]; };
/* „Auswahl beim Mischen behalten“ hat ein eigenes Feld (wahlFest). Früher teilte es sich „fest“ mit dem Sperren:
   Wer Einträge auswählte, konnte den Baustein danach nicht mehr löschen. Ohne wahlFest gilt weiter „fest“ (alte Blätter). */
const behalten = d => !!(d.wahlFest ?? d.fest);
/* Eigene Einträge: Jeder Baustein kann mit def.eigen die Option „Eigene Einträge“ bekommen.
   eigen: { felder: [{ k, l, z, modi?, beispiel, platzhalter? }], apply(d) → Liste nicht erkannter Zeilen, hinweis?, ohne?: ["n"], mischt?: bool, modusK?: "modus" }
   Die Eingabefelder erscheinen direkt unter der Aufgabe; Zufalls-Einstellungen (Anzahl …) verschwinden, solange eigene Einträge an sind. */
const zeilenVon = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);
/* Schalter für eigene Einträge: überall „Eigene …“ (was man einträgt), direkt unter der Aufgabe */
const EIGEN_TITEL = { zeitformen: "Eigene Verben und Sätze", rede: "Eigene Sätze", wortfeld: "Eigenes Wortfeld", reime: "Eigene Reime", lesemal: "Eigene Sätze", sachtext: "Eigener Text",
  strategien: "Eigene Wörter", woerterbuch: "Eigene Wörter", nomen: "Eigene Nomen", steigern: "Eigene Adjektive", konjugieren: "Eigene Verben", satzzeichen: "Eigene Sätze",
  zahlenstrahl: "Eigene Zahlen", hundertertafel: "Eigene Zahlen", stellenwert: "Eigene Zahlen", wuerfelmaterial: "Eigene Zahlen", uhr: "Eigene Uhrzeiten", geld: "Eigene Beträge", rechenschlange: "Eigene Rechenschlangen",
  einmaleins: "Eigene Aufgaben", zerlegen: "Eigene Zerlegungen", vergleichen: "Eigene Zahlen", ueberschlag: "Eigene Aufgaben", roemisch: "Eigene Zahlen" };
function mitEigenen(def, typ) {
  const E = { ...def.eigen, titel: def.eigen.titel || EIGEN_TITEL[typ] || "Eigene Einträge", modi: def.eigen.modi || (def.eigen.felder.every(fd => fd.modi) ? def.eigen.felder.flatMap(fd => fd.modi) : undefined) }, modusK = E.modusK || "modus", std = def.neu ? def.neu()[modusK] : undefined, ohne = new Set(E.ohne || ["n"]);
  const modus = d => d[modusK] || std, an = d => !!d.eigenAn && (!E.modi || E.modi.includes(modus(d))), aktiv = (fd, d) => !fd.modi || fd.modi.includes(modus(d));
  const verb = f => (ohne.has(f.k) || (f.t === "wuerfel" && !E.mischt)) ? { ...f, wenn: d => !an(d) && (!f.wenn || f.wenn(d)) } : f;
  const neuF = [{ t: "an", k: "eigenAn", l: E.titel, gen: true, wenn: E.modi ? d => E.modi.includes(modus(d)) : undefined },
    ...E.felder.map(fd => ({ t: "lang", k: fd.k, l: fd.l === E.titel ? "" : fd.l, zeilen: fd.z || 6, gen: true, platzhalter: fd.platzhalter, wenn: d => an(d) && aktiv(fd, d) })),
    ...(E.extra || []).map(f => ({ ...f, wenn: d => an(d) && (!f.wenn || f.wenn(d)) })),
    { t: "info", live: true, wenn: an, html: d => { const h = typeof E.hinweis === "function" ? E.hinweis(d) : E.hinweis || "", fehl = d.eigenFehl || [], warn = d.eigenWarn || [];
      if (!h && !fehl.length && !warn.length) return "";
      return `<small>${x(h)}${fehl.length ? `<br><b>Nicht erkannt:</b> ${fehl.slice(0, 4).map(z => x(z)).join(" · ")}${fehl.length > 4 ? " …" : ""}` : ""}${warn.map(w => `<br><b class="ab-achtung">Achtung:</b> ${x(w)}`).join("")}</small>`; } }];
  const f = def.f.map(verb), i = f.findIndex(q => q.k === modusK);
  f.splice(i < 0 ? 0 : i + 1, 0, ...neuF);
  const gen0 = def.gen;
  return { ...def, f, gen(d) {
    if (gen0) gen0.call(this, d);
    if (!an(d)) return;
    for (const fd of E.felder) if (aktiv(fd, d) && d[fd.k] === undefined) d[fd.k] = typeof fd.beispiel === "function" ? fd.beispiel(d) : fd.beispiel;
    d.eigenWarn = []; d.eigenFehl = E.apply(d) || [];
  } };
}

/* Ränder/Spalten-Hilfe: n Elemente gleichmäßig in Zeilen verteilen */
/* Teilaufgaben a), b), c) …: Platz links neben jedem Element (Schalter „teile“ am Baustein) */
const TEIL_W = 6.5, teilName = i => { let s = "", n = i; do { s = String.fromCharCode(97 + n % 26) + s; n = Math.floor(n / 26) - 1; } while (n >= 0); return s + ")"; };
/* Platz links an jedem Teil: Buchstabe a), b) … und/oder ein Symbol */
const SYM_W = 5.8;
const teilSymAn = b => !!(b?.teilSym && Object.values(b.teilSym).some(Boolean));
const teilBreite = (b, n) => n < 2 || !b ? 0 : (b.teile ? TEIL_W : 0) + (teilSymAn(b) ? SYM_W + (b.teile ? .4 : 1.4) : 0);
function raster(n, w, zelleW, abstand = 6) {
  const LW = TX ? teilBreite(TX.b, n) : 0;
  if (LW) {
    // gleiche Spaltenzahl wie ohne Buchstaben, solange der Inhalt daneben noch fast so breit bleibt
    const r1 = raster0(n, w, zelleW, abstand), r = r1.zw - LW >= zelleW * .85 ? r1 : raster0(n, w, zelleW + LW, abstand);
    if (TX.rst) TX.rst.lw = LW;
    return { ...r, lw: LW, zw: r.zw - LW, pos: i => { const p = r.pos(i); return { ...p, x: p.x + LW }; } };
  }
  return raster0(n, w, zelleW, abstand);
}
function raster0(n, w, zelleW, abstand = 6) {
  /* Erst rücken die Elemente enger zusammen (bis ein Mindestabstand), erst dann kommt eine Spalte weniger */
  const mind = Math.max(2, abstand * .6);
  const spMax = Math.max(1, Math.min(Math.max(1, n), Math.floor((w + mind) / (zelleW + mind))));
  /* Sauberer Umbruch: gleich viele Zeilen wie bisher, aber die Spalten gleichmäßig verteilen
     (6 bei 4 Spalten → 3 + 3 statt 4 + 2, 9 → 3 × 3 statt 4 + 4 + 1); nie mehr Zeilen als vorher */
  const sp = gleichVerteilt(n, spMax);
  const ae = sp > 1 ? Math.max(0, Math.min(abstand, (w - sp * zelleW) / (sp - 1))) : abstand;
  const zw = sp > 1 ? (w - (sp - 1) * ae) / sp : w;
  if (TX && !TX.rst && Array.isArray(TX.b?.items) && n === TX.b.items.length) TX.rst = { n, sp, zw, abstand, ax: ae, zeilen: Math.ceil(n / sp) };
  return { sp, zw, zeilen: Math.ceil(n / sp), pos: i => ({ x: (i % sp) * (zw + ae) + restVersatz(n, sp, i, zw + ae), z: Math.floor(i / sp) }) };
}
/* Zeilenabstand von Figuren-Rastern: steht der Baustein neben einem höheren Nachbarn (c.hoehe), verteilen sich die Zeilen
   über dessen Höhe – höchstens bis zum dreifachen Abstand, damit nichts auseinanderfällt */
function zeilenAbstand(c, d, zeilen, h, gap) {
  if (!(c.hoehe > 0) || zeilen < 2 || d.frage) return gap;
  return Math.max(gap, Math.min(gap * 3, (c.hoehe - zeilen * h) / (zeilen - 1)));
}
/* Zusätzlicher Abstand je Lücke, damit ein Listen-Baustein neben einem höheren Nachbarn mit ihm zusammen endet:
   einmal ohne Dehnen messen (Texte dabei nicht anmelden), Rest auf die Lücken verteilen, höchstens max mm je Lücke */
function dehnExtra(def, d, c, luecken, max) {
  if (!(c.hoehe > 0) || luecken < 1 || d.frage) return 0;
  const h0 = txPause(() => def.render(d, { ...c, hoehe: 0 }).h);
  return Math.max(0, Math.min(max, (c.hoehe - h0) / luecken));
}
/* höchstens max je Zeile, aber gleichmäßig verteilt (5 bei max 4 → 3 je Zeile), ohne zusätzliche Zeile */
const gleichVerteilt = (n, max) => Math.max(1, Math.ceil(n / Math.ceil(n / Math.max(1, max)))) || 1;
/* Unvollständige letzte Zeile mittig setzen (5 bei 3 Spalten → die unteren 2 stehen in der Mitte) */
function restVersatz(n, sp, i, schritt) {
  const z = Math.floor(i / sp), rest = n - z * sp;
  return z > 0 && rest < sp ? (sp - rest) * schritt / 2 : 0;
}
/* unsichtbare Trefferflächen je Element (Pyramide, Haus, Quadrat …) für Rechtsklick → entfernen */
function elementFlaechen(r) {
  const R = TX?.rst; if (!R || !r || !(r.h > 0) || R.n < 2) return r?.teilLw ? teilBeschriften(r) : r;
  // oben: Merkkasten über der Aufgabe, die Elemente beginnen erst darunter
  const oben = r.oben || 0, h = r.h - oben, hz = r.br && r.br[0] - oben > 0 ? r.br[0] - oben : null, zeile = R.zeilen > 1 ? (hz != null ? hz + R.abstand : (h + R.abstand) / R.zeilen) : null;
  const ih = R.zeilen > 1 ? zeile - R.abstand : (hz != null ? Math.min(hz, h) : h);
  let sv = "";
  for (let i = 0; i < R.n; i++) { const st = R.zw + (R.ax ?? R.abstand), x0 = (i % R.sp) * st + restVersatz(R.n, R.sp, i, st), z = Math.floor(i / R.sp);
    sv += `<rect data-item="${i}" x="${r2(x0)}" y="${r2(oben + z * (zeile || 0))}" width="${r2(R.zw)}" height="${r2(ih)}" fill="#fff" fill-opacity="0"/>`; }
  return teilBeschriften({ ...r, svg: sv + r.svg, teilLw: R.lw || r.teilLw });
}
/* a), b), c) setzen: je Teil (data-item-Fläche) links in den freien Streifen, auf Höhe der ersten Textzeile des Teils
   und in deren Schriftgröße – so passt die Beschriftung zum Inhalt (Rechenausdruck, Zahl im Haus …) */
let teilSvg = null;
function teilBeschriften(r) {
  const lw = r.teilLw; if (!lw || !r.svg || typeof document === "undefined") return r;
  const art = TX?.b?.teileArt || r.teilStd || "teil";
  if (!teilSvg) { teilSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); teilSvg.setAttribute("width", "10"); teilSvg.setAttribute("height", "10"); teilSvg.style.cssText = "position:absolute;left:-9999px;top:0;overflow:visible"; document.body.appendChild(teilSvg); }
  teilSvg.innerHTML = window.LPPruefen ? LPPruefen.svg(r.svg) : r.svg;
  const o = teilSvg.getBoundingClientRect(), box = el => { const q = el.getBoundingClientRect(); return { x: q.left - o.left, y: q.top - o.top, w: q.width, h: q.height }; };
  // Teile: eigene Teil-Flächen (data-teil, z. B. Päckchen-Aufgaben) oder die Element-Flächen (data-item)
  const sel = teilSvg.querySelector("rect[data-teil]") ? "rect[data-teil]" : "rect[data-item]", flaechen = new Map();
  for (const el of teilSvg.querySelectorAll(sel)) flaechen.set(el.getAttribute(sel.includes("teil") ? "data-teil" : "data-item"), box(el));
  const inBild = el => el.parentElement?.closest("[data-svgbild]");   // eingesetzte SVG-Bilder zählen als ein Bild
  const texte = [...teilSvg.querySelectorAll("text")].filter(el => !inBild(el)).map(el => ({ ...box(el), fs: parseFloat(el.getAttribute("font-size")) || 0 })).filter(t => t.w > .3);
  const formen = [...teilSvg.querySelectorAll("text,line,path,rect:not([data-item]):not([data-teil]),circle,ellipse,polygon,polyline,image,svg[data-svgbild]")].filter(el => !inBild(el)).map(box).filter(b => b.w > .2 || b.h > .2);
  teilSvg.innerHTML = "";
  // Reihen und Spalten erkennen (gleiche Oberkante bzw. gleiche linke Kante)
  const liste = [...flaechen.entries()].filter(([k]) => +k >= 0).map(([k, f]) => ({ k: +k, ...f }));
  const gruppen = (schl) => { const g = []; for (const f of [...liste].sort((a, b) => schl(a) - schl(b))) { const h = g.find(x => Math.abs(schl(x[0]) - schl(f)) < 2); if (h) h.push(f); else g.push([f]); } return g; };
  const reihen = gruppen(f => f.y), spalten = gruppen(f => f.x);
  const marke = `<desc data-teile-r="${reihen.length}" data-teile-s="${spalten.length}"></desc>`;
  // welche Fläche bekommt welchen Buchstaben
  const ziele = art === "reihe" && reihen.length > 1 ? reihen.map((g, n) => [n, g.sort((a, b) => a.x - b.x)[0]])
    : art === "spalte" && spalten.length > 1 ? spalten.map((g, n) => [n, g.sort((a, b) => a.y - b.y)[0]])
    : liste.sort((a, b) => a.k - b.k).map(f => [f.k, f]);
  let sv = "", stoert = false, slots = "";
  const mitBuchst = !!TX?.b?.teile, syms = TX?.b?.teilSym || {};
  for (const [i, f] of ziele) {
    // Beschriftung oben links am Teil: steht oben eine Textzeile (Rechenausdruck), auf deren Grundlinie,
    // sonst (Pyramide, Haus, Feld …) mit der Oberkante bündig
    const imTeil = b => b.x + b.w / 2 >= f.x && b.x + b.w / 2 <= f.x + f.w && b.y + b.h / 2 >= f.y && b.y + b.h / 2 <= f.y + f.h;
    const inhalt = formen.filter(imTeil), oben = Math.min(...inhalt.map(b => b.y), f.y + f.h), links = Math.min(...inhalt.map(b => b.x), f.x + f.w);
    const drin = texte.filter(imTeil).filter(t => t.y <= oben + 1.6).sort((a, b) => a.y - b.y || a.x - b.x)[0];
    const fs = drin ? Math.min(14, Math.max(9.5, drin.fs / PT * .95)) : 11, tw = mitBuchst ? txtBreite(teilName(i), { fam: bs(), size: fs, b: true }) : 0;
    const sw = syms[i] || teilSymAn(TX?.b) ? SYM_W + (mitBuchst ? .4 : 0) : 0, ges = tw + (syms[i] ? sw : 0);
    // Beschriftung bleibt mit etwas Abstand links oben am Teil; die Oberkante nie über dem Teil (sonst ragt sie in die Aufgabenstellung)
    const base = drin ? drin.y + drin.h * .78 : oben + fs * PT * .82, x = Math.max(f.x, links - ges - 1.6);
    // Symbol steht vor dem Buchstaben: [Symbol] a)
    const sx = x, sy = base - fs * PT * .72 - (SYM_W - fs * PT * .72) / 2, bx = x + (syms[i] ? sw : 0);
    slots += `<desc data-tslot="${i}" data-x="${r2(sx)}" data-y="${r2(sy)}"></desc>`;
    if (!ges) continue;
    // passt die Beschriftung nicht sauber daneben, lieber gar keine (das Design darf nicht leiden)
    const lb = { x: x - .2, y: Math.min(base - fs * PT * .78, sy), w: ges + .4, h: Math.max(fs * PT * .95, syms[i] ? SYM_W : 0) };
    if (formen.some(b => b.x < lb.x + lb.w && b.x + b.w > lb.x && b.y < lb.y + lb.h && b.y + b.h > lb.y && !(b.w > f.w * .9 && b.h > f.h * .9))) { stoert = true; break; }
    if (mitBuchst) sv += txt(bx, base, teilName(i), { fam: bs(), size: fs, b: true, ohneTx: true });
    if (syms[i]) sv += symbol(syms[i], sx, sy, SYM_W);
  }
  return stoert ? { ...r, svg: r.svg + marke + `<desc data-teile-nein="1"></desc>` } : { ...r, svg: r.svg + sv + marke + slots };
}
/* Selbst eintragen: eigene Zahlen setzen, der Rest wird aus den Regeln ergänzt (Regel = Funktion, die aus bekannten Werten neue ableitet) */
function propagiere(regeln, eig) {
  const w = { ...eig }; let neu = true, n = 0, konflikt = null;
  while (neu && n++ < 60) {
    neu = false;
    for (const r of regeln) for (const [k, v] of r(w) || []) {
      if (!Number.isFinite(v) || !Number.isInteger(v) || v < 0) { konflikt ||= k; continue; }
      if (w[k] == null) { w[k] = v; neu = true; } else if (w[k] !== v) konflikt ||= k;
    }
  }
  return { werte: w, konflikt, voll: null };
}
/* zufällig ergänzen: freie Felder mit Zufallszahlen belegen, bis alle Regeln aufgehen */
function ergaenzeZufall(regeln, eig, freie, lo, hi, alle, pruefen) {
  for (let t = 0; t < 200; t++) {
    // nacheinander belegen und jedes Mal weiterrechnen: was schon aus den Einträgen folgt, wird nicht gewürfelt
    const extra = {}; let E = propagiere(regeln, { ...eig });
    for (const k of mischen(freie)) { if (E.konflikt) break; if (E.werte[k] == null) { extra[k] = zufall(lo, hi); E = propagiere(regeln, { ...eig, ...extra }); } }
    if (!E.konflikt && alle.every(k => E.werte[k] != null) && (!pruefen || pruefen(E.werte))) return extra;
  }
  return null;
}
/* ---------- Selbst eintragen (Zahlenmauer, Rechendreieck, Rechenquadrat, Zahlenhaus, Mal-Plus-Haus) ----------
   d.eigen = true: jedes Element hat eig = { Feld: Zahl } (sichtbar auf dem Blatt). „Fertig“ (Enter) ergänzt den Rest als Lösung.
   Ein Format gibt def.selbst = { wort, leer, passt, felder, loesen, pruefe, fertig, zKey?, aus? } an. */
/* lineares System: Gleichungen [Koeffizienten, Wert] → ganzzahlige Lösung ≥ min für alle Zellen.
   Freie Unbekannte werden zufällig belegt; grund: "widerspruch" | "unmoeglich" (eindeutig, aber nicht ganz/negativ) | "" */
function linLoesen(n, gl, lo, hi, ok, versuche = 800, pref = null) {
  const M = gl.map(([v, w]) => [...v, +w]), piv = []; let r = 0;
  for (let c = 0; c < n && r < M.length; c++) {
    let p = r; for (let i = r + 1; i < M.length; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    if (Math.abs(M[p][c]) < 1e-9) continue;
    [M[r], M[p]] = [M[p], M[r]]; const f = M[r][c]; M[r] = M[r].map(x => x / f);
    for (let i = 0; i < M.length; i++) if (i !== r && Math.abs(M[i][c]) > 1e-12) { const g = M[i][c]; M[i] = M[i].map((x, j) => x - g * M[r][j]); }
    piv.push(c); r++;
  }
  if (M.slice(r).some(z => Math.abs(z[n]) > 1e-6)) return { grund: "widerspruch" };
  const frei = [...Array(n).keys()].filter(c => !piv.includes(c));
  for (let t = 0; t < (frei.length ? versuche : 1); t++) {
    const l = t > versuche * .6 ? 0 : lo, h = t < versuche * .4 ? hi : Math.ceil(hi * (1 + t / 100));
    // erster Versuch mit den bisherigen Werten (Kopie mit Veränderung: nur ändern, was sich ändern muss)
    const u = Array(n).fill(0); frei.forEach(c => u[c] = t === 0 && pref ? pref[c] : zufall(l, Math.max(l, h)));
    piv.forEach((c, i) => { u[c] = M[i][n] - frei.reduce((a, f) => a + M[i][f] * u[f], 0); });
    if (u.every(v => Math.abs(v - Math.round(v)) < 1e-6)) { const w = u.map(Math.round); if (ok(w)) return { u: w, grund: "" }; }
  }
  return { grund: frei.length ? "" : "unmoeglich" };
}
const skalar = (v, u) => v.reduce((a, x, i) => a + x * u[i], 0);
/* Alle Lösungen zählen (für „mehrere Lösungen“): freie Unbekannte von 0 bis C durchgehen.
   viele = Grenze erreicht (Zahlen könnten beliebig groß werden) oder zu viele Fälle */
function linAlle(n, gl, ok, C, zellen = []) {
  const M = gl.map(([v, w]) => [...v, +w]), piv = []; let r = 0;
  for (let c = 0; c < n && r < M.length; c++) {
    let p = r; for (let i = r + 1; i < M.length; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    if (Math.abs(M[p][c]) < 1e-9) continue;
    [M[r], M[p]] = [M[p], M[r]]; const f = M[r][c]; M[r] = M[r].map(x => x / f);
    for (let i = 0; i < M.length; i++) if (i !== r && Math.abs(M[i][c]) > 1e-12) { const g = M[i][c]; M[i] = M[i].map((x, j) => x - g * M[r][j]); }
    piv.push(c); r++;
  }
  if (M.slice(r).some(z => Math.abs(z[n]) > 1e-6)) return { anzahl: 0, los: [], viele: false };
  const frei = [...Array(n).keys()].filter(c => !piv.includes(c)), u = Array(n).fill(0);
  // unendlich viele: eine freie Richtung, in der keine Zahl der Figur kleiner wird (alle bleiben ≥ 0, mindestens eine wächst)
  const unbegrenzt = zellen.length && frei.some(f => { const v = Array(n).fill(0); v[f] = 1; piv.forEach((c, i) => { v[c] = -M[i][f]; });
    const w = zellen.map(z => skalar(z, v)); return (w.every(x => x > -1e-9) && w.some(x => x > 1e-9)) || (w.every(x => x < 1e-9) && w.some(x => x < -1e-9)); });
  let schritte = 0, anzahl = 0, viele = false; const los = [];
  const blatt = () => {
    piv.forEach((c, i) => { u[c] = M[i][n] - frei.reduce((a, f) => a + M[i][f] * u[f], 0); });
    if (!u.every(v => Math.abs(v - Math.round(v)) < 1e-6)) return;
    const w = u.map(Math.round); if (!ok(w)) return;
    anzahl++; if (los.length < 10) los.push(w);
    if (frei.some(c => w[c] >= C)) viele = true;
  };
  const rek = i => { if (viele) return; if (i === frei.length) { if (++schritte > 400000 || anzahl > 9999) { viele = true; return; } blatt(); return; } for (let v = 0; v <= C && !viele; v++) { u[frei[i]] = v; rek(i + 1); } };
  rek(0);
  return { anzahl, los, viele: viele || (!!unbegrenzt && anzahl > 0), unendlich: !!unbegrenzt && anzahl > 0 };
}
/* Felder, die durch die eingetragenen Zahlen schon eindeutig feststehen (auch ohne „Rest ausfüllen“), z. B. 3 und 4 unten → 7 darüber */
function linFest(n, gl, zellen, min = 0) {
  const M = gl.map(([v, w]) => [...v, +w]), piv = []; let r = 0;
  for (let c = 0; c < n && r < M.length; c++) {
    let p = r; for (let i = r + 1; i < M.length; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    if (Math.abs(M[p][c]) < 1e-9) continue;
    [M[r], M[p]] = [M[p], M[r]]; const f = M[r][c]; M[r] = M[r].map(x => x / f);
    for (let i = 0; i < M.length; i++) if (i !== r && Math.abs(M[i][c]) > 1e-12) { const g = M[i][c]; M[i] = M[i].map((x, j) => x - g * M[r][j]); }
    piv.push(c); r++;
  }
  if (M.slice(r).some(z => Math.abs(z[n]) > 1e-6)) return {};
  const frei = [...Array(n).keys()].filter(c => !piv.includes(c)), u0 = Array(n).fill(0);
  piv.forEach((c, i) => { u0[c] = M[i][n]; });
  const V = frei.map(f => { const v = Array(n).fill(0); v[f] = 1; piv.forEach((c, i) => { v[c] = -M[i][f]; }); return v; });
  const out = {};
  for (const k in zellen) { const z = zellen[k]; if (V.some(v => Math.abs(skalar(z, v)) > 1e-9)) continue;
    const w = skalar(z, u0); if (Math.abs(w - Math.round(w)) < 1e-6 && Math.round(w) >= min) out[k] = Math.round(w); }
  return out;
}
/* dasselbe für Formate mit Regeln (Mal-Plus-Haus, Maltabelle): freie Felder nacheinander belegen und weiterrechnen */
function propAlle(regeln, eig, freie, lo, C, alleK, pruefen) {
  let schritte = 0, anzahl = 0, viele = false, unendlich = false; const los = [];
  const rek = extra => {
    if (viele) return;
    const E = propagiere(regeln, { ...eig, ...extra }); if (E.konflikt) return;
    const offen = freie.find(k => E.werte[k] == null);
    if (offen == null) {
      if (++schritte > 200000 || anzahl > 9999) { viele = true; return; }
      if (alleK.every(k => E.werte[k] != null) && (!pruefen || pruefen(E.werte))) { anzahl++; if (los.length < 10) los.push({ ...extra }); if (Object.values(extra).some(v => v >= C)) { viele = true; unendlich = true; } }
      return;
    }
    for (let v = lo; v <= C && !viele; v++) rek({ ...extra, [offen]: v });
  };
  rek({});
  return { anzahl, los, viele, unendlich };
}

/* Formate, deren Felder lineare Ausdrücke in wenigen Unbekannten sind (Mauer, Dreieck, Quadrat, Zahlenhaus) */
function linSelbst(o) {
  const min = o.min ?? 0;
  const sys = (d, eig) => { const Z = o.zellen(d); return [...(o.regeln?.(d) || []), ...Object.entries(eig).filter(([k, v]) => Z[k] && v != null).map(([k, v]) => [Z[k], v])]; };
  const gut = d => { const Z = Object.values(o.zellen(d)); return u => Z.every(v => skalar(v, u) >= min) && (!o.ok || o.ok(d, u)); };
  return {
    wort: o.wort, aus: o.aus, zKey: o.zKey, min, anw: o.anw, offen: it => { delete it.los; },
    leer: d => ({ eig: {}, sig: o.sig(d), ...(o.extra?.(d) || {}) }),
    passt: (d, it) => it.sig === o.sig(d),
    felder: d => o.felder ? o.felder(d) : Object.keys(o.zellen(d)),
    fertig: (d, it) => !!it.los,
    loesen(d, it, opt = {}) { const e = { ...(it.vl || {}), ...it.eig }, r = linLoesen(o.vars(d), sys(d, e), o.lo ?? 1, o.hi(d, e), gut(d), 800, opt.pref && it.los?.length === o.vars(d) ? it.los : null); if (r.u) { it.los = r.u; return true; } delete it.los; return false; },
    pruefe(d, it, eig) { const r = linLoesen(o.vars(d), sys(d, eig), o.lo ?? 1, o.hi(d, eig), gut(d), 120); return r.grund; },
    werte(d, it) { const Z = o.zellen(d), w = {}; let F = null;
      if (!it.los) { const e = { ...(it.vl || {}), ...it.eig }; if (Object.keys(e).length) try { F = linFest(o.vars(d), sys(d, e), Z, min); } catch { F = null; } }
      for (const k in Z) w[k] = it.los ? skalar(Z[k], it.los) : it.eig[k] ?? it.vl?.[k] ?? F?.[k] ?? null; return w; },
    alle(d, it) { const e = { ...(it.vl || {}), ...it.eig }, gr = Math.max(0, ...Object.values(e).map(Number)); return linAlle(o.vars(d), sys(d, e), gut(d), Math.min(300, Math.max(20, 2 * gr)), Object.values(o.zellen(d))); },
    setze(it, w) { it.los = w; },
  };
}
const SELBST_GRUND = { widerspruch: "Passt nicht zu den anderen Zahlen", unmoeglich: "Damit geht es nicht mit ganzen Zahlen ab 0 auf" };
function mitSelbst(def) {
  const S = def.selbst, g = def.gen, ze = def.zahlEdit, zs = def.zahlSperre;
  const zKey = S.zKey || (z => String(z[1]));
  return { ...def, selbst: { ...S, zKey },
    gen(d, ...r) {
      if (!d?.eigen) return g.call(this, d, ...r);
      const n = S.einzeln ? 1 : Math.max(1, d.n || 1), alt = Array.isArray(d.items) ? d.items : [];
      d.items = Array.from({ length: n }, (_, i) => { const it = alt[i]; return it?.eig && S.passt(d, it) ? it : S.leer(d); });
      // fertige Elemente bekommen bei „Neu würfeln“ und anderen Einstellungen einen neuen zufälligen Rest
      d.items.forEach(it => { if (S.fertig(d, it) && !it.fest) S.loesen(d, it); });
    },
    zahlSperre: d => d.eigen ? false : zs ? zs(d) : !ze,
    /* o.verdeckt: Zahl steht nur in der Lösung (Lückenaufgabe mit fester Lösung) */
    zahlEdit(d, z, v, o = {}) {
      const it = d.items?.[z[0]];
      if (!(d.eigen && it?.eig)) return ze ? ze.call(this, d, z, v) : false;
      const k = zKey(z), neu = { ...it.eig }, vl = { ...(it.vl || {}) };
      delete neu[k]; delete vl[k];
      if (v != null) { if (!Number.isInteger(v)) return "Bitte eine ganze Zahl eintragen"; if (v < (S.min ?? 0)) return S.min ? `Nur Zahlen ab ${S.min}` : "Keine negativen Zahlen"; (o.verdeckt ? vl : neu)[k] = v; }
      const f = S.pruefe(d, it, { ...vl, ...neu }); if (f) return SELBST_GRUND[f] || f;
      const war = S.fertig(d, it); it.eig = neu; if (Object.keys(vl).length) it.vl = vl; else delete it.vl; delete it.fest;
      if (war && !S.loesen(d, it)) S.offen?.(it);
      return true;
    } };
}
/* sichere Berechnung einfacher Rechenausdrücke (für eigene Päckchen) */
function rechne(a) {
  const s = String(a).replace(/\s/g, "").replace(/[·×x*]/g, "*").replace(/[:÷]/g, "/").replace(/[−–]/g, "-").replace(/(\d)\.(\d{3})/g, "$1$2").replace(/,/g, ".");
  if (!/^[\d+\-*/().]+$/.test(s)) return null;
  try { const v = Function(`"use strict";return (${s})`)(); if (!isFinite(v)) return null; return Math.round(v * 1000) / 1000; } catch { return null; }
}
const zahl = n => typeof n === "number" ? n.toLocaleString("de-DE") : n;

return { svgFoto: n => svgbFotos[n - 1], linLoesen, linSelbst, linAlle, propAlle, skalar, figEd, ECHT, bs, mitBs, teilName, TEIL_W, SYM_W, teilBreite, teilSymAn, binde, zerhackt, txPause, kreuzTabelle, buchstabenTabelle, propagiere, ergaenzeZufall, elementFlaechen, txStart, txEnde, txMeta, txN, loeseAufgabe, leseAufgabe, setzeLesehilfe, mitLesehilfe, PT, FAM, FAM_NAME, WORD_FONT, METRIK, FARBE, x, r2, uid, zufall, mischen, wahl, mess, schriftenLaden, artDaten, parse, ohneAuszeichnung, ausHtml, ausLaeufen, schuetze, satz, textEl, txt, txtBreite, umbrechen, kopfZeilen, kopfHoehe, kopfZelle, stern, sonder,
  behalten, anwAbgleich, anwEigenMerken, ANW_TEXTE, S, LINEATUR, lineatur, lineaturGroesse, hausAn, HAUS_MIN, setzeLinEigen, linStd, SYM, symbol, smiley, B, KAT, baustein, teilWert, raster, zeilenAbstand, dehnExtra, restVersatz, gleichVerteilt, rechne, zahl, zeilenVon };
})();
