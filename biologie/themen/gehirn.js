import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  masse: tabelle({ titel: 'Gehirn und Körper (gerundete Werte)', modell: true, kopf: ['Tier', 'Gehirn in g', 'Körper in kg'], zeilen: [['Mensch', '1400', '70'], ['Elefant', '5000', '5000'], ['Schimpanse', '400', '50'], ['Hausmaus', '0,4', '0,02']] }),
  schlaf: balken({ titel: 'Behaltene Wörter von 20 gelernten', modell: true, y: 'Wörter (Mittelwert)', namen: ['direkt nach dem Lernen', '12 Stunden später'], reihen: [['Nacht mit Schlaf', [16, 14]], ['Tag ohne Schlaf', [16, 10]]] }),
};
const B = begriffe([
  ['Zentralnervensystem', 'Gehirn und Rückenmark'],
  ['Großhirn', 'Teil des Gehirns für Wahrnehmen, Denken und bewusste Bewegung'],
  ['Kleinhirn', 'Teil des Gehirns für Gleichgewicht und genaue Bewegungen'],
  ['Zwischenhirn', 'Teil des Gehirns für Hunger, Durst, Temperatur und Hormonsteuerung'],
  ['Hirnstamm', 'Teil des Gehirns für Atmung, Kreislauf und viele Reflexe'],
  ['vegetatives Nervensystem', 'steuert innere Organe ohne unseren Willen'],
  ['Strickleiternervensystem', 'Nervensystem der Insekten mit Nervenknoten am Bauch'],
  ['psychoaktiver Stoff', 'Stoff, der Wahrnehmung, Denken oder Stimmung verändert'],
]);
const A = aussagen([
  'Das Kleinhirn stimmt Bewegungen aufeinander ab.',
  'Insekten haben ein Strickleiternervensystem.',
  'Beim Lernen verändern sich Synapsen.',
  'Das vegetative Nervensystem arbeitet ohne unseren Willen.',
  'Alkohol stört die Übertragung an Synapsen.',
], [
  ['Wir nutzen nur zehn Prozent unseres Gehirns.', 'Bildgebende Verfahren zeigen, dass alle Bereiche genutzt werden, nur nicht alle gleichzeitig gleich stark.'],
  ['Wer ein größeres Gehirn hat, ist klüger.', 'Wichtiger sind die Verbindungen. Elefanten haben ein viel größeres Gehirn als Menschen.'],
  ['Das Rückenmark ist das Mark in den Wirbelknochen.', 'Es ist ein Strang aus Nervengewebe im Wirbelkanal, kein Knochenmark.'],
  ['Das Kleinhirn steuert die Atmung.', 'Atmung und Kreislauf steuert der Hirnstamm.'],
]);
export default {
  einstieg: 'Es wiegt etwa 1,4 kg, verbraucht ein Fünftel deiner Energie und denkt gerade über sich selbst nach.',
  abschnitte: [
    { titel: 'Der Aufbau', teile: [
      '**Zentralnervensystem** (ZNS): Gehirn und Rückenmark. **Peripheres Nervensystem:** alle übrigen Nerven im Körper. Das **vegetative Nervensystem** steuert innere Organe ohne unseren Willen.',
      bild('gehirn'),
      { art: 'tabelle', kopf: ['Hirnteil', 'Aufgaben'], zeilen: [['Großhirn', 'Wahrnehmen, Denken, Sprache, Gedächtnis, bewusste Bewegung'], ['Kleinhirn', 'Gleichgewicht, Feinabstimmung von Bewegungen'], ['Zwischenhirn', 'Hunger, Durst, Temperatur, Gefühle, Verbindung zu Hormonen'], ['Hirnstamm', 'Atmung, Kreislauf, Reflexe wie Husten und Schlucken']] },
      'Beim Lernen verändern sich die Verbindungen zwischen den Nervenzellen. Oft genutzte Synapsen werden stärker, im Schlaf wird Gelerntes gefestigt.',
    ] },
    { titel: 'Nervensysteme im Vergleich', teile: [
      { art: 'tabelle', kopf: ['Tier', 'Nervensystem', 'Kennzeichen'], zeilen: [['Süßwasserpolyp', 'Nervennetz', 'kein Zentrum, Reize breiten sich in alle Richtungen aus'], ['Insekt, Ringelwurm', 'Strickleiternervensystem', 'Nervenknoten am Bauch'], ['Wirbeltier', 'Zentralnervensystem', 'Gehirn und Rückenmark am Rücken']] },
      'Je stärker Nervenzellen in einem Zentrum zusammenliegen, desto vielfältiger kann ein Tier reagieren.',
    ] },
    { titel: 'Wenn Stoffe das Gehirn stören', teile: [
      '**Alkohol** und andere **psychoaktive Stoffe** greifen an den Synapsen ein. Alkohol dämpft zuerst Hemmungen und Urteil, dann Bewegung und Sprache, bei sehr hoher Menge die Atmung. **Cannabis** stört Gedächtnis und Konzentration, bei Jugendlichen steigt das Risiko für Psychosen.',
      '**Erste Hilfe bei Bewusstlosigkeit:** ansprechen, Atmung prüfen, **112** rufen. Atmet die Person normal, stabile Seitenlage. Atmet sie nicht normal, sofort mit der Herzdruckmassage beginnen.',
      { art: 'merke', text: 'Das Großhirn denkt und entscheidet, das Kleinhirn stimmt Bewegungen ab, der Hirnstamm hält uns am Leben.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Wir nutzen nur zehn Prozent unseres Gehirns.', richtig: 'Bildgebende Verfahren zeigen, dass alle Bereiche genutzt werden, nur nicht alle gleichzeitig gleich stark.' },
      { art: 'irrtum', falsch: 'Wer ein größeres Gehirn hat, ist klüger.', richtig: 'Wichtiger sind die Verbindungen. Elefanten haben ein viel größeres Gehirn als Menschen.' },
    ] },
  ],
  versuche: [
    { titel: 'Lernen mit und ohne Störung', frage: 'Wie wirkt Ablenkung auf das Merken?', material: ['zwei Listen mit je 15 Wörtern', 'Stoppuhr', 'Musik mit Text oder Gespräch'], schritte: ['Bildet zwei Gruppen.', 'Gruppe A prägt sich Liste 1 eine Minute in Ruhe ein, Gruppe B mit lauter Musik.', 'Alle warten eine Minute und schreiben auf, was sie behalten haben.', 'Tauscht die Bedingungen und nehmt Liste 2.', 'Berechnet die Mittelwerte.'], beobachtung: 'Meist werden in Ruhe mehr Wörter behalten.', auswertung: ['Ablenkung beansprucht dieselben Bereiche der Aufmerksamkeit. Der Tausch der Gruppen verhindert, dass nur Unterschiede zwischen den Personen gemessen werden. Bei kleinen Gruppen kann Zufall eine Rolle spielen.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Das Großhirn denkt und entscheidet, das Kleinhirn stimmt Bewegungen ab, der Hirnstamm hält uns am Leben.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('gehirn', 5),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('gehirn', 5),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('gehirn', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welcher Hirnteil ist vor allem gefragt?', paare: [['ein Gedicht auswendig lernen', 'Großhirn'], ['auf einem Balken balancieren', 'Kleinhirn'], ['im Schlaf atmen', 'Hirnstamm'], ['Durst empfinden', 'Zwischenhirn']] },
        { frage: 'Was gehört zum Zentralnervensystem?', richtig: 'Gehirn und Rückenmark', falsch: ['nur das Gehirn', 'Gehirn und Muskeln', 'alle Nerven im Arm'] },
        { frage: 'Welches Nervensystem hat ein Regenwurm?', richtig: 'ein Strickleiternervensystem', falsch: ['ein Nervennetz ohne Zentrum', 'ein Rückenmark am Rücken', 'ein Gehirn mit Großhirn'], erkl: 'Ringelwürmer haben Nervenknoten am Bauch, die wie Sprossen einer Leiter verbunden sind.' },
        { art: 'sortieren', frage: 'Gehört es zum Zentralnervensystem oder zum peripheren Nervensystem?', gruppen: { zentral: ['Großhirn', 'Rückenmark', 'Kleinhirn'], peripher: ['Nerv in der Hand', 'Nerv im Fuß'] } },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Das {vegetative} Nervensystem steuert Herz und Darm ohne unseren Willen. Gleichgewicht und Feinabstimmung sind Aufgaben des {Kleinhirns}.', dazu: ['periphere', 'Zwischenhirns'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Eine betrunkene Person schwankt und greift daneben. Welcher Hirnteil ist besonders beeinträchtigt?', richtig: 'Kleinhirn', falsch: ['Hirnstamm', 'Zwischenhirn', 'Balken'] },
        { art: 'reihenfolge', frage: 'Du findest eine bewusstlose Person. Ordne.', folge: ['auf eigene Sicherheit achten', 'Person ansprechen und berühren', 'Atmung prüfen', 'bei normaler Atmung stabile Seitenlage', 'bis zum Eintreffen der Hilfe Atmung kontrollieren'], erkl: 'Rufe so früh wie möglich die 112 oder lass jemanden anrufen. Atmet die Person nicht normal, beginne sofort mit der Herzdruckmassage.' },
        { art: 'sortieren', frage: 'Wohin gehört das Nervensystem?', gruppen: { Strickleiternervensystem: ['Biene', 'Regenwurm'], 'Zentralnervensystem am Rücken': ['Frosch', 'Mensch'], Nervennetz: ['Süßwasserpolyp'] } },
        { art: 'zuordnen', frage: 'Nach einer Verletzung fällt etwas aus. Welcher Hirnteil ist wohl betroffen?', paare: [['Bewegungen werden ruckig und ungenau', 'Kleinhirn'], ['Körpertemperatur schwankt stark', 'Zwischenhirn'], ['Schlucken gelingt nicht mehr', 'Hirnstamm'], ['Namen fallen nicht mehr ein', 'Großhirn']] },
        { frage: 'Ein Süßwasserpolyp wird an einem Fangarm berührt und zieht den ganzen Körper zusammen. Warum?', richtig: 'Die Erregung breitet sich im Netz in alle Richtungen aus.', falsch: ['Die Erregung läuft erst zum Gehirn und von dort zurück.', 'Die Erregung bleibt auf den berührten Fangarm beschränkt.', 'Die Erregung läuft durch Knotenpaare am Bauch entlang.'], erkl: 'Ein Nervennetz hat kein Zentrum. Ein starker Reiz erfasst deshalb Nervenzellen im ganzen Körper.' },
        { frage: 'Du lernst für eine Klassenarbeit. Was passt zu dem, was über das Gehirn bekannt ist?', richtig: ['Den Stoff an mehreren Tagen wiederholen.', 'Nach dem Lernen ausreichend schlafen.'], falsch: ['Die ganze Nacht vorher durchlernen.', 'Beim Lernen nebenbei Serien schauen.'], erkl: 'Wiederholung stärkt Synapsen und Schlaf festigt Gelerntes. Schlafmangel und Ablenkung stören.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Nach einem Schlaganfall kann ein Mann nicht mehr sprechen, versteht aber alles. Was zeigt das über das Großhirn?', muster: 'Im Großhirn sind Aufgaben auf verschiedene Bereiche verteilt. Das Sprechen und das Verstehen werden von verschiedenen Zentren gesteuert. Nur eines davon ist geschädigt. Durch Training können andere Bereiche einen Teil der Aufgabe übernehmen.' },
        { art: 'offen', frage: 'Warum ist Cannabis für 15-Jährige riskanter als für 40-Jährige?', muster: 'Das Gehirn reift bis etwa zum 25. Lebensjahr, vor allem der Bereich für Planung und Kontrolle. In dieser Zeit werden viele Synapsen umgebaut. Der Wirkstoff greift in diesen Umbau ein. Deshalb sind Schäden an Gedächtnis und Konzentration und das Risiko für Psychosen und Abhängigkeit höher.' },
        { frage: 'Jemand behauptet: „Alkohol wirkt nur auf das Kleinhirn.“ Welche Beobachtung widerlegt das am klarsten?', richtig: 'Betrunkene reden ungehemmt und urteilen schlechter.', falsch: ['Betrunkene schwanken beim Gehen auf gerader Linie.', 'Betrunkene greifen beim Fassen oft knapp daneben.', 'Betrunkene verlieren beim Stehen leicht die Balance.'], erkl: 'Hemmung und Urteil gehören nicht zu den Aufgaben des Kleinhirns. Schwanken und Danebengreifen würden zur Behauptung passen.' },
        { frage: 'Ein Mann kann nach einem Unfall ein Bein nicht mehr bewusst bewegen und spürt dort nichts. Welche Orte der Schädigung sind möglich?', richtig: ['Rückenmark', 'Großhirn'], falsch: ['Kleinhirn', 'vegetative Nerven'], erkl: 'Bewusste Bewegung und Wahrnehmung brauchen das Großhirn und die Bahnen im Rückenmark. Das Kleinhirn stimmt nur ab, vegetative Nerven steuern Organe.' },
        { art: 'offen', frage: 'Eine Klasse testet, ob Musik das Lernen stört. Gruppe A lernt morgens in Ruhe eine leichte Wortliste, Gruppe B nachmittags mit Musik eine schwere. Beurteile den Aufbau und verbessere ihn.', muster: 'Aus dem Ergebnis lässt sich nichts über die Musik schließen, weil sich auch Tageszeit und Schwierigkeit der Liste unterscheiden. Beide Gruppen sollten dieselbe Liste zur selben Zeit lernen, nur die Musik darf verschieden sein. Zufällig zusammengesetzte und große Gruppen oder ein Tausch der Bedingungen machen das Ergebnis sicherer.', punkte: ['drei veränderte Größen', 'nur eine Größe ändern', 'gleiche Liste und Zeit', 'Gruppengröße oder Tausch'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welches Tier der Tabelle hat das schwerste Gehirn?', richtig: 'der Elefant', falsch: ['der Mensch', 'der Schimpanse', 'die Hausmaus'], erkl: 'Mit 5000 g ist das Gehirn des Elefanten am schwersten.', bild: M.masse },
        { frage: 'Wie viele Wörter wusste die Gruppe mit Schlaf nach 12 Stunden im Mittel noch?', richtig: '14', falsch: ['16', '10', '12'], erkl: 'Der Balken für 12 Stunden später mit Schlaf reicht bis 14.', bild: M.schlaf },
        { art: 'zahl', frage: 'Wie viele Wörter hat die Gruppe ohne Schlaf in den 12 Stunden im Mittel vergessen?', wert: 6, einheit: 'Wörter', tol: 0.001, weg: ['16 minus 10 = 6'], bild: M.schlaf },
      ],
      mittel: [
        { art: 'zahl', frage: 'Wie viel Prozent der Körpermasse macht das Gehirn beim Menschen aus?', wert: 2, einheit: '%', tol: 0.025, weg: ['70 kg = 70 000 g', '1400 : 70 000 = 0,02 = 2 %'], bild: M.masse },
        { frage: 'Warum wurde auch direkt nach dem Lernen getestet?', richtig: 'um zu zeigen, dass beide Gruppen gleich gut starteten', falsch: ['um zu zeigen, dass Schlaf das Lernen selbst verkürzt', 'um den Gruppen noch eine zweite Lernzeit zu geben', 'um die schwächeren Personen vorher auszusortieren'], erkl: 'Nur bei gleichem Ausgangswert kann der spätere Unterschied auf die 12 Stunden dazwischen zurückgehen.', bild: M.schlaf },
        { frage: 'Welche Aussagen sind durch das Diagramm gedeckt?', richtig: ['Beide Gruppen haben etwas vergessen.', 'Mit Schlaf ging weniger verloren.'], falsch: ['Im Schlaf kamen neue Wörter hinzu.', 'Ohne Schlaf war alles vergessen.'], erkl: 'Beide Werte sinken, mit Schlaf um 2 Wörter und ohne Schlaf um 6 Wörter.', bild: M.schlaf },
      ],
      schwer: [
        { frage: 'Jemand meint: „Je größer der Anteil des Gehirns an der Körpermasse, desto klüger das Tier.“ Welcher Vergleich aus der Tabelle spricht dagegen?', richtig: 'Maus und Mensch haben beide einen Anteil von etwa 2 %.', falsch: ['Elefant und Maus haben verschieden schwere Gehirne.', 'Mensch und Schimpanse haben verschieden schwere Körper.', 'Elefant und Mensch haben verschieden schwere Gehirne.'], erkl: '0,4 g von 20 g sind wie 1400 g von 70 000 g etwa 2 %. Trotz gleichen Anteils unterscheiden sich die Leistungen sehr.', bild: M.masse },
        { art: 'zahl', frage: 'Wie viele Male größer ist der Gehirnanteil an der Körpermasse beim Menschen als beim Elefanten?', wert: 20, einheit: '', tol: 0.025, weg: ['Mensch: 1400 g : 70 000 g = 2 %', 'Elefant: 5000 g : 5 000 000 g = 0,1 %', '2 % : 0,1 % = 20'], bild: M.masse },
        { art: 'offen', frage: 'Die Gruppe mit Schlaf lernte abends, die Gruppe ohne Schlaf morgens. Erkläre, welche zweite Erklärung für das Ergebnis dadurch möglich wird, und schlage eine Kontrolle vor.', muster: 'Am Tag ohne Schlaf kommen viele neue Eindrücke dazu und die Tageszeit beim Lernen ist eine andere. Der Unterschied könnte also auch daran liegen und nicht nur am Schlaf. Man könnte beide Gruppen abends lernen lassen, eine schläft, die andere bleibt ruhig wach, und beide werden gleich spät erneut getestet. Schlafentzug über eine ganze Nacht belastet allerdings, deshalb braucht es Freiwilligkeit.', punkte: ['Tageszeit oder neue Eindrücke als zweite Ursache', 'nur Schlaf verändern', 'gleiche Lernzeit'], bild: M.schlaf },
      ] },
  ],
};
