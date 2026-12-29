import { aussagen, begriffe } from '../helfer.js';
import { risiko, stammbaum } from '../generatoren.js';
import * as S from '../schemata.js';
import { linien } from '../diagramm.js';
const M = {
  alter: linien({ titel: 'Alter der Mutter und Häufigkeit von Trisomie 21', modell: true, x: 'Alter der Mutter in Jahren', y: 'Fälle je 1000 Geburten', reihen: [['Häufigkeit', [[20, 0.7], [25, 0.8], [30, 1.1], [35, 2.9], [40, 10], [45, 33]]]] }),
  pku: linien({ titel: 'Phenylalanin im Blut von Säuglingen', modell: true, x: 'Alter in Wochen', y: 'Phenylalanin in mg je 100 ml', reihen: [['ohne PKU', [[0, 2], [1, 2], [2, 2], [4, 2], [8, 2]]], ['PKU ohne Diät', [[0, 2], [1, 14], [2, 20], [4, 24], [8, 25]]], ['PKU mit Diät', [[0, 2], [1, 14], [2, 6], [4, 4], [8, 4]]]] }),
};
const B = begriffe([
  ['Stammbaum', 'Darstellung der Verwandtschaft mit Merkmalsträgern über Generationen'],
  ['autosomal', 'auf einem der 44 Chromosomen außer X und Y'],
  ['Trisomie', 'Ein Chromosom liegt dreifach vor'],
  ['Non-Disjunction', 'fehlende Trennung von Chromosomen bei der Meiose'],
  ['Konduktor', 'gesunder Mensch, der ein rezessives Allel weitergeben kann'],
  ['humangenetische Beratung', 'Gespräch mit Fachleuten über erbliche Risiken'],
  ['Screening', 'Untersuchung vieler Menschen auf eine Krankheit'],
]);
const A = aussagen([
  'Gesunde Eltern mit krankem Kind weisen auf einen rezessiven Erbgang hin.',
  'Trisomie 21 lässt sich im Karyogramm erkennen.',
  'Bei dominanten Krankheiten ist meist mindestens ein Elternteil betroffen.',
  'PKU lässt sich durch eine Diät behandeln.',
  'Kreise stehen im Stammbaum für Frauen.',
], [
  ['Eine Erbkrankheit zeigt sich in jeder Generation.', 'Rezessive Krankheiten können viele Generationen verborgen bleiben.'],
  ['Trisomie 21 haben die Eltern vererbt, weil sie auch betroffen sind.', 'Meist entsteht sie durch einen zufälligen Fehler in der Meiose. Die Eltern haben fast immer normale Chromosomen.'],
  ['Haben zwei Überträger schon ein krankes Kind, sind die nächsten drei gesund.', 'Für jedes Kind beträgt das Risiko erneut 25 Prozent.'],
  ['Bei Chorea Huntington braucht man zwei veränderte Allele.', 'Die Krankheit ist dominant, ein verändertes Allel genügt.'],
]);
export default {
  einstieg: 'Mit ein paar Kreisen und Quadraten lässt sich nachvollziehen, wie eine Krankheit durch eine Familie wandert.',
  abschnitte: [
    { titel: 'Beispiele', teile: [
      { art: 'tabelle', kopf: ['Krankheit', 'Erbgang', 'Folge'], zeilen: [['Mukoviszidose', 'autosomal-rezessiv', 'zäher Schleim in Lunge und Darm'], ['Phenylketonurie (PKU)', 'autosomal-rezessiv', 'Aminosäure wird nicht abgebaut, ohne Diät Hirnschäden'], ['Chorea Huntington', 'autosomal-dominant', 'Nervenzellen sterben, Beginn meist zwischen 35 und 50'], ['Bluterkrankheit', 'X-chromosomal rezessiv', 'Blut gerinnt schlecht'], ['Trisomie 21', 'Genommutation, meist nicht vererbt', '47 Chromosomen, Lernschwierigkeiten, oft Herzfehler']] },
      '**Trisomie 21** (Down-Syndrom) entsteht meist, weil sich in der Meiose die beiden Chromosomen 21 nicht trennen (**Non-Disjunction**). Mit dem Alter der Mutter steigt die Wahrscheinlichkeit.',
    ] },
    { titel: 'Stammbäume lesen', teile: [
      { art: 'bild', ...S.stammbaum1, unterschrift: 'Autosomal-rezessiver Erbgang: Beide Eltern sind gesund und tragen das Allel a.' },
      { art: 'liste', nummern: true, punkte: ['**Dominant oder rezessiv?** Haben zwei gesunde Eltern ein krankes Kind, ist die Krankheit rezessiv. Haben zwei kranke Eltern ein gesundes Kind, ist sie dominant.', '**Autosomal oder X-chromosomal?** Hat bei rezessivem Erbgang eine kranke Tochter einen gesunden Vater, liegt das Gen auf einem Autosom.', '**Genotypen eintragen.** Beginne mit allen, die sicher aa sind.'] },
      { art: 'merke', text: 'Gesunde Eltern mit krankem Kind: Der Erbgang ist rezessiv.' },
      { art: 'bild', ...S.stammbaum2, unterschrift: 'Autosomal-dominanter Erbgang: In jeder Generation gibt es Betroffene.' },
      { art: 'beispiel', aufgabe: 'Beide Eltern tragen das Allel für Mukoviszidose (Aa). Wie wahrscheinlich ist ihr gesundes Kind Überträger?', schritte: ['Möglich sind AA, Aa, Aa, aa.', 'Das Kind ist gesund, aa fällt weg.', 'Von den drei übrigen Fällen sind zwei Aa.', 'Wahrscheinlichkeit: 2 von 3'] },
    ] },
    { titel: 'Beratung und Tests', teile: [
      'Eine **humangenetische Beratung** klärt über Risiken auf. Sie entscheidet nicht für die Familie. Vor der Geburt gibt es Ultraschall, Bluttests und Untersuchungen von Fruchtwasser. Das Neugeborenen-Screening findet PKU früh: Mit einer Diät entwickeln sich die Kinder normal.',
      'Solche Tests werfen Fragen auf: Will ich alles wissen? Wer darf es erfahren? Es gibt ein **Recht auf Nichtwissen**.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Eine Erbkrankheit zeigt sich in jeder Generation.', richtig: 'Rezessive Krankheiten können viele Generationen verborgen bleiben.' },
      { art: 'irrtum', falsch: 'Trisomie 21 haben die Eltern vererbt, weil sie auch betroffen sind.', richtig: 'Meist entsteht sie durch einen zufälligen Fehler in der Meiose. Die Eltern haben fast immer normale Chromosomen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Gesunde Eltern mit krankem Kind: Der Erbgang ist rezessiv.'] }] },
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
        { art: 'zuordnen', frage: 'Was bedeutet das Zeichen?', paare: [['Quadrat', 'Mann'], ['Kreis', 'Frau'], ['ausgefüllt', 'betroffen'], ['waagerechte Linie', 'Paar']] },
        { frage: 'Zwei gesunde Eltern haben eine Tochter mit Mukoviszidose. Welche Genotypen haben die Eltern?', richtig: 'Aa und Aa', falsch: ['AA und aa', 'AA und Aa', 'aa und aa'] },
        { art: 'sortieren', frage: 'Welcher Erbgang?', gruppen: { 'autosomal-rezessiv': ['Mukoviszidose', 'PKU'], 'autosomal-dominant': ['Chorea Huntington'], 'X-chromosomal rezessiv': ['Bluterkrankheit', 'Rot-Grün-Sehschwäche'] } },
        { frage: 'Welches Zeichen steht im Stammbaum für eine betroffene Frau?', richtig: 'ein ausgefüllter Kreis', falsch: ['ein leerer Kreis', 'ein ausgefülltes Quadrat', 'ein leeres Quadrat'], erkl: 'Kreise stehen für Frauen, ausgefüllte Zeichen für Betroffene.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei Trisomie 21 liegt das Chromosom 21 {dreifach} vor. Eine Körperzelle hat dann {47} Chromosomen.', dazu: ['doppelt', '45'] },
        { art: 'zuordnen', frage: 'Ordne jeder Krankheit ihre Folge zu.', paare: [['Mukoviszidose', 'zäher Schleim in der Lunge'], ['Chorea Huntington', 'Nervenzellen sterben ab'], ['Bluterkrankheit', 'Blut gerinnt schlecht']] },
        A.eine,
      ],
      mittel: [
        stammbaum(1),
        risiko(1),
        { frage: 'Im Karyogramm eines Menschen findest du 47 Chromosomen, das Chromosom 21 ist dreifach. Wie ist das entstanden?', richtig: 'Bei der Meiose wurden die Chromosomen 21 nicht getrennt.', falsch: ['Eine Base wurde ausgetauscht.', 'Bei der Mitose der Haut ging ein Chromosom verloren.', 'Zwei Spermien haben die Eizelle befruchtet.'] },
        { frage: 'Zwei gesunde Eltern haben einen Sohn mit PKU. Die Mutter ist wieder schwanger. Wie hoch ist das Risiko für das zweite Kind?', richtig: '25 %', falsch: ['50 %', '0 %', '75 %'], erkl: 'Beide Eltern sind Aa, für jedes Kind gilt erneut ein Viertel.' },
        { art: 'zahl', frage: 'Eine Frau mit Chorea Huntington (Aa) und ein gesunder Mann (aa) bekommen ein Kind. Wie groß ist die Wahrscheinlichkeit, dass es das veränderte Allel erbt?', wert: 50, einheit: '%', tol: 0.001, weg: ['Aa x aa ergibt zur Hälfte Aa und zur Hälfte aa.'] },
        { frage: 'Welche Aussagen treffen auf eine humangenetische Beratung zu?', richtig: ['Sie erklärt Risiken und Untersuchungen.', 'Die Entscheidung bleibt bei den Ratsuchenden.'], falsch: ['Sie legt fest, ob ein Paar Kinder bekommt.', 'Sie kann Erbanlagen dauerhaft reparieren.'], erkl: 'Beratung informiert und begleitet, sie entscheidet nicht.' },
        A.mehrere,
      ],
      schwer: [
        stammbaum(2),
        risiko(2),
        { art: 'offen', frage: 'Lisas Vater hat Chorea Huntington. Lisa ist 20 und gesund. Wie hoch ist ihr Risiko, und welche Argumente gibt es für und gegen einen Gentest?', muster: 'Der Vater ist wahrscheinlich Aa. Lisa hat das Allel mit 50 Prozent Wahrscheinlichkeit geerbt. Für den Test: Gewissheit, Lebens- und Familienplanung. Dagegen: Es gibt keine Heilung, ein positives Ergebnis kann sehr belasten, und es betrifft auch Angehörige. Die Entscheidung liegt bei ihr, eine Beratung gehört vorher dazu.' },
        { frage: 'Zwei Eltern mit derselben Erbkrankheit haben eine gesunde Tochter. Welcher Schluss ist zwingend, wenn keine Neumutation vorliegt?', richtig: 'Die Krankheit wird dominant vererbt.', falsch: ['Die Krankheit wird rezessiv vererbt.', 'Das Gen liegt auf dem Y-Chromosom.', 'Die Tochter ist Überträgerin der Krankheit.'], erkl: 'Bei rezessivem Erbgang hätten zwei Betroffene nur betroffene Kinder.' },
        { frage: 'Ein Mann mit einer X-chromosomal dominanten Krankheit und eine gesunde Frau bekommen Kinder. Was ist zu erwarten?', richtig: 'Alle Töchter sind krank, alle Söhne gesund.', falsch: ['Alle Söhne sind krank, alle Töchter gesund.', 'Die Hälfte aller Kinder ist krank.', 'Alle Töchter sind gesunde Überträgerinnen.'], erkl: 'Töchter erhalten das X des Vaters, Söhne sein Y.' },
        { art: 'offen', frage: 'In einer Familie tritt eine Erbkrankheit nur bei den Enkeln auf, Eltern und Großeltern sind gesund. Erkläre, wie das möglich ist.', muster: 'Die Krankheit wird rezessiv vererbt. Gesunde Überträger haben ein verändertes und ein normales Allel und geben das veränderte unbemerkt weiter. So kann es über Generationen verborgen bleiben. Erst wenn ein Kind von beiden Eltern das veränderte Allel erhält, erkrankt es.', punkte: ['rezessiver Erbgang', 'heterozygote Überträger', 'zwei veränderte Allele nötig'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Lies ab: Wie viele Fälle je 1000 Geburten treten bei Müttern mit 40 Jahren auf?', wert: 10, einheit: '', tol: 0.05, weg: ['Der Punkt bei 40 Jahren liegt bei 10.'], bild: M.alter },
        { frage: 'Welcher Säugling hat in Woche 8 den höchsten Wert?', richtig: 'mit PKU ohne Diät', falsch: ['mit PKU mit Diät', 'das Kind ohne PKU', 'alle drei gleich'], erkl: 'Ohne Diät liegt der Wert in Woche 8 bei 25.', bild: M.pku },
        { art: 'zahl', frage: 'Lies ab: Welchen Wert hat das Kind mit PKU und Diät in Woche 4?', wert: 4, einheit: 'mg je 100 ml', tol: 0.125, weg: ['Die Kurve „PKU mit Diät“ liegt in Woche 4 bei 4.'], bild: M.pku },
      ],
      mittel: [
        { frage: 'Wie lässt sich der Verlauf der Kurve beschreiben?', richtig: 'Ab etwa 35 Jahren steigt sie immer steiler.', falsch: ['Sie steigt in jedem Lebensjahr um gleich viel.', 'Ab etwa 35 Jahren bleibt sie konstant.', 'Sie fällt zuerst und steigt dann wieder.'], erkl: 'Die Zunahme je fünf Jahre wird nach dem 35. Lebensjahr sehr viel größer.', bild: M.alter },
        { art: 'zahl', frage: 'Wie viel Prozent der Geburten sind bei 45-jährigen Müttern nach dem Diagramm betroffen?', wert: 3.3, einheit: '%', tol: 0.0606, weg: ['33 von 1000', '33 : 1000 · 100 = 3,3 %'], bild: M.alter },
        { frage: 'Warum ist der Wert direkt nach der Geburt auch bei PKU noch niedrig?', richtig: 'Vorher baute der mütterliche Körper den Stoff ab.', falsch: ['Das veränderte Gen wird erst später vererbt.', 'Neugeborene brauchen keine Aminosäuren.', 'Die Krankheit entsteht erst durch den Bluttest.'], erkl: 'Vor der Geburt entfernt der Stoffwechsel der Mutter überschüssiges Phenylalanin, erst mit der Milchnahrung steigt der Wert.', bild: M.pku },
      ],
      schwer: [
        { art: 'offen', frage: 'Die meisten Kinder mit Trisomie 21 haben Mütter unter 35 Jahren. Erkläre, warum das kein Widerspruch zum Diagramm ist.', muster: 'Das Diagramm zeigt das Risiko je Geburt, nicht die Gesamtzahl der betroffenen Kinder. Jüngere Frauen bekommen sehr viel mehr Kinder als ältere. Ein kleines Risiko bei sehr vielen Geburten kann insgesamt mehr Fälle ergeben als ein hohes Risiko bei wenigen Geburten.', punkte: ['Risiko und Anzahl unterscheiden', 'mehr Geburten bei Jüngeren', 'Rechnung oder Beispiel'], bild: M.alter },
        { frage: 'Bei 2000 Geburten von 30-jährigen und 100 Geburten von 40-jährigen Müttern: Wo erwartest du mehr Fälle?', richtig: 'bei den 30-jährigen, etwa 2 statt 1', falsch: ['bei den 40-jährigen, etwa 10 statt 2', 'bei beiden gleich, jeweils etwa 1', 'bei den 40-jährigen, etwa 100 statt 2'], erkl: '2000 · 1,1 : 1000 ergibt rund 2, 100 · 10 : 1000 ergibt 1.', bild: M.alter },
        { frage: 'Warum wird das Neugeborenen-Screening erst einige Tage nach der Geburt durchgeführt?', richtig: 'Erst dann ist der Wert bei PKU deutlich erhöht.', falsch: ['Erst dann ist die DNA des Kindes vollständig.', 'Erst dann beginnt das Gen mutiert zu sein.', 'Erst dann ist der Wert wieder ganz normal.'], erkl: 'Am Tag der Geburt unterscheiden sich die Werte noch nicht.', bild: M.pku },
      ] },
  ],
};
