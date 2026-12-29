import { aussagen, begriffe } from '../helfer.js';
const B = begriffe([
  ['Quellung', 'Aufnahme von Wasser durch den trockenen Samen'],
  ['Keimling', 'kleine Pflanze im Samen'],
  ['Keimblätter', 'Teile des Samens, bei der Bohne speichern sie Nährstoffe'],
  ['Ausläufer', 'waagerechter Trieb, an dem neue Pflanzen entstehen'],
  ['Steckling', 'abgeschnittener Pflanzenteil, der Wurzeln bildet'],
  ['Kontrollversuch', 'Ansatz, in dem keine Bedingung verändert wurde'],
  ['ungeschlechtliche Fortpflanzung', 'Entstehung neuer Pflanzen aus Teilen einer Pflanze'],
]);
const A = aussagen([
  'Bohnen brauchen zum Keimen Wasser, Luft und Wärme.',
  'Zuerst durchbricht die Keimwurzel die Samenschale.',
  'Nachkommen aus Stecklingen haben dieselben Erbanlagen wie die Mutterpflanze.',
  'Klettfrüchte werden von Tieren verbreitet.',
  'In einem fairen Versuch ändert man immer nur eine Bedingung.',
], [
  ['Samen brauchen Erde und Licht zum Keimen.', 'Kresse keimt auch auf Watte im Dunkeln.'],
  ['Trockene Samen sind tot.', 'Der Keimling ruht nur.'],
  ['Der Keimling bekommt seine Nährstoffe aus dem Gießwasser.', 'Er lebt von den Vorräten im Samen, bis die ersten Blätter arbeiten.'],
  ['Löwenzahnfrüchte werden von Tieren verschleppt, weil sie Haken haben.', 'Sie haben kleine Schirme und werden vom Wind verbreitet.'],
  ['Aus Kartoffelknollen wachsen Pflanzen mit ganz neuen Eigenschaften.', 'Aus Knollen entstehen Pflanzen mit denselben Erbanlagen.'],
]);
export default {
  einstieg: 'Was ein Samen zum Keimen braucht und wie Pflanzen sich auch ohne Samen vermehren.',
  abschnitte: [
    { titel: 'Der Bohnensamen', teile: [
      'Unter der **Samenschale** liegt der **Keimling** mit Keimwurzel, Keimstängel und ersten Laubblättern. Zwei dicke **Keimblätter** speichern Nährstoffe.',
      { art: 'modell', id: 'bohne' },
    ] },
    { titel: 'Quellung und Keimung', teile: [
      'Zuerst nimmt der trockene Samen Wasser auf und wird größer, das ist die **Quellung**. Dann durchbricht die Keimwurzel die Schale, danach streckt sich der Keimstängel. Bis die ersten grünen Blätter arbeiten, lebt der Keimling von seinem Vorrat.',
      { art: 'merke', text: 'Zum Keimen braucht ein Samen Wasser, Luft (Sauerstoff) und passende Wärme. Licht und Erde sind für die meisten Samen nicht nötig, für das weitere Wachstum aber Licht und Mineralstoffe.' },
    ] },
    { titel: 'Verbreitung', teile: [
      'Samen gelangen durch Wind (Löwenzahn), Tiere (Klette, Kirsche), Wasser (Kokosnuss) oder Schleudern (Springkraut) an neue Orte. So machen sich die Jungpflanzen gegenseitig weniger Licht und Wasser streitig.',
    ] },
    { titel: 'Vermehrung ohne Samen', teile: [
      'Bei der **ungeschlechtlichen Fortpflanzung** wächst eine neue Pflanze aus einem Teil der alten: Erdbeere mit **Ausläufern**, Kartoffel mit **Knollen**, Tulpe mit **Brutzwiebeln**, viele Zimmerpflanzen mit **Stecklingen**. Die Nachkommen haben dieselben Erbanlagen wie die Mutterpflanze. Bei der **geschlechtlichen Fortpflanzung** werden Erbanlagen zweier Eltern gemischt, die Nachkommen sind verschieden.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Samen brauchen Erde und Licht zum Keimen.', richtig: 'Kresse keimt auch auf Watte im Dunkeln.' },
      { art: 'irrtum', falsch: 'Trockene Samen sind tot.', richtig: 'Der Keimling ruht nur.' },
    ] },
  ],
  versuche: [
    { titel: 'Was braucht Kresse zum Keimen?', material: ['5 Schälchen', 'Watte', 'Kressesamen', 'Wasser', 'Karton', 'Kühlschrank', 'Gefrierbeutel'], schritte: ['Schale 1 (Kontrolle): feuchte Watte, Licht, Zimmerwärme, Luft.', 'Schale 2: trockene Watte.', 'Schale 3: feucht, aber dunkel unter dem Karton.', 'Schale 4: feucht, im Kühlschrank und dunkel.', 'Schale 5: Samen ganz unter abgekochtem, abgekühltem Wasser.', 'Je 20 Samen auslegen und nach vier Tagen zählen, wie viele gekeimt sind.'], beobachtung: 'In Schale 1 und 3 keimen fast alle Samen, in 2 keiner, in 4 und 5 keine oder nur wenige. Die Pflanzen im Dunkeln sind lang und gelblich.', auswertung: ['In jeder Schale ist nur eine Bedingung verändert. Schale 4 vergleicht man mit Schale 3, denn beide sind dunkel. Wasser, Wärme und Luft sind nötig, Licht zum Keimen nicht.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Zum Keimen braucht ein Samen Wasser, Luft (Sauerstoff) und passende Wärme. Licht und Erde sind für die meisten Samen nicht nötig, für das weitere Wachstum aber Licht und Mineralstoffe.'] }] },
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
        { frage: 'Was brauchen die meisten Samen zum Keimen?', richtig: ['Wasser', 'Luft', 'Wärme'], falsch: ['Dünger', 'Erde'] },
        { art: 'zuordnen', frage: 'Wie werden die Samen verbreitet?', paare: [['Löwenzahn', 'Wind'], ['Klette', 'Tierfell'], ['Kokosnuss', 'Wasser'], ['Springkraut', 'Schleudern']] },
        { art: 'reihenfolge', frage: 'Ordne die Keimung der Bohne.', folge: ['Quellung', 'Keimwurzel durchbricht die Schale', 'Keimstängel streckt sich', 'Laubblätter entfalten sich'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Im Versuch steht Schale 4 im dunklen Kühlschrank. Mit welcher Schale muss man sie vergleichen, um etwas über Wärme zu erfahren?', richtig: 'mit der dunklen, warmen Schale 3', falsch: ['mit der hellen, warmen Schale 1', 'mit der trockenen Schale 2', 'mit gar keiner'], erkl: 'Zwei Ansätze dürfen sich nur in einer Bedingung unterscheiden. Bei Schale 1 wären es zwei: Licht und Wärme.' },
        { art: 'zahl', frage: 'Von 20 Samen keimen 17. Wie viel Prozent sind das?', wert: 85, einheit: '%', tol: 0.001, weg: ['17 : 20 = 0,85.'] },
        { art: 'zuordnen', frage: 'Womit vermehrt sich die Pflanze ungeschlechtlich?', paare: [['Erdbeere', 'Ausläufer'], ['Kartoffel', 'Knolle'], ['Tulpe', 'Brutzwiebel']] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Gärtner hat eine Rose mit besonders schöner Farbe gezüchtet. Warum vermehrt er sie nicht über Samen?', muster: 'Bei der geschlechtlichen Fortpflanzung werden Erbanlagen neu gemischt, die Farbe der Nachkommen kann abweichen. Stecklinge oder Veredlung liefern Pflanzen mit denselben Erbanlagen, also derselben Farbe.' },
        { art: 'offen', frage: 'Ein Feld mit Kartoffeln, die alle von einer Sorte aus Knollen stammen, wird von einem Pilz befallen. Warum ist das besonders gefährlich?', muster: 'Alle Pflanzen haben dieselben Erbanlagen. Ist eine anfällig, sind es alle, der Pilz kann das ganze Feld vernichten. Bei geschlechtlicher Fortpflanzung wären die Pflanzen verschieden und einige vielleicht widerstandsfähig.' },
        A.berichtige,
      ] },
  ],
};
