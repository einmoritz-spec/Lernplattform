/* Beispielsätze und -wörter aus Duden „Die Grundschulgrammatik“ als Inhalte der Deutsch-Bausteine.
   Alles steht wörtlich so im Buch (Seite je Eintrag); die Lösung rechnet der jeweilige Baustein selbst aus.
   Ein Eintrag: [Kapitel, Seite, …Inhalt]. Die Auswahl im Baustein heißt „Duden Grammatik: <Kapitel>“ (Wert „gsg:<id>“)
   und verschwindet mit dem Buch („gsg“ im Bücher-Verzeichnis ausgeblendet). Herkunftszeile: „Quelle: Duden – Die Grundschulgrammatik, S. …“. */
(() => {
"use strict";
window.AB = window.AB || {};
const PRE = "Quelle: Duden – Die Grundschulgrammatik";

/* Auswahl je Art von Inhalt: [id, Name, [Kapitel im Buch]] */
const OPT = {
  /* Satzglieder: „Text {S} | …“ (S Subjekt, P Prädikat, D Dativobjekt, A Akkusativobjekt, G Genitivobjekt, O Ortsangabe, Z Zeitangabe, B Grund, W Art und Weise) */
  sg: [["umstell", "Umstellprobe, Prädikat und Subjekt", ["umstell"]], ["objekt", "Objekte", ["objekt"]], ["adverb", "Adverbiale Bestimmung", ["adverb"]], ["satz", "Satzarten und Satzformen", ["satzarten", "satzformen"]]],
  /* Wortarten: ein getaggter Text je Kapitel */
  wa: [["nomen", "Nomen", ["nomen"]], ["artikel", "Artikel", ["artikel"]], ["adjektiv", "Adjektiv", ["adjektiv"]], ["verb", "Verb", ["verb"]], ["pronomen", "Pronomen", ["pronomen"]],
    ["satzglieder", "Satzglieder", ["satzglieder"]], ["satzarten", "Satzarten", ["satzarten"]], ["satzformen", "Satzformen", ["satzformen"]]],
  /* Zeitformen: Sätze mit der Zeitform, in der sie im Buch stehen */
  zf: [["verb", "Verb", ["verb"]], ["pronomen", "Pronomen", ["pronomen"]], ["satzglieder", "Satzglieder", ["satzglieder"]]],
  nm: [["nomen", "Nomen", ["nomen"]]],
  st: [["adjektiv", "Adjektiv", ["adjektiv"]]],
  kj: [["verb", "Verb", ["verb"]]],
  sb: [["satzglieder", "Satzglieder", ["satzglieder"]], ["satzarten", "Satzarten", ["satzarten"]]],
  sz: [["satzarten", "Satzarten", ["satzarten"]]],
};

const DATA = {
  sg: [
    ["umstell", 85, "Das Eichhörnchen {S} | sammelt {P} | im Herbst {Z} | viele Nüsse {A}."],
    ["umstell", 86, "Mario {S} | schreibt {P} | seinem Opa {D} | einen Krimi {A}."],
    ["umstell", 88, "Zoe {S} | sucht {P} | ihre Katze {A} | unterm Bett {O} | in ihrem Zimmer {O}."],
    ["umstell", 88, "Ihre Katze {A} | sucht {P} | Zoe {S} | unterm Bett {O} | in ihrem Zimmer {O}."],
    ["umstell", 88, "Unterm Bett {O} | sucht {P} | Zoe {S} | in ihrem Zimmer {O} | ihre Katze {A}."],
    ["umstell", 88, "In ihrem Zimmer {O} | sucht {P} | Zoe {S} | ihre Katze {A} | unterm Bett {O}."],
    ["umstell", 89, "Die Katze {S} | liegt {P} | unter dem Bett {O}."],
    ["objekt", 92, "Nic {S} | hat {P} | eine Idee {A}."],
    ["objekt", 92, "Nic {S} | kauft {P} | Material {A}."],
    ["objekt", 92, "Nic {S} | sucht {P} | eine Säge {A}."],
    ["objekt", 92, "Er {S} | braucht {P} | eine Säge {A}."],
    ["objekt", 92, "Lisa {S} | leiht {P} | ihrem Freund {D} | eine Säge {A}."],
    ["objekt", 93, "Nic {S} | bastelt {P} | ein Häuschen {A}."],
    ["objekt", 93, "Nic {S} | bastelt {P} | seinem Meerschweinchen {D} | ein Häuschen {A}."],
    ["objekt", 93, "Er {S} | fragt {P} | seine Freundin Lisa {A}."],
    ["objekt", 93, "Lisa {S} | leiht {P} | ihrem Freund {D} | die Säge {A}."],
    ["objekt", 94, "Ich {S} | kaufe {P} | eine bunte Brezel {A}."],
    ["objekt", 94, "Ich {S} | kenne {P} | den Brezelbäcker {A}."],
    ["objekt", 95, "Lisa {S} | holt {P} | ein Backbuch {A}."],
    ["objekt", 95, "Nic {S} | holt {P} | Backformen {A}."],
    ["objekt", 95, "Sie {S} | finden {P} | ein leckeres Rezept {A}."],
    ["objekt", 95, "Nic {S} | mixt {P} | Eier, Butter und Milch {A}."],
    ["objekt", 96, "Die Feuerwehr {S} | hilft {P} | Menschen und Tieren {D}."],
    ["objekt", 96, "Die Feuerwehr {S} | hilft {P} | jederzeit {Z} | einem hilflosen Tier {D}."],
    ["objekt", 96, "Einem hilflosen Tier {D} | hilft {P} | die Feuerwehr {S} | jederzeit {Z}."],
    ["objekt", 96, "Die Feuerwehr {S} | hilft {P} | einem hilflosen Tier {D} | jederzeit {Z}."],
    ["objekt", 97, "Die Feuerwehr {S} | folgt {P} | einem Hinweis {D}."],
    ["objekt", 97, "Der Einsatz {S} | gilt {P} | einem jungen Fuchs {D}."],
    ["objekt", 97, "Der junge Fuchs {S} | entwischt {P} | allen {D}."],
    ["objekt", 98, "Meine Oma {S} | erinnert sich {P} | ihrer Schulzeit {G}."],
    ["objekt", 99, "Oma und Opa {S} | erinnern sich {P} | ihrer Jugendzeit {G}."],
    ["objekt", 99, "Opa {S} | gedenkt {P} | seiner ersten Liebe {G}."],
    ["objekt", 99, "Oma {S} | rühmt sich {P} | ihrer großen Taten {G}."],
    ["adverb", 101, "Auf dem Sofa {O} | liest {P} | Arzu {S} | ein Buch {A}."],
    ["adverb", 101, "Arzu {S} | liest {P} | auf dem Sofa {O} | ein Buch {A}."],
    ["adverb", 101, "Arzu {S} | liest {P} | ein Buch {A} | auf dem Sofa {O}."],
    ["adverb", 101, "Wir {S} | fahren {P} | morgen {Z} | in die Ferien {O}."],
    ["adverb", 102, "Das Flugzeug {S} | steht {P} | auf dem Rollfeld {O}."],
    ["adverb", 102, "Das Flugzeug {S} | kam {P} | aus Paris {O}."],
    ["adverb", 102, "Das Flugzeug {S} | fliegt {P} | nach Südafrika {O}."],
    ["adverb", 102, "Das Flugzeug {S} | fliegt {P} | bis Kapstadt {O}."],
    ["adverb", 103, "Familie Sturm {S} | sitzt {P} | seit 14 Uhr {Z} | am Flughafen {O}."],
    ["adverb", 103, "Sie {S} | fliegen {P} | um 16 Uhr {Z}."],
    ["adverb", 103, "Sie {S} | fliegen {P} | jedes Jahr {Z}."],
    ["adverb", 103, "Ihr Flug {S} | dauert {P} | zwölf Stunden {Z}."],
    ["adverb", 104, "Aus Sicherheitsgründen {B} | bleibt {P} | es {S} | am Boden {O}."],
    ["adverb", 104, "Alle Starts {S} | verzögern sich {P} | aufgrund des Startverbots {B}."],
    ["adverb", 105, "Geduldig {W} | sitzen {P} | die Fluggäste {S} | im Warteraum {O}."],
    ["adverb", 105, "Sie {S} | falten {P} | Flugzeuge {A} | aus Papier {W}."],
    ["satzarten", 106, "Ich {S} | mache {P} | das Frühstück {A}."],
    ["satzarten", 107, "Alle {S} | sitzen {P} | um den Tisch {O}."],
    ["satzarten", 107, "Manchmal {Z} | verschläft {P} | Mama {S}."],
    ["satzformen", 114, "Luzie {S} | macht {P} | Experimente {A}."],
    ["satzformen", 115, "Luzie {S} | schreibt {P} | täglich {Z} | viele Versuchsanleitungen {A}."],
  ],
  /* Wortarten: Text mit [N:Nomen] [V:Verb] [A:Adjektiv]; Wörter ohne Auszeichnung gehören zu keiner der drei Arten (Artikel, Adverbien …) */
  wa: [
    ["nomen", "18", "Der [N:Affe] [V:ist] [A:traurig]. Das [V:gefällt] dem [N:Affen] nicht. Wir [V:trösten] den [N:Affen]."],
    ["artikel", "21", "Zu unserem [N:Haus] [V:gehört] ein [N:Garten]. Der [N:Garten] [V:ist] [A:klein]. An seinem [N:Ende] [V:steht] eine [N:Mauer]. Die [N:Mauer] [V:ist] [A:alt] und etwas [A:baufällig]. Auf der [N:Mauer] [V:liegt] ein [N:Häuschen]. Das [N:Häuschen] [V:gehört] einer [N:Schnecke]."],
    ["adjektiv", "27,28,29", "Der [A:alte] [N:Esel] [V:schreit]. Das [N:Fell] des [A:alten] [N:Esels] [V:ist] [A:struppig]. Die [A:alte] [N:Gans] [V:schnattert]. Das [A:alte] [N:Schaf] [V:blökt]. Die [N:Suppe] [V:ist] [A:salzig]. Die [N:Gäste] [V:werden] [A:wütend]. Der [N:Koch] [V:bleibt] [A:ruhig]."],
    ["verb", "43", "Es [V:war] einmal ein [A:kleines] [N:Mädchen]. Das [V:packte] den [N:Korb] für seine [A:schwache] und [A:kranke] [N:Großmutter]. Die [N:Mutter] [V:gab] ihm [N:Wein] und [N:Kuchen] und es [V:malte] noch geschwind ein [A:lustiges] [N:Bild] dazu."],
    ["pronomen", "61", "Ich [V:brauche] einen [N:Mantel]. Dieser [V:ist] zu [A:klein]. Ich [V:brauche] eine [N:Hose]. Diese [V:ist] zu [A:eng]. Ich [V:brauche] ein [N:T-Shirt]. Dieses [V:ist] zu [A:weit]."],
    ["satzglieder", "91", "Die [N:Erde] [V:gehört] zu den [N:Planeten]. Der [A:kleine] [N:Pluto] [V:gehört] nicht mehr zu den [N:Planeten]. Er [V:gehört] zu den [N:Zwergplaneten]. [N:Makemake], [N:Ceres] und [N:Eris] [V:sind] auch [N:Zwergplaneten]."],
    ["satzarten", "107", "[N:Leo] [V:kocht] gerne [A:weiche] [N:Eier]. Gestern [V:ging] etwas schief. [N:Eierkocher] [V:funktionieren] eben nur mit [N:Strom]. Alle [V:sitzen] um den [N:Tisch]. Manchmal [V:verschläft] [N:Mama]."],
    ["satzformen", "118,121", "Der [N:Igel] [V:hat] kaum [N:Feinde], weil er [A:spitze] [N:Stacheln] [V:hat]. Nur [N:Autos] [V:sind] seine [N:Feinde], da er bei [N:Gefahr] nicht [V:wegläuft]. Es [V:ist] [A:erstaunlich], wie sich manche [N:Tiere] [V:tarnen]. Der [N:Ersatzbus], den alle [V:erwarten], [V:ist] total [A:voll]."],
  ],
  /* Zeitformen: Subjekt, Verb (Grundform), Rest, Zeitform im Buch */
  zf: [
    ["verb", 35, "Er", "suchen", "seine Brille", "praeteritum"],
    ["verb", 35, "Sie", "essen", "viel", "praesens"],
    ["verb", 35, "Er", "essen", "wenig", "praeteritum"],
    ["verb", 41, "Melih", "malen", "gerade ein Bild", "praesens"],
    ["verb", 41, "Köln", "liegen", "am Rhein", "praesens"],
    ["verb", 43, "Das", "packen", "den Korb für seine schwache und kranke Großmutter", "praeteritum"],
    ["verb", 47, "Melih", "malen", "für den Basar noch einige Bilder", "futur"],
    ["verb", 48, "Sam", "reparieren", "das Fahrrad", "praesens"],
    ["pronomen", 51, "Er", "singen", "in der Badewanne", "praesens"],
    ["pronomen", 51, "Sie", "singen", "in der Badewanne", "praesens"],
    ["pronomen", 51, "Es", "singen", "in der Badewanne", "praesens"],
    ["pronomen", 53, "Sie", "stehen", "vor der Tür", "praesens"],
    ["pronomen", 53, "Er", "liegen", "unter meinem Bett", "praesens"],
    ["satzglieder", 85, "Das Eichhörnchen", "sammeln", "im Herbst viele Nüsse", "praesens"],
    ["satzglieder", 86, "Mario", "schreiben", "seinem Opa einen Krimi", "praesens"],
    ["satzglieder", 88, "Zoe", "suchen", "ihre Katze unterm Bett in ihrem Zimmer", "praesens"],
    ["satzglieder", 89, "Die Katze", "liegen", "unter dem Bett", "praesens"],
    ["satzglieder", 92, "Nic", "kaufen", "Material", "praesens"],
    ["satzglieder", 92, "Nic", "suchen", "eine Säge", "praesens"],
    ["satzglieder", 93, "Nic", "basteln", "ein Häuschen", "praesens"],
    ["satzglieder", 96, "Die Feuerwehr", "helfen", "Menschen und Tieren", "praesens"],
    ["satzglieder", 102, "Das Flugzeug", "stehen", "auf dem Rollfeld", "praesens"],
    ["satzglieder", 102, "Das Flugzeug", "fliegen", "nach Südafrika", "praesens"],
    ["satzglieder", 107, "Leo", "kochen", "gerne weiche Eier", "praesens"],
    ["satzglieder", 115, "Luzie", "schreiben", "täglich viele Versuchsanleitungen", "praesens"],
  ],
  /* Nomen: Einzahl, Mehrzahl */
  nmMZ: [
    ["nomen", 14, "Stuhl", "Stühle"], ["nomen", 16, "Brief", "Briefe"], ["nomen", 16, "Feder", "Federn"], ["nomen", 16, "Hemd", "Hemden"], ["nomen", 16, "Feld", "Felder"], ["nomen", 16, "Bonbon", "Bonbons"],
    ["nomen", 16, "Apfel", "Äpfel"], ["nomen", 16, "Ofen", "Öfen"], ["nomen", 16, "Bruder", "Brüder"], ["nomen", 16, "Buch", "Bücher"], ["nomen", 16, "Ball", "Bälle"], ["nomen", 16, "Frosch", "Frösche"],
    ["nomen", 16, "Maus", "Mäuse"], ["nomen", 17, "Atlas", "Atlanten"], ["nomen", 17, "Kaktus", "Kakteen"], ["nomen", 17, "Pizza", "Pizzen"], ["nomen", 17, "Lexikon", "Lexika"], ["nomen", 17, "Museum", "Museen"],
    ["nomen", 17, "Album", "Alben"], ["nomen", 17, "Rhythmus", "Rhythmen"], ["nomen", 17, "Konto", "Konten"],
  ],
  /* Nomen: Wort, Artikel */
  nmART: [
    ["nomen", 8, "Frau", "die"], ["nomen", 8, "Tulpe", "die"], ["nomen", 8, "Spinne", "die"], ["nomen", 8, "Buch", "das"], ["nomen", 8, "Obst", "das"], ["nomen", 8, "Reichtum", "der"], ["nomen", 8, "Liebe", "die"],
    ["nomen", 8, "Freundschaft", "die"], ["nomen", 8, "Salz", "das"], ["nomen", 10, "Hahn", "der"], ["nomen", 10, "Henne", "die"], ["nomen", 10, "Kater", "der"], ["nomen", 10, "Korb", "der"], ["nomen", 10, "Tasche", "die"],
    ["nomen", 10, "Ärztin", "die"], ["nomen", 10, "Kiste", "die"], ["nomen", 10, "Kind", "das"], ["nomen", 10, "Bild", "das"], ["nomen", 11, "Mann", "der"], ["nomen", 11, "Tochter", "die"], ["nomen", 11, "Sohn", "der"],
    ["nomen", 11, "Schwester", "die"], ["nomen", 11, "Bruder", "der"], ["nomen", 11, "Hund", "der"], ["nomen", 11, "Hündin", "die"], ["nomen", 11, "Stier", "der"], ["nomen", 11, "Kuh", "die"], ["nomen", 11, "Bus", "der"],
    ["nomen", 11, "Straßenbahn", "die"], ["nomen", 11, "Auto", "das"], ["nomen", 11, "Stift", "der"], ["nomen", 11, "Mappe", "die"], ["nomen", 11, "Heft", "das"], ["nomen", 12, "Schmetterling", "der"],
    ["nomen", 12, "Liebling", "der"], ["nomen", 12, "König", "der"], ["nomen", 12, "Käfig", "der"], ["nomen", 12, "Rettich", "der"], ["nomen", 12, "Teppich", "der"], ["nomen", 12, "Klaps", "der"], ["nomen", 12, "Fuchs", "der"],
    ["nomen", 12, "Bücherei", "die"], ["nomen", 12, "Gärtnerei", "die"], ["nomen", 12, "Fröhlichkeit", "die"], ["nomen", 12, "Sauberkeit", "die"], ["nomen", 12, "Nahrung", "die"], ["nomen", 12, "Werbung", "die"],
    ["nomen", 12, "Kindheit", "die"], ["nomen", 12, "Schönheit", "die"], ["nomen", 12, "Schülerin", "die"], ["nomen", 12, "Geigerin", "die"], ["nomen", 12, "Freundschaft", "die"], ["nomen", 12, "Verwandtschaft", "die"],
    ["nomen", 12, "Wäldchen", "das"], ["nomen", 12, "Schäfchen", "das"], ["nomen", 12, "Ringlein", "das"], ["nomen", 12, "Männlein", "das"], ["nomen", 12, "Eigentum", "das"], ["nomen", 12, "Altertum", "das"],
    ["nomen", 12, "Experiment", "das"], ["nomen", 12, "Dokument", "das"],
  ],
  /* Nomen: Bestimmungswort, Grundwort, Artikel des Ganzen (nur Nomen + Nomen ohne Fugenzeichen) */
  nmZN: [
    ["nomen", 13, "Hand", "Ball", "der"], ["nomen", 13, "Fuß", "Ball", "der"], ["nomen", 13, "Tennis", "Ball", "der"], ["nomen", 74, "Regen", "Bogen", "der"], ["nomen", 76, "Ball", "Training", "das"],
  ],
  /* Adjektive steigern: Grundstufe, 1. Vergleichsstufe, 2. Vergleichsstufe (ohne „am“) */
  st: [
    ["adjektiv", 30, "schnell", "schneller", "schnellsten"], ["adjektiv", 32, "frech", "frecher", "frechsten"], ["adjektiv", 32, "bunt", "bunter", "buntesten"], ["adjektiv", 32, "stark", "stärker", "stärksten"],
    ["adjektiv", 32, "grob", "gröber", "gröbsten"], ["adjektiv", 32, "kurz", "kürzer", "kürzesten"], ["adjektiv", 33, "hoch", "höher", "höchsten"], ["adjektiv", 33, "gut", "besser", "besten"],
  ],
  /* Verben konjugieren: Grundform (Verben, deren Formen im Buch stehen oder genannt werden) */
  kj: [
    ["verb", 35, "suchen"], ["verb", 35, "lachen"], ["verb", 35, "stehen"], ["verb", 35, "sitzen"], ["verb", 35, "essen"], ["verb", 36, "spielen"], ["verb", 37, "waschen"], ["verb", 42, "malen"], ["verb", 42, "fahren"],
    ["verb", 42, "lesen"], ["verb", 42, "geben"], ["verb", 42, "laufen"], ["verb", 44, "schreiben"], ["verb", 44, "kommen"], ["verb", 44, "fallen"], ["verb", 50, "singen"],
  ],
  /* Sätze ordnen: Satz (mit „|“ in Satzglieder zerlegt) – oder einfache Sätze, deren Wörter geordnet werden */
  sbSA: [
    ["satzarten", 106, "Ich mache das Frühstück."], ["satzarten", 106, "Wer möchte ein Ei?"], ["satzarten", 106, "Koch uns allen ein Ei."],
    ["satzarten", 107, "Leo kocht gerne weiche Eier."], ["satzarten", 107, "Gestern ging etwas schief."], ["satzarten", 107, "Eierkocher funktionieren eben nur mit Strom."], ["satzarten", 107, "Sonntags frühstücken wir gemeinsam."],
    ["satzarten", 107, "Alle sitzen um den Tisch."], ["satzarten", 107, "Manchmal verschläft Mama."],
    ["satzarten", 108, "Weckst du sie?"], ["satzarten", 108, "Magst du Cornflakes?"], ["satzarten", 108, "Reichst du mir das Salz?"], ["satzarten", 108, "Möchtest du ein Stück Gurke?"],
    ["satzarten", 108, "Trinkst du zum Frühstück Kaffee?"], ["satzarten", 108, "Spielt ihr nach dem Frühstück?"],
    ["satzarten", 109, "Wer will eine Portion Cornflakes?"], ["satzarten", 109, "Was gibt es zu trinken?"], ["satzarten", 109, "Wem gehört dieses Glas?"], ["satzarten", 109, "Wo steckt eigentlich Mama?"],
    ["satzarten", 112, "Schau mal in den Briefkasten."], ["satzarten", 112, "Hol jetzt sofort die Sonntagszeitung!"], ["satzarten", 112, "Gib mir den Sportteil!"], ["satzarten", 112, "Nimm du den Hauptteil."],
    ["satzarten", 112, "Häng die Zeitung nicht in die Butter!"], ["satzarten", 112, "Seid endlich still!"], ["satzarten", 112, "Lasst uns jetzt in Ruhe Zeitung lesen."],
    ["satzarten", 113, "Alle mal herhören!"], ["satzarten", 113, "Bei Rot anhalten!"], ["satzarten", 113, "Beim Linksabbiegen aufpassen!"],
  ],
  /* Satzarten und Satzzeichen: Satz ohne Satzzeichen, Satzzeichen, Art (0 Aussage, 1 Frage, 2 Aufforderung, 3 Ausruf) */
  sz: [
    ["satzarten", 106, "Ich mache das Frühstück", ".", 0], ["satzarten", 106, "Wer möchte ein Ei", "?", 1], ["satzarten", 106, "Koch uns allen ein Ei", ".", 2], ["satzarten", 106, "Lecker", "!", 3],
    ["satzarten", 107, "Leo kocht gerne weiche Eier", ".", 0], ["satzarten", 107, "Gestern ging etwas schief", ".", 0], ["satzarten", 107, "Eierkocher funktionieren eben nur mit Strom", ".", 0],
    ["satzarten", 107, "Sonntags frühstücken wir gemeinsam", ".", 0], ["satzarten", 107, "Alle sitzen um den Tisch", ".", 0], ["satzarten", 107, "Manchmal verschläft Mama", ".", 0],
    ["satzarten", 108, "Wo ist Mama", "?", 1], ["satzarten", 108, "Weckst du sie", "?", 1], ["satzarten", 108, "Magst du Cornflakes", "?", 1], ["satzarten", 108, "Reichst du mir das Salz", "?", 1],
    ["satzarten", 108, "Möchtest du ein Stück Gurke", "?", 1], ["satzarten", 108, "Trinkst du zum Frühstück Kaffee", "?", 1], ["satzarten", 108, "Spielt ihr nach dem Frühstück", "?", 1],
    ["satzarten", 109, "Wer will eine Portion Cornflakes", "?", 1], ["satzarten", 109, "Was gibt es zu trinken", "?", 1], ["satzarten", 109, "Wem gehört dieses Glas", "?", 1], ["satzarten", 109, "Wo steckt eigentlich Mama", "?", 1],
    ["satzarten", 110, "Was steht denn da", "?", 1], ["satzarten", 110, "Wer war der Täter", "?", 1], ["satzarten", 110, "Wessen Idee war das bloß", "?", 1], ["satzarten", 110, "Wem fällt so etwas nur ein", "?", 1],
    ["satzarten", 110, "Wen verhaften wir jetzt", "?", 1], ["satzarten", 110, "Was brauchen wir dafür", "?", 1],
    ["satzarten", 112, "Schau mal in den Briefkasten", ".", 2], ["satzarten", 112, "Hol jetzt sofort die Sonntagszeitung", "!", 2], ["satzarten", 112, "Gib mir den Sportteil", "!", 2], ["satzarten", 112, "Nimm du den Hauptteil", ".", 2],
    ["satzarten", 112, "Häng die Zeitung nicht in die Butter", "!", 2], ["satzarten", 112, "Pass auf", "!", 2], ["satzarten", 112, "Seid endlich still", "!", 2], ["satzarten", 112, "Lasst uns jetzt in Ruhe Zeitung lesen", ".", 2],
    ["satzarten", 113, "Alle mal herhören", "!", 2], ["satzarten", 113, "Bei Rot anhalten", "!", 2], ["satzarten", 113, "Beim Linksabbiegen aufpassen", "!", 2],
    ["satzarten", 113, "Das ist vielleicht ein nettes Mädchen", "!", 3], ["satzarten", 113, "Wie groß das Kind geworden ist", "!", 3], ["satzarten", 113, "Hat sie aber schöne, dicke Haare", "!", 3],
    ["satzarten", 113, "Wie schnell die Zeit vergeht", "!", 3], ["satzarten", 113, "Sie ist eine so gute Schwimmerin", "!", 3], ["satzarten", 113, "Das habe ich ja gar nicht gewusst", "!", 3],
  ],
};

/* ---------- Zugriff für die Bausteine ---------- */
AB.gsgAn = () => !AB.quelleAus?.("gsg");
const kaps = (art, id) => (OPT[art] || []).find(o => o[0] === id)?.[2] || [];
/* Einträge einer Auswahl: [Kapitel, Seite, …Inhalt]; für „Sätze ordnen“ aus den Satzglied-Sätzen (ohne Rollen) oder den Sätzen der Satzarten */
function dataFor(art, id, key) {
  if (art === "sb") return id === "satzglieder" ? DATA.sg.filter(e => ["umstell", "objekt", "adverb"].includes(e[0])).map(e => [e[0], e[1], blockSatz(e[2])]) : DATA.sbSA;
  const ks = kaps(art, id); return (DATA[key || art] || []).filter(e => ks.includes(e[0]));
}
/* Auswahl-Einträge für das Feld „Sätze“ eines Bausteins (leer, wenn das Buch ausgeblendet ist oder für diese Aufgabe nichts da ist) */
AB.gsgOptionen = (art, key) => AB.gsgAn() ? (OPT[art] || []).filter(o => dataFor(art, o[0], key).length).map(o => ["gsg:" + o[0], "Duden Grammatik: " + o[1]]) : [];
AB.gsgIst = wert => typeof wert === "string" && wert.startsWith("gsg:") && AB.gsgAn();
/* Satz mit {S} … → Blöcke mit „|“, erstes Wort klein, wenn es kein Nomen/Name ist (wie im Baustein „Sätze ordnen“ vorgesehen) */
const KLEIN = new Set("der die das den dem des ein eine einen einem einer wir ich du er sie es ihr am im nach heute in auf vor unter unterm meine mein seine sein ihre ihren alle manchmal aus wegen aufgrund geduldig".split(" "));
function blockSatz(t) {
  const s = t.replace(/\s*\{[A-Z]\}/g, ""), w = s.split(" ")[0];
  return KLEIN.has(w.toLowerCase()) ? s.charAt(0).toLowerCase() + s.slice(1) : s;
}
const seiten = l => l.flatMap(e => String(e[1]).split(",").map(Number));
/* zufällige Auswahl (n Einträge, nach Filter) aus einer gsg-Auswahl: { items: [[Inhalt…]], seiten: [Seite…] }; key = Datenreihe, wenn sie nicht „art“ heißt */
AB.gsgWahl = (art, wert, n, key, filter) => {
  let p = dataFor(art, String(wert).slice(4), key); if (filter) p = p.filter(e => filter(e.slice(2)));
  const w = AB.mischen(p.slice()).slice(0, Math.max(1, n || 4));
  return { items: w.map(e => e.slice(2)), seiten: seiten(w) };
};
/* alle Einträge der Auswahl (Wortarten: ein Text je Kapitel) */
AB.gsgAlle = (art, wert, key) => { const p = dataFor(art, String(wert).slice(4), key); return { items: p.map(e => e.slice(2)), seiten: seiten(p) }; };
/* Herkunftszeile setzen (mit den Seiten der gewählten Einträge) oder – ohne gsg – eine frühere gsg-Zeile entfernen; fremde Herkunft bleibt */
const seitenText = l => { const s = [...new Set(l)].filter(Number.isFinite).sort((a, b) => a - b), out = []; for (let i = 0; i < s.length;) { let j = i; while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++; out.push(j > i ? s[i] + "–" + s[j] : String(s[i])); i = j + 1; } return out.join(", "); };
AB.gsgHerkunft = (d, wahl) => {
  if (wahl && wahl.seiten?.length) d.herkunft = PRE + ", S. " + seitenText(wahl.seiten);
  else if (typeof d.herkunft === "string" && d.herkunft.startsWith(PRE)) delete d.herkunft;
};
})();
