/* Duden „So schreibe ich fehlerfrei in der Grundschule“ (ssf): Übungsseiten als fertige Blätter aus echten Bausteinen.
   Sie stehen bei Deutsch → Rechtschreiben in der Sammlung „Arbeitsblätter“ (Chips = die fünf Strategien des Hefts + Diktate).
   Aufgabenstellungen wörtlich aus dem Heft (Ich-Form wie dort), Wörter und Lösungen aus dem Lösungsteil S. 70–77.
   Das Heft nennt keine Klassenstufe – darum keine Klassenangabe.
   Nicht übernommen (Aufgabe hängt an Bildern des Hefts): S. 8, 9, 13, 16, 27, 47, 51, 55, 58, 59, 69; S. 36 (Umrisse von Bildern) und S. 38 (Lernplakat „Zahl“ mit Wortbild; als Sortieren im Baustein „Sortieren“); S. 37 und 40 als leere Zettel und Karteikarten zum Ausschneiden; S. 64 (Selbstkontrolle am Lösungsteil). S. 46: aus dem Themenkasten nur „Sport, Technik, Tiere“ (die Vorschläge „Mädchenkram/Jungenkram“ bewusst weggelassen – Geschlechterklischee).
   S. 23 (Bilder weggelassen: die Sätze tragen die Lösung, die Wörter stehen im Wortspeicher), S. 46, 50, 56, 57 sind aus dem Heft und den Lösungen S. 70–77 gebaut (die Seitenzahlen von S. 56 stimmen mit dem Wörterverzeichnis gwb überein). */
(() => {
"use strict";
const B = "Rechtschreiben", Q = "ssf", HER = "Quelle: Duden – So schreibe ich fehlerfrei in der Grundschule";
const DIKTATE = [];   // Diktate kommen ans Ende, damit der Chip „Diktate“ hinter den fünf Strategien steht
const blatt = def => { const x = { ...def, nr: "ssf" + def.s, q: Q, herkunft: HER, klasse: "", bereich: B }; def.gruppe === "Diktate" ? DIKTATE.push(x) : AB.bwgsBlatt(x); };
const TAB = { kopf: true, zh: 9, align: "links", breiten: "gleich", linien: "alle", farbe: "grau" };
const tab = (anw, kopf, zeilen, o = {}) => ({ anw, ...TAB, ...o, zellen: [kopf, ...zeilen], zl: zeilen.length + 1, sp: kopf.length });
const X = "[✕]", L = "";   // Kreuz mit Lösung / leeres Feld
const erfolg = schritte => ({ name: "So wird mein Diktat ein Erfolg!", typ: "kasten", d: { titel: "So wird mein Diktat ein Erfolg!", stil: "merk", text: schritte.map((t, i) => `**${i + 1}.** ${t}`).join("\n") } });

/* ===================== Mitsprechen ===================== */
blatt({ s: 10, titel: "Keinen Buchstaben vergessen? (S. 10)", gruppe: "Mitsprechen", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Überflüssige Buchstaben", typ: "fehlertext", d: { anw: "Ich lese jedes Wort genau und streiche die überflüssigen Buchstaben durch. In die Kästchen trage ich die Wörter verbessert ein. Die überflüssigen Buchstaben ergeben ein Lösungswort.", anzahl: false,
    text: "Oskar hat {eivnen|einen} {Kanaorienvogel|Kanarienvogel}. Er heißt Caruso.\nEr {zwitschgert|zwitschert} und trillert den {ganezen|ganzen} Tag.\nEr ist ein toller {Sängerl|Sänger}. Oft singt er sehr {klaut|laut}.\n{Heuäte|Heute} hat er {sofgar|sogar} versucht, den {Staubisauger|Staubsauger} zu {übertöngen|übertönen}." } },
  { name: "Lösungswort", typ: "aufgabe", d: { anw: "Das Lösungswort heißt:", z: 1, loesung: "Vogelkäfig" } },
] });
blatt({ s: 11, titel: "Keinen Buchstaben vergessen? (S. 11)", gruppe: "Mitsprechen", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Buchstaben ordnen", typ: "buchstabensalat", d: { anw: "Ich schreibe die Buchstaben in der richtigen Reihenfolge in die Kästchen und spreche deutlich mit.", woerter: "ARMBRUCH, TROPFEN, BROT, GRAU, GARTEN, STRAND, ZITRONE, SIEGERKRANZ, GRÜNPFLANZE, LANDKARTE, APRIKOSE", sp: 2, klein: false } },
] });
blatt({ s: 12, titel: "Lange Wörter gliedern (S. 12)", gruppe: "Mitsprechen", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Silbenbögen", typ: "tabelle", d: tab("Ich male unter jedes Wort Silbenbögen und schreibe dann die Wörter in Silben getrennt daneben.", ["", "in Silben"], [["Wolkenkratzer", "[Wol-ken-krat-zer]"], ["Kartoffelpuffer", "[Kar-tof-fel-puf-fer]"], ["Regenbogenfarben", "[Re-gen-bo-gen-far-ben]"], ["Apfelkuchenduft", "[Ap-fel-ku-chen-duft]"], ["Benzinkanister", "[Ben-zin-ka-nis-ter]"], ["Sommersprossen", "[Som-mer-spros-sen]"], ["Sandkastenkinder", "[Sand-kas-ten-kin-der]"], ["Klassenkasse", "[Klas-sen-kas-se]"], ["Feuersalamander", "[Feu-er-sa-la-man-der]"], ["Waschmaschinengeräusche", "[Wasch-ma-schi-nen-ge-räu-sche]"], ["Elefantenkinder", "[E-le-fan-ten-kin-der]"], ["Kinderwagenräder", "[Kin-der-wa-gen-rä-der]"]], { zh: 11 }) },
] });
blatt({ s: 14, titel: "Lange Wörter gliedern (S. 14)", gruppe: "Mitsprechen", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Silben zusammensetzen", typ: "silbenraetsel", d: { anw: "Ich setze die Silben zu sinnvollen Wörtern zusammen und schreibe sie mit Silbenbögen auf.",
    text: "Ka|mel|hö|cker\nTo|ma|ten|sa|lat\nKel|ler|trep|pe\nBlu|men|va|se\nBa|de|müt|ze\nNu|del|sup|pe" } },
] });
blatt({ s: 15, titel: "Ein Laut – mehrere Buchstaben (S. 15)", gruppe: "Mitsprechen", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Sp, St, Qu suchen", typ: "suchsel", d: { anw: "Ich suche die Wörter mit Sp/sp, St/st und Qu/qu am Wortanfang und schreibe sie auf. Danach färbe ich die Anlaute ein.",
    quelle: "eigen", woerter: "spritzen, Sport, Spinne, Sprache, sprechen, spielen, Stern, Stein, Quelle, Quadrat, Qualm, quaken, Quiz, Quark", lm: "anzahl", groesse: 14, ri: ["→", "↓"] } },
] });
blatt({ s: 17, titel: "Diktat „Wasseralarm“ (S. 17)", gruppe: "Diktate", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Wasseralarm", typ: "text", d: { text: "**Wasseralarm**\nIm Zirkus gehen Elefantenkinder im Kreis.\nSie holen mit den Rüsseln Hüte aus den Kisten.\nDie Zylinder werfen sie zu den Affen.\nDer Zirkusdirektor und sein Helfer stellen ein Becken auf.\nJetzt bespritzen die Elefanten die Zuschauer mit Wasser.\nMara und Hanna sitzen auf der Tribüne.\nSie schreien laut und klatschen." } },
  erfolg(["Ich überlege, was im Text steht.", "Ich lese die Sätze laut und deutlich.", "Ich spreche jedes Wort langsam Silbe für Silbe und male dabei die Silbenbögen.",
    "Ich decke jeden Satz ab und schreibe ihn auswendig auf. Dabei achte ich darauf, dass ich kein Wort und keinen Buchstaben vergessen habe.", "Ich lasse mir den Text diktieren."]),
] });

