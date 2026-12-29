import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { reaktion } from '../generatoren.js';
import { balken, linien } from '../diagramm.js';
const M = {
  zeit: balken({ titel: 'Mittlere Reaktionszeit auf drei Signale', modell: true, y: 'Reaktionszeit in ms', namen: ['Licht', 'Ton', 'Berührung'], reihen: [['ohne Ablenkung', [220, 170, 160]], ['mit Gespräch', [290, 230, 210]]] }),
  glocke: linien({ titel: 'Speichel beim Glockenton während eines Versuchs', modell: true, x: 'Durchgang', y: 'Speicheltropfen', reihen: [['Hund', [[1, 0], [3, 2], [5, 6], [7, 9], [9, 10], [11, 10], [13, 7], [15, 4], [17, 2], [19, 1]]]] }),
};
const B = begriffe([
  ['Reiz', 'Einwirkung aus der Umwelt oder dem Körper, die eine Sinneszelle erregt'],
  ['Neuron', 'Nervenzelle'],
  ['Axon', 'langer Fortsatz, der die Erregung weiterleitet'],
  ['Dendriten', 'verzweigte Fortsätze, die Signale aufnehmen'],
  ['Synapse', 'Verbindungsstelle zwischen zwei Zellen, an der ein Signal übertragen wird'],
  ['Reflexbogen', 'Weg der Erregung bei einem Reflex'],
  ['unbedingter Reflex', 'angeborene, immer gleiche Reaktion'],
  ['bedingter Reflex', 'durch Erfahrung erlernte Reaktion auf einen vorher neutralen Reiz'],
]);
const A = aussagen([
  'Beim Kniesehnenreflex schaltet das Rückenmark um.',
  'Sensorische Nerven leiten zum Zentralnervensystem.',
  'Pawlows Hunde lernten, auf einen Ton zu reagieren.',
  'Der Lidschlussreflex schützt das Auge.',
  'Bewusste Reaktionen laufen über das Gehirn.',
], [
  ['Das Fangen eines Balls ist ein Reflex.', 'Dabei plant das Gehirn die Bewegung. Reflexe laufen ohne bewusste Entscheidung und immer gleich ab.'],
  ['Nerven sind hohl, in ihnen fließt eine Flüssigkeit mit Signalen.', 'Die Signale sind elektrische Veränderungen an der Membran der Axone.'],
  ['Beim Reflexbogen entscheidet das Großhirn.', 'Umgeschaltet wird im Rückenmark oder im Hirnstamm. Das Großhirn wird erst danach informiert.'],
  ['Motorische Nerven leiten Signale vom Auge zum Gehirn.', 'Das tun sensorische Nerven. Motorische leiten vom Zentralnervensystem zum Muskel.'],
]);
export default {
  einstieg: 'Du ziehst die Hand von der heißen Herdplatte, bevor du den Schmerz überhaupt spürst.',
  abschnitte: [
    { titel: 'Die Nervenzelle', teile: [
      bild('neuron-einfach'),
      'Eine **Nervenzelle** (Neuron) nimmt mit den **Dendriten** Signale auf und leitet sie über das **Axon** als elektrische Erregung weiter. An den **Synapsen** übertragen chemische Botenstoffe das Signal auf die nächste Zelle.',
    ] },
    { titel: 'Reiz-Reaktions-Kette', teile: [
      { art: 'liste', nummern: true, punkte: ['**Reiz:** zum Beispiel ein heranfliegender Ball', '**Sinnesorgan:** Sinneszellen wandeln den Reiz in elektrische Erregung um', '**Sensorischer Nerv:** leitet zum Zentralnervensystem', '**Gehirn:** verarbeitet und entscheidet', '**Motorischer Nerv:** leitet zum Muskel', '**Reaktion:** die Hand greift zu'] },
    ] },
    { titel: 'Der Reflex', teile: [
      'Ein **Reflex** ist eine schnelle, immer gleiche Reaktion ohne Nachdenken. Beim Kniesehnenreflex schaltet das Rückenmark direkt um. Dieser Weg heißt **Reflexbogen**. Das Gehirn erfährt erst danach davon.',
      bild('rueckenmark', 'Querschnitt durch das Rückenmark'),
      { art: 'tabelle', kopf: ['Unbedingter Reflex', 'Bedingter Reflex'], zeilen: [['angeboren', 'erlernt'], ['bei allen Menschen gleich', 'von Erfahrungen abhängig'], ['bleibt meist lebenslang', 'kann wieder verloren gehen'], ['Lidschluss, Schlucken, Husten', 'Speichelfluss beim Geräusch der Brotdose']] },
      'Iwan Pawlow läutete vor jeder Fütterung eine Glocke. Nach einiger Zeit lief den Hunden schon beim Glockenton der Speichel. Der neutrale Reiz war zum **bedingten Reiz** geworden.',
      { art: 'merke', text: 'Reflexe schützen, weil sie über den kurzen Weg des Reflexbogens laufen.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Das Fangen eines Balls ist ein Reflex.', richtig: 'Dabei plant das Gehirn die Bewegung. Reflexe laufen ohne bewusste Entscheidung und immer gleich ab.' },
      { art: 'irrtum', falsch: 'Nerven sind hohl, in ihnen fließt eine Flüssigkeit mit Signalen.', richtig: 'Die Signale sind elektrische Veränderungen an der Membran der Axone.' },
    ] },
  ],
  versuche: [
    { titel: 'Reaktionszeit mit dem Lineal', frage: 'Reagierst du schneller auf Sehen, Hören oder Berühren?', material: ['Lineal (30 cm)', 'Partner oder Partnerin', 'Tabelle'], schritte: ['Eine Person hält das Lineal oben, die andere hält Daumen und Zeigefinger offen an der Null.', 'Das Lineal wird ohne Vorwarnung losgelassen und gefangen. Notiere den Fallweg.', 'Wiederhole zehnmal.', 'Fange nun mit geschlossenen Augen auf Zuruf, danach auf eine Berührung an der Schulter.'], beobachtung: 'Typische Fallwege liegen zwischen 15 und 25 cm. Mit Übung werden sie meist etwas kürzer.', auswertung: ['Aus dem Fallweg $s$ ergibt sich die Reaktionszeit $t = \\sqrt{2s/g}$. 20 cm entsprechen etwa 0,2 s. Es handelt sich nicht um einen Reflex, denn das Gehirn entscheidet über die Bewegung.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Reflexe schützen, weil sie über den kurzen Weg des Reflexbogens laufen.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('neuron-einfach', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('neuron-einfach'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('neuron-einfach', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne die Reiz-Reaktions-Kette.', folge: ['Reiz', 'Sinnesorgan', 'sensorischer Nerv', 'Gehirn', 'motorischer Nerv', 'Muskel bewegt sich'] },
        { art: 'sortieren', frage: 'Welcher Reflex ist es?', gruppen: { unbedingt: ['Schlucken', 'Lidschluss', 'Kniesehnenreflex'], bedingt: ['Speichelfluss beim Lesen der Speisekarte', 'Bremsen als Beifahrer'] } },
        { frage: 'Welcher Teil der Nervenzelle leitet die Erregung zur nächsten Zelle fort?', richtig: 'das Axon', falsch: ['die Dendriten', 'der Zellkern', 'die Sinneszelle'], erkl: 'Das Axon ist der lange Fortsatz, der die Erregung weiterleitet. Die Dendriten nehmen Signale auf.' },
        { art: 'zuordnen', frage: 'Ordne die Teile der Kette beim Fangen eines Balls zu.', paare: [['heranfliegender Ball', 'Reiz'], ['Auge', 'Sinnesorgan'], ['Nerv vom Auge zum Gehirn', 'sensorischer Nerv'], ['Nerv vom Gehirn zum Arm', 'motorischer Nerv']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Verbindungsstelle zwischen zwei Nervenzellen heißt {Synapse}. Dort übertragen chemische {Botenstoffe} das Signal.', dazu: ['Axon', 'Blutzellen'] },
        A.eine,
      ],
      mittel: [
        reaktion(1),
        { frage: 'Warum schützt ein Reflex besser als eine bewusste Reaktion?', richtig: 'Der Weg über das Rückenmark ist kürzer und braucht weniger Umschaltungen.', falsch: ['Das Gehirn arbeitet beim Reflex schneller.', 'Der Muskel ist beim Reflex stärker.', 'Schmerz macht die Nerven dicker.'] },
        { art: 'zuordnen', frage: 'Pawlows Versuch: Ordne die Fachbegriffe zu.', paare: [['Futter', 'unbedingter Reiz'], ['Glocke vor dem Training', 'neutraler Reiz'], ['Glocke nach dem Training', 'bedingter Reiz'], ['Speichelfluss beim Glockenton', 'bedingte Reaktion']] },
        { art: 'reihenfolge', frage: 'Du trittst barfuß auf einen spitzen Stein und ziehst den Fuß zurück. Ordne den Reflexbogen.', folge: ['Sinneszellen in der Fußsohle werden gereizt', 'sensorischer Nerv leitet zum Rückenmark', 'Rückenmark schaltet auf den motorischen Nerv um', 'motorischer Nerv leitet zum Beinmuskel', 'Beinmuskel zieht sich zusammen'] },
        { frage: 'Deine Katze läuft in die Küche, sobald sie den Dosenöffner hört. Was ist der Dosenöffner-Ton für sie geworden?', richtig: 'ein bedingter Reiz', falsch: ['ein unbedingter Reiz', 'ein neutraler Reiz', 'eine bedingte Reaktion'], erkl: 'Der Ton war zuerst neutral. Weil er wiederholt mit Futter zusammen auftrat, löst er nun allein die Reaktion aus.' },
        { frage: 'Welche Beispiele sind unbedingte Reflexe?', richtig: ['Die Pupille wird bei grellem Licht eng.', 'Du hustest, wenn du dich verschluckst.'], falsch: ['Du bremst, wenn die Ampel rot wird.', 'Du stehst beim Schulgong sofort auf.'], erkl: 'Unbedingte Reflexe sind angeboren. Auf Ampel und Gong reagierst du nur, weil du es gelernt hast.' },
        A.mehrere,
      ],
      schwer: [
        reaktion(2),
        { art: 'offen', frage: 'Wie könnte man bei Pawlows Hunden den bedingten Reflex wieder löschen? Begründe.', muster: 'Man läutet viele Male die Glocke, ohne Futter zu geben. Die Hunde lernen, dass der Ton kein Futter mehr ankündigt, der Speichelfluss lässt nach. Bedingte Reflexe beruhen auf Erfahrung und müssen bestätigt werden.' },
        { art: 'offen', frage: 'Nach einem Unfall ist das Rückenmark auf Höhe der Brust durchtrennt. Der Kniesehnenreflex funktioniert noch, die Person spürt aber den Schlag nicht. Erkläre.', muster: 'Der Reflexbogen verläuft im unteren Rückenmark und ist unverletzt. Die Erregung gelangt aber nicht mehr zum Gehirn, deshalb wird der Schlag nicht wahrgenommen. Auch bewusste Beinbewegungen sind nicht möglich.' },
        { frage: 'Eine Schülerin bläst jemandem Luft ins Auge, nachdem sie geschnippt hat. Nach 20 Wiederholungen blinzelt er schon beim Schnippen. Womit prüft sie, dass das gelernt wurde?', richtig: 'Eine ungeübte Person hört das Schnippen und blinzelt nicht.', falsch: ['Die geübte Person bekommt nur Luft ins Auge und blinzelt.', 'Eine ungeübte Person bekommt Luft ins Auge und blinzelt.', 'Die geübte Person hört Schnippen mit Luft und blinzelt.'], erkl: 'Nur die Kontrolle ohne Training zeigt, dass das Schnippen allein vorher nicht zum Blinzeln führt. Die Reaktion auf den Luftstoß ist angeboren.' },
        { frage: 'Beim Arzt werden an einem Bein ein gesunder sensorischer, aber ein durchtrennter motorischer Nerv festgestellt. Was ist zu erwarten?', richtig: ['Der Schlag unter die Kniescheibe wird gespürt.', 'Das Bein schnellt beim Schlag nicht nach vorn.'], falsch: ['Das Bein lässt sich noch bewusst strecken.', 'Der Kniesehnenreflex läuft wie gewohnt ab.'], erkl: 'Die Meldung erreicht über den sensorischen Nerv das Rückenmark und das Gehirn. Zum Muskel führt aber weder für den Reflex noch für die Willkürbewegung ein Weg.' },
        { art: 'zahl', frage: 'Die Erregung läuft beim Kniesehnenreflex insgesamt 1,2 m mit 80 m/s. Die Reaktion beginnt nach 25 ms. Wie viele Millisekunden entfallen nicht auf die Leitung in den Nerven?', wert: 10, einheit: 'ms', tol: 0.05, weg: ['1,2 m : 80 m/s = 0,015 s = 15 ms', '25 ms minus 15 ms = 10 ms für Sinneszelle, Umschaltung und Muskel'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Auf welches Signal wurde ohne Ablenkung am schnellsten reagiert?', richtig: 'auf die Berührung', falsch: ['auf das Licht', 'auf den Ton', 'auf alle gleich schnell'], erkl: 'Die kürzeste Zeit, 160 ms, gehört zur Berührung.', bild: M.zeit },
        { art: 'zahl', frage: 'Wie lange dauert die Reaktion auf Licht mit Gespräch?', wert: 290, einheit: 'ms', tol: 0.0034, weg: ['Balken für Licht mit Gespräch ablesen'], bild: M.zeit },
        { frage: 'Bei welchem Durchgang wurden erstmals 10 Speicheltropfen gemessen?', richtig: 'bei Durchgang 9', falsch: ['bei Durchgang 5', 'bei Durchgang 13', 'bei Durchgang 19'], erkl: 'Die Kurve erreicht bei Durchgang 9 ihren höchsten Wert.', bild: M.glocke },
      ],
      mittel: [
        { art: 'zahl', frage: 'Um wie viele Millisekunden verlängert das Gespräch die Reaktion auf den Ton?', wert: 60, einheit: 'ms', tol: 0.0167, weg: ['230 ms minus 170 ms = 60 ms'], bild: M.zeit },
        { frage: 'Ab Durchgang 12 änderte sich etwas am Versuch. Was passt am besten zum Verlauf?', richtig: 'Die Glocke läutete nun ohne Futter danach.', falsch: ['Die Glocke läutete nun mit mehr Futter.', 'Die Glocke läutete nun etwas lauter.', 'Die Glocke läutete nun gar nicht mehr.'], erkl: 'Der Speichelfluss auf den Ton nimmt ab, weil der Ton kein Futter mehr ankündigt. Gemessen wird weiterhin beim Glockenton.', bild: M.glocke },
        { frage: 'Welche Aussagen lassen sich aus dem Diagramm ablesen?', richtig: ['Das Gespräch verlängert alle drei Zeiten.', 'Auf Licht wird am langsamsten reagiert.'], falsch: ['Ein Gespräch verdoppelt die Reaktionszeit.', 'Ablenkung wirkt nur auf das Sehen.'], erkl: 'Alle drei Balkenpaare zeigen längere Zeiten mit Gespräch, aber bei weitem keine Verdopplung.', bild: M.zeit },
      ],
      schwer: [
        { art: 'zahl', frage: 'Ein Fahrrad fährt mit 5 m/s. Wie viele Meter legt es zusätzlich zurück, wenn man wegen eines Gesprächs langsamer auf ein Lichtsignal reagiert?', wert: 0.35, einheit: 'm', tol: 0.0286, weg: ['290 ms minus 220 ms = 70 ms = 0,07 s', '5 m/s mal 0,07 s = 0,35 m'], bild: M.zeit },
        { frage: 'Alle Versuchspersonen wurden zuerst ohne und danach mit Gespräch getestet. Warum ist das ein Fehler im Aufbau?', richtig: 'Übung oder Ermüdung könnten den Unterschied mit beeinflussen.', falsch: ['Die Personen dürften nur auf ein einziges Signal geprüft werden.', 'Die Zeiten ohne Gespräch wären dann nicht mehr ablesbar.', 'Das Gespräch macht aus der Reaktion einen angeborenen Reflex.'], erkl: 'Mit der Bedingung ändert sich zugleich die Reihenfolge. Abwechselnde Reihenfolgen oder zwei Gruppen trennen diese Einflüsse.', bild: M.zeit },
        { art: 'offen', frage: 'Ein Mitschüler behauptet: „Nach Durchgang 19 hat der Hund alles vergessen, der Versuch hat keine Spuren hinterlassen.“ Beurteile die Aussage und schlage eine Prüfung vor.', muster: 'Der Verlauf zeigt nur, dass der Speichelfluss auf den Ton fast verschwunden ist. Ob von der gelernten Verknüpfung etwas geblieben ist, kann man daraus nicht ablesen. Man könnte Ton und Futter erneut zusammen bieten und zählen, wie viele Durchgänge bis zu 10 Tropfen nötig sind. Geht es schneller als beim ersten Mal, spricht das gegen die Behauptung.', punkte: ['Diagramm zeigt nur das Verhalten auf den Ton', 'erneutes Training als Prüfung', 'Vergleich mit der ersten Lernphase'], bild: M.glocke },
      ] },
  ],
};
