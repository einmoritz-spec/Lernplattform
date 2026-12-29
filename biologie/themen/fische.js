import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  deckel: linien({ titel: 'Atmung eines Goldfischs', modell: true, x: 'Wassertemperatur in °C', y: 'Kiemendeckelschläge je Minute', reihen: [['ein Goldfisch', [[10, 40], [15, 55], [20, 75], [25, 100]]]] }),
};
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
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Fische atmen mit {Kiemen}. Ihre Eier im Wasser nennt man {Laich}.', dazu: ['Lungen', 'Kaulquappen'] },
        { frage: 'Wozu dient der Schleim auf der Haut eines Fisches vor allem?', richtig: 'Er verringert den Widerstand und schützt.', falsch: ['Er nimmt den Sauerstoff aus dem Wasser auf.', 'Er sorgt für den Auftrieb beim Schweben.', 'Er hält die Körperwärme im kalten Wasser.'], erkl: 'Der glatte Schleim lässt das Wasser besser vorbeigleiten und schützt die Haut.' },
        { frage: 'Was trifft auf Haie zu?', richtig: ['Sie atmen mit Kiemen.', 'Sie haben keine Schwimmblase.'], falsch: ['Sie säugen ihre Jungen.', 'Sie holen an der Oberfläche Luft.'], erkl: 'Haie sind Fische. Sie atmen unter Wasser und haben keine Schwimmblase.' },
        { frage: 'Wie oft schlagen die Kiemendeckel bei 20 °C in einer Minute?', richtig: '75-mal', falsch: ['55-mal', '40-mal', '100-mal'], erkl: 'Bei 20 °C liest du 75 Schläge ab.', bild: M.deckel },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne den Weg des Atemwassers.', folge: ['Wasser strömt ins offene Maul', 'Maul schließt sich', 'Wasser fließt an den Kiemenblättchen vorbei', 'Wasser tritt unter den Kiemendeckeln aus'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Gelangt mehr Gas in die {Schwimmblase}, wird der Auftrieb {größer}. Fische sind {wechselwarm}.', dazu: [] },
        { frage: 'Warum legt ein Karpfen Hunderttausende Eier, ein Hund bekommt aber nur wenige Junge?', richtig: 'Die meisten Fischeier und Larven werden gefressen, der Karpfen pflegt sie nicht.', falsch: ['Fische leben länger.', 'Eier wiegen im Wasser nichts.', 'Karpfen brauchen mehr Futter.'] },
        { frage: 'Ein Fisch hat keine Schwimmblase und hört auf zu schwimmen. Was geschieht wahrscheinlich?', richtig: 'Er sinkt langsam nach unten.', falsch: ['Er steigt rasch nach oben.', 'Er schwebt genau an seinem Platz.', 'Er dreht sich auf den Rücken und steigt.'], erkl: 'Ohne Gasfüllung reicht sein Auftrieb meist nicht aus, um das Gewicht auszugleichen.' },
        { art: 'zuordnen', frage: 'Welche Beobachtung passt zu welchem Organ?', paare: [['Hecht bemerkt Beute in trübem Wasser.', 'Seitenlinienorgan'], ['Barsch bleibt ohne Flossenschlag in 2 m Tiefe.', 'Schwimmblase'], ['Forelle schießt plötzlich nach vorn.', 'Schwanzflosse'], ['Karpfen nimmt Sauerstoff aus dem Wasser auf.', 'Kiemen']] },
        { art: 'reihenfolge', frage: 'Ordne die Entwicklung eines Karpfens.', folge: ['Weibchen legt Laich ab', 'Männchen gibt Spermien darüber', 'Larve schlüpft und lebt vom Dottersack', 'junger Fisch sucht selbst Nahrung'] },
        { frage: 'In einem Teich kühlt das Wasser von 25 °C auf 10 °C ab. Was erwartest du bei einem Goldfisch?', richtig: 'Er bewegt die Kiemendeckel seltener.', falsch: ['Er bewegt die Kiemendeckel häufiger.', 'Er bewegt die Kiemendeckel gleich oft.', 'Er hört auf, mit den Kiemen zu atmen.'], erkl: 'Der wechselwarme Fisch wird kühler, sein Stoffwechsel langsamer und er braucht weniger Sauerstoff.', bild: M.deckel },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Im heißen Sommer schnappen Fische in flachen Teichen oft an der Oberfläche nach Luft. Erkläre.', muster: 'In warmem Wasser löst sich weniger Sauerstoff als in kaltem. Gleichzeitig brauchen die wechselwarmen Fische bei Wärme mehr Sauerstoff, weil ihr Stoffwechsel schneller läuft. An der Oberfläche ist das Wasser am sauerstoffreichsten.' },
        { art: 'offen', frage: 'Vergleiche die Schwimmblase mit einem U-Boot.', muster: 'Beide regeln ihre Tiefe über den Auftrieb. Beim U-Boot wird Wasser in Tanks gelassen oder mit Luft herausgedrückt. Beim Fisch ändert sich die Gasmenge in der Schwimmblase. Mehr Gas bedeutet mehr Volumen und mehr Auftrieb. Unterschied: Beim Fisch kommt das Gas meist aus dem Blut und gelangt dorthin zurück. Manche Fische wie der Karpfen können auch Luft schlucken und ablassen.' },
        { frage: 'Jemand behauptet: „Im Versuch sank die Fischform aus Knete nur deshalb am schnellsten, weil sie am schwersten war.“ Wie prüfst du das?', richtig: 'alle Formen vor dem Versuch wiegen und gleich schwer machen', falsch: ['die Fischform noch größer kneten und erneut sinken lassen', 'jede Form in einem anderen Gefäß mit anderer Höhe testen', 'die Fischform einmal mehr als die anderen Formen messen'], erkl: 'Nur bei gleicher Masse kann ein Unterschied in der Zeit von der Form kommen.' },
        { frage: 'Bei einer Krankheit sind die Kiemenblättchen verklebt. Welche Folgen und Gründe passen?', richtig: ['Die wirksame Oberfläche ist kleiner.', 'Der Fisch nimmt weniger Sauerstoff auf.'], falsch: ['Der Fisch atmet nun durch die Schuppen.', 'Die Schwimmblase übernimmt die Kiemenarbeit.'], erkl: 'Der Gasaustausch braucht eine große, dünne Oberfläche. Wird sie kleiner, gelangt weniger Sauerstoff ins Blut.' },
        { art: 'offen', frage: 'Forellen leben in kühlen, schnell fließenden Bächen. Erkläre, warum ein aufgestauter, warmer Abschnitt für sie gefährlich ist.', muster: 'Warmes Wasser kann weniger Sauerstoff lösen als kaltes. Im stehenden Wasser wird außerdem kaum Sauerstoff aus der Luft eingewirbelt. Forellen sind wechselwarm, bei Wärme läuft ihr Stoffwechsel schneller und sie brauchen mehr Sauerstoff. Angebot und Bedarf passen dann nicht mehr zusammen.', punkte: ['weniger gelöster Sauerstoff', 'kaum Durchmischung', 'höherer Bedarf bei Wärme'] },
        { frage: 'Tim misst bei 10 °C einen großen Goldfisch und bei 25 °C einen winzigen. Warum ist sein Vergleich nicht fair?', richtig: 'Neben der Temperatur ändert sich auch die Größe.', falsch: ['Die Temperaturen liegen zu weit auseinander.', 'Goldfische sind bei 10 °C noch gleichwarm.', 'Man darf Schläge nicht in Minuten messen.'], erkl: 'Auch die Größe kann die Atemfrequenz beeinflussen. Man sollte denselben Fisch bei beiden Temperaturen beobachten.', bild: M.deckel },
        A.berichtige,
      ] },
  ],
};
