import { aussagen, begriffe, besch, bild } from '../helfer.js';
const B = begriffe([
  ['Harnstoff', 'Abfallstoff aus dem Abbau von Proteinen'],
  ['Nephron', 'kleinste Filtereinheit der Niere'],
  ['Primärharn', 'Flüssigkeit, die beim Filtern des Blutes entsteht'],
  ['Endharn', 'Urin, der übrig bleibt, nachdem Brauchbares zurückgeholt wurde'],
  ['Harnleiter', 'führt den Urin von der Niere zur Blase'],
  ['Harnröhre', 'führt den Urin aus der Blase nach außen'],
  ['Dialyse', 'künstliche Reinigung des Blutes'],
]);
const A = aussagen([
  'Die Nieren scheiden Harnstoff aus.',
  'Gesunder Urin enthält kaum Glucose.',
  'Aus 180 Litern Primärharn wird nur etwa ein Hundertstel Urin.',
  'Der Harnleiter verbindet Niere und Blase.',
  'Blutzellen gelangen bei Gesunden nicht in den Primärharn.',
], [
  ['Die Blase filtert das Blut.', 'Die Blase speichert nur. Gefiltert wird in den Nieren.'],
  ['Urin besteht aus dem, was man getrunken hat.', 'Getränke gelangen zuerst im Darm ins Blut. Urin wird aus dem Blut gebildet.'],
  ['Harnleiter und Harnröhre sind dasselbe.', 'Der Harnleiter führt von der Niere zur Blase, die Harnröhre von der Blase nach außen.'],
  ['Alles, was in den Primärharn gelangt, wird ausgeschieden.', 'Fast alles Wasser, die Glucose und viele Salze werden zurückgeholt.'],
]);
export default {
  einstieg: 'Alle paar Minuten läuft dein gesamtes Blut einmal durch die Nieren. Sie sind Filter und Sparmeister zugleich.',
  abschnitte: [
    { titel: 'Die Harnorgane', teile: [
      bild('harnwege', 'Nieren und Harnwege'),
      'Beim Abbau von Proteinen entsteht **Harnstoff**. Er ist in großen Mengen giftig und muss hinaus. Das übernehmen vor allem die beiden **Nieren**. Kohlenstoffdioxid verlässt den Körper über die Lunge, Wasser und Salze auch über die Haut.',
    ] },
    { titel: 'So arbeitet die Niere', teile: [
      bild('niere'),
      'Jede Niere enthält etwa eine Million winzige Filtereinheiten, die **Nephronen**.',
      bild('nephron', 'Ein Nephron'),
      { art: 'liste', nummern: true, punkte: ['**Filtern:** Im Nierenkörperchen presst der Blutdruck Wasser und kleine Teilchen durch ein feines Sieb. Es entsteht **Primärharn**, etwa 180 Liter am Tag. Blutzellen und große Proteine bleiben im Blut.', '**Zurückholen:** Im Nierenkanälchen gelangen Glucose, die meisten Salze und fast alles Wasser zurück ins Blut.', '**Ausscheiden:** Übrig bleiben etwa 1,5 Liter **Endharn** (Urin) mit Harnstoff.'] },
      { art: 'merke', text: 'Die Niere filtert zuerst fast alles Kleine heraus und holt dann das Brauchbare zurück.' },
    ] },
    { titel: 'Wenn Nieren versagen', teile: [
      'Bei der **Dialyse** reinigt ein Gerät das Blut, meist dreimal in der Woche für mehrere Stunden. Eine gespendete Niere kann das ersetzen. In Deutschland warten Tausende Menschen darauf. Deshalb ist es sinnvoll, die eigene Entscheidung zur **Organspende** festzuhalten, egal wie sie ausfällt.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Die Blase filtert das Blut.', richtig: 'Die Blase speichert nur. Gefiltert wird in den Nieren.' },
      { art: 'irrtum', falsch: 'Urin besteht aus dem, was man getrunken hat.', richtig: 'Getränke gelangen zuerst im Darm ins Blut. Urin wird aus dem Blut gebildet.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Die Niere filtert zuerst fast alles Kleine heraus und holt dann das Brauchbare zurück.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('harnwege', 4),
        besch('nephron', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('harnwege'),
        besch('nephron'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('harnwege', 9, 3),
        besch('nephron', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne den Weg des Harnstoffs aus dem Körper.', folge: ['Blut', 'Niere', 'Harnleiter', 'Harnblase', 'Harnröhre'] },
        { art: 'sortieren', frage: 'Was bleibt im Blut, was gelangt in den Primärharn?', gruppen: { 'bleibt im Blut': ['rote Blutkörperchen', 'große Proteine'], 'gelangt in den Primärharn': ['Wasser', 'Glucose', 'Harnstoff'] } },
        { frage: 'Welcher Stoff entsteht beim Abbau von Proteinen und muss ausgeschieden werden?', richtig: 'Harnstoff', falsch: ['Glucose', 'Sauerstoff', 'Stärke'] },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Am Tag entstehen 180 l Primärharn und 1,8 l Endharn. Wie viel Prozent des Primärharns werden ausgeschieden?', wert: 1, einheit: '%', tol: 0.05, weg: ['1,8 : 180 = 0,01 = 1 %'] },
        { frage: 'Im Urin eines Patienten findet man viel Glucose. Worauf deutet das hin?', richtig: 'Der Blutzucker ist so hoch, dass die Niere nicht alles zurückholen kann.', falsch: ['Er hat zu wenig getrunken.', 'Die Blase bildet Zucker.', 'Das Filtern ist ausgefallen.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'An einem heißen Tag ist der Urin dunkler und weniger. Erkläre.', muster: 'Durch das Schwitzen verliert der Körper viel Wasser. Die Nieren holen deshalb besonders viel Wasser zurück ins Blut. Die gleiche Menge Abfallstoffe ist in weniger Wasser gelöst, der Urin ist dunkler.' },
        { art: 'offen', frage: 'Schiffbrüchige sollen kein Meerwasser trinken. Die Niere kann höchstens etwa 2 % Salz im Urin erreichen, Meerwasser enthält 3,5 %. Begründe.', muster: 'Um das aufgenommene Salz auszuscheiden, braucht die Niere mehr Wasser, als mit dem Meerwasser getrunken wurde. Der Körper verliert also zusätzlich eigenes Wasser und trocknet schneller aus.' },
        A.berichtige,
      ] },
  ],
};
