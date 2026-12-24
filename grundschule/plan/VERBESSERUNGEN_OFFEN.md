# Durchsicht der ganzen App (24.12.2026): was noch offen ist

Acht Bereiche wurden im Browser durchgespielt. Klare Fehler sind behoben (Pull Request „Durchsicht der ganzen App“). Offen, nach Nutzen sortiert:

1. **Lücken im Lehrplan Thüringen 2026 (Sachunterricht):** ohne verknüpftes Thema sind Bionik, Partizipation im Umfeld, Nachhaltigkeit im Verkehrsraum, soziale und politische Konflikte.
2. **Arbeitsblatt-Editor schneller öffnen:** 300 Einzeldateien, gedrosselt rund 8 s.
3. **Lange Themen am Handy** (Gewässer bis 53 000 px): Steckbriefe zugeklappt zeigen.
4. **Leere Abschnitte** (Ideen 3, Differenzierung 9, Typische Fehler 5 Themen): nur aus vorhandenen Quellen füllen, nichts erfinden.
5. **Kleines:** Kopf der Wochenplanung am Handy zu breit; rote Deutsch-Beschriftung in der Planung mit schwachem Kontrast; 126-mal „Das Buch …“ ohne Titel im Text; Filterfeld für die Referendariatsseite.

Nicht geändert, weil Absicht: Aufgabe „Sommerurlaub“ (s43-2) zählt An- und Abreisetag mit (26 Tage).

Erledigt danach: Suchtexte der Themen liegen in `daten/index-suche.json` und laden erst mit der Suche; Sätze ohne Bezug in der öffentlichen Fassung umgeschrieben; Baustein „Zeichenfeld“.

**Regel für Themen mit Heftbelegen:** Jeder Satz mit eigenem Beleg muss allein verständlich sein, denn `tools/hefte_trennen.py` streicht den Satz davor, wenn er nur auf einem Heft beruht. Also kein „Dagegen hilft“, „Eine solche“, „sie“ ohne Bezugswort.
