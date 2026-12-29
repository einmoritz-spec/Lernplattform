import { aussagen, begriffe } from '../helfer.js';
const B = begriffe([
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
  'Bei der Simultanwahl werden mehrere Attrappen gleichzeitig gezeigt.',
  'Belohnung erhöht die Häufigkeit eines Verhaltens.',
  'Bei der LTP strömen Calcium-Ionen durch NMDA-Rezeptoren ein.',
  'Eine übernormale Attrappe wirkt stärker als das Original.',
  'Das EEG hat eine hohe zeitliche Auflösung.',
], [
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
      '**Attrappenversuche** zeigen, welches Merkmal wirkt:',
      { art: 'tabelle', kopf: ['Methode', 'Vorgehen', 'Vorteil'], zeilen: [['**Simultanwahl**', 'mehrere Attrappen gleichzeitig', 'zeigt direkt die Vorliebe'], ['**Sukzessivmethode**', 'Attrappen nacheinander', 'misst die Stärke jeder Reaktion einzeln']] },
      'Junge Silbermöwen picken nach dem roten Fleck am Schnabel der Eltern. Ein roter Stab mit weißen Ringen löst sogar mehr Picken aus als eine naturgetreue Kopfattrappe (**übernormaler Auslöser**).',
    ] },
    { titel: 'Klassische Konditionierung', teile: [
      { art: 'tabelle', kopf: ['Phase', 'Reiz', 'Reaktion'], zeilen: [['vorher', 'Futter (unbedingt)', 'Speichelfluss'], ['vorher', 'Glocke (neutral)', 'keine'], ['Training', 'Glocke kurz vor Futter', 'Speichelfluss'], ['danach', 'Glocke (bedingt)', 'Speichelfluss']] },
      'Bei der **operanten Konditionierung** lernt das Tier aus Folgen: Belohntes Verhalten wird häufiger.',
    ] },
    { titel: 'Lernen in der Zelle', teile: [
      '**Neuronale Plastizität** heißt: Synapsen verändern sich durch Gebrauch. Bei der **Langzeitpotenzierung** (LTP) im Hippocampus geschieht:',
      { art: 'liste', nummern: true, punkte: ['Starke, häufige Erregung setzt viel **Glutamat** frei.', 'Es öffnet AMPA-Rezeptoren, die Zelle depolarisiert.', 'Dadurch löst sich ein Magnesium-Ion aus dem **NMDA-Rezeptor**, Ca²⁺ strömt ein.', 'Mehr AMPA-Rezeptoren werden eingebaut, später wachsen neue Synapsen.', 'Derselbe Reiz erzeugt nun ein größeres EPSP.'] },
      { art: 'merke', text: 'Kurz: Was gemeinsam feuert, verbindet sich stärker.' },
      '**Verfahren:** Das **EEG** misst Spannungen an der Kopfhaut mit hoher zeitlicher Auflösung. Die **fMRT** zeigt Durchblutung und damit aktive Bereiche mit hoher räumlicher Auflösung. Aktive Bereiche belegen einen Zusammenhang, noch keine Ursache.',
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
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Langzeitpotenzierung.', folge: ['starke Erregung der Präsynapse', 'viel Glutamat im Spalt', 'starke Depolarisation durch AMPA-Rezeptoren', 'Magnesium verlässt den NMDA-Rezeptor', 'Calcium strömt ein', 'mehr AMPA-Rezeptoren in der Membran'] },
        { frage: 'Man will wissen, ob Möwenküken eher auf die Farbe oder die Form des Schnabels reagieren. Was muss man tun?', richtig: 'jeweils nur ein Merkmal der Attrappe verändern', falsch: ['Farbe und Form gleichzeitig ändern', 'nur echte Schnäbel zeigen', 'hungrige und satte Küken mischen'] },
        { frage: 'Ein Stoff blockiert NMDA-Rezeptoren. Ratten erhalten ihn vor dem Training im Wasserlabyrinth. Was erwartest du?', richtig: 'Sie lernen den Weg schlechter.', falsch: ['Sie schwimmen schneller.', 'Sie vergessen alles früher Gelernte.', 'Sie sehen nichts mehr.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Plane einen Attrappenversuch zur Frage, ob Kohlmeisen Feinde an den Augen erkennen. Nenne Hypothese, Durchführung, Kontrolle.', muster: 'Hypothese: Augen lösen Flucht aus. Attrappen einer Eule mit Augen, ohne Augen und ein Pappstück gleicher Größe als Kontrolle werden nacheinander in zufälliger Reihenfolge an eine Futterstelle gestellt. Gezählt werden Warnrufe und die Zeit bis zur Rückkehr. Abstand, Tageszeit und Dauer bleiben gleich. Ausreichend Pausen verhindern Gewöhnung.', punkte: ['Hypothese', 'nur ein Merkmal verändert', 'Kontrolle', 'Messgröße'] },
        { art: 'offen', frage: 'Begründe aus der Neurobiologie, warum verteiltes Lernen mit Schlaf besser wirkt als eine lange Nacht vor der Prüfung.', muster: 'Wiederholte Erregung verstärkt Synapsen immer wieder. Die späte Phase der LTP braucht neue Proteine und Zeit. Im Schlaf werden Erregungsmuster erneut durchlaufen und das Gelernte gefestigt. Bei Schlafmangel sind Aufmerksamkeit und Speicherung gestört.' },
        A.berichtige,
      ] },
  ],
};
