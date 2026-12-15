/* Duden Basiswissen Deutsch – Merkblätter (Sprache untersuchen → Gruppe „Merkblätter“)
   und „Lernen planen“ (Fächerleiste Klasse): Lerntagebuch, Wochenplan, Übungslisten (aus den Daten erzeugt). */
(() => {
"use strict";
const blatt = AB.bwgsBlatt, TAB = { kopf: true, zh: 0, align: "links", breiten: "inhalt", linien: "alle", farbe: "gelb", senk: "mitte" };

/* ---------- Merkblätter ---------- */
blatt({ nr: "M1", titel: "Merkblatt Wortarten", klasse: "3", bereich: "Sprache untersuchen", gruppe: "Merkblätter", thema: "wortarten", aufgaben: [
  { name: "Wortarten", typ: "tabelle", d: { ...TAB, breiten: "gleich", senk: "oben", zl: 6, sp: 2, zellen: [
    ["Wörter, die sich verändern", "Wörter, die sich nicht verändern"],
    ["**Artikel**\nder, die, das, dem, den, ein, eine, einem, einen", "**Bindewörter**\nund, oder, weil, obwohl, dass"],
    ["**Nomen**\nHund, Hunde · Katze, Katzen · Huhn, Hühner", "**Umstandswörter**\ngestern, dort, niemals, gern"],
    ["**Verb**\ntragen, du trägst, du hast getragen", "**Verhältniswörter**\nauf, unter, neben"],
    ["**Pronomen**\nich, mir, mich, er, ihm, ihn", ""],
    ["**Adjektiv**\nschön, schöner, am schönsten", ""]] } },
] });

blatt({ nr: "M2", titel: "Merkblatt Fachbegriffe", klasse: "3", bereich: "Sprache untersuchen", gruppe: "Merkblätter", thema: "wortarten", aufgaben: [
  { name: "Fachbegriffe", typ: "tabelle", d: { ...TAB, zebra: true, zl: 28, sp: 3, zellen: [
    ["Deutscher Begriff", "Fachbegriff", "Beispiel"],
    ["Selbstlaut", "Vokal", "a, e, i, o, u"], ["Mitlaut", "Konsonant", "b, c, d, …"], ["Doppellaut", "Zwielaut, Diphthong", "ei, ai, au, …"],
    ["Namenwort", "Nomen, Substantiv", "Eule"], ["Begleiter", "Artikel", "die, eine"], ["Einzahl", "Singular", "die Eule"], ["Mehrzahl", "Plural", "die Eulen"],
    ["1. Fall (wer oder was?)", "Nominativ", "die Eule"], ["2. Fall (wessen?)", "Genitiv", "der Eule"], ["3. Fall (wem?)", "Dativ", "der Eule"], ["4. Fall (wen oder was?)", "Akkusativ", "die Eule"],
    ["Fürwort", "Pronomen", "sie, ihr"], ["Tunwort, Tuwort", "Verb", "erklären"], ["Grundform des Tunworts", "Infinitiv", "erklären"],
    ["Gegenwart", "Präsens", "sie erklärt"], ["1. Vergangenheit", "Präteritum, Imperfekt", "sie erklärte"], ["2. Vergangenheit", "Perfekt", "sie hat erklärt"], ["Zukunft", "Futur", "sie wird erklären"],
    ["Wiewort, Eigenschaftswort", "Adjektiv", "klug"], ["Umstandswort", "Adverb", "gestern"], ["Verhältniswort", "Präposition", "auf, in"], ["Bindewort", "Konjunktion", "und, obwohl"],
    ["Satzgegenstand", "Subjekt", "Die Eule"], ["Satzkern, Satzaussage", "Prädikat", "erklärt"], ["Ergänzung im 3. Fall", "Dativobjekt", "dem Kind"], ["Ergänzung im 4. Fall", "Akkusativobjekt", "den Satz"],
    ["Umstandsbestimmung", "adverbiale Bestimmung", "im Buch"], ["", "", ""]].slice(0, 28) } },
] });

blatt({ nr: "M3", titel: "Merkblatt Satzglieder", klasse: "3", bereich: "Sprache untersuchen", gruppe: "Merkblätter", thema: "satzglieder", aufgaben: [
  { name: "Satzglieder", typ: "tabelle", d: { ...TAB, breiten: "gleich", align: "mitte", zl: 4, sp: 4, zellen: [
    ["Subjekt", "Prädikat", "Objekt", "adverbiale Bestimmung"],
    ["Satzgegenstand", "Satzkern", "Ergänzung", "Umstandsbestimmung"],
    ["wer?", "tut was?", "wem? wen? was?", "wo? wie? wann?"],
    ["Paul", "trifft", "Lisa", "heute Nachmittag."]] } },
  { name: "Merksatz", typ: "kasten", d: { titel: "", stil: "info", align: "mitte", text: "Bei der Bestimmung der Satzglieder helfen diese Fragen. Satzglieder kann man umstellen." } },
] });

/* ---------- Lernen planen (Fächerleiste „Klasse“) ---------- */
const K = AB.BWGS_KLASSE = AB.BWGS_KLASSE || [];
const planen = def => { for (const a of def.aufgaben) a.d = { ...(a.d || {}), herkunft: AB.BWGS_QUELLE }; K.push({ bereich: "Lernen planen", ...def }); };

planen({ nr: "K1", titel: "Lerntagebuch", klasse: "", gruppe: "Lernen planen", aufgaben: [
  { name: "Lerntagebuch", typ: "umschreiben", d: { anw: "Schreibe mit deinen Worten auf.", nummern: false, zeilen: 2,
    text: "Bearbeitetes Thema und Datum:\nDas habe ich geübt.\nDas kann ich besonders gut.\nDas fällt mir noch schwer.\nDas möchte ich noch einmal nachschlagen.\nDiese Fragen möchte ich noch mit einem Erwachsenen klären." } },
] });

planen({ nr: "K2", titel: "Wochenplan", klasse: "", gruppe: "Lernen planen", aufgaben: [
  { name: "Wochenplan", typ: "tabelle", d: { ...TAB, anw: "Hier kannst du deine Termine und Lernzeiten eintragen.", breiten: "inhalt", align: "mitte", zh: 16, zl: 6, sp: 7, zellen: [
    ["Uhrzeit", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
    ["14.00 – 15.00", "", "", "", "", "", ""], ["15.00 – 16.00", "", "", "", "", "", ""], ["16.00 – 17.00", "", "", "", "", "", ""], ["17.00 – 18.00", "", "", "", "", "", ""], ["18.00 – 19.00", "", "", "", "", "", ""]] } },
] });

/* Übungslisten: aus den eingebauten Blättern erzeugt (Nr., Titel), je Klasse eine – nicht abgetippt */
for (const kl of ["1/2", "3", "4"]) {
  const bl = (AB.BWGS || []).filter(x => x.klasse === kl && typeof x.nr === "number").sort((a, b) => a.nr - b.nr);
  if (!bl.length) continue;
  planen({ nr: "U" + kl, titel: "Übungsliste Klasse " + kl, klasse: kl, gruppe: "Lernen planen", aufgaben: [
    { name: "Übungsliste", typ: "tabelle", d: { ...TAB, anw: "Hier kannst du eintragen, welches Arbeitsblatt du bearbeitet und kontrolliert hast.", zebra: true, zl: bl.length + 1, sp: 6,
      zellen: [["Nr.", "Arbeitsblatt", "Datum", "✓", "Wiederholung", "✓"], ...bl.map(x => [String(x.nr), x.titel, "", "", "", ""])] } },
  ] });
}
})();
