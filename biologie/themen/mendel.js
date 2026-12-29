import { aussagen, begriffe } from '../helfer.js';
import { mendel } from '../generatoren.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  kreuz: tabelle({ titel: 'Nachkommen von Erbsen mit violetten oder weißen Blüten', modell: true, kopf: ['Kreuzung', 'violett', 'weiß'], zeilen: [['1: violett x weiß', '140', '0'], ['2: violett x violett', '118', '39'], ['3: violett x weiß', '81', '79']] }),
  dihy: balken({ titel: 'F2 bei Erbsen mit zwei Merkmalen', modell: true, y: 'Anzahl Samen', namen: ['gelb rund', 'gelb runzlig', 'grün rund', 'grün runzlig'], reihen: [['F2', [178, 63, 59, 20]]] }),
};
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
        { frage: 'Welcher Genotyp ist heterozygot?', richtig: 'Bb', falsch: ['BB', 'bb', 'B'], erkl: 'Heterozygot bedeutet, dass zwei verschiedene Allele vorliegen.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Ein {rezessives} Allel zeigt sich im Phänotyp nur, wenn es {doppelt} vorliegt.', dazu: ['dominantes', 'einfach'] },
        { art: 'zuordnen', frage: 'Ordne jeder Kreuzung ihren Namen oder ihr Ergebnis zu.', paare: [['AA x aa', 'F1 ist uniform'], ['Aa x Aa', 'F2 spaltet 3 : 1 auf'], ['Aa x aa', 'Rückkreuzung mit 1 : 1']] },
        A.eine,
      ],
      mittel: [
        mendel(2),
        { frage: 'Eine rosa Wunderblume (rw) wird mit einer weißen (ww) gekreuzt. Welche Nachkommen entstehen?', richtig: 'rosa und weiß im Verhältnis 1 : 1', falsch: ['nur rosa', 'rot und weiß im Verhältnis 1 : 1', 'rot, rosa und weiß im Verhältnis 1 : 2 : 1'] },
        { frage: 'Bei Tomaten ist Rot (R) dominant über Gelb (r). Zwei rote Pflanzen haben 200 rote und keine gelben Nachkommen. Welche Folgerung ist am besten begründet?', richtig: 'Ein Elternteil ist höchstwahrscheinlich RR.', falsch: ['Beide Eltern sind ganz sicher reinerbig RR.', 'Beide Eltern sind höchstwahrscheinlich mischerbig Rr.', 'Alle Nachkommen sind ganz sicher RR.'], erkl: 'Bei Rr x Rr wären unter 200 Nachkommen auch gelbe zu erwarten, RR x Rr ergibt aber nur rote.' },
        { art: 'zahl', frage: 'Zwei rosa Wunderblumen werden gekreuzt, es entstehen 240 Nachkommen. Wie viele rosa Pflanzen erwartest du?', wert: 120, einheit: 'Pflanzen', tol: 0.001, weg: ['Beim intermediären Erbgang gilt rot : rosa : weiß = 1 : 2 : 1.', '240 : 4 · 2 = 120'] },
        { frage: 'Welche Keimzellen kann eine Pflanze mit dem Genotyp AaBB bilden?', richtig: ['AB', 'aB'], falsch: ['Ab', 'Aa', 'BB'], erkl: 'Jede Keimzelle erhält von jedem Gen genau ein Allel, ein b ist nicht vorhanden.' },
        A.mehrere,
      ],
      schwer: [
        mendel(3),
        { art: 'offen', frage: 'Du besitzt ein schwarzes Meerschweinchen (Schwarz ist dominant). Wie findest du heraus, ob es reinerbig ist?', muster: 'Rückkreuzung mit einem weißen Tier (aa). Ist auch nur ein Jungtier weiß, war das schwarze mischerbig. Sind viele Jungtiere alle schwarz, ist es sehr wahrscheinlich reinerbig. Ein kleiner Wurf reicht nicht für eine sichere Aussage.' },
        { art: 'offen', frage: 'Mendel zählte in der F2 6022 gelbe und 2001 grüne Samen. Prüfe das Verhältnis und erkläre die kleine Abweichung.', muster: '6022 : 2001 ist etwa 3,01 : 1, also fast genau 3 : 1. Welche Keimzellen sich treffen, ist Zufall. Bei 8023 Samen gleicht sich der Zufall weitgehend aus.' },
        { frage: 'Kurzes Fell ist bei einer Tierart dominant. Ein kurzhaariges Tier bekommt mit einem langhaarigen sechs kurzhaarige Junge. Welche Aussage ist richtig?', richtig: 'Es ist wahrscheinlich, aber nicht sicher reinerbig.', falsch: ['Es ist damit ganz sicher als reinerbig bewiesen.', 'Es ist wahrscheinlich, aber nicht sicher mischerbig.', 'Das langhaarige Tier muss mischerbig sein.'], erkl: 'Auch ein mischerbiges Tier hätte mit einer kleinen Wahrscheinlichkeit sechsmal das dominante Allel weitergegeben.' },
        { art: 'zahl', frage: 'Zwei mischerbige Meerschweinchen (Ss) bekommen drei Junge. Schwarz (S) ist dominant über Weiß (s). Wie groß ist die Wahrscheinlichkeit, dass alle drei weiß sind? Gib sie als Bruch mit dem Nenner 64 an und nenne den Zähler.', wert: 1, einheit: '', tol: 0.001, weg: ['Jedes Junge ist mit der Wahrscheinlichkeit 1/4 weiß.', '1/4 · 1/4 · 1/4 = 1/64'] },
        { art: 'offen', frage: 'Ein Züchter sagt: „Meine Pflanze zeigt das dominante Merkmal, also gibt sie es an alle Nachkommen weiter.“ Widerlege die Aussage an einem Beispiel.', muster: 'Die Pflanze kann mischerbig sein (Aa). Dann erhält nur die Hälfte der Keimzellen das dominante Allel. Kreuzt man sie mit einer rezessiven Pflanze (aa), ist im Mittel die Hälfte der Nachkommen rezessiv. Die Aussage stimmt nur für reinerbig dominante Pflanzen (AA).', punkte: ['Phänotyp verrät den Genotyp nicht', 'Beispiel Aa x aa', 'Ausnahme AA'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welche Blütenfarbe ist dominant?', richtig: 'violett, da Kreuzung 1 nur violett liefert', falsch: ['weiß, da Kreuzung 3 auch weiß liefert', 'violett, da beide Eltern in 3 violett sind', 'weiß, da in Kreuzung 2 wenige weiß sind'], erkl: 'Haben Eltern verschiedene Merkmale und alle Nachkommen nur eines, ist dieses dominant.', bild: M.kreuz },
        { art: 'zahl', frage: 'Wie viele Pflanzen sind in Kreuzung 2 insgesamt entstanden?', wert: 157, einheit: 'Pflanzen', tol: 0.001, weg: ['118 + 39 = 157'], bild: M.kreuz },
        { frage: 'Welche Kombination kommt am seltensten vor?', richtig: 'grün runzlig', falsch: ['grün rund', 'gelb runzlig', 'gelb rund'], erkl: 'Nur 20 der Samen sind grün und runzlig.', bild: M.dihy },
      ],
      mittel: [
        { frage: 'Welche Genotypen haben die Eltern in Kreuzung 3? (A steht für violett)', richtig: 'Aa und aa', falsch: ['AA und aa', 'Aa und Aa', 'AA und Aa'], erkl: 'Ein Verhältnis von etwa 1 : 1 entsteht, wenn ein mischerbiger auf einen reinerbig rezessiven Elternteil trifft.', bild: M.kreuz },
        { frage: 'Welche Genotypen haben die Eltern in Kreuzung 2? (A steht für violett)', richtig: 'beide Aa', falsch: ['beide AA', 'AA und aa', 'Aa und aa'], erkl: 'Die Nachkommen spalten ungefähr im Verhältnis 3 : 1 auf.', bild: M.kreuz },
        { art: 'zahl', frage: 'Wie viele der Samen sind insgesamt gelb?', wert: 241, einheit: 'Samen', tol: 0.001, weg: ['gelb rund und gelb runzlig: 178 + 63 = 241'], bild: M.dihy },
      ],
      schwer: [
        { frage: 'Welche Aussagen lassen sich aus den Ergebnissen begründen?', richtig: ['Die violette Pflanze aus Kreuzung 1 war vermutlich AA.', 'Weiße Nachkommen von Kreuzung 2 sind aa.', 'Violette Nachkommen von Kreuzung 1 sind Aa.'], falsch: ['Alle violetten Nachkommen von Kreuzung 2 sind Aa.', 'Weiße Pflanzen können ein A verdeckt tragen.'], erkl: 'Bei Aa x Aa sind die violetten Nachkommen AA oder Aa, weiße Pflanzen haben immer aa.', bild: M.kreuz },
        { art: 'zahl', frage: 'Wie viele der 118 violetten Pflanzen aus Kreuzung 2 sind erwartungsgemäß mischerbig? Runde auf ganze Pflanzen.', wert: 79, einheit: 'Pflanzen', tol: 0.0127, weg: ['Unter den violetten Nachkommen ist das Verhältnis AA : Aa = 1 : 2.', '118 · 2 : 3 ≈ 79'], bild: M.kreuz },
        { art: 'offen', frage: 'Gelb und rund sind dominant. Prüfe mit den Zahlen, ob die beiden Merkmale unabhängig voneinander vererbt werden.', muster: 'Bei unabhängiger Vererbung erwartet man in der F2 9 : 3 : 3 : 1. Bei 320 Samen sind das 180, 60, 60 und 20. Die gezählten Werte 178, 63, 59 und 20 liegen sehr nahe daran. Die Abweichungen sind durch Zufall erklärbar, die Daten sprechen für unabhängige Vererbung.', punkte: ['Erwartung 9 : 3 : 3 : 1', 'erwartete Anzahlen berechnen', 'Vergleich und Zufall'], bild: M.dihy },
      ] },
  ],
};
