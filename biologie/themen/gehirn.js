import { aussagen, begriffe, besch, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { frage: 'Eine betrunkene Person schwankt und greift daneben. Welcher Hirnteil ist besonders beeinträchtigt?', richtig: 'Kleinhirn', falsch: ['Hirnstamm', 'Zwischenhirn', 'Balken'] },
        { art: 'reihenfolge', frage: 'Du findest eine bewusstlose Person. Ordne.', folge: ['auf eigene Sicherheit achten', 'Person ansprechen und berühren', 'Atmung prüfen', 'bei normaler Atmung stabile Seitenlage', 'bis zum Eintreffen der Hilfe Atmung kontrollieren'], erkl: 'Rufe so früh wie möglich die 112 oder lass jemanden anrufen. Atmet die Person nicht normal, beginne sofort mit der Herzdruckmassage.' },
        { art: 'sortieren', frage: 'Wohin gehört das Nervensystem?', gruppen: { Strickleiternervensystem: ['Biene', 'Regenwurm'], 'Zentralnervensystem am Rücken': ['Frosch', 'Mensch'], Nervennetz: ['Süßwasserpolyp'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Nach einem Schlaganfall kann ein Mann nicht mehr sprechen, versteht aber alles. Was zeigt das über das Großhirn?', muster: 'Im Großhirn sind Aufgaben auf verschiedene Bereiche verteilt. Das Sprechen und das Verstehen werden von verschiedenen Zentren gesteuert. Nur eines davon ist geschädigt. Durch Training können andere Bereiche einen Teil der Aufgabe übernehmen.' },
        { art: 'offen', frage: 'Warum ist Cannabis für 15-Jährige riskanter als für 40-Jährige?', muster: 'Das Gehirn reift bis etwa zum 25. Lebensjahr, vor allem der Bereich für Planung und Kontrolle. In dieser Zeit werden viele Synapsen umgebaut. Der Wirkstoff greift in diesen Umbau ein. Deshalb sind Schäden an Gedächtnis und Konzentration und das Risiko für Psychosen und Abhängigkeit höher.' },
        A.berichtige,
      ] },
  ],
};
