/* Duden „150 Rechenübungen“ – Kapitel 2 Grundrechenarten (S. 30–85), siehe dre/kern.js */
(() => {
"use strict";
const { p, s, t, a, v } = AB.DREH, blatt = AB.dreBlatt, R = "Rechnen", RF = "Rechenformate";
const GA = "Addieren", GS = "Subtrahieren", GM = "Multiplizieren", GD = "Dividieren";
const z = n => { const t0 = String(Math.abs(n)); return (n < 0 ? "−" : "") + (t0.length > 3 ? t0.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : t0); };
/* Stellenwerte einer Zahl, größte zuerst (ohne Nullen): 547 → [500, 40, 7] */
const stellen = n => [...String(n)].map((d, i, a0) => +d * 10 ** (a0.length - 1 - i)).filter(x => x);
/* ---------- Rechenwege in Teilschritten (Lücken mit Lösung) ---------- */
const plusStellen = (x, y) => { const X = stellen(x), Y = stellen(y), L = Math.max(X.length, Y.length), xs = [...Array(L - X.length).fill(0), ...X], ys = [...Array(L - Y.length).fill(0), ...Y];
  const sum = xs.map((q, i) => q + ys[i]); return `${z(x)} + ${z(y)}:   ` + sum.map((q, i) => `{${z(xs[i])} + ${z(ys[i])} = ${z(q)}}`).join("   ") + `   {${sum.map(z).join(" + ")} = ${z(x + y)}}`; };
const schritte = (x, y, op, teile) => { let c = x; return `${z(x)} ${op} ${z(y)}:   ` + teile.map(q => { const n0 = op === "+" ? c + q : c - q, t0 = `{${z(c)} ${op} ${z(q)} = ${z(n0)}}`; c = n0; return t0; }).join("   "); };
const plusSchritt = (x, y) => schritte(x, y, "+", stellen(y));
const minusH = (x, y) => schritte(x, y, "−", stellen(y));
const minusE = (x, y) => schritte(x, y, "−", stellen(y).reverse());
const malZ = (f, x) => { const T = stellen(x); return `${f} · ${z(x)}:   ` + T.map(q => `{${f} · ${z(q)} = ${z(f * q)}}`).join("   ") + `   {${T.map(q => z(f * q)).join(" + ")} = ${z(f * x)}}`; };
const malE = (f, x) => { const T = stellen(x).reverse(); return `${f} · ${z(x)}:   ` + T.map(q => `{${f} · ${z(q)} = ${z(f * q)}}`).join("   ") + `   {${T.map(q => z(f * q)).join(" + ")} = ${z(f * x)}}`; };
/* halbschriftlich dividieren: in Hunderter-, Zehner-Vielfache und Rest zerlegen (wie 575 = 500 + 50 + 25) */
const teileDiv = (x, d) => { const out = []; let r = x; for (const f of [100, 10, 1]) { const q = Math.floor(r / (d * f)) * d * f; if (q) { out.push(q); r -= q; } } return { teile: out, rest: r }; };
const geteilt = (x, d, probe = true) => { const { teile, rest } = teileDiv(x, d), q = Math.floor(x / d);
  return `${z(x)} : ${d}:   ` + teile.map(tt => `{${z(tt)} : ${d} = ${z(tt / d)}}`).join("   ") + `   = {${z(q)}${rest ? " R " + rest : ""}}` + (probe ? `   Probe: {${z(q)} · ${d}${rest ? " + " + rest : ""} = ${z(x)}}` : ""); };
const div = (x, d) => `${z(x)} : ${d} = {${z(Math.floor(x / d))}${x % d ? " R " + (x % d) : ""}}`;

/* ---------- 2.1 Addieren ---------- */
blatt({ s: 30, ue: [1], titel: "Plusaufgaben mit einstelligen Zahlen", kl: "2", bereich: R, gruppe: GA, thema: "rechnen-bis-100",
  regel: { text: "Bei Plusaufgaben mit Einern kannst du zuerst die „leichte“ Aufgabe rechnen.", bsp: [{ z: ["21 + 5 =  ?", " 1 + 5 =  6", "20 + 6 = 26"] }, { t: ["Zusammengefasst heißt das: 20 + 1 + 5 = 26."] }] },
  aufgaben: [p("Plusaufgaben", "Welche Aufgaben gehören zu derselben „leichten“ Aufgabe? Fasse zusammen und rechne das Ergebnis aus.", ["4 + 3", "67 + 2", "31 + 8", "54 + 3", "1 + 8", "68 + 3", "8 + 3", "7 + 2", "38 + 3", "24 + 3", "37 + 2", "11 + 8"], { sp: 3 }),
    t("Gleiche leichte Aufgabe", "", [["Leichte Aufgabe", "Aufgaben"], ["[4 + 3]", "[4 + 3, 54 + 3, 24 + 3]"], ["[7 + 2]", "[67 + 2, 7 + 2, 37 + 2]"], ["[1 + 8]", "[31 + 8, 1 + 8, 11 + 8]"], ["[8 + 3]", "[68 + 3, 8 + 3, 38 + 3]"]], { breiten: "inhalt" })] });

blatt({ s: 31, ue: [2, 3], titel: "Plusaufgaben mit einstelligen Zahlen", kl: "2", bereich: R, gruppe: GA, thema: "rechnen-bis-100",
  aufgaben: [p("In zwei Schritten", "Rechne in zwei Schritten.", ["42 + 7:   {2 + 7 = 9}   {40 + 9 = 49}", "75 + 5:   {5 + 5 = 10}   {70 + 10 = 80}", "31 + 9:   {1 + 9 = 10}   {30 + 10 = 40}", "21 + 8:   {1 + 8 = 9}   {20 + 9 = 29}", "13 + 6:   {3 + 6 = 9}   {10 + 9 = 19}", "65 + 4:   {5 + 4 = 9}   {60 + 9 = 69}"], { sp: 2 }),
    p("Leichte Aufgabe zuerst", "Löse die Aufgaben. Rechne die „leichte“ Aufgabe zuerst.", ["14 + 3", "22 + 4", "74 + 2", "23 + 6", "46 + 3", "52 + 7"], { sp: 3 })] });

blatt({ s: 32, ue: [4], titel: "Plusaufgaben mit Zehnerübergang", kl: "2", bereich: R, gruppe: GA, thema: "rechnen-bis-100",
  regel: { text: "Aufgaben mit Zehnerübergang kannst du auf zwei Arten lösen:", bsp: [[{ k: "Lösungsweg 1:", z: ["34 +  7 = 41", " 4 +  7 = 11", "30 + 11 = 41"] }, { k: "Lösungsweg 2:", t: ["Du kannst auch zuerst bis zum Zehner rechnen und dann weiter."], z: ["34 + 7 = 41", "34 + 6 = 40", "40 + 1 = 41"] }]] },
  aufgaben: [p("Rechenweg aufschreiben", "Rechne aus und schreibe auf, wie du rechnest.", ["54 + 8 = {62}   {54 + 6 = 60}   {60 + 2 = 62}", "76 + 5 = {81}   {76 + 4 = 80}   {80 + 1 = 81}", "39 + 6 = {45}   {39 + 1 = 40}   {40 + 5 = 45}", "48 + 7 = {55}   {48 + 2 = 50}   {50 + 5 = 55}", "27 + 9 = {36}   {27 + 3 = 30}   {30 + 6 = 36}", "13 + 8 = {21}   {13 + 7 = 20}   {20 + 1 = 21}"], { sp: 1 })] });

blatt({ s: 33, ue: [5], titel: "Plusaufgaben mit zweistelligen Zahlen", kl: "2", bereich: R, gruppe: GA, thema: "rechnen-bis-100",
  regel: { text: "Bei Plusaufgaben mit zweistelligen Zahlen gibt es verschiedene Möglichkeiten zu rechnen:", bsp: [{ z: ["48 + 27 = ?"] },
    [{ k: "Rechenweg 1:", t: ["Addiere zuerst die Zehner und dann die Einer:"] }, { k: "Rechenweg 2:", t: ["Addiere zuerst die Einer und dann die Zehner:"] }],
    [{ z: ["48 + 27 = 75", "40 + 20 = 60", " 8 +  7 = 15", "60 + 15 = 75"] }, { z: ["48 + 27 = 75", " 8 +  7 = 15", "40 + 20 = 60", "15 + 60 = 75"] }]] },
  aufgaben: [t("Plustabelle", "Fülle die Tabelle aus.", [["+", "53", "27", "34", "18"], ["29", "82", "[56]", "[63]", "[47]"], ["46", "[99]", "[73]", "[80]", "[64]"], ["39", "[92]", "[66]", "[73]", "[57]"], ["17", "[70]", "[44]", "[51]", "[35]"]], { kopfSp: true })] });

blatt({ s: 34, ue: [6], titel: "Clever addieren", kl: "2", bereich: R, gruppe: GA, thema: "rechnen-bis-100",
  regel: { text: "Liegt eine Zahl in der Nähe einer Zehnerzahl, kannst du clever rechnen.", bsp: [{ z: ["53 + 29     = 82", "53 + 30 − 1 = 82"] }] },
  aufgaben: [p("Vorteilhaft rechnen", "Rechne vorteilhaft. Schreibe die gesuchten Zahlen auf.", ["57 + 39 = 96", "38 + 39", "29 + 39", "46 + 39", "19 + 58", "38 + 58", "42 + 58", "27 + 58", "16 + 18", "57 + 18", "66 + 18", "78 + 18", "25 + 49", "36 + 49", "47 + 49", "51 + 49"], { sp: 4 })] });

blatt({ s: 35, ue: [7], titel: "Quersumme", kl: "2", bereich: R, gruppe: GA, thema: "rechnen-bis-100",
  regel: { text: "Die Quersumme ist die Summe aller Ziffern.", bsp: [{ z: ["658 = 6 + 5 + 8 = 19"] }, { t: ["Die Quersumme von 658 ist 19."] }] },
  aufgaben: [p("Quersummen", "Berechne die Quersummen der folgenden Zahlen.", ["879:   {8 + 7 + 9 = 24}", "648:   {6 + 4 + 8 = 18}", "529:   {5 + 2 + 9 = 16}", "377:   {3 + 7 + 7 = 17}", "665:   {6 + 6 + 5 = 17}", "496:   {4 + 9 + 6 = 19}", "777:   {7 + 7 + 7 = 21}", "351:   {3 + 5 + 1 = 9}"], { sp: 2 })] });

blatt({ s: 36, ue: [8], titel: "Tauschaufgabe", kl: "2", bereich: R, gruppe: GA, thema: "rechengesetze",
  regel: { text: "Manchmal ist es einfacher, beim Addieren die Tauschaufgabe zu rechnen.", bsp: [{ z: ["31 + 48 = ?", "48 + 31 = 79", "48 + 30 + 1 = 79"] }] },
  aufgaben: [p("Mit der Tauschaufgabe", "Löse die Aufgaben mit der Tauschaufgabe.", ["51 + 37 = {37 + 51 = 88}", "28 + 43 = {43 + 28 = 71}", "39 + 56 = {56 + 39 = 95}", "48 + 24 = {24 + 48 = 72}", "11 + 78 = {78 + 11 = 89}"], { sp: 1 })] });

blatt({ s: 37, ue: [9], titel: "Verbindungsgesetz", kl: "2", bereich: R, gruppe: GA, thema: "rechengesetze",
  regel: { text: "Bei einer Addition mit mindestens drei Summanden dürfen die einzelnen Summanden in beliebiger Reihenfolge summiert werden, ohne dass sich das Ergebnis ändert. Setze die Summanden, die zusammengefasst werden sollen, in Klammern. Die Aufgaben in den Klammern werden dann zuerst gelöst.",
    bsp: [{ z: [" 32 + 17  + 45 = ?", "(32 + 17) + 45 = 49 + 45 = 94   oder", " 32 + (17 + 45) = 32 + 62 = 94"] }] },
  aufgaben: [p("Geschickt zusammenfassen", "Löse die Aufgabe. Fasse die einzelnen Summanden geschickt zusammen, sodass du die Aufgaben leichter rechnen kannst.", ["18 + 41 + 22 = {(18 + 22) + 41 = 81}", "16 + 34 + 45 = {(16 + 34) + 45 = 95}", "21 + 15 + 29 = {(21 + 29) + 15 = 65}", "7 + 32 + 18 + 23 = {(7 + 23) + (32 + 18) = 80}", "13 + 34 + 27 + 26 = {(13 + 27) + (34 + 26) = 100}", "44 + 23 + 17 + 16 = {(44 + 16) + (23 + 17) = 100}"], { sp: 1 })] });

blatt({ s: 38, ue: [10], titel: "Nachbaraufgabe", kl: "2", bereich: R, gruppe: GA, thema: "rechnen-bis-100",
  regel: { text: "Wird ein Summand bei der Addition um eins vergrößert (+ 1) oder vermindert (− 1), entsteht eine Nachbaraufgabe. Zu jeder Additionsaufgabe gibt es vier Nachbaraufgaben.", bsp: [[{ z: ["5 + 3"], k: " " }, { k: "Nachbaraufgaben:", z: ["6 + 3", "4 + 3", "5 + 2", "5 + 4"] }], { p: "Dasselbe gilt auch bei der Subtraktion." }] },
  aufgaben: [p("Vier Nachbaraufgaben", "Finde jeweils die vier Nachbaraufgaben zu den Aufgaben. Rechne dann die Aufgaben aus.",
    [[4, 9, "+"], [36, 7, "+"], [54, 6, "+"], [62, 8, "+"], [73, 2, "+"], [13, 5, "−"], [56, 4, "−"], [67, 8, "−"], [58, 9, "−"], [46, 7, "−"]].map(([x, y, o]) => { const f = (q, r) => `${q} ${o} ${r} = ${o === "+" ? q + r : q - r}`; return `${x} ${o} ${y} = {${o === "+" ? x + y : x - y}}:   {${f(x + 1, y)}}  {${f(x - 1, y)}}  {${f(x, y + 1)}}  {${f(x, y - 1)}}`; }), { sp: 1 })] });

blatt({ s: 39, ue: [11], titel: "Rechenpyramide", kl: "2", bereich: RF, gruppe: GA, thema: "zahlenmauern",
  regel: { text: "Rechenpyramiden bestehen aus drei Grundelementen: zwei Grundsteinen und einem Deckstein. Die Zahlen auf den Grundsteinen addierst du und schreibst das Ergebnis in den Deckstein.", bsp: [[{ fig: "mauer", reihen: [[5, 6], [11]] }, { z: ["", "5 + 6 = 11"] }]] },
  aufgaben: [{ name: "Rechenpyramiden", typ: "zahlenmauer", d: { anw: "Finde heraus, welche Zahlen in die freien Felder der Rechenpyramide gehören.", aufbau: "zufall", stufen: 2, max: 100, modus: "unten", n: 3,
    items: [[68, 25], [36, 57], [43, 39]].map(([x, y]) => ({ reihen: [[x, y], [x + y]], sicht: ["0,0", "0,1"] })), buch: true } }] });

const zq = (q, sicht, summe) => ({ q, sicht, summe });
blatt({ s: 40, ue: [12], titel: "Zauberquadrat", kl: "2", bereich: RF, gruppe: GA, thema: "rechnen-bis-100",
  regel: { text: "Bei Zauberquadraten kommt immer das gleiche Ergebnis, die Zauberzahl, heraus. Ganz egal, ob du die Zahlen in jeder Zeile, in jeder Spalte oder in jeder Diagonalen addierst.", bsp: [{ t: ["Immer 42!"] }, { fig: "tabelle", min: 10, zellen: [["13", "12", "17"], ["18", "14", "10"], ["11", "16", "15"]] }] },
  aufgaben: [{ name: "Zauberquadrate lösen", typ: "zauberquadrat", d: { anw: "Löse die Zauberquadrate.", aufbau: "ergaenzen", summeZeigen: true, n: 3, start: 1, faktor: "1", vorgabe: 4,
    items: [zq([8, 3, 4, 1, 5, 9, 6, 7, 2], [1, 3, 5, 6, 7], 15), zq([6, 5, 10, 11, 7, 3, 4, 9, 8], [0, 2, 6, 8], 21), zq([15, 14, 19, 20, 16, 12, 13, 18, 17], [0, 4, 6], 48)], buch: true } }] });

blatt({ s: 41, ue: [13], titel: "Zauberzahl", kl: "3", bereich: RF, gruppe: GA, thema: "rechnen-bis-100",
  regel: { text: "Die Zauberzahl ist das Ergebnis eines Zauberquadrats. Entweder ist nur die Zauberzahl vorgegeben oder ein paar Zahlen, sodass die Ergebniszahl zuerst gefunden werden muss." },
  aufgaben: [{ name: "Zauberzahl finden", typ: "zauberquadrat", d: { anw: "Finde heraus, wie die Zauberzahl der einzelnen Zauberquadrate lautet und ergänze die fehlenden Zahlen.", aufbau: "ergaenzen", summeZeigen: false, n: 3, start: 1, faktor: "1", vorgabe: 4,
    items: [zq([25, 20, 21, 18, 22, 26, 23, 24, 19], [0, 4, 7, 8], 66), zq([8, 13, 12, 15, 11, 7, 10, 9, 14], [0, 2, 3, 6], 33), zq([45, 44, 49, 50, 46, 42, 43, 48, 47], [2, 4, 6, 8], 138)], buch: true } }] });

blatt({ s: 42, ue: [14], titel: "Halbschriftlich addieren 1", kl: "3", bereich: R, gruppe: GA, thema: "halbschriftlich",
  regel: { text: "In mehreren Schritten lassen sich Hunderterzahlen ganz leicht addieren. Zerlege zunächst die Zahlen, die addiert werden sollen in Hunderter, Zehner und Einer und rechne die leichten Aufgaben im Hunderter- und im Zehnerraum.",
    bsp: [{ z: ["547 + 132      = ?", "500 + 100      = 600", " 40 +  30      =  70", "  7 +   2      =   9", "600 +  70 + 9  = 679"] }] },
  aufgaben: [p("Stellenweise addieren", "Addiere in mehreren Schritten. Rechne zunächst die „leichte“ Aufgabe und löse die Aufgaben.", [[765, 229], [543, 123], [635, 358], [457, 534], [271, 128], [333, 777]].map(([x, y]) => plusStellen(x, y)), { sp: 1 })] });

blatt({ s: 43, ue: [15], titel: "Halbschriftlich addieren 2", kl: "3", bereich: R, gruppe: GA, thema: "halbschriftlich",
  regel: { text: "Addiere in mehreren Schritten. Addiere zunächst die Hunderter, dann die Zehner und zuletzt die Einer zur ersten Zahl hinzu.", bsp: [{ z: ["643 + 152 = ?", "643 + 100 = 743", "743 +  50 = 793", "793 +   2 = 795"] }, { p: "Bei großen Zahlen gehst du ganz genauso vor." }] },
  aufgaben: [p("Schrittweise addieren", "Löse die Aufgaben.", [[389, 534], [425, 987], [378, 941], [783, 526], [779, 597], [989, 899], [1798, 6781], [5961, 2368]].map(([x, y]) => plusSchritt(x, y)), { sp: 1 })] });

blatt({ s: 44, ue: [16], titel: "Schriftlich addieren ohne Übertrag", kl: "3", bereich: R, gruppe: GA, thema: "schriftliche-addition",
  regel: { text: "Ganz wichtig beim **schriftlichen Addieren** ist, dass du die Zahlen stellengenau untereinander schreibst. Schriftliches Addieren beginnt bei der unteren Zahl. Du addierst zuerst alle Einer, dann die Zehner und zum Schluss die Hunderter. Beide Rechenrichtungen (von oben nach unten oder von unten nach oben) sind bei der schriftlichen Addition richtig. Üblicher ist das Rechnen von unten nach oben. Anschließend rechnest du von rechts nach links. Wenn du drei oder mehr Zahlen addierst, gehst du genauso vor!",
    bsp: [{ z: ["468 + 131 = ?"] }, { t: ["Schreibe die Summanden stellengerecht untereinander und addiere."] }, { z: ["  468", "_+ 131", "  599"], rechts: true }] },
  aufgaben: [s("Schriftlich addieren", "Addiere schriftlich. Schreibe die Zahlen stellengerecht untereinander.", "+", [[651, 238], [424, 573], [163, 716], [613, 375], [432, 354, 112], [826, 142, 31], [281, 316, 201], [512, 234, 253]])] });

blatt({ s: 45, ue: [17, 18], titel: "Schriftlich addieren mit Übertrag", kl: "3", bereich: R, gruppe: GA, thema: "schriftliche-addition",
  regel: { text: "Ein Übertrag beim **schriftlichen Addieren** entsteht immer dann, wenn der Stellenwert des Ergebnisses beim Addieren größer als 9 ist. Wichtig ist, dass du den Übertrag genau an die nächsthöhere Stelle schreibst. Du kannst den Übertrag direkt daneben- oder darunterschreiben.",
    bsp: [{ z: ["  576", "+ 248", "^ 11 ", "--", "  824"], rechts: true }] },
  aufgaben: [s("Mit Übertrag", "Löse die Aufgaben. Schreibe die Zahlen stellengerecht untereinander und achte auf den Übertrag!", "+", [[165, 865], [378, 743], [698, 267], [326, 597, 254], [286, 467, 751], [1832, 458, 674]]),
    p("Fehlende Ziffern", "Rechne und ergänze die fehlenden Zahlen.", ["30{3} + 309 = 612", "5{4}4 + 42{1} = 965", "3{3}5 + {3}21 = 656", "76{7} + {1}23 = 8{9}0"], { sp: 2, form: "kasten" })] });

blatt({ s: 46, ue: [19], titel: "Schriftlich addieren", kl: "4", bereich: R, gruppe: GA, thema: "schriftliche-addition",
  regel: { text: "Beim schriftlichen Addieren von großen Zahlen ist es besonders wichtig, dass du die Zahlen stellengerecht untereinanderschreibst. Dabei hilft dir die Stellenwerttafel. Beim Rechnen beginnst du immer bei der Einerstelle. Du kannst auch mehr als zwei Zahlen untereinanderschreiben und addieren. Ist bei der Addition ein Ergebnis eines Stellenwertes größer als 9, schreibst du auf die nächsthöhere Stelle einen **Übertrag**.",
    bsp: [{ k: "Rechenrichtung von unten nach oben:", z: ["  15456", "+ 36683", "^ 111  ", "--", "  52139"], rechts: true }] },
  aufgaben: [s("Große Zahlen addieren", "Löse die Aufgaben. Schreibe die Zahlen stellengerecht untereinander und addiere.", "+", [[16689, 52934], [93567, 45214], [560674, 123638], [369584, 568134], [12213, 2898, 9666], [36987, 21798, 8578], [198631, 8963, 567], [93560, 8698, 4895]])] });

blatt({ s: 47, ue: [20, 21], titel: "Schriftlich addieren", kl: "4", bereich: R, gruppe: GA, thema: "schriftliche-addition",
  aufgaben: [s("Drei und vier Summanden", "Addiere die Zahlen von oben nach unten und finde die Lösung.", "+", [[456946, 390534, 86432], [87432, 134684, 309675, 216765]]),
    { name: "Zahlwörter addieren", typ: "lueckentext", d: { anw: "Schreibe die Zahlen stellengerecht untereinander und addiere.", speicher: false, laenge: "passend",
      text: "a) sechshundertvierundachtzigtausenddreizehn plus zweihunderteinunddreißigtausendvierundneunzig\n[684 013 + 231 094 = 915 107]\nb) fünfhundertzweiundneunzigtausendsechshundertdreiundfünfzig plus achttausendzweihundertneununddreißig\n[592 653 + 8 239 = 600 892]" } },
    { name: "Rechenkästchen", typ: "linien", d: { z: 10, lin: "k5", modus: "leer" } }] });

/* ---------- 2.2 Subtrahieren ---------- */
blatt({ s: 48, ue: [22, 23], titel: "Subtraktion (Minusaufgabe) mit Einern", kl: "2", bereich: R, gruppe: GS, thema: "rechnen-bis-100",
  regel: { text: "Bei Minusaufgaben mit Einern kannst du zuerst die „leichte“ Aufgabe rechnen.", bsp: [{ z: ["58 − 6 =  ?", " 8 − 6 =  2", "58 − 6 = 52"] }] },
  aufgaben: [p("Minusaufgaben", "Welche Aufgaben gehören zu derselben „leichten“ Aufgabe? Fasse zusammen und rechne das Ergebnis aus.", ["7 − 3", "85 − 4", "18 − 5", "77 − 3", "48 − 5", "27 − 3", "35 − 4", "8 − 5", "5 − 4", "57 − 2", "7 − 2", "17 − 2"], { sp: 3 }),
    t("Gleiche leichte Aufgabe", "", [["Leichte Aufgabe", "Aufgaben"], ["[7 − 3]", "[7 − 3, 77 − 3, 27 − 3]"], ["[5 − 4]", "[85 − 4, 35 − 4, 5 − 4]"], ["[8 − 5]", "[18 − 5, 48 − 5, 8 − 5]"], ["[7 − 2]", "[57 − 2, 7 − 2, 17 − 2]"]], { breiten: "inhalt" }),
    p("Minus mit Einern", "Löse die Aufgaben.", ["56 − 4", "78 − 6", "27 − 3", "86 − 3", "99 − 8", "35 − 5"], { sp: 3 })] });

blatt({ s: 49, ue: [24], titel: "Subtraktion mit Zehnerübergang 1", kl: "2", bereich: R, gruppe: GS, thema: "rechnen-bis-100",
  regel: { text: "Schriftliches Subtrahieren beginnt immer an der Einerstelle. Der Subtrahend wird stellengerecht vom Minuenden subtrahiert.", bsp: [{ p: "Bei Aufgaben mit Zehnerübergang kannst du so rechnen:" }, { z: ["_73 − 7 = 66", "13 − 7 =  6", "73 − 7 = 66"] }] },
  aufgaben: [p("Mit Zehnerübergang", "Rechne aus.", ["83 − 7", "64 − 8", "75 − 6", "23 − 5", "54 − 9", "100 − 3", "93 − 4", "31 − 2"], { sp: 2 })] });

blatt({ s: 50, ue: [25, 26], titel: "Subtraktion mit Zehnerübergang 2", kl: "2", bereich: R, gruppe: GS, thema: "rechnen-bis-100",
  regel: { text: "Bei Aufgaben mit Zehnerübergang kannst du zuerst bis zum Zehner rechnen und dann weiter.", bsp: [{ z: ["43 − 8 = ?", "43 − 3 = 40", "40 − 5 = 35"] }] },
  aufgaben: [p("Bis zum Zehner", "Rechne zuerst bis zum Zehner und dann weiter.", ["77 − 9 = {68}   {77 − 7 = 70}   {70 − 2 = 68}", "62 − 5 = {57}   {62 − 2 = 60}   {60 − 3 = 57}", "73 − 7 = {66}   {73 − 3 = 70}   {70 − 4 = 66}", "46 − 8 = {38}   {46 − 6 = 40}   {40 − 2 = 38}", "84 − 6 = {78}   {84 − 4 = 80}   {80 − 2 = 78}", "92 − 4 = {88}   {92 − 2 = 90}   {90 − 2 = 88}"], { sp: 1 }),
    t("Minustabelle", "Löse die Aufgaben in der Tabelle.", [["−", "8", "[5]", "[9]", "7"], ["81", "[73]", "[76]", "72", "[74]"], ["34", "[26]", "29", "[25]", "[27]"], ["62", "[54]", "[57]", "[53]", "[55]"]], { kopfSp: true })] });

blatt({ s: 51, ue: [27], titel: "Ergänzungsaufgabe", kl: "2", bereich: R, gruppe: GS, thema: "rechnen-bis-100",
  regel: { text: "Jede Minusaufgabe kannst du als Ergänzungsaufgabe rechnen.", bsp: [{ z: ["74 − 27 = ?", "27 +  ? = 74", "27 +  3 = 30", "30 + 44 = 74", " 3 + 44 = 47   ⇒ 74 − 27 = 47"] }] },
  aufgaben: [p("Ergänzen", "Rechne die Aufgaben mit der Ergänzungsaufgabe aus.", [[80, 47], [72, 35], [64, 28], [51, 23], [94, 56], [74, 16], [53, 38], [62, 25], [86, 49], [44, 19]].map(([x, y]) => { const t0 = Math.ceil(y / 10) * 10; return `${x} − ${y}:   {${y} + ${t0 - y} = ${t0}}   {${t0} + ${x - t0} = ${x}}   {${t0 - y} + ${x - t0} = ${x - y}}`; }), { sp: 1 })] });

blatt({ s: 52, ue: [28], titel: "Clever subtrahieren", kl: "2", bereich: R, gruppe: GS, thema: "rechnen-bis-100",
  regel: { text: "Wenn eine Zahl in der Nähe einer Zehnerzahl liegt, kannst du clever rechnen.", bsp: [{ z: ["83 − 29     = 54", "83 − 30 + 1 = 54"] }] },
  aufgaben: [p("Clever rechnen", "Löse die Aufgaben und rechne dabei clever!", [[71, 28], [53, 19], [64, 39], [85, 48], [92, 58], [76, 29], [54, 49], [66, 18], [57, 38]].map(([x, y]) => { const r = Math.round(y / 10) * 10, d = r - y; return `${x} − ${y} = {${x} − ${r} + ${d} = ${x - y}}`; }), { sp: 2 })] });

blatt({ s: 53, ue: [29], titel: "Halbschriftlich subtrahieren 1", kl: "3", bereich: R, gruppe: GS, thema: "halbschriftlich",
  regel: { text: "In mehreren Schritten kannst du Hunderterzahlen ganz leicht voneinander subtrahieren.", bsp: [{ z: ["876 − 463 = ?"] }, { p: "Beginne zunächst mit der Hunderterzahl, ziehe danach die Zehner und zuletzt die Einer ab." }, { z: ["876 − 463 = 413", "876 − 400 = 476", "476 −  60 = 416", "416 −   3 = 413"] }] },
  aufgaben: [p("Hunderter zuerst", "Beginne mit der Hunderterzahl und rechne aus.", [[657, 242], [524, 360], [946, 624], [345, 163], [859, 637], [938, 742], [536, 285]].map(([x, y]) => minusH(x, y)), { sp: 1 })] });

blatt({ s: 54, ue: [30], titel: "Halbschriftlich subtrahieren 2", kl: "3", bereich: R, gruppe: GS, thema: "halbschriftlich",
  regel: { text: "Du kannst auch zuerst mit der Einerzahl beginnen und dann die Zehner- und Hunderterzahlen subtrahieren.", bsp: [{ z: ["939 − 476 = 463", "939 −   6 = 933", "933 −  70 = 863", "863 − 400 = 463"] }] },
  aufgaben: [p("Einer zuerst", "Löse die Aufgaben. Beginne mit der Einerzahl. Subtrahiere danach die Zehner- und Hunderterzahlen.", [[829, 534], [768, 432], [639, 356], [469, 278], [547, 458], [626, 427], [994, 786], [836, 587]].map(([x, y]) => minusE(x, y)), { sp: 1 })] });

blatt({ s: 55, ue: [31, 32], titel: "Subtrahieren mit dem Ergänzungsverfahren", kl: "3", bereich: R, gruppe: GS, thema: "schriftliche-subtraktion",
  regel: { text: "Das Ergänzungsverfahren beginnt an der unteren Zahl.", bsp: [[{ z: ["  754", "_− 431", "  323"], rechts: true }, { k: "Sprechweise:", t: ["1 plus 3 gleich 4 (schreibe 3),", "3 plus 2 gleich 5 (schreibe 2),", "4 plus 3 gleich 7 (schreibe 3)."] }]] },
  aufgaben: [s("Ergänzungsverfahren", "Löse die Aufgaben mit dem Ergänzungsverfahren.", "−", [[643, 231], [568, 456], [929, 616], [856, 342]]),
    { name: "Rechenrätsel", typ: "lueckentext", d: { anw: "Löse die Rechenrätsel.", speicher: false, laenge: "passend",
      text: "a) Subtrahiere den Vorgänger von 289 von der größten Zahl, die du aus den Ziffern 4, 6, 3 bilden kannst. [643 − 288 = 355]\nb) Bilde die Summe aus den Zahlen 423 und 568 und subtrahiere davon den Nachfolger von 609. [423 + 568 − 610 = 381]\nc) Addiere die Nachfolger von den Zahlen 414 und 317 und subtrahiere davon den Vorgänger von 513. [415 + 318 − 512 = 221]" } }] });

blatt({ s: 56, ue: [33], titel: "Schriftlich subtrahieren ohne Übertrag", kl: "3", bereich: R, gruppe: GS, thema: "schriftliche-subtraktion",
  regel: { text: "Wichtig beim schriftlichen Subtrahieren ist es, die Zahlen stellengerecht untereinanderzuschreiben. Wie beim Addieren, beginnst du auch beim schriftlichen Subtrahieren mit der Einerstelle.", bsp: [{ z: ["  953", "_− 641", "  312"], rechts: true }] },
  aufgaben: [s("Ohne Übertrag", "Schreibe die Zahlen stellengerecht untereinander und rechne aus.", "−", [[765, 332], [999, 768], [856, 624], [468, 256], [538, 324], [626, 215], [989, 634, 213], [877, 513, 153]])] });

blatt({ s: 57, ue: [34, 35], titel: "Schriftlich subtrahieren mit Übertrag", kl: "3", bereich: R, gruppe: GS, thema: "schriftliche-subtraktion",
  regel: { text: "Ein Übertrag beim schriftlichen Subtrahieren entsteht immer dann, wenn ein Stellenwert der Zahl, die du subtrahierst, größer ist als der gleiche Stellenwert, von dem du subtrahierst. Wichtig dabei ist, dass du den Übertrag genau an die nächsthöhere Stelle schreibst. Das kannst du entweder direkt daneben oder darunter tun.",
    bsp: [{ z: ["  943", "− 678", "^ 11 ", "--", "  265"], rechts: true }] },
  aufgaben: [s("Mit Übertrag", "Subtrahiere schriftlich.", "−", [[972, 283], [854, 368], [754, 475], [953, 574], [638, 259], [523, 278]]),
    s("Mehrere Zahlen abziehen", "Schreibe stellengerecht untereinander und subtrahiere.", "−", [[8765, 4858, 1570], [9742, 1367, 5298], [8765, 2365, 1378, 825]])] });

blatt({ s: 58, ue: [36], titel: "Schriftlich subtrahieren mit großen Zahlen", kl: "4", bereich: R, gruppe: GS, thema: "schriftliche-subtraktion",
  regel: { text: "Große Zahlen kannst du leicht schriftlich subtrahieren, wenn du sie stellengerecht untereinanderschreibst. Dabei hilft dir die Stellenwerttafel. Du beginnst beim Rechnen immer mit der Einerstelle.", bsp: [{ z: ["  54728", "_− 32506", "  22222"], rechts: true }] },
  aufgaben: [s("Große Zahlen subtrahieren", "Subtrahiere schriftlich. Überschlage zuerst alle Aufgaben.", "−", [[82764, 36767], [760645, 489896], [87654, 45678], [98354, 69562], [778902, 323219, 256687], [999999, 689556, 278668], [876543, 345678, 123456], [778213, 312321, 287238]])] });

/* ---------- 2.3 Multiplizieren ---------- */
blatt({ s: 59, ue: [37], titel: "Malaufgaben als Plusaufgaben", kl: "2", bereich: R, gruppe: GM, thema: "einmaleins",
  regel: { text: "Jede Malaufgabe ist eine verkürzte Plusaufgabe.", bsp: [{ z: ["5 · 4 = 4 + 4 + 4 + 4 + 4 = 20", "5 · 4 = 20"] }] },
  aufgaben: [p("Plusaufgabe zur Malaufgabe", "Schreibe zu jeder Malaufgabe die Plusaufgabe und rechne das Ergebnis aus.", [[8, 2], [4, 3], [6, 5], [7, 4], [9, 6], [7, 7], [3, 8], [2, 9], [8, 4]].map(([x, y]) => `${x} · ${y} = {${Array(x).fill(y).join(" + ")}} = {${x * y}}`), { sp: 1 })] });

blatt({ s: 60, ue: [38], titel: "Multiplizieren mit Kernaufgaben", kl: "2", bereich: R, gruppe: GM, thema: "einmaleins",
  regel: { text: "Kernaufgaben sind Malaufgaben mit 1, 2, 5 und 10. Mit Kernaufgaben kannst du alle Aufgaben einer Einmaleinsreihe ableiten.",
    bsp: [{ t: ["Die Kernaufgaben der Dreierreihe:"] }, { z: ["1 · 3, 2 · 3, 5 · 3, 10 · 3", "3 · 3 = 2 · 3 + 1 · 3", "4 · 3 = 2 · 3 + 2 · 3", "6 · 3 = 5 · 3 + 1 · 3", "7 · 3 = 5 · 3 + 2 · 3", "8 · 3 = 5 · 3 + 2 · 3 + 1 · 3   oder   10 · 3 − 2 · 3"] }] },
  aufgaben: [{ name: "Mit Kernaufgaben", typ: "einmaleins", d: { anw: "Rechne mithilfe der Kernaufgaben.", modus: "zerlegen", n: 8, items: [[8, 8], [7, 6], [6, 3], [4, 4], [4, 6], [5, 9], [5, 5], [4, 7]], buch: true } }] });

blatt({ s: 61, ue: [39], titel: "Multiplizieren mit Tauschaufgaben", kl: "2", bereich: R, gruppe: GM, thema: "rechengesetze",
  regel: { text: "Bei Malaufgaben können Zahlen vertauscht werden. Bei Tauschaufgaben bleibt das Ergebnis gleich.", bsp: [[{ z: ["3 · 5"] }, { fig: "punkte", r: 3, s: 5 }, { z: ["3 · 5 = 5 · 3 = 15"] }, { z: ["5 · 3"] }, { fig: "punkte", r: 5, s: 3 }]] },
  aufgaben: [p("Tauschaufgaben", "Schreibe zu jeder Aufgabe die Tauschaufgabe und rechne aus.", [[3, 9], [5, 7], [6, 2], [7, 8], [8, 9], [6, 8], [4, 9], [5, 8], [2, 7]].map(([x, y]) => `${x} · ${y} = {${y} · ${x}} = {${x * y}}`), { sp: 2 })] });

blatt({ s: 62, ue: [40], titel: "Multiplizieren mit 10er- und 100er-Zahlen 1", kl: "3", bereich: R, gruppe: GM, thema: "zahlenraum-1000",
  regel: { text: "Es gibt verschiedene Möglichkeiten, ganze Zehner- und Hunderterzahlen zu multiplizieren.", bsp: [{ p: "Rechne zuerst die leichte Aufgabe." }, { z: ["3 ·  20 = ?   3 · 2 = 6   also ist 3 ·  20 =  60", "3 · 200 = ?   3 · 2 = 6   also ist 3 · 200 = 600"] }] },
  aufgaben: [p("Leichte Aufgabe zuerst", "Rechne aus. Löse zunächst die leichte Aufgabe.", [[9, 30], [7, 60], [8, 50], [4, 70], [5, 80], [4, 90], [2, 80], [30, 20], [40, 10], [20, 50]].map(([x, y]) => { const l = x % 10 === 0 ? [x / 10, y / 10] : [x, y / 10]; return `${x} · ${y}:   {${l[0]} · ${l[1]} = ${l[0] * l[1]}}   {${x} · ${y} = ${z(x * y)}}`; }), { sp: 2 })] });

blatt({ s: 63, ue: [41, 42], titel: "Multiplizieren mit 10er- und 100er-Zahlen 2", kl: "3", bereich: R, gruppe: GM, thema: "zahlenraum-1000",
  regel: { text: "Zerlege zuerst die Zehner- oder die Hunderterzahl.", bsp: [{ z: ["4 ·  30 = ?   4 · 3 ·  10 =   120   oder   6 · 2 Z =   120", "4 · 300 = ?   4 · 3 · 100 = 1 200   oder   6 · 2 H = 1 200"] }] },
  aufgaben: [p("Zerlegen", "Zerlege zunächst die Zehner- oder Hunderterzahl und rechne aus.", [[5, 300], [90, 30], [9, 400], [6, 200], [8, 700], [40, 80], [60, 30], [50, 70]].map(([x, y]) => { const e = y >= 100 ? 100 : 10; return `${x} · ${y} = {${x} · ${y / e} · ${e} = ${z(x * y)}}`; }), { sp: 2 }),
    t("Maltabelle", "Berechne die Ergebnisse.", [["·", "4", "20", "9", "7", "30"], ["40", "[160]", "[800]", "360", "[280]", "[1 200]"], ["8", "[32]", "[160]", "[72]", "[56]", "[240]"], ["50", "[200]", "[1 000]", "[450]", "[350]", "[1 500]"]], { kopfSp: true })] });

blatt({ s: 64, ue: [43], titel: "Halbschriftlich multiplizieren 1", kl: "3", bereich: R, gruppe: GM, thema: "halbschriftlich",
  regel: { text: "Beim halbschriftlichen Multiplizieren rechnest du in mehreren Schritten. Du kannst zunächst die Zehnerzahl multiplizieren.", bsp: [{ z: ["_4 · 17 = 68", "4 · 10 = 40", "4 ·  7 = 28"] }] },
  aufgaben: [p("Zehner zuerst", "Rechne halbschriftlich.", [[8, 13], [7, 35], [9, 15], [6, 26], [7, 58], [5, 37], [4, 66], [8, 87], [9, 73]].map(([f, x]) => malZ(f, x)), { sp: 1 })] });

blatt({ s: 65, ue: [44, 45], titel: "Halbschriftlich multiplizieren 2", kl: "3", bereich: R, gruppe: GM, thema: "halbschriftlich",
  regel: { text: "Beim halbschriftlichen Multiplizieren kannst du zunächst auch mit der Einerzahl beginnen und danach die Zehnerzahl multiplizieren.", bsp: [{ z: ["_6 · 13 = 78", "6 ·  3 = 18", "6 · 10 = 60"] }] },
  aufgaben: [p("Einer zuerst", "Beginne mit der Einerzahl und rechne halbschriftlich.", [[7, 112], [4, 162], [3, 265], [8, 65], [9, 354], [5, 153], [6, 275], [8, 356]].map(([f, x]) => malE(f, x)), { sp: 1 }),
    AB.DREH.ta("dre-65", "150 Rechenübungen: Multiplizieren", "S. 65 Theateraufführung", "Für eine Theateraufführung stellen Tina und Tim in der Schule 17 Reihen mit jeweils 4 Tischen auf. An 19 Tische passen jeweils 4 Stühle, an die übrigen nur 3. Wie viele Zuschauer können sich auf einen Stuhl setzen?",
      "223 Zuschauer können sich auf einen Stuhl setzen.", ["17 · 4 = 68", "68 − 19 = 49", "19 · 4 = 76", "49 · 3 = 147", "76 + 147 = 223"], { anw: "Löse die Textaufgabe und schreibe die Antwort auf." })] });

blatt({ s: 66, ue: [46, 47], titel: "Halbschriftlich multiplizieren mit dem Malkreuz", kl: "3", bereich: R, gruppe: GM, thema: "halbschriftlich",
  regel: { text: "Mit dem Malkreuz kannst du Malaufgaben ganz einfach lösen.", bsp: [{ z: ["4 · 176 = ?"] }, { fig: "tabelle", min: 12, kopf: true, kopfSp: true, zellen: [["·", "100", "70", "6", ""], ["4", "400", "280", "24", "704"]] }] },
  aufgaben: [t("Malkreuz", "Löse die Aufgaben mit dem Malkreuz.", [["Aufgabe", "·", "H", "Z", "E", "Ergebnis"],
    ...[[6, 254], [7, 323], [5, 417], [8, 628], [9, 536]].flatMap(([f, x]) => { const [h, zz, e] = [Math.floor(x / 100) * 100, Math.floor(x % 100 / 10) * 10, x % 10]; return [[`${f} · ${x}`, "·", `[${h}]`, `[${zz}]`, `[${e}]`, ""], ["", String(f), `[${z(f * h)}]`, `[${f * zz}]`, `[${f * e}]`, `[${z(f * x)}]`]]; })], { breiten: "inhalt", zh: 8 }),
    AB.DREH.ta("dre-66", "150 Rechenübungen: Multiplizieren", "S. 66 Dosen einräumen", "Tobias und Ina helfen ihrer Oma beim Aufräumen. Sie sollen 3 Kartons mit jeweils 27 Dosen und 6 Kartons mit jeweils 14 Dosen in die Regale räumen. Wie viele Dosen packen Tobias und Ina aus?",
      "Tobias und Ina packen 165 Dosen aus.", ["3 · 27 = 81", "6 · 14 = 84", "81 + 84 = 165"], { anw: "Löse die Textaufgabe mit dem Malkreuz und schreibe die Antwort auf." })] });

blatt({ s: 67, ue: [48, 49], titel: "Gemeinsame Vielfache", kl: "3", bereich: R, gruppe: GM, thema: "einmaleins",
  regel: { text: "Die Vielfachen einer Zahl sind alle Zahlen der Einmaleinsreihe dieser Zahl:", bsp: [{ z: ["Vielfache von 6: 6, 12, 18, 24, 30, 36, 42, …"] }, { p: "**Gemeinsame** Vielfache von Zahlen sind alle Zahlen, die gleiche Ergebnisse in der Einmaleinsreihe haben." }, { z: ["Vielfache von 2: 2, **4**, 6, **8**, 10, **12**, 14, **16**", "Vielfache von 4: **4, 8, 12, 16,** 20, 24, 28, 32"] }] },
  aufgaben: [p("Gemeinsame Vielfache", "Bestimme jeweils zwei gemeinsame Vielfache der drei Zahlen.", ["2, 6, 8:   {24, 48}", "3, 4, 6:   {12, 24}", "3, 5, 10:   {30, 60}", "4, 5, 8:   {40, 80}"], { sp: 2 }),
    t("Maltabelle", "Fülle die Tabelle aus.", [["·", "3", "4", "5", "6"], ...[163, 342, 475].map(x => [String(x), ...[3, 4, 5, 6].map(f => `[${z(f * x)}]`)])], { kopfSp: true })] });

blatt({ s: 68, ue: [50], titel: "Schriftlich multiplizieren mit einstelligen Zahlen", kl: "4", bereich: R, gruppe: GM, thema: "schriftliche-multiplikation",
  regel: { text: "Beim schriftlichen Multiplizieren gehst du schrittweise vor. Ist die Zahl, mit der du multiplizierst einstellig, rechnest du so:",
    bsp: [[{ z: ["T H Z E", "_6 4 3 5 · 6", "3 8 6 1 0"] }, { k: "Sprechweise:", t: ["6 mal (multipliziert mit) 5 gleich 30, schreibe 0, merke 3.", "6 mal 3 gleich 18, 18 plus 3 gleich 21, schreibe 1 merke 2.", "6 mal 4 gleich 24, 24 plus 2 gleich 26, schreibe 6 merke 2.", "6 mal 6 gleich 36, 36 plus 2 gleich 38, schreibe 38."] }]] },
  aufgaben: [s("Einstelliger Faktor", "Rechne schriftlich.", "·", [[65364, 4], [37412, 7], [50763, 5], [43249, 3], [76423, 8], [21698, 9], [83415, 6]])] });

blatt({ s: 69, ue: [51], titel: "Schriftlich multiplizieren mit zweistelligen Zahlen", kl: "4", bereich: R, gruppe: GM, thema: "schriftliche-multiplikation",
  regel: { text: "Ist die Zahl, mit der du multiplizierst zweistellig, beginnst du mit der höchsten Stelle des zweiten Faktors. Du schreibst die Teilprodukte stellengerecht untereinander und addierst sie dann schriftlich. Vor dem Ausrechnen ist es sinnvoll, eine **Überschlagsrechnung** zu machen, damit du die Größe des Ergebnisses überprüfen kannst.",
    bsp: [[{ z: ["  T H Z E", "_  5 7 8 4 · 2 3", "  1 1 5 6 8", "_    1 7 3 5 2", "  1 3 3 0 3 2"] }, { z: ["", "{c|Überschlagsrechnung:} 6 000 · 20 = 12 000", "hier steht 5 784 · 2", "hier steht 5 784 · 3"] }]] },
  aufgaben: [s("Zweistelliger Faktor", "Multipliziere schriftlich. Überprüfe dein Ergebnis mit der Überschlagsrechnung.", "·", [[7236, 36], [5720, 24], [8698, 47], [6457, 15], [13465, 13], [15326, 32], [16598, 18], [423124, 28]], { plusZ: 2 })] });

/* ---------- 2.4 Dividieren ---------- */
blatt({ s: 70, ue: [52], titel: "Mengen aufteilen", kl: "2", bereich: R, gruppe: GD, thema: "division",
  regel: { text: "Die Division ist die Umkehroperation der Multiplikation. Dabei ermittelst du, wie oft eine Zahl (Divisor) in einer anderen Zahl (Dividend) enthalten ist. Beim Dividieren kannst du die Menge so aufteilen: 18 Fußbälle sollen so aufgeteilt werden, dass immer 6 in einem Ballnetz sind.",
    bsp: [[{ z: ["18 : 6 = 3"] }, { k: "Sprechweise:", t: ["Achtzehn (geteilt) durch sechs ist gleich drei."] }], { fig: "gruppen", n: 3, je: 6 }, { t: ["Für 18 Fußbälle brauchst du 3 Ballnetze."] }] },
  aufgaben: [p("Geteiltaufgaben", "Rechne die Geteiltaufgabe.", ["16 : 8", "18 : 2", "16 : 4", "15 : 5", "27 : 9", "28 : 4", "12 : 3"], { sp: 3 })] });

blatt({ s: 71, ue: [53], titel: "Umkehraufgabe", kl: "2/3", bereich: R, gruppe: GD, thema: "division",
  regel: { text: "Zu jeder Geteiltaufgabe (Divisionsaufgabe) gehört eine Malaufgabe (Multiplikationsaufgabe), die Probe- oder Umkehraufgabe.", bsp: [{ z: ["18 : 6 = 3, denn 6 · 3 = 18"] }] },
  aufgaben: [p("Mit Probe", "Rechne die Divisionsaufgabe und kontrolliere mit der Probeaufgabe.", [[24, 4], [25, 5], [30, 6], [45, 5], [63, 9], [21, 3], [35, 7], [24, 8]].map(([x, y]) => `${x} : ${y} = {${x / y}}, denn {${y} · ${x / y} = ${x}}`), { sp: 2 })] });

blatt({ s: 72, ue: [54, 55], titel: "Gemeinsame Teiler", kl: "2/3", bereich: R, gruppe: GD, thema: "teilbarkeit",
  regel: { text: "Jede Zahl kann durch ihre Teiler ohne Rest dividiert werden. Mehrere Zahlen können gemeinsame Teiler haben.", bsp: [{ z: ["Teiler von 18: 1, 2, **3**, 6, **9**, 18", "Teiler von 63: 1, **3**, 7, **9**, 21, 63"] }] },
  aufgaben: [p("Teiler bestimmen", "Bestimme die Teiler der Zahlen.", [72, 60, 56, 100, 80, 63].map(x => `Teiler von ${x}: {${Array.from({ length: x }, (_, i) => i + 1).filter(d => x % d === 0).join(", ")}}`), { sp: 1 }),
    t("Geteilttabelle", "Fülle die Tabelle aus.", [[":", "3", "2", "9"], ...[90, 72, 54, 36].map(x => [String(x), ...[3, 2, 9].map(d => `[${x / d}]`)])], { kopfSp: true })] });

blatt({ s: 73, ue: [56], titel: "Verteilungsgesetz", kl: "2/3", bereich: R, gruppe: GD, thema: "rechengesetze",
  regel: { text: "Beim Verteilungsgesetz kommt es darauf an, den Dividenden so zu zerlegen, dass auf bekannte Aufgaben zurückgegriffen werden kann, zum Beispiel auf Kernaufgaben.", bsp: [{ z: ["      54 : 6 = 9", "(60 − 6) : 6 = 9", "60 : 6 − 6 : 6 = 10 − 1 = 9"], rechts: true }] },
  aufgaben: [p("Zerlegen", "Zerlege die Zahlen so, dass du einfach rechnen kannst und löse die Aufgaben.", ["48 : 8 = {(40 + 8) : 8 = 5 + 1 = 6}", "81 : 9 = {(90 − 9) : 9 = 10 − 1 = 9}", "63 : 7 = {(70 − 7) : 7 = 10 − 1 = 9}", "45 : 5 = {(50 − 5) : 5 = 10 − 1 = 9}", "28 : 4 = {(20 + 8) : 4 = 5 + 2 = 7}", "72 : 9 = {(90 − 18) : 9 = 10 − 2 = 8}"], { sp: 1 })] });

blatt({ s: 74, ue: [57], titel: "Dividieren mit Rest", kl: "2", bereich: R, gruppe: GD, thema: "division",
  regel: { text: "Eine Menge lässt sich manchmal nicht genau aufteilen. Ein Rest bleibt übrig.", bsp: [{ t: ["23 Spielkarten sollen so verteilt werden, dass jeder der 3 Mitspieler genau gleich viele Karten hat.", "2 Spielkarten bleiben übrig."] }, { z: ["23 : 3 = 7 Rest (R) 2, denn 7 · 3 = 21"] }, { t: ["{c|Sprechweise:} 23 (geteilt) durch 3 gleich 7 Rest 2, denn 7 mal 3 plus 2 gleich 23."] }] },
  aufgaben: [p("Mit Rest", "Rechne aus und achte darauf, welcher Rest übrig bleibt.", [[43, 5], [33, 4], [29, 3], [82, 8], [64, 9], [13, 2], [51, 6], [52, 7]].map(([x, y]) => div(x, y)), { sp: 2 })] });

blatt({ s: 75, ue: [58], titel: "Dividieren mit 10er- und 100er-Zahlen", kl: "3", bereich: R, gruppe: GD, thema: "division",
  regel: { text: "Bei ganzen Zehner- oder Hunderterzahlen rechnest du beim Dividieren zuerst die „leichte“ Aufgabe.", bsp: [{ z: ["300 : 60     = ?", "300 : 10 : 6 = 5", "also 300 : 60 = 5, weil 30 : 6 = 5"] }] },
  aufgaben: [t("Geteilttabelle a", "Rechne zuerst die „leichte“ Aufgabe. Fülle die Tabellen aus.", [[":", "40", "10", "60"], ...[360, 240, 120].map(x => [String(x), ...[40, 10, 60].map(d => `[${x / d}]`)])], { kopfSp: true }),
    t("Geteilttabelle b", "", [[":", "30", "20", "60"], ...[180, 240, 300].map(x => [String(x), ...[30, 20, 60].map(d => `[${x / d}]`)])], { kopfSp: true })] });

blatt({ s: 76, ue: [59], titel: "Halbschriftlich dividieren ohne Rest", kl: "3", bereich: R, gruppe: GD, thema: "halbschriftlich",
  regel: { text: "Du kannst beim halbschriftlichen Dividieren in mehreren Schritten rechnen.", bsp: [{ z: ["575 : 5 = ?"] }, { p: "Die Zahl, die geteilt werden soll, zerlegst du zuerst. Dabei müssen die einzelnen Zahlen durch den Teiler teilbar sein. Hier hilft dir das Einmaleins weiter." },
    { z: ["575 = 500 + 50 + 25"] }, { p: "Danach teilst du jede Zahl durch 5:" }, { z: ["500 : 5 = 100", " 50 : 5 =  10", " 25 : 5 =   5"] }, { p: "Addiere alle Teilergebnisse und du erhältst das Endergebnis:" }, { z: ["100 + 10 + 5 = 115"] }] },
  aufgaben: [p("Halbschriftlich teilen", "Rechne halbschriftlich und mache die Probe.", [[285, 5], [756, 6], [765, 5], [378, 3], [388, 4], [882, 7], [1656, 8]].map(([x, d]) => geteilt(x, d)), { sp: 1 })] });

blatt({ s: 77, ue: [60, 61], titel: "Halbschriftlich dividieren mit Rest", kl: "3", bereich: R, gruppe: GD, thema: "halbschriftlich",
  regel: { text: "Zuerst zerlegst du die Zahl, die geteilt werden soll. Dabei müssen alle Zahlen bis auf eine durch den Teiler teilbar sein.", bsp: [{ z: ["467 : 4 = ?", "400 + 64 + 3 = 467"] }, { p: "Danach teilst du jede Zahl und notierst den Rest." }, { z: ["_467 : 4 = 116 Rest 3", "400 : 4 = 100", " 67 : 4 =  16 Rest 3"] }] },
  aufgaben: [p("Mit Rest und Probe", "Dividiere halbschriftlich und achte auf den Rest. Kontrolliere deine Ergebnisse mit der Probe.", [[779, 7], [697, 3], [566, 4], [513, 5], [996, 8], [629, 6]].map(([x, d]) => geteilt(x, d)), { sp: 1 }),
    p("Gleicher Rest", "Welche Aufgaben haben denselben Restbetrag? Löse die Aufgaben und ordne zu.", [[647, 2], [243, 7], [493, 4], [890, 7], [939, 6], [783, 5], [257, 6], [626, 7], [689, 9]].map(([x, y]) => div(x, y)), { sp: 3 }),
    t("Nach Rest ordnen", "", [["Rest", "Aufgaben"], ["[1]", "[647 : 2, 493 : 4, 890 : 7]"], ["[3]", "[939 : 6, 783 : 5, 626 : 7]"], ["[5]", "[243 : 7, 257 : 6, 689 : 9]"]], { breiten: "inhalt" })] });

blatt({ s: 78, ue: [62], titel: "Schriftlich dividieren ohne Rest", kl: "4", bereich: R, gruppe: GD, thema: "schriftliche-division",
  regel: { text: "Beim schriftlichen Dividieren gehst du schrittweise vor. Du beginnst mit der höchsten Stelle der Zahl, die geteilt werden soll. Ist die höchste Stelle der zu dividierenden Zahl kleiner als der Teiler, beginnst du mit den beiden ersten Stellen. Vor dem Ausrechnen ist es sinnvoll, eine Überschlagsrechnung zu machen. Außerdem kannst du mit der Probeaufgabe am Ende dein Ergebnis kontrollieren.",
    bsp: [[{ z: ["T H Z E", "9 8 7 2 : 8 = 1 2 3 4", "_8", "1 8", "_1 6", "  2 7", "_  2 4", "    3 2", "_    3 2", "      0"] }, { z: ["", "", "", "", "", "", "", "", "{c|Probeaufgabe:}", "1 234 · 8 = 9 872"] }]] },
  aufgaben: [s("Ohne Rest", "Dividiere schriftlich.", ":", [[9260, 4], [19350, 5], [52400, 8], [15660, 3], [29691, 3], [55278, 9], [303624, 6], [412227, 9]])] });

blatt({ s: 79, ue: [63], titel: "Schriftlich dividieren mit Rest", kl: "4", bereich: R, gruppe: GD, thema: "schriftliche-division",
  regel: { text: "Beim schriftlichen Dividieren gibt es Aufgaben, bei denen ein Rest bleibt. Überschlage zunächst das Ergebnis, bevor du mit der schriftlichen Divisionsaufgabe beginnst.",
    bsp: [[{ z: ["Z T T H Z E", "5 3 6 0 3 : 1 3 = 4 123 R 4", "_5 2", "  1 6", "_  1 3", "    3 0", "_    2 6", "      4 3", "_      3 9", "        4"] }, { z: ["", "", "", "", "", "", "{c|Probeaufgabe:}", "4 123 · 13 = 53 599", "53 599 + 4 = 53 603"] }]] },
  aufgaben: [s("Mit Rest", "Überschlage zuerst. Dividiere danach schriftlich und mache die Probe.", ":", [[1415, 6], [5689, 3], [6752, 5], [8453, 4], [9354, 7], [10859, 8], [13421, 9]], { plusZ: 4 })] });

const teilbar = (x, d, o = {}) => { const ja = x % d === 0, qs = [...String(x)].reduce((s0, c) => s0 + +c, 0);
  return `${z(x)}${o.qs ? `   Quersumme: {${qs}}` : ""}   teilbar? {${ja ? "ja" : "nein"}}   {${ja ? `${z(x)} : ${d} = ${z(x / d)}` : "—"}}`; };
blatt({ s: 80, ue: [64, 65, 66], titel: "Teilbarkeitsregeln mit 2, 5 und 10", kl: "4", bereich: R, gruppe: GD, thema: "teilbarkeit",
  regel: { text: "", bsp: [{ fig: "tabelle", min: 10, kopf: true, zellen: [["Teiler", "Regel"], [": 10", "wenn eine 0 in der Endstelle ist"], [": 5", "wenn eine 5 oder 0 in der Endstelle ist"], [": 2", "wenn die Endstelle gerade ist"]] }] },
  aufgaben: [p("Durch 10 teilbar?", "Welche Zahlen sind durch 10 teilbar? Löse die Aufgaben.", [56875, 798870, 456990, 60004, 724761, 150000].map(x => teilbar(x, 10)), { sp: 1 }),
    p("Durch 5 teilbar?", "Welche Zahlen sind durch 5 teilbar? Wende die Teilbarkeitsregel an und löse die Aufgaben.", [654784, 456763, 256430, 427420, 335775, 743255].map(x => teilbar(x, 5)), { sp: 1 }),
    p("Durch 2 teilbar?", "Welche Zahlen sind durch 2 teilbar? Löse die Aufgaben und rechne schriftlich nach.", [24654, 213565, 55890].map(x => teilbar(x, 2)), { sp: 1 })] });

blatt({ s: 81, ue: [67, 68], titel: "Teilbarkeitsregeln mit 4 und 8", kl: "4", bereich: R, gruppe: GD, thema: "teilbarkeit",
  regel: { text: "", bsp: [{ fig: "tabelle", min: 10, kopf: true, zellen: [["Teiler", "Regel"], [": 4", "wenn die Zahl aus den letzten beiden Ziffern durch 4 teilbar ist."], [": 8", "wenn die letzten 3 Ziffern durch 8 teilbar sind"]] }] },
  aufgaben: [p("Durch 4 teilbar?", "Welche Zahlen sind durch 4 teilbar? Löse die Aufgaben und rechne schriftlich aus.", [9815, 14414, 22220, 40456, 234012, 356667, 567892, 893000].map(x => teilbar(x, 4)), { sp: 1 }),
    p("Durch 8 teilbar?", "Welche Zahlen sind durch 8 teilbar? Wende die Teilbarkeitsregel an und löse die Aufgaben schriftlich.", [7096, 12308, 34216, 56288, 254254, 367412, 432116, 561678].map(x => teilbar(x, 8)), { sp: 1 })] });

blatt({ s: 82, ue: [69, 70, 71], titel: "Teilbarkeitsregeln mit 3, 6 und 9", kl: "4", bereich: R, gruppe: GD, thema: "teilbarkeit",
  regel: { text: "", bsp: [{ fig: "tabelle", min: 10, kopf: true, zellen: [["Teiler", "Regel"], [": 3", "wenn die Quersumme durch 3 teilbar ist"], [": 6", "wenn die Zahl gerade und die Quersumme durch 3 teilbar ist"], [": 9", "wenn die Quersumme durch 9 teilbar ist"]] }] },
  aufgaben: [p("Durch 3 teilbar?", "Welche Zahlen sind durch 3 teilbar? Löse die Aufgaben mithilfe der Teilbarkeitsregel und rechne danach schriftlich.", [6534, 14908, 34176, 52863, 85201, 144936, 265806, 995990].map(x => teilbar(x, 3, { qs: true })), { sp: 1 }),
    p("Durch 6 teilbar?", "Welche der Zahlen sind durch 6 teilbar? Nutze die Teilbarkeitsregeln und kontrolliere dein Ergebnis.", [80812, 67230, 98456, 104706, 365136, 409666, 608108, 987564].map(x => teilbar(x, 6, { qs: true })), { sp: 1 }),
    p("Durch 9 teilbar?", "Welche der Zahlen sind durch 9 teilbar? Bilde die Quersumme und rechne anschließend schriftlich nach.", [8406, 25753, 36985, 31104, 374568, 438219, 625698, 863978].map(x => teilbar(x, 9, { qs: true })), { sp: 1 })] });

blatt({ s: 84, ue: [72], titel: "Teilbarkeitsregeln anwenden", kl: "4", bereich: R, gruppe: GD, thema: "teilbarkeit",
  regel: { text: "Teilbarkeitsregeln lassen sich nicht nur einzeln, sondern auch in Kombination anwenden." },
  aufgaben: [v("Aussagen verbinden", "Welche zwei Aussagen passen jeweils zusammen? Verbinde.", [["Die Quersumme ist durch 3 teilbar.", "Die Zahl ist durch 3 teilbar."], ["Die Zahl ist durch 10 teilbar.", "In der Einerstelle steht eine 0."], ["Die letzten 3 Ziffern der Zahl sind durch 8 teilbar.", "Die Zahl ist durch 8 teilbar."], ["Die Zahl ist durch 6 teilbar.", "Die Zahl ist gerade und die Quersumme ist durch 3 teilbar."], ["Die Quersumme ist durch 9 teilbar.", "Die Zahl ist durch 9 teilbar."], ["Die letzten beiden Ziffern der Zahl sind durch 4 teilbar.", "Die Zahl ist durch 4 teilbar."]])] });

const PRIM = [[2, "F"], [3, "U"], [4, "T"], [5, "S"], [8, "L"], [9, "L"], [12, "M"], [15, "A"], [19, "S"], [21, "D"], [31, "B"], [41, "A"], [53, "L"], [83, "L"]];
const istPrim = n => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every(d => n % d);
blatt({ s: 85, ue: [73, 74], titel: "Primzahlen", kl: "4", bereich: R, gruppe: GD, thema: "teilbarkeit",
  regel: { text: "Ungerade Zahlen, die nur durch sich selbst und durch 1 teilbar sind, heißen Primzahlen. Die Zahl 2 gehört auch zu den Primzahlen, weil sie nur durch sich selbst und durch 1 teilbar ist. Die 1 ist keine Primzahl, weil sie nur einen Teiler hat." },
  aufgaben: [p("Primzahlen mit Lösungswort", "Welche der folgenden Zahlen sind Primzahlen? Die Buchstaben hinter den Primzahlen ergeben von links nach rechts gelesen ein Lösungswort.", [...PRIM.map(([n, b]) => `${n} ${b}   Primzahl? {${istPrim(n) ? "ja" : "nein"}}`), "Lösungswort: {FUSSBALL}"], { sp: 2 }),
    a("Primzahlen bis 100", "Wie viele Primzahlen gibt es bis zur Zahl 100? Schreibe sie auf.", "Es gibt 25 Primzahlen: " + Array.from({ length: 100 }, (_, i) => i + 1).filter(istPrim).join(", ") + ".", 3)] });
})();
