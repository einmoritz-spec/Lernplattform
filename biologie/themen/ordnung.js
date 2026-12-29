import { aussagen, begriffe } from '../helfer.js';
const B = begriffe([
  ['Art', 'Gemeinschaft von Lebewesen, die miteinander fruchtbare Nachkommen haben'],
  ['natürliches System', 'Ordnung nach stammesgeschichtlicher Verwandtschaft'],
  ['künstliches System', 'Ordnung nach frei gewählten Merkmalen'],
  ['Gattung', 'Gruppe nah verwandter Arten'],
  ['Prokaryoten', 'Lebewesen ohne Zellkern'],
  ['Eukaryoten', 'Lebewesen mit Zellkern'],
  ['Protisten', 'meist einzellige Lebewesen mit Zellkern'],
]);
const A = aussagen([
  'Pilze bilden ein eigenes Reich.',
  'Bakterien haben keinen Zellkern.',
  'Linné führte die zweiteiligen Artnamen ein.',
  'Ein natürliches System ordnet nach Verwandtschaft.',
  'Hunderassen gehören alle zu einer Art.',
], [
  ['Pilze sind Pflanzen ohne Blattgrün.', 'Pilze bilden ein eigenes Reich. Sie ernähren sich heterotroph und sind mit Tieren näher verwandt als mit Pflanzen.'],
  ['Dackel und Dogge sind verschiedene Arten.', 'Es sind Rassen einer Art, sie können fruchtbare Nachkommen haben.'],
  ['Wale gehören zu den Fischen, weil sie im Wasser leben.', 'Sie sind Säugetiere. Sie atmen mit Lungen und säugen ihre Jungen.'],
  ['Der biologische Artbegriff lässt sich auf Saurierknochen anwenden.', 'Bei Fossilien kann man die Fortpflanzung nicht prüfen und vergleicht den Bau.'],
]);
export default {
  einstieg: 'Rund zwei Millionen Arten haben einen Namen. Wahrscheinlich gibt es noch viele Millionen mehr.',
  abschnitte: [
    { titel: 'Was ist eine Art?', teile: [
      'Zu einer **Art** gehören Lebewesen, die sich unter natürlichen Bedingungen miteinander fortpflanzen und **fruchtbare Nachkommen** haben (**biologischer Artbegriff**). Pferd und Esel können ein Maultier bekommen. Es ist fast immer unfruchtbar, also sind es zwei Arten.',
      'Grenzen: Der Begriff passt nicht für Fossilien und für Lebewesen, die sich nur ungeschlechtlich vermehren. Dann vergleicht man Bau (**morphologischer Artbegriff**) oder DNA.',
    ] },
    { titel: 'Künstlich oder natürlich ordnen', teile: [
      { art: 'tabelle', kopf: ['Künstliches System', 'Natürliches System'], zeilen: [['nach wenigen, frei gewählten Merkmalen', 'nach Verwandtschaft'], ['Bestimmungsbuch nach Blütenfarbe', 'Stammbaum nach Bau und DNA'], ['praktisch zum Nachschlagen', 'zeigt die gemeinsame Abstammung']] },
      'Carl von Linné führte im 18. Jahrhundert die zweiteiligen Namen ein: **Homo sapiens** besteht aus Gattung und Artzusatz.',
      { art: 'tabelle', kopf: ['Ebene', 'Mensch', 'Hauskatze'], zeilen: [['Reich', 'Tiere', 'Tiere'], ['Stamm', 'Chordatiere', 'Chordatiere'], ['Klasse', 'Säugetiere', 'Säugetiere'], ['Ordnung', 'Primaten', 'Raubtiere'], ['Familie', 'Menschenaffen', 'Katzen'], ['Gattung', 'Homo', 'Felis'], ['Art', 'Homo sapiens', 'Felis catus']] },
    ] },
    { titel: 'Die fünf Reiche', teile: [
      { art: 'tabelle', kopf: ['Reich', 'Zellen', 'Ernährung', 'Beispiel'], zeilen: [['**Prokaryoten** (Bakterien, Archaeen)', 'ohne Zellkern', 'sehr verschieden', 'Milchsäurebakterien'], ['**Protisten**', 'mit Kern, meist einzellig', 'verschieden', 'Pantoffeltierchen, Algen'], ['**Pilze**', 'mit Kern, Zellwand aus Chitin', 'heterotroph', 'Hefe, Fliegenpilz'], ['**Pflanzen**', 'mit Kern, Zellwand aus Zellulose, Chloroplasten', 'autotroph', 'Moos, Buche'], ['**Tiere**', 'mit Kern, ohne Zellwand', 'heterotroph', 'Regenwurm, Mensch']] },
      { art: 'merke', text: 'Eine Art ist eine Fortpflanzungsgemeinschaft mit fruchtbaren Nachkommen.' },
      'DNA-Vergleiche zeigen heute drei große Gruppen: **Bakterien**, **Archaeen** und **Eukaryoten**. Das System wird mit neuem Wissen ständig verbessert.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Pilze sind Pflanzen ohne Blattgrün.', richtig: 'Pilze bilden ein eigenes Reich. Sie ernähren sich heterotroph und sind mit Tieren näher verwandt als mit Pflanzen.' },
      { art: 'irrtum', falsch: 'Dackel und Dogge sind verschiedene Arten.', richtig: 'Es sind Rassen einer Art, sie können fruchtbare Nachkommen haben.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Eine Art ist eine Fortpflanzungsgemeinschaft mit fruchtbaren Nachkommen.'] }] },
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
        { art: 'sortieren', frage: 'In welches Reich gehört es?', gruppen: { Pilze: ['Hefe', 'Champignon'], Pflanzen: ['Farn', 'Kiefer'], Tiere: ['Qualle', 'Biene'], Prokaryoten: ['Darmbakterium'] } },
        { art: 'reihenfolge', frage: 'Ordne von der größten zur kleinsten Gruppe.', folge: ['Reich', 'Stamm', 'Klasse', 'Ordnung', 'Familie', 'Gattung', 'Art'] },
        { frage: 'Woran erkennt man, dass Pferd und Esel verschiedene Arten sind?', richtig: 'Ihre Nachkommen sind fast immer unfruchtbar.', falsch: ['Sie sehen verschieden aus.', 'Sie leben in verschiedenen Ländern.', 'Esel sind kleiner.'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Welche beiden sind am nächsten verwandt?', richtig: 'Felis catus und Felis silvestris', falsch: ['Felis catus und Canis lupus', 'Canis lupus und Vulpes vulpes', 'Homo sapiens und Felis catus'] },
        { art: 'zuordnen', frage: 'Welches Merkmal passt zum Reich?', paare: [['Zellwand aus Chitin', 'Pilze'], ['Zellwand aus Zellulose und Chloroplasten', 'Pflanzen'], ['kein Zellkern', 'Prokaryoten'], ['keine Zellwand', 'Tiere']] },
        { art: 'sortieren', frage: 'Natürlich oder künstlich geordnet?', gruppen: { 'künstlich': ['Kräuter nach Heilwirkung', 'Vögel nach Farbe'], 'natürlich': ['Wirbeltiere nach Abstammung', 'Orchideen nach DNA-Ähnlichkeit'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Rabenkrähe (schwarz) und Nebelkrähe (grau-schwarz) kommen in Deutschland vor. An der Elbe paaren sie sich und haben fruchtbare Nachkommen. Eine Art oder zwei?', muster: 'Nach dem biologischen Artbegriff sprechen fruchtbare Nachkommen für eine Art. Allerdings bleibt die Mischzone schmal, was auf Nachteile der Mischlinge oder Partnerwahl hinweist. Fachleute sind sich nicht einig. Das Beispiel zeigt, dass Artgrenzen fließend sein können.' },
        { art: 'offen', frage: 'Warum ist ein Stammbaum aus DNA-Daten oft zuverlässiger als einer aus äußeren Merkmalen?', muster: 'Ähnliches Aussehen kann durch gleiche Umwelt entstehen, etwa bei Hai und Delfin. In der DNA lassen sich sehr viele Merkmale zählen und vergleichen. Je mehr Unterschiede, desto länger liegt der gemeinsame Vorfahr zurück.' },
        A.berichtige,
      ] },
  ],
};