/* ===================== Nachdenken ===================== */
const A = "Kann ich anfassen", SZ = "Kann ich sehen oder zählen", FE = "Kann ich fühlen oder empfinden", V = "Kann ich mir vorstellen";
blatt({ s: 20, titel: "Groß oder klein? (S. 20)", gruppe: "Nachdenken", thema: "grossschreibung", aufgaben: [
  { name: "Nomen-Beweise", typ: "zuordnen", d: { anw: "Nomen werden großgeschrieben. Für ein Nomen gibt es Beweise. Ich suche sie und verbinde.",
    text: [["die Wut", FE], ["die Katze", A, SZ], ["der Schmerz", FE], ["die Wolke", SZ], ["der Spaß", FE, V], ["die Kälte", FE], ["die Liebe", FE], ["die Ferien", V], ["Weihnachten", V], ["der Stern", SZ], ["die Tulpe", A, SZ],
      ["die Überraschung", FE], ["der Hunger", FE], ["der Unfall", SZ], ["die Freude", FE], ["der Sieg", SZ, V]].map(([w, ...z]) => `${w} = ${z.join(" | ")}`).join("\n") } },
] });
blatt({ s: 21, titel: "Groß oder klein? (S. 21)", gruppe: "Nachdenken", thema: "grossschreibung", aufgaben: [
  { name: "Merkmale ankreuzen", typ: "tabelle", d: tab("Ich kreuze die passenden Merkmale an.", ["", "Ist ein Eigenname", "Kann mit Artikel stehen", "Kann in der Einzahl und Mehrzahl stehen", "Enthält den Wortbaustein -keit, -heit oder -ung"],
    [["Schmidt", X, L, L, L], ["viel", L, L, L, L], ["Eltern", L, X, L, L], ["Franziska", X, L, L, L], ["Freiheit", L, X, X, X], ["rund", L, L, L, L], ["Ärger", L, X, L, L], ["Ewigkeit", L, X, X, X],
     ["Obst", L, X, L, L], ["Enttäuschung", L, X, X, X], ["hell", L, L, L, L], ["Wüste", L, X, X, L], ["verliebt", L, L, L, L], ["Holz", L, X, X, L]], { align: "mitte" }) },
] });
blatt({ s: 22, titel: "Groß oder klein? (S. 22)", gruppe: "Nachdenken", thema: "grossschreibung", aufgaben: [
  { name: "Freude im Hasenkäfig", typ: "fehlertext", d: { anw: "Ich untersuche den Text. Welche Wörter werden großgeschrieben? Ich kontrolliere und berichtige den Text und unterstreiche die Nomen.", anzahl: false,
    text: "**{freude|Freude} im {hasenkäfig|Hasenkäfig}**\n{nike|Nike} freut sich auf ihre beiden {hasen|Hasen}. {in|In} den {ferien|Ferien} hat {oma|Oma} auf sie {aufgepasst,|aufgepasst.} {sie|Sie} steht schon vor der {tür|Tür} und ruft: „{komm|Komm} schnell rein, mit deiner {mimi|Mimi} ist etwas passiert!“ {nikes|Nikes} {herz|Herz} {klopft,|klopft.} {sie|Sie} kriegt {angst,|Angst.} {ist|Ist} {mimi|Mimi} krank? {nike|Nike} rennt ins {haus|Haus} und läuft zum {käfig|Käfig}. {aber|Aber} der ist {leer,|leer.} {da|Da} bewegt sich das {heu|Heu}. „{oh|Oh}, wie süß! {so|So} eine {überraschung|Überraschung}!“, ruft {nike|Nike} {begeistert,|begeistert.} {oma|Oma} grinst und fragt: „{darf|Darf} ich eines der {hasenbabys|Hasenbabys} behalten?“" } },
] });
blatt({ s: 23, titel: "b oder p, d oder t, g oder k? (S. 23)", gruppe: "Nachdenken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Wörter einsetzen", typ: "lueckentext", d: { anw: "Ich suche die richtigen Wörter und setze sie ein. Ich überprüfe die Schreibweise der Nomen, indem ich die Mehrzahl bilde.", speicher: true, laenge: "gleich", einmal: true,
    text: "Im Hof bellt ein [Hund].\nWomit fange ich kleine Fische? Mit einem [Sieb].\nAn diesem Auto fehlt ein [Rad].\nDie [Burg] steht auf einem hohen [Berg].\nHinter dem Baum steht ein [Korb].\nDie Mannschaft feierte ausgelassen ihren [Sieg].\nZieh dir ein sauberes [Hemd] an!\nNicht jeden [Brand] kann man mit Wasser löschen.\nEs war ein turbulenter [Flug].\nHaltet den [Dieb]!" } },
  { name: "Mehrzahl bilden", typ: "tabelle", d: tab("", ["Nomen", "Mehrzahl in Silben"], [["[Hund]", "[Hun-de]"], ["[Sieb]", "[Sie-be]"], ["[Rad]", "[Rä-der]"], ["[Burg]", "[Bur-gen]"], ["[Berg]", "[Ber-ge]"], ["[Korb]", "[Kör-be]"], ["[Sieg]", "[Sie-ge]"], ["[Hemd]", "[Hem-den]"], ["[Brand]", "[Brän-de]"], ["[Flug]", "[Flü-ge]"], ["[Dieb]", "[Die-be]"]], { breiten: "gleich", zh: 9 }) },
] });
blatt({ s: 24, titel: "b oder p, d oder t, g oder k? (S. 24)", gruppe: "Nachdenken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Verben verlängern", typ: "tabelle", d: tab("Personalformen eines Verbs verlängere ich, indem ich die Grundform bilde. Ich trage ein.", ["", "kommt von", "also"],
    [["Er flog davon.", "[fliegen]", "[g]"], ["Hilli übt.", "[üben]", "[b]"], ["Ich blieb.", "[bleiben]", "[b]"], ["Du schiebst.", "[schieben]", "[b]"], ["Hanna schrieb.", "[schreiben]", "[b]"], ["Paul mag mich.", "[mögen]", "[g]"], ["Das Kitz saugt.", "[saugen]", "[g]"], ["Zoe zeigt es uns.", "[zeigen]", "[g]"]]) },
  { name: "Adjektive verlängern", typ: "tabelle", d: tab("Adjektive verlängere ich, indem ich die 1. Vergleichsstufe bilde. Ich trage sie ein.", ["", "1. Vergleichsstufe"],
    [["klug", "[klüger]"], ["wild", "[wilder]"], ["blond", "[blonder]"], ["fremd", "[fremder]"], ["trüb", "[trüber]"], ["mild", "[milder]"], ["mutig", "[mutiger]"], ["gesund", "[gesünder]"], ["lästig", "[lästiger]"]]) },
] });
blatt({ s: 25, titel: "b oder p, d oder t, g oder k? (S. 25)", gruppe: "Nachdenken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Verlängerungsprobe ankreuzen", typ: "tabelle", d: tab("Ich untersuche die Wörter, verlängere sie und kreuze die geeignete Verlängerungsprobe an.", ["", "Mehrzahl bilden", "Grundform bilden", "Vergleichsstufe bilden"],
    [["rund", L, L, X], ["es klebt", L, X, L], ["der Ausflug", X, L, L], ["schräg", L, L, X], ["das Pferd", X, L, L], ["sie lag", L, X, L], ["du trägst", L, X, L], ["der Rand", X, L, L], ["sie fragte", L, X, L],
     ["wund", L, L, X], ["sie log", L, X, L], ["der Korb", X, L, L], ["lieb", L, L, X], ["grob", L, L, X], ["der Tag", X, L, L]], { align: "mitte" }) },
] });
blatt({ s: 26, titel: "Ein oder zwei Konsonanten? (S. 26)", gruppe: "Nachdenken", thema: "doppelkonsonant-dehnung", aufgaben: [
  { name: "Kurz oder lang?", typ: "markieren", d: { anw: "Ich spreche die Wörter deutlich und überprüfe: Ist der betonte Vokal kurz oder lang? Ich färbe das Wort in der entsprechenden Farbe ein und ergänze die Silbenbögen.", art: "unter", liste: true, boegen: true,
    text: "[r:Wolke], [r:Hütte], [b:treten], [r:Katze], [b:Schale], [r:schwimmen], [b:Ofen], [r:Schiffe], [r:trennen], [r:Tante], [r:stolpern], [b:Kabel], [r:offen], [b:Miete], [b:Regen], [b:Biene], [b:Käfer], [r:fassen], [b:blöken], [b:baden], [r:Fenster], [r:Gänse], [r:Welle], [b:Träne], [b:Hüte], [b:Flöte], [b:leben], [r:Kinder]" } },
] });
blatt({ s: 30, titel: "Verschiedene Wortbausteine (S. 30)", gruppe: "Nachdenken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Wortbausteine markieren", typ: "markieren", d: { anw: "Ich zerlege die Wörter in ihre Wortbausteine. Dazu markiere ich vorangestellte Wortbausteine grün, nachgestellte blau.", art: "unter", liste: true,
    text: "das [g:Ver]trau[b:en], [g:ver]lier[b:en], [g:ver]liebt, [g:ver]nünft[b:ig], das [g:Vor]urteil, [g:vor]wärts, die [g:Ent]täusch[b:ung], [g:ent]deck[b:en], das [g:Un]glück, [g:un]fair, die [g:An]kunft, [g:an]nehm[b:en], die [g:Ab]fahrt, [g:ab]seits, die Frei[b:heit], die Empfehl[b:ung], die Fröhlich[b:keit], mut[b:ig], ehr[b:lich], [g:ver]schwender[b:isch]" } },
] });
blatt({ s: 31, titel: "Verschiedene Wortbausteine (S. 31)", gruppe: "Nachdenken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Vorangestellte Wortbausteine abtrennen", typ: "markieren", d: { anw: "Ich trenne den vorangestellten Wortbaustein mit einem Strich ab.", art: "trennen", liste: true,
    text: "[b:Vor]rat, [b:ver]regnet, [b:aus]sprechen, [b:ab]brechen, [b:An]nahmestelle, [b:Auf]fahrt, [b:Ver]renkung, [b:be]erdigen, [b:an]nähen, [b:ver]renken, [b:an]nehmen, [b:Aus]sage, [b:Aus]stieg, [b:Ab]biegung, [b:Vor]runde, [b:ab]bremsen, [b:Ent]täuschung, [b:be]enden, [b:Be]erdigung, [b:Aus]sicht, [b:Ver]rat, [b:ab]brennen" } },
] });
blatt({ s: 28, titel: "ä oder e, äu oder eu? (S. 28)", gruppe: "Nachdenken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Verwandte Wörter verbinden", typ: "zuordnen", d: { anw: "Ich untersuche jedes Wort mit ä oder äu und verbinde es mit dem verwandten Wort mit a oder au.",
    text: ["die Räuberhöhle = rauben", "der Träumer = der Traum", "die Räuber = rauben", "träumerisch = der Traum", "räumlich = der Raum", "erkältet = kalt", "das Räumchen = der Raum", "die Kälte = kalt", "das Rätsel = raten", "aufgeklärt = klar", "der Verräter = raten", "erklären = klar",
      "verträumt = der Traum", "räuberisch = rauben", "die Erkältung = kalt", "der Kälteeinbruch = kalt", "die Räuberbande = rauben", "träumen = der Traum", "aufräumen = der Raum", "die Kläranlage = klar", "die Rätselecke = raten", "die Wohnräume = der Raum", "rätselhaft = raten", "die Erklärung = klar"].join("\n") } },
] });
blatt({ s: 29, titel: "ä oder e, äu oder eu? (S. 29)", gruppe: "Nachdenken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Der alte Räuber", typ: "text", d: { text: "Der alte ==Räuber== lebt in einer ==ärmlichen== Hütte. Er sammelt ==täglich== ==Äste== für sein Feuer im Ofen. Trotzdem leidet er unter der ==Kälte==. Deshalb ==trägt== er immer seinen alten Mantel. Weil er ihn nie auszieht und sogar darin ==schläft==, krabbeln schon ==Läuse== im Mantelkragen. In den ==Nächten== steigt der Alte über ==Zäune== und schleicht um die ==Häuser== der Leute. Er sucht sicher die ==Wärme==." } },
  { name: "Verwandte Wörter", typ: "tabelle", d: tab("Ich suche zu jedem markierten Wort ein verwandtes Wort mit a oder au und schreibe es auf.", ["", "verwandtes Wort mit a oder au"],
    [["Räuber", "[rauben]"], ["ärmlich", "[arm]"], ["täglich", "[Tag]"], ["Äste", "[Ast]"], ["Kälte", "[kalt]"], ["trägt", "[tragen]"], ["schläft", "[schlafen]"], ["Läuse", "[Laus]"], ["Nächte", "[Nacht]"], ["Zäune", "[Zaun]"], ["Häuser", "[Haus]"], ["Wärme", "[warm]"]]) },
] });
blatt({ s: 32, titel: "Verschiedene Wortbausteine (S. 32)", gruppe: "Nachdenken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Wortbausteine", typ: "text", d: { text: "Ab   ab   Be   be   Ent   ent   Ver   ver\nblasen   lehnen   rechnen   lieben   rosten   kleiden   brechen   rühren   erben   raten   täuschen   reden   enden   treten\nung   lich   ig   keit   heit" } },
  { name: "Zusammensetzungen bilden", typ: "tabelle", d: tab("Ich bilde sinnvolle Zusammensetzungen und trage sie in die Tabelle ein.", ["Nomen", "Verben", "Adjektive"], Array.from({ length: 12 }, (_, i) => [
    ["die Verkleidung", "die Enttäuschung", "das Verbrechen", "die Vertretung", "die Bekleidung", "die Berechnung", "die Berührung", "die Beratung", "die Abrechnung", "die Ablehnung", "die Endlichkeit", "die Redlichkeit"][i],
    ["entkleiden", "enttäuschen", "verkleiden", "verrechnen", "verlieben", "vertreten", "bekleiden", "berechnen", "beenden", "betreten", "abrechnen", "ablehnen"][i], ["lieblich", "rostig", "rührig", "endlich", "redlich", "erblich", "", "", "", "", "", ""][i]].map(t => t ? `[${t}]` : ""))) },
] });
blatt({ s: 33, titel: "Diktat „Paul schwärmt für Ritter“ (S. 33)", gruppe: "Diktate", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Paul schwärmt für Ritter", typ: "text", d: { text: "**Paul ==schwärmt== für Ritter**\nPaul findet das Leben im Mittelalter ==aufregend== und spannend. In seinen Träumen reitet, ==schwimmt== und kämpft er wie ein ==Ritter==. Auch kennt er die Ritterzeit gut: Die Söhne der Ritter wurden damals fast alle zum Knappen ausgebildet. Sie ==stellten== Waffen her, lernten zu ==kämpfen== und zu jagen. Jeder ==Knappe== musste einem Ritter dienen und sich sehr anstrengen. Wenn ein Knappe besonders ==mutig== war und seine ==Ausbildung== erfolgreich ==beendet== hatte, wurde er feierlich zum Ritter geschlagen. Darauf konnte er stolz sein." } },
  erfolg(["Ich überlege, was im Text steht.", "Ich untersuche jedes Wort, hinter dem eine Denkblase steht. Welche Strategien helfen mir, das Wort richtig zu schreiben? Ich färbe die Denkblasen in den entsprechenden Farben ein.", "Ich lasse mir den Text diktieren."]),
  { name: "Welche Strategie hilft?", typ: "strategien", d: { anw: "Welche Strategien helfen mir, das Wort richtig zu schreiben?", modus: "kreuzen", system: "duden", eigenAn: true,
    eigenWoerter: "schwärmt = Verwandte suchen\naufregend = Verlängern\nschwimmt = Vokal\nRitter = Vokal\nstellten = Vokal\nkämpfen = Verwandte suchen\nKnappe = Vokal\nmutig = Verlängern\nAusbildung = Zerlegen\nbeendet = Zerlegen" } },
] });

