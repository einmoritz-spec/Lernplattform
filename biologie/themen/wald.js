import { aussagen, begriffe, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  licht: linien({ titel: 'Licht am Waldboden im Jahreslauf', modell: true, x: 'Monat (1 = Januar)', y: 'Licht am Boden in % vom Freiland', reihen: [['Buchenwald', [[1, 50], [3, 48], [4, 40], [5, 12], [6, 5], [8, 4], [10, 15], [12, 50]]], ['Fichtenforst', [[1, 6], [3, 6], [4, 6], [5, 6], [6, 5], [8, 5], [10, 6], [12, 6]]]] }),
  blatt: linien({ titel: 'Fotosynthese bei zwei Blättern einer Buche', modell: true, x: 'Licht in % der vollen Sonne', y: 'CO₂-Aufnahme in µmol je m² und s', reihen: [['Sonnenblatt', [[0, -1.5], [5, 0], [10, 2], [25, 5.5], [50, 8.5], [100, 10]]], ['Schattenblatt', [[0, -0.5], [5, 1.5], [10, 2.5], [25, 4], [50, 4.5], [100, 4.5]]]] }),
};
const B = begriffe([
  ['Ökosystem', 'Einheit aus Lebensraum und Lebensgemeinschaft'],
  ['Biotop', 'Lebensraum mit seinen unbelebten Eigenschaften'],
  ['Biozönose', 'Gemeinschaft aller Lebewesen in einem Lebensraum'],
  ['abiotischer Faktor', 'Einfluss der unbelebten Umwelt'],
  ['biotischer Faktor', 'Einfluss anderer Lebewesen'],
  ['Toleranzbereich', 'Bereich eines Umweltfaktors, in dem eine Art leben kann'],
  ['Optimum', 'Wert eines Umweltfaktors, bei dem eine Art am besten gedeiht'],
  ['Population', 'alle Lebewesen einer Art in einem Gebiet'],
]);
const A = aussagen([
  'Licht ist ein abiotischer Faktor.',
  'Fressfeinde sind ein biotischer Faktor.',
  'Frühblüher nutzen das Licht vor dem Laubaustrieb.',
  'Schattenblätter sind dünner als Sonnenblätter.',
  'Die Biozönose umfasst auch Pilze und Bakterien.',
], [
  ['Der Wald besteht aus Bäumen und Tieren.', 'Dazu gehören auch Sträucher, Kräuter, Moose, Pilze, Bakterien und die unbelebte Umwelt.'],
  ['Tote Bäume sind Abfall und sollten weggeräumt werden.', 'Von Totholz leben Tausende Arten von Käfern, Pilzen und Vögeln.'],
  ['Biotop und Biozönose bedeuten dasselbe.', 'Das Biotop ist der Lebensraum, die Biozönose sind die Lebewesen darin.'],
  ['Im Laubwald ist es am Boden im Sommer am hellsten.', 'Am hellsten ist es dort im Frühjahr, bevor die Bäume Blätter haben.'],
]);
export default {
  einstieg: 'In einer Handvoll Waldboden leben mehr Lebewesen als Menschen auf der Erde.',
  abschnitte: [
    { titel: 'Was ein Ökosystem ist', teile: [
      'Ein **Ökosystem** besteht aus dem Lebensraum (**Biotop**) und allen Lebewesen darin (**Biozönose**). Beide beeinflussen sich ständig.',
      { art: 'tabelle', kopf: ['Ebene', 'Beispiel'], zeilen: [['Biosphäre', 'alle Ökosysteme der Erde'], ['Ökosystem', 'Buchenwald'], ['Population', 'alle Rotbuchen in diesem Wald'], ['Organismus', 'eine Rotbuche'], ['Organ', 'Laubblatt'], ['Gewebe', 'Palisadengewebe'], ['Zelle', 'Blattzelle'], ['Organell', 'Chloroplast']] },
    ] },
    { titel: 'Stockwerke', teile: [
      { art: 'tabelle', kopf: ['Schicht', 'Höhe', 'Typische Lebewesen'], zeilen: [['Baumschicht', 'über 5 m', 'Buche, Eiche, Buntspecht, Eichhörnchen'], ['Strauchschicht', '1 bis 5 m', 'Hasel, Holunder, junge Bäume, Amsel'], ['Krautschicht', 'bis 1 m', 'Buschwindröschen, Farne, Gräser, Reh'], ['Moosschicht', 'wenige cm', 'Moose, Pilze, Laufkäfer'], ['Wurzelschicht', 'im Boden', 'Wurzeln, Regenwurm, Maulwurf, Pilzfäden']] },
      bild('f-buntspecht', 'Der Buntspecht zimmert Höhlen, in die später andere Tiere einziehen.'),
      'Im **Laubwald** ändert sich das Licht im Jahr stark. Frühblüher nutzen die hellen Wochen im März und April. Sobald die Bäume Blätter haben, kommen oft nur wenige Prozent des Lichts am Boden an.',
    ] },
    { titel: 'Umweltfaktoren', teile: [
      { art: 'tabelle', kopf: ['Abiotisch (unbelebt)', 'Biotisch (belebt)'], zeilen: [['Licht', 'Fressfeinde'], ['Temperatur', 'Beute'], ['Wasser', 'Konkurrenten'], ['Boden, Mineralstoffe', 'Parasiten und Partner'], ['Wind', 'Artgenossen']] },
      'Jede Art kann nur in einem bestimmten **Toleranzbereich** eines Faktors leben. Dazwischen liegt das **Optimum**, in dem es ihr am besten geht.',
      { art: 'modul', id: 'toleranz', titel: 'Toleranzkurve', text: 'Wähle eine Art und verändere die Temperatur.' },
    ] },
    { titel: 'Angepasst an Licht und Temperatur', teile: [
      { art: 'tabelle', kopf: ['Sonnenblatt', 'Schattenblatt'], zeilen: [['klein und dick', 'groß und dünn'], ['mehrschichtiges Palisadengewebe', 'eine dünne Palisadenschicht'], ['viele Spaltöffnungen', 'weniger Spaltöffnungen'], ['nutzt starkes Licht', 'kommt mit wenig Licht aus']] },
      '**Gleichwarme** Tiere halten ihre Temperatur mit Fell, Fett und viel Nahrung. **Wechselwarme** werden im Winter starr. Der Igel hält **Winterschlaf** und senkt seine Temperatur auf etwa 5 °C. Das Eichhörnchen hält **Winterruhe** und wacht oft auf.',
      { art: 'merke', text: 'Ökosystem = Biotop + Biozönose. Umweltfaktoren bestimmen, welche Art wo leben kann.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Der Wald besteht aus Bäumen und Tieren.', richtig: 'Dazu gehören auch Sträucher, Kräuter, Moose, Pilze, Bakterien und die unbelebte Umwelt.' },
      { art: 'irrtum', falsch: 'Tote Bäume sind Abfall und sollten weggeräumt werden.', richtig: 'Von Totholz leben Tausende Arten von Käfern, Pilzen und Vögeln.' },
    ] },
  ],
  versuche: [
    { titel: 'Einen Wald untersuchen', frage: 'Wie unterscheiden sich Waldrand und Waldinneres?', material: ['Maßband', 'Schnur', 'Thermometer', 'Luxmeter oder Handy-App', 'Bestimmungsbuch oder Bestimmungs-App', 'Protokollblatt'], schritte: ['Steckt am Waldrand und im Inneren je eine Fläche von 5 m mal 5 m ab.', 'Messt Licht und Temperatur in 1 m Höhe und am Boden.', 'Bestimmt die Pflanzen jeder Schicht und schätzt, wie viel Boden sie bedecken.', 'Sucht unter Laub und Totholz nach Tieren und setzt sie zurück.', 'Fotografiert und legt eine digitale Tabelle an.'], beobachtung: 'Am Rand ist es heller, die Kraut- und Strauchschicht ist dichter. Im Inneren ist es kühler und dunkler.', auswertung: ['Das Licht bestimmt, wie dicht die unteren Schichten wachsen. Die Baumkronen dämpfen Wind und Temperatur.'], sicherheit: 'Nur mit Lehrkraft, auf Wegen anmarschieren, danach nach Zecken suchen.' },
    { titel: 'Was braucht Kresse zum Wachsen?', frage: 'Wie wirken Licht, Wasser und Dünger auf das Wachstum?', material: ['4 gleiche Schalen', 'Watte oder Sand', 'Kressesamen', 'Wasser', 'Flüssigdünger', 'Karton'], schritte: ['Säe in jede Schale 30 Samen.', 'Schale A: Licht, Wasser, etwas Dünger. B: wie A, aber ohne Dünger. C: wie A, aber unter dem Karton. D: wie A, aber fast ohne Wasser.', 'Miss sieben Tage lang die mittlere Höhe und notiere die Farbe.', 'Zeichne ein Diagramm.'], beobachtung: 'A wächst kräftig und grün, B ähnlich, oft etwas schwächer. C wird lang, dünn und gelblich. D keimt kaum.', auswertung: ['In jeder Schale ist nur ein Faktor verändert. Im Dunkeln strecken sich die Keimlinge zum Licht und bilden kaum Chlorophyll. In der ersten Woche reichen die Vorräte im Samen, Mineralstoffe werden erst später knapp.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Ökosystem = Biotop + Biozönose. Umweltfaktoren bestimmen, welche Art wo leben kann.'] }] },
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
        { art: 'sortieren', frage: 'Abiotisch oder biotisch?', gruppen: { abiotisch: ['Licht', 'Temperatur', 'Wind'], biotisch: ['Fressfeinde', 'Konkurrenten', 'Parasiten'] } },
        { art: 'reihenfolge', frage: 'Ordne die Schichten von unten nach oben.', folge: ['Wurzelschicht', 'Moosschicht', 'Krautschicht', 'Strauchschicht', 'Baumschicht'] },
        { frage: 'Warum blüht das Buschwindröschen schon im März?', richtig: 'Dann kommt noch viel Licht am Waldboden an.', falsch: ['Es mag Frost.', 'Im Sommer gibt es keine Bienen.', 'Es braucht keinen Boden.'] },
        { frage: 'Was bezeichnet das Wort Biozönose?', richtig: 'alle Lebewesen eines Lebensraums', falsch: ['den Lebensraum mit Boden und Klima', 'alle Lebewesen einer einzigen Art', 'alle Ökosysteme der ganzen Erde'], erkl: 'Die Biozönose ist die Lebensgemeinschaft, der Lebensraum heißt Biotop.' },
        { art: 'zuordnen', frage: 'In welcher Schicht findest du das Lebewesen meist?', paare: [['Regenwurm', 'Wurzelschicht'], ['Moos auf der Erde', 'Moosschicht'], ['Farn', 'Krautschicht'], ['Haselstrauch', 'Strauchschicht']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Den Wert eines Umweltfaktors, bei dem eine Art am besten gedeiht, nennt man {Optimum}. Den ganzen Bereich, in dem sie leben kann, nennt man {Toleranzbereich}.', dazu: ['Maximum', 'Lebensraum'] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne von der kleinsten zur größten Ebene.', folge: ['Chloroplast', 'Blattzelle', 'Laubblatt', 'Rotbuche', 'Buchenwald', 'Biosphäre'] },
        { art: 'zuordnen', frage: 'Welche Strategie nutzt das Tier im Winter?', paare: [['Igel', 'Winterschlaf'], ['Eichhörnchen', 'Winterruhe'], ['Frosch', 'Winterstarre'], ['Reh', 'winteraktiv mit dichtem Fell']] },
        { art: 'zahl', frage: 'Unter freiem Himmel misst du 40 000 Lux, am Boden des Buchenwalds 800 Lux. Wie viel Prozent des Lichts kommen an?', wert: 2, einheit: '%', tol: 0.025, weg: ['800 : 40 000 = 0,02', '0,02 = 2 %'] },
        { frage: 'Eine Eidechse liegt an einem kühlen Morgen lange auf einem Stein in der Sonne. Warum?', richtig: 'Sie ist wechselwarm und erwärmt so ihren Körper.', falsch: ['Sie ist gleichwarm und speichert so ihr Körperfett.', 'Sie ist wechselwarm und kühlt so ihren Körper ab.', 'Sie ist gleichwarm und hält gerade Winterruhe.'], erkl: 'Die Körpertemperatur wechselwarmer Tiere hängt von der Umgebung ab.' },
        { frage: 'Welche Einflüsse auf eine junge Buche sind biotisch?', richtig: ['Ein Reh frisst ihre Knospen.', 'Eine alte Buche nimmt ihr Wasser weg.'], falsch: ['Spätfrost schädigt ihre neuen Blätter.', 'Der Boden enthält wenig Stickstoff.'], erkl: 'Biotische Faktoren gehen von Lebewesen aus, auch von Artgenossen.' },
        { art: 'sortieren', frage: 'Sonnenblatt oder Schattenblatt?', gruppen: { Sonnenblatt: ['klein und dick', 'außen oben in der Krone'], Schattenblatt: ['groß und dünn', 'innen unten in der Krone'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'In einem Fichtenforst gibt es kaum Kräuter und Sträucher, in einem Buchenwald blühen im Frühjahr viele. Erkläre.', muster: 'Fichten behalten ihre Nadeln, es ist das ganze Jahr dunkel. Außerdem bilden die Nadeln eine saure Streu, die langsam verrottet. Im Buchenwald gelangt im Frühjahr viel Licht auf den Boden. Das nutzen Frühblüher mit ihren Speicherorganen.' },
        { art: 'offen', frage: 'Forelle: 2 bis 20 °C, Optimum etwa 13 °C. Karpfen: 4 bis 35 °C, Optimum etwa 27 °C. Welche Art verschwindet zuerst, wenn ein Bach im Sommer 24 °C erreicht? Begründe.', muster: 'Die Forelle. 24 °C liegen außerhalb ihres Toleranzbereichs, beim Karpfen nahe am Optimum. Warmes Wasser enthält zudem weniger Sauerstoff, den die Forelle in großer Menge braucht. Bäume am Ufer würden durch Schatten helfen.' },
        { frage: 'In einem Versuch wächst Kresse am Fenster mit Dünger besser als im Keller ohne Dünger. Was darfst du daraus schließen?', richtig: 'nichts über eine einzelne Ursache', falsch: ['dass allein das Licht gewirkt hat', 'dass allein der Dünger gewirkt hat', 'dass beide genau gleich stark wirken'], erkl: 'Licht, Dünger und wahrscheinlich auch Temperatur unterscheiden sich gleichzeitig.' },
        { art: 'zahl', frage: 'Ein Eichhörnchen wiegt 300 g, ein Reh 20 kg. Das Eichhörnchen frisst am Tag 60 g, das Reh 2 kg. Wie viele Male größer ist der Anteil der Tagesnahrung an der Körpermasse beim Eichhörnchen?', wert: 2, einheit: '', tol: 0.001, weg: ['Eichhörnchen: 60 g : 300 g = 20 %', 'Reh: 2 kg : 20 kg = 10 %', '20 % : 10 % = 2'] },
        { frage: 'Nach einem Sturm fallen in einem Buchenwald viele Bäume um, eine Lichtung entsteht. Was ist in den nächsten Jahren am Boden zu erwarten?', richtig: ['Er erwärmt und trocknet stärker.', 'Lichtliebende Kräuter breiten sich aus.'], falsch: ['Schattenpflanzen wachsen nun am besten.', 'Die Temperatur schwankt weniger als vorher.'], erkl: 'Ohne Kronendach erreichen mehr Licht und Wärme den Boden, und Tag und Nacht unterscheiden sich stärker.' },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'In welchem Monat der Grafik ist es am Boden des Buchenwalds am dunkelsten?', richtig: 'im Monat 8', falsch: ['im Monat 4', 'im Monat 1', 'im Monat 10'], erkl: 'Dort liegt der Wert mit 4 % am niedrigsten.', bild: M.licht },
        { art: 'zahl', frage: 'Wie hoch ist die CO₂-Aufnahme des Sonnenblatts bei 50 % Licht?', wert: 8.5, einheit: 'µmol je m² und s', tol: 0.0353, weg: ['Wert der Sonnenblattkurve bei 50 % ablesen'], bild: M.blatt },
        { frage: 'Welches Blatt nimmt bei 100 % Licht mehr CO₂ auf?', richtig: 'das Sonnenblatt', falsch: ['das Schattenblatt', 'beide gleich viel', 'keines von beiden'], erkl: 'Bei voller Sonne sind es 10 gegenüber 4,5.', bild: M.blatt },
      ],
      mittel: [
        { frage: 'Wann sollte ein Frühblüher in diesem Buchenwald Blätter haben, um viel Fotosynthese zu treiben?', richtig: 'in den Monaten 3 und 4', falsch: ['in den Monaten 6 und 7', 'in den Monaten 7 und 8', 'in den Monaten 8 und 9'], erkl: 'Dann erreichen 40 bis 48 % des Lichts den Boden, im Sommer nur etwa 5 %.', bild: M.licht },
        { frage: 'Ein Blatt tief in der Krone bekommt meist 5 % Licht. Welcher Bau ist dort günstiger?', richtig: 'der des Schattenblatts, weil es dabei mehr CO₂ aufnimmt', falsch: ['der des Sonnenblatts, weil es dabei mehr CO₂ aufnimmt', 'der des Sonnenblatts, weil es im Dunkeln weniger atmet', 'beide gleich, weil bei 5 % keines etwas CO₂ aufnimmt'], erkl: 'Bei 5 % Licht nimmt das Schattenblatt 1,5 auf, das Sonnenblatt 0.', bild: M.blatt },
        { art: 'zahl', frage: 'Um wie viele Prozentpunkte sinkt das Licht am Boden des Buchenwalds von Monat 4 bis Monat 6?', wert: 35, einheit: 'Prozentpunkte', tol: 0.0286, weg: ['40 % minus 5 % = 35 Prozentpunkte'], bild: M.licht },
      ],
      schwer: [
        { frage: 'Was bedeutet der negative Wert bei 0 % Licht?', richtig: 'Das Blatt gibt durch Zellatmung CO₂ ab.', falsch: ['Das Blatt nimmt durch Fotosynthese CO₂ auf.', 'Das Blatt stellt im Dunkeln die Atmung ein.', 'Das Blatt gibt durch Fotosynthese CO₂ ab.'], erkl: 'Ohne Licht läuft keine Fotosynthese, die Atmung geht aber weiter.', bild: M.blatt },
        { frage: 'Welche Schlüsse sind aus den Kurven richtig?', richtig: ['Das Schattenblatt atmet weniger als das Sonnenblatt.', 'Bei 50 % ist das Schattenblatt fast gesättigt.'], falsch: ['Das Sonnenblatt ist bei jeder Lichtstärke überlegen.', 'Bei 5 % betreibt das Sonnenblatt keine Fotosynthese.'], erkl: 'Im Dunkeln gibt das Schattenblatt weniger CO₂ ab. Beim Wert 0 gleichen sich Fotosynthese und Atmung des Sonnenblatts gerade aus.', bild: M.blatt },
        { art: 'offen', frage: 'Erkläre mit dem Diagramm, warum im Fichtenforst kaum Frühblüher wachsen, und plane eine Messung, die die Modellwerte in einem echten Wald prüft.', muster: 'Im Fichtenforst liegt das Licht am Boden das ganze Jahr bei nur etwa 5 bis 6 %, es gibt kein helles Zeitfenster im Frühjahr. Frühblüher können dort kaum Vorräte aufbauen. Zur Prüfung misst man in beiden Wäldern regelmäßig übers Jahr mit demselben Messgerät an mehreren Stellen und gleichzeitig im Freiland. Aus den Werten bildet man Mittelwerte und berechnet den Anteil.', punkte: ['ganzjährig wenig Licht', 'Vergleich mit dem Freiland', 'mehrere Messstellen und Zeitpunkte'], bild: M.licht },
      ] },
  ],
};
