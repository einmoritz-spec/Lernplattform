import { aussagen, begriffe, bild } from '../helfer.js';
import { balken, linien } from '../diagramm.js';
const M = {
  verlauf: linien({ titel: 'Zwei Stresshormone nach einem Schreck', modell: true, x: 'Zeit nach dem Schreck in Minuten', y: 'Menge im Blut (Ruhewert = 100)', reihen: [['Adrenalin', [[0, 100], [2, 350], [10, 200], [20, 120], [40, 100], [60, 100]]], ['Cortisol', [[0, 100], [2, 100], [10, 160], [20, 220], [40, 190], [60, 140]]]] }),
  dopa: balken({ titel: 'Dopamin im Belohnungszentrum (Tierversuch, Modell)', modell: true, y: 'Menge in Prozent (Ruhewert = 100)', namen: ['Ruhe', 'Futter', 'Nikotin', 'Kokain'], reihen: [['Höchstwert', [100, 150, 200, 350]]] }),
};
const B = begriffe([
  ['Stressor', 'Reiz oder Situation, die Stress auslöst'],
  ['Adrenalin', 'Hormon des Nebennierenmarks, wirkt in Sekunden'],
  ['Cortisol', 'Hormon der Nebennierenrinde, stellt bei Stress länger Energie bereit'],
  ['Sympathikus', 'Teil des vegetativen Nervensystems, der auf Leistung schaltet'],
  ['Parasympathikus', 'Teil des vegetativen Nervensystems, der für Erholung sorgt'],
  ['Dopamin', 'Botenstoff im Belohnungssystem'],
  ['Toleranz', 'Gewöhnung, bei der für die gleiche Wirkung immer mehr nötig ist'],
  ['Entzugserscheinungen', 'Beschwerden, wenn ein Suchtmittel fehlt'],
]);
const A = aussagen([
  'Adrenalin erhöht die Herzfrequenz.',
  'Der Parasympathikus fördert die Verdauung.',
  'Dauerstress schwächt das Immunsystem.',
  'Suchtmittel wirken auf das Belohnungssystem.',
  'Auch Glücksspiel kann süchtig machen.',
], [
  ['Stress ist immer schädlich.', 'Kurzer Stress steigert die Leistung. Gefährlich wird er, wenn die Erholung fehlt.'],
  ['Wer süchtig ist, will nur nicht aufhören.', 'Sucht verändert das Gehirn. Betroffene verlieren die Kontrolle und brauchen meist Unterstützung.'],
  ['Cortisol wirkt schneller als Adrenalin.', 'Adrenalin wirkt in Sekunden, Cortisol erst nach Minuten, dafür länger.'],
  ['Der Sympathikus sorgt für guten Schlaf.', 'Er schaltet auf Leistung. Für Ruhe sorgt der Parasympathikus.'],
]);
export default {
  einstieg: 'Herzklopfen vor der Klassenarbeit: Dein Körper bereitet sich auf Kampf oder Flucht vor.',
  abschnitte: [
    { titel: 'Was bei Stress passiert', teile: [
      'Ein **Stressor** ist alles, was der Körper als Herausforderung bewertet: Gefahr, Lärm, Streit, Zeitdruck.',
      { art: 'tabelle', kopf: ['Phase', 'Was abläuft'], zeilen: [['Alarm (Sekunden)', 'Der **Sympathikus** wird aktiv, das Nebennierenmark gibt **Adrenalin** ab'], ['Widerstand (Minuten bis Stunden)', 'Die Nebennierenrinde gibt **Cortisol** ab, mehr Glucose steht bereit'], ['Erschöpfung (Wochen)', 'Der Körper kommt nicht zur Ruhe, Reserven schwinden']] },
      bild('nebenniere', 'Die Nebenniere sitzt auf der Niere.'),
      'Adrenalin lässt Herz und Atmung schneller werden und weitet Bronchien und Muskelgefäße. Verdauung und Fortpflanzung werden gebremst. Danach sorgt der **Parasympathikus** für Erholung.',
      { art: 'tabelle', kopf: ['Sympathikus', 'Parasympathikus'], zeilen: [['Herz schlägt schneller', 'Herz schlägt langsamer'], ['Pupillen weit', 'Pupillen eng'], ['Verdauung gehemmt', 'Verdauung angeregt']] },
      'Stress, den du als Herausforderung erlebst (**Eustress**), macht leistungsfähig. Belastender Stress (**Disstress**) schwächt auf Dauer die Abwehr, stört Schlaf und Lernen und erhöht den Blutdruck. Bewegung, Schlaf, Pausen und Gespräche helfen.',
      { art: 'merke', text: 'Adrenalin wirkt in Sekunden, Cortisol hält die Energie länger bereit.' },
    ] },
    { titel: 'Sucht', teile: [
      'Im Gehirn gibt es ein **Belohnungssystem**. Der Botenstoff **Dopamin** meldet: Das war gut, mach es wieder. Suchtmittel setzen viel mehr davon frei als Essen oder Lob. Das Gehirn passt sich an und braucht immer mehr, das ist die **Toleranz**.',
      { art: 'tabelle', kopf: ['Zeichen einer Abhängigkeit'], zeilen: [['starkes Verlangen'], ['Kontrollverlust: mehr als geplant'], ['Steigerung der Menge'], ['Entzugserscheinungen'], ['anderes wird vernachlässigt']] },
      'Auch Verhalten kann süchtig machen, etwa Glücksspiel oder Computerspiele. **Hilfe:** Suchtberatungsstellen, Schulsozialarbeit, Nummer gegen Kummer 116 111 oder die Sucht- und Drogenhotline.',
      { art: 'merke', text: 'Sucht ist eine Krankheit, keine Charakterschwäche. Je früher man Hilfe holt, desto besser.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Stress ist immer schädlich.', richtig: 'Kurzer Stress steigert die Leistung. Gefährlich wird er, wenn die Erholung fehlt.' },
      { art: 'irrtum', falsch: 'Wer süchtig ist, will nur nicht aufhören.', richtig: 'Sucht verändert das Gehirn. Betroffene verlieren die Kontrolle und brauchen meist Unterstützung.' },
    ] },
  ],
  versuche: [
    { titel: 'Puls bei Belastung und Entspannung', frage: 'Lässt sich der Puls durch ruhiges Atmen senken?', material: ['Stoppuhr', 'Tabelle'], schritte: ['Miss deinen Ruhepuls.', 'Löse zwei Minuten unter Zeitdruck Kopfrechenaufgaben, jemand zählt laut herunter. Miss sofort den Puls.', 'Atme danach zwei Minuten lang vier Sekunden ein und sechs Sekunden aus. Miss wieder.', 'Vergleicht die Werte in der Gruppe.'], beobachtung: 'Unter Zeitdruck steigt der Puls bei vielen an, beim langsamen Atmen sinkt er.', auswertung: ['Zeitdruck aktiviert den Sympathikus. Langes Ausatmen fördert den Parasympathikus. Die Werte schwanken stark, deshalb vergleicht man Mittelwerte.'], sicherheit: 'Niemand muss seine Werte zeigen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Adrenalin wirkt in Sekunden, Cortisol hält die Energie länger bereit.', 'Sucht ist eine Krankheit, keine Charakterschwäche. Je früher man Hilfe holt, desto besser.'] }] },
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
        { art: 'sortieren', frage: 'Sympathikus oder Parasympathikus?', gruppen: { Sympathikus: ['Herz schneller', 'Pupillen weit', 'Flucht'], Parasympathikus: ['Verdauung angeregt', 'Herz langsamer', 'Schlaf'] } },
        { frage: 'Welches Hormon wirkt in der Alarmphase sofort?', richtig: 'Adrenalin', falsch: ['Cortisol', 'Insulin', 'Östrogen'] },
        { art: 'zuordnen', frage: 'Zu welchem Zeichen der Sucht passt das Beispiel?', paare: [['„Nur noch eine Runde“ und dann werden es fünf Stunden', 'Kontrollverlust'], ['ohne Zigarette zittrig sein', 'Entzugserscheinung'], ['immer mehr trinken müssen', 'Toleranz']] },
        { frage: 'Welcher Botenstoff ist im Belohnungssystem besonders wichtig?', richtig: 'Dopamin', falsch: ['Insulin', 'Thyroxin', 'Glucagon'], erkl: 'Dopamin meldet dem Gehirn, dass etwas lohnend war.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Ein Reiz, der Stress auslöst, heißt {Stressor}. Belastender Dauerstress wird {Disstress} genannt.', dazu: ['Rezeptor', 'Eustress'] },
        { art: 'sortieren', frage: 'Was tut der Körper bei Alarm, was nicht?', gruppen: { 'wird gefördert': ['Herzschlag', 'Atmung', 'Blutfluss zu Muskeln'], 'wird gebremst': ['Verdauung', 'Fortpflanzung'] } },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Stressreaktion.', folge: ['Hund springt dich an', 'Gehirn bewertet die Lage als gefährlich', 'Sympathikus wird aktiv', 'Nebennierenmark gibt Adrenalin ab', 'Cortisol hält Energie bereit'] },
        { frage: 'Welchen Nutzen hatte es früher, dass bei Stress die Verdauung gehemmt wird?', richtig: 'Mehr Blut und Energie standen den Muskeln zur Verfügung.', falsch: ['Man wurde schneller satt.', 'Der Magen konnte sich erholen.', 'Es entstand mehr Insulin.'] },
        { frage: 'Was hilft nachweislich gegen Dauerstress?', richtig: ['Bewegung', 'ausreichend Schlaf', 'Gespräche mit Freunden'], falsch: ['Alkohol am Abend', 'Pausen streichen'] },
        { frage: 'Jonas freut sich auf sein Referat, ist wach und kann sich gut konzentrieren. Wie nennt man diesen Stress?', richtig: 'Eustress, weil er als Herausforderung erlebt wird', falsch: ['Disstress, weil dabei Adrenalin abgegeben wird', 'Toleranz, weil er sich daran gewöhnt hat', 'Entzug, weil ihm die Entspannung gerade fehlt'], erkl: 'Ob Stress nützt, hängt davon ab, wie man die Lage bewertet und ob Erholung folgt.' },
        { art: 'zuordnen', frage: 'Welches Beispiel zeigt welchen Teil des Nervensystems am Werk?', paare: [['Herz rast vor dem Sprung vom Turm', 'Sympathikus aktiv'], ['Magen arbeitet in der Mittagsruhe', 'Parasympathikus aktiv'], ['Gehirn und Rückenmark verarbeiten', 'Zentralnervensystem']] },
        { frage: 'Eine Freundin spielt jede Nacht am Handy und gibt Hobbys auf. Was ist sinnvoll?', richtig: ['sie in Ruhe auf deine Sorge ansprechen', 'eine Beratungsstelle vorschlagen'], falsch: ['sie vor der ganzen Klasse auslachen', 'ihr heimlich das Handy wegnehmen'], erkl: 'Offenheit ohne Vorwürfe und fachliche Hilfe nützen. Bloßstellen und heimliches Handeln zerstören Vertrauen.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Vor einer Prüfung hat Tim einen „Blackout“. Danach fällt ihm alles wieder ein. Erkläre und nenne eine Hilfe.', muster: 'Unter starkem Stress stören Botenstoffe wie Noradrenalin und Cortisol das Abrufen aus dem Gedächtnis, der Körper ist auf Flucht eingestellt. Lässt der Stress nach, gelingt der Abruf wieder. Helfen können langsames Ausatmen, zuerst leichte Aufgaben und Üben unter Prüfungsbedingungen.' },
        { art: 'offen', frage: 'Vergleiche, wie Lob und eine Droge auf das Belohnungssystem wirken, und erkläre, warum nur eines davon süchtig macht.', muster: 'Beide führen zur Ausschüttung von Dopamin. Lob oder Essen lösen eine mäßige, kurze Ausschüttung aus. Drogen setzen sehr viel frei oder verhindern den Abbau. Das Gehirn verringert daraufhin die Empfindlichkeit. Normale Freuden wirken kaum noch, und die Dosis muss steigen.' },
        { frage: 'Warum fühlt sich jemand mit Abhängigkeit ohne den Stoff oft lustlos, auch bei sonst schönen Dingen?', richtig: 'Das Gehirn reagiert nun schwächer auf normale Ausschüttungen.', falsch: ['Das Gehirn bildet beim Lob nun weit mehr Dopamin als früher.', 'Die Nebennieren können nun gar kein Adrenalin mehr abgeben.', 'Die Nervenzellen für Freude sind alle für immer abgestorben.'], erkl: 'Nach häufigen starken Ausschüttungen sinkt die Empfindlichkeit. Ein Teil davon kann sich mit der Zeit erholen.' },
        { frage: 'Eine Gruppe misst den Puls vor und nach einer Atemübung und sieht ein Absinken. Welche Kontrolle braucht sie vor dem Schluss, dass die Atemart wirkt?', richtig: 'eine Gruppe, die ebenso lang sitzt und normal atmet', falsch: ['eine Gruppe, die ebenso lang rennt und normal atmet', 'dieselbe Gruppe, die die Übung zweimal so lang macht', 'dieselbe Gruppe, die nur den Puls am Ende noch misst'], erkl: 'Auch ruhiges Sitzen allein kann den Puls senken. Erst der Vergleich trennt beide Einflüsse.' },
        { art: 'offen', frage: 'Ein Schüler sagt: „Ich kann jederzeit aufhören, also bin ich nicht süchtig.“ Er spielt seit Wochen länger als geplant und schläft kaum. Beurteile.', muster: 'Die Aussage allein beweist nichts, denn Betroffene überschätzen oft ihre Kontrolle. Dass er länger spielt als geplant und den Schlaf vernachlässigt, sind Warnzeichen. Ob eine Abhängigkeit vorliegt, klärt eine Beratung. Prüfen könnte er, ob eine vereinbarte Pause gelingt und wie es ihm dabei geht.', punkte: ['Kontrollverlust', 'Vernachlässigung', 'Selbsteinschätzung reicht nicht', 'Hilfe'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welches Hormon erreicht seinen höchsten Wert zuerst?', richtig: 'Adrenalin', falsch: ['Cortisol', 'beide gleichzeitig', 'keines von beiden'], erkl: 'Die Kurve von Adrenalin hat ihren Gipfel schon nach 2 Minuten.', bild: M.verlauf },
        { art: 'zahl', frage: 'Auf wie viel Prozent steigt das Dopamin beim Futter höchstens?', wert: 150, einheit: '%', tol: 0.0067, weg: ['Balken bei Futter ablesen'], bild: M.dopa },
        { art: 'zahl', frage: 'Nach wie vielen Minuten ist der Cortisolwert am höchsten?', wert: 20, einheit: 'min', tol: 0.05, weg: ['Gipfel der Cortisolkurve ablesen'], bild: M.verlauf },
      ],
      mittel: [
        { frage: 'Warum passt der Verlauf beider Kurven zu ihren Aufgaben?', richtig: 'Adrenalin alarmiert sofort, Cortisol hält die Energie länger bereit.', falsch: ['Cortisol alarmiert sofort, Adrenalin hält die Energie länger bereit.', 'Adrenalin beruhigt sofort, Cortisol bremst die Energie noch länger.', 'Beide alarmieren sofort und verschwinden auch gleichzeitig wieder.'], erkl: 'Adrenalin steigt schnell und fällt rasch, Cortisol kommt später und bleibt länger erhöht.', bild: M.verlauf },
        { art: 'zahl', frage: 'Um wie viele Prozentpunkte liegt der Anstieg über den Ruhewert bei Kokain höher als beim Futter?', wert: 200, einheit: 'Prozentpunkte', tol: 0.005, weg: ['Kokain: 350 minus 100 = 250', 'Futter: 150 minus 100 = 50', '250 minus 50 = 200'], bild: M.dopa },
        { frage: 'Was gilt 40 Minuten nach dem Schreck?', richtig: ['Adrenalin ist wieder auf dem Ruhewert.', 'Cortisol liegt noch über dem Ruhewert.'], falsch: ['Cortisol steigt gerade noch steil an.', 'Beide Hormone liegen über 200.'], erkl: 'Adrenalin steht bei 100, Cortisol bei 190 und fällt bereits.', bild: M.verlauf },
      ],
      schwer: [
        { frage: 'Welche Aussagen darfst du aus diesem Modell ableiten?', richtig: ['Die Drogen lösen stärkere Anstiege aus als Futter.', 'Für Menschen braucht man weitere Belege.'], falsch: ['Kokain macht genau 3,5 Mal so schnell süchtig.', 'Futter verändert die Menge an Dopamin gar nicht.'], erkl: 'Die Höhe des Anstiegs sagt nichts Genaues über das Suchttempo, und Tierergebnisse gelten nicht automatisch für Menschen.', bild: M.dopa },
        { art: 'offen', frage: 'Eine Person wird alle 30 Minuten erneut erschreckt, über viele Stunden. Sage voraus, wie sich das Cortisol verhält, und erkläre mögliche Folgen.', muster: 'Nach 30 Minuten ist das Cortisol noch deutlich erhöht, jeder neue Schreck setzt also oben auf. Der Wert kommt nicht zum Ruhewert zurück. Hält das lange an, fehlt die Erholung, die Abwehr wird geschwächt, Schlaf und Lernen leiden und der Blutdruck kann steigen. Bei ständig gleichem Reiz kann allerdings auch eine Gewöhnung eintreten.', punkte: ['Cortisol noch erhöht beim nächsten Schreck', 'kein Rückgang zum Ruhewert', 'Folgen von Dauerstress'], bild: M.verlauf },
        { frage: 'Für die Messung wurde nur vor dem Schreck und 60 Minuten danach Blut abgenommen. Was würde man fälschlich folgern?', richtig: 'Adrenalin habe auf den Schreck gar nicht reagiert.', falsch: ['Cortisol habe auf den Schreck gar nicht reagiert.', 'Adrenalin bleibe nach dem Schreck lange erhöht.', 'Cortisol sei schon vor dem Adrenalin angestiegen.'], erkl: 'Adrenalin liegt zu beiden Zeitpunkten bei 100, der kurze Gipfel dazwischen bliebe unbemerkt.', bild: M.verlauf },
      ] },
  ],
};
