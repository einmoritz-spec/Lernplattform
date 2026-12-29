import { aussagen, begriffe } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  cotwo: linien({ titel: 'Kohlenstoffdioxid in einem dichten Glaskasten mit Pflanzen', modell: true, x: 'Uhrzeit in Stunden', y: 'CO₂-Gehalt der Luft in ppm', reihen: [['Kasten', [[0, 500], [4, 600], [6, 640], [8, 580], [12, 360], [16, 240], [18, 230], [20, 300], [24, 420]]]] }),
};
const B = begriffe([
  ['Fotosynthese', 'Aufbau von Glucose aus Kohlenstoffdioxid und Wasser mit Lichtenergie'],
  ['Chlorophyll', 'grüner Farbstoff, der Licht aufnimmt'],
  ['Assimilation', 'Aufbau körpereigener Stoffe'],
  ['Dissimilation', 'Abbau energiereicher Stoffe, bei dem Energie bereitgestellt wird'],
  ['Glucose', 'Traubenzucker, Produkt der Fotosynthese'],
  ['Zellulose', 'Baustoff der Zellwand, aus Glucose aufgebaut'],
  ['begrenzender Faktor', 'Bedingung, die am knappsten ist und den Vorgang bremst'],
]);
const A = aussagen([
  'Bei der Fotosynthese entsteht Sauerstoff.',
  'Pflanzen betreiben auch Zellatmung.',
  'Fotosynthese findet in den Chloroplasten statt.',
  'Glucose kann als Stärke gespeichert werden.',
  'Lichtenergie wird in chemische Energie umgewandelt.',
], [
  ['Pflanzen atmen tagsüber Kohlenstoffdioxid und nachts Sauerstoff.', 'Zellatmung betreiben sie immer. Tagsüber überwiegt zusätzlich die Fotosynthese.'],
  ['Pflanzen im Schlafzimmer sind gefährlich, weil sie nachts Sauerstoff verbrauchen.', 'Der Verbrauch ist winzig, ein schlafender Mensch verbraucht viel mehr.'],
  ['Fotosynthese ist die Atmung der Pflanzen.', 'Es sind zwei verschiedene Vorgänge: Fotosynthese baut Glucose auf, Zellatmung baut sie ab.'],
  ['Die Pflanze bekommt ihre Glucose aus dem Boden.', 'Sie stellt Glucose in den Blättern selbst her.'],
]);
export default {
  einstieg: 'Fast alles, was wir essen, und der Sauerstoff, den wir atmen, geht auf einen einzigen Vorgang zurück.',
  abschnitte: [
    { titel: 'Der Vorgang', teile: [
      'In den **Chloroplasten** stellen Pflanzen mithilfe von Licht aus energiearmen Stoffen energiereiche Glucose her.',
      { art: 'formel', tex: '\\ce{6CO2 + 6H2O ->[Licht][Chlorophyll] C6H12O6 + 6O2}', text: 'Kohlenstoffdioxid und Wasser reagieren zu Glucose und Sauerstoff.' },
      'Lichtenergie wird dabei in chemische Energie umgewandelt. Weil Pflanzen körpereigene Stoffe aus energiearmen Stoffen aufbauen, spricht man von **autotropher Assimilation**.',
      { art: 'tabelle', kopf: ['Ausgangsstoff', 'Woher', 'Produkt', 'Wohin'], zeilen: [['Kohlenstoffdioxid', 'Luft, durch Spaltöffnungen', 'Glucose', 'wird zu Stärke, Zellulose, Fett, Protein'], ['Wasser', 'Boden, durch die Wurzel', 'Sauerstoff', 'Zellatmung der Pflanze und Luft']] },
      { art: 'merke', text: 'Fotosynthese: Kohlenstoffdioxid + Wasser → Glucose + Sauerstoff, mit Licht und Chlorophyll.' },
    ] },
    { titel: 'Wovon sie abhängt', teile: [
      { art: 'modul', id: 'fotosynthese', titel: 'Wasserpest im Licht', text: 'Verändere Licht, Kohlenstoffdioxid und Temperatur und zähle die Gasbläschen.' },
      'Mehr Licht steigert die Fotosynthese, bis ein anderer Faktor knapp wird. Auch Kohlenstoffdioxid und Temperatur begrenzen sie. Über etwa 40 °C arbeiten die Enzyme schlechter.',
    ] },
    { titel: 'Pflanzen atmen auch', teile: [
      'Alle Pflanzenzellen betreiben Tag und Nacht **Zellatmung**. Dieser Abbau heißt **Dissimilation**. Bei Licht überwiegt die Fotosynthese, dann gibt die Pflanze Sauerstoff ab. Nachts läuft nur die Zellatmung, dann nimmt sie Sauerstoff auf und gibt Kohlenstoffdioxid ab.',
      { art: 'tabelle', kopf: ['Merkmal', 'Fotosynthese', 'Zellatmung'], zeilen: [['Ort', 'Chloroplasten', 'vor allem Mitochondrien'], ['Zeit', 'nur bei Licht', 'Tag und Nacht'], ['Energie', 'wird gespeichert', 'wird bereitgestellt'], ['Stoffe', 'Glucose entsteht', 'Glucose wird abgebaut']] },
    ] },
    { titel: 'Wie man es herausfand', teile: [
      'Joseph Priestley zeigte 1771: Eine Pflanze unter einer Glasglocke macht „verbrauchte“ Luft wieder so frisch, dass eine Kerze brennt. Jan Ingenhousz entdeckte 1779, dass dies nur im Licht und nur mit den grünen Teilen gelingt.',
    ] },
    { titel: 'Bedeutung', teile: [
      'Pflanzen liefern Nahrung, Sauerstoff, Holz, Fasern und Arzneien. Sie binden Kohlenstoffdioxid und dämpfen so den Klimawandel. Kohle, Erdöl und Erdgas sind Reste früherer Lebewesen, die ihre Energie letztlich aus der Fotosynthese hatten.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Pflanzen atmen tagsüber Kohlenstoffdioxid und nachts Sauerstoff.', richtig: 'Zellatmung betreiben sie immer. Tagsüber überwiegt zusätzlich die Fotosynthese.' },
      { art: 'irrtum', falsch: 'Pflanzen im Schlafzimmer sind gefährlich, weil sie nachts Sauerstoff verbrauchen.', richtig: 'Der Verbrauch ist winzig, ein schlafender Mensch verbraucht viel mehr.' },
    ] },
  ],
  versuche: [
    { titel: 'Stärke nur im belichteten Blatt', frage: 'Braucht ein Blatt Licht, um Stärke zu bilden?', material: ['Geranie (Pelargonie)', 'Aluminiumfolie', 'Büroklammern', 'heißes Wasser', 'Brennspiritus', 'Wasserbad', 'Lugolsche Lösung', 'Petrischale', 'Pinzette'], schritte: ['Stelle die Pflanze 24 Stunden ins Dunkle.', 'Bedecke einen Teil eines Blattes mit einem Streifen Alufolie und beleuchte die Pflanze einen Tag.', 'Pflücke das Blatt, entferne die Folie und tauche es kurz in kochendes Wasser.', 'Die Lehrkraft löst das Chlorophyll in heißem Spiritus im Wasserbad heraus.', 'Lege das Blatt in Lugolsche Lösung.'], beobachtung: 'Die belichteten Stellen werden blauschwarz, der abgedeckte Streifen bleibt hell gelblich.', auswertung: ['Nur im Licht wurde Glucose gebildet und als Stärke gespeichert. Die Dunkelheit zuvor sorgte dafür, dass alte Stärke verbraucht war.'], sicherheit: 'Schutzbrille tragen. Brennspiritus ist leicht entzündlich. Keine offene Flamme, dieser Schritt nur durch die Lehrkraft unter dem Abzug.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Fotosynthese: Kohlenstoffdioxid + Wasser → Glucose + Sauerstoff, mit Licht und Chlorophyll.'] }] },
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
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Aus {Kohlenstoffdioxid} und Wasser entstehen mithilfe von Licht {Glucose} und {Sauerstoff}.', dazu: ['Stickstoff', 'Stärke'] },
        { art: 'sortieren', frage: 'Fotosynthese oder Zellatmung?', gruppen: { Fotosynthese: ['nur bei Licht', 'Glucose entsteht', 'Chloroplast'], Zellatmung: ['Tag und Nacht', 'Glucose wird abgebaut', 'Mitochondrium'] } },
        { frage: 'Welche Aufgabe hat das Chlorophyll?', richtig: 'Es nimmt Licht auf.', falsch: ['Es speichert Stärke.', 'Es transportiert Wasser.', 'Es lockt Insekten an.'] },
        { frage: 'Welches Gas geben grüne Pflanzen bei der Fotosynthese ab?', richtig: 'Sauerstoff', falsch: ['Kohlenstoffdioxid', 'Stickstoff', 'Wasserstoff'], erkl: 'Sauerstoff entsteht neben Glucose.' },
        { frage: 'Was braucht eine Pflanze für die Fotosynthese?', richtig: ['Licht', 'Wasser', 'Kohlenstoffdioxid'], falsch: ['Glucose aus dem Boden', 'Sauerstoff aus der Luft'], erkl: 'Glucose und Sauerstoff sind Produkte, keine Ausgangsstoffe.' },
        { art: 'zuordnen', frage: 'Was wird aus der Glucose in der Pflanze?', paare: [['Stärke', 'Vorratsstoff in der Kartoffelknolle'], ['Zellulose', 'Baustoff der Zellwand'], ['Fett', 'Vorrat in vielen Samen']] },
        { frage: 'Wann ist der Gehalt an Kohlenstoffdioxid im Kasten am höchsten?', richtig: 'um 6 Uhr', falsch: ['um 0 Uhr', 'um 12 Uhr', 'um 18 Uhr'], erkl: 'Die Kurve erreicht um 6 Uhr mit 640 ppm ihren höchsten Wert.', bild: M.cotwo },
        A.eine,
      ],
      mittel: [
        { frage: 'Eine Wasserpest bildet bei hellem Licht 30 Bläschen pro Minute. Doppelt so helles Licht ändert nichts. Mehr Kohlenstoffdioxid im Wasser erhöht die Zahl auf 45. Was war der begrenzende Faktor?', richtig: 'Kohlenstoffdioxid', falsch: ['Licht', 'Wasser', 'Sauerstoff'] },
        { frage: 'Unter welchen Bedingungen gibt ein Blatt Sauerstoff an die Luft ab?', richtig: ['an einem sonnigen Mittag', 'an einem bewölkten Vormittag'], falsch: ['um Mitternacht', 'in einer dunklen Kiste'] },
        { art: 'reihenfolge', frage: 'Ordne den Versuch zum Stärkenachweis im Blatt.', folge: ['Pflanze einen Tag ins Dunkle stellen', 'Teil des Blattes abdecken', 'Pflanze belichten', 'Chlorophyll herauslösen', 'Lugolsche Lösung zugeben'] },
        { frage: 'Ein Blatt hat grüne und weiße Stellen. Nach einem sonnigen Tag macht man die Stärkeprobe. Was erwartest du?', richtig: 'Nur die grünen Stellen färben sich dunkel.', falsch: ['Nur die weißen Stellen färben sich dunkel.', 'Alle Stellen färben sich gleich stark dunkel.', 'Keine Stelle des Blattes färbt sich dunkel.'], erkl: 'In den weißen Stellen fehlt Chlorophyll, dort wird keine Glucose durch Fotosynthese gebildet.' },
        { art: 'sortieren', frage: 'Ausgangsstoff oder Produkt der Fotosynthese?', gruppen: { Ausgangsstoff: ['Wasser', 'Kohlenstoffdioxid'], Produkt: ['Glucose', 'Sauerstoff'] } },
        { frage: 'Eine Pflanze steht nachts im dunklen Zimmer. Welche Vorgänge laufen ab?', richtig: ['Sie nimmt Sauerstoff auf.', 'Sie gibt Kohlenstoffdioxid ab.', 'Sie baut Glucose oder Stärke ab.'], falsch: ['Sie stellt mit Chlorophyll Glucose her.', 'Sie gibt viel Sauerstoff ab.'], erkl: 'Ohne Licht läuft nur die Zellatmung.' },
        { frage: 'Warum sinkt der Gehalt zwischen 8 und 16 Uhr?', richtig: 'Die Fotosynthese verbraucht mehr, als die Zellatmung bildet.', falsch: ['Die Zellatmung verbraucht mehr, als die Fotosynthese bildet.', 'Die Pflanzen stellen am Tag jede Zellatmung völlig ein.', 'Die warme Luft zerstört am Tag das Kohlenstoffdioxid.'], erkl: 'Bei Licht überwiegt die Fotosynthese, die Zellatmung läuft trotzdem weiter.', bild: M.cotwo },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Ein Hektar Buchenwald bindet im Jahr etwa 12 Tonnen Kohlenstoffdioxid. Ein Mensch in Deutschland verursacht rund 10 Tonnen Treibhausgase im Jahr. Wie viele Hektar Wald bräuchte man rechnerisch für eine Klasse mit 24 Kindern?', wert: 20, einheit: 'ha', tol: 0.005, weg: ['24 · 10 t = 240 t', '240 t : 12 t = 20 ha'] },
        { art: 'offen', frage: 'In Gewächshäusern wird Kohlenstoffdioxid zugesetzt. Wann lohnt sich das, wann nicht?', muster: 'Es lohnt sich, wenn genug Licht, Wärme und Wasser vorhanden sind und Kohlenstoffdioxid der begrenzende Faktor ist. An dunklen Wintertagen begrenzt das Licht. Dann bringt mehr Kohlenstoffdioxid kaum etwas, außer man beleuchtet zusätzlich.' },
        { art: 'offen', frage: 'Ein geschlossenes Glas mit Erde, Wasser und Pflanzen bleibt jahrelang grün. Erkläre, wie das ohne Zufuhr von Luft möglich ist.', muster: 'Bei Licht bilden die Pflanzen Glucose und Sauerstoff. Durch Zellatmung der Pflanzen und durch Bodenbakterien, die totes Material zersetzen, entstehen wieder Kohlenstoffdioxid, Wasser und Mineralstoffe. Die Stoffe laufen im Kreis, nur Energie kommt als Licht von außen dazu.' },
        { frage: 'Eine Wasserpest liegt in abgekochtem, wieder abgekühltem Wasser im hellen Licht und bildet fast keine Bläschen. Warum?', richtig: 'Dem Wasser fehlt das gelöste Kohlenstoffdioxid.', falsch: ['Dem Wasser fehlt das Licht für das Chlorophyll.', 'Dem Wasser fehlt die Glucose für die Pflanze.', 'Die Pflanze hat im kühlen Wasser kein Chlorophyll.'], erkl: 'Beim Kochen entweichen die gelösten Gase, ohne Kohlenstoffdioxid gibt es keine Fotosynthese.' },
        { art: 'reihenfolge', frage: 'Ordne den Weg der Energie, bis du mit ihr laufen kannst.', folge: ['Licht fällt auf ein Weizenblatt', 'Lichtenergie wird in Glucose gespeichert', 'Die Pflanze lagert Stärke im Korn ein', 'Du isst Brot und verdaust die Stärke', 'Deine Muskelzellen bauen Glucose ab'] },
        { art: 'offen', frage: 'Ein Schüler will zeigen, dass Fotosynthese Licht braucht. Er stellt Pflanze 1 ans Fenster und Pflanze 2 in den Kühlschrank. Verbessere den Versuch.', muster: 'Im Kühlschrank ist es nicht nur dunkel, sondern auch kalt. Man weiß also nicht, was die Ursache ist. Beide Pflanzen müssen gleich warm stehen und gleich versorgt sein, nur das Licht darf sich unterscheiden, etwa durch einen Karton über einer Pflanze.', punkte: ['zwei Bedingungen geändert', 'nur Licht ändern', 'Temperatur und Versorgung gleich'] },
        { art: 'offen', frage: 'Sage voraus, wie die Kurve verliefe, wenn der Kasten den ganzen Tag abgedunkelt wäre, und begründe.', muster: 'Die Kurve würde durchgehend steigen. Ohne Licht findet keine Fotosynthese statt, die Kohlenstoffdioxid verbraucht. Die Zellatmung läuft aber weiter und gibt das Gas ab, bis die Vorräte knapp werden.', punkte: ['stetiger Anstieg', 'keine Fotosynthese ohne Licht', 'Zellatmung läuft weiter'], bild: M.cotwo },
        A.berichtige,
      ] },
  ],
};
