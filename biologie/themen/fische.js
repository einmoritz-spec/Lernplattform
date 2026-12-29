import { aussagen, begriffe, besch, bild } from '../helfer.js';
const B = begriffe([
  ['Kiemen', 'Atmungsorgane, mit denen Fische Sauerstoff aus dem Wasser aufnehmen'],
  ['Schwimmblase', 'gasgefülltes Organ, mit dem viele Fische im Wasser schweben'],
  ['Seitenlinienorgan', 'Sinnesorgan, das Druckwellen im Wasser spürt'],
  ['Laich', 'ins Wasser abgelegte Eier'],
  ['wechselwarm', 'mit einer Körpertemperatur, die sich nach der Umgebung richtet'],
  ['äußere Befruchtung', 'Verschmelzung von Ei- und Spermienzelle außerhalb des Körpers'],
  ['stromlinienförmig', 'so geformt, dass Wasser mit wenig Widerstand vorbeiströmt'],
]);
const A = aussagen([
  'Fische sind wechselwarm.',
  'Der Antrieb kommt vor allem von der Schwanzflosse.',
  'Fische nehmen im Wasser gelösten Sauerstoff auf.',
  'Haie haben keine Schwimmblase.',
  'Das Seitenlinienorgan spürt Druckwellen.',
], [
  ['Fische atmen kein Gas, sie trennen das Wasser in Sauerstoff und Wasserstoff.', 'Sie nutzen den Sauerstoff, der als Gas im Wasser gelöst ist.'],
  ['Kiemen funktionieren auch an der Luft.', 'An der Luft verkleben die Kiemenblättchen, die Oberfläche wird zu klein und trocknet aus.'],
  ['Die Schwimmblase dient bei Fischen vor allem zum Rudern.', 'Sie regelt den Auftrieb, sodass der Fisch schweben kann.'],
  ['Wale sind die größten Fische.', 'Wale sind Säugetiere. Der größte Fisch ist der Walhai.'],
  ['Alle Fische haben ein Skelett aus Knochen.', 'Haie und Rochen haben ein Skelett aus Knorpel.'],
]);
export default {
  einstieg: 'Schwimmen, schweben und atmen unter Wasser.',
  abschnitte: [
    { titel: 'Körper und Flossen', teile: [
      bild('karpfen', 'Karpfen'),
      'Der Körper ist **stromlinienförmig**, Schuppen und Schleim verringern den Wasserwiderstand und schützen. Die **Schwanzflosse** treibt an, **Brust- und Bauchflossen** steuern und bremsen, **Rücken- und Afterflosse** halten den Fisch aufrecht.',
      'Das **Seitenlinienorgan** spürt Druckwellen im Wasser. So bemerken Fische auch im Trüben Hindernisse, Feinde und Beute.',
    ] },
    { titel: 'Die Schwimmblase', teile: [
      'Viele Knochenfische haben eine mit Gas gefüllte **Schwimmblase**. Kommt mehr Gas hinein, steigt der Auftrieb, wird es weniger, sinkt er. So schwebt der Fisch ohne Mühe in seiner Tiefe. Haie haben keine Schwimmblase.',
    ] },
    { titel: 'Atmen mit Kiemen', teile: [
      'Das Wasser strömt durch das Maul zu den **Kiemen** und unter den Kiemendeckeln wieder hinaus. In den dünnen, stark durchbluteten Kiemenblättchen geht **Sauerstoff** aus dem Wasser ins Blut über, **Kohlenstoffdioxid** wird abgegeben. Viele feine Blättchen ergeben eine große Oberfläche.',
      { art: 'merke', text: 'Kiemen haben eine große, dünne und gut durchblutete Oberfläche.' },
      'Fische sind **wechselwarm**: Ihre Körpertemperatur richtet sich nach dem Wasser.',
    ] },
    { titel: 'Fortpflanzung', teile: [
      'Bei den meisten Fischen legt das Weibchen Eier (**Laich**) ins Wasser, das Männchen gibt Spermien darüber. Das ist eine **äußere Befruchtung**. Aus den Eiern schlüpfen Larven, die zuerst vom Dottersack leben.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Fische atmen kein Gas, sie trennen das Wasser in Sauerstoff und Wasserstoff.', richtig: 'Sie nutzen den Sauerstoff, der als Gas im Wasser gelöst ist.' },
      { art: 'irrtum', falsch: 'Kiemen funktionieren auch an der Luft.', richtig: 'An der Luft verkleben die Kiemenblättchen, die Oberfläche wird zu klein und trocknet aus.' },
    ] },
  ],
  versuche: [
    { titel: 'Welche Form gleitet am besten?', material: ['Knetmasse', 'Faden', 'hoher Wasserbehälter', 'Stoppuhr'], schritte: ['Forme aus gleich viel Knete eine Kugel, einen Würfel und eine Fischform.', 'Lass jede Form im Wasser sinken und stoppe die Zeit.', 'Wiederhole jede Messung dreimal.'], beobachtung: 'Die Fischform sinkt am schnellsten, der Würfel am langsamsten.', auswertung: ['Die Stromlinienform hat den kleinsten Wasserwiderstand. Alle Formen müssen gleich schwer sein, sonst ist der Vergleich nicht fair.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Kiemen haben eine große, dünne und gut durchblutete Oberfläche.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('karpfen', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('karpfen'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('karpfen', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welche Flosse macht was?', paare: [['Schwanzflosse', 'Antrieb'], ['Brust- und Bauchflossen', 'steuern und bremsen'], ['Rücken- und Afterflosse', 'aufrecht halten']] },
        { frage: 'Womit spürt der Fisch Druckwellen im Wasser?', richtig: 'Seitenlinienorgan', falsch: ['Schwimmblase', 'Kiemendeckel', 'Schuppen'] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne den Weg des Atemwassers.', folge: ['Wasser strömt ins offene Maul', 'Maul schließt sich', 'Wasser fließt an den Kiemenblättchen vorbei', 'Wasser tritt unter den Kiemendeckeln aus'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Gelangt mehr Gas in die {Schwimmblase}, wird der Auftrieb {größer}. Fische sind {wechselwarm}.', dazu: [] },
        { frage: 'Warum legt ein Karpfen Hunderttausende Eier, ein Hund bekommt aber nur wenige Junge?', richtig: 'Die meisten Fischeier und Larven werden gefressen, der Karpfen pflegt sie nicht.', falsch: ['Fische leben länger.', 'Eier wiegen im Wasser nichts.', 'Karpfen brauchen mehr Futter.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Im heißen Sommer schnappen Fische in flachen Teichen oft an der Oberfläche nach Luft. Erkläre.', muster: 'In warmem Wasser löst sich weniger Sauerstoff als in kaltem. Gleichzeitig brauchen die wechselwarmen Fische bei Wärme mehr Sauerstoff, weil ihr Stoffwechsel schneller läuft. An der Oberfläche ist das Wasser am sauerstoffreichsten.' },
        { art: 'offen', frage: 'Vergleiche die Schwimmblase mit einem U-Boot.', muster: 'Beide regeln ihre Tiefe über den Auftrieb. Beim U-Boot wird Wasser in Tanks gelassen oder mit Luft herausgedrückt. Beim Fisch ändert sich die Gasmenge in der Schwimmblase. Mehr Gas bedeutet mehr Volumen und mehr Auftrieb. Unterschied: Beim Fisch kommt das Gas meist aus dem Blut und gelangt dorthin zurück. Manche Fische wie der Karpfen können auch Luft schlucken und ablassen.' },
        A.berichtige,
      ] },
  ],
};
