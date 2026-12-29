import { aussagen, begriffe, bild } from '../helfer.js';
import { energie } from '../generatoren.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  fluss: tabelle({ titel: 'Energie in einem See in kJ je m² und Jahr', modell: true, kopf: ['Stufe', 'in Biomasse', 'veratmet'], zeilen: [['Algen', '8000', '6000'], ['Kleinkrebse', '800', '1200'], ['Friedfische', '80', '300'], ['Raubfische', '8', '50']] }),
  suk: balken({ titel: 'Artenzahl und Stadien auf einer Ackerbrache', modell: true, y: 'Zahl der Pflanzenarten', namen: ['1 Jahr', '5 Jahre', '15 Jahre', '40 Jahre', '100 Jahre'], reihen: [['Kräuter', [25, 35, 22, 12, 14]], ['Gehölze', [0, 3, 10, 18, 12]]] }),
};
const B = begriffe([
  ['Trophiestufe', 'Ernährungsebene in einem Ökosystem'],
  ['Energieentwertung', 'Umwandlung nutzbarer Energie in nicht mehr nutzbare Wärme'],
  ['Nettoprimärproduktion', 'Biomasse, die nach Abzug der Atmung der Pflanzen bleibt'],
  ['Nitrifikation', 'Oxidation von Ammonium zu Nitrat durch Bakterien'],
  ['Denitrifikation', 'Umwandlung von Nitrat in Stickstoff ohne Sauerstoff'],
  ['Sukzession', 'zeitliche Abfolge von Lebensgemeinschaften an einem Ort'],
  ['Klimaxstadium', 'relativ stabiler Endzustand einer Sukzession'],
  ['Destruenten', 'Lebewesen, die organische Stoffe zu anorganischen abbauen'],
]);
const A = aussagen([
  'Destruenten schließen den Stoffkreislauf.',
  'Energie durchfließt ein Ökosystem nur in eine Richtung.',
  'Knöllchenbakterien binden Stickstoff aus der Luft.',
  'Nitrifizierende Bakterien brauchen Sauerstoff.',
  'Pionierarten verbreiten sich oft weit und wachsen schnell.',
], [
  ['Destruenten führen den Pflanzen die Energie zurück.', 'Sie liefern Mineralstoffe und Kohlenstoffdioxid. Die Energie wird als Wärme frei.'],
  ['Pflanzen nehmen ihren Stickstoff aus der Luft auf.', 'Sie können N₂ nicht nutzen. Sie nehmen Nitrat und Ammonium auf, manche leben mit Knöllchenbakterien.'],
  ['Denitrifikation macht den Boden fruchtbarer.', 'Dem Boden geht Nitrat verloren.'],
  ['Eine Nahrungskette kann beliebig lang sein.', 'Wegen der Energieverluste gibt es meist nur vier bis fünf Stufen.'],
]);
export default {
  einstieg: 'Stoffe laufen im Kreis. Energie nicht: Sie kommt als Licht und geht als Wärme.',
  abschnitte: [
    { titel: 'Energiefluss', teile: [
      { art: 'tabelle', kopf: ['Trophiestufe', 'Beispiel Wald'], zeilen: [['Produzenten', 'Buche, Kräuter'], ['Konsumenten 1. Ordnung', 'Raupe, Reh'], ['Konsumenten 2. Ordnung', 'Kohlmeise'], ['Konsumenten 3. Ordnung', 'Sperber'], ['Destruenten', 'Bakterien, Pilze']] },
      'Von Stufe zu Stufe gelangen nur etwa **10 Prozent** der Energie in neue Biomasse. Der Rest wird veratmet und als Wärme abgegeben (**Energieentwertung**), ausgeschieden oder gar nicht gefressen.',
      { art: 'modul', id: 'nahrungspyramide', titel: 'Energie in der Nahrungskette', text: 'Verändere den Anteil, der weitergegeben wird.' },
      '**Bruttoprimärproduktion** ist alles, was Pflanzen aufbauen. Zieht man ihre Atmung ab, bleibt die **Nettoprimärproduktion** für die anderen.',
      { art: 'merke', text: 'Stoffe werden wiederverwendet, Energie wird entwertet und muss ständig nachgeliefert werden.' },
    ] },
    { titel: 'Kohlenstoffkreislauf', teile: [
      'Fotosynthese bindet Kohlenstoffdioxid, Atmung und Zersetzung setzen es frei. Langzeitspeicher sind Meer, Kalkgestein, Moore, Kohle, Öl und Gas.',
    ] },
    { titel: 'Stickstoffkreislauf (erhöhtes Niveau)', teile: [
      { art: 'tabelle', kopf: ['Schritt', 'Wer', 'Vorgang'], zeilen: [['**Fixierung**', 'Knöllchenbakterien, Cyanobakterien', 'N₂ zu Ammonium'], ['**Ammonifikation**', 'Destruenten', 'Proteine zu Ammonium'], ['**Nitrifikation**', 'Nitrosomonas, dann Nitrobacter', 'Ammonium zu Nitrit zu Nitrat, braucht Sauerstoff'], ['**Assimilation**', 'Pflanzen', 'Nitrat und Ammonium zu Aminosäuren'], ['**Denitrifikation**', 'Bakterien ohne Sauerstoff', 'Nitrat zu N₂']] },
      bild('wurzelknoellchen', 'Wurzelknöllchen eines Schmetterlingsblütlers'),
    ] },
    { titel: 'Ökosysteme verändern sich', teile: [
      '**Sukzession** ist die zeitliche Abfolge von Lebensgemeinschaften an einem Ort: vom Pionierstadium über Folgestadien zum **Klimaxstadium**. Kleine Schwankungen gleicht ein Ökosystem durch **Selbstregulation** aus. Hohe Vielfalt macht es oft widerstandsfähiger.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Destruenten führen den Pflanzen die Energie zurück.', richtig: 'Sie liefern Mineralstoffe und Kohlenstoffdioxid. Die Energie wird als Wärme frei.' },
      { art: 'irrtum', falsch: 'Pflanzen nehmen ihren Stickstoff aus der Luft auf.', richtig: 'Sie können N₂ nicht nutzen. Sie nehmen Nitrat und Ammonium auf, manche leben mit Knöllchenbakterien.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Stoffe werden wiederverwendet, Energie wird entwertet und muss ständig nachgeliefert werden.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne die Nahrungskette.', folge: ['Eiche', 'Raupe', 'Kohlmeise', 'Sperber'] },
        { art: 'zuordnen', frage: 'Welcher Vorgang im Stickstoffkreislauf?', paare: [['N₂ zu Ammonium', 'Fixierung'], ['Ammonium zu Nitrat', 'Nitrifikation'], ['Nitrat zu N₂', 'Denitrifikation'], ['Protein zu Ammonium', 'Ammonifikation']] },
        { art: 'sortieren', frage: 'Stoff oder Energie?', gruppen: { Kreislauf: ['Kohlenstoff', 'Stickstoff'], Einbahnfluss: ['Lichtenergie der Sonne', 'Wärme'] } },
        { frage: 'Welche Lebewesen sind in einem See die Produzenten?', richtig: 'Algen und Wasserpflanzen', falsch: ['Wasserflöhe und Muscheln', 'Hechte und Kormorane', 'Bakterien im Schlamm'], erkl: 'Produzenten bauen durch Fotosynthese organische Stoffe aus anorganischen auf.' },
        { art: 'zuordnen', frage: 'Welche Trophiestufe liegt vor?', paare: [['Gras', 'Produzent'], ['Heuschrecke', 'Konsument 1. Ordnung'], ['Frosch', 'Konsument 2. Ordnung'], ['Ringelnatter', 'Konsument 3. Ordnung']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Aus der Bruttoprimärproduktion entsteht nach Abzug der {Atmung} der Pflanzen die {Nettoprimärproduktion}.', dazu: ['Fotolyse', 'Denitrifikation'] },
        A.eine,
      ],
      mittel: [
        energie(1),
        { frage: 'Staunasser Ackerboden verliert viel Nitrat. Warum?', richtig: 'Ohne Sauerstoff wandeln Bakterien Nitrat in Stickstoff um.', falsch: ['Pflanzen nehmen bei Nässe mehr auf.', 'Nitrat verdampft.', 'Regenwürmer fressen Nitrat.'] },
        { art: 'reihenfolge', frage: 'Ordne die Sukzession auf einer Brache.', folge: ['nackter Boden', 'einjährige Kräuter', 'Gräser und Stauden', 'Sträucher', 'Pionierbäume wie Birke', 'Buchenwald'] },
        { art: 'zahl', frage: 'Pflanzen binden auf einer Fläche 80 000 kJ als Nettoprimärproduktion. Von Stufe zu Stufe werden 10 Prozent weitergegeben. Wie viel Energie erreicht die Konsumenten 2. Ordnung?', wert: 800, einheit: 'kJ', tol: 0.001, weg: ['Konsumenten 1. Ordnung: 80 000 · 0,1 = 8000 kJ', 'Konsumenten 2. Ordnung: 8000 · 0,1 = 800 kJ'] },
        { frage: 'Ein junger Wald bindet mehr Kohlenstoffdioxid, als er abgibt. Ein sehr alter Wald tut das viel weniger. Warum?', richtig: 'Im alten Wald halten sich Aufbau sowie Atmung und Abbau eher die Waage.', falsch: ['Im alten Wald stellen die Bäume die Fotosynthese vollständig ein.', 'Im alten Wald entsteht aus Kohlenstoffdioxid nur noch Sauerstoff.', 'Im alten Wald gibt es keine Destruenten, die Holz zersetzen.'], erkl: 'Wächst die Biomasse kaum noch, wird ungefähr so viel Kohlenstoff frei, wie gebunden wird. Gespeichert bleibt er trotzdem.' },
        { art: 'sortieren', frage: 'Setzt der Vorgang Kohlenstoffdioxid frei oder bindet er es?', gruppen: { bindet: ['Fotosynthese der Algen', 'Wachstum eines Jungwalds'], 'setzt frei': ['Zersetzung von Laub', 'Atmung von Tieren', 'Verbrennen von Erdgas'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Hektar Getreide ernährt weit mehr Menschen direkt als über Rindfleisch. Begründe und nenne einen Fall, in dem Weidetiere sinnvoll sind.', muster: 'Beim Umweg über das Rind gehen rund 90 Prozent der Energie durch Atmung, Wärme und Ausscheidung verloren. Direkt gegessen steht die Energie der ersten Stufe zur Verfügung. Auf Grünland, das sich nicht als Acker eignet, wandeln Rinder für uns unverdauliches Gras in Nahrung um.' },
        { art: 'offen', frage: 'Landwirte bauen Klee vor Weizen an und düngen dann weniger. Erkläre mit dem Stickstoffkreislauf.', muster: 'Klee ist ein Schmetterlingsblütler. Knöllchenbakterien in seinen Wurzeln binden Luftstickstoff. Nach dem Unterpflügen setzen Destruenten Ammonium frei, Nitrifizierer bilden Nitrat. Das nutzt der Weizen. Mineraldünger, dessen Herstellung viel Energie kostet, wird gespart.' },
        { frage: 'Ein Nitratdünger wird durch Ammoniumdünger ersetzt, der Boden ist aber staunass. Welche Aussage zur Nitrifikation trifft zu?', richtig: 'Sie läuft kaum ab, weil die Bakterien Sauerstoff benötigen.', falsch: ['Sie läuft schneller ab, weil Wasser den Sauerstoff ersetzt.', 'Sie läuft gleich ab, weil Bakterien keinen Sauerstoff nutzen.', 'Sie läuft rückwärts ab, weil Pflanzen Nitrat ausscheiden.'], erkl: 'Nitrifizierende Bakterien oxidieren Ammonium nur mit Sauerstoff. In staunassen Böden ist er knapp.' },
        { frage: 'In einem Versuch liegt Laub in Netzbeuteln im Waldboden. Grobe Maschen lassen Regenwürmer durch, feine nicht. Welche Aussagen sind richtig?', richtig: ['Der Vergleich prüft den Einfluss größerer Bodentiere.', 'Beide Beutel müssen gleich viel Laub derselben Art enthalten.', 'Schwindet Laub auch im feinen Netz, wirken kleine Destruenten.'], falsch: ['Im feinen Netz kann überhaupt kein Laub abgebaut werden.', 'Der Versuch misst direkt die Menge des entstandenen Nitrats.'], erkl: 'Nur die Maschenweite soll sich unterscheiden, kleine Destruenten gelangen auch durch feine Maschen. Gemessen wird der Masseverlust des Laubs, nicht Nitrat.' },
        { art: 'offen', frage: 'Ein Reh frisst Pflanzen mit 1000 kJ. 600 kJ verlassen den Körper unverdaut, 340 kJ werden veratmet. Ermittle den Anteil für neue Biomasse und erkläre, warum ein Vogel gleicher Nahrungsmenge oft noch weniger aufbaut.', muster: 'Für neue Biomasse bleiben 1000 minus 600 minus 340, also 60 kJ oder 6 Prozent. Das Reh ist homoiotherm und veratmet viel für die Körperwärme. Vögel haben als kleine, gleichwarme und sehr aktive Tiere einen besonders hohen Energieumsatz je Gramm, vor allem durch Flug und Wärmeverlust. Daher bleibt weniger für Wachstum.', punkte: ['60 kJ oder 6 Prozent', 'Atmung und Wärme', 'homoiotherm', 'hoher Umsatz kleiner Tiere'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welche Stufe speichert die meiste Energie in Biomasse?', richtig: 'die Algen', falsch: ['die Kleinkrebse', 'die Friedfische', 'die Raubfische'], erkl: 'Die Algen stehen als Produzenten am Anfang und erreichen 8000 kJ.', bild: M.fluss },
        { art: 'zahl', frage: 'Wie viel kJ veratmen die Friedfische je m² und Jahr?', wert: 300, einheit: 'kJ', tol: 0.001, weg: ['Der Wert steht in der Spalte veratmet bei den Friedfischen.'], bild: M.fluss },
        { frage: 'Wann ist die Zahl der Gehölzarten am höchsten?', richtig: 'nach 40 Jahren', falsch: ['nach 5 Jahren', 'nach 15 Jahren', 'nach 100 Jahren'], erkl: 'Bei 40 Jahren sind 18 Gehölzarten eingetragen.', bild: M.suk },
      ],
      mittel: [
        { art: 'zahl', frage: 'Wie viel Prozent der Energie in der Biomasse der Algen finden sich in der Biomasse der Kleinkrebse wieder?', wert: 10, einheit: '%', tol: 0.001, weg: ['800 : 8000 = 0,1', 'das sind 10 %'], bild: M.fluss },
        { art: 'zahl', frage: 'Wie viele Pflanzenarten aus Kräutern und Gehölzen zusammen gibt es nach 15 Jahren?', wert: 32, einheit: 'Arten', tol: 0.001, weg: ['Kräuter 22 und Gehölze 10', '22 + 10 = 32'], bild: M.suk },
        { frage: 'Welche Deutung erklärt den Rückgang der Kräuterarten zwischen 5 und 40 Jahren?', richtig: 'Gehölze beschatten den Boden, lichtbedürftige Arten fallen aus.', falsch: ['Gehölze setzen Licht frei, deshalb keimen weniger Kräuterarten.', 'Die Destruenten verschwinden, deshalb wachsen mehr Pionierarten.', 'Kräuter wandeln sich mit dem Alter selbst in Gehölze um.'], erkl: 'Mit den Sträuchern und Bäumen ändert sich vor allem das Lichtangebot am Boden.', bild: M.suk },
      ],
      schwer: [
        { frage: 'Welche Folgerungen sind mit den Werten vereinbar?', richtig: ['Raubfische erhalten nur einen winzigen Teil der Algenenergie.', 'Die Kleinkrebse veratmen mehr, als sie in Biomasse festlegen.', 'Eine weitere Räuberstufe hätte sehr wenig Energie zur Verfügung.'], falsch: ['Die veratmete Energie steht den Algen erneut zur Verfügung.', 'Raubfische nutzen 8000 kJ der Algen vollständig.'], erkl: 'Veratmete Energie wird als Wärme frei und kann nicht wieder für die Fotosynthese genutzt werden.', bild: M.fluss },
        { frage: 'Ein Gutachten sagt: „Je älter die Fläche, desto mehr Pflanzenarten.“ Was zeigen die Daten?', richtig: 'Falsch, die Gesamtzahl sinkt ab den mittleren Stadien wieder.', falsch: ['Richtig, die Gesamtzahl steigt in jedem Zeitabschnitt an.', 'Richtig, denn die Gehölzarten nehmen bis zum Ende zu.', 'Falsch, die Gesamtzahl bleibt in allen Stadien gleich.'], erkl: 'Die Summen lauten 25, 38, 32, 30 und 26. Nach einem frühen Höchstwert nimmt die Zahl ab.', bild: M.suk },
        { art: 'offen', frage: 'Begründe, warum die Energiemenge die Zahl der Trophiestufen begrenzt und was das für die Fischerei auf Raubfische bedeutet.', muster: 'Jede Stufe veratmet viel und scheidet Teile aus, deshalb erreicht die nächste nur einen kleinen Bruchteil, hier von 8000 auf 800, 80 und 8 kJ. Für eine fünfte Stufe bliebe zu wenig, um eine lebensfähige Population zu ernähren. Raubfische liefern je Fläche wenig Ertrag, ihre Bestände sind klein und leicht zu überfischen. Die Nutzung tieferer Stufen liefert mehr Energie, greift aber den Räubern die Nahrung weg.', punkte: ['Verluste durch Atmung', 'etwa 10 Prozent', 'kleine Bestände', 'Abwägung bei der Nutzung'], bild: M.fluss },
      ] },
  ],
};