/* ===================== Merken ===================== */
blatt({ s: 37, titel: "Üben mit Merkzetteln (S. 37)", gruppe: "Merken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Üben mit Merkzetteln", typ: "kasten", d: { titel: "Üben mit Merkzetteln", stil: "merk", text: "Ich habe verschiedene Möglichkeiten, Merkwörter auf kleine Zettel zu schreiben und sie mir damit einzuprägen." } },
  { name: "Techniken", typ: "aufgabe", d: { anw: "Ich probiere verschiedene Techniken aus.", z: 0 } },
  { name: "Merkwörter 1", typ: "kasten", d: { titel: "Merkwörter", stil: "tipp", text: "Hai, Kaiser, Mais, Laich, Mai" } },
  { name: "Farbe und Größe", typ: "aufgabe", d: { anw: "Ich schreibe jedes Merkwort in unterschiedlicher Farbe und Größe auf.", z: 0 } },
  { name: "Merkzettel 1", typ: "reflexion", d: { farbe: "beige", sp: 4, hoehe: 22, linien: false, text: "", leer: 8 } },
  { name: "Merkwörter 2", typ: "kasten", d: { titel: "Merkwörter", stil: "tipp", text: "ihr, ihm, ihn" } },
  { name: "Verschiedene Schriften", typ: "aufgabe", d: { anw: "Ich schreibe jedes Merkwort dreimal in verschiedenen Schriften auf.", z: 0 } },
  { name: "Merkzettel 2", typ: "reflexion", d: { farbe: "blau", sp: 4, hoehe: 22, linien: false, text: "", leer: 3 } },
] });
blatt({ s: 39, titel: "Üben mit dem Lernplakat (S. 39)", gruppe: "Merken", thema: "doppelkonsonant-dehnung", aufgaben: [
  { name: "Dehnungs-h", typ: "gruppen", d: { anw: "Ich schreibe die Merkwörter mit Dehnungs-h geordnet auf das Lernplakat.", vorlage: "eigen", modus: "karten", n: 25,
    eigenSpalten: "ah/äh, eh, oh/öh, uh/üh", eigenItems: "Hahn = 1\nJahr = 1\nähnlich = 1\nkahl = 1\nGefahr = 1\nwählen = 1\nLehrerin = 2\nzehn = 2\nmehr = 2\nnehmen = 2\nVerkehr = 2\nehrlich = 2\nBohne = 3\nHöhle = 3\nwohnen = 3\nohne = 3\nSöhne = 3\nfroh = 3\nFloh = 3\nStuhl = 4\nUhr = 4\nBühne = 4\nberühmt = 4\nfühlen = 4\nfrüh = 4" } },
] });
blatt({ s: 40, titel: "Üben mit der Lernkartei (S. 40)", gruppe: "Merken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Üben mit der Lernkartei", typ: "kasten", d: { titel: "Üben mit der Lernkartei", stil: "merk", text: "Auf meine Karteikarten schreibe ich zu den Merkwörtern verwandte Formen auf. So kann ich mir die Merkwörter besser merken." } },
  { name: "Karteikarten anlegen", typ: "aufgabe", d: { anw: "Ich lege Karteikarten an.", z: 0 } },
  { name: "Personalformen", typ: "aufgabe", d: { anw: "Ich schreibe alle sechs Personalformen auf.", z: 0 } },
  { name: "Karte Verb", typ: "reflexion", d: { farbe: "weiss", sp: 2, hoehe: 34, linien: true, text: "verlieren", leer: 1 } },
  { name: "Mehrzahl", typ: "aufgabe", d: { anw: "Ich schreibe die Mehrzahl und verwandte Wörter auf.", z: 0 } },
  { name: "Karte Nomen", typ: "reflexion", d: { farbe: "weiss", sp: 2, hoehe: 34, linien: true, text: "der Vorhang", leer: 1 } },
  { name: "Vergleichsstufen", typ: "aufgabe", d: { anw: "Ich schreibe die 1. und 2. Vergleichsstufe und verwandte Wörter auf.", z: 0 } },
  { name: "Karte Adjektiv", typ: "reflexion", d: { farbe: "weiss", sp: 2, hoehe: 34, linien: true, text: "zahm", leer: 1 } },
  { name: "Diktieren", typ: "kasten", d: { titel: "", stil: "tipp", text: "Ich lasse mir die Merkwörter diktieren. Richtig geschriebene dürfen ein Fach weiter." } },
] });
blatt({ s: 41, titel: "Üben mit dem Merkheft (S. 41)", gruppe: "Merken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Abschreiben und auswendig", typ: "tabelle", d: tab("Ich schreibe die Wörter ab. Anschließend decke ich sie nacheinander zu und schreibe sie auswendig auf.", ["Merkwörter", "abschreiben", "auswendig aufschreiben"],
    ["das Xylofon", "die Axt", "der Mixer", "der Experte", "explodieren", "extra", "die Hexe", "mixen", "die Nixe", "die Praxis", "das Taxi", "der Text", "der Boxer", "die X-Beine"].map(w => [w, "", ""])) },
] });
blatt({ s: 42, titel: "Üben mit Reimen und Eselsbrücken (S. 42)", gruppe: "Merken", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Doppel-a", typ: "lueckentext", d: { anw: "Ich suche das passende Reimwort und lerne den Spruch auswendig.", text: "Doppel-a, das ist doch klar,\nsind in Waage, Haar und [Paar].", speicher: true, extra: true, extraText: "Saal, Staat, Aal, Aas", laenge: "gleich" } },
  { name: "Tiger", typ: "lueckentext", d: { anw: "", text: "Den [Tiger] sprich mit langem i,\njedoch mit ie schreib ihn nie.", speicher: true, extra: true, extraText: "Fibel, Brise, Nische, Kino, Igel", laenge: "gleich" } },
  { name: "Schnecken", typ: "lueckentext", d: { anw: "", text: "Wir kecken Schnecken spielen gern [Verstecken].\nHinter hohem Gras und [Hecken]\nsind wir schwer nur zu [entdecken].", speicher: true, extra: true, extraText: "lecker, erschrecken, meckern", laenge: "gleich" } },
] });
blatt({ s: 43, titel: "Diktat „Tiefe Gefühle“ (S. 43)", gruppe: "Diktate", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Merkwörter", typ: "kasten", d: { titel: "Merkwörter", stil: "tipp", text: "Gefühl, vier, Mädchen, Ohr, verraten, Lehrerin, Text, verlieben" } },
  { name: "Tiefe Gefühle", typ: "abschreiben", d: { anw: "Ich merke mir einen Satz, decke ihn ab und schreibe ihn auswendig darunter.", wahl: "eigen", schritte: false,
    text: "Tiefe Gefühle\nIn der vierten Klasse ist etwas los.\nDie Mädchen tuscheln.\nSie flüstern sich etwas ins Ohr.\nKeiner verrät das Geheimnis.\nDie Lehrerin schlägt die Tafel auf.\nDa steht der Text:\nRobin ist in Nele verliebt." } },
  erfolg(["Ich überlege, was im Text steht.", "Ich übe die Merkwörter auf unterschiedliche Weise.", "Ich merke mir einen Satz, decke ihn ab und schreibe ihn auswendig darunter.", "Ich lasse mir den Text diktieren."]),
] });

