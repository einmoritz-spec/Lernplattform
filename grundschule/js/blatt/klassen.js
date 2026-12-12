/* Arbeitsblatt – Voreinstellungen je Klassenstufe
   Zahlenräume nach den Lehrplänen (Thüringen, Hessen, Sachsen-Anhalt): Klasse 1 bis 20, Klasse 2 bis 100 (Einmaleins),
   Klasse 3 bis 1 000 (schriftliche Addition/Subtraktion), Klasse 4 bis 1 Million (schriftliche Multiplikation/Division). */
(() => {
"use strict";
// Blatt: Lineatur der jeweiligen Klasse und Schriftgröße
AB.KLASSE_BLATT = { 1: { lin: "1", groesse: 18 }, 2: { lin: "2", groesse: 16 }, 3: { lin: "3", groesse: 15 }, 4: { lin: "4", groesse: 14 } };
const K = (a, b, c, d) => ({ 1: a, 2: b, 3: c, 4: d });
AB.KLASSEN = {
  paeckchen: K({ aufbau: "zufall", art: "pm20", bis: "20" }, { aufbau: "zufall", art: "pm100", bis: "100" }, { aufbau: "zufall", art: "pm1000", bis: "1000" }, { aufbau: "zufall", art: "pm1mio", bis: "1000000" }),
  schriftlich: K({ stellen: "2" }, { stellen: "2" }, { stellen: "3" }, { stellen: "5" }),
  zahlenmauer: K({ stufen: 3, max: 20 }, { stufen: 3, max: 100 }, { stufen: 4, max: 1000 }, { stufen: 4, max: 10000 }),
  rechendreieck: K({ max: 20 }, { max: 100 }, { max: 1000 }, { max: 10000 }),
  zahlenhaus: K({ dach: 10 }, { dach: 20 }, { dach: 100 }, { dach: 1000 }),
  zahlenstrahl: K({ von: 0, bis: 20, schritt: 1, beschr: 5 }, { von: 0, bis: 100, schritt: 1, beschr: 10 }, { von: 0, bis: 1000, schritt: 10, beschr: 10 }, { von: 0, bis: 1000000, schritt: 10000, beschr: 10 }),
  hundertertafel: K({ start: 1, luecken: 20 }, { start: 1, luecken: 45 }, { start: 401, luecken: 50 }, { start: 901, luecken: 60 }),
  stellenwert: K({ stellen: "ZE" }, { stellen: "ZE" }, { stellen: "HZE" }, { stellen: "HTZTTHZE" }),
  uhr: K({ genau: "halb" }, { genau: "viertel" }, { genau: "minute" }, { genau: "minute" }),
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
  groessen: K({ art: "einfach", bereiche: ["geld"] }, { art: "einfach", bereiche: ["laenge", "geld", "zeit"] }, { art: "gemischt", bereiche: ["laenge", "gewicht", "zeit", "geld"] }, { art: "komma", bereiche: ["laenge", "gewicht", "hohl", "geld"], gross: true }),
  wege: K({ aufbau: "folgen", umweg: false, breite: 6, hoehe: 5 }, { aufbau: "folgen", umweg: true }, { aufbau: "koordinaten" }, { aufbau: "koordinaten", breite: 12, hoehe: 9 }),
  geobrett: K({ aufbau: "nachspannen", brett: "4", stufe: "leicht" }, { aufbau: "nachspannen", brett: "5" }, { aufbau: "flaeche", stufe: "leicht" }, { aufbau: "flaeche", stufe: "mittel" }),
  wuerfelnetz: K({ aufbau: "erkennen" }, { aufbau: "erkennen" }, { aufbau: "gegenueber" }, { aufbau: "augen" }),
  ansichten: K({ feld: "2", stufe: "leicht" }, { feld: "2", stufe: "mittel" }, { feld: "3", stufe: "mittel" }, { feld: "3", stufe: "knifflig" }),
  wortarten: K({ arten: ["N"] }, { arten: ["N", "V", "A"] }, { arten: ["N", "V", "A"] }, { arten: ["N", "V", "A"] }),
  zeitformen: K({ formen: ["praesens", "praeteritum"] }, { formen: ["praesens", "praeteritum"] }, { formen: ["praesens", "praeteritum", "perfekt"] }, { formen: ["praesens", "praeteritum", "perfekt", "futur"] }),
  lesespur: K({ geschichte: "brief" }, { geschichte: "brief" }, { geschichte: "giesskanne" }, { geschichte: "nachtwanderung" }),
  rede: K({ stellung: "vorne" }, { stellung: "vorne" }, { stellung: "vorne" }, { stellung: "gemischt" }),
};
/* Voreinstellung für einen Baustein-Typ (nur Felder, die der Baustein wirklich hat) */
AB.klassenVorgabe = (typ, klasse) => {
  const v = AB.KLASSEN[typ]?.[klasse]; if (!v) return null;
  const def = AB.B[typ], erlaubt = new Set([...(def?.f || []).map(f => f.k).filter(Boolean), ...Object.keys(def?.neu?.() || {})]);
  return Object.fromEntries(Object.entries(JSON.parse(JSON.stringify(v))).filter(([k]) => erlaubt.has(k)));
};
})();
