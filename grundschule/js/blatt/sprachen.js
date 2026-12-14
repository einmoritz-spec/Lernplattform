/* Arbeitsblatt – Aufgabenstellungen in anderen Sprachen
   Blatt-Einstellung s.sprache (Sprachcode) und s.spracheArt ("zusatz": Deutsch mit Übersetzung klein darunter, "nur": nur Übersetzung).
   Übersetzt werden die festen Aufgabenstellungen Satz für Satz (sprachen-1.js, sprachen-2.js); selbst geschriebene Texte bleiben deutsch. */
(() => {
"use strict";
const { PT, r2 } = AB;
/* Code, deutscher Name, Eigenname, Schrift, rechts nach links */
const SPRACHEN = [
  ["en", "Englisch", "English", "Noto", false], ["uk", "Ukrainisch", "Українська", "Noto", false], ["ar", "Arabisch", "العربية", "NotoAr", true],
  ["tr", "Türkisch", "Türkçe", "Noto", false], ["ru", "Russisch", "Русский", "Noto", false], ["fa", "Persisch (Dari/Farsi)", "فارسی / دری", "NotoAr", true],
  ["pl", "Polnisch", "Polski", "Noto", false], ["ro", "Rumänisch", "Română", "Noto", false],
];
const SP = Object.fromEntries(SPRACHEN.map(([c, n, e, f, rtl]) => [c, { c, n, e, f, rtl }]));
AB.SPRACHEN = SPRACHEN; AB.SP = SP;

/* kleine Flaggen (für Arabisch und Persisch, die in vielen Ländern gesprochen werden, ein Schriftzeichen statt einer Flagge) */
const FLAGGE = {
  en: `<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.4"/>`,
  uk: `<rect width="30" height="10" fill="#0057b7"/><rect y="10" width="30" height="10" fill="#ffd700"/>`,
  tr: `<rect width="30" height="20" fill="#e30a17"/><circle cx="11.5" cy="10" r="5" fill="#fff"/><circle cx="12.8" cy="10" r="4" fill="#e30a17"/><path d="M17.2 10l3.6-1.2-2.2 3.1V8.1l2.2 3.1z" fill="#fff"/>`,
  ru: `<rect width="30" height="7" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039a6"/><rect y="13.33" width="30" height="6.67" fill="#d52b1e"/>`,
  pl: `<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc143c"/>`,
  ro: `<rect width="10" height="20" fill="#002b7f"/><rect x="10" width="10" height="20" fill="#fcd116"/><rect x="20" width="10" height="20" fill="#ce1126"/>`,
  ar: `<rect width="30" height="20" rx="2" fill="#2f7d5b"/><text x="15" y="15" font-size="13" text-anchor="middle" fill="#fff" font-family="NotoAr,sans-serif">ع</text>`,
  fa: `<rect width="30" height="20" rx="2" fill="#7a5aa8"/><text x="15" y="15" font-size="13" text-anchor="middle" fill="#fff" font-family="NotoAr,sans-serif">ف</text>`,
  de: `<rect width="30" height="7" fill="#000"/><rect y="6.67" width="30" height="6.67" fill="#dd0000"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/>`,
};
AB.flagge = c => `<svg class="ab-flagge" viewBox="0 0 30 20" aria-hidden="true">${FLAGGE[c] || FLAGGE.de}</svg>`;

/* Wörterbuch aus den Rohdaten aufbauen (Deutsch → [en, uk, ar, tr, ru, fa, pl, ro]) */
let WB = null;
const norm = s => s.replace(/\s+/g, " ").trim();
function woerterbuch() {
  if (WB) return WB; WB = new Map();
  for (const z of (AB.UEB_ROH || "").split("\n")) { const t = z.split("|"); if (t.length === 9) WB.set(norm(t[0]), t.slice(1)); }
  return WB;
}
const IDX = { en: 0, uk: 1, ar: 2, tr: 3, ru: 4, fa: 5, pl: 6, ro: 7 };
/* Text in Sätze teilen (Fragezeichen, Punkt, Ausrufezeichen; Zeilenumbrüche) */
const saetze = t => norm(t.replace(/\*\*|__|==|\\/g, "")).split(/(?<=[.?!])\s+/).filter(Boolean);
/* liefert {t, fam, rtl, voll} oder null, wenn nichts davon übersetzt werden kann */
AB.uebersetze = (text, code) => {
  const sp = SP[code]; if (!sp || !text) return null;
  const W = woerterbuch(), ganz = W.get(norm(text));
  if (ganz) return { t: ganz[IDX[code]], fam: sp.f, rtl: sp.rtl, voll: true };
  const teile = saetze(text).map(s => W.get(s)?.[IDX[code]] || null);
  if (!teile.some(Boolean)) return null;
  return { t: teile.filter(Boolean).join(" "), fam: sp.f, rtl: sp.rtl, voll: teile.every(Boolean) };
};

/* Übersetzung zeichnen: umbrechen auf Breite w, links (bzw. bei Arabisch/Persisch rechts) bündig */
AB.uebersetzungSvg = (u, o) => {
  const { x0 = 0, y0 = 0, w, size, farbe = "#6b7785" } = o, d = size * PT, lh = d * 1.32;
  const zeilen = []; let z = "";
  for (const wort of u.t.split(" ")) { const probe = z ? z + " " + wort : wort; if (z && AB.mess(probe, u.fam, size) > w) { zeilen.push(z); z = wort; } else z = probe; }
  if (z) zeilen.push(z);
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let svg = "";
  zeilen.forEach((t, i) => {
    const y = y0 + d * .9 + i * lh;
    /* rechtsbündig über die gemessene Breite (ohne direction-Attribut, das die PDF-Ausgabe nicht kennt);
       das arabische Buchstabenzeichen U+061C an beiden Enden hält Satzzeichen auf der richtigen Seite */
    svg += u.rtl
      ? `<text x="${r2(x0 + w - AB.mess(t, u.fam, size))}" y="${r2(y)}" font-family="${u.fam}" font-size="${r2(d)}" fill="${farbe}">${esc("\u061c" + t + "\u061c")}</text>`
      : `<text x="${r2(x0)}" y="${r2(y)}" font-family="${u.fam}" font-size="${r2(d)}" fill="${farbe}">${esc(t)}</text>`;
  });
  return { svg, h: zeilen.length * lh - (lh - d) + d * .25 };
};
})();
