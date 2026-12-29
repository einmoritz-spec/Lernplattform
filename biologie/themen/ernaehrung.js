import { aussagen, begriffe } from '../helfer.js';
import { naehrwert } from '../generatoren.js';
const B = begriffe([
  ['Nährstoffe', 'Kohlenhydrate, Fette und Proteine'],
  ['Kohlenhydrate', 'Zucker und Stärke, liefern schnell Energie'],
  ['Proteine', 'Eiweiße, Baustoffe für Muskeln, Enzyme und Abwehrstoffe'],
  ['Vitamine', 'Stoffe, die der Körper in kleinen Mengen braucht und meist nicht selbst herstellt'],
  ['Ballaststoffe', 'unverdauliche Pflanzenstoffe, die den Darm anregen'],
  ['Grundumsatz', 'Energiebedarf des Körpers bei völliger Ruhe'],
  ['Leistungsumsatz', 'zusätzlicher Energiebedarf bei Tätigkeiten'],
  ['Biuret-Probe', 'Nachweis von Proteinen durch Violettfärbung'],
]);
const A = aussagen([
  'Fett liefert pro Gramm mehr Energie als Kohlenhydrate.',
  'Proteine sind wichtige Baustoffe des Körpers.',
  'Auch im Schlaf verbraucht der Körper Energie.',
  'Ballaststoffe regen den Darm an.',
  'Die Biuret-Probe weist Proteine nach.',
], [
  ['Fett macht grundsätzlich krank.', 'Der Körper braucht Fette, zum Beispiel für Zellmembranen und um Vitamine aufzunehmen. Es kommt auf Menge und Art an.'],
  ['Vitamine geben Energie.', 'Vitamine liefern keine Energie. Sie helfen aber bei vielen Vorgängen im Körper.'],
  ['Brauner Zucker ist viel gesünder als weißer.', 'Beide bestehen fast nur aus Zucker, der Unterschied ist winzig.'],
  ['Mit Lugolscher Lösung weist man Glucose nach.', 'Sie färbt Stärke blauschwarz. Glucose zeigt ein Teststreifen an.'],
]);
export default {
  einstieg: 'Aus einem Käsebrot wird Bewegung, Wärme und ein Stück von dir selbst.',
  abschnitte: [
    { titel: 'Was in der Nahrung steckt', teile: [
      { art: 'tabelle', kopf: ['Stoff', 'Aufgabe', 'Reich daran sind'], zeilen: [['Kohlenhydrate', 'liefern schnell Energie', 'Brot, Nudeln, Kartoffeln, Obst'], ['Fette', 'liefern viel Energie, Baustoff der Zellmembran', 'Öl, Butter, Nüsse'], ['Proteine (Eiweiße)', 'Baustoff für Muskeln, Enzyme, Abwehrstoffe', 'Fleisch, Fisch, Eier, Bohnen, Milch'], ['Vitamine und Mineralstoffe', 'in kleinen Mengen lebenswichtig', 'Gemüse, Obst, Milch'], ['Ballaststoffe', 'unverdaulich, regen den Darm an', 'Vollkorn, Gemüse'], ['Wasser', 'Lösungs- und Transportmittel, kühlt', 'Getränke, Obst']] },
      'Kohlenhydrate, Fette und Proteine sind die **Nährstoffe**. Kohlenhydrate und Proteine liefern je etwa 17 kJ pro Gramm, Fette etwa 37 kJ.',
    ] },
    { titel: 'Wie viel Energie braucht der Körper?', teile: [
      'Der **Grundumsatz** ist die Energie, die der Körper bei völliger Ruhe braucht, etwa für Herzschlag, Atmung und Wärme. Dazu kommt der **Leistungsumsatz** für jede Tätigkeit. Wer dauerhaft mehr aufnimmt, als er verbraucht, speichert Fett.',
      { art: 'beispiel', aufgabe: 'Ein Müsliriegel enthält 15 g Kohlenhydrate, 2 g Protein und 5 g Fett. Wie viel Energie liefert er?', schritte: ['Kohlenhydrate: $15 \\cdot 17\\,\\text{kJ} = 255\\,\\text{kJ}$', 'Protein: $2 \\cdot 17\\,\\text{kJ} = 34\\,\\text{kJ}$', 'Fett: $5 \\cdot 37\\,\\text{kJ} = 185\\,\\text{kJ}$', 'Zusammen: $474\\,\\text{kJ}$'] },
    ] },
    { titel: 'Ausgewogen essen', teile: [
      'Die Deutsche Gesellschaft für Ernährung empfiehlt, zu mindestens drei Vierteln Pflanzliches zu essen: täglich fünf Portionen Obst und Gemüse, Vollkorn, Hülsenfrüchte und Nüsse. Dazu kommen wenig Fleisch und Zucker und etwa 1,5 Liter Wasser am Tag. Wer sich **vegan** ernährt, muss Vitamin B12 ergänzen.',
      'Wer ständig ans Essen denkt, sich zu dick fühlt oder heimlich isst, kann an einer **Essstörung** leiden. Das ist eine Krankheit, die man behandeln kann. Wichtig ist, früh mit jemandem zu sprechen.',
      { art: 'merke', text: 'Nährstoffe liefern Energie und Baustoffe. Vitamine, Mineralstoffe, Ballaststoffe und Wasser liefern keine nutzbare Energie oder kaum welche, sind aber unentbehrlich.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Fett macht grundsätzlich krank.', richtig: 'Der Körper braucht Fette, zum Beispiel für Zellmembranen und um Vitamine aufzunehmen. Es kommt auf Menge und Art an.' },
      { art: 'irrtum', falsch: 'Vitamine geben Energie.', richtig: 'Vitamine liefern keine Energie. Sie helfen aber bei vielen Vorgängen im Körper.' },
    ] },
  ],
  versuche: [
    { titel: 'Nährstoffe nachweisen', frage: 'Welche Nährstoffe enthalten Brot, Traubensaft, Eiklar und Milch?', material: ['Proben in Wasser', 'Lugolsche Lösung', 'Glucose-Teststreifen', 'Natronlauge (verdünnt)', 'Kupfersulfatlösung (verdünnt)', 'Reagenzgläser', 'Pipetten'], schritte: ['Stärke: Gib einen Tropfen Lugolsche Lösung auf die Probe.', 'Glucose: Tauche einen Teststreifen kurz ein und vergleiche die Farbe mit der Skala.', 'Protein (Biuret-Probe): Gib zur Probe gleich viel verdünnte Natronlauge und einige Tropfen Kupfersulfatlösung.', 'Führe jeden Nachweis auch mit reinem Wasser durch.', 'Trage die Ergebnisse in eine Tabelle ein.'], beobachtung: 'Brot wird mit Lugolscher Lösung blauschwarz. Der Teststreifen verfärbt sich beim Traubensaft. Eiklar und Milch werden bei der Biuret-Probe violett. Wasser zeigt keine Farbänderung.', auswertung: ['Brot enthält Stärke, Traubensaft Glucose, Eiklar und Milch enthalten Protein. Die Wasserprobe ist die Kontrolle.'], sicherheit: 'Natronlauge ätzt, Kupfersulfat ist gesundheits- und umweltschädlich. Schutzbrille und Handschuhe tragen, Reste in den Sammelbehälter geben. Proben nicht essen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Nährstoffe liefern Energie und Baustoffe. Vitamine, Mineralstoffe, Ballaststoffe und Wasser liefern keine nutzbare Energie oder kaum welche, sind aber unentbehrlich.'] }] },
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
        { art: 'zuordnen', frage: 'Womit weist man den Stoff nach?', paare: [['Stärke', 'Lugolsche Lösung'], ['Glucose', 'Teststreifen'], ['Protein', 'Biuret-Probe'], ['Fett', 'Fettfleckprobe']] },
        { art: 'sortieren', frage: 'Nährstoff oder nicht?', gruppen: { 'Nährstoff': ['Stärke', 'Fett', 'Protein'], 'kein Nährstoff': ['Vitamin C', 'Calcium', 'Ballaststoffe'] } },
        { frage: 'Welcher Nährstoff liefert pro Gramm am meisten Energie?', richtig: 'Fett', falsch: ['Stärke', 'Protein', 'Zucker'] },
        A.eine,
      ],
      mittel: [
        naehrwert(1),
        { frage: 'Eine Probe wird mit Lugolscher Lösung nicht dunkel, bei der Biuret-Probe aber violett. Was könnte es sein?', richtig: 'Eiklar', falsch: ['Kartoffel', 'Reis', 'Apfelsaft'] },
        { frage: 'Welche Lebensmittel enthalten viel pflanzliches Protein?', richtig: ['Linsen', 'Erbsen', 'Sojabohnen'], falsch: ['Gurke', 'Apfel'] },
        A.mehrere,
      ],
      schwer: [
        naehrwert(2),
        { art: 'offen', frage: 'Zwei gleich alte, gleich schwere Personen essen das Gleiche, aber nur eine nimmt zu. Nenne zwei biologische Gründe.', muster: 'Sie können sich unterschiedlich viel bewegen, dann ist der Leistungsumsatz verschieden. Auch der Grundumsatz ist verschieden, zum Beispiel hängt er von der Muskelmasse, vom Geschlecht, von Erbanlagen und von Hormonen ab.' },
        { art: 'offen', frage: 'Eine Freundin isst mittags nur noch Reiswaffeln, weil sie im Internet einem Fitness-Kanal folgt. Beurteile diese Ernährung.', muster: 'Reiswaffeln enthalten fast nur Stärke. Es fehlen Proteine zum Aufbau, lebenswichtige Fette, Vitamine und Mineralstoffe. In der Wachstumszeit ist das besonders ungünstig. Außerdem kann dauerndes Einschränken in eine Essstörung führen. Man sollte sie ruhig darauf ansprechen und Hilfe anbieten.' },
        A.berichtige,
      ] },
  ],
};
