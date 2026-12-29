// Kampagne „Fünf Pakete fehlen“: die zehn Fälle. Verrät die Auflösung. Pläne aus fest-orte.js, Titel und Texte kommen in fest.js dazu (fest-texte.js).
// Aufbau wie nacht-faelle.js, dazu ein verwischtes Wort und feste Angaben (krimi/README.md, Abschnitt Neue Rätselarten). rest: gefragt ist überall das Feld, das übrig bleibt. Prüfen: node krimi/tools/fest_test.js
// Figuren stehen hier kurz (asta), fertig heißen sie fest_asta.
const FEST_FAELLE = (() => {
const O = typeof FEST_ORTE != 'undefined' ? FEST_ORTE : require('./fest-orte.js'), LEUTE = /^(asta|bosse|corvin|dilara|ernst|fenja)$/;
const lang = (v) => typeof v == 'string' ? v.replace(LEUTE, 'fest_$1') : Array.isArray(v) ? v.map(lang) : v && typeof v == 'object' ? Object.fromEntries(Object.entries(v).map(([k, w]) => [lang(k), lang(w)])) : v;
const fall = (nr, d) => ({ id: 'fest' + nr, ding: 'fest_paket', spuren: [], rest: 1, ...lang(d), personen: Object.keys(d.hinweise).map(lang), ...O['fest' + nr] });
return [
  // 1 Fünf zu wenig
  fall(1, { stufe: 2, fein: 1, ding: 'fest_liste',
    jetzt: 1,
    hinweise: { asta: [['neben', 'regal']], bosse: [['in2', 'S', 'T']], corvin: [['in', 'H']], dilara: [['links', 'bosse'], ['auf', 'paketkarre']] },
    loesung: { asta: [1, 0], dilara: [3, 1], corvin: [2, 2], '?': [0, 3], bosse: [4, 4] } }),
  // 2 Die letzte Bahn
  fall(2, { stufe: 2, fein: 2, taeter: 'bosse',
    hinweise: { asta: [['auf', 'wartebank'], ['spalten', 'bosse', -2]], bosse: [['neben', 'teewagen']], corvin: [['in2', 'D', 'Z'], ['links', 'asta']], dilara: [['auf', 'zeitungsstapel']] },
    loesung: { bosse: [3, 0], '?': [4, 1], dilara: [2, 2], asta: [1, 3], corvin: [0, 4] } }),
  // 3 Dampf
  fall(3, { stufe: 2, fein: 3, taeter: 'corvin',
    ich: 1,
    kniff: 'Ein Wort ist nass geworden: Warmbecken oder Schwimmbecken? Nur ein Wort passt.', hilf: 'Probiere auf Dilaras Zettel beide Wörter aus.',
    wisch: { wer: 'dilara', nr: 0, wort: ['Warmbecken', 'Schwimmbecken'], hinweis: [['in', 'W'], ['in', 'S']], ende: 'becken', gilt: 1 },
    hinweise: { asta: [['neben', 'beckentreppe'], ['reihen', 'ernst', 2]], bosse: [['auf', 'badehochsitz']], corvin: [['neben', 'schreibtisch']], dilara: [['in', 'S'], ['rechts', 'asta']], ernst: [['reihen', 'corvin', 1]] },
    loesung: { '?': [4, 0], corvin: [3, 1], ernst: [0, 2], bosse: [2, 3], asta: [1, 4], dilara: [5, 5] } }),
  // 4 Luftloch
  fall(4, { stufe: 3, taeter: 'ernst', ding: 'fest_umschlag',
    ich: 1,
    hinweise: { asta: [['spalten', 'ernst', 4], ['allein']], bosse: [['rechts', 'ernst'], ['in2', 'B', 'P']], corvin: [['oben', 'dilara']], dilara: [['auf', 'drehstuhl']], ernst: [['unten', 'corvin'], ['neben', 'herd']] },
    loesung: { corvin: [4, 0], ernst: [1, 1], '?': [0, 2], dilara: [3, 3], asta: [5, 4], bosse: [2, 5] } }),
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
  // 8 Die Kiste. Wo sie stand, ist bekannt, gesucht ist, wer dort war
  fall(8, { stufe: 3, taeter: 'asta', ding: 'fest_kiste',
    regeln: [['?', ['in', 'T'], 'Die Kiste stand in der <b>Teeküche</b>.']],
    hinweise: { asta: [['reihen', 'fenja', 4], ['spalten', 'dilara', -4]], bosse: [['auf', 'kissen']], corvin: [['oben', 'bosse']], dilara: [['links', 'corvin']], ernst: [['neben', 'postsack']], fenja: [['mit', 'dilara']] },
    loesung: { fenja: [3, 0], ernst: [2, 1], dilara: [5, 2], '?': [0, 3], asta: [1, 4], corvin: [6, 5], bosse: [4, 6] } }),
  // 9 Leise! Das Fragezeichen ist Teretia, sie ist allein im Funkraum, und Fenja ist allein im Empfang
  fall(9, { stufe: 3, ding: 'fest_teretia',
    jetzt: 1,
    hinweise: { asta: [['oben', 'corvin']], bosse: [['unten', 'corvin']], corvin: [['mit', 'asta'], ['neben', 'stadtrad']], dilara: [['oben', 'ernst'], ['in', 'M']], ernst: [['ohne', 'asta']], fenja: [['reihen', 'bosse', -4], ['spalten', 'bosse', -3]] },
    loesung: { fenja: [1, 0], '?': [5, 1], asta: [2, 2], corvin: [3, 3], bosse: [4, 4], dilara: [6, 5], ernst: [0, 6] } }),
  // 10 Das sechste Paket
  fall(10, { stufe: 3,
    jetzt: 1,
    hinweise: { asta: [['neben', 'briefkiste'], ['mit', 'fenja']], bosse: [['auf', 'kissen']], corvin: [['in2', 'P', 'T']], dilara: [['neben', 'zaehlwerk']], ernst: [['neben', 'garderobe']], fenja: [['in2', 'F', 'T']] },
    loesung: { corvin: [2, 0], dilara: [6, 1], fenja: [1, 2], ernst: [3, 3], asta: [0, 4], '?': [5, 5], bosse: [4, 6] } })
];
})();
if (typeof module != 'undefined') module.exports = FEST_FAELLE;
