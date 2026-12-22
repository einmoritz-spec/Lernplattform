/* Duden Basiswissen Deutsch – Tests „Überprüfe dein Wissen“ (siehe AB.bwgsTest in bwgs/kern.js)
   t = Aufgabennummer im Original, damit der ganze Test unter Bewerten in der richtigen Reihenfolge steht. */
(() => {
"use strict";
const T = (t, name, typ, d) => ({ t, name, typ, d });

AB.bwgsTest({ id: "T1", titel: "Überprüfe dein Wissen 1", klasse: "1/2", teile: [
  { bereich: "Lesen", thema: "lesestrategien", aufgaben: [
    T(1, "Haustiere", "lesetext", { anw: "Lies die Sätze und beantworte die Fragen.", text: "eigen", titel: "Haustiere", niveaus: ["1", "2", "3"], nummern: false, zeigeNiveau: false, zeilen: 2,
      eigenText: "Viele Menschen halten in ihrer Wohnung ein Tier. Katzen und Hunde gehören zu den beliebtesten Haustieren. Sie sind aber nicht überall erlaubt. Hamster und Meerschweinchen darf man fast in jeder Wohnung halten. Auch Fische gehören zu den ruhigen Haustieren. Aber streicheln kann man sie leider nicht.",
      eigenFragen: "★ Welche Tiere gehören zu den beliebtesten Haustieren? = Katzen und Hunde gehören zu den beliebtesten Haustieren.\n★ Welche Tiere darf man in fast jeder Wohnung halten? = Hamster, Meerschweinchen und Fische darf man in fast jeder Wohnung halten." }),
  ] },
  { bereich: "Rechtschreiben", thema: "rechtschreibstrategien", aufgaben: [
    T(2, "Falsch geschriebene Wörter", "lueckentext", { anw: "In den folgenden Sätzen sind Wörter falsch geschrieben. Sie sind durchgestrichen. Schreibe sie richtig dahinter.", speicher: false, laenge: "gleich",
      text: "Viele Menschen halten in {~irer~} [ihrer] Wohnung ein Tier.\n{~Kazen~} [Katzen] und Hunde zählen zu den beliebtesten Haustieren.\nSie sind aber nicht {~überal~} [überall] erlaubt.\nHamster und Meerschweinchen {~daf~} [darf] man fast in jeder Wohnung halten.\nAuch {~fische~} [Fische] gehören zu den ruhigen Haustieren.\nAber streicheln kann man {~si~} [sie] leider nicht." }),
    T(5, "Tiere im Haus", "silbenraetsel", { anw: "Auch diese Tiere sind manchmal im Haus. Setze die Silben richtig zusammen und schreibe die Tiernamen mit Begleiter auf. Schreibe die Tiere auch in der Einzahl auf.", farbig: false, zeilen: 2,
      text: "Läu|se\nMot|ten\nFlie|gen\nSpin|nen\nMü|cken" }),
    T(5.5, "Einzahl", "aufgabe", { anw: "", z: 2, loesung: "die Motte, die Laus, die Fliege, die Spinne, die Mücke" }),
    T(6, "Wörterschlange", "woerterschlange", { anw: "Trenne die Wörter ab. Schreibe den Satz richtig auf. Schreibe den Satzanfang und die Namenwörter groß.", modus: "schreiben", schrift: "gross", form: "zeile", text: "Der Hamster braucht täglich Futter und einen sauberen Käfig." }),
    T(9, "Nach dem Abc", "abc", { anw: "Ordne die Tiernamen nach dem Abc. Schreibe sie in der richtigen Reihenfolge untereinander.", woerter: "die Henne, die Ziege, das Schaf, das Kaninchen, das Pferd, die Maus" }),
  ] },
  { bereich: "Sprache untersuchen", thema: "nomen", aufgaben: [
    T(3, "Zusammengesetzte Namenwörter", "zuordnen", { anw: "Verbinde zwei passende Namenwörter (Nomen). Schreibe sinnvolle zusammengesetzte Namenwörter auf.", text: "das Gold = der Fisch\ndas Meer = das Schweinchen\nder Schild = die Kröte\nder Zwerg = das Kaninchen\ndie Wellen = der Sittich", reihe: [] }),
    T(3.5, "Aufschreiben", "aufgabe", { anw: "", z: 2, loesung: "der Goldfisch, das Meerschweinchen, die Schildkröte, das Zwergkaninchen, der Wellensittich" }),
    T(4, "Passt nicht", "markieren", { anw: "Ein Tier passt nicht dazu. Streiche es durch.", art: "streichen", liste: true, text: "der Vogel, die Katze, das Pferd, das Schwein, [der Löwe], der Hund, der Hamster, das Schaf, der Papagei, der Hase, die Kuh" }),
    T(7, "Tunwörter", "markieren", { anw: "Lies die Sätze und suche alle Tunwörter (Verben). Unterstreiche sie. Schreibe die Grundform der Tunwörter auf.", art: "unter", text: "Im Garten [spielen] die großen Hunde.\nDas Küken [rennt] schnell zu seiner Mutter.\nWarum [klettert] die Katze auf den Baum?\nDer Vogel [fliegt] davon.\nDie Schildkröte [frisst] ein Salatblatt." }),
    T(7.5, "Grundform", "aufgabe", { anw: "", z: 2, loesung: "spielen, rennen, klettern, fliegen, fressen" }),
    T(8, "Gegenteile", "wortbausteine", { anw: "So können Haustiere sein. Schreibe jeweils das Gegenteil der Wiewörter (Adjektive) auf.", modus: "umbilden", sp: 2, paare: "langsam = schnell\nlaut = leise\ngroß = klein\ndick = dünn" }),
    T(10, "Fragesätze", "umschreiben", { anw: "Bilde aus diesen Aussagesätzen Fragesätze. Denke an das richtige Satzschlusszeichen.", nummern: false, zeilen: 1,
      text: "Hunde brauchen viel Auslauf. = Brauchen Hunde viel Auslauf?\nTagsüber schlafen die Hamster. = Schlafen die Hamster tagsüber?\nFische gehören zu den ruhigen Haustieren. = Gehören Fische zu den ruhigen Haustieren?" }),
  ] },
] });

AB.bwgsTest({ id: "T2", titel: "Überprüfe dein Wissen 2", klasse: "4", teile: [
  { bereich: "Lesen", thema: "sachtexte", aufgaben: [
    T(1, "Der Traum vom Fliegen", "lesetext", { anw: "Lies den Text genau. Beantworte folgende Fragen.", text: "eigen", titel: "Der Traum vom Fliegen", niveaus: ["1", "2", "3"], nummern: false, zeigeNiveau: false, zeilen: 2,
      eigenText: "Genau 40 Jahre nachdem der erste Mensch in einer Raumkapsel die Erde umrundete, reiste der erste Weltraumtourist zur Raumstation ISS. Bis wir alle Urlaub auf dem Mars machen können, wird es allerdings noch eine Weile dauern. Zum einen sind solche Flüge ganz schön teuer. Zum anderen würde ein bemannter Flug zum Mars und zurück derzeit noch zwei bis drei Jahre dauern. Außerdem ist eine solche Reise ziemlich unbequem: Wegen der Schwerelosigkeit schnallen sich die Astronauten zum Schlafen im Raumschiff fest. Und man muss aufpassen, dass einem das Essen nicht davonschwebt!\n\nMit Robotern bestückte Raketen können übrigens wesentlich schneller reisen. Deshalb hat die NASA bei ihrem Programm zur Erforschung des Mars auch erst einmal nur unbemannte Flüge zum Roten Planeten vorgesehen.\n\n*Sabine Rahn, aus: Duden Sachgeschichten* · ISS: Internationale Raumstation · NASA: Nationale Luft- und Raumfahrtbehörde der USA",
      eigenFragen: "★ Wohin reiste der erste Weltraumtourist? = Der erste Weltraumtourist reiste zur Raumstation ISS.\n★ Warum wird es noch eine Weile dauern, bis wir auf dem Mars Urlaub machen können? Nenne drei Gründe. = Die Flüge sind teuer. Ein bemannter Flug dauert zwei bis drei Jahre. Die Reise ist unbequem.\n★ Warum schnallen sich Astronauten zum Schlafen an? = Wegen der Schwerelosigkeit schnallen sich die Astronauten zum Schlafen an.\n★ Wie wird der Planet Mars im Text auch genannt? = Der Planet Mars wird auch Roter Planet genannt.\n★ Warum hat die NASA bei ihrem Programm zur Erforschung des Mars erst einmal unbemannte Flüge vorgesehen? = Weil mit Robotern bestückte Raketen wesentlich schneller reisen können." }),
    T(7, "Redewendungen", "auswahl", { anw: "Was bedeuten diese Redewendungen? Lies und kreuze die richtige Bedeutung an.", nebeneinander: false,
      text: "„in die Luft gehen“\n+ wütend und aufbrausend sein\n- mit dem Heißluftballon fliegen\n- einen Spaziergang machen\n„sich in Luft auflösen“\n- chemische Experimente machen\n- schüchtern in der Ecke stehen\n+ plötzlich verschwinden\n„jemanden wie Luft behandeln“\n- vorsichtig mit jemandem umgehen\n+ jemanden nicht beachten, ignorieren\n- Sauerstoffflaschen anschließen\n„Luftschlösser bauen“\n- auf Pfähle bauen\n- Weltraumstationen entwickeln\n+ träumen, Wunschvorstellungen haben" }),
  ] },
  { bereich: "Sprache untersuchen", thema: "nomen", aufgaben: [
    T(3, "Wortarten bestimmen", "wortbausteine", { anw: "Lies den Satz von oben nach unten. Schreibe die jeweilige Wortart daneben.", modus: "umbilden", sp: 1,
      paare: "Die = Artikel\nRaumstation = Nomen\nschwebt = Verb\nim = Verhältniswort (Präposition)\ndunklen = Adjektiv\nWeltraum. = Nomen" }),
    T(4, "Wort, das nicht passt", "lueckentext", { anw: "Suche in jeder Zeile das Wort, das nicht passt, weil es zu einer anderen Wortart gehört. Streiche es durch. Sind die restlichen Wörter Nomen (N), Pronomen (P), Adjektive (A) oder Verben (V)? Trage den jeweiligen Buchstaben ein.", speicher: false, laenge: "gleich",
      text: "RAUMKAPSEL · SATELLIT · {-STARTEN-} · LANDUNG · PILOT → [N]\nSCHNELL · UNBEQUEM · {-UMLAUFBAHN-} · TEUER · ROT → [A]\nMEIN · ER · WIR · SIE · IHR · {-NIE-} → [P]\nSTARTEN · FUNKEN · FLIEGEN · {-FAHNEN-} · ABHEBEN → [V]" }),
    T(5, "Satzglieder", "lueckentext", { anw: "Benenne die hervorgehobenen Satzglieder. Wie kannst du sie erfragen?", speicher: false, laenge: "passend",
      text: "Die Raumkapsel **umrundet** die Erde in 90 Minuten.\nSatzglied: [Prädikat]   Frage: [Was tut die Raumkapsel?]\n\n**Die Raumkapsel** umrundet die Erde in 90 Minuten.\nSatzglied: [Subjekt]   Frage: [Wer umrundet die Erde?]\n\nDie Raumkapsel umrundet **die Erde** in 90 Minuten.\nSatzglied: [Akkusativobjekt]   Frage: [Wen umrundet die Raumkapsel?]\n\nDie Raumkapsel umrundet die Erde **in 90 Minuten**.\nSatzglied: [Zeitangabe]   Frage: [Wie lange braucht die Raumkapsel?]" }),
  ] },
  { bereich: "Rechtschreiben", thema: "rechtschreibstrategien", aufgaben: [
    T(6, "Fehler finden", "umschreiben", { anw: "In jeder Zeile sind zwei Rechtschreibfehler. Streiche das Wort durch und schreibe es richtig in die Zeile darunter. Begründe, warum es so geschrieben wird.", nummern: false, zeilen: 2,
      text: "Die Erde ist von einer Lufthüle umgeben, die man Atmosphäre nent. = Lufthülle: Hül-le, kurzer betonter Vokal und nur ein l zu hören, also ll. nennt: kurzer Vokal, doppelter Konsonant: nen-nen\nDort entsteht das Wetter. gleichzeitig schüzt uns diese Hülle vor den = Gleichzeitig: Der Satzanfang wird großgeschrieben. schützt: kurzer Vokal, doppelter Konsonant: schüt-zen\nschedlichen UV-Strahlen der Sonne. Im Laufe eines Jares umkreist = schädlichen: verwandte Wörter mit a: schaden, der Schaden. Jahres: langes a, Dehnungs-h, verwandt: jährlich\ndie Erde auf einer Festen Bahn die Sonne. So endstehen die vier = festen: Adjektive werden kleingeschrieben. entstehen: Wortbaustein ent-\nJahreszeiten. und weil die Erde sich auch noch um ire eigene Achse = Und: Der Satzanfang wird großgeschrieben. ihre: Merkwort mit Dehnungs-h\ndreht, wechseln Tak und nacht ab. = Tag: der Tag – die Ta-ge, Verlängerungsprobe. Nacht: Nomen werden großgeschrieben." }),
  ] },
] });
})();
