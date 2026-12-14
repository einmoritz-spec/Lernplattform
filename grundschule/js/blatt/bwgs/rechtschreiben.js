/* Duden Basiswissen Deutsch – Arbeitsblätter, Bereich „Rechtschreiben“ (siehe bwgs/kern.js) */
(() => {
"use strict";
const blatt = AB.bwgsBlatt, B = "Rechtschreiben", BD = "bilder/deutsch/bwgs/";

/* ---------- Großschreibung ---------- */
blatt({ nr: 23, titel: "Großschreibung", klasse: "1/2", bereich: B, gruppe: "Großschreibung", thema: "grossschreibung", aufgaben: [
  { name: "Namenwörter unterstreichen", typ: "markieren", d: { anw: "Unterstreiche alle Namenwörter und Eigennamen.", art: "unter",
    text: "DAS [BAUMHAUS]\n[LISA] UND [TIMO] BAUEN SICH EIN TOLLES [BAUMHAUS]. [TIMO] HOLT DIE [BRETTER] UND [LISA] DEN [HAMMER] UND DIE [NÄGEL]. DA KOMMT [PAPA] UND HILFT. ENDLICH IST DAS [BAUMHAUS] FERTIG. [JAN] KOMMT MIT EINER LANGEN [STRICKLEITER]. [PAPA] HÄNGT SIE AN EINEN STARKEN [AST]. DA BRINGT [OPA] [SAFT] UND LECKEREN [KUCHEN]. JETZT KÖNNEN [LISA], [TIMO] UND [JAN] GEMÜTLICH IM NEUEN [BAUMHAUS] SITZEN UND ESSEN." } },
  { name: "Richtig abschreiben", typ: "aufgabe", d: { anw: "Schreibe nun den Text richtig ab. Achte auf die Groß- und Kleinschreibung.", z: 7,
    loesung: "Das Baumhaus – Lisa und Timo bauen sich ein tolles Baumhaus. Timo holt die Bretter und Lisa den Hammer und die Nägel. Da kommt Papa und hilft. Endlich ist das Baumhaus fertig. Jan kommt mit einer langen Strickleiter. Papa hängt sie an einen starken Ast. Da bringt Opa Saft und leckeren Kuchen. Jetzt können Lisa, Timo und Jan gemütlich im neuen Baumhaus sitzen und essen." } },
] });

blatt({ nr: 24, titel: "Groß- und Kleinschreibung", klasse: "4", bereich: B, gruppe: "Großschreibung", thema: "grossschreibung", aufgaben: [
  { name: "Veras Text verbessern", typ: "markieren", d: { anw: "Vera schreibt eine E-Mail an ihre Tante. Verbessere Veras Text: Unterstreiche alle Satzanfänge blau und alle anderen Wörter, die großgeschrieben werden müssen, rot. Vorsicht, manchmal steht auch am Satzanfang ein Nomen!", art: "unter",
    text: "[b:liebe] [r:tante] [r:helga],\n[b:paul] hat mir erlaubt, seinen [r:computer] zu benutzen, um dir zu schreiben, aber ich weiß nicht, wie man die [r:großbuchstaben] tippt. [b:ich] hoffe, es geht dir gut. [b:gestern] waren wir mit der [r:klasse] im [r:zoo] in [r:heidelberg]. [b:wir] haben dort eine [r:zoorallye] gemacht. [b:der] [r:beste] hat als [r:preis] ein [r:eis] bekommen. [b:ich] kam aber nur auf [r:platz] 8. [b:als] [r:trostpreis] und zur [r:erinnerung] hat [r:frau] [r:schulze] dann von jedem ein [r:foto] mit seinem [r:lieblingstier] gemacht. [b:ich] habe mich für die [r:affen] entschieden. [b:der] kleinste [r:affe] ist gerade mal sechs [r:wochen] alt. [b:ich] zeige dir das [r:foto], wenn du mal wieder zu [r:besuch] kommst.\n[b:alles] [r:gute] und viele liebe [r:grüße]\ndeine [r:vera]" } },
  { name: "Nomen und Eigennamen", typ: "aufgabe", d: { anw: "Schreibe die Nomen mit Artikel und die Eigennamen auf.", z: 6,
    loesung: "Nomen: die Tante, der Computer, die Großbuchstaben, die Klasse, der Zoo, die Zoorallye, der Beste, der Preis, das Eis, der Platz, der Trostpreis, die Erinnerung, die Frau, das Foto, das Lieblingstier, die Affen, der Affe, die Wochen, der Besuch, das Gute, die Grüße. Eigennamen: Helga, Paul, Heidelberg, Schulze, Vera" } },
  { name: "Tipp: Anrede im Brief", typ: "kasten", d: { titel: "Tipp", text: "Die Anredepronomen du, dir, dein können in Briefen klein- oder großgeschrieben werden.", stil: "tipp", align: "links" } },
] });

/* ---------- Lange und kurze Vokale ---------- */
blatt({ nr: 25, titel: "Zwei gleiche Selbstlaute", klasse: "1/2", bereich: B, gruppe: "Lange und kurze Vokale", thema: "doppelkonsonant-dehnung", aufgaben: [
  { name: "ee, oo oder aa?", typ: "lueckentext", d: { anw: "Setze ee, oo oder aa ein. Fahre die doppelten Selbstlaute farbig nach.", speicher: true, einmal: true, laenge: "passend",
    text: "die B[ee]re · das B[ee]t · das M[ee]r · l[ee]r · der T[ee] · der T[ee]r\nd[oo]f · das B[oo]t · das M[oo]r · das M[oo]s · der Z[oo]\ndie W[aa]ge · der S[aa]l · die S[aa]t · das H[aa]r · das P[aa]r" } },
  { name: "Wörter sortieren", typ: "gruppen", d: { anw: "Schreibe die Wörter mit ee, oo und aa auf. Schreibe die Namenwörter mit Begleiter.", vorlage: "eigen", modus: "karten", n: 16,
    eigenSpalten: "ee, oo, aa", eigenItems: "die Beere = 1\ndas Beet = 1\ndas Meer = 1\nleer = 1\nder Tee = 1\nder Teer = 1\ndoof = 2\ndas Boot = 2\ndas Moor = 2\ndas Moos = 2\nder Zoo = 2\ndie Waage = 3\nder Saal = 3\ndie Saat = 3\ndas Haar = 3\ndas Paar = 3" } },
] });

blatt({ nr: 26, titel: "Wörter mit ie", klasse: "3", bereich: B, gruppe: "Lange und kurze Vokale", thema: "doppelkonsonant-dehnung", aufgaben: [
  { name: "Wortgrenzen suchen", typ: "woerterschlange", d: { anw: "Suche die Wortgrenzen. Schreibe die Wörter auf und markiere ie farbig. Achte auf die Groß- und Kleinschreibung.", modus: "schreiben", schrift: "gross", form: "schlange", zeilen: 5,
    text: "fliegen Wiese Biene Zwiebel viele siegen wieder biegen Stiefel Ziege Ziel schwierig lieb vier nie riechen niesen ziehen schief Brief tief" } },
] });

blatt({ nr: 27, titel: "Doppelter Mitlaut", klasse: "1/2", bereich: B, gruppe: "Lange und kurze Vokale", thema: "doppelkonsonant-dehnung", aufgaben: [
  { name: "Verlängern in Silben", typ: "wortbausteine", d: { anw: "Verlängere die Wörter und schreibe sie in Silbensprache auf. Sprich deutlich!", modus: "umbilden", sp: 2,
    paare: "das Schiff = die Schif-fe\nder Kamm = die Käm-me\nder Stall = die Stäl-le\nstill = stil-ler\nschnell = schnel-ler\nnass = nas-ser\nder Stoff = die Stof-fe\nstumm = stum-mer\nder Fall = die Fäl-le\nder Kuss = die Küs-se\ndumm = düm-mer\ndas Fass = die Fäs-ser" } },
] });

blatt({ nr: 28, titel: "Lange und kurze Selbstlaute", klasse: "1/2", bereich: B, gruppe: "Lange und kurze Vokale", thema: "doppelkonsonant-dehnung", aufgaben: [
  { name: "In die Koffer ordnen", typ: "gruppen", d: { anw: "Sprich die Wörter in Silbensprache. Ordne sie ein. Setze unter den langen Selbstlaut einen Strich und unter den kurzen Selbstlaut einen Punkt.", vorlage: "eigen", modus: "karten", n: 14,
    eigenSpalten: "langer Selbstlaut, kurzer Selbstlaut", eigenItems: "der Vogel = 1\ndie Rose = 1\ndie Hose = 1\ndie Wiese = 1\ndie Fahne = 1\ndie Schere = 1\nder Hase = 1\ndie Puppe = 2\ndie Kante = 2\ndie Wippe = 2\nder Koffer = 2\ndie Lampe = 2\nder Roller = 2\ndie Kerze = 2" } },
] });

blatt({ nr: 29, titel: "Langer und kurzer Vokal", klasse: "4", bereich: B, gruppe: "Lange und kurze Vokale", thema: "doppelkonsonant-dehnung", aufgaben: [
  { name: "Lang oder kurz?", typ: "gruppen", d: { anw: "Hörst du einen langen oder einen kurzen Vokal? Kreuze an.", vorlage: "eigen", modus: "tabelle", n: 16,
    eigenSpalten: "langer Vokal, kurzer Vokal", eigenItems: "wohnen = 1\nhören = 1\nihre = 1\nMoos = 1\nBus = 2\nhetzen = 2\nRahmen = 1\nPferd = 2\nkeine = 1\nKuhle = 1\nhat = 2\nlieblich = 1\nbieten = 1\ndick = 2\nbeten = 1\nBeet = 1\npaar = 1\nmit = 2\nkitzeln = 2\nBett = 2\nReh = 1\nstoßen = 1\nmüssen = 2" } },
  { name: "Doppelkonsonanten unterstreichen", typ: "markieren", d: { anw: "Unterstreiche alle Wörter mit Doppelkonsonant.", art: "unter",
    text: "**Ein starker Schuss**\nDie Kinder spielen in der [Kirchgasse] [Fußball]. Die Kirchentür ist das Tor. Simons [Mannschaft] führt mit 2 : 0. Endlich [kommen] die Gegner an den [Ball]. Laura [passt] zu Marvin. [Schnell] spielt Marvin Sabine zu. Sabine [rennt] Richtung Tor und schießt. Doch, oje, [statt] der Kirchentür [trifft] der [Ball] das Fenster. Es gibt einen lauten [Knall]. [Hoffentlich] ist nichts [Schlimmes] [passiert], denkt Sabine. Kleinlaut klingeln die Kinder bei [Pfarrer] [Sommer]. Er schaut gleich nach. „Es ist [alles] in Ordnung, die Scheibe hat nicht den kleinsten [Riss]“, sagt er. „Aber ab sofort kickt ihr [besser] auf dem Sportplatz.“" } },
] });

/* ---------- Besondere Buchstaben ---------- */
blatt({ nr: 30, titel: "tz und ck", klasse: "3", bereich: B, gruppe: "Besondere Buchstaben", thema: "doppelkonsonant-dehnung", aufgaben: [
  { name: "Reimwörter", typ: "kasten", d: { titel: "", stil: "strich", align: "mitte", text: "der Fleck · hacken · backen · der Dreck · keck · packen · hetzen · drücken · petzen · sitzen · die Fratze · der Rücken · flitzen · bücken · die Katze · die Flocke · die Glocke · die Tatze · blitzen · die Locke · setzen" } },
  { name: "Immer drei reimen sich", typ: "aufgabe", d: { anw: "So viele Wörter mit ck und tz! Immer drei reimen sich. Schreibe sie nebeneinander. Unterstreiche tz und ck und kreise den kurzen Vokal grün ein.", z: 4,
    loesung: "hetzen – petzen – setzen; hacken – backen – packen; der Fleck – der Dreck – keck; drücken – bücken – der Rücken; flitzen – sitzen – blitzen; die Katze – die Tatze – die Fratze; die Flocke – die Glocke – die Locke" } },
  { name: "z oder tz, k oder ck?", typ: "lueckentext", d: { anw: "Entscheide: Setze z oder tz, k oder ck ein. Nach l, n, r steht nie tz und nie ck.", speicher: true, einmal: true, laenge: "passend",
    text: "die Brü[ck]e · das Kü[k]en · der La[ck] · das Her[z] · das Hol[z] · der Ro[ck] · der Tan[z] · der We[ck]er · der En[k]el · der Bli[tz] · der Ru[ck]sa[ck] · der Spa[tz]" } },
  { name: "Verdrehte Wörter", typ: "geheimschrift", d: { anw: "Und wie heißen diese Wörter? Schreibe sie richtig auf.", art: "rueckwaerts", text: "zurück · Spritze · Klotz · Glatze · verrückt · meckern" } },
] });

blatt({ nr: 31, titel: "s-Laute", klasse: "4", bereich: B, gruppe: "Besondere Buchstaben", thema: "s-laute", aufgaben: [
  { name: "s, ss oder ß?", typ: "lueckentext", d: { anw: "Setze den passenden s-Laut ein: s, ss oder ß.", speicher: true, einmal: true, laenge: "passend",
    text: "Ein hei[ß]er Sommertag:\nVor der Ka[ss]e des Freibads wartet eine lange Menschenschlange. Die Kinder haben viel Spa[ß] im Wa[ss]er. Im Stadtpark mü[ss]en die Gärtner die Ro[s]enbeete gie[ß]en. Auch die Geranien la[ss]en ihre Köpfe hängen. Der Ra[s]en i[s]t fa[s]t vertrocknet. Jens und Laura kühlen ihre Fü[ß]e im Parksee. Clara kauft sich am Kio[s]k zwei Kugeln Walnu[ss]ei[s]. Auf einer Parkbank genie[ß]t eine junge Frau die Sonnenstrahlen. Ein kleiner Junge spritzt am Brunnen seine Schwe[s]ter na[ss]." } },
  { name: "Reimwörter", typ: "reime", d: { anw: "Bilde Reimwörter. Die Anfangsbuchstaben helfen dir dabei.", modus: "ergaenzen", eigenAn: true,
    eigenRM: "Kasse - Tasse\ngenießen - gießen\nnass - Fass\nFüße - Grüße\nRose - Hose\nlassen - fassen\nMasse - Gasse\nDose - Lose" } },
] });

blatt({ nr: 32, titel: "Wörter mit Sp/sp", klasse: "3", bereich: B, gruppe: "Besondere Buchstaben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Rückwärts lesen", typ: "geheimschrift", d: { anw: "Kannst du diese Wörter und Sätze lesen? Schreibe sie auf. Mit einem Spiegel kannst du alle Wörter lesen.", art: "rueckwaerts",
    text: "Spaghetti · Spatz · Speisekarte · Absperrung · Spiegel · Spinat · Spinne\nIch esse gern Spinat mit Spiegeleiern.\nAuf der Speisekarte stehen Spaghetti mit Tomatensoße.\nDer Spiegel am Auto ist zersprungen.\nLena hat versprochen, auf der Flöte vorzuspielen." } },
  { name: "Sp/sp unterstreichen", typ: "markieren", d: { anw: "Unterstreiche Sp/sp in den Sätzen.", art: "unter",
    text: "Ich esse gern [Sp]inat mit [Sp]iegeleiern.\nAuf der [Sp]eisekarte stehen [Sp]aghetti mit Tomatensoße.\nDer [Sp]iegel am Auto ist zer[sp]rungen.\nLena hat ver[sp]rochen, auf der Flöte vorzu[sp]ielen." } },
] });

