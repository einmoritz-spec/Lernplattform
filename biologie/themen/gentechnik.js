import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Auslesezüchtung', 'gezielte Vermehrung von Lebewesen mit gewünschten Merkmalen'],
  ['Klon', 'genetisch gleicher Nachkomme'],
  ['Plasmid', 'kleiner DNA-Ring aus Bakterien'],
  ['Restriktionsenzym', 'Enzym, das DNA an bestimmten Stellen schneidet'],
  ['Ligase', 'Enzym, das DNA-Stücke verknüpft'],
  ['transgen', 'mit einem Gen einer anderen Art'],
  ['Vektor', 'Transportmittel für ein Gen, zum Beispiel ein Plasmid'],
  ['CRISPR/Cas9', 'Genschere, die DNA an einer gewählten Stelle schneidet'],
]);
const A = aussagen([
  'Kartoffeln aus Knollen sind Klone.',
  'Restriktionsenzyme schneiden DNA.',
  'Insulin wird heute mit gentechnisch veränderten Mikroorganismen hergestellt.',
  'Bei der Kombinationszüchtung werden Merkmale durch Kreuzen verbunden.',
  'Transgene Lebewesen enthalten ein Gen einer anderen Art.',
], [
  ['Normale Tomaten enthalten keine Gene, nur gentechnisch veränderte.', 'Alle Lebewesen enthalten Gene. Wir essen mit jeder Mahlzeit DNA und verdauen sie.'],
  ['Klonen heißt immer Gentechnik.', 'Stecklinge und eineiige Zwillinge sind natürliche Klone. Dabei wird kein Gen verändert.'],
  ['Die Ligase schneidet das Plasmid auf.', 'Schneiden kann das Restriktionsenzym. Die Ligase verknüpft.'],
  ['Durch Züchtung kann man Gene eines Bakteriums in Mais bringen.', 'Züchtung funktioniert nur zwischen kreuzbaren Arten. Dafür braucht man Gentechnik.'],
]);
export default {
  einstieg: 'Jede Banane im Supermarkt ist ein Klon. Und fast jedes Insulin kommt heute aus veränderten Mikroorganismen.',
  abschnitte: [
    { titel: 'Klassische Züchtung', teile: [
      { art: 'tabelle', kopf: ['Verfahren', 'Wie es geht', 'Beispiel'], zeilen: [['Auslesezüchtung', 'nur Pflanzen oder Tiere mit gewünschten Merkmalen weitervermehren', 'Weizen, Milchkuh'], ['Kombinationszüchtung', 'Merkmale zweier Rassen oder Sorten durch Kreuzen verbinden', 'krankheitsfeste, ertragreiche Sorte'], ['Klonen', 'genetisch gleiche Nachkommen erzeugen', 'Stecklinge, Kartoffeln']] },
      'Aus dem Wildkohl entstanden durch Auslese Kohlrabi, Brokkoli, Blumenkohl und Rosenkohl. Das dauert viele Generationen und funktioniert nur innerhalb kreuzbarer Arten.',
    ] },
    { titel: 'Gene übertragen', teile: [
      bild('plasmid', 'Ein Plasmid ist ein kleiner DNA-Ring aus Bakterien.'),
      { art: 'liste', nummern: true, punkte: ['**Gen gewinnen:** Ein Enzym (Restriktionsenzym) schneidet das Gen heraus, zum Beispiel das für Insulin.', '**Plasmid öffnen:** Dasselbe Enzym schneidet den DNA-Ring auf.', '**Verknüpfen:** Das Enzym Ligase klebt Gen und Plasmid zusammen.', '**Einschleusen:** Bakterien nehmen das veränderte Plasmid auf.', '**Auswählen und vermehren:** Nur veränderte Bakterien werden in Tanks vermehrt. Sie bilden das Protein.'] },
      'Ein Lebewesen mit künstlich verändertem Erbgut heißt **gentechnisch veränderter Organismus** (GVO). Trägt es ein Gen einer anderen Art, ist es **transgen**.',
      'Mit der **Genschere CRISPR/Cas9** lässt sich DNA an einer gewählten Stelle schneiden und gezielt verändern. Dafür gab es 2020 den Nobelpreis für Chemie.',
      { art: 'merke', text: 'Weil der genetische Code universell ist, funktionieren Gene auch in fremden Arten.' },
    ] },
    { titel: 'Chancen und Risiken', teile: [
      { art: 'tabelle', kopf: ['Bereich', 'Chance', 'Bedenken'], zeilen: [['Medizin', 'Insulin, Impfstoffe, Gentherapie', 'hohe Kosten, Eingriffe in die Keimbahn'], ['Landwirtschaft', 'weniger Pflanzenschutzmittel, Trockenheit besser ertragen', 'Auskreuzen, Folgen für Insekten, Abhängigkeit von Konzernen'], ['Industrie', 'Enzyme für Waschmittel, weniger Energie', 'Freisetzung von Mikroorganismen']] },
      'Prüfe bei jedem Argument: Ist es eine überprüfbare Tatsache (**deskriptiv**) oder ein Werturteil (**normativ**)?',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Normale Tomaten enthalten keine Gene, nur gentechnisch veränderte.', richtig: 'Alle Lebewesen enthalten Gene. Wir essen mit jeder Mahlzeit DNA und verdauen sie.' },
      { art: 'irrtum', falsch: 'Klonen heißt immer Gentechnik.', richtig: 'Stecklinge und eineiige Zwillinge sind natürliche Klone. Dabei wird kein Gen verändert.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Weil der genetische Code universell ist, funktionieren Gene auch in fremden Arten.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne die Herstellung von Insulin.', folge: ['Insulin-Gen herausschneiden', 'Plasmid öffnen', 'Gen und Plasmid verknüpfen', 'Bakterien nehmen das Plasmid auf', 'Bakterien vermehren sich im Tank', 'Insulin wird gereinigt'] },
        { art: 'zuordnen', frage: 'Welche Aufgabe hat es?', paare: [['Restriktionsenzym', 'schneidet DNA'], ['Ligase', 'verklebt DNA'], ['Plasmid', 'bringt das Gen in die Zelle'], ['Bakterium', 'stellt das Protein her']] },
        { art: 'sortieren', frage: 'Welches Verfahren?', gruppen: { 'Auslesezüchtung': ['nur die süßesten Erdbeeren weitervermehren'], 'Kombinationszüchtung': ['eine süße mit einer großen Sorte kreuzen'], Gentechnik: ['Bakteriengen in Mais einbauen'] } },
        A.eine,
      ],
      mittel: [
        { frage: 'Warum schneidet man Gen und Plasmid mit demselben Restriktionsenzym?', richtig: 'Die Enden passen dann zueinander.', falsch: ['Es gibt nur ein solches Enzym.', 'Das Enzym färbt die DNA.', 'Sonst stirbt das Bakterium.'] },
        { frage: 'Welche Aussagen sind Werturteile?', richtig: ['Der Mensch darf nicht in die Natur eingreifen.', 'Gentechnik sollte gekennzeichnet werden.'], falsch: ['Bt-Mais bildet ein Gift gegen bestimmte Raupen.', 'Bakterien stellen Insulin her.'] },
        { frage: 'Warum sind Bananenplantagen durch eine einzige Pilzkrankheit bedroht?', richtig: 'Die Pflanzen sind Klone und alle gleich anfällig.', falsch: ['Bananen haben keine Gene.', 'Pilze mögen nur Bananen.', 'Bananen wachsen zu langsam.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Bt-Mais bildet ein Gift gegen den Maiszünsler. Nach einigen Jahren treten Zünsler auf, die es vertragen. Erkläre und schlage eine Gegenmaßnahme vor.', muster: 'Unter vielen Zünslern gab es zufällig einzelne mit einer Mutation, die sie widerstandsfähig macht. Auf Bt-Feldern überleben vor allem sie und vermehren sich. Felder mit normalem Mais daneben helfen: Dort überleben empfindliche Tiere, kreuzen sich mit den widerstandsfähigen und bremsen die Ausbreitung.' },
        { art: 'offen', frage: 'Gentherapie an Körperzellen ist erlaubt, Eingriffe in die Keimbahn sind in Deutschland verboten. Nenne den biologischen Unterschied und je ein Argument dafür und dagegen.', muster: 'Veränderte Körperzellen betreffen nur die behandelte Person. Eingriffe in Keimzellen oder frühe Embryonen werden an alle Nachkommen vererbt. Für das Verbot: Folgen sind nicht absehbar, und Betroffene können nicht zustimmen. Dagegen: Schwere Erbkrankheiten ließen sich dauerhaft vermeiden.' },
        A.berichtige,
      ] },
  ],
};
