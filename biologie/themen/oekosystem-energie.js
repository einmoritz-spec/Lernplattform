import { aussagen, begriffe, bild } from '../helfer.js';
import { energie } from '../generatoren.js';
const B = begriffe([
  ['Trophiestufe', 'Ernährungsebene in einem Ökosystem'],
  ['Energieentwertung', 'Umwandlung nutzbarer Energie in nicht mehr nutzbare Wärme'],
  ['Nettoprimärproduktion', 'Biomasse, die nach Abzug der Atmung der Pflanzen bleibt'],
  ['Nitrifikation', 'Oxidation von Ammonium zu Nitrat durch Bakterien'],
  ['Denitrifikation', 'Umwandlung von Nitrat in Stickstoff ohne Sauerstoff'],
  ['Sukzession', 'zeitliche Abfolge von Lebensgemeinschaften an einem Ort'],
  ['Klimaxstadium', 'relativ stabiler Endzustand einer Sukzession'],
  ['Destruenten', 'Lebewesen, die organische Stoffe zu anorganischen abbauen'],
]);
const A = aussagen([
  'Destruenten schließen den Stoffkreislauf.',
  'Energie durchfließt ein Ökosystem nur in eine Richtung.',
  'Knöllchenbakterien binden Stickstoff aus der Luft.',
  'Nitrifizierende Bakterien brauchen Sauerstoff.',
  'Pionierarten verbreiten sich oft weit und wachsen schnell.',
], [
  ['Destruenten führen den Pflanzen die Energie zurück.', 'Sie liefern Mineralstoffe und Kohlenstoffdioxid. Die Energie wird als Wärme frei.'],
  ['Pflanzen nehmen ihren Stickstoff aus der Luft auf.', 'Sie können N₂ nicht nutzen. Sie nehmen Nitrat und Ammonium auf, manche leben mit Knöllchenbakterien.'],
  ['Denitrifikation macht den Boden fruchtbarer.', 'Dem Boden geht Nitrat verloren.'],
  ['Eine Nahrungskette kann beliebig lang sein.', 'Wegen der Energieverluste gibt es meist nur vier bis fünf Stufen.'],
]);
export default {
  einstieg: 'Stoffe laufen im Kreis. Energie nicht: Sie kommt als Licht und geht als Wärme.',
  abschnitte: [
    { titel: 'Energiefluss', teile: [
      { art: 'tabelle', kopf: ['Trophiestufe', 'Beispiel Wald'], zeilen: [['Produzenten', 'Buche, Kräuter'], ['Konsumenten 1. Ordnung', 'Raupe, Reh'], ['Konsumenten 2. Ordnung', 'Kohlmeise'], ['Konsumenten 3. Ordnung', 'Sperber'], ['Destruenten', 'Bakterien, Pilze']] },
      'Von Stufe zu Stufe gelangen nur etwa **10 Prozent** der Energie in neue Biomasse. Der Rest wird veratmet und als Wärme abgegeben (**Energieentwertung**), ausgeschieden oder gar nicht gefressen.',
      { art: 'modul', id: 'nahrungspyramide', titel: 'Energie in der Nahrungskette', text: 'Verändere den Anteil, der weitergegeben wird.' },
      '**Bruttoprimärproduktion** ist alles, was Pflanzen aufbauen. Zieht man ihre Atmung ab, bleibt die **Nettoprimärproduktion** für die anderen.',
      { art: 'merke', text: 'Stoffe werden wiederverwendet, Energie wird entwertet und muss ständig nachgeliefert werden.' },
    ] },
    { titel: 'Kohlenstoffkreislauf', teile: [
      'Fotosynthese bindet Kohlenstoffdioxid, Atmung und Zersetzung setzen es frei. Langzeitspeicher sind Meer, Kalkgestein, Moore, Kohle, Öl und Gas.',
    ] },
    { titel: 'Stickstoffkreislauf (erhöhtes Niveau)', teile: [
      { art: 'tabelle', kopf: ['Schritt', 'Wer', 'Vorgang'], zeilen: [['**Fixierung**', 'Knöllchenbakterien, Cyanobakterien', 'N₂ zu Ammonium'], ['**Ammonifikation**', 'Destruenten', 'Proteine zu Ammonium'], ['**Nitrifikation**', 'Nitrosomonas, dann Nitrobacter', 'Ammonium zu Nitrit zu Nitrat, braucht Sauerstoff'], ['**Assimilation**', 'Pflanzen', 'Nitrat und Ammonium zu Aminosäuren'], ['**Denitrifikation**', 'Bakterien ohne Sauerstoff', 'Nitrat zu N₂']] },
      bild('wurzelknoellchen', 'Wurzelknöllchen eines Schmetterlingsblütlers'),
    ] },
    { titel: 'Ökosysteme verändern sich', teile: [
      '**Sukzession** ist die zeitliche Abfolge von Lebensgemeinschaften an einem Ort: vom Pionierstadium über Folgestadien zum **Klimaxstadium**. Kleine Schwankungen gleicht ein Ökosystem durch **Selbstregulation** aus. Hohe Vielfalt macht es oft widerstandsfähiger.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Destruenten führen den Pflanzen die Energie zurück.', richtig: 'Sie liefern Mineralstoffe und Kohlenstoffdioxid. Die Energie wird als Wärme frei.' },
      { art: 'irrtum', falsch: 'Pflanzen nehmen ihren Stickstoff aus der Luft auf.', richtig: 'Sie können N₂ nicht nutzen. Sie nehmen Nitrat und Ammonium auf, manche leben mit Knöllchenbakterien.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Stoffe werden wiederverwendet, Energie wird entwertet und muss ständig nachgeliefert werden.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe', text: 'Fachwörter kennen und erklären.',
      leicht: [
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne die Nahrungskette.', folge: ['Eiche', 'Raupe', 'Kohlmeise', 'Sperber'] },
        { art: 'zuordnen', frage: 'Welcher Vorgang im Stickstoffkreislauf?', paare: [['N₂ zu Ammonium', 'Fixierung'], ['Ammonium zu Nitrat', 'Nitrifikation'], ['Nitrat zu N₂', 'Denitrifikation'], ['Protein zu Ammonium', 'Ammonifikation']] },
        { art: 'sortieren', frage: 'Stoff oder Energie?', gruppen: { Kreislauf: ['Kohlenstoff', 'Stickstoff'], Einbahnfluss: ['Lichtenergie der Sonne', 'Wärme'] } },
        A.eine,
      ],
      mittel: [
        energie(1),
        { frage: 'Staunasser Ackerboden verliert viel Nitrat. Warum?', richtig: 'Ohne Sauerstoff wandeln Bakterien Nitrat in Stickstoff um.', falsch: ['Pflanzen nehmen bei Nässe mehr auf.', 'Nitrat verdampft.', 'Regenwürmer fressen Nitrat.'] },
        { art: 'reihenfolge', frage: 'Ordne die Sukzession auf einer Brache.', folge: ['nackter Boden', 'einjährige Kräuter', 'Gräser und Stauden', 'Sträucher', 'Pionierbäume wie Birke', 'Buchenwald'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Hektar Getreide ernährt weit mehr Menschen direkt als über Rindfleisch. Begründe und nenne einen Fall, in dem Weidetiere sinnvoll sind.', muster: 'Beim Umweg über das Rind gehen rund 90 Prozent der Energie durch Atmung, Wärme und Ausscheidung verloren. Direkt gegessen steht die Energie der ersten Stufe zur Verfügung. Auf Grünland, das sich nicht als Acker eignet, wandeln Rinder für uns unverdauliches Gras in Nahrung um.' },
        { art: 'offen', frage: 'Landwirte bauen Klee vor Weizen an und düngen dann weniger. Erkläre mit dem Stickstoffkreislauf.', muster: 'Klee ist ein Schmetterlingsblütler. Knöllchenbakterien in seinen Wurzeln binden Luftstickstoff. Nach dem Unterpflügen setzen Destruenten Ammonium frei, Nitrifizierer bilden Nitrat. Das nutzt der Weizen. Mineraldünger, dessen Herstellung viel Energie kostet, wird gespart.' },
        A.berichtige,
      ] },
  ],
};
