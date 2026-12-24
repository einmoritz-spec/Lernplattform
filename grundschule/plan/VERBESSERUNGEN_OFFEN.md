# Durchsicht der ganzen App (24.12.2026): was noch offen ist

Acht Bereiche wurden im Browser durchgespielt. Klare Fehler sind behoben (Pull Request „Durchsicht der ganzen App“). Offen, nach Nutzen sortiert:

1. **Leere Abschnitte** (Ideen 3, Differenzierung 9, Typische Fehler 5 Themen): nur aus vorhandenen Quellen füllen, nichts erfinden.
2. **Kleines:** Kopf der Wochenplanung am Handy zu breit; rote Deutsch-Beschriftung in der Planung mit schwachem Kontrast; 126-mal „Das Buch …“ ohne Titel im Text; Filterfeld für die Referendariatsseite.

Nicht geändert, weil Absicht: Aufgabe „Sommerurlaub“ (s43-2) zählt An- und Abreisetag mit (26 Tage).

Erledigt danach: Suchtexte der Themen liegen in `daten/index-suche.json` und laden erst mit der Suche; Sätze ohne Bezug in der öffentlichen Fassung umgeschrieben; Baustein „Zeichenfeld“; Lücken im Lehrplan Thüringen 2026 im Sachunterricht (neues Thema Bionik mit vier Stunden, die drei anderen Punkte mit vorhandenen Themen verknüpft); Editor öffnet bei langsamem Netz (1,6 Mbit/s) nach 12 statt 21 s; lange Themen am Handy gekürzt (längste Seite 14 000 statt 47 500 px).

**Warum der Editor schneller öffnet:** Der Offline-Vorrat pausiert, solange der Editor lädt (`vorrangFuer` in `gemeinsam/offline.js`), und Noto und die Lautbilder-Schrift kommen nur vorab, wenn das Blatt sie braucht. Ein neuer Baustein mit `font-family="Noto"` oder `"GSB"` gehört deshalb in `MIT_NOTO` oder `MIT_GSB` in `js/blatt/kern.js`.

**Handy (bis 700 px):** Sachinfos ab 5000 Zeichen und vier Unterthemen zeigen nur Überschriften (`siKlappen` in `js/app.js`), der Arten-Browser zeigt zuerst 24 Arten (`TEIL` in `js/artenbrowser.js`).

**Regel für Themen mit Heftbelegen:** Jeder Satz mit eigenem Beleg muss allein verständlich sein, denn `tools/hefte_trennen.py` streicht den Satz davor, wenn er nur auf einem Heft beruht. Also kein „Dagegen hilft“, „Eine solche“, „sie“ ohne Bezugswort.
