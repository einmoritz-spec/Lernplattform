/* Bücher und Hefte, aus denen Aufgaben im Arbeitsblatt-Editor stammen (Baustein-Verzeichnis → „Bücher“).
   Jede Quelle sagt, was ihr gehört: eigene Baustein-Typen, Bildersätze, Materialgruppen, Sammlungen, Steckbriefe, fertige Blätter.
   Wird ein Buch ausgeblendet (AB.quelleAus), verschwindet all das aus Liste, Browser, Suche, Pop-ups und Themen-Vorschlägen;
   schon benutzte Blätter bleiben unverändert. Reihen (BZfE, BMLEH) sind ein Eintrag, ihre Hefte im Detail einzeln schaltbar.
   Inhaltsverzeichnis: „inhalt“ von Hand (Kapitel des Buchs mit Ort im Editor) oder aus den Daten gezählt (inhaltAuto). */
(() => {
"use strict";
window.AB = window.AB || {};
const Q = AB.QUELLEN = [];
AB.quelle = def => { Q.push(def); return def; };

/* ---------- Zuordnung: was gehört zu welcher Quelle? ---------- */
const typQ = () => { const m = {}; for (const q of Q) for (const t of q.typen || []) m[t] = q.id; return m; };
const satzQ = () => { const m = {}; for (const q of Q) for (const s of q.bildsaetze || []) m[s] = q.id; return m; };
AB.quelleVonTyp = t => typQ()[t] || null;
AB.quelleVonMaterial = e => { const qs = e?.ort?.quelle; if (!qs) return null; for (const q of Q) if ((q.material || []).includes(qs)) return q.id; return null; };
/* Steckbriefe: „Waldfibel S. 12–13“ → Heft der Reihe */
const heftName = s => String(s?.quelle || "").replace(/\s*S\..*$/, "").trim();
AB.quelleVonSteckbrief = s => { const h = heftName(s); for (const q of Q) { if ((q.steckbriefe || []).includes(h)) return q.id + (q.hefte ? ":" + h : ""); } return null; };
AB.quelleVonBildsatz = (id, def) => { if (satzQ()[id]) return [satzQ()[id]]; return def?.qs || []; };

/* ausgeblendete Bücher: der Editor setzt AB.buecherAus (Baustein-Verzeichnis); auf den Themenseiten aus dem Speicher gelesen */
AB.buecherAus = AB.buecherAus || (() => { try { return JSON.parse(localStorage.getItem("gsp.abBausteine") || "{}").buecher || []; } catch { return []; } });
/* Bücher mit „standardAus“ sind ausgeblendet, bis man sie im Baustein-Verzeichnis einblendet (Liste buecherAn) */
AB.buecherAn = AB.buecherAn || (() => { try { return JSON.parse(localStorage.getItem("gsp.abBausteine") || "{}").buecherAn || []; } catch { return []; } });
AB.quelleStandardAus = id => !!Q.find(q => q.id === id)?.standardAus;
/* ausgeblendet? Hefte einer Reihe: „bmleh:Waldfibel“ – aus, wenn das Heft oder die ganze Reihe aus ist */
AB.quelleAus = id => { if (!id) return false; const aus = AB.buecherAus?.() || [], h = id.split(":")[0];
  if (aus.includes(id) || (id.includes(":") && aus.includes(h))) return true;
  return AB.quelleStandardAus(h) && !(AB.buecherAn?.() || []).includes(h); };
AB.typBuchAus = t => AB.quelleAus(AB.quelleVonTyp(t));
AB.bildsatzAus = (id, def) => { const qs = AB.quelleVonBildsatz(id, def); return qs.length > 0 && qs.every(AB.quelleAus); };
AB.steckbriefAus = s => AB.quelleAus(AB.quelleVonSteckbrief(s));
AB.materialAus = e => AB.quelleAus(AB.quelleVonMaterial(e));
/* Themen-Bausteine (Bibliothek Fach → Thema): Eintrag aus, wenn sein Typ oder sein Bildersatz zu einem ausgeblendeten Buch gehört */
AB.themenEintragAus = e => AB.typBuchAus(e.typ) || (e.typ === "bildwort" || e.typ === "memory" || e.typ === "domino") && e.d?.satz && AB.bildsatzAus(e.d.satz, AB.bildsaetze?.[e.d.satz]);

/* ---------- Inhalt und Anzahl, aus den Daten gezählt ---------- */
const B = () => AB.B || {};
/* Anzahl der Aufgabenarten eines Bausteins (Auswahlfeld „Aufgabe“/„Modus“ …) */
const arten = d => { const f = (d.f || []).find(x => !x.wenn && x.t === "wahl" && ["modus", "aufgabe", "art", "vorlage", "thema"].includes(x.k)); let o; try { o = typeof f?.o === "function" ? f.o(d.neu ? d.neu() : {}) : f?.o; } catch { } return Array.isArray(o) ? o.length : 0; };
const zaehl = (l, f) => { const m = new Map(); for (const x of l) { const k = f(x); if (k) m.set(k, (m.get(k) || 0) + 1); } return m; };
AB.quelleInhalt = q => {
  const kap = [];   // { name, sub, n, einheit, ziel: { typ } | { samml } | { heft } , grund }
  if (q.blaetter) for (const [g, n] of zaehl(q.blaetter(), x => x.bereich + (x.gruppe ? " · " + x.gruppe : ""))) kap.push({ name: g, n, einheit: "Blatt", ziel: { samml: q.samml?.(g) } });
  if (q.regeln) for (const [g, n] of zaehl(Object.values(AB.REGELN || {}).filter(r => r.q === q.id), r => r.bereich + " · " + r.gruppe)) kap.push({ name: g, n, einheit: "Regel", ziel: { samml: "ab:deutsch/" + g.split(" · ")[0], ans: "Regeln und Übersichten" } });
  if (q.textaufgaben) for (const [g, n] of zaehl(AB.TEXTAUFGABEN || [], a => a[1])) kap.push({ name: g, n, einheit: "Aufgabe", ziel: { samml: q.samml?.(g) } });
  for (const t of q.typen || []) { const d = B()[t]; if (d) kap.push({ name: d.name, sub: q.kapitel?.[t] || "", n: 1, einheit: "Baustein", arten: arten(d), ziel: { typ: t } }); }
  if (q.steckbriefe?.length) { const st = (AB.STECKBRIEFE || []).filter(s => q.steckbriefe.includes(heftName(s)));
    if (q.hefte) for (const h of q.steckbriefe) { const n = st.filter(s => heftName(s) === h).length; if (n) kap.push({ name: h, n, einheit: "Steckbrief", ziel: { heft: q.id + ":" + h, typ: "steckbrief" } }); }
    else for (const [g, n] of zaehl(st, s => s.gruppe || s.themaTitel)) kap.push({ name: g, n, einheit: "Steckbrief", ziel: { typ: "steckbrief" } }); }
  if (q.material?.length) for (const [g, n] of zaehl((AB.materialEintraege?.() || []).filter(e => q.material.includes(e.ort?.quelle)), e => e.ort?.ta || e.ort?.thema || e.ort?.bereich || e.name))
    kap.push({ name: g, n, einheit: "Vorlage", ziel: {} });
  for (const s of q.bildsaetze || []) { const d = AB.bildsaetze?.[s]; if (d) kap.push({ name: "Bilder: " + d.name, sub: q.kapitel?.[s] || "", n: d.items.length, einheit: "Bild", ziel: { satz: s } }); }
  for (const x of q.inhalt || []) kap.push(x);   // von Hand: Kapitel, auch „nicht übernommen“ mit Grund
  return kap;
};
const MZ = { Baustein: "Bausteine", Bild: "Bilder", Vorlage: "Vorlagen", Steckbrief: "Steckbriefe", Blatt: "Blätter", Aufgabe: "Aufgaben", Regel: "Regeln", Karte: "Karten" };
AB.mehrzahl = (n, e) => n + " " + (n === 1 ? e : MZ[e] || e);
/* kurze Zusammenfassung für die Karte: „12 Bausteine · 1 Bildersatz“ */
const REIHE = ["Blatt", "Aufgabe", "Regel", "Karte", "Baustein", "Steckbrief", "Vorlage", "Bild"];
AB.quelleUmfang = q => { const s = new Map(); for (const k of AB.quelleInhalt(q)) if (k.n && !k.grund) s.set(k.einheit, (s.get(k.einheit) || 0) + k.n);
  return [...s].sort((a, b) => REIHE.indexOf(a[0]) - REIHE.indexOf(b[0])).map(([e, n]) => AB.mehrzahl(n, e)).join(" · "); };
AB.quelleHatInhalt = q => AB.quelleInhalt(q).some(k => k.n && !k.grund);

/* ---------- Die Quellen ---------- */
AB.quelle({ id: "lkb", bild: "bilder/buecher/lkb.webp", cover: "Schul­gärten", fach: "schulgarten", farbe: "#8a1f4e", kurz: "Schulgärten anlegen, pflegen, nutzen", titel: "Schulgärten anlegen, pflegen, nutzen (mit Materialband)",
  autoren: "Lehnert, Köhler, Benkowitz (Hrsg.)", verlag: "Ulmer", jahr: "2016", pdf: "literatur/schulgarten/lkb.pdf",
  text: "Handbuch der Pädagogischen Hochschule Karlsruhe zu Anlage, Pflege und Nutzung von Schulgärten: Gemüse, Kräuter, Obst, Blumen, Lebensräume, Nützlinge und Gartenjahr, dazu ein Materialband mit Kopiervorlagen. Die Bausteine übernehmen die Sachinhalte und Tabellen des Buchs als Aufgaben.",
  typen: ["gemuese", "saatgut", "ernte", "nuetzlinge", "kraeuter", "obst", "blumen", "klettern", "faerben", "lebensraum", "gartenjahr", "hochbeet"], bildsaetze: ["gartengeraete"],
  kapitel: { gemuese: "Kap. 2.4, 2.10 · S. 39–47, 67", saatgut: "Kap. 2.6 · S. 50–58", ernte: "Kap. 2.5 · S. 47–50", nuetzlinge: "Kap. 2.9, 5.2–5.4 · S. 64–67, 120–127",
    kraeuter: "Kap. 4.2.2, 4.2.8, 5.1 · S. 91–97, 115–119", obst: "Kap. 4.2.3–4.2.4 · S. 97–105", blumen: "Kap. 4.2.7 · S. 109–115", klettern: "Kap. 4.2.6 · S. 107–110",
    faerben: "Kap. 4.2.5 · S. 105–107", lebensraum: "Kap. 4.1 · S. 78–90", gartenjahr: "Kap. 6.7.2 · S. 159–161", hochbeet: "Kap. 3.1 · S. 70–72", gartengeraete: "Kap. 2.2 · S. 29–31" } });

AB.quelle({ id: "tpw", bild: "bilder/buecher/tpw.webp", cover: "Am Wasser", fach: "sachunterricht", farbe: "#1f6f8b", kurz: "Tiere und Pflanzen am Wasser", titel: "Tiere und Pflanzen am Wasser",
  autoren: "Thomas Gretler", verlag: "Kosmos", jahr: "2023",
  text: "Naturführer mit über 400 Artporträts von Tieren und Pflanzen an Bächen, Flüssen, Seen und Teichen. Die Steckbriefe stehen im Baustein „Steckbrief“ und als Bildersätze für „Bild und Wort“ und Memory; dazu Wer lebt wo?, Beschriften der Klappen-Zeichnungen, Pflanzenzonen, Von der Quelle zur Mündung und Biber–Bisam–Nutria unter Sachunterricht → Am und im Wasser.",
  steckbriefe: ["Tiere und Pflanzen am Wasser"],
  typen: ["werlebtwo", "aufbaubild", "pflanzenzonen", "flusslauf", "nager"],
  bildsaetze: ["gw-teich", "gw-voegel-see", "gw-insekten", "gw-fische-bach", "gw-strand", "gw-ufer", "gw-saeuger", "gw-amphibien"],
  kapitel: { werlebtwo: "Artporträts · S. 56–301", aufbaubild: "Umschlagklappen · S. 321–322", pflanzenzonen: "Pflanzenzonen · S. 15–16", flusslauf: "Fließgewässer · S. 24–31", nager: "Säugetiere · S. 56–61",
    "gw-teich": "Artporträts", "gw-voegel-see": "S. 64–119", "gw-insekten": "S. 210–235", "gw-fische-bach": "S. 130–143", "gw-strand": "S. 156–209, 298–301", "gw-ufer": "S. 244–295", "gw-saeuger": "S. 56–63", "gw-amphibien": "S. 120–129" } });

AB.quelle({ id: "wfd", cover: "Was fliegt denn da?", fach: "sachunterricht", farbe: "#3f7f3a", kurz: "Was fliegt denn da?", titel: "Was fliegt denn da?",
  autoren: "Holger Haag", verlag: "Kosmos", jahr: "2022",
  text: "Kindernaturführer mit 82 heimischen Vögeln. Die Steckbriefe mit den Zeichnungen stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Was fliegt denn da?"] });

AB.quelle({ id: "wpi", cover: "Welcher Pilz ist das?", fach: "sachunterricht", farbe: "#9c5a2c", kurz: "Welcher Pilz ist das?", titel: "Welcher Pilz ist das?",
  autoren: "Bärbel Oftring", verlag: "Kosmos", jahr: "2022",
  text: "Kindernaturführer mit 82 heimischen Pilzen. Die Steckbriefe mit Zeichnungen und Fotos stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Welcher Pilz ist das?"] });