blatt({ nr: 33, titel: "Wörter mit St/st", klasse: "3", bereich: B, gruppe: "Besondere Buchstaben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Gitterrätsel", typ: "suchsel", d: { anw: "In diesem Gitterrätsel haben sich 15 Wörter mit St oder st versteckt. Markiere sie.", quelle: "eigen", groesse: 13, ri: ["→", "↓"], kreuzen: true, lm: "anzahl", schrift: "klein",
    woerter: "Stall, Staub, Stunde, Verstand, Stadt, Stange, Stock, Stein, Strand, anstellen, anstoßen, verstecken, stehen, stolz, still" } },
  { name: "Nach Wortarten sortieren", typ: "gruppen", d: { anw: "Sortiere die Wörter aus dem Gitter nach Wortarten.", vorlage: "eigen", modus: "karten", n: 15,
    eigenSpalten: "Nomen, Verben, Adjektive", eigenItems: "Stall = 1\nStaub = 1\nStunde = 1\nVerstand = 1\nStadt = 1\nStange = 1\nStock = 1\nStein = 1\nStrand = 1\nanstellen = 2\nanstoßen = 2\nverstecken = 2\nstehen = 2\nstolz = 3\nstill = 3" } },
] });

blatt({ nr: 34, titel: "Wörter mit Pf/pf", klasse: "3", bereich: B, gruppe: "Besondere Buchstaben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Purzelwörter", typ: "buchstabensalat", d: { anw: "Kannst du diese Purzelwörter lesen? Schreibe sie richtig auf.", woerter: "Pflaster, Pfütze, Zapfen, impfen, Topf, Pfeil, Pferd, Pfanne", klein: false, sp: 2 } },
] });

