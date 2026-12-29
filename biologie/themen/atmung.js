import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { atmen } from '../generatoren.js';
const B = begriffe([
  ['Bronchien', 'Äste der Luftröhre'],
  ['Lungenbläschen', 'kleine Hohlräume, in denen der Gasaustausch stattfindet'],
  ['Zwerchfell', 'wichtigster Atemmuskel, trennt Brust- und Bauchraum'],
  ['Gasaustausch', 'Aufnahme von Sauerstoff und Abgabe von Kohlenstoffdioxid'],
  ['Zellatmung', 'Abbau von Glucose mit Sauerstoff, bei dem Energie bereitgestellt wird'],
  ['Atemfrequenz', 'Zahl der Atemzüge pro Minute'],
  ['Nikotin', 'suchterzeugender Stoff im Tabak'],
]);
const A = aussagen([
  'Die Zellatmung findet in den Mitochondrien statt.',
  'Ausgeatmete Luft enthält noch viel Sauerstoff.',
  'Beim Einatmen senkt sich das Zwerchfell.',
  'Kohlenstoffmonoxid behindert den Sauerstofftransport.',
  'Bei Anstrengung steigt die Atemfrequenz.',
], [
  ['Wir atmen Sauerstoff ein und Kohlenstoffdioxid aus.', 'Wir atmen immer ein Gasgemisch. Die Ausatemluft enthält noch etwa 17 % Sauerstoff und nur 4 % Kohlenstoffdioxid.'],
  ['Die Lunge saugt mit eigenen Muskeln Luft an.', 'Sie hat keine Muskeln dafür. Zwerchfell und Rippenmuskeln vergrößern den Brustraum.'],
  ['Zellatmung findet nur in der Lunge statt.', 'Sie läuft in fast allen Körperzellen ab.'],
  ['Vapes sind harmlos, weil nur Wasserdampf entsteht.', 'Der Dampf enthält Reizstoffe und meist Nikotin, das süchtig macht.'],
]);
export default {
  einstieg: 'Rund 20 000 Mal am Tag holst du Luft. Der Sauerstoff wird in jeder einzelnen Zelle gebraucht.',
  abschnitte: [
    { titel: 'Der Weg der Luft', teile: [
      bild('lunge', 'Lunge mit Luftröhre'),
      'Die Luft strömt durch Nase oder Mund, Rachen und Kehlkopf in die **Luftröhre**. Diese teilt sich in zwei **Bronchien**, die sich immer feiner verzweigen. Die Nase wärmt, befeuchtet und reinigt die Luft.',
      'Die Lunge hat keine eigenen Muskeln. Beim Einatmen senkt sich das **Zwerchfell**, und die Rippenmuskeln heben den Brustkorb. Der Raum wird größer, Luft strömt ein. Beim ruhigen Ausatmen erschlaffen die Muskeln.',
    ] },
    { titel: 'Gasaustausch', teile: [
      bild('lungenblaeschen', 'Lungenbläschen mit Kapillaren'),
      'Etwa 300 bis 500 Millionen **Lungenbläschen** bilden eine Fläche von rund 100 Quadratmetern. Ihre Wand ist hauchdünn. Sauerstoff wandert ins Blut, Kohlenstoffdioxid aus dem Blut in die Luft. Jeder Stoff bewegt sich dabei vom Ort mit höherer zum Ort mit niedrigerer Konzentration.',
      { art: 'tabelle', kopf: ['Gas', 'Einatemluft', 'Ausatemluft'], zeilen: [['Stickstoff', '78 %', '78 %'], ['Sauerstoff', '21 %', 'etwa 17 %'], ['Kohlenstoffdioxid', '0,04 %', 'etwa 4 %']] },
    ] },
    { titel: 'Zellatmung', teile: [
      'In den Mitochondrien der Zellen reagiert Glucose mit Sauerstoff. Dabei wird Energie frei, mit der zum Beispiel Muskeln arbeiten. Ein großer Teil wird zu Wärme.',
      { art: 'formel', tex: '\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O}', text: 'Glucose und Sauerstoff reagieren zu Kohlenstoffdioxid und Wasser, Energie wird frei.' },
      { art: 'merke', text: 'Atmung ist der Gasaustausch in der Lunge. Zellatmung findet in jeder Zelle statt und stellt Energie bereit.' },
    ] },
    { titel: 'Rauchen schadet', teile: [
      '**Teer** verklebt die Flimmerhärchen und fördert Krebs. **Nikotin** macht süchtig und verengt Blutgefäße. **Kohlenstoffmonoxid** besetzt die roten Blutkörperchen, es kommt weniger Sauerstoff an. Auch Vapes enthalten oft Nikotin und reizen die Lunge.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Wir atmen Sauerstoff ein und Kohlenstoffdioxid aus.', richtig: 'Wir atmen immer ein Gasgemisch. Die Ausatemluft enthält noch etwa 17 % Sauerstoff und nur 4 % Kohlenstoffdioxid.' },
      { art: 'irrtum', falsch: 'Die Lunge saugt mit eigenen Muskeln Luft an.', richtig: 'Sie hat keine Muskeln dafür. Zwerchfell und Rippenmuskeln vergrößern den Brustraum.' },
    ] },
  ],
  versuche: [
    { titel: 'Atemfrequenz und Belastung', frage: 'Wie verändern sich Atemfrequenz und Puls nach Belastung?', material: ['Stoppuhr', 'Tabelle', 'Stift', 'Blutdruckmessgerät (wenn vorhanden)'], schritte: ['Setze dich zwei Minuten ruhig hin. Zähle die Atemzüge in einer Minute und miss den Puls am Handgelenk.', 'Mache eine Minute lang Kniebeugen.', 'Miss sofort danach und dann jede Minute, bis die Ruhewerte erreicht sind.', 'Trage die Werte in ein Diagramm ein.'], beobachtung: 'Atemfrequenz und Puls steigen durch die Belastung deutlich an und sinken danach innerhalb einiger Minuten wieder.', auswertung: ['Arbeitende Muskeln brauchen mehr Sauerstoff und Glucose und bilden mehr Kohlenstoffdioxid. Signale aus Gehirn und Muskeln und der Kohlenstoffdioxidgehalt im Blut regeln die Atmung. Trainierte erreichen die Ruhewerte schneller.'], sicherheit: 'Wer krank ist oder Herzprobleme oder Asthma hat, misst nur mit.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Atmung ist der Gasaustausch in der Lunge. Zellatmung findet in jeder Zelle statt und stellt Energie bereit.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('lunge', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('lunge'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('lunge', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne den Weg der eingeatmeten Luft.', folge: ['Nase', 'Kehlkopf', 'Luftröhre', 'Bronchien', 'Lungenbläschen'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei der Zellatmung reagiert {Glucose} mit {Sauerstoff}. Es entstehen Kohlenstoffdioxid und {Wasser}.', dazu: ['Stärke', 'Stickstoff'] },
        { art: 'zuordnen', frage: 'Wie schadet der Stoff im Tabakrauch?', paare: [['Teer', 'fördert Krebs'], ['Nikotin', 'macht süchtig'], ['Kohlenstoffmonoxid', 'verdrängt Sauerstoff im Blut']] },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'In Ruhe atmest du 15-mal pro Minute je 0,5 Liter ein. Wie viel Liter Luft sind das in einer Minute?', wert: 7.5, einheit: 'l', tol: 0.0067, weg: ['15 · 0,5 l = 7,5 l'] },
        atmen(1),
        { frage: 'Warum reicht bei der Mund-zu-Mund-Beatmung die ausgeatmete Luft?', richtig: 'Sie enthält noch etwa 17 % Sauerstoff.', falsch: ['Sie besteht nur aus Sauerstoff.', 'Kohlenstoffdioxid versorgt die Zellen.', 'Sie ist wärmer.'] },
        { frage: 'Was macht die Lungenbläschen gut geeignet für den Gasaustausch?', richtig: ['große Gesamtfläche', 'sehr dünne Wand', 'viele Kapillaren'], falsch: ['dicke Muskelschicht'] },
        A.mehrere,
      ],
      schwer: [
        atmen(2),
        { art: 'offen', frage: 'Vergleiche Zellatmung und Verbrennung einer Kerze: Was ist gemeinsam, was ist verschieden?', muster: 'Gemeinsam: Ein energiereicher Stoff reagiert mit Sauerstoff, es entstehen Kohlenstoffdioxid und Wasser, Energie wird frei. Verschieden: Die Zellatmung läuft in vielen kleinen Schritten mit Enzymen bei 37 °C ab, und ein Teil der Energie wird für die Zelle nutzbar gemacht. Bei der Kerze wird sie schnell als Licht und Wärme frei.' },
        { art: 'offen', frage: 'Bei einem Lungenemphysem platzen die Wände zwischen Lungenbläschen, es entstehen wenige große Blasen. Warum bekommen Betroffene schlecht Luft, obwohl die Lunge groß ist?', muster: 'Viele kleine Bläschen haben zusammen eine viel größere Oberfläche als wenige große. Mit der kleineren Fläche und weniger Kapillaren gelangt weniger Sauerstoff ins Blut.' },
        A.berichtige,
      ] },
  ],
};
