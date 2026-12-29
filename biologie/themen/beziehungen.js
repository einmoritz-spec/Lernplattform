import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Symbiose', 'Zusammenleben zweier Arten zum beiderseitigen Nutzen'],
  ['Parasitismus', 'Eine Art lebt auf Kosten einer anderen und schadet ihr'],
  ['Konkurrenz', 'Wettbewerb um begrenzte Dinge wie Licht, Nahrung oder Raum'],
  ['Mykorrhiza', 'Symbiose aus Pilz und Pflanzenwurzel'],
  ['Flechte', 'Lebensgemeinschaft aus Pilz und Alge'],
  ['Wirt', 'Lebewesen, auf oder in dem ein Parasit lebt'],
  ['Tierstaat', 'Gemeinschaft einer Art mit fester Arbeitsteilung'],
]);
const A = aussagen([
  'Bei einer Symbiose haben beide Partner einen Nutzen.',
  'Eine Zecke ist ein Parasit.',
  'Räuberbestände folgen den Beutebeständen zeitversetzt.',
  'Auch Bäume konkurrieren miteinander.',
  'Eine Flechte besteht aus Pilz und Alge.',
], [
  ['Symbiose bedeutet, dass sich zwei Arten mögen.', 'Beide haben einen messbaren Vorteil. Mit Zuneigung hat das nichts zu tun.'],
  ['Räuber rotten ihre Beute normalerweise aus.', 'Wird Beute selten, finden Räuber weniger Nahrung und werden selbst weniger. Die Beute erholt sich.'],
  ['Parasiten töten ihren Wirt möglichst schnell.', 'Die meisten schwächen ihn nur, denn sie brauchen ihn zum Leben.'],
  ['Konkurrenz gibt es nur zwischen verschiedenen Arten.', 'Artgenossen konkurrieren besonders stark, denn sie brauchen dasselbe.'],
]);
export default {
  einstieg: 'Ein Fliegenpilz und eine Birke tauschen unter der Erde Zucker gegen Mineralstoffe.',
  abschnitte: [
    { titel: 'Vier Arten von Beziehungen', teile: [
      { art: 'tabelle', kopf: ['Beziehung', 'Art A', 'Art B', 'Beispiel'], zeilen: [['**Symbiose**', 'Nutzen', 'Nutzen', 'Pilz und Baum (Mykorrhiza), Alge und Pilz als Flechte'], ['**Parasitismus**', 'Nutzen', 'Schaden', 'Zecke und Reh, Mistel und Pappel'], ['**Räuber und Beute**', 'Nutzen', 'Tod', 'Luchs und Reh, Marienkäfer und Blattlaus'], ['**Konkurrenz**', 'Nachteil', 'Nachteil', 'Bäume um Licht, Kohlmeise und Star um Höhlen']] },
      bild('wurzelknoellchen', 'In den Knöllchen der Wurzeln leben Bakterien, die Stickstoff aus der Luft nutzbar machen. Auch das ist eine Symbiose.'),
      'Konkurrenz gibt es **innerhalb** einer Art (intraspezifisch) und **zwischen** Arten (interspezifisch). Haben zwei Arten genau dieselben Ansprüche, verdrängt eine die andere. Viele weichen sich aus: Der Waldkauz jagt nachts, der Mäusebussard am Tag.',
    ] },
    { titel: 'Räuber und Beute', teile: [
      { art: 'modul', id: 'raeuber-beute', titel: 'Räuber und Beute', text: 'Verändere Vermehrung und Jagderfolg und beobachte beide Bestände.' },
      'Gibt es viel Beute, vermehren sich die Räuber. Dann sinkt die Zahl der Beutetiere, und kurz darauf auch die der Räuber. Die Bestände schwanken zeitversetzt. In der Natur wirken dazu Nahrung, Krankheiten und Wetter.',
      { art: 'merke', text: 'Beute und Räuber schwanken versetzt: Zuerst ändert sich die Beute, dann folgt der Räuber.' },
      '**Schädlingsbekämpfung:** Ein Gift trifft oft auch die Räuber. Weil sich Blattläuse schneller vermehren als Marienkäfer, können danach sogar mehr Blattläuse da sein als vorher.',
    ] },
    { titel: 'Leben im Staat', teile: [
      bild('f-waldameise', 'Waldameisen verteidigen ihr Nest gemeinsam.'),
      'In **Tierstaaten** wie bei Ameisen und Honigbienen teilen sich Tiere einer Art die Arbeit. Eine Königin legt Eier, Arbeiterinnen versorgen Brut und Nest. Ein Volk der Roten Waldameise vertilgt im Sommer sehr viele Insekten und verbreitet Samen.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Symbiose bedeutet, dass sich zwei Arten mögen.', richtig: 'Beide haben einen messbaren Vorteil. Mit Zuneigung hat das nichts zu tun.' },
      { art: 'irrtum', falsch: 'Räuber rotten ihre Beute normalerweise aus.', richtig: 'Wird Beute selten, finden Räuber weniger Nahrung und werden selbst weniger. Die Beute erholt sich.' },
    ] },
  ],
  versuche: [
    { titel: 'Bohnenspiel: Räuber und Beute', frage: 'Wie beeinflussen sich zwei Bestände?', material: ['100 kleine Papierstücke (Beute)', '1 Karton 8 cm x 8 cm (Räuber)', 'Tisch', 'Tabelle'], schritte: ['Verteile 10 Papierstücke auf einer Fläche von 50 cm x 50 cm.', 'Wirf den Karton einmal. Alle berührten Beutetiere sind gefressen.', 'Fängt ein Räuber mindestens drei, überlebt er und bekommt je drei Beutetiere ein Junges. Sonst stirbt er.', 'Die übrige Beute verdoppelt sich.', 'Spielt 15 Runden, mindestens ein Räuber wandert immer wieder ein. Zeichnet beide Kurven.'], beobachtung: 'Zuerst wächst die Beute, dann die Zahl der Räuber. Danach brechen beide nacheinander ein.', auswertung: ['Der Räuber hängt von der Beute ab und umgekehrt. Das Modell lässt Verstecke, Krankheiten und andere Nahrung weg.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Beute und Räuber schwanken versetzt: Zuerst ändert sich die Beute, dann folgt der Räuber.'] }] },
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
        { art: 'sortieren', frage: 'Welche Beziehung ist es?', gruppen: { Symbiose: ['Mykorrhiza', 'Flechte'], Parasitismus: ['Zecke am Hund', 'Bandwurm im Darm'], 'Räuber und Beute': ['Fuchs und Maus', 'Spinne und Fliege'] } },
        { frage: 'Was tauscht der Pilz gegen Zucker mit dem Baum?', richtig: 'Wasser und Mineralstoffe', falsch: ['Sauerstoff', 'Samen', 'Stärke'] },
        { frage: 'Mistelpflanzen zapfen das Xylem von Bäumen an, betreiben aber selbst Fotosynthese. Was sind sie?', richtig: 'Halbparasiten', falsch: ['Symbionten', 'Räuber', 'Zersetzer'] },
        A.eine,
      ],
      mittel: [
        { frage: 'In einem Garten wird ein Gift gegen Blattläuse gespritzt. Nach einigen Wochen gibt es mehr Blattläuse als zuvor. Warum?', richtig: 'Auch die Marienkäfer starben, und Blattläuse vermehren sich schneller.', falsch: ['Das Gift war Nahrung für Blattläuse.', 'Blattläuse können nicht sterben.', 'Die Pflanzen wuchsen schlechter.'] },
        { art: 'reihenfolge', frage: 'Ordne einen Kreislauf von Räuber und Beute.', folge: ['viele Mäuse', 'viele Junge beim Bussard', 'Mäuse werden stark bejagt', 'Mäuse werden selten', 'Bussarde finden wenig Nahrung', 'weniger Bussarde'] },
        { art: 'zuordnen', frage: 'Wie vermeiden die Arten Konkurrenz?', paare: [['Waldkauz und Mäusebussard', 'verschiedene Jagdzeiten'], ['Specht und Kleiber', 'verschiedene Stellen am Baum'], ['Reh und Eichhörnchen', 'verschiedene Nahrung']] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'In einem Gebiet ohne Luchs und Wolf wachsen kaum junge Bäume nach. Erkläre und nenne zwei Lösungen.', muster: 'Ohne Räuber gibt es viele Rehe und Hirsche. Sie fressen Knospen junger Bäume, der Wald verjüngt sich nicht. Möglich sind stärkere Bejagung, Zäune um junge Bäume oder die Rückkehr der Räuber.' },
        { art: 'offen', frage: 'Eine Alge und ein Pilz bilden eine Flechte auf nacktem Fels. Warum kann keiner von beiden dort allein leben?', muster: 'Der Pilz kann keine Fotosynthese betreiben und fände auf dem Fels keine Nahrung. Die Alge würde austrocknen und nicht haften. Zusammen liefert die Alge Zucker, der Pilz speichert Wasser, schützt vor Sonne und hält sich fest.' },
        A.berichtige,
      ] },
  ],
};