AB.quelle({ id: "wst", cover: "Welcher Stein ist das?", fach: "sachunterricht", farbe: "#5b6b7c", kurz: "Welcher Stein ist das?", titel: "Welcher Stein ist das?",
  autoren: "Rupert Hochleitner", verlag: "Kosmos", jahr: "2023",
  text: "Kindernaturführer mit 78 Mineralien, Edelsteinen, Gesteinen und Fossilien. Die Steckbriefe mit Fotos stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Welcher Stein ist das?"] });

AB.quelle({ id: "wgv", cover: "Welcher Gartenvogel ist das?", fach: "sachunterricht", farbe: "#b5532e", kurz: "Welcher Gartenvogel ist das?", titel: "Welcher Gartenvogel ist das?",
  autoren: "Holger Haag", verlag: "Kosmos", jahr: "2024",
  text: "Kindernaturführer mit 82 Gartenvögeln. 60 davon stehen auch in „Was fliegt denn da?“, die übrigen 22 als eigene Steckbriefe im Baustein „Steckbrief“.",
  steckbriefe: ["Welcher Gartenvogel ist das?"] });

AB.quelle({ id: "kda", cover: "Was krabbelt denn da?", fach: "sachunterricht", farbe: "#4a86b5", kurz: "Was krabbelt denn da?", titel: "Was krabbelt denn da?",
  autoren: "Bärbel Oftring", verlag: "Kosmos", jahr: "2022",
  text: "Kindernaturführer mit 82 Insekten, Spinnen, Asseln und Tausendfüßern. Die Steckbriefe mit den Zeichnungen stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Was krabbelt denn da?"] });

