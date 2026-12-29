import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { bakterien } from '../generatoren.js';
const B = begriffe([
  ['Plasmid', 'kleines, meist ringförmiges DNA-Molekül neben dem Bakterienchromosom'],
  ['Konjugation', 'Übertragung von DNA über eine Plasmabrücke'],
  ['Transduktion', 'Übertragung von DNA durch Phagen'],
  ['Kapsid', 'Proteinhülle eines Virus'],
  ['Bakteriophage', 'Virus, das Bakterien befällt'],
  ['Prophage', 'ins Bakteriengenom eingebaute Phagen-DNA'],
  ['Reverse Transkriptase', 'Enzym, das RNA in DNA umschreibt'],
  ['Lyse', 'Auflösung einer Zelle'],
]);
const A = aussagen([
  'Viren haben keinen eigenen Stoffwechsel.',
  'Plasmide können Resistenzgene tragen.',
  'Im lysogenen Zyklus wird die Phagen-DNA bei der Teilung mitkopiert.',
  'HIV befällt vor allem T-Helferzellen.',
  'Die Erbinformation mancher Viren besteht aus RNA.',
], [
  ['Antibiotika helfen gegen Grippe.', 'Sie greifen Strukturen von Bakterien an. Viren haben weder Zellwand noch Ribosomen.'],
  ['Bakterien werden resistent, weil sie sich an das Mittel gewöhnen.', 'Resistente Varianten entstehen zufällig oder durch Plasmide. Das Antibiotikum begünstigt sie.'],
  ['Beim lysogenen Zyklus platzt die Zelle sofort.', 'Die Phagen-DNA wird zunächst eingebaut und weitergegeben.'],
  ['Bei der Konjugation verschmelzen zwei Bakterien zu einem.', 'Eine Zelle überträgt nur DNA, meist ein Plasmid, beide bleiben erhalten.'],
]);
export default {
  einstieg: 'Auf der Erde gibt es mehr Phagen als alle Lebewesen zusammen. Dabei leben sie streng genommen gar nicht.',
  abschnitte: [
    { titel: 'Bakterien', teile: [
      bild('bakterium', 'Bau eines Bakteriums'),
      'Bakterien teilen sich ungeschlechtlich. Neues Erbgut erhalten sie über drei Wege:',
      { art: 'tabelle', kopf: ['Weg', 'Vorgang'], zeilen: [['**Transformation**', 'Aufnahme freier DNA'], ['**Konjugation**', 'Übertragung eines Plasmids über eine Plasmabrücke'], ['**Transduktion**', 'Übertragung durch Phagen']] },
      'So verbreiten sich Resistenzen gegen Antibiotika auch zwischen verschiedenen Arten.',
    ] },
    { titel: 'Viren', teile: [
      bild('phage'),
      'Viren bestehen aus Erbgut (DNA oder RNA) und Proteinhülle (**Kapsid**), manche haben eine Membranhülle. Sie haben keinen eigenen Stoffwechsel und brauchen eine Wirtszelle.',
      { art: 'tabelle', kopf: ['**Lytischer Zyklus**', '**Lysogener Zyklus**'], zeilen: [['Phage bindet, injiziert DNA', 'Phage bindet, injiziert DNA'], ['Zelle bildet Phagenteile', 'DNA wird als **Prophage** eingebaut'], ['Zusammenbau, Zelle platzt', 'bei jeder Teilung mit verdoppelt'], ['sofort viele neue Phagen', 'später Wechsel in den lytischen Zyklus möglich']] },
    ] },
    { titel: 'Retroviren', teile: [
      bild('hiv', 'Aufbau von HIV'),
      'HIV enthält RNA. Die **Reverse Transkriptase** schreibt sie in DNA um, eine Integrase baut sie ins Genom der T-Helferzelle ein. Das Enzym macht viele Fehler, deshalb verändert sich das Virus rasch.',
      { art: 'merke', text: 'Viren sind keine Lebewesen: Sie haben keinen eigenen Stoffwechsel und vermehren sich nur in Wirtszellen.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Antibiotika helfen gegen Grippe.', richtig: 'Sie greifen Strukturen von Bakterien an. Viren haben weder Zellwand noch Ribosomen.' },
      { art: 'irrtum', falsch: 'Bakterien werden resistent, weil sie sich an das Mittel gewöhnen.', richtig: 'Resistente Varianten entstehen zufällig oder durch Plasmide. Das Antibiotikum begünstigt sie.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Viren sind keine Lebewesen: Sie haben keinen eigenen Stoffwechsel und vermehren sich nur in Wirtszellen.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('bakterium', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('bakterium'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('bakterium', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Bakterium oder Virus?', gruppen: { Bakterium: ['eigener Stoffwechsel', 'Ribosomen', 'Teilung'], Virus: ['braucht eine Wirtszelle', 'Kapsid'] } },
        { art: 'zuordnen', frage: 'Wie gelangt die DNA in das Bakterium?', paare: [['frei aus der Umgebung', 'Transformation'], ['über eine Plasmabrücke', 'Konjugation'], ['durch Phagen', 'Transduktion']] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne den lytischen Zyklus.', folge: ['Phage heftet sich an', 'DNA wird injiziert', 'Zelle bildet Phagen-DNA und Proteine', 'neue Phagen setzen sich zusammen', 'Zelle platzt'] },
        bakterien(2),
        { frage: 'Warum ist ein Impfstoff gegen HIV so schwer zu entwickeln?', richtig: 'Die Oberfläche des Virus verändert sich sehr schnell.', falsch: ['HIV hat keine Oberfläche.', 'HIV ist ein Bakterium.', 'Der Körper bildet keine Antikörper gegen Viren.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Hershey und Chase markierten Phagen mit ³⁵S (Protein) oder ³²P (DNA). Nach der Infektion fand man nur ³²P in den Bakterien. Welche Frage klärte das, und wie?', muster: 'Offen war, ob DNA oder Protein das Erbmaterial ist. Schwefel kommt nur in Proteinen vor, Phosphor vor allem in DNA. Nur DNA gelangte in die Zelle, und neue Phagen entstanden. Also trägt DNA die Erbinformation.' },
        { art: 'offen', frage: 'Phagen werden als Mittel gegen resistente Bakterien erprobt. Nenne je zwei Vorteile und Schwierigkeiten.', muster: 'Vorteile: Sie wirken sehr gezielt und schonen nützliche Bakterien. Sie vermehren sich am Ort der Infektion. Schwierigkeiten: Man muss den Erreger genau kennen und passende Phagen finden. Bakterien können auch gegen Phagen resistent werden. Das Immunsystem kann sie abfangen, temperente Phagen können Gene übertragen.' },
        A.berichtige,
      ] },
  ],
};
