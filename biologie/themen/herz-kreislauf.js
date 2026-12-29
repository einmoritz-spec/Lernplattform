import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { herz } from '../generatoren.js';
const B = begriffe([
  ['Vorhof', 'Raum des Herzens, der das ankommende Blut aufnimmt'],
  ['Herzkammer', 'Raum des Herzens, der das Blut in die Arterien pumpt'],
  ['Arterie', 'Blutgefäß, das vom Herzen wegführt'],
  ['Vene', 'Blutgefäß, das zum Herzen führt'],
  ['Kapillare', 'feinstes Blutgefäß, in dem Stoffe ausgetauscht werden'],
  ['Hämoglobin', 'roter Blutfarbstoff, der Sauerstoff bindet'],
  ['Systole', 'Phase, in der sich die Herzkammern zusammenziehen'],
  ['Diastole', 'Phase, in der sich die Herzkammern füllen'],
  ['Blutplättchen', 'Zellbruchstücke, die bei der Blutgerinnung helfen'],
]);
const A = aussagen([
  'Die linke Herzkammer hat die dickste Muskelwand.',
  'Rote Blutkörperchen transportieren Sauerstoff.',
  'Venenklappen verhindern, dass Blut zurückfließt.',
  'In den Kapillaren werden Stoffe ausgetauscht.',
  'Die Lungenarterie führt sauerstoffarmes Blut.',
], [
  ['Arterien enthalten immer sauerstoffreiches Blut.', 'Die Lungenarterie führt sauerstoffarmes Blut. Entscheidend ist die Richtung: vom Herzen weg.'],
  ['Venen enthalten blaues Blut.', 'Blut ist immer rot, ohne viel Sauerstoff ist es dunkelrot. Blau erscheinen Venen nur durch die Haut.'],
  ['Das Herz liegt ganz links im Körper.', 'Es liegt fast in der Mitte des Brustkorbs, die Spitze zeigt nach links.'],
  ['Weiße Blutkörperchen transportieren Sauerstoff.', 'Sie wehren Krankheitserreger ab. Sauerstoff transportieren die roten.'],
]);
export default {
  einstieg: 'Dein Herz schlägt etwa 100 000 Mal am Tag und macht nie Pause.',
  abschnitte: [
    { titel: 'Das Herz', teile: [
      bild('herz', 'Herz im Längsschnitt, vom Betrachter aus gesehen'),
      'Das **Herz** ist ein Hohlmuskel, etwa so groß wie eine Faust. Die **Herzscheidewand** trennt es in zwei Pumpen. Jede hat einen **Vorhof** und eine **Herzkammer**. **Herzklappen** wirken wie Ventile. „Rechts“ und „links“ sind immer vom Menschen aus gemeint, dem das Herz gehört.',
      { art: 'tabelle', kopf: ['Phase', 'Kammern', 'Klappen'], zeilen: [['**Diastole**', 'erschlaffen, füllen sich aus den Vorhöfen', 'Segelklappen offen, Taschenklappen zu'], ['**Systole**', 'ziehen sich zusammen, pressen Blut in die Arterien', 'Segelklappen zu, Taschenklappen offen']] },
    ] },
    { titel: 'Zwei Kreisläufe', teile: [
      bild('kreislauf', 'Lungen- und Körperkreislauf'),
      'Im **Lungenkreislauf** pumpt die rechte Hälfte Blut zur Lunge, dort nimmt es Sauerstoff auf. Im **Körperkreislauf** pumpt die linke Hälfte es in den ganzen Körper.',
      { art: 'tabelle', kopf: ['Gefäß', 'Aufgabe', 'Bau'], zeilen: [['Arterie', 'führt vom Herzen weg', 'dicke, elastische Wand'], ['Vene', 'führt zum Herzen hin', 'dünnere Wand, Venenklappen'], ['Kapillare', 'Stoffaustausch mit den Zellen', 'Wand nur eine Zelle dick']] },
      { art: 'merke', text: 'Arterien führen vom Herzen weg, Venen zum Herzen hin. Ob das Blut viel Sauerstoff enthält, ist dafür egal.' },
    ] },
    { titel: 'Woraus Blut besteht', teile: [
      { art: 'tabelle', kopf: ['Bestandteil', 'Aufgabe'], zeilen: [['Blutplasma (etwa 55 %)', 'transportiert Nährstoffe, Kohlenstoffdioxid, Hormone, Wärme'], ['rote Blutkörperchen', 'binden Sauerstoff am roten Farbstoff **Hämoglobin**'], ['weiße Blutkörperchen', 'bekämpfen Krankheitserreger'], ['Blutplättchen', 'helfen bei der Blutgerinnung']] },
    ] },
    { titel: 'Gesund bleiben', teile: [
      bild('arterie-verengt', 'Arterie mit Ablagerungen'),
      'Bei **Arteriosklerose** lagern sich Fett und Kalk in Arterien ab. Verstopft ein Herzkranzgefäß, kommt es zum **Herzinfarkt**. Rauchen, Bewegungsmangel, hoher Blutdruck und fettreiches Essen erhöhen das Risiko.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Arterien enthalten immer sauerstoffreiches Blut.', richtig: 'Die Lungenarterie führt sauerstoffarmes Blut. Entscheidend ist die Richtung: vom Herzen weg.' },
      { art: 'irrtum', falsch: 'Venen enthalten blaues Blut.', richtig: 'Blut ist immer rot, ohne viel Sauerstoff ist es dunkelrot. Blau erscheinen Venen nur durch die Haut.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Arterien führen vom Herzen weg, Venen zum Herzen hin. Ob das Blut viel Sauerstoff enthält, ist dafür egal.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('herz', 6),
        besch('kreislauf', 6),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('herz', 6),
        besch('kreislauf', 6),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('herz', 9, 3),
        besch('kreislauf', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welche Aufgabe hat der Blutbestandteil?', paare: [['rote Blutkörperchen', 'Sauerstoff transportieren'], ['weiße Blutkörperchen', 'Erreger abwehren'], ['Blutplättchen', 'Wunden verschließen'], ['Blutplasma', 'Nährstoffe transportieren']] },
        { frage: 'Welches Gefäß führt das Blut zum Herzen hin?', richtig: 'Vene', falsch: ['Arterie', 'Aorta', 'Kapillare'] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Verfolge ein rotes Blutkörperchen ab der rechten Herzkammer.', folge: ['rechte Herzkammer', 'Lungenarterie', 'Lungenkapillaren', 'Lungenvene', 'linker Vorhof', 'linke Herzkammer', 'Aorta'] },
        herz(1),
        { frage: 'Warum ist die Wand der linken Herzkammer dicker?', richtig: 'Sie muss das Blut durch den ganzen Körper pumpen.', falsch: ['Sie enthält mehr Blut.', 'Sie liegt näher an der Lunge.', 'Sie ist älter.'] },
        A.mehrere,
      ],
      schwer: [
        herz(2),
        { art: 'offen', frage: 'Bei manchen Babys hat die Herzscheidewand ein Loch. Erkläre, warum sie schneller erschöpft sind.', muster: 'Durch das Loch vermischt sich sauerstoffreiches mit sauerstoffarmem Blut, oder ein Teil fließt zurück in den Lungenkreislauf. Der Körper bekommt pro Herzschlag weniger Sauerstoff, das Herz muss mehr arbeiten.' },
        { art: 'offen', frage: 'Im Höhentraining bildet der Körper mehr rote Blutkörperchen. Welcher Vorteil und welche Gefahr ergeben sich?', muster: 'Vorteil: Mehr Hämoglobin kann mehr Sauerstoff zu den Muskeln bringen, die Ausdauer steigt. Gefahr: Das Blut wird dickflüssiger, das Herz muss stärker pumpen, und es können sich leichter Blutgerinnsel bilden.' },
        A.berichtige,
      ] },
  ],
};