AB.quelle({ id: "tpf", cover: "Tier- und Pflanzenführer", fach: "sachunterricht", farbe: "#c8763a", kurz: "Tier- und Pflanzenführer", titel: "Tier- und Pflanzenführer",
  autoren: "Anita van Saan, Holger Haag, Bärbel Oftring", verlag: "Kosmos", jahr: "2022",
  text: "Kindernaturführer mit 211 Tieren, Pflanzen und Pilzen aus Stadt, Wiese, Wald und Gewässer. Die Steckbriefe mit den Zeichnungen stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Tier- und Pflanzenführer"] });

AB.quelle({ id: "wbl", cover: "Was blüht denn da?", fach: "sachunterricht", farbe: "#b8527a", kurz: "Was blüht denn da?", titel: "Was blüht denn da?",
  autoren: "Ursula Stichmann-Marny", verlag: "Kosmos", jahr: "2022",
  text: "Kindernaturführer mit 82 heimischen Blumen und Kräutern. Die Steckbriefe mit den Zeichnungen stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Was blüht denn da?"] });

AB.quelle({ id: "wba", cover: "Welcher Baum ist das?", fach: "sachunterricht", farbe: "#5b7f3a", kurz: "Welcher Baum ist das?", titel: "Welcher Baum ist das?",
  autoren: "Holger Haag", verlag: "Kosmos", jahr: "2022",
  text: "Kindernaturführer mit 82 Bäumen und Sträuchern. Die Steckbriefe mit den Zeichnungen stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Welcher Baum ist das?"] });

