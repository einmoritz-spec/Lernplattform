/* Arbeitsblatt – Vorlagen für neue Blätter */
AB.VORLAGEN = [
  { name: "Rechnen bis 20", kurz: "Klasse 1", s: { lin: "1", groesse: 17 }, bs: () => [
    { typ: "paeckchen", art: "plus10", n: 9, sp: 3 },
    { typ: "zwanzigerfeld", feld: "20", n: 4 },
    { typ: "zahlenhaus", dach: 10, n: 3, stockwerke: 5 },
    { typ: "paeckchen", anw: "Setze ein: <, > oder =", art: "vergleich20", n: 9, sp: 3 },
    { typ: "selbst" }] },
  { name: "Rechnen bis 100", kurz: "Klasse 2", s: { lin: "2" }, bs: () => [
    { typ: "paeckchen", art: "pm100", n: 12, sp: 3 },
    { typ: "zahlenmauer", stufen: 3, max: 100, n: 4, modus: "gemischt" },
    { typ: "rechendreieck", max: 100, n: 2, modus: "innen", br: "1" },
    { typ: "hundertertafel", luecken: 30 },
    { typ: "selbst" }] },
  { name: "Einmaleins", kurz: "Klasse 2/3", s: { lin: "3" }, bs: () => [
    { typ: "paeckchen", art: "mal", reihe: 0, n: 12, sp: 3 },
    { typ: "paeckchen", anw: "Ergänze.", art: "platzmal", reihe: 0, n: 9, sp: 3 },
    { typ: "rechentabelle", op: "·", max: 10, zeilen: 4, spalten: 5 },
    { typ: "paeckchen", anw: "Teile mit Rest.", art: "rest", n: 6, sp: 2, niveau: 3 },
    { typ: "selbst" }] },
  { name: "Schriftlich rechnen", kurz: "Klasse 3/4", s: { lin: "4" }, bs: () => [
    { typ: "schriftlich", op: "+", stellen: 3, n: 4 },
    { typ: "schriftlich", op: "−", stellen: 3, n: 4 },
    { typ: "zahlenstrahl", von: 0, bis: 1000, schritt: 10, beschr: 10, anzahl: 4 },
    { typ: "selbst" }] },
  { name: "Uhr und Geld", kurz: "Klasse 2", s: { lin: "2" }, bs: () => [
    { typ: "uhr", genau: "viertel", n: 4 },
    { typ: "uhr", anw: "Zeichne die Zeiger ein.", modus: "zeichnen", genau: "halb", n: 4 },
    { typ: "geld", n: 4, max: 10 }] },
  { name: "Anfangsunterricht", kurz: "Klasse 1 Deutsch", s: { lin: "1", groesse: 18 }, bs: () => [
    { typ: "anlaut", modus: "anlaut", anw: "Welcher Laut ist das? Schreibe ihn auf.", laute: "m, a, l, o, s, i, e, n" },
    { typ: "anlaut", woerter: "Mama, Oma, Sofa, Limo" },
    { typ: "linien", anw: "Spure nach und schreibe weiter.", modus: "nachspuren", text: "Mama Oma Mimi", z: 3, lin: "1" }] },
  { name: "Rechtschreibung", kurz: "Klasse 2/3", s: { lin: "2" }, bs: () => [
    { typ: "lueckentext" },
    { typ: "buchstabensalat" },
    { typ: "abc" },
    { typ: "silben", art: "aufgabe", anw: "Zeichne die Silbenbögen ein.", text: "Fenster Tomate Banane\nSchule Ameise Kartoffel" }] },
  { name: "Lesetext mit Fragen", kurz: "Lesen", s: { lin: "4" }, bs: () => [
    { typ: "ueberschrift", text: "Der Igel im Herbst", stufe: "2" },
    { typ: "text", text: "Im Herbst frisst sich der Igel eine dicke Fettschicht an. Er sucht Käfer, Würmer und Schnecken. Wenn es kalt wird, baut er sich ein Nest aus Laub. Dort schläft er bis zum Frühling. Im Winterschlaf schlägt sein Herz ganz langsam.", zeilenNr: true },
    { typ: "aufgabe", anw: "Was frisst der Igel?", loesung: "Käfer, Würmer und Schnecken", z: 2 },
    { typ: "aufgabe", anw: "Woraus baut der Igel sein Nest?", loesung: "aus Laub", z: 1 },
    { typ: "richtigfalsch", text: "Der Igel schläft im Winter. = r\nDer Igel frisst Äpfel. = f\nSein Herz schlägt im Winterschlaf schnell. = f" }] },
  { name: "Lernzielkontrolle", kurz: "mit Punkten und Selbsteinschätzung", s: { kopf: { name: true, datum: true, klasse: true } }, bs: () => [
    { typ: "paeckchen", art: "pm100", n: 6, sp: 3, niveau: 1 },
    { typ: "zahlenmauer", stufen: 3, max: 100, n: 3, modus: "gemischt", niveau: 2 },
    { typ: "aufgabe", anw: "Lea hat 45 €. Sie kauft ein Buch für 18 €. Wie viel Geld hat sie noch?", loesung: "45 € − 18 € = 27 €. Sie hat noch 27 €.", z: 3, niveau: 3 },
    { typ: "tabelle", anw: "", zellen: [["Aufgabe", "1", "2", "3", "Summe"], ["Punkte", "/ 6", "/ 6", "/ 4", "/ 16"]], kopf: true, zh: 9 },
    { typ: "selbst" }] },
  { name: "Rätselblatt", kurz: "Suchsel und Kreuzworträtsel", bs: () => [
    { typ: "suchsel" },
    { typ: "kreuzwort" }] },
  { name: "Checkliste Buchvorstellung", kurz: "Bewertung · Kinder, zweimal zum Ausschneiden", titel: "", s: { kopf: {} }, bs: () => [{ typ: "bewertung", thema: "buch", form: "check", doppelt: true, name: false }] },
  { name: "Bewertung Buchvorstellung", kurz: "Bewertung · Klassenübersicht (quer)", titel: "", s: { kopf: {}, format: "quer" }, bs: () => [{ typ: "bewertung", thema: "buch", form: "klasse" }] },
  { name: "Checkliste Gedicht aufsagen", kurz: "Bewertung · Kinder, zweimal zum Ausschneiden", titel: "", s: { kopf: {} }, bs: () => [{ typ: "bewertung", thema: "gedicht", form: "check", doppelt: true, name: false }] },
  { name: "Bewertung Gedicht aufsagen", kurz: "Bewertung · Klassenübersicht (quer)", titel: "", s: { kopf: {}, format: "quer" }, bs: () => [{ typ: "bewertung", thema: "gedicht", form: "klasse" }] },
  { name: "Checkliste Plakat", kurz: "Bewertung · Kinder, zweimal zum Ausschneiden", titel: "", s: { kopf: {} }, bs: () => [{ typ: "bewertung", thema: "plakat", form: "check", doppelt: true, name: false }] },
  { name: "Bewertung Plakat", kurz: "Bewertung · Klassenübersicht (quer)", titel: "", s: { kopf: {}, format: "quer" }, bs: () => [{ typ: "bewertung", thema: "plakat", form: "klasse" }] },
  { name: "Checkliste Präsentation", kurz: "Bewertung · Kinder, zweimal zum Ausschneiden", titel: "", s: { kopf: {} }, bs: () => [{ typ: "bewertung", thema: "praesentation", form: "check", doppelt: true, name: false }] },
  { name: "Bewertung Präsentation", kurz: "Bewertung · Klassenübersicht (quer)", titel: "", s: { kopf: {}, format: "quer" }, bs: () => [{ typ: "bewertung", thema: "praesentation", form: "klasse" }] },
  { name: "Bewertung Geschichten", kurz: "Bewertung · Kurs 3/4 mit Punkten", titel: "", s: { kopf: {} }, bs: () => [{ typ: "bewertung", thema: "geschichte34", form: "kind" }] },
  { name: "Bewertung Geschichten (Kurs 1/2)", kurz: "Bewertung · mit Punkten", titel: "", s: { kopf: {} }, bs: () => [{ typ: "bewertung", thema: "geschichte12", form: "kind" }] },
];
