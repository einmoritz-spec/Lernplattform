import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { tabelle } from '../diagramm.js';
const M = {
  eiklar: tabelle({ titel: 'Gekochtes Eiklar nach einem Tag bei 37 °C', modell: true, kopf: ['Glas', 'Zusatz', 'Eiklarstück'], zeilen: [['1', 'Pepsin und Säure', 'fast weg'], ['2', 'nur Pepsin', 'kaum kleiner'], ['3', 'nur Säure', 'kaum kleiner'], ['4', 'nur Wasser', 'unverändert']] }),
};
const B = begriffe([
  ['Verdauung', 'Zerlegen der Nährstoffe in kleine, aufnehmbare Bausteine'],
  ['Enzym', 'Protein, das eine bestimmte Reaktion beschleunigt und nicht verbraucht wird'],
  ['Amylase', 'Enzym, das Stärke zerlegt'],
  ['Pepsin', 'Enzym im Magen, das Proteine zerlegt'],
  ['Lipase', 'Enzym, das Fette zerlegt'],
  ['Gallenflüssigkeit', 'verteilt Fett in feine Tröpfchen'],
  ['Darmzotten', 'Ausstülpungen der Dünndarmwand, die ihre Oberfläche vergrößern'],
  ['Resorption', 'Aufnahme der Nährstoffbausteine in Blut und Lymphe'],
  ['Assimilation', 'Aufbau körpereigener Stoffe aus aufgenommenen Stoffen'],
]);
const A = aussagen([
  'Die Verdauung der Stärke beginnt im Mund.',
  'Im Dünndarm gelangen die meisten Nährstoffe ins Blut.',
  'Enzyme werden bei der Reaktion nicht verbraucht.',
  'Der Dickdarm entzieht dem Speisebrei Wasser.',
  'Darmzotten vergrößern die Oberfläche.',
], [
  ['Die Nahrung wird vor allem im Magen ins Blut aufgenommen.', 'Die Aufnahme findet fast ganz im Dünndarm statt.'],
  ['Die Nahrung fällt durch ihr Gewicht in den Magen.', 'Muskeln der Speiseröhre schieben sie weiter. Das klappt sogar im Handstand.'],
  ['Galle ist ein Enzym, das Fett zerlegt.', 'Gallenflüssigkeit verteilt das Fett nur in Tröpfchen. Zerlegt wird es von Lipasen.'],
  ['Ein Enzym kann alle Nährstoffe zerlegen.', 'Jedes Enzym passt nur zu einem bestimmten Stoff.'],
]);
export default {
  einstieg: 'Der Weg eines Bissens ist etwa sieben Meter lang und dauert ein bis drei Tage.',
  abschnitte: [
    { titel: 'Der Weg der Nahrung', teile: [
      bild('verdauung', 'Verdauungsorgane'),
      '**Verdauung** heißt: Große Nährstoffteilchen werden in kleine zerlegt, die durch die Darmwand ins Blut passen.',
      { art: 'tabelle', kopf: ['Organ', 'Was passiert'], zeilen: [['Mund', 'Zähne zerkleinern, Speichel beginnt Stärke zu zerlegen'], ['Speiseröhre', 'Muskeln schieben den Bissen in den Magen'], ['Magen', 'Salzsäure tötet Keime, Pepsin beginnt Proteine zu zerlegen'], ['Zwölffingerdarm', 'Gallenflüssigkeit und Bauchspeichel kommen dazu'], ['Dünndarm', 'Verdauung wird beendet, Nährstoffe gelangen ins Blut'], ['Dickdarm', 'Wasser wird entzogen, Bakterien zersetzen Reste'], ['Enddarm', 'speichert den Kot']] },
    ] },
    { titel: 'Enzyme zerlegen', teile: [
      '**Enzyme** sind Proteine, die chemische Reaktionen im Körper beschleunigen, ohne selbst verbraucht zu werden. Jedes Enzym passt nur zu einem bestimmten Stoff, wie ein Schlüssel ins Schloss.',
      { art: 'tabelle', kopf: ['Nährstoff', 'Enzym', 'Endprodukt'], zeilen: [['Stärke', 'Amylase, danach Maltase', 'Traubenzucker (Glucose)'], ['Proteine', 'Pepsin, Trypsin und andere', 'Aminosäuren'], ['Fette', 'Lipase', 'Glycerin und Fettsäuren']] },
      '**Gallenflüssigkeit** aus der Leber ist kein Enzym. Sie verteilt Fett in winzige Tröpfchen, so kommt die Lipase besser heran.',
    ] },
    { titel: 'Aufnahme im Dünndarm', teile: [
      bild('zotten', 'Darmzotten'),
      'Die Innenwand ist gefaltet und mit Millionen **Darmzotten** besetzt. So entsteht eine Oberfläche von etwa 30 Quadratmetern. Glucose und Aminosäuren gelangen ins Blut, Fettbausteine überwiegend in die Lymphe. Der Körper baut daraus eigene Stoffe auf, das heißt **heterotrophe Assimilation**.',
      { art: 'merke', text: 'Enzyme zerlegen Nährstoffe in Bausteine. Die Bausteine gelangen im Dünndarm ins Blut oder in die Lymphe.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Die Nahrung wird vor allem im Magen ins Blut aufgenommen.', richtig: 'Die Aufnahme findet fast ganz im Dünndarm statt.' },
      { art: 'irrtum', falsch: 'Die Nahrung fällt durch ihr Gewicht in den Magen.', richtig: 'Muskeln der Speiseröhre schieben sie weiter. Das klappt sogar im Handstand.' },
    ] },
  ],
  versuche: [
    { titel: 'Was macht Speichel mit Stärke?', material: ['Stärkelösung (dünn)', 'Lugolsche Lösung', 'eigener Speichel', '2 Reagenzgläser', 'Wasserbad 37 °C', 'Pipetten', 'Stoppuhr'], schritte: ['Fülle in beide Gläser gleich viel Stärkelösung und je einen Tropfen Lugolsche Lösung.', 'Gib in Glas 1 etwas Speichel, in Glas 2 gleich viel Wasser.', 'Stelle beide in das Wasserbad und beobachte zehn Minuten.'], beobachtung: 'Beide Lösungen sind zuerst blau. In Glas 1 verschwindet die Farbe nach einigen Minuten, in Glas 2 bleibt sie.', auswertung: ['Das Enzym Amylase im Speichel hat die Stärke zerlegt. Ohne Stärke gibt es keine Blaufärbung. Glas 2 ist die Kontrolle.'], sicherheit: 'Nur mit eigenem Speichel arbeiten, Gläser danach selbst reinigen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Enzyme zerlegen Nährstoffe in Bausteine. Die Bausteine gelangen im Dünndarm ins Blut oder in die Lymphe.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('verdauung', 6),
        besch('zotten', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('verdauung', 6),
        besch('zotten'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('verdauung', 9, 3),
        besch('zotten', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne den Weg der Nahrung.', folge: ['Mund', 'Speiseröhre', 'Magen', 'Dünndarm', 'Dickdarm', 'Enddarm'] },
        { art: 'zuordnen', frage: 'In welche Bausteine wird der Nährstoff zerlegt?', paare: [['Stärke', 'Glucose'], ['Protein', 'Aminosäuren'], ['Fett', 'Glycerin und Fettsäuren']] },
        { frage: 'Wo gelangen die meisten Nährstoffe ins Blut?', richtig: 'im Dünndarm', falsch: ['im Magen', 'im Dickdarm', 'in der Speiseröhre'] },
        { frage: 'Welches Verdauungsorgan bildet Salzsäure?', richtig: 'der Magen', falsch: ['die Leber', 'der Dünndarm', 'der Dickdarm'], erkl: 'Die Salzsäure im Magen tötet Keime.' },
        { frage: 'Welche Säfte oder Enzyme wirken im Zwölffingerdarm auf den Speisebrei?', richtig: ['Gallenflüssigkeit', 'Bauchspeichel'], falsch: ['Salzsäure aus der Bauchspeicheldrüse', 'Pepsin aus der Gallenblase', 'Amylase aus dem Dickdarm'], erkl: 'Leber und Bauchspeicheldrüse geben ihre Säfte in den Zwölffingerdarm ab.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Enzyme sind {Proteine}. Sie beschleunigen Reaktionen, ohne dabei {verbraucht} zu werden. Amylase zerlegt {Stärke}.', dazu: ['Fette', 'vermehrt'] },
        { frage: 'In welchem Glas wurde das Eiklar fast vollständig zerlegt?', richtig: 'in Glas 1', falsch: ['in Glas 2', 'in Glas 3', 'in Glas 4'], erkl: 'Nur dort steht, dass das Stück fast weg ist.', bild: M.eiklar },
        A.eine,
      ],
      mittel: [
        { frage: 'Kaust du ein Stück Brot lange, schmeckt es süß. Warum?', richtig: 'Amylase zerlegt Stärke in Zucker.', falsch: ['Brot wird durch Kauen warm.', 'Die Zunge bildet Zucker.', 'Pepsin zerlegt das Protein.'] },
        { frage: 'Einem Menschen wurde die Gallenblase entfernt. Was gilt?', richtig: ['Fettreiche Mahlzeiten sind schwerer verdaulich.', 'Die Leber bildet weiter Gallenflüssigkeit.'], falsch: ['Stärke kann nicht mehr verdaut werden.', 'Er kann keine Proteine mehr essen.'] },
        { frage: 'Ein Mensch hat eine Entzündung der Bauchspeicheldrüse, und sie gibt kaum Saft ab. Welche Folge ist zu erwarten?', richtig: 'Nährstoffe werden unvollständig zerlegt.', falsch: ['Im Magen entsteht keine Salzsäure mehr.', 'Der Dickdarm entzieht kein Wasser mehr.', 'Die Zähne können Nahrung nicht zerkleinern.'], erkl: 'Bauchspeichel enthält Enzyme für Stärke, Proteine und Fette.' },
        { art: 'reihenfolge', frage: 'Ordne, was mit einem Stück Käse aus Fett und Protein geschieht.', folge: ['Zähne zerkleinern den Käse', 'Pepsin beginnt im Magen die Proteine zu zerlegen', 'Gallenflüssigkeit verteilt das Fett in Tröpfchen', 'Enzyme im Dünndarm vollenden die Zerlegung', 'Bausteine gelangen durch die Darmwand'] },
        { frage: 'Wodurch kann der Dünndarm viele Bausteine aufnehmen?', richtig: ['durch Falten der Innenwand', 'durch Millionen Darmzotten', 'durch seine große Länge'], falsch: ['durch eine besonders dicke, glatte Wand', 'durch Salzsäure wie im Magen'], erkl: 'Falten, Zotten und Länge vergrößern die Fläche für die Aufnahme.' },
        { frage: 'Welches Organ wird im Glas 1 nachgeahmt?', richtig: 'der Magen', falsch: ['der Mund', 'der Dickdarm', 'die Leber'], erkl: 'Pepsin und Salzsäure wirken zusammen im Magen.', bild: M.eiklar },
        A.mehrere,
      ],
      schwer: [
        { frage: 'Bei Zöliakie sind die Darmzotten zurückgebildet. Welche Folge ist zu erwarten?', richtig: 'Mangel an Nährstoffen, weil die Oberfläche kleiner ist', falsch: ['mehr Energie, weil weniger verdaut werden muss', 'Der Magen bildet keine Säure mehr.', 'Das Kauen fällt schwer.'] },
        { art: 'offen', frage: 'Traubenzucker wirkt bei Unterzucker schnell, Vollkornbrot nicht. Erkläre.', muster: 'Traubenzucker ist schon ein kleiner Baustein und gelangt sofort durch die Darmwand ins Blut. Die Stärke im Brot muss erst von Enzymen zerlegt werden. Ballaststoffe verlangsamen das zusätzlich.' },
        { art: 'offen', frage: 'Speichel wird vor dem Versuch gekocht. Die Stärkelösung bleibt blau. Was schließt du daraus?', muster: 'Durch das Kochen wurde die Amylase zerstört, denn Enzyme sind Proteine und verlieren bei Hitze ihre Form. Sie passt nicht mehr zur Stärke, die Stärke bleibt erhalten. Der Versuch zeigt, dass wirklich das Enzym und nicht das Wasser im Speichel wirkt.' },
        { frage: 'Jemand hat Durchfall, weil der Speisebrei sehr schnell durch den Dickdarm läuft. Warum droht Austrocknung?', richtig: 'Es wird zu wenig Wasser zurückgewonnen.', falsch: ['Es wird zu viel Wasser ins Blut aufgenommen.', 'Die Enzyme verbrauchen nun das ganze Wasser.', 'Der Magen nimmt kein Wasser mehr in sich auf.'], erkl: 'Im Dickdarm wird dem Brei Wasser entzogen, dafür braucht es Zeit.' },
        { frage: 'Fett wird mit Lipase gemischt, in einem Glas zusätzlich mit Gallenflüssigkeit. Warum läuft die Zerlegung dort schneller?', richtig: 'Die Lipase erreicht mehr Fettoberfläche.', falsch: ['Die Galle zerlegt das Fett als zweites Enzym.', 'Die Galle macht aus dem Fett zuerst Stärke.', 'Die Galle verbraucht die Lipase viel langsamer.'], erkl: 'Viele kleine Tröpfchen haben zusammen eine viel größere Oberfläche als ein großer Tropfen.' },
        { art: 'offen', frage: 'Der Magen verdaut Proteine, besteht aber selbst aus Proteinen. Eine Schleimschicht kleidet ihn aus. Erkläre ihre Bedeutung.', muster: 'Salzsäure und Pepsin würden auch die Zellen der Magenwand angreifen. Der Schleim trennt sie vom Mageninhalt und schützt so die Wand. Ist die Schicht geschädigt, kann eine Entzündung oder ein Geschwür entstehen.', punkte: ['Pepsin und Säure würden die Wand angreifen', 'Schleim als Schutzschicht', 'Schaden bei fehlendem Schutz'] },
        { frage: 'Welche Schlussfolgerungen lassen sich aus den vier Gläsern ziehen?', richtig: ['Pepsin wirkt erst zusammen mit Säure richtig.', 'Säure allein zerlegt das Eiklar kaum.', 'Glas 4 dient als Kontrolle.'], falsch: ['Pepsin wird durch Säure zerstört.', 'Wasser allein verdaut das Eiklar nach und nach.'], erkl: 'Erst der Vergleich aller Gläser zeigt, dass beide Stoffe gemeinsam nötig sind.', bild: M.eiklar },
        A.berichtige,
      ] },
  ],
};
