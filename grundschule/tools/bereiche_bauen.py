"""Erzeugt grundschule/daten/bereiche.json: kurze Erklärungen zu den Bereichen der Fachseiten
(Zahl und Operation, Schreiben, Tiere und Pflanzen …), zusammengefasst aus den Lehrplänen im Portal.
lp = Lehrplan-Abschnitte, auf die sich die Zusammenfassung stützt (werden als „S.“-Links angezeigt)."""
import json, sys

B = {}

# ---------------- Mathematik ----------------
B["mathe/zahl"] = {
  "kurz": "Zahlen verstehen und mit ihnen rechnen: Die Kinder lernen den Aufbau unseres Zahlsystems kennen, orientieren sich bis zur Million und rechnen in allen vier Grundrechenarten verständig und sicher – im Kopf, halbschriftlich und schriftlich – auch in Sachsituationen.",
  "teile": [
    {"t": "Zahlen darstellen und ordnen", "p": "Das dezimale Stellenwertsystem verstehen (Bündeln, Stellenwerte). Zahlen auf verschiedene Weise darstellen – mit Material, in der Stellenwerttafel, in Ziffern – und sich im Zahlenraum orientieren: ordnen, vergleichen, Nachbarzahlen finden. Zahlenraum bis 100 am Ende von Klasse 2, bis 1 000 000 am Ende von Klasse 4."},
    {"t": "Rechenoperationen verstehen", "p": "Die vier Grundrechenarten in Handlungen wiedererkennen (hinzufügen, wegnehmen, vergleichen, vervielfachen, teilen) und zwischen Handlung, Bild und Zahlensatz wechseln. Zusammenhänge zwischen den Operationen nutzen, z. B. Tausch- und Umkehraufgaben."},
    {"t": "Sicher rechnen", "p": "Einspluseins und Einmaleins auswendig können und auf größere Zahlen übertragen. Mündliche und halbschriftliche Rechenstrategien flexibel nutzen, Rechengesetze für vorteilhaftes Rechnen einsetzen. Schriftliche Verfahren verstehen und geläufig ausführen (Addition, Subtraktion, Multiplikation; in Thüringen auch die Division)."},
    {"t": "Rechenwege prüfen", "p": "Verschiedene Rechenwege beschreiben, vergleichen und bewerten, Rechenfehler finden und berichtigen, Ergebnisse durch Überschlag oder Umkehraufgabe kontrollieren."},
    {"t": "Rechnen in Sachsituationen", "p": "Sachaufgaben mit passenden Rechenoperationen lösen und die Lösungsschritte auf die Sache beziehen; sachgerecht runden und überschlagen."},
  ],
  "lp": ["kmk-m-zo1", "kmk-m-zo2", "kmk-m-zo3", "th26-m-1", "th26-m-2", "th26-m-3", "th26-m-4", "th10-m-1", "th10-m-2", "th10-m-3", "th10-m-4", "th10-m-5", "th10-m-6", "th10-m-7",
         "he-m-zahl", "lsa-m12-zahl", "lsa-m12-rechnen", "lsa-m12-kontext", "lsa-m34-zahl", "lsa-m34-rechnen", "lsa-m34-kontext"],
}
B["mathe/raum"] = {
  "kurz": "Geometrie in Raum und Ebene: Die Kinder bauen ihr räumliches Vorstellungsvermögen aus, erkennen und untersuchen Körper und ebene Figuren, zeichnen sie und lernen geometrische Abbildungen wie das Spiegeln kennen – ausgehend von konkreten Handlungen.",
  "teile": [
    {"t": "Räumliches Vorstellungsvermögen", "p": "Sich im Raum orientieren (Wege, Pläne, Ansichten) und Lagebeziehungen beschreiben. Bauplan und Bauwerk oder Körper und Netz einander zuordnen. Mit Figuren in Gedanken operieren: zerlegen, falten, drehen, spiegeln, bauen."},
    {"t": "Körper und ebene Figuren", "p": "Würfel, Quader, Kugel, Zylinder, Kegel, Pyramide sowie Vierecke, Dreiecke und Kreise erkennen und mit Fachbegriffen beschreiben (Ecke, Kante, Fläche). Nach Eigenschaften ordnen, Beziehungen erkennen (z. B. Quadrat und Rechteck), Modelle und Netze herstellen."},
    {"t": "Umfang, Fläche, Rauminhalt", "p": "Ebene Figuren nach Umfang und Flächeninhalt, Körper nach dem Rauminhalt vergleichen und bestimmen – durch Auslegen mit Einheitsquadraten bzw. Bauen mit Einheitswürfeln."},
    {"t": "Zeichnen", "p": "Frei Hand und mit Hilfsmitteln zeichnen – Lineal, Geodreieck, Zirkel, Schablone, Rasterpapier, auch digitale Werkzeuge. Strecken messen, parallele und senkrechte Strecken sowie Kreise zeichnen."},
    {"t": "Spiegeln und Abbilden", "p": "Achsensymmetrie erkennen und mit der Achsenspiegelung verbinden, Symmetrieachsen einzeichnen. Figuren spiegeln, verkleinern und vergrößern; Abbildungen in der Umwelt und in Mustern wie Bandornamenten entdecken."},
  ],
  "lp": ["kmk-m-rf1", "kmk-m-rf2", "kmk-m-rf3", "th26-m-15", "th26-m-16", "th26-m-17", "th26-m-18", "th10-m-13", "th10-m-14", "th10-m-15", "th10-m-16", "th10-m-17", "th10-m-18",
         "he-m-raum", "lsa-m12-raum", "lsa-m12-figuren", "lsa-m12-abb", "lsa-m34-raum", "lsa-m34-figuren", "lsa-m34-abb"],
}
B["mathe/groessen"] = {
  "kurz": "Größen aus dem Alltag – Geld, Längen, Zeit, Masse (Gewicht) und Hohlmaße: Die Kinder bauen Vorstellungen auf, messen mit passenden Einheiten und Messgeräten und rechnen mit Größen in Sachsituationen.",
  "teile": [
    {"t": "Größenvorstellungen", "p": "Größen vergleichen und ordnen, Standardeinheiten kennen und zueinander in Beziehung setzen. Stützpunktvorstellungen aufbauen, z. B. Höhe der Tür oder Dauer einer Schulstunde. Einfache Brüche bei Größen verstehen: ½ m, Dreiviertelstunde, ¼ l."},
    {"t": "Messen", "p": "Das Grundprinzip des Messens verstehen – erst mit selbst gewählten, dann mit Standardeinheiten. Längen, Zeitspannen, Massen und Hohlmaße mit geeigneten Messgeräten messen und in verschiedenen Schreibweisen angeben (2,5 km | 2500 m | 2 km 500 m)."},
    {"t": "Geld und Zeit", "p": "Mit Geld bezahlen und wechseln, Preise vergleichen. Zeitpunkt und Zeitspanne unterscheiden, mit Uhr und Kalender umgehen, Uhrzeiten in Sprech- und Schreibweise angeben."},
    {"t": "Größen in Sachsituationen", "p": "Größen sinnvoll schätzen, mit Näherungswerten rechnen, Ergebnisse auf Plausibilität prüfen und Sachaufgaben mit Größen lösen."},
  ],
  "begriffe": ["€, ct", "m, dm, cm, mm, km", "h, min, s", "Tag, Monat, Jahr", "kg, g, t", "l, ml"],
  "lp": ["kmk-m-gm1", "kmk-m-gm2", "kmk-m-gm3", "th26-m-10", "th26-m-11", "th26-m-12", "th26-m-13", "th10-m-9", "th10-m-10", "th10-m-11",
         "he-m-groessen", "lsa-m12-groessen", "lsa-m12-messen", "lsa-m12-gkontext", "lsa-m34-groessen", "lsa-m34-messen", "lsa-m34-gkontext"],
}
B["mathe/muster"] = {
  "kurz": "Gesetzmäßigkeiten entdecken – nach den Bildungsstandards der „Wesenskern der Mathematik“. Die Kinder erkennen, beschreiben und nutzen Muster in Zahlen und Formen sowie funktionale Zusammenhänge. Die Leitidee (vollständig: „Muster, Strukturen und funktionaler Zusammenhang“) steckt in allen anderen Bereichen mit drin.",
  "teile": [
    {"t": "Muster erkennen und fortsetzen", "p": "Muster in Zahlenfolgen, Aufgabenpäckchen, Zahlenmauern, Rechendreiecken oder Bandornamenten erkennen, beschreiben, fortsetzen, begründen und selbst entwickeln – auch mit Plättchen oder rhythmisch darstellen."},
    {"t": "Strukturen nutzen", "p": "Die Struktur hinter einem Muster benennen („immer eine gerade Zahl“, „stets das Doppelte“). Strukturierte Zahldarstellungen und Anschauungsmittel nutzen (z. B. Hundertertafel). Gleichheit von Termen erkennen: eine Zahl durch verschiedene Terme ausdrücken, Terme vergleichen."},
    {"t": "Funktionale Beziehungen", "p": "Zusammenhänge in Sachsituationen erkennen (z. B. Menge – Preis), in Tabellen darstellen und Sachaufgaben zur Proportionalität lösen („je … desto …“)."},
  ],
  "lp": ["kmk-m-i0", "kmk-m-ms1", "kmk-m-ms2", "th26-m-6", "th26-m-7", "th26-m-8", "he-m-muster", "lsa-m12-muster", "lsa-m12-funk", "lsa-m34-muster", "lsa-m34-funk"],
}
B["mathe/daten"] = {
  "kurz": "Mit Daten und dem Zufall umgehen: Die Kinder erheben Daten, stellen sie dar und lesen sie, lösen einfache kombinatorische Fragen und schätzen Chancen bei Zufallsexperimenten ein.",
  "teile": [
    {"t": "Daten erheben", "p": "Befragungen, Beobachtungen und einfache Experimente planen und durchführen; Daten in Strichlisten und Häufigkeitstabellen erfassen und ordnen."},
    {"t": "Daten darstellen und lesen", "p": "Tabellen, Schaubilder und Diagramme anlegen (auch digital), Informationen daraus entnehmen und Darstellungen kritisch deuten."},
    {"t": "Kombinatorik", "p": "Fragen wie „Wie viele Möglichkeiten gibt es?“ systematisch lösen – durch Probieren, mit Material, Skizze, Tabelle oder Baumdiagramm. In Hessen gehört einfache Kombinatorik zum Inhaltsfeld Zahl und Operation."},
    {"t": "Zufall und Chancen", "p": "Zufallsexperimente durchführen (Würfeln, Münzwurf, Glücksrad) und die Begriffe sicher, möglich, unmöglich nutzen. Chancen einschätzen und vergleichen („ist wahrscheinlicher als“), in Thüringen auch auf einer Wahrscheinlichkeitsskala."},
  ],
  "lp": ["kmk-m-dz1", "kmk-m-dz2", "th26-m-20", "th26-m-21", "th26-m-22", "he-m-daten", "he-m-zahl", "lsa-m12-daten", "lsa-m12-kombi", "lsa-m12-zufall", "lsa-m34-daten", "lsa-m34-kombi", "lsa-m34-zufall"],
}

