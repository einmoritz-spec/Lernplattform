import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Coevolution', 'wechselseitige Anpassung zweier Arten'],
  ['Mimikry', 'Nachahmung eines wehrhaften Vorbilds'],
  ['Mimese', 'Nachahmung der Umgebung zur Tarnung'],
  ['Warntracht', 'auffällige Färbung wehrhafter Tiere'],
  ['Red-Queen-Hypothese', 'ständige Veränderung ist nötig, um gegenüber dem Gegenspieler zu bestehen'],
  ['Bergmannsche Regel', 'gleichwarme Tiere kalter Gebiete sind größer als nahe Verwandte in warmen'],
  ['Allensche Regel', 'Körperanhänge sind bei gleichwarmen Tieren kalter Gebiete kleiner'],
  ['Spezialisierung', 'Anpassung an besondere Bedingungen oder Partner'],
]);
const A = aussagen([
  'Bei der Coevolution wirken beide Arten als Selektionsfaktor aufeinander.',
  'Schwebfliegen haben keinen Stachel.',
  'Große Körper haben je Volumen eine kleinere Oberfläche.',
  'Die Allensche Regel gilt für gleichwarme Tiere.',
  'Spezialisierte Bestäuber sind vom Bestand ihrer Pflanzen abhängig.',
], [
  ['Blüte und Insekt haben sich absichtlich aufeinander eingestellt.', 'Zufällige Varianten mit besserer Passung hatten mehr Nachkommen, auf beiden Seiten.'],
  ['Große Tiere verlieren weniger Wärme als kleine.', 'Insgesamt verlieren sie mehr, aber weniger je Kilogramm Körpermasse.'],
  ['Tarnung und Mimikry sind dasselbe.', 'Tarnung macht unauffällig, Mimikry ahmt ein auffälliges, wehrhaftes Vorbild nach.'],
  ['Nach der Allenschen Regel haben Wüstentiere kleine Ohren.', 'Sie haben oft große Ohren, über die sie Wärme abgeben.'],
]);
export default {
  einstieg: '1862 sah Darwin eine Orchidee mit 30 Zentimeter langem Sporn und sagte einen Falter mit ebenso langem Rüssel voraus. Gefunden wurde er erst nach seinem Tod.',
  abschnitte: [
    { titel: 'Wechselseitige Anpassung', teile: [
      '**Coevolution** ist die wechselseitige Anpassung zweier Arten, die füreinander starke Selektionsfaktoren sind.',
      { art: 'tabelle', kopf: ['Beziehung', 'Beispiel', 'Was sich gegenseitig verändert'], zeilen: [['Blüte und Bestäuber', 'Salbei und Hummel', 'Form der Blüte, Körperbau und Rüssel'], ['Räuber und Beute', 'Fledermaus und Nachtfalter', 'Echoortung, Gehör und Ausweichflug'], ['Parasit und Wirt', 'Kuckuck und Teichrohrsänger', 'Eimuster, Erkennen fremder Eier'], ['Pflanze und Pflanzenfresser', 'Wolfsmilch und Raupe', 'Gift, Entgiftung']] },
      'Bei Parasit und Wirt spricht man vom **Wettrüsten**. Die **Red-Queen-Hypothese** sagt: Beide müssen sich ständig verändern, um im Verhältnis zueinander gleich gut zu bleiben. Sexuelle Fortpflanzung liefert dafür immer neue Kombinationen.',
      bild('schwebfliege', 'Schwebfliege: harmlos, aber gefärbt wie eine Wespe'),
      { art: 'tabelle', kopf: ['Täuschung', 'Beispiel'], zeilen: [['**Tarnung** (Mimese)', 'Wandelndes Blatt'], ['**Warntracht**', 'Wespe, Feuersalamander'], ['**Mimikry** (Scheinwarntracht)', 'Schwebfliege ahmt Wespe nach']] },
      'Mimikry wirkt nur, solange die Nachahmer nicht viel häufiger sind als das Vorbild.',
      { art: 'merke', text: 'Spezialisierung mindert Konkurrenz, macht aber abhängig vom Partner.' },
    ] },
    { titel: 'Klimaregeln (erhöhtes Niveau)', teile: [
      'Sie gelten für nah verwandte gleichwarme Tiere.',
      { art: 'tabelle', kopf: ['Regel', 'Aussage', 'Beispiel', 'Erklärung'], zeilen: [['**Bergmann**', 'in kalten Gebieten größer', 'Kaiserpinguin und Galápagospinguin', 'größeres Volumen je Oberfläche, weniger Wärmeverlust'], ['**Allen**', 'in kalten Gebieten kleinere Körperanhänge', 'Polarfuchs und Wüstenfuchs', 'kleine Ohren geben weniger Wärme ab']] },
      bild('polarfuchs', 'Polarfuchs mit kleinen Ohren'),
      bild('fennek', 'Wüstenfuchs (Fennek) mit großen Ohren'),
      { art: 'beispiel', aufgabe: 'Vergleiche Würfel mit 1 cm und 2 cm Kantenlänge.', schritte: ['Kleiner Würfel: Oberfläche 6 cm², Volumen 1 cm³, Verhältnis 6', 'Großer Würfel: Oberfläche 24 cm², Volumen 8 cm³, Verhältnis 3', 'Der große verliert je Volumen halb so viel Wärme.'] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Blüte und Insekt haben sich absichtlich aufeinander eingestellt.', richtig: 'Zufällige Varianten mit besserer Passung hatten mehr Nachkommen, auf beiden Seiten.' },
      { art: 'irrtum', falsch: 'Große Tiere verlieren weniger Wärme als kleine.', richtig: 'Insgesamt verlieren sie mehr, aber weniger je Kilogramm Körpermasse.' },
    ] },
  ],
  versuche: [
    { titel: 'Große und kleine Pinguine', frage: 'Kühlt ein großer Körper langsamer aus als ein kleiner?', material: ['ein großer und ein kleiner Rundkolben (oder Gläser gleicher Form)', 'heißes Wasser (60 °C)', '2 Thermometer', 'Stoppuhr'], schritte: ['Fülle beide Gefäße ganz mit gleich heißem Wasser.', 'Verschließe sie und stecke Thermometer hinein.', 'Lies 20 Minuten lang alle 2 Minuten ab.', 'Zeichne beide Kurven in ein Diagramm.'], beobachtung: 'Das Wasser im kleinen Gefäß kühlt schneller ab.', auswertung: ['Das kleine Gefäß hat im Verhältnis zum Volumen eine größere Oberfläche. Das Modell stützt die Bergmannsche Regel. Es berücksichtigt aber weder Fell noch Verhalten.'], sicherheit: 'Vorsicht mit heißem Wasser.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Spezialisierung mindert Konkurrenz, macht aber abhängig vom Partner.'] }] },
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
        { art: 'zuordnen', frage: 'Welcher Begriff?', paare: [['Schwebfliege sieht aus wie eine Wespe', 'Mimikry'], ['Insekt sieht aus wie ein Blatt', 'Mimese'], ['Wespe ist gelb-schwarz', 'Warntracht']] },
        { art: 'sortieren', frage: 'Bergmann oder Allen?', gruppen: { 'Bergmannsche Regel': ['Kaiserpinguin ist größer als Galápagospinguin'], 'Allensche Regel': ['kurze Ohren beim Polarfuchs', 'große Ohren beim Fennek'] } },
        { frage: 'Was ist Coevolution?', richtig: 'gegenseitige Anpassung von Kolibri und Blüte', falsch: ['Anpassung eines Kaktus an Trockenheit', 'Züchtung von Hunden', 'Erstarren der Eidechse bei Kälte'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Schwebfliegen werden in einem Jahr viel häufiger als Wespen. Was erwartet man?', richtig: 'Vögel lernen die Warnfarbe schlechter, der Schutz sinkt.', falsch: ['Der Schutz der Schwebfliegen steigt.', 'Die Wespen verlieren ihren Stachel.', 'Nichts, Färbung wirkt immer gleich.'] },
        { art: 'zahl', frage: 'Ein würfelförmiger Körper hat 3 cm Kantenlänge. Berechne Oberfläche geteilt durch Volumen.', wert: 2, einheit: 'je cm', tol: 0.005, weg: ['Oberfläche: 6 · 9 = 54 cm²', 'Volumen: 27 cm³', '54 : 27 = 2 je cm'] },
        { art: 'reihenfolge', frage: 'Ordne ein Wettrüsten zwischen Kuckuck und Wirt.', folge: ['Kuckuck legt Eier in fremde Nester', 'Wirte, die fremde Eier erkennen, haben mehr Nachkommen', 'Erkennen wird häufiger', 'Kuckucke mit ähnlicheren Eiern haben mehr Erfolg'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Manche Nachtfalter hören Fledermäuse, einige senden sogar Klicklaute. Entwirf eine Erklärung als Coevolution.', muster: 'Fledermäuse orten Falter mit Ultraschall und sind ein Selektionsfaktor. Falter mit zufällig empfindlichem Gehör wichen besser aus und hatten mehr Nachkommen. Das erhöhte den Druck auf die Fledermäuse, etwa leiser oder in anderer Frequenz zu rufen. Klicks der Falter stören die Ortung oder warnen vor schlechtem Geschmack. Jede Veränderung der einen Seite verändert die Selektion auf der anderen.' },
        { art: 'offen', frage: 'Der Kanadische Luchs ist viel kleiner als der Eurasische Luchs, obwohl er in ähnlich kaltem Klima lebt. Widerlegt das die Bergmannsche Regel?', muster: 'Eine Regel beschreibt eine häufige Tendenz, kein Naturgesetz. Auch Beutegröße, Fellisolierung, Konkurrenz und Verwandtschaft bestimmen die Körpergröße. Ein Luchs, der vor allem Schneeschuhhasen jagt und auf Schnee läuft, profitiert von geringem Gewicht. Ein einzelnes Gegenbeispiel widerlegt die Regel nicht, zeigt aber ihre Grenze.' },
        A.berichtige,
      ] },
  ],
};
