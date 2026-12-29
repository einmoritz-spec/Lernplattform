import { aussagen, begriffe, bild } from '../helfer.js';
import * as S from '../schemata.js';
import { balken, linien } from '../diagramm.js';
const M = {
  moewe: balken({ titel: 'Picken junger Silbermöwen nach vier Attrappen', modell: true, y: 'Pickschläge je Minute', namen: ['Kopf, roter Fleck', 'Kopf, grauer Fleck', 'Kopf ohne Fleck', 'Stab rot-weiß'], reihen: [['Küken', [10, 5, 3, 13]]] }),
  ton: linien({ titel: 'Speichel beim Ton: Futter folgt nur bis Durchgang 20', modell: true, x: 'Durchgang', y: 'Speichel in Tropfen', reihen: [['ein Hund', [[1, 0], [5, 3], [10, 8], [15, 10], [20, 10], [25, 6], [30, 2], [35, 0]]]] }),
};
const B = begriffe([
  ['neurodegenerativ', 'mit fortschreitendem Verlust von Nervenzellen'],
  ['Schlüsselreiz', 'Reiz, der eine angeborene Verhaltensweise auslöst'],
  ['AAM', 'angeborener auslösender Mechanismus, ein Reizfilter im Nervensystem'],
  ['Attrappe', 'nachgebildeter Reizgegenstand im Versuch'],
  ['klassische Konditionierung', 'Verknüpfung eines neutralen Reizes mit einem Reflex'],
  ['operante Konditionierung', 'Lernen aus den Folgen des eigenen Verhaltens'],
  ['neuronale Plastizität', 'Veränderbarkeit von Synapsen und Nervenzellen durch Gebrauch'],
  ['Langzeitpotenzierung', 'lang anhaltende Verstärkung einer Synapse nach starker Erregung'],
  ['Extinktion', 'Verschwinden einer bedingten Reaktion ohne Bekräftigung'],
]);
const A = aussagen([
  'Bei Parkinson fehlt vor allem der Transmitter Dopamin.',
  'Bei der Simultanwahl werden mehrere Attrappen gleichzeitig gezeigt.',
  'Belohnung erhöht die Häufigkeit eines Verhaltens.',
  'Bei der LTP strömen Calcium-Ionen durch NMDA-Rezeptoren ein.',
  'Eine übernormale Attrappe wirkt stärker als das Original.',
  'Das EEG hat eine hohe zeitliche Auflösung.',
], [
  ['Alzheimer ist nur normales Vergessen im Alter.', 'Alzheimer ist eine Krankheit, bei der Synapsen und Nervenzellen zugrunde gehen.'],
  ['Beim Lernen entstehen vor allem neue Nervenzellen.', 'Vor allem verändern sich Synapsen in Stärke und Zahl. Neue Nervenzellen entstehen nur in wenigen Bereichen.'],
  ['Verhalten ist entweder angeboren oder erlernt.', 'Fast immer wirken Gene und Erfahrung zusammen, etwa beim Gesang der Vögel.'],
  ['Bei der klassischen Konditionierung wird das Tier für sein Verhalten belohnt.', 'Das ist die operante. Bei der klassischen werden zwei Reize verknüpft.'],
  ['Ein aktiver Bereich in der fMRT beweist, dass dort die Ursache des Verhaltens liegt.', 'Er zeigt nur einen Zusammenhang mit der Durchblutung.'],
]);
export default {
  einstieg: 'Ein Stichlingsmännchen greift eine Wachsplatte an, wenn nur die Unterseite rot ist.',
  abschnitte: [
    { titel: 'Proximat gefragt: Was löst Verhalten aus?', teile: [
      'Ein **Schlüsselreiz** löst eine angeborene Verhaltensweise aus. Nach dem klassischen Konzept filtert ein **angeborener auslösender Mechanismus (AAM)** den Reiz aus vielen heraus. Dazu kommt die innere **Handlungsbereitschaft**, zum Beispiel Hunger oder Hormone. Heute versteht man den AAM als Verschaltung von Nervenzellen, die Erfahrung oft noch verändert.',
      bild('stichling', 'Dreistachliger Stichling. Zur Paarungszeit färbt sich der Bauch der Männchen rot.'),
      '**Attrappenversuche** zeigen, welches Merkmal wirkt:',
      { art: 'tabelle', kopf: ['Methode', 'Vorgehen', 'Vorteil'], zeilen: [['**Simultanwahl**', 'mehrere Attrappen gleichzeitig', 'zeigt direkt die Vorliebe'], ['**Sukzessivmethode**', 'Attrappen nacheinander', 'misst die Stärke jeder Reaktion einzeln']] },
      'Junge Silbermöwen picken nach dem roten Fleck am Schnabel der Eltern. Ein roter Stab mit weißen Ringen löst sogar mehr Picken aus als eine naturgetreue Kopfattrappe (**übernormaler Auslöser**).',
    ] },
    { titel: 'Klassische Konditionierung', teile: [
      { art: 'bild', ...S.konditionierung, unterschrift: 'Konditionierung des Lidschlussreflexes' },
      { art: 'tabelle', kopf: ['Phase', 'Reiz', 'Reaktion'], zeilen: [['vorher', 'Futter (unbedingt)', 'Speichelfluss'], ['vorher', 'Glocke (neutral)', 'keine'], ['Training', 'Glocke kurz vor Futter', 'Speichelfluss'], ['danach', 'Glocke (bedingt)', 'Speichelfluss']] },
      'Bei der **operanten Konditionierung** lernt das Tier aus Folgen: Belohntes Verhalten wird häufiger.',
    ] },
    { titel: 'Lernen in der Zelle', teile: [
      '**Neuronale Plastizität** heißt: Synapsen verändern sich durch Gebrauch. Bei der **Langzeitpotenzierung** (LTP) im Hippocampus geschieht:',
      { art: 'liste', nummern: true, punkte: ['Starke, häufige Erregung setzt viel **Glutamat** frei.', 'Es öffnet AMPA-Rezeptoren, die Zelle depolarisiert.', 'Dadurch löst sich ein Magnesium-Ion aus dem **NMDA-Rezeptor**, Ca²⁺ strömt ein.', 'Mehr AMPA-Rezeptoren werden eingebaut, später wachsen neue Synapsen.', 'Derselbe Reiz erzeugt nun ein größeres EPSP.'] },
      { art: 'merke', text: 'Kurz: Was gemeinsam feuert, verbindet sich stärker.' },
      '**Verfahren:** Das **EEG** misst Spannungen an der Kopfhaut mit hoher zeitlicher Auflösung. Die **fMRT** zeigt Durchblutung und damit aktive Bereiche mit hoher räumlicher Auflösung. Aktive Bereiche belegen einen Zusammenhang, noch keine Ursache.',
    ] },
    { titel: 'Wenn Nervenzellen verloren gehen', teile: [
      bild('plaque', 'Gewebeschnitt bei Alzheimer: Die Pfeile zeigen Ablagerungen im Gehirn.'),
      'Bei **neurodegenerativen Erkrankungen** sterben nach und nach Nervenzellen ab.',
      { art: 'tabelle', kopf: ['Krankheit', 'Kennzeichen im Gehirn', 'Folgen'], zeilen: [['**Alzheimer**', 'Plaques aus Amyloid-beta, Bündel aus Tau-Protein, Verlust von Synapsen', 'Gedächtnis und Orientierung lassen nach'], ['**Parkinson**', 'Zellen, die Dopamin bilden, sterben ab', 'Zittern, steife und langsame Bewegungen']] },
      'Parkinson behandelt man mit **L-Dopa**, einer Vorstufe von Dopamin. Dopamin selbst gelangt nicht durch die Blut-Hirn-Schranke. Geheilt werden können beide Krankheiten bisher nicht, einzelne Mittel verlangsamen Alzheimer in frühen Stadien etwas.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Beim Lernen entstehen vor allem neue Nervenzellen.', richtig: 'Vor allem verändern sich Synapsen in Stärke und Zahl. Neue Nervenzellen entstehen nur in wenigen Bereichen.' },
      { art: 'irrtum', falsch: 'Verhalten ist entweder angeboren oder erlernt.', richtig: 'Fast immer wirken Gene und Erfahrung zusammen, etwa beim Gesang der Vögel.' },
    ] },
  ],
  versuche: [
    { titel: 'Lidschluss konditionieren', frage: 'Lässt sich ein Reflex auf einen Ton übertragen?', material: ['Pipettenball oder Strohhalm für einen sanften Luftstoß', 'Klangstab', 'Schutzbrille mit seitlicher Öffnung', 'Protokoll'], schritte: ['Prüfe zuerst, dass der Ton allein kein Blinzeln auslöst (5-mal).', 'Gib 20-mal den Ton und direkt danach einen sanften Luftstoß neben das Auge.', 'Gib nun 10-mal nur den Ton und zähle die Lidschlüsse.', 'Setze fort, bis die Reaktion ausbleibt.'], beobachtung: 'Nach dem Training blinzeln viele Personen schon beim Ton. Ohne Luftstoß verschwindet das wieder.', auswertung: ['Der neutrale Reiz ist zum bedingten Reiz geworden. Das Verschwinden heißt Extinktion.'], sicherheit: 'Nur sanft von der Seite pusten, nie direkt ins Auge. Teilnahme freiwillig.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Kurz: Was gemeinsam feuert, verbindet sich stärker.'] }] },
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
        { art: 'zuordnen', frage: 'Pawlows Versuch', paare: [['Futter', 'unbedingter Reiz'], ['Glocke vor dem Training', 'neutraler Reiz'], ['Glocke nach dem Training', 'bedingter Reiz']] },
        { art: 'sortieren', frage: 'Klassisch oder operant?', gruppen: { klassisch: ['Übelkeit schon beim Geruch einer Speise', 'Speichelfluss beim Ton'], operant: ['Hund setzt sich für ein Leckerli', 'Ratte drückt Hebel für Futter'] } },
        { frage: 'Welcher Transmitter ist bei der LTP entscheidend?', richtig: 'Glutamat', falsch: ['Acetylcholin', 'GABA', 'Insulin'] },
        { frage: 'Welcher Reiz löst beim Stichlingsmännchen im klassischen Versuch den Angriff aus?', richtig: 'die rote Unterseite', falsch: ['die genaue Fischform', 'die Größe der Augen', 'die Länge der Flossen'], erkl: 'Auch eine einfache Wachsplatte mit roter Unterseite wird angegriffen.' },
        { art: 'zuordnen', frage: 'Ordne jedem Verfahren die passende Beschreibung zu.', paare: [['EEG', 'misst Spannungen an der Kopfhaut'], ['fMRT', 'zeigt Unterschiede der Durchblutung'], ['Simultanwahl', 'Attrappen gleichzeitig zeigen'], ['Sukzessivmethode', 'Attrappen nacheinander zeigen']] },
        { frage: 'Was gehört zur inneren Handlungsbereitschaft eines Tieres?', richtig: ['Hunger', 'Hormonspiegel'], falsch: ['Farbe der Attrappe', 'Form der Beute'], erkl: 'Handlungsbereitschaft beschreibt innere Bedingungen, die anderen Angaben sind äußere Reize.' },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Langzeitpotenzierung.', folge: ['starke Erregung der Präsynapse', 'viel Glutamat im Spalt', 'starke Depolarisation durch AMPA-Rezeptoren', 'Magnesium verlässt den NMDA-Rezeptor', 'Calcium strömt ein', 'mehr AMPA-Rezeptoren in der Membran'] },
        { frage: 'Man will wissen, ob Möwenküken eher auf die Farbe oder die Form des Schnabels reagieren. Was muss man tun?', richtig: 'jeweils nur ein Merkmal der Attrappe verändern', falsch: ['Farbe und Form gleichzeitig ändern', 'nur echte Schnäbel zeigen', 'hungrige und satte Küken mischen'] },
        { frage: 'Ein Stoff blockiert NMDA-Rezeptoren. Ratten erhalten ihn vor dem Training im Wasserlabyrinth. Was erwartest du?', richtig: 'Sie lernen den Weg schlechter.', falsch: ['Sie schwimmen schneller.', 'Sie vergessen alles früher Gelernte.', 'Sie sehen nichts mehr.'] },
        { art: 'zuordnen', frage: 'Eine Person hat schmerzhafte Zahnbehandlungen erlebt. Ordne zu.', paare: [['Schmerz beim Bohren', 'unbedingter Reiz'], ['Bohrgeräusch vor dem ersten Besuch', 'neutraler Reiz'], ['Bohrgeräusch nach mehreren Besuchen', 'bedingter Reiz'], ['Anspannung beim bloßen Geräusch', 'bedingte Reaktion']] },
        { frage: 'Eine Taube pickt für Futter auf eine grüne Scheibe. Plötzlich gibt es kein Futter mehr. Was erwartest du?', richtig: 'Das Picken wird nach und nach seltener.', falsch: ['Das Picken bleibt für immer gleich häufig.', 'Das Picken wird zu einem angeborenen Reflex.', 'Das Picken wird durch Glutamatmangel sofort unmöglich.'], erkl: 'Ohne Verstärkung wird das gelernte Verhalten gelöscht.' },
        { frage: 'Ein Küken sperrt den Schnabel auf, sobald das Nest wackelt, auch bei Wind. Wie erklärst du das?', richtig: 'Die Erschütterung wirkt als Schlüsselreiz für das Sperren.', falsch: ['Der Wind wird durch Belohnung zu einem bedingten Reiz.', 'Das Küken erkennt die Eltern erst am Wind eindeutig.', 'Das Küken plant voraus, dass nach Wind Futter folgt.'], erkl: 'Ein einfaches Merkmal genügt, um das angeborene Verhalten auszulösen.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Plane einen Attrappenversuch zur Frage, ob Kohlmeisen Feinde an den Augen erkennen. Nenne Hypothese, Durchführung, Kontrolle.', muster: 'Hypothese: Augen lösen Flucht aus. Attrappen einer Eule mit Augen, ohne Augen und ein Pappstück gleicher Größe als Kontrolle werden nacheinander in zufälliger Reihenfolge an eine Futterstelle gestellt. Gezählt werden Warnrufe und die Zeit bis zur Rückkehr. Abstand, Tageszeit und Dauer bleiben gleich. Ausreichend Pausen verhindern Gewöhnung.', punkte: ['Hypothese', 'nur ein Merkmal verändert', 'Kontrolle', 'Messgröße'] },
        { art: 'offen', frage: 'Begründe aus der Neurobiologie, warum verteiltes Lernen mit Schlaf besser wirkt als eine lange Nacht vor der Prüfung.', muster: 'Wiederholte Erregung verstärkt Synapsen immer wieder. Die späte Phase der LTP braucht neue Proteine und Zeit. Im Schlaf werden Erregungsmuster erneut durchlaufen und das Gelernte gefestigt. Bei Schlafmangel sind Aufmerksamkeit und Speicherung gestört.' },
        { frage: 'Der NMDA-Rezeptor lässt Ca²⁺ nur durch, wenn Glutamat gebunden und die Zelle stark depolarisiert ist. Welche Bedeutung hat das für das Lernen?', richtig: 'Nur gleichzeitige Aktivität beider Zellen verstärkt die Synapse.', falsch: ['Jedes einzelne Glutamatmolekül verstärkt die Synapse dauerhaft.', 'Nur Aktivität der nachgeschalteten Zelle allein verstärkt die Synapse.', 'Die Synapse wird nur verstärkt, wenn kein Signal mehr eintrifft.'], erkl: 'Das Magnesium-Ion verlässt den Kanal erst bei Depolarisation. So wirkt der Rezeptor als Prüfer für Gleichzeitigkeit.' },
        { frage: 'Ein Stoff fängt in der nachgeschalteten Zelle alles Ca²⁺ ab. Dann wird stark und häufig gereizt. Was erwartest du?', richtig: ['Es entsteht keine Langzeitpotenzierung.', 'Ein EPSP über AMPA-Rezeptoren ist weiter messbar.'], falsch: ['Die vorgeschaltete Zelle setzt kein Glutamat mehr frei.', 'Die AMPA-Rezeptoren werden verstärkt eingebaut.'], erkl: 'Ohne Ca²⁺-Signal in der Empfängerzelle fehlt der Auslöser für die Verstärkung, die normale Übertragung bleibt.' },
        { art: 'offen', frage: 'Plane einen Versuch, der prüft, ob Ratten lernen können, zwischen einer blauen und einer gelben Klappe zu unterscheiden. Nenne Hypothese, Durchführung und Kontrolle.', muster: 'Hypothese: Ratten lernen, die belohnte Farbe zu wählen. Nur hinter der blauen Klappe liegt Futter, die Seiten der Klappen wechseln zufällig. Gemessen wird der Anteil richtiger Wahlen über viele Durchgänge. Zur Kontrolle riecht es hinter beiden Klappen nach Futter, und bei anderen Tieren wird Gelb belohnt. Beide Klappen sollten gleich hell sein, denn Ratten sehen Farben nur eingeschränkt.', punkte: ['Hypothese', 'Belohnung einer Farbe', 'Seitenwechsel', 'Geruch und Helligkeit kontrolliert', 'Messgröße'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie oft picken die Küken je Minute nach dem Kopf ohne Fleck?', wert: 3, einheit: '', tol: 0.001, weg: ['Balken „Kopf ohne Fleck“ ablesen: 3 Pickschläge je Minute'], bild: M.moewe },
        { frage: 'Welche Attrappe löst das häufigste Picken aus?', richtig: 'der rot-weiße Stab', falsch: ['der Kopf mit rotem Fleck', 'der Kopf mit grauem Fleck', 'der Kopf ohne Fleck'], erkl: 'Der Stab erreicht 13 Pickschläge je Minute.', bild: M.moewe },
        { art: 'zahl', frage: 'Wie viele Tropfen Speichel werden in Durchgang 10 gemessen?', wert: 8, einheit: 'Tropfen', tol: 0.001, weg: ['Bei Durchgang 10 liegt der Punkt bei 8 Tropfen.'], bild: M.ton },
      ],
      mittel: [
        { frage: 'Wie nennt man die Wirkung des rot-weißen Stabes im Vergleich zum Kopf mit rotem Fleck?', richtig: 'übernormaler Auslöser', falsch: ['bedingter Reiz', 'neutraler Reiz', 'operante Verstärkung'], erkl: 'Die künstliche Attrappe wirkt stärker als die naturgetreue.', bild: M.moewe },
        { frage: 'Wie heißt der Abschnitt ab Durchgang 20, in dem die Reaktion abnimmt?', richtig: 'Extinktion', falsch: ['Konditionierung', 'Summation', 'Potenzierung'], erkl: 'Der Ton wird nicht mehr durch Futter bekräftigt, die bedingte Reaktion verschwindet.', bild: M.ton },
        { art: 'zahl', frage: 'Um wie viele Pickschläge je Minute übertrifft der Kopf mit rotem Fleck den mit grauem Fleck?', wert: 5, einheit: '', tol: 0.001, weg: ['10 − 5 = 5 Pickschläge je Minute'], bild: M.moewe },
      ],
      schwer: [
        { art: 'offen', frage: 'Deute die Ergebnisse: Welche Merkmale wirken auf die Küken, und was lässt sich nicht entscheiden?', muster: 'Ein Fleck steigert das Picken, ein roter Fleck stärker als ein grauer, also wirken Kontrast und Farbe. Der Stab zeigt, dass eine naturgetreue Kopfform nicht nötig ist. Offen bleibt, ob beim Stab die rote Farbe, die Ringe, die dünne Form oder deren Zusammenwirken entscheidend sind. Auch ob das Verhalten völlig angeboren ist, zeigt der Versuch nicht.', punkte: ['Fleck wirkt', 'Farbe wirkt', 'Kopfform nicht nötig', 'Merkmale des Stabes vermischt'], bild: M.moewe },
        { frage: 'Du willst wissen, ob die weißen Ringe die starke Wirkung des Stabes verursachen. Welche weitere Attrappe brauchst du?', richtig: 'einen sonst gleichen roten Stab ohne Ringe', falsch: ['einen grauen Kopf mit zwei weißen Ringen', 'einen dickeren grünen Stab ohne jede Ringe', 'einen echten Elternkopf mit rotem Fleck'], erkl: 'Nur das fragliche Merkmal darf sich ändern.', bild: M.moewe },
        { frage: 'Welche Schlüsse sind durch den Versuchsverlauf gedeckt?', richtig: ['Wiederholte Paarung baut die bedingte Reaktion auf.', 'Ohne Futter nimmt die bedingte Reaktion wieder ab.'], falsch: ['Der Hund wird für das Speicheln mit Futter belohnt.', 'Nach Durchgang 35 ist jede Spur des Lernens gelöscht.'], erkl: 'Futter folgt auf den Ton unabhängig vom Verhalten. Ob Spuren bleiben, wurde nicht geprüft.', bild: M.ton },
      ] },
  ],
};
