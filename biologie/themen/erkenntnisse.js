import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
import { balken, linien, tabelle } from '../diagramm.js';
const M = {
  keim: tabelle({ titel: 'Keimung unter verschiedenen Bedingungen, je 50 Samen', modell: true, kopf: ['Ansatz', 'Licht', 'Temperatur', 'gekeimt'], zeilen: [['A', 'ja', '20 °C', '46'], ['B', 'nein', '20 °C', '9'], ['C', 'ja', '5 °C', '4'], ['D', 'nein', '5 °C', '3']] }),
  mittel: balken({ titel: 'Besserung der Beschwerden nach vier Wochen', modell: true, y: 'Anteil der Personen in %', namen: ['ohne Behandlung', 'Placebo', 'Wirkstoff'], reihen: [['Besserung', [18, 34, 61]]] }),
  storch: linien({ titel: 'Störche und Geburten in sechs Regionen', modell: true, x: 'Storchenpaare', y: 'Geburten je Jahr in Tausend', reihen: [['Regionen', [[5, 8], [12, 15], [20, 19], [28, 31], [40, 38], [55, 52]]]], art: 'punkte' }),
};
const B = begriffe([
  ['falsifizierbar', 'durch ein denkbares Ergebnis widerlegbar'],
  ['abhängige Variable', 'Größe, die im Experiment gemessen wird'],
  ['unabhängige Variable', 'Größe, die im Experiment gezielt verändert wird'],
  ['Negativkontrolle', 'Ansatz ohne den untersuchten Faktor'],
  ['Positivkontrolle', 'Ansatz, der sicher ein Ergebnis liefert, wenn das Verfahren funktioniert'],
  ['Korrelation', 'statistischer Zusammenhang zwischen zwei Größen'],
  ['Kausalität', 'Zusammenhang von Ursache und Wirkung'],
  ['Theorie', 'umfassende, vielfach geprüfte Erklärung'],
]);
const A = aussagen([
  'Eine Hypothese muss grundsätzlich widerlegbar sein.',
  'Beim Doppelblindversuch kennen auch die Auswertenden die Zuteilung nicht.',
  'Eine Positivkontrolle zeigt, dass das Verfahren funktioniert.',
  'In einem Diagramm steht die unabhängige Variable üblicherweise auf der x-Achse.',
], [
  ['Ein gutes Modell bildet alle Eigenschaften des Originals ab.', 'Modelle vereinfachen absichtlich. Man muss ihre Grenzen kennen.'],
  ['Die Evolutionstheorie ist nur eine Vermutung.', 'Eine wissenschaftliche Theorie ist durch sehr viele Befunde gestützt.'],
  ['Ein Experiment kann eine Hypothese endgültig beweisen.', 'Es kann sie stützen oder widerlegen. Neue Befunde bleiben möglich.'],
  ['Wenn zwei Größen gemeinsam steigen, ist die eine die Ursache der anderen.', 'Auch ein dritter Faktor oder Zufall kann dahinterstecken.'],
]);
export default {
  einstieg: 'Hypothesen prüfen, Versuche beurteilen und die Aussagekraft von Daten einschätzen.',
  abschnitte: [
    { titel: 'Hypothese und Theorie', teile: [
      'Eine **Hypothese** ist eine begründete, prüfbare Annahme. Sie muss **falsifizierbar** sein: Es muss ein denkbares Ergebnis geben, das sie widerlegt. Bestätigende Befunde stützen eine Hypothese, beweisen sie aber nicht endgültig.',
      'Eine **Theorie** ist ein umfassendes, vielfach geprüftes Erklärungsgebäude, zum Beispiel die Evolutionstheorie. Im Alltag meint das Wort oft nur eine Vermutung, in der Wissenschaft nicht.',
      { art: 'merke', text: 'Hypothesen werden geprüft und gestützt oder widerlegt. Endgültig bewiesen werden sie nicht.' },
    ] },
    { titel: 'Ein aussagekräftiges Experiment', teile: [
      { art: 'bild', ...S.versuchsplan, unterschrift: 'Versuch und Kontrolle unterscheiden sich in genau einer Variablen.' },
      { art: 'tabelle', kopf: ['Begriff', 'Bedeutung'], zeilen: [['unabhängige Variable', 'wird gezielt verändert'], ['abhängige Variable', 'wird gemessen'], ['konstante Bedingungen', 'werden gleich gehalten'], ['Negativkontrolle', 'ohne den untersuchten Faktor'], ['Positivkontrolle', 'zeigt, dass das Verfahren funktioniert']] },
      '**Wiederholungen** und große Stichproben verringern den Einfluss des Zufalls. Beim **Doppelblindversuch** wissen weder Versuchspersonen noch Auswertende, wer den Wirkstoff und wer das Placebo bekommt.',
    ] },
    { titel: 'Korrelation ist nicht Kausalität', teile: [
      'Treten zwei Größen gemeinsam auf, spricht man von einer **Korrelation**. Eine Ursache ist damit nicht belegt. Oft steckt ein dritter Faktor dahinter: Eisverkauf und Sonnenbrände steigen beide, weil die Sonne scheint.',
    ] },
    { titel: 'Modelle', teile: [
      'Modelle vereinfachen. Beurteile sie nach zwei Fragen: Was erklären sie, und wo weichen sie vom Original ab? Das Lotka-Volterra-Modell beschreibt gekoppelte Schwankungen von Räuber und Beute, lässt aber das Nahrungsangebot der Beute, Krankheiten und weitere Arten weg.',
    ] },
    { titel: 'Diagramme auswerten', teile: [
      { art: 'liste', nummern: true, punkte: ['**Beschreiben:** Thema, Achsen mit Einheiten, Verlauf mit konkreten Werten', '**Deuten:** Verlauf mit Fachwissen erklären', '**Schluss ziehen:** auf Frage oder Hypothese beziehen, Grenzen nennen'] },
      { art: 'beispiel', aufgabe: 'Ein Enzym wird bei pH 4, 7 und 10 getestet. Gemessen werden 5, 90 und 12 µmol Produkt je Minute. Werte die Daten aus.', schritte: ['Beschreiben: Die Produktbildung ist bei pH 7 mit 90 µmol je Minute am größten und bei pH 4 und 10 sehr klein.', 'Deuten: Abweichende pH-Werte ändern Ladungen von Aminosäureresten. Das aktive Zentrum verliert seine passende Form.', 'Schluss: Das Optimum liegt vermutlich im neutralen Bereich. Für den genauen Wert braucht es weitere Messungen zwischen pH 5 und 9.'] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Die Evolutionstheorie ist nur eine Vermutung.', richtig: 'Eine wissenschaftliche Theorie ist durch sehr viele Befunde gestützt.' },
      { art: 'irrtum', falsch: 'Ein Experiment kann eine Hypothese endgültig beweisen.', richtig: 'Es kann sie stützen oder widerlegen. Neue Befunde bleiben möglich.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Hypothesen werden geprüft und gestützt oder widerlegt. Endgültig bewiesen werden sie nicht.'] }] },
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
        { art: 'zuordnen', frage: 'Ordne die Begriffe zu.', paare: [['unabhängige Variable', 'wird gezielt verändert'], ['abhängige Variable', 'wird gemessen'], ['Konstante', 'bleibt in allen Ansätzen gleich'], ['Negativkontrolle', 'enthält den Faktor nicht']] },
        { frage: 'Wann ist eine Hypothese falsifizierbar?', richtig: 'Wenn ein denkbares Ergebnis sie widerlegen kann', falsch: ['Wenn sie sich bereits als falsch erwiesen hat', 'Wenn viele Fachleute ihr zustimmen', 'Wenn sie sich nie überprüfen lässt'], erkl: 'Entscheidend ist die Möglichkeit der Widerlegung, nicht dass sie eingetreten ist.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die gemessene Größe heißt {abhängige} Variable. Einen statistischen Zusammenhang nennt man {Korrelation}, einen ursächlichen {Kausalität}.', dazu: ['unabhängige'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Welche Aussage ist keine naturwissenschaftliche Hypothese?', richtig: 'Ein unmessbares Feld lenkt alles Leben.', falsch: ['Mäuse lernen nach Schlafentzug langsamer.', 'Mehr CO₂ steigert die Fotosyntheserate.', 'Asseln meiden trockene Orte.'], erkl: 'Was sich grundsätzlich nicht messen lässt, kann kein Experiment widerlegen.' },
        { frage: 'Ein Dünger wird an Bohnen getestet. Was erhöht die Aussagekraft?', richtig: ['viele Pflanzen je Gruppe', 'zufällige Zuteilung zu den Gruppen', 'gleiche Erde und gleiches Licht'], falsch: ['Auswahl der kräftigsten Pflanzen für den Dünger'], erkl: 'Wer die kräftigsten Pflanzen düngt, verzerrt das Ergebnis.' },
        { art: 'zuordnen', frage: 'Ordne jeder PCR-Kontrolle ihren Zweck zu.', paare: [['Ansatz ohne DNA', 'deckt Verunreinigungen auf'], ['Ansatz mit bekannter DNA', 'zeigt, dass die Reaktion läuft'], ['Wiederholung des Ansatzes', 'zeigt zufällige Schwankungen']] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Entwickle ein Experiment zu der Hypothese, dass Koffein die Herzfrequenz von Wasserflöhen erhöht. Nenne Variablen und Kontrolle.', muster: 'Unabhängige Variable ist die Koffeinkonzentration, abhängige die Herzschläge je Minute. Mehrere Wasserflöhe je Gruppe werden in Wasser mit verschiedenen, niedrigen Konzentrationen gezählt. Die Kontrolle enthält nur Wasser. Temperatur, Licht und Wartezeit bleiben gleich. Steigt die Frequenz gegenüber der Kontrolle nicht, ist die Hypothese widerlegt.', punkte: ['unabhängige und abhängige Variable', 'Kontrolle ohne Koffein', 'konstante Bedingungen', 'mehrere Tiere'] },
        { frage: 'Eine Studie findet bei Menschen, die viel Kaffee trinken, häufiger Lungenkrebs. Was muss zuerst geprüft werden?', richtig: 'ob Kaffeetrinkende häufiger rauchen', falsch: ['ob Koffein den Puls erhöht', 'ob Lungenkrebs erblich sein kann', 'ob Kaffee die Zähne verfärbt'], erkl: 'Rauchen kann mit beiden Größen zusammenhängen und das Ergebnis erklären.' },
        { art: 'offen', frage: 'Beurteile die Aussage: „Die Hypothese wurde zehnmal bestätigt, also ist sie bewiesen.“', muster: 'Zehn passende Ergebnisse stützen die Hypothese stark. Ein Beweis sind sie nicht, denn ein einziges gut gesichertes Gegenergebnis kann zeigen, dass sie so nicht gilt. Aussagekräftig wird die Bestätigung erst, wenn ernsthaft versucht wurde, sie zu widerlegen.', punkte: ['Bestätigung stützt', 'kein endgültiger Beweis', 'Widerlegung bleibt möglich'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Bei welchem Anteil der Personen besserten sich die Beschwerden mit Placebo?', richtig: '34 %', falsch: ['18 %', '61 %', '27 %'], erkl: 'Der mittlere Balken zeigt 34 Prozent.', bild: M.mittel },
        { frage: 'Welcher Ansatz zeigt die höchste Keimzahl?', richtig: 'A', falsch: ['B', 'C', 'D'], erkl: 'In Ansatz A keimten 46 von 50 Samen.', bild: M.keim },
        { art: 'zahl', frage: 'Wie viel Prozent der Samen keimten in Ansatz A?', wert: 92, einheit: '%', tol: 0.001, weg: ['46 : 50 = 0,92'], bild: M.keim },
      ],
      mittel: [
        { frage: 'Welcher Vergleich zeigt die Wirkung des Lichts bei 20 °C?', richtig: 'A mit B', falsch: ['A mit C', 'B mit C', 'C mit D'], erkl: 'A und B unterscheiden sich nur im Licht und standen bei 20 °C.', bild: M.keim },
        { art: 'zahl', frage: 'Um wie viele Prozentpunkte übertrifft der Wirkstoff das Placebo?', wert: 27, einheit: 'Prozentpunkte', tol: 0.001, weg: ['61 − 34 = 27'], bild: M.mittel },
        { frage: 'Welche Aussage lässt sich aus den Daten ableiten?', richtig: 'Regionen mit mehr Störchen haben mehr Geburten.', falsch: ['Störche verursachen mehr Geburten.', 'Mehr Geburten locken Störche an.', 'Beide Größen hängen nicht zusammen.'], erkl: 'Die Daten zeigen eine Korrelation. Über die Ursache sagen sie nichts.', bild: M.storch },
      ],
      schwer: [
        { frage: 'Welche Erklärung ist am plausibelsten?', richtig: 'Große ländliche Regionen haben mehr von beidem.', falsch: ['Störche erhöhen die Fruchtbarkeit der Menschen.', 'Neugeborene verbessern den Bruterfolg.', 'Die Messwerte müssen gefälscht sein.'], erkl: 'Die Größe der Region wirkt als dritter Faktor auf beide Größen.', bild: M.storch },
        { art: 'offen', frage: 'Erkläre, warum der Vergleich mit „ohne Behandlung“ allein nicht genügt, um die Wirkung des Wirkstoffs zu belegen.', muster: 'Schon mit Placebo besserten sich die Beschwerden bei 34 statt 18 Prozent. Erwartung und Zuwendung wirken also mit. Erst der Unterschied zwischen Wirkstoff und Placebo, hier 27 Prozentpunkte, lässt sich dem Wirkstoff zuschreiben.', punkte: ['Placeboeffekt mit Werten', 'Vergleich Wirkstoff mit Placebo'], bild: M.mittel },
        { frage: 'Welche Schlüsse sind durch die Daten gedeckt?', richtig: ['Licht fördert die Keimung bei 20 °C deutlich.', 'Bei 5 °C hat Licht kaum Einfluss.'], falsch: ['Licht fördert die Keimung bei jeder Temperatur gleich.', '20 °C ist die optimale Temperatur.'], erkl: 'Bei nur zwei Temperaturen lässt sich kein Optimum bestimmen.', bild: M.keim },
      ] },
  ],
};
