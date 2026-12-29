import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  gras: linien({ titel: 'Ertrag zweier Gräser bei verschiedenem Grundwasserstand', modell: true, x: 'Grundwasser unter der Oberfläche in cm', y: 'Ertrag in g je m²', reihen: [['Art A allein', [[10, 300], [40, 500], [70, 450], [100, 300]]], ['Art A im Gemisch', [[10, 250], [40, 150], [70, 100], [100, 60]]], ['Art B im Gemisch', [[10, 60], [40, 350], [70, 350], [100, 220]]]] }),
  temp: tabelle({ titel: 'Sauerstoffverbrauch in Ruhe in ml je g und h', modell: true, kopf: ['Umgebung', 'Tier 1', 'Tier 2'], zeilen: [['10 °C', '0,1', '3,6'], ['20 °C', '0,2', '2,8'], ['30 °C', '0,4', '2,0']] }),
};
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
        { frage: 'Wie nennt man den Bereich eines Umweltfaktors, den ein frei bewegliches Tier bevorzugt aufsucht?', richtig: 'Präferendum', falsch: ['Pessimum', 'Maximum', 'Nische'], erkl: 'Das Präferendum wird zum Beispiel in einer Temperaturorgel aus dem Verhalten ermittelt.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Eine Art mit engem Toleranzbereich heißt {stenök}, eine mit weitem {euryök}.', dazu: ['homoiotherm', 'poikilotherm'] },
        { frage: 'Welche Größen sind abiotische Umweltfaktoren?', richtig: ['Temperatur', 'Bodenfeuchte', 'Salzgehalt'], falsch: ['Fressfeinde', 'Konkurrenten'], erkl: 'Abiotische Faktoren gehören zur unbelebten Umwelt. Feinde und Konkurrenten sind biotische Faktoren.' },
        A.eine,
      ],
      mittel: [
        { frage: 'Bachforellen brauchen kaltes, sauerstoffreiches Wasser, Karpfen ertragen viel mehr. Was stimmt?', richtig: 'Die Bachforelle ist stenök, der Karpfen euryök.', falsch: ['Beide sind stenök.', 'Der Karpfen ist stenök.', 'Beide sind homoiotherm.'] },
        { frage: 'Pantoffeltierchen Art A und B wachsen allein gut, zusammen stirbt B aus. Das zeigt', richtig: 'Konkurrenzausschluss', falsch: ['Symbiose', 'Räuber-Beute-Beziehung', 'Parasitismus'] },
        { frage: 'Was gehört zur ökologischen Nische des Buntspechts?', richtig: ['die Art der Nahrung', 'die Zeit der Aktivität', 'die Ansprüche an Bruthöhlen'], falsch: ['die Postleitzahl des Waldes', 'die Zahl der Chromosomen'] },
        { frage: 'Eine Flechte wächst nur bei sehr sauberer Luft. Warum eignet sie sich als Bioindikator?', richtig: 'Ihr enger Toleranzbereich macht Belastungen an ihrem Fehlen sichtbar.', falsch: ['Ihr weiter Toleranzbereich lässt sie jede Belastung lange überstehen.', 'Sie nimmt keine Stoffe aus der Luft auf und bleibt deshalb unverändert.', 'Sie ist frei beweglich und wandert bei Belastung an andere Orte.'], erkl: 'Stenöke Arten reagieren schon auf kleine Änderungen. Ihr Auftreten erlaubt Rückschlüsse auf die Umwelt.' },
        { frage: 'Im Versuchsbeet wächst ein Gras allein auf feuchtem Boden am besten. Auf der Wiese findet man es fast nur an trockenen Stellen. Was folgt?', richtig: 'Seine ökologische Potenz ist durch Konkurrenz verschoben.', falsch: ['Sein physiologisches Optimum liegt auf trockenem Boden.', 'Es ist auf feuchtem Boden physiologisch nicht lebensfähig.', 'Es hat auf der Wiese eine größere Nische als im Versuch.'], erkl: 'Auf feuchtem Boden wird es von stärkeren Arten verdrängt. Ohne Konkurrenz läge sein Bestwert dort.' },
        { art: 'sortieren', frage: 'Ordne die Beispiele zu.', gruppen: { Einnischung: ['Meisen suchen in verschiedenen Kronenbereichen', 'Fledermäuse jagen nachts, Schwalben tags'], Konkurrenzausschluss: ['eine eingeführte Art mit gleicher Nische verdrängt die heimische', 'eine Algenart stirbt in Mischkultur aus'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Lockt man Reiher- und Stockenten auf denselben See, bleiben beide dauerhaft. Erkläre mit Einnischung.', muster: 'Stockenten gründeln im flachen Wasser und fressen vor allem Pflanzen. Reiherenten tauchen und fressen Muscheln und andere Kleintiere am Grund. Nahrung und Ort unterscheiden sich, die Konkurrenz ist gering. Die Nischen überlappen nur teilweise, daher greift das Konkurrenzausschlussprinzip nicht.' },
        { art: 'offen', frage: 'Eine Spitzmaus (10 g) verbrennt pro Gramm Körpermasse weit mehr Energie als ein Elefant. Erkläre.', muster: 'Kleine Tiere haben im Verhältnis zum Volumen eine große Oberfläche und verlieren schnell Wärme. Als gleichwarmes Tier muss die Spitzmaus diesen Verlust ständig ausgleichen. Ihr Stoffwechsel je Gramm ist daher hoch, sie frisst täglich etwa ihr eigenes Gewicht.' },
        { frage: 'Zwei Finkenarten haben auf getrennten Inseln gleich große Schnäbel. Auf einer gemeinsamen Insel unterscheiden sich die Größen deutlich. Welche Erklärung ist am besten?', richtig: 'Konkurrenz begünstigte Tiere, die andere Samen nutzen konnten.', falsch: ['Die Vögel vergrößerten ihre Schnäbel absichtlich durch Übung.', 'Das Klima ändert die Schnäbel nur, wenn zwei Arten anwesend sind.', 'Die Arten tauschten Gene aus und wurden sich dadurch unähnlicher.'], erkl: 'Wo beide vorkommen, haben Tiere mit weniger überschneidender Nahrung mehr Nachkommen. Die Nischen rücken auseinander.' },
        { art: 'zahl', frage: 'Eine Maus von 20 g setzt je Gramm und Tag 2,4 kJ um, ein Hund von 20 kg je Gramm und Tag 0,24 kJ. Das Wievielfache an Energie braucht der ganze Hund am Tag im Vergleich zur Maus?', wert: 100, einheit: '-fach', tol: 0.001, weg: ['Maus: 20 · 2,4 = 48 kJ', 'Hund: 20 000 · 0,24 = 4800 kJ', '4800 : 48 = 100'] },
        { art: 'offen', frage: 'Ein Forscher hält Fische einer Art bei 5, 15 und 25 °C. Die 25-Grad-Gruppe wächst am schlechtesten. Er schließt: „Das Optimum liegt bei 15 °C.“ Die Becken bei 25 °C wurden nicht belüftet. Beurteile die Schlussfolgerung.', muster: 'Warmes Wasser löst weniger Sauerstoff, gleichzeitig steigt bei den poikilothermen Fischen der Sauerstoffbedarf. Ohne Belüftung bleibt unklar, ob Temperatur oder Sauerstoffmangel das Wachstum hemmte. Alle Becken müssen bei sonst gleichen Bedingungen ausreichend belüftet werden. Außerdem braucht man mehr Temperaturstufen, um das Optimum einzugrenzen.', punkte: ['zweiter Faktor Sauerstoff', 'poikilotherm', 'gleiche Bedingungen', 'mehr Temperaturstufen'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Bei welchem Grundwasserstand bringt Art A allein den höchsten Ertrag?', richtig: 'bei 40 cm Tiefe', falsch: ['bei 10 cm Tiefe', 'bei 70 cm Tiefe', 'bei 100 cm Tiefe'], erkl: 'Die Kurve für Art A allein hat dort mit 500 g je m² ihren höchsten Punkt.', bild: M.gras },
        { art: 'zahl', frage: 'Wie viel ml Sauerstoff je Gramm und Stunde verbraucht Tier 1 bei 20 °C?', wert: 0.2, einheit: 'ml', tol: 0.001, weg: ['Der Wert steht in der Zeile 20 °C in der Spalte für Tier 1.'], bild: M.temp },
        { frage: 'Wie ändert sich der Verbrauch von Tier 2, wenn die Umgebung wärmer wird?', richtig: 'Er sinkt.', falsch: ['Er steigt.', 'Er bleibt gleich.', 'Er schwankt ohne Richtung.'], erkl: 'Die Werte gehen von 3,6 über 2,8 auf 2,0 zurück.', bild: M.temp },
      ],
      mittel: [
        { frage: 'Welches Tier ist vermutlich homoiotherm?', richtig: 'Tier 2, denn in der Kälte verbraucht es mehr Sauerstoff.', falsch: ['Tier 1, denn in der Wärme verbraucht es mehr Sauerstoff.', 'Tier 1, denn in der Kälte spart es den meisten Sauerstoff.', 'Tier 2, denn sein Verbrauch ist von der Umgebung unabhängig.'], erkl: 'Gleichwarme Tiere müssen in der Kälte mehr Wärme erzeugen. Dafür steigt der Stoffumsatz.', bild: M.temp },
        { art: 'zahl', frage: 'Um wie viel g je m² liegt der Ertrag von Art A bei 40 cm im Gemisch unter dem Ertrag allein?', wert: 350, einheit: 'g', tol: 0.001, weg: ['Allein 500, im Gemisch 150', '500 − 150 = 350 g je m²'], bild: M.gras },
        { frage: 'Welche Aussagen über Art A sind durch die Daten belegt?', richtig: ['Ohne Konkurrenz liegt ihr Bestwert bei mittlerem Wasserstand.', 'Im Gemisch liegt ihr Bestwert auf nassem Boden.', 'Konkurrenz senkt ihren Ertrag bei allen gemessenen Ständen.'], falsch: ['Trockener Boden ist für sie auch allein tödlich.', 'Im Gemisch wächst sie bei 10 cm schlechter als Art B.'], erkl: 'Allein bringt sie auch bei 100 cm noch 300 g. Bei 10 cm liegt sie im Gemisch mit 250 g weit vor Art B.', bild: M.gras },
      ],
      schwer: [
        { frage: 'Eine Wiese wird entwässert, das Grundwasser sinkt von 10 auf 70 cm. Was sagt das Modell für die Mischung voraus?', richtig: 'Art B überholt Art A, obwohl A allein dort gut wachsen kann.', falsch: ['Art A nimmt zu, weil ihr Optimum ohne Konkurrenz tiefer liegt.', 'Beide Arten verschwinden, weil ihr Toleranzbereich endet.', 'Die Erträge bleiben gleich, weil Konkurrenz Wasser ersetzt.'], erkl: 'Im Gemisch bringt Art A bei 70 cm nur 100 g, Art B dagegen 350 g. Für die Wiese zählt die ökologische Potenz.', bild: M.gras },
        { frage: 'Tier 1 und Tier 2 sind gleich schwer und bekommen bei 10 °C lange kein Futter. Welche Vorhersage lässt sich begründen?', richtig: 'Tier 1 hält länger durch, weil es viel weniger Energie umsetzt.', falsch: ['Tier 2 hält länger durch, weil es mehr Sauerstoff aufnimmt.', 'Beide halten gleich lange durch, weil sie gleich schwer sind.', 'Tier 2 hält länger durch, weil es seine Temperatur hält.'], erkl: 'Bei 10 °C setzt Tier 2 mehr als dreißigmal so viel um wie Tier 1 und verbraucht seine Reserven schneller.', bild: M.temp },
        { art: 'offen', frage: 'Erkläre die gegenläufigen Verläufe beider Tiere mit der Art der Temperaturregulation.', muster: 'Tier 1 ist wechselwarm: Seine Körpertemperatur folgt der Umgebung, mit Wärme laufen die enzymatischen Reaktionen schneller, der Sauerstoffbedarf steigt, hier etwa auf das Doppelte je 10 °C. Tier 2 ist gleichwarm: Es hält die Körpertemperatur konstant. Je kälter die Umgebung, desto größer ist das Temperaturgefälle und damit der Wärmeverlust, den es durch höheren Stoffwechsel ausgleicht.', punkte: ['poikilotherm', 'Enzymaktivität', 'homoiotherm', 'Temperaturgefälle und Wärmeverlust'], bild: M.temp },
      ] },
  ],
};
