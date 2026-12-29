import { aussagen, begriffe, bild } from '../helfer.js';
import { chromosomen } from '../generatoren.js';
const B = begriffe([
  ['Mitose', 'Kernteilung, bei der zwei Kerne mit gleicher Erbinformation entstehen'],
  ['Meiose', 'zwei Teilungen, bei denen haploide Keimzellen entstehen'],
  ['Interphase', 'Zeit zwischen zwei Teilungen, in der sich die DNA verdoppelt'],
  ['homologe Chromosomen', 'Paar gleich gebauter Chromosomen von Mutter und Vater'],
  ['Keimzelle', 'Eizelle oder Spermium'],
  ['Crossing-over', 'Austausch von Stücken zwischen homologen Chromosomen'],
  ['Rekombination', 'Neukombination der Erbanlagen'],
  ['Zygote', 'befruchtete Eizelle'],
]);
const A = aussagen([
  'Nach der Mitose haben beide Zellen denselben Chromosomensatz.',
  'Bei der Meiose gibt es zwei Teilungen.',
  'Homologe Chromosomen trennen sich in der ersten Reifeteilung.',
  'Die Meiose findet in Hoden und Eierstöcken statt.',
  'Durch die Befruchtung wird der Chromosomensatz wieder diploid.',
], [
  ['Geschwister bekommen je die Hälfte derselben Gene und sind darum gleich.', 'Jede Keimzelle enthält eine andere Zufallsauswahl. Nur eineiige Zwillinge haben fast dieselbe DNA.'],
  ['In der Interphase ruht die Zelle.', 'Sie wächst, arbeitet und verdoppelt ihre DNA.'],
  ['Bei der Mitose halbiert sich die Zahl der Chromosomen.', 'Sie bleibt gleich. Halbiert wird sie bei der Meiose.'],
  ['Bei der Meiose entstehen zwei gleiche Zellen.', 'Es entstehen vier haploide, genetisch verschiedene Zellen.'],
]);
export default {
  einstieg: 'Aus einer einzigen befruchteten Eizelle entstanden alle Zellen deines Körpers. Für Eizellen und Spermien braucht es dagegen eine ganz andere Teilung.',
  abschnitte: [
    { titel: 'Mitose: zwei gleiche Zellen', teile: [
      'Vorher verdoppelt sich die DNA in der **Interphase**.',
      bild('mitose-2', 'Prophase: Die Chromosomen verkürzen sich, die Kernhülle löst sich auf.'),
      bild('mitose-3', 'Metaphase: Die Chromosomen ordnen sich in der Mitte an.'),
      bild('mitose-4', 'Anaphase: Die Chromatiden werden zu den Polen gezogen.'),
      bild('mitose-5', 'Telophase und Zellteilung: Zwei Kerne entstehen, die Zelle teilt sich.'),
      'Beide Tochterzellen haben denselben Chromosomensatz wie die Mutterzelle. So wächst der Körper und ersetzt alte Zellen.',
    ] },
    { titel: 'Meiose: vier verschiedene Zellen', teile: [
      bild('meiose', 'Bei der Meiose entstehen aus einer diploiden vier haploide Zellen.'),
      { art: 'liste', nummern: true, punkte: ['**Erste Reifeteilung:** Homologe Chromosomen legen sich zu Paaren zusammen und werden getrennt. Der Chromosomensatz halbiert sich.', '**Zweite Reifeteilung:** Die Chromatiden werden getrennt.'] },
      { art: 'tabelle', kopf: ['Merkmal', 'Mitose', 'Meiose'], zeilen: [['Ort', 'Körperzellen', 'Hoden und Eierstöcke'], ['Zahl der Teilungen', '1', '2'], ['Tochterzellen', '2, diploid, gleich', '4, haploid, verschieden'], ['Aufgabe', 'Wachstum, Erneuerung', 'Bildung der Keimzellen']] },
      'Bei der Frau entsteht aus jeder Mutterzelle nur eine große Eizelle, die übrigen Kerne gehen als Polkörper zugrunde.',
    ] },
    { titel: 'Neue Kombinationen', teile: [
      'Welches Chromosom eines Paares in welche Keimzelle gelangt, ist Zufall. Bei 23 Paaren gibt es 2²³, also über acht Millionen Möglichkeiten. Das heißt **interchromosomale Rekombination**. Zusätzlich tauschen homologe Chromosomen Stücke aus (**Crossing-over**).',
      { art: 'merke', text: 'Die Mitose erhält die Erbinformation, die Meiose halbiert den Satz und mischt neu.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Geschwister bekommen je die Hälfte derselben Gene und sind darum gleich.', richtig: 'Jede Keimzelle enthält eine andere Zufallsauswahl. Nur eineiige Zwillinge haben fast dieselbe DNA.' },
      { art: 'irrtum', falsch: 'In der Interphase ruht die Zelle.', richtig: 'Sie wächst, arbeitet und verdoppelt ihre DNA.' },
    ] },
  ],
  versuche: [
    { titel: 'Rekombination mit Streichhölzern', frage: 'Wie viele verschiedene Keimzellen entstehen aus drei Chromosomenpaaren?', material: ['6 Papierstreifen (2 lange', '2 mittlere', '2 kurze', 'je einer rot und einer blau)', 'Münze', 'Tabelle'], schritte: ['Rot steht für die Chromosomen der Mutter, Blau für die des Vaters.', 'Lege die drei Paare nebeneinander.', 'Wirf für jedes Paar die Münze: Kopf heißt Rot in die Keimzelle, Zahl heißt Blau.', 'Notiere die Kombination, zum Beispiel rot, blau, blau.', 'Wiederhole 40-mal und zähle, wie oft jede Kombination vorkommt.'], beobachtung: 'Es treten acht Kombinationen auf, jede ungefähr gleich oft.', auswertung: ['Für jedes Paar gibt es zwei Möglichkeiten, also 2 · 2 · 2 = 8. Beim Menschen sind es 2²³. Abweichungen von der gleichen Häufigkeit entstehen durch Zufall und werden bei mehr Würfen kleiner.'] },
    { titel: 'Mitosestadien in der Wurzelspitze', material: ['Fertigpräparat einer Wurzelspitze der Küchenzwiebel', 'Mikroskop'], schritte: ['Suche bei kleiner Vergrößerung die Zone dicht hinter der Spitze.', 'Stelle auf 400-fache Vergrößerung.', 'Zähle in 100 Zellen, wie viele in welcher Phase sind.', 'Zeichne je eine Zelle jeder Phase.'], beobachtung: 'Die meisten Zellen sind in der Interphase, unter den Teilungsstadien überwiegt die Prophase.', auswertung: ['Je länger eine Phase dauert, desto mehr Zellen findet man darin.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Die Mitose erhält die Erbinformation, die Meiose halbiert den Satz und mischt neu.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne die Phasen der Mitose.', folge: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'] },
        { art: 'sortieren', frage: 'Mitose oder Meiose?', gruppen: { Mitose: ['Hautzellen erneuern sich', 'zwei gleiche Zellen', 'Wachstum'], Meiose: ['Spermien entstehen', 'vier haploide Zellen'] } },
        { art: 'zuordnen', frage: 'Was geschieht in der Phase?', paare: [['Metaphase', 'Chromosomen liegen in der Mitte'], ['Anaphase', 'Chromatiden wandern zu den Polen'], ['Interphase', 'DNA wird verdoppelt']] },
        A.eine,
      ],
      mittel: [
        chromosomen(1),
        { frage: 'Warum muss sich der Chromosomensatz bei der Bildung der Keimzellen halbieren?', richtig: 'Sonst würde er sich in jeder Generation verdoppeln.', falsch: ['Sonst wären Keimzellen zu schwer.', 'Weil Eizellen keinen Kern haben.', 'Weil nur die Hälfte der Gene gebraucht wird.'] },
        { art: 'zahl', frage: 'Eine Fruchtfliege hat vier Chromosomenpaare. Wie viele verschiedene Keimzellen sind durch die zufällige Verteilung möglich?', wert: 16, einheit: 'Keimzellen', tol: 0.001, weg: ['Für jedes Paar gibt es zwei Möglichkeiten.', '2 · 2 · 2 · 2 = 16'] },
        A.mehrere,
      ],
      schwer: [
        chromosomen(2),
        { art: 'offen', frage: 'Blattläuse vermehren sich im Sommer ungeschlechtlich, im Herbst geschlechtlich. Welchen Vorteil hat jede Form?', muster: 'Im Sommer ist genug Nahrung da. Ohne Partnersuche entstehen schnell viele gleiche Nachkommen. Im Herbst ändern sich die Bedingungen. Durch Meiose und Befruchtung entstehen verschiedene Nachkommen, von denen einige mit neuen Bedingungen zurechtkommen.' },
        { art: 'offen', frage: 'In einer Wurzelspitze zählst du unter 200 Zellen 180 in der Interphase, 12 in der Prophase, 4 in der Meta-, 1 in der Ana- und 3 in der Telophase. Deute die Zahlen.', muster: 'Die Zahl der Zellen entspricht etwa der Dauer der Phase. 90 Prozent der Zeit verbringt die Zelle in der Interphase. Die Prophase ist mit 6 Prozent die längste Teilungsphase, die Anaphase mit 0,5 Prozent die kürzeste.' },
        A.berichtige,
      ] },
  ],
};
