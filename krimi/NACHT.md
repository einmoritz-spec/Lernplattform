# Die Nacht, in der die Uhr stehen blieb

Kampagne der Krimi-Rätsel: eine Geschichte in zehn Fällen, die aufeinander aufbauen. Adresse `krimi/#nacht`. **Diese Datei verrät die Auflösung.**

## Was wirklich geschah

Laternau, der Abend vor dem Fest. Das goldene Zahnrad der Turmuhr hat einen Riss. Beim ersten Festschlag würde es zerspringen. Alma, Tochter des Uhrmachers, hat das allen gesagt, niemand hat zugehört („Ach, Alma“). Also holt sie um sieben ihre alte Turmbande zusammen: **A**lma nimmt das Zahnrad und repariert es, **B**artolo lockt alle als Verdächtiger durch die Stadt, **C**onrad macht das Licht aus. Das Zahnrad fährt die ganze Nacht im Kakaowagen mit, der Ofen darunter ist Almas Werkstatt. Um Punkt sieben am Morgen muss es wieder drin sein: Die Uhr ist um sieben stehen geblieben, dann hat sie keine Minute verpasst.

Thema: die, die alle übersehen. Auch wer spielt, bekommt nur „die mit dem Kakao“ vorgestellt.

## Warum es fair ist

| Hinweis | steht wo | heißt am Anfang | heißt am Ende |
|---|---|---|---|
| A ist in jedem Fall dabei | jeder Plan (Namen beginnen immer bei A) | normal | Nur Alma war überall |
| Der Kakaowagen | jeder Plan, jedes Bild | Dekoration | Dort liegt das Zahnrad |
| Kleinkram (acht Dinge, die fehlen) | nach jedem Fall | nebensächlich | Almas Werkzeug. In der gelösten Aufstellung steht Alma jedes Mal direkt daneben |
| Frisch gestrichene Bank, Darios grüne Hose | Fall 1 und 2 | Kleinkram | Dario saß dort, nicht Alma |
| Caruso sucht das Zahnrad und bellt am Kakaowagen | Fall 2 | will Kekse | hatte recht |
| Conrad hat mit Bartolo geflüstert | Fall 3 | Conrad ist verdächtig | die Turmbande |
| Etwas Rundes, Goldenes | Fall 3 | das Zahnrad | Keksdose mit Almas Zimtsternen |
| Ein Zauberer, der Karten verliert | Fall 1 bis 5 | ungeschickt | hingelegt |
| „B.“ und „C.“ auf dem Zettel | Fall 7 | Bartolo, Conrad | und wer ist A.? |

## Die Fälle

| Fall | Uhr | Ort | Form | Ergebnis |
|---|---|---|---|---|
| 1 | 19 | Uhrturm | wer war es | Bartolo war allein beim Zahnrad (stimmt nur, wenn alle die Wahrheit sagen) |
| 2 | 20 | Markt | wer hat es gefunden | Sternkarte: Garderobe 13 |
| 3 | 21 | Theater | wer hat es gefunden | leerer Samtkasten, etwas Rundes unter dem Umhang |
| 4 bis 6 | 22 bis 24 | Rummel, Bahnhof, Nachtzug | Verfolgungsjagd: Wo ist er? Der Raum ist der Ausgang, danach wählt man den Weg | gestellt, aber ohne Zahnrad |
| 7 | 1 | Speisewagen | eine Aussage ist geflunkert | Conrad hat das Licht gelöscht, der Zettel war ein Plan |
| 8 | 3 | Archiv | Türschilder mit Zahlen | Foto der Turmbande |
| 9 | 5 | Uhrturm | **derselbe Plan wie Fall 1**, nur Almas Aussage ist ersetzt | Alma |
| 10 | kurz vor 7 | Uhrturm von oben bis unten | Gegenwart: Wer muss wohin? | die Uhr läuft |

Fall 1 und 9 hängen fest zusammen: gleicher Plan, das Zahnrad auf demselben Feld, die Aussagen der anderen drei gelten in beiden Lösungen.

## Was der zweite Entwurf am ersten geändert hat

1. Alma war nur „die nette Oma mit Überraschung“. Jetzt hat sie einen Grund, Zeitdruck und eine berechtigte Kränkung.
2. Der Twist hing an einem Geständnis. Jetzt beweist man ihn selbst, mit den eigenen gelösten Plänen und durch Fall 9.
3. Bartolo war am Ende einfach unschuldig. Jetzt hat jede Karte, die er verliert, einen Zweck.
4. Der letzte Fall suchte noch einmal etwas. Jetzt dreht er die Regel um: Alle, die verdächtig waren, helfen zusammen.
5. Das Zahnrad war „versteckt“. Jetzt stand es in jedem Plan vor aller Augen.

Danach hat jemand Unbeteiligtes (ein Agent) nur Fall 1 bis 7 gelesen und Alma schon ab Fall 2 verdächtigt. Deshalb sind ihre Sätze jetzt beiläufiger, Conrad bekommt in Fall 3 einen eigenen Verdacht, und nach Fall 6 sagt die Geschichte offen, dass sich Bartolo und die Lösung von Fall 1 widersprechen. Mit Kindern ist das nicht erprobt.

## Regeln beim Ändern

- Alma sagt in den Fällen 2 bis 8 nie etwas Falsches. Ihre einzige Flunkerei ist die Bank in Fall 1.
- Die Zitate auf den umgedrehten Karten (`kram`, fünfte Angabe) müssen so in der Szene davor vorkommen, und Alma muss in der Lösung neben dem Ding stehen. `tools/nacht_test.js` prüft beides.
- Diese Zitate haben immer zwei Bedeutungen: Beim ersten Lesen redet Alma über Kakao, Kekse und Gedränge, am Ende über ihre Arbeit am Zahnrad („Umrühren müsst ihr leider mit der Gabel“: Den Löffel hat sie). Keine Sprichwörter ohne Anlass, die fallen auf.
- Jede Figur hat ihren Ton: Berta hat es eilig („Ach du liebe Zeit!“), Conrad brummt knapp, Bartolo steht immer auf der Bühne, Dario plappert, Alma versorgt alle und wird überhört.
- Ein Text hat höchstens 175 Zeichen, gesprochene besser unter 130, sonst passt er am kleinsten Handy nicht. `nacht_spiel_test.js` prüft das.
- In jedem Plan und auf fast jedem Bild steht der Kakaowagen. Kein anderes Ding steht in allen Plänen.

## Dateien

| Datei | Inhalt |
|---|---|
| `js/nacht-vorrat.js` | Uhrturm, Archiv, Kakaowagen, das Gesuchte, Bartolo und Conrad |
| `js/nacht-faelle.js` | die zehn Fälle, geschrieben von `tools/nacht_bauen.js` |
| `js/nacht-texte.js` | die Geschichte: Texte, Spuren, Kleinkram, Fragen |
| `js/nacht-bilder.js` | die Bilder |
| `js/nacht.js`, `nacht.css` | Ablauf, Übersicht, Notizbuch, Speicher (`krimi.nacht`) |
| `tools/nacht_bauen.js` | baut die Fälle, einzeln mit `NUR=nacht4 ZIEL=/tmp/4.js` |
| `tools/nacht_test.js` | prüft Lösungen, Tipps und ob Texte und Pläne zusammenpassen |
| `tools/nacht_spiel_test.js` | spielt alles im Browser, in fünf Größen |
| `tools/nacht_bilder.js` | zeigt alle Bilder auf einem Blatt |
