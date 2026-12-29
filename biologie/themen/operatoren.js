import { aussagen, begriffe } from '../helfer.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  wert: linien({ titel: 'Fotosyntheserate bei steigender Lichtstärke', modell: true, x: 'Lichtstärke in Tausend Lux', y: 'Rate in rel. Einheiten', reihen: [['Buche', [[0, -2], [5, 10], [10, 18], [20, 24], [30, 25], [40, 25]]]] }),
  antwort: tabelle({ titel: 'Drei Antworten auf „Beschreibe die Kurve“', kopf: ['Person', 'Antwort'], zeilen: [['Ada', 'Die Rate steigt von −2 auf 25 und bleibt ab 30 gleich.'], ['Ben', 'Licht liefert Energie für die Primärreaktion.'], ['Cem', 'Die Kurve geht hoch.']] }),
};
const B = begriffe([
  ['Operator', 'Verb, das die geforderte Leistung in einer Aufgabe festlegt'],
  ['beurteilen', 'ein Sachurteil mit fachlichen Kriterien begründen'],
  ['bewerten', 'ein Werturteil mit Bezug auf Werte und Normen begründen'],
  ['erläutern', 'mit Beispielen oder Zusatzinformationen verständlich machen'],
  ['auswerten', 'Daten in Zusammenhang bringen und Schlüsse ziehen'],
  ['Basiskonzept', 'Grundprinzip, das viele biologische Themen verbindet'],
]);
const A = aussagen([
  'Beim Operator „nennen“ genügt eine Aufzählung ohne Begründung.',
  'Beim Diskutieren stellt man Argumente gegenüber.',
  'Beurteilen verlangt ein begründetes Sachurteil.',
  'Zu einer guten Beschreibung eines Diagramms gehören konkrete Werte.',
], [
  ['Beim Vergleichen genügt es, die Unterschiede zu nennen.', 'Auch Gemeinsamkeiten gehören dazu.'],
  ['„Beschreiben“ und „erklären“ verlangen dasselbe.', 'Beschreiben gibt wieder, was ist. Erklären führt es auf Ursachen zurück.'],
  ['Beim Bewerten zählt nur die eigene Meinung.', 'Das Werturteil muss begründet sein und Werte offenlegen.'],
  ['Eine Skizze darf keine Beschriftung haben.', 'Beschriftungen machen eine Skizze erst verständlich.'],
]);
export default {
  einstieg: 'Was ein Operator verlangt und wie du Material in einer Klausur nutzt.',
  abschnitte: [
    { titel: 'Was der Operator verlangt', teile: [
      { art: 'tabelle', kopf: ['Operator', 'Das ist gefragt'], zeilen: [['nennen', 'ohne Erläuterung aufzählen'], ['beschreiben', 'mit Fachsprache wiedergeben, noch nicht erklären'], ['vergleichen', 'Gemeinsamkeiten und Unterschiede herausarbeiten'], ['erklären', 'auf Regeln, Gesetzmäßigkeiten oder Ursachen zurückführen'], ['erläutern', 'verständlich machen, mit Beispielen oder Zusatzinformationen'], ['auswerten', 'Daten in Zusammenhang bringen und Schlüsse ziehen'], ['Hypothese aufstellen', 'begründete, prüfbare Vermutung formulieren'], ['diskutieren', 'Argumente gegenüberstellen und abwägen'], ['beurteilen', 'Sachurteil mit fachlichen Kriterien begründen'], ['bewerten', 'Werturteil mit Bezug auf Werte und Normen begründen']] },
      { art: 'merke', text: 'Beurteilen fragt: Ist das fachlich richtig oder sinnvoll? Bewerten fragt: Ist das gut oder vertretbar?' },
    ] },
    { titel: 'In fünf Schritten zur Lösung', teile: [
      { art: 'liste', nummern: true, punkte: ['Operator und Thema unterstreichen', 'Material sichten: Titel, Achsen, Einheiten, Legende', 'Fachbegriffe sammeln, die zum Thema passen', 'Antwort ordnen: erst Befund mit Werten, dann Erklärung', 'Prüfen, ob jede Teilaufgabe beantwortet ist'] },
    ] },
    { titel: 'Material wirklich benutzen', teile: [
      '„Die Rate steigt“ ist zu ungenau. Besser: „Die Rate steigt von 5 auf 40 Einheiten, wenn die Temperatur von 10 auf 30 °C zunimmt.“ Verweise auf das Material, etwa mit „siehe M2“.',
    ] },
    { titel: 'Basiskonzepte als roter Faden', teile: [
      { art: 'tabelle', kopf: ['Basiskonzept', 'Beispiel'], zeilen: [['Struktur und Funktion', 'Schlüssel-Schloss-Prinzip beim Enzym'], ['Stoff- und Energieumwandlung', 'ATP koppelt Reaktionen'], ['Information und Kommunikation', 'Hormone und Transmitter'], ['Steuerung und Regelung', 'negative Rückkopplung beim Blutzucker'], ['individuelle und evolutive Entwicklung', 'Selektion verändert Allelfrequenzen']] },
      { art: 'beispiel', aufgabe: '„Erläutere die Bedeutung der Oberflächenvergrößerung an zwei Beispielen.“ Wie gehst du vor?', schritte: ['Operator: Erläutern verlangt Verständlichkeit und Beispiele, eine Aufzählung genügt nicht.', 'Prinzip: Eine große Oberfläche ermöglicht mehr Stoffaustausch in gleicher Zeit.', 'Beispiele: Lungenbläschen für den Gasaustausch, innere Mitochondrienmembran mit viel Platz für die Atmungskette.', 'Bezug: Nenne bei jedem Beispiel Struktur und Funktion.'] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: '„Beschreiben“ und „erklären“ verlangen dasselbe.', richtig: 'Beschreiben gibt wieder, was ist. Erklären führt es auf Ursachen zurück.' },
      { art: 'irrtum', falsch: 'Beim Bewerten zählt nur die eigene Meinung.', richtig: 'Das Werturteil muss begründet sein und Werte offenlegen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Beurteilen fragt: Ist das fachlich richtig oder sinnvoll? Bewerten fragt: Ist das gut oder vertretbar?'] }] },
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
        { art: 'zuordnen', frage: 'Ordne die Operatoren zu.', paare: [['nennen', 'ohne Erläuterung aufzählen'], ['vergleichen', 'Gemeinsames und Unterschiede zeigen'], ['erklären', 'auf Ursachen zurückführen'], ['bewerten', 'Werturteil begründen']] },
        { frage: 'Was verlangt „diskutieren“?', richtig: 'Argumente gegenüberstellen und abwägen', falsch: ['alle Fachbegriffe alphabetisch ordnen', 'eine Kurve möglichst genau zeichnen', 'einen einzelnen Begriff nennen'], erkl: 'Verschiedene Standpunkte gehören dazu, ebenso eine Abwägung.' },
        { frage: 'Welcher Operator verlangt die kürzeste Antwort?', richtig: 'nennen', falsch: ['erläutern', 'diskutieren', 'beurteilen'], erkl: 'Beim Nennen genügt eine Aufzählung.' },
        A.eine,
      ],
      mittel: [
        { art: 'sortieren', frage: 'Sachurteil oder Werturteil?', gruppen: { Sachurteil: ['Das Modell passt zu den Messwerten.', 'Die Stichprobe ist zu klein.'], Werturteil: ['Tierversuche sind nur bei schweren Krankheiten vertretbar.', 'Artenschutz ist wichtiger als der Ertrag.'] } },
        { art: 'reihenfolge', frage: 'Du sollst ein Diagramm auswerten. Bringe die Schritte in eine sinnvolle Reihenfolge.', folge: ['Achsen und Einheiten erfassen', 'Verlauf mit Werten beschreiben', 'Verlauf fachlich erklären', 'Schluss auf die Fragestellung ziehen'] },
        { art: 'zuordnen', frage: 'Ordne jedem Beispiel ein Basiskonzept zu.', paare: [['Insulin senkt den Blutzucker', 'Steuerung und Regelung'], ['Hormon bindet am Rezeptor der Zielzelle', 'Information und Kommunikation'], ['ATP treibt die Ionenpumpe an', 'Stoff- und Energieumwandlung'], ['Birkenspanner wird dunkler', 'evolutive Entwicklung']] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Eine Aufgabe lautet: „Bewerte den Einsatz von Gene Drives gegen Malariamücken.“ Skizziere den Aufbau deiner Antwort.', muster: 'Zuerst kurz das Verfahren und die fachlichen Fakten nennen. Dann Argumente dafür, etwa weniger Malariatote, und dagegen, etwa unklare Folgen im Ökosystem und fehlende Rückholbarkeit. Zu jedem Argument den Wert benennen, zum Beispiel Gesundheit, Natur oder Vorsorge. Danach abwägen und ein begründetes Urteil fällen.', punkte: ['Fakten zuerst', 'Argumente dafür und dagegen', 'Werte benannt', 'begründetes Urteil'] },
        { frage: '„Erkläre, warum Ausdauersportler in großer Höhe trainieren.“ Was gehört in eine volle Antwort?', richtig: 'Sauerstoffmangel, EPO, mehr Erythrozyten und die Folge für die Ausdauer', falsch: ['eine Liste bekannter Sportler mit ihren Erfolgen und allen ihren Trainingsorten', 'eine moralische Bewertung von Doping und seinen Folgen für den Spitzensport', 'eine genaue Beschreibung von Landschaft, Wetter und Unterkunft in großer Höhe'], erkl: 'Erklären heißt, die Kette aus Ursache und Wirkung darzustellen.' },
        { frage: 'Welche Antwortteile passen zu „Beurteile die Aussagekraft des Versuchs“?', richtig: ['Die Kontrolle ohne Wirkstoff fehlt.', 'Mit drei Pflanzen ist die Stichprobe zu klein.'], falsch: ['Der Versuch macht im Unterricht viel Spaß.', 'Solche Versuche sollten grundsätzlich verboten werden.'], erkl: 'Gefragt ist ein Sachurteil mit fachlichen Kriterien.' },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Ab welcher gezeigten Lichtstärke ändert sich die Rate nicht mehr?', richtig: '30 Tausend Lux', falsch: ['5 Tausend Lux', '10 Tausend Lux', '20 Tausend Lux'], erkl: 'Bei 30 und 40 Tausend Lux beträgt die Rate jeweils 25.', bild: M.wert },
        { art: 'zahl', frage: 'Wie groß ist die Rate bei 10 Tausend Lux?', wert: 18, einheit: 'rel. Einheiten', tol: 0.0556, weg: ['Der Punkt über 10 liegt bei 18'], bild: M.wert },
        { frage: 'Wer beschreibt die Kurve am besten?', richtig: 'Ada', falsch: ['Ben', 'Cem', 'alle gleich gut'], erkl: 'Ada nennt den Verlauf mit konkreten Werten.', bild: M.antwort },
      ],
      mittel: [
        { frage: 'Warum erfüllt Bens Antwort den Operator nicht?', richtig: 'Ben erklärt, statt den Verlauf zu beschreiben.', falsch: ['Ben nennt eine fachlich falsche Ursache.', 'Ben schreibt zu ausführlich über Werte.', 'Ben bewertet die Pflanze moralisch.'], erkl: 'Die Aussage stimmt fachlich, gefragt war aber der Verlauf.', bild: M.antwort },
        { frage: 'Was fehlt in Cems Antwort vor allem?', richtig: 'Achsenbezug, Werte und die Sättigung', falsch: ['eine persönliche Meinung', 'eine chemische Gleichung', 'der Name der Pflanzenfamilie'], erkl: 'Eine Beschreibung nennt Größen, Werte und besondere Abschnitte.', bild: M.antwort },
        { frage: 'Welche Formulierung beschreibt nur und erklärt nicht?', richtig: 'Ab 30 Tausend Lux bleibt die Rate bei 25.', falsch: ['Bei Dunkelheit findet nur Zellatmung statt.', 'Das Licht regt das Chlorophyll an.', 'Ab 30 begrenzt ein anderer Faktor.'], erkl: 'Die übrigen Sätze nennen Ursachen oder deuten den Verlauf.', bild: M.wert },
      ],
      schwer: [
        { art: 'offen', frage: 'Werte das Diagramm aus.', muster: 'Mit steigender Lichtstärke nimmt die Rate von −2 im Dunkeln auf 25 bei 30 Tausend Lux zu, zunächst stark, dann schwächer. Danach bleibt sie gleich. Im Dunkeln überwiegt die Zellatmung. Bei wenig Licht begrenzt das Licht die Primärreaktionen. In der Sättigung begrenzt ein anderer Faktor, etwa Kohlenstoffdioxid oder Temperatur.', punkte: ['Verlauf mit Werten', 'negativer Wert durch Zellatmung', 'Licht als begrenzender Faktor', 'Sättigung und anderer Faktor'], bild: M.wert },
        { frage: 'Aufgabe: „Stelle eine Hypothese auf, warum die Rate ab 30 Tausend Lux nicht mehr steigt.“ Welche Antwort passt?', richtig: 'Wahrscheinlich begrenzt das CO₂-Angebot, mehr CO₂ müsste die Rate erhöhen.', falsch: ['Die Rate bleibt ab 30 Tausend Lux bei 25 relativen Einheiten.', 'Die Pflanze möchte vermutlich ab dieser Helligkeit keine weitere Energie mehr aufnehmen.', 'Buchen sind für die Forstwirtschaft vermutlich deshalb besonders wertvolle Bäume.'], erkl: 'Die Hypothese nennt eine Ursache und eine prüfbare Folge.', bild: M.wert },
        { art: 'offen', frage: 'Verbessere Cems Antwort und begründe deine Änderungen.', muster: 'Zum Beispiel: „Mit zunehmender Lichtstärke steigt die Fotosyntheserate von −2 auf 25 relative Einheiten und bleibt ab 30 Tausend Lux konstant.“ Die Antwort nennt nun beide Größen, konkrete Werte und die Sättigung. Eine Erklärung fehlt absichtlich, weil nur eine Beschreibung verlangt ist.', punkte: ['Größen genannt', 'Werte genannt', 'Sättigung genannt', 'keine Erklärung'], bild: M.antwort },
      ] },
  ],
};