AB.quelle({ id: "wes", cover: "Welche essbare Pflanze ist das?", fach: "sachunterricht", farbe: "#a8622a", kurz: "Welche essbare Pflanze ist das?", titel: "Welche essbare Pflanze ist das?",
  autoren: "Katrin Hecker", verlag: "Kosmos", jahr: "2024",
  text: "Kindernaturführer mit 27 essbaren Wildpflanzen und Rezepten. Die Steckbriefe mit den Zeichnungen stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Welche essbare Pflanze ist das?"] });

AB.quelle({ id: "wsr", cover: "Welcher Stern ist das?", fach: "sachunterricht", farbe: "#2b3f7d", kurz: "Welcher Stern ist das?", titel: "Welcher Stern ist das?",
  autoren: "Susanne und Thorsten Dambeck", verlag: "Kosmos", jahr: "2022",
  text: "Kindernaturführer mit Sternbildern, Planeten, Galaxien und Raumfahrt. Die 75 Steckbriefe mit Zeichnungen und Fotos stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Welcher Stern ist das?"] });
AB.quelle({ id: "wsm", cover: "Welcher Schmetterling ist das?", fach: "sachunterricht", farbe: "#c4622d", kurz: "Welcher Schmetterling ist das?", titel: "Welcher Schmetterling ist das?",
  autoren: "Jens Poschadel", verlag: "Kosmos", jahr: "2023",
  text: "Kindernaturführer mit Tagfaltern und Nachtfaltern, nach Flügelfarben geordnet. Die 84 Steckbriefe mit Fotos von Faltern, Raupen und Puppen stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Welcher Schmetterling ist das?"] });
AB.quelle({ id: "wtp", cover: "Welche Tierspur ist das?", fach: "sachunterricht", farbe: "#7a5a35", kurz: "Welche Tierspur ist das?", titel: "Welche Tierspur ist das?",
  autoren: "Anna Linstadt", verlag: "Kosmos", jahr: "2020",
  text: "Kindernaturführer mit Trittsiegeln, Losung, Fraßspuren, Nestern und Netzen. Die 54 Steckbriefe zeigen jedes Tier mit seinen Spuren und stehen im Baustein „Steckbrief“.",
  steckbriefe: ["Welche Tierspur ist das?"] });