# ---------------- Deutsch ----------------
B["deutsch/sprechen"] = {
  "kurz": "Mündlich kommunizieren: Die Kinder lernen, verständlich und situationsangemessen zu sprechen, aufmerksam und verstehend zuzuhören und sich an Gesprächen zu beteiligen. Sprechen und Zuhören gehören dabei immer zusammen.",
  "teile": [
    {"t": "Zu anderen sprechen", "p": "Sich verständlich und in der Standardsprache äußern, den Wortschatz erweitern. Je nach Ziel erzählen, berichten, beschreiben, erklären, argumentieren oder appellieren; dabei auf Lautstärke, Betonung, Tempo, Pausen und Körpersprache achten."},
    {"t": "Verstehend zuhören", "p": "Die Aufmerksamkeit gezielt auf andere richten, Informationen wiedergeben, Verstehen oder Nicht-Verstehen zeigen und nachfragen. Zuhörstrategien vor, während und nach dem Zuhören nutzen. Dazu gehört auch die phonologische Bewusstheit (Laute, Silben, Reime hören)."},
    {"t": "Mit anderen sprechen", "p": "Sich mit passenden Beiträgen an Gesprächen beteiligen, gemeinsam entwickelte Gesprächsregeln einhalten, auf andere eingehen. Gesprächsformen wie Diskussion, Interview, Rechtschreibgespräch oder literarisches Gespräch üben."},
    {"t": "Vor anderen sprechen", "p": "Kurze vorbereitete Beiträge halten – mit Stichwortzettel, Plakat oder Präsentation –, Gedichte vortragen und szenisch sprechen und spielen (Standbild, Szene, Hörspiel); Feedback geben und annehmen."},
  ],
  "lp": ["kmk-d-sz1", "kmk-d-sz2", "kmk-d-sz3", "kmk-d-sz4", "th26-d-1", "th26-d-2", "th26-d-3", "th26-d-4", "th26-d-5", "th26-d-6", "th26-d-7", "th10-d-1", "th10-d-2", "th10-d-3", "th10-d-4",
         "he-d-gespraeche", "he-d-zuhoeren", "he-d-redebeitraege", "lsa-d12-zuhoeren", "lsa-d12-sprechen-zu", "lsa-d12-sprechen-mit", "lsa-d12-sprechen-vor", "lsa-d34-zuhoeren", "lsa-d34-sprechen-zu", "lsa-d34-sprechen-mit", "lsa-d34-sprechen-vor"],
}
B["deutsch/schreiben"] = {
  "kurz": "Vom ersten Buchstaben zum eigenen Text: Die Kinder erwerben die Schrift, entwickeln eine flüssige, gut lesbare Handschrift und lernen, Texte für bestimmte Leser und Zwecke zu planen, zu schreiben und zu überarbeiten – auch digital.",
  "teile": [
    {"t": "Schrift erwerben", "p": "Schrift als Zeichensystem verstehen, Laute und Buchstaben verbinden (z. B. mit der Anlauttabelle), Buchstaben im richtigen Bewegungsablauf schreiben."},
    {"t": "Handschrift", "p": "Von einer unverbundenen oder teilverbundenen Erstschrift zu einer flüssigen, gut lesbaren individuellen Handschrift – mit guter Sitz- und Stifthaltung. Texte übersichtlich gestalten (Rand, Absätze, Schriftgröße)."},
    {"t": "Texte planen", "p": "Ideen sammeln und ordnen (Cluster, Mindmap), Schreibabsicht, Leser und Textsorte klären, Wörter und Wortfelder sammeln."},
    {"t": "Texte formulieren", "p": "Verständlich und zusammenhängend schreiben – zum Ausdrücken (Erlebnis- und Fantasieerzählung, Gedicht), zum Darstellen (Beschreibung, Anleitung, Rezept, Lexikoneintrag) und zum Appellieren (Brief, Buchtipp, Meinung begründen). Kooperative, produktive und kreative Schreibformen nutzen."},
    {"t": "Texte überarbeiten", "p": "Texte als Entwurf begreifen und nach Kriterien überarbeiten – Aufbau, Inhalt, Wortwahl, Rechtschreibung –, auch gemeinsam in Schreibkonferenz oder mit der Textlupe."},
    {"t": "Digital schreiben", "p": "Digitale Schreibwerkzeuge zum Planen, Gestalten und Überarbeiten nutzen; beim Veröffentlichen (z. B. Klassenblog) Datenschutz und Urheberrecht beachten."},
  ],
  "lp": ["kmk-d-sc1", "kmk-d-sc3", "kmk-d-sc4", "kmk-d-sc5", "kmk-d-sc6", "th26-d-8", "th26-d-9", "th26-d-10", "th26-d-12", "th10-d-7", "th10-d-8",
         "he-d-schreiben-texte", "he-d-schreiben-lernen", "he-d-schreibformen", "he-d-schreibstrategien", "lsa-d12-schrift", "lsa-d12-texte", "lsa-d34-schrift", "lsa-d34-texte"],
}
B["deutsch/rechtschreibung"] = {
  "kurz": "Richtig schreiben: Die Kinder schreiben häufige Wörter sicher, kennen Rechtschreibstrategien und Hilfsmittel, beachten die Zeichensetzung und entwickeln einen Blick für eigene Fehler. Rechtschreibung wird über die Schuljahre spiralförmig aufgebaut.",
  "teile": [
    {"t": "Rechtschreibstrategien", "p": "Mitsprechwörter, Nachdenkwörter und Merkwörter unterscheiden. Wörter in Silben und Bausteine gliedern, verlängern, ableiten und mit verwandten Wörtern vergleichen (Hund – Hunde, Wahl – Wal); Merkwörter einprägen."},
    {"t": "Regeln anwenden", "p": "Groß- und Kleinschreibung (Satzanfang, Eigennamen, Nomen), Wortgrenzen, Getrennt- und Zusammenschreibung sowie Wörter mit Besonderheiten. Den geübten Grundwortschatz richtig schreiben."},
    {"t": "Zeichensetzung", "p": "Punkt, Fragezeichen, Ausrufezeichen, Komma bei Aufzählungen und Anführungszeichen (wörtliche Rede) kennen und nutzen."},
    {"t": "Kontrollieren und berichtigen", "p": "Richtig abschreiben, Texte überprüfen und korrigieren, Wörterbuch und digitale Rechtschreibhilfe nutzen, eigene Fehlerschwerpunkte erkennen und in Rechtschreibgesprächen über Schreibungen nachdenken."},
  ],
  "lp": ["kmk-d-sc2", "kmk-d-su2", "kmk-d-a3", "th26-d-11", "th10-d-7", "th10-d-8", "he-d-schreibnormen", "lsa-d12-rs", "lsa-d34-rs"],
}
B["deutsch/lesen"] = {
  "kurz": "Lesen lernen und Texte verstehen: Aus dem Erlesen einzelner Wörter wird flüssiges, genaues Lesen. Darauf baut das Verstehen auf – mit Lesestrategien vor, während und nach dem Lesen. Lesefreude und Austausch über Gelesenes gehören dazu.",
  "teile": [
    {"t": "Lesetechnik", "p": "Laute und Buchstaben zuordnen, Laute zu Silben und Wörtern zusammenziehen, Silben und Wortbausteine zum Lesen nutzen, häufige Wörter auf einen Blick erkennen (Sichtwortschatz)."},
    {"t": "Flüssig lesen", "p": "Leise und laut, genau und in angemessenem Tempo lesen, über das Zeilenende hinweg; vorbereitet sinngestaltend vorlesen (Pausen, Satzzeichen, wörtliche Rede)."},
    {"t": "Leseverstehen", "p": "Informationen finden und mit Textstellen belegen, Text und Bild aufeinander beziehen, Schlussfolgerungen ziehen und ein Gesamtverständnis aufbauen – auch bei digitalen Texten mit Links."},
    {"t": "Lesestrategien", "p": "Vor dem Lesen: Überschrift lesen, Erwartungen und Fragen formulieren. Während des Lesens: Wichtiges markieren, Abschnitte gliedern, unbekannte Wörter klären. Nach dem Lesen: Inhalt wiedergeben, bildlich darstellen, Wirkung beurteilen."},
  ],
  "lp": ["kmk-d-le1", "kmk-d-le2", "kmk-d-le3", "kmk-d-le4", "th26-d-13", "th26-d-14", "th26-d-15", "th10-d-5", "th10-d-6",
         "he-d-lese-erwartung", "he-d-rezipieren", "he-d-lesestrategien", "lsa-d12-lesen-basal", "lsa-d12-lesen-verstehen", "lsa-d34-lesen-basal", "lsa-d34-lesen-verstehen"],
}
B["deutsch/literatur"] = {
  "kurz": "Kinderliteratur erleben und verstehen: Die Kinder begegnen Bilderbüchern, Kinderbüchern, Märchen, Fabeln, Gedichten, Comics und szenischen Texten. Sie erschließen sie handelnd und im Gespräch, setzen sich mit Figuren auseinander und tragen Texte vor. Freude an Büchern und Texten ist eine Kernaufgabe.",
  "teile": [
    {"t": "Textwissen", "p": "Erzählende, lyrische und szenische Texte unterscheiden; typische Gattungen erkennen (Märchen, Fabel, Gedicht, Comic) und Leseerwartungen daran knüpfen; über gelesene Bücher berichten (Figuren, Handlung, Autorin, Autor)."},
    {"t": "Texte erschließen", "p": "Handlungslogik nachvollziehen, sich Raum, Zeit, Figuren und Atmosphäre vorstellen und darstellen – zeichnen, Standbild, szenisches Spiel. Text-Bild-Bezüge auswerten, Deutungen mit Textstellen belegen, Fachbegriffe nutzen (Figur, Handlung, Reim, Vers, Erzähler)."},
    {"t": "Figuren und Anschlusskommunikation", "p": "Die Perspektive einer Figur einnehmen oder sich abgrenzen (z. B. im fiktiven Brief); eigene Gedanken äußern und sich im literarischen Gespräch austauschen; Texte und Medien vergleichen (z. B. Märchen in Buch und Film)."},
    {"t": "Texte präsentieren", "p": "Literarische Texte vorbereitet vorlesen, kurze Texte auswendig vortragen, ein selbst gewähltes Kinderbuch vorstellen und Texte szenisch gestalten."},
  ],
  "lp": ["kmk-d-tm1", "kmk-d-tm3", "kmk-d-tm5", "th26-d-t0", "th26-d-textwissen", "th26-d-mediennutzen", "th26-d-praesentieren",
         "he-d-rezipieren", "he-d-produktiv", "he-d-textformen", "he-d-lesarten", "lsa-d12-textwissen", "lsa-d12-erschliessen", "lsa-d34-textwissen", "lsa-d34-erschliessen"],
}
B["deutsch/texte"] = {
  "kurz": "Sach- und Gebrauchstexte sowie Medien nutzen: Die Kinder lernen, Informationen aus Texten, Bildern und Schaubildern zu gewinnen, sich im Medienangebot zu orientieren, gezielt zu recherchieren und Medien kritisch zu betrachten.",
  "teile": [
    {"t": "Sach- und Gebrauchstexte", "p": "Informierende (Lexikonartikel), anleitende (Spielanleitung) und regelnde Texte (Klassenregeln) kennen und nutzen; Informationen auch aus Tabellen, Diagrammen und Karten entnehmen."},
    {"t": "Medienangebot", "p": "Bücher und Medien nach Interesse und Aufgabe auswählen, sich in der Bücherei orientieren; Hörspiele, Hörbücher, Podcasts, Wissenssendungen und Erklärvideos nutzen."},
    {"t": "Recherchieren und bewerten", "p": "Informationen im Internet, in Zeitschriften, Büchern oder Fernsehen suchen, Links und Text-Bild-Kombinationen nutzen und Informationen auf ihre Aussagekraft prüfen."},
    {"t": "Digitale Formate", "p": "Über Erfahrungen mit Chats, Videoclips, Computerspielen oder Lernplattformen sprechen, sie kritisch betrachten und digitale Werkzeuge für eigene Produkte wie Präsentationen nutzen."},
  ],
  "lp": ["kmk-d-tm1", "kmk-d-tm2", "kmk-d-tm3", "kmk-d-tm4", "th26-d-t0", "th26-d-medienangebot", "th26-d-mediennutzen", "he-d-textformen", "lsa-d12-medien", "lsa-d34-medien"],
}
B["deutsch/sprache"] = {
  "kurz": "Sprache selbst zum Gegenstand machen: Die Kinder untersuchen Wörter, Sätze und Texte, entdecken grammatische Strukturen und lernen die passenden Fachbegriffe. Der Weg führt vom Experimentieren mit Sprache über das Betrachten zu begründeten Einsichten. Auch sprachliche Vielfalt gehört dazu.",
  "teile": [
    {"t": "Wörter und Wortarten", "p": "Nomen, Artikel, Verb, Adjektiv und Pronomen in ihrer Funktion im Satz untersuchen; Wortbausteine, Wortfamilien und Wortbildung (Ableitung, Zusammensetzung) entdecken."},
    {"t": "Sätze untersuchen", "p": "Satzarten (Aussage-, Frage-, Ausrufesatz), Subjekt und Prädikat, Satzglieder und die Stellung des Verbs untersuchen – Satzglieder z. B. mit Umstell- und Frageprobe ermitteln."},
    {"t": "Sprachliche Verständigung", "p": "Untersuchen, wie Absicht, Wortwahl und Wirkung zusammenhängen; Unterschiede zwischen gesprochener und geschriebener Sprache kennen; über Verständigungsprobleme sprechen."},
    {"t": "Sprachliche Vielfalt", "p": "Dialekt, Standard- und Alltagssprache, Mehrsprachigkeit, Herkunfts- und Fremdsprachen, Gebärdensprache und Sprache in der digitalen Kommunikation vergleichen."},
    {"t": "Mit Sprache experimentieren", "p": "Sprachspiele, Reime, Wiederholungen und sprachliche Bilder erproben; Wörterbücher und Grammatiken zum Nachschlagen nutzen."},
  ],
  "lp": ["kmk-d-su1", "kmk-d-su2", "kmk-d-a1", "kmk-d-a2", "th26-d-s0", "th26-d-experimentieren", "th26-d-betrachten", "th26-d-einsichten", "th26-d-fachwortschatz", "th10-d-9", "th10-d-10",
         "he-d-sprachmittel", "he-d-strukturen", "he-d-sprachformen", "lsa-d12-verstaendigung", "lsa-d12-strukturen", "lsa-d34-verstaendigung", "lsa-d34-strukturen"],
}

