/* Kampagne „Fünf Pakete fehlen“: alle Texte. Achtung, hier steht die Auflösung. Aufbau der Geschichte: FEST.md
   Ein Schritt einer Szene: { b: Bild, t: Text } erzählt · { b, w: Figur, t, m: Miene } spricht · { karte: 1, b, t } Titelkarte mit den zwei Uhren und einem Satz
   { frage, wahl: [[Antwort, was dann kommt, 1 = richtig]] } · { brief: Text } ein Brief zum Lesen · { spur: 1 } legt etwas ins Notizbuch
   { geschenk: 1 } was der Weihnachtsmann bekommen soll, wenn: 'socken' zeigt einen Schritt nur dann · { ort, b, t } Ortsname groß über dem Text · { ende: 1 } der Schluss
   Kurz halten: vor einem Rätsel höchstens drei Schritte (nur Fall 1 hat sechs), danach höchstens sechs (nur der Schluss hat mehr) */
const REST = 'Setze zuerst alle Figuren. Auf dem Feld, das übrig bleibt, liegt das Paket.';
const FEST = {
  titel: 'Fünf Pakete fehlen', klein: 'Eine Weihnachtsgeschichte in zehn Fällen',
  worum: 'Heiligabend, sechs Uhr früh: Dem Weihnachtsmann fehlen fünf Pakete. Hilfst du beim Suchen?',
  fertig: 'Alle Pakete sind da, wo sie hingehören. Du kannst jeden Fall noch einmal spielen.',
  // Steht klein neben dem Namen, wenn jemand spricht. So muss sich niemand mit „Ich bin …“ vorstellen.
  wer: { fest_asta: 'Postmeisterin', fest_bosse: 'lenkt den Schlitten', fest_corvin: 'packt die Pakete', fest_dilara: 'führt die Liste', fest_ernst: 'Koch', fest_fenja: 'füttert die Rentiere', fest_santa: '', fest_gloria: 'fährt die U-Bahn', fest_jon: 'Bademeister', fest_karim: 'Bäcker', fest_lucy: 'Rettungsschwimmerin', fest_teretia: 'beobachtet das Wetter' },
  akte: [['Die Suche beginnt', ['fest1', 'fest2', 'fest3', 'fest4']], ['Einmal um die Welt', ['fest5', 'fest6', 'fest7']], ['Was dahintersteckt', ['fest8', 'fest9', 'fest10']]],
  geschenk: { frage: 'Kurz vor Weihnachten schreibst du dem Weihnachtsmann eine Karte. Diesmal wünschst du nicht dir etwas, sondern ihm. Was?', wahl: [['socken', 'Dicke Socken'], ['buch', 'Ein Buch zum Vorlesen'], ['frei', 'Einen freien Tag']] },
  faelle: {
    fest1: {
      uhr: ['6:00', '6:00'], ort: 'Nordstation', wo: 'In der Nordstation', titel: 'Fünf zu wenig', bild: 'halle', art: 'Wo ist die Liste?', der: 'Die Liste', taeter: 'fest_dilara', jetzt: 1,
      rest: 'Setze zuerst alle Figuren. Auf dem Feld, das übrig bleibt, liegt die Liste.', ein: 'Vier von der Mannschaft suchen schon, jeder an einer anderen Stelle. Nur dort, wo die Liste liegt, hat noch niemand nachgesehen. Wo ist die Liste?',
      fertig: 'Die Liste liegt in der Teeküche!', spruch: 'Ach ja! Da habe ich auf den Tee gewartet.', miene: 'ertappt0',
      vor: [
        { b: 'bett', geschenk: 1 },
        { b: 'fenster', t: 'An Heiligabend weckt dich dein Hund Caruso ganz früh. Vor deinem Fenster schwebt ein Schlitten!' },
        { b: 'fenster', w: 'fest_asta', t: 'Dem Weihnachtsmann fehlen fünf Pakete, und heute ist Heiligabend! Kommst du mit und hilfst uns suchen? Du kannst das, da bin ich mir sicher.' },
        { b: 'halle', karte: 1, t: 'Hier wohnt der Weihnachtsmann.' },
        { b: 'halle', w: 'fest_santa', t: 'Gestern ist meine Mannschaft die Strecke zur Probe geflogen. Beim Abflug waren 1005 Pakete im Sack. Zurück kamen nur 1000!' },
        { b: 'halle', w: 'fest_dilara', t: 'Vielleicht steht auf meiner Liste, für wen die fünf sind. Aber die finde ich gerade nicht.' }
      ],
      nach: [
        { b: 'teekueche', t: 'Die Liste liegt neben dem Teekessel, auf einer leeren Kiste. ZU SPÄT steht auf der Kiste.' },
        { b: 'teekueche', w: 'fest_dilara', m: 'ertappt0', t: 'Komisch. Auf der Liste stehen 1000 Namen, und 1000 Pakete sind da. Niemandem fehlt etwas!' },
        { b: 'halle', w: 'fest_santa', t: 'Aber es waren doch fünf mehr! Für wen sind die? Bevor ich das nicht weiß, fliege ich nicht los.' },
        { b: 'abflug', w: 'fest_asta', t: 'Wir haben gestern fünfmal Pause gemacht. An diesen fünf Orten suchen wir. Zuerst fliegen wir nach New York!' },
        { spur: 1 }
      ],
      spur: ['liste', 'Dilaras Liste', '1000 Namen und 1000 Pakete. Die fünf Pakete, die fehlen, stehen auf keiner Liste.']
    },
    fest2: {
      uhr: ['6:30', '0:30'], ort: 'New York', wo: 'In New York', titel: 'Die letzte Bahn', art: 'Wo ist das Paket?', der: 'Das Paket', rest: REST,
      ein: 'Alle erzählen, wo sie gestern in der Pause waren. Ernst und Fenja haben draußen die Rentiere gefüttert. Wo ist das Paket?', fertig: 'Das Paket ist im Dienstraum!', spruch: 'Oh. Das ging aber schnell.', miene: 'ertappt0',
      vor: [
        { b: 'newyork', karte: 1, t: 'Bei dir ist es früh am Morgen. In New York ist noch Nacht.' },
        { b: 'newyork', w: 'fest_gloria', t: 'Ihr schon wieder? Sucht ruhig. Ich fahre noch die letzte Bahn. Danach muss ich zu Fuß nach Hause, so spät kommt kein Bus mehr.' }
      ],
      nach: [
        { b: 'f2fund', t: 'Da ist das Paket! In diesem Raum war gestern nur einer: Bosse.' },
        { b: 'f2fund', w: 'fest_bosse', m: 'ertappt0', t: 'Na gut, ich habe es hier versteckt. Aber warum, das ist geheim.' },
        { b: 'f2fund', w: 'fest_bosse', m: 'still', t: 'Und von den anderen vier Paketen weiß ich nichts. Ehrenwort!' },
        { spur: 1 }
      ],
      spur: ['oben', 'Das Paket aus New York', 'Bosse hat es versteckt. Warum, will er nicht sagen.']
    },
    fest3: {
      uhr: ['7:30', '6:30'], ort: 'Reykjavík', wo: 'In Reykjavík', titel: 'Dampf', art: 'Wo ist das Paket?', der: 'Das Paket', ich: 1, rest: REST,
      ein: 'Wo waren alle gestern in der Pause? Du schreibst mit. Fenja war draußen bei den Rentieren. Wo ist das Paket?', fertig: 'Das Paket ist im Aufsichtsraum!', spruch: 'Nun ja. Das war dann wohl ich.', miene: 'ertappt0',
      vor: [
        { b: 'reykjavik', karte: 1, t: 'Ein Freibad mitten im Winter: Das Wasser ist warm, die Luft ist eiskalt.' },
        { b: 'reykjavik', w: 'fest_jon', t: 'Brrr! Meinen warmen Umhang habe ich neulich einem Kind geschenkt, das so gefroren hat. Sucht nur, ich schippe mich solange warm.' },
        { b: 'reykjavik', t: 'Überall ist Dampf. Dein Notizbuch wird ganz feucht, und ein Wort verwischt.' }
      ],
      nach: [
        { b: 'f3fund', t: 'Wieder war gestern nur einer in dem Raum. Aber diesmal war es nicht Bosse, sondern Corvin!' },
        { b: 'f3fund', w: 'fest_corvin', m: 'ertappt0', t: 'Dieses eine habe ich versteckt. Den Grund verrate ich nicht. Mit Bosses Paket habe ich nichts zu tun!' },
        { b: 'f3fund', w: 'fest_dilara', t: 'Seht mal, wie gerade das Papier gefaltet ist! Das kann nur Corvin. Er hat das Paket also selbst gepackt. Und mir hat er nichts gesagt!' },
        { spur: 1 }
      ],
      spur: ['oben', 'Das Paket aus Reykjavík', 'Corvin hat es versteckt und auch selbst gepackt.']
    },
    fest4: {
      uhr: ['8:00', ''], ort: 'Über den Wolken', wo: 'Über den Wolken', titel: 'Luftloch', art: 'Wo ist der Umschlag?', der: 'Der Umschlag', ich: 1,
      rest: 'Setze zuerst alle Figuren. Auf dem Feld, das übrig bleibt, liegt der Umschlag.', ein: 'Alle sagen, wo sie beim Luftloch waren. Nur Fenja fehlt, sie hat Bosse gerade beim Lenken abgelöst. Wo ist der Umschlag gelandet?', fertig: 'Der Umschlag liegt in der Küche!', spruch: 'Der ist mir aus der Schürze gerutscht.', miene: 'ertappt0',
      vor: [
        { b: 'schlitten', karte: 1, t: 'Zwei Pakete, zwei Geheimnisse. Im Schlitten sagt niemand ein Wort.' },
        { b: 'luftloch', t: 'Rums, ein Luftloch! Alles fliegt durcheinander. Auch ein Briefumschlag, auf dem ZU SPÄT steht. Wer hat den verloren?' }
      ],
      nach: [
        { b: 'f4fund', t: 'Der Umschlag gehört also Ernst. Aber er ist leer. Was stand in dem Brief?' },
        { b: 'f4fund', w: 'fest_asta', t: 'ZU SPÄT stemple ich auf Briefe, die zu spät ankommen. Die liest der Weihnachtsmann erst im nächsten Jahr. Das ist seine Regel.' },
        { b: 'f4fund', t: 'ZU SPÄT stand auch auf der leeren Kiste neben dem Teekessel. Lagen die späten Briefe dort drin?' },
        { b: 'f4fund', w: 'fest_ernst', m: 'still', t: 'Ja. Ich habe nur einen genommen. Mehr sage ich nicht.' },
        { spur: 1 }
      ],
      spur: ['umschlag', 'Ein leerer Umschlag', 'Er gehört Ernst. Den Brief hat er aus der Kiste neben dem Teekessel.']
    },
    fest5: {
      uhr: ['8:30', '13:00'], ort: 'Kolkata', wo: 'In Kolkata', titel: 'Hundert Kuchen', art: 'Wo ist das Paket?', der: 'Das Paket', rest: REST,
      ein: 'Überall stehen Kartons, und einer davon ist euer Paket. Wo waren alle gestern in der Pause? Fenja war bei den Rentieren. Wo ist das Paket?', fertig: 'Das Paket ist in der Nusskammer!', spruch: 'Mist. Jetzt bin ich dran.', miene: 'ertappt0',
      vor: [
        { b: 'kolkata', karte: 1, t: 'In Kolkata ist schon Mittag. In der Bäckerei duftet es nach Nüssen.' },
        { b: 'kolkata', w: 'fest_karim', t: 'Hundert Kuchen backe ich heute für die ganze Straße! Für mich selbst bleibt nie einer übrig.' }
      ],
      nach: [
        { b: 'f5fund', t: 'In der Nusskammer war gestern nur Dilara.' },
        { b: 'f5fund', w: 'fest_dilara', m: 'ertappt0', t: 'Ja, das Paket ist von mir. Ich habe es heimlich gepackt, darum steht es nicht auf der Liste. Aber die anderen Pakete kenne ich wirklich nicht!' },
        { b: 'f5fund', w: 'fest_santa', t: 'Drei Pakete, und jedes hat jemand anderes versteckt? Was ist da bei euch los?', funk: 1 },
        { spur: 1 }
      ],
      spur: ['oben', 'Das Paket aus Kolkata', 'Dilara hat es versteckt. Sie wusste, dass es auf keiner Liste steht.']
    },
    fest6: {
      uhr: ['9:30', '19:30'], ort: 'Sydney', wo: 'In Sydney', titel: 'Feierabend am Strand', art: 'Wo ist das Paket?', der: 'Das Paket', rest: REST,
      ein: 'Lucys Zahlen zeigen, wie viele von euch gestern wo waren. Wo ist das Paket?', fertig: 'Das Paket ist im Klubraum!', spruch: 'Na schön. Ich erzähle euch alles.', miene: 'still',
      vor: [
        { b: 'sydney', karte: 1, t: 'In Sydney ist Sommer, und es ist schon Abend.' },
        { b: 'sydney', w: 'fest_lucy', t: 'Wie viele von euch gestern wo waren, steht noch auf meiner Tafel. Ich passe hier auf alle auf. Nur selbst baden kann ich nie.' }
      ],
      nach: [
        { b: 'f6fund', w: 'fest_ernst', m: 'still', t: 'Ich habe auf den Tee gewartet und einen Brief aus der Kiste gelesen. Hier, lies selbst.' },
        { brief: 'Lieber Weihnachtsmann, ich wünsche mir diesmal nichts für mich. Aber Lucy passt immer auf uns auf und kommt selbst nie ins Wasser. Hast du etwas für sie?' },
        { b: 'f6fund', w: 'fest_ernst', t: 'Bis zum nächsten Jahr wollte ich nicht warten. Also habe ich selbst etwas gepackt und hier versteckt. Lucy sollte es an Weihnachten finden.' },
        { b: 'f6fund', w: 'fest_santa', m: 'still', funk: 1, t: 'Ein später Brief? Der ist erst nächstes Jahr dran, so ist meine Regel. Bringt das Paket bitte mit zurück!' },
        { b: 'f6fund', t: 'Du siehst Bosse, Corvin und Dilara an. Alle drei schauen schnell weg.' },
        { spur: 1 }
      ],
      spur: ['brief', 'Ernsts Brief', 'Ein Kind wünscht sich etwas für Lucy. Darum hat Ernst sein Paket bei ihr versteckt.']
    },
    fest7: {
      uhr: ['10:30', '23:30'], ort: 'Kiritimati', wo: 'Auf Kiritimati', titel: 'Kurz vor Mitternacht', art: 'Wo ist das Paket?', der: 'Das Paket', rest: REST,
      ein: 'Nur noch ein Paket! Alle erzählen, wo sie gestern in der Pause waren. Wo ist es?', fertig: 'Das Paket ist im Empfang!', spruch: 'Vorsicht, nicht schütteln! Da ist Glas drin.', miene: 'ertappt0',
      vor: [
        { b: 'kiritimati', karte: 1, t: 'Auf dieser Insel beginnt jeder Tag zuerst. In einer halben Stunde ist hier Weihnachten.' },
        { b: 'kiritimati', w: 'fest_teretia', t: 'Den ganzen Tag rufen Leute an und fragen mich nach dem Wetter. Wie es mir geht, fragt nie jemand.' }
      ],
      nach: [
        { b: 'f7fund', w: 'fest_fenja', m: 'still', t: 'Ich habe auch einen Brief aus der Kiste gelesen. In meinem Brief ging es um Teretia.' },
        { b: 'gestaendnis', t: 'Jetzt holen auch Bosse, Corvin und Dilara ihre Briefe heraus. Jeder dachte, nur er hätte heimlich ein Paket gepackt.' },
        { b: 'briefe', t: 'Fünf Briefe, fünf Wünsche: für Gloria, Jón, Karim, Lucy und Teretia.' },
        { b: 'briefe', frage: 'Und wo hatten die fünf Pakete gelegen?', wahl: [['Irgendwo', 'Denk an Lucy: Ihr Paket lag in Sydney. Wo war das von Teretia?'], ['Genau da, wo sie hingehören', 'Ja! Und ihr habt sie alle wieder eingesammelt.', 1]] },
        { spur: 1 }
      ],
      spur: ['brief', 'Fünf späte Briefe', 'Fünf Kinder haben sich etwas für jemand anderen gewünscht: für Gloria, Jón, Karim, Lucy und Teretia.']
    },
    fest8: {
      uhr: ['10:45', '23:45'], ort: 'Kiritimati', wo: 'Auf Kiritimati', titel: 'Die Kiste', art: 'Wer war bei der Kiste?', der: 'Die Kiste', taeter: 'fest_asta',
      rest: 'Die Kiste stand in der <b>Teeküche</b>. Wer war dort allein mit ihr?', ein: 'Am Putztag hat nur eine Person in der Teeküche geputzt. Sie hat die Kiste dorthin gestellt! Alle erzählen, wo sie waren. Wer war bei der Kiste?', fertig: 'Asta war bei der Kiste!', spruch: 'Ich habe mich schon gefragt, wann du darauf kommst.', miene: 'froh',
      vor: [
        { b: 'briefe', karte: 1, t: 'Eine Frage ist noch offen: Wie sind die späten Briefe in die Teeküche gekommen?' },
        { b: 'gestaendnis', w: 'fest_ernst', t: 'Früher stand die Kiste in der Poststube. Vor einer Woche war Putztag an der Nordstation. Danach stand sie auf einmal neben meinem Teekessel.' }
      ],
      nach: [
        { b: 'asta', w: 'fest_asta', t: 'Späte Briefe darf ich niemandem geben. Aber eine Kiste umstellen, das darf ich. Und wer auf den Tee wartet, der liest gern etwas.' },
        { b: 'asta', t: 'Auch die fünf Pausen hat Asta geplant: genau bei den fünf Leuten aus den Briefen!' },
        { b: 'asta', w: 'fest_asta', t: 'Ich habe geahnt, was ihr mit den Briefen gemacht habt. Aber der Weihnachtsmann sollte es von euch selbst hören.' },
        { b: 'besuch', t: 'Da geht die Tür auf. Der Weihnachtsmann! Auf dieser Insel beginnt um Mitternacht seine Fahrt, und über Funk hat er alles gehört.' },
        { b: 'regel', w: 'fest_santa', m: 'still', t: 'Ihr habt meine Regel gebrochen. Aber die Regel ist dumm! Schnell, Teretias Paket muss zurück. In zehn Minuten ist Mitternacht.' },
        { spur: 1 }
      ],
      spur: ['kiste', 'Astas Kiste', 'Asta hat sie neben den Teekessel gestellt, damit jemand die späten Briefe liest.']
    },
    fest9: {
      uhr: ['10:55', '23:55'], ort: 'Kiritimati', wo: 'Auf Kiritimati', titel: 'Leise!', art: 'Wo ist Teretia?', der: 'Teretia', taeter: 'fest_fenja', jetzt: 1,
      rest: 'Setze zuerst alle Figuren. Auf dem Feld, das übrig bleibt, ist Teretia.', ein: 'Teretia darf nichts merken. Fenja wartet mit dem Paket, die anderen passen auf und geben dir mit der Taschenlampe Zeichen. Wo ist Teretia?', fertig: 'Teretia ist im Funkraum. Im Empfang ist nur Fenja!', spruch: 'Dann los, ich stelle es hin!', miene: 'froh',
      vor: [
        { b: 'wache', karte: 1, t: 'Noch fünf Minuten. Das Paket muss zurück in den Empfang, aber Teretia darf euch nicht dabei sehen.' }
      ],
      nach: [
        { b: 'datum', t: 'Geschafft! Teretia hat nichts gemerkt. Sie schreibt das neue Datum an die Tafel: Es ist Weihnachten.' },
        { b: 'zweischlitten', w: 'fest_santa', t: 'Die anderen vier Pakete nehme ich mit. Heute Nacht komme ich ja überall vorbei.' },
        { b: 'zweischlitten', t: 'Asta bringt dich nach Hause. Dort ist es erst Mittag, und du hast Heiligabend noch vor dir.' }
      ]
    },
    fest10: {
      uhr: ['11:55', ''], tag: '25. Dezember', ort: 'Nordstation', wo: 'In der Nordstation', titel: 'Das sechste Paket', art: 'Wohin kommt das Paket?', der: 'Das Paket', taeter: 'fest_asta', jetzt: 1,
      rest: 'Setze zuerst alle Figuren. Auf das Feld, das übrig bleibt, kommt das Paket.', ein: 'Alle verstecken sich. Nur ein Platz bleibt frei, und genau dort soll der Weihnachtsmann das Paket finden. Wohin kommt es?', fertig: 'Das Paket kommt auf den Sessel!', spruch: 'Pst! Ich höre ihn schon.', miene: 'froh',
      vor: [
        { b: 'klopfen', t: 'Am nächsten Vormittag klopft Asta an dein Fenster. Sie hat noch ein Paket dabei, und daran hängt deine Karte!' },
        { b: 'klopfen', w: 'fest_asta', t: 'Die kam auch zu spät. Aber du hast an ihn gedacht statt an dich. Darum habe ich dich geholt. Ich dachte mir, du findest heraus, was hinter den fünf Paketen steckt.' },
        { b: 'kaminstube', karte: 1, t: 'Gleich kommt der Weihnachtsmann von seiner langen Fahrt zurück.' }
      ],
      nach: [
        { b: 'heimkehr', w: 'fest_santa', t: 'Keiner da? Nanu, was liegt denn da auf meinem Sessel?' },
        { b: 'entdeckt', w: 'fest_santa', m: 'ertappt0', t: 'Für mich? Das muss ein Irrtum sein. Ich stehe doch gar nicht auf der Liste.' },
        { b: 'entdeckt', w: 'fest_dilara', m: 'froh', t: 'Jetzt schon!' },
        { b: 'geschenk', wenn: 'socken', t: 'Dicke Socken! „Nie wieder kalte Füße!“, ruft der Weihnachtsmann.' },
        { b: 'geschenk', wenn: 'buch', t: 'Ein Buch! Der Weihnachtsmann setzt sich in seinen Sessel und liest euch allen vor.' },
        { b: 'geschenk', wenn: 'frei', t: 'Ein freier Tag! „Was macht man denn da?“, fragt der Weihnachtsmann. „Nichts“, sagst du. „Das ist ja das Schöne.“' },
        { b: 'becher', w: 'fest_asta', t: 'Und wie geht es Gloria, Jón, Karim, Lucy und Teretia? Seht mal, heute früh kam schon Post von ihnen!' },
        { b: 'ende_teretia', ort: 'Teretia', t: 'In ihrem Glas stecken lauter Zettel mit Fragen. Auf dem ersten steht: Wie geht es dir?' },
        { b: 'ende_lucy', ort: 'Lucy', t: 'Sie hat einen Schnorchel bekommen. Heute passt jemand anders auf, und Lucy geht endlich selbst baden.' },
        { b: 'ende_karim', ort: 'Karim', t: 'Er isst einen Kuchen, den er nicht selbst gebacken hat.' },
        { b: 'ende_jon', ort: 'Jón', t: 'Er hat wieder einen warmen Umhang.' },
        { b: 'ende_gloria', ort: 'Gloria', t: 'In ihrem Paket lag ein Gutschein für eine Schlittenfahrt. Nach der letzten Bahn hat Bosse sie nach Hause gebracht.' },
        { b: 'fueranderekiste', t: 'Und die Kiste neben dem Teekessel? ZU SPÄT ist durchgestrichen. Jetzt steht dort: FÜR ANDERE.' },
        { ende: 1 }
      ]
    }
  },
  ende: ['Frohe Weihnachten', 'Du hast alle zehn Fälle gelöst!', 'In diesen fünf Räumen lagen die Pakete. Lies die ersten Buchstaben:'],
  raeume: { fest2: 'Dienstraum', fest3: 'Aufsichtsraum', fest5: 'Nusskammer', fest6: 'Klubraum', fest7: 'Empfang' }
};
if (typeof module != 'undefined') module.exports = FEST;