AB.quelle({ id: "kintsch", cover: "Schall – was ist das?", fach: "sachunterricht", farbe: "#3b6ea8", kurz: "KiNT-Box „Schall – was ist das?“", titel: "Die KiNT-Boxen, Paket 3: Schall – was ist das?",
  autoren: "Angela Jonen, Inka Nachtigäller, Stefanie Baumann, Kornelia Möller", verlag: "Spectra-Verlag", jahr: "2008",
  text: "Klassenkiste zum Thema Schall. Aus den Sachinformationen stammen die Bausteine unter Sachunterricht → Schall und Hören.",
  typen: ["schallweg", "wasschwingt", "gewitter", ...["ohrbild", "stationen"].filter(t => AB.B[t])],
  kapitel: { schallweg: "Wie wir hören · S. 15–16", wasschwingt: "Wie entstehen Töne? · S. 12", gewitter: "Braucht Schall Zeit? · S. 16–17", ohrbild: "Das menschliche Ohr · S. 15", stationen: "Stationskarten · S. 166–181" } });

AB.quelle({ id: "taenzer14", cover: "Zeit", fach: "sachunterricht", farbe: "#8a5a2b", kurz: "Unterrichtsvorschläge zum Inhaltsbereich „Zeit“", titel: "Sachunterricht vielperspektivisch planen. Unterrichtsvorschläge zum Inhaltsbereich „Zeit“",
  autoren: "Sandra Tänzer, Claudia Schomaker, Eva Heran-Dörr (Hrsg.)", verlag: "Klinkhardt", jahr: "2014",
  text: "Planungsbuch zum Thema Zeit. Daraus stammen die Bausteine unter Sachunterricht → Zeit erleben und messen; die Zeichnungen sind eigene.",
  typen: ["zeitschaetzen", "meintag", "uhrerfinden"], bildsaetze: ["uhren"],
  kapitel: { zeitschaetzen: "Messgeräte der Zeit · S. 151, 154", meintag: "Umgang mit Zeit · S. 62, 97, 102", uhrerfinden: "Messgeräte der Zeit · S. 152–156", uhren: "Messgeräte der Zeit · S. 139–144" } });

AB.quelle({ id: "krautter16", cover: "Unser Ort", fach: "sachunterricht", farbe: "#4a6b52", kurz: "Unser Ort verändert sich", titel: "Unser Ort verändert sich – Erkundung und Analyse stadtgeographischer Prozesse",
  autoren: "Yvonne Krautter", verlag: "Klinkhardt", jahr: "2016",
  text: "Kapitel aus „Die geographische Perspektive konkret“ (S. 118–127). Daraus stammen die Aufgabenformate der Bausteine unter Sachunterricht → Unser Ort verändert sich; die Zeichnungen sind eigene.",
  typen: ["ortspuren", "ortstrasse", "fruehheute", "viertelplanen"],
  kapitel: { ortspuren: "Spurensuche · S. 121", fruehheute: "Bildpaare · S. 122", ortstrasse: "Geschäfte kartieren · S. 124", viertelplanen: "Stadtviertel planen · S. 125–126" } });

AB.quelle({ id: "khm", bild: "bilder/buecher/khm.webp", cover: "Märchen, Fabeln & Sagen", fach: "deutsch", farbe: "#6b4a9a", kurz: "Lernwerkstatt Märchen, Fabeln & Sagen (Kohl)", titel: "Lernwerkstatt Märchen, Fabeln & Sagen",
  autoren: "Frank Heitmann", verlag: "Kohl-Verlag", jahr: "2008", pdf: "literatur/deutsch/khm.pdf",
  text: "Aus dem Rate- und Paarungsspiel „Wer wird Märchen(rätsel)könig?“ stammt der Baustein „Märchenrätsel“: 36 Inhaltskarten mit den passenden Titelkarten (Anfangsbuchstaben, ganzer Titel oder beides) als Ausschneidebogen – Texte wörtlich, Druckfehler der Vorlage berichtigt. Außerdem die Fabel „Der Löwe und die Maus“ als Vorlage im Baustein „Geschichte ordnen“ (S. 33).",
  typen: ["maerchenraetsel"],
  kapitel: { maerchenraetsel: "Wer wird Märchen(rätsel)könig? · S. 5–13" } });

AB.quelle({ id: "mia", bild: "bilder/buecher/mia.webp", cover: "Mieze Mia", fach: "mathe", farbe: "#e07b24", kurz: "Mathe mit Mieze Mia (Mal-Bus)", titel: "Mathe mit Mieze Mia – Mia fährt den Mal-Bus 1 und weitere Hefte",
  autoren: "Florian Emrich", verlag: "ZUM-Wiki", jahr: "", pdf: "literatur/mathe/mia4.pdf",
  text: "Kleine Arbeitshefte (CC BY-SA 4.0) zum Einmaleins. Aus „Mia fährt den Mal-Bus 1“ und „Mia rechnet Mal mit großen Zahlen“ stammt der Baustein „Mal-Bus“: ausrechnen, Randzahlen finden, Kreuz und quer, Zahlen verloren, eine Zahl fehlt ganz – jede Aufgabe mit genau einer Lösung. Die Heftseiten selbst stehen als Druckvorlagen in den Themen Einmaleins und Halbschriftliches Rechnen.",
  typen: ["malbus"],
  kapitel: { malbus: "Mal-Bus 1 · S. 1–14; Große Zahlen · S. 2–6" } });

