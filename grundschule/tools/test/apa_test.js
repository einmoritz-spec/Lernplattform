// node tools/test/apa_test.js – prüft die APA-Formatierung (js/apa.js)
const A = require("../../js/apa.js"), assert = require("assert");
const eq = (a, b) => assert.strictEqual(a, b);
eq(A.person("Hans-Bernhard Petermann"), "Petermann, H.-B.");
eq(A.person("Miriam M. Lüken"), "Lüken, M. M.");
eq(A.person("H. Frisch"), "Frisch, H.");
eq(A.person("Claudia Zingg Stamm"), "Zingg Stamm, C.");
eq(A.person("Dietmar von Reeken"), "Reeken, D. von");
eq(A.person("Ulrike van der Meer"), "van der Meer, U.");
eq(A.person("Lehnert, H.-J."), "Lehnert, H.-J.");
assert.deepStrictEqual(A.personen("Anna Bock I Arne Pöhls-Stöwesand"), ["Bock, A.", "Pöhls-Stöwesand, A."]);
assert.deepStrictEqual(A.personen("Anne Schuchert, und Nicole Nun-Siebert"), ["Schuchert, A.", "Nun-Siebert, N."]);
assert.deepStrictEqual(A.personen("Christian Mathis, Susanne Beck &Lukas Richli"), ["Mathis, C.", "Beck, S.", "Richli, L."]);
assert.deepStrictEqual(A.personen("Johanna Fay / Barbara Lang"), ["Fay, J.", "Lang, B."]);
assert.deepStrictEqual(A.personen("-"), []);
eq(A.liste(["A, A.", "B, B.", "C, C."]), "A, A., B, B. & C, C.");
eq(A.liste(["A, A.", "B, B."]), "A, A. & B, B.");

eq(A.buch({ titel: "Schulgärten anlegen, pflegen, nutzen", jahr: "2016", apa: { autoren: ["Lehnert, H.-J.", "Köhler, K.", "Benkowitz, D."], hrsg: true, verlag: "Ulmer" } }).text,
  "Lehnert, H.-J., Köhler, K. & Benkowitz, D. (Hrsg.). (2016). Schulgärten anlegen, pflegen, nutzen. Ulmer.");
const gwb = A.buch({ titel: "Das Grundschulwörterbuch", jahr: "2012", apa: { autoren: ["Holzwarth-Raether, U.", "Neidthardt, A.", "Schneider-Zuschlag, B."], auflage: "6., überarbeitete Aufl.", verlag: "Dudenverlag" } });
eq(gwb.text, "Holzwarth-Raether, U., Neidthardt, A. & Schneider-Zuschlag, B. (2012). Das Grundschulwörterbuch (6., überarbeitete Aufl.). Dudenverlag.");
eq(gwb.html, "Holzwarth-Raether, U., Neidthardt, A. &amp; Schneider-Zuschlag, B. (2012). <i>Das Grundschulwörterbuch</i> (6., überarbeitete Aufl.). Dudenverlag.");
eq(A.buch({ titel: "x", jahr: "2012", apa: { autoren: ["Clausen, M."], titel: "Mach mit! Eltern-Kind-Lerntraining – Grammatik 3./4. Klasse", mithrsg: "D. Raab", verlag: "Dudenverlag" } }).text,
  "Clausen, M. (2012). Mach mit! Eltern-Kind-Lerntraining: Grammatik 3./4. Klasse (D. Raab, Hrsg.). Dudenverlag.");
eq(A.buch({ titel: "Wald-Klammerkarten", jahr: "", apa: { org: "Bundesministerium für Ernährung und Landwirtschaft", url: "https://x.de/a.pdf" } }).text,
  "Bundesministerium für Ernährung und Landwirtschaft. (o. J.). Wald-Klammerkarten. https://x.de/a.pdf");
eq(A.buch({ titel: "Zu gut für die Tonne! – Material für Lehrkräfte, Klasse 3–6", jahr: "2025", apa: { org: "Bundesministerium für Landwirtschaft, Ernährung und Heimat" } }).text,
  "Bundesministerium für Landwirtschaft, Ernährung und Heimat. (2025). Zu gut für die Tonne! Material für Lehrkräfte, Klasse 3–6.");
