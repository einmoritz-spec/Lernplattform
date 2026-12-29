import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { tabelle } from '../diagramm.js';
const M = {
  drei: tabelle({ titel: 'Drei unbekannte Zellen', modell: true, kopf: ['Bestandteil', 'Zelle A', 'Zelle B', 'Zelle C'], zeilen: [['Zellkern', 'ja', 'ja', 'ja'], ['Zellwand', 'ja', 'nein', 'ja'], ['große Vakuole', 'ja', 'nein', 'ja'], ['Chloroplasten', 'ja', 'nein', 'nein']] }),
};
const B = begriffe([
  ['Zelle', 'kleinste lebende Einheit aller Lebewesen'],
  ['Zellkern', 'enthält das Erbgut und steuert die Zelle'],
  ['Zellmembran', 'dünne Haut, die die Zelle begrenzt und den Stoffaustausch regelt'],
  ['Zellwand', 'feste Hülle der Pflanzenzelle aus Zellulose'],
  ['Vakuole', 'mit Zellsaft gefüllter Raum in der Pflanzenzelle'],
  ['Chloroplast', 'grünes Organell, in dem die Fotosynthese abläuft'],
  ['Mitochondrium', 'Organell, das durch Zellatmung Energie bereitstellt'],
  ['autotroph', 'in der Lage, Nährstoffe selbst aus energiearmen Stoffen herzustellen'],
  ['heterotroph', 'auf Nährstoffe anderer Lebewesen angewiesen'],
]);
const A = aussagen([
  'Alle Lebewesen bestehen aus Zellen.',
  'Tierzellen haben keine Zellwand.',
  'Auch Pflanzenzellen haben Mitochondrien.',
  'Zellen einer Wurzel enthalten keine Chloroplasten.',
  'Pflanzenzellen haben eine Zellmembran und eine Zellwand.',
], [
  ['Pflanzenzellen haben Chloroplasten statt Mitochondrien.', 'Pflanzenzellen haben beides. Sie betreiben Fotosynthese und Zellatmung.'],
  ['Die Zellwand ersetzt bei Pflanzen die Zellmembran.', 'Die Zellmembran liegt innen an der Zellwand. Pflanzenzellen haben beide.'],
  ['Jede Pflanzenzelle ist grün.', 'Nur Zellen mit Chloroplasten sind grün, zum Beispiel nicht die der Wurzel.'],
  ['Große Tiere haben größere Zellen als kleine.', 'Sie haben vor allem mehr Zellen, nicht größere.'],
]);
export default {
  einstieg: 'Vom Regenwurm bis zur Eiche: Alle Lebewesen bestehen aus Zellen. Trotzdem sehen ihre Zellen verschieden aus.',
  abschnitte: [
    { titel: 'Die Tierzelle', teile: [
      bild('tierzelle-einfach', 'Tierische Zelle, aufgeschnitten'),
      'Die **Zelle** ist der kleinste Baustein, der alle Merkmale des Lebens zeigt. Kleine Funktionsteile in der Zelle heißen **Zellorganellen**.',
    ] },
    { titel: 'Die Pflanzenzelle', teile: [
      bild('pflanzenzelle', 'Pflanzenzelle, aufgeschnitten'),
      'Pflanzenzellen haben zusätzlich eine **Zellwand**, eine große **Vakuole** und in grünen Teilen **Chloroplasten**.',
      { art: 'tabelle', kopf: ['Bestandteil', 'Aufgabe', 'Tierzelle', 'Pflanzenzelle'], zeilen: [['Zellkern', 'enthält das Erbgut, steuert', 'ja', 'ja'], ['Zellmembran', 'begrenzt, lässt nur bestimmte Stoffe durch', 'ja', 'ja'], ['Zellplasma', 'Grundmasse, hier laufen viele Vorgänge ab', 'ja', 'ja'], ['Mitochondrien', 'Zellatmung, stellen Energie bereit', 'ja', 'ja'], ['Zellwand', 'Form und Festigkeit', 'nein', 'ja'], ['Vakuole', 'speichert Wasser und Stoffe, stützt durch Druck', 'höchstens kleine', 'groß'], ['Chloroplasten', 'Fotosynthese', 'nein', 'in grünen Teilen']] },
      { art: 'merke', text: 'Beide Zelltypen haben Zellkern, Zellmembran, Zellplasma und Mitochondrien. Nur Pflanzenzellen haben Zellwand, große Vakuole und Chloroplasten.' },
    ] },
    { titel: 'Wie sich Zellen ernähren', teile: [
      'Zellen mit Chloroplasten stellen aus energiearmen Stoffen und Licht selbst Nährstoffe her. Sie sind **autotroph**. Tierzellen und Pilze müssen Nährstoffe aufnehmen, sie sind **heterotroph**. Auch Wurzelzellen haben keine Chloroplasten. Sie werden von den Blättern versorgt.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Pflanzenzellen haben Chloroplasten statt Mitochondrien.', richtig: 'Pflanzenzellen haben beides. Sie betreiben Fotosynthese und Zellatmung.' },
      { art: 'irrtum', falsch: 'Die Zellwand ersetzt bei Pflanzen die Zellmembran.', richtig: 'Die Zellmembran liegt innen an der Zellwand. Pflanzenzellen haben beide.' },
    ] },
  ],
  versuche: [
    { titel: 'Eigene Zellen ansehen', material: ['Holzspatel', 'Objektträger', 'Deckglas', 'Methylenblau', 'Pipette', 'Mikroskop'], schritte: ['Streiche mit dem Holzspatel leicht über die Innenseite deiner Wange.', 'Verteile den Abstrich in einem Tropfen Wasser auf dem Objektträger.', 'Gib einen kleinen Tropfen Methylenblau dazu und lege das Deckglas auf.', 'Mikroskopiere und zeichne zwei Zellen.'], beobachtung: 'Die Zellen sind unregelmäßig rundlich, liegen einzeln oder in Gruppen und haben einen blauen Punkt in der Mitte.', auswertung: ['Der blaue Punkt ist der gefärbte Zellkern. Eine Zellwand fehlt, deshalb haben die Zellen keine feste, eckige Form.'], sicherheit: 'Nur den eigenen Abstrich benutzen. Spatel und Gläser danach desinfizieren oder in den vorgesehenen Abfall geben.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Beide Zelltypen haben Zellkern, Zellmembran, Zellplasma und Mitochondrien. Nur Pflanzenzellen haben Zellwand, große Vakuole und Chloroplasten.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('tierzelle-einfach', 4),
        besch('pflanzenzelle', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('tierzelle-einfach'),
        besch('pflanzenzelle'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('tierzelle-einfach', 9, 3),
        besch('pflanzenzelle', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Wo kommt es vor?', gruppen: { 'nur in Pflanzenzellen': ['Zellwand', 'Chloroplast', 'große Vakuole'], 'in beiden': ['Zellkern', 'Zellmembran', 'Mitochondrium'] } },
        { frage: 'Welches Organell enthält das Erbgut?', richtig: 'Zellkern', falsch: ['Vakuole', 'Zellwand', 'Chloroplast'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Pflanzen sind {autotroph}, denn ihre {Chloroplasten} stellen mit Licht Nährstoffe her.', dazu: ['heterotroph', 'Mitochondrien'] },
        { frage: 'Welches Organell stellt durch Zellatmung Energie bereit?', richtig: 'Mitochondrium', falsch: ['Chloroplast', 'Vakuole', 'Zellkern'], erkl: 'In den Mitochondrien läuft die Zellatmung ab.' },
        { art: 'zuordnen', frage: 'Welche Aufgabe hat der Bestandteil?', paare: [['Zellwand', 'gibt Form und Festigkeit'], ['Zellmembran', 'regelt den Stoffaustausch'], ['Vakuole', 'speichert Zellsaft'], ['Chloroplast', 'betreibt Fotosynthese']] },
        { frage: 'Welche Bestandteile haben Tierzellen und Pflanzenzellen?', richtig: ['Zellkern', 'Zellplasma', 'Zellmembran'], falsch: ['Zellwand', 'Chloroplasten'], erkl: 'Zellwand und Chloroplasten kommen bei Tieren nicht vor.' },
        { frage: 'Welche Zelle hat keine Zellwand?', richtig: 'nur Zelle B', falsch: ['nur Zelle A', 'nur Zelle C', 'Zelle A und C'], erkl: 'In der Zeile Zellwand steht nur bei Zelle B ein Nein.', bild: M.drei },
        A.eine,
      ],
      mittel: [
        { frage: 'Unter dem Mikroskop siehst du eckige Zellen mit Zellkern und großer Vakuole, aber ohne grüne Körnchen. Woher stammen sie wahrscheinlich?', richtig: 'aus einer Zwiebel', falsch: ['aus der Mundschleimhaut', 'aus einem Buchenblatt', 'aus einem Bakterium'] },
        { frage: 'Welche Bestandteile findest du in einer Muskelzelle?', richtig: ['Zellkern', 'Mitochondrien', 'Zellmembran'], falsch: ['Chloroplasten', 'Zellwand'] },
        { art: 'zuordnen', frage: 'Ordne den Teilen einer Fabrik das Zellorganell zu.', paare: [['Leitung mit Bauplänen', 'Zellkern'], ['Kraftwerk', 'Mitochondrium'], ['Werkstor mit Kontrolle', 'Zellmembran'], ['Solaranlage', 'Chloroplast']] },
        { frage: 'Du untersuchst Zellen aus der Wurzel einer Möhrenpflanze, die unter der Erde wächst. Was findest du dort nicht?', richtig: 'Chloroplasten', falsch: ['Mitochondrien', 'einen Zellkern', 'eine Zellwand'], erkl: 'Ohne Licht ist im Boden keine Fotosynthese möglich, Wurzelzellen bilden keine Chloroplasten.' },
        { art: 'sortieren', frage: 'Autotroph oder heterotroph?', gruppen: { autotroph: ['Blattzelle der Buche', 'grüne Alge im Teich'], heterotroph: ['Leberzelle der Maus', 'Hutzelle eines Pilzes'] } },
        { frage: 'Eine Zelle hat eine Zellwand, aber keine Chloroplasten. Von welchen Lebewesen könnte sie stammen?', richtig: ['aus der Wurzel einer Pflanze', 'aus einer Zwiebelschuppe', 'von einem Pilz'], falsch: ['aus der Mundschleimhaut eines Menschen', 'aus dem Muskel eines Fisches'], erkl: 'Tierzellen haben nie eine Zellwand, Pilze und viele Pflanzenzellen ohne Licht haben keine Chloroplasten.' },
        { art: 'zuordnen', frage: 'Ordne jeder Zelle ihre wahrscheinliche Herkunft zu.', paare: [['Zelle A', 'Blatt einer Wasserpest'], ['Zelle B', 'Mundschleimhaut'], ['Zelle C', 'Schuppe einer Küchenzwiebel']], bild: M.drei },
        A.mehrere,
      ],
      schwer: [
        { frage: 'Welche Zelle enthält vermutlich besonders viele Mitochondrien?', richtig: 'eine Herzmuskelzelle', falsch: ['eine verhornte Hautzelle', 'eine Fettzelle', 'ein rotes Blutkörperchen'], erkl: 'Der Herzmuskel arbeitet ununterbrochen und braucht sehr viel Energie.' },
        { art: 'offen', frage: 'Welke Salatblätter werden in Wasser wieder knackig, ein Stück Fleisch nicht. Erkläre das mit dem Bau der Zellen.', muster: 'Pflanzenzellen nehmen Wasser in die Vakuole auf. Sie drückt von innen gegen die feste Zellwand, das Blatt wird straff. Tierzellen haben weder eine große Vakuole noch eine Zellwand, gegen die ein Druck aufgebaut werden könnte.' },
        { art: 'offen', frage: 'Das Augentierchen Euglena hat Chloroplasten, kann aber im Dunkeln auch Nährstoffe aufnehmen. Ist es autotroph oder heterotroph?', muster: 'Beides ist möglich, man nennt das mixotroph. Im Licht stellt es Nährstoffe durch Fotosynthese selbst her, dann ist es autotroph. Im Dunkeln nimmt es Nährstoffe auf und lebt heterotroph. Es zeigt, dass die Einteilung in Pflanzen und Tiere bei Einzellern an Grenzen stößt.' },
        { frage: 'Eine Zimmerpflanze steht eine Woche im dunklen Schrank und lebt weiter. Womit gewinnen ihre Blattzellen in dieser Zeit Energie?', richtig: 'durch Zellatmung mit gespeicherten Stoffen', falsch: ['durch Fotosynthese mit gespeicherten Stoffen', 'durch Aufnahme von Zucker aus der Blumenerde', 'durch Aufnahme von Wärme aus der Zimmerluft'], erkl: 'Ohne Licht gibt es keine Fotosynthese. Die Mitochondrien bauen aber weiter gespeicherte Nährstoffe ab.' },
        { frage: 'Tom behauptet: Alle grünen Lebewesen sind Pflanzen, alle anderen sind Tiere. Welche Beobachtungen widerlegen das?', richtig: ['Das Augentierchen ist ein grüner Einzeller mit Geißel.', 'Pilze haben Zellwände, aber keine Chloroplasten.', 'Die Schuppenwurz ist eine Blütenpflanze ohne Blattgrün.'], falsch: ['Grashalme enthalten sehr viele Chloroplasten.', 'Hunde nehmen ihre Nahrung mit dem Maul auf.'], erkl: 'Die grüne Farbe zeigt nur, ob Chloroplasten vorhanden sind, sie reicht zur Einteilung nicht aus.' },
        { art: 'offen', frage: 'Eine Schülerin sagt: „Pflanzen brauchen keine Mitochondrien, sie haben ja Chloroplasten.“ Widerlege die Aussage.', muster: 'Chloroplasten stellen mit Licht Nährstoffe her. Die Energie für die Lebensvorgänge wird daraus erst durch Zellatmung in den Mitochondrien bereitgestellt. Das ist auch nachts nötig und in Zellen ohne Chloroplasten, etwa in der Wurzel.', punkte: ['Chloroplasten bauen Nährstoffe auf', 'Mitochondrien stellen daraus Energie bereit', 'auch nachts und in der Wurzel nötig'] },
        { frage: 'Welche Zellen aus der Tabelle müssen ihre Nährstoffe von außen erhalten?', richtig: 'die Zellen B und C', falsch: ['nur die Zelle B', 'die Zellen A und C', 'nur die Zelle A'], erkl: 'Ohne Chloroplasten kann eine Zelle keine Nährstoffe selbst herstellen, auch wenn sie eine Zellwand hat.', bild: M.drei },
        A.berichtige,
      ] },
  ],
};
