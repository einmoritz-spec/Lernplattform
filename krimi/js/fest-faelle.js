// Kampagne „Fünf Pakete fehlen“: die zehn Fälle. Verrät die Auflösung. Pläne aus fest-orte.js, Titel und Texte kommen in fest.js dazu (fest-texte.js).
// Aufbau wie nacht-faelle.js, dazu die neuen Rätselarten (Beschreibung: krimi/README.md, Abschnitt Neue Rätselarten). Prüfen: node krimi/tools/fest_test.js
// Figuren stehen hier kurz (asta), fertig heißen sie fest_asta.
const FEST_FAELLE = (() => {
const O = typeof FEST_ORTE != 'undefined' ? FEST_ORTE : require('./fest-orte.js'), LEUTE = /^(asta|bosse|corvin|dilara|ernst|fenja)$/;
const lang = (v) => typeof v == 'string' ? v.replace(LEUTE, 'fest_$1') : Array.isArray(v) ? v.map(lang) : v && typeof v == 'object' ? Object.fromEntries(Object.entries(v).map(([k, w]) => [lang(k), lang(w)])) : v;
const fall = (nr, d) => ({ id: 'fest' + nr, ding: 'fest_paket', spuren: [], ...lang(d), personen: Object.keys(d.hinweise).map(lang), ...O['fest' + nr] });
return [
  // 1 Fünf zu wenig
  fall(1, { stufe: 2, fein: 1, taeter: 'dilara', ding: 'fest_buch',
    rest: 'Setze alle Figuren. Übrig bleibt ein Feld, und dort liegt das Fahrtenbuch.',
    hinweise: { asta: [['neben', 'regal']], bosse: [['in2', 'S', 'T']], corvin: [['in', 'H']], dilara: [['links', 'bosse'], ['auf', 'paketkarre']] },
    loesung: { asta: [1, 0], dilara: [3, 1], corvin: [2, 2], '?': [0, 3], bosse: [4, 4] } }),
  // 2 Nachtschicht
  fall(2, { stufe: 2, fein: 2, taeter: 'bosse',
    hinweise: { asta: [['auf', 'wartebank'], ['spalten', 'bosse', -2]], bosse: [['neben', 'teewagen']], corvin: [['in2', 'D', 'Z'], ['links', 'asta']], dilara: [['auf', 'zeitungsstapel']] },
    loesung: { bosse: [3, 0], '?': [4, 1], dilara: [2, 2], asta: [1, 3], corvin: [0, 4] } }),
  // 3 Dampf
  fall(3, { stufe: 2, fein: 3, taeter: 'corvin',
    ich: 1,
    kniff: 'Ein Wort ist nass geworden: Warmbecken oder Schwimmbecken? Nur ein Wort passt.', hilf: 'Lies Dilaras Zettel einmal mit dem anderen Wort.',
    wisch: { wer: 'dilara', nr: 0, wort: ['Warmbecken', 'Schwimmbecken'], hinweis: [['in', 'W'], ['in', 'S']], ende: 'becken', gilt: 1 },
    hinweise: { asta: [['neben', 'beckentreppe'], ['reihen', 'ernst', 2]], bosse: [['auf', 'badehochsitz']], corvin: [['neben', 'schreibtisch']], dilara: [['in', 'S'], ['rechts', 'asta']], ernst: [['reihen', 'corvin', 1]] },
    loesung: { '?': [4, 0], corvin: [3, 1], ernst: [0, 2], bosse: [2, 3], asta: [1, 4], dilara: [5, 5] } }),
  // 4 Luftloch
  fall(4, { stufe: 3, taeter: 'ernst', ding: 'fest_umschlag',
    ich: 1,
    kniff: 'Einer von beiden hing kopfüber: Bosse oder Corvin. Bei ihm heißt „oben“ unten und „unten“ oben. Links und rechts bleiben gleich.', hilf: 'Stell einmal den anderen auf den Kopf.',
    kopfueber: { leute: ['bosse', 'corvin'], gilt: 1 }, beispiel: 'kopfueber',
    hinweise: { asta: [['auf', 'drehstuhl']], bosse: [['oben', 'corvin'], ['auf', 'postsack']], corvin: [['unten', 'dilara']], dilara: [['in', 'H']], ernst: [['links', 'corvin']] },
    loesung: { '?': [2, 0], ernst: [0, 1], bosse: [5, 2], asta: [3, 3], corvin: [1, 4], dilara: [4, 5] } }),
  // 5 Hundert Kuchen
  fall(5, { stufe: 2, fein: 3, taeter: 'dilara',
    hinweise: { asta: [['auf', 'taxi'], ['spalten', 'dilara', -2]], bosse: [['in2', 'B', 'N'], ['reihe', 2]], corvin: [['in', 'G']], dilara: [['auf', 'nusssack']], ernst: [['neben', 'kartonstapel']] },
    loesung: { dilara: [3, 0], '?': [4, 1], bosse: [0, 2], ernst: [5, 3], corvin: [2, 4], asta: [1, 5] } }),
  // 6 Feierabend am Strand
  fall(6, { stufe: 3, taeter: 'ernst', schilder: { B: 1, D: 0, K: 1, P: 1, S: 2, W: 1 },
    kniff: 'Die Zahl zeigt, wie viele Leute dort waren. Bei 0 war niemand da. Das Paket zählt nicht mit.', tafel: 1,
    hinweise: { asta: [['neben', 'rettungsturm']], bosse: [['in2', 'K', 'W']], corvin: [['in', 'S'], ['reihen', 'asta', -1]], dilara: [['spalten', 'bosse', 1]], ernst: [['neben', 'kuehlschrank']], fenja: [['links', 'corvin']] },
    loesung: { ernst: [5, 0], fenja: [0, 1], '?': [6, 2], dilara: [4, 3], corvin: [2, 4], asta: [1, 5], bosse: [3, 6] } }),
  // 7 Kurz vor Mitternacht
  fall(7, { stufe: 3, taeter: 'fenja',
    hinweise: { asta: [['mit', 'dilara']], bosse: [['neben', 'liege']], corvin: [['in2', 'K', 'M']], dilara: [['links', 'corvin'], ['neben', 'regenmesser']], ernst: [['auf', 'drehstuhl']], fenja: [['spalten', 'bosse', -1], ['nichtneben', 'sessel']] },
    loesung: { fenja: [1, 0], ernst: [5, 1], '?': [0, 2], bosse: [2, 3], corvin: [6, 4], dilara: [4, 5], asta: [3, 6] } }),
  // 8 Zurück an seinen Platz
  fall(8, { stufe: 3, taeter: 'fenja',
    jetzt: 1, rest: 'Setze das Paket zuerst: genau dorthin, wo es auf deinem alten Plan lag.',
    kniff: 'Das Paket muss genau dorthin, wo es auf deinem alten Plan lag. Setze es zuerst.', hilf: 'Wo lag das Paket, als ihr es gefunden habt? Schau in deinen alten Plan.',
    regeln: [['?', ['feld', '0,2'], 'Auf deinem alten Plan lag das Paket in <b>Reihe 3, Spalte 1</b>. Genau dorthin muss es wieder.']], daneben: { fall: 'fest7' },
    hinweise: { asta: [['rechts', 'bosse']], bosse: [['in', 'E']], corvin: [['ohne', 'fenja'], ['auf', 'stamm']], dilara: [['neben', 'stadtrad']], ernst: [['neben', 'fregattvogel']], fenja: [['links', 'asta']] },
    loesung: { bosse: [2, 0], fenja: [5, 1], '?': [0, 2], dilara: [3, 3], asta: [6, 4], ernst: [1, 5], corvin: [4, 6] } }),
  // 9 Mit der Mitternacht
  fall(9, { stufe: 3, taeter: 'asta',
    jetzt: 1, rest: 'Ein Feld bleibt leer, und das stimmt so.',
    kniff: 'Keiner fährt dorthin, wo er auf dem Bild sein Paket hatte.', hilf: 'Schau auf die Bilder: War dort schon jemand mit seinem Paket?',
    regeln: [['bosse', 'Y', 'New York'], ['corvin', 'R', 'Reykjavík'], ['dilara', 'K', 'Kolkata'], ['ernst', 'S', 'Sydney']].map(([w, r, ort]) => [w, ['nichtin', r], ((n) => `Auf dem Bild hatte ${n} das Paket in <b>${ort}</b>. Dorthin fährt ${n} also nicht.`)(w[0].toUpperCase() + w.slice(1))]),
    daneben: { bilder: [['bosse', 'Y'], ['corvin', 'R'], ['dilara', 'K'], ['ernst', 'S']] },
    // Reihen sind Ziele, Spalten sind Abfahrten. Zeichen auf gesperrten Feldern: s Sonne, f Fenster, w Wolke
    fahrplan: { nach: { Z: 'zu dir nach Hause', S: 'nach Sydney', K: 'nach Kolkata', G: 'zum großen Schlitten', R: 'nach Reykjavík', Y: 'nach New York', N: 'zur Nordstation' },
      zeiten: ['heute 12 Uhr', 'heute 14 Uhr', 'heute 17 Uhr', 'heute 20 Uhr', 'morgen 1 Uhr', 'morgen 6 Uhr', 'morgen 9 Uhr'],
      zeichen: ['..ffffs', 'f..ssss', 'sff..ss', 'w.....w', 'fsff..f', 'fsssf..', '.......'], ende: 'Alle fahren. Ein Feld bleibt leer, und das stimmt so.' },
    hinweise: { asta: [['in', 'Z']], bosse: [['in', 'G'], ['links', 'dilara']], corvin: [['in', 'Y'], ['spalte', 5]], dilara: [['in2', 'K', 'S']], ernst: [['in2', 'K', 'R']], fenja: [['in2', 'K', 'S'], ['links', 'ernst']] },
    loesung: { asta: [0, 0], dilara: [2, 1], fenja: [3, 2], bosse: [1, 3], ernst: [4, 4], corvin: [5, 5], '?': [6, 6] } }),
  // 10 Der letzte freie Platz
  fall(10, { stufe: 3, taeter: 'asta',
    jetzt: 1, rest: 'Alle verstecken sich. Nur ein Platz bleibt frei, der ist für den Weihnachtsmann.',
    hinweise: { asta: [['neben', 'briefkiste'], ['mit', 'fenja']], bosse: [['auf', 'kissen']], corvin: [['in2', 'P', 'T']], dilara: [['neben', 'zaehlwerk']], ernst: [['neben', 'garderobe']], fenja: [['in2', 'F', 'T']] },
    loesung: { corvin: [2, 0], dilara: [6, 1], fenja: [1, 2], ernst: [3, 3], asta: [0, 4], '?': [5, 5], bosse: [4, 6] } })
];
})();
if (typeof module != 'undefined') module.exports = FEST_FAELLE;