AB.quelle({ id: "bmleh", bild: "bilder/buecher/bmleh.webp", stapel: true, cover: "Fibeln", fach: "sachunterricht", farbe: "#2e7d32", kurz: "Broschüren des Landwirtschaftsministeriums", titel: "Fibeln des Bundeslandwirtschaftsministeriums",
  autoren: "BMLEH / BMEL", verlag: "Berlin", jahr: "2019–2025", hefte: true,
  text: "Kostenlose Kinderfibeln zu Wald, Gewässern, Garten, Landwirtschaft, Lebensmitteln und Haustieren. Ihre Steckbriefe stehen im Baustein „Steckbrief“ und als Bildersätze; jedes Heft lässt sich einzeln ausblenden.",
  steckbriefe: ["Waldfibel", "Gewässerfibel", "Gartenfibel", "Landfibel", "Leckerfibel", "Haustierfibel"] });

AB.quelle({ id: "bzfe", bild: "bilder/buecher/bzfe.webp", stapel: true, cover: "BZfE", fach: "sachunterricht", farbe: "#d9822b", kurz: "Material des Bundeszentrums für Ernährung", titel: "Unterrichtsmaterial des Bundeszentrums für Ernährung (BZfE)",
  autoren: "BZfE in der BLE", verlag: "Bonn", jahr: "2017–2026",
  text: "Hefte und Missionen zur Ernährungsbildung (Obst und Gemüse, Getreide, Trinken, Milch, Saison). Zeichnungen und Fotos unter CC BY-NC-SA 4.0.",
  typen: ["saisonkalender", "zucker"], bildsaetze: ["obst-zeichnungen", "gemuese-zeichnungen", "getreideprodukte"],
  kapitel: { saisonkalender: "Obst der Saison", zucker: "Clevere Durstlöscher", "obst-zeichnungen": "Mein Obst- und Gemüsetag", "gemuese-zeichnungen": "Mein Obst- und Gemüsetag", getreideprodukte: "Mein Getreidetag" } });

AB.quelle({ id: "bwgs", bild: "bilder/buecher/bwgs.webp", cover: "Basis­wissen Deutsch", fach: "deutsch", farbe: "#1d4f9c", kurz: "Basiswissen Grundschule Deutsch", titel: "Basiswissen Grundschule Deutsch – Zusatzmaterial",
  autoren: "", verlag: "Duden", jahr: "",
  text: "100 Arbeitsblätter mit Lösungen, zwei Tests und Merkblätter zu Lesen, Schreiben, Rechtschreibung und Sprache untersuchen. Jedes Blatt ist aus echten Bausteinen nachgebaut und steht unter Deutsch in der Sammlung „Arbeitsblätter“ seines Bereichs.",
  bildsaetze: ["bwgs-anlaute", "bwgs-aeu", "bwgs-ks", "bwgs-zusammen"],
  blaetter: () => [...(AB.BWGS || []).filter(x => (x.q || "bwgs") === "bwgs"), ...(AB.BWGS_KLASSE || [])], samml: g => { const b = g.split(" · ")[0]; return b === "Lernen planen" ? "ab:material/" + b : "ab:deutsch/" + b; } });

AB.quelle({ id: "gsg", bild: "bilder/buecher/gsg.webp", cover: "Grund­schul­gram­matik", fach: "deutsch", farbe: "#d35400", kurz: "Die Grundschulgrammatik", titel: "Die Grundschulgrammatik",
  autoren: "Holzwarth-Raether, Müller-Wolfangel", verlag: "Duden", jahr: "2013",
  text: "Nachschlage-Grammatik für Kinder ab Klasse 2: Wortarten, Wortbildung und Satzbildung mit Bildern und Beispielgeschichten. Daraus stammen die Merkkästen der Deutsch-Bausteine, die Regeln und Fachbegriffe in den Sammlungen, die Sachinfo und Bilder der Themenseiten zur Grammatik.",
  regeln: true, blaetter: () => (AB.BWGS || []).filter(x => x.q === "gsg"), samml: g => "ab:deutsch/" + g.split(" · ")[0],
  inhalt: [{ name: "Sachinfo und Bilder im Portal", grund: "Themenseiten Nomen, Verben, Adjektive, Pronomen, Kleine Wortarten, Wortfamilien, Satzglieder, Satzarten, Satzgefüge" },
    { name: "Fachbegriffe", grund: "Merkblätter und Übungen; Nachschlagen im Menü" },
    { name: "Beispielsätze und -wörter der Kapitel", grund: "Auswahl „Duden Grammatik: …“ in den Bausteinen Satzglieder, Wortarten, Zeitformen, Nomen, Adjektive steigern, Verben konjugieren, Sätze ordnen, Satzarten und Satzzeichen" }] });


