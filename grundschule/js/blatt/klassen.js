/* Arbeitsblatt – Voreinstellungen je Klassenstufe

   Quellen (alle als Lesefassung in lehrplaene/pdf/, Seiten = gedruckte Seitenzahlen):
     TH26  Thüringen, Lehrplan Grundschule Mathematik / Deutsch 2026 (Erprobung, Stand 13.08.2026)
     TH10  Thüringen, Lehrplan Grundschule Mathematik 2010 / Deutsch 2010 (geändert 2012)
     LSA   Sachsen-Anhalt, Fachlehrplan Grundschule Mathematik / Deutsch, Stand 01.08.2026
     KMK   Bildungsstandards Primarbereich Mathematik / Deutsch (2022)
   Alle drei Länder legen Ziele nur am Ende der Schuleingangsphase (Kl. 2) und am Ende von Kl. 4 fest, Hessen
   verbindlich nur am Ende von Kl. 4. Die Aufteilung auf Kl. 1 und 2 bzw. 3 und 4 ist daher übliche Praxis der
   Lehrwerke, keine Lehrplanvorgabe – im Folgenden mit „Praxis“ gekennzeichnet. Wo ein Lehrplan einen Inhalt in einer
   Stufe nicht vorsieht, gibt es dort keine Vorgabe (null): der Baustein behält seine normale Grundeinstellung.

   Zahlenraum: Ende Kl. 2 bis 100, Ende Kl. 4 bis 1 Million – TH26 S. 13 (th26-m-2), TH10 S. 10 (th10-m-2),
     LSA S. 16 und 22 (lsa-m12-zahl, lsa-m34-zahl). Kl. 1 bis 20 und Kl. 3 bis 1 000: Praxis. */
