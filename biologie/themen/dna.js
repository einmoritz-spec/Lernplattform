import { aussagen, begriffe, bild } from '../helfer.js';
import { basen } from '../generatoren.js';
import { balken } from '../diagramm.js';
const M = {
  basen: balken({ titel: 'Basenanteile in drei DNA-Proben', modell: true, y: 'Anteil in %', namen: ['A', 'T', 'G', 'C'], reihen: [['Probe 1', [31, 31, 19, 19]], ['Probe 2', [22, 22, 28, 28]], ['Probe 3', [25, 33, 24, 18]]] }),
  dichte: balken({ titel: 'DNA nach dem Wechsel von schwerem zu leichtem Stickstoff', modell: true, y: 'Anteil der Moleküle in %', namen: ['schwer', 'mittel', 'leicht'], reihen: [['Start', [100, 0, 0]], ['1. Verdopplung', [0, 100, 0]], ['2. Verdopplung', [0, 50, 50]]] }),
};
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
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die beiden Stränge der DNA werden zwischen den Basen durch {Wasserstoffbrücken} zusammengehalten. Außen wechseln sich Zucker und {Phosphat} ab.', dazu: ['Aminosäure', 'Peptidbindungen'] },
        { frage: 'Welcher Zucker ist in den Nukleotiden der DNA enthalten?', richtig: 'Desoxyribose', falsch: ['Glucose', 'Fructose', 'Saccharose'], erkl: 'Die DNA ist nach diesem Zucker benannt: Desoxyribonukleinsäure.' },
        { art: 'zuordnen', frage: 'Ordne jeder Zelle zu, wie ihre DNA vorliegt.', paare: [['Muskelzelle', 'diploid, 46 Chromosomen'], ['Spermienzelle', 'haploid, 23 Chromosomen'], ['Darmbakterium', 'kein Zellkern, meist ein DNA-Ring']] },
        A.eine,
      ],
      mittel: [
        basen(2),
        { art: 'reihenfolge', frage: 'Ordne von klein nach groß.', folge: ['Base', 'Nukleotid', 'Gen', 'Chromosom', 'Zellkern'] },
        { frage: 'Warum schmilzt DNA mit vielen G-C-Paaren erst bei höherer Temperatur?', richtig: 'G und C sind durch drei Wasserstoffbrücken verbunden.', falsch: ['G und C sind schwerer als Wasser.', 'A und T sind durch drei Brücken verbunden.', 'G und C bestehen aus Protein.'] },
        { art: 'zahl', frage: 'Ein DNA-Abschnitt ist 30 Basenpaare lang. In einem seiner Einzelstränge liegen 7 A und 5 T. Wie viele A-T-Basenpaare hat der Abschnitt?', wert: 12, einheit: 'Basenpaare', tol: 0.001, weg: ['Jedes A und jedes T im Einzelstrang gehört zu einem A-T-Paar.', '7 + 5 = 12'] },
        { frage: 'Die DNA einer Zelle hat vor der Replikation eine Länge von 2 m. Wie lang ist sie insgesamt danach?', richtig: '4 m, weil jedes Molekül verdoppelt wird', falsch: ['2 m, weil die alten Stränge geteilt werden', '1 m, weil sich die Chromosomen verdichten', '8 m, weil vier neue Stränge entstehen'], erkl: 'Aus jeder Doppelhelix werden zwei gleich lange Doppelhelices.' },
        { frage: 'Welche Aussagen über die Chromosomen einer Körperzelle einer Frau treffen zu?', richtig: ['Sie enthält 22 Paare Autosomen.', 'Von jedem Paar stammt eines vom Vater.', 'Sie enthält zwei X-Chromosomen.'], falsch: ['Homologe Chromosomen sind völlig identisch.', 'Sie enthält 23 Chromatiden.'], erkl: 'Homologe Chromosomen tragen die gleichen Gene, aber oft in verschiedenen Ausführungen.' },
        A.mehrere,
      ],
      schwer: [
        basen(3),
        { art: 'offen', frage: 'Vor einer Zellteilung wird die DNA einmal mit markierten Nukleotiden verdoppelt. Wie viele der vier DNA-Stränge eines Chromosoms aus zwei Chromatiden sind dann markiert? Begründe.', muster: 'Zwei. Die Doppelhelix besteht vor der Replikation aus zwei alten Strängen. Jeder dient als Vorlage für einen neuen, markierten Strang. Nach der Replikation gibt es zwei Doppelstränge mit je einem alten und einem markierten Strang.' },
        { art: 'offen', frage: 'Mensch und Banane haben viele ähnliche Gene. Wie lässt sich das erklären?', muster: 'Alle Lebewesen stammen von gemeinsamen Vorfahren ab. Grundlegende Vorgänge wie Zellatmung oder DNA-Verdopplung laufen in allen Zellen mit Kern ähnlich ab. Die Gene dafür blieben erhalten, haben sich aber in Einzelheiten verändert.' },
        { frage: 'Ein Stoff verhindert, dass sich die Wasserstoffbrücken der DNA vor der Teilung lösen. Was ist die unmittelbare Folge?', richtig: 'Es fehlen freie Einzelstränge als Vorlage.', falsch: ['Es werden nur noch G-C-Paare neu gebildet.', 'Es entstehen Zellen mit halbem Satz.', 'Es wird nur einer der beiden Stränge kopiert.'], erkl: 'Neue Nukleotide können sich nur an geöffnete Einzelstränge anlagern.' },
        { art: 'zahl', frage: 'Ein DNA-Molekül mit 1000 Basenpaaren wird dreimal nacheinander verdoppelt. Wie viele der entstandenen Doppelstränge enthalten noch einen ursprünglichen Strang?', wert: 2, einheit: 'Doppelstränge', tol: 0.001, weg: ['Es entstehen 2 · 2 · 2 = 8 Doppelstränge.', 'Die beiden alten Stränge bleiben erhalten und liegen in zwei verschiedenen Molekülen.'] },
        { art: 'offen', frage: 'Zwei Menschen haben in einem DNA-Abschnitt genau die gleichen Anteile an A, T, G und C. Jemand folgert: „Dann ist auch die Erbinformation gleich.“ Beurteile diese Aussage.', muster: 'Die Folgerung ist falsch. Die Information steckt in der Reihenfolge der Basen, nicht nur in ihrer Menge. Bei gleichen Anteilen sind sehr viele verschiedene Reihenfolgen möglich. Man müsste die Sequenzen Base für Base vergleichen.', punkte: ['Reihenfolge der Basen als Information', 'gleiche Anteile erlauben viele Sequenzen', 'Sequenzvergleich nötig'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Lies ab: Wie groß ist in Probe 1 der Anteil von Thymin?', wert: 31, einheit: '%', tol: 0.001, weg: ['Der Balken für T in Probe 1 reicht bis 31 %.'], bild: M.basen },
        { frage: 'Welche Base kommt in Probe 2 ebenso häufig vor wie Guanin?', richtig: 'Cytosin', falsch: ['Adenin', 'Thymin', 'Uracil'], erkl: 'G und C haben in Probe 2 beide 28 %, denn sie sind Partnerbasen.', bild: M.basen },
        { frage: 'Welche DNA liegt nach der ersten Verdopplung vor?', richtig: 'nur DNA mittlerer Dichte', falsch: ['nur DNA leichter Dichte', 'je zur Hälfte schwere und leichte', 'je zur Hälfte mittlere und leichte'], erkl: 'Nach der ersten Verdopplung steht nur der Balken bei „mittel“, und zwar bei 100 %.', bild: M.dichte },
      ],
      mittel: [
        { frage: 'Welche Probe lässt sich beim Erhitzen am schwersten in Einzelstränge trennen, wenn sie doppelsträngig ist?', richtig: 'Probe 2, weil sie den höchsten G-C-Anteil hat', falsch: ['Probe 1, weil sie den höchsten A-T-Anteil hat', 'Probe 1, weil ihre Paare drei Brücken haben', 'Probe 2, weil ihre Basen schwerer sind'], erkl: 'G-C-Paare haben drei Wasserstoffbrücken, A-T-Paare nur zwei.', bild: M.basen },
        { frage: 'Woraus besteht ein Molekül mittlerer Dichte?', richtig: 'aus einem schweren und einem leichten Strang', falsch: ['aus zwei Strängen mit gemischten Abschnitten', 'aus zwei schweren Strängen ohne Basen', 'aus zwei leichten Strängen mit mehr Basen'], erkl: 'Jeder alte, schwere Strang hat einen neuen Partner aus leichten Nukleotiden bekommen.', bild: M.dichte },
        { art: 'zahl', frage: 'Zu Beginn gibt es 50 DNA-Moleküle. Wie viele leichte Moleküle liegen nach der zweiten Verdopplung vor?', wert: 100, einheit: 'Moleküle', tol: 0.001, weg: ['Nach zwei Verdopplungen gibt es 50 · 4 = 200 Moleküle.', '50 % davon sind leicht: 100'], bild: M.dichte },
      ],
      schwer: [
        { frage: 'Welche Probe stammt vermutlich aus einem Virus mit einzelsträngiger DNA?', richtig: 'Probe 3, weil A und T ungleich häufig sind', falsch: ['Probe 1, weil G und C seltener als A sind', 'Probe 2, weil G häufiger als A ist', 'Probe 1, weil A häufiger als C ist'], erkl: 'In doppelsträngiger DNA ist der Anteil von A gleich dem von T und der von G gleich dem von C.', bild: M.basen },
        { art: 'zahl', frage: 'Für Probe 3 wird der fehlende zweite Strang neu gebildet. Wie viel Prozent Adenin enthält dann der gesamte Doppelstrang?', wert: 29, einheit: '%', tol: 0.001, weg: ['Der neue Strang hat so viel A wie der alte T, also 33 %.', 'Mittelwert aus beiden Strängen: (25 + 33) : 2 = 29 %'], bild: M.basen },
        { art: 'offen', frage: 'Jemand vermutet: „Bei der Verdopplung bleibt das alte Molekül ganz erhalten, daneben entsteht ein völlig neues.“ Prüfe diese Hypothese mit dem Diagramm.', muster: 'Nach der Hypothese müssten nach der ersten Verdopplung schwere und leichte Moleküle je zur Hälfte vorliegen. Gefunden wird aber nur DNA mittlerer Dichte. Die Hypothese ist damit widerlegt. Jedes neue Molekül besteht aus einem alten und einem neuen Strang, die Replikation ist semikonservativ.', punkte: ['Vorhersage der Hypothese', 'Vergleich mit 100 % mittlerer Dichte', 'semikonservative Replikation'], bild: M.dichte },
      ] },
  ],
};
