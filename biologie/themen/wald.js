import { aussagen, begriffe, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne von der kleinsten zur größten Ebene.', folge: ['Chloroplast', 'Blattzelle', 'Laubblatt', 'Rotbuche', 'Buchenwald', 'Biosphäre'] },
        { art: 'zuordnen', frage: 'Welche Strategie nutzt das Tier im Winter?', paare: [['Igel', 'Winterschlaf'], ['Eichhörnchen', 'Winterruhe'], ['Frosch', 'Winterstarre'], ['Reh', 'winteraktiv mit dichtem Fell']] },
        { art: 'zahl', frage: 'Unter freiem Himmel misst du 40 000 Lux, am Boden des Buchenwalds 800 Lux. Wie viel Prozent des Lichts kommen an?', wert: 2, einheit: '%', tol: 0.025, weg: ['800 : 40 000 = 0,02', '0,02 = 2 %'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'In einem Fichtenforst gibt es kaum Kräuter und Sträucher, in einem Buchenwald blühen im Frühjahr viele. Erkläre.', muster: 'Fichten behalten ihre Nadeln, es ist das ganze Jahr dunkel. Außerdem bilden die Nadeln eine saure Streu, die langsam verrottet. Im Buchenwald gelangt im Frühjahr viel Licht auf den Boden. Das nutzen Frühblüher mit ihren Speicherorganen.' },
        { art: 'offen', frage: 'Forelle: 2 bis 20 °C, Optimum etwa 13 °C. Karpfen: 4 bis 35 °C, Optimum etwa 27 °C. Welche Art verschwindet zuerst, wenn ein Bach im Sommer 24 °C erreicht? Begründe.', muster: 'Die Forelle. 24 °C liegen außerhalb ihres Toleranzbereichs, beim Karpfen nahe am Optimum. Warmes Wasser enthält zudem weniger Sauerstoff, den die Forelle in großer Menge braucht. Bäume am Ufer würden durch Schatten helfen.' },
        A.berichtige,
      ] },
  ],
};
