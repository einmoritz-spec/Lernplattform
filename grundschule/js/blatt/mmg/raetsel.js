/* Duden „Mach mit! Grammatik 3./4. Klasse“ (mmg): Sprachrätsel von „Die Seite für dich: Mach mit!“ als fertige Blätter (Chip „Rätsel“).
   Nur Rätsel, für die es einen Baustein gibt; Aufgabenstellungen wörtlich, Lösungen aus dem Lösungsteil S. 110–113.
   Nicht übernommen: Rätsel, die an Bildern hängen (Bilderrätsel, Den Zwilling suchen, Wer tut was?, Zwei gehören zusammen, Suchbilder, Was passt zu diesem Schuh?),
   Gitter-Rätsel ohne passenden Baustein (Treppenrätsel, Rätselkamm, Reiseziele, Märchenraten, Mini-Sudoku), Wissensfragen (Scherzfragen, Was ist das?, Quiz),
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
  { name: "Noch mehr Theater", typ: "markieren", d: { anw: "In diesen Buchstabenreihen haben sich fünf Begriffe versteckt, die zum Theater gehören. Findest du sie? Kreise sie ein.", art: "rahmen", liste: true,
    text: "HISNRUHWTOMITEWERPF[MASKE]LODA\nBRUSOPSCHNELSI[VORHANG]HOPMNOM\nGELK[PUBLIKUM]AMIDREISÖLZTZIWORE\nLEEWIKENDORE[BÜHNE]SSOTROPBNISOW\nMUSDREOJOGUEORISMALIW[ROLLE]ESRTB" } },
] });

/* ---------- Rechtschreiben ---------- */
blatt({ s: 37, titel: "Buchstaben vertauscht (S. 37)", bereich: "Rechtschreiben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Buchstaben vertauscht", typ: "tabelle", d: { anw: "Erkennst du, wie diese Nomen richtig lauten? Ein Tipp: Nur die Vokale sind am falschen Platz.", ...TAB,
    zellen: [["BERNI", "[Birne]"], ["POLIT", "[Pilot]"], ["TESSA", "[Tasse]"], ["NEDUL", "[Nudel]"], ["LEMPA", "[Lampe]"], ["GIMMU", "[Gummi]"]], zl: 6, sp: 2 } },
  { name: "Selbst noch mehr", typ: "aufgabe", d: { anw: "Findest du selbst noch mehr Wörter, die du nach diesem Muster verwandeln kannst?", z: 2, loesung: "" } },
] });
blatt({ s: 101, t: "b", titel: "Regengedicht (S. 101)", bereich: "Rechtschreiben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Regengedicht", typ: "markieren", d: { anw: "In dieses Gedicht haben sich genau fünf falsche Buchstaben eingeschlichen. Wenn du sie einkreist und hintereinander liest, erfährst du, was sich jetzt jeder wünscht.", art: "kreis", liste: true, trenn: "zeile",
    text: "ES REGNET, ES REGN[S]ET,\nES REGNET SEIN[O]EN LAUF,\nUN[N]D WENN’S GENUG GEREGN[N]ET HAT,\nDANN HÖRT ES WIEDER AUF[E]." } },
  { name: "Lösungswort", typ: "aufgabe", d: { anw: "", z: 1, loesung: "Sonne" } },
] });
blatt({ s: 89, titel: "Gedicht versteckt (S. 89)", bereich: "Rechtschreiben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Gedicht versteckt", typ: "text", d: { anw: "Ordne die Buchstaben richtig zu Wörtern. Dann kannst du ein Gedicht über ein Krokodil lesen.",
    text: "MIT TE NAU FDERE LBE\nSC HW IM MTEI NKR OKO DIL,\nWAC KELTM ITDE MSC HWA NZE,\nWE ISSNIC HT, WA SESW ILL.\nGE HNS IEN ICHT IN SWA SSER,\nHAL TENSIES ICHLI NKS,\nDEN NSOE INKR OK ODIL\nISTE INGE FÄHR LICHDI NGS." } },
  { name: "Gedicht aufschreiben", typ: "aufgabe", d: { anw: "", z: 8, loesung: "Mitten auf der Elbe schwimmt ein Krokodil, wackelt mit dem Schwanze, weiß nicht, was es will. Gehn Sie nicht ins Wasser, halten Sie sich links, denn so ein Krokodil ist ein gefährlich Dings." } },
] });
})();
