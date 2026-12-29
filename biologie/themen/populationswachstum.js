import { aussagen, begriffe } from '../helfer.js';
import { wachstum } from '../generatoren.js';
const B = begriffe([
  ['Umweltkapazität', 'größte Zahl an Individuen, die ein Lebensraum dauerhaft tragen kann'],
  ['exponentielles Wachstum', 'Wachstum mit gleichbleibender Rate ohne Begrenzung'],
  ['logistisches Wachstum', 'Wachstum, das sich einer Kapazität annähert'],
  ['r-Stratege', 'Art mit vielen Nachkommen und schneller Vermehrung'],
  ['K-Stratege', 'Art mit wenigen, gut versorgten Nachkommen'],
  ['dichteabhängiger Faktor', 'Einfluss, der mit der Populationsdichte stärker wird'],
  ['Populationsdichte', 'Zahl der Individuen je Fläche oder Volumen'],
]);
const A = aussagen([
  'Bei N = K ist das Wachstum im Modell null.',
  'Ansteckende Krankheiten wirken dichteabhängig.',
  'Nach gleich starker Verringerung erholt sich die Beute vor dem Räuber.',
  'K-Strategen erholen sich langsam von Verlusten.',
  'Exponentielles Wachstum hält in der Natur nur kurze Zeit an.',
], [
  ['Räuber rotten ihre Beute normalerweise aus.', 'Sinkt die Beute, finden auch die Räuber weniger Nahrung und werden seltener.'],
  ['Die Umweltkapazität ist eine feste Zahl.', 'Sie ändert sich mit Klima, Nahrung und Eingriffen des Menschen.'],
  ['Beim logistischen Wachstum ist die Zunahme kurz vor K am größten.', 'Sie ist bei der halben Kapazität am größten.'],
  ['Elefanten sind r-Strategen, weil sie groß sind.', 'Sie bekommen wenige Junge mit langer Fürsorge und sind K-Strategen.'],
]);
export default {
  einstieg: '1859 ließ ein Siedler 24 Kaninchen in Australien frei. Siebzig Jahre später waren es Milliarden.',
  abschnitte: [
    { titel: 'Zwei Modelle', teile: [
      { art: 'modul', id: 'wachstum', titel: 'Wachstum einer Population', text: 'Verändere Rate und Kapazität.' },
      { art: 'tabelle', kopf: ['**Exponentiell**', '**Logistisch**'], zeilen: [['unbegrenzte Ressourcen', 'begrenzte Ressourcen'], ['Kurve wird immer steiler', 'S-förmige Kurve'], ['Beginn einer Besiedlung', 'Annäherung an die Kapazität K']] },
      { art: 'formel', tex: '\\frac{\\Delta N}{\\Delta t} = r \\cdot N \\cdot \\frac{K-N}{K}', text: 'Logistisches Wachstum: r ist die Wachstumsrate, K die Umweltkapazität.' },
      'Phasen: Anlaufphase, exponentielle Phase, Verlangsamung, stationäre Phase. Am schnellsten wächst die Population bei N = K : 2.',
    ] },
    { titel: 'Was die Dichte reguliert', teile: [
      { art: 'tabelle', kopf: ['Dichteabhängig', 'Dichteunabhängig'], zeilen: [['Nahrungsmangel, Revierstress', 'strenger Frost, Dürre'], ['ansteckende Krankheiten, Parasiten', 'Überschwemmung, Feuer'], ['spezialisierte Räuber', 'Pestizide']] },
    ] },
    { titel: 'Räuber und Beute', teile: [
      { art: 'modul', id: 'raeuber-beute', titel: 'Lotka-Volterra-Modell', text: 'Greife ein und beobachte.' },
      'Regeln von Lotka und Volterra: Die Dichten schwanken **periodisch** und **zeitlich versetzt**. Ihre **Mittelwerte** bleiben konstant. Nach einer gleich starken Verringerung beider erholt sich die **Beute zuerst**.',
      'Das Modell vereinfacht stark: Es kennt nur zwei Arten, keine Verstecke und kein Klima.',
    ] },
    { titel: 'Strategien der Fortpflanzung', teile: [
      { art: 'tabelle', kopf: ['Merkmal', '**r-Strategen**', '**K-Strategen**'], zeilen: [['Beispiele', 'Feldmaus, Blattlaus', 'Elefant, Wal, Mensch'], ['Nachkommen', 'viele, klein', 'wenige, gut entwickelt'], ['Brutpflege', 'gering', 'ausgeprägt'], ['Lebensdauer', 'kurz', 'lang'], ['Lebensraum', 'wechselhaft', 'stabil']] },
      { art: 'merke', text: 'Dichteabhängige Faktoren halten eine Population in der Nähe der Umweltkapazität.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Räuber rotten ihre Beute normalerweise aus.', richtig: 'Sinkt die Beute, finden auch die Räuber weniger Nahrung und werden seltener.' },
      { art: 'irrtum', falsch: 'Die Umweltkapazität ist eine feste Zahl.', richtig: 'Sie ändert sich mit Klima, Nahrung und Eingriffen des Menschen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Dichteabhängige Faktoren halten eine Population in der Nähe der Umweltkapazität.'] }] },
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
        { art: 'sortieren', frage: 'r-Stratege oder K-Stratege?', gruppen: { 'r-Stratege': ['Feldmaus', 'Löwenzahn', 'Blattlaus'], 'K-Stratege': ['Elefant', 'Schimpanse', 'Wal'] } },
        { art: 'sortieren', frage: 'Dichteabhängig oder dichteunabhängig?', gruppen: { 'dichteabhängig': ['Nahrungsmangel', 'ansteckende Krankheit'], 'dichteunabhängig': ['Frost', 'Waldbrand'] } },
        { art: 'reihenfolge', frage: 'Ordne die Phasen des logistischen Wachstums.', folge: ['Anlaufphase', 'exponentielle Phase', 'Verlangsamung', 'stationäre Phase'] },
        A.eine,
      ],
      mittel: [
        wachstum(1),
        { frage: 'Ein Insektizid tötet Blattläuse und Marienkäfer zu gleichen Teilen. Was erwartet man nach Lotka und Volterra?', richtig: 'Die Blattläuse nehmen zuerst wieder stark zu.', falsch: ['Die Marienkäfer nehmen zuerst zu.', 'Beide sterben aus.', 'Nichts ändert sich.'] },
        A.mehrere,
      ],
      schwer: [
        wachstum(2),
        { art: 'offen', frage: 'Bei welcher Bestandsgröße sollte man fischen, um dauerhaft viel zu fangen? Begründe und nenne ein Risiko.', muster: 'Der Zuwachs ist bei etwa der halben Umweltkapazität am größten. Hält man den Bestand dort, kann man jährlich den Zuwachs entnehmen. Risiko: K ist nur geschätzt und schwankt. Wird der Bestand überschätzt, fischt man zu viel, er bricht zusammen. Deshalb plant man einen Sicherheitsabstand ein.' },
        { art: 'offen', frage: 'Auf der Insel St. Matthew setzte man 1944 29 Rentiere aus. 1963 waren es 6000, 1966 noch 42. Beschreibe und erkläre.', muster: 'Ohne Räuber und mit viel Flechten wuchs der Bestand fast exponentiell. Er überschritt die Umweltkapazität. Die langsam wachsenden Flechten wurden abgeweidet, die Kapazität selbst sank. In einem strengen Winter verhungerten fast alle. Dichteabhängiger Nahrungsmangel und dichteunabhängiges Wetter wirkten zusammen.' },
        A.berichtige,
      ] },
  ],
};
