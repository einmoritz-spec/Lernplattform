/* Duden „150 Rechenübungen“ – Kapitel 3 Muster und Strukturen (S. 86–98), siehe dre/kern.js */
(() => {
"use strict";
const { p, t, a } = AB.DREH, blatt = AB.dreBlatt, M = "Muster und Strukturen";
const G1 = "Arithmetische Muster", G2 = "Sachsituationen";
const z = n => { const t0 = String(n); return t0.length > 3 ? t0.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : t0; };
/* Zahlenfolge: gegebene Zahlen stehen da, gesuchte als Lücke ({…}); Regel als Lücke */
const folge = (zahlen, luecken, regel) => zahlen.map((n, i) => luecken.includes(i) ? `{${z(n)}}` : z(n)).join(", ") + (regel ? `   Regel: {${regel}}` : "");
const ABC = c => c.charCodeAt(0) - 64;
const code = w => [...w.toUpperCase().replace(/ß/g, "SS").replace(/Ä/g, "AE").replace(/Ö/g, "OE").replace(/Ü/g, "UE")].filter(c => /[A-Z]/.test(c)).map(ABC).join(", ");
const zq = (q, sicht, summe) => ({ q, sicht, summe });

/* ---------- 3.1 Arithmetische Muster ---------- */
blatt({ s: 86, ue: [1, 2], titel: "Verschlüsselte Botschaften lesen", kl: "2", bereich: M, gruppe: G1, thema: "muster-folgen",
  regel: { text: "Geheime Botschaften können mithilfe von Zahlen verschlüsselt werden. Diese kann dann nur derjenige lösen, der den Schlüssel (Code) dazu hat. Jedem Buchstaben des Alphabets wird zum Beispiel eine Zahl zugeordnet.",
    bsp: [{ z: ["A = 1, B = 2, C = 3, D = 4, E = 5, …, Z = 26"] }, [["URLAUB", [21, 18, 12, 1, 21, 2]], ["MACHT", [13, 1, 3, 8, 20]], ["SPASS", [19, 16, 1, 19, 19]]].map(([w, n]) => ({ fig: "tabelle", min: 6, kopf: true, zellen: [n.map(String), [...w]] }))] },
  aufgaben: [{ name: "Geheimschrift lesen", typ: "geheimschrift", d: { anw: "Wie lauten die verschlüsselten Botschaften? Schreibe zuerst den gesamten Code von A bis Z auf.", art: "zahlen", text: "FUSSBALL IST TOLL\nKINDERGEBURTSTAG", schluessel: true, zeilen: 0, lin: "" } },
    p("Verschlüsseln", "Verschlüssel die Nachricht: Im Sommer gehe ich gerne ins Schwimmbad.", "Im Sommer gehe ich gerne ins Schwimmbad".split(" ").map(w => `${w}:   {${code(w)}}`), { sp: 1 })] });

blatt({ s: 87, ue: [3, 4], titel: "Regeln entdecken und anwenden", kl: "3", bereich: M, gruppe: G1, thema: "muster-folgen",
  regel: { text: "Bei den vier Grundrechenarten kannst du bei Aufgaben oder Zahlenfolgen Muster entdecken, die auch nach bestimmten Regeln aufgebaut sind. Neue Muster kannst du herstellen, wenn du dir neue Regeln überlegst.",
    bsp: [[{ z: ["13, 16, 19, 22, 25, 28, …, …, …, 40"] }, { z: ["{c|Regel:} +3"] }]] },
  aufgaben: [p("Reihen fortsetzen", "Finde die Regel und setze die Reihen fort.", [folge([2, 9, 16, 23, 30, 37, 44, 51, 58, 65], [5, 6, 7, 8], "+7"), folge([1, 13, 25, 37, 49, 61, 73, 85, 97], [4, 5, 6, 7], "+12"),
    folge([3, 6, 8, 11, 13, 16, 18, 21, 23, 26], [5, 6, 7, 8], "+3, +2"), folge([5, 14, 23, 32, 41, 50, 59, 68, 77], [4, 5, 6, 7], "+9")], { sp: 1 }),
    p("Rückwärts fortsetzen", "Finde die Regel und setze die Reihen fort.", [folge([90, 85, 80, 75, 70, 65, 60, 55, 50], [4, 5, 6, 7], "−5"), folge([85, 78, 71, 64, 57, 50, 43, 36, 29], [4, 5, 6, 7], "−7"),
      folge([142, 129, 116, 103, 90, 77, 64, 51], [3, 4, 5, 6], "−13"), folge([135, 127, 124, 116, 113, 105, 102], [4, 5], "−8, −3")], { sp: 1 })] });

blatt({ s: 88, ue: [5, 6], titel: "Mit Regeln rechnen", kl: "3", bereich: M, gruppe: G1, thema: "muster-folgen",
  regel: { text: "Um die einzelnen Zahlen einer Reihe herauszufinden, musst du die Regel anwenden. Vorhergehende Zahlen findest du durch das Umkehren der Regel heraus.",
    bsp: [[{ z: ["{c|Regel:} +5"] }, { z: ["…, 7, 12, …, …"] }], { t: ["Die erste Zahl der Reihe lautet: 7 − 5 = 2, denn 2 + 5 = 7."] }] },
  aufgaben: [p("Zahlenfolge zur Regel", "Ergänze zu jeder Regel die Zahlenfolge.", ["Regel: Immer 27 mehr   " + folge([34, 61, 88, 115, 142, 169], [0, 1, 4, 5]), "Regel: +9 −4   " + folge([12, 21, 17, 26, 22, 31], [1, 2, 3, 5]),
    "Regel: Immer ·1 +27   " + folge([40, 67, 94, 121, 148, 175], [0, 2, 3, 5]), "Regel: −19 +17   " + folge([97, 78, 95, 76, 93], [0, 1, 2, 4])], { sp: 1 }),
    a("Eigene Regeln", "Finde drei eigene Regeln und schreibe die Zahlenfolgen dazu auf.", "", 6)] });

blatt({ s: 89, ue: [7, 8], titel: "Regeln entdecken und kombinieren", kl: "3", bereich: M, gruppe: G1, thema: "muster-folgen",
  regel: { text: "Bei Aufgaben oder Zahlenfolgen kannst du Grundmuster erkennen, die nach bestimmten Regeln der vier Grundrechenarten aufgebaut sind. Durch Kombination von Regeln kannst du selbst neue Muster entwickeln." },
  aufgaben: [p("Muster im Kasten", "Finde zu jedem Kasten das Muster. Ergänze weitere Aufgaben, die zur gefundenen Regel passen.", ["11 + 27,  24 + 28,  37 + 29,  {50 + 30},  {63 + 31}", "Regel: {linke Zahl + 13, rechte Zahl + 1}", "80 − 6,  72 − 10,  64 − 14,  {56 − 18},  {48 − 22}", "Regel: {linke Zahl − 8, rechte Zahl + 4}"], { sp: 1 }),
    { name: "Zauberquadrate ergänzen", typ: "zauberquadrat", d: { anw: "Finde das Muster des Zauberquadrats. Ergänze die fehlenden Zahlen. In jeder Zeile, jeder Spalte und jeder Diagonalen muss die gleiche Summe entstehen. Diese Summe ist die Zauberzahl. Beim ersten Quadrat ist die Zauberzahl 39.", aufbau: "ergaenzen", summeZeigen: false, n: 2, start: 1, faktor: "1", vorgabe: 4,
      items: [zq([14, 16, 9, 8, 13, 18, 17, 10, 12], [0, 4, 6, 7], 39), zq([400, 220, 280, 180, 300, 420, 320, 380, 200], [0, 2, 4, 6], 900)], buch: true } }] });

blatt({ s: 90, ue: [9, 10, 11], titel: "Regeln entdecken und anwenden", kl: "4", bereich: M, gruppe: G1, thema: "muster-folgen",
  regel: { text: "Bei den vier Grundrechenarten kannst du bei Aufgaben oder Zahlenfolgen Muster entdecken, die auch nach bestimmten Regeln aufgebaut sind. Neue Muster kannst du herstellen, wenn du dir neue Regeln überlegst.",
    bsp: [[{ z: ["4, 16, 64, 256, 1 024, …, …, …, 65 536"] }, { z: ["{c|Regel:} · 4"] }]] },
  aufgaben: [p("Reihen fortsetzen", "Finde die Regel und setze die Reihen fort.", [folge([13, 39, 117, 351, 1053, 3159, 9477, 28431], [3, 4, 5, 6], "· 3"), folge([1340, 1190, 1040, 890, 740, 590, 440, 290], [4, 5, 6], "− 150"),
    folge([57, 285, 1425, 7125, 35625, 178125, 890625], [3, 4, 6], "· 5"), folge([1, 13, 169, 2197, 28561, 371293], [3, 4, 5], "· 13")], { sp: 1 }),
    p("Zahlenfolge zur Regel", "Ergänze zu jeder Regel die Zahlenfolge.", ["Regel: : 2   " + folge([544, 272, 136, 68, 34, 17], [1, 2, 3, 4]), "Regel: +8 −25   " + folge([3008, 3016, 2991, 2999, 2974], [1, 2, 3, 4]),
      "Regel: · 3 : 2   " + folge([24, 72, 36, 108, 54], [1, 2, 3, 4]), "Regel: −150   " + folge([20000, 19850, 19700, 19550, 19400], [1, 2, 3, 4])], { sp: 1 }),
    p("Zwei Regeln im Wechsel", "Finde die Regel zu den einzelnen Reihen und setze die Zahlenfolge fort.", [folge([320, 160, 960, 480, 2880, 1440, 8640, 4320, 25920], [4, 5, 6, 7], ": 2, · 6"), folge([17880, 5960, 35760, 11920, 71520, 23840, 143040, 47680], [4, 5, 6], ": 3, · 6"),
      folge([516, 1032, 2064, 4128, 8256, 16512, 33024, 66048], [3, 4, 5, 6], "· 2")], { sp: 1 })] });

blatt({ s: 92, ue: [12, 13], titel: "Regeln entdecken und kombinieren", kl: "4", bereich: M, gruppe: G1, thema: "muster-folgen",
  regel: { text: "Bei Aufgaben oder Zahlenfolgen kannst du Grundmuster erkennen, die nach bestimmten Regeln der vier Grundrechenarten aufgebaut sind. Durch Kombination von Regeln kannst du selbst neue Muster entwickeln." },
  aufgaben: [a("Eigene Regeln", "Finde drei eigene Regeln und schreibe die Zahlenfolge dazu auf.", "", 6),
    p("Muster im Kasten", "Finde zu jedem Kasten das Muster. Ergänze weitere Aufgaben, die zur gefundenen Regel passen.", ["3 · 70,  4 · 80,  5 · 70,  {6 · 80},  {7 · 70},  {8 · 80}", "Regel: {links + 1; rechts + 10 und − 10 im Wechsel}", "150 : 2,  160 · 3,  170 : 4,  {180 · 5},  {190 : 6},  {200 · 7}", "Regel: {links + 10, rechts + 1; mal und geteilt im Wechsel}"], { sp: 1 })] });

const qu = (zellen, magic) => [...zellen, ["Zauberzahl:", magic, "", ""]];
blatt({ s: 93, ue: [14], titel: "Zauberquadrate mit 16 Feldern", kl: "4", bereich: M, gruppe: G1, thema: "muster-folgen",
  aufgaben: [t("Zauberzahl finden", "Finde das Muster des Zauberquadrats. Ergänze die fehlenden Zahlen. In jeder Zeile, jeder Spalte und jeder Diagonalen muss die gleiche Summe entstehen. Diese Summe ist die Zauberzahl.",
    qu([["20", "7", "6", "17"], ["9", "14", "15", "12"], ["13", "10", "11", "16"], ["8", "19", "18", "5"]], "[50]"), { kopf: false, zh: 10 }),
    t("Zauberquadrat ergänzen", "", qu([["[439]", "414", "417", "430"], ["416", "431", "[438]", "[415]"], ["[432]", "[419]", "412", "437"], ["413", "[436]", "[433]", "[418]"]], "1 700"), { kopf: false, zh: 10 })] });

/* ---------- 3.2 Strukturen in Sachsituationen ---------- */
blatt({ s: 94, ue: [15, 16], titel: "Zusammenhänge erkennen", kl: "2", bereich: M, gruppe: G2, thema: "zuordnungen",
  regel: { text: "In Sachsituationen kannst du Muster und Regeln entdecken und anwenden.", bsp: [{ t: ["Die Fußballjugend trinkt in jeder Halbzeitpause Mineralwasser. Eine Flasche reicht für 5 Becher. Die Mannschaft hat noch 4 volle Flaschen. Wie viele volle Becher ergibt das?", "4 volle Flaschen ergeben 20 Becher."] },
    { fig: "tabelle", min: 9, kopfSp: true, zellen: [["Flasche", "1", "2", "3", "4"], ["Becher", "5", "10", "15", "**20**"]] }] },
  aufgaben: [t("Becher und Flaschen", "Eine Flasche Saft reicht für 6 Becher. Wie viele Becher Apfelsaft können aus 7 Flaschen ausgeschenkt werden?", [["Flasche", "1", "2", "3", "4", "5", "6", "7"], ["Becher", "[6]", "[12]", "[18]", "[24]", "[30]", "[36]", "[42]"]], { kopf: false, kopfSp: true }),
    t("Wie viele Flaschen?", "Apfelschorle wird in großen Bechern ausgeschenkt. Mit einer Flasche lassen sich 3 Becher füllen. Mit wie vielen Flaschen kann man 21 Becher füllen? Fülle zuerst die Tabelle aus.", [["Flaschen", "[1]", "[2]", "[3]", "[4]", "[5]", "[6]", "[7]"], ["Becher", "[3]", "[6]", "[9]", "[12]", "[15]", "[18]", "[21]"]], { kopf: false, kopfSp: true }),
    a("Antwort", "Schreibe die Antwort auf.", "Mit 7 Flaschen lassen sich 21 Becher füllen.", 1)] });

blatt({ s: 95, ue: [17], titel: "Zusammenhänge erkennen", kl: "2", bereich: M, gruppe: G2, thema: "zuordnungen",
  aufgaben: [t("Fotos bezahlen", "Beim Fußballspiel macht ein Vater Bilder von den Kindern. Er verkauft die Fotos später an die Erwachsenen. Für ein Bild möchte er 10 ct haben. Wie viel muss jedes Kind bezahlen?", [["Kind", "Tina", "Nadine", "Tom", "Livia"], ["Stück", "1", "4", "8", "7"], ["Preis", "10 ct", "[40 ct]", "[80 ct]", "[70 ct]"]], { kopf: true, kopfSp: true })] });

blatt({ s: 96, ue: [18, 19], titel: "Zusammenhänge erkennen", kl: "3", bereich: M, gruppe: G2, thema: "zuordnungen",
  regel: { text: "Muster und Regeln kannst du auch in Sachsituationen, Tabellen oder Diagrammen finden.", bsp: [{ t: ["Im Supermarkt werden Orangen einzeln verkauft. Eine Orange kostet 20 ct. Wie viel kosten 4, 7 und 10 Orangen?"] },
    { fig: "tabelle", min: 7, kopfSp: true, zellen: [["Anzahl der\nOrangen", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], ["Preis\nin ct", "20", "40", "60", "80", "100", "120", "140", "160", "180", "200"]] },
    { t: ["4 Orangen kosten 80 ct, 7 Orangen kosten 140 ct und 10 Orangen kosten 200 ct."] }] },
  aufgaben: [t("Brötchen", "Sarah kauft im Supermarkt Brötchen. Ein Brötchen kostet 27 ct. Wie viel kosten 3, 5, 7 und 9 Brötchen? Fülle die Tabelle aus und rechne.", [["Brötchen", "1", "3", "5", "7", "9"], ["Preis", "27 ct", "[81 ct]", "[1,35 €]", "[1,89 €]", "[2,43 €]"]], { kopf: false, kopfSp: true }),
    t("Brot", "Ergänze die Preise in der Tabelle.", [["Brot in kg", "500 g", "1 kg", "3 kg", "4 500 g"], ["Preis", "[2,00 €]", "4,00 €", "[12,00 €]", "[18,00 €]"]], { kopf: false, kopfSp: true })] });

blatt({ s: 97, ue: [20], titel: "Zusammenhänge erkennen", kl: "3", bereich: M, gruppe: G2, thema: "zuordnungen",
  aufgaben: [t("Fehler finden", "In der Tabelle haben sich beim Preis drei Fehler eingeschlichen. Finde sie heraus. Der Stückpreis liegt bei 2,40 €. Schreibe die richtigen Preise darunter.", [["Anzahl", "2", "5", "7", "10", "13"], ["Preis", "4,80 €", "11,40 €", "16,80 €", "22,00 €", "36,00 €"], ["richtig", "", "[12,00 €]", "", "[24,00 €]", "[31,20 €]"]], { kopf: false, kopfSp: true })] });

blatt({ s: 98, ue: [21, 22], titel: "Zusammenhänge erkennen", kl: "4", bereich: M, gruppe: G2, thema: "zuordnungen",
  regel: { text: "Muster und Regeln kannst du auch in Sachsituationen, Tabellen oder Diagrammen finden. Besonders häufig erscheinen diese in Sachaufgaben aus dem Bereich Größen und Messen." },
  aufgaben: [t("Apfelsaft", "Eine Flasche Apfelsaft kostet 0,45 €. Berechne den Preis und die Flaschenanzahl.", [["Flaschen", "1", "3", "7", "12", "[5]", "[20]"], ["Preis", "0,45 €", "[1,35 €]", "[3,15 €]", "[5,40 €]", "2,25 €", "9,00 €"]], { kopf: false, kopfSp: true }),
    AB.DREH.ta("dre-98", "150 Rechenübungen: Muster und Strukturen", "S. 98 Autotransporter", "Ein leerer Autotransporter wiegt 7 100 kg. Er wird mit 12 gleich schweren Autos beladen. Mit den Autos wiegt der Transporter jetzt 18 380 kg. Wie viel wiegt ein Auto?",
      "Ein Auto wiegt 940 kg.", ["18 380 kg − 7 100 kg = 11 280 kg", "11 280 kg : 12 = 940 kg"], { anw: "Löse die Aufgabe und schreibe die Antwort auf." })] });
})();
