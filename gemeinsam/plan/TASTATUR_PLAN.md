# Bildschirmtastatur – Design und Plan

Stand 17. Dez. 2026 · Entscheidung nach gerenderten Entwürfen (Varianten A „Schlicht“, B „Mit Lückenleiste“, C „Navy“).

## Ziel und Warum

Eigene Bildschirmtastatur für Touch-Geräte (OnePlus Nord, kleines Samsung-Tablet, auch iPhone/iPad), zuerst im Englischbereich.
Die Android-Tastatur ist zu groß, verdeckt die Aufgabe und zeigt Wortvorschläge, die Lösungen verraten.
Am PC mit echter Tastatur ändert sich nichts.

## Entscheidungen

- **Aussehen:** hell im Stil der Karten (Variante B), Navy (Variante C) als Einstellung „Aussehen“.
- **Sprungleiste ‹ ›** (vorige/nächste Lücke, Zähler, ⌄ Einklappen) nur, wenn die Übung mehrere Felder hat
  (Gruppe = nächste `.card`, `.dialog`, `[data-tastatur-gruppe]`, `form`). Sonst schmale Fassung: nur Tasten mit kleinem Griff ⌄.
- **Belegungen:** QWERTY Englisch, QWERTZ Deutsch mit ä ö ü (Felder mit `data-tastatur="de"`), Zahlen- und Zeichenebene,
  Ziffernblock (`data-tastatur="ziffern"` oder `inputmode="numeric|decimal"`, für Mathe). Suchfelder und deutsche Felder bekommen eine EN/DE-Taste.
- **Langes Drücken:** Varianten (é è ê ë, ä, ß, ’ “ ” „, … ? !, – —); Finger zur Auswahl schieben.
- **Löschen halten:** erst zeichenweise, dann wortweise. **Leertaste wischen:** Schreibmarke verschieben.
- **Enter:** schickt ein echtes Enter-Ereignis ans Feld (vorhandene Logik „nächste Lücke / Prüfen“ greift).
  Symbol: ↵ Zeile (textarea), → weiter, ✓ fertig/prüfen, Lupe (Suche). Reagiert die Seite nicht, springt Enter selbst weiter bzw. schließt.
- **Großbuchstabe am Satzanfang:** nur in Freitextfeldern (textarea), abschaltbar, standardmäßig an.
- **Keine Autokorrektur, keine Wortvorschläge.**
- **Native Tastatur aus** über `inputmode="none"` (Chrome, Samsung Internet ab 9, iOS ab 13); Schreibmarke, Markieren, Kopieren/Einfügen bleiben beim Browser.
- **Öffnen** nur nach Antippen eines Feldes oder wenn sie schon offen ist (kein Aufspringen bei automatischem Fokus).
- **Sichtbarkeit:** `html.lpt-offen`, `--lpt-h`; Seite bekommt unten Platz, aktives Feld bzw. Schreibmarke rückt in den freien Bereich;
  Reiterleiste am Handy weicht, bei wenig Höhe (`html.lpt-eng`) auch die Kopfzeile; Dialoge werden gekürzt.
- **Zurück-Geste** schließt zuerst die Tastatur (eigener Verlaufseintrag).
- **Echte Tastatur:** erster echter Tastendruck → Bildschirmtastatur tritt zurück, Systemverhalten kommt wieder,
  kleiner Tastatur-Knopf unten rechts holt sie zurück (gilt für die Sitzung).
- **Einstellungen** (`localStorage` `lernplattform:tastatur`, gerätebezogen, für alle Fächer):
  an/aus (Standard: an bei Touch als Hauptzeiger, sonst aus), Großbuchstabe am Satzanfang, Vibration (nur wo möglich, Standard aus),
  Aussehen hell/Navy, Größe klein/mittel/groß.
