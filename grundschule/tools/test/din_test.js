// node tools/test/din_test.js – prüft die Literaturangaben nach DIN 1505-2 (js/din.js)
global.APA = require("../../js/apa.js");
const D = require("../../js/din.js"), assert = require("assert");
const eq = (a, b) => assert.strictEqual(String(a).replace(/\u00a0/g, " "), b);
eq(D.buch({ titel: "Schulgärten anlegen, pflegen, nutzen", jahr: "2016", apa: { autoren: ["Lehnert, H.-J.", "Köhler, K.", "Benkowitz, D."], hrsg: true, verlag: "Ulmer" } }).text,
  "Lehnert, H.-J. ; Köhler, K. ; Benkowitz, D. (Hrsg.): Schulgärten anlegen, pflegen, nutzen. Stuttgart : Ulmer, 2016");
const gwb = D.buch({ titel: "Das Grundschulwörterbuch", jahr: "2012", apa: { autoren: ["Holzwarth-Raether, U.", "Neidthardt, A.", "Schneider-Zuschlag, B."], auflage: "6., überarbeitete Aufl.", verlag: "Dudenverlag" } });
eq(gwb.text, "Holzwarth-Raether, U. ; Neidthardt, A. ; Schneider-Zuschlag, B.: Das Grundschulwörterbuch. 6., überarbeitete Aufl. Berlin : Dudenverlag, 2012");
assert(gwb.html.startsWith('<span class="kap">Holzwarth-Raether</span>, U. ; <span class="kap">'));
assert(gwb.html.includes("<i>Das Grundschulwörterbuch</i>"));
eq(D.buch({ titel: "Zu gut für die Tonne! – Material für Lehrkräfte", jahr: "2025", apa: { org: "Bundesanstalt für Landwirtschaft und Ernährung", hrsg: true } }).text,
  "Bundesanstalt für Landwirtschaft und Ernährung (Hrsg.): Zu gut für die Tonne! : Material für Lehrkräfte. Bonn, 2025");
eq(D.buch({ titel: "Wald", apa: { org: "Bundesministerium X", ohneJahr: true, url: "https://x.de/a.pdf" } }).text, "Bundesministerium X: Wald. o. J. – URL https://x.de/a.pdf");
eq(D.buch({ titel: "x", jahr: "2011", apa: { autoren: ["Thiele, J."], verlag: "Schneider Verlag Hohengehren", in: { hrsg: ["Lange, G."], titel: "Kinder- und Jugendliteratur der Gegenwart. Ein Handbuch", seiten: "217-230" }, titel: "Das Bilderbuch" } }).text,
  "Thiele, J.: Das Bilderbuch. In: Lange, G. (Hrsg.): Kinder- und Jugendliteratur der Gegenwart. Ein Handbuch. Baltmannsweiler : Schneider Verlag Hohengehren, 2011, S. 217–230");
eq(D.artikel({ autor: "Johanna Fay / Barbara Lang", titel: "Lesen lernen", seite: 12, bis: 15 }, { reihenname: "Grundschule Deutsch", jahr: "2021", heftnr: "70/21" }).text,
  "Fay, J. ; Lang, B.: Lesen lernen. In: Grundschule Deutsch (2021), Nr. 70, S. 12–15");
eq(D.lehrplan({ apa_hrsg: "Thüringer Ministerium für Bildung, Wissenschaft und Kultur", apa_jahr: "2010", apa_titel: "Lehrplan für die Grundschule und für die Förderschule mit dem Bildungsgang Grundschule – Mathematik" }).text,
  "Thüringer Ministerium für Bildung, Wissenschaft und Kultur (Hrsg.): Lehrplan für die Grundschule und für die Förderschule mit dem Bildungsgang Grundschule : Mathematik. Erfurt, 2010");
eq(D.beleg(D.kurzBuch({ jahr: "1980", apa: { autoren: ["Klafki, W."] } }), "3"), "(Klafki 1980, S. 3)");
eq(D.beleg(D.kurzBuch({ jahr: "2016", apa: { autoren: ["A, A.", "B, B."] } })), "(A & B 2016)");
eq(D.beleg(D.kurzBuch({ jahr: "2016", apa: { autoren: ["A, A.", "B, B.", "C, C."] } })), "(A u. a. 2016)");
const v = D.verzeichnis([D.buch({ titel: "Zwei", jahr: "2010", apa: { autoren: ["Klafki, W."] } }), D.buch({ titel: "Eins", jahr: "2010", apa: { autoren: ["Klafki, W."] } })]);
eq(v[0].text, "Klafki, W.: Eins. 2010a"); eq(v[1].text, "Klafki, W.: Zwei. 2010b");
console.log("din_test: alles ok");
