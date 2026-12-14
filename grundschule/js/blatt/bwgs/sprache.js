/* Duden Basiswissen Deutsch – Arbeitsblätter, Bereich „Sprache untersuchen“ (siehe bwgs/kern.js) */
(() => {
"use strict";
const blatt = AB.bwgsBlatt, B = "Sprache untersuchen", BD = "bilder/deutsch/bwgs/";
const bild = (f, r, breite = 60, align = "mitte") => ({ name: "Bild", typ: "bild", d: { src: BD + f + ".webp", ratio: r, breite, align } });

/* ---------- Nomen ---------- */
blatt({ nr: 6, titel: "Einzahl und Mehrzahl", klasse: "1/2", bereich: B, gruppe: "Nomen", thema: "nomen", aufgaben: [
  bild("meer", .4, 90),
  { name: "Mehrzahl aufschreiben", typ: "nomen", d: { anw: "Diese Pflanzen, Tiere und Dinge gibt es im Meer nicht nur einmal. Schreibe sie in der Mehrzahl auf.", modus: "mehrzahl", eigenAn: true,
    eigenMZ: "der Fisch, die Fische\ndie Muschel, die Muscheln\nder Seestern, die Seesterne\ndie Qualle, die Quallen\nder Stein, die Steine\ndie Schatzkiste, die Schatzkisten\ndas Seepferdchen, die Seepferdchen\nder Seehund, die Seehunde\nder Gummistiefel, die Gummistiefel\nder Schwamm, die Schwämme\ndie Flasche, die Flaschen\nder Delfin, die Delfine" } },
] });

blatt({ nr: 7, titel: "Zusammengesetzte Nomen", klasse: "3", bereich: B, gruppe: "Nomen", thema: "nomen", aufgaben: [
  { name: "Nomen zu den Bildern", typ: "bildwort", d: { anw: "Suche die Nomen. Schreibe sie mit dem Artikel auf.", satz: "bwgs-zusammen", modus: "beschriften", fest: true, artikel: true, speicher: false, spalten: "4", n: 14, gr: 16,
    items: ["haus", "schluessel", "feder", "ball", "apfel", "baum", "wolle", "schal", "wurst", "salat", "blume", "vase", "vogel", "nest"] } },
  { name: "Nomen zusammensetzen", typ: "nomen", d: { anw: "Setze die Nomen nebeneinander zusammen. Schreibe sie mit dem Artikel auf.", modus: "zusammen", eigenAn: true,
    eigenZN: "Haus + Schlüssel = der\nFeder + Ball = der\nApfel + Baum = der\nWolle + Schal = der\nWurst + Salat = der\nBlume + Vase = die\nVogel + Nest = das" } },
] });

blatt({ nr: 8, titel: "Die vier Fälle des Nomens", klasse: "4", bereich: B, gruppe: "Nomen", thema: "nomen", aufgaben: [
  { name: "Richtige Form einsetzen", typ: "lueckentext", d: { anw: "Setze die richtige Form der Nomen und der Artikel ein.", speicher: false, laenge: "gleich",
    text: "**So war es früher auf dem Bauernhof**\nDer Bauer und die Bäuerin standen früh am Morgen auf. Sie wurden durch den Schrei (der Hahn) [des Hahns] geweckt. Die Bäuerin molk (die Kühe) [die Kühe], während der Bauer (die Schweine) [den Schweinen] Futter gab. Auch (das Pferd) [das Pferd] wartete ungeduldig auf sein Heu. Die Bäuerin sammelte (die Eier) [die Eier] (die Hühner) [der Hühner] ein. Mittags verkaufte sie (die Eier) [die Eier] und (der Käse) [den Käse] aus der Milch (die Kühe) [der Kühe] auf dem Markt." } },
  { name: "Fall bestimmen", typ: "auswahl", d: { anw: "Wie fragst du nach dem eingesetzten Nomen? Bestimme den Fall. Kreuze an.", nebeneinander: true,
    text: ["Durch wessen Schrei wurden sie geweckt?|2", "Wen molk die Bäuerin?|4", "Wem gab der Bauer Futter?|3", "Wer wartete ungeduldig auf sein Heu?|1", "Was sammelte die Bäuerin ein?|4", "Wessen Eier sammelte sie ein?|2", "Was verkaufte die Bäuerin?|4", "Aus wessen Milch ist der Käse?|2"]
      .map(z => { const [f, r] = z.split("|"); return f + "\n" + [1, 2, 3, 4].map(k => (k === +r ? "+ " : "- ") + k + ". Fall").join("\n"); }).join("\n") } },
] });

blatt({ nr: 9, titel: "Pronomen", klasse: "4", bereich: B, gruppe: "Pronomen", thema: "pronomen", aufgaben: [
  { name: "Pronomen einsetzen", typ: "lueckentext", d: { anw: "Setze das fehlende Pronomen (Fürwort) ein.", speicher: true, laenge: "gleich",
    text: "„Es hat geklingelt. Packt bitte [eure] Hefte ein, [wir] gehen in die Pause“, sagt Frau Becker. [Sie] nimmt [ihren] Schlüssel und geht zur Tür. Laura und Till sitzen noch plaudernd an [ihrem] Tisch. „Na [ihr] beiden, [ihr] habt [mich] wohl nicht gehört“, lacht die Lehrerin. „Doch, doch“, entgegnet Till, „[ich] wollte Laura nur noch das Foto von [meinem] Meerschweinchen zeigen. Möchten [Sie] [es] auch mal sehen?“" } },
  { name: "Pronomen unterstreichen", typ: "markieren", d: { anw: "Unterstreiche in der Geschichte alle 12 Pronomen.", art: "unter",
    text: "**Große Pause**\nDie Kinder der 4a spielen auf dem Pausenhof Fangen. Nur Peter steht an der Schultür und verzieht [sein] Gesicht. [Er] darf nicht mitspielen. „[Du] hast Klaras Mathebuch versteckt“, sagt Sabine zu [ihm]. „Gib [es] [ihr] wieder, dann kannst [du] mitmachen.“ Peter überlegt. Dann geht [er] zu Klara. „[Du] bekommst [dein] Buch nach der Pause. Ehrenwort! [Ich] möchte gern mit [euch] spielen.“" } },
] });

/* ---------- Verben ---------- */
blatt({ nr: 10, titel: "Personalformen des Verbs", klasse: "3", bereich: B, gruppe: "Verben", thema: "verben", aufgaben: [
  { name: "Personalformen bilden", typ: "konjugieren", d: { anw: "Bilde die Personalformen. Schreibe den Wortstamm grün und die Endungen rot.", modus: "tabelle", eigenAn: true,
    eigenVB: "trinken\nwandern\nträumen\nschwimmen\nteilen\nlachen" } },
] });

blatt({ nr: 11, titel: "1. und 2. Vergangenheit", klasse: "3", bereich: B, gruppe: "Verben", thema: "verben", aufgaben: [
  { name: "Zeitformen ergänzen", typ: "zeitformen", d: { anw: "Ergänze die fehlenden Formen: Gegenwart, erste Vergangenheit und zweite Vergangenheit. Achte auf die Personalform.", modus: "tabelle",
    formen: ["praesens", "praeteritum", "perfekt"], personen: ["1s", "2s", "3s", "1p", "2p", "3p"], folge: "zufall", gemischt: true, n: 12, eigenAn: true,
    eigenVB: "kaufen\nstolpern\nbellen\nhören\nwandern\nwetten\nsiegen\ntoben\ntanzen\ntauchen\nspielen\nputzen" } },
] });

blatt({ nr: 12, titel: "Verben in der Vergangenheit", klasse: "3", bereich: B, gruppe: "Verben", thema: "verben", aufgaben: [
  { name: "1. Vergangenheit einsetzen", typ: "lueckentext", d: { anw: "Paul schreibt über seinen Besuch im Möbelhaus. Setze die Verben in der ersten Vergangenheit ein.", speicher: false, laenge: "gleich",
    text: "Letzte Woche (unternehmen) [unternahmen] wir eine Fahrt ins Möbelparadies. Wir (gehen) [gingen] gleich zur Wohnzimmerabteilung, denn meine Eltern (wollen) [wollten] ein neues Sofa kaufen. Es (geben) [gab] dort eine riesige Auswahl, aber Mama (gefallen) [gefiel] ein knallrotes Sofa am besten. Auch ich (finden) [fand] das rote Sofa prima. Papa (sein) [war] damit gar nicht einverstanden, aber schließlich (können) [konnten] wir ihn überzeugen und schon am nächsten Abend (stehen) [stand] das neue Sofa in unserem Wohnzimmer." } },
  { name: "Drei Formen", typ: "zeitformen", d: { anw: "Immer drei Formen gehören zusammen: Grundform, erste Vergangenheit, zweite Vergangenheit. Ergänze die Tabelle.", modus: "tabelle",
    formen: ["praeteritum", "perfekt"], personen: ["3s"], gemischt: true, n: 8, eigenAn: true, eigenVB: "gehen\nsehen\nlaufen\nliegen\nbringen\nsingen\nstoßen\nraten" } },
] });

blatt({ nr: 13, titel: "Zeitformen der Verben", klasse: "4", bereich: B, gruppe: "Verben", thema: "verben", aufgaben: [
  { name: "Formen von werden", typ: "kasten", d: { titel: "werden", text: "ich werde · du wirst · er, sie, es wird\nwir werden · ihr werdet · sie werden", stil: "merk", align: "links" } },
  { name: "Futur bilden", typ: "lueckentext", d: { anw: "Setze die richtige Form von werden ein und bilde das Futur.", speicher: false, laenge: "gleich",
    text: "Die Klasse 4b fährt bald in das Schullandheim. Frau Müller erklärt: „Am nächsten Dienstag [werden] wir uns um 9.00 Uhr treffen. Einige Eltern [werden] uns mit den Autos zum Schullandheim fahren. Mittags [werde] ich mit euch zur Tropfsteinhöhle wandern. Nach dem Abendessen [wird] ein bunter Abend stattfinden. Sicherlich [werdet] ihr hierzu einige gute Ideen beisteuern. Du, Uwe, [wirst] uns doch bestimmt ein paar Zaubertricks vorführen, oder?“" } },
  { name: "Formen von sein und haben", typ: "kasten", d: { titel: "sein und haben", text: "ich bin · du bist · er, sie, es ist · wir sind · ihr seid · sie sind\nich habe · du hast · er, sie, es hat · wir haben · ihr habt · sie haben", stil: "merk", align: "links" } },
  { name: "2. Vergangenheit bilden", typ: "lueckentext", d: { anw: "Setze die richtige Form von sein und haben ein. Bilde die zweite Vergangenheit.", speicher: false, laenge: "gleich",
    text: "Nach der Fahrt erzählt Uwe seiner Oma: „Im Schullandheim [haben] wir eine Menge erlebt. Wir [sind] in der Tropfsteinhöhle gewesen. Dort [hat] uns Frau Müller vieles über Stalagmiten und Stalaktiten erklärt. Beim bunten Abend [habe] ich gezaubert. Danach [haben] wir noch eine Nachtwanderung gemacht. Ich [bin] über eine Wurzel gestolpert und Karla [ist] in den Bach gestürzt. Aber sie [hat] dabei gelacht. Die drei Tage [sind] viel zu schnell vergangen.“" } },
] });

/* ---------- Adjektive ---------- */
blatt({ nr: 14, titel: "Wiewörter vergleichen", klasse: "4", bereich: B, gruppe: "Adjektive", thema: "adjektive", aufgaben: [
  { name: "Vergleichsformen bilden", typ: "steigern", d: { anw: "Der Zauberer lernt zaubern. Bei jedem Versuch gelingt es ihm besser. Bilde die Vergleichsformen der Wiewörter (Adjektive).", modus: "tabelle", eigenAn: true,
    eigenST: "klein\nweich\nlang\nschön\nstark\nlaut\nschnell\nhell\ngroß\nheiß\ngut, besser, besten" } },
] });

blatt({ nr: 51, titel: "Treffende Adjektive", klasse: "3", bereich: B, gruppe: "Adjektive", thema: "adjektive", aufgaben: [
  { name: "Nomen und Adjektive verbinden", typ: "zuordnen", d: { anw: "Verbinde die Nomen mit passenden Adjektiven.",
    text: "dunkel = Höhle\nfeucht = Höhle\nunternehmungslustig = Junge\nmutig = Junge\ntreu = Hund\nklug = Hund\nlangweilig = Sonntag\nverregnet = Sonntag\nverschüttet = Ausgang\nverschwunden = Ausgang" } },
  { name: "Abenteuergeschichte", typ: "aufgabe", d: { anw: "Denke dir mit den Wörtern eine spannende Abenteuergeschichte aus. Beginne so: „An einem langweiligen, verregneten Sonntag …“. Lies deine Geschichte vor.", z: 7, loesung: "" } },
] });

/* ---------- Präpositionen und Bindewörter ---------- */
blatt({ nr: 17, titel: "Verhältniswörter", klasse: "1/2", bereich: B, gruppe: "Präpositionen und Bindewörter", thema: "satzglieder", aufgaben: [
  bild("haus-schnitt", 1.1, 50),
  { name: "Verhältniswörter einsetzen", typ: "lueckentext", d: { anw: "Schau dir das Bild genau an. Setze die passenden Verhältniswörter ein.", speicher: true, laenge: "gleich",
    text: "Die Eltern schlafen [unter] dem Dach.\n[Vor] der Badewanne stehen die Hausschuhe.\nStruppi sitzt [hinter] der Mutter.\n[Neben] dem Sandkasten steht der Liegestuhl.\n[Über] dem Bett hängt die Lampe.\nDie Zeitung steckt [im] Briefkasten.\nZwei Vögel sitzen [auf] dem Schornstein.\nDer Sessel steht [zwischen] dem Zeitungsständer und der Stehlampe." } },
] });

blatt({ nr: 21, titel: "Sätze verbinden", klasse: "4", bereich: B, gruppe: "Präpositionen und Bindewörter", thema: "satzarten", aufgaben: [
  { name: "Bindewörter suchen", typ: "suchsel", d: { anw: "Hier haben sich acht Bindewörter versteckt. Schreibe sie auf.", quelle: "eigen", woerter: "aber, wenn, oder, und, denn, weil, obwohl, dass", groesse: 9, ri: ["→", "↓"], kreuzen: true, lm: "anzahl", schrift: "gross" } },
  { name: "Zwei Sätze verbinden", typ: "umschreiben", d: { anw: "Mache aus zwei Sätzen einen. Verwende ein sinnvolles Bindewort aus Aufgabe 1. Es gibt mehrere Möglichkeiten.",
    text: "Sven spielt draußen Fußball. Es regnet in Strömen. = Obwohl es in Strömen regnet, spielt Sven draußen Fußball.\nTina telefoniert. Tina malt ein Bild. = Tina telefoniert und malt ein Bild.\nMöchtest du Domino spielen? Möchtest du lesen? = Möchtest du Domino spielen oder lesen?\nLisa möchte turnen. Lisa hat sich am Fuß verletzt. = Lisa möchte turnen, aber sie hat sich am Fuß verletzt.\nVater backt einen Kuchen. Paul hat morgen Geburtstag. = Vater backt einen Kuchen, denn Paul hat morgen Geburtstag." } },
] });

/* ---------- Sätze ---------- */
blatt({ nr: 18, titel: "Satzarten", klasse: "1/2", bereich: B, gruppe: "Satzarten und Satzzeichen", thema: "satzarten", aufgaben: [
  { name: "Satzzeichen einsetzen", typ: "satzzeichen", d: { anw: "Lies die Sätze so, dass du hörst, ob es ein Aussagesatz, ein Fragesatz oder ein Ausruf ist. Setze Punkt, Fragezeichen oder Ausrufezeichen.", modus: "einsetzen", eigenAn: true,
    eigenSatz: "Kevin: Ich habe Hunger.\nMama: Möchtest du Nudeln?\nKevin: Machst du auch Tomatensoße?\nMama: Ja, und danach gibt es Pudding.\nKevin: Juhu!\nMama: Wasch dir bitte noch die Hände." } },
] });

blatt({ nr: 53, titel: "Ausrufe- und Fragesätze", klasse: "3", bereich: B, gruppe: "Satzarten und Satzzeichen", thema: "satzarten", aufgaben: [
  bild("kaputte-schale", .79, 58),
  { name: "Ausrufesätze", typ: "aufgabe", d: { anw: "Wie fühlen sich die Kinder? Was rufen und denken sie? Schreibe mehrere Ausrufesätze auf.", z: 3, loesung: "Oje! Die Schale ist kaputt! – So ein Mist! – Oh nein! Die Schale ist kaputt!" } },
  { name: "Fragesätze", typ: "aufgabe", d: { anw: "Was könnten sie sich fragen? Schreibe Fragesätze auf.", z: 3, loesung: "Wie konnte das nur passieren? – Wie erklären wir das bloß Mama? – Ob man sie wohl wieder kleben kann?" } },
] });

blatt({ nr: 83, titel: "Satzzeichen", klasse: "4", bereich: B, gruppe: "Satzarten und Satzzeichen", thema: "satzzeichen", aufgaben: [
  { name: "Satzzeichen einsetzen", typ: "satzzeichen", d: { anw: "Im folgenden Text sind alle Satzzeichen verschwunden. Lies ganz genau und setze die Zeichen an der richtigen Stelle ein. Lies dann laut vor.", modus: "einsetzen", eigenAn: true,
    eigenSatz: "So ein Mist!\nMein Fahrrad hat keine Luft im Reifen.\nWie kommt das nur?\nBin ich in einen Nagel gefahren?\nIch muss unbedingt den Reifen untersuchen.\nMorgen brauche ich mein Fahrrad für die Fahrradprüfung.\nDa darf es keine Mängel haben." } },
  { name: "Zeichen der wörtlichen Rede", typ: "rede", d: { anw: "Noch schwieriger ist ein Text, in dem auch die Zeichen für die wörtliche Rede fehlen. Setze alle Zeichen ein.", modus: "zeichen", eigenAn: true,
    eigenRD: "„Soll ich dich morgen zum Fußballtraining abholen?“, fragte Tommi seinen Freund Kai.\n„Au ja!“, sagte der.\n„Wie wär es, wenn wir vor dem Training noch ein bisschen Torschüsse üben?“, fragte Tommi." } },
  { name: "Mit Satzzeichen abschreiben", typ: "umschreiben", d: { anw: "Zwei Kinder unterhalten sich über ihre Ferien. Schreibe den Text mit Satzzeichen ab. Achte auf die Satzanfänge.", nummern: false,
    text: "wie wars bei euch in den Ferien wo wart ihr eigentlich wir waren überhaupt nicht weg was hast du denn die ganze Zeit gemacht meistens war ich im Schwimmbad oder wir haben Minigolf gespielt das hätte mir bestimmt auch Spaß gemacht = „Wie wars bei euch in den Ferien? Wo wart ihr eigentlich?“ „Wir waren überhaupt nicht weg.“ „Was hast du denn die ganze Zeit gemacht?“ „Meistens war ich im Schwimmbad oder wir haben Minigolf gespielt.“ „Das hätte mir bestimmt auch Spaß gemacht.“" } },
] });

blatt({ nr: 19, titel: "Satzglieder", klasse: "4", bereich: B, gruppe: "Satzglieder", thema: "satzglieder", aufgaben: [
  { name: "Satzglieder ordnen", typ: "satzbau", d: { anw: "Ordne die Satzglieder zu sinnvollen Aussagesätzen. Schreibe eine Möglichkeit auf. Unterstreiche dann das Subjekt (Satzgegenstand) blau und das Prädikat (Satzkern) rot.",
    saetze: "die Schüler der 3b | besuchen | heute | den Zoo\nfaul | liegt | der Löwe | in seinem Käfig\nder Tierpfleger | spritzt | die Elefanten | mit einem Schlauch ab\ndie Giraffen | mag | Katrin | am liebsten\nSevim | macht | ein Foto | von den Zebras\nüber die frechen Affen | lacht | Klaus" } },
  { name: "Satzglieder trennen", typ: "satzglieder", d: { anw: "Trenne die einzelnen Satzglieder mit Strichen voneinander ab.", modus: "trennen", saetze: "eigen", n: 5,
    text: "Katrin und Klaus {S} | beobachten {P} | die Affen {A}.\nZwei kleine Schimpansen {S} | turnen {P} | an den Kletterseilen {O}.\nGelangweilt | sitzt {P} | ein Orang-Utan {S} | in der Ecke seines Käfigs {O}.\nEine Affenmutter {S} | trägt {P} | ihr Junges {A} | auf dem Rücken {O}.\nDer Tierpfleger {S} | füttert {P} | einen Affen {A} | mit Bananen." } },
] });

blatt({ nr: 20, titel: "Satzergänzungen", klasse: "4", bereich: B, gruppe: "Satzglieder", thema: "satzglieder", aufgaben: [
  { name: "Wer macht was?", typ: "satzbau", d: { anw: "Wer macht was? Ordne die Satzglieder zu sinnvollen Sätzen mit einer Ergänzung im dritten Fall und einer im vierten Fall. Unterstreiche das Subjekt blau, das Prädikat rot, die Ergänzung im dritten Fall grün und die Ergänzung im vierten Fall gelb.",
    saetze: "die Bäckerin | verkauft | dem Kunden | zehn Brötchen\nder Gärtner | zeigt | den Besuchern | eine Blume\nder Lehrer | erklärt | den Schülern | die Hausaufgabe\ndie Ärztin | gibt | der Patientin | eine Spritze" } },
  { name: "Zeit- und Ortsangaben", typ: "markieren", d: { anw: "Unterstreiche in den Sätzen die Zeitangaben blau und die Ortsangaben grün.", art: "unter",
    text: "[b:Gestern] besuchte Martin seine Tante.\nLina legt ihr Heft [g:auf den Tisch].\n[b:In den Sommerferien] reist Familie Müller [g:nach Spanien].\nTom spielt [b:fast jeden Tag] [g:im Stadtpark] Fußball." } },
] });

/* ---------- Wörtliche Rede ---------- */
blatt({ nr: 22, titel: "Wörtliche Rede", klasse: "3", bereich: B, gruppe: "Wörtliche Rede", thema: "satzzeichen", aufgaben: [
  { name: "Verben für Begleitsätze", typ: "kasten", d: { titel: "Diese Verben können dir helfen:", text: "bitten · sagen · jubeln · feststellen · fragen · überlegen · entgegnen · meinen · auffordern · erwidern · antworten · ergänzen", stil: "merk", align: "links" } },
  { name: "Gespräch aufschreiben", typ: "umschreiben", d: { anw: "Sina und Till wollen einen Kuchen backen. Schreibe das Gespräch der beiden Kinder mit den richtigen Rede- und Satzzeichen auf. Ergänze passende Begleitsätze.",
    text: "Zuerst müssen wir die Butter schaumig rühren = Till stellt fest: „Zuerst müssen wir die Butter schaumig rühren.“\nDann kommt der Zucker zu der Butter = Sina ergänzt: „Dann kommt der Zucker zu der Butter.“\nGib bitte vier Eier dazu = Till bittet: „Gib bitte vier Eier dazu.“\nWo ist das Kakaopulver = Sina überlegt: „Wo ist das Kakaopulver?“\nHier ist es Denkst du auch an den Zimt = Till antwortet: „Hier ist es. Denkst du auch an den Zimt?“\nKlar Jetzt fehlt nur noch das Mehl mit dem Backpulver = Sina erwidert: „Klar! Jetzt fehlt nur noch das Mehl mit dem Backpulver.“\nJuhu, wir sind schon fertig = Sie jubeln: „Juhu, wir sind schon fertig!“" } },
] });

blatt({ nr: 54, titel: "Wörtliche Rede in einer Geschichte", klasse: "4", bereich: B, gruppe: "Wörtliche Rede", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Anfang der Geschichte", typ: "kasten", d: { titel: "", stil: "rahmen", align: "links", text: "Im Januar feierte Sven seinen neunten Geburtstag. In diesem Jahr wollte er mit seinen Geburtstagsgästen etwas Besonderes unternehmen. Deshalb lud er seine Freunde zum Eislaufen ein. Die Kinder freuten sich riesig. Julian war schon oft Eislaufen und Eva hatte sogar eigene Schlittschuhe. Nur Carla hatte noch nie auf dem Eis gestanden. Umständlich schnürte sie ihre Schlittschuhe und betrat dann ängstlich die Eisfläche …" } },
  { name: "Redesätze ordnen", typ: "ordnen", d: { anw: "Wie könnte die Geschichte weitergehen? Bringe die Redesätze in eine sinnvolle Reihenfolge.", geschichte: "eigen",
    text: "„Schau mal, ich kann auch rückwärts fahren.“\n„Achtung, hinter dir steht Carla!“\n„Aua, mein Fuß tut so weh!“\n„Kannst du nicht aufpassen?“\n„Das war keine Absicht.“\n„Wenigstens habe ich jetzt keine Angst mehr.“" } },
  { name: "Geschichte weiterschreiben", typ: "aufgabe", d: { anw: "Baue die Redesätze in deine Geschichte ein. Wer spricht hier wohl? Gestalte mit Redebegleitsätzen.", z: 10,
    loesung: "„Schau mal, ich kann auch rückwärts fahren“, prahlte Julian. „Achtung, hinter dir steht Carla!“, rief Sven. „Aua“, jammerte sie, „mein Fuß tut so weh!“ …" } },
] });

/* ---------- Wortfelder ---------- */
blatt({ nr: 52, titel: "Wortfeld Angst", klasse: "4", bereich: B, gruppe: "Wortfelder", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Satzfetzen verbinden", typ: "zuordnen", d: { anw: "Angst spürt man am ganzen Körper. Verbinde die passenden Satzteile.",
    text: "Ich wagte kaum = zu atmen.\nIch bekam = eine Gänsehaut.\nMir klapperten = vor Angst die Zähne.\nMeine Hände = fühlten sich eiskalt an.\nMir blieb fast = das Herz stehen.\nEs schnürte mir fast = die Kehle zu.\nEs lief mir = eiskalt über den Rücken.\nMir stockte = der Atem.\nMein Gesicht wurde = kreideweiß.\nMir zitterten = die Knie.\nMir erstarrte = das Blut in den Adern.\nMein Herz klopfte = mir bis zum Hals.\nKalter Schweiß = stand mir auf der Stirn." } },
  { name: "Spannende Geschichte", typ: "aufgabe", d: { anw: "Hattest du auch schon einmal Angst? Schreibe eine spannende Geschichte. Schreibe auch wörtlich auf, was du empfunden und gedacht hast.", z: 8, loesung: "" } },
] });