blatt({ nr: 35, titel: "V/v und F/f", klasse: "4", bereich: B, gruppe: "Besondere Buchstaben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Silbenrätsel", typ: "silbenraetsel", d: { anw: "Löse das Silbenrätsel.", hinweise: true,
    text: "Bruder, Tante, Cousine … sind = Ver|wand|te\nnicht im Gedächtnis behalten = ver|ges|sen\nPapa = Va|ter\nein gefiedertes Tier = Vo|gel\ndas Gegenteil von leer = voll\nBlümchen = Veil|chen\nGefängnis in einer Burg = Ver|lies\nZiffer = vier\nSichtschutz vor dem Fenster = Vor|hang\nnicht erlaubt = ver|bo|ten\nbehutsam = vor|sich|tig\nCousin = Vet|ter" } },
  { name: "V/v oder F/f?", typ: "lueckentext", d: { anw: "Entscheide dich: V/v oder F/f?", speicher: false, laenge: "passend",
    text: "[v]ielleicht · [V]ersuch · [F]orelle · [V]orfahrt · [f]olgen · [V]orteil · [f]ertig · [v]erlieren · [F]erne" } },
] });

blatt({ nr: 40, titel: "Der ks-Laut", klasse: "3", bereich: B, gruppe: "Besondere Buchstaben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Nomen zu den Bildern", typ: "bildwort", d: { anw: "Schreibe die Nomen mit dem Artikel richtig auf.", satz: "bwgs-ks", modus: "beschriften", fest: true, artikel: true, speicher: false, spalten: "4", n: 8, gr: 15, lin: "4",
    items: ["hexe", "boxer", "keks", "dachs", "nixe", "klecks", "fuchs", "taxi"] } },
  { name: "Wörterschlange", typ: "woerterschlange", d: { anw: "In der Wörterschlange sind viele Wörter mit einem x-Laut versteckt. Trenne sie durch Striche.", modus: "trennen", schrift: "gross", form: "schlange",
    text: "Text links tricksen wechseln Wachs flugs pieksen explodieren Büchse unterwegs Knacks schlaksig Taxi glucksen Lachs verflixt" } },
  { name: "Wörter ordnen", typ: "gruppen", d: { anw: "Welchen x-Laut hörst du? Kreuze an.", vorlage: "eigen", modus: "tabelle", n: 16,
    eigenSpalten: "-x-, -ks-, -chs-, -cks-, -gs-", eigenItems: "der Text = 1\nexplodieren = 1\ndas Taxi = 1\nverflixt = 1\nlinks = 2\npieksen = 2\nschlaksig = 2\nwechseln = 3\ndas Wachs = 3\ndie Büchse = 3\nder Lachs = 3\ntricksen = 4\nder Knacks = 4\nglucksen = 4\nflugs = 5\nunterwegs = 5" } },
] });

