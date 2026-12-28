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
  sachunterricht: "magnetismus voegel",
  //
  // ---------- Schulgarten ----------
  //
  schulgarten: "aussaat-keimung bienenfreundlich blumen-zierpflanzen boden-kompost ernte-verwertung faerbe-faser-oelpflanzen forschen-im-garten gaertnern-ohne-garten garten-sinne gartenarten gartengeraete gartenjahr-klima gemueseanbau kletterpflanzen kraeuter-wildpflanzen lebensraeume-biotope nuetzlinge obst-beeren saatgut-vermehrung schulgarten-gestalten",
  //
  // ---------- Werken ----------
  //
  werken: "bohren-nageln-leimen buchbinden energie-kraftwerk fahrzeugbau falten-falzen fasern-faeden filzen foerdertechnik grafisch-programmieren holz-baum-brett kleisterpapier-schoepfen knoten-flechten konstruktionen messen-anreissen motor-getriebe naehen-sticken oberflaechen papier-sorten planen-orientierungshilfen praesentieren-bewerten roboterspiel-algorithmen saegen-feilen-schleifen schneiden-kleben stromkreis-modell ton weben werkraum-sicherheit",
};
const da = new Set(Object.entries(DA).flatMap(([f, l]) => l.split(" ").filter(Boolean).map(id => f + "/" + id)));
window.Themenbild = { von: t => { const k = t && t.fach + "/" + t.id; return da.has(k) ? { src: `bilder/themen/${k}.svg`, q: `bilder/themen/${k}-q.svg` } : null; } };
})();
