import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  schwelle: linien({ titel: 'Hörschwelle bei zwei Personen', modell: true, x: 'Frequenz in Kilohertz', y: 'leisester hörbarer Pegel in dB', reihen: [['15 Jahre', [[1, 5], [2, 5], [4, 5], [8, 10], [12, 15], [16, 25]]], ['65 Jahre', [[1, 15], [2, 20], [4, 35], [8, 55], [12, 75], [16, 90]]]] }),
  dauer: tabelle({ titel: 'Lärm am Ohr: Richtwerte je Tag', modell: true, kopf: ['Pegel in dB', 'höchstens je Tag'], zeilen: [['85', '8 Stunden'], ['88', '4 Stunden'], ['91', '2 Stunden'], ['94', '1 Stunde'], ['100', '15 Minuten']] }),
};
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
        { frage: 'Welche drei Knöchelchen liegen im Mittelohr?', richtig: 'Hammer, Amboss und Steigbügel', falsch: ['Hammer, Schnecke und Amboss', 'Amboss, Bogengang und Steigbügel', 'Trommelfell, Hammer und Amboss'], erkl: 'Diese drei übertragen die Schwingungen vom Trommelfell zur Schnecke.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Das Ohr wandelt Schall in {Erregung} um. Der {Hörnerv} leitet diese zum Gehirn.', dazu: ['Luftdruck', 'Sehnerv'] },
        { art: 'sortieren', frage: 'Schallaufnahme oder Gleichgewicht?', gruppen: { 'Hören': ['Schnecke', 'Trommelfell', 'Gehörknöchelchen'], Gleichgewicht: ['Bogengänge', 'Vorhofsäckchen'] } },
        A.eine,
      ],
      mittel: [
        { frage: 'Beim Start eines Flugzeugs drückt es im Ohr, nach dem Schlucken ist es weg. Warum?', richtig: 'Die Ohrtrompete öffnet sich und gleicht den Druck aus.', falsch: ['Das Trommelfell wird dicker.', 'Die Schnecke entleert sich.', 'Der Gehörgang schließt sich.'] },
        { frage: 'Warum wird dir beim Lesen im Auto schlecht?', richtig: 'Das Auge meldet Ruhe, das Gleichgewichtsorgan Bewegung.', falsch: ['Das Ohr hört zu wenig.', 'Die Buchstaben bewegen sich.', 'Der Magen steuert das Gleichgewicht.'] },
        { frage: 'Was haben Auge und Ohr gemeinsam?', richtig: ['Sie wandeln einen Reiz in Erregung um.', 'Sie sind über Nerven mit dem Gehirn verbunden.'], falsch: ['Beide haben eine Linse.', 'Beide reagieren auf Schall.'] },
        { frage: 'Du drehst dich lange im Kreis und bleibst stehen. Warum scheint sich die Welt weiterzudrehen?', richtig: 'Die Flüssigkeit in den Bogengängen bewegt sich noch.', falsch: ['Die Flüssigkeit in der Schnecke ist ausgelaufen.', 'Die Gehörknöchelchen schwingen noch lange nach.', 'Die Ohrtrompete bleibt nach der Drehung offen.'], erkl: 'Die träge Flüssigkeit strömt weiter und biegt die Sinneszellen ab, obwohl der Körper schon steht.' },
        { frage: 'Womit schützt du bei einem Konzert dein Gehör?', richtig: ['Gehörschutz tragen', 'Abstand zu den Boxen halten'], falsch: ['Watte erst danach einsetzen', 'langsam an Lautstärke gewöhnen'], erkl: 'Schutz wirkt nur, wenn er während der Belastung den Pegel am Ohr senkt. Gewöhnen kann sich eine Haarsinneszelle nicht.' },
        { art: 'zuordnen', frage: 'Welcher Schaden führt zu welcher Folge?', paare: [['Loch im Trommelfell', 'Schall wird schlechter aufgenommen'], ['zerstörte Haarsinneszellen', 'Bewegung wird nicht zu Erregung'], ['verletzter Hörnerv', 'Erregung erreicht das Gehirn nicht'], ['verstopfte Ohrtrompete', 'Druck wird nicht ausgeglichen']] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ältere Menschen hören zuerst hohe Töne schlechter. Erkläre das mit dem Bau der Schnecke.', muster: 'Hohe Töne werden am Anfang der Schnecke verarbeitet. Dort kommen alle Schwingungen vorbei, die Haarsinneszellen werden also am stärksten beansprucht. Sie sterben im Lauf des Lebens zuerst ab und wachsen nicht nach.' },
        { art: 'offen', frage: 'Ein Cochlea-Implantat reizt den Hörnerv direkt mit Strom. Welchen Menschen hilft es, welchen nicht?', muster: 'Es hilft, wenn die Haarsinneszellen geschädigt sind, der Hörnerv aber funktioniert, denn es ersetzt die Umwandlung von Schall in Erregung. Ist der Hörnerv zerstört, kann das Signal nicht zum Gehirn gelangen. Dann hilft es nicht.' },
        { frage: 'Ein Mensch hört eine Stimmgabel vor dem Ohr kaum, aber gut, wenn ihr Stiel auf dem Schädelknochen hinter dem Ohr steht. Wo liegt der Schaden wohl?', richtig: 'im Gehörgang oder Mittelohr', falsch: ['in den Haarsinneszellen', 'im Hörnerv zum Gehirn', 'im Hörzentrum des Großhirns'], erkl: 'Über den Knochen erreicht die Schwingung die Schnecke direkt. Schnecke und Nerv arbeiten also, die Übertragung davor ist gestört.' },
        { frage: 'Eine Person ist auf einem Ohr taub. Was fällt ihr schwerer?', richtig: ['die Richtung eines Rufs bestimmen', 'ein Gespräch im Lärm verfolgen'], falsch: ['tiefe von hohen Tönen unterscheiden', 'Drehungen des Körpers wahrnehmen'], erkl: 'Richtung und Trennung von Stimme und Lärm nutzen den Vergleich beider Ohren. Tonhöhe erkennt jede Schnecke für sich.' },
        { art: 'zahl', frage: 'Schall legt in Luft 340 m in einer Sekunde zurück. Eine Quelle steht seitlich, sodass der Weg zum fernen Ohr 17 cm länger ist. Wie viele Millisekunden kommt der Schall dort später an?', wert: 0.5, einheit: 'ms', tol: 0.04, weg: ['0,17 m : 340 m/s = 0,0005 s', '0,0005 s = 0,5 ms'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viele Dezibel muss ein Ton von 8 Kilohertz für die 65-jährige Person mindestens haben?', wert: 55, einheit: 'dB', tol: 0.0182, weg: ['Wert der oberen Kurve bei 8 Kilohertz ablesen'], bild: M.schwelle },
        { frage: 'Wie lange sollte man höchstens am Tag bei 94 dB bleiben?', richtig: '1 Stunde', falsch: ['2 Stunden', '4 Stunden', '15 Minuten'], erkl: 'In der Tabelle steht bei 94 dB 1 Stunde.', bild: M.dauer },
        { frage: 'Bei welcher Frequenz unterscheiden sich die beiden Personen am stärksten?', richtig: 'bei 16 Kilohertz', falsch: ['bei 1 Kilohertz', 'bei 4 Kilohertz', 'bei 8 Kilohertz'], erkl: 'Dort liegen 90 dB und 25 dB am weitesten auseinander.', bild: M.schwelle },
      ],
      mittel: [
        { frage: 'Ein Klingelton hat 12 Kilohertz und 40 dB. Wer hört ihn?', richtig: 'nur die 15-jährige Person', falsch: ['nur die 65-jährige Person', 'beide Personen gleich gut', 'keine der beiden Personen'], erkl: 'Die Schwelle liegt bei 15 dB für die junge und bei 75 dB für die alte Person.', bild: M.schwelle },
        { art: 'zahl', frage: 'Um wie viele Dezibel steigt der Pegel, wenn sich die erlaubte Zeit von 8 Stunden auf 2 Stunden verkürzt?', wert: 6, einheit: 'dB', tol: 0.001, weg: ['85 dB erlauben 8 Stunden, 91 dB erlauben 2 Stunden', '91 minus 85 = 6'], bild: M.dauer },
        { frage: 'Mia hört täglich 30 Minuten Musik mit 100 dB. Wie ist das zu bewerten?', richtig: 'Es ist doppelt so lang wie höchstens empfohlen.', falsch: ['Es ist halb so lang wie höchstens empfohlen.', 'Es liegt genau an der empfohlenen Grenze.', 'Es ist unbedenklich, da es unter 1 Stunde liegt.'], erkl: 'Bei 100 dB nennt die Tabelle 15 Minuten.', bild: M.dauer },
      ],
      schwer: [
        { art: 'zahl', frage: 'Setze das Muster der Tabelle fort: Wie viele Minuten wären bei 103 dB höchstens empfohlen?', wert: 7.5, einheit: 'min', tol: 0.0133, weg: ['Je 3 dB mehr halbiert sich die Zeit', '100 dB: 15 min, 103 dB: 7,5 min'], bild: M.dauer },
        { frage: 'Welche Aussagen lassen sich mit dem Diagramm begründen?', richtig: ['Im Alter fehlen vor allem die hohen Töne.', 'Für die 65-Jährige muss es überall lauter sein.'], falsch: ['Die 65-Jährige hört bei 16 Kilohertz gar nichts.', 'Allein das Alter hat ihren Verlust verursacht.'], erkl: 'Ihre Schwelle liegt überall höher, besonders bei hohen Frequenzen. Bei 90 dB hört sie den höchsten Ton noch, und Lärm kann mitgewirkt haben.', bild: M.schwelle },
        { art: 'offen', frage: 'Jemand folgert aus den beiden Kurven: „Jeder 65-Jährige hört schlechter als jeder 15-Jährige.“ Prüfe diese Behauptung und plane eine bessere Untersuchung.', muster: 'Die Kurven stammen von nur zwei Personen und erlauben keine allgemeine Aussage. Einzelne Menschen unterscheiden sich stark, etwa durch Lärm oder Krankheiten. Man sollte viele Personen beider Altersgruppen unter gleichen Bedingungen testen, mit derselben Technik in einem ruhigen Raum, und Mittelwerte sowie Streuung vergleichen. Auch Lärmbelastung sollte man erfragen.', punkte: ['nur zwei Personen', 'große Gruppen', 'gleiche Messbedingungen', 'andere Ursachen erfassen'], bild: M.schwelle },
      ] },
  ],
};
