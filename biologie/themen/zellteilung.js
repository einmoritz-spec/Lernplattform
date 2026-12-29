import { aussagen, begriffe, bild } from '../helfer.js';
import { teilungen } from '../generatoren.js';
const B = begriffe([
  ['Zellteilung', 'Entstehung von zwei Zellen aus einer'],
  ['Tochterzelle', 'durch Teilung neu entstandene Zelle'],
  ['Zelldifferenzierung', 'Spezialisierung von Zellen auf bestimmte Aufgaben'],
  ['Gewebe', 'Verband gleichartiger Zellen mit gemeinsamer Aufgabe'],
  ['Organ', 'Körperteil aus mehreren Geweben mit bestimmter Aufgabe'],
  ['Organsystem', 'mehrere Organe, die zusammenarbeiten'],
  ['Zellkultur', 'Zellen, die außerhalb des Körpers in einer Nährlösung wachsen'],
]);
const A = aussagen([
  'Vor der Zellteilung wird das Erbgut verdoppelt.',
  'Haut- und Leberzellen eines Menschen haben dasselbe Erbgut.',
  'Ein Organ besteht aus mehreren Geweben.',
  'Wunden heilen, weil sich Zellen teilen.',
  'Geschlechtszellen enthalten nur den halben Satz an Erbgut.',
], [
  ['Beim Teilen bekommt jede Tochterzelle nur das halbe Erbgut.', 'Das Erbgut wird vorher verdoppelt. Jede Tochterzelle bekommt den vollständigen Satz.'],
  ['Man wächst, weil die Zellen immer größer werden.', 'Vor allem nimmt die Zahl der Zellen durch Teilung zu.'],
  ['Ein Gewebe besteht aus verschiedenen Organen.', 'Umgekehrt: Ein Organ besteht aus verschiedenen Geweben.'],
  ['Muskelzellen haben anderes Erbgut als Nervenzellen.', 'Sie haben dasselbe Erbgut, nutzen aber verschiedene Teile davon.'],
]);
export default {
  einstieg: 'Du hast als eine einzige Zelle angefangen. Heute bestehst du aus vielen Billionen.',
  abschnitte: [
    { titel: 'Warum sich Zellen teilen', teile: [
      'Lebewesen wachsen, weil sich Zellen teilen und danach größer werden. Außerdem ersetzen neue Zellen alte und verletzte. Einzeller vermehren sich durch Teilung.',
      'Vor jeder Teilung wird das Erbgut verdoppelt. Dann teilt sich der **Zellkern**, danach die ganze Zelle. So bekommt jede **Tochterzelle** das vollständige Erbgut.',
      bild('mitose', 'Von einer Zelle zu zwei erbgleichen Tochterzellen, im Kreis ab oben im Uhrzeigersinn'),
      { art: 'merke', text: 'Bei dieser Zellteilung entstehen zwei Zellen mit dem gleichen Erbgut wie die Ausgangszelle.' },
    ] },
    { titel: 'Teilung und Fortpflanzung', teile: [
      'Bei der **ungeschlechtlichen Fortpflanzung** genügt diese Teilung, zum Beispiel beim Ableger. Bei der **geschlechtlichen Fortpflanzung** verschmelzen Ei- und Spermienzelle. Damit sich das Erbgut nicht in jeder Generation verdoppelt, enthalten Geschlechtszellen nur die Hälfte. Sie entstehen durch eine besondere Teilung.',
    ] },
    { titel: 'Aus Zellen werden Gewebe', teile: [
      'Nach der Teilung spezialisieren sich die Zellen, das heißt **Zelldifferenzierung**. Alle Körperzellen haben dasselbe Erbgut, nutzen aber verschiedene Teile davon.',
      { art: 'tabelle', kopf: ['Ebene', 'Bedeutung', 'Beispiel'], zeilen: [['Zelle', 'kleinste Einheit', 'Muskelzelle'], ['Gewebe', 'viele gleichartige Zellen', 'Muskelgewebe'], ['Organ', 'mehrere Gewebe mit gemeinsamer Aufgabe', 'Herz'], ['Organsystem', 'zusammenarbeitende Organe', 'Herz-Kreislauf-System'], ['Organismus', 'das ganze Lebewesen', 'Mensch']] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Beim Teilen bekommt jede Tochterzelle nur das halbe Erbgut.', richtig: 'Das Erbgut wird vorher verdoppelt. Jede Tochterzelle bekommt den vollständigen Satz.' },
      { art: 'irrtum', falsch: 'Man wächst, weil die Zellen immer größer werden.', richtig: 'Vor allem nimmt die Zahl der Zellen durch Teilung zu.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Bei dieser Zellteilung entstehen zwei Zellen mit dem gleichen Erbgut wie die Ausgangszelle.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne vom Kleinen zum Großen.', folge: ['Zelle', 'Gewebe', 'Organ', 'Organsystem', 'Organismus'] },
        { art: 'zuordnen', frage: 'Zu welcher Ebene gehört das Beispiel?', paare: [['Nervenzelle', 'Zelle'], ['Muskelgewebe', 'Gewebe'], ['Magen', 'Organ'], ['Verdauungsorgane zusammen', 'Organsystem']] },
        { frage: 'Was geschieht vor der Teilung einer Körperzelle?', richtig: 'Das Erbgut wird verdoppelt.', falsch: ['Das Erbgut wird halbiert.', 'Der Zellkern verschwindet für immer.', 'Die Zelle verschmilzt mit einer anderen.'] },
        A.eine,
      ],
      mittel: [
        teilungen(1),
        { frage: 'Eine Schnittwunde schließt sich nach einigen Tagen. Was ist die Ursache?', richtig: 'Hautzellen am Rand teilen sich.', falsch: ['Die vorhandenen Zellen dehnen sich dauerhaft aus.', 'Blutkörperchen werden zu Hautzellen.', 'Die Haut klebt durch Schweiß zusammen.'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Gleichartige Zellen bilden ein {Gewebe}. Mehrere davon ergeben zusammen ein {Organ}. Die Spezialisierung heißt {Zelldifferenzierung}.', dazu: ['Organismus', 'Zellteilung'] },
        A.mehrere,
      ],
      schwer: [
        teilungen(2),
        { art: 'offen', frage: 'Die Ei- und die Spermienzelle des Menschen enthalten je 23 Chromosomen, jede Körperzelle 46. Warum ist diese Halbierung nötig?', muster: 'Bei der Befruchtung verschmelzen beide Zellkerne, 23 und 23 ergeben wieder 46. Hätten die Geschlechtszellen 46, würde sich die Zahl in jeder Generation verdoppeln.' },
        { art: 'offen', frage: 'Forscher prüfen neue Medikamente zuerst an menschlichen Zellkulturen statt an Tieren. Nenne einen Vorteil und eine Grenze dieser Methode.', muster: 'Vorteil: Es müssen weniger Tiere leiden, und die Zellen stammen vom Menschen. Grenze: In einer Schale fehlt das Zusammenspiel der Organe. Ob ein Stoff zum Beispiel erst in der Leber giftig wird, sieht man dort nicht.' },
        A.berichtige,
      ] },
  ],
};