- **Größe automatisch:** Tastenhöhe nach Gerät/Ausrichtung, höchstens ~42 % der Höhe.
- **Farben:** Akzent und Hauptfarbe vom Fach (Englisch Gelb/Navy), dunkler Modus automatisch, wo das Fach einen hat.
- **App-Symbole:** jedes Fach eigenes Manifest (Name, Logo als PNG 192/512 + maskable); Bereich bleibt die ganze Lernplattform,
  damit der Fachwechsel in der installierten App bleibt.

## Nicht-Ziele

Wortvorschläge, Autokorrektur, Wischtippen, Sprachdiktat, Emoji. Mathe/Grundschule binden die Tastatur später ein.

## Dateien

| Datei | Aufgabe |
|---|---|
| `gemeinsam/tastatur-belegung.js` | Belegungen und Langdruck-Varianten (`window.TastaturBelegung`) |
| `gemeinsam/tastatur.js` | Felderkennung, Öffnen/Schließen, Tippen, Gesten, Sichtbarkeit, Hardware, Zurück, Einstellungen (`window.Bildschirmtastatur`) |
| `gemeinsam/tastatur.css` | Aussehen, Größen, Animation |
| `gemeinsam/tools/tastatur_pruefen.py` | Prüfung mit Playwright (Touch, Handy/Tablet hoch/quer) |
| `englisch/…` | Einbindung, Einstellungen, Feldsprachen, Kopf-/Reiterleiste, Dialoge |
| `*/manifest.webmanifest`, Symbole | eigenes App-Symbol je Fach |

## Schnittstelle

```js
Bildschirmtastatur.start({
  sprache: 'en',                 // Standard-Belegung
  akzent: '#ffc845', akzentText: '#1b1f27', haupt: '#1b2b4f', hauptText: '#fff',
  dunkel: () => false,           // dunkler Modus des Fachs
  oben: () => px,                // Unterkante fester Kopfleisten (sichtbarer Bereich beginnt darunter)
});
Bildschirmtastatur.einstellungen()   // {an, gross, vibration, aussehen, groesse}
Bildschirmtastatur.setze(name, wert)
Bildschirmtastatur.verfuegbar        // Touch-Gerät?
Bildschirmtastatur.kannVibrieren
```

Feld-Attribute: `data-tastatur="de|en|mix|ziffern|aus"`, `enterkeyhint`, `data-tastatur-gruppe` (Container).

## Aufgaben

1. Prüfskript mit den Szenarien unten anlegen (schlägt zuerst fehl).
2. Belegung + Tastatur + CSS bauen, bis die Szenarien laufen.
3. Englisch einbinden (Skripte, Einstellungen, deutsche Felder, CSS für Kopf-/Reiterleiste und Dialoge, `sw.js`, `ui.json`, Dateiliste).
4. Manifeste und Symbole je Fach.
5. Alles per Screenshot prüfen (Handy, Tablet hoch/quer, lange Texte, Markieren, Löschen, Feldwechsel), README, Commit, Push.

## Prüf-Szenarien

Lücken tippen + Enter springt weiter, letzte Lücke prüft · Sprungleiste ‹ › und Zähler · schmale Fassung bei Einzelfeld ·
Shift einmal/fest · Großbuchstabe nach „. “ in textarea · Löschen einzeln, gehalten, wortweise · Langdruck é ·
Leertaste wischen verschiebt Schreibmarke · Tippen mitten im Wort · Markierung wird ersetzt · langer Text: Schreibmarke sichtbar ·
Feld unten am Rand wird sichtbar · echte Taste → Tastatur weg, Knopf holt sie zurück · Zurück schließt Tastatur ohne Seitenwechsel ·
Einstellung aus → kein `inputmode` · PC ohne Touch → aus · Vokabeltest Deutsch → QWERTZ · Suche: tippen + Enter öffnet Treffer ·
Querformat: Kopfzeile weicht und kommt zurück · Zahlen/Zeichen · Wortliste hinzufügen · kein ungewolltes Öffnen bei automatischem Fokus.
