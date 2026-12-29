import { aussagen, begriffe, bild } from '../helfer.js';
import { hamilton } from '../generatoren.js';
import { balken, linien } from '../diagramm.js';
const M = {
  helf: linien({ titel: 'Überlebende Junge je Nest bei einem Vogel mit Bruthelfern', modell: true, x: 'Zahl der Helfer', y: 'Junge je Nest', reihen: [['gutes Jahr', [[0, 3], [1, 3.5], [2, 4], [3, 4]]], ['schlechtes Jahr', [[0, 1], [1, 2], [2, 3], [3, 3.5]]]] }),
  bal: balken({ titel: 'Weibchenbesuche und Parasiten bei Hähnen', modell: true, y: 'Mittelwert je Hahn', namen: ['wenig rot', 'mittel rot', 'stark rot'], reihen: [['Besuche je Tag', [2, 5, 9]], ['Parasiten in Tausend', [8, 5, 2]]] }),
};
const B = begriffe([
  ['proximate Ursache', 'unmittelbarer Auslöser eines Verhaltens'],
  ['ultimate Ursache', 'Vorteil eines Verhaltens für die Fitness'],
  ['sexuelle Selektion', 'Auslese durch Konkurrenz um Partner und durch Partnerwahl'],
  ['direkte Fitness', 'Fortpflanzungserfolg durch eigene Nachkommen'],
  ['indirekte Fitness', 'zusätzlicher Erfolg von Verwandten durch eigene Hilfe'],
  ['Altruismus', 'Verhalten, das anderen nützt und den Handelnden etwas kostet'],
  ['evolutionsstabile Strategie', 'Strategie, die sich nicht durch eine andere verdrängen lässt'],
  ['Hamilton-Regel', 'Helfen lohnt sich, wenn r mal B größer als C ist'],
]);
const A = aussagen([
  'Vollgeschwister teilen im Mittel die Hälfte ihrer Allele durch Abstammung.',
  'Das Pfauenrad ist ein Ergebnis intersexueller Selektion.',
  'Die Gesamtfitness umfasst direkte und indirekte Fitness.',
  'Ultimate Erklärungen fragen nach dem Fitnessvorteil.',
  'Reviere zu verteidigen kostet Energie.',
], [
  ['Tiere handeln zum Wohl ihrer Art.', 'Selektion wirkt vor allem über den Fortpflanzungserfolg von Individuen und ihren Verwandten.'],
  ['Tiere berechnen, ob sich Helfen lohnt.', 'Sie rechnen nicht. Verhaltensweisen, die im Mittel mehr Allelkopien hinterlassen, wurden häufiger.'],
  ['„Der Hahn kräht, weil morgens sein Testosteronspiegel hoch ist“ ist eine ultimate Erklärung.', 'Das ist proximat. Ultimat wäre: Er verteidigt sein Revier und hat dadurch mehr Nachkommen.'],
  ['Sexuelle Selektion erhöht immer die Überlebenschance.', 'Auffällige Merkmale können das Überleben erschweren und bringen trotzdem mehr Nachkommen.'],
]);
export default {
  einstieg: 'Ein Pfau schleppt anderthalb Meter Federn mit sich herum. Warum hat die Evolution das zugelassen?',
  abschnitte: [
    { titel: 'Ultimat gefragt: Wozu dient ein Verhalten?', teile: [
      '**Proximate** Ursachen erklären, wie Verhalten ausgelöst wird (Hormone, Nerven, Lernen). **Ultimate** erklären, welchen Vorteil es für die Fitness hat.',
    ] },
    { titel: 'Sexuelle Selektion', teile: [
      bild('pfau'),
      { art: 'tabelle', kopf: ['Form', 'Wer entscheidet', 'Beispiel'], zeilen: [['**intrasexuell**', 'Kampf unter gleichem Geschlecht', 'Hirschgeweih, See-Elefant'], ['**intersexuell**', 'Wahl durch das andere Geschlecht', 'Pfauenrad, Vogelgesang']] },
      'Meist wählt das Geschlecht, das mehr in die Jungen investiert. Die **Handicap-Hypothese**: Ein aufwendiges Merkmal ist ein ehrliches Signal, weil nur gesunde Tiere es sich leisten können.',
    ] },
    { titel: 'Kosten und Nutzen', teile: [
      'Ein Verhalten setzt sich durch, wenn der Nutzen für die Fitness die Kosten übersteigt. Ein Revier lohnt sich nur bei mittlerer Futtermenge: Bei zu wenig deckt es die Kosten nicht, bei Überfluss ist Verteidigung unnötig.',
      'Eine **evolutionsstabile Strategie** (ESS) kann von keiner anderen verdrängt werden, wenn die meisten ihr folgen. Beispiel **Falke und Taube**: Falken kämpfen bis zur Verletzung, Tauben drohen nur. Stabil ist meist eine Mischung.',
      { art: 'modul', id: 'falke-taube', titel: 'Falke und Taube', text: 'Verändere Gewinn und Kosten und beobachte den Anteil der Falken.' },
    ] },
    { titel: 'Altruismus', teile: [
      '**Direkte Fitness:** eigene Nachkommen. **Indirekte Fitness:** Nachkommen von Verwandten, denen man geholfen hat. Beides zusammen ist die **Gesamtfitness**.',
      { art: 'formel', tex: 'r \\cdot B > C', text: 'Hamilton-Regel: Helfen lohnt sich, wenn Verwandtschaft r mal Nutzen B größer ist als die Kosten C.' },
      { art: 'tabelle', kopf: ['Verwandte', 'r'], zeilen: [['eineiige Zwillinge', '1'], ['Eltern und Kind, Vollgeschwister', '0,5'], ['Halbgeschwister, Großeltern und Enkel, Onkel und Neffe', '0,25'], ['Cousins', '0,125']] },
      '**Reziproker Altruismus:** Hilfe unter Nichtverwandten, wenn sie später erwidert wird, zum Beispiel bei Vampirfledermäusen.',
      { art: 'modul', id: 'verwandt', titel: 'Hilft es den Genen?', text: 'Stelle Verwandtschaft, Nutzen und Kosten ein.' },
      { art: 'merke', text: 'Selbstloses Verhalten kann sich durchsetzen, wenn es Kopien der eigenen Allele fördert.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Tiere handeln zum Wohl ihrer Art.', richtig: 'Selektion wirkt vor allem über den Fortpflanzungserfolg von Individuen und ihren Verwandten.' },
      { art: 'irrtum', falsch: 'Tiere berechnen, ob sich Helfen lohnt.', richtig: 'Sie rechnen nicht. Verhaltensweisen, die im Mittel mehr Allelkopien hinterlassen, wurden häufiger.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Selbstloses Verhalten kann sich durchsetzen, wenn es Kopien der eigenen Allele fördert.'] }] },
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
        { art: 'sortieren', frage: 'Proximat oder ultimat?', gruppen: { proximat: ['Hormone lösen Balz aus', 'Gesang wird vom Vater gelernt'], ultimat: ['Gesang bringt mehr Partnerinnen', 'Warnruf rettet Verwandte'] } },
        { art: 'zuordnen', frage: 'Wie groß ist r?', paare: [['eineiige Zwillinge', '1'], ['Vollgeschwister', '0,5'], ['Halbgeschwister', '0,25'], ['Cousins', '0,125']] },
        { art: 'sortieren', frage: 'Intra- oder intersexuell?', gruppen: { intrasexuell: ['Kämpfe der Hirsche', 'Größe der See-Elefantenbullen'], intersexuell: ['Pfauenrad', 'Laube des Laubenvogels'] } },
        { frage: 'Welche Erklärung eines Verhaltens ist proximat?', richtig: 'Ein Hormon löst den Gesang des Vogels aus.', falsch: ['Der Gesang erhöht die Zahl der Nachkommen.', 'Der Gesang sichert Nahrung für die Brut.', 'Der Gesang hält Rivalen fern und nützt so.'], erkl: 'Proximat fragt nach dem unmittelbaren Auslöser, ultimat nach dem Fitnessvorteil.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Eigene Nachkommen bilden die {direkte} Fitness, zusätzlicher Erfolg von Verwandten durch Hilfe die {indirekte} Fitness.', dazu: ['reziproke', 'proximate'] },
        { art: 'zuordnen', frage: 'Welcher Begriff passt zum Beispiel?', paare: [['Hirsche kämpfen mit Geweihen', 'intrasexuelle Selektion'], ['Henne wählt den buntesten Hahn', 'intersexuelle Selektion'], ['Helfer füttert kleine Geschwister', 'Verwandtenhilfe'], ['Fledermaus teilt Blut mit Nichtverwandten', 'reziproker Altruismus']] },
        A.eine,
      ],
      mittel: [
        hamilton(1),
        { frage: 'Drohnen (Bienenmännchen) sind haploid. Wie groß ist die Verwandtschaft zwischen Vollschwestern bei Bienen?', richtig: '0,75', falsch: ['0,5', '0,25', '1'] },
        { frage: 'Verdünnungseffekt: Welchen Vorteil hat ein Fisch im großen Schwarm?', richtig: 'Die Wahrscheinlichkeit, selbst gefressen zu werden, sinkt.', falsch: ['Er findet immer mehr Futter.', 'Er wächst schneller.', 'Er wird unsichtbar.'] },
        { art: 'zahl', frage: 'Eine junge Helferin könnte ihrer Mutter zu 6 zusätzlichen Jungen verhelfen, die ihre Halbgeschwister sind. Berechne r mal B.', wert: 1.5, einheit: '| 0', tol: 0.02, weg: ['Halbgeschwister: r = 0,25', '0,25 · 6 = 1,5'] },
        { frage: 'Ein Singvogel verteidigt in mageren Jahren kein Revier mehr. Welche Erklärung passt zum Kosten-Nutzen-Modell?', richtig: 'Der Futtergewinn deckt den Aufwand der Verteidigung nicht mehr.', falsch: ['Der Vogel verzichtet, damit die Art als Ganzes überlebt.', 'Die Verteidigung kostet bei wenig Futter gar keine Energie.', 'Bei wenig Futter gibt es keine Konkurrenten um Nahrung.'], erkl: 'Verteidigung lohnt sich nur, wenn der Nutzen die Kosten übersteigt.' },
        { frage: 'Welche Merkmale sprechen für ein ehrliches Signal nach der Handicap-Hypothese?', richtig: ['Das Merkmal ist aufwendig herzustellen oder zu tragen.', 'Kranke Tiere bilden es nur schwach aus.', 'Partner bevorzugen Tiere mit starker Ausprägung.'], falsch: ['Jedes Tier kann es ohne Kosten beliebig vortäuschen.', 'Es ist bei allen Tieren unabhängig vom Zustand gleich.'], erkl: 'Ein Signal ist verlässlich, wenn nur Tiere in gutem Zustand sich eine starke Ausprägung leisten können.' },
        A.mehrere,
      ],
      schwer: [
        hamilton(2),
        { art: 'offen', frage: 'Männliche Löwen, die ein Rudel übernehmen, töten oft die Jungen ihrer Vorgänger. Erkläre ultimat und nenne eine Gegenstrategie der Weibchen.', muster: 'Die Jungen sind mit dem neuen Männchen nicht verwandt. Säugende Weibchen sind nicht empfängnisbereit. Ohne Junge werden sie bald wieder fruchtbar, das Männchen kann in seiner kurzen Zeit im Rudel eigene Nachkommen zeugen. Weibchen verteidigen Junge gemeinsam oder paaren sich mit mehreren Männchen, sodass die Vaterschaft unklar bleibt. Der Befund beschreibt, er rechtfertigt nichts.' },
        { frage: 'Ein Forscher verlängert bei männlichen Vögeln mit Kleber die Schwanzfedern und findet mehr Nester bei ihnen. Welche Kontrollgruppe ist am wichtigsten?', richtig: 'Männchen, deren Federn zerschnitten und gleich lang angeklebt werden', falsch: ['Männchen, die gar nicht gefangen und auch nicht verändert werden', 'Weibchen, deren Schwanzfedern mit Kleber verlängert werden', 'Männchen aus einem anderen Gebiet mit besonders langen Federn'], erkl: 'So erleben Kontrolltiere Fang und Kleben ebenfalls. Dann bleibt als Unterschied nur die Federlänge.' },
        { frage: 'In einer Gruppe warnt ein Erdhörnchen häufiger vor Feinden, wenn Verwandte in der Nähe sind. Welche Hypothese wird dadurch gestützt?', richtig: 'Warnrufe erhöhen vor allem die indirekte Fitness.', falsch: ['Warnrufe dienen vor allem dem Wohl der ganzen Art.', 'Warnrufe kosten das rufende Tier in keinem Fall etwas.', 'Warnrufe entstehen nur durch Lernen von fremden Tieren.'], erkl: 'Wird mehr gewarnt, wenn Allelträger durch Abstammung profitieren, passt das zur Verwandtenselektion.' },
        { art: 'offen', frage: 'Falken gewinnen Kämpfe, riskieren aber schwere Verletzungen. Erkläre, warum eine reine Falkenpopulation und eine reine Taubenpopulation nicht stabil sind, wenn die Verletzungskosten höher als der Wert der Beute sind.', muster: 'In einer Taubenpopulation gewinnt ein einzelner Falke fast jede Auseinandersetzung ohne Risiko, sein Anteil steigt. In einer Falkenpopulation trifft jeder Falke meist auf Falken, die hohen Verletzungskosten überwiegen den Gewinn, sodass seltene Tauben im Vorteil sind. Der jeweils seltene Typ kann also eindringen. Stabil ist ein Mischverhältnis, bei dem beide im Mittel gleich erfolgreich sind.', punkte: ['Eindringen des seltenen Typs', 'Verletzungskosten', 'gleicher Erfolg', 'evolutionsstabile Strategie'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viele Junge überleben im guten Jahr ohne Helfer?', wert: 3, einheit: 'Junge', tol: 0.001, weg: ['Der erste Punkt der Kurve für das gute Jahr liegt bei 3.'], bild: M.helf },
        { frage: 'Welche Hähne erhalten die meisten Besuche?', richtig: 'stark rote', falsch: ['mittel rote', 'wenig rote', 'alle gleich viele'], erkl: 'Stark rote Hähne werden im Mittel 9-mal je Tag besucht.', bild: M.bal },
        { frage: 'Was bewirkt ein erster Helfer im schlechten Jahr?', richtig: 'Es überlebt im Mittel ein Junges mehr.', falsch: ['Es überlebt im Mittel ein Junges weniger.', 'Es überleben gleich viele Junge wie ohne.', 'Es überleben doppelt so viele wie mit drei.'], erkl: 'Die Kurve steigt von 1 ohne Helfer auf 2 mit einem Helfer.', bild: M.helf },
      ],
      mittel: [
        { frage: 'Was passt zur Handicap-Hypothese und zum Signal Rotfärbung?', richtig: 'Intensives Rot zeigt Weibchen Hähne mit wenigen Parasiten.', falsch: ['Intensives Rot lockt Parasiten an, die Weibchen bevorzugen.', 'Intensives Rot schützt die Hähne vor jeder Art von Parasiten.', 'Intensives Rot entsteht erst durch die Besuche der Weibchen.'], erkl: 'Stark rote Hähne haben wenig Parasiten und werden häufiger besucht. Das Rot kann ihren Zustand anzeigen.', bild: M.bal },
        { art: 'zahl', frage: 'Wie viele zusätzliche Junge bringt ein Helfer im schlechten Jahr mehr als im guten Jahr beim Schritt von 0 auf 1?', wert: 0.5, einheit: 'Junge', tol: 0.001, weg: ['Schlechtes Jahr: 2 − 1 = 1', 'gutes Jahr: 3,5 − 3 = 0,5', '1 − 0,5 = 0,5'], bild: M.helf },
        { frage: 'Ein Helfer ist der erwachsene Sohn und füttert Vollgeschwister. Welcher Wert ist r mal B im schlechten Jahr bei nur einem Helfer?', richtig: '0,5', falsch: ['0,25', '1,0', '2,0'], erkl: 'Der Helfer ermöglicht 1 zusätzliches Junges und Vollgeschwister haben r = 0,5.', bild: M.helf },
      ],
      schwer: [
        { frage: 'Ein Helfer könnte im guten Jahr, statt Vollgeschwister zu füttern, selbst 1 Junges aufziehen (jeweils r = 0,5). Was folgt für die Gesamtfitness beim Schritt von 0 auf 1 Helfer?', richtig: 'Eigene Brut lohnt mehr, denn 0,5 übersteigt 0,25.', falsch: ['Helfen lohnt mehr, denn 0,5 übersteigt 0,25.', 'Beides lohnt gleich, denn beide Wege bringen 0,5.', 'Helfen lohnt mehr, denn es kommen 3,5 Junge durch.'], erkl: 'Eigene Brut: 1 Junges mal 0,5. Helfen: 0,5 zusätzliche Junge mal 0,5.', bild: M.helf },
        { frage: 'Welche Einwände gegen den Schluss „Weibchen wählen wegen der Farbe“ sind berechtigt?', richtig: ['Parasitenarme Hähne könnten sich auch in anderem unterscheiden.', 'Die Farbe wurde nicht gezielt verändert.', 'Vielleicht locken eher Gesang oder Reviergröße die Weibchen an.'], falsch: ['Mittelwerte lassen grundsätzlich keine Vergleiche zu.', 'Parasiten können die Färbung eines Tieres nie beeinflussen.'], erkl: 'Die Daten zeigen nur ein gemeinsames Auftreten. Erst ein Versuch mit veränderter Farbe prüft die Ursache.', bild: M.bal },
        { art: 'offen', frage: 'Deute die Kurven: Unter welchen Bedingungen lohnt es sich für junge Vögel besonders, zu helfen statt abzuwandern?', muster: 'Im schlechten Jahr steigert jeder Helfer die Zahl überlebender Geschwister deutlich, im guten Jahr nur wenig und ab zwei Helfern gar nicht. Der Nutzen B und damit die indirekte Fitness ist also bei knappen Ressourcen größer. Sind außerdem Reviere und Partner knapp, sind die Kosten C des Bleibens klein, weil eine eigene Brut kaum gelänge. Dann ist die Hamilton-Regel eher erfüllt.', punkte: ['Nutzen im schlechten Jahr höher', 'Sättigung bei vielen Helfern', 'indirekte Fitness', 'Kosten durch entgangene eigene Brut'], bild: M.helf },
      ] },
  ],
};