blatt({ nr: 41, titel: "Wörter mit Qu/qu", klasse: "3", bereich: B, gruppe: "Besondere Buchstaben", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Kästchenwörter", typ: "umrisse", d: { anw: "Wo passt welches Wort? Trage die Wörter in die Kästchenschrift ein. Fahre Qu/qu farbig nach.", speicher: true, mischen: true,
    text: "quietschen, Quark, Qualle, verqualmt, quasseln, quälen, Kaulquappe, Quadrat, überqueren, Quatsch, bequem" } },
] });

/* ---------- Verlängern und ableiten ---------- */
blatt({ nr: 36, titel: "Anlaute", klasse: "1/2", bereich: B, gruppe: "Verlängern und ableiten", thema: "anlaute", aufgaben: [
  { name: "Wörter mit Begleiter", typ: "bildwort", d: { anw: "Sprich die Wörter deutlich und schreibe sie mit Begleiter auf. Markiere B/b, D/d, G/g rot und P/p, T/t, K/k blau.", satz: "bwgs-anlaute", modus: "beschriften", fest: true, artikel: true, speicher: false, spalten: "4", n: 14, gr: 18,
    items: ["kiste", "tasche", "dose", "ball", "tafel", "puppe", "paket", "glas", "gurke", "kuchen", "brille", "buch", "delfin", "papier"] } },
  { name: "Tipp: Wattebausch", typ: "kasten", d: { titel: "Tipp", stil: "tipp", align: "links", text: "Halte auf der flachen Hand einen Wattebausch vor deinen Mund. Sprich die Wörter deutlich. Wenn sich der Wattebausch bewegt, beginnt das Wort mit P/p, T/t oder K/k. Bleibt der Wattebausch ruhig liegen, beginnt es mit B/b, D/d oder G/g." } },
] });

