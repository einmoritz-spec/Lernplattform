import { aussagen, begriffe } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  licht: linien({ titel: 'Gaswechsel zweier Blätter bei verschiedenem Licht', modell: true, x: 'Lichtstärke in klx', y: 'CO₂-Aufnahme in mg/(dm²·h)', reihen: [['Blatt A', [[0, -3], [5, 3], [10, 8], [20, 14], [30, 18], [40, 18]]], ['Blatt B', [[0, -1], [5, 4], [10, 6], [20, 6], [30, 6], [40, 6]]]] }),
  co: linien({ titel: 'Fotosynthese bei starkem Licht und 30 °C', modell: true, x: 'CO₂-Gehalt in ppm', y: 'Fotosyntheserate in %', reihen: [['Art X', [[0, 0], [100, 55], [200, 85], [400, 95], [800, 97]]], ['Art Y', [[0, 0], [100, 15], [200, 35], [400, 65], [800, 95]]]] }),
};
const B = begriffe([
  ['Lichtsättigung', 'Lichtstärke, ab der die Fotosyntheserate nicht weiter steigt'],
  ['Lichtkompensationspunkt', 'Lichtstärke, bei der Aufnahme und Abgabe von Kohlenstoffdioxid gleich sind'],
  ['apparente Fotosynthese', 'messbare Fotosynthese, also reelle Fotosynthese minus Atmung'],
  ['begrenzender Faktor', 'Größe, die im Minimum liegt und die Rate bestimmt'],
  ['Fotorespiration', 'Bindung von Sauerstoff durch Rubisco mit Energieverlust'],
  ['PEP-Carboxylase', 'Enzym der C₄-Pflanzen mit hoher Affinität zu Kohlenstoffdioxid'],
  ['CAM-Pflanze', 'Pflanze, die Kohlenstoffdioxid nachts bindet'],
]);
const A = aussagen([
  'In Gewächshäusern kann zusätzliches Kohlenstoffdioxid den Ertrag steigern.',
  'Schattenpflanzen haben einen niedrigen Lichtkompensationspunkt.',
  'C₄-Pflanzen sind bei Hitze und viel Licht im Vorteil.',
  'Bei Wassermangel sinkt die Aufnahme von Kohlenstoffdioxid.',
  'Auch im Licht läuft die Zellatmung weiter.',
], [
  ['Mehr Licht bedeutet immer mehr Fotosynthese.', 'Ab der Lichtsättigung begrenzt ein anderer Faktor. Zu viel Licht kann sogar schaden.'],
  ['Am Lichtkompensationspunkt gibt es keine Fotosynthese.', 'Sie läuft genauso schnell wie die Atmung. Nach außen misst man deshalb keinen Gaswechsel.'],
  ['C₄-Pflanzen besitzen keinen Calvin-Zyklus.', 'Sie haben ihn in den Bündelscheidenzellen, vorgeschaltet ist eine zusätzliche Fixierung.'],
  ['C₄-Pflanzen sind überall überlegen.', 'Bei Kühle und wenig Licht sind C₃-Pflanzen im Vorteil, weil sie weniger ATP brauchen.'],
]);
export default {
  einstieg: 'Mais wächst an heißen Tagen weiter, während der Weizen daneben schon Pause macht.',
  abschnitte: [
    { titel: 'Abiotische Faktoren', teile: [
      { art: 'modul', id: 'fotosynthese', titel: 'Was begrenzt die Fotosynthese?', text: 'Verändere Licht, Kohlenstoffdioxid und Temperatur.' },
      { art: 'tabelle', kopf: ['Faktor', 'Wirkung'], zeilen: [['**Licht**', 'Rate steigt bis zur **Lichtsättigung**'], ['**Kohlenstoffdioxid**', 'in der Luft nur etwa 0,04 Prozent, oft begrenzend'], ['**Temperatur**', 'Optimum oft bei 20 bis 30 °C, wirkt vor allem auf Enzyme'], ['**Wasser**', 'bei Mangel schließen Spaltöffnungen, CO₂ fehlt']] },
      'Am **Lichtkompensationspunkt** nimmt die Pflanze genauso viel Kohlenstoffdioxid auf, wie sie durch Atmung abgibt. **Reelle** Fotosynthese ist die gemessene (**apparente**) plus die Atmung.',
      'Bei Schwachlicht bringt mehr Wärme fast nichts: Die Lichtreaktion begrenzt. Bei Starklicht wirkt Wärme deutlich, weil die Enzyme des Calvin-Zyklus begrenzen.',
      { art: 'merke', text: 'Der Faktor im Minimum begrenzt die Fotosynthese.' },
    ] },
    { titel: 'C₃ und C₄ (erhöhtes Niveau)', teile: [
      'Rubisco bindet neben CO₂ auch O₂. Diese **Fotorespiration** kostet Energie und nimmt bei Hitze zu.',
      { art: 'tabelle', kopf: ['Merkmal', 'C₃-Pflanze', 'C₄-Pflanze'], zeilen: [['Beispiel', 'Weizen, Buche', 'Mais, Hirse, Zuckerrohr'], ['erstes Produkt', 'C₃-Molekül', 'C₄-Molekül (Oxalacetat)'], ['erstes Enzym', 'Rubisco', 'PEP-Carboxylase, sehr hohe Affinität zu CO₂'], ['Ort', 'eine Zellart', 'Fixierung in Mesophyllzellen, Calvin-Zyklus in **Bündelscheidenzellen**'], ['Optimum', 'etwa 15 bis 25 °C', 'etwa 30 bis 40 °C'], ['Wasserbedarf je g Trockenmasse', 'hoch', 'etwa halb so hoch']] },
      'Das Vorfixieren kostet zusätzliches ATP. Deshalb lohnt es sich vor allem bei viel Licht und Wärme. **CAM-Pflanzen** wie Kakteen fixieren CO₂ nachts und führen den Calvin-Zyklus tags durch.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Mehr Licht bedeutet immer mehr Fotosynthese.', richtig: 'Ab der Lichtsättigung begrenzt ein anderer Faktor. Zu viel Licht kann sogar schaden.' },
      { art: 'irrtum', falsch: 'Am Lichtkompensationspunkt gibt es keine Fotosynthese.', richtig: 'Sie läuft genauso schnell wie die Atmung. Nach außen misst man deshalb keinen Gaswechsel.' },
    ] },
  ],
  versuche: [
    { titel: 'Wasserpest unter verschiedenem Licht', frage: 'Wie hängt die Fotosyntheserate von der Lichtstärke ab?', material: ['Wasserpest', 'großes Becherglas', 'Wasser mit etwas Natriumhydrogencarbonat', 'LED-Lampe', 'Lineal', 'Stoppuhr'], schritte: ['Stelle einen frisch schräg angeschnittenen Spross kopfüber ins Glas.', 'Stelle die Lampe in 10 cm Abstand auf und warte 3 Minuten.', 'Zähle die Blasen in einer Minute.', 'Wiederhole mit 20, 30 und 40 cm.', 'Miss auch im Dunkeln (Kontrolle).'], beobachtung: 'Je weiter die Lampe entfernt ist, desto weniger Blasen steigen auf. Im Dunkeln kommen kaum welche.', auswertung: ['Die Blasen enthalten viel Sauerstoff. Weniger Licht senkt die Lichtreaktion. Sehr nahe an der Lampe steigt die Zahl kaum noch, dann begrenzt ein anderer Faktor. Fehler entstehen durch verschieden große Blasen und durch Erwärmung.'], sicherheit: 'Lampe nicht mit nassen Händen anfassen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Der Faktor im Minimum begrenzt die Fotosynthese.'] }] },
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
        { art: 'sortieren', frage: 'C₃ oder C₄?', gruppen: { 'C₃-Pflanze': ['Weizen', 'Buche'], 'C₄-Pflanze': ['Mais', 'Zuckerrohr'] } },
        { art: 'zuordnen', frage: 'Welcher Begriff passt?', paare: [['Rate steigt trotz mehr Licht nicht', 'Lichtsättigung'], ['kein messbarer Gaswechsel', 'Lichtkompensationspunkt'], ['Faktor im Minimum', 'begrenzender Faktor']] },
        { frage: 'Welcher Faktor begrenzt am trüben Wintertag im geheizten Gewächshaus zuerst?', richtig: 'Licht', falsch: ['Temperatur', 'Sauerstoff', 'Schwerkraft'] },
        { frage: 'Welches Enzym fixiert bei C₄-Pflanzen das Kohlenstoffdioxid zuerst?', richtig: 'die PEP-Carboxylase', falsch: ['die Rubisco', 'die ATP-Synthase', 'die Amylase'], erkl: 'Die PEP-Carboxylase arbeitet in den Mesophyllzellen und hat eine sehr hohe Affinität zu Kohlenstoffdioxid.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die gemessene Fotosynthese heißt {apparent}. Addiert man die Atmung, erhält man die {reelle} Fotosynthese.', dazu: ['maximale', 'anaerobe'] },
        { art: 'zuordnen', frage: 'Wie nutzt die Pflanze Kohlenstoffdioxid?', paare: [['C₃-Pflanze', 'direkte Fixierung durch Rubisco'], ['C₄-Pflanze', 'Vorfixierung in getrennten Zellen'], ['CAM-Pflanze', 'Vorfixierung in der Nacht']] },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Ein Blatt nimmt im Licht 12 mg CO₂ pro Stunde auf. Im Dunkeln gibt es 3 mg pro Stunde ab. Wie groß ist die reelle Fotosynthese?', wert: 15, einheit: 'mg/h', tol: 0.001, weg: ['reell = apparent + Atmung', '12 + 3 = 15 mg/h'] },
        { frage: 'Bei Schwachlicht erhöht man die Temperatur von 15 auf 25 °C. Was erwartest du?', richtig: 'Die Fotosyntheserate ändert sich kaum.', falsch: ['Sie verdreifacht sich.', 'Sie sinkt auf null.', 'Sauerstoff wird verbraucht.'] },
        { frage: 'Mais und Weizen stehen zusammen in einem dichten, belichteten Glasbehälter. Nach Tagen stirbt der Weizen zuerst. Warum?', richtig: 'Mais bindet Kohlenstoffdioxid noch bei viel kleinerer Konzentration.', falsch: ['Mais braucht kein Kohlenstoffdioxid.', 'Weizen verträgt kein Licht.', 'Mais gibt ein Gift ab.'] },
        { frage: 'Eine Kaktee öffnet ihre Spaltöffnungen nur nachts. Welchen Nutzen hat das?', richtig: 'Sie verliert bei kühler Nachtluft weniger Wasser.', falsch: ['Sie erhält nachts mehr Licht für die Lichtreaktion.', 'Sie kann den Calvin-Zyklus ganz einsparen.', 'Sie nimmt tagsüber Sauerstoff als Kohlenstoffquelle auf.'], erkl: 'Nachts ist es kühler und die Luft relativ feuchter. Das Gefälle für Wasserdampf ist kleiner.' },
        { art: 'zahl', frage: 'Ein Blatt hat eine reelle Fotosynthese von 20 mg CO₂ je Stunde und atmet 4 mg CO₂ je Stunde. Welche apparente Fotosynthese misst man?', wert: 16, einheit: 'mg/h', tol: 0.001, weg: ['apparent = reell minus Atmung', '20 − 4 = 16 mg/h'] },
        { frage: 'Ein Gemüsebetrieb begast sein helles, warmes Gewächshaus mit Kohlenstoffdioxid. Welche Aussagen treffen zu?', richtig: ['Die Fixierung durch Rubisco wird begünstigt.', 'Die Fotorespiration geht zurück.', 'Bei Mais bringt das weniger als bei Tomaten.'], falsch: ['Auch im Dunkeln steigt nun der Zuckergewinn.', 'Die Lichtsättigung tritt schon ohne Licht ein.'], erkl: 'Tomaten sind C₃-Pflanzen, bei ihnen ist Kohlenstoffdioxid oft begrenzend. C₄-Pflanzen reichern es selbst an.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Gärtner heizt das Gewächshaus im Winter auf 28 °C, der Ertrag bleibt schlecht. Berate ihn mit Fachbegriffen.', muster: 'Im Winter ist Licht der begrenzende Faktor. Wärme beschleunigt vor allem Enzyme, deren Ausgangsstoffe aus der Lichtreaktion fehlen. Zugleich steigt die Atmung und verbraucht Zucker. Besser ist Zusatzlicht, danach Kohlenstoffdioxid und erst dann eine angepasste Temperatur.' },
        { art: 'offen', frage: 'Beurteile, ob C₄-Pflanzen im Klimawandel im Vorteil sind. Nenne ein Argument dafür und eines dagegen.', muster: 'Dafür: Sie haben ein höheres Temperaturoptimum und nutzen Wasser sparsamer, das hilft bei Hitze und Dürre. Dagegen: Ein steigender Gehalt an Kohlenstoffdioxid nützt C₃-Pflanzen stärker, weil bei ihnen CO₂ begrenzt und die Fotorespiration sinkt. Das Ergebnis hängt von Standort, Wasser und Temperatur ab.' },
        { frage: 'Ein Versuch soll den Einfluss der Temperatur auf Wasserpest prüfen. Die Ansätze stehen bei 10, 20 und 30 °C, die Lampe jeweils in 10, 20 und 30 cm Abstand. Was ist der Fehler?', richtig: 'Temperatur und Lichtstärke werden gleichzeitig verändert.', falsch: ['Drei Temperaturen sind für jeden Versuch zu wenige Stufen.', 'Wasserpest darf nur ganz ohne Lichtquelle untersucht werden.', 'Die Temperatur kann die Fotosynthese gar nicht beeinflussen.'], erkl: 'Ändern sich zwei Größen zugleich, lässt sich ein Unterschied keiner von beiden zuordnen.' },
        { frage: 'Eine Schattenpflanze und eine Sonnenpflanze stehen dauerhaft bei sehr schwachem Licht. Warum überlebt eher die Schattenpflanze?', richtig: 'Ihr Kompensationspunkt ist niedriger, sie erzielt eher einen Gewinn.', falsch: ['Ihre Lichtsättigung ist höher, sie nutzt das schwache Licht stärker.', 'Ihre Atmung ist höher, sie bekommt dadurch mehr Energie aus Licht.', 'Sie braucht keine Zellatmung und verliert deshalb keinen Zucker.'], erkl: 'Oberhalb des Kompensationspunkts baut eine Pflanze mehr auf, als sie veratmet. Schattenpflanzen erreichen ihn schon bei wenig Licht.' },
        { art: 'offen', frage: 'Mais und Reis werden bei 35 °C und starker Sonne auf trockenem Boden angebaut. Erkläre, warum Mais weniger unter halb geschlossenen Spaltöffnungen leidet.', muster: 'Bei Trockenheit schließen sich die Spaltöffnungen teilweise, die Kohlenstoffdioxidkonzentration im Blatt sinkt. Die PEP-Carboxylase des Maises bindet CO₂ auch dann noch gut und bindet keinen Sauerstoff. Der Transport als C₄-Verbindung reichert CO₂ in den Bündelscheidenzellen an. Beim Reis als C₃-Pflanze nimmt dagegen die Fotorespiration zu.', punkte: ['Affinität der PEP-Carboxylase', 'Anreicherung in der Bündelscheide', 'Fotorespiration bei C₃', 'Spaltöffnungen'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viel mg CO₂ je dm² und Stunde gibt Blatt A im Dunkeln ab?', wert: 3, einheit: 'mg', tol: 0.001, weg: ['Bei 0 klx liegt Blatt A bei −3. Das negative Vorzeichen steht für die Abgabe.'], bild: M.licht },
        { frage: 'Ab etwa welcher Lichtstärke ist Blatt A lichtgesättigt?', richtig: 'ab etwa 30 klx', falsch: ['ab etwa 5 klx', 'ab etwa 10 klx', 'ab etwa 20 klx'], erkl: 'Zwischen 30 und 40 klx steigt die Aufnahme nicht mehr, sie bleibt bei 18.', bild: M.licht },
        { frage: 'Welche Rate erreicht Art Y bei 400 ppm?', richtig: '65 %', falsch: ['95 %', '35 %', '85 %'], erkl: 'Auf der Kurve von Art Y gehört zu 400 ppm der Wert 65 %.', bild: M.co },
      ],
      mittel: [
        { frage: 'Welches Blatt ist vermutlich ein Schattenblatt?', richtig: 'Blatt B, weil Dunkelatmung und Sättigungswert niedrig sind.', falsch: ['Blatt A, weil es im Dunkeln mehr Kohlenstoffdioxid abgibt.', 'Blatt A, weil es erst bei sehr hellem Licht gesättigt ist.', 'Blatt B, weil es bei 40 klx mehr aufnimmt als Blatt A.'], erkl: 'Schattenblätter atmen wenig, erreichen den Kompensationspunkt früh und sind bald gesättigt.', bild: M.licht },
        { art: 'zahl', frage: 'Berechne die reelle Fotosynthese von Blatt A bei 20 klx.', wert: 17, einheit: 'mg', tol: 0.001, weg: ['Apparente Fotosynthese 14, Atmung 3', '14 + 3 = 17 mg je dm² und Stunde'], bild: M.licht },
        { frage: 'Welche Zuordnung passt zu den Kurven?', richtig: 'Art X ist eine C₄-Pflanze, Art Y eine C₃-Pflanze.', falsch: ['Art X ist eine C₃-Pflanze, Art Y eine C₄-Pflanze.', 'Beide Arten sind C₃-Pflanzen mit gleichem Enzym.', 'Beide Arten sind C₄-Pflanzen mit gleicher Affinität.'], erkl: 'Art X erreicht schon bei wenig Kohlenstoffdioxid fast ihr Maximum. Das passt zur CO₂-Anreicherung bei C₄-Pflanzen.', bild: M.co },
      ],
      schwer: [
        { frage: 'Der CO₂-Gehalt steigt von 400 auf 800 ppm. Welche Folgerungen stützt das Diagramm?', richtig: ['Art Y steigert ihre Rate deutlich stärker als Art X.', 'Bei Art X begrenzt CO₂ bei 400 ppm kaum noch.', 'Der Vorsprung von Art X wird bei diesen Bedingungen kleiner.'], falsch: ['Art Y bildet bei 800 ppm doppelt so viel Biomasse wie bei 400.', 'Art X stellt ab 400 ppm die Fotosynthese ein.'], erkl: 'Art Y steigt von 65 auf 95 %, Art X nur von 95 auf 97 %. Die Biomasse hängt von weiteren Faktoren ab und wurde nicht gemessen.', bild: M.co },
        { frage: 'Ein Blatt A wird 12 Stunden mit 20 klx belichtet und steht 12 Stunden dunkel. Wie viel CO₂ nimmt es je dm² in 24 Stunden netto auf?', richtig: '132 mg', falsch: ['168 mg', '204 mg', '96 mg'], erkl: 'Im Licht sind es 12 · 14 = 168 mg, im Dunkeln gehen 12 · 3 = 36 mg verloren. Netto bleiben 132 mg.', bild: M.licht },
        { art: 'offen', frage: 'Begründe, warum ein Schattenblatt für den Baum trotz niedriger Höchstleistung vorteilhaft ist. Nutze Werte aus dem Diagramm.', muster: 'Bei 5 klx nimmt Blatt B 4 mg auf, Blatt A nur 3 mg. Im Dunkeln verliert B nur 1 mg, A dagegen 3 mg. Im Inneren der Krone herrscht meist wenig Licht, dort arbeitet B wirtschaftlicher. Ein Blatt vom Typ A hätte hohe Aufbau- und Atmungskosten, ohne seine Höchstleistung nutzen zu können.', punkte: ['Werte bei wenig Licht', 'geringe Atmung', 'Standort in der Krone', 'Kosten und Nutzen'], bild: M.licht },
      ] },
  ],
};
