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