/* ===================== Nachschlagen ===================== */
blatt({ s: 46, titel: "Vorne? In der Mitte? Hinten? (S. 46)", gruppe: "Nachschlagen", thema: "woerterbuch", aufgaben: [
  { name: "Alphabet ergänzen", typ: "tabelle", d: { anw: "Ich ergänze das Alphabet. Danach wähle ich ein Thema für ein Abc aus und suche zu jedem Buchstaben ein Wort, das zum Thema passt.", ...TAB, kopf: false, align: "mitte", zh: 10, zl: 2, sp: 13,
    zellen: [["A", "B", "[C]", "[D]", "E", "F", "[G]", "[H]", "[I]", "J", "[K]", "[L]", "M"], ["[N]", "O", "P", "[Q]", "R", "S", "[T]", "U", "[V]", "[W]", "X", "Y", "[Z]"]] } },
  { name: "Themen", typ: "kasten", d: { titel: "Themen", stil: "tipp", text: "Sport   Technik   Tiere" } },
  { name: "Mein Thema", typ: "tabelle", d: { ...TAB, kopf: true, zh: 9, zl: 14, sp: 4, breiten: "gleich", zellen: [["Mein Thema:", "[Tiere]", "", ""], ...(l => l.map((w, i) => [String.fromCharCode(65 + i), `[${w[0]}]`, String.fromCharCode(78 + i), w[1] ? `[${w[1]}]` : ""]))(
    [["Aal", "Nilpferd"], ["Bär", "Ochse"], ["Chamäleon", "Pferd"], ["Dachs", "Qualle"], ["Esel", "Ratte"], ["Fuchs", "Storch"], ["Giraffe", "Tiger"], ["Hase", "Unke"], ["Igel", "Vogel"], ["Jaguar", "Wal"], ["Käfer", ""], ["Löwe", "Yak"], ["Maulwurf", "Zebra"]])] } },
] });
blatt({ s: 50, titel: "Einen Nebeneintrag finden (S. 50)", gruppe: "Nachschlagen", thema: "woerterbuch", aufgaben: [
  { name: "Nebeneinträge verbinden", typ: "zuordnen", d: { anw: "Ich verbinde die Nebeneinträge mit dem passenden Haupteintrag und kontrolliere im Wörterbuch.",
    text: [["hochkant", "hoch"], ["am höchsten", "hoch"], ["reisefertig", "reisen"], ["der Reisepass", "reisen"], ["wässrig", "das Wasser"], ["die Länge", "lang"], ["der Reiseführer", "reisen"], ["länglich", "lang"], ["hochnäsig", "hoch"], ["wasserdicht", "das Wasser"],
      ["längst", "lang"], ["das Hochwasser", "hoch"], ["das Reisefieber", "reisen"], ["der Wasserfall", "das Wasser"], ["der Hochsprung", "hoch"], ["wasserscheu", "das Wasser"], ["der Langlauf", "lang"], ["der Wasserhahn", "das Wasser"], ["die Reise", "reisen"], ["die Wasserverschmutzung", "das Wasser"]].map(([a, b]) => `${a} = ${b}`).join("\n") } },
] });
blatt({ s: 53, titel: "Eine veränderte Form (S. 53)", gruppe: "Nachschlagen", thema: "woerterbuch", aufgaben: [
  { name: "Viele, viele Rekorde", typ: "text", d: { text: "**Viele, viele Rekorde**\nDas ==größte== Auge hat der Riesentintenfisch.\nDer Kaumuskel ist der ==kräftigste== Muskel des Menschen.\n868 Jugendliche schlugen gemeinsam den ==riesigsten== Purzelbaum.\nEiner der ==ältesten== Buchstaben ist das O.\nDen ==längsten== Schluckauf hatte ein Mann. Er litt 69 Jahre und 5 Monate darunter.\nDer ==höchste== Baum ist der Rieseneukalyptus.\nDer ==tiefste== deutsche See ist der Bodensee.\nDie ==kleinsten== Nester bauen die Kolibris. Sie sind etwa halb so groß wie eine Walnuss.\nDie ==dicksten== Dinosaurier waren die Ankylosauriden.\nDer ==beste== Taucher ist der Pottwal." } },
  { name: "Grundstufe", typ: "tabelle", d: tab("Ich schreibe die Grundstufe der markierten Adjektive auf und suche sie im Wörterbuch.", ["", "Grundstufe"],
    [["größte", "[groß]"], ["kräftigste", "[kräftig]"], ["riesigsten", "[riesig]"], ["ältesten", "[alt]"], ["längsten", "[lang]"], ["höchste", "[hoch]"], ["tiefste", "[tief]"], ["kleinsten", "[klein]"], ["dicksten", "[dick]"], ["beste", "[gut]"]]) },
] });
blatt({ s: 54, titel: "Eine veränderte Form (S. 54)", gruppe: "Nachschlagen", thema: "woerterbuch", aufgaben: [
  { name: "Form im Wörterbuch", typ: "zuordnen", d: { anw: "Ich verbinde die Nomen, Adjektive und Verbformen mit der Form, unter der ich sie im Wörterbuch finde.",
    text: "der Hechtsprung = der Hecht\ndas Lätzchen = der Latz\nder Arzttermin = der Arzt\ner bog = biegen\ner empfahl = empfehlen\nfitter = fit\ner hielt = halten\nam klügsten = klug\ndie Kräne = der Kran\ndie Nächte = die Nacht\ndie Öfen = der Ofen\nhärter = hart\ndie Schätze = der Schatz\nsie hat gesessen = sitzen\ndu verdienst = verdienen" } },
] });

