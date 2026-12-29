import { aussagen, begriffe, bild } from '../helfer.js';
import { balken, linien } from '../diagramm.js';
const M = {
  schnabel: balken({ titel: 'Schnabelhöhe von Finken vor und nach einer Dürre', modell: true, y: 'Anteil der Vögel in %', namen: ['7 mm', '8 mm', '9 mm', '10 mm', '11 mm'], reihen: [['vor der Dürre', [15, 30, 35, 15, 5]], ['Nachkommen danach', [5, 15, 35, 30, 15]]] }),
  resist: linien({ titel: 'Resistente Mücken: Insektizid von Jahr 0 bis 8, danach keines', modell: true, x: 'Zeit in Jahren', y: 'Anteil resistenter Tiere in %', reihen: [['Mückenpopulation', [[0, 1], [2, 6], [4, 30], [6, 72], [8, 90], [10, 74], [12, 58]]]] }),
};
const B = begriffe([
  ['Evolution', 'Veränderung der Lebewesen über viele Generationen'],
  ['Selektion', 'natürliche Auslese durch unterschiedlichen Fortpflanzungserfolg'],
  ['Variation', 'Unterschiede zwischen den Lebewesen einer Art'],
  ['Fitness', 'Fortpflanzungserfolg im Vergleich zu anderen'],
  ['Angepasstheit', 'durch Evolution entstandenes, zur Umwelt passendes Merkmal'],
  ['proximat', 'die unmittelbare Ursache betreffend'],
  ['ultimat', 'den Nutzen in der Evolution betreffend'],
  ['Population', 'Gruppe von Lebewesen einer Art, die sich miteinander fortpflanzen'],
]);
const A = aussagen([
  'Selektion wirkt am einzelnen Lebewesen, Evolution zeigt sich in der Population.',
  'Mutationen liefern neue Varianten.',
  'Welche Merkmale günstig sind, hängt von der Umwelt ab.',
  'Lamarck nahm die Vererbung erworbener Eigenschaften an.',
  'Evolution verfolgt kein Ziel.',
], [
  ['Der Stärkste überlebt.', '„Fitness“ meint den Fortpflanzungserfolg. Tarnung, Zusammenarbeit oder wenig Verbrauch können mehr bringen als Stärke.'],
  ['Tiere passen sich an, weil sie es müssen.', 'Sie können ihre Gene nicht ändern. Passende Varianten waren zufällig da und hatten mehr Nachkommen.'],
  ['Evolution ist nur eine Theorie, also eine Vermutung.', 'In der Wissenschaft ist eine Theorie eine gut belegte Erklärung für viele Beobachtungen.'],
  ['Birkenspanner wurden durch Ruß dunkel gefärbt.', 'Die dunkle Form entstand durch Mutation. Auf rußiger Rinde wurde sie seltener gefressen.'],
]);
export default {
  einstieg: 'Darwin wartete über zwanzig Jahre, bis er seine Theorie veröffentlichte. Das Buch war am ersten Tag vergriffen.',
  abschnitte: [
    { titel: 'Die Grundgedanken', teile: [
      bild('finken', 'Darwinfinken von den Galapagosinseln: Schnäbel für verschiedene Nahrung'),
      { art: 'liste', nummern: true, punkte: ['**Überproduktion:** Lebewesen haben mehr Nachkommen, als überleben können.', '**Variation:** Nachkommen unterscheiden sich, manches davon ist erblich.', '**Konkurrenz:** Nahrung, Raum und Partner sind begrenzt.', '**Selektion:** Wer besser zur Umwelt passt, hat im Durchschnitt mehr Nachkommen.', '**Vererbung:** Günstige Merkmale werden über Generationen häufiger.'] },
      'Heute wissen wir: Die Variation entsteht durch **Mutation** und **Rekombination**.',
      { art: 'merke', text: 'Evolution braucht erbliche Unterschiede und Auslese. Nicht das einzelne Tier ändert sich, sondern die Population.' },
    ] },
    { titel: 'Beispiel Birkenspanner', teile: [
      bild('spanner-hell', 'Die helle Form ist auf flechtenbewachsener Rinde gut getarnt.'),
      bild('spanner-dunkel', 'Die dunkle Form war auf rußgeschwärzter Rinde im Vorteil.'),
      'In englischen Industriegebieten wurde im 19. Jahrhundert die dunkle Form häufig. Vögel fraßen auf rußigen Stämmen vor allem helle Falter. Seit die Luft sauberer ist, überwiegt wieder die helle.',
      { art: 'modul', id: 'selektion', titel: 'Selektion ausprobieren', text: 'Wähle den Untergrund und starte. Vögel sehen auffällige Falter leichter.' },
    ] },
    { titel: 'Darwin und Lamarck', teile: [
      { art: 'tabelle', kopf: ['Frage', 'Lamarck (1809)', 'Darwin (1859)'], zeilen: [['Warum haben Giraffen lange Hälse?', 'Sie streckten sich, der Hals wurde länger, das wurde vererbt.', 'Es gab Tiere mit verschieden langen Hälsen. Die mit längeren hatten mehr Nachkommen.'], ['Rolle der Umwelt', 'ruft ein Bedürfnis hervor', 'wählt aus'], ['Heutige Sicht', 'widerlegt: Erworbenes wird so nicht vererbt', 'bestätigt und erweitert']] },
    ] },
    { titel: 'Zwei Arten von „Warum“', teile: [
      '**Proximat** fragt nach unmittelbaren Ursachen: Der Igel hält Winterschlaf, weil Kälte und Hormone ihn auslösen. **Ultimat** fragt nach dem Nutzen in der Evolution: Igel mit Winterschlaf überlebten nahrungsarme Winter öfter.',
      'Vermeide Formulierungen wie „damit“ oder „um zu“, wenn du Evolution erklärst. Sie hat kein Ziel.',
    ] },
    { titel: 'Missbrauch und andere Sichtweisen', teile: [
      'Der **Sozialdarwinismus** übertrug „Kampf ums Dasein“ auf Menschen und rechtfertigte Rassismus und Morde. Das ist fachlich falsch: Aus dem, was in der Natur geschieht, folgt nicht, was richtig ist. Biologisch lassen sich Menschen auch nicht in Rassen einteilen.',
      'Der **Kreationismus** nimmt Schöpfungsberichte wörtlich. Er ist nicht überprüfbar und daher keine naturwissenschaftliche Theorie. Viele Religionen sehen keinen Widerspruch zwischen Glauben und Evolution.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Der Stärkste überlebt.', richtig: '„Fitness“ meint den Fortpflanzungserfolg. Tarnung, Zusammenarbeit oder wenig Verbrauch können mehr bringen als Stärke.' },
      { art: 'irrtum', falsch: 'Tiere passen sich an, weil sie es müssen.', richtig: 'Sie können ihre Gene nicht ändern. Passende Varianten waren zufällig da und hatten mehr Nachkommen.' },
    ] },
  ],
  versuche: [
    { titel: 'Selektion auf der Wiese', frage: 'Wie verändert Auslese eine Population?', material: ['je 100 Zahnstocher in Grün', 'Rot und Gelb', 'Wiese (5 m x 5 m)', 'Stoppuhr', 'Tabelle'], schritte: ['Verteile je 20 Zahnstocher jeder Farbe auf der Wiese.', 'Vier „Vögel“ sammeln 30 Sekunden lang einzeln Zahnstocher.', 'Zählt, wie viele jeder Farbe übrig sind.', 'Jeder übrige Zahnstocher bekommt einen Nachkommen gleicher Farbe.', 'Spielt vier Generationen und zeichnet die Anteile.'], beobachtung: 'Grüne bleiben öfter liegen, ihr Anteil steigt von Generation zu Generation.', auswertung: ['Getarnte Tiere werden seltener gefressen und haben mehr Nachkommen. Auf rotem Untergrund würden sich rote durchsetzen. Das Modell enthält keine Mutation und keine Paarung.'], sicherheit: 'Am Ende alle Zahnstocher einsammeln.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Evolution braucht erbliche Unterschiede und Auslese. Nicht das einzelne Tier ändert sich, sondern die Population.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne Darwins Gedankengang.', folge: ['mehr Nachkommen, als überleben können', 'Konkurrenz um begrenzte Mittel', 'besser Angepasste haben mehr Nachkommen', 'ihre Merkmale werden häufiger'] },
        { art: 'sortieren', frage: 'Darwin oder Lamarck?', gruppen: { Darwin: ['Auslese aus vorhandenen Varianten', 'mehr Nachkommen durch bessere Tarnung'], Lamarck: ['Gebrauch verlängert den Hals', 'Erworbenes wird vererbt'] } },
        { frage: 'Was bedeutet biologische Fitness?', richtig: 'Fortpflanzungserfolg', falsch: ['Muskelkraft', 'Gesundheit', 'Schnelligkeit'] },
        { frage: 'Welche Vorgänge erzeugen neue erbliche Unterschiede?', richtig: ['Mutation', 'Rekombination'], falsch: ['Training der Muskeln', 'Bräunen in der Sonne'], erkl: 'Nur Veränderungen und Neukombinationen der Erbinformation werden vererbt.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Lebewesen haben mehr {Nachkommen}, als überleben können. Um Nahrung und Raum entsteht deshalb {Konkurrenz}.', dazu: ['Vorfahren', 'Mutation'] },
        { art: 'zuordnen', frage: 'Ordne jedem Beispiel einen Grundgedanken Darwins zu.', paare: [['Ein Frosch legt Tausende Eier', 'Überproduktion'], ['Schnecken haben verschieden gefärbte Häuser', 'Variation'], ['Drosseln finden auffällige Schnecken öfter', 'Selektion']] },
        A.eine,
      ],
      mittel: [
        { art: 'sortieren', frage: 'Proximat oder ultimat?', gruppen: { proximat: ['Der Vogel singt, weil Hormone im Frühjahr steigen.', 'Der Falter ist dunkel, weil er viel Farbstoff bildet.'], ultimat: ['Singende Männchen fanden öfter ein Weibchen.', 'Dunkle Falter wurden seltener gefressen.'] } },
        { frage: 'Ein Antibiotikum tötet 99,9 % der Bakterien. Der Rest vermehrt sich trotz des Mittels. Was ist geschehen?', richtig: 'Es gab schon vorher einzelne resistente Bakterien.', falsch: ['Die Bakterien haben sich an das Mittel gewöhnt.', 'Das Antibiotikum hat die Resistenz gezielt erzeugt.', 'Die Bakterien wollten überleben.'] },
        { frage: 'Welche Sätze erklären Evolution richtig?', richtig: ['Kakteen mit Dornen wurden seltener gefressen.', 'Eisbären mit dichterem Fell hatten mehr Nachkommen.'], falsch: ['Kakteen bildeten Dornen, um sich zu schützen.', 'Fische bekamen Beine, weil sie an Land wollten.'] },
        { frage: 'Hirsch A wird sehr kräftig und alt, hat aber 2 Nachkommen. Hirsch B wird nur halb so alt und hat 8. Wer hat die höhere biologische Fitness?', richtig: 'B, weil er mehr Nachkommen hat', falsch: ['A, weil er deutlich älter wird', 'A, weil er viel stärker ist', 'beide, weil beide Junge haben'], erkl: 'Fitness wird am Fortpflanzungserfolg gemessen, nicht an Kraft oder Alter.' },
        { frage: 'Auf einer sehr windigen Insel haben viele Käfer verkümmerte Flügel. Welche Erklärung passt zu Darwin?', richtig: 'Fliegende Käfer wurden öfter aufs Meer geweht.', falsch: ['Die Käfer flogen nicht, um sich zu schützen.', 'Der Wind hat die Flügel im Leben abgenutzt.', 'Die Käfer haben die Flügel gezielt verkleinert.'], erkl: 'Flugunfähige Varianten überlebten häufiger und gaben ihr Merkmal weiter.' },
        { art: 'reihenfolge', frage: 'Bringe die Entstehung einer resistenten Bakterienpopulation in die richtige Reihenfolge.', folge: ['eine Mutation macht zufällig ein Bakterium resistent', 'ein Antibiotikum wird eingesetzt', 'die empfindlichen Bakterien sterben', 'das resistente Bakterium vermehrt sich', 'resistente Bakterien machen die Mehrheit aus'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Höhlenfische sind oft blind. Erkläre das nach Lamarck und nach Darwin.', muster: 'Lamarck: Die Augen wurden nicht gebraucht, verkümmerten und das wurde vererbt. Darwin: Unter den Fischen gab es Varianten mit schlechteren Augen. Im Dunkeln hatten sie keinen Nachteil. Weil Augen viel Energie brauchen, hatten sie sogar einen Vorteil und mehr Nachkommen.' },
        { art: 'offen', frage: 'Verbessere den Satz und begründe: „Die Giraffe bekam einen langen Hals, damit sie an hohe Blätter kommt.“', muster: 'Zum Beispiel: Giraffen mit erblich längerem Hals erreichten mehr Nahrung, hatten im Durchschnitt mehr Nachkommen, und lange Hälse wurden häufiger. „Damit“ unterstellt ein Ziel. Evolution beruht aber auf zufälligen Varianten und Auslese.' },
        { frage: 'Über viele Generationen wurden Mäusen die Schwänze gekürzt. Die Jungen kamen weiterhin mit langen Schwänzen zur Welt. Welche Annahme wird dadurch widerlegt?', richtig: 'Erworbene Merkmale werden vererbt.', falsch: ['Lebewesen haben zu viele Nachkommen.', 'Nachkommen unterscheiden sich erblich.', 'Die Umwelt wählt unter Varianten aus.'], erkl: 'Das Kürzen verändert nicht die Erbinformation der Keimzellen.' },
        { art: 'zahl', frage: 'In einer Population haben 40 Tiere der Form A zusammen 120 überlebende Nachkommen, 20 Tiere der Form B zusammen 90. Wie groß ist die relative Fitness von A, wenn B den Wert 1 hat? Runde auf zwei Stellen.', wert: 0.67, einheit: '', tol: 0.0149, weg: ['A: 120 : 40 = 3 Nachkommen je Tier', 'B: 90 : 20 = 4,5', '3 : 4,5 ≈ 0,67'] },
        { art: 'offen', frage: 'Pfauenhähne tragen lange, auffällige Schleppen, die bei der Flucht hinderlich sind. Erkläre, wie ein solches Merkmal durch Selektion häufig werden kann.', muster: 'Hennen wählen häufiger Hähne mit besonders prächtigen Schleppen. Diese Hähne haben trotz höherer Gefahr im Durchschnitt mehr Nachkommen. Die Anlage für lange Schleppen wird vererbt und häufiger. Entscheidend ist der Fortpflanzungserfolg, nicht allein das Überleben.', punkte: ['Partnerwahl', 'Fortpflanzungserfolg', 'Nachteil wird aufgewogen'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Lies ab: Wie viel Prozent der Finken hatten vor der Dürre eine Schnabelhöhe von 9 mm?', wert: 35, einheit: '%', tol: 0.0286, weg: ['Der Balken vor der Dürre bei 9 mm reicht bis 35 %.'], bild: M.schnabel },
        { frage: 'Welche Schnabelhöhe war bei den Nachkommen häufiger als vor der Dürre?', richtig: '11 mm', falsch: ['7 mm', '8 mm', '9 mm'], erkl: 'Bei 11 mm stieg der Anteil von 5 auf 15 %.', bild: M.schnabel },
        { frage: 'In welchem Jahr ist der Anteil resistenter Mücken am höchsten?', richtig: 'im Jahr 8', falsch: ['im Jahr 4', 'im Jahr 6', 'im Jahr 12'], erkl: 'Dort erreicht die Kurve 90 %.', bild: M.resist },
      ],
      mittel: [
        { frage: 'In der Dürre gab es fast nur noch große, harte Samen. Welche Erklärung passt zu den Daten?', richtig: 'Finken mit hohem Schnabel überlebten häufiger.', falsch: ['Finken bekamen durch das Knacken höhere Schnäbel.', 'Finken mit flachem Schnabel wurden eine neue Art.', 'Finken bildeten höhere Schnäbel, um zu überleben.'], erkl: 'Sie konnten die harten Samen besser öffnen und hatten mehr Nachkommen.', bild: M.schnabel },
        { art: 'zahl', frage: 'Wie viel Prozent der Nachkommen haben eine Schnabelhöhe von mindestens 10 mm?', wert: 45, einheit: '%', tol: 0.0222, weg: ['30 % + 15 % = 45 %'], bild: M.schnabel },
        { frage: 'Warum steigt der Anteil während des Einsatzes so stark?', richtig: 'Resistente Tiere überleben und vermehren sich.', falsch: ['Das Mittel erzeugt in jeder Mücke Resistenz.', 'Empfindliche Mücken gewöhnen sich an das Mittel.', 'Resistente Mücken leben grundsätzlich länger.'], erkl: 'Das Insektizid tötet vor allem die empfindlichen Tiere.', bild: M.resist },
      ],
      schwer: [
        { frage: 'Welche Voraussetzung muss erfüllt sein, damit sich die Verschiebung bei den Nachkommen zeigt?', richtig: 'Die Schnabelhöhe ist zum Teil erblich.', falsch: ['Die Schnabelhöhe wird durch Übung größer.', 'Alle Finken bekommen gleich viele Junge.', 'Die Dürre löst gezielt neue Mutationen aus.'], erkl: 'Nur erbliche Unterschiede werden durch Auslese in der nächsten Generation sichtbar.', bild: M.schnabel },
        { art: 'offen', frage: 'Begründe, warum sich nicht der einzelne Vogel, sondern die Population verändert hat. Beziehe dich auf das Diagramm.', muster: 'Die Schnabelhöhe eines erwachsenen Vogels bleibt gleich. Vögel mit flacheren Schnäbeln starben häufiger oder hatten weniger Nachkommen. Deshalb änderten sich die Anteile: 10 und 11 mm wurden häufiger, 7 und 8 mm seltener. Auch vor der Dürre gab es schon Vögel mit hohen Schnäbeln.', punkte: ['Individuum ändert Merkmal nicht', 'Anteile verschieben sich', 'Varianten waren vorher vorhanden'], bild: M.schnabel },
        { frage: 'Welche Hypothese erklärt am besten, warum der Anteil nach Jahr 8 sinkt?', richtig: 'Resistenz bringt ohne das Mittel Nachteile.', falsch: ['Resistente Mücken verlernen ihre Resistenz.', 'Ohne Mittel entstehen keine Mutationen mehr.', 'Die empfindlichen Mücken sind ausgestorben.'], erkl: 'Kostet die Resistenz zum Beispiel Energie, haben empfindliche Tiere ohne Gift mehr Nachkommen.', bild: M.resist },
      ] },
  ],
};
