import { aussagen, begriffe, bild } from '../helfer.js';
import { basen } from '../generatoren.js';
const B = begriffe([
  ['DNA', 'Molekül, das die Erbinformation trägt'],
  ['Nukleotid', 'Baustein der DNA aus Zucker, Phosphat und Base'],
  ['komplementär', 'sich passend ergänzend, wie A und T'],
  ['Gen', 'Abschnitt der DNA mit der Information für ein Produkt'],
  ['Chromosom', 'verdichtete DNA mit Proteinen'],
  ['Chromatid', 'eine der beiden gleichen Hälften eines verdoppelten Chromosoms'],
  ['diploid', 'mit doppeltem Chromosomensatz'],
  ['haploid', 'mit einfachem Chromosomensatz'],
  ['Replikation', 'Verdopplung der DNA'],
]);
const A = aussagen([
  'Adenin paart mit Thymin.',
  'Menschliche Körperzellen haben 46 Chromosomen.',
  'Eizellen sind haploid.',
  'Nach der Replikation enthält jeder Doppelstrang einen alten Strang.',
  'Die Information steckt in der Reihenfolge der Basen.',
], [
  ['Chromosomen sind immer X-förmig.', 'Die X-Form haben sie nur nach der Verdopplung, kurz vor der Teilung. Sonst liegen sie als lange Fäden vor.'],
  ['Verschiedene Zellen eines Menschen enthalten verschiedene Gene.', 'Fast alle Körperzellen enthalten dieselben Gene. Es sind nur verschiedene Gene aktiv.'],
  ['Ein Gen ist dasselbe wie ein Chromosom.', 'Ein Chromosom trägt Hunderte bis Tausende Gene.'],
  ['Bei der Replikation entstehen ein ganz alter und ein ganz neuer Doppelstrang.', 'Beide neuen Doppelstränge bestehen aus je einem alten und einem neuen Strang.'],
]);
export default {
  einstieg: 'In jeder deiner Zellen stecken rund zwei Meter DNA, aufgewickelt in einem Kern, der kleiner ist als ein Staubkorn.',
  abschnitte: [
    { titel: 'Der Bau der DNA', teile: [
      bild('dna', 'Die DNA-Doppelhelix'),
      'Die **DNA** (Desoxyribonukleinsäure) besteht aus zwei Strängen, die wie eine verdrehte Strickleiter umeinander laufen. Ihre Bausteine heißen **Nukleotide**. Jedes besteht aus einem Zucker (Desoxyribose), einem Phosphat und einer von vier **Basen**.',
      { art: 'tabelle', kopf: ['Base', 'paart mit', 'Wasserstoffbrücken'], zeilen: [['Adenin (A)', 'Thymin (T)', '2'], ['Guanin (G)', 'Cytosin (C)', '3']] },
      'Das ist die **komplementäre Basenpaarung**. Kennt man einen Strang, kennt man auch den anderen. Die Reihenfolge der Basen ist die Erbinformation. Ein **Gen** ist ein Abschnitt der DNA, der die Information für ein Produkt enthält, meist für ein Protein.',
      { art: 'merke', text: 'A paart mit T, G paart mit C.' },
      { art: 'beispiel', aufgabe: 'Wie lautet der komplementäre Strang zu A T G C C A?', schritte: ['Jede Base durch ihre Partnerbase ersetzen.', 'A wird T, T wird A, G wird C, C wird G.', 'Ergebnis: T A C G G T'] },
    ] },
    { titel: 'Chromosomen', teile: [
      'DNA ist um Proteine gewickelt. Vor einer Zellteilung wird sie stark verdichtet und als **Chromosom** sichtbar. Es besteht dann aus zwei gleichen **Chromatiden**, die am **Centromer** zusammenhängen.',
      bild('karyo-frau', 'Karyogramm einer Frau: 22 Paare Autosomen und zwei X-Chromosomen'),
      'Menschliche Körperzellen haben **46 Chromosomen**, also 23 Paare. Sie sind **diploid** (2n). Von jedem Paar stammt ein Chromosom von der Mutter, eines vom Vater. Solche Paare heißen **homolog**. Ei- und Spermienzellen sind **haploid** (n = 23).',
    ] },
    { titel: 'Die DNA kopiert sich', teile: [
      { art: 'liste', nummern: true, punkte: ['Ein Enzym öffnet die Doppelhelix wie einen **Reißverschluss**.', 'An beide Einzelstränge lagern sich passende Nukleotide an.', 'Das Enzym **DNA-Polymerase** verknüpft sie.', 'Es entstehen zwei gleiche Doppelstränge. Jeder besteht aus einem alten und einem neuen Strang (**semikonservativ**).'] },
      { art: 'merke', text: 'Bei der Replikation dient jeder alte Strang als Vorlage für einen neuen.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Chromosomen sind immer X-förmig.', richtig: 'Die X-Form haben sie nur nach der Verdopplung, kurz vor der Teilung. Sonst liegen sie als lange Fäden vor.' },
      { art: 'irrtum', falsch: 'Verschiedene Zellen eines Menschen enthalten verschiedene Gene.', richtig: 'Fast alle Körperzellen enthalten dieselben Gene. Es sind nur verschiedene Gene aktiv.' },
    ] },
  ],
  versuche: [
    { titel: 'DNA aus einer Tomate gewinnen', material: ['1 Tomate', '1 Gefrierbeutel', '3 g Kochsalz', '10 ml Spülmittel', '100 ml Wasser', 'Kaffeefilter', 'eiskalter Brennspiritus', 'Reagenzglas', 'Holzspieß'], schritte: ['Löse Salz und Spülmittel im Wasser.', 'Zerdrücke die Tomate im Beutel und knete sie mit der Lösung fünf Minuten vorsichtig durch.', 'Filtere den Brei.', 'Fülle etwas Filtrat ins Reagenzglas und lass eiskalten Spiritus langsam am Rand herunterlaufen.', 'Warte einige Minuten und wickle die Fäden mit dem Spieß auf.'], beobachtung: 'Zwischen den Schichten bilden sich weißliche, schleimige Fäden.', auswertung: ['Spülmittel zerstört die Membranen, Salz hilft beim Verklumpen. In kaltem Alkohol löst sich DNA nicht und fällt aus. Man sieht viele Millionen Moleküle zusammen, dazu Reste von Proteinen.'], sicherheit: 'Brennspiritus ist leicht entzündlich, keine offene Flamme. Nichts essen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['A paart mit T, G paart mit C.', 'Bei der Replikation dient jeder alte Strang als Vorlage für einen neuen.'] }] },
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
        basen(1),
        { art: 'zuordnen', frage: 'Wie viele Chromosomen hat die menschliche Zelle?', paare: [['Hautzelle', '46'], ['Eizelle', '23'], ['Mensch mit Trisomie 21, Hautzelle', '47']] },
        { frage: 'Woraus besteht ein Nukleotid?', richtig: 'Zucker, Phosphat und Base', falsch: ['Aminosäure und Fett', 'zwei Chromatiden', 'Glucose und Protein'] },
        A.eine,
      ],
      mittel: [
        basen(2),
        { art: 'reihenfolge', frage: 'Ordne von klein nach groß.', folge: ['Base', 'Nukleotid', 'Gen', 'Chromosom', 'Zellkern'] },
        { frage: 'Warum schmilzt DNA mit vielen G-C-Paaren erst bei höherer Temperatur?', richtig: 'G und C sind durch drei Wasserstoffbrücken verbunden.', falsch: ['G und C sind schwerer als Wasser.', 'A und T sind durch drei Brücken verbunden.', 'G und C bestehen aus Protein.'] },
        A.mehrere,
      ],
      schwer: [
        basen(3),
        { art: 'offen', frage: 'Vor einer Zellteilung wird die DNA einmal mit markierten Nukleotiden verdoppelt. Wie viele der vier DNA-Stränge eines Chromosoms aus zwei Chromatiden sind dann markiert? Begründe.', muster: 'Zwei. Die Doppelhelix besteht vor der Replikation aus zwei alten Strängen. Jeder dient als Vorlage für einen neuen, markierten Strang. Nach der Replikation gibt es zwei Doppelstränge mit je einem alten und einem markierten Strang.' },
        { art: 'offen', frage: 'Mensch und Banane haben viele ähnliche Gene. Wie lässt sich das erklären?', muster: 'Alle Lebewesen stammen von gemeinsamen Vorfahren ab. Grundlegende Vorgänge wie Zellatmung oder DNA-Verdopplung laufen in allen Zellen mit Kern ähnlich ab. Die Gene dafür blieben erhalten, haben sich aber in Einzelheiten verändert.' },
        A.berichtige,
      ] },
  ],
};
