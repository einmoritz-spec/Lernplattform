import { aussagen, begriffe } from '../helfer.js';
import { mendel } from '../generatoren.js';
const B = begriffe([
  ['Allel', 'Ausführung eines Gens'],
  ['dominant', 'setzt sich im Phänotyp durch'],
  ['rezessiv', 'zeigt sich nur bei zwei gleichen Allelen'],
  ['homozygot', 'reinerbig, mit zwei gleichen Allelen'],
  ['heterozygot', 'mischerbig, mit zwei verschiedenen Allelen'],
  ['Genotyp', 'Gesamtheit oder Kombination der Erbanlagen'],
  ['Phänotyp', 'äußeres Erscheinungsbild'],
  ['Rückkreuzung', 'Kreuzung mit einem reinerbig rezessiven Partner'],
]);
const A = aussagen([
  'Aa ist heterozygot.',
  'Rezessive Merkmale können eine Generation überspringen.',
  'Die Mendelschen Regeln sind statistische Regeln.',
  'Alle Nachkommen von AA und aa sind Aa.',
  'Bei der Rückkreuzung verwendet man einen reinerbig rezessiven Partner.',
], [
  ['Dominante Merkmale kommen immer häufiger vor als rezessive.', 'Dominant heißt nur, dass sich das Allel durchsetzt. Sechs Finger sind dominant und trotzdem selten.'],
  ['Hat ein Paar mit Aa und Aa vier Kinder, ist genau eines aa.', 'Jedes Kind hat unabhängig eine Wahrscheinlichkeit von 25 Prozent. Es kann keines oder auch alle betreffen.'],
  ['Der Genotyp ist das, was man sieht.', 'Das ist der Phänotyp. Der Genotyp sind die Allele.'],
  ['Zwei Eltern mit rezessivem Merkmal können Kinder mit dem dominanten Merkmal bekommen.', 'Beide Eltern sind aa und geben nur a weiter. Bei einem einzelnen Gen sind alle Kinder aa.'],
]);
export default {
  einstieg: 'Ein Mönch zählte im Klostergarten Zehntausende Erbsen und fand Regeln, die bis heute gelten.',
  abschnitte: [
    { titel: 'Die Fachsprache', teile: [
      'Von jedem Gen besitzt du zwei Ausführungen, die **Allele**. Sind beide gleich, bist du **reinerbig** (homozygot), sonst **mischerbig** (heterozygot). Ein **dominantes** Allel setzt sich durch und wird groß geschrieben. Ein **rezessives** zeigt sich nur, wenn es doppelt vorliegt.',
      'Der **Genotyp** nennt die Allele (Aa), der **Phänotyp** das sichtbare Merkmal (gelb).',
    ] },
    { titel: 'Die drei Regeln', teile: [
      { art: 'tabelle', kopf: ['Regel', 'Aussage', 'Beispiel'], zeilen: [['1. **Uniformitätsregel**', 'Kreuzt man zwei reinerbige Eltern, die sich in einem Merkmal unterscheiden, sind alle Nachkommen (F1) gleich.', 'gelb (AA) x grün (aa) ergibt nur gelb (Aa)'], ['2. **Spaltungsregel**', 'Kreuzt man die F1 untereinander, spaltet sich das Merkmal in der F2 im Verhältnis 3 : 1 auf.', 'Aa x Aa ergibt 3 gelb : 1 grün'], ['3. **Unabhängigkeitsregel**', 'Zwei Merkmale werden unabhängig voneinander vererbt, wenn ihre Gene auf verschiedenen Chromosomen liegen.', 'F2 im Verhältnis 9 : 3 : 3 : 1']] },
      { art: 'modul', id: 'kreuzung', titel: 'Kreuzungsquadrat', text: 'Wähle die Eltern und lies das Ergebnis ab. Mit „100 Nachkommen“ siehst du den Zufall.' },
      { art: 'merke', text: 'Aa x Aa ergibt im Genotyp 1 AA : 2 Aa : 1 aa und im Phänotyp 3 : 1.' },
      'Beim **unvollständig dominanten** (intermediären) Erbgang mischen sich die Merkmale: Rote und weiße Wunderblumen ergeben rosa Nachkommen, in der F2 rot : rosa : weiß = 1 : 2 : 1.',
    ] },
    { titel: 'Die Rückkreuzung', teile: [
      'Ist eine gelbe Erbse AA oder Aa? Kreuze sie mit einer grünen (aa). Entstehen auch grüne Nachkommen, war sie mischerbig.',
      { art: 'beispiel', aufgabe: 'Schwarzes Fell (B) ist dominant über braunes (b). Zwei schwarze Hunde haben einen braunen Welpen. Welche Genotypen haben die Eltern?', schritte: ['Der Welpe ist braun, also bb.', 'Je ein b stammt von Mutter und Vater.', 'Beide Eltern sind schwarz, besitzen also auch B.', 'Beide sind Bb.'] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Dominante Merkmale kommen immer häufiger vor als rezessive.', richtig: 'Dominant heißt nur, dass sich das Allel durchsetzt. Sechs Finger sind dominant und trotzdem selten.' },
      { art: 'irrtum', falsch: 'Hat ein Paar mit Aa und Aa vier Kinder, ist genau eines aa.', richtig: 'Jedes Kind hat unabhängig eine Wahrscheinlichkeit von 25 Prozent. Es kann keines oder auch alle betreffen.' },
    ] },
  ],
  versuche: [
    { titel: 'Erbgang mit Münzen', frage: 'Wie genau trifft das Verhältnis 3 : 1 zu?', material: ['2 Münzen', 'Tabelle'], schritte: ['Jede Münze steht für einen Elternteil Aa: Kopf ist A, Zahl ist a.', 'Wirf beide zusammen und notiere den Genotyp.', 'Führe erst 8, dann 40 Würfe durch.', 'Sammelt die Ergebnisse der Klasse.', 'Berechne jeweils das Verhältnis der Phänotypen.'], beobachtung: 'Bei 8 Würfen weicht das Verhältnis oft stark ab, bei allen Würfen der Klasse liegt es nahe bei 3 : 1.', auswertung: ['Die Mendelschen Regeln geben Wahrscheinlichkeiten an. Je mehr Nachkommen, desto genauer treffen sie zu.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Aa x Aa ergibt im Genotyp 1 AA : 2 Aa : 1 aa und im Phänotyp 3 : 1.'] }] },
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
        { art: 'sortieren', frage: 'Reinerbig oder mischerbig?', gruppen: { reinerbig: ['AA', 'aa', 'BB'], mischerbig: ['Aa', 'Bb'] } },
        { art: 'zuordnen', frage: 'Was bedeutet es?', paare: [['Genotyp', 'Aa'], ['Phänotyp', 'gelbe Erbse'], ['F1', 'erste Tochtergeneration'], ['P', 'Elterngeneration']] },
        mendel(1),
        A.eine,
      ],
      mittel: [
        mendel(2),
        { frage: 'Eine rosa Wunderblume (rw) wird mit einer weißen (ww) gekreuzt. Welche Nachkommen entstehen?', richtig: 'rosa und weiß im Verhältnis 1 : 1', falsch: ['nur rosa', 'rot und weiß im Verhältnis 1 : 1', 'rot, rosa und weiß im Verhältnis 1 : 2 : 1'] },
        A.mehrere,
      ],
      schwer: [
        mendel(3),
        { art: 'offen', frage: 'Du besitzt ein schwarzes Meerschweinchen (Schwarz ist dominant). Wie findest du heraus, ob es reinerbig ist?', muster: 'Rückkreuzung mit einem weißen Tier (aa). Ist auch nur ein Jungtier weiß, war das schwarze mischerbig. Sind viele Jungtiere alle schwarz, ist es sehr wahrscheinlich reinerbig. Ein kleiner Wurf reicht nicht für eine sichere Aussage.' },
        { art: 'offen', frage: 'Mendel zählte in der F2 6022 gelbe und 2001 grüne Samen. Prüfe das Verhältnis und erkläre die kleine Abweichung.', muster: '6022 : 2001 ist etwa 3,01 : 1, also fast genau 3 : 1. Welche Keimzellen sich treffen, ist Zufall. Bei 8023 Samen gleicht sich der Zufall weitgehend aus.' },
        A.berichtige,
      ] },
  ],
};