AB.quelle({ id: "gwb", bild: "bilder/buecher/gwb.webp", cover: "Grund­schul­wörter­buch", fach: "deutsch", farbe: "#c0392b", kurz: "Das Grundschulwörterbuch", titel: "Das Grundschulwörterbuch",
  autoren: "", verlag: "Duden", jahr: "2012",
  text: "Wörterbuch für die Grundschule mit rund 6000 Stichwörtern. Daraus stammen die echten Seitenzahlen der Wörterbuch-Aufgaben, die Wortfelder („Sag es besser!“), die Merkwörter und die schwierigen Verbformen.",
  regeln: true,
  inhalt: [{ name: "Wörterverzeichnis (S. 8–201)", grund: "Seitenzahlen und Wörter der Aufgaben im Baustein „Im Wörterbuch nachschlagen“ (auch steht nach … und vor …, Haupteintrag, Wort zerlegen, schwieriger Anfang); Artikel und Mehrzahl für eigene Nomen im Baustein „Nomen“" },
    { name: "Merkwörter (S. 206–207)", grund: "Wortlisten für Suchsel, Rätsel und andere Wort-Bausteine" },
    { name: "Sag es besser! (S. 208–215)", grund: "Wortfelder im Baustein „Wortfeld“, als Wortspeicher in „Schreibplan“ und „Sätze umschreiben“" },
    { name: "Schwierige Verbformen (S. 216–222)", grund: "Verbformen für eigene Eingaben bei Zeitformen und Konjugieren; Karten „Schwierige Verbformen“ in der Sammlung Sprache untersuchen (Regeln und Übersichten)" },
    { name: "Fachbegriffe (S. 256)", grund: "Fachbegriffe Konsonant und Synonym" }] });

AB.quelle({ id: "ssf", bild: "bilder/buecher/ssf.webp", cover: "So schreibe ich fehler­frei", fach: "deutsch", farbe: "#2b8a3e", kurz: "So schreibe ich fehlerfrei", titel: "So schreibe ich fehlerfrei in der Grundschule",
  autoren: "Holzwarth-Raether, Neidthardt", verlag: "Duden", jahr: "2016",
  text: "Übungsheft zu fünf Rechtschreibstrategien: Mitsprechen, Nachdenken, Merken, Nachschlagen und Kontrollieren, mit Diktaten. Die Übungen stehen als fertige Blätter bei Deutsch → Rechtschreiben, die Nachschlage-Übungen im Baustein „Im Wörterbuch nachschlagen“, die Strategien des Hefts im Baustein „Rechtschreibstrategien“.",
  regeln: true,
  inhalt: [{ name: "Merkkästen (Strategien, Verlängern und Ableiten, Nachschlagen)", grund: "Feld „Merkkasten“ bei Rechtschreib-Forscher, Rechtschreibstrategien, Abschreibtext und Im Wörterbuch nachschlagen; auch als Regeln in der Sammlung Rechtschreiben" },
    { name: "Fachbegriffe (S. 78)", grund: "Umlaut, Personalform, Wortbausteine und weitere Namen im Fachbegriffe-Merkblatt" },
    { name: "Die fünf Strategien (S. 4)", grund: "Baustein „Rechtschreibstrategien“ → Die fünf Strategien (Duden), mit eigenen Zeichen" },
    { name: "Üben mit Merkzetteln und der Lernkartei (S. 37, 40)", grund: "Sammlung Rechtschreiben → Arbeitsblätter, Chip Merken: leere Zettel und Karteikarten zum Ausschneiden" },
    { name: "Übungsseiten und Diktate", grund: "Sammlung Rechtschreiben → Arbeitsblätter (Chips Mitsprechen, Nachdenken, Merken, Nachschlagen, Kontrollieren, Diktate)" },
    { name: "Nachschlagen (S. 48, 49, 52)", grund: "Baustein „Im Wörterbuch nachschlagen“" },
    { name: "Nachschlagen (S. 46, 50, 56, 57) und S. 23", grund: "Blätter in der Sammlung Rechtschreiben → Arbeitsblätter (Chip Nachschlagen bzw. Nachdenken)" },
    { name: "Seiten, die an Bildern des Hefts hängen", grund: "nicht übernommen (S. 8, 9, 13, 16, 27, 47, 51, 55, 58, 59, 69)" }] });

