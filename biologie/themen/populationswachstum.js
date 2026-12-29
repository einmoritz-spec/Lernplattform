import { aussagen, begriffe } from '../helfer.js';
import { wachstum } from '../generatoren.js';
import { linien } from '../diagramm.js';
const M = {
  hefe: linien({ titel: 'Wachstum einer Hefekultur', modell: true, x: 'Zeit in h', y: 'Zellen in Millionen je ml', reihen: [['Kultur', [[0, 5], [4, 20], [8, 70], [12, 160], [16, 230], [20, 248], [24, 250]]]] }),
  rb: linien({ titel: 'Blattläuse und Marienkäfer in einem Gewächshaus', modell: true, x: 'Zeit in Wochen', y: 'Tiere je Pflanze', reihen: [['Blattläuse', [[0, 40], [3, 100], [6, 60], [9, 25], [12, 40], [15, 100], [18, 60]]], ['Marienkäfer', [[0, 5], [3, 10], [6, 25], [9, 15], [12, 5], [15, 10], [18, 25]]]] }),
};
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
        { frage: 'Wie heißt die größte Individuenzahl, die ein Lebensraum dauerhaft tragen kann?', richtig: 'Umweltkapazität', falsch: ['Wachstumsrate', 'Populationsdichte', 'Gesamtfitness'], erkl: 'Die Umweltkapazität K begrenzt das logistische Wachstum.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bakterien, die sich ohne Begrenzung in gleichen Zeitabständen verdoppeln, wachsen {exponentiell}. Wird die Nahrung knapp, nähert sich die Kurve der Form eines {S}.', dazu: ['linear', 'U'] },
        { art: 'zuordnen', frage: 'Welche Aussage gehört zu welcher Phase?', paare: [['Anlaufphase', 'wenige Tiere, kaum Zuwachs'], ['exponentielle Phase', 'Kurve wird immer steiler'], ['Verlangsamung', 'Zuwachs geht zurück'], ['stationäre Phase', 'Bestand bleibt etwa gleich']] },
        A.eine,
      ],
      mittel: [
        wachstum(1),
        { frage: 'Ein Insektizid tötet Blattläuse und Marienkäfer zu gleichen Teilen. Was erwartet man nach Lotka und Volterra?', richtig: 'Die Blattläuse nehmen zuerst wieder stark zu.', falsch: ['Die Marienkäfer nehmen zuerst zu.', 'Beide sterben aus.', 'Nichts ändert sich.'] },
        { art: 'zahl', frage: 'Eine Bakterienkultur mit 500 Zellen verdoppelt sich alle 20 Minuten. Wie viele Zellen sind es ohne Begrenzung nach 2 Stunden?', wert: 32000, einheit: 'Zellen', tol: 0.001, weg: ['2 Stunden sind 6 Verdopplungen.', '500 · 2⁶ = 32 000'] },
        { art: 'zahl', frage: 'Für eine Population gilt $r = 0{,}4$ je Jahr, $K = 1000$ und $N = 500$. Berechne den Zuwachs je Jahr nach dem logistischen Modell.', wert: 100, einheit: 'Tiere', tol: 0.001, weg: ['ΔN/Δt = r · N · (K − N) : K', '0,4 · 500 · 0,5 = 100'] },
        { art: 'sortieren', frage: 'Ordne die Ereignisse den Regulationsarten zu.', gruppen: { 'dichteabhängig': ['Parasiten in einem engen Fischbecken', 'Revierkämpfe bei vielen Mäusen'], 'dichteunabhängig': ['Hagel vernichtet Gelege', 'Hochwasser flutet Baue'] } },
        A.mehrere,
      ],
      schwer: [
        wachstum(2),
        { art: 'offen', frage: 'Bei welcher Bestandsgröße sollte man fischen, um dauerhaft viel zu fangen? Begründe und nenne ein Risiko.', muster: 'Der Zuwachs ist bei etwa der halben Umweltkapazität am größten. Hält man den Bestand dort, kann man jährlich den Zuwachs entnehmen. Risiko: K ist nur geschätzt und schwankt. Wird der Bestand überschätzt, fischt man zu viel, er bricht zusammen. Deshalb plant man einen Sicherheitsabstand ein.' },
        { art: 'offen', frage: 'Auf der Insel St. Matthew setzte man 1944 29 Rentiere aus. 1963 waren es 6000, 1966 noch 42. Beschreibe und erkläre.', muster: 'Ohne Räuber und mit viel Flechten wuchs der Bestand fast exponentiell. Er überschritt die Umweltkapazität. Die langsam wachsenden Flechten wurden abgeweidet, die Kapazität selbst sank. In einem strengen Winter verhungerten fast alle. Dichteabhängiger Nahrungsmangel und dichteunabhängiges Wetter wirkten zusammen.' },
        { frage: 'Luchs und Schneeschuhhase schwanken periodisch. Auch auf einer Insel ohne Luchse schwanken die Hasen. Was folgt für die Hypothese „Nur der Luchs verursacht die Hasenzyklen“?', richtig: 'Sie ist widerlegt, weitere Ursachen wie Nahrung kommen infrage.', falsch: ['Sie ist bestätigt, denn die Hasen schwanken weiterhin periodisch.', 'Sie ist bestätigt, denn ohne Luchs gibt es andere Zahlen.', 'Sie kann nicht geprüft werden, weil Inseln keine Daten liefern.'], erkl: 'Treten Zyklen auch ohne Luchs auf, ist er dafür nicht notwendig. Er kann sie dennoch beeinflussen.' },
        { frage: 'Eine Art mit sehr langsamer Fortpflanzung und eine mit sehr schneller verlieren je 80 Prozent ihres Bestands. Welche Schutzplanung ist richtig?', richtig: 'Die langsame Art braucht länger Schutz, ihr Zuwachs je Jahr ist klein.', falsch: ['Die schnelle Art braucht länger Schutz, ihre Lebensdauer ist sehr kurz.', 'Beide erholen sich gleich rasch, weil gleich viel Prozent fehlen.', 'Die langsame Art erholt sich rascher, weil ihre Jungen größer sind.'], erkl: 'K-Strategen haben eine kleine Wachstumsrate und brauchen nach Verlusten viele Jahre.' },
        { art: 'offen', frage: 'Eine Hefekultur im geschlossenen Gefäß wächst, bleibt stationär und nimmt dann ab. Erkläre, warum das logistische Modell den letzten Abschnitt nicht beschreibt.', muster: 'Das Modell setzt eine gleichbleibende Umweltkapazität voraus, der sich die Population nur annähert. Im geschlossenen Gefäß werden aber die Nährstoffe verbraucht und nicht ersetzt, außerdem reichern sich Ethanol und andere Abfallstoffe an. Die Kapazität sinkt dadurch mit der Zeit, mehr Zellen sterben als entstehen.', punkte: ['K als konstant angenommen', 'Nährstoffverbrauch', 'giftige Stoffwechselprodukte', 'Absterbephase'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viele Millionen Zellen je ml enthält die Kultur nach 12 Stunden?', wert: 160, einheit: 'Millionen', tol: 0.001, weg: ['Der Punkt bei 12 h liegt bei 160.'], bild: M.hefe },
        { frage: 'Welcher Wert entspricht etwa der Umweltkapazität der Kultur?', richtig: '250 Millionen je ml', falsch: ['160 Millionen je ml', '125 Millionen je ml', '70 Millionen je ml'], erkl: 'Die Kurve läuft bei etwa 250 aus und steigt dann nicht mehr.', bild: M.hefe },
        { frage: 'In welcher Woche erreichen die Blattläuse erstmals ihr Maximum?', richtig: 'in Woche 3', falsch: ['in Woche 6', 'in Woche 9', 'in Woche 12'], erkl: 'Bei Woche 3 liegt der erste Höchstwert mit 100 Tieren je Pflanze.', bild: M.rb },
      ],
      mittel: [
        { art: 'zahl', frage: 'Wie groß ist der mittlere Zuwachs je Stunde zwischen 8 und 12 Stunden in Millionen je ml?', wert: 22.5, einheit: 'Millionen', tol: 0.0044, weg: ['Zuwachs 160 − 70 = 90', '90 : 4 = 22,5 je Stunde'], bild: M.hefe },
        { frage: 'Welche Regeln von Lotka und Volterra zeigen sich im Diagramm?', richtig: ['Beide Bestände schwanken periodisch.', 'Das Räubermaximum folgt zeitlich auf das Beutemaximum.', 'Die Höchstwerte der Beute kehren in ähnlicher Höhe wieder.'], falsch: ['Die Räuber erreichen ihr Maximum vor der Beute.', 'Die Beute stirbt nach jedem Räubermaximum aus.'], erkl: 'Die Läuse haben Maxima in den Wochen 3 und 15, die Käfer in den Wochen 6 und 18.', bild: M.rb },
        { frage: 'Warum flacht die Kurve nach etwa 16 Stunden ab?', richtig: 'Knappe Nährstoffe und Abfallstoffe hemmen die Vermehrung.', falsch: ['Die Zellen haben die Fähigkeit zur Teilung für immer verloren.', 'Die Wachstumsrate steigt, deshalb entstehen weniger Zellen.', 'Räuber fressen genau so viele Zellen, wie neu dazukommen.'], erkl: 'Mit steigender Dichte wirken dichteabhängige Faktoren stärker und die Zunahme je Zeit sinkt.', bild: M.hefe },
      ],
      schwer: [
        { frage: 'Man will aus der Kultur laufend möglichst viele neue Zellen ernten. Bei welcher Dichte sollte man sie halten?', richtig: 'bei etwa 125 Millionen je ml', falsch: ['bei etwa 250 Millionen je ml', 'bei etwa 20 Millionen je ml', 'bei etwa 230 Millionen je ml'], erkl: 'Im logistischen Wachstum ist der Zuwachs bei der halben Umweltkapazität am größten.', bild: M.hefe },
        { frage: 'Zwischen Woche 6 und 9 sinken beide Bestände. Welche Erklärung passt für die Marienkäfer?', richtig: 'Die Beute war schon knapper geworden, sodass Käfer Nahrung fehlte.', falsch: ['Die Blattläuse vermehrten sich so stark, dass sie Käfer verdrängten.', 'Die Käfer fraßen mehr, weil ihr eigener Bestand dabei abnahm.', 'Die Käfer starben, weil Blattläuse zu ihren Räubern wurden.'], erkl: 'Nach dem Rückgang der Läuse finden die Käfer weniger Nahrung. Ihr Bestand folgt verzögert.', bild: M.rb },
        { art: 'offen', frage: 'In Woche 9 wird ein Insektizid eingesetzt, das beide Arten gleich stark trifft. Sage den weiteren Verlauf voraus und begründe.', muster: 'Unmittelbar sinken beide Bestände. Danach erholen sich zuerst die Blattläuse, weil sie sich schnell vermehren und nun sehr wenige Feinde haben. Die Marienkäfer nehmen erst verzögert wieder zu, wenn genug Beute vorhanden ist. Vorübergehend kann es deshalb sogar mehr Läuse geben als ohne Eingriff. Das Modell vernachlässigt dabei Zuwanderung und Verstecke.', punkte: ['Beute erholt sich zuerst', 'Räuber verzögert', 'schnelle Vermehrung', 'Grenzen des Modells'], bild: M.rb },
      ] },
  ],
};
