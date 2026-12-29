import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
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
        A.eine,
      ],
      mittel: [
        { frage: 'Ein Schädel hat ein zentral gelegenes Hinterhauptsloch und 450 cm³ Volumen. Was folgt?', richtig: 'aufrechter Gang bei kleinem Gehirn', falsch: ['großes Gehirn und Knöchelgang', 'moderner Mensch', 'kein Bezug zur Fortbewegung'] },
        { frage: 'Warum ist helle Haut in höheren Breiten wahrscheinlich von Vorteil?', richtig: 'Sie lässt mehr UV-Strahlung für die Bildung von Vitamin D durch.', falsch: ['Sie schützt besser vor Sonnenbrand.', 'Sie hält wärmer.', 'Sie bildet mehr Melanin.'] },
        { frage: 'Welche Befunde stützen die Out-of-Africa-Hypothese?', richtig: ['älteste Fossilien von Homo sapiens in Afrika', 'größte genetische Vielfalt in Afrika', 'Abnahme der Vielfalt mit der Entfernung von Afrika'], falsch: ['Neandertaler lebten in Europa', 'Schimpansen benutzen Werkzeuge'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Laktasepersistenz ist in Nordeuropa und bei Hirtenvölkern Ostafrikas häufig, beruht aber auf verschiedenen Mutationen. Deute.', muster: 'In beiden Regionen wurde Vieh gehalten, eine kulturelle Neuerung. Milch verdauen zu können, brachte dort Vorteile bei Nahrungsmangel und Trockenheit. Verschiedene zufällige Mutationen mit gleicher Wirkung wurden unabhängig durch Selektion häufiger. Das ist Konvergenz und zeigt, wie Kultur die biologische Evolution beeinflusst.' },
        { art: 'offen', frage: 'Eine Webseite behauptet, Menschen ließen sich biologisch in Rassen einteilen. Widerlege das sachlich.', muster: 'Etwa 85 Prozent der genetischen Unterschiede bestehen zwischen Menschen innerhalb einer Bevölkerung. Zwischen Bevölkerungen gibt es fließende Übergänge ohne feste Grenzen. Merkmale wie die Hautfarbe betreffen nur einen kleinen Teil des Erbguts und sind Anpassungen an die UV-Strahlung. Homo sapiens ist jung und hat sich ständig vermischt. Der Begriff hat keine biologische Grundlage, er diente zur Rechtfertigung von Unrecht.', punkte: ['Vielfalt innerhalb größer', 'fließende Übergänge', 'sichtbare Merkmale betreffen wenig Erbgut', 'historische Einordnung'] },
        A.berichtige,
      ] },
  ],
};
