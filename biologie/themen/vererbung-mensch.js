import { aussagen, begriffe, bild } from '../helfer.js';
import { blut } from '../generatoren.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  test: tabelle({ titel: 'Verklumpt das Blut mit dem Testserum?', modell: true, kopf: ['Person', 'Anti-A', 'Anti-B', 'Anti-D'], zeilen: [['P', 'ja', 'nein', 'ja'], ['Q', 'nein', 'nein', 'nein'], ['R', 'ja', 'ja', 'nein'], ['S', 'nein', 'ja', 'ja']] }),
  faktor: balken({ titel: 'Aktivität eines Gerinnungsfaktors im Blut', modell: true, y: 'Aktivität in % des Mittelwerts', namen: ['Mann ohne Allel', 'Überträgerin', 'Mann mit Allel'], reihen: [['Messwert', [100, 55, 3]]] }),
};
const B = begriffe([
  ['kodominant', 'Beide Allele zeigen sich gleichzeitig'],
  ['Antigen', 'Oberflächenstruktur, auf die das Immunsystem reagiert'],
  ['Rhesusfaktor', 'Blutgruppenmerkmal, das dominant vererbt wird'],
  ['Geschlechtschromosomen', 'Chromosomen X und Y'],
  ['Autosomen', 'alle Chromosomen außer X und Y'],
  ['X-chromosomal', 'auf dem X-Chromosom liegend'],
  ['Überträgerin', 'Frau mit einem veränderten Allel, die meist selbst gesund ist'],
]);
const A = aussagen([
  'Blutgruppe 0 bedeutet den Genotyp 00.',
  'A und B sind kodominant.',
  'Söhne erhalten ihr X-Chromosom von der Mutter.',
  'Menschen mit Blutgruppe AB haben keine Antikörper gegen A oder B.',
  'Rot-Grün-Sehschwäche kommt bei Männern häufiger vor.',
], [
  ['Kinder haben immer die Blutgruppe eines Elternteils.', 'Aus A0 und B0 können alle vier Blutgruppen entstehen.'],
  ['Die Mutter bestimmt das Geschlecht des Kindes.', 'Eizellen enthalten immer ein X. Entscheidend ist, ob das Spermium X oder Y trägt. Beeinflussen kann das niemand.'],
  ['Ein Vater mit Bluterkrankheit vererbt sie an seine Söhne.', 'Söhne bekommen vom Vater das Y-Chromosom. Seine Töchter erhalten sein X und werden Überträgerinnen.'],
  ['Eltern mit Blutgruppe 0 können ein Kind mit Blutgruppe A haben.', 'Beide haben 00 und geben nur 0 weiter.'],
]);
export default {
  einstieg: 'Mutter Blutgruppe A, Vater Blutgruppe B, Kind Blutgruppe 0: Das ist möglich.',
  abschnitte: [
    { titel: 'Die Blutgruppen', teile: [
      'Das Gen für die AB0-Blutgruppe hat drei Allele: **A**, **B** und **0**. Jeder Mensch besitzt zwei davon. A und B sind beide dominant über 0. Kommen A und B zusammen vor, zeigen sich beide. Das heißt **kodominant**.',
      { art: 'tabelle', kopf: ['Blutgruppe', 'Mögliche Genotypen', 'Antigene auf den Zellen', 'Antikörper im Plasma'], zeilen: [['A', 'AA, A0', 'A', 'gegen B'], ['B', 'BB, B0', 'B', 'gegen A'], ['AB', 'AB', 'A und B', 'keine'], ['0', '00', 'keine', 'gegen A und B']] },
      'Bei einer Bluttransfusion dürfen Antikörper des Empfängers nicht auf passende Antigene treffen. Sonst verklumpt das Blut. Rote Blutkörperchen der Gruppe 0 Rhesus-negativ vertragen fast alle.',
      'Der **Rhesusfaktor** wird getrennt vererbt: Rhesus-positiv (D) ist dominant über negativ (d).',
      { art: 'modul', id: 'kreuzung', titel: 'Blutgruppen vererben', text: 'Wähle „Blutgruppen“ und die Genotypen der Eltern.' },
      { art: 'beispiel', aufgabe: 'Mutter A, Vater B, Kind 0. Welche Genotypen haben die Eltern?', schritte: ['Das Kind hat 00.', 'Von jedem Elternteil stammt eine 0.', 'Mutter A0, Vater B0.'] },
    ] },
    { titel: 'Junge oder Mädchen?', teile: [
      'Das 23. Chromosomenpaar bestimmt das biologische Geschlecht, meist XX bei Frauen und XY bei Männern. Jede Eizelle enthält ein X. Spermien enthalten X oder Y, ungefähr im Verhältnis 1 : 1.',
      bild('karyo-mann', 'Karyogramm eines Mannes mit X- und Y-Chromosom'),
    ] },
    { titel: 'Gene auf dem X-Chromosom', teile: [
      'Das Y-Chromosom trägt nur wenige Gene. Für viele Gene auf dem X haben Männer daher nur ein Allel. Ist es defekt, zeigt sich das sofort. Die **Rot-Grün-Sehschwäche** betrifft deshalb etwa 8 Prozent der Männer, aber nur rund 0,5 Prozent der Frauen. Auch die Bluterkrankheit wird **X-chromosomal rezessiv** vererbt.',
      'Eine Frau mit einem defekten Allel ist meist gesund, kann es aber weitergeben. Man nennt sie **Überträgerin** (Konduktorin).',
      { art: 'merke', text: 'Söhne bekommen ihr X-Chromosom immer von der Mutter.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Kinder haben immer die Blutgruppe eines Elternteils.', richtig: 'Aus A0 und B0 können alle vier Blutgruppen entstehen.' },
      { art: 'irrtum', falsch: 'Die Mutter bestimmt das Geschlecht des Kindes.', richtig: 'Eizellen enthalten immer ein X. Entscheidend ist, ob das Spermium X oder Y trägt. Beeinflussen kann das niemand.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Söhne bekommen ihr X-Chromosom immer von der Mutter.'] }] },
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
        blut(1),
        { art: 'zuordnen', frage: 'Welche Genotypen sind möglich?', paare: [['Blutgruppe A', 'AA oder A0'], ['Blutgruppe B', 'BB oder B0'], ['Blutgruppe AB', 'AB'], ['Blutgruppe 0', '00']] },
        { frage: 'Wer vererbt einem Sohn die Rot-Grün-Sehschwäche?', richtig: 'die Mutter', falsch: ['der Vater', 'beide zusammen', 'der Großvater väterlicherseits'] },
        { frage: 'Welche Aussagen über die menschlichen Keimzellen treffen zu?', richtig: ['Jede Eizelle enthält ein X-Chromosom.', 'Spermien enthalten ein X oder ein Y.'], falsch: ['Manche Eizellen enthalten ein Y-Chromosom.', 'Jedes Spermium enthält ein X und ein Y.'], erkl: 'Durch die Meiose erhält jede Keimzelle nur eines der beiden Geschlechtschromosomen.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Männer haben als Geschlechtschromosomen ein X und ein {Y}. Ihr X-Chromosom stammt immer von der {Mutter}.', dazu: ['A', 'Schwester'] },
        { art: 'zuordnen', frage: 'Ordne jedem Merkmal die passende Art der Vererbung zu.', paare: [['Blutgruppe AB', 'beide Allele zeigen sich'], ['Rhesus-positiv', 'dominantes Allel D genügt'], ['Bluterkrankheit', 'Gen auf dem X-Chromosom']] },
        A.eine,
      ],
      mittel: [
        blut(2),
        { frage: 'Eine Überträgerin der Bluterkrankheit und ein gesunder Mann bekommen einen Sohn. Wie wahrscheinlich ist er erkrankt?', richtig: '50 %', falsch: ['25 %', '100 %', '0 %'] },
        { frage: 'Ein Mann mit Rot-Grün-Sehschwäche und eine Frau ohne dieses Allel bekommen Kinder. Was trifft zu?', richtig: 'Alle Töchter sind Überträgerinnen, alle Söhne sehen Farben normal.', falsch: ['Alle Söhne haben die Sehschwäche.', 'Die Hälfte der Töchter hat die Sehschwäche.', 'Alle Kinder haben die Sehschwäche.'] },
        { frage: 'Wessen rote Blutkörperchen darf eine Person mit Blutgruppe A im AB0-System erhalten?', richtig: ['von Gruppe A', 'von Gruppe 0'], falsch: ['von Gruppe B', 'von Gruppe AB'], erkl: 'Im Plasma sind Antikörper gegen B, die Spenderzellen dürfen kein Antigen B tragen.' },
        { frage: 'Beide Eltern sind Rhesus-positiv, ihr Kind ist Rhesus-negativ. Welche Genotypen haben die Eltern?', richtig: 'Dd und Dd', falsch: ['DD und Dd', 'DD und dd', 'dd und dd'], erkl: 'Das Kind hat dd und muss von jedem Elternteil ein d erhalten haben.' },
        { art: 'zahl', frage: 'Eine Überträgerin der Rot-Grün-Sehschwäche und ein normal sehender Mann erwarten ein Kind. Wie groß ist die Wahrscheinlichkeit für einen Sohn mit Sehschwäche, bevor das Geschlecht bekannt ist?', wert: 25, einheit: '%', tol: 0.001, weg: ['Sohn: 1/2', 'betroffenes X von der Mutter: 1/2', '1/2 · 1/2 = 1/4 = 25 %'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Im Krankenhaus besteht der Verdacht, dass zwei Babys vertauscht wurden. Baby 1 hat Blutgruppe 0, Baby 2 AB. Paar X: A und B. Paar Y: 0 und A. Ordne zu und begründe.', muster: 'Baby 2 (AB) braucht ein A und ein B, das kann nur Paar X vererben. Paar Y gibt immer mindestens eine 0 weiter, ein AB-Kind ist ausgeschlossen. Baby 1 (00) gehört dann zu Paar Y. Das geht, wenn der Elternteil mit A den Genotyp A0 hat. Sicherheit gibt ein DNA-Test.' },
        { art: 'offen', frage: 'Warum können Frauen trotz des X-chromosomal rezessiven Erbgangs eine Rot-Grün-Sehschwäche haben?', muster: 'Wenn der Vater die Sehschwäche hat und die Mutter Überträgerin oder selbst betroffen ist, kann die Tochter zwei veränderte X-Chromosomen bekommen. Das ist selten, weil beide zusammentreffen müssen.' },
        blut(3),
        { frage: 'Ein Mädchen hat die Bluterkrankheit. Was muss für ihre Eltern gelten, wenn keine Neumutation vorliegt?', richtig: 'Der Vater ist krank, die Mutter hat das Allel.', falsch: ['Der Vater ist gesund, die Mutter ist krank.', 'Der Vater ist krank, die Mutter hat es nicht.', 'Beide Eltern sind gesund, tragen aber das Allel.'], erkl: 'Die Tochter braucht zwei veränderte X, und ein Vater mit verändertem X ist selbst krank.' },
        { frage: 'Ein Mann mit Blutgruppe AB und eine Frau mit Blutgruppe 0 bekommen ein Kind. Welche Blutgruppe wäre ohne seltene Ausnahme überraschend?', richtig: '0 oder AB', falsch: ['A oder B', 'nur A', 'nur B'], erkl: 'Der Mann gibt A oder B weiter, die Frau immer 0.' },
        { art: 'offen', frage: 'Eine Rhesus-negative Person soll Blut erhalten. Erkläre, warum man möglichst Rhesus-negatives Spenderblut verwendet, auch wenn beim ersten Mal oft noch nichts passiert.', muster: 'Rhesus-negative Menschen haben zunächst keine Antikörper gegen das Merkmal D. Gelangt Rhesus-positives Blut in ihren Körper, kann das Immunsystem solche Antikörper bilden. Bei einem weiteren Kontakt verklumpen oder zerfallen dann die fremden roten Blutkörperchen. Deshalb vermeidet man schon den ersten Kontakt.', punkte: ['Antikörper erst nach Kontakt', 'Gefahr beim zweiten Kontakt', 'Vorbeugung'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welche Person hat die Blutgruppe AB?', richtig: 'Person R', falsch: ['Person P', 'Person Q', 'Person S'], erkl: 'Nur bei R verklumpt das Blut mit Anti-A und mit Anti-B.', bild: M.test },
        { frage: 'Welche Blutgruppe hat Person P?', richtig: 'A, Rhesus-positiv', falsch: ['A, Rhesus-negativ', 'B, Rhesus-positiv', '0, Rhesus-positiv'], erkl: 'Verklumpung mit Anti-A und Anti-D zeigt die Antigene A und D.', bild: M.test },
        { art: 'zahl', frage: 'Lies ab: Wie viel Prozent Aktivität hat die Überträgerin?', wert: 55, einheit: '%', tol: 0.0364, weg: ['Der mittlere Balken reicht bis 55 %.'], bild: M.faktor },
      ],
      mittel: [
        { frage: 'Welche Aussagen über Person Q treffen zu?', richtig: ['Sie hat die Blutgruppe 0.', 'Sie ist Rhesus-negativ.', 'Ihr Plasma wirkt gegen A und B.'], falsch: ['Ihre Zellen tragen die Antigene A und B.', 'Sie darf rote Blutkörperchen von S erhalten.'], erkl: 'Ohne Verklumpung fehlen die Antigene A, B und D, das Plasma enthält Antikörper gegen A und B.', bild: M.test },
        { frage: 'Welche Person kann im AB0-System rote Blutkörperchen aller Gruppen empfangen?', richtig: 'Person R', falsch: ['Person P', 'Person Q', 'Person S'], erkl: 'R hat die Blutgruppe AB und daher weder Antikörper gegen A noch gegen B.', bild: M.test },
        { frage: 'Warum blutet die Überträgerin meist nicht ungewöhnlich lange?', richtig: 'Ihr zweites X liefert genug Gerinnungsfaktor.', falsch: ['Ihr Y-Chromosom liefert den fehlenden Faktor.', 'Ihr verändertes Allel wird nicht vererbt.', 'Ihr Blut braucht zum Gerinnen keinen Faktor.'], erkl: 'Etwa die Hälfte der normalen Aktivität reicht für die Gerinnung in der Regel aus.', bild: M.faktor },
      ],
      schwer: [
        { frage: 'Person S und Person P bekommen ein Kind mit Blutgruppe 0. Welche AB0-Genotypen haben sie?', richtig: 'S ist B0 und P ist A0.', falsch: ['S ist BB und P ist A0.', 'S ist B0 und P ist AA.', 'S ist AB und P ist 00.'], erkl: 'Das Kind hat 00, also muss jeder Elternteil ein Allel 0 tragen.', bild: M.test },
        { art: 'offen', frage: 'Erkläre die drei Messwerte mit den Genen auf den Geschlechtschromosomen.', muster: 'Das Gen für den Gerinnungsfaktor liegt auf dem X-Chromosom. Der Mann mit dem veränderten Allel hat nur ein X und kann kaum funktionierenden Faktor bilden. Die Überträgerin hat ein intaktes und ein verändertes Allel und erreicht etwa die halbe Aktivität. Der Mann ohne das Allel hat ein intaktes X, das für die volle Aktivität genügt.', punkte: ['Gen auf dem X', 'Männer haben nur ein Allel', 'zweites X bei der Überträgerin'], bild: M.faktor },
        { frage: 'Der Sohn der Überträgerin hat 100 % Aktivität. Wie lässt sich das erklären?', richtig: 'Er hat ihr X mit dem intakten Allel geerbt.', falsch: ['Er hat das X seines gesunden Vaters geerbt.', 'Er hat beide X-Chromosomen der Mutter geerbt.', 'Er hat ein intaktes Allel auf dem Y geerbt.'], erkl: 'Söhne erhalten ihr X von der Mutter, welches der beiden ist Zufall.', bild: M.faktor },
      ] },
  ],
};
