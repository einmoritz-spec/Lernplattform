import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { reaktion } from '../generatoren.js';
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
        A.eine,
      ],
      mittel: [
        reaktion(1),
        { frage: 'Warum schützt ein Reflex besser als eine bewusste Reaktion?', richtig: 'Der Weg über das Rückenmark ist kürzer und braucht weniger Umschaltungen.', falsch: ['Das Gehirn arbeitet beim Reflex schneller.', 'Der Muskel ist beim Reflex stärker.', 'Schmerz macht die Nerven dicker.'] },
        { art: 'zuordnen', frage: 'Pawlows Versuch: Ordne die Fachbegriffe zu.', paare: [['Futter', 'unbedingter Reiz'], ['Glocke vor dem Training', 'neutraler Reiz'], ['Glocke nach dem Training', 'bedingter Reiz'], ['Speichelfluss beim Glockenton', 'bedingte Reaktion']] },
        A.mehrere,
      ],
      schwer: [
        reaktion(2),
        { art: 'offen', frage: 'Wie könnte man bei Pawlows Hunden den bedingten Reflex wieder löschen? Begründe.', muster: 'Man läutet viele Male die Glocke, ohne Futter zu geben. Die Hunde lernen, dass der Ton kein Futter mehr ankündigt, der Speichelfluss lässt nach. Bedingte Reflexe beruhen auf Erfahrung und müssen bestätigt werden.' },
        { art: 'offen', frage: 'Nach einem Unfall ist das Rückenmark auf Höhe der Brust durchtrennt. Der Kniesehnenreflex funktioniert noch, die Person spürt aber den Schlag nicht. Erkläre.', muster: 'Der Reflexbogen verläuft im unteren Rückenmark und ist unverletzt. Die Erregung gelangt aber nicht mehr zum Gehirn, deshalb wird der Schlag nicht wahrgenommen. Auch bewusste Beinbewegungen sind nicht möglich.' },
        A.berichtige,
      ] },
  ],
};
