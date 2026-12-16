# Lernplattform

Mathe, Englisch und Grundschule unter einer Adresse. Oben links wechselt der kleine Pfeil neben dem Logo das Fach.

| Ordner | Inhalt |
|---|---|
| `mathe/` | Mathe-Lernplattform Gymnasium (früher LernappMathe), Doku in `mathe/docs/`, Tests: `cd mathe && node tests/alle.js` |
| `englisch/` | Englisch-Lernapp Klasse 5–12 (früher LernappEnglisch), Dateiliste/Suchindex neu bauen: `cd englisch && node tools/index.mjs` |
| `grundschule/` | Themenportal Grundschule (früher Grundschulportal) |
| `gemeinsam/` | Fach-Auswahl (`fachwahl.js`, `fachwahl.css`) für alle Fächer |

- Die Startseite `index.html` öffnet das zuletzt benutzte Fach (Standard: Mathe).
- Jede geteilte Adresse enthält den Fach-Ordner, ein geteilter Link öffnet also immer das richtige Fach.
- Ein gemeinsamer Service Worker (`sw.js`) und ein gemeinsames Manifest – die installierte App kann zwischen den Fächern wechseln.
- Gespeicherte Daten bleiben getrennt: `mathe:…`, `gsp.…`, `lae.…`.

**Starten:** GitHub Pages (Settings → Pages → Branch `main`, Ordner `/`).

## Sichern & Laden

`gemeinsam/sicherung.js` + `sicherung.css` (in allen Fächern im Menü: Sichern & Laden; gleicher Dialog, Teilen über das Teilen-Menü des Geräts) schreibt alle Daten des Geräts in eine JSON-Datei: komplettes `localStorage` (alle Fächer) und alle IndexedDB-Datenbanken (Arbeitsblätter, eigene Bausteine, hochgeladene PDFs als Base64). Läuft automatisch über alles – neue Speicher-Schlüssel oder Datenbanken müssen nicht eingetragen werden. Laden ersetzt die Daten des Geräts und lädt die Seite neu.

**Nur dieses Fach:** Schalter im Dialog (aus den Englisch-Einstellungen heraus schon an). Sichern nimmt dann nur die Daten des Fachs (`FAECHER` in `sicherung.js`: Präfixe `mathe:`/`ableiten:`, `lae.`/`englishApp`, `gsp.` und bei Grundschule die Datenbanken `gsp-arbeitsblatt`, `grundschulportal`), Laden ersetzt nur dieses Fach – auch aus einer Gesamtsicherung. Ist das Gerät auf ein Fach gesperrt (`lernplattform:nur`), gilt das immer, der Schalter fehlt. Neue Speicher-Schlüssel eines Fachs brauchen eines dieser Präfixe. Alte Englisch-Sicherungen (`englisch-fortschritt-….json`) lassen sich weiter laden.

## Teilen

`gemeinsam/teilen.js` + `teilen.css` (Mathe und Grundschule: Menü → Teilen, Englisch: Einstellungen → Teilen; gleicher Dialog). Link mit QR-Code, wahlweise
- **Nur dieses Fach:** `<fach>/?nur=<fach>` – das Empfänger-Gerät merkt sich `lernplattform:nur`; andere Fächer und die Startseite leiten auf dieses Fach um, der Pfeil zum Fachwechsel fehlt (`gemeinsam/fachwahl.js`). Ein neuer Nur-Link stellt auf ein anderes Fach um.
- **Ganze Lernplattform:** `<fach>/` – hebt eine bestehende Sperre nicht auf.

Auf einem gesperrten Gerät brauchen „Ganze Lernplattform“ und das Ausschalten von „Dieses Gerät nur für …“ den Code (steht nirgends in der App, `CODE` in `teilen.js`). Die Sperre wird nicht mitgesichert und beim Laden einer Sicherung nicht aufgehoben. In der Windows-App zeigt der Link auf GitHub Pages.

## Offline

- `sw.js` beantwortet Anfragen erst aus dem Netz (nach 7 s oder ohne Netz aus dem Vorrat); Englisch wie bisher aus dem eigenen Vorrat.
- `gemeinsam/offline.js` (in allen drei Fächern eingebunden) legt den Vorrat an. Die Dateiliste kommt aus der GitHub-API (`git/trees/main`), geladen wird nur, was sich geändert hat (Git-Prüfsumme). Keine Liste von Hand pflegen.
- Pakete: **Grundlagen** automatisch (Mathe, Grundschule mit Arbeitsblatt-Editor, Daten, Schriften, kleine Bildordner), **Bilder** (`grundschule/bilder/` material, zeitschriften, sachunterricht, schulgarten, praxis) und **Bücher** (`grundschule/literatur/*.pdf`) nur per Schalter unter Grundschule → Menü → Offline. Neue große Bildordner in `GROSSE_BILDER` eintragen.
