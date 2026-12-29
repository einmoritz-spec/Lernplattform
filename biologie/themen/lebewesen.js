import { aussagen, begriffe } from '../helfer.js';
const B = begriffe([
  ['Stoffwechsel', 'Aufnahme, Umwandlung und Abgabe von Stoffen'],
  ['Reizbarkeit', 'Fähigkeit, Reize aufzunehmen und darauf zu reagieren'],
  ['Fortpflanzung', 'Erzeugen von Nachkommen der eigenen Art'],
  ['Entwicklung', 'Veränderung eines Lebewesens im Laufe seines Lebens'],
  ['Wachstum', 'Zunahme an Größe und Masse'],
  ['Biologie', 'Wissenschaft von den Lebewesen'],
  ['Lupe', 'Vergrößerungsglas, das man dicht vor das Auge hält'],
]);
const A = aussagen([
  'Lebewesen haben alle fünf Merkmale gleichzeitig.',
  'Auch Pflanzen reagieren auf Reize.',
  'Eine Kerzenflamme ist kein Lebewesen.',
  'Pflanzen haben einen Stoffwechsel.',
  'Pilze sind Lebewesen.',
], [
  ['Pflanzen leben nicht richtig, weil sie sich nicht bewegen.', 'Pflanzen bewegen Teile ihres Körpers, meist nur sehr langsam. Sie zeigen alle fünf Merkmale.'],
  ['Was sich bewegt, lebt.', 'Ein Auto bewegt sich auch. Erst alle Merkmale zusammen machen ein Lebewesen aus.'],
  ['Eine Wolke lebt, weil sie wächst.', 'Eine Wolke wird zwar größer, hat aber weder Stoffwechsel noch Fortpflanzung.'],
  ['Ein Merkmal genügt, um ein Lebewesen zu erkennen.', 'Erst wenn alle Merkmale zusammen vorliegen, handelt es sich um ein Lebewesen.'],
  ['Ein ruhender Samen ist tot.', 'Im Samen ruht ein lebender Keimling mit sehr langsamem Stoffwechsel.'],
]);
export default {
  einstieg: 'Woran du erkennst, ob etwas lebt, und womit sich die Biologie beschäftigt.',
  abschnitte: [
    { titel: 'Die fünf Merkmale', teile: [
      'Ein Hund lebt, ein Spielzeughund nicht. Bei einer Kerzenflamme ist es schwieriger: Sie bewegt sich, wird größer und braucht Sauerstoff. Sicher ist man erst, wenn **alle** Merkmale zusammen vorliegen.',
      { art: 'tabelle', kopf: ['Merkmal', 'Bedeutung', 'Beispiel Hund'], zeilen: [['Stoffwechsel', 'Stoffe aufnehmen, umwandeln und abgeben', 'frisst, atmet, scheidet Kot und Urin aus'], ['Bewegung', 'sich oder Teile des Körpers aus eigener Kraft bewegen', 'läuft, wedelt'], ['Reizbarkeit', 'Reize aufnehmen und darauf reagieren', 'spitzt bei einem Geräusch die Ohren'], ['Wachstum und Entwicklung', 'größer werden und sich verändern', 'aus dem Welpen wird ein erwachsener Hund'], ['Fortpflanzung', 'Nachkommen der eigenen Art haben', 'bekommt Welpen']] },
      { art: 'merke', text: 'Lebewesen haben alle fünf Merkmale: Stoffwechsel, Bewegung, Reizbarkeit, Wachstum und Entwicklung sowie Fortpflanzung.' },
    ] },
    { titel: 'Auch Pflanzen leben', teile: [
      'Pflanzen laufen nicht weg, bewegen sich aber trotzdem: Gänseblümchen schließen abends ihre Blüten, Sonnenblumenknospen drehen sich mit dem Licht. Sie nehmen Wasser, Mineralstoffe und Kohlenstoffdioxid auf, wachsen und bilden Samen.',
    ] },
    { titel: 'Was die Biologie untersucht', teile: [
      'Biologie ist die Wissenschaft von den Lebewesen. Biologinnen und Biologen beobachten, vergleichen, ordnen und experimentieren. Ein wichtiges Werkzeug ist die **Lupe**: Halte sie dicht vor ein Auge und bewege den Gegenstand heran, bis du ihn scharf siehst.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Pflanzen leben nicht richtig, weil sie sich nicht bewegen.', richtig: 'Pflanzen bewegen Teile ihres Körpers, meist nur sehr langsam. Sie zeigen alle fünf Merkmale.' },
      { art: 'irrtum', falsch: 'Was sich bewegt, lebt.', richtig: 'Ein Auto bewegt sich auch. Erst alle Merkmale zusammen machen ein Lebewesen aus.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Lebewesen haben alle fünf Merkmale: Stoffwechsel, Bewegung, Reizbarkeit, Wachstum und Entwicklung sowie Fortpflanzung.'] }] },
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
        { art: 'zuordnen', frage: 'Ordne jedem Beispiel das passende Merkmal zu.', paare: [['Die Katze frisst eine Maus.', 'Stoffwechsel'], ['Der Igel rollt sich bei Berührung ein.', 'Reizbarkeit'], ['Die Amsel legt Eier.', 'Fortpflanzung'], ['Aus dem Kätzchen wird eine Katze.', 'Wachstum und Entwicklung']] },
        { frage: 'Welcher dieser Gegenstände ist ein Lebewesen?', richtig: 'Moos auf einem Stein', falsch: ['Tropfstein', 'Wolke', 'Roboterhund'], erkl: 'Moos ist eine Pflanze. Tropfstein und Wolke können zwar größer werden, haben aber keinen Stoffwechsel und keine Nachkommen.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Aufnahme, Umwandlung und Abgabe von Stoffen heißt {Stoffwechsel}. Wenn ein Lebewesen auf ein Geräusch reagiert, zeigt es {Reizbarkeit}.', dazu: [] },
        { frage: 'Welches Merkmal zeigt eine Sonnenblume, die sich zum Licht dreht?', richtig: 'Reizbarkeit', falsch: ['Fortpflanzung', 'Stoffwechsel', 'keines'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Eine Kerzenflamme wirkt lebendig. Welche Merkmale von Lebewesen fehlen ihr?', richtig: ['Sie entwickelt sich nicht vom Jungen zum Erwachsenen.', 'Sie nimmt keine Reize auf, auf die sie reagiert.'], falsch: ['Sie braucht keinen Sauerstoff.', 'Sie gibt keine Stoffe ab.'], erkl: 'Die Flamme verbraucht Sauerstoff und gibt Kohlenstoffdioxid und Wasserdampf ab. Das erinnert an Stoffwechsel. Reizbarkeit und Entwicklung fehlen aber.' },
        { frage: 'Eine Zimmerpflanze am Fenster wächst schief zum Licht. Welche Merkmale zeigt sie dabei?', richtig: 'Reizbarkeit und Wachstum', falsch: ['nur Fortpflanzung', 'Fortpflanzung und Bewegung zum Futter', 'keines, das Licht zieht sie an'], erkl: 'Sie nimmt den Reiz Licht auf und reagiert, indem sie ungleichmäßig wächst.' },
        { frage: 'Wie benutzt man eine Lupe richtig?', richtig: 'Lupe dicht ans Auge halten und den Gegenstand heranführen', falsch: ['Lupe auf den Gegenstand legen und weit weg gehen', 'Lupe mit ausgestrecktem Arm halten', 'Lupe gegen die Sonne halten'], erkl: 'Nie mit der Lupe in die Sonne schauen, das verletzt die Augen.' },
        { art: 'sortieren', frage: 'Lebewesen oder nicht?', gruppen: { Lebewesen: ['Flechte am Baum', 'Hefe', 'Koralle'], 'kein Lebewesen': ['Bergkristall', 'Kerzenflamme', 'Wolke'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Samenkorn liegt monatelang trocken in der Tüte. Es wächst nicht und bewegt sich nicht. Lebt es? Begründe.', muster: 'Ja. Im trockenen Samen ruht ein Keimling. Sein Stoffwechsel läuft sehr langsam weiter. Mit Wasser, Luft und Wärme keimt er, wächst und bildet später selbst Samen. Die Merkmale sind also vorhanden, aber zeitweise kaum zu sehen.' },
        { art: 'offen', frage: 'Ein Saugroboter fährt selbst los, weicht Möbeln aus und lädt sich an der Station auf. Prüfe an allen fünf Merkmalen, ob er lebt.', muster: 'Bewegung: ja. Reaktion auf die Umgebung: Er reagiert über Sensoren, das ähnelt der Reizbarkeit. Stoffwechsel: nein, er nimmt nur elektrische Energie auf und wandelt keine Stoffe um. Wachstum und Entwicklung: nein. Fortpflanzung: nein. Weil Merkmale fehlen, ist er kein Lebewesen.' },
        { frage: 'Forscher suchen auf einem fremden Planeten nach Leben. Welcher Fund wäre der beste Hinweis?', richtig: 'Etwas, das Stoffe umsetzt, wächst und Nachkommen bildet', falsch: ['Ein Stein, der sich im Wind bewegt', 'Ein Kristall, der größer wird', 'Ein Gas, das aus dem Boden strömt'] },
        A.berichtige,
      ] },
  ],
};