blatt({ nr: 37, titel: "b/p, d/t, g/k", klasse: "4", bereich: B, gruppe: "Verlängern und ableiten", thema: "rechtschreibstrategien", aufgaben: [
  { name: "b oder p, g oder k, d oder t?", typ: "lueckentext", d: { anw: "Setze ein: b oder p, g oder k, d oder t. Mache die Verlängerungsprobe.", speicher: true, einmal: true, laenge: "passend",
    text: "Paul schreibt in seinem Aufsatz:\nAm Mitta[g] wachte ich an einem unbekannten Or[t] auf. Ich la[g] auf einer Wiese, nicht weit von einem Pfa[d], der direkt auf einen dunklen Wal[d] zuführte. Muti[g] machte ich mich auf den We[g]. Nach kurzer Zei[t] begegnete ich einem Mädchen, das einen Kor[b] in der Han[d] tru[g]. Ich fra[g]te es: „Wo bin ich hier?“ Das Mädchen antwortete: „Du bist im Märchenlan[d], ich bin Rotkäppchen.“ Mir blie[b] der Mun[d] offen stehen. Doch tatsächlich, dort hinten entdeckte ich einen Zwer[g], rechts von mir sammelte Sterntaler das Gol[d] ein und zu meiner Linken ritt ein Köni[g] auf seinem Pfer[d] heran. Nun, das konnte ja noch spannen[d] werden." } },
  { name: "Verlängerte Form", typ: "wortbausteine", d: { anw: "Schreibe die Wörter von Aufgabe 1 mit einer verlängerten Form auf.", modus: "umbilden", sp: 2,
    paare: "der Mittag = die Mittage\nder Ort = die Orte\nlag = liegen\nder Pfad = die Pfade\nder Wald = die Wälder\nmutig = mutige\nder Weg = die Wege\ndie Zeit = die Zeiten\nder Korb = die Körbe\ndie Hand = die Hände\ntrug = tragen\nfragte = fragen\ndas Märchenland = die Märchenländer\nblieb = bleiben\nder Mund = die Münder\nder Zwerg = die Zwerge\ndas Gold = golden\nder König = die Könige\ndas Pferd = die Pferde\nspannend = spannende" } },
] });

