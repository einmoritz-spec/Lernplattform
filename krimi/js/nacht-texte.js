/* Kampagne „Die Nacht, in der die Uhr stehen blieb“: alle Texte. Achtung, hier steht die Auflösung. Aufbau der Geschichte: NACHT.md
   Ein Schritt einer Szene: { b: Bild, t: Text } erzählt · { b, w: Figur, t, m: Miene } spricht · { frage, wahl: [[Antwort, was dann kommt, 1 = richtig]], plan: 1 zeigt den gelösten Plan }
   { spur: 1 } und { kram: 1 } zeigen, was der Fall ins Notizbuch legt · { umdrehen: 1 } dreht alle Kleinigkeiten um · { ende: 1 } ist der Schluss */
const NACHT = {
  titel: 'Die Nacht, in der die Uhr stehen blieb', klein: 'Eine Geschichte in zehn Fällen',
  worum: 'Laternau, am Abend vor dem großen Turmfest. Punkt sieben geht im Uhrturm das Licht aus. Als es wieder angeht, fehlt das goldene Zahnrad, und die Uhr steht still. Dir bleibt eine einzige Nacht, um es zu finden.',
  akte: [['Die Spur', ['nacht1', 'nacht2', 'nacht3']], ['Die Verfolgung', ['nacht4', 'nacht5', 'nacht6']], ['Die Wahrheit', ['nacht7', 'nacht8', 'nacht9', 'nacht10']]],
  faelle: {
    nacht1: {
      uhr: '19:00', ort: 'Uhrturm', titel: 'Als das Licht ausging', art: 'Wer war es?', der: 'Das Zahnrad', dem: 'dem Zahnrad', tat: 'hat es mitgenommen',
      ein: 'Punkt sieben ging im Uhrturm das Licht aus. Wo waren alle in diesem Moment? Das <b>?</b> ist das Feld, auf dem das Zahnrad lag.',
      rollen: { alma: 'Kakaowagen' }, fertig: 'Bartolo war allein beim Zahnrad!', spruch: 'Moment mal! Ich saß doch bloß auf einem Hocker!',
      vor: [
        { b: 'fest', t: 'Rund um den Uhrturm von Laternau hängen schon die bunten Lichter. Morgen wird gefeiert, denn die alte Turmuhr hat Geburtstag. Sie wird siebzig!' },
        { b: 'fest', w: 'berta', t: 'Endlich! Ich bin Berta, die Bürgermeisterin. Und du bist die beste Spürnase der Stadt. Na ja, die zweitbeste. Hallo, Caruso!' },
        { b: 'fest', w: 'alma', t: 'Ihr seid ja ganz durchgefroren. Hier, ein Kakao. Hört ihr die Uhr? Sie klingt heute so heiser.' },
        { b: 'fest', w: 'berta', t: 'Ach, Alma! Mit siebzig darf man heiser sein. Und jetzt hinauf in den Turm! Dort probt Bartolo, unser Zauberer, seine große Nummer für morgen.' },
        { b: 'dunkel', t: 'Der große Zeiger rückt auf die Zwölf. Gleich schlägt es sieben! Da macht es klick, und im ganzen Turm ist es stockdunkel.' },
        { b: 'leer', t: 'Das Licht geht wieder an. Aber warum tickt es nicht mehr? Im Uhrwerk fehlt das goldene Zahnrad! Die Zeiger stehen still, auf Punkt sieben.' },
        { b: 'leer', w: 'conrad', t: 'Ich bin Conrad, der Türmer. An mir kommt sonst nicht mal eine Taube vorbei! Wir waren zu viert hier: Alma, Bartolo, der kleine Dario und ich.' }
      ],
      nach: [
        { b: 'fenster', t: 'Bartolo also! Du drehst dich zu ihm um, aber sein Hocker ist leer. Oben am Fenster flattert noch ein Zipfel von seinem Umhang. Dann ist Bartolo weg.' },
        { b: 'fenster', w: 'conrad', t: 'Da liegt was. Eine Sternkarte, die gehört ihm. Ein Zauberer, dem die Karten aus dem Ärmel fallen? Na so was.' },
        { spur: 1 },
        { b: 'fenster', w: 'berta', t: 'Ach du liebe Zeit! Morgen früh um acht beginnt das Fest, und die Uhr steht! Lauf ihm nach und bring uns das Zahnrad zurück. Bitte!' },
        { kram: 1 }
      ],
      spur: ['sternkarte', 'Eine Sternkarte', 'Sie lag am Turmfenster. Bartolo hat sie auf der Flucht verloren.'],
      kram: ['farbeimer', 'Frische Farbe', 'Die Bank in der Turmstube ist frisch gestrichen. Die grüne Farbe klebt noch.', 'Wer auf dieser Bank saß, hat jetzt grüne Streifen. Dario hat welche. Alma hat keine.']
    },
    nacht2: {
      uhr: '20:00', ort: 'Marktplatz', titel: 'Caruso nimmt die Spur auf', art: 'Wer hat sie gefunden?', der: 'Die Sternkarte', dem: 'der Sternkarte', tat: 'hat sie gefunden',
      ein: 'Bartolo ist über den Markt gerannt und hat noch eine Karte verloren. Wer hat sie gefunden?',
      rollen: { berta: 'Bürgermeisterin', alma: 'Kakaowagen' }, fertig: 'Dario hat die Karte!', spruch: 'Hier! Und guck mal hinten drauf, da steht was!',
      vor: [
        { b: 'markt', t: 'Caruso steckt die Schnauze ins leere Uhrwerk und schnüffelt. Dann saust er los, die Treppe hinunter und quer über den Markt. Du kommst kaum hinterher.' },
        { b: 'markt', t: 'Er flitzt am Brunnen vorbei und an der Post vorbei. Vor dem Kakaowagen bremst er so scharf, dass ihm die Ohren nach vorn fliegen.' },
        { b: 'markt', w: 'caruso', t: 'Wuff! Wuff! Wuff!' },
        { b: 'markt', w: 'alma', t: 'Na, du Schlauer, riechst du meine Zimtsterne? Vorsicht, der Ofen ist heiß! Hier, einer für dich.' },
        { b: 'markt', w: 'berta', t: 'Caruso, gebettelt wird später! Bartolo ist hier mitten durch die Leute gerannt. Und schon wieder ist ihm etwas heruntergefallen.' }
      ],
      nach: [
        { b: 'karte', w: 'dario', t: 'Die lag auf der Straße, genau vor meinem Roller! Hinsetzen geht heute nicht mehr. Meine Hose ist hinten ganz grün und klebt.' },
        { b: 'karte', t: 'Du drehst die Karte um. Auf der Rückseite steht in goldener Schrift: Garderobe 13.' },
        { spur: 1 },
        { b: 'karte', w: 'berta', t: 'Garderobe 13? Die gibt es nur im Theater! Dort zaubert Bartolo jeden Samstag. Nichts wie hin!' },
        { kram: 1 }
      ],
      spur: ['sternkarte', 'Garderobe 13', 'Das steht hinten auf der Karte vom Marktplatz. Dario hat sie aufgehoben.'],
      kram: ['handschuhe', 'Ofenhandschuhe', 'In der Bäckerei fehlen die dicken Ofenhandschuhe. Eben hingen sie noch am Backofen.', 'Die braucht man, wenn man ein glühend heißes Zahnrad aus dem Feuer holt.', 'Vorsicht, der Ofen ist heiß!']
    },
    nacht3: {
      uhr: '21:00', ort: 'Theater', titel: 'Garderobe 13', art: 'Wer hat ihn gefunden?', der: 'Der Samtkasten', dem: 'dem Samtkasten', tat: 'hat ihn gefunden',
      ein: 'In Bartolos Garderobe steht ein Kasten aus weichem Samt. Wer hat ihn gefunden?',
      rollen: { alma: 'Kakaowagen', bruno: 'Pförtner' }, fertig: 'Elif hat den Kasten gefunden!', spruch: 'Leer! Aber fühl mal, da ist eine runde Delle im Samt.',
      vor: [
        { b: 'theater', t: 'Im Theater riecht es nach Staub und Schminke. Plötzlich blendet dich eine Taschenlampe. Dahinter steht Bruno, der Pförtner. An ihm muss jeder vorbei.' },
        { b: 'theater', w: 'bruno', t: 'Halt, wer da? Ach, ihr sucht Bartolo. Der ist eben an mir vorbeigezischt! Heute Mittag hat er hier noch mit Conrad getuschelt. Ganz geheim.' },
        { b: 'theater', w: 'alma', t: 'Guten Abend, Bruno. Kakao mit Sahne, wie immer? Schön ist es bei euch. Hier glänzt sogar der Staub.' },
        { b: 'theater', w: 'bruno', t: 'Mit viel Sahne, bitte! Und ihr zwei dürft euch umsehen. Garderobe 13 ist ganz unten. Aber wehe, jemand setzt sich auf die Kostüme!' }
      ],
      nach: [
        { b: 'kasten', w: 'elif', t: 'Ihr habt Bartolo ganz knapp verpasst! Er hat etwas aus dem Kasten geholt und unter den Umhang gesteckt. Rund war es, und golden!' },
        { b: 'kasten', t: 'Rund und golden? Dein Herz macht einen Hüpfer. Das muss das Zahnrad sein!' },
        { spur: 1 },
        { b: 'dach', t: 'Da scheppert es über euch. Bartolo rennt mit wehendem Umhang über die Dächer, genau auf das Riesenrad zu.' },
        { b: 'dach', w: 'elif', t: 'Er will zum Rummel! Wenn er dort im Gedränge verschwindet, findest du ihn nie. Lauf!' },
        { kram: 1 }
      ],
      spur: ['samtkasten', 'Ein leerer Samtkasten', 'Bartolo hat etwas herausgeholt. Es war rund und golden.'],
      kram: ['goldpuder', 'Goldpuder', 'Auf dem Schminktisch fehlt eine Dose. Nur ein Ring aus Goldpuder ist noch da.', 'Ein wenig Goldpuder, und eine geflickte Stelle glänzt wieder wie neu.', 'Hier glänzt sogar der Staub.']
    },
    nacht4: {
      uhr: '22:00', ort: 'Rummel', titel: 'Über den Rummel', art: 'Wo ist er hin?', der: 'Der Zauberer', dem: 'dem Zauberer', tat: 'hat ihn gesehen',
      ein: 'Riesenrad, Karussell oder Naschgasse? Finde heraus, wo Bartolo war. Von dort ist er zum nächsten Ausgang gerannt.',
      rollen: { alma: 'Kakaowagen' }, fertig: 'Caruso hat ihn gesehen!', spruch: 'Wuff! Wuff! Wuuuff!',
      vor: [
        { b: 'rummel', t: 'Auf dem Rummel dudelt die Musik, und es duftet nach gebrannten Mandeln. Mitten im Gedränge hüpft ein Hut mit Sternen auf und ab. Da ist er!' },
        { b: 'rummel', w: 'esra', t: 'Halt! Es gibt drei Ausgänge. Vom Riesenrad geht es zum Fluss, vom Karussell zum Bahnhof, von der Naschgasse in die Altstadt.' },
        { b: 'rummel', w: 'alma', t: 'So eine Rennerei! Da klopft einem ja das Herz. Hier, eine Tüte Mandeln für unterwegs.' }
      ],
      nach: [
        { frage: 'Caruso hat Bartolo gesehen! Wohin lauft ihr jetzt?', plan: 1, wahl: [['Vom Riesenrad zum Fluss', 'Am Fluss schimpfen nur ein paar verschlafene Enten. Schau noch einmal auf den Plan: Wo ist das Fragezeichen? Dort war Bartolo.'], ['Vom Karussell zum Bahnhof', 'Genau! Bartolo war beim Karussell, und von dort geht es zum Bahnhof.', 1], ['Aus der Naschgasse in die Altstadt', 'In der Altstadt hörst du nur Schnarchen. Schau noch einmal auf den Plan: Wo ist das Fragezeichen? Dort war Bartolo.']] },
        { b: 'karussell', t: 'Bartolo springt vom Karussell und verbeugt sich vor dir, als gäbe es Applaus. Dann flitzt er durchs Tor. Hinter ihm segelt eine Karte zu Boden.' },
        { spur: 1 },
        { b: 'karussell', w: 'dario', t: 'Schon wieder eine! Wie viele hat der denn noch? Der verliert ja mehr Karten als ich beim Quartett.' },
        { kram: 1 }
      ],
      spur: ['sternkarte', 'Noch eine Sternkarte', 'Auf diese ist eine Lokomotive gemalt. Also ab zum Bahnhof!'],
      kram: ['hammer', 'Ein Hammer', 'Am Hau-den-Lukas ist der kleine Hammer weg. Der große ist noch da.', 'Damit klopft man heißes Metall wieder glatt.', 'Da klopft einem ja das Herz.']
    },
    nacht5: {
      uhr: '23:00', ort: 'Bahnhof', titel: 'Der letzte Zug', art: 'Wo ist er hin?', der: 'Der Zauberer', dem: 'dem Zauberer', tat: 'hat ihn gesehen',
      ein: 'Zwei Züge stehen bereit, gleich pfeift es. Wo war Bartolo? Und wer hat ihn gesehen?',
      rollen: { berta: 'Bürgermeisterin', alma: 'Kakaowagen' }, fertig: 'Carla hat ihn gesehen!', spruch: 'Na klar, auf dem Bahnsteig! Er hat mir sogar gewinkt.',
      vor: [
        { b: 'bahnhof', t: 'Dampf zischt über die Gleise. Zwei Züge wollen gleich los: der Nachtzug vom Bahnsteig und ein Güterzug vom Abstellgleis.' },
        { b: 'bahnhof', w: 'berta', t: 'Ach du liebe Zeit, da ist sein Hut! Und da drüben auch! In jedem Zug einer. Ich wette, unter einem davon steckt gar kein Zauberer.' },
        { b: 'bahnhof', w: 'alma', t: 'Nur die Ruhe. Trinkt erst einmal einen Schluck Kakao. Dann läuft alles wie geschmiert.' }
      ],
      nach: [
        { frage: 'Es pfeift! In welchen Zug springst du?', plan: 1, wahl: [['Vom Abstellgleis in den Güterzug', 'Im Güterzug kullern dir nur Rüben entgegen. Schau noch einmal auf den Plan: Wo ist das Fragezeichen? Dort war Bartolo.'], ['Vom Bahnsteig in den Nachtzug', 'Richtig! Bartolo war auf dem Bahnsteig, und dort steht der Nachtzug.', 1]] },
        { b: 'zugab', t: 'Du springst auf, Caruso hinterher. Drinnen sitzen schon Dario und Edda aus dem Archiv. Alma schiebt noch schnell ihren Wagen hinein, und los geht es!' },
        { b: 'zugab', w: 'carla', t: 'Den Zug kenne ich, mit dem fährt jede Nacht meine Post. Einmal um den See und wieder nach Hause. Bis ein Uhr hält er nirgends an.' },
        { b: 'zugab', t: 'Nirgends? Du musst grinsen. Dann kann auch kein Zauberer aussteigen. Bartolo sitzt in der Falle!' },
        { spur: 1 }, { kram: 1 }
      ],
      spur: ['sternkarte', 'Eine Karte am Bahnsteig', 'Darauf sind ein Mond und ein See. Genau dort fährt der Nachtzug entlang.'],
      kram: ['oelkanne', 'Eine Ölkanne', 'Neben der Dampflok fehlt die Ölkanne. Nur ein Ölfleck ist noch da.', 'Ein Tropfen Öl, und ein Zahnrad läuft wieder ganz leise.', 'Dann läuft alles wie geschmiert.']
    },
    nacht6: {
      uhr: '0:00', ort: 'Nachtzug', titel: 'Um Mitternacht', art: 'Wo steckt er?', der: 'Der Zauberer', dem: 'dem Zauberer', tat: 'hat ihn gefunden',
      ein: 'Der Zug hält nicht an, also muss Bartolo noch hier sein. Wer hat ihn gefunden, und in welchem Wagen?',
      rollen: { alma: 'Kakaowagen', bruno: 'Pförtner' }, fertig: 'Edda hat ihn gefunden!', spruch: 'Psst! Hier schnarcht ein Zauberhut.',
      vor: [
        { b: 'zug', t: 'Mitternacht. Draußen glitzert der See, drinnen rattern die Räder. Der Zug hat vier Wagen. In einem davon steckt Bartolo.' },
        { b: 'zug', w: 'edda', t: 'Ich bin Edda und hüte die alten Bücher im Archiv. Verschwundenes finde ich fast immer wieder. Nur einen Zauberer habe ich noch nie gesucht.' },
        { b: 'zug', w: 'alma', t: 'Uff, so ein Wagen ist ganz schön schwer! Und Bartolo, der Ärmste, ist die ganze Zeit gerannt. An seiner Stelle läge ich längst im Bett.' }
      ],
      nach: [
        { b: 'gestellt', t: 'Du ziehst im Schlafwagen den Vorhang zur Seite. Da ist er! Und unter seinem Umhang glänzt es rund und golden.' },
        { b: 'gestellt', w: 'bartolo', m: 'ertappt0', t: 'Verehrtes Publikum, ich gebe auf! Ihr wollt wissen, was ich hier verstecke? Bitte sehr. Simsalabim!' },
        { b: 'dose', t: 'Es ist eine Keksdose. Rund, golden und bis zum Rand voll mit Zimtsternen.' },
        { b: 'dose', w: 'bartolo', t: 'Die verstecke ich immer im Samtkasten, sonst futtert Elif mir alles weg. Alma hat sie gebacken. Nimm ruhig einen. Aber wirklich nur einen!' },
        { b: 'dose', w: 'bartolo', t: 'Das Zahnrad? Das habe ich nicht. Ich war gar nicht beim Uhrwerk! Mein Hocker stand in der Turmstube. Großes Zaubererehrenwort!' },
        { b: 'dose', t: 'Dir brummt der Kopf. Du hast doch selbst herausgefunden, wo Bartolo war! Oder hat dir im Turm jemand nicht die Wahrheit gesagt?' },
        { spur: 1 }, { kram: 1 }
      ],
      spur: ['keksdose', 'Eine goldene Keksdose', 'Rund und golden, aber kein Zahnrad. Bartolo sagt, er war nie beim Uhrwerk.'],
      kram: ['waage', 'Die Gepäckwaage', 'Jemand hat im Gepäckwagen etwas gewogen. Der Zeiger steht noch auf sieben Kilo.', 'Sieben Kilo. Genau so viel wiegt das goldene Zahnrad.', 'Uff, so ein Wagen ist ganz schön schwer!']
    },
    nacht7: {
      uhr: '1:00', ort: 'Speisewagen', titel: 'Einer flunkert', art: 'Wer flunkert?', der: 'Der Zettel', dem: 'dem Zettel', tat: 'hat ihn versteckt',
      ein: 'Aus Bartolos Hut ist ein Zettel gefallen, und jemand hat ihn schnell versteckt. Wer hat ihn, und wer flunkert?',
      rollen: { alma: 'Kakaowagen' }, fertig: 'Conrad hat den Zettel!', spruch: 'Na schön. Ich habe geflunkert. Da ist er.',
      vor: [
        { b: 'speisewagen', t: 'Ihr sitzt im Speisewagen, da schlurft auch noch Conrad herein. Er ist einfach mitgefahren. Ohne das Ticken seiner Uhr kann er nicht schlafen, brummt er.' },
        { b: 'speisewagen', t: 'Bartolo nimmt den Hut ab, und ein Zettel segelt heraus. Da rumpelt der Zug, die Lampe flackert, und schon ist der Zettel verschwunden.' },
        { b: 'speisewagen', w: 'dario', t: 'Ich hab ihn nicht, ehrlich! Aber einer von euch flunkert. So was merke ich bei meiner Schwester auch immer sofort.' },
        { b: 'speisewagen', w: 'alma', t: 'Kakao für alle! Umrühren müsst ihr leider mit der Gabel. Und keine Sorge: Flunkern kommt am Ende immer heraus.' }
      ],
      nach: [
        { b: 'zettel', t: 'Du streichst den Zettel glatt. Turm, Theater, Rummel, Bahnhof, Nachtzug: Da steht Bartolos ganze Flucht. Sie war von Anfang an geplant!' },
        { b: 'zettel', t: 'Darunter steht: „C.: Um sieben Licht aus! B.: Überall eine Karte liegen lassen! Wir brauchen Zeit bis morgen früh.“' },
        { b: 'zettel', w: 'conrad', m: 'ertappt0', t: 'Ja, das mit dem Licht war ich. Ausgerechnet ich, der Türmer! Mir war den ganzen Abend schlecht davon.' },
        { b: 'zettel', w: 'conrad', t: 'Für wen, das verrate ich nicht. Ich habe mein Wort gegeben. Vor sechzig Jahren schon.' },
        { b: 'zettel', w: 'bartolo', t: 'Und die Karten habe ich mit Absicht verstreut. Du solltest mir ja folgen! Ein Bartolo verliert keine Karten. Niemals!' },
        { spur: 1 },
        { frage: 'B. ist Bartolo, und C. ist Conrad. Was haben die beiden getan?', wahl: [['Bartolo hat das Zahnrad doch', 'Er hatte nur Kekse. Und du warst ihm die ganze Nacht auf den Fersen. Überleg noch einmal!'], ['Sie haben uns abgelenkt, für jemand anderen', 'Ja! Alle sind Bartolo nachgerannt, und jemand anderes hatte in aller Ruhe Zeit. Aber wofür?', 1], ['Es war ein Zaubertrick', 'Ein Trick war es schon. Aber das Zahnrad ist wirklich weg. Überleg noch einmal!']] },
        { kram: 1 }
      ],
      spur: ['wegzettel', 'Der Plan auf dem Zettel', 'B. sollte weglaufen, C. sollte das Licht ausmachen. Aber wer hat sich das ausgedacht?'],
      kram: ['loeffel', 'Ein Silberlöffel', 'Auf dem Tisch im Speisewagen fehlt ein Löffel aus Silber. Die Gabel liegt noch da.', 'Silber schmilzt im Feuer. Damit füllt man einen Riss.', 'Umrühren müsst ihr leider mit der Gabel.']
    },
    nacht8: {
      uhr: '3:00', ort: 'Stadtarchiv', titel: 'Das alte Foto', art: 'Wer hat es gefunden?', der: 'Das Foto', dem: 'dem Foto', tat: 'hat es gefunden',
      ein: 'Im Archiv steht alles über die Turmuhr. Irgendwo steckt auch ein altes Foto. Wer hat es gefunden?',
      rollen: { berta: 'Bürgermeisterin', alma: 'Kakaowagen', fred: 'Bäcker' }, fertig: 'Edda hat das Foto gefunden!', spruch: 'Sechzig Jahre alt! Und hinten hat jemand etwas draufgeschrieben.',
      vor: [
        { b: 'archiv', t: 'Drei Uhr nachts. Der Zug ist zurück, und Laternau schläft. Nur im Stadtarchiv knipst Edda noch einmal das Licht an.' },
        { b: 'archiv', w: 'edda', t: 'Vor sechzig Jahren, hat Conrad gesagt? Dann finden wir hier etwas. Ich habe alles aufgehoben, sogar den Speiseplan der Schule von damals.' },
        { b: 'archiv', w: 'alma', t: 'So viel Papier! Wer hier etwas finden will, muss ganz genau hinsehen.' },
        { b: 'archiv', t: 'Alle gähnen, aber alle suchen mit. An jeder Tür hängt ein Schild mit einer Zahl.' }
      ],
      nach: [
        { b: 'foto', t: 'Drei Kinder stehen oben im Turm, bei ihnen der alte Uhrmacher. Auf der Rückseite steht: „Meine Turmbande: A., B. und C.“' },
        { b: 'foto', w: 'edda', t: 'B. ist Bartolo, der trug schon damals eine Fliege! Dann ist C. bestimmt Conrad. Aber wer ist A.?' },
        { frage: 'Sieh dir das Mädchen auf dem Foto genau an. Wer trägt heute noch solche Ohrringe?', b: 'foto', wahl: [['Edda', 'Edda trägt eine goldene Brille, aber keine Perlen im Ohr. Und ihr Name fängt mit E an.'], ['Alma', 'Perlen im Ohr, ein Dutt und ein Name mit A. Das Mädchen ist Alma!', 1], ['Berta', 'Berta trägt gar keine Ohrringe. Und ihr Name fängt mit B an.']] },
        { b: 'foto', w: 'edda', t: 'Alma ist die Tochter des Uhrmachers? Das hat sie nie erzählt. Obwohl, gefragt hat sie wohl auch nie jemand.' },
        { spur: 1 }, { kram: 1 }
      ],
      spur: ['altesfoto', 'Die Turmbande', 'A., B. und C. sind Alma, Bartolo und Conrad. Sie kennen sich, seit sie Kinder waren.'],
      kram: ['lupe', 'Eine Lupe', 'Vom Lesetisch im Archiv ist die Lupe verschwunden.', 'Damit entdeckt man auch den allerfeinsten Riss.', 'Wer hier etwas finden will, muss ganz genau hinsehen.']
    },
    nacht9: {
      uhr: '5:00', ort: 'Uhrturm', titel: 'Noch einmal sieben Uhr', art: 'Wer war es wirklich?', der: 'Das Zahnrad', dem: 'dem Zahnrad', tat: 'hat es mitgenommen',
      ein: 'Noch einmal der Moment, als das Licht ausging. Alma saß nicht auf der Bank. Conrad hat gesehen, wo sie wirklich war.',
      rollen: { alma: 'Kakaowagen' }, fertig: 'Alma war beim Zahnrad!', spruch: 'Endlich! Ich dachte schon, mich fragt nie jemand.',
      vor: [
        { b: 'turmnacht', t: 'Fünf Uhr früh. Dein erster Fall lässt dir keine Ruhe. Du steigst noch einmal auf den Turm, und nur Caruso kommt mit.' },
        { b: 'turmnacht', t: 'Bartolo sagt, er war nie beim Uhrwerk. Und Conrad hat im Zug geflunkert. Was, wenn er nicht der Einzige war?' },
        { b: 'turmbank', t: 'Deine Taschenlampe streift die Bank. Die grüne Farbe klebt noch immer. Mittendrin ist ein Abdruck, gerade so groß wie ein Kinderpo.' },
        { frage: 'Das haben dir die vier gestern Abend erzählt. Welche Aussage kann nicht stimmen?', aussagen: 1, wahl: [['Alma', 'Genau! Die Farbe war nass, aber Almas Jacke ist blitzsauber. Die grüne Hose hat Dario!', 1], ['Bartolo', 'Einen Hocker gibt es auch in der Turmstube. Das kann also stimmen. Denk an die nasse Farbe!'], ['Conrad', 'Am Glockenseil ist auch der Lichtschalter. Das passt also. Denk an die nasse Farbe!'], ['Dario', 'Dario war weiter unten als Conrad. Das kann also stimmen. Denk an die nasse Farbe!']] },
        { b: 'turmbank', t: 'Hinter dir knarrt eine Stufe. Conrad steht in der Tür und dreht verlegen seine Mütze in den Händen.' },
        { b: 'turmbank', w: 'conrad', t: 'Du hast es also gemerkt. Gut so. Dann sage ich dir jetzt, was ich gesehen habe: Alma stand neben einem Hocker.' }
      ],
      nach: [
        { b: 'turmnacht', t: 'Alma. Die nette Alma mit dem Kakao. In jedem deiner Fälle war sie dabei, und du hast immer nur die Zimtsterne gesehen.' },
        { b: 'turmnacht', t: 'Du schlägst dein Notizbuch auf. Da stehen lauter Kleinigkeiten, die dir in dieser Nacht aufgefallen sind. Dreh sie einmal um!' },
        { umdrehen: 1 },
        { frage: 'Das ist lauter Werkzeug. Damit repariert man ein Zahnrad! Aber wo? Ein Ding stand in jedem deiner Pläne.', plaene: 1, wahl: [['Eine Bank', 'Eine Bank gab es nicht überall. Schau dir die Pläne noch einmal an.'], ['Der Kakaowagen', 'Der Kakaowagen! Er war immer da. Und unter der Kanne brennt ein Ofen.', 1], ['Eine Uhr', 'Eine Uhr gab es nicht überall. Schau dir die Pläne noch einmal an.']] },
        { b: 'alma', t: 'Du klappst die Tür am Kakaowagen auf. Warmes Licht fällt heraus. Und mittendrin, blank und golden, liegt das Zahnrad.' },
        { b: 'alma', w: 'alma', t: 'Mein Vater hat es gemacht. Aber jetzt hatte es einen Riss. Beim ersten Schlag zum Fest wäre es zersprungen, und die ganze Uhr mit ihm.' },
        { b: 'alma', w: 'alma', t: 'Ich habe es Berta gesagt. Ich habe es allen gesagt. „Ach, Alma“, hieß es immer nur. Da habe ich eben die Turmbande zusammengerufen.' },
        { b: 'alma', w: 'bartolo', m: 'froh', t: 'Und ich bin gerannt, damit keiner in den Kakaowagen guckt. Über die Dächer, in meinem Alter! Meine beste Vorstellung!' },
        { b: 'alma', w: 'alma', t: 'Geflunkert habe ich nur einmal, das mit der Bank. Sonst habe ich die ganze Nacht die Wahrheit gesagt. Zugehört hast nur du.' },
        { b: 'alma', t: 'Vom Riss ist nichts mehr zu sehen. Jetzt muss das Zahnrad zurück in die Uhr. Und zwar bis Punkt sieben!' }
      ]
    },
    nacht10: {
      uhr: '6:50', ort: 'Uhrturm', titel: 'Punkt sieben', art: 'Wer muss wohin?', der: 'Das Zahnrad', dem: 'dem Zahnrad', tat: 'setzt es ein',
      ein: 'Noch zehn Minuten, und alle packen mit an! Finde heraus, wer jetzt wohin muss.',
      rollen: { alma: 'Uhrmacherin', fred: 'Bäcker' }, fertig: 'Alma setzt das Zahnrad ein!', spruch: 'Alle bereit? Dann los. Drei, zwei, eins …',
      vor: [
        { b: 'morgen', t: 'Der Himmel wird rosa. Gestern um sieben ist die Uhr stehen geblieben. Läuft sie heute um Punkt sieben wieder los, dann geht sie genau richtig!' },
        { b: 'morgen', w: 'alma', t: 'Allein schaffe ich das nicht. Ich brauche jemanden am Seil, an der Kurbel und am Hebel. Und jemand muss mir von der Treppe leuchten.' },
        { b: 'morgen', w: 'bartolo', t: 'Die Turmbande, wieder vereint! Nach sechzig Jahren! Hat jemand ein Taschentuch? Meins ist leider eine Taube.' },
        { b: 'morgen', w: 'dario', t: 'Ich mache auch mit! Nur Goldi muss unten bleiben. Die ist eine Elster, und sie guckt das Zahnrad schon ganz verliebt an.' }
      ],
      nach: [
        { b: 'sieben', t: 'Klack! Das Zahnrad sitzt. Das Pendel schwingt, die Zeiger zittern, und alle halten die Luft an …' },
        { b: 'sieben', t: 'Dong! Siebenmal schallt es über die Dächer von Laternau. Und die Uhr hat keine einzige Minute verpasst.' },
        { b: 'platz', w: 'berta', t: 'Du hast mich gewarnt, und ich habe nur „Ach, Alma“ gesagt. Das tut mir leid. Möchtest du unsere Uhrmacherin sein?' },
        { b: 'platz', w: 'alma', m: 'froh', t: 'Sehr gern. Aber der Kakaowagen bleibt! Und alles Geliehene bringe ich heute noch zurück. Nur der Löffel, der steckt jetzt im Zahnrad.' },
        { b: 'neufoto', t: 'Dann macht Edda ein neues Foto. Conrad nimmt einen Stift und schreibt auf die Rückseite: „Die Turmbande: A., B., C. und D.“' },
        { b: 'neufoto', w: 'dario', m: 'froh', t: 'D wie Dario!' },
        { b: 'neufoto', w: 'alma', m: 'froh', t: 'D wie Dario. Und D wie du.' },
        { ende: 1 }
      ]
    }
  },
  ende: ['Fall gelöst', 'Zehn Fälle in einer einzigen Nacht. Und du hast die eine gesehen, die alle anderen übersehen haben.', 'Die Turmbande: A., B., C. und du']
};
if (typeof module != 'undefined') module.exports = NACHT;
