import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Diffusion', 'selbstständige Durchmischung von Teilchen durch ihre ungeordnete Bewegung'],
  ['Osmose', 'Diffusion von Wasser durch eine halbdurchlässige Membran'],
  ['halbdurchlässig', 'für manche Teilchen durchlässig, für andere nicht'],
  ['Konzentration', 'Menge eines gelösten Stoffes in einem bestimmten Volumen'],
  ['Turgor', 'Druck, mit dem das Wasser der Zelle gegen die Zellwand drückt'],
  ['Plasmolyse', 'Ablösen der Zellmembran von der Zellwand durch Wasserverlust'],
]);
const A = aussagen([
  'Diffusion braucht keine Energie der Zelle.',
  'Bei der Osmose wandert vor allem Wasser.',
  'In destilliertem Wasser nehmen Zellen Wasser auf.',
  'Der Turgor hält krautige Pflanzen aufrecht.',
  'Bei höherer Temperatur läuft die Diffusion schneller ab.',
], [
  ['Das Salz zieht in den Salat hinein und macht ihn weich.', 'Wasser strömt aus den Zellen heraus zur salzigen Soße. Dadurch sinkt der Turgor.'],
  ['Wenn die Konzentration überall gleich ist, stehen die Teilchen still.', 'Sie bewegen sich weiter, aber in alle Richtungen gleich viel. Deshalb ändert sich nichts mehr.'],
  ['Bei der Osmose wandert der Zucker durch die Membran zum Wasser.', 'Der Zucker kommt kaum hindurch. Es wandert das Wasser.'],
  ['Pflanzenzellen platzen in reinem Wasser.', 'Die feste Zellwand hält dem Druck stand. Tierzellen ohne Zellwand können platzen.'],
]);
export default {
  einstieg: 'Salat wird in der Soße schlapp, Kirschen platzen im Regen. Dahinter steckt derselbe Vorgang.',
  abschnitte: [
    { titel: 'Diffusion', teile: [
      'Gibst du einen Tropfen Tinte in Wasser, verteilt er sich von selbst. Alle Teilchen bewegen sich ständig ungeordnet. Dadurch verteilen sie sich, bis sie überall gleich häufig sind. Das heißt **Diffusion**. Sie läuft immer vom Ort höherer zum Ort niedrigerer **Konzentration** und braucht keine Energie der Zelle.',
    ] },
    { titel: 'Osmose', teile: [
      'Die Zellmembran lässt Wasser leicht hindurch, gelöste Stoffe wie Zucker und Salze aber kaum. Man nennt sie **halbdurchlässig** (selektiv permeabel). Ist die Konzentration gelöster Stoffe auf beiden Seiten verschieden, wandert mehr Wasser zur höher konzentrierten Lösung als zurück. Diese Diffusion von Wasser durch eine halbdurchlässige Membran heißt **Osmose**.',
      { art: 'modul', id: 'osmose', titel: 'Osmose untersuchen', text: 'Verändere die Salzkonzentration außen und beobachte die Pflanzenzelle.' },
      { art: 'merke', text: 'Bei der Osmose strömt Wasser dorthin, wo mehr Stoffe gelöst sind.' },
    ] },
    { titel: 'Was mit Zellen passiert', teile: [
      { art: 'tabelle', kopf: ['Lösung außen', 'Pflanzenzelle', 'Tierzelle ohne Zellwand'], zeilen: [['weniger gelöste Stoffe als innen', 'nimmt Wasser auf, wird prall, Zellwand hält stand', 'quillt und kann platzen'], ['gleich viel', 'bleibt gleich', 'bleibt gleich'], ['mehr gelöste Stoffe als innen', 'verliert Wasser, Zellmembran löst sich von der Zellwand (**Plasmolyse**)', 'schrumpft']] },
      'Der Druck des Wassers auf die Zellwand heißt **Turgor**. Er hält krautige Pflanzen aufrecht. Fehlt Wasser, welken sie.',
      bild('plasmolyse', 'Zellen der roten Zwiebel: Der gefärbte Zellinhalt hat sich von der Zellwand gelöst.'),
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Das Salz zieht in den Salat hinein und macht ihn weich.', richtig: 'Wasser strömt aus den Zellen heraus zur salzigen Soße. Dadurch sinkt der Turgor.' },
      { art: 'irrtum', falsch: 'Wenn die Konzentration überall gleich ist, stehen die Teilchen still.', richtig: 'Sie bewegen sich weiter, aber in alle Richtungen gleich viel. Deshalb ändert sich nichts mehr.' },
    ] },
  ],
  versuche: [
    { titel: 'Kartoffelstreifen in Salzwasser', frage: 'Wie verändert sich die Länge von Kartoffelstreifen in verschieden salzigem Wasser?', material: ['Kartoffel', 'Messer', 'Lineal', '3 Gläser', 'Wasser', 'Kochsalz', 'Waage'], schritte: ['Schneide neun gleich dicke Streifen und kürze sie auf genau 5 cm.', 'Fülle Glas 1 mit Leitungswasser, Glas 2 mit 1-prozentiger, Glas 3 mit 10-prozentiger Salzlösung.', 'Lege je drei Streifen hinein.', 'Miss nach einer Stunde Länge und prüfe, ob sie sich biegen lassen.'], beobachtung: 'In Leitungswasser werden die Streifen etwas länger und fest. In 10-prozentiger Salzlösung werden sie kürzer und schlaff. In 1-prozentiger ändern sie sich kaum.', auswertung: ['In Leitungswasser strömt Wasser in die Zellen, in starker Salzlösung strömt es hinaus. Bei etwa 1 % ist die Konzentration innen und außen ähnlich.'], sicherheit: 'Vorsicht beim Schneiden.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Bei der Osmose strömt Wasser dorthin, wo mehr Stoffe gelöst sind.'] }] },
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
        { frage: 'Was wandert bei der Osmose durch die Membran?', richtig: 'Wasser', falsch: ['Zucker', 'Salz', 'Stärke'] },
        { art: 'sortieren', frage: 'Diffusion oder Osmose?', gruppen: { Diffusion: ['Parfüm verteilt sich im Raum', 'Tinte färbt Wasser'], Osmose: ['Kirsche platzt im Regen', 'Rosine quillt in Wasser'] } },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Wasser strömt durch eine {halbdurchlässige} Membran zur Seite mit der {höheren} Konzentration gelöster Stoffe.', dazu: ['niedrigeren', 'undurchlässige'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Was passiert mit roten Blutkörperchen in destilliertem Wasser?', richtig: 'Sie nehmen Wasser auf und platzen.', falsch: ['Sie schrumpfen.', 'Sie bleiben gleich.', 'Sie teilen sich.'] },
        { art: 'zuordnen', frage: 'Was geschieht mit der Pflanzenzelle?', paare: [['destilliertes Wasser', 'nimmt Wasser auf, wird prall'], ['gleich konzentrierte Lösung', 'bleibt unverändert'], ['starke Salzlösung', 'Zellmembran löst sich ab']] },
        { art: 'zahl', frage: 'Ein Kartoffelstreifen ist zuerst 50 mm lang, nach einer Stunde 47 mm. Um wie viel Prozent ist er kürzer geworden?', wert: 6, einheit: '%', tol: 0.0167, weg: ['50 mm − 47 mm = 3 mm', '3 : 50 = 0,06 = 6 %'] },
        { frage: 'Warum bekommen Patienten eine 0,9-prozentige Kochsalzlösung und kein reines Wasser in die Vene?', richtig: 'Sie hat dieselbe Konzentration gelöster Teilchen wie das Blut.', falsch: ['Salz tötet Bakterien ab.', 'Reines Wasser ist zu teuer.', 'Salz liefert Energie.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Im Winter wird auf Straßen Salz gestreut. Im Frühjahr vertrocknen Bäume am Straßenrand, obwohl der Boden feucht ist. Erkläre.', muster: 'Das Salz erhöht die Konzentration im Bodenwasser. Ist sie höher als in den Wurzelzellen, können diese kein Wasser mehr aufnehmen oder verlieren sogar welches. Der Baum vertrocknet, obwohl Wasser vorhanden ist.' },
        { art: 'offen', frage: 'Man legt eine geschälte rohe und eine geschälte gekochte Kartoffel, beide mit einer Mulde voll Zucker, in Wasser. Nur in der rohen füllt sich die Mulde mit Flüssigkeit. Erkläre.', muster: 'In der rohen Kartoffel sind die Zellmembranen heil und halbdurchlässig. Wasser strömt durch die Zellen zum Zucker. Beim Kochen wurden die Membranen zerstört. Sie halten den Zucker nicht mehr zurück, deshalb gibt es keine Osmose.' },
        A.berichtige,
      ] },
  ],
};
