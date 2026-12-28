/* Illustrationen der Themen: welche es gibt (Zeilen erzeugt von tools/themenbilder/bauen.py, Stilregeln: plan/THEMENBILDER.md).
   Themenbild.von(t) → { src, q } oder null: src randlos 16:9 für die Karte, q annähernd quadratisch für Handy und kleine Flächen.
   Fehlt eine Illustration, zeigt die App weiter t.bild. Material und Arbeitsblätter behalten immer t.bild. */
(() => {
const DA = {
  // ---------- Mathematik ----------
  // eigene Zeile je Fach mit Abstand, damit sich gleichzeitige Änderungen nicht in die Quere kommen
  mathe: "einmaleins zeit-uhr",
  //
  // ---------- Deutsch ----------
  //
  deutsch: "anlaute maerchen",
  //
  // ---------- Sachunterricht ----------
  //
  sachunterricht: "amphibien bach-fluss baeume berufe bionik bundesland-he bundesland-lsa bundesland-th demokratie deutschland energie erfindungen ernaehrung erste-hilfe experimentieren fahrrad feuer fische fotosynthese fruehblueher frueher-heute getreide-brot gewaesser gewaesser-erkunden haustiere hebel hilfe-institutionen insekten-bienen internet kinderrechte klassengemeinschaft kleintiere-im-wasser kochen koerper-sinne kompass konsum-werbung landwirtschaft lebensgeschichte lebensmittel-wertschaetzen licht-schatten luft magnetismus medien-nutzung meer-kueste mein-koerper milch muell nachhaltigkeit nahrungskette nutzpflanzen obst-gemuese ortsgeschichte pflanzen-wachstum plaene-karten pubertaet saeugetiere-am-wasser saison-region schall schulweg schwimmen-sinken skelett-bewegung sonnensystem stoffe strom teich-see tiere-winter trinken vielfalt voegel wald wasser wasserpflanzen wasservoegel wetter wiese zaehne zeit-kalender",
  //
  // ---------- Schulgarten ----------
  //
  schulgarten: "aussaat-keimung gemueseanbau",
  //
  // ---------- Werken ----------
  //
  werken: "saegen-feilen-schleifen weben",
};
const da = new Set(Object.entries(DA).flatMap(([f, l]) => l.split(" ").filter(Boolean).map(id => f + "/" + id)));
window.Themenbild = { von: t => { const k = t && t.fach + "/" + t.id; return da.has(k) ? { src: `bilder/themen/${k}.svg`, q: `bilder/themen/${k}-q.svg` } : null; } };
})();
