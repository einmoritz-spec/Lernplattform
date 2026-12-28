/* Kampagne „Fünf Pakete fehlen“: alle Texte. Achtung, hier steht die Auflösung. Aufbau der Geschichte: FEST.md
   Ein Schritt einer Szene: { b: Bild, t: Text } erzählt · { b, w: Figur, t, m: Miene } spricht · { karte: 1 } Titelkarte mit den zwei Uhren
   { frage, wahl: [[Antwort, was dann kommt, 1 = richtig]] } · { reihe: [{ fall | satz, frage, wer, nein }], schluss } eins nach dem anderen, Antwort ist ein Gesicht
   { umdrehen: 1 } die Unterseiten der fünf Pakete · { spur: 1 } legt etwas ins Notizbuch · { geschenk: 1 } was der Weihnachtsmann bekommen soll, wenn: 'socken' zeigt einen Schritt nur dann
   { ort, b, t } Ortsname groß über dem Text · { ende: 1 } der Schluss · z: Stand des Zählwerks ab diesem Schritt */
const FEST = {
  titel: 'Fünf Pakete fehlen', klein: 'Eine Weihnachtsgeschichte in zehn Fällen',
  worum: 'Es ist Heiligabend, sechs Uhr früh. Dem Weihnachtsmann fehlen fünf Pakete, und ohne sie startet sein Schlitten nicht. Bis elf Uhr müsst ihr sie finden. Die Spur führt einmal um die Welt.',
  fertig: 'Alle Pakete sind da, wo sie hingehören. Du kannst jeden Fall noch einmal spielen oder die Szenen noch einmal ansehen.',
  // Steht klein neben dem Namen, wenn jemand spricht. So muss sich niemand mit „Ich bin …“ vorstellen.
  wer: { fest_asta: 'Postmeisterin', fest_bosse: 'lenkt den Schlitten', fest_corvin: 'Packmeister', fest_dilara: 'führt die Liste', fest_ernst: 'Koch', fest_fenja: 'lernt im Rentierstall', fest_santa: '', fest_gloria: 'fährt die U-Bahn', fest_jon: 'Bademeister', fest_karim: 'Bäcker', fest_lucy: 'Rettungsschwimmerin', fest_teretia: 'beobachtet das Wetter', caruso: 'dein Hund' },
  akte: [['Vor dem Frühstück', ['fest1', 'fest2', 'fest3', 'fest4']], ['Der Mitternacht entgegen', ['fest5', 'fest6', 'fest7']], ['Nach Mitternacht', ['fest8', 'fest9', 'fest10']]],
  geschenk: { frage: 'Du schreibst ihm eine Karte. Was soll er bekommen?', wahl: [['socken', 'Dicke Socken'], ['buch', 'Ein Buch zum Vorlesen'], ['frei', 'Einen freien Tag']] },
  faelle: {
    fest1: {
      uhr: ['6:00', '6:00'], ort: 'Nordstation', titel: 'Fünf zu wenig', bild: 'halle', art: 'Wo ist das Buch?', der: 'Das Fahrtenbuch', dem: 'dem Fahrtenbuch', tat: 'hat es hingelegt', taeter: 'fest_dilara',
      rest: 'Setze alle vier Figuren. Dann bleibt ein Feld übrig. Dort liegt das Fahrtenbuch.', ein: 'Im Fahrtenbuch steht, wo der Schlitten gelandet ist. Aber wo ist das Buch? Alle erzählen, wo sie heute früh waren.',
      fertig: 'Das Buch liegt in der Teeküche!', spruch: 'Oh. Das war dann wohl ich.', miene: 'ertappt0',
      vor: [
        { b: 'bett', t: 'Es ist Anfang Dezember, und du liegst im Bett. Der Weihnachtsmann bringt allen etwas. Aber wer bringt ihm etwas?' },
        { b: 'bett', geschenk: 1 },
        { b: 'einwurf', t: 'Am nächsten Morgen wirfst du die Karte ein. Dann ist so viel los, dass du sie vergisst.' },
        { b: 'fenster', t: 'Heiligabend, halb sechs, draußen ist es noch dunkel. Dein Hund Caruso knurrt das Fenster an. Davor steht ein Schlitten in der Luft!' },
        { b: 'fenster', w: 'fest_asta', t: 'Zieh dich warm an! Dem Weihnachtsmann fehlen fünf Pakete, und wir finden sie nicht.' },
        { b: 'fenster', w: 'fest_asta', t: 'Wir waren alle dabei, als sie verschwunden sind. Darum brauchen wir jemanden, der nicht dabei war.' },
        { b: 'fenster', t: 'Du legst einen Zettel auf den Tisch: „Mittags bin ich zurück, versprochen.“ Dann fliegt ihr los.' },
        { b: 'halle', karte: 1 },
        { b: 'halle', w: 'fest_santa', t: 'Schön, dass du da bist! Ist dir auch warm genug? Heute Nacht sind wir die Strecke zur Probe geflogen.' },
        { b: 'halle', w: 'fest_santa', t: 'Fünfmal sind wir gelandet, fünfmal haben wir Tee getrunken. Der Sack war immer dabei. Und jetzt das!' },
        { b: 'halle', t: 'Über dem Tor hängt das Zählwerk. Es zählt alle Pakete, bevor der große Schlitten startet. „Fünf zu wenig“, sagt es.' },
        { b: 'sack', t: 'Caruso klettert in den Sack. „Vier zu wenig“, sagt das Zählwerk. „Einer davon wedelt.“' },
        { b: 'sack', w: 'fest_dilara', t: 'Komm da raus, du! Elf Kilo zweihundert, sagt meine Taschenwaage. Du stehst nicht auf meiner Liste.' },
        { b: 'halle', w: 'fest_dilara', t: 'Fehlt etwas, dann hält das Zählwerk den Schlitten fest. Um elf muss er los, da ist auf der ersten Insel schon Mitternacht.' },
        { b: 'halle', w: 'fest_dilara', t: 'Eins verstehe ich nicht. Für jeden Namen auf meiner Liste ist ein Paket da. Trotzdem fehlen fünf.' },
        { b: 'halle', w: 'fest_santa', t: 'Dann habe ich mich wohl verzählt. Nehmt den kleinen Postschlitten und sucht die Strecke ab!' },
        { b: 'halle', t: 'Aber wo genau ist der Schlitten gelandet? Das steht im Fahrtenbuch. Und das ist auch weg.' }
      ],
      nach: [
        { b: 'teekueche', t: 'Das Fahrtenbuch liegt in einer leeren Kiste neben dem Teekessel. Dilara wird rot.' },
        { b: 'teekueche', w: 'fest_dilara', m: 'ertappt0', t: 'Da habe ich es heute früh hingelegt. Der Kessel braucht immer so lange.' },
        { spur: 1 },
        { b: 'teekueche', w: 'fest_ernst', t: 'Hier, ein Butterbrot. Mit leerem Bauch findet man nichts. Und Tee ist auch fertig!' },
        { b: 'teekueche', t: 'Ernst verteilt sieben Becher. Aber ihr seid acht. „Trinkt ihr nur“, sagt der Weihnachtsmann.' },
        { b: 'abflug', w: 'fest_bosse', t: 'Zuletzt waren wir in New York. Da fangen wir an, und dann fliegen wir alles rückwärts ab. Hat jemand meine Lesebrille gesehen?' },
        { b: 'abflug', t: 'Der Weihnachtsmann bleibt beim Zählwerk und hört über Funk zu. Alle anderen steigen ein, auch Fenja aus dem Rentierstall.' },
        { b: 'abflug', w: 'fest_corvin', t: 'Wer hat diesen Korb gepackt? So schief! Bei mir fährt nichts mit, was schief ist. Na gut. Heute ausnahmsweise.' }
      ],
      spur: ['fahrtenbuch', 'Das Fahrtenbuch', 'Fünf Landungen stehen darin: Kiritimati, Sydney, Kolkata, Reykjavík und zuletzt New York. Überall gab es Tee.']
    },
    fest2: {
      uhr: ['6:30', '0:30'], ort: 'New York', titel: 'Nachtschicht', art: 'Wer hat es gefunden?', der: 'Das Paket', dem: 'dem Paket', tat: 'hat es gefunden',
      ein: 'Irgendwo in der U-Bahn-Station ist ein Paket. Ihr sucht überall. Wer hat es gefunden?', fertig: 'Bosse hat das Paket!', spruch: 'Hier! Hier ist es!', miene: 'still',
      vor: [
        { b: 'newyork', w: 'fest_asta', t: 'Nimm diese zwei Uhren. Die eine geht wie bei dir zu Hause. Die andere zeigt, wie spät es dort ist, wo wir landen.' },
        { b: 'newyork', t: 'In New York ist es mitten in der Nacht. In der Station hält gerade eine U-Bahn, und die Fahrerin winkt euch zu.' },
        { b: 'newyork', w: 'fest_gloria', t: 'Ihr schon wieder? Ihr wart doch gestern Abend erst zum Tee hier! Schaut euch ruhig um.' },
        { b: 'newyork', w: 'fest_gloria', t: 'Wenn jemand rennt, dann warte ich. Das mache ich immer so. Nur mein Bus nach Hause, der wartet nie auf mich.' },
        { b: 'newyork', t: 'Bosse tastet alle Taschen ab. Seine Brille ist immer noch weg. Dann teilt ihr euch auf und sucht überall. Ernst und Fenja bleiben beim Schlitten.' }
      ],
      nach: [
        { b: 'f2fund', t: 'Du machst die Tür zum Dienstraum auf. Bosse kniet vor einem Schrank und erschrickt. Neben ihm liegt das Paket.' },
        { b: 'f2fund', t: 'Kein Name steht darauf, nur ein Anhänger hängt daran. Du greifst danach, aber Bosse ist schneller.' },
        { b: 'f2fund', w: 'fest_bosse', m: 'still', t: '„Weil du fährst, auch wenn Feiertag ist.“ Das steht drauf. So, und jetzt ab in den Sack damit!' },
        { b: 'f2fund', w: 'fest_dilara', t: 'Halt, erst wiegen! Achthundert Gramm. Ich gebe es dem Zählwerk über Funk durch.' },
        { b: 'f2fund', w: 'fest_corvin', t: 'Und schief geklebt. Eine Schande.' },
        { b: 'f2fund', w: 'fest_santa', t: 'Am Feiertag fahren? Das bin ja ich! Ist das Paket etwa für mich?', funk: 1 },
        { spur: 1, z: 4 },
        { b: 'f2weg', z: 4, t: 'Gloria winkt und fährt los. Bosse schaut der Bahn lange nach.' }
      ],
      spur: ['anhaenger', 'Weil du fährst, auch wenn Feiertag ist.', 'So steht es auf dem Paket aus New York. Ein Name fehlt.']
    },
    fest3: {
      uhr: ['7:30', '6:30'], ort: 'Reykjavík', titel: 'Dampf', art: 'Wer hat es gefunden?', der: 'Das Paket', dem: 'dem Paket', tat: 'hat es gefunden', ich: 1,
      ein: 'Im Freibad sieht man vor Dampf kaum etwas. Danach schreibst du auf, wo alle gesucht haben. Wer hat das Paket gefunden?', fertig: 'Corvin hat das Paket!', spruch: 'Hier ist es.', miene: 'still',
      vor: [
        { b: 'reykjavik', t: 'Ein Freibad mitten im Winter. Das Wasser ist warm, die Luft ist eiskalt. Vor lauter Dampf sieht man kaum die eigene Hand.' },
        { b: 'reykjavik', t: 'Bademeister Jón schaufelt Schnee vom Beckenrand. Er hat die Schultern hochgezogen und friert.' },
        { b: 'reykjavik', w: 'fest_jon', t: 'Gestern war einem Kind so kalt, da habe ich ihm meinen Umhang gegeben. Es bringt ihn bestimmt wieder.' },
        { b: 'reykjavik', w: 'fest_jon', t: 'Um acht kommen die ersten Gäste. Bis dahin könnt ihr suchen. Wartet, ich schließe euch alles auf.' },
        { b: 'reykjavik', t: 'Fenja füttert draußen die Rentiere, die anderen schwärmen aus. Im Dampf wird dein Notizbuch ganz weich. Ein Wort kannst du nicht mehr lesen.' }
      ],
      nach: [
        { b: 'f3fund', t: 'Im Aufsichtsraum will Corvin gerade zur Hintertür hinaus, mit dem Paket im Arm. Er bleibt stehen.' },
        { b: 'f3fund', w: 'fest_dilara', t: 'Das Papier ist ja ganz trocken! Bei dem Dampf?' },
        { b: 'f3fund', w: 'fest_corvin', m: 'still', t: 'Natürlich ist es trocken. Da sind ja auch drei Lagen Papier darum.' },
        { b: 'f3fund', t: 'Schon ist das Paket im Sack. Auf dem Anhänger hast du gerade noch gelesen: „Weil du auch im Schnee draußen stehst.“' },
        { b: 'f3fund', w: 'fest_santa', t: 'Im Schnee? Schon wieder ich!', funk: 1 },
        { spur: 1, z: 3 },
        { b: 'f3fund', w: 'fest_jon', t: 'Merkwürdig. Gleich nach eurem Tee habe ich hier abgeschlossen. Seitdem war niemand mehr drin.' },
        { b: 'f3fund', frage: 'Wie ist das Paket in den Aufsichtsraum gekommen?', wahl: [['Es ist vom Schlitten gefallen', 'Dann wäre ja ein Loch im Dach.'], ['Jón hat es gefunden und hingelegt', 'Dann hätte er es euch gleich gegeben.'], ['Jemand von euch hat es beim Tee versteckt', 'Ja. Nur wer beim Tee dabei war, kam hier hinein.', 1]] },
        { b: 'f3weg', t: 'Niemand sagt etwas. Alle steigen wieder in den Schlitten. Und einer von ihnen war es.' }
      ],
      spur: ['anhaenger', 'Weil du auch im Schnee draußen stehst.', 'So steht es auf dem Paket aus Reykjavík. Das Papier war trocken, trotz Dampf und Schnee.']
    },
    fest4: {
      uhr: ['8:00', ''], ort: 'Über den Wolken', titel: 'Luftloch', art: 'Wer hat ihn?', der: 'Der Umschlag', dem: 'dem Umschlag', tat: 'hat ihn', ich: 1,
      ein: 'Beim Luftloch ist ein Umschlag durch den Schlitten geflogen. Jetzt ist er weg. Alle erzählen, wo sie dabei waren. Wer hat ihn?', fertig: 'Ernst hat den Umschlag!', spruch: 'Den brauche ich noch.', miene: 'still',
      vor: [
        { b: 'schlitten', t: 'Ernst verteilt Butterbrote. Niemand redet. Alle schauen still vor sich hin.' },
        { b: 'schlitten', w: 'fest_fenja', t: 'Darf ich wirklich lenken? Wofür ist der Hebel? Und der da? Und was passiert, wenn ich beide …' },
        { b: 'luftloch', t: 'Der Schlitten sackt ab! Decken, Brote und Briefe fliegen durcheinander. Caruso schwebt an dir vorbei.' },
        { b: 'luftloch', t: 'Dazwischen segelt ein Umschlag, den du noch nie gesehen hast. Als der Schlitten wieder ruhig fliegt, ist er weg.' },
        { b: 'schlitten', t: 'Du fragst alle, wo sie gerade waren. Aber einer hing kopfüber fest: Bosse oder Corvin. Wer kopfüber hängt, sagt oben und meint unten.' }
      ],
      nach: [
        { b: 'f4fund', t: 'Ernst zieht den Umschlag aus der Schürze. Er ist leer. Darauf ist ein Stempel: ZU SPÄT.' },
        { b: 'f4fund', w: 'fest_asta', t: 'Das ist mein Stempel. Den bekommen Briefe, die erst im Dezember bei uns ankommen.' },
        { b: 'f4fund', w: 'fest_asta', t: 'Die liest der Weihnachtsmann im nächsten Jahr. Das ist seine Regel, sonst wird er nie fertig.' },
        { b: 'f4fund', w: 'fest_asta', t: 'Sie lagen in der Kiste neben dem Teekessel. Und die war heute früh leer.' },
        { spur: 1 },
        { b: 'schlitten', t: 'Bosse zieht die Mütze tiefer. Corvin schaut in die Wolken. Fenja stellt ausnahmsweise keine Frage.' },
        { b: 'schlitten', w: 'fest_dilara', t: 'Also hat Ernst etwas zu verbergen! Ab jetzt behalten wir ihn im Auge.' }
      ],
      spur: ['umschlag', 'Ein leerer Umschlag', 'Auf ihm steht ZU SPÄT. Ernst wollte ihn nicht hergeben. Und die Kiste mit den späten Briefen ist leer.']
    },
    fest5: {
      uhr: ['8:30', '13:00'], ort: 'Kolkata', titel: 'Hundert Kuchen', art: 'Wer hat es gefunden?', der: 'Das Paket', dem: 'dem Paket', tat: 'hat es gefunden',
      ein: 'In zehn Minuten holt der Wagen die Kuchen ab. Bis dahin müsst ihr das Paket finden. Wer hat es entdeckt?', fertig: 'Dilara hat das Paket!', spruch: 'Hier ist es. Ich habe es.', miene: 'still',
      vor: [
        { b: 'kolkata', t: 'Bei dir ist es halb neun, aber in Kolkata ist schon Mittag. In der Bäckerei duftet es nach Nüssen und Zimt.' },
        { b: 'kolkata', w: 'fest_karim', t: 'Hundert Kuchen backe ich heute, für die ganze Straße! Nur für mich selbst backe ich nie einen. Keine Zeit.' },
        { b: 'kolkata', t: 'Lauter gleiche Kartons stehen bereit. Gleich kommt der Wagen und holt sie ab. Hoffentlich ist euer Paket nicht dazwischen!' },
        { b: 'posttasche', t: 'Caruso sitzt vor Astas Posttasche und bellt. Sie macht die Tasche einen Spalt auf. Da ist ein Paket drin!' },
        { b: 'posttasche', w: 'fest_asta', t: 'Das hier fehlt nicht. Es ist nur noch nicht zugestellt. Und für wen es ist, darf ich nicht sagen. Das ist Briefgeheimnis.' },
        { b: 'posttasche', t: 'Mehr sagt Asta nicht. Aber jetzt ist keine Zeit zum Wundern. Ihr sucht die ganze Bäckerei ab, nur Fenja bleibt bei den Rentieren.' }
      ],
      nach: [
        { b: 'f5fund', t: 'Dilara hockt in der Nusskammer zwischen den Säcken. Ihre Waage liegt noch im Schlitten.' },
        { b: 'f5fund', w: 'fest_dilara', m: 'still', t: 'Schreib auf: zwei Kilo vierhundert. Und jetzt schnell in den Sack damit.' },
        { b: 'f5fund', t: 'Auf dem Anhänger steht: „Weil du backst, bis auch der letzte Kuchen fertig ist.“' },
        { b: 'f5fund', w: 'fest_santa', t: 'Backen? Ich kann gar nicht backen. Dann ist es wohl doch nicht für mich.', funk: 1 },
        { spur: 1, z: 2 },
        { b: 'ofen', w: 'fest_karim', t: 'Ihr habt Ernst im Verdacht? Der stand bei eurem Tee die ganze Zeit neben mir am Ofen. Er wollte mein Rezept.' },
        { b: 'ofen', frage: 'Kann Ernst dieses Paket versteckt haben?', wahl: [['Ja, er hat etwas zu verbergen', 'Aber Karim hat ihn beim Tee die ganze Zeit gesehen. Überleg noch einmal.'], ['Nein, das war jemand anderes', 'Stimmt. Ernst stand am Ofen. Aber wer war es dann?', 1]] }
      ],
      spur: ['anhaenger', 'Weil du backst, bis auch der letzte Kuchen fertig ist.', 'So steht es auf dem Paket aus Kolkata. Zum Weihnachtsmann passt das nicht.']
    },
    fest6: {
      uhr: ['9:30', '19:30'], ort: 'Sydney', titel: 'Feierabend am Strand', art: 'Wer hat es gefunden?', der: 'Das Paket', dem: 'dem Paket', tat: 'hat es gefunden',
      ein: 'Lucy hat auf ihre Tafel geschrieben, wie viele Leute wo waren. Damit findest du heraus, wer beim Paket war.', fertig: 'Ernst hat das Paket!', spruch: 'Hier ist es. Mach bitte die Tür zu.', miene: 'still',
      vor: [
        { b: 'sydney', t: 'In Sydney ist Sommer, und es ist schon Abend. Rettungsschwimmerin Lucy hat Feierabend und räumt auf.' },
        { b: 'sydney', w: 'fest_lucy', t: 'Den ganzen Tag habe ich aufs Meer geschaut. Drin war ich noch kein einziges Mal.' },
        { b: 'baden', w: 'fest_fenja', t: 'Dürfen Rentiere hier baden? Können die das überhaupt? Oh. Sie sind schon drin.' },
        { b: 'baden', w: 'fest_lucy', t: 'Auf meiner Tafel steht immer, wie viele Leute gerade wo sind. So geht mir niemand verloren.' },
        { b: 'baden', t: 'Da schwimmt ein Rentier zu weit hinaus. Lucy pfeift, und alle schauen aufs Meer. Als du dich umdrehst, ist Ernst nicht mehr da.' }
      ],
      nach: [
        { b: 'f6fund', t: 'Ernst sitzt im Klubraum, das Paket auf dem Schoß. Er bietet dir nichts zu essen an.' },
        { b: 'f6fund', w: 'fest_ernst', m: 'still', t: 'Dieses hier habe ich versteckt. Nur dieses! Ich wollte es schnell woanders hinbringen.' },
        { b: 'f6fund', w: 'fest_ernst', m: 'still', t: 'Aber wenn es fehlt, startet der Schlitten nicht. Dann bekommt niemand etwas. Also nimm es.' },
        { b: 'f6fund', w: 'fest_ernst', t: 'Warum ich das gemacht habe, sage ich dir später. Mit den anderen Paketen habe ich nichts zu tun. Hier muss noch ein Dieb an Bord sein!' },
        { b: 'f6fund', t: 'Auf dem Anhänger steht: „Weil du aufpasst, während andere baden.“' },
        { spur: 1, z: 1 },
        { b: 'sydney', w: 'fest_dilara', t: 'Je weiter wir nach Osten fliegen, desto später ist es dort. In Kiritimati ist es schon fast Mitternacht. Schnell!' }
      ],
      spur: ['anhaenger', 'Weil du aufpasst, während andere baden.', 'So steht es auf dem Paket aus Sydney. Ernst hat es versteckt, aber nur dieses.']
    },
    fest7: {
      uhr: ['10:30', '23:30'], ort: 'Kiritimati', titel: 'Kurz vor Mitternacht', art: 'Wer hat es gefunden?', der: 'Das Paket', dem: 'dem Paket', tat: 'hat es gefunden',
      ein: 'Noch eine halbe Stunde, und noch ein Paket. Ihr sucht die ganze Wetterstation ab. Wer hat es gefunden?', fertig: 'Fenja hat das Paket!', spruch: 'Hier ist es.', miene: 'still',
      vor: [
        { b: 'kiritimati', t: 'Kiritimati ist eine Insel mitten im Meer. Hier fängt jeder neue Tag zuerst an. Und hier beginnt um Mitternacht die große Fahrt.' },
        { b: 'kiritimati', t: 'In der Wetterstation brennt noch Licht. Teretia hat heute Nacht Dienst.' },
        { b: 'kiritimati', w: 'fest_teretia', t: 'Alle rufen an und fragen mich nach dem Wetter. Und schon legen sie wieder auf. Ihr sucht etwas? Nur zu!' },
        { b: 'kiritimati', w: 'fest_santa', t: 'Ich sitze schon im großen Schlitten, aber er fährt nicht los. Ein Paket fehlt noch. Findet es, bitte!', funk: 1 }
      ],
      nach: [
        { b: 'f7fund', t: 'Im Empfang hockt Fenja hinter dem Tresen und hält das Paket fest. Sonst fragt sie immer. Jetzt fragt sie nichts.' },
        { b: 'f7fund', w: 'fest_fenja', m: 'still', t: 'Nicht schütteln. Da ist Glas drin.' },
        { b: 'f7fund', z: 1, t: '„Es fehlt noch eins“, sagt das Zählwerk über Funk. Fenja schaut das Paket lange an. Dann gibt sie es dir.' },
        { b: 'f7fund', t: 'Auf dem Anhänger steht: „Weil du jeden neuen Tag als Erste begrüßt.“' },
        { spur: 1, z: 0 },
        { b: 'jubel', z: 0, w: 'fest_santa', m: 'froh', t: 'Alles da! Der Schlitten ist frei! Ich fliege los!', funk: 1 },
        { b: 'jubel', t: 'Alle jubeln. Nur du nicht. Fünf Pakete auf der ganzen Welt, und ihr habt jedes sofort gefunden. Das ging viel zu leicht.' },
        { reihe: [
          { fall: 'fest2', frage: 'Du nimmst deine alten Pläne. Wer war in New York allein beim Paket?', wer: 'fest_bosse' },
          { fall: 'fest3', frage: 'Und wer war es in Reykjavík?', wer: 'fest_corvin' },
          { fall: 'fest5', frage: 'Wer war es in Kolkata?', wer: 'fest_dilara' }
        ], rest: ['fest_ernst', 'fest_fenja'], nein: 'Schau auf den Plan: Wer ist im selben Raum wie das Fragezeichen?', schluss: 'In Sydney war es Ernst und hier Fenja. Jedes Mal jemand anderes! Fünf Pakete, fünf Leute.' },
        { frage: 'Bosse hat dir vorgelesen, was auf dem Anhänger steht. Was ist daran seltsam?', b: 'f2fund', wahl: [['Er war zu laut', 'Das ist er oft. Denk daran, was er seit heute früh sucht.'], ['Er hatte keine Brille', 'Genau. Ohne Brille kann Bosse nichts lesen. Er wusste schon vorher, was dort steht!', 1], ['Er war zu schnell', 'Er wollte es schnell in den Sack stecken, das stimmt. Aber denk daran, was er seit heute früh sucht.']] },
        { b: 'f5fund', t: 'Und Dilara? Sie wusste genau, wie schwer ihr Paket ist. Dabei lag ihre Waage noch im Schlitten.' },
        { umdrehen: 1 },
        { frage: 'Und wer ist nun der Dieb?', b: 'jubel', wahl: [['Ernst', 'Ernst hat nur ein Paket versteckt. Die anderen waren nicht von ihm.'], ['Asta', 'Astas Paket hat nie gefehlt. Und sie war auf keinem Plan allein beim Paket.'], ['Es gibt gar keinen Dieb', 'Richtig! Nichts wurde gestohlen. Jeder hat ein Paket versteckt, das er selbst gepackt hat.', 1]] },
        { b: 'gestaendnis', t: 'Ernst holt einen Brief aus der Schürze. „Den habe ich gelesen, als ich auf den Kessel gewartet habe“, sagt er leise.' },
        { b: 'gestaendnis', w: 'fest_bosse', t: 'Du auch? Ich habe auch einen. Hier, in der Mütze.' },
        { b: 'gestaendnis', t: 'Corvin hat einen Brief. Dilara hat einen. Fenja hat einen. Jeder hat heimlich ein Paket gepackt. Und jeder dachte, er wäre der Einzige.' },
        { b: 'gestaendnis', w: 'fest_dilara', t: 'Das Zählwerk merkt sich alles, was bei uns eingepackt wird. Darum hat es fünf Pakete vermisst, die auf keiner Liste stehen!' }
      ],
      spur: ['anhaenger', 'Weil du jeden neuen Tag als Erste begrüßt.', 'So steht es auf dem Paket aus Kiritimati. Fenja wusste, dass Glas darin ist.']
    },
    fest8: {
      uhr: ['11:10', '0:10'], ort: 'Kiritimati', titel: 'Zurück an seinen Platz', art: 'Wer steht wo?', der: 'Das Paket', dem: 'dem Paket', tat: 'passt darauf auf', taeter: 'fest_bosse', jetzt: 1,
      rest: 'Hier kommt das Paket hin, genau an seinen alten Platz.', ein: 'Das Paket muss dorthin zurück, wo es in deinem alten Plan lag. Setze es zuerst. Wer steht wo Wache?', fertig: 'Geschafft, das Paket liegt wieder da!', spruch: 'Die Luft ist rein. Schnell, leg es hin!', miene: 'froh',
      vor: [
        { b: 'briefe', w: 'fest_ernst', t: '„Unsere Rettungsschwimmerin schaut den ganzen Tag aufs Meer und darf nie rein. Kann sie etwas bekommen?“ Das steht in meinem Brief.' },
        { b: 'briefe', t: 'In allen fünf Briefen wünscht sich ein Kind etwas. Aber nicht für sich selbst, sondern für jemand anderen.' },
        { b: 'briefe', w: 'fest_asta', t: 'An die anderen denkt man oft erst zum Schluss. Darum sind sie zu spät gekommen.' },
        { reihe: [
          { satz: 'Weil du fährst, auch wenn Feiertag ist.', frage: 'Für wen sind die Pakete? Lies die Anhänger noch einmal.', wer: 'fest_gloria', nein: 'Wer fährt denn, auch an Feiertagen?' },
          { satz: 'Weil du auch im Schnee draußen stehst.', frage: 'Und für wen ist dieses?', wer: 'fest_jon', nein: 'Wer hat denn draußen im Schnee gestanden und gefroren?' },
          { satz: 'Weil du backst, bis auch der letzte Kuchen fertig ist.', frage: 'Für wen ist dieses?', wer: 'fest_karim', nein: 'Wer musste denn hundert Kuchen backen?' },
          { satz: 'Weil du aufpasst, während andere baden.', frage: 'Und dieses?', wer: 'fest_lucy', nein: 'Wer schaut denn den ganzen Tag aufs Meer?' },
          { satz: 'Weil du jeden neuen Tag als Erste begrüßt.', frage: 'Und das letzte?', wer: 'fest_teretia', nein: 'Wo fängt denn jeder neue Tag zuerst an?' }
        ], wahl: ['fest_gloria', 'fest_jon', 'fest_karim', 'fest_lucy', 'fest_teretia'], schluss: 'Jedes Paket lag genau bei dem Menschen, für den es ist.' },
        { b: 'briefe', t: 'Die Pakete waren also nie verloren. Sie lagen genau richtig. Und ihr habt sie alle wieder weggenommen!' },
        { b: 'datum', t: 'Nebenan schreibt Teretia das neue Datum an die Tafel: 25. Dezember.' },
        { b: 'datum', w: 'fest_fenja', t: 'Dann ist es jetzt zu spät.' },
        { b: 'datum', uhren: 1, frage: 'Schau auf deine zwei Uhren. Ist es überall zu spät?', wahl: [['Ja, Mitternacht ist vorbei', 'Hier schon. Aber sieh auf die andere Uhr. Wie spät ist es bei dir zu Hause?'], ['Nein, nur hier ist schon Mitternacht', 'Genau! Überall sonst kommt die Mitternacht erst noch. Ihr könnt alles zurückbringen!', 1]] },
        { b: 'wache', w: 'fest_bosse', t: 'Glorias Paket habe ich so versteckt, dass sie es erst an Weihnachten findet. Ihr doch bestimmt auch?' },
        { b: 'wache', t: 'Alle nicken. Ihr fangt gleich hier an: Teretias Paket muss genau dorthin zurück, wo es war. Weißt du noch, wo es lag?' },
        { b: 'wache', t: 'Teretia soll nichts merken. Fenja geht zu ihr in den Funkraum und fragt sie nach den Wolken. Die anderen stehen Wache.' }
      ],
      nach: [
        { b: 'besuch', t: 'Das Paket liegt wieder da. Du drehst dich um, und in der Tür steht der Weihnachtsmann. Hier beginnt ja seine große Fahrt.' },
        { b: 'besuch', t: 'Über Funk hat er alles gehört. „Gebt mir mal die Briefe“, sagt er. Er liest sie, einen nach dem anderen, und sagt lange nichts.' },
        { b: 'regel', w: 'fest_santa', m: 'still', t: 'Das ist gegen die Regel.' },
        { b: 'regel', w: 'fest_corvin', m: 'still', t: 'Ja.' },
        { b: 'regel', w: 'fest_santa', t: 'Eine dumme Regel. Sie ist von mir.' },
        { b: 'regel', w: 'fest_fenja', t: 'Aber jetzt fehlt doch wieder ein Paket! Bleibt der große Schlitten dann stehen?' },
        { b: 'regel', w: 'fest_dilara', t: 'Nein. Das Zählwerk zählt nur vor dem Start. Unterwegs soll der Sack ja leerer werden.' },
        { spur: 1 }
      ],
      spur: ['brief', 'Fünf späte Briefe', 'Fünf Kinder haben sich etwas für jemand anderen gewünscht. Darum gehören die Pakete Gloria, Jón, Karim, Lucy und Teretia.']
    },
    fest9: {
      uhr: ['11:40', '0:40'], ort: 'Einmal um die Welt', titel: 'Mit der Mitternacht', art: 'Wer fährt wann wohin?', der: 'Die freie Fahrt', dem: 'der freien Fahrt', tat: 'fährt', taeter: 'fest_asta', jetzt: 1,
      rest: 'Eine Fahrt bleibt übrig.', ein: 'Sechs Leute fahren, jeder einmal. Es gibt sieben Uhrzeiten, eine bleibt also übrig. Alle Uhren gehen wie bei dir zu Hause. Mach den Fahrplan!', fertig: 'Der Plan passt!', spruch: 'Steig ein, wir fliegen los!', miene: 'froh',
      vor: [
        { b: 'zweischlitten', t: 'Vier Pakete müssen noch zurück, immer dann, wenn dort gerade Nacht ist. Zuerst wird es in Sydney Mitternacht, zuletzt in New York.' },
        { b: 'zweischlitten', w: 'fest_santa', t: 'Ich muss mit dem großen Schlitten um die ganze Welt. Nehmt ihr den kleinen! Jeder von euch fährt einmal.' },
        { b: 'schluessel', w: 'fest_santa', t: 'Hier, mein Schlüssel. Der passt an jeder Tür. Wie käme ich sonst überall hinein?' },
        { b: 'zweischlitten', w: 'fest_dilara', t: 'Vier Fahrten für die Pakete, eine mit neuen Paketen zum großen Schlitten. Und eine bringt dich nach Hause, du hast es ja versprochen.' },
        { b: 'zweischlitten', w: 'fest_bosse', t: 'Aber niemand bringt sein eigenes Paket zurück, ja? Ich wäre viel zu aufgeregt.' }
      ],
      nach: [
        { b: 'zweischlitten', t: 'Der Fahrplan geht auf. Nur eine Fahrt bleibt übrig: morgen um neun, zur Nordstation.' },
        { b: 'zweischlitten', w: 'fest_dilara', t: 'Das ist richtig so. Dahin bringt nie jemand etwas. Da wohnt ja nur der Weihnachtsmann.' },
        { b: 'zweischlitten', t: 'Asta sagt nichts. Sie schaut auf ihre Posttasche.' },
        { b: 'heim', t: 'Punkt zwölf bist du zu Hause, wie versprochen. Am Abend um halb acht weißt du: Jetzt ist in Kolkata Mitternacht.' },
        { b: 'heim', t: 'Und als du schon schläfst, wird es in Reykjavík Mitternacht. Und ganz zuletzt in New York.' },
        { b: 'ende_teretia', ort: 'Kiritimati', t: 'Teretia sitzt vor einem Glas voller Zettel. Auf jedem steht eine Frage an sie.' },
        { b: 'ende_lucy', ort: 'Sydney', t: 'Lucy schwimmt mit Schnorchel, und die Rentiere passen auf.' },
        { b: 'ende_karim', ort: 'Kolkata', t: 'Karim sitzt in seiner Bäckerei und isst einen Kuchen, den er nicht selbst gebacken hat.' },
        { b: 'ende_jon', ort: 'Reykjavík', t: 'Jón trägt einen neuen, dicken Umhang.' },
        { b: 'ende_gloria', ort: 'New York', t: 'Vor der Station wartet der Postschlitten auf Gloria.' },
        { spur: 1 }
      ],
      spur: ['schluessel', 'Eine Fahrt ist übrig', 'Um neun Uhr zur Nordstation. Dahin bringt nie jemand etwas.']
    },
    fest10: {
      uhr: ['11:55', ''], tag: '25. Dezember', ort: 'Nordstation', titel: 'Der letzte freie Platz', art: 'Welcher Platz bleibt frei?', der: 'Der freie Platz', dem: 'dem freien Platz', tat: 'versteckt sich daneben', taeter: 'fest_asta', jetzt: 1,
      rest: 'Alle verstecken sich. Ein Platz bleibt übrig, und der ist für den Weihnachtsmann.', ein: 'Schnell, er kommt! Alle suchen sich ein Versteck. Welcher Platz bleibt für den Weihnachtsmann frei?', fertig: 'Sein Sessel bleibt frei!', spruch: 'Da kommt es hin. Und jetzt Ruhe!', miene: 'froh',
      vor: [
        { b: 'klopfen', t: 'Am nächsten Morgen um neun klopft es an dein Fenster. Draußen steht Asta mit dem Paket aus ihrer Tasche.' },
        { b: 'klopfen', t: 'Auf dem Paket klebt deine Karte! Die hattest du ganz vergessen. Darauf ist ein Stempel: ZU SPÄT.' },
        { b: 'klopfen', w: 'fest_asta', t: 'Das muss heute noch zugestellt werden. Dafür brauche ich dich. Es ist nicht für dich. Es ist von dir.' },
        { b: 'klopfen', geschenk: 1, offen: 1, frage: 'Du hattest dem Weihnachtsmann geschrieben. Was sollte er bekommen?' },
        { b: 'klopfen', w: 'fest_asta', t: 'Ich habe sie gelesen und konnte sie nicht vergessen. Darum wusste ich gestern, wen ich holen muss.' },
        { b: 'kaminstube', karte: 1 },
        { b: 'kaminstube', t: 'An der Nordstation sind alle schon da. Um zwölf ist die Mitternacht einmal um die Welt gezogen. Dann kommt der Weihnachtsmann heim.' },
        { b: 'kaminstube', t: 'Da läutet nebenan das Zählwerk. Er landet schon, und ihr steht noch mitten im Zimmer! Schnell, alle verstecken!' }
      ],
      nach: [
        { b: 'kaminstube', t: 'Asta legt das Paket auf den Sessel und huscht zurück in ihr Versteck. Gerade noch rechtzeitig.' },
        { b: 'heimkehr', w: 'fest_santa', t: 'Ach. Keiner da.' },
        { b: 'heimkehr', t: 'Er klopft sich den Schnee ab und geht am Sessel vorbei. Er sieht das Paket nicht!' },
        { b: 'entdeckt', t: 'Caruso hält es nicht aus. Er läuft zum Sessel und legt die Schnauze auf das Paket. Der Weihnachtsmann dreht sich um.' },
        { b: 'entdeckt', w: 'fest_santa', t: '„Weil du an alle denkst.“ Für wen ist denn das?' },
        { b: 'entdeckt', t: 'Er sucht auf seiner langen Liste und findet niemanden, der passt. Da kommt Dilara aus ihrem Versteck, nimmt den Stift und schreibt ihn dazu.' },
        { b: 'entdeckt', w: 'fest_santa', m: 'still', t: 'Für mich? Und wie macht man so ein Paket auf? Ich mache sie sonst immer nur zu.' },
        { b: 'geschenk', wenn: 'socken', t: 'Du zeigst es ihm. Dicke Socken! Er zieht sie sofort an und wackelt mit den Zehen. Dann putzt er lange seine Brille.' },
        { b: 'geschenk', wenn: 'buch', t: 'Du zeigst es ihm. Ein Buch! Er schlägt es auf und liest euch vor. Beim ersten Satz muss er zweimal anfangen.' },
        { b: 'geschenk', wenn: 'frei', t: 'Du zeigst es ihm. Ein freier Tag! „Was macht man da?“, fragt er. „Nichts“, sagst du. „Zeigst du mir, wie das geht?“' },
        { b: 'becher', t: 'Ernst verteilt die Becher. Diesmal sind es acht. Und Caruso bringt Bosse etwas, das unter dem Sessel lag: seine Lesebrille!' },
        { b: 'fueranderekiste', t: 'Die Kiste steht wieder neben dem Kessel. ZU SPÄT ist durchgestrichen. Darunter steht jetzt: FÜR ANDERE. Ein Brief liegt schon darin.' },
        { ende: 1 }
      ]
    }
  },
  unten: [['b', 'fest_bosse', 'Ein Knoten wie an den Zügeln. Der ist von Bosse!'], ['c', 'fest_corvin', 'Eine vollkommene Schleife. So bindet nur Corvin!'], ['d', 'fest_dilara', 'Kariertes Papier, mit dem Lineal gefaltet. Das war Dilara!'], ['e', 'fest_ernst', 'Küchengarn und eine Zimtstange. Das war Ernst!'], ['f', 'fest_fenja', 'Im Knoten steckt ein Heuhalm. Das war Fenja!']],
  ende: ['Frohe Weihnachten', 'Sechs Pakete, zehn Fälle und einmal um die ganze Welt. Alle Pakete sind da, wo sie hingehören.', 'Lies in deinem Notizbuch die ersten Buchstaben der fünf Räume.'],
  raeume: { fest2: 'Dienstraum', fest3: 'Aufsichtsraum', fest5: 'Nusskammer', fest6: 'Klubraum', fest7: 'Empfang' }
};
if (typeof module != 'undefined') module.exports = FEST;
