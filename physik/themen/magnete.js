// Stabmagnet als Schema: N rot, S grün
const stab = (x, y, links, rechts, b = 60) => [[x, links], [x + b, rechts]].map(([px, p]) => `<rect x="${px}" y="${y}" width="${b}" height="34" fill="var(--z-${p === 'N' ? 'rot' : 'gruen'})"/><text x="${px + b / 2}" y="${y + 23}" font-size="18" font-weight="bold" text-anchor="middle" fill="var(--flaeche)">${p}</text>`).join('');
const zwei = (a, b, c, d) => ({ svg: `<svg viewBox="0 0 360 70">${stab(30, 18, a, b)}${stab(210, 18, c, d)}</svg>`, alt: `Zwei Stabmagnete nebeneinander. Linker Magnet: links ${a}, rechts ${b}. Rechter Magnet: links ${c}, rechts ${d}.` });
const nadelbild = { svg: `<svg viewBox="0 0 360 170">${stab(120, 68, 'N', 'S')}<path d="M110 62C40 -5 320 -5 250 62" fill="none" stroke="var(--grau)" stroke-width="2"/><path d="M110 108C40 175 320 175 250 108" fill="none" stroke="var(--grau)" stroke-width="2"/><path d="M190 12l-12 -1m12 1l-9 8" stroke="none"/><text x="180" y="40" font-size="20" text-anchor="middle" fill="var(--text)">?</text></svg>`, alt: 'Stabmagnet mit dem Nordpol links und dem Südpol rechts, oben und unten eine Feldlinie vom einen zum anderen Ende' };

