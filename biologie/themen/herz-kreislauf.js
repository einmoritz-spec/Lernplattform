import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { herz } from '../generatoren.js';
import { balken } from '../diagramm.js';
const M = {
  fluss: balken({ titel: 'Durchblutung in Ruhe und beim Sport', modell: true, y: 'Blut in Liter pro Minute', namen: ['Muskeln', 'Gehirn', 'Magen und Darm', 'Haut'], reihen: [['in Ruhe', [1, 0.8, 1.4, 0.4]], ['beim Sport', [18, 0.8, 0.6, 1.8]]] }),
};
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
      { art: 'modul', id: 'herzschlag', titel: 'Das Herz schlägt', text: 'Starte und beobachte, wann welche Klappen offen sind.' },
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
        { frage: 'Welcher Bestandteil des Blutes hilft beim Verschließen von Wunden?', richtig: 'die Blutplättchen', falsch: ['die roten Blutkörperchen', 'die weißen Blutkörperchen', 'das Hämoglobin'], erkl: 'Blutplättchen sind für die Gerinnung wichtig.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Phase, in der sich die Herzkammern zusammenziehen, heißt {Systole}. Die Phase, in der sie sich füllen, heißt {Diastole}.', dazu: ['Arterie', 'Vorhof'] },
        { art: 'sortieren', frage: 'Arterie, Vene oder Kapillare?', gruppen: { Arterie: ['dicke elastische Wand', 'führt vom Herzen weg'], Vene: ['hat Venenklappen', 'führt zum Herzen hin'], Kapillare: ['Wand eine Zelle dick', 'Ort des Stoffaustauschs'] } },
        { frage: 'Welches Organ wird in Ruhe und beim Sport gleich stark durchblutet?', richtig: 'das Gehirn', falsch: ['die Muskeln', 'Magen und Darm', 'die Haut'], erkl: 'Beim Gehirn sind beide Balken 0,8 Liter lang.', bild: M.fluss },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Verfolge ein rotes Blutkörperchen ab der rechten Herzkammer.', folge: ['rechte Herzkammer', 'Lungenarterie', 'Lungenkapillaren', 'Lungenvene', 'linker Vorhof', 'linke Herzkammer', 'Aorta'] },
        herz(1),
        { frage: 'Warum ist die Wand der linken Herzkammer dicker?', richtig: 'Sie muss das Blut durch den ganzen Körper pumpen.', falsch: ['Sie enthält mehr Blut.', 'Sie liegt näher an der Lunge.', 'Sie ist älter.'] },
        { art: 'zahl', frage: 'Ein Herz schlägt 70-mal pro Minute und pumpt je Schlag 70 ml aus der linken Kammer. Wie viele Liter sind das in einer Minute?', wert: 4.9, einheit: 'l', tol: 0.0102, weg: ['70 · 70 ml = 4900 ml', '4900 ml = 4,9 l'] },
        { frage: 'Nach langem Stillsitzen im Flugzeug sind die Füße dick. Warum hilft Bewegen der Beine?', richtig: 'Die Muskeln drücken das Venenblut herzwärts.', falsch: ['Die Muskeln drücken das Arterienblut fußwärts.', 'Die Venenklappen werden dabei weit offen gestellt.', 'Das Herz macht währenddessen eine längere Pause.'], erkl: 'Arbeitende Muskeln pressen die Venen zusammen, die Klappen verhindern den Rückfluss.' },
        { frage: 'Welche Gefäße führen sauerstoffreiches Blut?', richtig: ['die Lungenvene', 'die Aorta'], falsch: ['die Lungenarterie', 'die obere Hohlvene', 'die untere Hohlvene'], erkl: 'Sauerstoffreich ist das Blut auf dem Weg von der Lunge in den Körper.' },
        { frage: 'Warum wird die Haut beim Sport stärker durchblutet?', richtig: 'So kann der Körper Wärme abgeben.', falsch: ['So kann der Körper Sauerstoff tanken.', 'So kann die Haut Nährstoffe verdauen.', 'So kann die Haut das Blut filtern.'], erkl: 'Arbeitende Muskeln erzeugen Wärme, die über die Haut abgegeben wird.', bild: M.fluss },
        A.mehrere,
      ],
      schwer: [
        herz(2),
        { art: 'offen', frage: 'Bei manchen Babys hat die Herzscheidewand ein Loch. Erkläre, warum sie schneller erschöpft sind.', muster: 'Durch das Loch vermischt sich sauerstoffreiches mit sauerstoffarmem Blut, oder ein Teil fließt zurück in den Lungenkreislauf. Der Körper bekommt pro Herzschlag weniger Sauerstoff, das Herz muss mehr arbeiten.' },
        { art: 'offen', frage: 'Im Höhentraining bildet der Körper mehr rote Blutkörperchen. Welcher Vorteil und welche Gefahr ergeben sich?', muster: 'Vorteil: Mehr Hämoglobin kann mehr Sauerstoff zu den Muskeln bringen, die Ausdauer steigt. Gefahr: Das Blut wird dickflüssiger, das Herz muss stärker pumpen, und es können sich leichter Blutgerinnsel bilden.' },
        { frage: 'Eine Herzklappe zwischen linkem Vorhof und linker Kammer schließt nicht dicht. Was geschieht bei der Systole?', richtig: 'Ein Teil des Blutes fließt zurück in den Vorhof.', falsch: ['Ein Teil des Blutes fließt zurück in die Aorta.', 'Das gesamte Blut gelangt stärker in den Körper.', 'Das Blut strömt direkt in die rechte Herzkammer.'], erkl: 'In der Systole müsste die Segelklappe den Rückweg zum Vorhof verschließen.' },
        { frage: 'Ein Mensch hat zu wenige rote Blutkörperchen. Warum schlägt sein Herz schneller als gewöhnlich?', richtig: 'Das Blut muss öfter kreisen, um genug Sauerstoff zu liefern.', falsch: ['Das Blut ist dicker und muss öfter durch den Körper gepresst werden.', 'Das Herz bildet so die fehlenden Blutkörperchen selbst neu.', 'Das Blut muss weniger Nährstoffe als sonst transportieren.'], erkl: 'Weniger Hämoglobin bindet weniger Sauerstoff je Liter, mehr Umläufe gleichen das teilweise aus.' },
        { art: 'offen', frage: 'Ein Herzkranzgefäß ist verstopft. Erkläre, warum ein Teil des Herzmuskels absterben kann, obwohl das Herz voller Blut ist.', muster: 'Der Herzmuskel wird nicht aus dem Blut in seinen Kammern versorgt, sondern über die Herzkranzgefäße. Ist eines verstopft, bekommen die Zellen dahinter keinen Sauerstoff und keine Nährstoffe. Ohne Energie sterben sie ab.', punkte: ['Versorgung über Herzkranzgefäße', 'Sauerstoffmangel dahinter', 'Zellen sterben ab'] },
        { frage: 'Welche Aussagen lassen sich mit dem Diagramm und deinem Wissen begründen?', richtig: ['Die Muskeln bekommen beim Sport 18-mal so viel Blut.', 'Ein voller Bauch kann beim Sport hinderlich sein.'], falsch: ['Jedes Organ bekommt beim Sport mehr Blut als in Ruhe.', 'Das Gehirn braucht beim Sport kein Blut mehr.', 'Das Herz pumpt beim Sport weniger Blut je Minute.'], erkl: 'Magen und Darm werden beim Sport schwächer durchblutet, die Verdauung stockt dann.', bild: M.fluss },
        A.berichtige,
      ] },
  ],
};
