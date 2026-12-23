/* Arbeitsblatt – Aufgabenstellungen in anderen Sprachen
   Blatt-Einstellung s.sprache (Sprachcode) und s.spracheArt ("zusatz": Deutsch mit Übersetzung klein darunter, "nur": nur Übersetzung).
   Übersetzt werden die festen Aufgabenstellungen Satz für Satz (sprachen-1.js, sprachen-2.js); selbst geschriebene Texte bleiben deutsch. */
(() => {
"use strict";
const { PT, r2, FARBE } = AB;
/* Code, deutscher Name, Eigenname, Schrift, rechts nach links */
const SPRACHEN = [
  ["en", "Englisch", "English", "Noto", false], ["uk", "Ukrainisch", "Українська", "Noto", false], ["ar", "Arabisch", "العربية", "NotoAr", true],
  ["tr", "Türkisch", "Türkçe", "Noto", false], ["ru", "Russisch", "Русский", "Noto", false], ["fa", "Persisch (Dari/Farsi)", "فارسی / دری", "NotoAr", true],
  ["ps", "Paschto", "پښتو", "NotoAr", true], ["ckb", "Kurdisch (Sorani)", "کوردی", "NotoAr", true], ["kmr", "Kurdisch (Kurmandschi)", "Kurmancî", "Noto", false],
  ["ur", "Urdu", "اردو", "NotoAr", true], ["pl", "Polnisch", "Polski", "Noto", false], ["ro", "Rumänisch", "Română", "Noto", false],
];
/* Spaltenreihenfolge der Übersetzungsdaten: sprachen-1/2.js (8 Sprachen), sprachen-neu.js (alle 12) */
const ALT = ["en", "uk", "ar", "tr", "ru", "fa", "pl", "ro"], NEU = ["en", "uk", "ar", "tr", "ru", "fa", "pl", "ro", "ps", "ckb", "kmr", "ur"];
const SP = Object.fromEntries(SPRACHEN.map(([c, n, e, f, rtl]) => [c, { c, n, e, f, rtl }]));
AB.SPRACHEN = SPRACHEN; AB.SP = SP;

/* kleine Flaggen (für Arabisch und Persisch, die in vielen Ländern gesprochen werden, ein Schriftzeichen statt einer Flagge) */
const FLAGGE = {
  en: `<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.4"/>`,
  uk: `<rect width="30" height="20" fill="#ffd700"/><rect width="30" height="10" fill="#0057b7"/>`,
  tr: `<rect width="30" height="20" fill="#e30a17"/><circle cx="11.5" cy="10" r="5" fill="#fff"/><circle cx="12.8" cy="10" r="4" fill="#e30a17"/><path d="M17.2 10l3.6-1.2-2.2 3.1V8.1l2.2 3.1z" fill="#fff"/>`,
  ru: `<rect width="30" height="20" fill="#d52b1e"/><rect width="30" height="13.34" fill="#0039a6"/><rect width="30" height="6.67" fill="#fff"/>`,
  pl: `<rect width="30" height="20" fill="#dc143c"/><rect width="30" height="10" fill="#fff"/>`,
  ro: `<rect width="30" height="20" fill="#ce1126"/><rect width="20" height="20" fill="#fcd116"/><rect width="10" height="20" fill="#002b7f"/>`,
  ar: `<rect width="30" height="20" rx="2" fill="#2f7d5b"/><text x="15" y="15" font-size="13" text-anchor="middle" fill="#fff" font-family="NotoAr,sans-serif">ع</text>`,
  fa: `<rect width="30" height="20" rx="2" fill="#7a5aa8"/><text x="15" y="15" font-size="13" text-anchor="middle" fill="#fff" font-family="NotoAr,sans-serif">ف</text>`,
  ps: `<rect width="30" height="20" rx="2" fill="#a8613a"/><text x="15" y="15" font-size="13" text-anchor="middle" fill="#fff" font-family="NotoAr,sans-serif">پ</text>`,
  ckb: `<rect width="30" height="20" rx="2" fill="#c0392b"/><text x="15" y="15" font-size="13" text-anchor="middle" fill="#fff" font-family="NotoAr,sans-serif">ک</text>`,
  kmr: `<rect width="30" height="20" rx="2" fill="#d4a017"/><text x="15" y="14.5" font-size="11" text-anchor="middle" fill="#fff" font-family="Noto,sans-serif" font-weight="700">Ku</text>`,
  ur: `<rect width="30" height="20" rx="2" fill="#2e6e9e"/><text x="15" y="15" font-size="13" text-anchor="middle" fill="#fff" font-family="NotoAr,sans-serif">ا</text>`,
  de: `<rect width="30" height="20" fill="#ffce00"/><rect width="30" height="13.34" fill="#dd0000"/><rect width="30" height="6.67" fill="#000"/>`,
};
/* Rand als feine Linie innen (statt Schatten außen) – sauber an den abgerundeten Ecken */
AB.flagge = c => `<svg class="ab-flagge" viewBox="0 0 30 20" aria-hidden="true">${FLAGGE[c] || FLAGGE.de}<rect class="ab-fl-rand" x=".5" y=".5" width="29" height="19" rx="2.5"/></svg>`;

/* Wörterbuch: Deutsch → {Sprachcode: Übersetzung}
   - sprachen-1/2.js: „Deutsch|en|uk|ar|tr|ru|fa|pl|ro“
   - sprachen-ps/ckb/kmr/ur.js: je Sprache eine Zeile pro Satz in der Reihenfolge von sprachen-1/2.js
   - sprachen-neu.js: „Deutsch|“ + alle zwölf Sprachen (für alles, was neu dazukommt) */
/* Die Übersetzungsdaten (sprachen-*.js, zusammen 1,3 MB) werden erst geladen, wenn ein Blatt eine andere Sprache hat.
   AB.sprachenBereit(doc) vor dem Zeichnen abwarten; wird trotzdem früher übersetzt, startet AB.uebersetze das Laden selbst,
   verwirft die ungeübersetzt gezeichneten Zwischenergebnisse und zeichnet den Editor neu. */
const DATEN = ["sprachen-1", "sprachen-2", "sprachen-ps", "sprachen-ckb", "sprachen-kmr", "sprachen-ur", "sprachen-neu", "sprachen-neu2", "sprachen-neu3", "sprachen-neu-bwgs", "sprachen-neu-duden", "sprachen-neu-dre", "sprachen-neu-gestalten", "sprachen-neu-wald", "sprachen-neu-wissen", "sprachen-neu-euro"];
let datenP = null, datenDa = false;
AB.sprachDatenLaden = (neuZeichnen) => {
  datenP ||= (window.skripteLaden || (() => Promise.reject(new Error("skripteLaden fehlt"))))(DATEN)
    .then(() => { WB = null; datenDa = true; }).catch(e => { datenP = null; throw e; });
  if (neuZeichnen) datenP.then(() => { AB.cacheLeeren?.(); window.ABEditor?.neuZeichnen?.(); }).catch(() => {});
  return datenP;
};
/* auch QR-Codes zum Vorlesen mit eigener Sprache brauchen die Übersetzungen */
const brauchtDaten = doc => !!(doc?.s?.sprache || doc?.bs?.some(b => (b.vq || b.typ === "qr" && b.ziel === "vorlesen") && AB.vorleseWahl?.(b, null)?.sprachen.length));
AB.sprachenBereit = doc => Promise.all([brauchtDaten(doc) && !datenDa ? AB.sprachDatenLaden() : null, AB.schriftenLaden(doc)]);
let WB = null;
const norm = s => s.replace(/\s+/g, " ").trim();
function woerterbuch() {
  if (WB) return WB; WB = new Map();
  const reihe = [];
  for (const z of (AB.UEB_ROH || "").split("\n")) { const t = z.split("|"); if (t.length !== 9 || /^\s*Reihenfolge/.test(t[0])) continue; const k = norm(t[0]); reihe.push(k); WB.set(k, Object.fromEntries(ALT.map((c, i) => [c, t[i + 1]]))); }
  for (const [c, roh] of Object.entries(AB.UEB_SPR || {})) roh.replace(/^\n+|\n+$/g, "").split("\n").forEach((z, i) => { if (reihe[i] && z.trim()) WB.get(reihe[i])[c] = z.trim(); });
  for (const z of (AB.UEB_NEU || "").split("\n")) { const t = z.split("|"); if (t.length !== 13) continue; const k = norm(t[0]); WB.set(k, { ...(WB.get(k) || {}), ...Object.fromEntries(NEU.map((c, i) => [c, t[i + 1].trim()])) }); }
  return WB;
}
/* Text in Sätze teilen (Fragezeichen, Punkt, Ausrufezeichen; Zeilenumbrüche) */
/* Sätze trennen – aber nicht nach Ordnungszahlen wie „3. Fall“, „1. Vergleichsstufe“ (Wortlaut aus den Büchern bleibt unverändert) */
const ORDNUNG = /^(?:(?:Fall|Vergleichsstufe|Vergangenheitsform|Vergangenheit|Steigerungsstufe|Person|Stelle)\b|(?:und|oder|bis) \d+\.$)/;   // auch „die 1. und 2. Vergleichsstufe“
/* … und nicht nach Abkürzungen („d. h.“, „z. B.“, „u. a.“, „bzw.“, „ca.“) */
const ABK = /(?:^|\s)(?:d\. h|z\. B|u\. a|o\. Ä|u\. U|bzw|ca|evtl|ggf|vgl)\.$/;
const zusammen = (vorher, x) => (/\d\.$/.test(vorher) && ORDNUNG.test(x)) || ABK.test(vorher) || (/(?:^|\s)[dzuo]\.$/.test(vorher) && /^(?:h|B|a|Ä|U)\./.test(x));
AB.satzZusammen = zusammen;
const saetze = t => norm(t.replace(/\*\*|__|==|\\/g, "")).split(/(?<=[.?!])\s+/).reduce((l, x) => { if (l.length && zusammen(l[l.length - 1], x)) l[l.length - 1] += " " + x; else l.push(x); return l; }, []).filter(Boolean);
/* liefert {t, fam, rtl, voll} oder null, wenn nichts davon übersetzt werden kann */
AB.uebersetze = (text, code) => {
  const sp = SP[code]; if (!sp || !text) return null;
  if (!datenDa) { AB.sprachDatenLaden(true).catch(() => {}); return null; }
  const W = woerterbuch(), ganz = W.get(norm(text)) || W.get(norm(text.replace(/\*\*|__|==/g, "")));   // ganze Absätze auch mit Fettmarken finden
  if (ganz?.[code]) return { t: ganz[code], fam: sp.f, rtl: sp.rtl, voll: true };
  const teile = saetze(text).map(s => W.get(s)?.[code] || null);
  if (!teile.some(Boolean)) return null;
  return { t: teile.filter(Boolean).join(" "), fam: sp.f, rtl: sp.rtl, voll: teile.every(Boolean) };
};

/* Übersetzung einer Aufgabenstellung: eigene Übersetzung vor dem Wörterbuch.
   b.anwUeb = { Sprachcode: { de: deutscher Wortlaut beim Eintragen, t: Übersetzung } } – gilt nur, solange die
   Aufgabenstellung genau so lautet (danach „veraltet“: wird nicht mehr gedruckt, bis sie bestätigt oder geändert ist). */
AB.anwSchluessel = t => norm(AB.ohneAuszeichnung ? AB.ohneAuszeichnung(String(t || "")) : String(t || ""));
AB.anwUebersetzung = (b, code) => {
  const text = String(b?.anw || "").trim(), sp = SP[code]; if (!text || !sp) return null;
  const e = b.anwUeb?.[code];
  if (e && String(e.t || "").trim() && e.de === AB.anwSchluessel(text)) return { t: String(e.t).trim(), fam: sp.f, rtl: sp.rtl, voll: true, eigen: true };
  return AB.uebersetze(text, code);
};
/* Zustand für den Bearbeiten-Bereich: "eigen" | "voll" | "teil" | "keine" (+ veraltet: eigene Übersetzung zu altem Wortlaut) */
AB.anwUebStatus = (b, code) => {
  const text = String(b?.anw || "").trim(); if (!text || !SP[code]) return null;
  const e = b.anwUeb?.[code], hatEigen = !!String(e?.t || "").trim(), veraltet = hatEigen && e.de !== AB.anwSchluessel(text);
  if (hatEigen && !veraltet) return { art: "eigen", veraltet: false };
  const u = AB.uebersetze(text, code);
  return { art: !u ? "keine" : u.voll ? "voll" : "teil", u, veraltet };
};

/* alle deutschen Sätze, für die es Übersetzungen gibt (Vorschläge für eigene Aufgabenstellungen); lädt die Daten bei Bedarf */
let SAETZE = null;
AB.bekannteSaetze = () => {
  if (!datenDa) { AB.sprachDatenLaden?.(true).catch(() => {}); return []; }
  if (SAETZE) return SAETZE;
  const set = new Set();
  for (const roh of [AB.UEB_ROH, AB.UEB_NEU]) for (const z of String(roh || "").split("\n")) { const t = z.split("|")[0].trim(); if (t && t.length > 3 && !/^Reihenfolge/.test(t) && /[.!?:]$/.test(t)) set.add(t); }
  return (SAETZE = [...set].sort((a, b) => a.length - b.length || a.localeCompare(b, "de")));
};
/* Sprache des Blatts aus dem Zeichen-Kontext */
AB.blattSprache = c => { const s = c?.doc?.s; return s?.sprache && SP[s.sprache] ? { code: s.sprache, nur: !!(s.spracheNur || s.spracheArt === "nur") } : null; };
/* beliebigen festen Text setzen – mit Übersetzung je nach Einstellung (darunter klein oder statt des deutschen Texts) */
AB.satzSprache = (text, o, c, x = {}) => {
  const L = AB.blattSprache(c); let u = L && text ? AB.uebersetze(x.schluessel || text, L.code) : null;
  if (u && x.form) u = { ...u, t: x.form(u.t) };
  if (!u) return AB.satz(text, o);
  const d = o.size * PT;
  // „Nur Übersetzung“ nur bei vollständiger Übersetzung – sonst gingen die nicht übersetzten Sätze verloren
  if (L.nur && u.voll) { const t = AB.uebersetzungSvg(u, { x0: o.x0 || 0, y0: o.y0 || 0, w: o.w, size: o.size, farbe: o.farbe || FARBE.tinte, code: L.code, mitte: o.align === "mitte" }); return { ...t, h: Math.max(t.h, d * 1.3) }; }
  const t = AB.satz(text, o), k = AB.uebersetzungSvg(u, { x0: o.x0 || 0, y0: (o.y0 || 0) + t.h + d * .02, w: o.w, size: o.size * .72, code: L.code, mitte: o.align === "mitte" });
  return { ...t, svg: t.svg + k.svg, h: t.h + k.h + d * .12 };
};
/* Wissens- und Merkkästen (Merkkasten, Merkplakat, Wissen-Karten …): Zeile für Zeile übersetzen.
   Übersetzt wird nur eine Zeile, die vollständig im Wörterbuch steht – Geschichten, Wörterlisten, Beispiele und eigene Texte bleiben deutsch
   (eine halb übersetzte Zeile würde bei „Nur Übersetzung“ Sätze verschlucken). Aufzählungszeichen („1.“, „**2.**“, „–“, „•“, „⁽¹⁾“) bleiben davor stehen. */
const VORSATZ = /^\s*(?:\*\*)?(?:\d+[.)]|[a-z]\)|[-–•·]|⁽[\d⁰¹²³⁴⁵⁶⁷⁸⁹ ]+⁾|\(\d+\))(?:\*\*)?\s+/;
AB.ohneVorsatz = z => String(z ?? "").replace(VORSATZ, "").trim();
AB.zeilenUebersetzung = (zeile, code) => {
  const z = String(zeile ?? ""), m = z.match(VORSATZ), vor = m ? m[0].replace(/\*\*/g, "").trim() : "", rest = (m ? z.slice(m[0].length) : z).trim();
  if (!rest || !/[A-Za-zÄÖÜäöüß]/.test(rest)) return null;
  const u = AB.uebersetze(rest, code);
  return u?.voll ? { ...u, t: (vor ? vor + " " : "") + u.t } : null;
};
/* einzeilige Überschrift (auch als Lauf-Liste mit Farbe/Fett): übersetzt nur, wenn sie ganz im Wörterbuch steht */
AB.kopfSprache = (text, runs, o, c, x = {}) => {
  const L = AB.blattSprache(c); let u = L && text ? AB.zeilenUebersetzung(text, L.code) : null;
  if (u && x.form) u = { ...u, t: x.form(u.t, L.code) };
  if (!u) return AB.satz(runs || text, o);
  const d = o.size * PT, mitte = o.align === "mitte";
  if (L.nur) { const t = AB.uebersetzungSvg(u, { x0: o.x0 || 0, y0: o.y0 || 0, w: o.w, size: o.size, farbe: o.farbe || FARBE.tinte, code: L.code, mitte, fett: x.fett }); return { ...t, h: Math.max(t.h, d * 1.2) }; }
  const t = AB.satz(runs || text, o), k = AB.uebersetzungSvg(u, { x0: o.x0 || 0, y0: (o.y0 || 0) + t.h + d * .02, w: o.w, size: o.size * .72, code: L.code, mitte });
  return { ...t, svg: t.svg + k.svg, h: t.h + k.h + d * .12 };
};
/* einzeilige Beschriftung (txt) in der Blattsprache: „Nur Übersetzung“ ersetzt sie, sonst steht die Übersetzung klein und grau dahinter
   (nur, wenn sie in wMax passt). Liefert { svg, w } – w ist die ganze Breite, damit dahinter Folgendes (Smileys, Linie …) richtig sitzt. */
