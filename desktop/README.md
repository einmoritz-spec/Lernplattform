# Windows-Fassung (exe)

Neu bauen (in einer Linux-Umgebung mit Node, `rsvg-convert` und ImageMagick; Wine wird für den Installer gebraucht: `apt-get install -y --no-install-recommends wine wine64`):

```bash
bash desktop/bauen.sh            # Version automatisch aus Datum/Uhrzeit
bash desktop/bauen.sh 1.2.0      # oder fest
```

Ergebnis (ca. 20 Minuten, Inhalt jedes Mal frisch aus dem Repo):
- `desktop/dist/Lernplattform-Setup-<Version>.exe` – Programm und alle Inhalte außer den Grundschul-Bildern
- `desktop/dist/Lernplattform-Bilder-<Version>.zip` – `grundschule/bilder`, entpackt der Installer selbst (Windows-`tar.exe`)

Zwei Dateien, weil jede unter 400 MB bleiben muss (Chat-Versand max. 500 MB, Ablage direkt auf seinem PC max. 400 MB). Beide in denselben Ordner legen, nur die Setup-exe starten. Liefern: beide per SendUserFile schicken und mit device_commit_files in seinen Downloads-Ordner legen.

## Was die exe kann (Vorgaben, nicht ändern)

- Alle drei Fächer (Mathe, Englisch, Grundschule) mit Fach-Dropdown, alles offline aus der App (`app://lernplattform/`).
- Echtes Vollbild ohne Titelleiste, nirgends sichtbare Scrollleisten (CSS wird in jede Seite eingefügt), Menüpunkt „Offline“ ausgeblendet.
- Geteilte Links werden beim Kopieren auf `https://einmoritz-spec.github.io/Lernplattform/` umgeschrieben.
- Tasten: F5 neu laden, Strg +/−/0 Zoom, Alt+F4 schließen. Externe Links öffnen im Browser, Downloads mit Speichern-Dialog.
- Installer: normaler NSIS-Assistent auf Deutsch, **nur für den Benutzer** (keine Admin-Rechte, kein `elevate.exe`), Desktop- und Startmenü-Verknüpfung, steht unter Einstellungen › Apps und lässt sich dort normal deinstallieren. Gespeicherte Daten (Blätter, Lernstand) bleiben bei Deinstallation/Update erhalten.
- Eine neue Version mit höherer Versionsnummer ersetzt die alte beim Installieren (gleiche `appId`).
- Symbol und Programm-Infos der exe setzt `exe-infos.js` (resedit).

## Unsigniert – Smart App Control

Die exe ist nicht signiert. Ist unter Windows 11 **Smart App Control** an, blockiert Windows sie („Ein Teil dieser App wurde blockiert“) – auch den Deinstaller. Eine Ausnahme pro App gibt es nicht. Wege:

1. Smart App Control ausschalten (Windows-Sicherheit › App- & Browsersteuerung › Smart App Control). Lässt sich mit aktuellen Windows-Updates später wieder einschalten.
2. Code-Signatur-Zertifikat kaufen und die exe signieren (dann `signAndEditExecutable` und Signatur in `package.json` ergänzen).

SmartScreen fragt beim ersten Start trotzdem einmal: „Weitere Informationen“ › „Trotzdem ausführen“.

## Schnelltest ohne Windows

`main.js` lässt sich unter Linux mit `xvfb-run node_modules/.bin/electron --no-sandbox .` starten (nach `bauen.sh` liegt der Inhalt in `desktop/web/`).