blatt({ nr: 38, titel: "ä oder e?", klasse: "1/2", bereich: B, gruppe: "Verlängern und ableiten", thema: "rechtschreibstrategien", aufgaben: [
  { name: "ä oder e?", typ: "lueckentext", d: { anw: "ä oder e? Trage die fehlenden Buchstaben ein.", speicher: true, einmal: true, laenge: "passend",
    text: "Im H[e]rbst f[ä]rben sich die Bl[ä]tter bunt. Die N[ä]chte w[e]rden l[ä]nger und es wird abends schn[e]ll kühl. Der Wind w[e]ht und es r[e]gnet oft. Vielleicht f[ä]llt bald der [e]rste Schnee. Die Kinder z[ä]hlen die Tage bis Weihnachten." } },
  { name: "Domino", typ: "domino", d: { anw: "Schneide die Dominosteine aus und lege sie richtig aneinander. Überlege, ob es ein verwandtes Wort mit a gibt: färben – die Farbe.", paare: "eigen", form: "start", gemischt: true, gr: 20,
    text: "die Kälte = kalt\ndie Wäsche = waschen\ndie Gärten = der Garten\ndie Nächte = die Nacht\ndie Nägel = der Nagel\ndie Gläser = das Glas\ndie Blätter = das Blatt\ndas Kästchen = der Kasten" } },
] });

blatt({ nr: 39, titel: "äu oder eu?", klasse: "1/2", bereich: B, gruppe: "Verlängern und ableiten", thema: "rechtschreibstrategien", aufgaben: [
  { name: "äu oder eu?", typ: "bildwort", d: { anw: "äu oder eu? Schreibe das Wort auf.", satz: "bwgs-aeu", modus: "beschriften", fest: true, artikel: true, speicher: false, spalten: "4", n: 7, gr: 18,
    items: ["eule", "braeutigam", "maeuse", "straeusse", "kreuz", "feuer", "raeuber"] } },
  { name: "Verwandte Wörter", typ: "wortbausteine", d: { anw: "Suche die verwandten Wörter mit au oder äu.", modus: "umbilden", sp: 2,
    paare: "das Haus = die Häuser\ndie Äuglein = das Auge\nverkaufen = die Verkäufer\ndie Bäuche = der Bauch\nder Strauß = die Sträuße\ndie Mäuse = die Maus\nsauber = säubern\nder Traum = träumen" } },
] });

