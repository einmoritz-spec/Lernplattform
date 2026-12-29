import { aussagen, begriffe, bild } from '../helfer.js';
import { chromosomen } from '../generatoren.js';
const B = begriffe([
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
  'In der Anaphase I trennen sich homologe Chromosomen.',
  'In der Anaphase II trennen sich Schwesterchromatiden.',
  'Nach der S-Phase besteht ein Chromosom aus zwei Chromatiden.',
  'Crossing-over findet in der Prophase I statt.',
  'Ausdifferenzierte Nervenzellen befinden sich in der G₀-Phase.',
], [
  ['In der Interphase ruht die Zelle.', 'Sie wächst, arbeitet und verdoppelt ihre DNA. Nur die Teilung ruht.'],
  ['Durch Rekombination entstehen neue Allele.', 'Sie kombiniert vorhandene Allele neu. Neue Allele entstehen durch Mutation.'],
  ['In der ersten Reifeteilung trennen sich die Schwesterchromatiden.', 'Zuerst trennen sich die homologen Chromosomen, die Chromatiden erst in der zweiten.'],
  ['Für ein Karyogramm nimmt man Zellen in der Interphase.', 'In der Metaphase sind die Chromosomen am stärksten verkürzt und gut zu unterscheiden.'],
]);
export default {
  einstieg: 'Aus einem einzigen Elternpaar könnten rein rechnerisch über 70 Billionen verschiedene Kinder entstehen.',
  abschnitte: [
    { titel: 'Der Zellzyklus', teile: [
      { art: 'tabelle', kopf: ['Phase', 'Was geschieht'], zeilen: [['**G₁-Phase**', 'Zelle wächst, bildet Proteine'], ['**S-Phase**', 'DNA wird verdoppelt'], ['**G₂-Phase**', 'Kontrolle, Vorbereitung auf die Teilung'], ['**Mitose**', 'Prophase, Metaphase, Anaphase, Telophase'], ['Cytokinese', 'Zellplasma teilt sich'], ['G₀-Phase', 'ausdifferenzierte Zellen teilen sich nicht mehr']] },
      bild('mitose', 'Phasen der Mitose'),
      'An **Kontrollpunkten** prüft die Zelle, ob die DNA unbeschädigt ist und alle Chromosomen an Spindelfasern hängen.',
    ] },
    { titel: 'Rekombination in der Meiose', teile: [
      bild('meiose', 'Ablauf der Meiose'),
      { art: 'liste', punkte: ['**Interchromosomal:** Väterliche und mütterliche Chromosomen werden in der Anaphase I zufällig verteilt.', '**Intrachromosomal:** Beim **Crossing-over** in der Prophase I tauschen Chromatiden homologer Chromosomen Abschnitte aus.'] },
      { art: 'formel', tex: '2^{23} = 8\\,388\\,608', text: 'Zahl der Kombinationen beim Menschen allein durch die zufällige Verteilung' },
      { art: 'merke', text: 'Rekombination mischt vorhandene Allele neu. Neue Allele entstehen durch Mutation.' },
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
        A.eine,
      ],
      mittel: [
        chromosomen(2),
        { frage: 'Zellen werden in der S-Phase gestoppt. Wie viel DNA enthalten sie im Vergleich zu G₁?', richtig: 'zwischen einfach und doppelt', falsch: ['genau halb so viel', 'immer das Vierfache', 'gar keine'] },
        { frage: 'Das Mittel Paclitaxel verhindert den Abbau der Spindelfasern. Warum wirkt es gegen Krebs?', richtig: 'Zellen bleiben in der Mitose stecken.', falsch: ['Die DNA wird nicht verdoppelt.', 'Es tötet Viren.', 'Die Meiose läuft schneller.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Eine Art hat 2n = 8 Chromosomen. Wie viele verschiedene Keimzellen sind durch zufällige Verteilung möglich, ohne Crossing-over?', wert: 16, einheit: 'Keimzellen', tol: 0.001, weg: ['n = 4', '2⁴ = 16'] },
        { art: 'offen', frage: 'Eine Frau hat ein Kind mit Turner-Syndrom (45,X) und Rotgrünblindheit. Sie selbst und der Vater sehen Farben normal. Erkläre.', muster: 'Rotgrünblindheit wird X-chromosomal-rezessiv vererbt. Der normalsichtige Vater trägt kein verändertes Allel. Das einzige X des Kindes stammt also von der Mutter, die Überträgerin ist. Die Keimzelle des Vaters enthielt kein Geschlechtschromosom, weil sich die Chromosomen bei der Meiose nicht richtig trennten oder eines verloren ging.' },
        A.berichtige,
      ] },
  ],
};
