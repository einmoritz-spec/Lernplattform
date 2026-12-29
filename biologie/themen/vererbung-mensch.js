import { aussagen, begriffe, bild } from '../helfer.js';
import { blut } from '../generatoren.js';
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
        A.eine,
      ],
      mittel: [
        blut(2),
        { frage: 'Eine Überträgerin der Bluterkrankheit und ein gesunder Mann bekommen einen Sohn. Wie wahrscheinlich ist er erkrankt?', richtig: '50 %', falsch: ['25 %', '100 %', '0 %'] },
        { frage: 'Ein Mann mit Rot-Grün-Sehschwäche und eine Frau ohne dieses Allel bekommen Kinder. Was trifft zu?', richtig: 'Alle Töchter sind Überträgerinnen, alle Söhne sehen Farben normal.', falsch: ['Alle Söhne haben die Sehschwäche.', 'Die Hälfte der Töchter hat die Sehschwäche.', 'Alle Kinder haben die Sehschwäche.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Im Krankenhaus besteht der Verdacht, dass zwei Babys vertauscht wurden. Baby 1 hat Blutgruppe 0, Baby 2 AB. Paar X: A und B. Paar Y: 0 und A. Ordne zu und begründe.', muster: 'Baby 2 (AB) braucht ein A und ein B, das kann nur Paar X vererben. Paar Y gibt immer mindestens eine 0 weiter, ein AB-Kind ist ausgeschlossen. Baby 1 (00) gehört dann zu Paar Y. Das geht, wenn der Elternteil mit A den Genotyp A0 hat. Sicherheit gibt ein DNA-Test.' },
        { art: 'offen', frage: 'Warum können Frauen trotz des X-chromosomal rezessiven Erbgangs eine Rot-Grün-Sehschwäche haben?', muster: 'Wenn der Vater die Sehschwäche hat und die Mutter Überträgerin oder selbst betroffen ist, kann die Tochter zwei veränderte X-Chromosomen bekommen. Das ist selten, weil beide zusammentreffen müssen.' },
        blut(3),
        A.berichtige,
      ] },
  ],
};