blatt({ nr: 42, titel: "Wortfamilien", klasse: "3", bereich: B, gruppe: "Verlängern und ableiten", thema: "wortfamilien", aufgaben: [
  { name: "Wortfamilien einkreisen", typ: "markieren", d: { anw: "Hier sind drei Wortfamilien durcheinandergeraten. Kreise die Wörter der Wortfamilien in verschiedenen Farben ein.", art: "kreis", liste: true,
    text: "[r:auslachen], [b:das Gemälde], [g:räuberisch], [r:lachen], [r:lächerlich], [g:der Raubritter], [b:anmalen], [r:lachend], [g:rauben], [b:malen], [r:die Lachmuskeln], [g:ausrauben], [b:der Malkasten], [b:das Malbuch], [r:das Gelächter], [r:lächeln], [b:abmalen], [b:bemalt], [b:der Maler], [b:ausmalen], [g:berauben], [g:der Raubvogel], [g:die Räuberhöhle], [r:die Lachmöwe], [g:der Räuber]" } },
  { name: "Wortfamilien aufschreiben", typ: "gruppen", d: { anw: "Schreibe die Wortfamilien auf. Fahre den Wortstamm farbig nach.", vorlage: "eigen", modus: "karten", n: 16,
    eigenSpalten: "lachen, malen, rauben", eigenItems: "auslachen = 1\nlächeln = 1\nlächerlich = 1\nlachend = 1\ndas Gelächter = 1\ndie Lachmuskeln = 1\ndie Lachmöwe = 1\ndas Malbuch = 2\nanmalen = 2\nausmalen = 2\nabmalen = 2\ndas Gemälde = 2\nbemalt = 2\nder Maler = 2\nder Malkasten = 2\nräuberisch = 3\nberauben = 3\nder Räuber = 3\nausrauben = 3\nder Raubritter = 3\nder Raubvogel = 3\ndie Räuberhöhle = 3" } },
] });

/* ---------- Üben und nachschlagen ---------- */
blatt({ nr: 46, titel: "Würfeldiktat", klasse: "3", bereich: B, gruppe: "Üben und nachschlagen", thema: "rechtschreibstrategien", aufgaben: [
  { name: "So geht's", typ: "kasten", d: { titel: "So geht das Würfeldiktat", stil: "info", align: "links", text: "1. Lies das ganze Diktat.\n2. Markiere dir Besonderheiten, auf die du achten musst.\n3. Würfle und lies den entsprechenden Satz.\n4. Merke ihn dir gut und schreibe ihn auswendig auf.\n5. Kontrolliere anschließend." } },
  { name: "Würfeldiktat „Im Zoo“", typ: "dosendiktat", d: { anw: "Du kannst die Sätze nach hinten knicken oder abdecken.", wuerfel: true,
    text: "Im Zoo\nBei den Affen geht es lustig zu.\nSie schaukeln an den Ästen.\nDas Baby hängt am Bauch der Mutter.\nDie Besucher werfen Nüsse.\nEin Äffchen fängt sie auf." } },
  { name: "Schreiblinien", typ: "linien", d: { z: 5, modus: "leer" } },
] });

blatt({ nr: 48, titel: "Nachschlagen im Wörterbuch", klasse: "4", bereich: B, gruppe: "Üben und nachschlagen", thema: "woerterbuch", aufgaben: [
  { name: "Pflanzennamen ordnen", typ: "abc", d: { anw: "In welcher Reihenfolge findest du diese Pflanzennamen im Wörterbuch? Ordne nach dem Abc.", woerter: "Himbeere, Holunder, Hopfen, Hyazinthe, Hagebutte, Herbstzeitlose" } },
  { name: "Reihenfolge a", typ: "abc", d: { anw: "Bringe in die richtige Reihenfolge.", woerter: "Stern, stark, stottern, Stein, stolz" } },
  { name: "Reihenfolge b", typ: "abc", d: { anw: "Bringe in die richtige Reihenfolge.", woerter: "Schweiz, schwer, Schaden, Schal, schweigen" } },
  { name: "Unter welchem Wort?", typ: "wortbausteine", d: { anw: "Unter welchem Wort schlägst du nach?", modus: "umbilden", sp: 3, paare: "er bat = bitten\nLäuse = Laus\nam größten = groß" } },
  { name: "Zwei Wörter nachschlagen", typ: "wortbausteine", d: { anw: "Hier musst du bei zwei Wörtern nachschlagen.", modus: "umbilden", sp: 2, paare: "Eiskugel = Eis + Kugel\nVanillepudding = Vanille + Pudding" } },
] });

