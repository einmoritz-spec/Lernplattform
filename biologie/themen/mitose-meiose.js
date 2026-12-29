import { aussagen, begriffe, bild } from '../helfer.js';
import { chromosomen } from '../generatoren.js';
import { balken, linien } from '../diagramm.js';
const M = {
  menge: linien({ titel: 'DNA-Menge in einer Zelle bei der Keimzellbildung', modell: true, x: 'Zeit in Stunden', y: 'DNA-Menge (relativ)', reihen: [['eine Zelle', [[0, 2], [4, 2], [10, 4], [16, 4], [17, 2], [20, 2], [21, 1], [24, 1]]]] }),
  gift: balken({ titel: 'Wurzelspitzen ohne und mit Colchicin', modell: true, y: 'Zellen von 200', namen: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], reihen: [['Kontrolle', [16, 6, 3, 5]], ['mit Colchicin', [17, 42, 0, 0]]] }),
};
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
      { art: 'modul', id: 'phasen', titel: 'Mitose Schritt für Schritt', text: 'Tippe die Phasen nacheinander an.' },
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
        { frage: 'In welchem Organ des Menschen findet Meiose statt?', richtig: 'im Hoden', falsch: ['in der Leber', 'in der Haut', 'im Gehirn'], erkl: 'Die Meiose dient der Bildung der Keimzellen und läuft nur in Hoden und Eierstöcken ab.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei der Befruchtung verschmelzen zwei {haploide} Keimzellen zu einer {diploiden} Zygote.', dazu: ['identischen', 'dreifachen'] },
        { art: 'zuordnen', frage: 'Ordne jedem Vorgang seine Teilung zu.', paare: [['Wunde in der Haut heilt', 'Mitose'], ['homologe Chromosomen werden getrennt', 'erste Reifeteilung'], ['Chromatiden werden auf Keimzellen verteilt', 'zweite Reifeteilung']] },
        A.eine,
      ],
      mittel: [
        chromosomen(1),
        { frage: 'Warum muss sich der Chromosomensatz bei der Bildung der Keimzellen halbieren?', richtig: 'Sonst würde er sich in jeder Generation verdoppeln.', falsch: ['Sonst wären Keimzellen zu schwer.', 'Weil Eizellen keinen Kern haben.', 'Weil nur die Hälfte der Gene gebraucht wird.'] },
        { art: 'zahl', frage: 'Eine Fruchtfliege hat vier Chromosomenpaare. Wie viele verschiedene Keimzellen sind durch die zufällige Verteilung möglich?', wert: 16, einheit: 'Keimzellen', tol: 0.001, weg: ['Für jedes Paar gibt es zwei Möglichkeiten.', '2 · 2 · 2 · 2 = 16'] },
        { art: 'zahl', frage: 'Eine Körperzelle des Hundes hat 78 Chromosomen. Wie viele Chromosomenpaare legen sich in der ersten Reifeteilung zusammen?', wert: 39, einheit: 'Paare', tol: 0.001, weg: ['Je zwei homologe Chromosomen bilden ein Paar.', '78 : 2 = 39'] },
        { frage: 'Aus einer befruchteten Eizelle entstehen durch Mitosen zwei getrennte Embryonen. Was gilt für die beiden Kinder?', richtig: 'Sie haben fast dieselbe Erbinformation.', falsch: ['Sie teilen im Mittel die Hälfte der Allele.', 'Sie haben jeweils nur den halben Satz.', 'Sie können verschiedenen Geschlechts sein.'], erkl: 'Die Mitose gibt die Erbinformation unverändert weiter, es sind eineiige Zwillinge.' },
        { art: 'sortieren', frage: 'Was mischt die Erbanlagen neu, was nicht?', gruppen: { 'sorgt für neue Kombinationen': ['Crossing-over', 'zufällige Verteilung der Chromosomen', 'Befruchtung'], 'gibt unverändert weiter': ['Mitose einer Hautzelle', 'Bildung eines Ablegers'] } },
        A.mehrere,
      ],
      schwer: [
        chromosomen(2),
        { art: 'offen', frage: 'Blattläuse vermehren sich im Sommer ungeschlechtlich, im Herbst geschlechtlich. Welchen Vorteil hat jede Form?', muster: 'Im Sommer ist genug Nahrung da. Ohne Partnersuche entstehen schnell viele gleiche Nachkommen. Im Herbst ändern sich die Bedingungen. Durch Meiose und Befruchtung entstehen verschiedene Nachkommen, von denen einige mit neuen Bedingungen zurechtkommen.' },
        { art: 'offen', frage: 'In einer Wurzelspitze zählst du unter 200 Zellen 180 in der Interphase, 12 in der Prophase, 4 in der Meta-, 1 in der Ana- und 3 in der Telophase. Deute die Zahlen.', muster: 'Die Zahl der Zellen entspricht etwa der Dauer der Phase. 90 Prozent der Zeit verbringt die Zelle in der Interphase. Die Prophase ist mit 6 Prozent die längste Teilungsphase, die Anaphase mit 0,5 Prozent die kürzeste.' },
        { art: 'zahl', frage: 'Eine Art hat 3 Chromosomenpaare, und alle Chromosomen von Mutter und Vater sind unterscheidbar. Wie viele verschiedene Chromosomen-Kombinationen kann ein Kind der beiden ohne Crossing-over erhalten?', wert: 64, einheit: '', tol: 0.001, weg: ['Jeder Elternteil kann $2^3 = 8$ verschiedene Keimzellen bilden.', '8 · 8 = 64'] },
        { frage: 'In der ersten Reifeteilung wandern beide Chromosomen 21 zum selben Pol. Die zweite verläuft normal. Welche Keimzellen entstehen?', richtig: 'zwei mit 24 und zwei mit 22 Chromosomen', falsch: ['eine mit 25 und drei mit 22 Chromosomen', 'zwei mit 23 und zwei mit 24 Chromosomen', 'vier mit je 24 Chromosomen'], erkl: 'Eine Tochterzelle erhält beide Chromosomen 21, die andere keines, und beide teilen sich dann normal.' },
        { art: 'offen', frage: 'Ein Züchter vermehrt eine besonders aromatische Erdbeere über Ausläufer statt über Samen. Begründe sein Vorgehen mit der Art der Zellteilung.', muster: 'Ausläufer entstehen allein durch Mitosen. Die Tochterpflanzen haben deshalb dieselbe Erbinformation wie die Mutterpflanze, das Aroma bleibt erhalten. Samen entstehen nach Meiose und Befruchtung. Dabei werden die Anlagen neu kombiniert, und viele Nachkommen hätten das Aroma nicht mehr.', punkte: ['Mitose erhält Erbinformation', 'Meiose und Befruchtung kombinieren neu', 'Folge für das Merkmal'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'In welchem Zeitraum wird die DNA verdoppelt?', richtig: 'zwischen Stunde 4 und Stunde 10', falsch: ['zwischen Stunde 10 und Stunde 16', 'zwischen Stunde 16 und Stunde 17', 'zwischen Stunde 20 und Stunde 21'], erkl: 'Nur in diesem Abschnitt steigt die DNA-Menge von 2 auf 4.', bild: M.menge },
        { art: 'zahl', frage: 'Lies ab: Wie groß ist die relative DNA-Menge bei Stunde 24?', wert: 1, einheit: '', tol: 0.001, weg: ['Ab Stunde 21 liegt die Kurve bei 1.'], bild: M.menge },
        { frage: 'Welches Stadium ist mit Colchicin viel häufiger als in der Kontrolle?', richtig: 'die Metaphase', falsch: ['die Prophase', 'die Anaphase', 'die Telophase'], erkl: 'Der Wert steigt von 6 auf 42 Zellen.', bild: M.gift },
      ],
      mittel: [
        { frage: 'Was geschieht zwischen Stunde 16 und Stunde 17?', richtig: 'Die homologen Chromosomen werden getrennt.', falsch: ['Die Chromatiden werden getrennt.', 'Die DNA wird ein zweites Mal verdoppelt.', 'Die Keimzelle wird gerade befruchtet.'], erkl: 'Der erste Abfall von 4 auf 2 gehört zur ersten Reifeteilung.', bild: M.menge },
        { art: 'zahl', frage: 'Wie viele der 200 Zellen der Kontrolle befinden sich nicht in einem der vier Teilungsstadien?', wert: 170, einheit: 'Zellen', tol: 0.001, weg: ['Teilungsstadien: 16 + 6 + 3 + 5 = 30', '200 − 30 = 170'], bild: M.gift },
        { frage: 'Welche Wirkung von Colchicin passt zu den Werten?', richtig: 'Die Chromatiden werden nicht auseinandergezogen.', falsch: ['Die Chromosomen werden nicht mehr verkürzt und dick.', 'Die Zellen beginnen gar keine Teilung mehr.', 'Die Zellen teilen sich schneller als sonst.'], erkl: 'Die Zellen erreichen die Metaphase, aber keine kommt in Anaphase oder Telophase.', bild: M.gift },
      ],
      schwer: [
        { frage: 'Woran erkennst du, dass die Kurve eine Meiose und keine Mitose zeigt?', richtig: 'zwei Halbierungen ohne Verdopplung dazwischen', falsch: ['eine Verdopplung vor der ersten Halbierung', 'ein langer Abschnitt mit gleicher DNA-Menge', 'eine Halbierung nach Ende der Verdopplung'], erkl: 'Bei der Mitose folgt auf eine Verdopplung nur eine Halbierung, die Menge bleibt dann bei 2.', bild: M.menge },
        { art: 'zahl', frage: 'Eine Spermienzelle mit der DNA-Menge von Stunde 24 befruchtet eine Eizelle mit derselben Menge. Welche DNA-Menge hat die Zygote vor ihrer ersten Mitose nach der Verdopplung?', wert: 4, einheit: '', tol: 0.001, weg: ['Bei der Befruchtung ergibt 1 + 1 = 2.', 'Die Verdopplung ergibt 4.'], bild: M.menge },
        { art: 'offen', frage: 'Beurteile, ob der Versuch sicher zeigt, dass Colchicin die Ursache ist. Nenne dazu Bedingungen, die in beiden Ansätzen gleich sein müssen, und eine Verbesserung.', muster: 'Die Kontrolle ermöglicht den Vergleich. Das Ergebnis ist aber nur aussagekräftig, wenn Zwiebelsorte, Temperatur, Dauer, Wasser und untersuchte Wurzelzone gleich sind, sodass sich nur das Colchicin unterscheidet. Zur Absicherung sollte man mehrere Wurzeln von mehreren Zwiebeln auswerten. Dann fallen Zufälle weniger ins Gewicht.', punkte: ['nur eine Variable verändern', 'konstante Bedingungen nennen', 'Wiederholung'], bild: M.gift },
      ] },
  ],
};
