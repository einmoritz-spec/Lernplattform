import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Hefe', 'einzelliger Pilz'],
  ['Knospung', 'Vermehrung, bei der eine Tochterzelle aus der Mutterzelle herauswächst'],
  ['Gärung', 'Abbau von Zucker ohne Sauerstoff'],
  ['Ethanol', 'Alkohol, der bei der alkoholischen Gärung entsteht'],
  ['anaerob', 'ohne Sauerstoff ablaufend'],
  ['aerob', 'mit Sauerstoff ablaufend'],
  ['Biotechnologie', 'Nutzung von Lebewesen oder ihren Bestandteilen zur Herstellung von Produkten'],
]);
const A = aussagen([
  'Hefezellen haben einen Zellkern.',
  'Bei der alkoholischen Gärung entsteht Kohlenstoffdioxid.',
  'Mit Sauerstoff gewinnt Hefe mehr Energie aus Zucker als ohne.',
  'Hefen sind Pilze.',
  'Sehr hohe Temperaturen töten Hefezellen.',
], [
  ['Hefe ist ein Backpulver, also ein lebloser Stoff.', 'Hefe besteht aus lebenden Pilzzellen. Backpulver bildet Gas durch eine chemische Reaktion ohne Lebewesen.'],
  ['Je heißer, desto schneller gärt es.', 'Nur bis etwa 35 bis 40 °C. Darüber werden die Enzyme geschädigt.'],
  ['Hefezellen betreiben Fotosynthese.', 'Sie haben keine Chloroplasten und leben von Zucker.'],
  ['Bei der Gärung wird Sauerstoff verbraucht.', 'Die alkoholische Gärung läuft ohne Sauerstoff ab.'],
]);
export default {
  einstieg: 'Ein Würfel Hefe enthält Milliarden Lebewesen. Sie machen Teig locker und aus Traubensaft Wein.',
  abschnitte: [
    { titel: 'Die Hefezelle', teile: [
      bild('hefe', 'Backhefe unter dem Lichtmikroskop'),
      '**Hefen** sind einzellige Pilze. Sie haben Zellkern, Zellwand, Zellmembran, Vakuole und Mitochondrien, aber keine Chloroplasten. Sie sind heterotroph und leben von Zucker. Meist vermehren sie sich durch **Knospung**: Aus der Mutterzelle wächst eine kleine Tochterzelle heraus.',
      { art: 'tabelle', kopf: ['Merkmal', 'Hefezelle', 'Bakterienzelle'], zeilen: [['Zellkern', 'ja', 'nein'], ['Größe', 'etwa 0,005 bis 0,01 mm', 'etwa 0,001 mm'], ['Vermehrung', 'meist Knospung', 'Zweiteilung']] },
    ] },
    { titel: 'Mit und ohne Sauerstoff', teile: [
      'Mit Sauerstoff bauen Hefen Traubenzucker durch **Zellatmung** vollständig ab und gewinnen viel Energie. Ohne Sauerstoff nutzen sie die **alkoholische Gärung**. Sie liefert viel weniger Energie.',
      { art: 'merke', text: 'Alkoholische Gärung: Traubenzucker → Ethanol (Alkohol) + Kohlenstoffdioxid. Sie läuft ohne Sauerstoff ab.' },
    ] },
    { titel: 'Nutzung', teile: [
      'Beim Backen bläht das **Kohlenstoffdioxid** den Teig auf. Der Alkohol verdampft im Ofen. Bei Wein und Bier will man den Alkohol. Ab etwa 15 % Alkohol stellen die meisten Hefen die Gärung ein, denn er ist auch für sie giftig.',
      { art: 'modul', id: 'gaerung', titel: 'Gärversuch', text: 'Stelle die Temperatur ein und starte den Versuch.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Hefe ist ein Backpulver, also ein lebloser Stoff.', richtig: 'Hefe besteht aus lebenden Pilzzellen. Backpulver bildet Gas durch eine chemische Reaktion ohne Lebewesen.' },
      { art: 'irrtum', falsch: 'Je heißer, desto schneller gärt es.', richtig: 'Nur bis etwa 35 bis 40 °C. Darüber werden die Enzyme geschädigt.' },
    ] },
  ],
  versuche: [
    { titel: 'Wie wirkt die Temperatur auf die Gärung?', frage: 'Bei welcher Temperatur gärt Hefe am schnellsten?', material: ['4 gleiche Reagenzgläser oder kleine Flaschen', '4 Luftballons', 'Trockenhefe', 'Zucker', 'Wasser', 'Thermometer', 'Wasserbäder', 'Stoppuhr', 'Maßband'], schritte: ['Mische in jedem Gefäß gleich viel Wasser, Zucker und Hefe.', 'Ziehe über jede Öffnung einen Luftballon.', 'Stelle die Gefäße in Wasserbäder mit 5 °C, 20 °C, 35 °C und 70 °C.', 'Miss 30 Minuten lang alle fünf Minuten den Umfang der Ballons.'], beobachtung: 'Bei 35 °C bläht sich der Ballon am schnellsten auf, bei 20 °C langsamer. Bei 5 °C und 70 °C passiert fast nichts.', auswertung: ['Mit der Wärme laufen die Vorgänge in der Hefe schneller ab. Bei 70 °C werden ihre Enzyme zerstört, die Zellen sterben. Verändert wurde nur die Temperatur, alles andere blieb gleich.'], sicherheit: 'Vorsicht mit heißem Wasser. Gefäße nie fest verschließen, der Gasdruck kann sie zerplatzen lassen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Alkoholische Gärung: Traubenzucker → Ethanol (Alkohol) + Kohlenstoffdioxid. Sie läuft ohne Sauerstoff ab.'] }] },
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
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei der alkoholischen Gärung entstehen aus Traubenzucker {Ethanol|Alkohol} und {Kohlenstoffdioxid}.', dazu: ['Sauerstoff', 'Stärke'] },
        { frage: 'Wie vermehrt sich Hefe meistens?', richtig: 'durch Knospung', falsch: ['durch Samen', 'durch Sporen im Wind', 'gar nicht'] },
        { art: 'sortieren', frage: 'Hefe oder Bakterium?', gruppen: { Hefe: ['Zellkern vorhanden', 'Knospung', 'macht Teig locker'], Bakterium: ['Erbgut frei im Zellplasma', 'Zweiteilung', 'macht aus Milch Joghurt'] } },
        A.eine,
      ],
      mittel: [
        { frage: 'Warum soll der Hefeteig an einem warmen Ort stehen?', richtig: 'Bei Wärme arbeiten die Hefen schneller und bilden mehr Gas.', falsch: ['Die Wärme tötet die Hefen.', 'Nur bei Wärme verdunstet der Zucker.', 'Damit Sauerstoff entsteht.'] },
        { frage: 'Woran erkennt man im Ballonversuch, dass Gärung stattfindet?', richtig: 'Der Ballon wird vom entstehenden Gas aufgeblasen.', falsch: ['Das Wasser wird blau.', 'Der Ballon wird eingesaugt.', 'Das Glas wird kalt.'] },
        { frage: 'Welche Bedingungen müssen im Temperaturversuch in allen Gefäßen gleich sein?', richtig: ['Menge der Hefe', 'Menge des Zuckers', 'Wassermenge'], falsch: ['Temperatur'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Eine Hefekultur verbraucht bei der Gärung 180 g Traubenzucker. Dabei entstehen 92 g Ethanol und sonst nur Kohlenstoffdioxid. Wie viel Gramm Kohlenstoffdioxid sind das?', wert: 88, einheit: 'g', tol: 0.0057, weg: ['Bei einer chemischen Reaktion bleibt die Masse gleich.', '180 g − 92 g = 88 g'] },
        { art: 'offen', frage: 'Beim Weinmachen wird das Gefäß mit einem Gärröhrchen verschlossen. Gas kann hinaus, Luft aber nicht hinein. Warum?', muster: 'Das Kohlenstoffdioxid muss entweichen, sonst platzt das Gefäß. Luft soll draußen bleiben, weil die Hefe mit Sauerstoff atmet und dann keinen Alkohol bildet. Außerdem könnten Essigsäurebakterien mit Sauerstoff aus dem Alkohol Essig machen.' },
        { art: 'offen', frage: 'Jemand gibt zu viel Zucker in den Hefeteig, und er geht kaum auf. Erkläre.', muster: 'Bei sehr viel Zucker wird den Hefezellen Wasser entzogen. Sie arbeiten langsamer und bilden weniger Kohlenstoffdioxid. Auf dieselbe Weise macht Zucker Marmelade haltbar.' },
        A.berichtige,
      ] },
  ],
};
