import { aussagen, begriffe, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  frosch: linien({ titel: 'Vom Schlupf zum Frosch', modell: true, x: 'Alter in Wochen', y: 'Länge in mm', reihen: [['Schwanz', [[2, 8], [4, 18], [6, 24], [8, 26], [10, 14], [12, 2]]], ['Hinterbein', [[2, 0], [4, 0], [6, 3], [8, 10], [10, 17], [12, 22]]]] }),
};
const B = begriffe([
  ['Metamorphose', 'Umwandlung der Larve zum erwachsenen Tier'],
  ['Kaulquappe', 'Larve der Froschlurche, lebt im Wasser und atmet mit Kiemen'],
  ['Hautatmung', 'Aufnahme von Sauerstoff durch die feuchte Haut'],
  ['Kältestarre', 'Zustand wechselwarmer Tiere bei Kälte, in dem sie sich nicht bewegen'],
  ['Häutung', 'Abstreifen der alten Hornhaut beim Wachsen'],
  ['Laichgewässer', 'Teich oder Tümpel, in dem Lurche ihre Eier ablegen'],
  ['Hornschuppen', 'trockene Schuppen, die Kriechtiere vor Austrocknung schützen'],
]);
const A = aussagen([
  'Lurche haben eine feuchte, dünne Haut.',
  'Kriechtiere haben eine trockene Haut mit Hornschuppen.',
  'Kaulquappen atmen mit Kiemen.',
  'Lurche und Kriechtiere sind wechselwarm.',
  'Die Blindschleiche ist eine Echse.',
], [
  ['Eine Blindschleiche ist eine Schlange.', 'Sie ist eine Echse ohne sichtbare Beine. Anders als Schlangen hat sie bewegliche Augenlider.'],
  ['Salamander und Eidechse sind eng verwandt, sie sehen ja gleich aus.', 'Der Salamander ist ein Lurch mit feuchter Haut, die Eidechse ein Kriechtier mit Hornschuppen.'],
  ['Eidechsen sind Lurche.', 'Eidechsen haben Hornschuppen und sind Kriechtiere.'],
  ['Frösche atmen ihr Leben lang mit Kiemen.', 'Nur die Kaulquappen atmen mit Kiemen, erwachsene Frösche mit Lungen und Haut.'],
  ['Kriechtiere legen ihre Eier ins Wasser.', 'Sie legen ihre Eier an Land ab, manche bringen auch lebende Junge zur Welt.'],
]);
export default {
  einstieg: 'Zwei Wege an Land: feuchte Haut am Wasser, Hornschuppen in der Trockenheit.',
  abschnitte: [
    { titel: 'Lurche brauchen Feuchtigkeit', teile: [
      'Frösche, Kröten, Molche und Salamander sind **Lurche** (Amphibien). Ihre Haut ist dünn, feucht und voller Schleimdrüsen. Über sie nehmen sie zusätzlich zur einfachen Lunge Sauerstoff auf, die **Hautatmung**. Trocknet die Haut aus, sterben sie.',
      bild('kroete', 'Kröten haben eine trockenere, warzige Haut, sind aber trotzdem auf feuchte Verstecke angewiesen.'),
    ] },
    { titel: 'Vom Laich zum Frosch', teile: [
      bild('froschlaich', 'Froschlaich in Gallerte, ringsum viele Kaulquappen'),
      'Die Entwicklung mit einer völligen Umgestaltung heißt **Metamorphose**:',
      { art: 'liste', nummern: true, punkte: ['Das Weibchen legt **Laich** ins Wasser, das Männchen befruchtet ihn außerhalb des Körpers.', '**Kaulquappen** schlüpfen. Sie atmen mit Kiemen und fressen vor allem Algen.', 'Zuerst wachsen die Hinterbeine, dann die Vorderbeine.', 'Lungen ersetzen die Kiemen, der Schwanz bildet sich zurück.', 'Der kleine Frosch geht an Land.'] },
    ] },
    { titel: 'Kriechtiere sind unabhängig vom Wasser', teile: [
      'Eidechsen, Schlangen, Schildkröten und Krokodile sind **Kriechtiere** (Reptilien). Trockene **Hornschuppen** schützen vor dem Austrocknen. Weil diese Haut nicht mitwächst, häuten sie sich. Die Befruchtung findet im Körper statt, die Eier haben eine ledrige oder harte Schale und werden an Land abgelegt.',
      { art: 'merke', text: 'Lurche: feuchte Haut, Laich im Wasser. Kriechtiere: trockene Hornschuppen, Eier an Land.' },
      'Beide Gruppen sind **wechselwarm**. Bei Kälte werden sie starr (**Kältestarre**), am Morgen wärmen sich Eidechsen in der Sonne auf.',
    ] },
    { titel: 'Schutz', teile: [
      'Alle heimischen Lurche und Kriechtiere stehen unter Schutz. Ihnen fehlen Laichgewässer, Hecken und Steinhaufen. Krötenzäune und Tunnel an Straßen retten jedes Frühjahr viele Tiere.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Eine Blindschleiche ist eine Schlange.', richtig: 'Sie ist eine Echse ohne sichtbare Beine. Anders als Schlangen hat sie bewegliche Augenlider.' },
      { art: 'irrtum', falsch: 'Salamander und Eidechse sind eng verwandt, sie sehen ja gleich aus.', richtig: 'Der Salamander ist ein Lurch mit feuchter Haut, die Eidechse ein Kriechtier mit Hornschuppen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Lurche: feuchte Haut, Laich im Wasser. Kriechtiere: trockene Hornschuppen, Eier an Land.'] }] },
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
        { art: 'zuordnen', frage: 'Lurch oder Kriechtier? Ordne zu.', paare: [['Feuersalamander', 'Lurch'], ['Zauneidechse', 'Kriechtier'], ['Laubfrosch', 'Lurch'], ['Ringelnatter', 'Kriechtier']] },
        { art: 'reihenfolge', frage: 'Ordne die Entwicklung des Frosches.', folge: ['Laich', 'Kaulquappe mit Kiemen', 'Kaulquappe mit Hinterbeinen', 'Jungfrosch mit Schwanzrest', 'Frosch'] },
        { frage: 'Womit atmen junge Kaulquappen?', richtig: 'mit Kiemen', falsch: ['mit Lungen', 'mit Hornschuppen', 'gar nicht'] },
        { frage: 'Welche Tiere sind Lurche?', richtig: ['Teichmolch', 'Erdkröte'], falsch: ['Zauneidechse', 'Blindschleiche'], erkl: 'Molche und Kröten haben eine feuchte Haut ohne Hornschuppen. Eidechse und Blindschleiche sind Kriechtiere.' },
        { frage: 'Warum häutet sich eine Ringelnatter?', richtig: 'Die alte Hornhaut wächst nicht mit.', falsch: ['Sie will durch die Haut besser atmen.', 'Die alte Haut ist im Wasser aufgeweicht.', 'Sie legt damit ihre Eier in die Haut.'], erkl: 'Die Hornschicht kann nicht mitwachsen und wird deshalb abgestreift.' },
        { art: 'sortieren', frage: 'Lurch oder Kriechtier? Sortiere die Merkmale.', gruppen: { Lurch: ['feuchte Haut', 'Laich mit Gallerthülle', 'Larven mit Kiemen'], Kriechtier: ['Hornschuppen', 'Eier mit Schale', 'Befruchtung im Körper'] } },
        { frage: 'In welcher Woche ist der Schwanz am längsten?', richtig: 'in Woche 8', falsch: ['in Woche 4', 'in Woche 6', 'in Woche 12'], erkl: 'Die Linie für den Schwanz erreicht in Woche 8 mit 26 mm ihren höchsten Punkt.', bild: M.frosch },
        A.eine,
      ],
      mittel: [
        { frage: 'Welche Merkmale machen Kriechtiere vom Wasser unabhängig?', richtig: ['Hornschuppen', 'Eier mit Schale', 'innere Befruchtung'], falsch: ['feuchte Haut', 'Kiemen'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei Kälte fallen wechselwarme Tiere in {Kältestarre}. Die Umwandlung der Kaulquappe zum Frosch heißt {Metamorphose}.', dazu: [] },
        { frage: 'Warum überwintert ein Frosch nicht im trockenen Sandboden in der Sonne?', richtig: 'Seine Haut würde austrocknen.', falsch: ['Dort ist es ihm zu dunkel.', 'Er findet dort keine Algen.', 'Er kann nicht graben.'] },
        { frage: 'Du findest im Garten ein Tier mit trockener Haut, Schuppen und vier Beinen. Wo legt es vermutlich seine Eier ab?', richtig: 'an einem warmen Platz an Land', falsch: ['als Laich in einem flachen Tümpel', 'an Wasserpflanzen im Gartenteich', 'in einem Bach unter flachen Steinen'], erkl: 'Das Tier ist ein Kriechtier, seine Eier haben eine Schale und entwickeln sich an Land.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Ein Molch nimmt Sauerstoff auch über seine feuchte {Haut} auf. Eine Eidechse wärmt sich am Morgen in der {Sonne} auf.', dazu: ['Schale', 'Kälte'] },
        { frage: 'Ein Teich im Dorf soll zugeschüttet werden. Welche Folgen sind zu erwarten?', richtig: ['Frösche verlieren ihr Laichgewässer.', 'Kaulquappen können sich dort nicht mehr entwickeln.'], falsch: ['Kröten legen ihren Laich dann in die trockene Wiese.', 'Die Kaulquappen bilden sofort Lungen und wandern ab.'], erkl: 'Der Laich und die Larven der Lurche sind auf Wasser angewiesen.' },
        { frage: 'Eine Larve hat einen 24 mm langen Schwanz und 3 mm lange Hinterbeine. Wie alt ist sie ungefähr?', richtig: 'etwa 6 Wochen', falsch: ['etwa 4 Wochen', 'etwa 10 Wochen', 'etwa 12 Wochen'], erkl: 'Beide Werte passen zusammen nur zur Woche 6.', bild: M.frosch },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Im Frühjahr werden an Straßen Krötenzäune aufgestellt. Erkläre, warum gerade dann und warum sie Eimer oder Tunnel brauchen.', muster: 'Erdkröten wandern im zeitigen Frühjahr von ihren Winterverstecken zu dem Gewässer, in dem sie laichen. Straßen schneiden diesen Weg, viele Tiere werden überfahren. Der Zaun hält sie auf und leitet sie zu Eimern, die Helfer über die Straße tragen, oder zu Tunneln. Ohne sie wäre der Weg nur versperrt.' },
        { art: 'offen', frage: 'Vergleiche Laich und Reptilienei. Welche Vorteile und Nachteile hat jede Form?', muster: 'Laich hat keine feste Schale, nur eine Gallerthülle. Er trocknet leicht aus und muss ins Wasser, dafür kostet er wenig Aufwand und es sind sehr viele Eier. Das Reptilienei hat eine Schale und einen großen Dottervorrat. Das Junge ist beim Schlüpfen weit entwickelt und das Ei kann an Land liegen. Es sind aber weniger Eier.' },
        { frage: 'Eine Eidechse und ein Molch sitzen an einem heißen, trockenen Tag ohne Versteck auf Steinen. Wer ist stärker gefährdet?', richtig: 'der Molch, weil seine dünne Haut Wasser abgibt', falsch: ['die Eidechse, weil ihre Schuppen sie aufheizen', 'der Molch, weil er als gleichwarmes Tier überhitzt', 'die Eidechse, weil sie über die Haut atmen muss'], erkl: 'Die dünne, feuchte Haut der Lurche schützt kaum vor Verdunstung, Hornschuppen dagegen gut.' },
        { frage: 'In zwei Gläsern mit Froschlaich steht Wasser von 10 °C und von 18 °C. Was muss gleich sein, damit man nur den Einfluss der Temperatur prüft?', richtig: ['die Anzahl der Eier in jedem Glas', 'die Wassermenge und das Licht'], falsch: ['die Temperatur des Wassers in beiden Gläsern', 'die Zahl der Kaulquappen, die am Ende schlüpfen'], erkl: 'In einem fairen Versuch unterscheidet sich nur die geprüfte Bedingung.' },
        { art: 'offen', frage: 'Kriechtiere konnten auch trockene Gebiete besiedeln, die meisten Lurche nicht. Begründe mit drei Merkmalen.', muster: 'Hornschuppen schützen Kriechtiere vor Verdunstung. Die Befruchtung findet im Körper statt, dafür braucht es kein Wasser. Die Eier haben eine Schale und Vorräte und entwickeln sich an Land. Lurche haben eine feuchte Haut und legen meist Laich ins Wasser.', punkte: ['Hornschuppen', 'innere Befruchtung', 'Eier mit Schale', 'Vergleich mit den Lurchen'] },
        { frage: 'Welche Deutungen passen zum Verlauf ab Woche 8?', richtig: ['Das Tier wird für die Fortbewegung an Land umgebaut.', 'Der Schwanz wird abgebaut, während die Beine wachsen.'], falsch: ['Der Schwanz fällt in einem Stück ab.', 'Die Beine entstehen erst, wenn der Schwanz ganz fehlt.'], erkl: 'Bei der Metamorphose bildet sich der Schwanz schrittweise zurück, und die Beine sind schon vorher da.', bild: M.frosch },
        A.berichtige,
      ] },
  ],
};
