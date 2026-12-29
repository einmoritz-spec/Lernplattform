import { aussagen, begriffe, bild } from '../helfer.js';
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
    { titel: 'Selektion auf der Wiese', frage: 'Wie verändert Auslese eine Population?', material: ['je 40 Zahnstocher in Grün', 'Rot und Gelb', 'Wiese (5 m x 5 m)', 'Stoppuhr', 'Tabelle'], schritte: ['Verteile je 20 Zahnstocher jeder Farbe auf der Wiese.', 'Vier „Vögel“ sammeln 30 Sekunden lang einzeln Zahnstocher.', 'Zählt, wie viele jeder Farbe übrig sind.', 'Jeder übrige Zahnstocher bekommt einen Nachkommen gleicher Farbe.', 'Spielt vier Generationen und zeichnet die Anteile.'], beobachtung: 'Grüne bleiben öfter liegen, ihr Anteil steigt von Generation zu Generation.', auswertung: ['Getarnte Tiere werden seltener gefressen und haben mehr Nachkommen. Auf rotem Untergrund würden sich rote durchsetzen. Das Modell enthält keine Mutation und keine Paarung.'], sicherheit: 'Am Ende alle Zahnstocher einsammeln.' },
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
        { art: 'reihenfolge', frage: 'Ordne Darwins Gedankengang.', folge: ['mehr Nachkommen, als überleben können', 'erbliche Unterschiede zwischen ihnen', 'Konkurrenz um begrenzte Mittel', 'besser Angepasste haben mehr Nachkommen', 'ihre Merkmale werden häufiger'] },
        { art: 'sortieren', frage: 'Darwin oder Lamarck?', gruppen: { Darwin: ['Auslese aus vorhandenen Varianten', 'mehr Nachkommen durch bessere Tarnung'], Lamarck: ['Gebrauch verlängert den Hals', 'Erworbenes wird vererbt'] } },
        { frage: 'Was bedeutet biologische Fitness?', richtig: 'Fortpflanzungserfolg', falsch: ['Muskelkraft', 'Gesundheit', 'Schnelligkeit'] },
        A.eine,
      ],
      mittel: [
        { art: 'sortieren', frage: 'Proximat oder ultimat?', gruppen: { proximat: ['Der Vogel singt, weil Hormone im Frühjahr steigen.', 'Der Falter ist dunkel, weil er viel Farbstoff bildet.'], ultimat: ['Singende Männchen fanden öfter ein Weibchen.', 'Dunkle Falter wurden seltener gefressen.'] } },
        { frage: 'Ein Antibiotikum tötet 99,9 % der Bakterien. Der Rest vermehrt sich trotz des Mittels. Was ist geschehen?', richtig: 'Es gab schon vorher einzelne resistente Bakterien.', falsch: ['Die Bakterien haben sich an das Mittel gewöhnt.', 'Das Antibiotikum hat die Resistenz gezielt erzeugt.', 'Die Bakterien wollten überleben.'] },
        { frage: 'Welche Sätze erklären Evolution richtig?', richtig: ['Kakteen mit Dornen wurden seltener gefressen.', 'Eisbären mit dichterem Fell hatten mehr Nachkommen.'], falsch: ['Kakteen bildeten Dornen, um sich zu schützen.', 'Fische bekamen Beine, weil sie an Land wollten.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Höhlenfische sind oft blind. Erkläre das nach Lamarck und nach Darwin.', muster: 'Lamarck: Die Augen wurden nicht gebraucht, verkümmerten und das wurde vererbt. Darwin: Unter den Fischen gab es Varianten mit schlechteren Augen. Im Dunkeln hatten sie keinen Nachteil. Weil Augen viel Energie brauchen, hatten sie sogar einen Vorteil und mehr Nachkommen.' },
        { art: 'offen', frage: 'Verbessere den Satz und begründe: „Die Giraffe bekam einen langen Hals, damit sie an hohe Blätter kommt.“', muster: 'Zum Beispiel: Giraffen mit erblich längerem Hals erreichten mehr Nahrung, hatten im Durchschnitt mehr Nachkommen, und lange Hälse wurden häufiger. „Damit“ unterstellt ein Ziel. Evolution beruht aber auf zufälligen Varianten und Auslese.' },
        A.berichtige,
      ] },
  ],
};
