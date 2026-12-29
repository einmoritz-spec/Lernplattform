import { aussagen, begriffe, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { frage: 'Welche Merkmale machen Kriechtiere vom Wasser unabhängig?', richtig: ['Hornschuppen', 'Eier mit Schale', 'innere Befruchtung'], falsch: ['feuchte Haut', 'Kiemen'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei Kälte fallen wechselwarme Tiere in {Kältestarre}. Die Umwandlung der Kaulquappe zum Frosch heißt {Metamorphose}.', dazu: [] },
        { frage: 'Warum überwintert ein Frosch nicht im trockenen Sandboden in der Sonne?', richtig: 'Seine Haut würde austrocknen.', falsch: ['Dort ist es ihm zu dunkel.', 'Er findet dort keine Algen.', 'Er kann nicht graben.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Im Frühjahr werden an Straßen Krötenzäune aufgestellt. Erkläre, warum gerade dann und warum sie Eimer oder Tunnel brauchen.', muster: 'Erdkröten wandern im zeitigen Frühjahr von ihren Winterverstecken zu dem Gewässer, in dem sie laichen. Straßen schneiden diesen Weg, viele Tiere werden überfahren. Der Zaun hält sie auf und leitet sie zu Eimern, die Helfer über die Straße tragen, oder zu Tunneln. Ohne sie wäre der Weg nur versperrt.' },
        { art: 'offen', frage: 'Vergleiche Laich und Reptilienei. Welche Vorteile und Nachteile hat jede Form?', muster: 'Laich hat keine feste Schale, nur eine Gallerthülle. Er trocknet leicht aus und muss ins Wasser, dafür kostet er wenig Aufwand und es sind sehr viele Eier. Das Reptilienei hat eine Schale und einen großen Dottervorrat. Das Junge ist beim Schlüpfen weit entwickelt und das Ei kann an Land liegen. Es sind aber weniger Eier.' },
        A.berichtige,
      ] },
  ],
};
