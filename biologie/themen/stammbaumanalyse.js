import { aussagen, begriffe } from '../helfer.js';
import { risiko, stammbaum } from '../generatoren.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['Überträger', 'gesunde Person mit einem rezessiven Krankheitsallel'],
  ['Kodominanz', 'beide Allele prägen sich nebeneinander voll aus'],
  ['X-chromosomal', 'das Gen liegt auf dem X-Chromosom'],
  ['hemizygot', 'nur ein Allel vorhanden, etwa für X-Gene beim Mann'],
  ['Recht auf Nichtwissen', 'Niemand muss sein genetisches Risiko erfahren'],
  ['Heterozygotentest', 'Untersuchung, ob eine gesunde Person ein Krankheitsallel trägt'],
]);
const A = aussagen([
  'Männer erben ihr X-Chromosom von der Mutter.',
  'Gesunde Eltern mit krankem Kind weisen auf einen rezessiven Erbgang hin.',
  'Kranke Töchter gesunder Väter schließen X-rezessiv aus.',
  'Blutgruppe AB ist ein Beispiel für Kodominanz.',
  'Ein gesundes Geschwister eines aa-Kranken ist mit 2/3 Träger, wenn beide Eltern Aa sind.',
], [
  ['Bei einem Risiko von 25 Prozent ist nach drei gesunden Kindern das vierte krank.', 'Die Wahrscheinlichkeit gilt bei jedem Kind neu.'],
  ['Dominante Merkmale sind immer häufiger als rezessive.', 'Dominanz sagt nichts über Häufigkeit. Chorea Huntington ist dominant und selten.'],
  ['Ein bluterkranker Vater vererbt die Krankheit an seine Söhne.', 'Söhne erhalten sein Y-Chromosom. Seine Töchter werden Überträgerinnen.'],
  ['Ist in einem Stammbaum niemand krank, trägt niemand das Allel.', 'Rezessive Allele können verborgen weitergegeben werden.'],
]);
export default {
  einstieg: 'Zwei gesunde Eltern bekommen ein krankes Kind. Mit diesem einen Satz steht schon fest, wie die Krankheit nicht vererbt wird.',
  abschnitte: [
    { titel: 'So gehst du vor', teile: [
      { art: 'liste', nummern: true, punkte: ['**Dominant oder rezessiv?** Haben zwei gesunde Eltern ein krankes Kind, ist das Merkmal rezessiv. Haben zwei kranke Eltern ein gesundes Kind, ist es dominant.', '**Autosomal oder X-chromosomal?** Suche ein Gegenbeispiel. Eine kranke Tochter eines gesunden Vaters schließt X-rezessiv aus. Ein kranker Vater mit gesunder Tochter schließt X-dominant aus.', '**Genotypen eintragen**, Ungewisses mit Strich, zum Beispiel A_.', '**Wahrscheinlichkeit berechnen.**'] },
      { art: 'bild', ...S.stammbaum1, unterschrift: 'Ein autosomal-rezessiver Erbgang' },
      { art: 'tabelle', kopf: ['Erbgang', 'Typische Hinweise', 'Beispiel'], zeilen: [['autosomal-dominant', 'in jeder Generation, beide Geschlechter', 'Chorea Huntington'], ['autosomal-rezessiv', 'überspringt Generationen', 'Mukoviszidose, Phenylketonurie'], ['X-rezessiv', 'vor allem Männer, Übertragung durch gesunde Frauen', 'Bluterkrankheit, Rotgrünblindheit'], ['X-dominant', 'kranke Väter haben nur kranke Töchter', 'erbliche Rachitis']] },
      { art: 'beispiel', aufgabe: 'Beide Eltern sind gesund, je ein Geschwister hat Mukoviszidose (aa). Wie hoch ist das Risiko für ein krankes Kind?', schritte: ['Großeltern jeweils Aa × Aa. Ein gesundes Kind ist mit 2/3 Träger.', 'Beide Träger: 2/3 · 2/3 = 4/9', 'Krankes Kind zweier Träger: 1/4', '4/9 · 1/4 = 1/9, rund 11 Prozent'] },
    ] },
    { titel: 'Kodominanz', teile: [
      'Bei **Kodominanz** wirken beide Allele nebeneinander, etwa Blutgruppe AB. Beim **intermediären** Erbgang entsteht ein mittleres Merkmal.',
    ] },
    { titel: 'Gentest und Beratung', teile: [
      { art: 'tabelle', kopf: ['Test', 'Zeitpunkt', 'Hinweis'], zeilen: [['Bluttest auf kindliche DNA (NIPT)', 'ab etwa 10. Woche', 'kein Risiko für das Kind, Auffälliges muss bestätigt werden'], ['Chorionzottenbiopsie', 'ab 11. Woche', 'Eingriff mit geringem Risiko'], ['Fruchtwasseruntersuchung', 'ab 15. Woche', 'Eingriff mit geringem Risiko'], ['Neugeborenen-Screening', 'erste Lebenstage', 'behandelbare Krankheiten früh erkennen']] },
      'Das Gendiagnostikgesetz sichert Beratung, Einwilligung und das **Recht auf Nichtwissen**.',
      { art: 'merke', text: 'Ein einziges Gegenbeispiel schließt einen Erbgang aus. Bewiesen ist er damit noch nicht immer.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Bei einem Risiko von 25 Prozent ist nach drei gesunden Kindern das vierte krank.', richtig: 'Die Wahrscheinlichkeit gilt bei jedem Kind neu.' },
      { art: 'irrtum', falsch: 'Dominante Merkmale sind immer häufiger als rezessive.', richtig: 'Dominanz sagt nichts über Häufigkeit. Chorea Huntington ist dominant und selten.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Ein einziges Gegenbeispiel schließt einen Erbgang aus. Bewiesen ist er damit noch nicht immer.'] }] },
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
        stammbaum(1),
        { art: 'zuordnen', frage: 'Welcher Erbgang?', paare: [['Chorea Huntington', 'autosomal-dominant'], ['Mukoviszidose', 'autosomal-rezessiv'], ['Bluterkrankheit', 'X-chromosomal-rezessiv']] },
        A.eine,
      ],
      mittel: [
        stammbaum(2),
        risiko(1),
        A.mehrere,
      ],
      schwer: [
        risiko(2),
        { art: 'offen', frage: 'Eine 25-jährige Frau erfährt, dass ihr Vater Chorea Huntington hat. Erläutere ihr Risiko und wäge ab, ob sie einen Gentest machen sollte.', muster: 'Der Erbgang ist autosomal-dominant. Ist der Vater Aa, liegt ihr Risiko bei 50 Prozent. Für den Test sprechen Gewissheit, Lebensplanung und die Frage nach Kindern. Dagegen spricht, dass es keine Heilung gibt und ein positives Ergebnis stark belasten kann. Sie hat ein Recht auf Nichtwissen. Eine Beratung vor und nach dem Test ist vorgeschrieben.', punkte: ['Risiko 50 Prozent', 'Gründe dafür', 'Gründe dagegen', 'Recht auf Nichtwissen'] },
        A.berichtige,
      ] },
  ],
};
