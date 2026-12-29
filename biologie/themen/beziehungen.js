import { aussagen, begriffe, bild } from '../helfer.js';
import { balken, linien } from '../diagramm.js';
const M = {
  tiere: linien({ titel: 'Zwei Arten von Einzellern im Versuchsglas', modell: true, x: 'Zeit in Tagen', y: 'Zellen je ml', reihen: [['A mit B', [[0, 5], [2, 25], [4, 80], [6, 140], [8, 180], [10, 195], [12, 200]]], ['B mit A', [[0, 5], [2, 18], [4, 40], [6, 45], [8, 30], [10, 15], [12, 5]]], ['B allein', [[0, 5], [2, 20], [4, 55], [6, 95], [8, 115], [10, 120], [12, 120]]]] }),
  pilz: balken({ titel: 'Kiefernsämlinge mit und ohne Pilzpartner', modell: true, y: 'Trockenmasse nach einem Jahr in g', namen: ['armer Boden', 'gut gedüngter Boden'], reihen: [['ohne Pilz', [2, 6]], ['mit Pilz', [4.5, 5.8]]] }),
};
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
        { frage: 'Was ist eine Flechte?', richtig: 'eine Gemeinschaft aus Pilz und Alge', falsch: ['eine Gemeinschaft aus Moos und Pilz', 'ein Moos, das auf Steinen wächst', 'eine Alge, die auf Bäumen wächst'], erkl: 'In der Flechte leben Pilz und Alge zusammen und nützen einander.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei einem Parasiten nennt man das geschädigte Lebewesen den {Wirt}. Ein Zusammenleben mit beiderseitigem Nutzen heißt {Symbiose}.', dazu: ['Räuber', 'Konkurrenz'] },
        { art: 'sortieren', frage: 'Konkurrenz innerhalb einer Art oder zwischen Arten?', gruppen: { 'innerhalb einer Art': ['zwei Hirsche um ein Weibchen', 'Buchen um Licht'], 'zwischen Arten': ['Meise und Star um eine Höhle', 'Fuchs und Uhu um Mäuse'] } },
        A.eine,
      ],
      mittel: [
        { frage: 'In einem Garten wird ein Gift gegen Blattläuse gespritzt. Nach einigen Wochen gibt es mehr Blattläuse als zuvor. Warum?', richtig: 'Auch die Marienkäfer starben, und Blattläuse vermehren sich schneller.', falsch: ['Das Gift war Nahrung für Blattläuse.', 'Blattläuse können nicht sterben.', 'Die Pflanzen wuchsen schlechter.'] },
        { art: 'reihenfolge', frage: 'Ordne einen Kreislauf von Räuber und Beute.', folge: ['viele Mäuse', 'viele Junge beim Bussard', 'Mäuse werden stark bejagt', 'Mäuse werden selten', 'Bussarde finden wenig Nahrung', 'weniger Bussarde'] },
        { art: 'zuordnen', frage: 'Wie vermeiden die Arten Konkurrenz?', paare: [['Waldkauz und Mäusebussard', 'verschiedene Jagdzeiten'], ['Specht und Kleiber', 'verschiedene Stellen am Baum'], ['Reh und Eichhörnchen', 'verschiedene Nahrung']] },
        { frage: 'Ein Vogel pickt Zecken von einem Reh. Das Reh wird sie los, der Vogel wird satt. Welche Beziehung besteht zwischen Vogel und Reh?', richtig: 'eine Beziehung mit Nutzen für beide', falsch: ['eine Beziehung zwischen Räuber und Beute', 'eine Beziehung zwischen Parasit und Wirt', 'eine Beziehung mit Nachteil für beide'], erkl: 'Beide haben einen Vorteil. Räuber und Beute sind hier Vogel und Zecke.' },
        { art: 'zuordnen', frage: 'Welche Beziehung zeigt das Beispiel?', paare: [['Hummel holt Nektar und bestäubt', 'Symbiose'], ['Floh saugt Blut bei einem Igel', 'Parasitismus'], ['Habicht schlägt eine Taube', 'Räuber und Beute'], ['Gräser wollen dasselbe Wasser', 'Konkurrenz']] },
        { frage: 'Was haben Waldameisen als Tierstaat?', richtig: ['eine Arbeitsteilung im Nest', 'eine Königin, die Eier legt'], falsch: ['Mitglieder aus vielen Arten', 'nur Tiere, die alle Eier legen'], erkl: 'Ein Staat besteht aus Tieren einer Art mit festen Aufgaben.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'In einem Gebiet ohne Luchs und Wolf wachsen kaum junge Bäume nach. Erkläre und nenne zwei Lösungen.', muster: 'Ohne Räuber gibt es viele Rehe und Hirsche. Sie fressen Knospen junger Bäume, der Wald verjüngt sich nicht. Möglich sind stärkere Bejagung, Zäune um junge Bäume oder die Rückkehr der Räuber.' },
        { art: 'offen', frage: 'Eine Alge und ein Pilz bilden eine Flechte auf nacktem Fels. Warum kann keiner von beiden dort allein leben?', muster: 'Der Pilz kann keine Fotosynthese betreiben und fände auf dem Fels keine Nahrung. Die Alge würde austrocknen und nicht haften. Zusammen liefert die Alge Zucker, der Pilz speichert Wasser, schützt vor Sonne und hält sich fest.' },
        { frage: 'Jemand behauptet, eine Pflanze auf einem Baum sei immer ein Parasit. Welcher Befund spricht bei einem Moos am Stamm dagegen?', richtig: 'Es entzieht dem Baum weder Wasser noch Nährstoffe.', falsch: ['Es betreibt Fotosynthese wie auch eine Mistel.', 'Es wächst vor allem auf der feuchten Stammseite.', 'Es kommt auf vielen verschiedenen Baumarten vor.'], erkl: 'Parasit ist nur, wer dem anderen schadet. Fotosynthese allein reicht nicht, denn auch Halbparasiten betreiben sie.' },
        { frage: 'Ein Gärtner setzt Marienkäfer in ein Gewächshaus voller Blattläuse. Was ist zu erwarten, wenn kaum noch Blattläuse da sind?', richtig: ['Die Käfer finden zu wenig Nahrung.', 'Die Zahl der Käfer im Haus geht zurück.'], falsch: ['Die Blattläuse können nie wiederkommen.', 'Die Käfer fressen nun die Blätter auf.'], erkl: 'Räuber hängen von ihrer Beute ab. Einzelne überlebende oder neu eingeschleppte Blattläuse können sich wieder vermehren.' },
        { frage: 'Zecken können beim Saugen Krankheitserreger übertragen. Welche Aussagen treffen zu?', richtig: ['Die Zecke ist ein Parasit des Menschen.', 'Absuchen nach dem Waldgang senkt das Risiko.'], falsch: ['Die Zecke hat einen Vorteil, wenn der Mensch stirbt.', 'Jeder Zeckenstich führt sicher zu einer Krankheit.'], erkl: 'Ein Parasit braucht seinen Wirt als Nahrung. Nur ein Teil der Zecken trägt Erreger, und frühes Entfernen hilft zusätzlich.' },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viele Zellen je ml hat Art B allein nach 10 Tagen?', wert: 120, einheit: 'Zellen je ml', tol: 0.0417, weg: ['Wert der Kurve „B allein“ bei Tag 10 ablesen'], bild: M.tiere },
        { frage: 'Was geschieht mit Art B nach Tag 6, wenn Art A mit im Glas ist?', richtig: 'Ihre Zahl geht fast auf null zurück.', falsch: ['Ihre Zahl wächst immer weiter an.', 'Ihre Zahl bleibt ab dann ganz gleich.', 'Ihre Zahl übertrifft die von Art A.'], erkl: 'Die Kurve fällt von 45 auf 5 Zellen je ml.', bild: M.tiere },
        { frage: 'In welchem Fall sind die Sämlinge am leichtesten?', richtig: 'ohne Pilz in armem Boden', falsch: ['mit Pilz in armem Boden', 'ohne Pilz in gedüngtem Boden', 'mit Pilz in gedüngtem Boden'], erkl: 'Mit 2 g ist dieser Balken der kürzeste.', bild: M.pilz },
      ],
      mittel: [
        { frage: 'Welche Beziehung zwischen Art A und Art B passt am besten zum Ergebnis?', richtig: 'Konkurrenz um dieselbe begrenzte Nahrung', falsch: ['Symbiose mit einem Nutzen für beide Arten', 'Räuber und Beute mit versetzten Schwankungen', 'Tierstaat mit Arbeitsteilung beider Arten'], erkl: 'B wächst allein gut, wird aber neben A verdrängt. Ein versetztes Auf und Ab beider Bestände fehlt.', bild: M.tiere },
        { art: 'zahl', frage: 'Um wie viele Gramm erhöht der Pilz die Masse im armen Boden?', wert: 2.5, einheit: 'g', tol: 0.04, weg: ['4,5 g minus 2 g = 2,5 g'], bild: M.pilz },
        { frage: 'Ein Förster will Kiefern auf nährstoffarmem Sand pflanzen. Was ist nach dem Versuch ratsam?', richtig: 'Sämlinge mit passendem Pilzpartner setzen', falsch: ['Sämlinge frei von allen Pilzen aufziehen', 'den Boden vorher von allen Pilzen befreien', 'nur Sämlinge ohne jede Wurzel verwenden'], erkl: 'Im armen Boden wuchsen die Kiefern mit Pilz mehr als doppelt so gut.', bild: M.pilz },
      ],
      schwer: [
        { frage: 'Warum bringt der Pilz im gedüngten Boden keinen Vorteil?', richtig: 'Die Wurzel findet genug Mineralstoffe, der Pilz kostet aber Zucker.', falsch: ['Die Wurzel findet keine Mineralstoffe, der Pilz kann nichts holen.', 'Die Kiefer betreibt mit Dünger keine Fotosynthese mehr für den Pilz.', 'Die Kiefer wird mit Dünger vom Pilz gefressen statt nur besiedelt.'], erkl: 'Der Nutzen einer Symbiose hängt von den Bedingungen ab. Der Pilz erhält Zucker, liefert hier aber wenig Zusätzliches.', bild: M.pilz },
        { frage: 'Welche Kontrollen und Schlüsse sind für diesen Versuch sinnvoll?', richtig: ['Auch Art A sollte allein gezogen werden.', 'Alle Gläser brauchen gleich viel Futter.'], falsch: ['Art B kann auch allein nicht wachsen.', 'Art A frisst nachweislich die Zellen von B.'], erkl: 'Ohne „A allein“ bleibt offen, ob B auch A bremst. Die Kurven zeigen die Verdrängung, aber nicht, wie sie zustande kommt.', bild: M.tiere },
        { art: 'offen', frage: 'Stelle eine Hypothese auf, wie Art B neben Art A überleben könnte, und plane einen Versuch dazu.', muster: 'Hypothese: Wenn das Glas verschiedene Nischen bietet, etwa Futter oben im freien Wasser und am Boden, und B eine davon besser nutzt als A, dann überleben beide. Man zieht beide Arten zusammen in Gläsern mit einer und mit zwei Futterzonen, bei sonst gleichen Bedingungen. Dann zählt man regelmäßig die Zellen. Bleibt B nur mit zwei Zonen erhalten, stützt das die Hypothese.', punkte: ['Ausweichen als Idee', 'nur eine Bedingung ändern', 'Kontrolle', 'erwartetes Ergebnis'], bild: M.tiere },
      ] },
  ],
};
