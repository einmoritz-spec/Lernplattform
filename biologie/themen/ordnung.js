import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
import { tabelle } from '../diagramm.js';
const M = {
  gen: tabelle({ titel: 'Unterschiede in einem DNA-Abschnitt bei vier Arten', modell: true, kopf: ['Artenpaar', 'Unterschiede'], zeilen: [['A und B', '2'], ['A und C', '9'], ['A und D', '16'], ['B und C', '9'], ['B und D', '16'], ['C und D', '15']] }),
  zell: tabelle({ titel: 'Merkmale von vier Lebewesen', modell: true, kopf: ['Lebewesen', 'Zellkern', 'Zellwand', 'Ernährung'], zeilen: [['X', 'nein', 'ja', 'heterotroph'], ['Y', 'ja', 'Chitin', 'heterotroph'], ['Z', 'ja', 'Zellulose', 'autotroph'], ['W', 'ja', 'nein', 'heterotroph']] }),
};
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
      { art: 'bild', ...S.systematik, unterschrift: 'Der Wolf im natürlichen System. Jede Stufe umfasst alle darunter.' },
      'Carl von Linné führte im 18. Jahrhundert die zweiteiligen Namen ein: **Homo sapiens** besteht aus Gattung und Artzusatz.',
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
        { frage: 'Was fehlt den Zellen der Prokaryoten?', richtig: 'der Zellkern', falsch: ['die Zellmembran', 'die Erbsubstanz', 'das Zellplasma'], erkl: 'Ihre DNA liegt frei im Zellplasma und nicht in einem Kern.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Im Namen Canis lupus bezeichnet Canis die {Gattung}. Das Wort lupus ist der {Artzusatz}.', dazu: ['Familie', 'Stammname'] },
        { art: 'zuordnen', frage: 'Zu welcher Ebene gehört die Gruppe?', paare: [['Chordatiere', 'Stamm'], ['Säugetiere', 'Klasse'], ['Primaten', 'Ordnung'], ['Menschenaffen', 'Familie']] },
        A.eine,
      ],
      mittel: [
        { frage: 'Welche beiden sind am nächsten verwandt?', richtig: 'Felis catus und Felis silvestris', falsch: ['Felis catus und Canis lupus', 'Canis lupus und Vulpes vulpes', 'Homo sapiens und Felis catus'] },
        { art: 'zuordnen', frage: 'Welches Merkmal passt zum Reich?', paare: [['Zellwand aus Chitin', 'Pilze'], ['Zellwand aus Zellulose und Chloroplasten', 'Pflanzen'], ['kein Zellkern', 'Prokaryoten'], ['keine Zellwand', 'Tiere']] },
        { art: 'sortieren', frage: 'Natürlich oder künstlich geordnet?', gruppen: { 'künstlich': ['Kräuter nach Heilwirkung', 'Vögel nach Farbe'], 'natürlich': ['Wirbeltiere nach Abstammung', 'Orchideen nach DNA-Ähnlichkeit'] } },
        { frage: 'Löwe und Tiger haben im Zoo gemeinsame Junge, die meist nur eingeschränkt fruchtbar sind. In der Natur paaren sie sich nicht. Was folgt nach dem biologischen Artbegriff?', richtig: 'Es sind zwei verschiedene Arten.', falsch: ['Es ist eine Art mit zwei Rassen.', 'Es sind zwei Familien von Tieren.', 'Es ist eine neue Art entstanden.'], erkl: 'Zu einer Art gehört, dass sich die Lebewesen unter natürlichen Bedingungen fruchtbar fortpflanzen.' },
        { frage: 'In einem Teich findest du einen Einzeller mit Zellkern und Chloroplasten. In welches der fünf Reiche gehört er?', richtig: 'Protisten', falsch: ['Pflanzen', 'Prokaryoten', 'Pilze'], erkl: 'Meist einzellige Lebewesen mit Zellkern werden zu den Protisten gestellt, auch wenn sie Fotosynthese betreiben.' },
        { frage: 'In welchen Fällen lässt sich der biologische Artbegriff nicht anwenden?', richtig: ['bei versteinerten Trilobiten', 'bei Bakterien, die sich nur teilen'], falsch: ['bei heute lebenden Pferden und Eseln', 'bei verschiedenen Hunderassen'], erkl: 'Man muss die Fortpflanzung miteinander prüfen können.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Rabenkrähe (schwarz) und Nebelkrähe (grau-schwarz) kommen in Deutschland vor. An der Elbe paaren sie sich und haben fruchtbare Nachkommen. Eine Art oder zwei?', muster: 'Nach dem biologischen Artbegriff sprechen fruchtbare Nachkommen für eine Art. Allerdings bleibt die Mischzone schmal, was auf Nachteile der Mischlinge oder Partnerwahl hinweist. Fachleute sind sich nicht einig. Das Beispiel zeigt, dass Artgrenzen fließend sein können.' },
        { art: 'offen', frage: 'Warum ist ein Stammbaum aus DNA-Daten oft zuverlässiger als einer aus äußeren Merkmalen?', muster: 'Ähnliches Aussehen kann durch gleiche Umwelt entstehen, etwa bei Hai und Delfin. In der DNA lassen sich sehr viele Merkmale zählen und vergleichen. Je mehr Unterschiede, desto länger liegt der gemeinsame Vorfahr zurück.' },
        { frage: 'Zwei Vogelgruppen sehen gleich aus und leben im selben Wald. Sie singen verschieden und paaren sich nie miteinander. Was ist die beste Einordnung?', richtig: 'zwei Arten, da keine Fortpflanzung stattfindet', falsch: ['eine Art, da ihr Körperbau völlig gleich ist', 'eine Art, da sie denselben Lebensraum teilen', 'zwei Gattungen, da ihre Gesänge abweichen'], erkl: 'Nach dem biologischen Artbegriff entscheidet die Fortpflanzung und nicht das Aussehen.' },
        { art: 'reihenfolge', frage: 'Ordne nach der Verwandtschaft mit der Hauskatze, die nächste zuerst.', folge: ['Wildkatze', 'Löwe', 'Hund', 'Mensch', 'Frosch', 'Biene'], erkl: 'Gemeinsam sind nacheinander Gattung, Familie, Ordnung, Klasse, Stamm und zuletzt nur das Reich.' },
        { art: 'offen', frage: 'Die Einteilung der Lebewesen wurde schon mehrmals geändert. Jemand meint: „Dann ist das System unwissenschaftlich.“ Nimm Stellung.', muster: 'Ein natürliches System soll die Verwandtschaft abbilden. Neue Daten, zum Beispiel aus DNA-Vergleichen, können zeigen, dass eine Gruppierung falsch war. So wurden etwa die Archaeen als eigene Gruppe erkannt. Dass man Aussagen an neue Belege anpasst, gehört zur Wissenschaft.', punkte: ['System bildet Verwandtschaft ab', 'neue Belege wie DNA', 'Korrektur ist wissenschaftlich'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Lies ab: Wie viele Unterschiede gibt es zwischen den Arten A und C?', wert: 9, einheit: '', tol: 0.001, weg: ['In der Zeile „A und C“ steht 9.'], bild: M.gen },
        { frage: 'Welche zwei Arten sind am nächsten verwandt?', richtig: 'A und B', falsch: ['A und C', 'C und D', 'B und D'], erkl: 'Sie haben mit 2 die wenigsten Unterschiede.', bild: M.gen },
        { frage: 'Welches Lebewesen ist ein Prokaryot?', richtig: 'Lebewesen X', falsch: ['Lebewesen Y', 'Lebewesen Z', 'Lebewesen W'], erkl: 'Nur X hat keinen Zellkern.', bild: M.zell },
      ],
      mittel: [
        { frage: 'Welche Art ist mit den drei anderen am entferntesten verwandt?', richtig: 'Art D', falsch: ['Art A', 'Art B', 'Art C'], erkl: 'Alle Paare mit D haben die meisten Unterschiede, nämlich 15 oder 16.', bild: M.gen },
        { art: 'zahl', frage: 'Wie viele Unterschiede mehr hat das Paar A und D als das Paar A und B?', wert: 14, einheit: '', tol: 0.001, weg: ['16 − 2 = 14'], bild: M.gen },
        { art: 'zuordnen', frage: 'Y, Z und W sind vielzellig. Ordne jedem Lebewesen sein Reich zu.', paare: [['Lebewesen X', 'Prokaryoten'], ['Lebewesen Y', 'Pilze'], ['Lebewesen Z', 'Pflanzen'], ['Lebewesen W', 'Tiere']], bild: M.zell },
      ],
      schwer: [
        { frage: 'Welche Reihenfolge der Abzweigungen im Stammbaum passt zu den Daten?', richtig: 'zuerst D, dann C, zuletzt trennen sich A und B', falsch: ['zuerst A, dann B, zuletzt trennen sich C und D', 'zuerst C, dann D, zuletzt trennen sich A und B', 'zuerst D, dann A, zuletzt trennen sich B und C'], erkl: 'Je weniger Unterschiede, desto später lebte der letzte gemeinsame Vorfahr.', bild: M.gen },
        { art: 'offen', frage: 'Jemand folgert: „A und B unterscheiden sich kaum, also gehören sie zu einer Art.“ Beurteile diese Folgerung.', muster: 'Wenige Unterschiede zeigen eine nahe Verwandtschaft, aber keine feste Artgrenze. Untersucht wurde nur ein DNA-Abschnitt. Nach dem biologischen Artbegriff müsste man prüfen, ob A und B sich in der Natur paaren und fruchtbare Nachkommen haben.', punkte: ['nahe Verwandtschaft ist nicht gleich eine Art', 'nur ein Abschnitt', 'Fortpflanzung prüfen'], bild: M.gen },
        { frage: 'Jemand ordnet Y bei den Pflanzen ein, „weil es eine Zellwand hat und festsitzt“. Welcher Einwand ist am stärksten?', richtig: 'Die Wand besteht aus Chitin, und es ist heterotroph.', falsch: ['Pflanzen besitzen in ihren Zellen keine Zellwand.', 'Pflanzen haben im Gegensatz zu Y keinen Zellkern.', 'Auch Tiere haben eine Zellwand aus festem Chitin.'], erkl: 'Pflanzen haben Zellwände aus Zellulose und betreiben Fotosynthese.', bild: M.zell },
      ] },
  ],
};