blatt({ s: 56, titel: "Ein zusammengesetztes Wort (S. 56)", gruppe: "Nachschlagen", thema: "woerterbuch", aufgaben: [
  { name: "Wörter zerlegen", typ: "tabelle", d: tab("Ich zerlege jedes Wort in die Teile, nach denen ich im Wörterbuch suchen muss. Ich trage die Seitenzahlen ein.", ["Wort", "Teile", "Seitenzahlen"], [["Zimtstern", "Zimt | stern", "S. 197 · S. 155"]].concat([
    ["eiskalt", "eis | kalt", "S. 43 · S. 80"], ["Absprung", "Ab | sprung", "S. 8 · S. 152"], ["Löwenmähne", "Löwen | mähne", "S. 97 · S. 98"], ["Waldweg", "Wald | weg", "S. 186 · S. 188"], ["kleinkariert", "klein | kariert", "S. 85 · S. 81"],
    ["Hinterradbremse", "Hinter | rad | bremse", "S. 74 · S. 122 · S. 30"], ["Windeleimerdeckel", "Windel | eimer | deckel", "S. 191 · S. 41 · S. 34"], ["Meerwasserbecken", "Meer | wasser | becken", "S. 100 · S. 187 · S. 21"], ["Buntspecht", "Bunt | specht", "S. 32 · S. 151"],
    ["Kopfsteinpflaster", "Kopf | stein | pflaster", "S. 88 · S. 155 · S. 116"], ["giftgrün", "gift | grün", "S. 65 · S. 68"], ["honiggelb", "honig | gelb", "S. 75 · S. 61"], ["Scheibenwischanlage", "Scheiben | wisch | anlage", "S. 135 · S. 192 · S. 13"],
    ["Feuersalamander", "Feuer | salamander", "S. 53 · S. 132"], ["Unterwassertaucher", "Unter | wasser | taucher", "S. 172 · S. 187 · S. 162"]].map(([w, t, n]) => [w, `[${t}]`, `[${n}]`]))) },
] });
blatt({ s: 57, titel: "Ein zusammengesetztes Wort (S. 57)", gruppe: "Nachschlagen", thema: "woerterbuch", aufgaben: [
  { name: "Steht es im Wörterbuch?", typ: "tabelle", d: tab("Ich überprüfe, ob das zusammengesetzte Wort in meinem Wörterbuch steht. Wenn nicht, dann suche ich das Grundwort.", ["", "", "", "ja", "nein", ""],
    [["ver", "schmieren", "finde ich", "", "✕", "schmieren"]].concat([["Um", "leitung", "ja"], ["Ent", "warnung", "ja"], ["los", "lassen", "ja"], ["Ab", "fahrt", "ja"], ["ver", "schieben", "nein", "schieben"], ["Zu", "fahrt", "nein", "Fahrt"], ["ent", "erben", "nein", "erben"],
      ["zer", "fließen", "nein", "fließen"], ["ent", "führen", "ja"], ["um", "leiten", "ja"], ["auf", "stehen", "nein", "stehen"], ["Zu", "fall", "ja"], ["un", "gemütlich", "nein", "gemütlich"], ["ver", "irren", "ja"], ["zu", "zwinkern", "nein", "zwinkern"]]
      .map(([v, w, j, g]) => [v, w, "finde ich", j === "ja" ? "[✕]" : "", j === "nein" ? "[✕]" : "", g ? `[${g}]` : ""])), { align: "links", breiten: "inhalt" }) },
] });

