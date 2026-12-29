import { aussagen, begriffe } from '../helfer.js';
import { naehrwert } from '../generatoren.js';
import * as S from '../schemata.js';
import { tabelle } from '../diagramm.js';
const M = {
  inhalt: tabelle({ titel: 'Nährstoffe in 100 g Lebensmittel (gerundet)', modell: true, kopf: ['Lebensmittel', 'Protein', 'Fett', 'Kohlenhydrate'], zeilen: [['Linsen, roh', '24 g', '2 g', '50 g'], ['Vollkornbrot', '8 g', '2 g', '40 g'], ['Butter', '1 g', '82 g', '1 g'], ['Apfel', '0 g', '0 g', '12 g']] }),
};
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
      { art: 'bild', ...S.teller, unterschrift: 'Was täglich auf den Teller gehört, ungefähre Anteile' },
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
        { frage: 'Welcher Stoff ist ein Ballaststoff, den der Körper nicht verdauen kann?', richtig: 'Zellulose', falsch: ['Stärke', 'Traubenzucker', 'Eiklar'], erkl: 'Zellulose aus pflanzlichen Zellwänden regt den Darm an.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Der Energiebedarf bei völliger Ruhe heißt {Grundumsatz}. Die zusätzliche Energie für Tätigkeiten heißt {Leistungsumsatz}.', dazu: ['Nährwert', 'Stoffwechsel'] },
        { art: 'zuordnen', frage: 'Worin steckt besonders viel von dem Stoff?', paare: [['Kohlenhydrate', 'Nudeln'], ['Fett', 'Rapsöl'], ['Protein', 'Hühnerei'], ['Vitamin C', 'Paprika']] },
        { frage: 'Welches Lebensmittel der Tabelle enthält am meisten Protein je 100 g?', richtig: 'Linsen', falsch: ['Vollkornbrot', 'Butter', 'Apfel'], erkl: 'Bei den Linsen stehen 24 g Protein.', bild: M.inhalt },
        A.eine,
      ],
      mittel: [
        naehrwert(1),
        { frage: 'Eine Probe wird mit Lugolscher Lösung nicht dunkel, bei der Biuret-Probe aber violett. Was könnte es sein?', richtig: 'Eiklar', falsch: ['Kartoffel', 'Reis', 'Apfelsaft'] },
        { frage: 'Welche Lebensmittel enthalten viel pflanzliches Protein?', richtig: ['Linsen', 'Erbsen', 'Sojabohnen'], falsch: ['Gurke', 'Apfel'] },
        { art: 'zahl', frage: 'Ein Becher Joghurt enthält 6 g Protein, 8 g Kohlenhydrate und 3 g Fett. Wie viel Energie liefert er?', wert: 349, einheit: 'kJ', tol: 0.0029, weg: ['6 · 17 kJ + 8 · 17 kJ + 3 · 37 kJ', '102 kJ + 136 kJ + 111 kJ = 349 kJ'] },
        { frage: 'Jonas isst vor einem Lauf eine Banane statt einer Handvoll Nüsse. Warum ist das sinnvoll?', richtig: 'Ihre Kohlenhydrate stehen schneller bereit.', falsch: ['Ihre Fette stehen dem Körper schneller bereit.', 'Sie enthält je Gramm mehr Energie als Nüsse.', 'Sie liefert mehr Baustoffe für neue Muskeln.'], erkl: 'Nüsse enthalten viel Fett, das langsamer verdaut und genutzt wird.' },
        { frage: 'Welche Mahlzeit enthält Kohlenhydrate, Protein und Ballaststoffe in nennenswerter Menge?', richtig: ['Vollkornbrot mit Quark und Gurke', 'Linseneintopf mit Kartoffeln'], falsch: ['ein Glas Cola', 'ein Löffel Öl', 'eine Scheibe gekochter Schinken'], erkl: 'Cola liefert fast nur Zucker, Öl nur Fett und Schinken kaum Kohlenhydrate und keine Ballaststoffe.' },
        { art: 'zahl', frage: 'Wie viel Energie liefern die Kohlenhydrate in 200 g Vollkornbrot?', wert: 1360, einheit: 'kJ', tol: 0.0037, weg: ['200 g Brot enthalten 80 g Kohlenhydrate.', '80 · 17 kJ = 1360 kJ'], bild: M.inhalt },
        A.mehrere,
      ],
      schwer: [
        naehrwert(2),
        { art: 'offen', frage: 'Zwei gleich alte, gleich schwere Personen essen das Gleiche, aber nur eine nimmt zu. Nenne zwei biologische Gründe.', muster: 'Sie können sich unterschiedlich viel bewegen, dann ist der Leistungsumsatz verschieden. Auch der Grundumsatz ist verschieden, zum Beispiel hängt er von der Muskelmasse, vom Geschlecht, von Erbanlagen und von Hormonen ab.' },
        { art: 'offen', frage: 'Eine Freundin isst mittags nur noch Reiswaffeln, weil sie im Internet einem Fitness-Kanal folgt. Beurteile diese Ernährung.', muster: 'Reiswaffeln enthalten fast nur Stärke. Es fehlen Proteine zum Aufbau, lebenswichtige Fette, Vitamine und Mineralstoffe. In der Wachstumszeit ist das besonders ungünstig. Außerdem kann dauerndes Einschränken in eine Essstörung führen. Man sollte sie ruhig darauf ansprechen und Hilfe anbieten.' },
        { frage: 'Bei einer Biuret-Probe an Kartoffelsaft wird die Lösung schwach violett. Wasser bleibt blau. Was lässt sich folgern?', richtig: 'Der Saft enthält etwas Protein.', falsch: ['Der Saft enthält keine Stärke.', 'Der Saft besteht nur aus Protein.', 'Der Saft enthält reichlich Fett.'], erkl: 'Die schwache Violettfärbung zeigt wenig Protein, über andere Stoffe sagt der Test nichts.' },
        { frage: 'Eine Sportlerin nimmt an jedem Tag 10 000 kJ auf und verbraucht 11 000 kJ. Was ist über längere Zeit zu erwarten?', richtig: 'Sie baut Speicherstoffe ab und wird leichter.', falsch: ['Sie bildet Fettvorräte und wird dabei schwerer.', 'Sie behält ihr Gewicht, weil Sport nichts ändert.', 'Ihr Grundumsatz fällt sofort auf den Wert null.'], erkl: 'Verbraucht der Körper mehr Energie, als er aufnimmt, greift er auf seine Vorräte zurück.' },
        { art: 'offen', frage: 'Lina testet ihre Probe mit Lugolscher Lösung, sie wird blauschwarz. Sie schließt: „Die Probe enthält nur Stärke.“ Beurteile den Schluss.', muster: 'Die Färbung zeigt nur, dass Stärke vorhanden ist. Über Protein, Fett oder Zucker sagt sie nichts. Dafür muss man weitere Nachweise wie Biuret-Probe, Teststreifen und Fettfleckprobe durchführen.', punkte: ['Test weist nur Stärke nach', 'andere Stoffe nicht ausgeschlossen', 'weitere Nachweise nötig'] },
        { art: 'offen', frage: 'Begründe mit der Tabelle, warum 100 g Butter viel mehr Energie liefern als 100 g Linsen.', muster: 'Butter besteht zu 82 g aus Fett, das etwa 37 kJ je Gramm liefert, zusammen gut 3000 kJ. Linsen enthalten vor allem Protein und Kohlenhydrate mit etwa 17 kJ je Gramm, zusammen mit 2 g Fett nur rund 1300 kJ.', punkte: ['Fett liefert je Gramm mehr als doppelt so viel', 'Butter besteht vor allem aus Fett', 'Vergleich mit Zahlen'], bild: M.inhalt },
        A.berichtige,
      ] },
  ],
};
