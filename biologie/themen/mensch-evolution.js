import { aussagen, begriffe, bild } from '../helfer.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  funde: tabelle({ titel: 'Vier Schädel und Skelette', modell: true, kopf: ['Fund', 'Alter', 'Gehirn in cm³'], zeilen: [['P', '1,5 Mio. Jahre', '900'], ['Q', '3,2 Mio. Jahre', '450'], ['R', '200 000 Jahre', '1400'], ['S', '2 Mio. Jahre', '630']] }),
  vielfalt: linien({ titel: 'Genetische Vielfalt heutiger Bevölkerungen', modell: true, x: 'Entfernung von Afrika in 1000 km', y: 'Vielfalt (Afrika = 100)', reihen: [['Bevölkerungen', [[0, 100], [5, 93], [10, 86], [15, 80], [20, 72], [25, 66]]]], art: 'punkte' }),
};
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
        { frage: 'Welche Tiere sind unsere nächsten lebenden Verwandten?', richtig: 'Schimpanse und Bonobo', falsch: ['Gorilla und Orang-Utan', 'Gibbon und Pavian', 'Orang-Utan und Gibbon'], erkl: 'Mit ihnen teilen wir den jüngsten gemeinsamen Vorfahren.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Der Mensch hat ein {schüsselförmiges} Becken und einen Standfuß mit {Gewölbe}.', dazu: ['längliches', 'Greifzeh'] },
        { art: 'zuordnen', frage: 'Ordne jedem Vertreter ein Kennzeichen zu.', paare: [['Australopithecus', 'aufrecht mit kleinem Gehirn'], ['Homo habilis', 'erste einfache Steinwerkzeuge'], ['Homo erectus', 'breitet sich aus Afrika aus'], ['Neandertaler', 'lebte in Europa und Westasien']] },
        A.eine,
      ],
      mittel: [
        { frage: 'Ein fossiles Becken ist kurz und schüsselförmig, der Schädel klein. Was folgt?', richtig: 'Das Wesen ging aufrecht und hatte ein kleines Gehirn.', falsch: ['Es ging auf vier Beinen.', 'Es war ein Homo sapiens.', 'Es lebte im Wasser.'] },
        { art: 'zuordnen', frage: 'Welcher Vorteil passt zum Merkmal?', paare: [['freie Hände', 'Werkzeuge und Kinder tragen'], ['S-förmige Wirbelsäule', 'federt Stöße ab'], ['Fußgewölbe', 'federnder, sparsamer Gang'], ['großes Gehirn', 'Sprache und Planung']] },
        { frage: 'Welche Belege sprechen für eine nahe Verwandtschaft von Mensch und Schimpanse?', richtig: ['sehr ähnliche DNA', 'gleicher Grundbauplan der Hand', 'ähnliche Blutgruppen'], falsch: ['beide leben in Afrika', 'beide essen Früchte'] },
        { frage: 'Forscher finden alte Fußspuren mit Fußgewölbe und anliegender großer Zehe, aber ohne Handabdrücke. Was zeigen sie?', richtig: 'einen aufrechten Gang auf zwei Beinen', falsch: ['einen Knöchelgang auf allen vieren', 'ein sehr großes und schweres Gehirn', 'einen Greiffuß zum Klettern im Baum'], erkl: 'Gewölbe und anliegende Zehe gehören zum Standfuß, Hände wurden nicht aufgesetzt.' },
        { frage: 'Welche Beispiele gehören zur kulturellen Evolution?', richtig: ['Kinder lernen von Eltern das Kochen', 'Wissen wird in Büchern weitergegeben'], falsch: ['Eckzähne wurden im Lauf der Zeit kleiner', 'Haut wurde in sonnigen Gebieten dunkler'], erkl: 'Kulturelles wird durch Lernen weitergegeben, nicht über Gene.' },
        { art: 'zahl', frage: 'Das Gehirn des Menschen hat etwa 1400 cm³, das des Schimpansen etwa 400 cm³. Wievielmal so groß ist das menschliche Gehirn?', wert: 3.5, einheit: '', tol: 0.0286, weg: ['1400 : 400 = 3,5'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Bei Menschen aus Regionen mit wenig Sonne kommt helle Haut häufiger vor, in Äquatornähe dunkle. Erkläre das mit Selektion.', muster: 'Starke UV-Strahlung schädigt Haut und baut Folsäure ab, die für die Entwicklung von Kindern wichtig ist. Dunkle Haut schützt davor. Bei wenig Sonne reicht helle Haut eher aus, um Vitamin D zu bilden. In jeder Region hatten Menschen mit passender Hautfarbe im Durchschnitt mehr gesunde Kinder.' },
        { art: 'offen', frage: 'Vergleiche biologische und kulturelle Evolution an einem Beispiel.', muster: 'Biologisch: Die Fähigkeit, Milchzucker auch als Erwachsener zu verdauen, breitete sich über Jahrtausende durch Selektion aus und wird über Gene vererbt. Kulturell: Das Smartphone verbreitete sich in wenigen Jahren durch Lernen und Nachahmen, auch zwischen Nichtverwandten. Kulturelle Evolution ist schneller, kann aber auch verloren gehen.' },
        { frage: 'Das menschliche Chromosom 2 gleicht zwei Chromosomen des Schimpansen, die aneinandergereiht sind. Was erklärt das am besten?', richtig: 'Bei Vorfahren des Menschen verschmolzen zwei Chromosomen.', falsch: ['Bei Vorfahren des Menschen ging ein Chromosom verloren.', 'Der Mensch stammt direkt vom heutigen Schimpansen ab.', 'Menschen und Schimpansen sind nicht näher verwandt.'], erkl: 'So wurden aus 24 Chromosomenpaaren 23, wobei die Gene weitgehend erhalten blieben.' },
        { frage: 'Ein Schädel hat die Öffnung für das Rückenmark mittig an der Unterseite statt hinten. Was lässt sich daraus schließen?', richtig: 'Der Kopf saß oben auf einer aufrechten Wirbelsäule.', falsch: ['Der Kopf hing vorn an einer waagerechten Wirbelsäule.', 'Das Lebewesen besaß ein besonders großes Gehirn.', 'Das Lebewesen lebte überwiegend hoch in den Bäumen.'], erkl: 'Beim aufrechten Gang ruht der Schädel von oben auf der Wirbelsäule.' },
        { art: 'offen', frage: 'Jemand behauptet: „Der Neandertaler war der Vorfahr aller heutigen Menschen.“ Prüfe die Aussage.', muster: 'Homo sapiens entstand in Afrika und nicht aus dem Neandertaler. Beide lebten eine Zeit lang gleichzeitig und hatten gemeinsame Kinder. Deshalb tragen Menschen außerhalb Afrikas etwa 1 bis 2 Prozent Neandertaler-DNA. Der Neandertaler ist also nur für einen kleinen Teil der Erbanlagen vieler Menschen ein Vorfahr, nicht der Ursprung unserer Art.', punkte: ['Ursprung in Afrika', 'gleichzeitiges Leben und Vermischung', 'kleiner DNA-Anteil'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welcher Fund ist der älteste?', richtig: 'Fund Q', falsch: ['Fund P', 'Fund R', 'Fund S'], erkl: 'Q ist 3,2 Millionen Jahre alt.', bild: M.funde },
        { art: 'zahl', frage: 'Lies ab: Wie groß ist das Gehirnvolumen von Fund S?', wert: 630, einheit: 'cm³', tol: 0.001, weg: ['In der Zeile S steht 630.'], bild: M.funde },
        { frage: 'Wie ändert sich die genetische Vielfalt mit der Entfernung von Afrika?', richtig: 'Sie nimmt ab.', falsch: ['Sie nimmt zu.', 'Sie bleibt gleich.', 'Sie schwankt stark.'], erkl: 'Die Punkte liegen mit wachsender Entfernung immer tiefer.', bild: M.vielfalt },
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Funde nach dem Alter, den ältesten zuerst.', folge: ['Fund Q', 'Fund S', 'Fund P', 'Fund R'], erkl: '3,2 Mio., 2 Mio., 1,5 Mio. und 200 000 Jahre', bild: M.funde },
        { art: 'zahl', frage: 'Um wie viele Einheiten ist die Vielfalt bei 20 000 km geringer als bei 0 km?', wert: 28, einheit: '', tol: 0.0714, weg: ['100 − 72 = 28'], bild: M.vielfalt },
        { frage: 'Welche Erklärung passt zum Verlauf?', richtig: 'Kleine Gruppen nahmen nur einen Teil der Allele mit.', falsch: ['Auf langen Wegen lösten sich viele Gene einfach auf.', 'Fern von Afrika gab es überhaupt keine Mutationen.', 'Die Menschen wurden unterwegs zu neuen Arten.'], erkl: 'Jede Abwanderung einer kleinen Gruppe brachte nur eine Auswahl der vorhandenen Vielfalt mit.', bild: M.vielfalt },
      ],
      schwer: [
        { frage: 'Alle vier Skelette zeigen den aufrechten Gang. Welche Hypothese wird dadurch widerlegt?', richtig: 'Erst das große Gehirn ermöglichte den aufrechten Gang.', falsch: ['Der aufrechte Gang entstand vor dem großen Gehirn.', 'Das Gehirnvolumen nahm im Lauf der Zeit meist zu.', 'Frühe Vertreter hatten eher kleine Gehirne.'], erkl: 'Fund Q ging schon aufrecht, hatte aber nur ein kleines Gehirn.', bild: M.funde },
        { frage: 'Welche Annahme stützen die Daten am besten?', richtig: 'Homo sapiens breitete sich von Afrika aus.', falsch: ['Homo sapiens entstand auf mehreren Erdteilen.', 'Die Menschheit lässt sich in Rassen teilen.', 'Afrika wurde als letzter Erdteil besiedelt.'], erkl: 'Am Ursprung ist die Vielfalt am größten, weil sie sich dort am längsten ansammeln konnte.', bild: M.vielfalt },
        { art: 'offen', frage: 'Erkläre, warum diese Daten gegen die Einteilung der Menschen in Rassen sprechen.', muster: 'Die Vielfalt ändert sich allmählich und ohne scharfe Grenzen. Bevölkerungen fern von Afrika tragen vor allem eine Auswahl der Varianten, die es auch in Afrika gibt. Alle Menschen sind genetisch sehr ähnlich, und Unterschiede gehen fließend ineinander über. Abgrenzbare Gruppen, die man Rassen nennen könnte, gibt es biologisch nicht.', punkte: ['allmählicher Verlauf ohne Grenzen', 'große Ähnlichkeit aller Menschen', 'keine biologischen Rassen'], bild: M.vielfalt },
      ] },
  ],
};
