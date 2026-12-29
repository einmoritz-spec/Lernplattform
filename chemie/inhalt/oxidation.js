import { thema, w, m, z, r, n, l, f, g, o, zuf } from '../js/bauen.js';
export default thema({
  id: 'oxidation', klasse: 7, bereich: 'reaktionen', titel: 'Chemische Reaktion und Oxidation', kurz: 'Neue Stoffe, Energie und Feuer',
  abschnitte: [
    { t: 'Merkmale einer chemischen Reaktion', x: 'Bei einer chemischen Reaktion entstehen **neue Stoffe** mit neuen Eigenschaften. Immer wird dabei auch **Energie** umgewandelt. Schmelzendes Eis ist keine chemische Reaktion, es bleibt Wasser. Brennendes Holz ist eine: Zurück bleiben Asche und Gase.' },
    { t: 'Oxidation', x: 'Reagiert ein Stoff mit Sauerstoff, nennt man das hier **Oxidation**. Das Produkt heißt **Oxid**. Magnesium verbrennt mit grellweißem Licht zu weißem Magnesiumoxid:\n\n{2 Mg + O2 -> 2 MgO}\n\nIn Klasse 10 lernst du eine weitere Bedeutung von Oxidation kennen.' },
    { t: 'Metalloxide und Nichtmetalloxide', x: 'Metalloxide wie {MgO}, {CuO} und {Fe2O3} sind bei 20 °C fest. Nichtmetalloxide wie {CO2} und {SO2} sind oft gasförmig. Zahlen im Namen geben die Anzahl der Atome an: mono 1, di 2, tri 3, tetra 4, penta 5.', tab: [['Formel', 'Name'], ['{CO}', 'Kohlenstoffmonooxid'], ['{CO2}', 'Kohlenstoffdioxid'], ['{SO3}', 'Schwefeltrioxid'], ['{Al2O3}', 'Aluminiumoxid'], ['{Fe2O3}', 'Eisen(III)-oxid']] },
    { t: 'Energie bei Reaktionen', x: 'Gibt eine Reaktion Wärme ab, ist sie **exotherm**. Nimmt sie Wärme auf, ist sie **endotherm**. Auch exotherme Reaktionen müssen oft erst gestartet werden. Dazu braucht es **Aktivierungsenergie**, zum Beispiel vom Streichholz.', modul: ['energie', { kat: false, groesse: 'Qp' }] },
    { t: 'Feuer löschen', x: 'Ein Feuer braucht Brennstoff, Sauerstoff und genug Wärme. Fehlt eines, erlischt es. Brennendes Fett nie mit Wasser löschen: Das Wasser verdampft schlagartig und reißt brennendes Fett mit. Deckel auf den Topf und Herd aus.' },
  ],
  merke: ['Chemische Reaktion: neue Stoffe und Umwandlung von Energie.', 'Bei der Oxidation reagiert ein Stoff mit Sauerstoff zu einem Oxid.', 'Exotherm: Wärme wird frei. Endotherm: Wärme wird aufgenommen.'],
  versuche: [{ t: 'Magnesium verbrennen', art: 'Schülerversuch', sicher: 'Schutzbrille. Nicht direkt in die Flamme sehen. Magnesiumbrand nie mit Wasser löschen, Sand bereitstellen.', mat: ['Magnesiumband, 3 cm', 'Tiegelzange', 'Gasbrenner', 'feuerfeste Unterlage'], d: ['Halte das Band mit der Tiegelzange in die Flamme.', 'Halte es nach dem Entzünden über die Unterlage.'], b: 'Das Band brennt mit grellweißem Licht. Es bleibt ein weißes, sprödes Pulver.', a: 'Magnesium und Sauerstoff reagieren exotherm zu Magnesiumoxid: {2 Mg + O2 -> 2 MgO}.' }],
  fehler: [['Beim Verbrennen verschwindet der Stoff.', 'Er wird umgewandelt. Die Produkte sind oft Gase und deshalb nicht zu sehen.'], ['Exotherme Reaktionen brauchen keine Energie zum Start.', 'Viele brauchen Aktivierungsenergie. Danach wird mehr frei, als hineingesteckt wurde.'], ['Lösen von Zucker in Tee ist eine chemische Reaktion.', 'Der Zucker bleibt Zucker. Dampft man das Wasser ab, ist er wieder da.']],
  aufgaben: [
    z(1, 'Chemische Reaktion oder nicht?', [['Holz verbrennt', 'chemische Reaktion'], ['Eis schmilzt', 'keine chemische Reaktion'], ['Eisen rostet', 'chemische Reaktion'], ['Salz löst sich in Wasser', 'keine chemische Reaktion']]),
    w(1, 'Wie heißt das Produkt, wenn Kupfer mit Sauerstoff reagiert?', 'Kupferoxid', ['Kupfersäure', 'Kupferhydroxid', 'Kupferdioxid']),
    z(1, 'Name und Formel', [['Kohlenstoffdioxid', '{CO2}'], ['Magnesiumoxid', '{MgO}'], ['Schwefeldioxid', '{SO2}'], ['Aluminiumoxid', '{Al2O3}']]),
    f(1, 'Schreibe die Formel von Schwefeltrioxid.', 'SO3', 'Ein Schwefelatom, drei Sauerstoffatome.'),
    m(2, 'Welche Vorgänge sind exotherm?', ['Verbrennen einer Kerze', 'Magnesium reagiert mit Sauerstoff'], ['Zerlegen von Wasser mit Strom', 'Backpulver zersetzt sich im Ofen'], 'Das Zerlegen von Wasser und die Zersetzung im Ofen brauchen dauernd Energie.'),
    g(2, 'Kupfer reagiert mit Sauerstoff zu Kupfer(II)-oxid. Gleiche aus.', '2 Cu + O2 -> 2 CuO'),
    f(2, 'Phosphor bildet ein Oxid, dessen Moleküle aus 4 Phosphoratomen und 10 Sauerstoffatomen bestehen. Schreibe die Formel.', 'P4O10', 'Es heißt Tetraphosphordecaoxid.'),
    w(2, 'Welche Löschmethode entzieht dem Feuer den Sauerstoff?', 'eine Löschdecke überwerfen', ['mit Wasser kühlen', 'brennbares Material wegräumen', 'einen Ventilator einschalten']),
    o(2, 'Eisenwolle auf einer Waage wird angezündet. Zeigt die Waage danach mehr oder weniger an?', 'Mehr. Eisen verbindet sich mit Sauerstoff aus der Luft zu festem Eisenoxid. Die Masse des Sauerstoffs kommt dazu.'),
    o(3, 'Mehlstaub kann explodieren, ein Sack Mehl brennt kaum. Erkläre.', 'Im Staub ist jedes Körnchen von Luft umgeben. Die Oberfläche ist riesig, der Sauerstoff kommt überall sofort hin und die Reaktion läuft sehr schnell ab. Im Sack erreicht der Sauerstoff nur die Oberfläche.'),
  ],
});
