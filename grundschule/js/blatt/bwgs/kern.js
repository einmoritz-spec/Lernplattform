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
  for (const a of def.aufgaben) { a.d = { ...(a.d || {}), herkunft: def.herkunft || AB.BWGS_QUELLE }; }   // andere Bücher: herkunft und q am Blatt (z. B. ssf)
  AB.BWGS.push(def);
};
/* Bausteine eines Blatts zum Einfügen: [{ typ, d }] */
AB.bwgsBausteine = nr => ([...AB.BWGS, ...(AB.BWGS_TESTS || [])].find(x => String(x.nr) === String(nr))?.aufgaben || []).map(a => ({ typ: a.typ, d: a.d }));
})();

/* Tests („Überprüfe dein Wissen“): jeder Teil kommt mit der Marke „Test“ in die Sammlung seines Bereichs,
   der ganze Test zusätzlich unter Bewerten → Tests (AB.BWGS_TESTS). Aufgaben in Originalreihenfolge über „t“. */
AB.BWGS_TESTS = AB.BWGS_TESTS || [];
AB.bwgsTest = def => {
  const alle = [];
  def.teile.forEach((tl, i) => {
    const b = { nr: def.id + "-" + (i + 1), titel: def.titel + " · " + tl.bereich, klasse: def.klasse, bereich: tl.bereich, gruppe: "Überprüfe dein Wissen", thema: tl.thema || "", test: def.id, aufgaben: tl.aufgaben };
    AB.bwgsBlatt(b); tl.aufgaben.forEach(a => alle.push(a));
  });
  alle.sort((a, b) => (a.t || 0) - (b.t || 0));
  AB.BWGS_TESTS.push({ nr: def.id, titel: def.titel, klasse: def.klasse, bereich: "Tests", gruppe: "Deutsch", test: def.id, aufgaben: alle });
};
