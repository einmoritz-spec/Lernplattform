/* Duden „150 Rechenübungen“ – Kapitel 4 Größen und Messen (S. 99–132), siehe dre/kern.js */
(() => {
"use strict";
const { p, s, t, a, v, ta } = AB.DREH, blatt = AB.dreBlatt, G = "Größen und Messen";
const z = n => { const t0 = String(Math.abs(n)); return (n < 0 ? "−" : "") + (t0.length > 3 ? t0.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : t0); };
const euro = ct => z(Math.floor(ct / 100)) + "," + String(ct % 100).padStart(2, "0") + " €";
const ZEIT = (a0, b0, mitte, unter) => ({ fig: "zeit", a: a0, b: b0, mitte, unterA: unter ? "Zeitpunkt" : "", unterB: unter ? "Zeitpunkt" : "" });
const ZP = "Der **Zeitpunkt** gibt an, wann etwas beginnt oder wann etwas aufhört. Die **Zeitspanne** gibt an, wie lange etwas dauert.";
const tab = (name, anw, zellen, o = {}) => t(name, anw, zellen, { kopfSp: true, breiten: "inhalt", ...o });

/* ---------- 4.1 Geld ---------- */
blatt({ s: 99, ue: [1], titel: "Rechnen mit Geldbeträgen", kl: "2", bereich: G, gruppe: "Geld", thema: "geld",
  regel: { text: "Geldbeträge kann man nur miteinander **addieren, subtrahieren, multiplizieren** und **dividieren,** wenn sie in der gleichen Maßeinheit stehen. Wichtig ist, dass du beim Ergebnis die richtige Maßeinheit aufschreibst.",
    bsp: [[{ z: ["5 € + 3 € =  8 €", "4 · 3 € = 12 €"] }, { z: ["78 ct − 26 ct = 52 ct", "21 € : 7 = 3 €"] }]] },
  aufgaben: [p("Euro und Cent", "Rechne aus.", ["47 € + 51 € = {98 €}", "32 ct + 39 ct = {71 ct}", "8 € + 39 € = {47 €}", "77 ct − 52 ct = {25 ct}", "36 € − 19 € = {17 €}", "85 ct − 36 ct = {49 ct}", "3 € · 8 = {24 €}", "9 ct · 7 = {63 ct}", "6 · 4 € = {24 €}", "16 € : 2 = {8 €}", "72 ct : 8 = {9 ct}", "49 ct : 7 = {7 ct}"], { sp: 2 })] });

blatt({ s: 100, ue: [2], titel: "Geldbeträge umwandeln", kl: "3", bereich: G, gruppe: "Geld", thema: "geld",
  regel: { text: "Haben die Geldbeträge unterschiedliche Maßeinheiten, musst du sie zunächst in eine Einheit umwandeln. 1 Euro entspricht 100 Cent. Wenn du Euro in Cent umwandelst, multiplizierst du mit 100. Um einen Geldbetrag von Cent in Euro umzuwandeln, musst du den Betrag durch 100 dividieren.",
    bsp: [{ z: ["7,26 € = 7 € und 26 ct = 726 ct", "543 ct = 5 € und 43 ct = 5,43 €"] }] },
  aufgaben: [p("Euro in Cent, Cent in Euro", "Wandel die Beträge in Euro oder in Cent um.", ["8,23 € = {823 ct}", "7,52 € = {752 ct}", "3,23 € = {323 ct}", "1,12 € = {112 ct}", "5,89 € = {589 ct}", "345 ct = {3,45 €}", "634 ct = {6,34 €}", "112 ct = {1,12 €}", "32 ct = {0,32 €}", "941 ct = {9,41 €}"], { sp: 2 })] });

const ordnen = l => { const w = x => +x.replace(",", "."); return l.map(x => x + " €").join("     ") + `:   {${[...l].sort((x, y) => w(x) - w(y)).map(x => x + " €").join(" < ")}}`; };
blatt({ s: 101, ue: [3], titel: "Geldbeträge ordnen und vergleichen", kl: "3", bereich: G, gruppe: "Geld", thema: "geld",
  regel: { text: "Geldbeträge werden meistens mit Komma aufgeschrieben. Euro und Cent werden durch das Komma getrennt. Du kannst Geldbeträge auch miteinander vergleichen und nach ihrem Wert ordnen.", bsp: [{ z: ["7,25 € < 12,33 €"] }] },
  aufgaben: [p("Ordnen", "Ordne die einzelnen Geldbeträge ihrer Größe nach. Beginne mit dem kleinsten.", [["52,77", "158,33", "97,22"], ["321,22", "231,22", "123,22"], ["786,78", "887,24", "978,64"], ["753,22", "621,37", "128,73"], ["12,33", "1,23", "21,24"], ["1,24", "1,27", "1,22"], ["465,20", "464,20", "464,19"], ["763,02", "763,00", "764,03"]].map(ordnen), { sp: 1 })] });

blatt({ s: 102, ue: [4, 5], titel: "Rechnen mit Geldbeträgen", kl: "3", bereich: G, gruppe: "Geld", thema: "geld",
  regel: { text: "Beim schriftlichen Addieren und Subtrahieren schreibst du die Geldbeträge stellengerecht untereinander, sodass alle Kommas untereinanderstehen.",
    bsp: [[{ z: ["47,45 € + 2,15 € = ?", "", " 47,45 €", "_+ 2,15 €", " 49,60 €"] }, { z: ["147,23 € − 27,15 € = ?", "", " 147,23 €", "_− 27,15 €", " 120,08 €"] }]] },
  aufgaben: [s("Schriftlich addieren", "Überschlage zuerst und rechne danach schriftlich aus.", "+", [["2,48", "8,16"], ["10,37", "7,08"], ["0,28", "3,84"], ["7,95", "9,34"], ["324,21", "452,99"], ["753,23", "14,77"]], { e: "€", plusZ: 2 }),
    s("Schriftlich subtrahieren", "Überschlage zuerst und rechne dann schriftlich aus.", "−", [["140,80", "63,91"], ["269,07", "4,77"], ["99,99", "30,13"], ["569,21", "78,44"], ["34,99", "17,22"], ["645,78", "278,60"]], { e: "€", plusZ: 2 })] });

/* halbschriftlich mit Geld: Euro und Cent getrennt */
const malGeld = (f, ct, aufg, ue) => { const e = Math.floor(ct / 100), c0 = ct % 100;
  return [`${aufg}   Überschlag: {${ue}}`, `{${f} · ${e} € = ${z(f * e)} €}   {${f} · ${c0} ct = ${f * c0} ct}   {${z(f * e)} € + ${f * c0} ct = ${euro(f * ct)}}`]; };
const teileDiv = (x, d) => { const out = []; let r = x; for (const k of [100, 10, 1]) { const q = Math.floor(r / (d * k)) * d * k; if (q) { out.push(q); r -= q; } } return out; };
const divGeld = (aufg, ct, d) => { const q = ct / d; return `${aufg}:   ` + (ct >= 100 ? `{${z(ct)} ct : ${d}}   ` : "") + teileDiv(ct, d).map(x => `{${z(x)} ct : ${d} = ${z(x / d)} ct}`).join("   ") + `   = {${q >= 100 ? euro(q) : z(q) + " ct"}}`; };
blatt({ s: 103, ue: [6], titel: "Halbschriftlich multiplizieren mit Geldbeträgen", kl: "3", bereich: G, gruppe: "Geld", thema: "geld",
  regel: { text: "Eurobeträge und Centbeträge werden beim halbschriftlichen Multiplizieren getrennt in Teilschritten multipliziert.", bsp: [{ z: ["_7 · 4,10 €  = ?", "7 · 4 €      = 28 €", "_7 · 10 ct     = 70 ct", "28 € + 70 ct = 28,70 €"] }] },
  aufgaben: [p("In Teilschritten", "Überschlage zuerst. Multipliziere dann in Teilschritten.", [
    ...malGeld(9, 1740, "9 · 17,4 €", "9 · 20 € = 180 €"), ...malGeld(5, 7590, "75 € 90 ct · 5", "80 € · 5 = 400 €"), ...malGeld(10, 2386, "10 · 23,86 €", "10 · 20 € = 200 €"), ...malGeld(6, 1777, "6 · 17,77 €", "6 · 20 € = 120 €"),
    ...malGeld(8, 6945, "69 € 45 ct · 8", "70 € · 8 = 560 €"), ...malGeld(9, 255, "9 · 2,55 €", "9 · 3 € = 27 €"), ...malGeld(4, 1864, "18,64 € · 4", "20 € · 4 = 80 €"), ...malGeld(3, 3333, "33,33 € · 3", "30 € · 3 = 90 €")], { sp: 1 })] });

blatt({ s: 104, ue: [7], titel: "Halbschriftlich dividieren mit Geldbeträgen", kl: "3", bereich: G, gruppe: "Geld", thema: "geld",
  regel: { text: "Eurobeträge und Centbeträge werden beim halbschriftlichen Dividieren getrennt in Teilschritten dividiert. Es ist sinnvoll beim halbschriftlichen Dividieren, die Beträge in Cent umzuwandeln.",
    bsp: [{ z: ["4,38 € : 6 = ?", "_438 ct : 6 = 73 ct", "420 ct : 6 = 70 ct", " 18 ct : 6 =  3 ct"] }] },
  aufgaben: [p("In Cent teilen", "Dividiere halbschriftlich.", [divGeld("16,64 € : 8", 1664, 8), divGeld("518 ct : 7", 518, 7), divGeld("2,64 € : 3", 264, 3), divGeld("3,06 € : 9", 306, 9), divGeld("435 ct : 5", 435, 5), divGeld("22,95 € : 9", 2295, 9), divGeld("3,96 € : 6", 396, 6), divGeld("8 991 ct : 9", 8991, 9)], { sp: 1 })] });

blatt({ s: 105, ue: [8], titel: "Schriftlich multiplizieren mit Geldbeträgen", kl: "4", bereich: G, gruppe: "Geld", thema: "geld",
  regel: { text: "In Kommaschreibweise kannst du Geldbeträge schriftlich multiplizieren. Wichtig dabei ist, dass die Geldbeträge die gleiche Einheit haben. Wandle die Beträge um und mache eine Überschlagsrechnung.",
    bsp: [{ z: ["9,37 € · 29 = ?"] }, { k: "Überschlag:", z: ["9,37 € ≈ 10,00 €   29 ≈ 30   30 · 10 € = 300 €"] },
      [{ k: "Rechenweg 1:", z: ["9,37 € = 937 ct", "_  937 · 29", "     1874", "_      8433", "     27173 ct", "27 173 ct = 271,73 €"] }, { k: "Rechenweg 2:", z: ["", "_  9,37 · 29", "      1874", "_       8433", "     271,73 €", "Auf das Komma kommt es an!"] }]] },
  aufgaben: [s("Geld schriftlich mal", "Überschlage zuerst. Multipliziere danach schriftlich.", "·", [["41,75", 18], ["138,69", 62], ["89,74", 25], ["432,99", 55], ["77,12", 19], ["248,88", 45], ["12,88", 7], ["321,12", 47]], { e: "€", plusZ: 2 })] });

blatt({ s: 106, ue: [9], titel: "Schriftlich dividieren mit Geldbeträgen", kl: "4", bereich: G, gruppe: "Geld", thema: "geld",
  regel: { text: "In Kommaschreibweise kannst du Geldbeträge schriftlich dividieren. Hier solltest du zunächst die Überschlagsrechnung machen.",
    bsp: [{ z: ["48,10 € : 5 = ?"] }, { k: "Überschlag:", z: ["48,10 € ≈ 50 €   50 € : 5 = 10 €"] },
      [{ k: "Rechenweg 1:", z: ["48,10 € = 4 810 ct", "4810 : 5 = 962 ct", "_45", " 31", "_ 30", "  10", "_  10", "   0", "Probe: 962 ct · 5 = 4 810 ct", "4 810 ct = 48,10 €"] }, { k: "Rechenweg 2:", z: ["", "48,10 : 5 = 9,62 €", "_45", " 31", "_ 30", "  10", "_  10", "   0", "Probe: 9,62 € · 5 = 48,10 €", "Auf das Komma kommt es an."] }]] },
  aufgaben: [s("Geld schriftlich geteilt", "Dividiere schriftlich. Rechne den Überschlag und die Probe.", ":", [["182070", 5], ["523,76", 8], ["147,85", 5], ["116,56", 8], ["89,84", 8], ["35,85", 5], ["121,00", 4], ["39,72", 3], ["79,68", 6], ["77961", 3], ["227885", 7], ["130,64", 4], ["44,40", 5], ["337,96", 2], ["23,67", 3], ["520,16", 8]], { e: "€" })] });

/* ---------- 4.2 Längen ---------- */
blatt({ s: 108, ue: [10, 11], titel: "Längen messen", kl: "2", bereich: G, gruppe: "Längen", thema: "laengen",
  regel: { text: "Längen kannst du mit unterschiedlichen Messgeräten messen: mit einem Metermaß, mit einem Zollstock oder mit einem Lineal. Du musst das Messgerät immer bei 0 anlegen. Die Längenmaße unterscheiden sich je Messgerät und werden in Meter (m), Zentimeter (cm) oder Millimeter (mm) angegeben.",
    bsp: [{ z: [" 1 m = 100 cm", "1 cm =  10 mm"] }, { p: "Längenmaße kannst du so aufschreiben:" }, { z: ["4 cm,  5 m,  6 m 3 cm,  75 cm 9 mm,  17 cm 4 mm"] }] },
  aufgaben: [{ name: "Strecken zeichnen", typ: "aufgabe", d: { anw: "Zeichne die Strecken mit dem Lineal: a) 4 cm   b) 20 cm   c) 3 cm   d) 17 cm   e) 8 cm   f) 12 cm", loesung: "", z: 6, lin: "0" } },
    tab("Schätzen und messen", "Schätze zuerst, wie groß die Gegenstände sind. Miss nach und trage das Ergebnis in die Tabelle ein.", [["Gegenstand", "geschätzt", "gemessen"], ["Bleistift", "", ""], ["Spitzer", "", ""], ["", "", ""], ["", "", ""]], { kopf: true, kopfSp: false, breiten: "gleich" })] });

const vgl = (x, y, xs, ys, zeichen) => `${x} {${zeichen}} ${y}   {${xs} ${zeichen} ${ys}}`;
blatt({ s: 109, ue: [12], titel: "Längen vergleichen und ordnen", kl: "2", bereich: G, gruppe: "Längen", thema: "laengen",
  regel: { text: "Längen kannst du miteinander vergleichen und der Größe nach ordnen, wenn sie in der gleichen Maßeinheit stehen.",
    bsp: [{ z: ["7 m   4 m     4 m ist kürzer als 7 m.     4 m < 7 m"] }, { p: "Sind die Maßeinheiten unterschiedlich, musst du zuerst in gleiche Maßeinheiten umwandeln." }, { z: ["2 m   30 cm", "2 m = 200 cm   200 cm ist länger als 30 cm.   200 cm > 30 cm"] }] },
  aufgaben: [p("Umwandeln und vergleichen", "Wandle in gleiche Maßeinheiten um. Vergleiche und setze <, > oder = ein.", [vgl("2 m", "2 cm", "200 cm", "2 cm", ">"), vgl("100 cm", "1 m", "100 cm", "100 cm", "="), vgl("20 cm", "2 m", "20 cm", "200 cm", "<"), vgl("100 mm", "1 cm", "10 cm", "1 cm", ">"),
    vgl("10 mm", "1 cm", "1 cm", "1 cm", "="), vgl("2 cm", "20 mm", "20 mm", "20 mm", "="), vgl("2 m 8 cm", "29 cm", "208 cm", "29 cm", ">"), vgl("3 m 33 cm", "33 cm", "333 cm", "33 cm", ">"),
    vgl("4 m 25 cm", "5 m", "425 cm", "500 cm", "<"), vgl("5 cm 6 mm", "70 cm", "56 mm", "700 mm", "<"), vgl("6 m 66 cm", "88 cm", "666 cm", "88 cm", ">"), vgl("4 m 65 cm", "100 cm", "465 cm", "100 cm", ">")], { sp: 2, form: "kasten" })] });

blatt({ s: 110, ue: [13, 14], titel: "Mit Längenmaßen rechnen", kl: "2", bereich: G, gruppe: "Längen", thema: "laengen",
  regel: { text: "Du kannst Zahlen mit Längenmaßen **addieren, subtrahieren, multiplizieren** und **dividieren,** wenn sie in der gleichen Maßeinheit stehen. Stehen sie nicht in der gleichen Maßeinheit, müssen sie zunächst in die gleiche Einheit umgewandelt werden. Wichtig ist, dass du beim Ergebnis die richtige Maßeinheit aufschreibst.",
    bsp: [[{ z: ["17 m + 22 m = 39 m", "3 · 4 m = 12 m"] }, { z: ["14 m − 6 m = 8 m", "32 cm : 8 = 4 cm"] }]] },
  aufgaben: [p("Längen rechnen", "Rechne aus.", ["9 cm + 65 cm = {74 cm}", "16 cm + 72 cm = {88 cm}", "13 m + 37 m = {50 m}", "17 m + 53 m = {70 m}", "87 m − 35 m = {52 m}", "92 m − 16 m = {76 m}", "63 cm − 52 cm = {11 cm}", "54 cm − 28 cm = {26 cm}"], { sp: 2 }),
    p("Fehlende Zahlen", "Ergänze die fehlenden Zahlen.", ["27 cm + {38 cm} = 65 cm", "{12 m} + 87 m = 99 m", "51 cm − {17 cm} = 34 cm", "{71 m} − 46 m = 25 m"], { sp: 2 })] });

blatt({ s: 111, ue: [15, 16], titel: "Maßeinheiten anwenden", kl: "3", bereich: G, gruppe: "Längen", thema: "laengen",
  regel: { text: "Längeneinheiten werden die unterschiedlichen Maßeinheiten bei Längen genannt. Kilometer (km), Meter (m), Zentimeter (cm) und Millimeter (mm) sind die gebräuchlichsten Längeneinheiten.", bsp: [[{ z: ["1 km = 1 000 m", "1 dm = 10 cm"] }, { z: ["1 m = 100 cm", "1 cm = 10 mm"] }]] },
  aufgaben: [t("Einheiten-Tabelle", "Ergänze die fehlenden Angaben in der Tabelle.", [["m", "dm", "cm", "mm"], ["3", "30", "300", "3 000"], ["[6]", "60", "[600]", "[6 000]"], ["[10]", "[100]", "1 000", "[10 000]"]]),
    t("Längen eintragen", "Übertrage die Längen in die Tabelle.", [["", "m", "dm", "cm"], ["5 m 67 cm", "[5]", "[6]", "[7]"], ["4 m 89 cm", "[4]", "[8]", "[9]"]], { kopfSp: true })] });

blatt({ s: 112, ue: [17, 18], titel: "Schriftlich multiplizieren mit Längenangaben", kl: "4", bereich: G, gruppe: "Längen", thema: "laengen",
  regel: { text: "In Kommaschreibweise kannst du Längenangaben schriftlich multiplizieren. Beachte dabei, dass alle Zahlen die gleiche Maßeinheit haben. Mache zunächst die Überschlagsrechnung. Achte auf das Komma!",
    bsp: [{ z: ["1 km = 1 000 m", " 1 m =   100 cm", "1 cm =    10 mm"] }, [{ z: ["84,15 m · 11 = ?", "_84,15 · 11", "     8415", "_      8415", "    925,65 m"] }, { k: "Überschlag:", z: ["84,15 m ≈ 80 m", "80 m · 11 = 880 m"] }]] },
  aufgaben: [s("Längen schriftlich mal", "Überschlage zuerst. Multipliziere danach schriftlich.", "·", [{ z: ["52,16", 8], e: "cm" }, { z: ["23,09", 13], e: "m" }, { z: ["36,10", 17], e: "cm" }, { z: ["43,064", 11], e: "km" }, { z: ["74,35", 16], e: "m" }, { z: ["61,002", 19], e: "km" }], { plusZ: 2 }),
    p("Erst in cm", "Schreibe in cm. Rechne dann aus.", ["7 m 25 cm · 9 = {725 cm · 9 = 6 525 cm}", "19 m 34 cm · 8 = {1 934 cm · 8 = 15 472 cm}", "15,67 m · 7 = {1 567 cm · 7 = 10 969 cm}", "16,89 m · 6 = {1 689 cm · 6 = 10 134 cm}"], { sp: 1 }),
    { name: "Rechenkästchen", typ: "linien", d: { z: 8, lin: "k5", modus: "leer" } }] });

blatt({ s: 113, ue: [19], titel: "Schriftlich dividieren mit Längenangaben", kl: "4", bereich: G, gruppe: "Längen", thema: "laengen",
  regel: { text: "Du kannst Längenangaben in Kommaschreibweise schriftlich dividieren. Achte darauf, dass du die gleichen Maßeinheiten bei den Längen hast und mache die Überschlagsrechnung.",
    bsp: [[{ z: ["22,78 m : 17 = ?"] }, { k: "Überschlag:", z: ["22,78 m ≈ 20 m   17 ≈ 20", "20 m : 20 = 1 m"] }], { p: "Achte auf das Komma!" },
      [{ k: "Rechenweg 1:", z: ["22,78 m = 2 278 cm", "2278 : 17 = 134 cm", "_17", " 57", "_ 51", "  68", "_  68", "   0", "134 cm = 1,34 m"] }, { k: "Rechenweg 2:", z: ["", "22,78 : 17 = 1,34 m", "_17", " 57", "_ 51", "  68", "_  68", "   0"] }]] },
  aufgaben: [s("Längen schriftlich geteilt", "Überschlage zunächst. Dividiere danach schriftlich und mache die Probe.", ":", [{ z: ["92,16", 6], e: "m" }, { z: ["51,646", 14], e: "cm" }, { z: ["2995,29", 23], e: "m" }, { z: ["6795,35", 19], e: "m" }, { z: ["5468,40", 35], e: "m" }, { z: ["6097,76", 46], e: "m" }])] });

blatt({ s: 114, ue: [20], titel: "Bruchteile von Längen anwenden", kl: "4", bereich: G, gruppe: "Längen", thema: "brueche-komma",
  regel: { text: "Längen können auch in Bruchteile zerlegt werden. Das wird so dargestellt:",
    bsp: [{ z: ["400 m : 5 =  80 m,   ⅕ von 400 m", "400 m : 2 = 200 m,   ½ von 400 m", "400 m : 4 = 100 m,   ¼ von 400 m"] },
      [{ fig: "bruch", ende: "1 m", teile: 4, einheit: "m", pfeile: [[1, 4], [1, 2], [3, 4]] }, { fig: "bruch", alle: ["0", "100 m", "200 m", "300 m", "400 m"], teile: 4, einheit: "(von 400 m)", pfeile: [[1, 4], [1, 2], [3, 4]] }]] },
  aufgaben: [p("Bruchteile", "Ergänze die fehlenden Längen.", ["¼ km = {250} m", "200 m = {⅕} km", "¼ m = {25} cm", "50 cm = {½} m", "¾ km = {750} m", "5 mm = {½} cm", "250 m = {¼} km", "½ km = {500} m"], { sp: 2, form: "kasten" })] });

/* ---------- 4.3 Zeit ---------- */
blatt({ s: 115, ue: [21], titel: "Stunden und Minuten", kl: "2", bereich: G, gruppe: "Zeit", thema: "zeit-uhr",
  regel: { text: "In einer Stunde wandert der Minutenzeiger einmal um das Ziffernblatt. Dann sind 60 Minuten vorbei.", bsp: [[{ t: ["Eine Stunde hat 60 Minuten.", "Eine Minute hat 60 Sekunden."] }, { z: ["1 h   = 60 min", "1 min = 60 s"] }]] },
  aufgaben: [v("Gleiche Sprechweise", "Immer zwei Uhrzeiten gehören zusammen. Welche sind das? Achte auf die Sprechweise.", [["10.15 Uhr", "22.15 Uhr"], ["23.30 Uhr", "11.30 Uhr"], ["3.45 Uhr", "15.45 Uhr"], ["2.15 Uhr", "14.15 Uhr"], ["8.45 Uhr", "20.45 Uhr"]])] });

blatt({ s: 116, ue: [22], titel: "Zeitpunkt und Zeitspanne", kl: "2", bereich: G, gruppe: "Zeit", thema: "zeit-uhr",
  regel: { text: ZP, bsp: [ZEIT("8.00 Uhr", "10.00 Uhr", "Zeitspanne + 2 Stunden", true)] },
  aufgaben: [p("Bis zur vollen Stunde", "Wie viele Minuten dauert es bis zur nächsten vollen Stunde?", ["9.30 Uhr + {30} min", "16.15 Uhr + {45} min", "18.32 Uhr + {28} min", "0.02 Uhr + {58} min", "13.11 Uhr + {49} min"], { sp: 2, form: "kasten" })] });

blatt({ s: 117, ue: [23, 24], titel: "Stunden und Minuten", kl: "3", bereich: G, gruppe: "Zeit", thema: "zeit-uhr",
  regel: { text: "In einer Stunde wandert der Minutenzeiger einmal um das Ziffernblatt. Dann sind 60 Minuten vorbei.", bsp: [[{ t: ["Eine Stunde hat 60 Minuten.", "Eine Minute hat 60 Sekunden."] }, { z: ["1 h   = 60 min", "1 min = 60 s"] }]] },
  aufgaben: [t("Sekunden umrechnen", "Ergänze die Zahlen in den Tabellen.", [["Sekunden", "Minuten und Sekunden"], ["120 s", "2 min 0 s"], ["[196 s]", "3 min 16 s"], ["184 s", "[3 min 4 s]"], ["[297 s]", "4 min 57 s"], ["306 s", "[5 min 6 s]"]], { br: "1/2" }),
    t("Minuten umrechnen", "", [["Minuten", "Stunden und Minuten"], ["140 min", "2 h 20 min"], ["[209 min]", "3 h 29 min"], ["256 min", "[4 h 16 min]"], ["[353 min]", "5 h 53 min"], ["412 min", "[6 h 52 min]"]], { br: "1/2" }),
    p("Uhrzeiten fortsetzen", "Finde die Regel und setze die Reihen fort.", ["0.31 Uhr, 0.41 Uhr, 0.51 Uhr, {1.01 Uhr}, {1.11 Uhr}, {1.21 Uhr}, {1.31 Uhr}   Regel: {+ 10 min}", "0.31 Uhr, 0.26 Uhr, 0.21 Uhr, {0.16 Uhr}, {0.11 Uhr}, {0.06 Uhr}, {0.01 Uhr}   Regel: {− 5 min}", "0.31 Uhr, 0.46 Uhr, 1.01 Uhr, {1.16 Uhr}, {1.31 Uhr}, {1.46 Uhr}, {2.01 Uhr}   Regel: {+ 15 min}"], { sp: 1 })] });

blatt({ s: 118, ue: [25], titel: "Zeitpunkt und Zeitspanne", kl: "3", bereich: G, gruppe: "Zeit", thema: "zeit-uhr",
  regel: { text: ZP, bsp: [ZEIT("8.00 Uhr", "10.00 Uhr", "Zeitspanne + 2 Stunden", true)] },
  aufgaben: [{ name: "Zeitspannen", typ: "lueckentext", d: { anw: "Löse die Aufgaben und schreibe die Antwort auf.", speicher: false, laenge: "passend",
    text: "a) Der Wandertag beginnt um 7.50 Uhr und dauert 5 h 30 min. Wann ist der Wandertag zu Ende?\n[Der Wandertag ist um 13.20 Uhr zu Ende.]\nb) Der Mond geht um 0.28 Uhr auf und um 10.11 Uhr unter. Die Mondscheindauer ist wie lange?\n[Der Mond scheint 9 Stunden und 43 Minuten.]\nc) Jutta trifft sich um 18.15 Uhr mit Ben. Der Weg dauert 25 Min. Wann verlässt Jutta das Haus?\n[Jutta verlässt um 17.50 Uhr das Haus.]" } }] });

blatt({ s: 119, ue: [26], titel: "Zeitpunkt und Zeitspanne", kl: "4", bereich: G, gruppe: "Zeit", thema: "zeit-uhr",
  regel: { text: ZP, bsp: [ZEIT("7.50 Uhr", "12.20 Uhr", "4 Stunden 30 Minuten", false)] },
  aufgaben: [{ name: "Ausflug und Fußball", typ: "lueckentext", d: { anw: "Löse die Aufgaben und schreibe die Antwort auf.", speicher: false, laenge: "passend",
    text: "a) Die Klasse 4a unternimmt einen Ausflug. Der Zug fuhr planmäßig um 8.03 Uhr in Freiburg ab und sollte um 9.52 Uhr in Karlsruhe ankommen. Leider hatte der Zug 25 min Verspätung. Wie lange war die Klasse unterwegs? Wann kam die Klasse 4a tatsächlich in Karlsruhe an?\n[Die Klasse 4a war 2 Stunden 14 Minuten unterwegs und kam um 10.17 Uhr in Karlsruhe an.]\nb) Beim Fußball dauert eine Halbzeit normalerweise 45 Minuten. Tims Mannschaft begann das Spiel um 15.40 Uhr. Der Schiedsrichter ließ in der ersten Halbzeit 4 Minuten nachspielen. Die Halbzeitpause dauerte 18 Minuten. Um 17.37 Uhr pfiff der Schiedsrichter ab. Wie lange ließ der Schiedsrichter in der 2. Hälfte nachspielen?\n[Der Schiedsrichter ließ 5 Minuten in der 2. Hälfte nachspielen.]" } }] });

blatt({ s: 120, ue: [27], titel: "Zeitspanne herausfinden", kl: "4", bereich: G, gruppe: "Zeit", thema: "zeit-uhr",
  regel: { text: "Die Zeitspanne berechnest du am leichtesten, wenn du zuerst die Minuten zwischen den beiden Zeitpunkten ergänzt. Anschließend zähle die fehlenden Stunden hinzu.",
    bsp: [ZEIT("8.46 Uhr", "15.17 Uhr", "", false), [{ t: ["Rechne zuerst bis 9.17 Uhr:", "Anschließend von 9.17 Uhr bis 15.17 Uhr:", "Insgesamt also 6 Stunden 31 Minuten."] }, { t: ["31 Minuten.", "6 Stunden."] }]] },
  aufgaben: [t("Sonnenscheindauer", "Rechne und ergänze die Tabelle.", [["Sonnenaufgang", "Sonnenscheindauer", "Sonnenuntergang"], ["6.22 Uhr", "[11 h 8 min]", "17.30 Uhr"], ["5.08 Uhr", "13 h 36 min", "[18.44 Uhr]"], ["[4.49 Uhr]", "14 h 16 min", "19.05 Uhr"], ["5.47 Uhr", "14 h 27 min", "[20.14 Uhr]"]])] });

blatt({ s: 121, ue: [28, 29], titel: "Rechnen mit Zeitangaben", kl: "4", bereich: G, gruppe: "Zeit", thema: "zeit-uhr",
  regel: { text: "Zeitspanne und Zeitdauer können in verschiedenen Einheiten gemessen werden.",
    bsp: [[{ z: ["1 Woche = 7 Tage", "1 Tag = 24 Stunden", "1 Stunde = 60 Minuten", "1 Minute = 60 Sekunden"] }, { z: ["1 Jahr = 365 Tage", "1 Jahr = 12 Monate"] }], { p: "Beim Rechnen mit Zeitangaben ist es wichtig, dass du größere Einheiten in kleinere umwandelst. Von Stunden in Minuten oder von Minuten in Sekunden." }] },
  aufgaben: [p("Umwandeln", "Wandle um und ergänze die fehlenden Angaben. Tage (T), Wochen (W), Monate (M), Jahre (J).", ["3 T 4 h = {76} h", "147 T = {21} W", "2 J 6 M = {30} M", "2 ¼ J = {27} M"], { sp: 2, form: "kasten" }),
    ta("dre-121", "150 Rechenübungen: Größen", "S. 121 Ferien", "Winterferien: 5 Tage, Osterferien: 1 Woche 4 Tage, Pfingstferien: 12 Tage, Sommerferien: den ganzen Monat August und 2 Wochen im September, Herbstferien: 10 Tage, Weihnachtsferien: 2 Wochen und 1 Tag.",
      "Die Ferien dauern insgesamt 14 Wochen.", ["T: August 31 Tage, 2 Wochen = 14 Tage", "5 + 11 + 12 + 45 + 10 + 15 = 98", "98 Tage : 7 = 14 Wochen"], { anw: "Wie viele Wochen und Tage dauern die Ferien insgesamt?" })] });

/* ---------- 4.4 Gewichte ---------- */
const STW = ["", "1 kg", "100 g", "10 g", "1 g"];
blatt({ s: 122, ue: [30], titel: "Gewichte ordnen und vergleichen", kl: "3", bereich: G, gruppe: "Gewichte", thema: "gewichte",
  regel: { text: "Es gibt bei Gewichten unterschiedliche Maßeinheiten. Die gebräuchlichsten Maßeinheiten sind: Tonne (t), Kilogramm (kg), Gramm (g). Stehen die Gewichtsangaben in der gleichen Maßeinheit, kannst du sie gut miteinander vergleichen.",
    bsp: [{ z: [" 1 t = 1 000 kg", "1 kg = 1 000 g"] }, { p: "Die Stellenwerttafel hilft dir dabei." }] },
  aufgaben: [tab("Stellenwerttafel Gewichte", "Fülle die Stellenwerttafel aus. Ordne anschließend die Gewichte nach ihrer Größe.", [STW, ...[["765 g", 765], ["5,358 kg", 5358], ["3 kg 830 g", 3830], ["3 kg 782 g", 3782], ["8 kg", 8000], ["9,231 kg", 9231]].map(([n, g]) => [n, ...String(g).padStart(4, "0").split("").map(x => `[${x}]`)])], { kopf: true, breiten: "gleich" }),
    p("Ordnen", "", ["{765 g < 3 kg 782 g < 3 kg 830 g < 5,358 kg < 8 kg < 9,231 kg}"], { sp: 1 })] });

blatt({ s: 123, ue: [31], titel: "Angleichen von Gewichtseinheiten", kl: "3", bereich: G, gruppe: "Gewichte", thema: "gewichte",
  regel: { text: "Bevor du mit Gewichten rechnest, musst du sie zunächst alle in die gleiche Maßeinheit umwandeln, damit du sie miteinander vergleichen kannst.", bsp: [{ z: ["7 kg 60 g = 7 060 g"] }] },
  aufgaben: [p("Gewichte vergleichen", "Wandle um und vergleiche die Gewichte. Setze <, > oder = ein.", [vgl("4 kg 500 g", "450 g", "4 500 g", "450 g", ">"), vgl("670 g", "67 kg", "670 g", "67 000 g", "<"), vgl("2,287 kg", "287 kg", "2,287 kg", "287 kg", "<"), vgl("460 g", "1 kg", "460 g", "1 000 g", "<"),
    vgl("3 kg 56 g", "356 kg", "3 056 g", "356 000 g", "<"), vgl("0,027 kg", "27 g", "27 g", "27 g", "="), vgl("1 kg 345 g", "1,345 kg", "1,345 kg", "1,345 kg", "=")], { sp: 1, form: "kasten" })] });

blatt({ s: 124, ue: [32, 33], titel: "Gewichte vergleichen", kl: "3", bereich: G, gruppe: "Gewichte", thema: "gewichte",
  regel: { text: "Möchtest du mehrere Gewichte miteinander vergleichen, kannst du sie in eine Tabelle eintragen. So lassen sich die Größen leichter miteinander vergleichen." },
  aufgaben: [tab("Gewichte-Tabelle", "Ergänze die Tabelle.", [STW, ["2 kg 789 g", "[2]", "[7]", "[8]", "[9]"], ["[3 kg 705 g]", "3", "7", "0", "5"], ["127 g", "[0]", "[1]", "[2]", "[7]"]], { kopf: true, breiten: "gleich" }),
    tab("Gewichte eintragen", "Vergleiche die Gewichte miteinander. Trage dazu die Gewichte in die Tabelle ein. Beginne mit dem größten.", [STW, ...[["a) 198 g", 198], ["188 g", 188], ["178 g", 178], ["b) 9 kg 248 g", 9248], ["8 kg 328 g", 8328], ["7 kg 320 g", 7320]].map(([n, g]) => [`[${n}]`, ...String(g).padStart(4, "0").split("").map(x => `[${x}]`)])], { kopf: true, breiten: "gleich" }),
    p("Reihenfolge", "", ["188 g   178 g   198 g:   {198 g > 188 g > 178 g}", "7 kg 320 g   9 kg 248 g   8 kg 328 g:   {9 kg 248 g > 8 kg 328 g > 7 kg 320 g}"], { sp: 1 })] });

const GEW = "Du kannst Gewichte **addieren, subtrahieren, multiplizieren, dividieren,** wenn sie in der gleichen Maßeinheit stehen.";
const GEW_BSP = [[{ z: ["5 kg 316 g + 1 343 g = ?", "5 kg 316 g + 1 kg 343 g = ?", "  5 kg 316 g", "_+ 1 kg 343 g", "  6 kg 659 g"] }, { z: ["1 t − 735 kg = ?", "1 000 kg − 735 kg", "  1 000 kg", "_−   735 kg", "    265 kg"] }]];
blatt({ s: 125, ue: [34], titel: "Rechnen mit Gewichten", kl: "3", bereich: G, gruppe: "Gewichte", thema: "gewichte",
  regel: { text: GEW, bsp: GEW_BSP },
  aufgaben: [s("Gewichte schriftlich", "Überschlage zuerst. Rechne danach schriftlich.", "+", [{ z: [3435, 734], e: "g" }, { z: [16653, 4298], e: "g" }, { z: [8216, 6557, 563], e: "g" }], { plusZ: 2 }),
    s("Gewichte schriftlich minus", "", "−", [{ z: [1000, 550], e: "kg" }, { z: [5632, 2752, 678], e: "kg" }], { plusZ: 2 }),
    p("In Gramm und Kilogramm", "", ["3 kg 435 g + 734 g = {4 kg 169 g}", "16 kg 653 g + 4 kg 298 g = {20 kg 951 g}", "8 kg 216 g + 6 kg 557 g + 563 g = {15 kg 336 g}", "1 t − 550 kg = {450 kg}", "5 t 632 kg − 2 t 752 kg − 678 kg = {2 t 202 kg}"], { sp: 1 })] });

blatt({ s: 126, ue: [35, 36], titel: "Rechnen mit Gewichten in Kommaschreibweise", kl: "3", bereich: G, gruppe: "Gewichte", thema: "gewichte",
  regel: { text: "Gewichtsangaben können auch in Kommaschreibweise angegeben werden. Kilogramm und Gramm oder Tonne und Kilogramm werden durch das Komma getrennt. Du rechnest genauso wie bei der Addition, Subtraktion, Multiplikation und Division.", bsp: [{ z: ["1 kg 786 g = 1,786 kg"] }] },
  aufgaben: [ta("dre-126", "150 Rechenübungen: Größen", "S. 126 Geburtstagspaket", "Tina möchte ihrer Freundin ein Geburtstagspaket schicken. Tina möchte ihr eine selbst gebastelte Kette (396 g), eine neue CD (205 g) und einen Bildband schicken (826 g). Der Karton wiegt leer 176 g. Den restlichen Platz will Tina mit Bonbons zu je 15 g füllen. Wie viele Bonbons kann Tina mitschicken, wenn das Paket nicht mehr als 2,0 kg wiegen soll?",
      "Tina kann 26 Bonbons mitschicken.", ["396 g + 205 g + 826 g + 176 g = 1 603 g", "2 000 g − 1 603 g = 397 g", "397 : 15 = 26 R 7"], { anw: "Löse die Aufgabe und schreibe die Antwort auf." }),
    p("Kommazahlen", "Schreibe als Kommazahl.", ["5 kg 369 g = {5,369 kg}", "1 t 167 kg = {1,167 t}", "80 kg = {0,08 t}", "17 kg 63 g = {17,063 kg}"], { sp: 2 })] });

blatt({ s: 127, ue: [37], titel: "Rechnen mit Gewichten", kl: "4", bereich: G, gruppe: "Gewichte", thema: "gewichte",
  regel: { text: GEW, bsp: GEW_BSP },
  aufgaben: [s("Gewichte schriftlich mal", "Überschlage zuerst. Multipliziere und dividiere danach schriftlich.", "·", [{ z: ["24,762", 14], e: "t" }, { z: ["18,582", 17], e: "kg" }, { z: ["0,894", 13], e: "kg" }], { plusZ: 2 }),
    s("Gewichte schriftlich geteilt", "", ":", [{ z: ["64,032", 16], e: "kg" }, { z: ["18,912", 12], e: "kg" }, { z: ["41,224", 8], e: "t" }])] });

blatt({ s: 128, ue: [38], titel: "Rechnen mit großen Gewichtsangaben", kl: "4", bereich: G, gruppe: "Gewichte", thema: "gewichte",
  regel: { text: "Mit großen Gewichtsangaben kannst du genauso rechnen wie mit kleinen. Wandle zunächst die Gewichte in die gleiche Maßeinheit um. Eine Überschlagsrechnung hilft dir bei der Kontrolle deines Ergebnisses." },
  aufgaben: [ta("dre-128a", "150 Rechenübungen: Größen", "S. 128 Laster", "Ein Laster transportiert Erde ab. Er fährt 14-mal und lädt jedes Mal 775 kg. Berechne in Tonnen, wie viel Erde er abfährt.",
      "Der Laster transportiert 10,850 t Erde.", ["T: Überschlag: 14 · 800 kg = 11 200 kg", "14 · 775 kg = 10 850 kg", "T: 10 850 kg = 10,850 t"], { anw: "Löse die Aufgabe und schreibe die Antwort auf. Rechne zunächst die Überschlagsrechnung." }),
    ta("dre-128b", "150 Rechenübungen: Größen", "S. 128 Prospekte", "Matthias, Caroline und Nina bessern ihr Taschengeld auf und verteilen Prospekte. Sie holen die gebündelten Pakete im Baumarkt ab. In jedem Paket sind 70 Prospekte. Ein Paket wiegt 3,5 kg. Nina verteilt 130 Prospekte, Matthias 170 und Caroline 190. Wie schwer sind alle Prospekte zusammen?",
      "Die Prospekte wiegen zusammen 24,5 kg.", ["130 + 170 + 190 = 490", "490 : 70 = 7", "7 · 3,5 kg = 24,5 kg"])] });

blatt({ s: 129, ue: [39], titel: "Rechnen mit großen Gewichtsangaben", kl: "4", bereich: G, gruppe: "Gewichte", thema: "gewichte",
  aufgaben: [p("Gesamtgewicht", "Berechne das Gesamtgewicht.", ["7 t 526 kg + 6 t 883 kg + 678 kg = {15 t 87 kg}", "154 t 34 kg + 92 t 253 kg − 8 t 873 kg = {237 t 414 kg}", "335 t 230 kg − 77 t 892 kg − 783 kg = {256 t 555 kg}", "77,78 t − 827 g + 12 kg 735 g − 5 t 893 kg = {71 t 898 kg 908 g}"], { sp: 1 }),
    { name: "Rechenkästchen", typ: "linien", d: { z: 14, lin: "k5", modus: "leer" } }] });

/* ---------- 4.5 Rauminhalte ---------- */
blatt({ s: 130, ue: [40], titel: "Bruchteile von Rauminhalten", kl: "4", bereich: G, gruppe: "Rauminhalte", thema: "hohlmasse",
  regel: { text: "Milliliter (ml) und Liter (l) sind die Maßeinheiten von Flüssigkeiten. Bruchteile von einem Liter werden so dargestellt:",
    bsp: [[{ z: ["¾ l", "", "½ l", "¼ l", "⅛ l"] }, { z: ["du rechnest: 1 000 ml : 4 = 250 ml", "             250 ml · 3 = 750 ml", "1 000 ml : 2 = 500 ml", "1 000 ml : 4 = 250 ml", "1 000 ml : 8 = 125 ml"] }]] },
  aufgaben: [p("Liter und Milliliter vergleichen", "Vergleiche und setze <, > oder = ein.", ["½ l {>} 450 ml", "706 ml {<} ¾ l", "¼ l {=} 250 ml", "10 000 ml {=} 10 l", "⅛ l {>} 120 ml", "3 ¼ l {<} 3 500 ml", "¾ l {<} 850 ml", "1 ¾ l {>} 1 340 ml"], { sp: 2, form: "kasten" })] });

blatt({ s: 131, ue: [41, 42], titel: "Bruchteile von Rauminhalten", kl: "4", bereich: G, gruppe: "Rauminhalte", thema: "hohlmasse",
  aufgaben: [p("Kommaschreibweise", "Schreibe die Zahlen in Kommaschreibweise.", ["2 l 482 ml = {2,482 l}", "18 l 698 ml = {18,698 l}", "134 l 741 ml = {134,741 l}", "887 ml = {0,887 l}"], { sp: 2 }),
    tab("Umwandeln", "Wandle um und ergänze die Tabelle.", [["", "l", "ml", "Kommaschreibweise"], ["1 l 760 ml", "[1]", "[760]", "[1,760 l]"], ["225 ml", "[0]", "[225]", "[0,225 l]"], ["80 762 ml", "[80]", "[762]", "[80,762 l]"]], { kopf: true, breiten: "gleich" })] });

blatt({ s: 132, ue: [43, 44], titel: "Mit Rauminhalten rechnen", kl: "4", bereich: G, gruppe: "Rauminhalte", thema: "hohlmasse",
  regel: { text: "Rauminhalte können auch in Kommaschreibweise angegeben werden. Liter und Milliliter werden dabei durch das Komma getrennt. Jede Angabe in Kommaschreibweise kann in eine Angabe ohne Kommaschreibweise umgewandelt werden. Dabei wandelst du die Angabe in eine kleinere Angabe um. Du rechnest mit Rauminhalten genauso wie bei der Addition, Subtraktion, Multiplikation und Division. Pass auf die Maßeinheiten und die Kommas besonders auf. Das Ergebnis musst du wieder in die größere Einheit umwandeln.",
    bsp: [{ z: ["5 600 ml = 5 l 600 ml = 5,600 l oder 5,6 l"] }] },
  aufgaben: [p("Rauminhalte rechnen", "Rechne aus.", ["760 ml + 0,4 l + ½ l + 300 ml = {1 960 ml = 1,96 l}", "6 l − 3 ½ l − ⅛ l − 400 ml = {1 975 ml = 1,975 l}"], { sp: 1 }),
    ta("dre-132", "150 Rechenübungen: Größen", "S. 132 Sprudel für das Turnier", "Eine Lehrerin kauft Wasser für ein Turnier. Es nehmen 6 Mannschaften teil mit jeweils 13 Spielern. Jeder Spieler soll einen ¾ Liter Sprudel trinken können. Wie viel Sprudel muss sie besorgen? Wie viele Flaschen (1 l) muss sie kaufen, damit es für alle reicht?",
      "Die Lehrerin muss 58,5 l Sprudel besorgen. Sie muss 59 Flaschen kaufen, damit es für alle reicht.", ["6 · 13 = 78", "78 · 750 ml = 58 500 ml", "T: 58 500 ml = 58,5 l, also 59 Flaschen"], { anw: "Löse die Aufgabe und schreibe die Antwort auf." })] });
})();
