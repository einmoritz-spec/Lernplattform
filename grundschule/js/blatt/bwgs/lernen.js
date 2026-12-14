/* Duden Basiswissen Deutsch – Arbeitsblätter, Bereich „Lesen und Schreiben lernen“ (siehe bwgs/kern.js) */
(() => {
"use strict";
const blatt = AB.bwgsBlatt, B = "Lesen und Schreiben lernen";

blatt({ nr: 1, titel: "Laute und Buchstaben", klasse: "1/2", bereich: B, gruppe: "Laute und Buchstaben", thema: "anlaute", aufgaben: [
  { name: "Anlaute zu Wörtern", typ: "anlaut", d: { anw: "Welchen Laut hörst du am Anfang? Schreibe den ersten Buchstaben in das leere Kästchen.", modus: "woerter", woerter: "Banane, Nudeln, Ananas, Schokolade, Tomate" } },
  { name: "Wörter aufschreiben", typ: "aufgabe", d: { anw: "Schreibe die Wörter auf. Unterstreiche, was du am liebsten isst.", z: 3, loesung: "die Banane, die Nudeln, die Ananas, die Schokolade, die Tomate" } },
] });

blatt({ nr: 2, titel: "Selbstlaute und Mitlaute", klasse: "1/2", bereich: B, gruppe: "Laute und Buchstaben", thema: "lesen-lernen", aufgaben: [
  { name: "Anderer Selbstlaut", typ: "lueckentext", d: { anw: "Setze einen anderen Selbstlaut (Vokal) ein, damit ein neues Wort entsteht: a, e, i, o, u.", speicher: false, laenge: "passend",
    text: "Hase → H[o]se   ·   Hund → H[a]nd\nWand → W[i]nd   ·   Tanne → T[o]nne" } },
  { name: "Anderer Mitlaut", typ: "lueckentext", d: { anw: "Zaubere ein neues Wort, indem du einen anderen Mitlaut (Konsonanten) einsetzt.", speicher: false, laenge: "passend",
    text: "Haus → [M]aus   ·   Hund → [M]und\nKanne → [T]anne   ·   Tee → [S]ee" } },
  { name: "Doppellaute umranden", typ: "markieren", d: { anw: "Suche die Doppellaute (au, äu, eu, ai, ei) und umrande sie.", art: "rahmen",
    text: "[Au]f dem B[au]m sitzt [ei]ne kl[ei]ne M[ei]se.\nDie [Eu]le sucht nachts ihre B[eu]te.\nHunde fr[eu]en sich nicht über L[äu]se.\nDie M[ai]glöckchen blühen unter den B[äu]men." } },
  { name: "Umlaute umranden", typ: "lueckentext", d: { anw: "Viele kleine Tiere! Schreibe das kleine Tier auf und umrande die Umlaute.", speicher: false, laenge: "gleich",
    text: "eine Katze – ein kleines [Kätzchen]\nein Hund – ein kleines [Hündchen]\nein Frosch – ein kleines [Fröschchen]\nein Hase – ein kleines [Häschen]\nein Vogel – ein kleines [Vögelchen]" } },
] });

blatt({ nr: 3, titel: "Silben", klasse: "1/2", bereich: B, gruppe: "Silben", thema: "lesen-lernen", aufgaben: [
  { name: "Silben zusammensetzen", typ: "silbenraetsel", d: { anw: "Was war in Mamas Einkaufskorb? Setze die passenden Silben zusammen und male sie in einer Farbe an. Schreibe die Sachen auf.", farbig: false, zeilen: 3,
    text: "Mar|me|la|de\nBut|ter\nGeld|beu|tel\nBa|na|nen\nBröt|chen\nMilch|fla|sche\nSa|lat\nTo|ma|ten\nKa|rot|ten" } },
] });
})();