AB.quelle({ id: "mmg", bild: "bilder/buecher/mmg.webp", cover: "Mach mit! Gram­matik", fach: "deutsch", farbe: "#e67e22", kurz: "Mach mit! Grammatik 3./4. Klasse", titel: "Mach mit! Eltern-Kind-Lerntraining Grammatik 3./4. Klasse",
  autoren: "Clausen, Raab (Hrsg.)", verlag: "Duden", jahr: "2012",
  text: "25 Trainingsrunden mit je acht kurzen Aufgaben zu Wortarten, Satzlehre, Wortfamilien und Wortfeldern sowie Vokalen, Konsonanten und Doppellauten, jeweils mit ein bis drei Sternen. Die Aufgaben stehen als Kurzaufgaben in den Sammlungen „Arbeitsblätter“ von Sprache untersuchen und Rechtschreiben.",
  inhalt: [{ name: "200 Aufgaben der Trainingsrunden", grund: "Sammlungen Sprache untersuchen und Rechtschreiben → Arbeitsblätter → Kurzaufgaben (nach Thema, Sterne-Filter)" },
    { name: "Sprachrätsel (S. 21, 37, 53, 73, 83, 89, 101)", grund: "fertige Blätter, Chip „Rätsel“ in Sprache untersuchen und Rechtschreiben" },
    { name: "Spielideen (S. 9–11)", grund: "Themenseiten, Abschnitt „Spiele und Methoden“" },
    { name: "Bilderrätsel, Gitterrätsel, Wissensfragen, Basteln, Rezepte, Spiele", grund: "nicht übernommen" }] });

AB.quelle({ id: "dta", bild: "bilder/buecher/dta.webp", cover: "Text­aufgaben 4", fach: "mathe", farbe: "#c0392b", kurz: "Textaufgaben 4. Klasse", titel: "Textaufgaben 4. Klasse",
  autoren: "", verlag: "Duden", jahr: "",
  text: "Wissen, Üben und Testen zu Textaufgaben mit Zahlen, Geld, Längen, Gewichten, Rauminhalten und Zeit. Steht in Mathe unter „Textaufgaben“ der Bereiche Rechnen, Größen und Messen und Sachrechnen.",
  textaufgaben: true, material: ["Duden – Textaufgaben 4. Klasse"],
  samml: k => ({ "Zahlenrätsel und Anzahlen": "ta:sachrechnen", "Lösungshilfen": "ta:sachrechnen", "Abschlusstest": "ta:sachrechnen" })[k] || "ta:groessen" });

AB.quelle({ id: "dre", standardAus: true, bild: "bilder/buecher/dre.webp", cover: "150 Rechen­übungen", fach: "mathe", farbe: "#1b8fd0", kurz: "150 Rechenübungen 2. bis 4. Klasse", titel: "150 Rechenübungen – Regeln und Aufgaben zum Üben, 2. bis 4. Klasse",
  autoren: "", verlag: "Duden", jahr: "2011",
  text: "150 Übungen mit kurzen Regeln in Merkkästen zu Zahlen, Grundrechenarten, Mustern, Größen und Sachaufgaben, nach Klassenstufen geordnet. Jede Buchseite ist ein fertiges Blatt (Merkkasten und Übungen) in der Mathe-Sammlung „Arbeitsblätter“ des passenden Bereichs.",
  blaetter: () => AB.DRE || [], samml: g => "ab:mathe/" + g.split(" · ")[0],
  inhalt: [{ name: "Vorwort und Lerntipps (S. 8–13)", grund: "für Eltern und Kinder – kein Arbeitsblatt" }, { name: "Lösungen (S. 140–159)", grund: "stecken in den Lösungsblättern der Bausteine" }] });

if (AB.JOJO) AB.quelle(AB.JOJO.quelle); // Jo-Jo Mathe 3, nur mit Code: jojo-mathe.js
if (AB.SYMMETRIE) AB.quelle({ id: "siemsym", cover: "Symmetrie", fach: "mathe", farbe: "#2f7f8f", kurz: "Symmetrie (Siemens Stiftung)", titel: "Symmetrie: Schubsymmetrie, Geobrett und Burg",
  autoren: "", verlag: "Siemens Stiftung", jahr: "2015",
  text: "Arbeitsblätter zum Verschieben, Drehen und Spiegeln (CC BY-SA 4.0), für das Arbeitsblatt bearbeitet. Stehen in Mathe unter Raum und Form.",
  typen: ["symgeo", "symband", "symthron", "symburg"],
  kapitel: { symgeo: "Symmetrieübungen mit dem Geobrett · S. 1–7", symband: "Schubsymmetrie · S. 3, 5–6", symthron: "Schubsymmetrie · S. 2, 4–6", symburg: "Wir bauen eine symmetrische Burg · S. 1–5" } });
if (AB.PG) AB.quelle(AB.PG.quelle); // Praxis Grundschule 4/2025, nur mit Code: praxis-grundschule.js
})();
