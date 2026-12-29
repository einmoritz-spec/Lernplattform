import { aussagen, begriffe, besch, bild } from '../helfer.js';
const B = begriffe([
  ['Trommelfell', 'dünne Haut, die durch Schall in Schwingung gerät'],
  ['Gehörknöchelchen', 'Hammer, Amboss und Steigbügel'],
  ['Schnecke', 'flüssigkeitsgefülltes Organ mit den Hörsinneszellen'],
  ['Haarsinneszellen', 'Sinneszellen, die Bewegungen in Erregung umwandeln'],
  ['Bogengänge', 'Teil des Gleichgewichtsorgans, meldet Drehungen'],
  ['Ohrtrompete', 'Verbindung zum Rachen, gleicht den Luftdruck aus'],
  ['Frequenz', 'Zahl der Schwingungen pro Sekunde, bestimmt die Tonhöhe'],
]);
const A = aussagen([
  'Die Gehörknöchelchen verstärken den Schalldruck.',
  'Hohe Töne werden am Anfang der Schnecke wahrgenommen.',
  'Zerstörte Haarsinneszellen wachsen beim Menschen nicht nach.',
  'Die Bogengänge melden Drehbewegungen.',
  'Zum Richtungshören braucht man zwei Ohren.',
], [
  ['Man hört mit der Ohrmuschel.', 'Sie fängt nur den Schall auf. Umgewandelt wird er in der Schnecke, wahrgenommen im Gehirn.'],
  ['An laute Musik gewöhnen sich die Ohren.', 'Was wie Gewöhnung wirkt, ist oft schon ein Hörschaden.'],
  ['Das Gleichgewichtsorgan sitzt im Kleinhirn.', 'Es liegt im Innenohr. Das Kleinhirn wertet seine Signale aus.'],
  ['Tiefe Töne haben eine hohe Frequenz.', 'Tiefe Töne haben eine niedrige, hohe Töne eine hohe Frequenz.'],
]);
export default {
  einstieg: 'Der kleinste Knochen deines Körpers ist etwa 3 mm lang. Ohne ihn würdest du kaum etwas hören.',
  abschnitte: [
    { titel: 'Der Bau', teile: [
      bild('ohr'),
      { art: 'modell', id: 'ohr' },
    ] },
    { titel: 'So hörst du', teile: [
      { art: 'liste', nummern: true, punkte: ['Die Ohrmuschel fängt Schallwellen auf, der Gehörgang leitet sie weiter.', 'Das **Trommelfell** beginnt zu schwingen.', '**Hammer, Amboss und Steigbügel** übertragen die Schwingung und verstärken den Druck etwa 20-fach.', 'In der flüssigkeitsgefüllten **Schnecke** entsteht eine Welle.', '**Haarsinneszellen** werden abgebogen und wandeln die Bewegung in Erregung um.', 'Der **Hörnerv** leitet sie zum Gehirn.'] },
      bild('corti'),
      'Hohe Töne reizen Sinneszellen am Anfang der Schnecke, tiefe an der Spitze. Junge Menschen hören etwa 20 bis 20 000 Hertz.',
      { art: 'merke', text: 'Schallwellen werden zuerst in mechanische Schwingungen und dann in elektrische Erregung umgewandelt.' },
    ] },
    { titel: 'Gleichgewicht', teile: [
      'Drei **Bogengänge** melden Drehungen, zwei **Vorhofsäckchen** Lage und Beschleunigung. Melden Augen und Gleichgewichtsorgan Verschiedenes, wird vielen Menschen übel.',
    ] },
    { titel: 'Lärm macht krank', teile: [
      'Haarsinneszellen wachsen beim Menschen nicht nach. Dauerhafter Lärm ab 85 Dezibel schädigt sie, sehr laute Geräusche sofort. Stelle Kopfhörer höchstens auf 60 Prozent der Lautstärke und mache Hörpausen.',
      { art: 'tabelle', kopf: ['Geräusch', 'Schalldruckpegel'], zeilen: [['Flüstern', '30 dB'], ['Gespräch', '60 dB'], ['starker Straßenverkehr', '80 dB'], ['Konzert, laute Kopfhörer', '100 dB'], ['Schmerzgrenze', 'etwa 120 bis 130 dB']] },
      { art: 'tabelle', kopf: ['Auge', 'Ohr'], zeilen: [['Reiz: Licht', 'Reiz: Schall'], ['Stäbchen und Zapfen', 'Haarsinneszellen'], ['Sehnerv', 'Hörnerv']] },
      'Beide wandeln einen Reiz in elektrische Erregung um, und erst das Gehirn macht daraus eine Wahrnehmung.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Man hört mit der Ohrmuschel.', richtig: 'Sie fängt nur den Schall auf. Umgewandelt wird er in der Schnecke, wahrgenommen im Gehirn.' },
      { art: 'irrtum', falsch: 'An laute Musik gewöhnen sich die Ohren.', richtig: 'Was wie Gewöhnung wirkt, ist oft schon ein Hörschaden.' },
    ] },
  ],
  versuche: [
    { titel: 'Woher kommt das Geräusch?', frage: 'Wie genau kannst du eine Schallquelle orten?', material: ['Schlauch (1 m', 'etwa 1 cm Durchmesser)', 'Lineal', 'Stift'], schritte: ['Markiere die Mitte des Schlauchs und links und rechts davon je 10 Striche im Abstand von 1 cm.', 'Eine Person hält sich die Enden an beide Ohren, der Schlauch liegt hinter ihr.', 'Eine andere klopft leicht an verschiedene Stellen.', 'Die erste Person sagt „links“, „rechts“ oder „Mitte“.'], beobachtung: 'Schon wenige Zentimeter neben der Mitte erkennt man die Seite richtig.', auswertung: ['Der Schall kommt an dem näheren Ohr etwas früher an. Das Gehirn wertet Unterschiede von weniger als einer Zehntausendstelsekunde aus. Dafür braucht man zwei Ohren.'], sicherheit: 'Nur leicht klopfen, nie in den Schlauch rufen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Schallwellen werden zuerst in mechanische Schwingungen und dann in elektrische Erregung umgewandelt.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('ohr', 6),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('ohr', 6),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('ohr', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne den Weg des Schalls.', folge: ['Gehörgang', 'Trommelfell', 'Gehörknöchelchen', 'Schnecke', 'Hörnerv', 'Gehirn'] },
        { art: 'zuordnen', frage: 'Welche Aufgabe hat der Teil?', paare: [['Trommelfell', 'schwingt mit dem Schall'], ['Schnecke', 'wandelt Schwingungen in Erregung um'], ['Bogengänge', 'melden Drehungen'], ['Ohrtrompete', 'gleicht den Druck aus']] },
        { frage: 'Was geschieht mit zerstörten Haarsinneszellen?', richtig: 'Sie wachsen nicht nach.', falsch: ['Sie erholen sich über Nacht.', 'Sie werden zu Zapfen.', 'Sie werden durch Musik trainiert.'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Beim Start eines Flugzeugs drückt es im Ohr, nach dem Schlucken ist es weg. Warum?', richtig: 'Die Ohrtrompete öffnet sich und gleicht den Druck aus.', falsch: ['Das Trommelfell wird dicker.', 'Die Schnecke entleert sich.', 'Der Gehörgang schließt sich.'] },
        { frage: 'Warum wird dir beim Lesen im Auto schlecht?', richtig: 'Das Auge meldet Ruhe, das Gleichgewichtsorgan Bewegung.', falsch: ['Das Ohr hört zu wenig.', 'Die Buchstaben bewegen sich.', 'Der Magen steuert das Gleichgewicht.'] },
        { frage: 'Was haben Auge und Ohr gemeinsam?', richtig: ['Sie wandeln einen Reiz in Erregung um.', 'Sie sind über Nerven mit dem Gehirn verbunden.'], falsch: ['Beide haben eine Linse.', 'Beide reagieren auf Schall.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ältere Menschen hören zuerst hohe Töne schlechter. Erkläre das mit dem Bau der Schnecke.', muster: 'Hohe Töne werden am Anfang der Schnecke verarbeitet. Dort kommen alle Schwingungen vorbei, die Haarsinneszellen werden also am stärksten beansprucht. Sie sterben im Lauf des Lebens zuerst ab und wachsen nicht nach.' },
        { art: 'offen', frage: 'Ein Cochlea-Implantat reizt den Hörnerv direkt mit Strom. Welchen Menschen hilft es, welchen nicht?', muster: 'Es hilft, wenn die Haarsinneszellen geschädigt sind, der Hörnerv aber funktioniert, denn es ersetzt die Umwandlung von Schall in Erregung. Ist der Hörnerv zerstört, kann das Signal nicht zum Gehirn gelangen. Dann hilft es nicht.' },
        A.berichtige,
      ] },
  ],
};
