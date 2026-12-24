# Durchsicht der ganzen App (24.12.2026): was noch offen ist

Acht Bereiche wurden im Browser durchgespielt. Klare Fehler sind behoben (Pull Request „Durchsicht der ganzen App“). Offen, nach Nutzen sortiert:

1. **Erstaufruf schneller:** `daten/index.json` ist 3,5 MB groß, 95 % davon ist das Feld `text` für die Suche. Gedrosselt (3 Mbit/s, CPU 4x, Handy) dauert der Start rund 8 s. Idee: `text` beim Bauen in eine eigene Datei legen, erst beim Öffnen der Suche laden. Betrifft `tools/build.py`, `tools/hefte_trennen.py`, `js/app.js`, `js/suche.js` und die private Fassung im Privat-Repo, beide zusammen ausliefern.
2. **Sätze ohne Bezug in der öffentlichen Fassung:** `tools/hefte_trennen.py` streicht den Satz mit Heftbeleg, der nächste („Dagegen hilft: …“, „Eine solche schräge Stütze …“) hängt dann in der Luft. Rund 10 Stellen belegt (Schall, Konstruktionen, Adjektive, Kinderrechte …). Sätze in den Quellen so umschreiben, dass sie allein stehen, danach die Beispielstunden prüfen.
3. **Lücken im Lehrplan Thüringen 2026 (Sachunterricht):** ohne verknüpftes Thema sind Bionik, Partizipation im Umfeld, Nachhaltigkeit im Verkehrsraum, soziale und politische Konflikte.
4. **Freies Zeichenfeld** als Baustein mit einstellbarer Höhe (bisher nur „Abstand“).
5. **Arbeitsblatt-Editor schneller öffnen:** 300 Einzeldateien, gedrosselt rund 8 s.
6. **Lange Themen am Handy** (Gewässer bis 53 000 px): Steckbriefe zugeklappt zeigen.
7. **Leere Abschnitte** (Ideen 3, Differenzierung 9, Typische Fehler 5 Themen): nur aus vorhandenen Quellen füllen, nichts erfinden.
8. **Kleines:** Kopf der Wochenplanung am Handy zu breit; rote Deutsch-Beschriftung in der Planung mit schwachem Kontrast; 126-mal „Das Buch …“ ohne Titel im Text; Filterfeld für die Referendariatsseite.

Nicht geändert, weil Absicht: Aufgabe „Sommerurlaub“ (s43-2) zählt An- und Abreisetag mit (26 Tage).
