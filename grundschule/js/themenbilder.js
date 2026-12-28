/* Illustrationen der Themen: welche es gibt (Zeilen erzeugt von tools/themenbilder/bauen.py, Stilregeln: plan/THEMENBILDER.md).
   Themenbild.von(t) → { src, q } oder null: src randlos 16:9 für die Karte, q annähernd quadratisch für Handy und kleine Flächen.
   Fehlt eine Illustration, zeigt die App weiter t.bild. Material und Arbeitsblätter behalten immer t.bild. */
(() => {
const DA = {
  // ---------- Mathematik ----------
  // eigene Zeile je Fach mit Abstand, damit sich gleichzeitige Änderungen nicht in die Quere kommen
  mathe: "brueche-komma daten-diagramme division ebene-figuren einmaleins einspluseins geld geodreieck-zirkel gewichte halbschriftlich hohlmasse koerper koerpernetze kombinatorik laengen muster-folgen orientierung-raum programmieren rechengesetze rechnen-bis-100 roemische-zahlen sachaufgaben schriftliche-addition schriftliche-division schriftliche-multiplikation schriftliche-subtraktion symmetrie teilbarkeit umfang-flaeche vergroessern-parkette wuerfelgebaeude zahlen-bis-20 zahlenmauern zahlenraum-100 zahlenraum-1000 zahlenraum-million zahlzerlegung zeit-uhr zufall zuordnungen",
  //
  // ---------- Deutsch ----------
  //
  deutsch: "anlaute maerchen",
  //
  // ---------- Sachunterricht ----------
  //
  sachunterricht: "magnetismus voegel",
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
