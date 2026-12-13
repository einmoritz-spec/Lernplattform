# Schulgarten: Fachbuch einarbeiten (Lehnert / Köhler / Benkowitz)

Stand 13. Dez. 2026 · Entwurf, offene Entscheidungen unten.

## Quellen

| Kürzel | Werk | Umfang |
|---|---|---|
| **LKB** | Lehnert, H.-J., Köhler, K. & Benkowitz, D. (Hrsg.) (2016): *Schulgärten anlegen, pflegen, nutzen.* Stuttgart: Ulmer. ISBN 978-3-8001-1258-6 | 200 S., 102 Abb., 34 Tab. |
| **LKB-M** | dies. (Hrsg.): *Schulgärten anlegen, pflegen, nutzen – Unterrichtsmaterialien.* Stuttgart: Ulmer | 106 S., Material 1.1–5.x mit didaktischen Kommentaren |

Beide E-Books: „ausschließlich zum persönlichen Gebrauch“, öffentliche Zugänglichmachung untersagt.
Das Repo ist **privat** (vor jedem Push mit `gh api repos/einmoritz-spec/Lernplattform --jq .private` prüfen, Ergebnis muss `true` sein). GitHub Pages läuft darüber nur, solange das Repo privat bleibt; Buchtext und Buchbilder dürfen nie in ein öffentliches Repo.

## Grundsatz: fachlich belegt statt KI-generiert

Jede Sachaussage im Schulgarten-Bereich bekommt einen Status:

- **belegt** – steht so im Buch → Beleg `LKB S. 23` direkt dahinter
- **korrigiert** – vorhandene Aussage war ungenau/falsch → nach Buch berichtigt, Beleg dazu
- **ergänzt** – neu aus dem Buch, in eigenen Worten (Kernaussage, keine Abschrift)
- **ohne Beleg** – im Buch nicht zu finden → Liste für Moritz (behalten mit anderer Quelle, oder streichen)

Nichts wird erfunden; Zahlen (Abstände, Saattiefen, Zeiten) nur mit Beleg.

## Wie das Buch in die App kommt (ohne Urheberrechtsproblem)

- Im Repo stehen nur: Seitenverweise, eigene kurze Zusammenfassungen, Aufgaben in eigenen Worten, Bildpositionen (Seite + Ausschnitt).
- **Buch lokal laden** (wie beim Spielleitertool): Moritz lädt die beiden PDFs einmal in der App hoch → liegen nur im Browser (IndexedDB).
  - „S. 23“-Verweise öffnen dann das Original genau an der Seite.
  - Buchbilder werden zur Laufzeit aus dem lokalen PDF ausgeschnitten (pdf.js, Seite + Rechteck aus dem Repo) und auf den Themenseiten angezeigt – im Repo selbst kein Bild.
  - Ohne geladenes Buch: Verweis bleibt sichtbar, Bildplatz zeigt dezent „Buch laden“.
- **Drive-Links**: je Buch optional ein Drive-Link (in `daten/literatur.json`); „S.“-Verweise öffnen ihn, wenn das PDF nicht lokal liegt (Drive kann keine Seite direkt anspringen → Hinweis auf Seite im Tooltip).

## Gestaltung

- Belege dezent: kleine graue Marke `S. 23` hinter dem Absatz/der Tabelle (wie die Seitenangaben im Spielleitertool), Hover: „Lehnert u. a. 2016, S. 23“.
- Je Themenseite oben rechts ein kleines Buch-Symbol „Im Buch: S. 23–28, 58–63“ → Pop-up mit den Kapiteln.
- Buch-Kästen (Tabellen, Steckbriefe, Arbeitsanleitungen) als Karten; Materialien aus LKB-M als eigene Karten im Abschnitt „Versuche“/„Ideen“ mit Dauer, Klassenstufe, Material.
- **Literatur**: neuer Abschnitt im Info-Fenster (unter „Lehrpläne“) + eigene Seite „Literatur“ im Schulgarten-Bereich: vollständige Angabe, ISBN, Drive-Link, Status „lokal geladen“.
- Nie lange Abschriften: pro Thema verdichtet, Rest eine Ebene tiefer (zugeklappte Karten).

## Zuordnung Buch → Themen