# ---------------- Sachunterricht ----------------
B["sachunterricht/natur"] = {
  "kurz": "Die belebte Natur: Die Kinder lernen Tiere und Pflanzen ihrer Umgebung kennen, beobachten Entwicklung und Lebensbedingungen und erkunden Lebensräume wie Wald und Gewässer mit ihren Beziehungen. Achtung vor dem Leben und Verantwortung für die Natur sind feste Ziele.",
  "teile": [
    {"t": "Tiere und Pflanzen kennen", "p": "Arten der Schul- und Wohnumgebung unterscheiden und ordnen, z. B. Laub- und Nadelbäume, Blätter und Früchte. Lebewesen in verschiedenen Entwicklungsstadien zuordnen."},
    {"t": "Entwicklung und Lebensbedingungen", "p": "Lebenszyklen von Tieren und Pflanzen beobachten und dokumentieren; untersuchen, was Lebewesen zum Leben brauchen; artgerechte Haltung ableiten."},
    {"t": "Lebensräume", "p": "Wald und Gewässer als Lebensraum erkunden, Beziehungen im Ökosystem (z. B. einfache Nahrungsbeziehungen) erkennen und verstehen, wie Lebewesen an ihren Lebensraum angepasst sind."},
    {"t": "Mensch und Natur", "p": "Die Bedeutung von Nutztieren und Nutzpflanzen für den Menschen erfassen, das Verhältnis zwischen Tier und Mensch reflektieren, Lebensräume schützen."},
  ],
  "lp": ["th26-s-nlg", "th26-s-2", "th26-s-3", "th26-s-4", "th15-s-4", "th15-s-5", "th15-s-6", "he-s-natur", "lsa-s12-tiere", "lsa-s34-vielfalt", "pr-nawi-tb4", "pr-nawi-tb5"],
}
B["sachunterricht/mensch"] = {
  "kurz": "Der eigene Körper und eine gesunde Lebensweise: Die Kinder lernen Aufbau und Entwicklung des menschlichen Körpers und die Sinne kennen, verstehen, was gesund hält – Ernährung, Bewegung, Schlaf, Hygiene –, und wissen, wie man im Notfall hilft.",
  "teile": [
    {"t": "Körper und Sinne", "p": "Körperteile benennen, Gebiss und Zähne untersuchen, die Leistung der Sinne in Versuchen erfahren; in Klasse 3/4 Skelett, Gelenke und Muskeln."},
    {"t": "Wachsen und Entwicklung", "p": "Fortpflanzung, Wachstum und Veränderungen in verschiedenen Lebensabschnitten beschreiben, einschließlich der Pubertät."},
    {"t": "Gesunde Lebensweise", "p": "Lebensmittel nach Kriterien gesunder (und nachhaltiger) Ernährung beurteilen; Bedeutung von Bewegung, Schlaf, Körperhygiene und psychischer Gesundheit erkennen und eigenes Verhalten reflektieren."},
    {"t": "Mein Körper gehört mir", "p": "Über den eigenen Körper selbst bestimmen, eigene Bedürfnisse äußern und sich gegen ungewollte Handlungen abgrenzen."},
    {"t": "Erste Hilfe", "p": "Notfallsituationen erfassen, einen Notruf absetzen und einfache Erste-Hilfe-Maßnahmen anwenden."},
  ],
  "lp": ["th26-s-nlg", "th26-s-1", "th26-s-5", "th26-s-6", "th15-s-2", "lsa-s12-koerper", "lsa-s34-mensch", "pr-ges"],
}
B["sachunterricht/phaenomene"] = {
  "kurz": "Unbelebte Natur und Technik: Die Kinder erforschen Phänomene wie Wetter, Wasser, Luft, Schall, Magnetismus oder Licht mit Versuchen und Experimenten, gehen sorgsam mit Ressourcen um und verstehen, wie Technik den Alltag prägt.",
  "teile": [
    {"t": "Experimentieren", "p": "Aus Phänomenen Fragen ableiten, Vermutungen aufstellen, Versuche unter Anleitung planen, durchführen und auswerten; sorgsam mit Geräten und Materialien umgehen."},
    {"t": "Wetter", "p": "Wetterelemente unterscheiden, Temperatur messen, Wetter beobachten und dokumentieren, Wettervorhersagen verstehen, auf witterungsgerechte Kleidung achten."},
    {"t": "Physikalische und chemische Phänomene", "p": "Zustandsformen und Kreislauf des Wassers, Schwimmen und Sinken, Luft und Luftdruck, Magnetismus, Schall, Licht und Schatten, Löslichkeit, Brennbarkeit – im Alltag wiedererkennen."},
    {"t": "Ressourcen und Energie", "p": "Sorgsam mit Trinkwasser umgehen, Müll trennen und vermeiden, Recycling verstehen. Energieformen und ihre Umwandlung untersuchen (Sonne, Wind, Wasser); Entstehung und Gefahren von Feuer, Brandschutz."},
    {"t": "Technik", "p": "Technische Geräte im Alltag unterscheiden und ihren Nutzen erkennen, mechanische Wirkungsweisen erforschen (z. B. Hebel); Bionik: Vorbilder aus der Natur für die Technik."},
  ],
  "lp": ["th26-s-nt", "th26-s-7", "th26-s-8", "th26-s-9", "th26-s-10", "th26-s-11", "th15-s-8", "th15-s-9", "th15-s-10", "th15-s-11", "th15-s-12",
         "he-s-natur", "he-s-technik", "lsa-s12-stoffe", "lsa-s12-natur", "lsa-s34-energie", "pr-nawi-tb1", "pr-nawi-tb2", "pr-nawi-tb3", "pr-te-tb2", "pr-te-tb4"],
}
B["sachunterricht/raum"] = {
  "kurz": "Räume wahrnehmen, sich orientieren und sicher unterwegs sein: Die Kinder erkunden Schule, Schulweg, Wohnort und Bundesland, lesen und erstellen Pläne und Karten und bewegen sich zunehmend sicher und verantwortungsvoll im Verkehr.",
  "teile": [
    {"t": "Nahraum und Heimatregion", "p": "Schule, Schulweg und Wohnort erkunden; das eigene Bundesland vorstellen – Wappen, Flagge, Sehenswürdigkeiten, Feste, Sagen, Persönlichkeiten; topografisches Orientierungswissen bis Deutschland, Europa und Kontinente."},
    {"t": "Pläne und Karten", "p": "Lagebeziehungen beschreiben, Pläne, Skizzen und Modelle (z. B. vom Klassenraum) erstellen und deuten, sich mit analogen und digitalen Karten orientieren, Himmelsrichtungen mit dem Kompass bestimmen."},
    {"t": "Sicher im Verkehr", "p": "Den Schulweg selbstständig gehen, Gefahrenstellen erkennen, Verkehrszeichen und Regeln kennen; in Klasse 3/4 sicher Rad fahren (Helm, verkehrssicheres Fahrrad) und öffentliche Verkehrsmittel nutzen."},
    {"t": "Mobilität und Mitgestaltung", "p": "Verkehrsmittel nach Nutzen, Umwelt, Klima und Gesundheit vergleichen; Räume wie Schulhof oder Klassenzimmer mitgestalten."},
  ],
  "lp": ["th26-s-rm", "th26-s-15", "th26-s-17", "th26-s-18", "th26-s-19", "th26-s-20", "th15-s-15", "th15-s-18",
         "he-s-raum", "lsa-s12-umgebung", "lsa-s12-verkehr", "lsa-s34-bundesland", "lsa-s34-verkehr", "pr-geo-tb3", "pr-mob"],
}
B["sachunterricht/zeit"] = {
  "kurz": "Zeit erleben und Geschichte entdecken: Ausgehend von der eigenen Lebens- und Familiengeschichte lernen die Kinder, sich in der Zeit zu orientieren, Vergangenheit und Gegenwart zu vergleichen und zu verstehen, dass Geschichte aus Quellen rekonstruiert wird.",
  "teile": [
    {"t": "Zeitverständnis", "p": "Tag und Nacht, Woche, Monat, Jahreszeiten als Rhythmen erkennen; Vergangenheit, Gegenwart und Zukunft unterscheiden; Zeitleisten lesen und erstellen; Zeitmessung als menschliche Erfindung verstehen."},
    {"t": "Früher und heute", "p": "Die eigene Familien- und Lebensgeschichte sowie die Geschichte des Wohnortes erkunden und Unterschiede zur Gegenwart darstellen, z. B. Kindheit oder Schule früher."},
    {"t": "Mit Quellen arbeiten", "p": "Historische Fragen stellen, Informationen aus Quellen und Darstellungen entnehmen, erkennen, dass Darstellungen von Perspektiven geprägt sind, und den Wahrheitsgehalt kritisch prüfen."},
    {"t": "Erfindungen und Zukunft", "p": "Verstehen, wie Erfindungen das Leben verändert haben, und dass heutige Entscheidungen die Zukunft beeinflussen."},
  ],
  "lp": ["th26-s-zw", "th26-s-12", "th26-s-13", "th26-s-14", "th15-s-15", "he-s-zeit", "lsa-s12-lebensgeschichte", "lsa-s12-kindheit", "lsa-s34-region", "lsa-s34-erfindungen",
         "pr-hist-tb1", "pr-hist-tb2", "pr-hist-tb3", "pr-hist-tb4"],
}
B["sachunterricht/gesellschaft"] = {
  "kurz": "Demokratie, Gesellschaft und Identität: Die Kinder setzen sich mit sich selbst und anderen auseinander, gestalten das Zusammenleben in Klasse und Schule nach demokratischen Werten mit und erkunden Arbeit, Konsum und Nachhaltigkeit.",
  "teile": [
    {"t": "Ich und die anderen", "p": "Sich als Person mit vielen Merkmalen wahrnehmen, Gemeinsamkeiten und Unterschiede erkennen, Vielfalt wertschätzen, Vorurteile und Diskriminierung erkennen."},
    {"t": "Regeln, Rechte, Werte", "p": "Klassenregeln entwickeln, Grundwerte wie Freiheit, Gerechtigkeit, Toleranz und Respekt im Alltag erkennen, Kinderrechte verstehen; Konflikte friedlich lösen."},
    {"t": "Mitbestimmen", "p": "Klassenrat, Klassensprecherwahl und Abstimmungen erleben; Ämter und Einrichtungen der Gemeinde kennenlernen (Rathaus, Polizei, Feuerwehr)."},
    {"t": "Arbeit und Konsum", "p": "Berufe und Aufgabenverteilung untersuchen; Wünsche und Bedürfnisse unterscheiden, Werbung durchschauen, Kaufentscheidungen nach ökologischen, sozialen und wirtschaftlichen Folgen bewerten."},
    {"t": "Nachhaltige Entwicklung", "p": "Verstehen, was Nachhaltigkeit bedeutet, den Einfluss des Menschen auf das Klima erkennen und Ideen für ein nachhaltiges Schulumfeld umsetzen."},
  ],
  "lp": ["th26-s-dgi", "th26-s-21", "th26-s-22", "th26-s-23", "th26-s-24", "th26-s-25", "th26-s-26", "th26-s-27", "th26-s-28", "th15-s-17", "th15-s-20", "th15-s-22",
         "he-s-gesellschaft", "lsa-s12-kinderrechte", "lsa-s12-arbeit", "lsa-s34-demokratie", "lsa-s34-konsum", "pr-sowi-tb1", "pr-sowi-tb2", "pr-sowi-tb4", "pr-sowi-tb5", "pr-ne"],
}
B["sachunterricht/medien"] = {
  "kurz": "Mit digitalen Geräten und virtuellen Räumen verantwortungsvoll umgehen: Die Kinder lernen grundlegende Bedienung und Suchstrategien, erkennen Chancen und Risiken und entwickeln Regeln für ein gutes Miteinander im Netz.",
  "teile": [
    {"t": "Digitale Geräte nutzen", "p": "Technische und digitale Geräte unterscheiden, sie sachgerecht bedienen (Programme starten, Dateien wählen) und digitale Anwendungen zielgerichtet einsetzen."},
    {"t": "Virtuelle Räume", "p": "Reale und virtuelle Räume vergleichen, mit einfachen Suchstrategien in altersgerechten Angeboten navigieren und Informationen austauschen."},
    {"t": "Chancen und Risiken", "p": "Datenschutz, Urheberrecht (Recht an Text und Bild), Bildschirmzeit, Cybermobbing und Schadsoftware kennen; auch KI-Anwendungen kritisch betrachten."},
    {"t": "Regeln im Netz", "p": "Regeln für einen respektvollen Umgang im digitalen Raum erarbeiten, das eigene Verhalten reflektieren und reale und digitale Erfahrungen ausbalancieren."},
  ],
  "lp": ["th26-s-11", "th26-s-16", "th15-s-23", "lsa-s34-digital", "pr-med"],
}

