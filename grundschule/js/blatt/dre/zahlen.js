/* Duden „150 Rechenübungen“ – Kapitel 1 Zahlen (S. 14–29), siehe dre/kern.js */
(() => {
"use strict";
const { p, t, a } = AB.DREH, blatt = AB.dreBlatt, B = "Zahlen";
const G1 = "Zahlen bis 1 Million", G2 = "Zahlenstrahl", G3 = "Runden";
const ROEM = { fig: "tabelle", kopfZeilen: [0, 2, 4, 6], min: 9, zellen: [["1", "2", "3", "4", "5", "6", "9"], ["I", "II", "III", "IV", "V", "VI", "IX"], ["10", "11", "12", "14", "15", "16", "19"], ["X", "XI", "XII", "XIV", "XV", "XVI", "XIX"],
  ["20", "21", "30", "40", "50", "60", "90"], ["XX", "XXI", "XXX", "XL", "L", "LX", "XC"], ["100", "300", "400", "500", "700", "900", "1 000"], ["C", "CCC", "CD", "D", "DCC", "CM", "M"]] };
const STRICH = { fig: "strahl", von: 30, bis: 65, schritt: 5, beschr: 1, pfeil: false, nur: [30, 35, 40, 45, 50, 55, 60], marken: [[62, "62"]], breite: 80 };
const strahl = (name, anw, von, bis, schritt, beschr, marken, o = {}) => ({ name, typ: "zahlenstrahl", d: { anw, von, bis, schritt, beschr, modus: o.modus || "eintragen", marken: o.modus ? [] : marken, paare: o.paare, anzahl: (o.paare || marken).length, buch: true } });

/* ---------- 1.1 Zahlen bis 1 000 000 ---------- */
blatt({ s: 14, ue: [1], titel: "Zehnersystem", kl: "2", bereich: B, gruppe: G1, thema: "zahlenraum-100",
  regel: { text: "Unser Zahlensystem ist ein Zehnersystem. Im Zahlenraum bis 100 werden 10 Zehner zu einem Hunderter gebündelt oder 10 Einer zu einem Zehner gebündelt.",
    bsp: [{ t: ["Die Zahl 24 besteht aus 2 Zehnern und 4 Einern.", "Die Zahl 113 besteht aus 1 Hunderter, 1 Zehner und 3 Einern.", "Stellenwerttafel:"] },
      { fig: "tabelle", min: 24, zellen: [["Hunderter (H)", "Zehner (Z)", "Einer (E)"], ["0", "2", "4"], ["1", "1", "3"]], kopf: true }] },
  aufgaben: [t("Zahlen in drei Schreibweisen", "Fülle die Tabelle aus.", [["56", "47", "[67]", "89", "[132]"], ["5Z 6E", "[4Z 7E]", "6Z 7E", "[8Z 9E]", "[1H 3Z 2E]"], ["50 + 6", "[40 + 7]", "[60 + 7]", "[80 + 9]", "100 + 30 + 2"]], { kopf: false })] });

blatt({ s: 15, ue: [2], titel: "Zahlen vergleichen", kl: "2", bereich: B, gruppe: G1, thema: "zahlenraum-100",
  regel: { text: "Zahlen lassen sich miteinander vergleichen. Dafür gibt es drei Zeichen: > größer als, < kleiner als, = ist gleich. Steht bei einer Gleichung das Gleichheitszeichen, haben die Ausdrücke, die links und rechts neben dem Gleichheitszeichen stehen, den gleichen Wert. Bei einer Ungleichung unterscheiden sich die Werte der rechten und linken Seite voneinander.",
    bsp: [{ z: ["37 < 45", "66 > 43 > 35 > 12"] }] },
  aufgaben: [p("Vergleichen", "Vergleiche die Zahlen miteinander. Setze <, > oder = ein.", ["35 {>} 16", "64 {>} 38", "19 {<} 31", "100 {>} 89", "76 {=} 76", "32 {<} 49", "0 {<} 13", "24 {<} 42"], { sp: 2 })] });

blatt({ s: 16, ue: [3], titel: "Hundertertafel", kl: "2", bereich: B, gruppe: G1, thema: "zahlenraum-100",
  regel: { text: "Alle Zahlen von 1 bis 100 stehen in einer Hundertertafel. Sie besteht aus 100 Einzelfeldern und jede Zahl hat darin ihren festen Platz. Jede Zeile und jede Spalte hat zehn Felder (Zehnersystem).", bsp: [{ fig: "hundertertafel" }] },
  aufgaben: [p("Zahlen in der Hundertertafel suchen", "Suche die Zahlen in der Hundertertafel und schreibe sie auf.", ["Gesucht werden Zahlen mit 4 Zehnern! 40, 41, {42, 43, 44, 45, 46, 47, 48, 49}", "Gesucht werden Zahlen mit 6 Einern! {6, 16, 26, 36, 46, 56, 66, 76, 86, 96}", "Gesucht werden Zahlen mit 5 Einern! {5, 15, 25, 35, 45, 55, 65, 75, 85, 95}"], { sp: 1 })] });

blatt({ s: 17, ue: [4], titel: "Hunderterfeld", kl: "2", bereich: B, gruppe: G1, thema: "zahlenraum-100",
  regel: { text: "Zahlen können auch in einem Hunderterfeld abgelesen werden. Weil nur Punkte abgebildet sind, ist das gar nicht so einfach. Das Hunderterfeld hat vier Felder mit jeweils 25 Punkten.", bsp: [{ fig: "hunderterfeld" }] },
  aufgaben: [{ name: "Zahlenrätsel", typ: "lueckentext", d: { anw: "Welche Zahlen sind gesucht?", speicher: false, laenge: "passend",
    text: "a) Meine Zahlen sind kleiner als 49, aber größer als 36. Sie sind ungerade Zahlen. [37, 39, 41, 43, 45, 47]\nb) Meine Zahlen sind gerade Zahlen. Sie sind größer als 23, aber kleiner als 34. [24, 26, 28, 30, 32]\nc) Meine Zahlen sind größer als 2, kleiner als 17. Sie sind gerade Zahlen. Ein Nachbar heißt 13. [12, 14]" } }] });

blatt({ s: 18, ue: [5], titel: "Zehnersystem", kl: "3", bereich: B, gruppe: G1, thema: "zahlenraum-1000",
  regel: { text: "Im Zahlenraum bis 1 000 werden 10 Einer zu einem Zehner, 10 Zehner zu einem Hunderter und 10 Hunderter zu einem Tausender gebündelt. In einer Stellenwerttafel erkennst du deutlich den Wert jeder Ziffer innerhalb einer Zahl. Je größer eine Zahl ist, desto mehr Stellen hat sie in der Stellenwerttafel.",
    bsp: [{ t: ["Die Zahl 2 105 hat 2 Tausender, 1 Hunderter, 0 Zehner und 5 Einer."] }, { fig: "tabelle", min: 22, zellen: [["Tausender (T)", "Hunderter (H)", "Zehner (Z)", "Einer (E)"], ["2", "1", "0", "5"]], kopf: true }] },
  aufgaben: [t("Zahlen in drei Schreibweisen", "Ergänze die fehlenden Angaben in der Tabelle.", [["2 341", "[4 217]", "[3 679]", "6 008"], ["2T 3H 4Z 1E", "4T 2H 1Z 7E", "[3T 6H 7Z 9E]", "[6T 0H 0Z 8E]"], ["2 000 + 300 + 40 + 1", "[4 000 + 200 + 10 + 7]", "3 000 + 600 + 70 + 9", "[6 000 + 8]"]], { kopf: false, zh: 11 })] });

blatt({ s: 19, ue: [6], titel: "Römische Zahlen", kl: "3", bereich: B, gruppe: G1, thema: "roemische-zahlen",
  regel: { text: "Die Römer benutzten Buchstaben, um Zahlen zu notieren. Diese Zahlen heißen römische Zahlen.", bsp: [ROEM] },
  aufgaben: [{ name: "In römische Zahlen", typ: "roemisch", d: { anw: "Suche die Zahlen in der Tabelle und schreibe sie auf.", modus: "zuRoemisch", bis: "1000", n: 14, items: [6, 300, 19, 30, 900, 60, 14, 40, 700, 90, 4, 10, 20, 400].map(v => [v, 0]), buch: true } }] });

blatt({ s: 20, ue: [7], titel: "Zehner-Stellenwertsystem", kl: "4", bereich: B, gruppe: G1, thema: "zahlenraum-million",
  regel: { text: "In einer Stellenwerttafel werden die Zahlen stellengerecht eingetragen.",
    bsp: [{ t: ["10 Einer werden zu einem Zehner,", "10 Zehner werden zu einem Hunderter,", "10 Hunderter werden zu einem Tausender,", "10 Tausender werden zu einem Zehntausender,", "10 Zehntausender werden zu einem Hunderttausender,", "10 Hunderttausender werden zu einer Million gebündelt."] },
      { t: ["Die Zahl 1 532 604 wird wie folgt in die Stellenwerttafel eingetragen:"] },
      { fig: "tabelle", min: 15, zellen: [["Million\n(M)", "Hundert-\ntausender\n(HT)", "Zehn-\ntausender\n(ZT)", "Tausender\n(T)", "Hunderter\n(H)", "Zehner\n(Z)", "Einer\n(E)"], ["1", "5", "3", "2", "6", "0", "4"]], kopf: true }] },
  aufgaben: [p("Große Zahlen vergleichen", "Vergleiche die Zahlen, indem du sie in eine Stellenwerttafel einträgst. Setze dann <, > oder = ein.",
    ["246 873 {>} 246 783", "566 743 {>} 556 432", "89 632 {<} 121 645", "3 · 4 + 10 000 {=} 100 000 : 10 + 12", "60 500 : 5 {>} 5 600", "10 · 6 534 {>} 9 634", "786 654 {>} 786 645"], { sp: 1 }),
    { name: "Stellenwerttafel", typ: "tabelle", d: { anw: "", zellen: [["M", "HT", "ZT", "T", "H", "Z", "E"], ...Array.from({ length: 6 }, () => Array(7).fill(""))], zl: 7, sp: 7, kopf: true, zh: 8, align: "mitte", breiten: "gleich", linien: "alle", farbe: "blau", senk: "mitte" } }] });

blatt({ s: 21, ue: [8], titel: "Bildungsregeln für römische Zahlen", kl: "4", bereich: B, gruppe: G1, thema: "roemische-zahlen",
  regel: { text: "Die Zeichen I, X, C und M dürfen in einer Zahl höchstens dreimal nebeneinandergeschrieben werden:",
    bsp: [[{ z: ["**XXX**"] }, { z: ["30"] }, { z: ["aber:"] }, { z: ["**XL**"] }, { z: ["40"] }],
      { p: "Die Zeichen V, L, D dürfen in einer Zahl nur einmal verwendet werden:" },
      [{ z: ["**V**"] }, { z: ["5"] }, { z: ["aber:"] }, { z: ["**X**"] }, { z: ["10"] }],
      { p: "In einer mehrstelligen Zahl wird das Zahlzeichen, das rechts neben einem gleichen oder höheren Zeichen steht, addiert." },
      [{ z: ["LXVIII", "CCCLXII"] }, { z: ["68 = 50 + 10 + 5 + 1 + 1 + 1", "362 = 100 + 100 + 100 + 50 + 10 + 1 + 1"] }],
      { p: "In einer mehrstelligen Zahl wird das Zahlzeichen, das links vor einem größeren Zeichen steht, subtrahiert." },
      [{ z: ["XLVI", "CDXLVII"] }, { z: ["46 = (50 − 10) + (5 + 1)", "447 = (500 − 100) + (50 − 10) + (5 + 2)"] }]] },
  aufgaben: [{ name: "In unsere Zahlen", typ: "roemisch", d: { anw: "Schreibe zu den römischen Ziffern die entsprechende Zahl.", modus: "zuArabisch", bis: "1000", n: 8, items: [18, 49, 78, 344, 497, 889, 988, 777].map(v => [v, 1]), buch: true } }] });

blatt({ s: 22, ue: [9], titel: "Römische Zahlen", kl: "4", bereich: B, gruppe: G1, thema: "roemische-zahlen",
  regel: { text: "Die Römer benutzten Buchstaben, um Zahlen zu notieren.", bsp: [ROEM] },
  aufgaben: [{ name: "Punkte umwandeln", typ: "lueckentext", d: { anw: "In Rom wurden früher oft sportliche Wettkämpfe veranstaltet. Wandle die römischen Zahlen um und trage die erreichten Punkte in die Tabelle ein.", speicher: false, laenge: "passend",
    text: "Livius: MCDLI = [1 451]\nEva: MDXIII = [1 513]\nClaudia: MCCCXXXV = [1 335]\nAugustus: MCCLXXXIV = [1 284]\nMarkus: MCCXXVII = [1 227]\nAnna: MCLXXXVII = [1 187]" } },
    { name: "Rangliste", typ: "tabelle", d: { anw: "", zellen: [["Platz", "Name", "Punkte"], ["1", "[Eva]", "[1 513]"], ["2", "[Livius]", "[1 451]"], ["3", "[Claudia]", "[1 335]"], ["4", "[Augustus]", "[1 284]"], ["5", "[Markus]", "[1 227]"], ["6", "[Anna]", "[1 187]"]], zl: 7, sp: 3, kopf: true, zh: 8, align: "mitte", breiten: "gleich", linien: "alle", farbe: "blau", senk: "mitte", br: "1/2" } }] });

/* ---------- 1.2 Zahlenstrahl ---------- */
blatt({ s: 23, ue: [10], titel: "Zahlenstrich und Zahlenstrahl", kl: "2", bereich: B, gruppe: G2, thema: "zahlenraum-100",
  regel: { text: "Auf einem Zahlenstrich sind die Zahlen nach ihrer Größe geordnet.",
    bsp: [STRICH, { p: "Zahlen können auch auf einem Zahlenstrahl angeordnet werden. Ein Zahlenstrahl hat einen Anfangspunkt (die Zahl Null) aber keinen Endpunkt." }, { fig: "strahl", von: 0, bis: 80, schritt: 1, beschr: 10, mitte: 5, breite: 120 }] },
  aufgaben: [strahl("Zahlen eintragen", "Trage die Zahlen in den Zahlenstrahl ein.", 0, 50, 1, 10, [5, 25, 45, 15, 35]),
    strahl("Nachbarzehner", "Zwischen welchen Zehnern liegen diese Zahlen? Trage jede Zahl mit ihren Nachbarzehnern in den Zahlenstrahl ein.", 0, 80, 1, 10, [], { modus: "nachbar", paare: [[14, 10, 20], [36, 30, 40], [22, 20, 30], [67, 60, 70], [76, 70, 80], [45, 40, 50]] }),
    strahl("Mitte finden", "Welche Zahl liegt in der Mitte? Trage sie in einen Zahlenstrich ein.", 30, 80, 1, 10, [], { modus: "mitte", paare: [[40, 70], [57, 61], [48, 60]] })] });

blatt({ s: 24, ue: [11, 12], titel: "Zahlenstrich", kl: "3", bereich: B, gruppe: G2, thema: "zahlenraum-1000",
  regel: { text: "Wenn du Zahlen der Größe nach ordnen möchtest, kannst du das mithilfe eines Zahlenstrichs tun.", bsp: [STRICH] },
  aufgaben: [strahl("Zahlenstrich bis 680", "Trage ein, wo ungefähr die Zahlen liegen.", 600, 680, 10, 4, [610, 636, 676, 650, 642]),
    strahl("Zahlenstrich bis 360", "Trage ein, wo ungefähr die Zahlen liegen.", 250, 360, 10, 5, [350, 278, 259, 312, 334]),
    strahl("Zahlenstrich bis 12 000", "Zeichne folgende Zahlen in den Zahlenstrich ein.", 5000, 12000, 500, 2, [10000, 7000, 5000, 12000, 8000]),
    strahl("Zahlenstrich bis 8 400", "Zeichne folgende Zahlen in den Zahlenstrich ein.", 7500, 8400, 50, 2, [7500, 8100, 8300, 8150, 7900])] });

blatt({ s: 25, ue: [13], titel: "Zahlenstrich", kl: "4", bereich: B, gruppe: G2, thema: "zahlenraum-million",
  regel: { text: "Du kannst Zahlen auf einem Zahlenstrich der Größe nach ordnen.", bsp: [{ fig: "strahl", von: 50000, bis: 300000, schritt: 10000, beschr: 5, pfeil: false, breite: 120 }] },
  aufgaben: [strahl("Zahlenstrich um 50 000", "Zeichne folgende Zahlen in den Zahlenstrich ein.", 49700, 50500, 100, 2, [50100, 49800, 50400, 49900, 50300]),
    strahl("Zahlenstrich bis 330 000", "Zeichne folgende Zahlen in den Zahlenstrich ein.", 220000, 330000, 10000, 2, [230000, 310000, 290000, 250000, 320000]),
    strahl("Zahlenstrich bis 871 000", "Zeichne folgende Zahlen in die Zahlenstriche ein.", 870500, 871000, 50, 2, [870700, 870550, 870900, 870600]),
    strahl("Zahlenstrich bis 880 000", "", 870000, 880000, 1000, 2, [870600, 880000])] });

/* ---------- 1.3 Runden von Zahlen ---------- */
blatt({ s: 26, ue: [14], titel: "Runden üben: Einerstelle", kl: "3", bereich: B, gruppe: G3, thema: "zahlenraum-1000",
  regel: { text: "Zahlen zu runden, ist manchmal ziemlich sinnvoll. So rundest du eine Zahl auf die Zehnerstelle: Ist die Einerstelle **unter 5**, rundest du **ab** und **ab 5** rundest du **auf**.",
    bsp: [{ z: ["451, 452, 453, 454 ≈ 450", "455, 456, 457, 458, 459 ≈ 460"] }, { p: "{c|Sprechweise:} Dieses Zeichen ≈ sprichst du **gerundet**. Vierhunderteinundfünfzig ist gerundet vierhundertfünfzig." }] },
  aufgaben: [p("Runden auf Zehner", "Runde zum Zehner und schreibe die gerundete Zahl auf.", ["256 ≈ {260}", "343 ≈ {340}", "111 ≈ {110}", "994 ≈ {990}", "403 ≈ {400}", "109 ≈ {110}", "765 ≈ {770}", "542 ≈ {540}", "347 ≈ {350}", "288 ≈ {290}"], { sp: 2 })] });

blatt({ s: 27, ue: [15, 16], titel: "Runden üben: Hunderterstelle", kl: "3", bereich: B, gruppe: G3, thema: "zahlenraum-1000",
  regel: { text: "So rundest du eine Zahl auf die Hunderterstelle: Ist die Zehnerstelle **unter 50**, rundest du **ab** und **ab 50** rundest du **auf**.", bsp: [[{ z: ["344 ≈ 300"] }, { z: ["367 ≈ 400"] }]] },
  aufgaben: [p("Runden auf Hunderter", "Runde zum Hunderter und schreibe die gerundete Zahl auf.", ["237 ≈ {200}", "359 ≈ {400}", "110 ≈ {100}", "776 ≈ {800}", "446 ≈ {400}", "628 ≈ {600}", "853 ≈ {900}", "262 ≈ {300}", "180 ≈ {200}", "495 ≈ {500}"], { sp: 3 }),
    p("Fehlende Ziffer finden", "Finde die fehlende Zahl heraus. Links: gerundet zum Zehner. Rechts: gerundet zum Hunderter.", ["4{7}7 ≈ 480", "3{3}2 ≈ 330", "9{6}4 ≈ 960", "5{6}6 ≈ 570", "{5}34 ≈ 500", "{3}66 ≈ 400", "{7}58 ≈ 800", "{9}21 ≈ 900"], { sp: 2, form: "kasten" })] });

blatt({ s: 28, ue: [17, 18], titel: "Runden von Zahlen", kl: "4", bereich: B, gruppe: G3, thema: "zahlenraum-million",
  regel: { text: "Bei **0, 1, 2, 3, 4** rundest du **ab**, bei **5, 6, 7, 8, 9** rundest du **auf**. Ab der Zehnerstelle kannst du eine Zahl auf jeder höheren Stelle runden. Die Zahl, die rechts neben der Stelle steht, die gerundet werden soll, legt die Rundungsregel fest." },
  aufgaben: [p("Runden auf Zehntausender", "Runde auf den vollen Zehntausender.", ["785 563 ≈ {790 000}", "55 555 ≈ {60 000}", "23 009 ≈ {20 000}", "689 999 ≈ {690 000}", "876 545 ≈ {880 000}", "432 939 ≈ {430 000}", "556 655 ≈ {560 000}", "654 390 ≈ {650 000}"], { sp: 2 }),
    p("Welche Zahl wurde gerundet?", "Welche Zahlen wurden hier gerundet? Ergänze die fehlende Ziffer.", ["5{5}764 ≈ 56 000", "65{4}342 ≈ 654 000", "{2}67 ≈ 300", "{4}32 178 ≈ 432 000", "75{6}629 ≈ 757 000", "44{1}44 ≈ 44 100", "5{0}3 200 ≈ 500 000", "85{4}188 ≈ 854 000"], { sp: 2, form: "kasten" })] });

blatt({ s: 29, ue: [19, 20], titel: "Überschlagsrechnungen finden", kl: "4", bereich: B, gruppe: G3, thema: "zahlenraum-million",
  regel: { text: "Überschlagsrechnungen gelingen schneller und sicherer, wenn du auf die höchste Stelle rundest. Allerdings ist das Ergebnis in der Regel dann ungenauer. Das Ergebnis wird umso genauer, je niedriger die Stelle ist, auf die du rundest." },
  aufgaben: [p("Überschlag und genaues Ergebnis", "Schreibe zu jeder Aufgabe die Überschlagsrechnung auf. Rechne anschließend die Aufgabe aus.",
    ["7 657 + 34 500   Ü: {8 000 + 35 000 = 43 000}   genau: {42 157}", "863 978 + 678 + 123 799   Ü: {864 000 + 1 000 + 124 000 = 989 000}   genau: {988 455}", "689 854 − 654 867   Ü: {690 000 − 655 000 = 35 000}   genau: {34 987}",
      "723 410 − 13 668 − 66 200   Ü: {723 000 − 14 000 − 66 000 = 643 000}   genau: {643 542}", "780 677 + 87 435 − 609 589   Ü: {781 000 + 87 000 − 610 000 = 258 000}   genau: {258 523}"], { sp: 1 }),
    p("Größer als 50 000?", "Bei welchen Aufgaben sind die Ergebnisse größer als 50 000?", ["76 689 − 30 339 = {46 350} {<} 50 000", "4 870 + 49 875 = {54 745} {>} 50 000", "685 782 − 620 999 = {64 783} {>} 50 000", "890 679 − 826 839 = {63 840} {>} 50 000", "33 654 + 16 984 = {50 638} {>} 50 000", "65 860 − 16 659 = {49 201} {<} 50 000"], { sp: 1 })] });
})();