| Buch (LKB) | Material (LKB-M) | Thema im Portal |
|---|---|---|
| 1.1–1.3 Schulgarten planen, 8 Öffentlichkeit | – | schulgarten-gestalten |
| 1.4 Gefahren vermeiden | – | schulgarten-gestalten (+ Giftpflanzen/Sicherheit querverweisen) |
| 2.1 Boden, 2.7 Kompost, 2.8 Düngung | 1.1–1.8, 1.16–1.18 | boden-kompost |
| 2.2 Geräte | 1.9 | gartengeraete |
| 2.3 Anzucht | 1.10 Keimungskarussell, 1.11 Saatband | aussaat-keimung |
| 2.6 Vermehrung | 5.x Aussaatversuche | saatgut-vermehrung |
| 2.4 Einjährige Kulturen, 2.10 Wasser | 1.12 Pflege-/Gießplan | gemueseanbau |
| 2.5 Ernten | 4.18–4.22 (Apfelringe, Kompott, Backen) | ernte-verwertung |
| 2.9 Pflanzenschutz, 5.2 Insekten, 5.3 Bienen, 5.4 Artenschutz | 3.3–3.12 (Kescher, Nisthilfen, Wildbienen) | nuetzlinge |
| 3 Gärtnern ohne Garten (Hochbeet, Kübel, Kartoffel im Eimer) | 2.1–2.5 | **neu?** „Gärtnern ohne Garten“ oder in gartenarten |
| 4.1 Biotope (Teich, Trockenmauer, Hecke …) | 3.5–3.6 Teich | **neu?** „Lebensräume im Garten“ |
| 4.2 Kräuter | 4.6–4.12 | kraeuter-wildpflanzen |
| 4.2 Obst | 4.15–4.17 | obst-beeren |
| 4.2 Zierpflanzen, Rankhilfen | 4.23–4.25 | blumen-zierpflanzen |
| 5.1 Wildpflanzen | – | kraeuter-wildpflanzen |
| 5.5 Ökosystem, 6.7 BNE | – | gartenarten / nuetzlinge (Querverweis) |
| 6.1–6.6 Unterricht, Sinnesgarten, Science | 4.2–4.5 (Schatzsuche, Natur-Memory …) | Abschnitte „spiele“/„ideen“ aller Themen + „Unterricht gestalten“ |
| 6.8 Interdisziplinarität | – | Querverweise zu Mathe/Deutsch/Sachunterricht |
| 7 Schulgartenjahr, Gartenkalender | – | gartenjahr-klima |

Materialien für Sek I (laut didaktischem Kommentar) nur übernehmen, wenn sie für Kl. 3/4 vereinfacht sinnvoll sind; sonst weglassen.

## Aufgaben und Arbeitsblätter aus den neuen Infos

- Aufgaben im Thema (Niveau 1–3) neu aus belegten Aussagen ableiten, jede mit Beleg im Datensatz (nicht sichtbar für Kinder).
- Arbeitsblatt-Vorlagen je Thema (Editor): Lückentext, Zuordnen (z. B. Geräte ↔ Arbeiten wie Material 1.9), Richtig/Falsch, Beobachtungsbogen/Forscherbogen (Keimung, Kompost), Pflege- und Gießplan als Tabelle, Wortschatz.
- Wörter aus dem Buch in die Wortlisten (`js/blatt/woerter/pflanzen.js`) – nur belegte Begriffe.

## Ablauf

1. **Pilot: Boden und Kompost** – Abgleich vorhandener Text ↔ LKB 2.1/2.7/2.8, Belege setzen, Liste „ohne Beleg“, Materialien 1.1–1.8 als Versuchskarten, „Buch laden“ + S.-Verweise + Literatur bauen. Screenshots → Moritz prüft.
2. Danach Thema für Thema nach der Tabelle (je Thema: Abgleich → Ergänzung → Aufgaben → Vorlagen → Screenshots).
3. Neue Themen nur nach Freigabe.
4. Zum Schluss: Gesamtliste „ohne Beleg“ und alle Korrekturen als Bericht.

## Entscheidungen (13. Dez. 2026)

- **Repo wird privat gestellt** (macht Moritz selbst; GitHub Pages bei privaten Repos braucht GitHub Pro). Erst danach werden Buchtext und Buchbilder gepusht – dann wie bei Friedrich: Bilder als Dateien im Repo, wörtliche Kernsätze erlaubt, trotzdem verdichtet.
- „Buch lokal laden“ bleibt als Zusatz für die S.-Links aufs Original.
- Aussagen ohne Beleg: **dezent markieren** (bleiben stehen, kleine graue Marke „ohne Beleg“).
- **Neue Themen:** „Gärtnern ohne Garten“ (LKB 3, Material 2.1–2.5) und „Lebensräume im Garten“ (LKB 4.1, Material 3.5–3.6).

## Noch offen

- Drive-Links der beiden PDFs (liefert Moritz).

## Nachtrag 13.12.
- Seitenangaben gebündelt: eine kleine Marke hinter Überschrift/Zwischenüberschrift statt je Aussage (nur „ohne Beleg“ bleibt im Text).
- Keine Drive-Links, kein Umbau des Materials: Die Marken „Mat. 1.2“ öffnen die Originalseite im lokal hinterlegten Materialband.
