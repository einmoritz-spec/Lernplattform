import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { bakterien } from '../generatoren.js';
import { balken, linien } from '../diagramm.js';
const M = {
  phage: linien({ titel: 'Freie Phagen nach gleichzeitiger Infektion aller Bakterien', modell: true, x: 'Zeit nach der Infektion in min', y: 'freie Phagen (Start = 1)', reihen: [['Kultur', [[0, 1], [10, 1], [20, 1], [25, 15], [30, 65], [35, 100], [40, 105], [50, 105]]]] }),
  res: balken({ titel: 'Resistenzübertragung: Spender und Empfänger in vier Ansätzen', modell: true, y: 'resistente Empfänger (relativ)', namen: ['gemischt', 'Filter', 'DNase', 'allein'], reihen: [['Zellzahl', [500, 0, 480, 0]]] }),
};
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
        { frage: 'Welches Enzym schreibt bei HIV die RNA in DNA um?', richtig: 'Reverse Transkriptase', falsch: ['Integrase', 'RNA-Polymerase', 'DNA-abhängige Polymerase'], erkl: 'Die Integrase baut die entstandene DNA erst danach ins Genom ein.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Proteinhülle eines Virus heißt {Kapsid}. In das Bakteriengenom eingebaute Phagen-DNA heißt {Prophage}. Kleine DNA-Ringe neben dem Bakterienchromosom nennt man {Plasmide}.', dazu: ['Ribosomen', 'Retroviren', 'Zellwand'] },
        { art: 'sortieren', frage: 'Lytischer oder lysogener Zyklus?', gruppen: { lytisch: ['Zelle platzt bald', 'sofort viele neue Phagen'], lysogen: ['Phagen-DNA wird eingebaut', 'Weitergabe bei jeder Zellteilung'] } },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne den lytischen Zyklus.', folge: ['Phage heftet sich an', 'DNA wird injiziert', 'Zelle bildet Phagen-DNA und Proteine', 'neue Phagen setzen sich zusammen', 'Zelle platzt'] },
        bakterien(2),
        { frage: 'Warum ist ein Impfstoff gegen HIV so schwer zu entwickeln?', richtig: 'Die Oberfläche des Virus verändert sich sehr schnell.', falsch: ['HIV hat keine Oberfläche.', 'HIV ist ein Bakterium.', 'Der Körper bildet keine Antikörper gegen Viren.'] },
        { frage: 'Abgetötete Bakterien mit Kapsel werden mit lebenden Bakterien ohne Kapsel gemischt. Es entstehen lebende Bakterien mit Kapsel, die diese vererben. Welcher Vorgang erklärt das?', richtig: 'Transformation', falsch: ['Konjugation', 'Transduktion', 'Modifikation'], erkl: 'Die lebenden Zellen nehmen freie DNA aus den toten Zellen auf.' },
        { art: 'zahl', frage: 'Ein Bakterium teilt sich unter guten Bedingungen alle 20 Minuten. Wie viele Zellen entstehen aus 50 Zellen in 2 Stunden?', wert: 3200, einheit: 'Zellen', tol: 0.001, weg: ['120 min : 20 min = 6 Teilungen', '50 · 2⁶ = 3200'] },
        { frage: 'Welche Wirkstoffe können die Vermehrung von HIV gezielt bremsen?', richtig: ['Hemmstoff der Reversen Transkriptase', 'Hemmstoff der Integrase'], falsch: ['Hemmstoff des Zellwandaufbaus von Bakterien', 'Hemmstoff der bakteriellen Ribosomen'], erkl: 'Gezielt wirken Stoffe gegen Enzyme des Virus. Zellwand und bakterielle Ribosomen gibt es beim Virus nicht.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Hershey und Chase markierten Phagen mit ³⁵S (Protein) oder ³²P (DNA). Nach der Infektion fand man nur ³²P in den Bakterien. Welche Frage klärte das, und wie?', muster: 'Offen war, ob DNA oder Protein das Erbmaterial ist. Schwefel kommt nur in Proteinen vor, Phosphor vor allem in DNA. Nur DNA gelangte in die Zelle, und neue Phagen entstanden. Also trägt DNA die Erbinformation.' },
        { art: 'offen', frage: 'Phagen werden als Mittel gegen resistente Bakterien erprobt. Nenne je zwei Vorteile und Schwierigkeiten.', muster: 'Vorteile: Sie wirken sehr gezielt und schonen nützliche Bakterien. Sie vermehren sich am Ort der Infektion. Schwierigkeiten: Man muss den Erreger genau kennen und passende Phagen finden. Bakterien können auch gegen Phagen resistent werden. Das Immunsystem kann sie abfangen, temperente Phagen können Gene übertragen.' },
        { frage: 'Eine Kultur lysogener Bakterien wird mit UV-Licht bestrahlt. Kurz darauf platzen viele Zellen und geben Phagen frei. Was ist geschehen?', richtig: 'Prophagen wechselten in den lytischen Zyklus.', falsch: ['Das UV-Licht erzeugte Phagen aus Bakterien-DNA.', 'Die Bakterien nahmen neue Phagen aus der Luft auf.', 'Die Bakterien wurden gegen ihre Phagen resistent.'], erkl: 'DNA-Schäden können bewirken, dass der Prophage herausgeschnitten und vermehrt wird.' },
        { frage: 'Warum lässt sich HIV mit den üblichen Medikamenten nicht vollständig aus dem Körper entfernen?', richtig: 'Die eingebaute Virus-DNA bleibt in ruhenden Zellen erhalten.', falsch: ['Die freie Virus-RNA im Blut ist für Stoffe unangreifbar.', 'Das Virus vermehrt sich im Blut auch ohne eine Wirtszelle.', 'Die Wirkstoffe werden von Helferzellen zu Viren umgebaut.'], erkl: 'Ruhende Zellen mit eingebauter Virus-DNA bilden kaum Virusbestandteile, die ein Wirkstoff treffen könnte.' },
        { art: 'offen', frage: 'HIV wird mit mehreren Wirkstoffen gleichzeitig behandelt. Erkläre den Vorteil gegenüber einem einzigen Wirkstoff.', muster: 'Die Reverse Transkriptase macht viele Fehler, dadurch entstehen ständig Varianten. Gegen einen einzelnen Wirkstoff ist leicht eine Variante unempfindlich und setzt sich durch. Gegen mehrere Wirkstoffe müsste dasselbe Virus gleichzeitig mehrere passende Mutationen tragen. Das ist viel unwahrscheinlicher, und die geringe Vermehrung bringt weniger neue Varianten.', punkte: ['hohe Mutationsrate', 'Selektion resistenter Varianten', 'mehrere Mutationen gleichzeitig unwahrscheinlich'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Nach wie vielen Minuten beginnt die Zahl der freien Phagen zu steigen?', wert: 20, einheit: 'min', tol: 0.1, weg: ['Bis Minute 20 bleibt die Kurve flach.'], bild: M.phage },
        { frage: 'Was geschieht vor allem zwischen Minute 20 und 35?', richtig: 'Wirtszellen platzen und setzen neue Phagen frei.', falsch: ['Freie Phagen teilen sich in der Nährlösung.', 'Phagen heften sich erstmals an ihre Wirtszellen.', 'Bakterien bauen die Phagen-DNA in ihr Genom ein.'], erkl: 'Die Zahl freier Phagen steigt stark an, weil die Zellen lysieren.', bild: M.phage },
        { frage: 'Gemischt: beide Stämme zusammen. Filter: durch einen Filter getrennt. DNase: gemischt mit DNA-abbauendem Enzym. Allein: nur Empfänger. Wo entstehen resistente Empfänger?', richtig: ['im gemischten Ansatz', 'im Ansatz mit DNase'], falsch: ['im Ansatz mit Filter', 'im Ansatz allein'], erkl: 'Nur bei diesen beiden Balken liegen die Werte deutlich über null.', bild: M.res },
      ],
      mittel: [
        { art: 'zahl', frage: 'Auf das Wievielfache ist die Zahl der freien Phagen bis Minute 40 gestiegen?', wert: 105, einheit: '-fach', tol: 0.0286, weg: ['Wert bei Minute 40 geteilt durch den Startwert 1'], bild: M.phage },
        { frage: 'Der Filter hält Bakterien zurück, lässt aber freie DNA und Phagen durch. Die DNase baut freie DNA ab. Welcher Übertragungsweg liegt vor?', richtig: 'Konjugation', falsch: ['Transformation', 'Transduktion', 'Lyse'], erkl: 'Nötig ist direkter Kontakt, und der Abbau freier DNA stört nicht.', bild: M.res },
        { art: 'zuordnen', frage: 'Welche Frage beantwortet welcher Ansatz? Ordne zu.', paare: [['Filter', 'Ist direkter Zellkontakt nötig?'], ['DNase', 'Wird freie DNA aufgenommen?'], ['allein', 'Werden Empfänger von selbst resistent?']], bild: M.res },
      ],
      schwer: [
        { frage: 'Öffnet man infizierte Bakterien schon bei Minute 10 künstlich, findet man keine infektiösen Phagen. Wie deutest du das?', richtig: 'Die neuen Phagen sind dann noch nicht zusammengebaut.', falsch: ['Die Phagen-DNA gelangte noch gar nicht in die Zellen.', 'Die Zellen haben alle Phagen bereits freigesetzt.', 'Die Phagen haben sich in Bakterien umgewandelt.'], erkl: 'Nach der Injektion liegen zunächst nur DNA und einzelne Bauteile vor.', bild: M.phage },
        { art: 'offen', frage: 'Erkläre den Verlauf der Kurve in drei Abschnitten: bis Minute 20, von 20 bis 40 und ab 40.', muster: 'Bis Minute 20 werden in den Zellen Phagen-DNA und Proteine gebildet und zusammengebaut, außen ändert sich nichts. Zwischen 20 und 40 Minuten platzen die Zellen und setzen die neuen Phagen frei. Ab Minute 40 sind alle infizierten Zellen geplatzt. Da alle Bakterien gleichzeitig infiziert wurden, fehlen Wirte für eine weitere Runde.', punkte: ['Bildung und Zusammenbau in der Zelle', 'Lyse', 'keine weiteren Wirtszellen'], bild: M.phage },
        { frage: 'Ein Schüler will auf den Ansatz „allein“ verzichten. Warum wäre das ein Fehler?', richtig: 'Resistenz durch eigene Mutation wäre dann nicht ausgeschlossen.', falsch: ['Die Wirkung des Filters auf die Phagen wäre dann nicht messbar.', 'Die Arbeit der DNase wäre dann nicht mehr überprüfbar.', 'Die Vermehrung des Spenders wäre dann nicht messbar.'], erkl: 'Die Kontrolle zeigt, dass die Empfänger ohne Spender nicht resistent werden.', bild: M.res },
      ] },
  ],
};
