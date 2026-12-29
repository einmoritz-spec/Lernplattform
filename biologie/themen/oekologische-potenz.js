import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['physiologische Potenz', 'Toleranzbereich einer Art ohne Konkurrenz'],
  ['ökologische Potenz', 'Toleranzbereich einer Art unter Konkurrenz in der Natur'],
  ['stenök', 'mit engem Toleranzbereich'],
  ['euryök', 'mit weitem Toleranzbereich'],
  ['ökologische Nische', 'Gesamtheit aller Beziehungen einer Art zu ihrer Umwelt'],
  ['Konkurrenzausschluss', 'Arten mit gleicher Nische bestehen nicht dauerhaft nebeneinander'],
  ['poikilotherm', 'mit wechselnder Körpertemperatur'],
  ['homoiotherm', 'mit gleichbleibender Körpertemperatur'],
]);
const A = aussagen([
  'Die ökologische Potenz berücksichtigt die Konkurrenz.',
  'Stenöke Arten können Zustände der Umwelt anzeigen.',
  'Gleichwarme Tiere brauchen bei gleicher Masse mehr Nahrung als wechselwarme.',
  'Einnischung vermindert Konkurrenz.',
  'Eine Nische beschreibt keinen Ort.',
], [
  ['Arten wachsen in der Natur immer dort, wo ihr Optimum liegt.', 'Konkurrenzschwache Arten werden oft in Randbereiche verdrängt.'],
  ['Wechselwarme Tiere haben kaltes Blut.', 'Eine Eidechse in der Sonne kann über 35 °C warm sein.'],
  ['Zwei Arten im selben Wald haben dieselbe Nische.', 'Sie teilen den Lebensraum, unterscheiden sich aber in Nahrung, Zeit oder Ort.'],
  ['Bei Kälte sinkt der Stoffwechsel eines aktiven Hundes.', 'Er steigt, weil Wärme erzeugt werden muss.'],
]);
export default {
  einstieg: 'Die Waldkiefer wächst in der Natur auf trockenem Sand und im nassen Moor. Dabei mag sie beides eigentlich gar nicht.',
  abschnitte: [
    { titel: 'Toleranzkurve', teile: [
      { art: 'modul', id: 'toleranz', titel: 'Toleranzkurve', text: 'Vergleiche die Arten.' },
      { art: 'tabelle', kopf: ['Begriff', 'Bedeutung'], zeilen: [['Minimum, Maximum', 'Grenzen, außerhalb stirbt das Lebewesen'], ['Optimum', 'beste Entwicklung'], ['Präferendum', 'bevorzugter Bereich frei beweglicher Tiere'], ['Pessimum', 'gerade noch überlebt, keine Vermehrung']] },
      '**Stenöke** Arten ertragen nur enge Bereiche, **euryöke** weite. Stenöke Arten eignen sich als **Bioindikatoren**.',
    ] },
    { titel: 'Physiologisch oder ökologisch?', teile: [
      '**Physiologische Potenz:** Bereich ohne Konkurrenz, im Labor. **Ökologische Potenz:** Bereich in der Natur mit Konkurrenz.',
      { art: 'bild', ...S.potenz, unterschrift: 'Rotbuche und Waldkiefer bei verschiedener Bodenfeuchte' },
      'Beide Bäume wachsen allein am besten auf mittelfeuchtem Boden. Die Rotbuche ist dort konkurrenzstärker. Die Kiefer wird an die Ränder verdrängt.',
    ] },
    { titel: 'Ökologische Nische', teile: [
      'Die **ökologische Nische** umfasst alle biotischen und abiotischen Beziehungen einer Art zur Umwelt. Sie ist kein Ort, sondern eher der „Beruf“ der Art.',
      '**Konkurrenzausschluss:** Zwei Arten mit gleicher Nische können nicht auf Dauer nebeneinander bestehen. **Konkurrenzminderung** entsteht durch unterschiedliche Nutzung: andere Nahrung, andere Zeit, anderer Ort.',
      { art: 'merke', text: 'Unter Konkurrenz ist die verwirklichte Nische kleiner als die mögliche.' },
    ] },
    { titel: 'Temperatur bei Tieren (erhöhtes Niveau)', teile: [
      { art: 'tabelle', kopf: ['Merkmal', '**Poikilotherm** (wechselwarm)', '**Homoiotherm** (gleichwarm)'], zeilen: [['Körpertemperatur', 'folgt weitgehend der Umgebung', 'konstant'], ['Beispiele', 'Fische, Lurche, Kriechtiere, Insekten', 'Vögel, Säugetiere'], ['Energiebedarf', 'gering', 'hoch'], ['Vorteil', 'lange Fastenzeiten möglich', 'aktiv auch bei Kälte'], ['Stoffwechsel bei Kälte', 'sinkt', 'steigt']] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Arten wachsen in der Natur immer dort, wo ihr Optimum liegt.', richtig: 'Konkurrenzschwache Arten werden oft in Randbereiche verdrängt.' },
      { art: 'irrtum', falsch: 'Wechselwarme Tiere haben kaltes Blut.', richtig: 'Eine Eidechse in der Sonne kann über 35 °C warm sein.' },
    ] },
  ],
  versuche: [
    { titel: 'Welche Temperatur bevorzugen Kellerasseln?', frage: 'Wo liegt das Präferendum von Kellerasseln bei Feuchtigkeit?', material: ['10 Kellerasseln', 'flache Schale mit Deckel', 'Filterpapier', 'Wasser', 'Pinsel', 'Stoppuhr'], schritte: ['Lege die Schale zur Hälfte mit feuchtem, zur Hälfte mit trockenem Filterpapier aus.', 'Setze die Asseln in die Mitte und decke ab.', 'Zähle nach 5, 10 und 15 Minuten die Tiere je Hälfte.', 'Drehe die Schale und wiederhole.'], beobachtung: 'Die meisten Asseln sitzen nach einigen Minuten auf der feuchten Seite.', auswertung: ['Kellerasseln atmen mit kiemenartigen Organen an den Hinterleibsbeinen, die feucht bleiben müssen. Das Drehen schließt aus, dass Licht oder Richtung entscheiden.'], sicherheit: 'Tiere mit dem Pinsel umsetzen und danach am Fundort freilassen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Unter Konkurrenz ist die verwirklichte Nische kleiner als die mögliche.'] }] },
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
        { art: 'zuordnen', frage: 'Welcher Begriff?', paare: [['Bereich ohne Konkurrenz', 'physiologische Potenz'], ['Bereich mit Konkurrenz', 'ökologische Potenz'], ['enger Toleranzbereich', 'stenök'], ['weiter Toleranzbereich', 'euryök']] },
        { art: 'sortieren', frage: 'Gleichwarm oder wechselwarm?', gruppen: { gleichwarm: ['Amsel', 'Igel', 'Wal'], wechselwarm: ['Zauneidechse', 'Karpfen', 'Honigbiene als Einzeltier'] } },
        { frage: 'Waldkauz und Mäusebussard jagen beide Mäuse. Was mindert die Konkurrenz?', richtig: 'die unterschiedliche Jagdzeit', falsch: ['die gleiche Beute', 'der gleiche Wald', 'die gleiche Körpergröße'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Bachforellen brauchen kaltes, sauerstoffreiches Wasser, Karpfen ertragen viel mehr. Was stimmt?', richtig: 'Die Bachforelle ist stenök, der Karpfen euryök.', falsch: ['Beide sind stenök.', 'Der Karpfen ist stenök.', 'Beide sind homoiotherm.'] },
        { frage: 'Pantoffeltierchen Art A und B wachsen allein gut, zusammen stirbt B aus. Das zeigt', richtig: 'Konkurrenzausschluss', falsch: ['Symbiose', 'Räuber-Beute-Beziehung', 'Parasitismus'] },
        { frage: 'Was gehört zur ökologischen Nische des Buntspechts?', richtig: ['die Art der Nahrung', 'die Zeit der Aktivität', 'die Ansprüche an Bruthöhlen'], falsch: ['die Postleitzahl des Waldes', 'die Zahl der Chromosomen'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Lockt man Reiher- und Stockenten auf denselben See, bleiben beide dauerhaft. Erkläre mit Einnischung.', muster: 'Stockenten gründeln im flachen Wasser und fressen vor allem Pflanzen. Reiherenten tauchen und fressen Muscheln und andere Kleintiere am Grund. Nahrung und Ort unterscheiden sich, die Konkurrenz ist gering. Die Nischen überlappen nur teilweise, daher greift das Konkurrenzausschlussprinzip nicht.' },
        { art: 'offen', frage: 'Eine Spitzmaus (10 g) verbrennt pro Gramm Körpermasse weit mehr Energie als ein Elefant. Erkläre.', muster: 'Kleine Tiere haben im Verhältnis zum Volumen eine große Oberfläche und verlieren schnell Wärme. Als gleichwarmes Tier muss die Spitzmaus diesen Verlust ständig ausgleichen. Ihr Stoffwechsel je Gramm ist daher hoch, sie frisst täglich etwa ihr eigenes Gewicht.' },
        A.berichtige,
      ] },
  ],
};