/* ===================== Kontrollieren ===================== */
blatt({ s: 62, titel: "Wie kontrollieren? (S. 62)", gruppe: "Kontrollieren", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Auswendig aufschreiben", typ: "abschreiben", d: { anw: "Ich lese jeweils einen Satz, decke ihn ab und schreibe ihn auswendig auf.", wahl: "eigen", schritte: false,
    text: "1. Oskar liest gern.\n2. Er geht oft in die Stadtbücherei.\n3. Am liebsten mag er spannende Geschichten.\n4. Oskar liest den Klappentext eines Buches.\n5. Dieser Krimi gefällt ihm.\n6. Jetzt muss er nur noch seinen Leseausweis zeigen.\n7. Aber den hat er zu Hause vergessen." } },
  { name: "Mit der Kontrollkarte", typ: "aufgabe", d: { anw: "Jetzt lese ich meinen Text mit der Kontrollkarte Wort für Wort: einmal von vorne und einmal von hinten. Ich füge ausgelassene Buchstaben und Wörter ein. Falsch geschriebene Wörter schreibe ich noch einmal richtig auf:", z: 2 } },
] });
blatt({ s: 63, titel: "Wie kontrollieren? (S. 63)", gruppe: "Kontrollieren", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Das geteilte Zimmer", typ: "text", d: { text: "**Das geteilte Zimmer**\nEmma und Tina teilen sich ein Zimmer. Oft ärgert sich Emma über die ==unordnung== ihrer Schwester. Tinas Bücher und Spielsachen sind über das ganze Zimmer ==ferstreut==. Ihr buntes ==Sommerkleit== liegt unter dem Bett und im Regal stehen die schmutzigen Schuhe. Nie ==reumt== Tina auf. Da hat Emma eine ==Ide==. Sie nimmt ihr Springseil und legt es mitten ins Zimmer. Diese Grenze darf nicht ==überschriten== werden. Da klingelt Emmas Freundin an der Tür. Wie soll Emma jetzt aus dem Zimmer kommen?" } },
  { name: "Rechtschreibhilfen", typ: "tabelle", d: tab("Ich schaue die falsch geschriebenen Wörter genau an, denke nach und schreibe sie richtig hinter die passende Rechtschreibhilfe.", ["Rechtschreibhilfe", "Wort"],
    [["Ich verlängere das Wort, um den Laut am Ende des Wortes besser zu hören.", "[Sommerkleid]"], ["Ich entscheide: kurzer oder langer Vokal? Auf einen kurzen Vokal folgen meistens zwei Konsonanten.", "[überschritten]"],
     ["Wörter mit dem Wortbaustein -ung sind Nomen. Ich schreibe sie groß.", "[Unordnung]"], ["Ich suche ein verwandtes Wort mit au.", "[räumt]"], ["Ich zerlege das Wort. Den Wortbaustein ver muss ich mir merken.", "[verstreut]"], ["Wörter mit doppeltem Vokal muss ich mir merken.", "[Idee]"]], { breiten: "inhalt" }) },
] });
blatt({ s: 65, titel: "Wie verbessern? (S. 65)", gruppe: "Kontrollieren", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Fehlende Buchstaben", typ: "fehlertext", d: { anw: "Ich setze ein Auslassungszeichen (V), wenn ein Buchstabe fehlt, und füge ihn ein.", anzahl: false,
    text: "{Büchr|Bücher}   {Adventskanz|Adventskranz}   {Geburtstagtorte|Geburtstagstorte}   du {schimfst|schimpfst}   {Kartofflsalat|Kartoffelsalat}   {Spagelschäler|Spargelschäler}   er {remplt|rempelt}   {Gaten|Garten}   {Briefmaken|Briefmarken}   {Spingseil|Springseil}   {Mantl|Mantel}   {achzehn|achtzehn}   {aussuchn|aussuchen}" } },
] });
blatt({ s: 66, titel: "Wie verbessern? (S. 66)", gruppe: "Kontrollieren", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Ausgelassene Buchstaben", typ: "tabelle", d: tab("Ich setze Silbenbögen, füge die ausgelassenen Buchstaben ein und schreibe das Wort richtig auf. Dabei spreche ich in Silben mit.", ["", "richtig geschrieben"],
    [["Kuchengabl", "[Kuchengabel]"], ["Wintereise", "[Winterreise]"], ["abbrechn", "[abbrechen]"], ["Kezenleuchter", "[Kerzenleuchter]"], ["Untericht", "[Unterricht]"], ["Kellerteppe", "[Kellertreppe]"], ["Katznfutter", "[Katzenfutter]"], ["Rasemäher", "[Rasenmäher]"],
     ["Marmeladengas", "[Marmeladenglas]"], ["Blumntopf", "[Blumentopf]"], ["Jahresziten", "[Jahreszeiten]"], ["Klassenabeitsheft", "[Klassenarbeitsheft]"]]) },
] });
blatt({ s: 67, titel: "Wie verbessern? (S. 67)", gruppe: "Kontrollieren", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Fehlende Wörter", typ: "fehlertext", d: { anw: "Ich lese genau und überlege, an welchen Stellen Wörter fehlen. Dort setze ich ein Auslassungszeichen, das ich nummeriere. Bei den Wörtern ergänze ich die dazugehörigen Zahlen.", anzahl: false,
    text: "Der Wasserfrosch lebt ständig im und am Wasser. Ab Oktober {verkriecht sich|verkriecht (1) er sich} tief in Laub und Schlamm. Er bleibt dort {mehrere bewegungslos|mehrere (2) Monate bewegungslos} liegen. In dieser {Zeit er|Zeit (3) frisst er} nichts. Die Luft zum Atmen nimmt {er die|er (4) über die} Haut auf. Seine Winterruhe endet im Frühling. Die ersten warmen Tage verwandeln den starren Frosch in {ein Tier|ein (5) springlebendiges Tier} am Teich. {Bald er|Bald (6) wird er} wieder laut quaken. Dann kann man {ihn den|ihn (7) auf den} Seerosenblättern sitzen sehen und {beim von|beim (8) Jagen von} Insekten beobachten." } },
  { name: "Diese Wörter fehlen", typ: "kasten", d: { titel: "Diese Wörter fehlen:", stil: "info", text: "er   Monate   frisst   über   springlebendiges   wird   auf   Jagen" } },
] });
blatt({ s: 68, titel: "Wie verbessern? (S. 68)", gruppe: "Kontrollieren", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Zwei Fehler je Satz", typ: "fehlertext", d: { anw: "Jeder Satz enthält zwei Fehler. Ich suche und verbessere sie.", anzahl: false,
    text: "{Fiele|Viele} Menschen halten in ihrer {Wonung|Wohnung} ein Tier.\nKatzen und Hunde {zälen|zählen} zu den {belibtesten|beliebtesten} Haustieren.\nSie {sint|sind} aber nicht {überal|überall} erlaubt.\nHamster und {Meerschweinschen|Meerschweinchen} darf man fast in jeder {wohnung|Wohnung} halten.\n{Welensittiche|Wellensittiche} stören auch keine {Nachtbarschaft|Nachbarschaft}.\nAuch {fische|Fische} {gehöhren|gehören} zu den ruhigen Haustieren.\n{Gereuschlos|Geräuschlos} gleiten sie {druchs|durchs} Wasser.\nAber streicheln {kan|kann} man sie {lieder|leider} nicht." } },
] });
blatt({ s: 79, titel: "Kontrollkarte (S. 79)", gruppe: "Kontrollieren", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Schneidelinie", typ: "linie", d: { art: "schere" } },
  { name: "Kontrollkarte", typ: "kasten", d: { titel: "Kontrollkarte", stil: "tipp", text: "**1.** Ich lese den ganzen Text von vorne nach hinten.\nFehlt ein Wort?\nFehlt ein Satzzeichen?\nIst jeder Satz sinnvoll?\n**2.** Ich lese Wort für Wort von hinten nach vorne.\nFehlt ein Buchstabe?\nStimmt die Reihenfolge der Buchstaben?\nIch markiere Wörter, bei denen ich unsicher bin.\n**3.** Ich prüfe die markierten Wörter.\nIst das Wort ein Nomen?\nKann ich das Wort verlängern?\nKann ich das Wort zerlegen?\nGibt es ein verwandtes Wort?\n**4.** Ich schlage im Wörterbuch nach, wenn ich mir nicht sicher bin." } },
  { name: "Schneidelinie", typ: "linie", d: { art: "schere" } },
] });
DIKTATE.forEach(AB.bwgsBlatt);
})();