(() => {
"use strict";
// Lineatur 1–4 = Heftlineatur der jeweiligen Klasse (Norm der Schulheft-Hersteller: Vierliniensystem 5 mm bzw. 4 mm,
// Kl. 3 Schreibband 3,5 mm zwischen zwei Linien, Kl. 4 einfache Linien 9 mm) – kein Lehrplaninhalt, die Lehrpläne nennen
// nur Druckschrift/Grundschrift und Lineatur als Orientierungshilfe (TH10 Deutsch S. 14, LSA Deutsch Schuleingangsphase).
// Schriftgröße: eigene Setzung (größer für Leseanfänger), nicht aus einer Quelle.
AB.KLASSE_BLATT = { 1: { lin: "1", groesse: 18 }, 2: { lin: "2", groesse: 16 }, 3: { lin: "3", groesse: 15 }, 4: { lin: "4", groesse: 14 } };
const K = (a, b, c, d) => ({ 1: a, 2: b, 3: c, 4: d });
AB.KLASSEN = {
  paeckchen: K({ aufbau: "zufall", art: "pm20", bis: "20" }, { aufbau: "zufall", art: "pm100", bis: "100" }, { aufbau: "zufall", art: "pm1000", bis: "1000" }, { aufbau: "zufall", art: "pm1mio", bis: "1000000" }),
  // Schriftliche Verfahren erst Ziel für Kl. 4, in Kl. 1/2 keine (TH26 S. 13, TH10 S. 12, LSA S. 23). Kl. 3 bis 1 000: Praxis.
  // Schalter „Zweistelliger Faktor/Teiler“ bleibt frei: Multiplikation mit mehrstelligen Faktoren (TH) bzw. ein Faktor bis
  // zweistellig (LSA); Division TH auch durch „wichtige zweistellige Divisoren (wie 10, 12, 20, 25, 50)“ (TH10 S. 12,
  // TH26 S. 13), LSA nur einstellig bzw. Vielfache von 10 (LSA S. 23).
  schriftlich: K(null, null, { stellen: "3" }, { stellen: "5" }),
  zahlenmauer: K({ stufen: 3, max: 20 }, { stufen: 3, max: 100 }, { stufen: 4, max: 1000 }, { stufen: 4, max: 10000 }),
  rechendreieck: K({ max: 20 }, { max: 100 }, { max: 1000 }, { max: 10000 }),
  zahlenhaus: K({ dach: 10 }, { dach: 20 }, { dach: 100 }, { dach: 1000 }),
  zahlenstrahl: K({ von: 0, bis: 20, schritt: 1, beschr: 5 }, { von: 0, bis: 100, schritt: 1, beschr: 10 }, { von: 0, bis: 1000, schritt: 10, beschr: 10 }, { von: 0, bis: 1000000, schritt: 10000, beschr: 10 }),
  hundertertafel: K({ start: 1, luecken: 20 }, { start: 1, luecken: 45 }, { start: 401, luecken: 50 }, { start: 901, luecken: 60 }),
  stellenwert: K({ stellen: "ZE" }, { stellen: "ZE" }, { stellen: "HZE" }, { stellen: "HTZTTHZE" }),
  wuerfelmaterial: K({ stellen: "ZE" }, { stellen: "ZE" }, { stellen: "HZE" }, { stellen: "HTZTTHZE" }),
  // Kein Lehrplaninhalt. 4 × 4 zum Einstieg mit der Regel als Bild, 6 × 6 ab Kl. 3: Praxis. 9 × 9 wählt man selbst.
  sudoku: K({ feld: "4", regel: true }, { feld: "4", regel: true }, { feld: "6" }, { feld: "6" }),
  // Uhrzeiten mit Minuten schon in der Schuleingangsphase: LSA S. 20 („Minuten innerhalb einer Stunde“, 09:30 Uhr),
  // TH10 S. 15 („fünfzehn Uhr dreißig“), TH26 S. 18. Kl. 1 halbe Stunden: Praxis.
  uhr: K({ genau: "halb" }, { genau: "minute" }, { genau: "minute" }, { genau: "minute" }),
  // Euro und Cent in der Schuleingangsphase (TH26 S. 18, TH10 S. 15, LSA S. 20); Kl. 1 ohne Cent: Praxis.
  geld: K({ max: 10, cent: false }, { max: 100, cent: true }, { max: 1000, cent: true }, { max: 1000, cent: true }),
  zwanzigerfeld: K({ feld: "20" }, { feld: "100" }, { feld: "100" }, { feld: "100" }),
  rechenquadrat: K({ max: 20 }, { max: 100 }, { max: 1000 }, { max: 10000 }),
  rechentabelle: K({ op: "+", max: 10, maxL: 10 }, { op: "·", max: 10, maxL: 10 }, { op: "·", max: 100, maxL: 10 }, { op: "·", max: 1000, maxL: 10 }),
  rechenstrich: K({ bis: "100" }, { bis: "100" }, { bis: "1000" }, { bis: "1000" }),
  sachaufgabe: K({ bis: "20" }, { bis: "100" }, { bis: "1000" }, { bis: "1000" }),
  zahlenkette: K({ laenge: "4", max: "20" }, { laenge: "5", max: "100" }, { laenge: "5", max: "1000" }, { laenge: "6", max: "1000" }),
  zahlengitter: K({ max: "20", start0: true }, { max: "100" }, { max: "1000" }, { max: "1000" }),
  malplushaus: K({ keller: "5" }, { keller: "9" }, { keller: "10" }, { keller: "20" }),
  zauberdreieck: K({ start: 1, schritt: "1" }, { start: 1, schritt: "1" }, { start: 10, schritt: "10" }, { start: 100, schritt: "100" }),
  zauberquadrat: K({ start: 1, faktor: "1" }, { start: 1, faktor: "1" }, { start: 10, faktor: "10" }, { start: 100, faktor: "100" }),
  rechenschlange: K({ max: "20", ops: "pm" }, { max: "100", ops: "alle" }, { max: "1000", ops: "alle" }, { max: "10000", ops: "alle" }),
  ziffernkarten: K({ karten: "2" }, { karten: "2" }, { karten: "3" }, { karten: "5" }),
  werbinich: K({ max: "20" }, { max: "100" }, { max: "1000" }, { max: "1000" }),
  // Länge (m, cm, mm), Zeit, Geld in Kl. 1/2; Masse (g, kg, t) und Hohlmaß (l, ml) erst Kl. 3/4; Kommaschreibweise Kl. 3/4
  // (TH26 S. 18, TH10 S. 15, LSA S. 20 und 26). Gewicht schon Kl. 3, Hohlmaß Kl. 4: Praxis.
  groessen: K({ art: "einfach", bereiche: ["geld"] }, { art: "einfach", bereiche: ["laenge", "geld", "zeit"] }, { art: "gemischt", bereiche: ["laenge", "gewicht", "zeit", "geld"] }, { art: "komma", bereiche: ["laenge", "gewicht", "hohl", "geld"], gross: true }),
  wege: K({ aufbau: "folgen", umweg: false, breite: 6, hoehe: 5 }, { aufbau: "folgen", umweg: true }, { aufbau: "koordinaten" }, { aufbau: "koordinaten", breite: 12, hoehe: 9 }),
  geobrett: K({ aufbau: "nachspannen", brett: "4", stufe: "leicht" }, { aufbau: "nachspannen", brett: "5" }, { aufbau: "flaeche", stufe: "leicht" }, { aufbau: "flaeche", stufe: "mittel" }),
  wuerfelnetz: K({ aufbau: "erkennen" }, { aufbau: "erkennen" }, { aufbau: "gegenueber" }, { aufbau: "augen" }),
  ansichten: K({ feld: "2", stufe: "leicht" }, { feld: "2", stufe: "mittel" }, { feld: "3", stufe: "mittel" }, { feld: "3", stufe: "knifflig" }),
  // Schuleingangsphase: TH10 S. 17 Substantiv, Artikel, Adjektiv, Verb, Personalpronomen; LSA S. 23 nur Nomen, Artikel,
  // Verb (Adjektiv erst Kl. 3/4, S. 32). Kl. 2 mit Adjektiv folgt Thüringen. Kl. 1 nur Nomen: Praxis.
  wortarten: K({ arten: ["N"] }, { arten: ["N", "V", "A"] }, { arten: ["N", "V", "A"] }, { arten: ["N", "V", "A"] }),
  // Zeitformen erst Kl. 3/4 (TH10 S. 17 Kl. 4; LSA S. 32; TH26 S. 31 ohne Stufe), in Kl. 1/2 in keinem Lehrplan.
  // Kl. 3 ohne Futur: Praxis.
  zeitformen: K(null, null, { formen: ["praesens", "praeteritum", "perfekt"] }, { formen: ["praesens", "praeteritum", "perfekt", "futur"] }),
  lesespur: K({ geschichte: "brief" }, { geschichte: "brief" }, { geschichte: "giesskanne" }, { geschichte: "nachtwanderung" }),
  // Wörtliche Rede erst Kl. 3/4 (LSA S. 26, TH10 S. 14 Kl. 4); TH26 S. 31 nennt den Redebegleitsatz einleitend,
  // unterbrechend und nachgestellt. Kl. 3 nur vorangestellt: Praxis.
  // Kurze Schreibfelder: in Klasse 1 und 2 die Schreiblineatur der Klasse, danach einfache Linien (Voreinstellung des Bausteins)
  kreislauf: K({ lin: "1" }, { lin: "2" }, null, null),
  rede: K(null, null, { stellung: "vorne" }, { stellung: "gemischt" }),
};
/* Halbjahr (nur Kl. 1, nur wo es sicher etwas ändert): Schlüssel "1.1" = Klasse 1, 1. Halbjahr, Zahlenraum bis 10.
   Das ist Praxis der Lehrwerke („Zahlenraum bis 10 zuerst“), keine Lehrplanvorgabe: Die Lehrpläne setzen Ziele erst am
   Ende von Kl. 2 (s. o.). Beleg nur für den Zahlenraum selbst: LSA Mathematik, Schuleingangsphase, grundlegende
   Wissensbestände „additive Zahlzerlegungen im Zahlenraum bis 10“ (LSA S. 16) – die Zuordnung zum 1. Halbjahr bleibt Praxis.
   Zahlenhaus (Dach 10) und Geld (bis 10 Euro) sind in Kl. 1 ohnehin schon so eingestellt, dort gibt es keinen Eintrag.
   Ohne Eintrag gilt wie bisher die Vorgabe der Klasse. */
Object.assign(AB.KLASSEN.paeckchen, { "1.1": { aufbau: "zufall", art: "pm10", bis: "10" } });
Object.assign(AB.KLASSEN.zahlenmauer, { "1.1": { stufen: 3, max: 10 } });
Object.assign(AB.KLASSEN.rechendreieck, { "1.1": { max: 10 } });
Object.assign(AB.KLASSEN.zahlenstrahl, { "1.1": { von: 0, bis: 10, schritt: 1, beschr: 1 } });
/* Voreinstellung für einen Baustein-Typ (nur Felder, die der Baustein wirklich hat); hj (1 | 2) ist optional */
AB.klassenVorgabe = (typ, klasse, hj) => {
  const v = (hj && AB.KLASSEN[typ]?.[`${klasse}.${hj}`]) || AB.KLASSEN[typ]?.[klasse]; if (!v) return null;
  const def = AB.B[typ], erlaubt = new Set([...(def?.f || []).map(f => f.k).filter(Boolean), ...Object.keys(def?.neu?.() || {})]);
  return Object.fromEntries(Object.entries(JSON.parse(JSON.stringify(v))).filter(([k]) => erlaubt.has(k)));
};
/* Aktive Klasse der Planung (nur lesen; das Arbeitsblatt lädt die Planung nicht): Bereich bei Mischung, Jahrgang und Halbjahr.
   Halbjahr nur bei eingeschaltetem „Halbjahr unterscheiden“ (gsp.halbjahr): k.hj von Hand, sonst ab 1. Februar das 2. Hj. */
AB.halbjahrAn = () => { try { return JSON.parse(localStorage.getItem("gsp.halbjahr")) === true; } catch { return false; } };
AB.stufenVon = t => { const d = (String(t || "").match(/[1-4]/g) || []).map(Number); if (!d.length) return []; const a = Math.min(...d), b = Math.max(...d); return Array.from({ length: b - a + 1 }, (_, i) => a + i); };
AB.stufeFormat = l => !l.length ? "" : l.length === 1 ? String(l[0]) : l.length === 2 ? l.join("/") : l[0] + "–" + l[l.length - 1];
AB.planKlasse = () => {
  try {
    const D = JSON.parse(localStorage.getItem("gsp.planung.klassen")) || {}, k = (D.liste || []).find(x => x.id === D.aktiv) || (D.liste || [])[0];
    if (!k) return null;
    const l = AB.stufenVon(k.stufe), hj = !AB.halbjahrAn() ? null : k.hj === 1 || k.hj === 2 ? k.hj : (m => m >= 2 && m <= 7 ? 2 : 1)(new Date().getMonth() + 1);
    return { stufen: l, bereich: l.length > 1 ? AB.stufeFormat(l) : "", klasse: l.length ? String(l[0]) : "", hj };
  } catch { return null; }
};
})();
