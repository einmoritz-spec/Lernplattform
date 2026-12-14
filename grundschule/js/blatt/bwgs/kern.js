/* Duden „Basiswissen Grundschule Deutsch“ (Zusatzmaterial): fertige Arbeitsblätter aus echten Bausteinen.
   Jedes Blatt = Liste von Aufgaben (normale Bausteindaten). Sie stehen in der Bausteinliste beim Fach Deutsch
   im passenden Bereich als Sammlung „Arbeitsblätter“ (js/blatt/sammlungen.js, Regeln: plan/ORDNUNG_BAUSTEINE.md).
   AB.bwgsBlatt({ nr, titel, klasse: "1/2"|"3"|"4", bereich (Name aus UNTER.deutsch), gruppe (Chip), thema (Portal-Thema),
                  test?: true, aufgaben: [{ name, typ, d }] }) */
(() => {
"use strict";
window.AB = window.AB || {};
AB.BWGS = AB.BWGS || [];
AB.BWGS_QUELLE = "Quelle: Duden – Basiswissen Grundschule Deutsch";
AB.bwgsBlatt = def => {
  def.aufgaben = def.aufgaben.filter(Boolean);
  for (const a of def.aufgaben) { a.d = { ...(a.d || {}), herkunft: AB.BWGS_QUELLE }; }
  AB.BWGS.push(def);
};
/* Bausteine eines Blatts zum Einfügen: [{ typ, d }] */
AB.bwgsBausteine = nr => (AB.BWGS.find(x => String(x.nr) === String(nr))?.aufgaben || []).map(a => ({ typ: a.typ, d: a.d }));
})();
