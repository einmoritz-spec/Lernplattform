import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
import { balken, linien } from '../diagramm.js';
const M = {
  schaedel: balken({ titel: 'Mittleres Gehirnvolumen verschiedener Arten', modell: true, y: 'Volumen in cm³', namen: ['Schimpanse', 'Australopithecus', 'Homo erectus', 'Neandertaler', 'Homo sapiens'], reihen: [['Gehirn', [390, 450, 950, 1450, 1350]]] }),
  vielfalt: linien({ titel: 'Genetische Vielfalt und Entfernung von Ostafrika', modell: true, x: 'Entfernung in 1000 km', y: 'Vielfalt in %', reihen: [['Bevölkerungen', [[0, 100], [5, 94], [10, 89], [15, 82], [20, 76], [25, 70]]]] }),
};
const B = begriffe([
  ['Hominisation', 'Vorgang der Menschwerdung'],
  ['Out-of-Africa-Hypothese', 'Homo sapiens entstand in Afrika und breitete sich von dort aus'],
  ['kulturelle Evolution', 'Weitergabe und Veränderung von Wissen und Techniken'],
  ['Laktasepersistenz', 'Fähigkeit, auch als Erwachsener Milchzucker zu verdauen'],
  ['Hinterhauptsloch', 'Öffnung im Schädel, durch die das Rückenmark zieht'],
  ['Tradition', 'durch Lernen weitergegebenes Verhalten'],
  ['Bipedie', 'Fortbewegung auf zwei Beinen'],
]);
const A = aussagen([
  'Der aufrechte Gang ist älter als das große Gehirn.',
  'Die genetische Vielfalt ist in Afrika am größten.',
  'Kulturelle Evolution verläuft schneller als biologische.',
  'Schimpansen benutzen Werkzeuge.',
  'Alle heutigen Menschen gehören zur Art Homo sapiens.',
], [
  ['Die Evolution des Menschen verlief als gerade Leiter vom Affen zu uns.', 'Sie gleicht einem verzweigten Busch. Zeitweise lebten mehrere Menschenarten gleichzeitig.'],
  ['Die Hautfarbe zeigt verschiedene Menschenrassen.', 'Sie ist eine Anpassung an die UV-Strahlung und verändert sich fließend mit der geografischen Breite. Über die übrige Verwandtschaft sagt sie wenig.'],
  ['Neandertaler waren unsere direkten Vorfahren.', 'Sie waren eine Schwestergruppe, mit der sich Homo sapiens teilweise vermischte.'],
  ['Erlerntes Wissen wird über Gene vererbt.', 'Es wird durch Lernen, Sprache und Schrift weitergegeben.'],
]);
export default {
  einstieg: 'Etwa zwei Prozent der DNA vieler Menschen stammen von Neandertalern.',
  abschnitte: [
    { titel: 'Biologische Evolution', teile: [
      { art: 'bild', ...S.menschbaum, unterschrift: 'Zeitstrahl der Menschwerdung' },
      { art: 'tabelle', kopf: ['Merkmal', 'Schimpanse', 'Mensch'], zeilen: [['Fortbewegung', 'Knöchelgang, Klettern', 'aufrechter Gang'], ['Wirbelsäule', 'C-förmig', 'doppelt S-förmig'], ['Becken', 'lang und schmal', 'kurz, schüsselförmig'], ['Fuß', 'Greiffuß', 'Standfuß mit Gewölbe'], ['Hinterhauptsloch', 'weiter hinten', 'zentral unter dem Schädel'], ['Gehirnvolumen', 'etwa 400 cm³', 'etwa 1350 cm³']] },
      'Der aufrechte Gang kam **vor** dem großen Gehirn. Vorteile können freie Hände, weiter Blick und geringer Energiebedarf beim Gehen sein.',
      '**Out of Africa:** Homo sapiens entstand vor rund 300 000 Jahren in Afrika. Vor etwa 60 000 bis 70 000 Jahren breitete er sich weltweit aus. Dafür sprechen Fossilien und die größte genetische Vielfalt in Afrika. Dabei kam es zu Vermischungen mit Neandertalern und Denisova-Menschen.',
      'Alle Menschen gehören zu einer Art. Die genetischen Unterschiede innerhalb einer Bevölkerung sind größer als die zwischen Bevölkerungen. **Biologische Menschenrassen gibt es nicht.**',
      { art: 'merke', text: 'Der Mensch ist ein Ergebnis biologischer und kultureller Evolution, die sich gegenseitig beeinflussen.' },
    ] },
    { titel: 'Kulturelle Evolution', teile: [
      { art: 'tabelle', kopf: ['Biologische Evolution', 'Kulturelle Evolution'], zeilen: [['Weitergabe von Genen', 'Weitergabe von Wissen durch Sprache, Schrift'], ['nur an Nachkommen', 'an alle, auch an Ältere'], ['langsam, über Generationen', 'sehr schnell'], ['Mutation ist zufällig', 'Erfindungen oft gezielt'], ['Verlust kaum umkehrbar', 'Wissen kann verloren und wiederentdeckt werden']] },
      '**Beispiel für das Zusammenspiel:** Mit der Viehhaltung wurden Allele häufiger, durch die Erwachsene Milchzucker verdauen können (**Laktasepersistenz**).',
    ] },
    { titel: 'Sozialverhalten der Primaten', teile: [
      { art: 'tabelle', kopf: ['Art', 'Zusammenleben', 'Vorteil'], zeilen: [['Gorilla', 'ein Männchen, mehrere Weibchen', 'Schutz der Jungen'], ['Schimpanse', 'viele Männchen und Weibchen, wechselnde Kleingruppen', 'gemeinsame Revierverteidigung'], ['Bonobo', 'starke Bündnisse der Weibchen', 'Konflikte werden oft friedlich gelöst'], ['Gibbon', 'meist Paare', 'gemeinsames Revier']] },
      'Schimpansen angeln Termiten mit Stöcken und geben die Technik weiter. Auch das ist eine Form von **Tradition**.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Die Evolution des Menschen verlief als gerade Leiter vom Affen zu uns.', richtig: 'Sie gleicht einem verzweigten Busch. Zeitweise lebten mehrere Menschenarten gleichzeitig.' },
      { art: 'irrtum', falsch: 'Die Hautfarbe zeigt verschiedene Menschenrassen.', richtig: 'Sie ist eine Anpassung an die UV-Strahlung und verändert sich fließend mit der geografischen Breite. Über die übrige Verwandtschaft sagt sie wenig.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Der Mensch ist ein Ergebnis biologischer und kultureller Evolution, die sich gegenseitig beeinflussen.'] }] },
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
        { art: 'sortieren', frage: 'Schimpanse oder Mensch?', gruppen: { Mensch: ['doppelt S-förmige Wirbelsäule', 'Standfuß', 'schüsselförmiges Becken'], Schimpanse: ['Greiffuß', 'Knöchelgang'] } },
        { art: 'sortieren', frage: 'Biologische oder kulturelle Evolution?', gruppen: { biologisch: ['Mutation', 'Weitergabe nur an Nachkommen'], kulturell: ['Schrift', 'Weitergabe an Gleichaltrige'] } },
        { art: 'reihenfolge', frage: 'Ordne vom ältesten zum jüngsten Ereignis.', folge: ['aufrechter Gang', 'erste Steinwerkzeuge', 'Homo erectus verlässt Afrika', 'Homo sapiens entsteht', 'Ackerbau'] },
        { frage: 'Wo entstand Homo sapiens nach heutigem Wissen?', richtig: 'in Afrika', falsch: ['in Europa', 'in Ostasien', 'in Australien'], erkl: 'Die ältesten Fossilien und die größte genetische Vielfalt finden sich in Afrika.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Fortbewegung auf zwei Beinen heißt {Bipedie}. Die Menschwerdung nennt man {Hominisation}.', dazu: ['Tradition', 'Laktasepersistenz'] },
        { frage: 'Welche Merkmale des Skeletts gehören zum aufrechten Gang?', richtig: ['schüsselförmiges Becken', 'doppelt S-förmige Wirbelsäule', 'Fuß mit Längsgewölbe'], falsch: ['abspreizbare große Zehe', 'Hinterhauptsloch weit hinten'], erkl: 'Greiffuß und weit hinten liegendes Hinterhauptsloch passen zum Klettern und Knöchelgang.' },
        A.eine,
      ],
      mittel: [
        { frage: 'Ein Schädel hat ein zentral gelegenes Hinterhauptsloch und 450 cm³ Volumen. Was folgt?', richtig: 'aufrechter Gang bei kleinem Gehirn', falsch: ['großes Gehirn und Knöchelgang', 'moderner Mensch', 'kein Bezug zur Fortbewegung'] },
        { frage: 'Warum ist helle Haut in höheren Breiten wahrscheinlich von Vorteil?', richtig: 'Sie lässt mehr UV-Strahlung für die Bildung von Vitamin D durch.', falsch: ['Sie schützt besser vor Sonnenbrand.', 'Sie hält wärmer.', 'Sie bildet mehr Melanin.'] },
        { frage: 'Welche Befunde stützen die Out-of-Africa-Hypothese?', richtig: ['älteste Fossilien von Homo sapiens in Afrika', 'größte genetische Vielfalt in Afrika', 'Abnahme der Vielfalt mit der Entfernung von Afrika'], falsch: ['Neandertaler lebten in Europa', 'Schimpansen benutzen Werkzeuge'] },
        { frage: 'Eine Gruppe Affen wäscht Kartoffeln, seit ein Jungtier damit begann. Wie ist das einzuordnen?', richtig: 'als Tradition durch Lernen von anderen', falsch: ['als neue Mutation in allen Tieren', 'als angeborenes Verhalten der Art', 'als Gendrift in der Affengruppe'], erkl: 'Verhalten, das durch Beobachten weitergegeben wird, ist eine Form kultureller Weitergabe.' },
        { frage: 'Was zeigt, dass kulturelle Evolution anders verläuft als biologische?', richtig: ['Eine Erfindung kann sich in wenigen Jahren weltweit verbreiten.', 'Großeltern können von ihren Enkeln eine Technik lernen.', 'Verlorenes Wissen lässt sich aus Schriften zurückgewinnen.'], falsch: ['Kinder erben die Lesefähigkeit fertig über ihre Gene.', 'Neues Wissen entsteht nur durch zufällige Mutationen.'], erkl: 'Kultur wird durch Lernen weitergegeben, nicht über Gene, und kann alle Richtungen nehmen.' },
        { art: 'sortieren', frage: 'Körperbau, Kultur oder beides im Zusammenspiel?', gruppen: { biologisch: ['größeres Gehirn', 'kürzeres Becken'], kulturell: ['Buchdruck', 'Töpferhandwerk'], Zusammenspiel: ['Milchviehhaltung und Laktasepersistenz'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Laktasepersistenz ist in Nordeuropa und bei Hirtenvölkern Ostafrikas häufig, beruht aber auf verschiedenen Mutationen. Deute.', muster: 'In beiden Regionen wurde Vieh gehalten, eine kulturelle Neuerung. Milch verdauen zu können, brachte dort Vorteile bei Nahrungsmangel und Trockenheit. Verschiedene zufällige Mutationen mit gleicher Wirkung wurden unabhängig durch Selektion häufiger. Das ist Konvergenz und zeigt, wie Kultur die biologische Evolution beeinflusst.' },
        { art: 'offen', frage: 'Eine Webseite behauptet, Menschen ließen sich biologisch in Rassen einteilen. Widerlege das sachlich.', muster: 'Etwa 85 Prozent der genetischen Unterschiede bestehen zwischen Menschen innerhalb einer Bevölkerung. Zwischen Bevölkerungen gibt es fließende Übergänge ohne feste Grenzen. Merkmale wie die Hautfarbe betreffen nur einen kleinen Teil des Erbguts und sind Anpassungen an die UV-Strahlung. Homo sapiens ist jung und hat sich ständig vermischt. Der Begriff hat keine biologische Grundlage, er diente zur Rechtfertigung von Unrecht.', punkte: ['Vielfalt innerhalb größer', 'fließende Übergänge', 'sichtbare Merkmale betreffen wenig Erbgut', 'historische Einordnung'] },
        { frage: 'Ein Forscher behauptet: „Das große Gehirn war die Voraussetzung für den aufrechten Gang.“ Welcher Fund widerspricht dem am deutlichsten?', richtig: 'ein sehr altes Becken eines Zweibeiners mit kleinem Schädel', falsch: ['ein junger Schädel eines Menschen mit sehr großem Gehirn', 'ein Steinwerkzeug neben Knochen von Homo erectus', 'ein Kletterfuß eines heute lebenden Menschenaffen'], erkl: 'Zweibeinigkeit bei kleinem Gehirn zeigt, dass sie auch ohne großes Gehirn entstehen konnte.' },
        { frage: 'Menschen außerhalb Afrikas tragen im Mittel mehr Neandertaler-DNA als Menschen südlich der Sahara. Welche Erklärung passt am besten?', richtig: 'Die Vermischung geschah vor allem nach dem Auszug aus Afrika.', falsch: ['Die Neandertaler entstanden südlich der Sahara und wanderten aus.', 'Die DNA entstand in Europa neu durch dieselben Umweltbedingungen.', 'Menschen südlich der Sahara gehören zu einer anderen Art.'], erkl: 'Neandertaler lebten in Europa und Westasien. Dort trafen auswandernde Gruppen auf sie, spätere Rückwanderungen brachten nur wenig davon nach Afrika.' },
        { art: 'offen', frage: 'In Bevölkerungen mit sehr stärkereicher Ernährung findet man im Mittel mehr Kopien des Gens für Speichelamylase. Deute den Befund und nenne eine Prüfung, um Zufall auszuschließen.', muster: 'Ackerbau als kulturelle Neuerung veränderte die Ernährung. Menschen mit mehr Genkopien konnten Stärke vermutlich besser nutzen und hatten etwas mehr Nachkommen, sodass die Kopienzahl häufiger wurde. Ein Vergleich vieler nicht näher verwandter Bevölkerungen mit und ohne stärkereiche Kost zeigt, ob der Zusammenhang unabhängig mehrfach auftritt. Zusätzlich kann man mit neutralen DNA-Abschnitten prüfen, ob Gendrift den Unterschied erklärt.', punkte: ['Kultur verändert Selektion', 'Fortpflanzungsvorteil', 'Vergleich mehrerer Bevölkerungen', 'Ausschluss von Gendrift'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welche Art hat hier das größte mittlere Gehirnvolumen?', richtig: 'Neandertaler', falsch: ['Homo sapiens', 'Homo erectus', 'Australopithecus'], erkl: 'Der Balken der Neandertaler ist mit 1450 cm³ am höchsten.', bild: M.schaedel },
        { art: 'zahl', frage: 'Wie groß ist das mittlere Volumen bei Homo erectus?', wert: 950, einheit: 'cm³', tol: 0.001, weg: ['Der Balken von Homo erectus reicht bis 950.'], bild: M.schaedel },
        { frage: 'Wie ändert sich die Vielfalt mit wachsender Entfernung von Ostafrika?', richtig: 'Sie nimmt ab.', falsch: ['Sie nimmt zu.', 'Sie bleibt gleich.', 'Sie steigt und fällt.'], erkl: 'Die Kurve fällt von 100 auf 70 %.', bild: M.vielfalt },
      ],
      mittel: [
        { frage: 'Welcher Vorgang erklärt den Verlauf?', richtig: 'wiederholte Gründereffekte bei der Ausbreitung', falsch: ['stärkere Mutationsraten nahe an Ostafrika', 'gerichtete Selektion auf große Entfernung', 'ständiger Genfluss aus sehr fernen Gebieten'], erkl: 'Jede neue Siedlergruppe nahm nur einen Teil der Allele mit.', bild: M.vielfalt },
        { art: 'zahl', frage: 'Um das Wievielfache ist das Gehirn von Homo sapiens größer als das von Australopithecus?', wert: 3, einheit: '-fach', tol: 0.001, weg: ['1350 : 450 = 3'], bild: M.schaedel },
        { frage: 'Warum lässt sich aus den Werten keine Rangfolge der Intelligenz ablesen?', richtig: 'Auch Körpergröße und Bau des Gehirns beeinflussen die Leistung.', falsch: ['Das Volumen hat mit dem Gehirn und seiner Leistung nichts zu tun.', 'Fossile Schädel erlauben überhaupt keine Messung eines Volumens.', 'Alle Arten mit mehr als 400 cm³ denken genau gleich gut.'], erkl: 'Neandertaler hatten mehr Volumen als wir. Das Volumen allein sagt wenig über einzelne Fähigkeiten.', bild: M.schaedel },
      ],
      schwer: [
        { frage: 'Welche Aussage über eine Abstammung ist mit den Daten allein nicht haltbar?', richtig: 'Homo sapiens stammt vom Neandertaler ab, weil dessen Gehirn größer war.', falsch: ['Australopithecus hatte im Mittel ein kleineres Gehirn als Homo erectus.', 'Homo sapiens hat im Mittel ein größeres Gehirn als Homo erectus.', 'Schimpansen haben im Mittel ein kleineres Gehirn als Neandertaler.'], erkl: 'Volumen belegt keine Abstammung. Neandertaler und Homo sapiens sind Schwestergruppen.', bild: M.schaedel },
        { frage: 'Welche Schlüsse sind zulässig?', richtig: ['Die Daten sind mit einem Ursprung in Afrika vereinbar.', 'Fossilfunde können diese Deutung unabhängig prüfen.', 'Auch weit entfernte Bevölkerungen haben noch den größeren Teil der Vielfalt.'], falsch: ['Weit entfernte Bevölkerungen bilden eine eigene biologische Rasse.', 'Geringere Vielfalt bedeutet geringere Fähigkeiten der Menschen.'], erkl: 'Die Vielfalt nimmt allmählich ab, ohne scharfe Grenzen. Sie sagt nichts über den Wert oder das Können von Menschen.', bild: M.vielfalt },
        { art: 'offen', frage: 'Erkläre, warum der Verlauf für eine Ausbreitung in vielen Schritten spricht und nicht für getrennte Ursprünge auf den Kontinenten.', muster: 'Bei einer schrittweisen Ausbreitung gründet jeweils ein Teil der Bevölkerung neue Siedlungen und trägt nur eine Auswahl der Allele weiter. So sinkt die Vielfalt allmählich mit der Entfernung. Bei voneinander unabhängigen Ursprüngen wäre kein solch gleichmäßiges Gefälle von einer Region aus zu erwarten, und die Gruppen müssten sich viel stärker unterscheiden. Die fließenden Übergänge passen auch zu ständigem Austausch.', punkte: ['serielle Gründereffekte', 'allmähliche Abnahme', 'Widerspruch zu getrennten Ursprüngen', 'Out of Africa'], bild: M.vielfalt },
      ] },
  ],
};
