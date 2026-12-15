/* Duden „Mach mit! Grammatik 3./4. Klasse“ (mmg): Sprachrätsel von „Die Seite für dich: Mach mit!“ als fertige Blätter (Chip „Rätsel“).
   Nur Rätsel, für die es einen Baustein gibt; Aufgabenstellungen wörtlich, Lösungen aus dem Lösungsteil S. 110–113.
   Nicht übernommen: Rätsel, die an Bildern hängen (Bilderrätsel, Den Zwilling suchen, Wer tut was?, Zwei gehören zusammen, Suchbilder, Was passt zu diesem Schuh?),
   Gitter-Rätsel ohne passenden Baustein (Reiseziele, Märchenraten, Mini-Sudoku), Wissensfragen (Scherzfragen, Was ist das?, Quiz),
   Basteln, Rezepte, Spiele und Bewegung. */
(() => {
"use strict";
const Q = "mmg", HER = "Quelle: Duden – Mach mit! Grammatik 3./4. Klasse";
const blatt = def => AB.bwgsBlatt({ ...def, nr: "mmg" + def.s + (def.t || ""), q: Q, herkunft: HER, klasse: "", gruppe: "Rätsel" });
const TAB = { kopf: false, zh: 9, align: "links", breiten: "gleich", linien: "alle", farbe: "grau" };

/* ---------- Sprache untersuchen ---------- */
blatt({ s: 21, titel: "Berufe-Silbenrätsel (S. 21)", bereich: "Sprache untersuchen", thema: "wortfamilien", aufgaben: [
  { name: "Berufe-Silbenrätsel", typ: "silbenraetsel", d: { anw: "Wenn du die Silben richtig zusammensetzt, findest du insgesamt vier eher seltene Berufe. Die Anfangsbuchstaben erkennst du, weil sie großgeschrieben sind.",
    zeilen: 4, text: "Ka|me|ra|frau\nTä|to|wie|rer\nSpar|gel|bau|er\nPup|pen|spie|le|rin" } },
] });
blatt({ s: 101, titel: "Wetter-Silbenrätsel (S. 101)", bereich: "Sprache untersuchen", thema: "wortfamilien", aufgaben: [
  { name: "Wetter-Silbenrätsel", typ: "silbenraetsel", d: { anw: "Aus diesen Silben kannst du sechs Begriffe zusammensetzen, die alle etwas mit dem Wetter zu tun haben.",
    zeilen: 6, text: "Ge|wit|ter\nHa|gel\nWol|ken|bruch\nBlitz|eis\nSon|nen|schein\nHit|ze|wel|le" } },
] });
blatt({ s: 83, titel: "Noch mehr Theater (S. 83)", bereich: "Sprache untersuchen", thema: "wortfamilien", aufgaben: [
  { name: "Noch mehr Theater", typ: "markieren", d: { lhAus: true, anw: "In diesen Buchstabenreihen haben sich fünf Begriffe versteckt, die zum Theater gehören. Findest du sie? Kreise sie ein.", art: "rahmen", liste: true,
    text: "HISNRUHWTOMITEWERPF[MASKE]LODA\nBRUSOPSCHNELSI[VORHANG]HOPMNOM\nGELK[PUBLIKUM]AMIDREISÖLZTZIWORE\nLEEWIKENDORE[BÜHNE]SSOTROPBNISOW\nMUSDREOJOGUEORISMALIW[ROLLE]ESRTB" } },
] });

/* ---------- Gitter-Rätsel (festes Gitter wie im Buch) ---------- */
blatt({ s: 53, titel: "Treppenrätsel (S. 53)", bereich: "Rechtschreiben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Treppenrätsel", typ: "kreuzwort", d: { anw: "Jedes Lösungswort besteht aus den Buchstaben der Reihe darüber und einem neuen Buchstaben. Dabei kannst du die Reihenfolge der Buchstaben beliebig verändern.", lw: false, text: "",
    fest: { w: 7, h: 7, vor: [{ x: 0, y: 0, ch: "E" }], woerter: [
      { w: "EI", x: 0, y: 1, q: true, nr: 1, h: "Das legen die Hühner." }, { w: "EIS", x: 0, y: 2, q: true, nr: 2, h: "Das schmeckt besonders gut im Sommer." },
      { w: "SEIL", x: 0, y: 3, q: true, nr: 3, h: "Damit kannst du etwas festbinden." }, { w: "LEISE", x: 0, y: 4, q: true, nr: 4, h: "So soll es in der Klasse während des Unterrichts sein." },
      { w: "NIESEL", x: 0, y: 5, q: true, nr: 5, h: "Einen ganz feinen Regen nennt man so." }, { w: "LESERIN", x: 0, y: 6, q: true, nr: 6, h: "Dies ist eine Frau, die ein Buch liest." }] } } },
] });
blatt({ s: 73, titel: "Rätselkamm (S. 73)", bereich: "Sprache untersuchen", thema: "wortfamilien", aufgaben: [
  { name: "Rätselkamm", typ: "kreuzwort", d: { anw: "Trage die gesuchten Wörter von oben nach unten richtig ein. In den farbigen Kreisen kannst du dann das Lösungswort lesen.", lw: true, text: "",
    fest: { w: 7, h: 4, kreise: true, schwarz: ["1,0", "3,0", "5,0"], loes: { wort: "NASE", zellen: ["0,3", "2,1", "4,3", "6,0"] }, woerter: [
      { w: "KINN", x: 0, y: 0, q: false, nr: 1, h: "Ist unterhalb deines Mundes am Kopf." }, { w: "WALD", x: 2, y: 0, q: false, nr: 2, h: "Dort haben sich Hänsel und Gretel verirrt." },
      { w: "KUSS", x: 4, y: 0, q: false, nr: 3, h: "Geben sich Verliebte gern." }, { w: "ESEL", x: 6, y: 0, q: false, nr: 4, h: "Reittier, das als besonders störrisch gilt." }] } } },
] });

