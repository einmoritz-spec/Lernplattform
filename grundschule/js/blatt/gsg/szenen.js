/* Duden „Die Grundschulgrammatik“ (gsg): Szenenbilder mit beschrifteten Dingen als Aufgabe „Bild beschriften“ (Chips „Nomen“ und „Präpositionen und Bindewörter“
   in Sprache untersuchen). Die Bilder sind die Illustrationen aus dem Buch ohne die gedruckten Wörter (die Beschriftung ist im Buch Text über dem Bild);
   die Wörter stammen wörtlich aus dem Buch (mit Artikel), die Ziele (in % von links/oben) liegen auf dem jeweiligen Ding.
   Zusätzlich je ein Blatt „Schreibanlass“: dasselbe Bild mit Schreiblinien (ohne erfundene Aufgabenstellung). Nicht übernommen: Bilder, in denen Wörter oder Sätze Teil der Zeichnung sind
   (Fälle-Affen, Präteritum-Märchen, Wortbildung, Zeitstufen, Adverbien-Schuhe, Adjektive-Beispiele). */
(() => {
"use strict";
const Q = "gsg", BD = "bilder/deutsch/duden/gsg/";
const blatt = def => AB.bwgsBlatt({ ...def, q: Q, klasse: "", bereich: "Sprache untersuchen" });
const schreiben = (src, ratio) => [
  { name: "Bild", typ: "bild", d: { src: BD + src, ratio, breite: 75, align: "mitte" } },
  { name: "Schreiblinien", typ: "linien", d: { z: 5 } },
];

/* S. 10: Nomen / Substantiv (Namenwort) – Wartezimmer */
blatt({ nr: "gsg10", titel: "Im Wartezimmer (S. 10)", gruppe: "Nomen", thema: "nomen", herkunft: "Quelle: Duden – Die Grundschulgrammatik, S. 10", aufgaben: [
  { name: "Wartezimmer beschriften", typ: "beschriften", d: { bildart: "eigen", src: BD + "wartezimmer-ohne-schrift.webp", ratio: 875 / 658, modus: "wort",
    pkte: "der Papagei | 12 | 49\ndie Tierärztin | 27 | 11\ndie Henne | 35 | 42\ndie Tasche | 18 | 89\nder Hahn | 59 | 35\ndas Meerschweinchen | 71 | 39\ndas Bild | 89 | 23\nder Kater | 73 | 66\nder Korb | 69 | 72" } },
] });
blatt({ nr: "gsg10s", titel: "Im Wartezimmer – Schreibanlass (S. 10)", gruppe: "Nomen", thema: "nomen", herkunft: "Quelle: Duden – Die Grundschulgrammatik, S. 10", aufgaben:
  schreiben("wartezimmer-ohne-schrift.webp", 658 / 875) });

/* S. 62: Präposition (Verhältniswort) – Löwen im Zirkus */
blatt({ nr: "gsg62", titel: "Die Löwen im Zirkus (S. 62)", gruppe: "Präpositionen und Bindewörter", thema: "kleine-wortarten", herkunft: "Quelle: Duden – Die Grundschulgrammatik, S. 62", aufgaben: [
  { name: "Löwen beschriften", typ: "beschriften", d: { anw: "Schreibe das passende Verhältniswort zu jedem Löwen.", bildart: "eigen", src: BD + "loewen-zirkus-ohne-schrift.webp", ratio: 857 / 599, modus: "wort",
    pkte: "mit | 13 | 18\nzwischen | 36 | 56\nhinter | 12 | 86\nauf | 51 | 19\nüber | 75 | 12\nunter | 72 | 58\nvor | 51 | 82" } },
] });
blatt({ nr: "gsg62s", titel: "Die Löwen im Zirkus – Schreibanlass (S. 62)", gruppe: "Präpositionen und Bindewörter", thema: "kleine-wortarten", herkunft: "Quelle: Duden – Die Grundschulgrammatik, S. 62", aufgaben:
  schreiben("loewen-zirkus-ohne-schrift.webp", 599 / 857) });
})();