export default {
  einstieg: 'Eine Büroklammer springt an den Magneten, noch bevor er sie berührt. Ein Stück Kupferdraht bleibt dagegen einfach liegen.',
  abschnitte: [
    { titel: 'Was ein Magnet anzieht', teile: [
      'Ein **Magnet**, der seine Kraft dauerhaft behält, heißt **Dauermagnet**. Er zieht Körper aus **Eisen**, **Nickel** und **Cobalt** an, auch viele Stahlsorten, denn Stahl besteht vor allem aus Eisen. Diese Stoffe heißen **ferromagnetisch** oder einfach **magnetisierbar**.',
      { art: 'tabelle', kopf: ['wird angezogen', 'wird nicht angezogen'], zeilen: [['Eisennagel', 'Kupferdraht'], ['Büroklammer aus Stahl', 'Alufolie'], ['Nickelblech', 'Holz, Glas, Kunststoff'], ['Kühlschranktür aus Stahlblech', 'Gold und Silber']] },
      { art: 'irrtum', falsch: 'Magnete ziehen alle Metalle an.', richtig: 'Nur wenige Metalle werden angezogen. Aluminium, Kupfer, Gold und viele Edelstahlsorten nicht.' },
      'Die kupferfarbenen 1-, 2- und 5-Cent-Münzen haften trotzdem: Sie bestehen aus Stahl und haben nur außen eine Schicht Kupfer.',
      'Die magnetische Kraft wirkt durch Papier, Glas, Holz und Wasser hindurch. Der Magnet zieht das Eisen an, und das Eisen zieht den Magneten genauso stark an.',
    ] },
    { titel: 'Nordpol und Südpol', teile: [
      'An den Enden eines Stabmagneten ist die Kraft am größten. Diese Stellen heißen **Pole**, in der Mitte ist die Wirkung sehr schwach. Hängst du den Magneten drehbar auf, zeigt ein Ende nach Norden. Es heißt **Nordpol** (meist rot), das andere **Südpol** (meist grün).',
      { art: 'merke', text: 'Gleiche Pole stoßen sich ab. Ungleiche Pole ziehen sich an. Je näher die Magnete sind, desto größer ist die Kraft.' },
      { art: 'frage', aufgabe: { frage: 'Zwei Magnete: Was geschieht?', bild: zwei('S', 'N', 'N', 'S'), richtig: 'Sie stoßen sich ab.', falsch: ['Sie ziehen sich an.', 'Nichts.'], erkl: 'Zwischen ihnen liegen zwei Nordpole.' } },
    ] },
    { titel: 'Elementarmagnete', teile: [
      'Man kann sich ein Stück Eisen aus vielen winzigen Magneten zusammengesetzt denken. Sie heißen **Elementarmagnete**. Das ist ein **Modell**.',
      'In gewöhnlichem Eisen zeigen sie durcheinander und heben sich in ihrer Wirkung auf. Streichst du mehrmals in derselben Richtung mit einem Magnetpol über einen Stahlnagel, richten sie sich aus. Der Nagel ist dann selbst ein Magnet: Er ist **magnetisiert**. Starke Schläge oder große Hitze bringen die Elementarmagnete wieder durcheinander.',
      { art: 'modul', laden: () => import('../module/magnete-elementar.js'), titel: 'Elementarmagnete ausrichten', text: 'Richte die Elementarmagnete aus. Säge dann den Stab durch und schaue, welche Pole die Stücke haben.' },
      { art: 'merke', text: 'Teilt man einen Magneten, hat jedes Stück wieder einen Nordpol und einen Südpol. Einen einzelnen Pol gibt es nicht.' },
    ] },
    { titel: 'Das Magnetfeld', teile: [
      'Um jeden Magneten gibt es einen Bereich, in dem er auf Eisen und andere Magnete wirkt. Er heißt **Magnetfeld**. Du siehst es nicht, aber du kannst es nachweisen: Eine Kompassnadel dreht sich darin, und Eisenfeilspäne ordnen sich zu Linien.',
      'Diese Linien zeichnet man als **Feldlinien**. Auch sie sind ein Modell:',
      { art: 'liste', punkte: ['Sie verlaufen außerhalb des Magneten vom Nordpol zum Südpol.', 'Die Nordspitze einer Kompassnadel zeigt an jeder Stelle in Richtung der Feldlinie.', 'Wo die Linien dicht liegen, ist das Feld stark.', 'Feldlinien kreuzen sich nie.'] },
      { art: 'modul', laden: () => import('../module/magnete-feld.js'), titel: 'Feldlinien erkunden', text: 'Ziehe den Kompass um den Magneten. Schalte dann den zweiten Magneten ein, verschiebe ihn und drehe ihn um.' },
      { art: 'irrtum', falsch: 'Zwischen den Feldlinien ist kein Magnetfeld.', richtig: 'Das Feld ist überall um den Magneten. Gezeichnet werden nur einige Linien.' },
    ] },
    { titel: 'Magnete im Alltag', teile: [
      'Dauermagnete halten Kühlschranktüren dicht, Notizzettel an der Tafel und Taschenverschlüsse zu. Sie stecken in Lautsprechern, Kopfhörern, kleinen Elektromotoren, Fahrraddynamos und im Kompass. Auf Schrottplätzen und in der Müllsortierung trennen Magnete Eisen von anderen Stoffen.',
      'Magnete können auch stören oder schaden. Sie können Daten auf Magnetstreifen von Karten löschen, mechanische Uhren falsch gehen lassen und einen Kompass ablenken. Halte starke Magnete von Herzschrittmachern fern.',
      { art: 'merke', titel: 'Sicherheit', text: 'Kleine starke Magnete dürfen nie in den Mund. Werden zwei verschluckt, ziehen sie sich im Darm an und verletzen ihn schwer. Zwischen großen starken Magneten kann man sich die Finger quetschen.' },
    ] },
  ],
  versuche: [
    { titel: 'Was zieht der Magnet an?', frage: 'Welche Stoffe sind magnetisierbar, und wirkt die Kraft durch andere Stoffe?',
      material: ['Stabmagnet oder Haftmagnet', 'Büroklammern, Münzen, Alufolie, Nagel, Holzstück, Radiergummi, Schlüssel', 'Blatt Papier, Glas mit Wasser'],
      sicherheit: 'Halte den Magneten fern von Handy, Geldkarten und Herzschrittmachern.',
      schritte: ['Vermute für jeden Gegenstand, ob er angezogen wird.', 'Prüfe mit dem Magneten und trage das Ergebnis in eine Tabelle ein.', 'Lege eine Büroklammer in das Glas Wasser und führe sie von außen mit dem Magneten heraus.', 'Lege Papierblätter zwischen Magnet und Klammer, bis sie nicht mehr gehalten wird.'],
      beobachtung: 'Nagel und Stahlklammern werden angezogen, Holz, Gummi und Alufolie nicht. Manche Schlüssel und Münzen haften, andere nicht. Durch Glas, Wasser und einige Blätter wirkt die Kraft hindurch, mit mehr Abstand wird sie schwächer.',
      auswertung: ['Angezogen wird, was Eisen, Nickel oder Cobalt in ausreichender Menge und passender Form enthält. Ob eine Münze oder ein Schlüssel haftet, hängt vom Material ab.'] },
    { titel: 'Feldlinien sichtbar machen', frage: 'Wie sieht das Feld um einen Magneten aus?',
      material: ['ein oder zwei Stabmagnete', 'weißer Karton', 'Eisenfeilspäne im Streuer', 'kleiner Kompass', 'Bleistift'],
      sicherheit: 'Eisenfeilspäne nicht anfassen, nicht wegpusten und nicht in die Augen reiben. Nach dem Versuch Hände waschen.',
      schritte: ['Lege den Karton über den Magneten.', 'Streue wenige Späne gleichmäßig darauf und klopfe leicht an den Karton.', 'Zeichne das Muster ab oder fotografiere es.', 'Stelle den Kompass an verschiedene Stellen und zeichne die Richtung der Nadel als Pfeil ein.', 'Wiederhole mit zwei Magneten, einmal mit ungleichen und einmal mit gleichen Polen gegenüber.'],
      beobachtung: 'Die Späne bilden Bögen von Pol zu Pol und liegen an den Polen besonders dicht. Bei ungleichen Polen laufen Linien von einem Magneten zum anderen, bei gleichen Polen weichen sie einander aus.',
      auswertung: ['Jeder Span wird im Feld selbst zu einem kleinen Magneten und richtet sich wie eine Kompassnadel aus.'] },
    { titel: 'Einen Nagel magnetisieren', frage: 'Kann man aus einem Nagel einen Magneten machen?',
      material: ['Stahlnagel', 'Dauermagnet', 'Stecknadeln oder kleine Büroklammern', 'Hammer und Holzbrett'],
      sicherheit: 'Vorsicht mit Hammer und Nadeln. Lass beim Klopfen eine erwachsene Person helfen.',
      schritte: ['Prüfe, ob der Nagel Nadeln anzieht.', 'Streiche 30-mal mit einem Pol in derselben Richtung über den Nagel. Hebe den Magneten beim Zurückführen weit ab.', 'Prüfe erneut.', 'Klopfe mehrmals kräftig auf den Nagel und prüfe noch einmal.'],
      beobachtung: 'Nach dem Streichen hält der Nagel ein paar Nadeln, nach dem Klopfen weniger oder keine.',
      auswertung: ['Das Streichen richtet die Elementarmagnete aus, das Klopfen bringt sie wieder durcheinander.'] },
  ],
  merken: [
    { titel: 'Magnetisierbare Stoffe', text: 'Eisen, Nickel und Cobalt werden angezogen, die meisten anderen Stoffe nicht.' },
    { titel: 'Pole', text: 'Jeder Magnet hat Nordpol und Südpol. Gleiche stoßen sich ab, ungleiche ziehen sich an.' },
    { titel: 'Elementarmagnete', text: 'Im Modell besteht Eisen aus kleinen Magneten. Sind sie ausgerichtet, ist das Stück ein Magnet.' },
    { titel: 'Magnetfeld', text: 'Es ist der Wirkungsbereich eines Magneten.' },
    { titel: 'Feldlinien', text: 'Modell des Feldes: außen vom Nordpol zum Südpol, dicht bei starkem Feld.' },
  ],
  uebungen: [
    { id: 'pole', titel: 'Stoffe und Pole', text: 'Anziehen und abstoßen',
      leicht: [
        { art: 'sortieren', frage: 'Was zieht ein Magnet an?', gruppen: { 'wird angezogen': ['Eisennagel', 'Büroklammer aus Stahl', 'Nickelblech'], 'wird nicht angezogen': ['Kupferdraht', 'Alufolie', 'Glasmurmel', 'Holzlöffel'] } },
        { frage: 'Was geschieht?', bild: zwei('S', 'N', 'S', 'N'), richtig: 'Sie ziehen sich an.', falsch: ['Sie stoßen sich ab.', 'Nichts.'], erkl: 'In der Mitte stehen sich Nordpol und Südpol gegenüber.' },
        { frage: 'Was geschieht?', bild: zwei('N', 'S', 'S', 'N'), richtig: 'Sie stoßen sich ab.', falsch: ['Sie ziehen sich an.', 'Nichts.'] },
        { frage: 'Wo ist die Kraft eines Stabmagneten am größten?', richtig: 'an den beiden Enden', falsch: ['in der Mitte', 'überall gleich'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Gleiche Pole {stoßen sich ab}, ungleiche Pole {ziehen sich an}.', dazu: ['verschmelzen'] },
        { frage: 'Welche drei Metalle sind ferromagnetisch?', richtig: 'Eisen, Nickel, Cobalt', falsch: ['Eisen, Kupfer, Gold', 'Aluminium, Silber, Nickel'] },
      ],
      mittel: [
        { frage: 'Ein unbekannter Stab wird vom Nordpol eines Magneten angezogen. Ist er sicher ein Magnet?', richtig: 'Nein, unmagnetisches Eisen wird auch angezogen.', falsch: ['Ja, dann hat er vorne einen Südpol.', 'Ja, nur Magnete werden angezogen.'] },
        { frage: 'Wie erkennst du sicher, dass ein Stab selbst ein Magnet ist?', richtig: 'Ein Ende wird von einem bekannten Pol abgestoßen.', falsch: ['Er wird angezogen.', 'Er ist rot angestrichen.'], erkl: 'Abstoßung gibt es nur zwischen zwei Magneten.' },
        { frage: 'Ein Magnet wird in der Mitte zersägt. Was entsteht?', richtig: 'zwei Magnete mit je Nord- und Südpol', falsch: ['ein Nordpol und ein Südpol einzeln', 'zwei unmagnetische Stücke'] },
        { frage: 'Welche Münze lässt sich nicht mit dem Magneten aus dem Sand holen?', richtig: 'eine reine Kupfermünze', falsch: ['eine Münze aus reinem Nickel', 'ein Plättchen aus Eisen'] },
        { art: 'offen', frage: 'Wie kannst du Eisenschrauben und Messingschrauben schnell trennen?', muster: 'Mit einem Magneten durch den Haufen fahren. Die Eisenschrauben bleiben hängen, die Messingschrauben liegen, weil Messing aus Kupfer und Zink besteht.', punkte: ['Magnet', 'Eisen wird angezogen', 'Messing nicht'] },
        { art: 'sortieren', frage: 'Nutzen oder Störung durch Magnete?', gruppen: { Nutzen: ['Kühlschranktür hält dicht', 'Eisen aus Müll sortieren', 'Kompass'], Störung: ['Kartenstreifen wird gelöscht', 'Kompass neben Lautsprecher zeigt falsch'] } },
      ],
      schwer: [
        { art: 'offen', frage: 'An einem Magneten hängt eine Kette aus drei Büroklammern, ohne dass sie ineinander stecken. Erkläre das.', muster: 'Im Feld des Magneten richten sich die Elementarmagnete der ersten Klammer aus. Sie wird selbst zum Magneten und zieht die nächste an, diese die dritte.', punkte: ['Klammern werden magnetisiert', 'Elementarmagnete richten sich aus', 'jede zieht die nächste an'] },
        { frage: 'Ein Nordpol wird an das linke Ende eines unmagnetischen Nagels gehalten. Welcher Pol entsteht dort im Nagel?', richtig: 'ein Südpol', falsch: ['ein Nordpol', 'gar keiner'], erkl: 'Deshalb wird Eisen von beiden Polen angezogen.' },
        { frage: 'Zwei gleiche Stricknadeln, nur eine ist magnetisch. Du hast sonst nichts. Wie findest du sie?', richtig: 'Mit dem Ende der einen die Mitte der anderen berühren: Zieht es an, ist diese erste die magnetische.', falsch: ['Die beiden Enden aneinanderhalten: Die Nadel, die angezogen wird, ist der Magnet.', 'Beide in der Hand wiegen: Die etwas schwerere der beiden Nadeln ist der Magnet.'], tipp: 'Wie stark ist ein Magnet in der Mitte?' },
        { art: 'offen', frage: 'Warum verliert ein Magnet an Stärke, wenn man ihn oft auf den Boden fallen lässt?', muster: 'Durch die Stöße geraten die ausgerichteten Elementarmagnete wieder durcheinander. Ihre Wirkungen heben sich dann teilweise auf.', punkte: ['Erschütterung', 'Elementarmagnete durcheinander', 'schwächeres Feld'] },
      ] },
    { id: 'feld', titel: 'Magnetfeld und Feldlinien', text: 'Feldlinienbilder lesen',
      leicht: [
        { frage: 'Was ist ein Magnetfeld?', richtig: 'der Bereich, in dem ein Magnet wirkt', falsch: ['eine Wiese voller Magnete', 'die Oberfläche des Magneten'] },
        { frage: 'In welche Richtung laufen die Feldlinien außerhalb des Magneten?', richtig: 'vom Nordpol zum Südpol', falsch: ['vom Südpol zum Nordpol', 'im Kreis um die Mitte'] },
        { frage: 'Wo ist das Magnetfeld stark?', richtig: 'wo die Feldlinien dicht liegen', falsch: ['wo die Linien weit auseinander liegen', 'wo die Linien lang sind'] },
        { frage: 'Womit weist man ein Magnetfeld an einer Stelle nach?', richtig: 'mit einer Kompassnadel', falsch: ['mit einem Thermometer', 'mit einem Lineal'] },
        { frage: 'Können sich zwei Feldlinien kreuzen?', richtig: 'nein, nie', falsch: ['ja, an den Polen', 'ja, zwischen zwei Magneten'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Eisenfeilspäne ordnen sich zu {Linien}. Feldlinien sind ein {Modell}.', dazu: ['Kugeln', 'Magnet'] },
      ],
      mittel: [
        { frage: 'Der Magnet liegt mit dem Nordpol links. In welche Richtung zeigt die Pfeilspitze auf der oberen Feldlinie?', bild: nadelbild, richtig: 'nach rechts, zum Südpol', falsch: ['nach links, zum Nordpol', 'nach oben'] },
        { frage: 'Du stellst einen Kompass direkt vor den Nordpol eines Stabmagneten. Wohin zeigt die Nordspitze der Nadel?', richtig: 'vom Magneten weg', falsch: ['zum Magneten hin', 'quer zum Magneten'] },
        { frage: 'Du stellst einen Kompass mitten neben den Stabmagneten. Wie steht die Nadel?', richtig: 'parallel zum Magneten, Nordspitze in Richtung seines Südpols', falsch: ['parallel zum Magneten, Nordspitze in Richtung seines Nordpols', 'senkrecht zum Magneten'] },
        { frage: 'Zwischen zwei ungleichen Polen: Wie verlaufen die Feldlinien?', richtig: 'vom Nordpol hinüber zum Südpol', falsch: ['Sie weichen einander aus.', 'Dort gibt es keine Feldlinien.'] },
        { art: 'offen', frage: 'Skizziere das Feldlinienbild eines Stabmagneten und beschreibe es.', muster: 'Geschlossene Bögen auf beiden Seiten vom Nordpol zum Südpol mit Pfeilen in dieser Richtung. An den Polen liegen die Linien dicht, sie kreuzen sich nicht.', punkte: ['Pfeile von N nach S', 'Bögen auf beiden Seiten', 'dicht an den Polen', 'keine Kreuzungen'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Beschreibe, wie sich das Feld zwischen zwei Nordpolen von dem zwischen Nord- und Südpol unterscheidet.', muster: 'Zwischen Nord- und Südpol laufen die Linien von einem zum anderen, die Magnete ziehen sich an. Zwischen zwei Nordpolen biegen die Linien zur Seite ab und weichen sich aus, in der Mitte ist das Feld sehr schwach, die Magnete stoßen sich ab.', punkte: ['N und S: Linien verbinden', 'N und N: Linien weichen aus', 'schwache Stelle in der Mitte', 'Anziehung und Abstoßung'] },
        { frage: 'Warum ordnen sich Eisenfeilspäne entlang der Feldlinien, Kupferspäne aber nicht?', richtig: 'Die Eisenspäne werden selbst zu kleinen Magneten, Kupfer nicht.', falsch: ['Kupferspäne sind zu schwer.', 'Feldlinien gehen nicht durch Kupfer.'] },
        { frage: 'Ein Kompass liegt an einer Stelle zwischen zwei Magneten. Kann die Nadel dort zwei Richtungen gleichzeitig zeigen?', richtig: 'Nein, die Wirkungen beider Magnete ergeben zusammen eine Richtung.', falsch: ['Ja, jeder Magnet hat seine eigenen Linien, die sich kreuzen.', 'Ja, die Nadel bricht in zwei Teile.'] },
        { frage: 'Welche Aussage über das Feldlinienmodell stimmt?', richtig: 'Es zeigt Richtung und Stärke des Feldes, obwohl es die Linien nicht wirklich gibt.', falsch: ['Die Linien sind dünne, unsichtbare Fäden, die rings um den Magneten gespannt sind.', 'Außerhalb der gezeichneten Linien wirkt der Magnet nicht.'] },
      ] },
  ],
};