blatt({ nr: 49, titel: "Einen Diktattext überarbeiten", klasse: "4", bereich: B, gruppe: "Üben und nachschlagen", thema: "rechtschreibstrategien", aufgaben: [
  { name: "Fehler verbessern", typ: "fehlertext", d: { anw: "Das geteilte Zimmer: Verbessere die fehlerhaften Wörter.", anzahl: true,
    text: "Emma und Tina teilen sich ein Zimmer. {oft|Oft} ärgert sich Emma über die {unordnung|Unordnung} ihrer Schwester. Tinas Bücher und Spielsachen sind über das ganze Zimmer {ferstreut|verstreut}, ihr buntes {Sommerkleit|Sommerkleid} liegt unter dem Bett und im Regal stehen die {Schmutzigen|schmutzigen} Schuhe. Nie {reumt|räumt} Tina auf. Da hat Emma eine {Ide|Idee}. Sie nimmt ihr Springseil und legt es mitten ins Zimmer. Diese Grenze darf nicht {überschriten|überschritten} werden. Da klingelt Emmas Freundin an der Tür. Wie soll Emma jetzt aus dem Zimmer kommen?" } },
  { name: "Rechtschreibtipps", typ: "zuordnen", d: { anw: "Verbinde das verbesserte Wort mit dem passenden Rechtschreibtipp.",
    text: "Oft = Wörter am Satzanfang schreibe ich groß.\nUnordnung = Wörter mit -ung sind Nomen. Ich schreibe sie groß.\nverstreut = Den Wortbaustein ver- muss ich mir merken.\nSommerkleid = Ich verlängere das Wort, um den Endlaut zu hören.\nschmutzigen = Wörter mit -ig sind Adjektive. Ich schreibe sie klein.\nräumt = Ich suche ein verwandtes Wort.\nIdee = Wörter mit doppeltem Vokal muss ich mir merken.\nüberschritten = Auf einen kurzen Vokal folgen zwei Mitlaute." } },
] });

/* ---------- Bilder für „Bild und Wort“ ---------- */
const it = s => s.split(";").map(e => { const [f, w, a] = e.split(","); return { f, w, a }; });
const Q = "Zeichnungen: Duden – Basiswissen Grundschule Deutsch";
AB.bildsatz?.("bwgs-anlaute", { name: "Anlaute b/p, d/t, g/k", kat: "Deutsch: Wortbilder", ordner: BD, endung: ".webp", quelle: Q,
  items: it("kiste,Kiste,die;tasche,Tasche,die;dose,Dose,die;ball,Ball,der;tafel,Tafel,die;puppe,Puppe,die;paket,Paket,das;glas,Glas,das;gurke,Gurke,die;kuchen,Kuchen,der;brille,Brille,die;buch,Buch,das;delfin,Delfin,der;papier,Papier,das") });
AB.bildsatz?.("bwgs-aeu", { name: "Wörter mit äu und eu", kat: "Deutsch: Wortbilder", ordner: BD, endung: ".webp", quelle: Q,
  items: it("eule,Eule,die;braeutigam,Bräutigam,der;maeuse,Mäuse,die;straeusse,Sträuße,die;kreuz,Kreuz,das;feuer,Feuer,das;raeuber,Räuber,der") });
AB.bildsatz?.("bwgs-ks", { name: "Wörter mit x-Laut", kat: "Deutsch: Wortbilder", ordner: BD, endung: ".webp", quelle: Q,
  items: it("hexe,Hexe,die;boxer,Boxer,der;keks,Keks,der;dachs,Dachs,der;nixe,Nixe,die;klecks,Klecks,der;fuchs,Fuchs,der;taxi,Taxi,das") });
})();
