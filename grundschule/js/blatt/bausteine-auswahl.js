/* Was in der Bausteinliste steht (Durchsicht vom 23.12.2026, Begründungen: plan/ORDNUNG_BAUSTEINE.md).
   Hier wird nur ausgeblendet und umbenannt, nie gelöscht: Der Bausteintyp bleibt da, damit gespeicherte Blätter,
   Favoriten (sie merken sich die Stelle in der Themenliste) und fertige Arbeitsblätter weiter funktionieren.
   DOPPELT/WEG: ganze Bausteine. THEMEN: Fach|Thema → { weg: Einträge, die fehlen; neu: alter Name → [neuer Name, zusätzliche Suchwörter] }.
   Zusammengelegt heißt: ein Eintrag, die übrigen Fassungen stehen rechts in den Einstellungen. */
(() => {
"use strict";
const { B } = AB;
const WEG = ["geheimschrift", "buchstabensalat", "umrisse", "suchsel", "scheinwirklich"];
const DOPPELT = ["karte"];   // steht als „Karte und Plan“ unter „Pläne und Karten“
const BW = ["Bilder beschriften", "Lückenwörter", "Memory-Kärtchen"], BW_SUCH = "beschriften lückenwörter memory kärtchen verbinden";
const THEMEN = {
  "sachunterricht|obst-gemuese": { weg: ["Obst: ", "Gemüse: "].flatMap(v => BW.map(n => v + n)),
    neu: { "Obst: Bild und Wort verbinden": ["Obst: Bild und Wort", BW_SUCH], "Gemüse: Bild und Wort verbinden": ["Gemüse: Bild und Wort", BW_SUCH] } },
  "sachunterricht|getreide-brot": { weg: BW, neu: { "Bild und Wort verbinden": ["Bild und Wort", BW_SUCH] } },
  "sachunterricht|saison-region": { weg: ["Saisonkalender: Gemüse"], neu: { "Saisonkalender: Obst": ["Saisonkalender", "obst gemüse"] } },
  "sachunterricht|wald": { weg: ["Anleitung: Wald-Bingo", "Anleitung: Wald-Memory", "Anleitung: Naturschatzkiste", "Anleitung: Waldalphabet", "Anleitung: Barfußpfad", "Wald-Bingo: 4 kleine Karten (3 × 3)", "Naturentdecker: Schilder für die Tüten"],
    neu: { "Anleitung: Wir werden Naturentdecker": ["Spielanleitungen für den Wald", "naturentdecker bingo memory naturschatzkiste waldalphabet barfußpfad"], "Wald-Bingo: Karten": ["Wald-Bingo", "karten"], "Naturentdecker: Aktionskarten": ["Naturentdecker: Karten und Schilder", "aktionskarten tüten"] } },
  "sachunterricht|gewaesser": { weg: ["Wer lebt wo? Einsortieren", "Wer lebt wo? Verbinden", "Vogel beschriften", "Insekt beschriften", "Schnecke beschriften", "Pflanzen den Zonen zuordnen", "Fluss: Merkmale ankreuzen", "Oberlauf oder Unterlauf?", "Leitfische ordnen", "Tiere und Pflanzen: Memory"],
    neu: { "Wer lebt wo? Ankreuzen": ["Wer lebt wo?", "ankreuzen einsortieren verbinden"], "Aufbau einer Pflanze beschriften": ["Pflanze, Vogel, Insekt, Schnecke beschriften", "aufbau"], "Pflanzenzonen am See": ["Pflanzenzonen am See", "pflanzen den zonen zuordnen"],
      "Von der Quelle zur Mündung: ordnen": ["Von der Quelle zur Mündung", "fluss ordnen merkmale oberlauf unterlauf leitfische"], "Tiere und Pflanzen: Bild und Wort": ["Tiere und Pflanzen: Bild und Wort", BW_SUCH] } },
  "sachunterricht|luft": { weg: ["Einatmen und Ausatmen", "Was denkt ihr? Leeres Glas", "Was denkt ihr? Strohhalm"],
    neu: { "Woraus besteht die Luft?": ["Woraus besteht die Luft?", "einatmen ausatmen atem"], "Was denkt ihr? Wind": ["Was denkt ihr?", "wind leeres glas strohhalm"] } },
  "sachunterricht|wasser": { weg: ["Mein Modell: Pfütze", "Mein Modell: Nasse Tafel", "Mein Modell: Kalte Dose", "Was denkt ihr? Pfütze", "Was denkt ihr? Regen"],
    neu: { "Mein Modell: Regen": ["Mein Modell", "regen pfütze nasse tafel kalte dose"], "Was denkt ihr? Kalte Dose": ["Was denkt ihr?", "kalte dose pfütze regen"] } },
  "sachunterricht|schwimmen-sinken": { neu: { "Was denkt ihr? Schiff": ["Was denkt ihr?", "schiff"] } },
  "sachunterricht|schall": { weg: ["Was schwingt? Ankreuzen"], neu: { "Was schwingt? Verbinden": ["Was schwingt?", "verbinden ankreuzen"] } },
  "sachunterricht|zeit-kalender": { weg: ["Mein Tag als Streifen", "Uhren: Bild und Wort verbinden", "Uhren: Memory"],
    neu: { "Mein Tag als Kreis": ["Mein Tag", "kreis streifen tagesablauf"], "Uhren: Namen darunterschreiben": ["Uhren: Bild und Wort", BW_SUCH] } },
  "sachunterricht|plaene-karten": { weg: ["Schatzkarte: bessere Karte"], neu: { "Schatzkarte: erste Karte": ["Schatzkarte", "erste karte bessere karte"] } },
  "sachunterricht|ortsgeschichte": { neu: { "Früher und heute vergleichen": ["Früher und heute vergleichen", "bilder eigene fotos"] } },
  "sachunterricht|frueher-heute": { weg: ["Früher und heute: Bilder", "Früher und heute: eigene Fotos"] },   // gleicher Baustein wie in „Unser Ort verändert sich“
  "deutsch|brief": { weg: ["Was stimmt hier nicht? Förmlicher Brief"], neu: { "Was stimmt hier nicht? Brief an Oma": ["Was stimmt hier nicht?", "brief oma förmlich bürgermeisterin"] } },
  "deutsch|handschrift": { weg: ["Gleicher Schwung: üben wie o", "Gleicher Schwung: üben wie n", "Gleicher Schwung: üben wie w"], neu: { "Gleicher Schwung: sortieren": ["Gleicher Schwung", "sortieren üben wie o n w"] } },
  "deutsch|rechtschreibstrategien": { weg: ["Haus und Garage: ie oder i"], neu: { "Haus und Garage: Hüte und Hütte": ["Haus und Garage", "hüte hütte ie oder i doppelkonsonant"] } },
  "deutsch|lesen-lernen": { weg: ["Blitzlesen: In jedem Satz ist ein Wort zu viel (Mo im Wunderwald)"] },   // jetzt Satzauswahl in „Stolperwörter“
  "schulgarten|gartengeraete": { weg: ["Bilder beschriften", "Zum Wort zeichnen", "Richtiges Bild einkreisen", "Richtiges Wort ankreuzen", "Fehlende Buchstaben", "Bildkarten"],
    neu: { "Bild und Wort verbinden": ["Bild und Wort", BW_SUCH + " zeichnen einkreisen ankreuzen fehlende buchstaben"], "Memory-Kärtchen": ["Memory- und Bildkarten", "kärtchen"] } },
  "schulgarten|gemueseanbau": { weg: ["Wer darf daneben wachsen?", "Nachbarschaftstabelle ausfüllen"], neu: { "Gute oder schlechte Nachbarn?": ["Gute oder schlechte Nachbarn?", "mischkultur nachbarschaftstabelle daneben"] } },
  "schulgarten|saatgut-vermehrung": { weg: ["Okulieren: Bilder ordnen", "Okulieren: Bilder und Texte zuordnen", "Saatgut gewinnen: Reihenfolge", "Kopfsteckling: Reihenfolge", "Steckholz: Reihenfolge", "Wie wird die Pflanze vermehrt?", "Begriffe erklären"],
    neu: { "Entwicklungszyklus ordnen": ["Schritte ordnen: Samen und Stecklinge", "entwicklungszyklus saatgut gewinnen kopfsteckling steckholz reihenfolge"] } },
  "schulgarten|kraeuter-wildpflanzen": { weg: ["Zu welcher Gruppe gehört das Kraut?", "Kräuterspirale beschriften", "Kräuterturm bauen: Reihenfolge", "Pesto zubereiten: Reihenfolge", "Begriffe erklären"],
    neu: { "Kräuterspirale bauen: Reihenfolge": ["Schritte ordnen: Kräuterspirale und Pesto", "kräuterturm bauen zubereiten reihenfolge"] } },
  "schulgarten|obst-beeren": { weg: ["Spindelbusch oder Hochstamm?", "Welche Fruchtform ist das?", "Vitamin C berechnen"] },
  "schulgarten|blumen-zierpflanzen": { weg: ["Was ist das Besondere?"] },
  "schulgarten|kletterpflanzen": { weg: ["Wie klettert die Pflanze?"] },
  "schulgarten|ernte-verwertung": { weg: ["Blattgemüse ernten: Reihenfolge", "Apfelringe: Reihenfolge", "Apfelkompott: Reihenfolge", "Brötchen backen: Reihenfolge"],
    neu: { "Wurzelgemüse ernten: Reihenfolge": ["Schritte ordnen: Ernten und Kochen", "wurzelgemüse blattgemüse apfelringe apfelkompott brötchen backen reihenfolge"] } },
  "schulgarten|faerbe-faser-oelpflanzen": { weg: ["Richtig oder falsch?"] },
  "schulgarten|nuetzlinge": { weg: ["Welches Gerät fängt wen?", "Nisthilfen beschriften", "Neue Tiere im Garten beschriften", "Winzige Bodentiere beschriften", "Fanggeräte beschriften", "Wovon leben die Bodentiere?", "Nisthilfe bauen: Reihenfolge", "Insektenkescher bauen: Reihenfolge", "Begriffe erklären"],
    neu: { "Bodentiere im Kompost beschriften": ["Tiere und Nisthilfen benennen", "bodentiere kompost neue tiere winzige fanggeräte beschriften"], "Der Ameisenlöwe: Reihenfolge": ["Schritte ordnen: Nisthilfe, Kescher, Ameisenlöwe", "bauen insektenkescher reihenfolge"] } },
};
for (const t of [...WEG, ...DOPPELT]) if (B[t]) B[t].nurSammlung = true;
for (const t of WEG) if (B[t]) B[t].gestrichen = true;   // auch nicht im Baustein-Verzeichnis
AB.auswahlFehler = [];   // Namen, die es in den Themenlisten nicht (mehr) gibt
for (const [k, r] of Object.entries(THEMEN)) {
  const alle = (AB.themenBausteine || []).filter(t => t.fach + "|" + t.thema === k).flatMap(t => t.eintraege);
  const suche = n => { const e = alle.find(x => x.name === n); if (!e) AB.auswahlFehler.push(k + ": " + n); return e; };
  for (const n of r.weg || []) { const e = suche(n); if (e) e.nurSammlung = true; }
  for (const [alt, [name, such]] of Object.entries(r.neu || {})) { const e = suche(alt); if (e) { e.such = [e.such || (B[e.typ]?.versteckt && B[e.typ].such) || "", such].join(" ").trim(); e.name = name; } }
}
if (AB.auswahlFehler.length) console.warn("bausteine-auswahl.js: Eintrag nicht gefunden –", AB.auswahlFehler.join(", "));
})();