blatt({ nr: 73, titel: "Wortfeld „machen“", klasse: "1/2", bereich: B, gruppe: "Wortfelder", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Wortspeicher", typ: "kasten", d: { titel: "", text: "zeichnen · backen · saugen · kochen · öffnen", stil: "merk", align: "mitte" } },
  { name: "machen ersetzen", typ: "umschreiben", d: { anw: "Jeder hat viel zu tun. Ersetze „machen“ durch treffende Wörter.",
    text: "Mama macht einen Pudding. = Mama kocht einen Pudding.\nPapa macht den Teppich sauber. = Papa saugt den Teppich.\nMoni macht das Fenster auf. = Moni öffnet das Fenster.\nDie Architektin macht einen Bauplan. = Die Architektin zeichnet einen Bauplan.\nHerr Lenze macht einen Kuchen. = Herr Lenze backt einen Kuchen." } },
  { name: "Was macht deine Familie?", typ: "aufgabe", d: { anw: "Erzähle, was deine Familie alles macht. Schreibe für „machen“ treffende Wörter.", z: 4, loesung: "" } },
] });

blatt({ nr: 74, titel: "Wortfelder", klasse: "3", bereich: B, gruppe: "Wortfelder", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Fünf Verben passen nicht", typ: "markieren", d: { anw: "Fünf Verben passen nicht zu den Wortfeldern sprechen, gehen und sehen. Kreise sie ein.", art: "kreis", liste: true,
    text: "betrachten, [ordnen], schreien, spurten, besichtigen, wandern, gucken, fixieren, sausen, seufzen, verhaspeln, blicken, [belohnen], wispern, humpeln, stapfen, stottern, mustern, beobachten, erwidern, schleichen, jammern, entgegnen, schlendern, [wissen], trampeln, erspähen, [verlieren], flüstern, fragen, beäugen, stammeln, erzählen, anstarren, [rascheln], taumeln, stolpern, schauen, begaffen, rennen, schlurfen" } },
  { name: "Verben ordnen", typ: "gruppen", d: { anw: "Ordne die Verben den Wortfeldern sprechen, gehen und sehen zu.", vorlage: "eigen", modus: "karten", n: 12,
    eigenSpalten: "sprechen, gehen, sehen",
    eigenItems: "seufzen = 1\nschreien = 1\nverhaspeln = 1\nwispern = 1\nstottern = 1\njammern = 1\nentgegnen = 1\nflüstern = 1\nstammeln = 1\nerzählen = 1\nfragen = 1\nerwidern = 1\nwandern = 2\nspurten = 2\nsausen = 2\nhumpeln = 2\nstapfen = 2\nschleichen = 2\nschlendern = 2\ntrampeln = 2\ntaumeln = 2\nstolpern = 2\nrennen = 2\nschlurfen = 2\nbetrachten = 3\ngucken = 3\nbesichtigen = 3\nbegaffen = 3\nfixieren = 3\nblicken = 3\nbeobachten = 3\nmustern = 3\nerspähen = 3\nbeäugen = 3\nanstarren = 3\nschauen = 3" } },
] });

/* ---------- Bilder für „Bild und Wort“ ---------- */
const it = s => s.split(";").map(e => { const [f, w, a] = e.split(","); return { f, w, a }; });
AB.bildsatz?.("bwgs-zusammen", {
  name: "Dinge für zusammengesetzte Nomen", kat: "Deutsch: Wortbilder", ordner: BD, endung: ".webp", quelle: "Zeichnungen: Duden – Basiswissen Grundschule Deutsch",
  items: it("haus,Haus,das;schluessel,Schlüssel,der;feder,Feder,die;ball,Ball,der;apfel,Apfel,der;baum,Baum,der;wolle,Wolle,die;schal,Schal,der;wurst,Wurst,die;salat,Salat,der;blume,Blume,die;vase,Vase,die;vogel,Vogel,der;nest,Nest,das"),
});
})();
