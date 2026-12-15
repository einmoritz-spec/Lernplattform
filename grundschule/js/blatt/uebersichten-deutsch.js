/* Arbeitsblatt – Übersichten für Deutsch nach Duden „Die Grundschulgrammatik“ (gsg, 2013), Anhang S. 124–135:
   „Das Haus der Wortarten“, „Das Haus der Wörter“, „Das Haus der Satzglieder“, „Das Haus der Sätze“.
   Keine neuen Bausteine: jede Übersicht ist eine Überschrift mit einer oder mehreren Tabellen (Baustein „tabelle“), bearbeitbar wie jede Tabelle;
   Farbe der Tabelle abschaltbar (Grau). Es gibt jede Übersicht ausgefüllt (Plakat, Heft) und mit Lücken zum Selbst-Ausfüllen
   (Lösung steht in den eckigen Klammern der Zellen, die Lösungsansicht zeigt sie). Texte und Beispiele wörtlich aus dem Buch.
   Dazu die „Schwierigen Verbformen“ aus dem Grundschulwörterbuch (gwb S. 216–222, Daten verbformen-daten.js).
   Erscheinen in der Sammlung „Arbeitsblätter · Sprache untersuchen“, Ansicht „Regeln und Übersichten“, Gruppe „Übersichten“ (sammlungen.js). */
