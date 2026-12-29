import { aussagen, begriffe } from '../helfer.js';
const B = begriffe([
  ['totipotent', 'kann einen ganzen Organismus bilden'],
  ['pluripotent', 'kann alle Zelltypen des Körpers bilden'],
  ['multipotent', 'kann mehrere Zelltypen eines Gewebes bilden'],
  ['Differenzierung', 'Spezialisierung einer Zelle'],
  ['iPS-Zelle', 'zurückprogrammierte Körperzelle mit pluripotenten Eigenschaften'],
  ['somatische Gentherapie', 'Veränderung von Genen in Körperzellen'],
  ['Keimbahn', 'Zellfolge, die zu Eizellen und Spermien führt'],
  ['ex vivo', 'Behandlung von Zellen außerhalb des Körpers'],
]);
const A = aussagen([
  'Differenzierte Zellen enthalten fast immer noch die gesamte DNA.',
  'iPS-Zellen lassen sich aus Hautzellen gewinnen.',
  'Blutstammzellen sind multipotent.',
  'Veränderungen der Keimbahn würden vererbt.',
  'Eine Knochenmarkspende ist eine Stammzelltherapie.',
], [
  ['Bei der Spezialisierung verlieren Zellen die überflüssigen Gene.', 'Die Gene bleiben, werden aber abgeschaltet. Das zeigen iPS-Zellen und das Klonschaf Dolly.'],
  ['Stammzellen gibt es nur im Embryo.', 'Adulte Stammzellen erneuern ein Leben lang Blut, Haut und Darm.'],
  ['Embryonale Stammzellen sind totipotent.', 'Sie sind pluripotent, eine Plazenta mit ganzem Organismus können sie nicht bilden.'],
  ['Eine somatische Gentherapie heilt auch die Kinder der Behandelten.', 'Die Keimzellen bleiben unverändert.'],
]);
export default {
  einstieg: 'Aus einer Zelle werden über 200 Zelltypen. Der Japaner Shinya Yamanaka drehte 2006 diese Uhr zurück.',
  abschnitte: [
    { titel: 'Differenzierung', teile: [
      'Alle Körperzellen enthalten nahezu dieselbe DNA. Durch **differentielle Genaktivität** spezialisieren sie sich.',
      { art: 'tabelle', kopf: ['Stufe', 'Können', 'Beispiel'], zeilen: [['**totipotent**', 'ganzer Organismus', 'befruchtete Eizelle, bis etwa zum 8-Zell-Stadium'], ['**pluripotent**', 'alle Zelltypen des Körpers', 'embryonale Stammzellen'], ['**multipotent**', 'mehrere Zelltypen eines Gewebes', 'Blutstammzellen'], ['**unipotent**', 'ein Zelltyp', 'Stammzellen der Haut']] },
      'Stammzellen teilen sich oft in eine neue Stammzelle und eine Zelle, die sich differenziert.',
    ] },
    { titel: 'Quellen für Stammzellen', teile: [
      { art: 'tabelle', kopf: ['Zellen', 'Vorteil', 'Nachteil'], zeilen: [['embryonale', 'sehr vielseitig', 'Embryo wird zerstört, Abstoßung, Tumorgefahr'], ['adulte', 'eigene Zellen, ethisch wenig strittig, lange erprobt', 'begrenzte Möglichkeiten, schwer zu vermehren'], ['**iPS** (induzierte pluripotente)', 'eigene Körperzellen, vielseitig', 'Tumorgefahr, aufwendig']] },
      'In Deutschland verbietet das **Embryonenschutzgesetz**, Embryonen für die Forschung zu erzeugen oder zu zerstören. Das **Stammzellgesetz** erlaubt den Import bestimmter Zelllinien, die vor dem 1. Mai 2007 gewonnen wurden, nur für hochrangige Forschung.',
    ] },
    { titel: 'Gentherapie', teile: [
      'Ein intaktes Gen wird in Zellen gebracht oder ein Gen gezielt verändert. **In vivo** geschieht das im Körper, **ex vivo** an entnommenen Zellen. **Somatische** Gentherapie betrifft nur Körperzellen. Eingriffe in die **Keimbahn** würden vererbt und sind in Deutschland verboten.',
      'Beispiel: Seit 2024 ist in der EU eine Behandlung der Sichelzellkrankheit zugelassen, bei der eigene Blutstammzellen mit CRISPR/Cas verändert werden.',
      { art: 'merke', text: 'Je weiter eine Zelle differenziert ist, desto weniger Möglichkeiten hat sie noch.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Bei der Spezialisierung verlieren Zellen die überflüssigen Gene.', richtig: 'Die Gene bleiben, werden aber abgeschaltet. Das zeigen iPS-Zellen und das Klonschaf Dolly.' },
      { art: 'irrtum', falsch: 'Stammzellen gibt es nur im Embryo.', richtig: 'Adulte Stammzellen erneuern ein Leben lang Blut, Haut und Darm.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Je weiter eine Zelle differenziert ist, desto weniger Möglichkeiten hat sie noch.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne nach Entwicklungsfähigkeit, größte zuerst.', folge: ['totipotent', 'pluripotent', 'multipotent', 'unipotent'] },
        { art: 'zuordnen', frage: 'Welche Zelle passt?', paare: [['befruchtete Eizelle', 'totipotent'], ['embryonale Stammzelle', 'pluripotent'], ['Blutstammzelle', 'multipotent']] },
        { frage: 'Wodurch unterscheiden sich Leberzelle und Hautzelle eines Menschen vor allem?', richtig: 'durch die aktiven Gene', falsch: ['durch die vorhandenen Gene', 'durch die Chromosomenzahl', 'durch den genetischen Code'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Warum werden Zellen, die aus eigenen iPS-Zellen gezüchtet sind, selten abgestoßen?', richtig: 'Sie tragen die eigenen Oberflächenmerkmale.', falsch: ['Sie haben keine DNA.', 'Sie sind totipotent.', 'Sie enthalten Medikamente.'] },
        { art: 'sortieren', frage: 'Für welches Verfahren trifft es zu?', gruppen: { 'somatische Gentherapie': ['wird nicht vererbt', 'in Deutschland erlaubt'], Keimbahneingriff: ['würde an Kinder weitergegeben', 'in Deutschland verboten'] } },
        { frage: 'Bei Leukämie zerstört man das Knochenmark und überträgt Blutstammzellen. Was leisten diese?', richtig: 'Sie bilden lebenslang neue Blutzellen.', falsch: ['Sie bilden eine neue Leber.', 'Sie liefern nur Antikörper für einige Tage.', 'Sie reparieren die DNA aller Körperzellen.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Vergleiche embryonale Stammzellen und iPS-Zellen für die Behandlung von Parkinson und beurteile beide.', muster: 'Beide können Nervenzellen bilden, die Dopamin herstellen. Embryonale sind gut erforscht, aber für ihre Gewinnung wird ein Embryo zerstört und es droht Abstoßung. iPS stammen aus Körperzellen, das vermeidet beides. Sie können Mutationen tragen und Tumoren bilden, die Herstellung ist teuer. Ein begründetes Urteil wägt Nutzen, Sicherheit und den Schutz des Embryos ab.', punkte: ['medizinischer Nutzen', 'Risiken', 'ethische Werte', 'eigenes Urteil'] },
        { art: 'offen', frage: 'Aus dem Zellkern einer Froschdarmzelle entwickelte sich in einer entkernten Eizelle eine Kaulquappe. Was folgt daraus?', muster: 'Der Kern einer differenzierten Zelle enthält noch alle Gene für einen ganzen Organismus. Stoffe im Plasma der Eizelle können stillgelegte Gene wieder aktivieren. Differenzierung ist damit umkehrbar und beruht auf Genregulation, nicht auf Verlust von Genen.' },
        A.berichtige,
      ] },
  ],
};
