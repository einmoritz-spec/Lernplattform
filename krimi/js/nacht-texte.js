/* Kampagne „Die Nacht, in der die Uhr stehen blieb“: alle Texte. Achtung, hier steht die Auflösung. Aufbau der Geschichte: NACHT.md
   Ein Schritt einer Szene: { b: Bild, t: Text } erzählt · { b, w: Figur, t, m: Miene } spricht · { frage, wahl: [[Antwort, was dann kommt, 1 = richtig]], plan: 1 zeigt den gelösten Plan }
   { spur: 1 } und { kram: 1 } zeigen, was der Fall ins Notizbuch legt · { umdrehen: 1 } dreht alle Kleinigkeiten um · { ende: 1 } ist der Schluss */
const NACHT = {
  titel: 'Die Nacht, in der die Uhr stehen blieb', klein: 'Eine Geschichte in zehn Fällen',
  worum: 'Laternau, am Abend vor dem großen Fest. Um Punkt sieben geht im Uhrturm das Licht aus. Danach fehlt das goldene Zahnrad, und die Uhr steht still. Du hast eine Nacht, um es zu finden.',
  akte: [['Die Spur', ['nacht1', 'nacht2', 'nacht3']], ['Die Verfolgung', ['nacht4', 'nacht5', 'nacht6']], ['Die Wahrheit', ['nacht7', 'nacht8', 'nacht9', 'nacht10']]],
  faelle: {
    nacht1: {
      uhr: '19:00', ort: 'Uhrturm', titel: 'Als das Licht ausging', art: 'Wer war es?', der: 'Das Zahnrad', dem: 'dem Zahnrad', tat: 'hat es mitgenommen',
      ein: 'Um Punkt sieben ging im Uhrturm das Licht aus. Wo waren alle in diesem Moment? Das <b>?</b> ist das Feld, auf dem das Zahnrad lag.',
      rollen: { alma: 'Kakaowagen' }, fertig: 'Bartolo war allein beim Zahnrad!', spruch: 'Ich? Ich habe doch nur auf einem Hocker gesessen!',
      vor: [
        { b: 'fest', t: 'Laternau feiert morgen ein großes Fest. Die alte Turmuhr wird 70 Jahre alt.' },
        { b: 'fest', w: 'berta', t: 'Willkommen! Ich bin Berta, die Bürgermeisterin. Du bist also die berühmte Spürnase! Und dein Hund Caruso hat auch eine.' },
        { b: 'fest', w: 'alma', t: 'Kakao? Hier, der wärmt. Und horcht mal, die Uhr. Klingt sie nicht ein bisschen müde?' },
        { b: 'fest', w: 'berta', t: 'Ach, Alma! Sie ist eben 70. So, und jetzt schnell in den Turm. Bartolo, der Zauberer, übt dort schon für morgen.' },
        { b: 'dunkel', t: 'Gleich schlägt es sieben. Doch die Uhr schlägt nicht. Im ganzen Turm geht das Licht aus!' },
        { b: 'leer', t: 'Als das Licht wieder brennt, fehlt im Uhrwerk das goldene Zahnrad. Die Zeiger bleiben auf sieben Uhr stehen.' },
        { b: 'leer', w: 'conrad', t: 'Ich bin Conrad, ich passe auf den Turm auf. Vier Leute waren hier: Alma, Bartolo, der kleine Dario und ich. Frag uns, was du willst!' }
      ],
      nach: [
        { b: 'fenster', t: 'Bartolo! Aber der Hocker ist leer. Oben am Fenster weht ein Umhang, dann ist er fort.' },
        { b: 'fenster', w: 'conrad', t: 'Er hat etwas verloren. Eine Sternkarte! Ein Zauberer, dem Karten herunterfallen? Na so was.' },
        { spur: 1 },
        { b: 'fenster', w: 'berta', t: 'Ohne das Zahnrad steht die Uhr. Morgen um acht beginnt das Fest! Bitte, finde ihn.' },
        { kram: 1 }
      ],
      spur: ['sternkarte', 'Eine Sternkarte', 'Sie lag am Turmfenster. Bartolo hat sie verloren.'],
      kram: ['farbeimer', 'Frische Farbe', 'Die Bank in der Turmstube ist frisch gestrichen. Die grüne Farbe ist noch ganz nass.', 'Wer auf der Bank saß, hat grüne Streifen. Dario hat welche. Alma hat keine.']
    },
    nacht2: {
      uhr: '20:00', ort: 'Marktplatz', titel: 'Caruso nimmt die Spur auf', art: 'Wer hat sie gefunden?', der: 'Die Sternkarte', dem: 'der Sternkarte', tat: 'hat sie gefunden',
      ein: 'Bartolo ist über den Markt gelaufen und hat noch eine Karte verloren. Wer hat sie gefunden?',
      rollen: { berta: 'Bürgermeisterin', alma: 'Kakaowagen' }, fertig: 'Dario hat die Karte!', spruch: 'Hier, bitte! Auf der Rückseite steht sogar etwas.',
      vor: [
        { b: 'markt', t: 'Du lässt deinen Hund Caruso am leeren Uhrwerk schnuppern. Sofort zieht er los, die Treppe hinunter und quer über den Markt.' },
        { b: 'markt', t: 'Er rennt am Brunnen vorbei. Er rennt an der Post vorbei. Und dann bleibt er stehen und bellt. Am Kakaowagen!' },
        { b: 'markt', w: 'caruso', t: 'Wuff! Wuff! Wuff!' },
        { b: 'markt', w: 'alma', t: 'Na, du Schlauer? Du riechst wohl meine Zimtsterne. Da, einer für dich.' },
        { b: 'markt', w: 'berta', t: 'Caruso, nicht betteln! Kommt mal beide her. Hier hat jemand Bartolo gesehen.' }
      ],
      nach: [
        { b: 'karte', w: 'dario', t: 'Die Karte lag auf der Straße. Ich war mit dem Roller da. Hinsetzen will ich mich heute nicht mehr. Meine Hose ist hinten ganz grün!' },
        { b: 'karte', t: 'Du drehst die Karte um. Da steht in goldener Schrift: Garderobe 13.' },
        { spur: 1 },
        { b: 'karte', w: 'berta', t: 'Garderobe 13? Die gibt es nur im Theater. Dort zaubert Bartolo jeden Samstag. Schnell!' },
        { kram: 1 }
      ],
      spur: ['sternkarte', 'Garderobe 13', 'Das steht auf der Karte vom Marktplatz. Dario hat sie gefunden.'],
      kram: ['handschuhe', 'Ofenhandschuhe', 'In der Bäckerei sind die dicken Ofenhandschuhe weg. Gerade hingen sie noch am Backofen.', 'Damit fasst man an, was glühend heiß ist. Zum Beispiel ein Zahnrad im Feuer.', 'Na, du Schlauer? Du riechst wohl meine Zimtsterne.']
    },
    nacht3: {
      uhr: '21:00', ort: 'Theater', titel: 'Garderobe 13', art: 'Wer hat ihn gefunden?', der: 'Der Samtkasten', dem: 'dem Samtkasten', tat: 'hat ihn gefunden',
      ein: 'In der Garderobe von Bartolo steht ein weicher Kasten aus Samt. Wer hat ihn gefunden?',
      rollen: { alma: 'Kakaowagen', bruno: 'Pförtner' }, fertig: 'Elif hat den Kasten gefunden!', spruch: 'Der Kasten ist leer. Aber schau mal, da war etwas Rundes drin!',
      vor: [
        { b: 'theater', t: 'Im Theater riecht es nach Staub und Schminke. Bruno passt an der Tür auf. Er leuchtet dir mit der Taschenlampe ins Gesicht.' },
        { b: 'theater', w: 'bruno', t: 'Bartolo? Der ist an mir vorbeigesaust wie der Wind! Heute Mittag hat er hier noch mit Conrad geflüstert. Sehr geheimnisvoll.' },
        { b: 'theater', w: 'alma', t: 'Guten Abend zusammen! Wenn jemand friert, komme ich. Kakao, Bruno? Wie immer mit Sahne?' },
        { b: 'theater', w: 'bruno', t: 'Mit viel Sahne! Und du, sieh dich ruhig um. Garderobe 13 ist ganz unten.' }
      ],
      nach: [
        { b: 'kasten', w: 'elif', t: 'Er war gerade noch hier! Er hat etwas aus dem Kasten genommen. Etwas Rundes, Goldenes!' },
        { b: 'kasten', t: 'Etwas Rundes, Goldenes. Dein Herz klopft. Das muss das Zahnrad sein!' },
        { spur: 1 },
        { b: 'dach', t: 'Da klappert es über euch. Bartolo läuft über die Dächer, genau auf die bunten Lichter zu.' },
        { b: 'dach', w: 'elif', t: 'Er will zum Rummel! Lauf, sonst ist er weg!' },
        { kram: 1 }
      ],
      spur: ['samtkasten', 'Ein leerer Samtkasten', 'Bartolo hat etwas herausgenommen. Es war rund und golden.'],
      kram: ['goldpuder', 'Goldpuder', 'Auf dem Schminktisch fehlt eine Dose mit Goldpuder.', 'Damit glänzt auch eine geflickte Stelle wieder golden.', 'Wenn jemand friert, komme ich.']
    },
    nacht4: {
      uhr: '22:00', ort: 'Rummel', titel: 'Über den Rummel', art: 'Wo ist er hin?', der: 'Der Zauberer', dem: 'dem Zauberer', tat: 'hat ihn gesehen',
      ein: 'Riesenrad, Karussell oder Naschgasse? Finde heraus, wo Bartolo war. Von dort ist er zum nächsten Ausgang gerannt.',
      rollen: { alma: 'Kakaowagen' }, fertig: 'Caruso hat ihn gesehen!', spruch: 'Wuff! Wuff! Da lang!',
      vor: [
        { b: 'rummel', t: 'Lichter, Musik, gebrannte Mandeln. Und mittendrin ein Hut mit Sternen, der auf und ab hüpft.' },
        { b: 'rummel', w: 'esra', t: 'Halt! Es gibt drei Ausgänge. Am Riesenrad zum Fluss, am Karussell zum Bahnhof, an der Naschgasse in die Altstadt.' },
        { b: 'rummel', w: 'alma', t: 'Er läuft euch davon? Dann nichts wie hinterher! Hier, Mandeln für unterwegs.' }
      ],
      nach: [
        { frage: 'Caruso hat Bartolo gesehen. Wohin läufst du jetzt?', plan: 1, wahl: [['Vom Riesenrad zum Fluss', 'Am Fluss quaken nur Enten. Schau noch einmal auf den Plan: Wo war Bartolo, also das Fragezeichen?'], ['Vom Karussell zum Bahnhof', 'Genau! Beim Karussell war er, und von dort geht es zum Bahnhof.', 1], ['Aus der Naschgasse in die Altstadt', 'In der Altstadt schläft alles. Schau noch einmal auf den Plan: Wo war Bartolo, also das Fragezeichen?']] },
        { b: 'karussell', t: 'Da! Bartolo springt vom Karussell, verbeugt sich vor dir und ist durch das Tor. Eine Karte segelt hinter ihm her.' },
        { spur: 1 },
        { b: 'karussell', w: 'dario', t: 'Schon wieder eine Karte! Der verliert ja andauernd welche.' },
        { kram: 1 }
      ],
      spur: ['sternkarte', 'Noch eine Sternkarte', 'Auf dieser ist eine Lokomotive gemalt. Der Weg führt zum Bahnhof.'],
      kram: ['hammer', 'Ein Hammer', 'Am Hau-den-Lukas fehlt der kleine Hammer.', 'Damit klopft man heißes Metall wieder glatt.', 'Er läuft euch davon? Dann nichts wie hinterher!']
    },
    nacht5: {
      uhr: '23:00', ort: 'Bahnhof', titel: 'Der letzte Zug', art: 'Wo ist er hin?', der: 'Der Zauberer', dem: 'dem Zauberer', tat: 'hat ihn gesehen',
      ein: 'Zwei Züge stehen bereit, gleich pfeift es. Wo war Bartolo? Wer hat ihn gesehen?',
      rollen: { berta: 'Bürgermeisterin', alma: 'Kakaowagen' }, fertig: 'Carla hat ihn gesehen!', spruch: 'Auf dem Bahnsteig! Er hat mir sogar gewinkt.',
      vor: [
        { b: 'bahnhof', t: 'Dampf zischt über die Gleise. Zwei Züge wollen gleich los: der Nachtzug am Bahnsteig und ein Güterzug auf dem Abstellgleis.' },
        { b: 'bahnhof', w: 'berta', t: 'Ich habe in beiden Zügen einen Hut mit Sternen gesehen! Das ist ein Trick. Einer davon ist leer!' },
        { b: 'bahnhof', w: 'alma', t: 'Nur ruhig. Die Nacht ist noch lang. Trinkt erst einmal einen Schluck.' }
      ],
      nach: [
        { frage: 'Es pfeift! In welchen Zug steigst du?', plan: 1, wahl: [['Vom Abstellgleis in den Güterzug', 'Im Güterzug liegen nur Rüben. Schau noch einmal auf den Plan: Wo war Bartolo, also das Fragezeichen?'], ['Vom Bahnsteig in den Nachtzug', 'Richtig! Er stand auf dem Bahnsteig, und dort wartet der Nachtzug.', 1]] },
        { b: 'zugab', t: 'Du springst auf, Caruso auch. Dario und Edda aus dem Archiv sitzen schon drin. Alma schiebt noch schnell ihren Kakao hinein, und los geht es!' },
        { b: 'zugab', w: 'carla', t: 'Keine Angst! Der Nachtzug fährt einmal um den See und kommt wieder zurück. Bis eins hält er nirgends an.' },
        { b: 'zugab', t: 'Bis eins hält er nirgends an. Dann kann auch Bartolo nicht hinaus. Jetzt sitzt er fest!' },
        { spur: 1 }, { kram: 1 }
      ],
      spur: ['sternkarte', 'Eine Karte am Bahnsteig', 'Auf ihr sind ein Mond und ein See gemalt. Der Nachtzug fährt um den See.'],
      kram: ['oelkanne', 'Eine Ölkanne', 'Neben der Dampflok fehlt die Ölkanne.', 'Mit einem Tropfen Öl läuft ein Zahnrad ganz leise.', 'Nur ruhig. Die Nacht ist noch lang.']
    },
    nacht6: {
      uhr: '0:00', ort: 'Nachtzug', titel: 'Um Mitternacht', art: 'Wo steckt er?', der: 'Der Zauberer', dem: 'dem Zauberer', tat: 'hat ihn gefunden',
      ein: 'Der Zug hält nicht an, Bartolo muss noch hier sein. Wer hat ihn gefunden, und in welchem Wagen?',
      rollen: { alma: 'Kakaowagen', bruno: 'Pförtner' }, fertig: 'Edda hat ihn gefunden!', spruch: 'Psst! Da schnarcht jemand mit einem Zauberhut auf dem Kopf.',
      vor: [
        { b: 'zug', t: 'Mitternacht. Der Zug rattert am See entlang. Er hat vier Teile, und in einem davon steckt Bartolo.' },
        { b: 'zug', w: 'edda', t: 'Ich bin Edda. Im Archiv passe ich auf die alten Bücher auf. Verschwundene Sachen finden, das kann ich gut!' },
        { b: 'zug', w: 'alma', t: 'Der arme Kerl ist so viel gerannt. Wäre ich er, dann läge ich längst im Bett.' }
      ],
      nach: [
        { b: 'gestellt', t: 'Du ziehst den Vorhang im Schlafwagen auf. Da liegt er. Und unter seinem Umhang glänzt es rund und golden!' },
        { b: 'gestellt', w: 'bartolo', m: 'ertappt0', t: 'Gut, ihr habt mich. Bitte schön!' },
        { b: 'dose', t: 'Es ist eine Keksdose. Eine runde, goldene Keksdose, voll mit Zimtsternen.' },
        { b: 'dose', w: 'bartolo', t: 'Meine Kekse! Die verstecke ich immer im Samtkasten, sonst nascht Elif sie weg. Sind die von Alma nicht köstlich?' },
        { b: 'dose', w: 'bartolo', t: 'Ein Zahnrad habe ich nicht. Ich war überhaupt nicht beim Uhrwerk. Ich saß in der Turmstube. Ehrenwort!' },
        { b: 'dose', t: 'Das kann nicht sein. Du hast es doch selbst herausgefunden! Es sei denn, jemand hat dir nicht die Wahrheit gesagt.' },
        { spur: 1 }, { kram: 1 }
      ],
      spur: ['keksdose', 'Eine goldene Keksdose', 'Rund und golden, aber kein Zahnrad. Bartolo sagt, er war nie beim Uhrwerk.'],
      kram: ['waage', 'Die Gepäckwaage', 'Jemand hat die Gepäckwaage benutzt. Der Zeiger steht noch auf sieben Kilo.', 'Sieben Kilo. So viel wiegt ein goldenes Zahnrad.', 'Der arme Kerl ist so viel gerannt.']
    },
    nacht7: {
      uhr: '1:00', ort: 'Speisewagen', titel: 'Einer flunkert', art: 'Wer flunkert?', der: 'Der Zettel', dem: 'dem Zettel', tat: 'hat ihn versteckt',
      ein: 'Aus Bartolos Hut ist ein Zettel gefallen, und schon ist er weg. Jemand hat ihn versteckt. Wer hat ihn, und wer flunkert?',
      rollen: { alma: 'Kakaowagen' }, fertig: 'Conrad hat den Zettel!', spruch: 'Na gut. Ich habe geflunkert. Hier ist er.',
      vor: [
        { b: 'speisewagen', t: 'Ihr sitzt im Speisewagen. Auf einmal steht auch Conrad da. Er sagt, ohne das Ticken der Uhr kann er nicht schlafen.' },
        { b: 'speisewagen', t: 'Bartolo nimmt den Hut ab. Ein Zettel segelt heraus. Da rumpelt der Zug, die Lampe flackert, und der Zettel ist verschwunden.' },
        { b: 'speisewagen', w: 'dario', t: 'Ich hab ihn nicht! Aber einer von euch sagt nicht die Wahrheit. Das sehe ich doch!' },
        { b: 'speisewagen', w: 'alma', t: 'Wer flunkert, vergisst schnell, was er gesagt hat. So war das schon immer.' }
      ],
      nach: [
        { b: 'zettel', t: 'Auf dem Zettel steht die ganze Flucht. Turm, Theater, Rummel, Bahnhof, Nachtzug. Alles war geplant!' },
        { b: 'zettel', t: 'Unten steht: „Um sieben Licht aus, C. Lass überall eine Karte liegen, B. Wir brauchen Zeit bis morgen früh.“' },
        { b: 'zettel', w: 'conrad', m: 'ertappt0', t: 'Ja. Ich habe das Licht ausgemacht. Ausgerechnet ich, der auf den Turm aufpasst!' },
        { b: 'zettel', w: 'conrad', t: 'Für wen? Das sage ich nicht. Ich habe es versprochen. Vor sechzig Jahren.' },
        { b: 'zettel', w: 'bartolo', t: 'Du solltest mir folgen. Deshalb die Karten! Ein Zauberer verliert nämlich niemals eine Karte.' },
        { spur: 1 },
        { frage: 'B. ist Bartolo, und C. ist Conrad. Was bedeutet das?', wahl: [['Bartolo hat das Zahnrad doch', 'Er hatte nur Kekse. Und er war die ganze Zeit vor dir. Denk noch einmal nach.'], ['Sie haben uns abgelenkt, für jemand anderen', 'Ja! Alle sind hinter Bartolo hergerannt. So konnte jemand anderes in Ruhe etwas tun.', 1], ['Es war ein Zaubertrick', 'Irgendwie schon. Aber das Zahnrad ist wirklich weg. Denk noch einmal nach.']] },
        { kram: 1 }
      ],
      spur: ['wegzettel', 'Der Plan auf dem Zettel', 'B. sollte weglaufen, C. sollte das Licht ausmachen. Wer hat das geschrieben?'],
      kram: ['loeffel', 'Ein Silberlöffel', 'Auf dem Tisch im Speisewagen fehlt ein Löffel aus Silber.', 'Silber schmilzt im Feuer. Damit füllt man einen Riss.', 'Wer flunkert, vergisst schnell, was er gesagt hat.']
    },
    nacht8: {
      uhr: '3:00', ort: 'Stadtarchiv', titel: 'Das alte Foto', art: 'Wer hat es gefunden?', der: 'Das Foto', dem: 'dem Foto', tat: 'hat es gefunden',
      ein: 'Im Archiv steht alles über die Turmuhr. Irgendwo liegt auch ein altes Foto. Wer hat es gefunden?',
      rollen: { berta: 'Bürgermeisterin', alma: 'Kakaowagen', fred: 'Bäcker' }, fertig: 'Edda hat das Foto gefunden!', spruch: 'Schau, das ist 60 Jahre alt. Und auf der Rückseite steht etwas!',
      vor: [
        { b: 'archiv', t: 'Der Zug ist zurück in Laternau. Es ist drei Uhr nachts. Edda schließt das Stadtarchiv auf.' },
        { b: 'archiv', w: 'edda', t: 'Vor sechzig Jahren, hat Conrad gesagt? Dann finden wir etwas darüber. Hier steht alles, was je in Laternau passiert ist.' },
        { b: 'archiv', w: 'alma', t: 'In den alten Sachen wühlen? Das ist doch nur Staub. Sucht lieber woanders.' },
        { b: 'archiv', t: 'Alle helfen beim Suchen. An jeder Tür hängt ein Schild mit einer Zahl.' }
      ],
      nach: [
        { b: 'foto', t: 'Auf dem Foto steht der alte Uhrmacher mit drei Kindern im Turm. Hinten steht: „Meine Turmbande: A., B. und C.“' },
        { b: 'foto', w: 'edda', t: 'B. und C. erkenne ich. Bartolo hatte schon damals eine Fliege! Aber wer ist A.?' },
        { frage: 'Sieh dir das Mädchen auf dem Foto genau an. Wen kennst du mit solchen Ohrringen?', b: 'foto', wahl: [['Edda', 'Edda trägt eine goldene Brille, aber keine Perlen. Und ihr Name beginnt mit E.'], ['Alma', 'Perlenohrringe, ein Dutt und ein Name mit A. Das Mädchen ist Alma!', 1], ['Berta', 'Berta trägt keine Ohrringe. Und ihr Name beginnt mit B.']] },
        { b: 'foto', w: 'edda', t: 'Alma ist die Tochter des Uhrmachers? Das hat sie nie erzählt. Oder hat nie jemand gefragt?' },
        { spur: 1 }, { kram: 1 }
      ],
      spur: ['altesfoto', 'Die Turmbande', 'A., B. und C. Alma, Bartolo und Conrad kennen sich, seit sie Kinder waren.'],
      kram: ['lupe', 'Eine Lupe', 'Vom Lesetisch im Archiv fehlt die Lupe.', 'Damit sieht man auch den feinsten Riss.', 'Sucht lieber woanders.']
    },
    nacht9: {
      uhr: '5:00', ort: 'Uhrturm', titel: 'Noch einmal sieben Uhr', art: 'Wer war es wirklich?', der: 'Das Zahnrad', dem: 'dem Zahnrad', tat: 'hat es mitgenommen',
      ein: 'Noch einmal der Moment, als das Licht ausging. Alma saß nicht auf der Bank. Conrad hat gesehen, wo sie wirklich war.',
      rollen: { alma: 'Kakaowagen' }, fertig: 'Alma war beim Zahnrad!', spruch: 'Endlich. Ich dachte schon, es fragt nie jemand.',
      vor: [
        { b: 'turmnacht', t: 'Fünf Uhr früh. Du stehst wieder im Turm, ganz allein mit Caruso. Etwas stimmt nicht mit deinem ersten Fall.' },
        { b: 'turmnacht', t: 'Bartolo sagt, er war nie beim Uhrwerk. Und im Speisewagen hast du gelernt: Manchmal flunkert jemand.' },
        { b: 'turmbank', t: 'Du leuchtest auf die Bank. Die grüne Farbe klebt noch. Und jemand hat einen Abdruck hinterlassen, so breit wie eine Kinderhose.' },
        { frage: 'Das haben die vier gestern Abend gesagt. Welche Aussage kann nicht stimmen?', aussagen: 1, wahl: [['Alma', 'Genau! Die Farbe war nass, aber Almas Jacke ist sauber. Die grüne Hose hat Dario!', 1], ['Bartolo', 'Einen Hocker gibt es auch in der Turmstube. Das kann stimmen. Denk an die nasse Farbe!'], ['Conrad', 'Am Glockenseil war er, dort hängt auch der Lichtschalter. Das kann stimmen. Denk an die nasse Farbe!'], ['Dario', 'Dario war weiter unten als Conrad. Das kann stimmen. Denk an die nasse Farbe!']] },
        { b: 'turmbank', t: 'Da knarrt hinter dir die Treppe. Conrad steht in der Tür und dreht seine Mütze in den Händen.' },
        { b: 'turmbank', w: 'conrad', t: 'Du hast es also gemerkt. Dann sage ich dir, was ich gesehen habe: Alma stand neben einem Hocker.' }
      ],
      nach: [
        { b: 'turmnacht', t: 'Alma. Die nette Alma mit dem Kakao. Sie war in jedem Fall dabei, und du hast sie jedes Mal übersehen.' },
        { b: 'turmnacht', t: 'Du blätterst in deinem Notizbuch. Die vielen Kleinigkeiten, die in dieser Nacht verschwunden sind. Dreh sie einmal um!' },
        { umdrehen: 1 },
        { frage: 'Das ist Werkzeug. Damit repariert man ein Zahnrad! Aber wo? Ein Ding stand in jedem deiner Pläne.', plaene: 1, wahl: [['Eine Bank', 'Bänke gab es nicht überall. Schau dir die Pläne noch einmal an.'], ['Der Kakaowagen', 'Der Kakaowagen! Er war immer da. Und unter der Kanne brennt ein Ofen.', 1], ['Eine Uhr', 'Uhren gab es nicht überall. Schau dir die Pläne noch einmal an.']] },
        { b: 'alma', t: 'Du klappst die Tür am Kakaowagen auf. Warmes, goldenes Licht fällt heraus. Da liegt es.' },
        { b: 'alma', w: 'alma', t: 'Es hatte einen Riss. Beim ersten Schlag zum Fest wäre es zersprungen. Die ganze Uhr wäre kaputt gewesen.' },
        { b: 'alma', w: 'alma', t: 'Ich habe es Berta gesagt, und nicht nur ihr. „Ach, Alma“, haben alle gesagt. Also habe ich die Turmbande geholt.' },
        { b: 'alma', w: 'bartolo', m: 'froh', t: 'Ich bin gerannt, damit keiner in den Kakaowagen schaut. Die beste Vorstellung meines Lebens!' },
        { b: 'alma', w: 'alma', t: 'Einmal habe ich geflunkert, das mit der Bank. Sonst habe ich die ganze Nacht die Wahrheit gesagt. Es hat nur keiner zugehört. Bis auf dich.' },
        { b: 'alma', t: 'Der Riss ist weg. Das Zahnrad glänzt wie neu. Aber es muss zurück in die Uhr, und zwar vor sieben!' }
      ]
    },
    nacht10: {
      uhr: '6:50', ort: 'Uhrturm', titel: 'Punkt sieben', art: 'Wer muss wohin?', der: 'Das Zahnrad', dem: 'dem Zahnrad', tat: 'setzt es ein',
      ein: 'Noch zehn Minuten! Alle packen mit an. Finde heraus, wer jetzt wohin muss.',
      rollen: { alma: 'Uhrmacherin', fred: 'Bäcker' }, fertig: 'Alma setzt das Zahnrad ein!', spruch: 'Festhalten, alle zusammen. Drei, zwei, eins …',
      vor: [
        { b: 'morgen', t: 'Der Himmel wird rosa. Die Uhr ist gestern um sieben stehen geblieben. Startet sie heute genau um sieben, dann geht sie richtig!' },
        { b: 'morgen', w: 'alma', t: 'Wir brauchen viele Hände. Am Seil, an der Kurbel und am Hebel. Und jemand leuchtet mir von der Treppe.' },
        { b: 'morgen', w: 'bartolo', t: 'Die Turmbande ist wieder zusammen! Nach sechzig Jahren!' },
        { b: 'morgen', w: 'dario', t: 'Ich will auch! Und Goldi, die Elster, bleibt bitte unten. Die guckt schon so, wenn etwas glänzt.' }
      ],
      nach: [
        { b: 'sieben', t: 'Klack. Das Zahnrad sitzt. Das Pendel schwingt. Die Zeiger zittern, und dann …' },
        { b: 'sieben', t: 'Dong! Sieben Schläge rollen über die Dächer von Laternau. Die Uhr hat keine einzige Minute verloren.' },
        { b: 'platz', w: 'berta', t: 'Alma, du hast es mir gesagt, und ich habe nicht zugehört. Das tut mir leid. Willst du unsere Uhrmacherin sein?' },
        { b: 'platz', w: 'alma', m: 'froh', t: 'Gern! Aber den Kakaowagen behalte ich. Und alles Geliehene bringe ich heute noch zurück. Bis auf den Löffel.' },
        { b: 'neufoto', t: 'Dann macht Edda ein neues Foto. Conrad nimmt den Stift und schreibt auf die Rückseite: „Die Turmbande: A., B., C. und D.“' },
        { b: 'neufoto', w: 'dario', m: 'froh', t: 'D wie Dario!' },
        { b: 'neufoto', w: 'alma', m: 'froh', t: 'D wie Dario. Und D wie du.' },
        { ende: 1 }
      ]
    }
  },
  ende: ['Fall gelöst', 'Zehn Fälle in einer einzigen Nacht. Und du hast gemerkt, was alle anderen übersehen haben.', 'Die Turmbande: A., B., C. und du']
};
if (typeof module != 'undefined') module.exports = NACHT;