(() => {
"use strict";

/* Tabelle bauen: z = Zellen, o = Einstellungen */
const tab = (zellen, o = {}) => ({ typ: "tabelle", d: { zellen, zl: zellen.length, sp: zellen[0].length, kopf: true, align: "links", breiten: "inhalt", linien: "alle", farbe: "grau", senk: "oben", ...o } });
const ueb = (text, stufe = "2") => ({ typ: "ueberschrift", d: { text, stufe, align: "links" } });

/* L("Nomen") → im Lückenblatt „[Nomen]“, sonst „Nomen“ */
const U = [];
const def = (id, name, such, bauen) => U.push({ id, name, such, bauen });

/* ---- Wortarten: S. 124–125 ---- */
def("wa-veraendern", "Wörter, die sich verändern", "wortarten veränderlich konjugation deklination verb nomen pronomen artikel adjektiv zahladjektiv haus der wortarten gsg 124 125", L => [
  tab([["Wortart", "Beispiele"],
    ["**Konjugation**", ""],
    [L("Verb"), "pflanzen, wachsen, liegen,\nich singe, du singst, sie singen"],
    [L("reflexives Verb"), "sich freuen, sich verlieben, sich bedanken,\nich freue mich, du freust dich, er freut sich, sie freut sich"],
    [L("Hilfsverb"), "haben, sein, werden,\nich habe, du bist, es wird"],
    ["**Deklination**", ""],
    [L("Nomen") + " (Konkreta)", "der Junge, der Baum, die Katze, die Frau, das Kind, das Buch"],
    [L("Nomen") + " (Abstrakta)", "der Traum, die Freude, das Glück"],
    [L("Pronomen"), "ich, du, er, sie, es, mein, dein, sein, dieser, diese, dieses, der, die, das, wer, was, welcher, welche, welches"],
    [L("Artikel"), "der, die, das, des, dem, den, ein, eine, eines, einem, einen"],
    [L("Adjektiv"), "blau, lustig, alt, schnell, schneller, schnellste"],
    [L("Zahladjektiv"), "fünf, dreifach, wenig, zahllos, viel"]], { kopfSp: true, farbe: "gelb" })]);

def("wa-gleich", "Wörter, die sich nicht verändern", "wortarten unveränderlich adverb präposition konjunktion fragewort zahladverb haus der wortarten gsg 125", L => [
  tab([["Wortart", "Beispiele"],
    [L("Adverb"), "sehr, jetzt, überall, draußen, links, oft, darum, gern"],
    [L("Präposition"), "in, an, um, auf, wegen, bei, durch"],
    [L("Konjunktion"), "weil, als, nachdem, dadurch, wegen, dass, wenn, wo"],
    [L("Fragewort"), "wo, wann, warum, wie"],
    [L("Zahladverb"), "zehnmal, erstens, alle"]], { kopfSp: true, farbe: "gruen" })]);

/* ---- Wortbildung: S. 126–127 ---- */
def("wb-bildung", "Wortbildung", "wortbildung zusammensetzung ableitung wortstamm präfix suffix endung fugen-s arbeit haus der wörter gsg 126", L => [
  ueb("Zusammensetzung", "3"),
  tab([["Wortarten", "Beispiel"],
    [L("Nomen") + " + " + L("Nomen") + " = " + L("Nomen"), "Garten + Arbeit = Gartenarbeit"],
    [L("Präposition") + " + " + L("Nomen") + " = " + L("Nomen"), "mit + Arbeit = Mitarbeit"],
    [L("Nomen") + " + " + L("Fugen-s") + " + " + L("Nomen") + " = " + L("Nomen"), "Arbeit + s + Heft = Arbeitsheft"],
    [L("Präposition") + " + " + L("Verb") + " = " + L("Verb"), "über + arbeiten = überarbeiten"],
    [L("Adjektiv") + " + " + L("Nomen") + " = " + L("Nomen"), "fein + Arbeit = Feinarbeit"]], { farbe: "gruen" }),
  ueb("Ableitung", "3"),
  tab([["Präfix", "Wortstamm", "Endung oder Suffix"],
    ["", "arbeit", "en (" + L("Endung") + ")"],
    ["", "arbeit", "sam (" + L("Suffix") + ")"],
    ["", "Arbeit", "er (" + L("Suffix") + ")"],
    ["Ver", "arbeit", "ung (" + L("Suffix") + ")"],
    ["er", "arbeit", "et (" + L("Endung") + ")"]], { farbe: "gruen", align: "mitte" })]);

def("wb-bausteine", "Wortbausteine: Präfix, Fugenzeichen, Suffix, Endung", "wortbausteine präfix fugenzeichen suffix endung vorsilbe nachsilbe haus der wörter gsg 127", () => [
  tab([["Wortbaustein", "Erklärung", "Beispiele"],
    ["Präfix", "Präfixe sind Wortbausteine, die nicht selbstständig stehen können. Sie werden einem Wort vorangestellt.\nPräfixe sind: un-, be-, er-, ver-, miss-, zer-, ent-, ge-, ur- …", "**unbe**arbeitet, **ent**täuschen, **Miss**erfolg"],
    ["Fugenzeichen", "Fugenzeichen verbinden Wörter miteinander.\nFugenzeichen sind: -e-, -n-, -en-, -es-, -s-, -ens-, -er-", "Hund**e**korb, bär**en**stark, herz**ens**gut"],
    ["Suffix", "Suffixe sind Wortbausteine, die nicht selbstständig stehen können. Sie werden einem Wort nachgestellt.\nSuffixe sind: -sam, -bar, -ig, -lich, -isch, -los, -heit, -keit, -ung, -in, -er, -en …", "arbeit**sam**, erfolg**los**, Schön**heit**"],
    ["Endung", "Seine Endung verändert das Verb, je nachdem wie es konjugiert wird.\nEndungen sind: -e, -st, -t, -en, -te, -test, -ten, -tet", "Simon tauch**t**. Wir tauch**en**. Er spendier**te**."]], { kopfSp: true, farbe: "gruen" })]);

/* ---- Satzglieder: S. 128–131 ---- */
def("sg-haus", "Das Haus der Satzglieder", "satzglieder subjekt prädikat dativobjekt akkusativobjekt adverbiale bestimmung zeit ort grund art und weise simon haus gsg 128 129", (L, lue) => {
  const SUBJ = L("Subjekt"), PRAED = L("Prädikat"), DAT = L("Dativobjekt"), AKK = L("Akkusativobjekt"), ZEIT = L("adverbiale Bestimmung der Zeit"), ORT = L("adverbiale Bestimmung des Ortes"),
    GRUND = L("adverbiale Bestimmung des Grundes"), ART = L("adverbiale Bestimmung der Art und Weise");
  const o = { farbe: "blau", align: "mitte", breiten: "gleich", senk: "mitte", zh: lue ? 18 : 0 };
  return [
    tab([[SUBJ, PRAED], ["Simon", "schreibt."]], o),
    tab([[SUBJ, PRAED, DAT, AKK], ["Simon", "sendet", "seiner Freundin", "eine E-Mail."]], o),
    tab([[SUBJ, PRAED, ZEIT, ORT, GRUND, ART], ["Simon", "taucht", "am Nachmittag", "im Schwimmbad", "wegen des schönen Wetters", "mit großem Vergnügen."]], o),
    tab([[SUBJ, PRAED, DAT, ZEIT, ORT, GRUND, ART, AKK], ["Simon", "spendiert", "seiner Freundin", "am Nachmittag", "im Schwimmbad", "wegen des schönen Wetters", "mit großem Vergnügen", "ein Eis."]], o)];
});

def("sg-erklaert", "Satzglieder und ihre Fragen", "satzglieder prädikat subjekt objekt genitivobjekt dativobjekt akkusativobjekt adverbiale bestimmung frageprobe wer was wessen wem wen wo wann warum wie gsg 130 131", L => [
  tab([["Satzglied", "Erklärung", "Beispiel"],
    [L("Prädikat"), "Das Prädikat ist der wichtigste Teil eines Satzes. Es wird immer mit einem konjugierten Verb gebildet.\nNach dem Prädikat fragt man mit **was tut jemand** oder **was geschieht**.", "Simon **taucht**.\nWas tut Simon? → er **taucht**\nEs **blubbert**.\nWas geschieht? → es **blubbert**"],
    [L("Subjekt"), "Das Subjekt steht im **1. Fall** (Nominativ).\nMan fragt nach ihm mit **wer** oder **was**.", "**Simon** schreibt.\nWer schreibt? → **Simon**\n**Die Sonne** scheint.\nWas scheint? → **die Sonne**"],
    [L("Objekt"), "Ein Objekt ergänzt Subjekt und Prädikat in einem Satz. Es gibt weitere Auskünfte. Zu einem Satz können ein oder mehrere Objekte gehören.", "Simon sendet seiner Freundin eine E-Mail."],
    [L("Genitivobjekt"), "(Satzergänzung im **2. Fall**)\nMan fragt nach ihm mit **wessen**.", "Simon gedenkt **seiner Freundin**.\n**Wessen** gedenkt Simon?\n→ **seiner Freundin**"],
    [L("Dativobjekt"), "(Satzergänzung im **3. Fall**)\nMan fragt nach ihm mit **wem**.", "Simon spendiert **seiner Freundin** ein Eis.\n**Wem** spendiert Simon ein Eis?\n→ **seiner Freundin**"],
    [L("Akkusativobjekt"), "(Satzergänzung im **4. Fall**)\nMan fragt nach ihm mit **wen** oder **was**.", "Simon lädt **seine Freundin** ein.\n**Wen** lädt Simon ein?\n→ **seine Freundin**\nSimon spendiert **ein Eis**.\n**Was** spendiert Simon?\n→ **ein Eis**"],
    [L("adverbiale Bestimmung"), "Die adverbiale Bestimmung ergänzt einen Satz mit Angaben über **Ort, Zeit, Grund** und die **Art und Weise**.\nNach ihr fragt man mit **wo, wann, warum, wie**.", "Simon taucht **am Nachmittag**.\n**Wann** taucht Simon? → **am Nachmittag**"]], { kopfSp: true, farbe: "blau" })]);

/* ---- Satzarten und Satzformen: S. 132–135 ---- */
def("sa-satzarten", "Satzarten", "satzarten aussagesatz fragesatz aufforderungssatz ausrufesatz satzschlusszeichen punkt fragezeichen ausrufezeichen haus der sätze gsg 132 133 134", L => [
  tab([["Satzart", "Zeichen", "Beispiel", "Erklärung"],
    [L("Aussagesatz"), L("."), "Sonntags frühstücken wir gemeinsam.", "Mit dem Aussagesatz wird etwas ausgesagt, mitgeteilt oder festgestellt.\nEr endet mit einem Punkt."],
    [L("Fragesatz"), L("?"), "Magst du Milch?\nWem gehört dieses Glas?", "Mit dem Fragesatz kann man etwas erfragen.\nEr endet mit einem Fragezeichen."],
    [L("Aufforderungssatz"), L(". !"), "Schau mal in den Briefkasten.\nHol jetzt sofort die Zeitung!", "Mit dem Aufforderungssatz kann man Befehle, Aufforderungen oder Wünsche ausdrücken.\nEr endet mit einem Punkt.\nMit einem Ausrufezeichen endet er, wenn man etwas sehr bestimmt will."],
    [L("Ausrufesatz"), L("!"), "Was heute wieder alles in der Zeitung steht!", "Mit einem Ausrufesatz drückt man Verwunderung und Bewunderung aus.\nEr endet immer mit einem Ausrufezeichen."]], { kopfSp: true, farbe: "gelb" })]);

def("sa-satzformen", "Satzformen", "satzformen einfacher satz zusammengesetzter satz hauptsatz nebensatz relativsatz indirekter fragesatz leo zeitung haus der sätze gsg 132 133 135", L => [
  tab([["Satzform", "Aufbau", "Beispiel"],
    [L("Einfacher Satz"), L("Hauptsatz"), "Leo deckt den Tisch."],
    [L("Zusammengesetzter Satz"), L("Hauptsatz") + " + " + L("Hauptsatz"), "Leo deckt den Tisch **und** seine Schwester holt die Zeitung."],
    ["", L("Hauptsatz") + " + " + L("Nebensatz"), "Leo deckt den Tisch, **während** seine Schwester die Zeitung holt."]], { kopfSp: true, farbe: "gelb" }),
  tab([["Satz", "Erklärung", "Beispiel"],
    [L("Hauptsatz"), "Der Hauptsatz kann für sich alleine stehen.", "Leos Schwester holt die Zeitung."],
    [L("Nebensatz"), "Der Nebensatz kann nicht für sich alleine stehen. Er wird mit einem Hauptsatz verknüpft.", "Leos Schwester holt die Zeitung, weil sie neugierig auf den Sportteil ist."],
    [L("Relativsatz"), "Der Relativsatz ist ein Nebensatz. Er kann nicht alleine stehen. Er wird durch ein Relativpronomen (bezügliches Fürwort) eingeleitet.\nRelativpronomen sind **der, die, das**.", "Leos Schwester holt die Zeitung, die schon im Briefkasten liegt."],
    [L("Indirekter Fragesatz"), "Der indirekte Fragesatz ist ein Nebensatz. Er kann nicht alleine stehen. Eingeleitet wird er mit den gleichen Fragepronomen und Fragewörtern wie der direkte Fragesatz. Am Ende eines indirekten Fragesatzes steht ein Punkt.", "Einigt euch, wer den Sportteil zuerst liest."]], { kopfSp: true, farbe: "gelb" })]);

/* ---- Schwierige Verbformen: Duden Grundschulwörterbuch (gwb) S. 216–222, je Karte 17 Verben in der Reihenfolge des Buchs (eine Seite);
   mit Lücken fehlen die 1. und 2. Vergangenheit ---- */
(() => {
  const V = AB.VERBFORMEN_GWB || [], N = 17;
  for (let k = 0; k * N < V.length; k++) { const rows = V.slice(k * N, k * N + N), nm = `Schwierige Verbformen: ${rows[0][0]} – ${rows[rows.length - 1][0]}`;
    def("verbformen-" + (k + 1), nm, "verben verbformen schwierige unregelmäßige starke tabelle grundform gegenwart vergangenheit präteritum perfekt konjugation gwb 216 217 218 219 220 221 222 " + rows.map(r => r[0]).join(" "), L => [
      tab([["Grundform", "Gegenwart", "1. Vergangenheit", "2. Vergangenheit"], ...rows.map(r => [r[0], r[1], L(r[2]), L(r[3])])], { kopfSp: true, farbe: "gelb", breiten: "gleich" })]); U[U.length - 1].q = "gwb"; }
})();

/* Einträge für die Sammlung (Gruppe „Übersichten“): jede Übersicht ausgefüllt und mit Lücken */
AB.uebersichten = () => U.flatMap(u => [false, true].map(lue => {
  const bs = u.bauen(lue ? t => "[" + t + "]" : t => t, lue).map(b => ({ typ: b.typ, d: JSON.parse(JSON.stringify(b.d)) }));
  return { id: "u:" + u.id + (lue ? ":lue" : ""), q: u.q || "gsg", name: u.name, sub: lue ? "mit Lücken zum Ausfüllen" : "ausgefüllt", tag: "Übersicht", typ: bs[0].typ, d: bs[0].d, bs, titel: u.name,
    such: ("übersicht auf einen blick merkblatt " + (lue ? "lücken ausfüllen " : "") + u.name + " " + u.such).toLowerCase() };
}));
})();
