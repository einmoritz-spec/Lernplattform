import { aussagen, begriffe } from '../helfer.js';
import { risiko, stammbaum } from '../generatoren.js';
import * as S from '../schemata.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  fam: tabelle({ titel: 'Eine Familie mit einem seltenen Merkmal', modell: true, kopf: ['Person', 'Geschlecht', 'Merkmal', 'Eltern'], zeilen: [['Anna', 'w', 'nein', 'unbekannt'], ['Ben', 'm', 'ja', 'unbekannt'], ['Clara', 'w', 'nein', 'Anna, Ben'], ['David', 'm', 'nein', 'unbekannt'], ['Emil', 'm', 'ja', 'Clara, David'], ['Frieda', 'w', 'nein', 'Clara, David']] }),
  enz: balken({ titel: 'Aktivität eines Enzyms in einer Familie (autosomaler Erbgang)', modell: true, y: 'Aktivität in % vom Normalwert', namen: ['Mutter', 'Vater', 'Kind 1', 'Kind 2'], reihen: [['Enzymaktivität', [52, 47, 3, 101]]] }),
};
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
        { frage: 'Zwei gesunde Eltern haben ein Kind mit einer autosomal-rezessiv vererbten Krankheit. Welche Genotypen haben die Eltern?', richtig: 'beide Aa', falsch: ['beide aa', 'AA und Aa', 'AA und aa'], erkl: 'Das Kind (aa) hat von jedem Elternteil ein a erhalten, beide Eltern sind gesund.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Eine gesunde Person mit einem rezessiven Krankheitsallel heißt {Überträger}. Ein Mann ist für Gene auf seinem X-Chromosom {hemizygot}. Prägen sich beide Allele nebeneinander aus, spricht man von {Kodominanz}.', dazu: ['homozygot', 'Polygenie', 'Prophage'] },
        { art: 'sortieren', frage: 'Untersuchungen in der Schwangerschaft: mit oder ohne Eingriff?', gruppen: { 'Eingriff mit geringem Risiko': ['Chorionzottenbiopsie', 'Fruchtwasseruntersuchung'], 'ohne Eingriff beim Kind': ['Bluttest der Mutter auf kindliche DNA', 'Ultraschall'] } },
        A.eine,
      ],
      mittel: [
        stammbaum(2),
        risiko(1),
        { art: 'zahl', frage: 'Beide Eltern sind Überträger für Phenylketonurie. Mit welcher Wahrscheinlichkeit sind ihre ersten beiden Kinder beide erkrankt?', wert: 6.25, einheit: '%', tol: 0.008, weg: ['Je Kind 1/4', '1/4 · 1/4 = 1/16 = 6,25 %'] },
        { frage: 'Die Mutter hat Blutgruppe A (Genotyp A0), der Vater Blutgruppe B (Genotyp B0). Welche Blutgruppen können ihre Kinder haben?', richtig: 'A, B, AB und 0', falsch: ['nur A, B und AB', 'nur AB und 0', 'nur A und B'], erkl: 'Jeder Elternteil gibt A beziehungsweise B oder 0 weiter. So entstehen AB, A0, B0 und 00.' },
        { art: 'zahl', frage: 'Eine Überträgerin für Rotgrünblindheit bekommt ein Kind mit einem farbtüchtigen Mann. Mit welcher Wahrscheinlichkeit ist das Kind rotgrünblind, wenn das Geschlecht noch unbekannt ist?', wert: 25, einheit: '%', tol: 0.02, weg: ['Nur Söhne mit dem mütterlichen Krankheitsallel sind betroffen', '1/2 · 1/2 = 1/4'] },
        A.mehrere,
      ],
      schwer: [
        risiko(2),
        { art: 'offen', frage: 'Eine 25-jährige Frau erfährt, dass ihr Vater Chorea Huntington hat. Erläutere ihr Risiko und wäge ab, ob sie einen Gentest machen sollte.', muster: 'Der Erbgang ist autosomal-dominant. Ist der Vater Aa, liegt ihr Risiko bei 50 Prozent. Für den Test sprechen Gewissheit, Lebensplanung und die Frage nach Kindern. Dagegen spricht, dass es keine Heilung gibt und ein positives Ergebnis stark belasten kann. Sie hat ein Recht auf Nichtwissen. Eine Beratung vor und nach dem Test ist vorgeschrieben.', punkte: ['Risiko 50 Prozent', 'Gründe dafür', 'Gründe dagegen', 'Recht auf Nichtwissen'] },
        { frage: 'Ein Merkmal tritt nur bei Männern auf. Jeder betroffene Mann hat nur betroffene Söhne und nur nicht betroffene Töchter, auch in vielen Familien. Welche Erklärung passt am besten?', richtig: 'Das Gen liegt auf dem Y-Chromosom.', falsch: ['Der Erbgang ist X-chromosomal-rezessiv.', 'Der Erbgang ist X-chromosomal-dominant.', 'Der Erbgang ist autosomal-rezessiv.'], erkl: 'Nur das Y-Chromosom wird regelmäßig vom Vater an alle Söhne und an keine Tochter weitergegeben.' },
        { art: 'zahl', frage: 'Der Bruder einer gesunden Frau hat die Bluterkrankheit, ihre Eltern sind gesund. Ihr Partner ist gesund. Wie groß ist das Risiko, dass ihr erstes Kind bluterkrank ist, wenn keine Neumutation vorliegt?', wert: 12.5, einheit: '%', tol: 0.008, weg: ['Ihre Mutter ist Überträgerin, sie selbst mit 1/2', 'krankes Kind einer Überträgerin: 1/4', '1/2 · 1/4 = 1/8'] },
        { art: 'offen', frage: 'Erkläre, warum autosomal-rezessive Krankheiten bei Kindern miteinander verwandter Eltern häufiger vorkommen.', muster: 'Verwandte haben gemeinsame Vorfahren und deshalb einen Teil ihrer Allele gemeinsam. Trägt ein Vorfahr ein seltenes rezessives Allel, können es beide Eltern geerbt haben. Dann erhält ein Kind es mit 1/4 Wahrscheinlichkeit doppelt. Das Risiko ist erhöht, die meisten Kinder sind trotzdem gesund.', punkte: ['gemeinsame Vorfahren', 'beide Eltern heterozygot', 'Homozygotie beim Kind', 'Risiko ist nur erhöht'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Was folgt sicher daraus, dass Clara und David ohne das Merkmal den betroffenen Sohn Emil haben?', richtig: 'Das Merkmal wird rezessiv vererbt.', falsch: ['Das Merkmal wird dominant vererbt.', 'Das Gen liegt auf dem X-Chromosom.', 'Das Gen liegt auf einem Autosom.'], erkl: 'Emil hat ein Allel, das sich bei seinen Eltern nicht ausprägt. Über das Chromosom sagt das noch nichts.', bild: M.fam },
        { frage: 'Welches Kind ist wahrscheinlich erkrankt?', richtig: 'Kind 1', falsch: ['Kind 2', 'beide Kinder', 'keines der Kinder'], erkl: 'Bei Kind 1 ist die Enzymaktivität fast vollständig ausgefallen.', bild: M.enz },
        { art: 'zahl', frage: 'Wie viel Prozent der normalen Aktivität zeigt der Vater?', wert: 47, einheit: '%', tol: 0.0426, weg: ['Ablesen am Balken des Vaters.'], bild: M.enz },
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Gehe von einem X-chromosomal-rezessiven Erbgang aus. Ordne die Genotypen zu.', paare: [['Clara', '$X^AX^a$'], ['Emil', '$X^aY$'], ['David', '$X^AY$'], ['Anna', '$X^AX^A$ oder $X^AX^a$']], bild: M.fam },
        { art: 'zahl', frage: 'Gehe von einem X-chromosomal-rezessiven Erbgang aus. Mit welcher Wahrscheinlichkeit ist Frieda Überträgerin?', wert: 50, einheit: '%', tol: 0.01, weg: ['Von David erhält sie sicher ein normales Allel', 'von Clara mit 1/2 das veränderte'], bild: M.fam },
        { art: 'sortieren', frage: 'Sortiere die Personen nach dem wahrscheinlichen Genotyp.', gruppen: { Aa: ['Mutter', 'Vater'], aa: ['Kind 1'], AA: ['Kind 2'] }, bild: M.enz },
      ],
      schwer: [
        { frage: 'Welches weitere Kind von Clara und David würde einen X-chromosomal-rezessiven Erbgang praktisch ausschließen?', richtig: 'eine Tochter mit dem Merkmal', falsch: ['ein Sohn ohne das Merkmal', 'eine Tochter ohne das Merkmal', 'ein Sohn mit dem Merkmal'], erkl: 'Eine betroffene Tochter bräuchte auch vom Vater das Allel. David hat das Merkmal aber nicht, sein X ist also unverändert.', bild: M.fam },
        { art: 'offen', frage: 'Begründe, warum die Daten auch zu einem autosomal-rezessiven Erbgang passen, und gib für diesen Fall die Genotypen von Ben, Clara, David und Emil an.', muster: 'Bei autosomal-rezessivem Erbgang ist Ben aa. Clara ist gesund und hat von Ben ein a erhalten, also Aa. Weil Emil aa ist, muss auch David Aa sein. Das ist möglich, bei einem seltenen Allel aber weniger wahrscheinlich als die X-chromosomale Erklärung.', punkte: ['Ben aa und Clara Aa', 'David muss Aa sein', 'Emil aa', 'kein Beweis für X-chromosomal'], bild: M.fam },
        { art: 'zahl', frage: 'Die Eltern bekommen ein drittes, gesundes Kind. Mit welcher Wahrscheinlichkeit zeigt es eine Aktivität von etwa 50 Prozent?', wert: 66.7, einheit: '%', tol: 0.0075, weg: ['Unter den gesunden Kindern stehen AA zu Aa im Verhältnis 1 : 2', '2 : 3 = 66,7 %'], bild: M.enz },
      ] },
  ],
};