AB.labelSprache = (x, y, text, o, c, wMax = Infinity) => {
  const L = AB.blattSprache(c), u = L ? AB.zeilenUebersetzung(text, L.code) : null, de = { svg: AB.txt(x, y, text, o), w: AB.txtBreite(text, o) };
  if (!u) return de;
  /* Übersetzung wie überall in der Noto-Schrift (AB.uebersetzungSvg), Grundlinie auf y */
  const stueck = (x0, size, farbe, fett) => { const w = AB.mess(u.t, u.fam, size) + .5; return { svg: AB.uebersetzungSvg(u, { x0, y0: y - size * PT * .9, w, size, farbe, fett }).svg, w }; };
  if (L.nur) { const t = stueck(x, o.size, o.farbe || FARBE.tinte, o.b); return { svg: t.svg, w: t.w }; }
  const gap = o.size * PT * .45, sz = o.size * .72, wu = AB.mess(u.t, u.fam, sz);
  if (de.w + gap + wu > wMax) return de;
  const t = stueck(x + de.w + gap, sz, "#6b7785");
  return { svg: de.svg + t.svg, w: de.w + gap + t.w };
};
/* steht in einem der Texte eine Zeile, die übersetzt wird? (Word-Ausgabe: dann als Bild mit Textfeldern statt als reiner Text) */
AB.hatZeilenUebersetzung = (texte, c) => { const L = AB.blattSprache(c); return !!L && texte.some(t => String(t ?? "").split("\n").some(z => AB.zeilenUebersetzung(z, L.code))); };
/* mehrzeiliger Text: übersetzbare Zeilen wie AB.kopfSprache, alle anderen Zeilen gemeinsam wie bisher mit AB.satz */
AB.zeilenSprache = (text, o, c) => {
  const L = AB.blattSprache(c), roh = String(text ?? "");
  if (!L || !roh.trim()) return AB.satz(text, o);
  const zl = roh.split("\n"), us = zl.map(z => AB.zeilenUebersetzung(z, L.code));
  if (!us.some(Boolean)) return AB.satz(text, o);
  const y0 = o.y0 || 0, d = o.size * PT; let y = y0, svg = "", block = [];
  const leeren = () => {
    if (!block.length) return;
    const t = block.join("\n");
    if (t.trim()) { const s = AB.satz(t, { ...o, y0: y }); svg += s.svg; y += s.h; } else y += block.length * d * (o.lh || 1.45);
    block = [];
  };
  zl.forEach((z, i) => {
    if (!us[i]) { block.push(z); return; }
    leeren();
    const t = AB.kopfSprache(z, null, { ...o, y0: y }, c); svg += t.svg; y += t.h;
  });
  leeren();
  return { svg, h: y - y0, zeilen: [], breite: o.w };
};
/* Übersetzung zeichnen: umbrechen auf Breite w, links (bzw. bei Arabisch/Persisch rechts) bündig */
AB.uebersetzungSvg = (u, o) => {
  const { x0 = 0, y0 = 0, w, size, farbe = "#6b7785" } = o, d = size * PT, lh = d * 1.32;
  /* fett wie AB.txt bei Schriften ohne eigenen Fettschnitt: mit Kontur (geht so auch in die PDF) */
  const fett = o.fett ? ` stroke="${farbe}" stroke-width="${r2(d * .045)}" stroke-linejoin="round"` : "";
  const zeilen = []; let z = "";
  for (const wort of u.t.split(" ")) { const probe = z ? z + " " + wort : wort; if (z && AB.mess(probe, u.fam, size) > w) { zeilen.push(z); z = wort; } else z = probe; }
  if (z) zeilen.push(z);
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let svg = "";
  zeilen.forEach((t, i) => {
    const y = y0 + d * .9 + i * lh;
    /* rechtsbündig über die gemessene Breite (ohne direction-Attribut, das die PDF-Ausgabe nicht kennt);
       das arabische Buchstabenzeichen U+061C an beiden Enden hält Satzzeichen auf der richtigen Seite */
    if (o.mitte) { svg += `<text x="${r2(x0 + (w - AB.mess(t, u.fam, size)) / 2)}" y="${r2(y)}" font-family="${u.fam}" font-size="${r2(d)}" fill="${farbe}"${fett}>${esc(u.rtl ? "\u061c" + t + "\u061c" : t)}</text>`; return; }
    svg += u.rtl
      ? `<text x="${r2(x0 + w - AB.mess(t, u.fam, size))}" y="${r2(y)}" font-family="${u.fam}" font-size="${r2(d)}" fill="${farbe}"${fett}>${esc("\u061c" + t + "\u061c")}</text>`
      : `<text x="${r2(x0)}" y="${r2(y)}" font-family="${u.fam}" font-size="${r2(d)}" fill="${farbe}"${fett}>${esc(t)}</text>`;
  });
  return { svg, h: zeilen.length * lh - (lh - d) + d * .25 };
};
})();
