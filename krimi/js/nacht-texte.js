/* Kampagne „Die Nacht, in der die Uhr stehen blieb“: alle Texte. Achtung, hier steht die Auflösung. Aufbau der Geschichte: NACHT.md
   Ein Schritt einer Szene: { b: Bild, t: Text } erzählt · { b, w: Figur, t, m: Miene } spricht · { frage, wahl: [[Antwort, was dann kommt, 1 = richtig]], plan: 1 zeigt den gelösten Plan }
   { spur: 1 } und { kram: 1 } zeigen, was der Fall ins Notizbuch legt · { umdrehen: 1 } dreht alle Kleinigkeiten um · { ende: 1 } ist der Schluss */
const NACHT = {
  titel: 'Die Nacht, in der die Uhr stehen blieb', klein: 'Eine Geschichte in zehn Fällen',
  worum: 'Morgen feiert Laternau den Geburtstag seiner alten Turmuhr. Doch am Abend vorher geht im Turm das Licht aus, und das goldene Zahnrad ist weg. Ohne Zahnrad keine Uhr, ohne Uhr kein Fest. Dir bleibt eine Nacht, um es zu finden.',
  // Steht klein neben dem Namen, wenn jemand spricht. So muss sich niemand mit „Ich bin …“ vorstellen.
  wer: { alma: 'vom Kakaowagen', bartolo: 'Zauberer', berta: 'Bürgermeisterin', bruno: 'Pförtner', carla: 'Postbotin', caruso: 'dein Hund', conrad: 'Turmwächter', dario: 'Conrads Enkel', edda: 'aus dem Stadtarchiv', elif: 'hilft beim Zaubern', esra: 'Feuerwehrfrau' },
  akte: [['Die Spur', ['nacht1', 'nacht2', 'nacht3']], ['Die Verfolgung', ['nacht4', 'nacht5', 'nacht6']], ['Die Wahrheit', ['nacht7', 'nacht8', 'nacht9', 'nacht10']]],
  faelle: {
    nacht1: {
      uhr: '19:00', ort: 'Uhrturm', titel: 'Als das Licht ausging', art: 'Wer war es?', der: 'Das Zahnrad', dem: 'dem Zahnrad', tat: 'hat es mitgenommen',
      ich: 1, ein: 'Punkt sieben ging im Uhrturm das Licht aus. Das <b>?</b> ist das Feld, auf dem das Zahnrad lag. Lies, was die vier dir erzählt haben. Wer war dort?',
      rollen: { alma: 'Kakaowagen', dario: 'Conrads Enkel' }, fertig: 'Bartolo war allein beim Zahnrad!', spruch: 'Moment mal! Ich saß doch bloß auf einem Hocker!',
      vor: [
        { b: 'fest', t: 'Seit siebzig Jahren schlägt in Laternau die große Turmuhr. Noch nie ist sie stehen geblieben. Morgen früh um acht feiert die ganze Stadt den Geburtstag der Uhr.' },
        { b: 'fest', t: 'Heute Abend wird das Fest geprobt. Du schaust zu, mit deinem Hund Caruso. Seit ihr zwei den gestohlenen Maibaum gefunden habt, kennt euch hier jeder.' },
        { b: 'fest', w: 'alma', t: 'Hier, ein Kakao für dich. Und Berta, hör doch mal, die Uhr! Sie klingt ganz heiser. Da stimmt etwas nicht.' },
        { b: 'fest', w: 'berta', t: 'Ach, Alma! Die Uhr ist alt, da darf sie heiser klingen. Bring lieber den Kakao in den Turm. Alle warten schon, die Probe fängt gleich an!' },
        { b: 'probe', t: 'Hier oben soll das Fest beginnen: Conrad läutet die Glocke, sein Enkel Dario hilft ihm, und Bartolo zaubert am Turmfenster. Alma bringt allen Kakao.' },
        { b: 'probe', w: 'bartolo', t: 'Morgen lasse ich etwas verschwinden, etwas ganz Großes! Davon wird Laternau noch in hundert Jahren reden!' },
        { b: 'dunkel', t: 'Du wartest mit Berta unten auf dem Platz. Gleich schlägt es sieben! Da macht es klick, und im ganzen Turm geht das Licht aus.' },
        { b: 'leer', t: 'Ihr rennt die Treppe hinauf. Das Licht brennt schon wieder, aber die Uhr tickt nicht mehr. Jemand hat das goldene Zahnrad herausgenommen!' },
        { b: 'leer', w: 'berta', t: 'Ohne das Zahnrad geht die Uhr nicht, und das Fest fällt aus. Du hast den Maibaum gefunden. Hilfst du uns noch einmal?' },
        { b: 'leer', w: 'conrad', t: 'Außer uns war niemand im Turm. Nur Alma, Bartolo, Dario und ich. Dann war es wohl einer von uns. Oje.' },
        { b: 'leer', t: 'Du fragst alle vier: Wo wart ihr, als das Licht ausging? Was sie dir erzählen, schreibst du genau auf.' }
      ],
      nach: [
        { b: 'fenster', t: 'Nach allem, was du gehört hast, war Bartolo beim Zahnrad. Doch der klettert schon aus dem Fenster und rennt mit wehendem Umhang über die Dächer davon!' },
        { b: 'fenster', w: 'berta', t: 'Etwas ganz Großes wollte er verschwinden lassen. Aber doch nicht unser Zahnrad! Morgen um acht geht das Fest los!' },
        { b: 'fenster', w: 'dario', t: 'Guck mal, hier liegt noch eine Karte von ihm! Komisch. Verlieren Zauberer denn einfach so Karten?' },
        { spur: 1 },
        { b: 'fenster', w: 'alma', t: 'Ihr wollt ihm nach? Dann komme ich mit. Wer die ganze Nacht sucht, braucht etwas Warmes.' },
        { b: 'fenster', t: 'Auch Berta und Dario kommen mit. Bis morgen früh um acht müsst ihr Bartolo finden.' },
        { kram: 1 }
      ],
      spur: ['sternkarte', 'Eine Sternkarte', 'Sie lag am Turmfenster. Bartolo hat sie auf der Flucht verloren.'],
      kram: ['farbeimer', 'Frische Farbe', 'Die Bank in der Turmstube ist frisch gestrichen. Die grüne Farbe klebt noch.', 'Wer auf dieser Bank saß, hat jetzt grüne Streifen. Dario hat welche. Alma hat keine.']
    },
    nacht2: {
      uhr: '20:00', ort: 'Marktplatz', titel: 'Caruso nimmt die Spur auf', art: 'Wer hat sie gefunden?', der: 'Die Sternkarte', dem: 'der Sternkarte', tat: 'hat sie gefunden',
      ein: 'Bartolo ist über den Markt gerannt und hat noch eine Karte verloren. Wer hat sie gefunden?',
      rollen: { berta: 'Bürgermeisterin', alma: 'Kakaowagen', dario: 'Conrads Enkel' }, fertig: 'Dario hat die Karte!', spruch: 'Hier! Und guck mal hinten drauf, da steht was!',
      vor: [
        { b: 'markt', t: 'Caruso schnuppert dort, wo das Zahnrad war. Dann saust er los, die Treppe hinunter und hinaus auf den Marktplatz. Er hat eine Spur!' },
        { b: 'markt', t: 'Er flitzt am Brunnen vorbei und an der Post vorbei. Doch vor Almas Kakaowagen bremst er so scharf, dass ihm die Ohren nach vorn fliegen.' },
        { b: 'markt', w: 'caruso', t: 'Wuff! Wuff! Wuff!' },
        { b: 'markt', w: 'alma', t: 'Na, du Schlauer, riechst du meine Zimtsterne? Vorsicht, der Ofen ist heiß! Hier, einer für dich.' },
        { b: 'markt', w: 'berta', t: 'Nicht naschen, Caruso, suchen! Die Leute sagen, Bartolo ist hier vorbeigerannt. Und er hat schon wieder eine Karte verloren!' }
      ],
      nach: [
        { b: 'karte', w: 'dario', t: 'Die lag auf der Straße, genau vor meinem Roller! Aber iih, meine Hose! Die ist hinten ganz grün, und sie klebt.' },
        { b: 'karte', t: 'Du drehst die Karte um. Auf der Rückseite steht in goldener Schrift: Garderobe 13.' },
        { spur: 1 },
        { b: 'karte', w: 'berta', t: 'Das ist Bartolos Garderobe im Theater! Da zieht er immer seinen Umhang an. Vielleicht hat er das Zahnrad da versteckt.' },
        { kram: 1 }
      ],
      spur: ['sternkarte', 'Garderobe 13', 'Das steht hinten auf der Karte vom Marktplatz. Dario hat sie aufgehoben.'],
      kram: ['handschuhe', 'Ofenhandschuhe', 'In der Bäckerei fehlen die dicken Ofenhandschuhe. Eben hingen sie noch am Backofen.', 'Die braucht man, wenn man ein glühend heißes Zahnrad aus dem Feuer holt.', 'Vorsicht, der Ofen ist heiß!']
    },
    nacht3: {
      uhr: '21:00', ort: 'Theater', titel: 'Garderobe 13', art: 'Wer hat ihn gefunden?', der: 'Der Samtkasten', dem: 'dem Samtkasten', tat: 'hat ihn gefunden',
      ein: 'In Bartolos Garderobe steht ein Kasten aus weichem Samt. Wer hat ihn gefunden?',
      rollen: { alma: 'Kakaowagen', bruno: 'Pförtner', elif: 'Zauberlehrling' }, fertig: 'Elif hat den Kasten gefunden!', spruch: 'Leer! Aber fühl mal, da ist eine runde Delle im Samt.',
      vor: [
        { b: 'theater', t: 'Auch im Theater wird heute noch für das Fest geprobt. Postbotin Carla und Tierärztin Doris üben den Drachentanz. An der Tür blendet dich eine Taschenlampe.' },
        { b: 'theater', w: 'bruno', t: 'Ihr sucht Bartolo? Der ist eben an mir vorbeigezischt, ohne Gruß! Heute Mittag hat er hier noch mit Conrad getuschelt. Ganz geheim.' },
        { b: 'theater', w: 'alma', t: 'Guten Abend, Bruno. Kakao mit Sahne, wie immer? Wie hier alles glänzt! Da braucht man ja eine Sonnenbrille.' },
        { b: 'theater', w: 'bruno', t: 'Mit viel Sahne, bitte! Und ihr anderen dürft euch umsehen. Garderobe 13 ist ganz unten. Aber wehe, jemand setzt sich auf die Kostüme!' }
      ],
      nach: [
        { b: 'kasten', w: 'elif', t: 'Ihr habt Bartolo ganz knapp verpasst! Er hat etwas aus dem Kasten geholt und unter den Umhang gesteckt. Rund war es, und golden!' },
        { b: 'kasten', t: 'Rund und golden? Dein Herz macht einen Hüpfer. Das muss das Zahnrad sein!' },
        { spur: 1 },
        { b: 'dach', t: 'Da scheppert es über euch. Bartolo rennt mit wehendem Umhang über die Dächer, genau auf das Riesenrad zu.' },
        { b: 'dach', w: 'elif', t: 'Er läuft zum Rummel! Wenn er dort im Gedränge verschwindet, findet ihr ihn nie. Schnell!' },
        { kram: 1 }
      ],
      spur: ['samtkasten', 'Ein leerer Samtkasten', 'Bartolo hat etwas herausgeholt. Es war rund und golden.'],
      kram: ['goldpuder', 'Goldpuder', 'Auf dem Schminktisch fehlt eine Dose. Nur ein Ring aus Goldpuder ist noch da.', 'Ein wenig Goldpuder, und eine geflickte Stelle glänzt wieder wie neu.', 'Wie hier alles glänzt!']
    },
    nacht4: {
      uhr: '22:00', ort: 'Rummel', titel: 'Über den Rummel', art: 'Wo ist er hin?', der: 'Der Zauberer', dem: 'dem Zauberer', tat: 'hat ihn gesehen',
      ein: 'Riesenrad, Karussell oder Naschgasse? Finde heraus, wo Bartolo war. Von dort ist er zum nächsten Ausgang gerannt.',
      rollen: { alma: 'Kakaowagen', bruno: 'Pförtner', dario: 'Conrads Enkel' }, fertig: 'Caruso hat ihn gesehen!', spruch: 'Wuff! Wuff! Wuuuff!',
      vor: [
        { b: 'rummel', t: 'Der Rummel ist schon aufgebaut, und heute dürfen alle probefahren. Sogar Bruno ist aus dem Theater da. Mitten im Gedränge hüpft ein Hut mit Sternen. Das ist er!' },
        { b: 'rummel', w: 'esra', t: 'Ihr sucht ihn? Es gibt drei Ausgänge. Vom Riesenrad geht es zum Fluss, vom Karussell zum Bahnhof, von der Naschgasse in die Altstadt.' },
        { b: 'rummel', w: 'alma', t: 'So eine Rennerei! Da klopft einem ja das Herz. Hier, eine Tüte Mandeln für unterwegs.' }
      ],
      nach: [
        { frage: 'Caruso hat Bartolo gesehen! Wohin lauft ihr jetzt?', plan: 1, wahl: [['Vom Riesenrad zum Fluss', 'Am Fluss schimpfen nur ein paar verschlafene Enten. Schau noch einmal auf den Plan: Wo ist das Fragezeichen? Dort war Bartolo.'], ['Vom Karussell zum Bahnhof', 'Genau! Bartolo war beim Karussell, und von dort geht es zum Bahnhof.', 1], ['Aus der Naschgasse in die Altstadt', 'In der Altstadt hörst du nur Schnarchen. Schau noch einmal auf den Plan: Wo ist das Fragezeichen? Dort war Bartolo.']] },
        { b: 'karussell', t: 'Bartolo springt vom Karussell und verbeugt sich vor dir, als gäbe es Applaus. Dann flitzt er durchs Tor. Hinter ihm segelt eine Karte zu Boden.' },
        { spur: 1 },
        { b: 'karussell', w: 'dario', t: 'Schon wieder eine! Der verliert ja mehr Karten als ich beim Quartett. Und dauernd dreht er sich um. Wartet der etwa auf uns?' },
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
        { b: 'bahnhof', t: 'Will Bartolo mit dem Zahnrad verreisen? Zwei Züge dampfen schon: der Nachtzug am Bahnsteig und ein Güterzug auf dem Abstellgleis.' },
        { b: 'bahnhof', t: 'Hier ist noch viel los. Carla und Doris laden Kisten für das Fest aus, und Emil hilft ihnen. Vielleicht hat jemand von ihnen etwas gesehen?' },
        { b: 'bahnhof', w: 'berta', t: 'Da ist sein Hut! Aber im anderen Zug ist auch einer! In welchem sitzt denn nun der echte Bartolo?' },
        { b: 'bahnhof', w: 'alma', t: 'Nur die Ruhe. Trinkt erst einmal einen Schluck Kakao. Dann läuft alles wie geschmiert.' }
      ],
      nach: [
        { frage: 'Es pfeift! In welchen Zug springst du?', plan: 1, wahl: [['Vom Abstellgleis in den Güterzug', 'Im Güterzug kullern dir nur Rüben entgegen. Schau noch einmal auf den Plan: Wo ist das Fragezeichen? Dort war Bartolo.'], ['Vom Bahnsteig in den Nachtzug', 'Richtig! Bartolo war auf dem Bahnsteig, und dort steht der Nachtzug.', 1]] },
        { b: 'zugab', t: 'Du springst auf, Caruso und Dario hinterher. Alma schiebt ihren Wagen hinein. Nur Berta bleibt zurück, sie muss das Fest vorbereiten.' },
        { b: 'zugab', t: 'Der Zug ruckt an. Ganz hinten springt im letzten Moment noch jemand auf. Wer war das?' },
        { b: 'zugab', w: 'carla', t: 'Das ist der Festzug! Er fährt heute Nacht einmal um den See und wieder nach Hause. Bis ein Uhr hält er nirgends an.' },
        { b: 'zugab', t: 'Nirgends? Du musst grinsen. Dann kann auch kein Zauberer aussteigen. Bartolo sitzt in der Falle!' },
        { spur: 1 }, { kram: 1 }
      ],
      spur: ['sternkarte', 'Eine Karte am Bahnsteig', 'Darauf sind ein Mond und ein See. Genau dort fährt der Nachtzug entlang.'],
      kram: ['oelkanne', 'Eine Ölkanne', 'Neben der Dampflok fehlt die Ölkanne. Nur ein Ölfleck ist noch da.', 'Ein Tropfen Öl, und ein Zahnrad läuft wieder ganz leise.', 'Dann läuft alles wie geschmiert.']
    },
    nacht6: {
      uhr: '0:00', ort: 'Nachtzug', titel: 'Um Mitternacht', art: 'Wo steckt er?', der: 'Der Zauberer', dem: 'dem Zauberer', tat: 'hat ihn gefunden',
      ein: 'Der Zug hält nicht an, also muss Bartolo noch hier sein. Wer hat ihn gefunden, und in welchem Wagen?',
      rollen: { alma: 'Kakaowagen', bruno: 'Pförtner', dario: 'Conrads Enkel', edda: 'Stadtarchiv' }, fertig: 'Edda hat ihn gefunden!', spruch: 'Psst! Hier schnarcht ein Zauberhut.',
      vor: [
        { b: 'zug', t: 'Mitternacht. Draußen glitzert der See. Viele Leute aus Laternau fahren heute mit. Und in einem der vier Wagen steckt Bartolo.' },
        { b: 'zug', w: 'edda', t: 'Ihr sucht einen Zauberer? Da helfe ich mit! Im Archiv suche ich den ganzen Tag nach verschwundenen Sachen.' },
        { b: 'zug', w: 'alma', t: 'Uff, so ein Wagen ist ganz schön schwer! Und Bartolo, der Ärmste, ist die ganze Zeit gerannt. An seiner Stelle läge ich längst im Bett.' }
      ],
      nach: [
        { b: 'gestellt', t: 'Du ziehst im Schlafwagen den Vorhang zur Seite. Da ist er! Und unter seinem Umhang glänzt es rund und golden.' },
        { b: 'gestellt', w: 'bartolo', m: 'ertappt0', t: 'Verehrtes Publikum, ich gebe auf! Ihr wollt wissen, was ich hier verstecke? Bitte sehr. Simsalabim!' },
        { b: 'dose', t: 'Es ist eine Keksdose. Rund, golden und bis zum Rand voll mit Zimtsternen.' },
        { b: 'dose', w: 'bartolo', t: 'Die verstecke ich immer im Samtkasten, sonst futtert Elif mir alles weg. Alma hat sie gebacken. Nimm ruhig einen. Aber wirklich nur einen!' },
        { b: 'dose', w: 'bartolo', t: 'Das Zahnrad? Das habe ich nicht. Ich war gar nicht beim Uhrwerk! Mein Hocker stand in der Turmstube. Großes Zaubererehrenwort!' },
        { b: 'dose', t: 'Und warum ist er dann weggerannt? Bartolo zwirbelt seinen Schnurrbart und schaut aus dem Fenster.' },
        { b: 'dose', w: 'bartolo', m: 'ertappt0', t: 'Das darf ich nicht verraten. Ich habe es versprochen.' },
        { b: 'dose', t: 'Dir brummt der Kopf. Im Turm hat doch alles zusammengepasst! Oder hat dir dort jemand etwas Falsches erzählt?' },
        { spur: 1 }, { kram: 1 }
      ],
      spur: ['keksdose', 'Eine goldene Keksdose', 'Rund und golden, aber kein Zahnrad. Bartolo sagt, er war nie beim Uhrwerk.'],
      kram: ['waage', 'Die Gepäckwaage', 'Jemand hat im Gepäckwagen etwas gewogen. Der Zeiger steht noch auf sieben Kilo.', 'Sieben Kilo. Genau so viel wiegt das goldene Zahnrad.', 'Uff, so ein Wagen ist ganz schön schwer!']
    },
    nacht7: {
      uhr: '1:00', ort: 'Speisewagen', titel: 'Einer flunkert', art: 'Wer flunkert?', der: 'Der Zettel', dem: 'dem Zettel', tat: 'hat ihn versteckt',
      ein: 'Aus Bartolos Hut ist ein Zettel gefallen, und jemand hat ihn schnell versteckt. Wer hat ihn, und wer flunkert?',
      rollen: { alma: 'Kakaowagen', dario: 'Conrads Enkel' }, fertig: 'Conrad hat den Zettel!', spruch: 'Na schön. Ich habe geflunkert. Da ist er.',
      vor: [
        { b: 'speisewagen', t: 'Der Zug hält noch nicht, also geht ihr in den Speisewagen. Da sitzt ja Conrad! Er ist vorhin aufgesprungen, um Dario zu holen. Der sollte längst im Bett sein.' },
        { b: 'speisewagen', t: 'Bartolo nimmt den Hut ab, und ein Zettel segelt heraus. Da rumpelt der Zug, die Lampe flackert, und schon ist der Zettel verschwunden.' },
        { b: 'speisewagen', w: 'dario', t: 'Ich hab ihn nicht, ehrlich! Aber einer von euch flunkert. So was merke ich sofort. Stimmt’s, Opa?' },
        { b: 'speisewagen', w: 'alma', t: 'Kakao für alle! Umrühren müsst ihr leider mit der Gabel, der Löffel ist weg. Und wer geflunkert hat, sagt es lieber gleich. Es kommt ja doch heraus.' }
      ],
      nach: [
        { b: 'zettel', t: 'Du streichst den Zettel glatt. Turm, Theater, Rummel, Bahnhof, Nachtzug: Da steht Bartolos ganze Flucht. Sie war von Anfang an geplant!' },
        { b: 'zettel', t: 'Darunter steht: „C.: Um sieben Licht aus! B.: Überall eine Karte liegen lassen! Wir brauchen Zeit bis morgen früh.“' },
        { b: 'zettel', w: 'conrad', m: 'ertappt0', t: 'Ja, das mit dem Licht war ich. Mir war den ganzen Abend flau im Bauch. Und jetzt hört auch noch mein Enkel zu.' },
        { b: 'zettel', w: 'conrad', t: 'Für wen? Das sage ich nicht. Wir haben uns versprochen, immer zusammenzuhalten. Vor sechzig Jahren! Das gilt noch.' },
        { b: 'zettel', w: 'bartolo', t: 'Die Karten habe ich mit Absicht verstreut, du solltest mir ja folgen. Nur der zweite Hut war gemein. Aber ein bisschen Zauberei muss sein!' },
        { spur: 1 },
        { frage: 'B. ist Bartolo, und C. ist Conrad. Was haben die beiden getan?', wahl: [['Bartolo hat das Zahnrad doch', 'Er hatte nur Kekse. Und du warst ihm die ganze Nacht auf den Fersen. Überleg noch einmal!'], ['Sie haben uns abgelenkt, damit jemand anderes Zeit hat', 'Ja! Alle sind Bartolo nachgerannt, und keiner hat auf jemand anderen geachtet. Aber auf wen? Und wozu das Ganze?', 1], ['Es war ein Zaubertrick', 'Ein Trick war es schon. Aber das Zahnrad ist wirklich weg. Überleg noch einmal!']] },
        { b: 'zettel', w: 'edda', t: 'Vor sechzig Jahren? Darüber steht bestimmt etwas in meinem Archiv! Sobald wir wieder in Laternau sind, schließe ich euch auf.' },
        { kram: 1 }
      ],
      spur: ['wegzettel', 'Der Plan auf dem Zettel', 'B. sollte weglaufen, C. sollte das Licht ausmachen. Aber wer hat sich das ausgedacht?'],
      kram: ['loeffel', 'Ein Silberlöffel', 'Auf dem Tisch im Speisewagen fehlt ein Löffel aus Silber. Die Gabel liegt noch da.', 'Silber schmilzt im Feuer. Damit füllt man einen Riss.', 'Umrühren müsst ihr leider mit der Gabel.']
    },
    nacht8: {
      uhr: '3:00', ort: 'Stadtarchiv', titel: 'Das alte Foto', art: 'Wer hat es gefunden?', der: 'Das Foto', dem: 'dem Foto', tat: 'hat es gefunden',
      ein: 'Im Archiv steht alles über die Turmuhr. Irgendwo steckt auch ein altes Foto. Wer hat es gefunden?',
      rollen: { berta: 'Bürgermeisterin', alma: 'Kakaowagen', edda: 'Stadtarchiv', fred: 'Bäcker' }, fertig: 'Edda hat das Foto gefunden!', spruch: 'Sechzig Jahre alt! Und unten hat jemand etwas draufgeschrieben.',
      vor: [
        { b: 'archiv', t: 'Drei Uhr nachts. Ganz Laternau schläft, nur im Stadtarchiv brennt Licht. Berta wartet schon. Vor lauter Sorge hat sie kein Auge zugetan.' },
        { b: 'archiv', t: 'Doris und Fred hat sie gleich mitgebracht. Eine Tierärztin ist es gewohnt, nachts geweckt zu werden. Und ein Bäcker steht sowieso so früh auf.' },
        { b: 'archiv', w: 'edda', t: 'Wer hat sich vor sechzig Jahren etwas versprochen? Irgendwo hier steht es. Ich hebe alles auf, sogar alte Speisepläne.' },
        { b: 'archiv', w: 'alma', t: 'So viel Papier! Wer hier etwas finden will, muss ganz genau hinsehen.' },
        { b: 'archiv', t: 'Alle gähnen, aber alle suchen mit. An jeder Tür hängt ein Schild mit einer Zahl.' }
      ],
      nach: [
        { b: 'foto', t: 'Drei Kinder stehen mit dem Uhrmacher im Turm. Darunter steht: „Meine Tochter A. mit B. und C.“ Und hinten: „Die Turmbande“. Das sind die drei mit dem Versprechen!' },
        { b: 'foto', w: 'edda', t: 'B. ist Bartolo, der trug schon damals eine Fliege! Dann ist C. bestimmt Conrad. Aber wer ist A.?' },
        { frage: 'Sieh dir das Mädchen auf dem Foto genau an. Wer trägt heute noch solche Ohrringe?', b: 'foto', wahl: [['Edda', 'Edda trägt eine goldene Brille, aber keine Perlen im Ohr. Und ihr Name fängt mit E an.'], ['Alma', 'Perlen im Ohr, ein Dutt und ein Name mit A. Das Mädchen ist Alma!', 1], ['Berta', 'Berta trägt gar keine Ohrringe. Und ihr Name fängt mit B an.']] },
        { b: 'foto', w: 'edda', t: 'Dann ist Alma die Tochter des Uhrmachers! Das hat sie nie erzählt. Aber vielleicht hat sie auch nie jemand gefragt.' },
        { spur: 1 }, { kram: 1 },
        { b: 'foto', t: 'Du willst Alma danach fragen. Aber sie ist weg, und ihr Wagen auch. Draußen führen Radspuren durch die Gassen, genau auf den Uhrturm zu.' }
      ],
      spur: ['altesfoto', 'Die Turmbande', 'A., B. und C. sind Alma, Bartolo und Conrad. Schon als Kinder haben sie sich versprochen, immer zusammenzuhalten.'],
      kram: ['lupe', 'Eine Lupe', 'Vom Lesetisch im Archiv ist die Lupe verschwunden.', 'Damit prüft man, ob der Riss auch wirklich ganz zu ist.', 'Wer hier etwas finden will, muss ganz genau hinsehen.']
    },
    nacht9: {
      uhr: '5:00', ort: 'Uhrturm', titel: 'Noch einmal sieben Uhr', art: 'Wer war es wirklich?', der: 'Das Zahnrad', dem: 'dem Zahnrad', tat: 'hat es mitgenommen',
      ein: 'Noch einmal der Moment, als das Licht ausging. Alma saß nicht auf der Bank. Conrad hat gesehen, wo sie wirklich war.',
      rollen: { alma: 'Kakaowagen', dario: 'Conrads Enkel' }, fertig: 'Alma war beim Zahnrad!', spruch: 'Endlich! Ich dachte schon, mich fragt nie jemand.',
      vor: [
        { b: 'turmnacht', t: 'Fünf Uhr früh. Die Radspuren enden am Uhrturm, wo alles angefangen hat. Da steht der Kakaowagen! Aber wo ist Alma? Ihr steigt die Treppe hinauf.' },
        { b: 'turmnacht', t: 'Bartolo sagt, er war nie beim Uhrwerk. Dann muss gestern Abend jemand anderes geflunkert haben. Aber wer?' },
        { b: 'turmbank', t: 'Deine Taschenlampe streift die Bank. Die grüne Farbe klebt noch immer. Mitten auf dem Sitz ist ein Abdruck, gerade so groß wie ein Kinderpo.' },
        { frage: 'Das haben dir die vier gestern Abend erzählt. Aber die Bank war frisch gestrichen! Welche Aussage kann nicht stimmen?', aussagen: 1, wahl: [['Alma', 'Genau! Die Farbe war nass, aber Alma hat keinen einzigen grünen Fleck. Die grüne Hose hat Dario!', 1], ['Bartolo', 'Einen Hocker gibt es auch in der Turmstube. Das kann also stimmen. Denk an die nasse Farbe!'], ['Conrad', 'Am Glockenseil ist auch der Lichtschalter. Das passt also. Denk an die nasse Farbe!'], ['Dario', 'Dario war weiter unten als Conrad. Das kann also stimmen. Denk an die nasse Farbe!']] },
        { b: 'turmbank', t: 'Alma hat also gar nicht auf der Bank gesessen! Hinter dir knarrt eine Stufe. Conrad steht in der Tür und dreht verlegen seine Mütze.' },
        { b: 'turmbank', w: 'conrad', t: 'Du hast es also gemerkt. Puh, dann kann ich es ja sagen! Bevor ich das Licht ausgemacht habe, stand Alma neben einem Hocker.' }
      ],
      nach: [
        { b: 'turmnacht', t: 'Alma steht oben an der Treppe. Sie war es, die nette Alma mit dem Kakao! Und Bartolo saß wirklich in der Turmstube, auf dem anderen Hocker.' },
        { b: 'turmnacht', t: 'In jedem Fall war sie dabei! Und was ist mit den Kleinigkeiten, die in dieser Nacht verschwunden sind? Dreh deine Notizen einmal um!' },
        { umdrehen: 1 },
        { frage: 'Handschuhe, Hammer, Öl: Damit repariert man ein Zahnrad! Aber wo? Ein Ding stand in jedem deiner Pläne.', plaene: 1, wahl: [['Eine Bank', 'Eine Bank gab es nicht überall. Schau dir die Pläne noch einmal an.'], ['Der Kakaowagen', 'Der Kakaowagen! Er war immer da. Und unter der Kanne brennt ein Ofen.', 1], ['Eine Uhr', 'Eine Uhr gab es nicht überall. Schau dir die Pläne noch einmal an.']] },
        { b: 'alma', t: 'Alma nickt und geht mit euch hinunter zum Kakaowagen. Du klappst die kleine Tür auf. Warmes Licht fällt heraus, und mittendrin liegt das goldene Zahnrad.' },
        { b: 'alma', w: 'alma', t: 'Mein Vater hat es gemacht. Nun hatte es einen Riss. Beim großen Festläuten wäre es zersprungen, und die ganze Uhr mit ihm.' },
        { b: 'alma', w: 'alma', t: 'Ich habe es Berta gesagt, ich habe es allen gesagt. „Ach, Alma“, hieß es nur. Da habe ich es heimlich repariert, und die Turmbande hat geholfen.' },
        { b: 'alma', w: 'bartolo', m: 'froh', t: 'Conrad hat das Licht ausgemacht, und mir sind alle nachgerannt. So hat keiner in den Kakaowagen geguckt. Meine beste Vorstellung!' },
        { b: 'alma', w: 'alma', t: 'Geflunkert habe ich nur einmal, das mit der Bank. Sonst habe ich die ganze Nacht die Wahrheit gesagt. Zugehört hast nur du.' },
        { b: 'alma', t: 'Vom Riss ist nichts mehr zu sehen. Jetzt muss das Zahnrad zurück in die Uhr. Und zwar bis Punkt sieben!' }
      ]
    },
    nacht10: {
      uhr: '6:50', ort: 'Uhrturm', titel: 'Punkt sieben', art: 'Wer muss wohin?', der: 'Das Zahnrad', dem: 'dem Zahnrad', tat: 'setzt es ein',
      ein: 'Noch zehn Minuten, und alle packen mit an! Finde heraus, wer jetzt wohin muss.',
      rollen: { alma: 'Uhrmacherin', dario: 'Conrads Enkel', edda: 'Stadtarchiv', fred: 'Bäcker' }, fertig: 'Alma setzt das Zahnrad ein!', spruch: 'Alle bereit? Dann los. Drei, zwei, eins …',
      vor: [
        { b: 'morgen', t: 'Der Himmel wird rosa. Gestern um sieben ist die Uhr stehen geblieben. Läuft sie heute um Punkt sieben wieder los, dann geht sie genau richtig!' },
        { b: 'morgen', w: 'alma', t: 'Allein schaffe ich das nicht. Ich brauche jemanden am Seil, an der Kurbel und am Hebel. Und jemand muss mir von der Treppe leuchten.' },
        { b: 'morgen', w: 'bartolo', t: 'Die Turmbande, wieder vereint! Nach sechzig Jahren! Hat jemand ein Taschentuch? Aus meinem ist gerade eine Taube geworden.' },
        { b: 'morgen', w: 'dario', t: 'Ich mache auch mit! Fred passt unten auf Goldi auf. Das ist meine Elster, und die klaut alles, was glänzt. Auch Zahnräder!' }
      ],
      nach: [
        { b: 'sieben', t: 'Klack! Das Zahnrad sitzt. Das Pendel schwingt, die Zeiger zittern, und alle halten die Luft an …' },
        { b: 'sieben', t: 'Dong! Siebenmal schallt es über die Dächer von Laternau, und Caruso bellt jedes Mal mit. Die Uhr geht wieder, auf die Minute genau!' },
        { b: 'platz', w: 'berta', t: 'Du hast mich gewarnt, und ich habe nur „Ach, Alma“ gesagt. Das tut mir leid. Möchtest du unsere Uhrmacherin sein?' },
        { b: 'platz', w: 'alma', m: 'froh', t: 'Sehr gern. Aber der Kakaowagen bleibt! Und alles Geliehene bringe ich heute noch zurück. Nur der Löffel, der steckt jetzt im Zahnrad.' },
        { b: 'neufoto', t: 'Dann macht Edda ein neues Foto. Conrad nimmt einen Stift und schreibt darunter: „Die Turmbande: A., B., C. und D.“' },
        { b: 'neufoto', w: 'dario', m: 'froh', t: 'D wie Dario!' },
        { b: 'neufoto', w: 'alma', m: 'froh', t: 'D wie Dario. Und D wie du.' },
        { ende: 1 }
      ]
    }
  },
  ende: ['Fall gelöst', 'Zehn Fälle in einer einzigen Nacht. Und du hast Alma gesehen, die alle anderen übersehen haben.', 'Die Turmbande: Alma, Bartolo, Conrad, Dario und du']
};
if (typeof module != 'undefined') module.exports = NACHT;
