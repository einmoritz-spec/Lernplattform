/* Bearbeiten-Menü: Wohin gehört welche Einstellung?
   Jeder Baustein hat dieselben vier Gruppen in derselben Reihenfolge:
     aufgabe  – was die Kinder tun und womit (Art der Aufgabe, Quelle, Inhalte, Aufgabenstellung)
     umfang   – wie schwer und wie viel (Schwierigkeit, Anzahl, Zahlenraum)
     hilfen   – Beispiel, Wortspeicher, Forscherfrage, a) b) c), Vorlesen
     aussehen – Lineatur, Farben, Größen, Spalten, Quelle, Sterne
   Neue Einstellungen werden über ihren Schlüssel einsortiert. Passt das nicht, bekommt das Feld „gruppe: "…"“. */
(() => {
"use strict";
const menge = s => new Set(s.split(" "));
const HILFEN = menge("bsp beispiel beisp hilfe hilfen schema speicher wortspeicher wsWoerter wfSpeicher erste frageText merk erkl regel teileWahl vorgeben hinweis hinweise extra einmal plan schritte markiert wsp woerterHilfe pruefen kontrolle summeZeigen zahlenZeigen beweis kreislauf ueberHilfe punkteHilfe soll merkFarbe fz fa vq gitter");
const AUSSEHEN = menge("align senk gr groesse hoehe h breite breiten zebra kopfSp proSeite proZeile pro rahmen farbig farbe fachFarbe zh nummern zeilenNr schrift symbol doppelt schnitt fuellen lage nebeneinander kaestchen legende eltern gefuehl sozial zeit tag material kontrolleSp pfeil zeigeRi wafarb liste unter nr anordnung niveau sterne zeigeNiveau fuell lin pos lhAus herkunftAus umfluss k_raster raster seiten plus_ boote titelText mitte name kopf stwFarben");
const UMFANG = menge("stufe n anzahl bis von max maxL stellen keller keller_ faktorZ az zl z zeilen leer zahl schritt schritte stockwerke stufen dach vorgabe luecken k kategorien reihen strahlen haeuser versuche p gesamt cent null start0 gross folge geordnet zehner felder summanden plusZ plus beschr umweg zsumme saetzeZahl laenge");
const EIGENE_LISTE = menge("raster stwFarben bildquellen");   // eigene Felder (t: "eigen"), die nur das Aussehen betreffen
/* Schalter „eigene Inhalte“: steht bei jedem Baustein direkt unter der Art der Aufgabe */
const istQuelle = f => f.t === "selbst" || (f.t === "an" && /^eigene?An$/.test(f.k));
function gruppe(typ, f) {
  const k = f.k, t = f.t, l = f.l || "";
  if (f.gruppe) return f.gruppe;
  if (t === "stufe") return "umfang";
  if (t === "sterne") return "aussehen";
  if (t === "vorlesen") return "hilfen";
  if (t === "knopf") return f.a === "extraNeu" ? "hilfen" : f.a === "freiMachen" || f.a === "ablauf" ? "aussehen" : "aufgabe";
  if (istQuelle(f) || t === "suche" || t === "vorlese") return "aufgabe";
  if (typ === "rechenschlange" && k === "schritte") return "umfang";
  if (t === "anwText") return "aufgabe";
  if (k === "nr" || k === "fw") return "aussehen";
  if (typ === "schriften") return t === "an" ? "aufgabe" : "aussehen";
  if (k === "anzahl" && t === "an") return "hilfen";
  if (["lin", "farbe", "breite"].includes(t)) return k === "merkFarbe" ? "hilfen" : "aussehen";
  if (typ === "memory" && /^w[12]$/.test(k)) return "aufgabe";
  if (typ === "knetboot" && k === "boote") return "umfang";
  if (typ === "merkplakat" && k === "beispiel") return "aufgabe";
  if (k === "schritt" && /^Abstand der Zahlen/.test(l)) return "umfang";
  if (typ === "steckbrief" && (k === "balken" || (k === "text" && t === "an"))) return "aussehen";
  if (["frage", "woerter", "w1", "w2"].includes(k) && t === "an") return "hilfen";
  if (k === "start") return t === "an" ? "hilfen" : "umfang";
  if (/^Quelle/.test(l) && t === "an") return "aussehen";
  if ((typ === "wochenplan" || typ === "laufzettel") && t === "an") return "aussehen";
  if (["lang", "text", "zeilen", "fmtliste", "bild"].includes(t)) return HILFEN.has(k) ? "hilfen" : k === "unter" ? "aussehen" : "aufgabe";
  if (t === "eigen") return EIGENE_LISTE.has(k) ? "aussehen" : k === "merk" ? "hilfen" : "aufgabe";
  if (typ === "tabelle" && ["zl", "sp"].includes(k)) return "umfang";
  if (k === "sp" || k === "spalten") return ["hundertertafel", "karte", "zuordnung", "lesetraining"].includes(typ) ? "umfang" : "aussehen";
  if ((k === "breite" || k === "hoehe") && /Kästchen|Felder/.test(l)) return "umfang";
  if (k === "karten" && t === "wahl") return typ === "waldbingo" ? "aussehen" : "umfang";
  if (k === "groesse" && typ === "zz") return "umfang";
  if (k === "text" && t === "wahl") return "aufgabe";
  if (k === "farben" && t === "wahl") return "aussehen";
  if (k === "gross" && t !== "an") return "aussehen";
  if ((k === "laenge" && typ === "lueckentext") || k === "linien") return "aussehen";
  if (k === "stufe" && typ === "ueberschrift") return "aussehen";
  if (k === "stufe" && /Gesucht|Figuren|Wörter/.test(l)) return "aufgabe";
  if (["zeit", "tag", "material", "kopf", "kontrolle", "name"].includes(k) && t === "an") return "aussehen";
  if (["zeit", "tag", "material", "liste", "regel"].includes(k)) return "aufgabe";
  if (k === "plus" && typ === "stellenwert") return "hilfen";
  if (k === "k" && t === "wahl" && typ !== "kombinatorik") return "aussehen";
  if (HILFEN.has(k)) return "hilfen";
  if (AUSSEHEN.has(k)) return "aussehen";
  if (UMFANG.has(k) || t === "zahl") return "umfang";
  return "aufgabe";
}
/* Die eine Auswahl, die bestimmt, was die Kinder tun: heißt überall „Art der Aufgabe“ und steht ganz oben */
const HAUPT = ["aufbau", "modus", "aufgabe", "art", "kontext", "strategie", "vorlage", "wfWahl", "versuch", "motiv", "r", "regel", "satz", "thema", "geschichte", "form", "text", "wort", "stil", "teil", "figur"];
function haupt(typ, felder) {
  const c = felder.filter(f => (f.t === "wahl" || f.t === "katwahl") && gruppe(typ, f) === "aufgabe");
  return HAUPT.map(k => c.find(f => f.k === k)).find(Boolean) || c[0] || null;
}
/* Reihenfolge innerhalb der Gruppen. In „Aufgabe“ bleibt sonst die Reihenfolge des Bausteins, weil dort Felder zusammengehören. */
const rangUmfang = f => f.t === "stufe" ? 0 : /^(n|anzahl|az)$/.test(f.k) ? 1 : /^(bis|max|stellen|von)$/.test(f.k) ? 2 : f.t === "an" ? 4 : 3;
function ordne(typ, felder) {
  const G = { aufgabe: [], umfang: [], hilfen: [], aussehen: [] };
  let vorher = "aufgabe";
  for (const f of felder) { const g = f.t === "info" ? vorher : gruppe(typ, f); G[g].push(f); vorher = g; }   // Hinweise bleiben bei ihrem Feld
  const h = haupt(typ, felder), vorn = f => f === h ? 0 : f.a === "fmtNeu" ? -1 : istQuelle(f) ? 1 : f.t === "anwText" ? 3 : 2;
  G.aufgabe.sort((a, b) => vorn(a) - vorn(b));
  G.umfang.sort((a, b) => rangUmfang(a) - rangUmfang(b));
  return { G, haupt: h };
}
AB.menue = { gruppe, haupt, ordne, istQuelle, GRUPPEN: [["aufgabe", "Aufgabe"], ["umfang", "Umfang"], ["hilfen", "Hilfen"], ["aussehen", "Aussehen"]] };
})();
