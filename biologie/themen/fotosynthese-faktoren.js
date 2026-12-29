import { aussagen, begriffe } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Ein Blatt nimmt im Licht 12 mg CO₂ pro Stunde auf. Im Dunkeln gibt es 3 mg pro Stunde ab. Wie groß ist die reelle Fotosynthese?', wert: 15, einheit: 'mg/h', tol: 0.001, weg: ['reell = apparent + Atmung', '12 + 3 = 15 mg/h'] },
        { frage: 'Bei Schwachlicht erhöht man die Temperatur von 15 auf 25 °C. Was erwartest du?', richtig: 'Die Fotosyntheserate ändert sich kaum.', falsch: ['Sie verdreifacht sich.', 'Sie sinkt auf null.', 'Sauerstoff wird verbraucht.'] },
        { frage: 'Mais und Weizen stehen zusammen in einem dichten, belichteten Glasbehälter. Nach Tagen stirbt der Weizen zuerst. Warum?', richtig: 'Mais bindet Kohlenstoffdioxid noch bei viel kleinerer Konzentration.', falsch: ['Mais braucht kein Kohlenstoffdioxid.', 'Weizen verträgt kein Licht.', 'Mais gibt ein Gift ab.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Gärtner heizt das Gewächshaus im Winter auf 28 °C, der Ertrag bleibt schlecht. Berate ihn mit Fachbegriffen.', muster: 'Im Winter ist Licht der begrenzende Faktor. Wärme beschleunigt vor allem Enzyme, deren Ausgangsstoffe aus der Lichtreaktion fehlen. Zugleich steigt die Atmung und verbraucht Zucker. Besser ist Zusatzlicht, danach Kohlenstoffdioxid und erst dann eine angepasste Temperatur.' },
        { art: 'offen', frage: 'Beurteile, ob C₄-Pflanzen im Klimawandel im Vorteil sind. Nenne ein Argument dafür und eines dagegen.', muster: 'Dafür: Sie haben ein höheres Temperaturoptimum und nutzen Wasser sparsamer, das hilft bei Hitze und Dürre. Dagegen: Ein steigender Gehalt an Kohlenstoffdioxid nützt C₃-Pflanzen stärker, weil bei ihnen CO₂ begrenzt und die Fotorespiration sinkt. Das Ergebnis hängt von Standort, Wasser und Temperatur ab.' },
        A.berichtige,
      ] },
  ],
};
