import { aussagen, begriffe, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  temp: linien({ titel: 'Körpertemperatur zweier Tiere', modell: true, x: 'Umgebungstemperatur in °C', y: 'Körpertemperatur in °C', reihen: [['Tier A', [[5, 37], [15, 37], [25, 37], [35, 38]]], ['Tier B', [[5, 6], [15, 16], [25, 25], [35, 34]]]] }),
};
const B = begriffe([
  ['Wirbelsäule', 'gemeinsames Merkmal aller Wirbeltiere, bewegliche Stütze aus Wirbeln'],
  ['Klasse', 'Gruppe von Tieren mit gemeinsamen Merkmalen, zum Beispiel die Vögel'],
  ['innere Befruchtung', 'Verschmelzung von Ei- und Spermienzelle im Körper des Weibchens'],
  ['Fossil', 'versteinerter Rest oder Spur eines Lebewesens aus früherer Zeit'],
  ['Übergangsform', 'Lebewesen mit Merkmalen zweier Gruppen'],
  ['Verwandtschaft', 'Abstammung von gemeinsamen Vorfahren'],
]);
const A = aussagen([
  'Alle Wirbeltiere haben eine Wirbelsäule.',
  'Vögel und Säugetiere sind gleichwarm.',
  'Die ersten Wirbeltiere lebten im Wasser.',
  'Fische befruchten ihre Eier meist außerhalb des Körpers.',
  'Kriechtiere atmen mit Lungen.',
], [
  ['Der Pfeil in der Nahrungskette zeigt vom Fresser zum Futter.', 'Er zeigt zum Fresser, in die Richtung, in die Stoffe und Energie weitergegeben werden.'],
  ['Wechselwarme Tiere haben immer kaltes Blut.', 'In der Sonne kann eine Eidechse über 30 °C warm sein.'],
  ['Schlangen sind keine Wirbeltiere, weil sie so biegsam sind.', 'Schlangen haben eine sehr lange Wirbelsäule mit vielen Wirbeln.'],
  ['Regenwürmer sind Wirbeltiere.', 'Sie haben weder Wirbelsäule noch Knochen.'],
  ['Alle Tiere, die Eier legen, sind Vögel.', 'Auch Fische, Lurche und die meisten Kriechtiere legen Eier.'],
]);
export default {
  einstieg: 'Fünf Klassen, ein Bauplan und eine gemeinsame Geschichte.',
  abschnitte: [
    { titel: 'Der gemeinsame Bauplan', teile: [
      'Alle Wirbeltiere haben ein Skelett im Körperinneren mit **Schädel** und **Wirbelsäule**. Der Körper gliedert sich meist in Kopf, Rumpf und Gliedmaßen, oft kommt ein Schwanz dazu.',
      { art: 'tabelle', kopf: ['Klasse', 'Haut', 'Atmung', 'Temperatur', 'Fortpflanzung'], zeilen: [['Fische', 'Schuppen und Schleim', 'Kiemen', 'wechselwarm', 'meist äußere Befruchtung, Laich'], ['Lurche', 'feucht, nackt', 'Larve Kiemen, später Lunge und Haut', 'wechselwarm', 'meist äußere Befruchtung, Laich im Wasser'], ['Kriechtiere', 'trockene Hornschuppen', 'Lunge', 'wechselwarm', 'innere Befruchtung, Eier an Land'], ['Vögel', 'Federn', 'Lunge mit Luftsäcken', 'gleichwarm', 'innere Befruchtung, Eier mit Kalkschale'], ['Säugetiere', 'Haare', 'Lunge', 'gleichwarm', 'innere Befruchtung, lebende Junge, Milch']] },
    ] },
    { titel: 'Gleichwarm oder wechselwarm', teile: [
      '**Gleichwarme** Tiere halten ihre Temperatur selbst. Sie können auch bei Kälte aktiv sein, brauchen aber viel Nahrung. **Wechselwarme** Tiere sind bei Kälte träge, kommen dafür mit wenig Futter aus.',
    ] },
    { titel: 'Vom Wasser aufs Land', teile: [
      bild('ichthyostega', 'Ichthyostega lebte vor etwa 365 Millionen Jahren. Es hatte noch Fischmerkmale, aber schon Beine.'),
      'Die ersten Wirbeltiere lebten im Wasser. Aus Fischen mit kräftigen, fleischigen Flossen entwickelten sich über sehr viele Generationen Tiere mit Beinen und Lungen. Fossilien wie **Ichthyostega** zeigen Merkmale von Fischen und Lurchen zugleich.',
      { art: 'merke', text: 'Gemeinsame Merkmale weisen auf gemeinsame Vorfahren hin.' },
    ] },
    { titel: 'Nahrungsketten', teile: [
      'Alge → Wasserfloh → Karpfen → Fischotter: Der Pfeil bedeutet **„wird gefressen von“**. Am Anfang steht immer eine Pflanze oder Alge.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Der Pfeil in der Nahrungskette zeigt vom Fresser zum Futter.', richtig: 'Er zeigt zum Fresser, in die Richtung, in die Stoffe und Energie weitergegeben werden.' },
      { art: 'irrtum', falsch: 'Wechselwarme Tiere haben immer kaltes Blut.', richtig: 'In der Sonne kann eine Eidechse über 30 °C warm sein.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Gemeinsame Merkmale weisen auf gemeinsame Vorfahren hin.'] }] },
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
        { art: 'zuordnen', frage: 'Zu welcher Klasse gehört das Tier?', paare: [['Pinguin', 'Vögel'], ['Delfin', 'Säugetiere'], ['Hai', 'Fische'], ['Schildkröte', 'Kriechtiere'], ['Molch', 'Lurche']] },
        { frage: 'Welche Wirbeltierklassen sind gleichwarm?', richtig: ['Vögel', 'Säugetiere'], falsch: ['Fische', 'Lurche', 'Kriechtiere'] },
        { art: 'reihenfolge', frage: 'Baue eine Nahrungskette. Beginne mit dem, was gefressen wird.', folge: ['Alge', 'Wasserfloh', 'Karpfen', 'Fischotter'] },
        { art: 'zuordnen', frage: 'Womit ist die Haut der Tiergruppe bedeckt?', paare: [['Vögel', 'Federn'], ['Säugetiere', 'Haare'], ['Kriechtiere', 'trockene Hornschuppen'], ['Fische', 'Schuppen und Schleim']] },
        { frage: 'Was haben alle Wirbeltiere gemeinsam?', richtig: 'ein Innenskelett mit Wirbelsäule', falsch: ['eine Atmung mit Lungen', 'eine gleichbleibende Körperwärme', 'eine Entwicklung im Mutterleib'], erkl: 'Die Wirbelsäule gibt der ganzen Gruppe ihren Namen.' },
        { art: 'sortieren', frage: 'Gleichwarm oder wechselwarm? Sortiere.', gruppen: { gleichwarm: ['Amsel', 'Igel', 'Wal'], wechselwarm: ['Forelle', 'Grasfrosch', 'Kreuzotter'] } },
        { frage: 'Welche Körpertemperatur hat Tier B bei 15 °C Umgebungstemperatur?', richtig: '16 °C', falsch: ['6 °C', '25 °C', '37 °C'], erkl: 'Bei 15 °C liegt der Punkt von Tier B bei 16 °C.', bild: M.temp },
        A.eine,
      ],
      mittel: [
        { frage: 'Ein Tier hat trockene Hornschuppen, atmet mit Lungen und legt Eier an Land. Es ist ein …', richtig: 'Kriechtier', falsch: ['Lurch', 'Fisch', 'Säugetier'] },
        { frage: 'Das Schnabeltier legt Eier. Warum zählt es trotzdem zu den Säugetieren?', richtig: 'Es hat ein Fell und säugt seine Jungen.', falsch: ['Es hat einen Schnabel.', 'Es lebt im Wasser.', 'Es ist wechselwarm.'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Alle Wirbeltiere haben eine {Wirbelsäule}. Tiere, deren Körpertemperatur von der Umgebung abhängt, heißen {wechselwarm}.', dazu: [] },
        { frage: 'Ein Tier hat eine feuchte, nackte Haut. Als Larve atmete es mit Kiemen, heute mit Lungen und Haut. Zu welcher Klasse gehört es?', richtig: 'Lurche', falsch: ['Fische', 'Kriechtiere', 'Säugetiere'], erkl: 'Der Wechsel von Kiemen zu Lungen und die feuchte Haut sind typisch für Lurche.' },
        { frage: 'In der Nahrungskette Gras, Heuschrecke, Frosch, Ringelnatter stirbt die Heuschrecke in einer Wiese fast aus. Was ist zuerst zu erwarten?', richtig: ['Die Frösche finden weniger Nahrung.', 'Vom Gras wird weniger gefressen.'], falsch: ['Die Ringelnattern bekommen mehr Nahrung.', 'Die Frösche beginnen nun Ringelnattern zu fressen.'], erkl: 'Fehlt ein Glied, hat das nächste weniger Futter und das vorherige weniger Fresser.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Am Anfang einer Nahrungskette steht eine {Pflanze} oder Alge. Die Verschmelzung von Ei- und Spermienzelle im Körper des Weibchens heißt {innere} Befruchtung.', dazu: ['Raubtier', 'äußere'] },
        { frage: 'Welches Paar könnte zu Tier A und Tier B gehören?', richtig: 'A ist eine Maus, B ist eine Eidechse.', falsch: ['A ist eine Eidechse, B ist eine Maus.', 'A ist eine Forelle, B ist ein Frosch.', 'A ist ein Spatz, B ist ein Hamster.'], erkl: 'Tier A hält seine Temperatur fast gleich, Tier B folgt der Umgebung.', bild: M.temp },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Eine Spitzmaus frisst am Tag etwa so viel, wie sie wiegt. Eine Schlange kommt wochenlang ohne Nahrung aus. Erkläre.', muster: 'Die Spitzmaus ist gleichwarm und sehr klein. Im Verhältnis zu ihrem Volumen hat sie eine große Oberfläche und verliert viel Wärme. Die Energie dafür muss sie über die Nahrung aufnehmen. Die Schlange ist wechselwarm, sie heizt nicht und braucht viel weniger Energie.' },
        { art: 'offen', frage: 'Ichthyostega hatte einen Schwanz mit Flossensaum und vier Beine. Was lässt sich daraus über die Verwandtschaft von Fischen und Lurchen schließen?', muster: 'Es trägt Merkmale beider Gruppen. Das spricht dafür, dass Landwirbeltiere von fischartigen Vorfahren abstammen. Fische und Lurche haben also gemeinsame Vorfahren. Man darf nicht sagen, dass ein heutiger Fisch zum Lurch wurde.' },
        { frage: 'Pinguin, Delfin und Hai sehen im Wasser ähnlich aus. Welche Gruppierung nach Verwandtschaft ist begründet?', richtig: 'Alle drei gehören zu verschiedenen Klassen.', falsch: ['Delfin und Hai gehören in dieselbe Klasse.', 'Pinguin und Hai gehören in dieselbe Klasse.', 'Alle drei gehören in die Klasse der Fische.'], erkl: 'Federn, Säugen und Kiemen ordnen sie den Vögeln, Säugetieren und Fischen zu. Die Körperform allein entscheidet nicht.' },
        { art: 'reihenfolge', frage: 'Ordne die Ereignisse in der Geschichte der Wirbeltiere. Beginne mit dem frühesten.', folge: ['Die ersten Wirbeltiere leben im Wasser', 'Fische mit kräftigen, fleischigen Flossen leben', 'Tiere mit Beinen und Fischmerkmalen erscheinen', 'Vierbeiner leben dauerhaft an Land'] },
        { art: 'offen', frage: 'Krokodil und Amsel legen beide Eier mit Schale. Begründe mit zwei Merkmalen, warum man die Amsel trotzdem zu den Vögeln und nicht zu den Kriechtieren stellt.', muster: 'Die Amsel hat Federn, das Krokodil trockene Hornschuppen. Die Amsel ist gleichwarm, das Krokodil wechselwarm. Außerdem hat die Amsel eine Lunge mit Luftsäcken. Gemeinsame Merkmale wie die Schalen der Eier zeigen aber, dass beide gemeinsame Vorfahren haben.', punkte: ['Federn oder Luftsäcke', 'gleichwarm statt wechselwarm', 'Vergleich mit den Kriechtieren'] },
        { frage: 'Beide Tiere leben bei 5 °C. Welche Folgerungen sind richtig?', richtig: ['Tier A braucht mehr Nahrung zum Heizen als bei 25 °C.', 'Tier B bewegt sich nur noch träge oder gar nicht.'], falsch: ['Tier B verbraucht zum Aufwärmen besonders viel Futter.', 'Tier A wird bei dieser Kälte ebenfalls starr.'], erkl: 'Das gleichwarme Tier heizt mit Energie aus der Nahrung. Das wechselwarme Tier kühlt aus und wird träge.', bild: M.temp },
        A.berichtige,
      ] },
  ],
};
