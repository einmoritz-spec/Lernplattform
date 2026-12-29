import { aussagen, begriffe, bild } from '../helfer.js';
import { teilungen } from '../generatoren.js';
import { balken } from '../diagramm.js';
const M = {
  wurzel: balken({ titel: 'Zellen in Teilung an verschiedenen Stellen einer Wurzel', modell: true, y: 'Anteil in %', namen: ['Wurzelspitze', 'Streckungszone', 'ältere Wurzel'], reihen: [['Zwiebelwurzel', [12, 1, 0]]] }),
};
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
        { frage: 'Wie viele Tochterzellen entstehen bei der Teilung einer Körperzelle?', richtig: 'zwei', falsch: ['eine', 'vier', 'acht'], erkl: 'Aus einer Zelle entstehen zwei mit dem gleichen Erbgut.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Zuerst wird das {Erbgut} verdoppelt. Dann teilt sich der {Zellkern} und danach die ganze {Zelle}.', dazu: ['Vakuole', 'Zellwand'] },
        { art: 'sortieren', frage: 'Wozu dient die Zellteilung hier?', gruppen: { Wachstum: ['ein Kind wird größer', 'eine Wurzel wird länger'], Ersatz: ['ein Kratzer verheilt', 'alte Hautzellen werden ersetzt'] } },
        { frage: 'An welcher Stelle der Wurzel teilen sich die meisten Zellen?', richtig: 'an der Wurzelspitze', falsch: ['in der Streckungszone', 'in der älteren Wurzel', 'überall gleich häufig'], erkl: 'Dort ist der Anteil teilender Zellen mit 12 % am höchsten.', bild: M.wurzel },
        A.eine,
      ],
      mittel: [
        teilungen(1),
        { frage: 'Eine Schnittwunde schließt sich nach einigen Tagen. Was ist die Ursache?', richtig: 'Hautzellen am Rand teilen sich.', falsch: ['Die vorhandenen Zellen dehnen sich dauerhaft aus.', 'Blutkörperchen werden zu Hautzellen.', 'Die Haut klebt durch Schweiß zusammen.'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Gleichartige Zellen bilden ein {Gewebe}. Mehrere davon ergeben zusammen ein {Organ}. Die Spezialisierung heißt {Zelldifferenzierung}.', dazu: ['Organismus', 'Zellteilung'] },
        { art: 'zahl', frage: 'Eine Zelle teilt sich, und alle Tochterzellen teilen sich weiter. Wie viele Zellen sind es nach 5 Teilungsrunden?', wert: 32, einheit: 'Zellen', tol: 0.001, weg: ['Die Zahl verdoppelt sich in jeder Runde.', '2, 4, 8, 16, 32'] },
        { art: 'zuordnen', frage: 'Welches Beispiel passt zur Art der Fortpflanzung oder Teilung?', paare: [['Ableger einer Grünlilie', 'ungeschlechtliche Fortpflanzung'], ['Ei- und Spermienzelle verschmelzen', 'geschlechtliche Fortpflanzung'], ['Wunde am Knie schließt sich', 'Ersatz von Körperzellen']] },
        { frage: 'Welche Zellen eines Menschen enthalten den vollständigen Satz von 46 Chromosomen?', richtig: ['Hautzellen', 'Leberzellen', 'Muskelzellen'], falsch: ['Eizellen', 'Spermienzellen'], erkl: 'Körperzellen haben den vollständigen Satz, Geschlechtszellen nur die Hälfte.' },
        { art: 'zahl', frage: 'Unter dem Mikroskop zählst du an der Wurzelspitze 200 Zellen. Wie viele davon teilen sich nach den Werten gerade?', wert: 24, einheit: 'Zellen', tol: 0.001, weg: ['12 % von 200 Zellen', '200 · 0,12 = 24'], bild: M.wurzel },
        A.mehrere,
      ],
      schwer: [
        teilungen(2),
        { art: 'offen', frage: 'Die Ei- und die Spermienzelle des Menschen enthalten je 23 Chromosomen, jede Körperzelle 46. Warum ist diese Halbierung nötig?', muster: 'Bei der Befruchtung verschmelzen beide Zellkerne, 23 und 23 ergeben wieder 46. Hätten die Geschlechtszellen 46, würde sich die Zahl in jeder Generation verdoppeln.' },
        { art: 'offen', frage: 'Forscher prüfen neue Medikamente zuerst an menschlichen Zellkulturen statt an Tieren. Nenne einen Vorteil und eine Grenze dieser Methode.', muster: 'Vorteil: Es müssen weniger Tiere leiden, und die Zellen stammen vom Menschen. Grenze: In einer Schale fehlt das Zusammenspiel der Organe. Ob ein Stoff zum Beispiel erst in der Leber giftig wird, sieht man dort nicht.' },
        { frage: 'Aus einem abgeschnittenen Zweig einer Weide wächst ein neuer Baum mit Wurzeln. Was zeigt das über sein Erbgut?', richtig: 'Er hat dasselbe Erbgut wie der alte Baum.', falsch: ['Er hat das halbe Erbgut des alten Baumes.', 'Er hat ein neu gemischtes Erbgut aus zwei Bäumen.', 'Er hat nur das Erbgut für Wurzeln und Blätter.'], erkl: 'Der neue Baum entsteht allein durch Zellteilungen, ohne Verschmelzung von Geschlechtszellen.' },
        { frage: 'Ein Wirkstoff verhindert, dass Zellen ihr Erbgut verdoppeln. Welche Folge ist zuerst zu erwarten?', richtig: 'Die Zellen können sich nicht mehr richtig teilen.', falsch: ['Die Zellen teilen sich danach doppelt so schnell.', 'Die Zellen werden sofort zu Geschlechtszellen.', 'Die Zellen verlieren auf der Stelle ihren Kern.'], erkl: 'Ohne Verdopplung kann nicht jede Tochterzelle das vollständige Erbgut bekommen, die Verdopplung ist Voraussetzung der Teilung.' },
        { art: 'offen', frage: 'Bei der Behandlung von Krebs setzt man Medikamente ein, die Zellteilungen hemmen. Erkläre, warum dabei oft Haare ausfallen.', muster: 'Krebszellen teilen sich ständig, deshalb trifft das Medikament sie besonders. Die Zellen in den Haarwurzeln teilen sich aber auch sehr häufig. Werden sie gehemmt, wächst das Haar nicht nach und fällt aus. Nach der Behandlung teilen sie sich wieder.', punkte: ['Medikament trifft alle teilungsaktiven Zellen', 'Haarwurzelzellen teilen sich häufig', 'Haare wachsen später wieder nach'] },
        { art: 'offen', frage: 'Die Wurzel wird auch in der Streckungszone deutlich länger, obwohl sich dort kaum Zellen teilen. Erkläre.', muster: 'Die Zellen, die an der Spitze durch Teilung entstanden sind, wachsen in der Streckungszone stark in die Länge. Wachstum beruht also auf zwei Vorgängen: Teilung liefert neue Zellen, Streckung vergrößert sie.', punkte: ['neue Zellen stammen aus der Spitze', 'Zellen werden in die Länge gestreckt', 'Wachstum durch Teilung und Vergrößerung'], bild: M.wurzel },
        A.berichtige,
      ] },
  ],
};
