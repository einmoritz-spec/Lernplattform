import { aussagen, begriffe, bild } from '../helfer.js';
import { chromosomen } from '../generatoren.js';
import * as S from '../schemata.js';
import { balken, linien } from '../diagramm.js';
const M = {
  dna: linien({ titel: 'DNA-Gehalt je Zelle bei der Bildung von Spermien', modell: true, x: 'Zeit (willkürliche Einheit)', y: 'DNA je Zelle (Vielfache von C)', reihen: [['DNA je Zelle', [[0, 2], [2, 2], [4, 4], [7, 4], [7.2, 2], [9, 2], [9.2, 1], [11, 1]]]] }),
  phasen: balken({ titel: 'Verteilung der Zellen auf die Phasen mit und ohne Stoff X', modell: true, y: 'Anteil der Zellen in %', namen: ['G₁', 'S', 'G₂', 'Mitose'], reihen: [['Kontrolle', [52, 30, 13, 5]], ['mit Stoff X', [14, 9, 12, 65]]] }),
};
const B = begriffe([
  ['Telomer', 'wiederholte Basenfolge, die das Chromosomenende schützt'],
  ['Telomerase', 'Enzym, das Chromosomenenden wieder verlängert'],
  ['Interphase', 'Abschnitt zwischen zwei Zellteilungen'],
  ['S-Phase', 'Abschnitt, in dem die DNA verdoppelt wird'],
  ['Kontrollpunkt', 'Stelle im Zellzyklus, an der Schäden geprüft werden'],
  ['Crossing-over', 'Austausch von Abschnitten zwischen Chromatiden homologer Chromosomen'],
  ['Rekombination', 'Neukombination vorhandener Allele'],
  ['Karyogramm', 'geordnete Darstellung aller Chromosomen einer Zelle'],
  ['Colchicin', 'Gift der Herbstzeitlosen, das den Aufbau der Spindelfasern verhindert'],
  ['Nondisjunction', 'ausbleibende Trennung von Chromosomen oder Chromatiden'],
]);
const A = aussagen([
  'Telomere werden bei Teilungen von Körperzellen meist kürzer.',
  'In der Anaphase I trennen sich homologe Chromosomen.',
  'In der Anaphase II trennen sich Schwesterchromatiden.',
  'Nach der S-Phase besteht ein Chromosom aus zwei Chromatiden.',
  'Crossing-over findet in der Prophase I statt.',
  'Ausdifferenzierte Nervenzellen befinden sich in der G₀-Phase.',
], [
  ['Mit den Telomeren gehen bei der ersten Teilung wichtige Gene verloren.', 'Telomere enthalten keine Bauanleitungen für Proteine. Sie schützen die Gene gerade vor Verlust.'],
  ['In der Interphase ruht die Zelle.', 'Sie wächst, arbeitet und verdoppelt ihre DNA. Nur die Teilung ruht.'],
  ['Durch Rekombination entstehen neue Allele.', 'Sie kombiniert vorhandene Allele neu. Neue Allele entstehen durch Mutation.'],
  ['In der ersten Reifeteilung trennen sich die Schwesterchromatiden.', 'Zuerst trennen sich die homologen Chromosomen, die Chromatiden erst in der zweiten.'],
  ['Für ein Karyogramm nimmt man Zellen in der Interphase.', 'In der Metaphase sind die Chromosomen am stärksten verkürzt und gut zu unterscheiden.'],
]);
export default {
  einstieg: 'Aus einem einzigen Elternpaar könnten rein rechnerisch über 70 Billionen verschiedene Kinder entstehen.',
  abschnitte: [
    { titel: 'Der Zellzyklus', teile: [
      { art: 'bild', ...S.zellzyklusring, unterschrift: 'Dauer der Phasen bei einer schnell wachsenden menschlichen Zelle, ungefähr' },
      { art: 'tabelle', kopf: ['Phase', 'Was geschieht'], zeilen: [['**G₁-Phase**', 'Zelle wächst, bildet Proteine'], ['**S-Phase**', 'DNA wird verdoppelt'], ['**G₂-Phase**', 'Kontrolle, Vorbereitung auf die Teilung'], ['**Mitose**', 'Prophase, Metaphase, Anaphase, Telophase'], ['Cytokinese', 'Zellplasma teilt sich'], ['G₀-Phase', 'Zelle teilt sich nicht, manche Zellen können zurückkehren']] },
      { art: 'modul', id: 'phasen', titel: 'Mitose im Detail', text: 'Wiederhole die vier Phasen.' },
      'An **Kontrollpunkten** prüft die Zelle, ob die DNA unbeschädigt ist und alle Chromosomen an Spindelfasern hängen.',
    ] },
    { titel: 'Rekombination in der Meiose', teile: [
      bild('meiose', 'Ablauf der Meiose'),
      { art: 'liste', punkte: ['**Interchromosomal:** Väterliche und mütterliche Chromosomen werden in der Anaphase I zufällig verteilt.', '**Intrachromosomal:** Beim **Crossing-over** in der Prophase I tauschen Chromatiden homologer Chromosomen Abschnitte aus.'] },
      { art: 'formel', tex: '2^{23} = 8\\,388\\,608', text: 'Zahl der Kombinationen beim Menschen allein durch die zufällige Verteilung' },
      { art: 'merke', text: 'Rekombination mischt vorhandene Allele neu. Neue Allele entstehen durch Mutation.' },
    ] },
    { titel: 'Telomere und Altern', teile: [
      { art: 'bild', ...S.telomer, unterschrift: 'Telomere als Schutzkappen an den Enden der Chromosomen' },
      '**Telomere** sind kurze, vielfach wiederholte Basenfolgen an den Chromosomenenden. Die DNA-Polymerase kann das Ende des Folgestrangs nicht vollständig kopieren. Deshalb werden Telomere bei jeder Teilung etwas kürzer. Sind sie zu kurz, teilt sich die Zelle nicht mehr. Das gilt als eine von mehreren Ursachen des Alterns. Das Enzym **Telomerase** verlängert sie wieder. Es ist in Zellen der Keimbahn und in Stammzellen aktiv, in den meisten Körperzellen kaum, in vielen Krebszellen dagegen wieder.',
    ] },
    { titel: 'Das Karyogramm', teile: [
      bild('karyo-frau', 'Karyogramm des Menschen'),
      'Für ein **Karyogramm** hält man Zellen mit Colchicin in der **Metaphase** an, färbt die Chromosomen und ordnet sie nach Größe, Lage des Centromers und Bandenmuster.',
      'Schreibweise: **46,XX** oder **46,XY**. Eine Trisomie 21 schreibt man 47,XX,+21. Das Turner-Syndrom ist 45,X, das Klinefelter-Syndrom 47,XXY.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'In der Interphase ruht die Zelle.', richtig: 'Sie wächst, arbeitet und verdoppelt ihre DNA. Nur die Teilung ruht.' },
      { art: 'irrtum', falsch: 'Durch Rekombination entstehen neue Allele.', richtig: 'Sie kombiniert vorhandene Allele neu. Neue Allele entstehen durch Mutation.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Rekombination mischt vorhandene Allele neu. Neue Allele entstehen durch Mutation.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne den Zellzyklus.', folge: ['G₁-Phase', 'S-Phase', 'G₂-Phase', 'Mitose', 'Cytokinese'] },
        { art: 'zuordnen', frage: 'Welches Syndrom gehört dazu?', paare: [['47,XX,+21', 'Trisomie 21'], ['45,X', 'Turner-Syndrom'], ['47,XXY', 'Klinefelter-Syndrom']] },
        { art: 'zuordnen', frage: 'Welche Phase der Mitose?', paare: [['Chromosomen verkürzen sich', 'Prophase'], ['Chromosomen liegen in der Mitte', 'Metaphase'], ['Chromatiden werden getrennt', 'Anaphase'], ['neue Kernhüllen entstehen', 'Telophase']] },
        { art: 'zuordnen', frage: 'Ordne die Schreibweise im Karyogramm zu.', paare: [['47,XY,+21', 'männlich, Chromosom 21 dreifach'], ['46,XX', 'weiblich, unauffällige Chromosomenzahl'], ['47,XX,+18', 'weiblich, Chromosom 18 dreifach'], ['46,XY', 'männlich, unauffällige Chromosomenzahl']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'In der {Prophase I} paaren sich die homologen Chromosomen. Dabei kommt es zum {Crossing-over}. Jede fertige Keimzelle besitzt einen {haploiden} Chromosomensatz.', dazu: ['Interphase', 'diploiden', 'Spleißen'] },
        { art: 'sortieren', frage: 'Mitose oder Meiose?', gruppen: { Mitose: ['zwei Tochterzellen', 'erbgleiche Zellen'], Meiose: ['vier Zellen', 'halbierter Chromosomensatz', 'Paarung der Homologen'] } },
        A.eine,
      ],
      mittel: [
        chromosomen(2),
        { frage: 'Zellen werden in der S-Phase gestoppt. Wie viel DNA enthalten sie im Vergleich zu G₁?', richtig: 'zwischen einfach und doppelt', falsch: ['genau halb so viel', 'immer das Vierfache', 'gar keine'] },
        { frage: 'Das Mittel Paclitaxel verhindert den Abbau der Spindelfasern. Warum wirkt es gegen Krebs?', richtig: 'Zellen bleiben in der Mitose stecken.', falsch: ['Die DNA wird nicht verdoppelt.', 'Es tötet Viren.', 'Die Meiose läuft schneller.'] },
        { art: 'zahl', frage: 'Wie viele Chromatiden enthält eine menschliche Körperzelle in der G₂-Phase?', wert: 92, einheit: 'Chromatiden', tol: 0.001, weg: ['Nach der S-Phase besteht jedes der 46 Chromosomen aus zwei Chromatiden', '46 · 2 = 92'] },
        { frage: 'Bei der Spermienbildung trennen sich die beiden Chromosomen 21 in der Anaphase I nicht. Welche Spermien entstehen aus dieser Ausgangszelle?', richtig: 'zwei mit zwei Chromosomen 21 und zwei ohne Chromosom 21', falsch: ['zwei normale, eines mit zwei und eines ohne Chromosom 21', 'eines mit drei Chromosomen 21 und drei ohne Chromosom 21', 'vier Spermien mit jeweils zwei Chromosomen 21'], erkl: 'Beide Homologen wandern in eine der zwei Zellen. Die zweite Reifeteilung läuft dann in beiden Zellen normal ab.' },
        { frage: 'Welche Vorgänge erhöhen die genetische Vielfalt der Keimzellen?', richtig: ['zufällige Verteilung der Homologen in Anaphase I', 'Austausch von Abschnitten in Prophase I'], falsch: ['Verdopplung der DNA in der S-Phase', 'Teilung des Zellplasmas am Ende der Meiose'], erkl: 'Vielfalt entsteht durch Neukombination. Die Replikation liefert identische Kopien, die Zellteilung verteilt nur das Plasma.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Eine Art hat 2n = 8 Chromosomen. Wie viele verschiedene Keimzellen sind durch zufällige Verteilung möglich, ohne Crossing-over?', wert: 16, einheit: 'Keimzellen', tol: 0.001, weg: ['n = 4', '2⁴ = 16'] },
        { art: 'offen', frage: 'Eine Frau hat ein Kind mit Turner-Syndrom (45,X) und Rotgrünblindheit. Sie selbst und der Vater sehen Farben normal. Erkläre.', muster: 'Rotgrünblindheit wird X-chromosomal-rezessiv vererbt. Der normalsichtige Vater trägt kein verändertes Allel. Das einzige X des Kindes stammt also von der Mutter, die Überträgerin ist. Die Keimzelle des Vaters enthielt kein Geschlechtschromosom, weil sich die Chromosomen bei der Meiose nicht richtig trennten oder eines verloren ging.' },
        { frage: 'Ein Junge hat den Karyotyp 47,XYY. Bei welchem Keimzellfehler kann dieser Karyotyp entstehen?', richtig: 'Fehler in der zweiten Reifeteilung beim Vater', falsch: ['Fehler in der ersten Reifeteilung beim Vater', 'Fehler in der ersten Reifeteilung bei der Mutter', 'Fehler in der zweiten Reifeteilung bei der Mutter'], erkl: 'Zwei Y-Chromosomen in einem Spermium entstehen, wenn sich die Schwesterchromatiden des Y nicht trennen. In der ersten Reifeteilung würden X und Y zusammenbleiben.' },
        { art: 'zahl', frage: 'Eine Art hat 2n = 6 Chromosomen. Alle homologen Chromosomen der Eltern sind unterscheidbar, Crossing-over findet nicht statt. Wie viele Chromosomenkombinationen sind bei den Zygoten eines Elternpaars möglich?', wert: 64, einheit: 'Kombinationen', tol: 0.001, weg: ['Je Elternteil 2³ = 8 Keimzelltypen', '8 · 8 = 64'] },
        { art: 'offen', frage: 'Erkläre, warum man im Karyogramm eine Trisomie 21 erkennt, eine Sichelzellkrankheit aber nicht.', muster: 'Ein Karyogramm zeigt Zahl, Größe, Form und Bandenmuster der Chromosomen. Bei der Trisomie 21 ist ein ganzes Chromosom zusätzlich vorhanden und damit sichtbar. Die Sichelzellkrankheit beruht auf dem Austausch eines einzigen Basenpaars. Eine so kleine Änderung verändert das Bild im Lichtmikroskop nicht, man braucht eine DNA-Analyse.', punkte: ['Was ein Karyogramm zeigt', 'Genommutation ist sichtbar', 'Genmutation ist zu klein', 'DNA-Analyse nötig'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zuordnen', frage: 'Ordne die Abschnitte der Kurve den Vorgängen zu.', paare: [['Anstieg von Zeit 2 bis 4', 'Verdopplung der DNA'], ['Abfall um Zeit 7', 'Trennung der homologen Chromosomen'], ['Abfall um Zeit 9', 'Trennung der Schwesterchromatiden']], bild: M.dna },
        { art: 'zahl', frage: 'Um wie viele Prozentpunkte liegt der Anteil der Zellen in der Mitose mit Stoff X höher als in der Kontrolle?', wert: 60, einheit: 'Prozentpunkte', tol: 0.0167, weg: ['65 % minus 5 % = 60 Prozentpunkte'], bild: M.phasen },
        { frage: 'In welcher Phase befinden sich in der Kontrolle die meisten Zellen?', richtig: 'in der G₁-Phase', falsch: ['in der S-Phase', 'in der G₂-Phase', 'in der Mitose'], erkl: 'Der Balken der G₁-Phase ist in der Kontrolle am höchsten.', bild: M.phasen },
      ],
      mittel: [
        { art: 'zahl', frage: 'Die Zelle enthält zur Zeit 1 insgesamt 6,6 pg DNA. Wie viel DNA enthält eine der Zellen zur Zeit 10?', wert: 3.3, einheit: 'pg', tol: 0.0303, weg: ['Zur Zeit 1 sind es 2 C, zur Zeit 10 nur 1 C', '6,6 pg : 2 = 3,3 pg'], bild: M.dna },
        { frage: 'Wie wirkt Stoff X am wahrscheinlichsten?', richtig: 'Er stört die Funktion der Spindelfasern.', falsch: ['Er hemmt die Verdopplung der DNA.', 'Er verhindert das Wachstum in der G₁-Phase.', 'Er beschleunigt den Ablauf der Mitose.'], erkl: 'Die Zellen erreichen die Mitose, kommen aber nicht hinaus. Am Kontrollpunkt fehlt die richtige Anheftung an die Spindel.', bild: M.phasen },
        { art: 'sortieren', frage: 'Ein Chromosom besteht hier aus wie vielen Chromatiden? Sortiere die Zeitpunkte.', gruppen: { 'eine Chromatide': ['Zeit 1', 'Zeit 10'], 'zwei Chromatiden': ['Zeit 5', 'Zeit 8'] }, bild: M.dna },
      ],
      schwer: [
        { frage: 'Die Kurve gilt für einen Menschen. Welche Aussagen treffen zu?', richtig: ['Zur Zeit 8 liegen 23 Chromosomen mit je zwei Chromatiden vor.', 'Zur Zeit 5 liegen 46 Chromosomen mit zusammen 92 Chromatiden vor.'], falsch: ['Zur Zeit 8 liegen 46 Chromosomen mit je einer Chromatide vor.', 'Zwischen Zeit 7 und 9 wird die DNA erneut verdoppelt.'], erkl: 'Die erste Reifeteilung halbiert die Chromosomenzahl, die Chromatiden bleiben verbunden. Vor der zweiten Reifeteilung gibt es keine S-Phase.', bild: M.dna },
        { art: 'zahl', frage: 'In der Kontrollkultur dauert ein Zellzyklus 24 Stunden, die Zellen teilen sich nicht gleichzeitig. Schätze aus dem Diagramm die Dauer der Mitose.', wert: 1.2, einheit: 'h', tol: 0.0833, weg: ['Der Anteil der Zellen in einer Phase entspricht ungefähr ihrem Zeitanteil', '5 % von 24 h = 1,2 h'], bild: M.phasen },
        { art: 'offen', frage: 'Jemand folgert: „Mit Stoff X teilen sich die Zellen viel häufiger, denn viel mehr Zellen sind in der Mitose.“ Prüfe diese Aussage.', muster: 'Die Aussage ist nicht haltbar. Ein hoher Anteil in der Mitose kann auch bedeuten, dass die Zellen diese Phase nicht beenden. Dafür spricht, dass die Anteile der anderen Phasen sinken. Ob sich Zellen häufiger teilen, müsste man durch Zählen der Zellen über die Zeit prüfen.', punkte: ['Anteil ist nicht Teilungsrate', 'Arrest in der Mitose', 'Zellzahl über die Zeit messen'], bild: M.phasen },
      ] },
  ],
};