eq(A.buch({ titel: "Clevere Durstlöscher – Unterrichtsmodul ab Klasse 1", jahr: "2024", apa: { autoren: ["Brüggemann, I."], verlag: "Bundesanstalt für Landwirtschaft und Ernährung" } }).text,
  "Brüggemann, I. (2024). Clevere Durstlöscher: Unterrichtsmodul ab Klasse 1. Bundesanstalt für Landwirtschaft und Ernährung.");

const gm = { reihe: "gm", reihenname: "Grundschule Mathematik", nr: "70", heftnr: "", jahr: "2021" };
eq(A.artikel({ titel: "Komplementäre Gebäude", ut: "Halbe Mauern ergänzen", autor: "Karin Anders", seite: 12, bis: 15 }, gm).text,
  "Anders, K. (2021). Komplementäre Gebäude: Halbe Mauern ergänzen. Grundschule Mathematik, (70), 12–15.");
eq(A.artikel({ titel: "Komplementäre Gebäude", autor: "Karin Anders", seite: 12, bis: 15 }, gm).html,
  "Anders, K. (2021). Komplementäre Gebäude. <i>Grundschule Mathematik</i>, <span class=\"apa-nw\">(70), 12–15.</span>");
eq(A.artikel({ titel: "Penrose und EinStein", autor: "-", seite: 37, bis: 37 }, gm).text,
  "Penrose und EinStein. (2021). Grundschule Mathematik, (70), 37.");
eq(A.artikel({ titel: "Hör mal wieder zu", autor: "Claudia Rathmann", seite: 32, bis: 33, druck: "31–33" }, { reihe: "gd", reihenname: "Grundschule Deutsch", nr: "80", jahr: "2023" }).text,
  "Rathmann, C. (2023). Hör mal wieder zu. Grundschule Deutsch, (80), 31–33.");
eq(A.artikel({ titel: "Sind Gummibären fair?", ut: "Darstellungen entwickeln", autor: "Alexandra Scherrmann", seite: 18, bis: 23 }, { reihe: "fm", reihenname: "Fördermagazin Grundschule", nr: "2021-4", heftnr: "4/21", jahr: "2021" }).text,
  "Scherrmann, A. (2021). Sind Gummibären fair? Darstellungen entwickeln. Fördermagazin Grundschule, (4), 18–23.");

eq(A.lehrplan({ apa_hrsg: "Kultusministerkonferenz", apa_jahr: "2022", apa_titel: "Bildungsstandards für das Fach Mathematik Primarbereich", apa_zusatz: "Beschluss der Kultusministerkonferenz vom 15.10.2004, i. d. F. vom 23.06.2022", apa_url: "https://kmk.org/x.pdf" }).text,
  "Kultusministerkonferenz. (2022). Bildungsstandards für das Fach Mathematik Primarbereich (Beschluss der Kultusministerkonferenz vom 15.10.2004, i. d. F. vom 23.06.2022). https://kmk.org/x.pdf");
eq(A.lehrplan({ apa_hrsg: "Gesellschaft für Didaktik des Sachunterrichts (Hrsg.)", apa_jahr: "2013", apa_titel: "Perspektivrahmen Sachunterricht", apa_zusatz: "vollständig überarbeitete und erweiterte Ausgabe", apa_verlag: "Klinkhardt" }).text,
  "Gesellschaft für Didaktik des Sachunterrichts (Hrsg.). (2013). Perspektivrahmen Sachunterricht (vollständig überarbeitete und erweiterte Ausgabe). Klinkhardt.");

const v = A.verzeichnis([A.buch({ titel: "B", jahr: "2025", apa: { org: "Amt" } }), A.buch({ titel: "A", jahr: "2025", apa: { org: "Amt" } }), A.buch({ titel: "A", jahr: "2025", apa: { org: "Amt" } }), A.buch({ titel: "Z", jahr: "2020", apa: { autoren: ["Ähre, B."] } })]);
assert.deepStrictEqual(v.map(e => e.text), ["Ähre, B. (2020). Z.", "Amt. (2025a). A.", "Amt. (2025b). B."]);
console.log("APA-Tests: alles grün");
eq(A.titel("Mission: Lebensmittel einkaufen – Projekttag für Schulkinder"), "Mission: Lebensmittel einkaufen – Projekttag für Schulkinder");
eq(A.titel("Die Ernährungspyramide – didaktisches Poster"), "Die Ernährungspyramide: Didaktisches Poster");
eq(A.titel("Zu gut für die Tonne! – Ausschneidebogen"), "Zu gut für die Tonne! Ausschneidebogen");
console.log("Titel-Tests: grün");