# ---------------- Schulgarten ----------------
B["schulgarten/gestalten"] = {
  "kurz": "Den Garten als vom Menschen gestalteten Lebensraum begreifen: Die Kinder lernen Gartenarten und ihre Funktionen kennen und bringen eigene Ideen in die Gestaltung des Schulgartens und Schulgeländes ein.",
  "teile": [
    {"t": "Gärten und ihre Funktionen", "p": "Gartenarten (Kleingarten, Gemeinschaftsgarten, Park) und ihre Funktionen benennen – Ertrag, Zierde, Lebens- und Erholungsraum; zur Geschichte und heutigen Bedeutung von Gärten recherchieren."},
    {"t": "Elemente des Schulgartens", "p": "Beete, Wege, Kompost, Regentonne, Geräteschuppen, Obstgehölze, Sitzecke; später Wiese, Hecke, Totholzhaufen, Trockensteinmauer – und wozu sie dienen."},
    {"t": "Gestalten", "p": "Gestaltungsideen entwickeln, Gartenelemente gemeinsam bauen und pflegen, Schule und Schulgelände nach ästhetischen und ökologischen Gesichtspunkten gärtnerisch gestalten (z. B. Zimmerpflanzen, Kübelbeete)."},
  ],
  "lp": ["th26-sg-1", "th26-sg-2", "th10-sg-5", "th10-sg-6"],
}
B["schulgarten/anbau"] = {
  "kurz": "Gärtnern lernen: Die Kinder üben die gärtnerischen Kulturtechniken vom Beet anlegen bis zur Ernte nach den Grundprinzipien des biologischen Gartenbaus. Freude am gemeinsamen Gärtnern und das Erleben der eigenen Wirksamkeit stehen im Mittelpunkt.",
  "teile": [
    {"t": "Werkzeuge und Arbeitsschutz", "p": "Gartengeräte benennen, sachgerecht benutzen und pflegen; Regeln des Arbeitsschutzes einhalten."},
    {"t": "Säen, pflanzen, pflegen", "p": "Beete vorbereiten und nach Plan bestellen, Jungpflanzen vorziehen, jäten, hacken, gießen, mulchen, mit Kompost düngen; in Klasse 4 Anbauplanung mit Mischkultur und Fruchtfolge."},
    {"t": "Boden und Kompost", "p": "Den Boden als wichtige Ressource verstehen und die Regeln der Kompostierung umsetzen."},
    {"t": "Pflanzen beobachten", "p": "Keimung und Wachstum beobachten, zeichnen und in Versuchen untersuchen; den Kreislauf vom Samen über Blüte und Bestäubung zur Frucht beschreiben; Kulturpflanzen stammen von Wildpflanzen ab."},
    {"t": "Artenkenntnis", "p": "Kräuter, Gemüse, Frühblüher, Obstgehölze, Feldpflanzen, Blumen und Zimmerpflanzen erkennen und benennen."},
  ],
  "lp": ["th26-sg-3", "th26-sg-4", "th10-sg-1", "th10-sg-2"],
}
B["schulgarten/ernte"] = {
  "kurz": "Was der Garten hergibt: Die Kinder ernten, verarbeiten und konservieren Erntegut, bereiten gesunde Speisen zu, gestalten mit Naturmaterial und gewinnen Saatgut für die nächste Saison. Dazu gehört nachhaltiger Konsum pflanzlicher Produkte.",
  "teile": [
    {"t": "Ernten und aufbereiten", "p": "Erntetechniken anwenden (pflücken, schneiden, ziehen, roden), Erntegut waschen, bündeln, wiegen und lagern."},
    {"t": "Verarbeiten und haltbar machen", "p": "Speisen aus Obst, Gemüse, Kräutern und essbaren Blüten zubereiten und verkosten; einkochen, einlegen, trocknen, einfrieren, fermentieren."},
    {"t": "Saatgut gewinnen", "p": "Grob- und feinkörniges Saatgut gewinnen, richtig lagern und verpacken."},
    {"t": "Gestalten mit Naturmaterial", "p": "Naturmaterial sammeln, trocknen, pressen und damit im Jahreslauf gestalten (Kränze, Sträuße, Gestecke, Karten)."},
    {"t": "Nachhaltig konsumieren", "p": "Saisonal, regional, biologisch: Merkmale nachhaltigen Einkaufs kennen; Bedeutung von Kartoffel und Getreide, Gewürze und fairer Handel."},
  ],
  "lp": ["th26-sg-5", "th26-sg-6", "th10-sg-2"],
}
B["schulgarten/natur"] = {
  "kurz": "Natur im Garten erleben und schützen: Die Kinder nehmen Naturvorgänge mit allen Sinnen wahr, verstehen einfache ökologische Zusammenhänge und werden selbst für den Naturschutz im Schulgarten aktiv.",
  "teile": [
    {"t": "Beobachten im Jahreslauf", "p": "Jahreszeitliche Veränderungen und Wetter beobachten und dokumentieren (Gartentagebuch, phänologischer Kalender) und daraus Gartenarbeiten ableiten."},
    {"t": "Sinneserfahrungen", "p": "Den Garten und die Wiese mit allen Sinnen erkunden, besonders riechen und schmecken; Giftpflanzen erkennen und sich richtig verhalten."},
    {"t": "Tiere im Garten", "p": "Wildtiere, Gartenvögel, Nützlinge und Räuber-Beute-Beziehungen kennen (Marienkäfer – Blattlaus); die Begriffe Nützling und Schädling ökologisch einordnen."},
    {"t": "Artenvielfalt fördern", "p": "Lebensräume wie Totholzhaufen, Hecke oder Trockensteinmauer anlegen, Tierbehausungen bauen (Nistkasten, Wildbienenhaus), Wiese statt Rasen; Wasser und gesunden Boden schützen."},
  ],
  "lp": ["th26-sg-7", "th26-sg-8", "th10-sg-3", "th10-sg-4"],
}

