import { aussagen, begriffe, bild } from '../helfer.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['Primaten', 'Ordnung der Säugetiere, zu der Affen und Menschen gehören'],
  ['Australopithecus', 'früher Vormensch mit aufrechtem Gang'],
  ['Homo erectus', 'Menschenart, die Feuer nutzte und Afrika verließ'],
  ['Homo sapiens', 'heutiger Mensch'],
  ['Neandertaler', 'ausgestorbene Menschenart in Europa und Westasien'],
  ['bipeder Gang', 'aufrechter Gang auf zwei Beinen'],
  ['kulturelle Evolution', 'Weitergabe von Wissen und Können durch Lernen'],
]);
const A = aussagen([
  'Der aufrechte Gang entstand vor dem großen Gehirn.',
  'Homo sapiens entstand in Afrika.',
  'Neandertaler und Homo sapiens hatten gemeinsame Nachkommen.',
  'Schimpansen haben 48 Chromosomen.',
  'Kulturelle Evolution verläuft schneller als biologische.',
], [
  ['Der Mensch stammt vom Affen ab, den wir im Zoo sehen.', 'Mensch und Schimpanse haben gemeinsame Vorfahren. Beide Linien haben sich seitdem weiterentwickelt.'],
  ['Die Evolution führt in einer geraden Linie zum Menschen.', 'Der Stammbaum ist ein Busch mit vielen Seitenästen. Oft lebten mehrere Arten gleichzeitig.'],
  ['Neandertaler waren dumme Höhlenmenschen.', 'Sie jagten gemeinsam, nutzten Feuer, versorgten Kranke und hatten ein ebenso großes Gehirn wie wir.'],
  ['Menschen und Dinosaurier lebten zur selben Zeit.', 'Die großen Dinosaurier starben vor 66 Millionen Jahren aus, die ersten Menschen lebten vor gut 2 Millionen Jahren.'],
]);
export default {
  einstieg: 'Vor 60 000 Jahren lebten noch mehrere Menschenarten gleichzeitig auf der Erde.',
  abschnitte: [
    { titel: 'Unsere nächsten Verwandten', teile: [
      'Schimpanse und Bonobo sind unsere nächsten lebenden Verwandten. Unsere DNA stimmt je nach Zählweise zu etwa 98 bis 99 Prozent überein, wenn man die vergleichbaren Abschnitte ansieht. Der letzte gemeinsame Vorfahr lebte vor rund 6 bis 7 Millionen Jahren.',
      { art: 'tabelle', kopf: ['Merkmal', 'Mensch', 'Schimpanse'], zeilen: [['Gang', 'dauerhaft aufrecht', 'meist vierfüßig, Knöchelgang'], ['Wirbelsäule', 'doppelt S-förmig', 'einfach gebogen'], ['Becken', 'schüsselförmig, breit', 'lang, schmal'], ['Fuß', 'Standfuß mit Gewölbe', 'Greiffuß'], ['Gehirn', 'etwa 1400 cm³', 'etwa 400 cm³'], ['Gebiss', 'parabelförmig, kleine Eckzähne', 'U-förmig, große Eckzähne'], ['Chromosomen', '46', '48'], ['Verhalten', 'Sprache, Kultur, Technik', 'Werkzeuggebrauch, Lernen, einfache Traditionen']] },
    ] },
    { titel: 'Stationen', teile: [
      { art: 'bild', ...S.menschbaum, unterschrift: 'Vereinfachter Stammbusch: Viele Linien starben aus.' },
      bild('lucy', 'Schädel von Australopithecus afarensis'),
      { art: 'tabelle', kopf: ['Vertreter', 'Zeit (vor)', 'Kennzeichen'], zeilen: [['Australopithecus', 'etwa 4 bis 2 Mio. Jahren', 'aufrechter Gang, kleines Gehirn'], ['Homo habilis', 'etwa 2,4 bis 1,5 Mio. Jahren', 'einfache Steinwerkzeuge'], ['Homo erectus', 'etwa 1,9 Mio. bis 110 000 Jahren', 'größeres Gehirn, Feuer, verlässt Afrika'], ['Neandertaler', 'etwa 400 000 bis 40 000 Jahren', 'kräftig, Jagd, Bestattungen'], ['Homo sapiens', 'seit etwa 300 000 Jahren', 'Kunst, weltweite Ausbreitung']] },
      'Der aufrechte Gang entstand **vor** dem großen Gehirn. Er machte die Hände frei und sparte beim Laufen in offener Landschaft Energie.',
      { art: 'merke', text: 'Mensch und Schimpanse haben gemeinsame Vorfahren. Der Mensch stammt nicht vom heutigen Schimpansen ab.' },
    ] },
    { titel: 'Alle Menschen sind Afrikaner', teile: [
      'Homo sapiens entstand in Afrika und breitete sich vor allem in den letzten 60 000 bis 70 000 Jahren über die Erde aus. Menschen außerhalb Afrikas tragen etwa 1 bis 2 Prozent DNA vom Neandertaler, es gab also gemeinsame Kinder.',
      'Alle heutigen Menschen sind sich genetisch sehr ähnlich. Die Hautfarbe ist eine Angepasstheit an die Sonnenstrahlung. Sie sagt nichts über andere Eigenschaften aus. **Menschenrassen gibt es biologisch nicht.**',
      'In Sachsen-Anhalt fand man in Neumark-Nord im Geiseltal rund 125 000 Jahre alte Spuren von Neandertalern, die dort Elefanten zerlegten.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Der Mensch stammt vom Affen ab, den wir im Zoo sehen.', richtig: 'Mensch und Schimpanse haben gemeinsame Vorfahren. Beide Linien haben sich seitdem weiterentwickelt.' },
      { art: 'irrtum', falsch: 'Die Evolution führt in einer geraden Linie zum Menschen.', richtig: 'Der Stammbaum ist ein Busch mit vielen Seitenästen. Oft lebten mehrere Arten gleichzeitig.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Mensch und Schimpanse haben gemeinsame Vorfahren. Der Mensch stammt nicht vom heutigen Schimpansen ab.'] }] },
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
        { art: 'sortieren', frage: 'Mensch oder Schimpanse?', gruppen: { Mensch: ['Standfuß', 'S-förmige Wirbelsäule', '46 Chromosomen'], Schimpanse: ['Greiffuß', 'große Eckzähne', '48 Chromosomen'] } },
        { art: 'reihenfolge', frage: 'Ordne nach dem ersten Auftreten, das älteste zuerst.', folge: ['Australopithecus', 'Homo habilis', 'Homo erectus', 'Neandertaler', 'Homo sapiens'], erkl: 'Homo habilis trat vor etwa 2,4, Homo erectus vor etwa 1,9 Millionen Jahren auf.' },
        { frage: 'Wo entstand Homo sapiens?', richtig: 'in Afrika', falsch: ['in Europa', 'in Asien', 'in Amerika'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Ein fossiles Becken ist kurz und schüsselförmig, der Schädel klein. Was folgt?', richtig: 'Das Wesen ging aufrecht und hatte ein kleines Gehirn.', falsch: ['Es ging auf vier Beinen.', 'Es war ein Homo sapiens.', 'Es lebte im Wasser.'] },
        { art: 'zuordnen', frage: 'Welcher Vorteil passt zum Merkmal?', paare: [['freie Hände', 'Werkzeuge und Kinder tragen'], ['S-förmige Wirbelsäule', 'federt Stöße ab'], ['Fußgewölbe', 'federnder, sparsamer Gang'], ['großes Gehirn', 'Sprache und Planung']] },
        { frage: 'Welche Belege sprechen für eine nahe Verwandtschaft von Mensch und Schimpanse?', richtig: ['sehr ähnliche DNA', 'gleicher Grundbauplan der Hand', 'ähnliche Blutgruppen'], falsch: ['beide leben in Afrika', 'beide essen Früchte'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Bei Menschen aus Regionen mit wenig Sonne kommt helle Haut häufiger vor, in Äquatornähe dunkle. Erkläre das mit Selektion.', muster: 'Starke UV-Strahlung schädigt Haut und baut Folsäure ab, die für die Entwicklung von Kindern wichtig ist. Dunkle Haut schützt davor. Bei wenig Sonne reicht helle Haut eher aus, um Vitamin D zu bilden. In jeder Region hatten Menschen mit passender Hautfarbe im Durchschnitt mehr gesunde Kinder.' },
        { art: 'offen', frage: 'Vergleiche biologische und kulturelle Evolution an einem Beispiel.', muster: 'Biologisch: Die Fähigkeit, Milchzucker auch als Erwachsener zu verdauen, breitete sich über Jahrtausende durch Selektion aus und wird über Gene vererbt. Kulturell: Das Smartphone verbreitete sich in wenigen Jahren durch Lernen und Nachahmen, auch zwischen Nichtverwandten. Kulturelle Evolution ist schneller, kann aber auch verloren gehen.' },
        A.berichtige,
      ] },
  ],
};