/* ---------- Rechtschreiben ---------- */
blatt({ s: 37, titel: "Buchstaben vertauscht (S. 37)", bereich: "Rechtschreiben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Buchstaben vertauscht", typ: "tabelle", d: { lhAus: true, anw: "Erkennst du, wie diese Nomen richtig lauten? Ein Tipp: Nur die Vokale sind am falschen Platz.", ...TAB,
    zellen: [["BERNI", "[Birne]"], ["POLIT", "[Pilot]"], ["TESSA", "[Tasse]"], ["NEDUL", "[Nudel]"], ["LEMPA", "[Lampe]"], ["GIMMU", "[Gummi]"]], zl: 6, sp: 2 } },
  { name: "Selbst noch mehr", typ: "aufgabe", d: { anw: "Findest du selbst noch mehr Wörter, die du nach diesem Muster verwandeln kannst?", z: 2, loesung: "" } },
] });
blatt({ s: 101, t: "b", titel: "Regengedicht (S. 101)", bereich: "Rechtschreiben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Regengedicht", typ: "markieren", d: { lhAus: true, anw: "In dieses Gedicht haben sich genau fünf falsche Buchstaben eingeschlichen. Wenn du sie einkreist und hintereinander liest, erfährst du, was sich jetzt jeder wünscht.", art: "kreis", liste: true, trenn: "zeile",
    text: "ES REGNET, ES REGN[S]ET,\nES REGNET SEIN[O]EN LAUF,\nUN[N]D WENN’S GENUG GEREGN[N]ET HAT,\nDANN HÖRT ES WIEDER AUF[E]." } },
  { name: "Lösungswort", typ: "aufgabe", d: { anw: "", z: 1, loesung: "Sonne" } },
] });
blatt({ s: 89, titel: "Gedicht versteckt (S. 89)", bereich: "Rechtschreiben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Gedicht versteckt", typ: "text", d: { lhAus: true, anw: "Ordne die Buchstaben richtig zu Wörtern. Dann kannst du ein Gedicht über ein Krokodil lesen.",
    text: "MIT TE NAU FDERE LBE\nSC HW IM MTEI NKR OKO DIL,\nWAC KELTM ITDE MSC HWA NZE,\nWE ISSNIC HT, WA SESW ILL.\nGE HNS IEN ICHT IN SWA SSER,\nHAL TENSIES ICHLI NKS,\nDEN NSOE INKR OK ODIL\nISTE INGE FÄHR LICHDI NGS." } },
  { name: "Gedicht aufschreiben", typ: "aufgabe", d: { anw: "", z: 8, loesung: "Mitten auf der Elbe schwimmt ein Krokodil, wackelt mit dem Schwanze, weiß nicht, was es will. Gehn Sie nicht ins Wasser, halten Sie sich links, denn so ein Krokodil ist ein gefährlich Dings." } },
] });
})();
