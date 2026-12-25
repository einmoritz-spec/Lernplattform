# Filme von Terra X in der App

Wunsch von Moritz (25.12.2026): kurze Filme von Terra X bei den Themen, klar zu sehen, richtig ins Tafeltool eingebaut, Bilder daraus aufs Arbeitsblatt.

- **Herkunft:** Creative-Commons-Clips von Terra X (ZDF), abgespielt von Wikimedia Commons (Kategorie „Videos by Terra X“). Lizenz CC BY 4.0 oder CC BY-SA 4.0, sie steht je Film auf der Dateiseite. Im Repo liegen keine Filme, nur Angaben, Vorschaubilder und Untertitel.
- **Dateien:** `js/filme.js` (Themen, Fenster, Player, Standbild), `css/filme.css`, `daten/filme.json` (Angaben), `daten/filme/<id>.webp` (640 × 360) und `<id>.vtt`, `js/klasse/film.js` (Tafelkarte „Film“), Reiter „Filme“ in `js/klasse/thema.js`.
- **Themenseite:** Knopf „Filme“ in der Mediathek (`MEDIATHEK.md`), kein eigener Abschnitt. Ohne Suchwort stehen dort die Filme des Themas, die Suche findet alle.
- **Aufs Arbeitsblatt** kommt ein Film immer als fertiger Video-QR-Code (Wunsch von Moritz, 25.12.2026), nie als Standbild: aus der Mediathek, dem Filmfenster und dem Bildbrowser. `alsFremd(f)` trägt dafür `video: { id, titel }`, `AB.videoQr` (`js/blatt/bausteine-qr.js`) baut den Baustein mit Abspielzeichen in der Mitte und Titel darunter. `AB.freierPlatz` (`js/blatt/layout.js`) sucht eine leere Stelle. Bis man ihn verschiebt, weicht der übrige Inhalt ihm aus.
- **Filmseite** `f/#<id>` im Wurzelordner: öffnet sich beim Scannen, nur der Film mit Quelle. Gedruckte Codes zeigen dorthin, deshalb eine `id` nie umbenennen. Player gemeinsam in `js/filmplayer.js`.
- **Standbilder** gibt es nur an der Tafel (`js/fremdbild.js`), eingebettet und mit Quelle, in der besten Fassung vom Film.
- **An der Tafel** hängen Striche mit dem Stift am Film und an der Sekunde. Solange er läuft, sind sie weg.

## Angaben je Film
`id`, `t` Titel, `k` ein Satz dazu, `b` Bereich im Fenster, `s` Länge in Sekunden, `p` Stelle des Vorschaubilds, `w` Wörter zum Vorher-Klären (sie müssen im Film vorkommen), `datei` und `pfad` auf Commons, `f` vorhandene Fassungen, `von` Urheber wie auf der Dateiseite, `leicht` ohne schwere Fachwörter, `sa` bei CC BY-SA, `ut` mit Untertiteln.

## Auswahl
Rund 460 Clips gibt es, viele sind nichts für Kinder. Aufgenommen ist ein Film nur, wenn Text gelesen und Bilder angesehen sind, er zu einem Thema der Grundschule passt und sachlich stimmt.

Bewusst weggelassen, bitte nicht wieder aufnehmen:
- „Wie funktioniert ein Windrad?“: erklärt den Auftrieb mit dem längeren Weg der Luft, das ist falsch.
- „Was wäre, wenn es den Mond nicht gäbe?“: „Ohne Mond gäbe es keine Jahreszeiten“ stimmt so nicht.
- „Der Planet Mars“: nennt den Mars unseren nächsten Nachbarn, das ist die Venus.
- „Das Magnetfeld der Erde“: „zehn Prozent geneigt“ statt zehn Grad, dazu nur Fachbegriffe.
- „Darum schlägt der Blitz in Bäume ein“: Vorgänge in der Wolke vereinfacht bis fehlerhaft, zu schwer.
- „Zitteraal funktioniert wie eine Batterie“ (Ionenkanäle), „So entsteht Musik“ (Formanten), „Recycling – eine uralte Idee“ (Leichen in Gruben), „Wo landet der Elektroschrott?“: zu schwer.
- „Was macht ein Roboterforscher?“: nur ein langes Gespräch.

## Neuer Film
1. Text und Bilder ansehen, Lizenz auf der Dateiseite prüfen.
2. Zeile in `daten/filme.json`, Vorschaubild und Untertitel in `daten/filme/`, id in `THEMEN` in `js/filme.js`.
3. `python3 tools/filme.py` muss „0 Fehler“ melden, mit `--netz` auch gegen Commons.

Die Untertitel nennen vorn als `NOTE`, woher sie kommen: von Commons (CC BY-SA 4.0) oder selbst mitgeschrieben (Spracherkennung, danach durchgesehen).

Test: `tools/test/filme_test.js`. Zu viele Abrufe in kurzer Zeit lehnt Wikimedia mit 429 ab, dann kommt ein Hinweis mit „Noch einmal versuchen“. Safari ist ungeprüft.
