import { aussagen, begriffe, besch, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { frage: 'Unter dem Mikroskop siehst du eckige Zellen mit Zellkern und großer Vakuole, aber ohne grüne Körnchen. Woher stammen sie wahrscheinlich?', richtig: 'aus einer Zwiebel', falsch: ['aus der Mundschleimhaut', 'aus einem Buchenblatt', 'aus einem Bakterium'] },
        { frage: 'Welche Bestandteile findest du in einer Muskelzelle?', richtig: ['Zellkern', 'Mitochondrien', 'Zellmembran'], falsch: ['Chloroplasten', 'Zellwand'] },
        { art: 'zuordnen', frage: 'Ordne den Teilen einer Fabrik das Zellorganell zu.', paare: [['Leitung mit Bauplänen', 'Zellkern'], ['Kraftwerk', 'Mitochondrium'], ['Werkstor mit Kontrolle', 'Zellmembran'], ['Solaranlage', 'Chloroplast']] },
        A.mehrere,
      ],
      schwer: [
        { frage: 'Welche Zelle enthält vermutlich besonders viele Mitochondrien?', richtig: 'eine Herzmuskelzelle', falsch: ['eine verhornte Hautzelle', 'eine Fettzelle', 'ein rotes Blutkörperchen'], erkl: 'Der Herzmuskel arbeitet ununterbrochen und braucht sehr viel Energie.' },
        { art: 'offen', frage: 'Welke Salatblätter werden in Wasser wieder knackig, ein Stück Fleisch nicht. Erkläre das mit dem Bau der Zellen.', muster: 'Pflanzenzellen nehmen Wasser in die Vakuole auf. Sie drückt von innen gegen die feste Zellwand, das Blatt wird straff. Tierzellen haben weder eine große Vakuole noch eine Zellwand, gegen die ein Druck aufgebaut werden könnte.' },
        { art: 'offen', frage: 'Das Augentierchen Euglena hat Chloroplasten, kann aber im Dunkeln auch Nährstoffe aufnehmen. Ist es autotroph oder heterotroph?', muster: 'Beides ist möglich, man nennt das mixotroph. Im Licht stellt es Nährstoffe durch Fotosynthese selbst her, dann ist es autotroph. Im Dunkeln nimmt es Nährstoffe auf und lebt heterotroph. Es zeigt, dass die Einteilung in Pflanzen und Tiere bei Einzellern an Grenzen stößt.' },
        A.berichtige,
      ] },
  ],
};
