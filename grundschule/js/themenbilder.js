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
  deutsch: "adjektive anlaute beschreiben bilderbuch brief comics digital-schreiben doppelkonsonant-dehnung erstleseliteratur erzaehlen erzaehlung-schreiben fabeln-sagen gedichte gespraechsregeln grossschreibung handlungs-produktionsorientiert handschrift kinderbuch kleine-wortarten kreatives-schreiben lesen-lernen lesestrategien literarisches-gespraech literarisches-lernen maerchen medien nomen pronomen realistische-kinderliteratur rechtschreibstrategien s-laute sachtexte satzarten satzgefuege satzglieder satzzeichen schreibprozess sprachvielfalt szenisches-spiel verben vorlesen vortragen woerterbuch wortfamilien zuhoeren",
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