# ---------------- Werken ----------------
B["werken/werkraum"] = {
  "kurz": "Was jede Werkarbeit braucht: Sicheres Arbeiten im Werkraum, das Planen mit Orientierungshilfen, genaues Messen und Anreißen sowie das Präsentieren und Beurteilen der Ergebnisse. Diese Arbeitsweisen ziehen sich durch alle Lernbereiche des Fachs.",
  "teile": [
    {"t": "Werkraum und Sicherheit", "p": "Den Werkraum als Lernort für fachgerechtes, sicheres Arbeiten nutzen, Arbeitsplatz einrichten, Werkzeuge kennen und sachgerecht gebrauchen, Sicherheitsvorschriften einhalten."},
    {"t": "Planen", "p": "Einen Arbeitsplan erst mit Hilfe, dann selbstständig ordnen – Arbeitsschritte in Schrift oder Bildsymbolen, Werkzeuge auswählen. Orientierungshilfen nutzen: Original, Methodische Reihe, Piktogramme, technische Skizze, Stückliste."},
    {"t": "Messen und Anreißen", "p": "Mit Schablone und Stahlmaßstab anreißen, in der Schuleingangsphase in cm, in Klasse 4 mit Stahlmaßstab und Geodreieck in mm; Arbeitsschritte kontrollieren und Fehler korrigieren."},
    {"t": "Präsentieren und beurteilen", "p": "Werkergebnisse vorstellen und vergleichen, kreative Lösungen wertschätzen, Produkt und Arbeitsprozess nach Kriterien reflektieren."},
  ],
  "lp": ["th26-we-g1", "th26-we-g4", "th26-we-2", "th26-we-l2", "th26-we-l3", "th10-we-g4"],
}
B["werken/papier"] = {
  "kurz": "Papierwerkstoffe kennenlernen und verarbeiten: Die Kinder unterscheiden Papiersorten, untersuchen ihre Eigenschaften und fertigen Spiel- und Gebrauchsgegenstände mit den passenden Arbeitstechniken.",
  "teile": [
    {"t": "Werkstoff erkunden", "p": "Papier, Karton und Pappe unterscheiden, Papiersorten nennen, die Herstellung vom Baum zum Papier nachvollziehen, Eigenschaften untersuchen (Oberfläche, Reiß- und Saugfähigkeit, Härte, Lichtdurchlässigkeit)."},
    {"t": "Arbeitstechniken", "p": "Anreißen, mit Falzbein falten und falzen, mit der Schere gerade, kurvig und zackig schneiden, sachgerecht kleben; in Klasse 4 auch mit der Handhebelschere."},
    {"t": "Besondere Verfahren", "p": "Kleisterpapier herstellen, Papier schöpfen (Recycling), Pappe beziehen; in Klasse 4 eine Buchbindearbeit mit Gelenk aus Buchbinderleinen."},
  ],
  "lp": ["th26-we-1", "th26-we-2", "th10-we-1", "th10-we-2"],
}
B["werken/textil"] = {
  "kurz": "Textile Werkstoffe kennenlernen und verarbeiten: Vom Aufbau eines Fadens bis zum genähten Stück – die Kinder erkunden Fasern und Stoffe und üben textile Techniken an Spiel- und Gebrauchsgegenständen.",
  "teile": [
    {"t": "Fasern, Fäden, Stoffe", "p": "Einen Faden aufdröseln und selbst drehen, Fadenstärke und Struktur untersuchen, Herkunft von Wolle und Baumwolle kennen, Stoffoberflächen vergleichen."},
    {"t": "Techniken in Klasse 1/2", "p": "Knoten (Überhand- und Schuhbindeknoten), Kordel drehen, Dreierzopf flechten, filzen, Fadenlegen."},
    {"t": "Techniken in Klasse 3/4", "p": "Faden einfädeln und verknoten, mit Schablone anreißen und zuschneiden, Handstiche (Vor-, Überwendlich-, Stepp-, Langettenstich), sticken, Knopf annähen, weben."},
  ],
  "lp": ["th26-we-4", "th26-we-5", "th10-we-5", "th10-we-6"],
}
B["werken/holz"] = {
  "kurz": "Holz als Werkstoff (Klasse 3/4): Die Kinder lernen Holzarten und Holzwerkstoffe kennen und fertigen nach Plan Spiel- und Gebrauchsgegenstände mit den grundlegenden Verfahren der Holzbearbeitung.",
  "teile": [
    {"t": "Werkstoff Holz", "p": "Holz im Alltag wahrnehmen, den Weg vom Baum zum Brett nachvollziehen, Hart- und Weichholz sowie Sperrholz unterscheiden."},
    {"t": "Planen mit Skizze und Stückliste", "p": "Technische Skizze und Stückliste lesen, Arbeitsschritte festlegen und Werkzeuge zuordnen."},
    {"t": "Bearbeiten", "p": "Prüfen (Lichtspaltmethode), messen und anreißen, mit Feinsäge und Laubsäge sägen, raspeln, feilen, schleifen, bohren, nageln oder schrauben, mit Holzleim verbinden."},
    {"t": "Oberflächen", "p": "Oberflächen ölen, wachsen, lasieren oder lackieren – für schönere und langlebigere Produkte."},
  ],
  "lp": ["th26-we-7", "th26-we-8", "th10-we-9", "th10-we-10"],
}
B["werken/modelle"] = {
  "kurz": "Technik verstehen und Modelle bauen: Mit Modellbaukästen konstruieren die Kinder stabile Grundkonstruktionen, Fahrzeuge und Fördertechnik, testen sie und optimieren ihre Lösungen.",
  "teile": [
    {"t": "Stabile Konstruktionen", "p": "Dreieck und Viereck montieren und auf Stabilität testen, mit Streben stabilisieren, starre und bewegliche Verbindungen durch Schrauben und Kontern herstellen."},
    {"t": "Fahrzeugbau", "p": "Baugruppen von Fahrzeugen benennen, Räder auf Achsen lagern und sichern, Rollfähigkeit prüfen und verbessern, eine einfache Lenkung bauen; die Geschichte des Rades."},
    {"t": "Fördertechnik", "p": "Die Funktionsweise von Transport- und Fördermitteln erfassen, Modelle mit Rolle und Seil arbeitsteilig montieren, bewegliche Teile sichern."},
    {"t": "Testen und präsentieren", "p": "Werkzeuge wie Schraubendreher und Schraubenschlüssel sachgemäß gebrauchen, Modelle testen, nach Stabilität und Funktion beurteilen und vorstellen."},
  ],
  "lp": ["th26-we-10", "th26-we-11", "th10-we-13", "th10-we-14", "th10-we-17", "th10-we-18", "th10-we-21", "th10-we-22"],
}
B["werken/strom"] = {
  "kurz": "Elektrische und mechanische Modelle (Klasse 3/4): Die Kinder bauen einfache Stromkreise mit dem Elektrobaukasten, lesen Schaltpläne und lernen Energie und Stromsparen kennen; wahlweise bauen sie Getriebe mit Motor.",
  "teile": [
    {"t": "Einfacher Stromkreis", "p": "Spannungsquelle, Schalter, Leitungen, Lampe oder LED und Motor erkunden, Stromkreise aufbauen, Schaltpläne mit Schaltzeichen lesen und erstellen, Fehler finden; Reihen- und Parallelschaltung erproben."},
    {"t": "Leiter und Nichtleiter", "p": "Einen Versuch zur elektrischen Leitfähigkeit planen, durchführen, protokollieren und Materialien einteilen."},
    {"t": "Energie und Sicherheit", "p": "Gefahren im Umgang mit Strom kennen, Energieträger und erneuerbare Energien, den Weg vom Kraftwerk zur Steckdose, Stromspartipps."},
    {"t": "Getriebe (wahlweise)", "p": "Bedeutung und Funktion von Getrieben erkunden, einen Motor als Antrieb erproben, ein einfaches Arbeitsmaschinen-Modell bauen."},
  ],
  "lp": ["th26-we-13", "th26-we-14", "th10-we-25", "th10-we-26"],
}
B["werken/programmieren"] = {
  "kurz": "Erste Schritte ins Programmieren (fakultativer Lernbereich): Spielerisch wird das Prinzip Eingabe – Verarbeitung – Ausgabe (EVA) erlebbar, ausgehend von digitalen Geräten aus der Lebenswelt der Kinder.",
  "teile": [
    {"t": "Roboterspiel und Algorithmen", "p": "Einen „Roboter“ mit einfachen Anweisungen steuern, eine Tätigkeit in kleine Schritte zerlegen, Einsatzbereiche von Robotern kennenlernen."},
    {"t": "Programme erstellen", "p": "Eine grafische Programmierumgebung nutzen, Befehle, Schleifen und Bedingungen („wenn – dann“) verstehen, Abläufe mit Flussdiagrammen darstellen."},
    {"t": "Prüfen und verbessern", "p": "Den Ablauf mit der Programmieridee vergleichen; Fehlersuche und Optimierung als Teil der Arbeit verstehen."},
  ],
  "lp": ["th26-we-16", "th26-we-17"],
}

# ---------------- Prüfen ----------------
# Aufruf (im Ordner grundschule/): python3 tools/bereiche_bauen.py daten/lehrplaene.json daten/bereiche.json
lp = json.load(open(sys.argv[1]))
ids = set()
for land, v in lp.items():
    for key, p in v.items():
        for g in p["gruppen"]:
            for b in g["bereiche"]:
                for k in b["knoten"]: ids.add(k["id"])
fehlt = [(n, i) for n, e in B.items() for i in e["lp"] if i not in ids]
if fehlt: print("FEHLT:", fehlt); sys.exit(1)
json.dump(B, open(sys.argv[2], "w"), ensure_ascii=False, separators=(",", ":"))
print(len(B), "Bereiche")
