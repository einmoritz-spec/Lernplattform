# Meine Schüler: Server und Datenschutz

Cloudflare Worker `lernplattform-schueler` mit eigener D1-Datenbank (Standort EU, `jurisdiction: eu`, nur beim Anlegen einstellbar). Gedacht für Nachhilfeschüler einer einzelnen Lehrkraft, nicht für Schulklassen.

## Ablauf

1. Die Lehrkraft richtet `schueler/` einmal mit dem Einrichtungs-Code ein und legt ein Passwort fest. Dazu gibt es einen Ersatzschlüssel (24 Zeichen), der nur einmal gezeigt wird.
2. Sie lädt einen Schüler ein: Link, QR-Code oder Code mit 12 Zeichen, sieben Tage gültig, für ein Gerät.
3. Das Schülergerät zeigt, was übertragen wird, und verbindet erst nach „Verbinden“. Danach meldet `gemeinsam/fortschritt.js` neue Übungen, offline wird gesammelt.

## Wer kennt was

- **Server:** Zufallskennungen, SHA-256-Werte der Tokens, verschlüsselte Blöcke, Zeitpunkte. Keine Namen, Inhalte, Codes oder Schlüssel. IP-Adressen speichert der Worker nicht, sie dienen nur der Ratelimit-Bindung. Protokolle sind aus.
- **Einladungs-Code:** Daraus entstehen (PBKDF2, 600.000 Runden) die Kennung der Einladung und der Schlüssel des Pakets. Das Paket enthält Geräte-Kennung, Einmal-Token und Raumschlüssel. Beim Verbinden bringt das Gerät ein eigenes Token mit.
- **Hauptschlüssel der Lehrkraft:** zufällig, auf dem Server nur verschlossen, einmal mit dem Passwort und einmal mit dem Ersatzschlüssel. Er öffnet den Schlüsselbund (Namen, Klassen, Raumschlüssel, abgehakte Stunden). Offen liegt er nur im Arbeitsspeicher, nach zehn Minuten Ruhe wird gesperrt.
- **Grenze:** Ein neues Passwort sperrt niemanden aus, der den Hauptschlüssel schon hatte. Bei Verdacht Schüler löschen und neu einladen.

## Löschen

Trennen (Schüler), Gerät entfernen oder Schüler löschen (Lehrkraft) löscht sofort auf dem Server. Der tägliche Cron entfernt abgelaufene Einladungen und alles, was sich 183 Tage nicht gemeldet hat. Auf dem Schülergerät werden Einträge nach 90 Tagen zu Wochensummen. Zugangsdaten und Meldungen kommen nie in Sicherungen (`gemeinsam/sicherung.js`).

## Betrieb

- Ausliefern: `wrangler deploy` in diesem Ordner. Schema: `schema.sql`.
- Secret `EINRICHTUNG`: SHA-256 des Einrichtungs-Codes (Großbuchstaben, ohne Striche). Er gilt nur, solange kein Lehrerkonto besteht.

## Prüfen

```
node --no-warnings schueler/test/server_test.mjs
node schueler/test/auswertung_test.mjs
node --no-warnings schueler/test/ablauf_test.cjs [Bilderordner]
node --no-warnings schueler/test/fremd_test.cjs
node --no-warnings schueler/test/mathe_test.cjs [Bilderordner]
node --no-warnings schueler/test/englisch_test.cjs [Bilderordner]
```

Die letzten vier brauchen Playwright und laufen ganz im Speicher, ohne Netz. Mit Bilderordner legen sie Screenshots ab.

## Anschluss der Fächer

- **Mathe** (`mathe/js/melden.js`): Übungen, Nachhilfe, Klassenarbeiten und der Lernstand. Texte gehen als Klartext mit Formeln in `\( … \)` hinaus, die Lehrerseite zeichnet sie mit KaTeX. „Ganzer Lernstand“ öffnet den Link aus `mathe/js/lernstand.js`.
- **Englisch** (`englisch/js/melden.js`): Übungskarten, Trainer, Vokabeltest, Blitzrunden und Prüfungen. Jede Übungsart gibt bei „Prüfen“ in `falsch` an, was falsch war (`{ i, q, e, r }`), oder meldet einzelne Antworten über `card.melden.antwort(…)`. Richtig zählt nur, was nie falsch war. Von Schreibaufgaben geht nur „geschafft“ hinaus, von Abfragen der eigenen Wortliste nur die Anzahl.
- Ein Gerät meldet nur die Fächer aus seiner Einladung. Kommt ein Fach dazu, braucht es eine neue Einladung. Das Häkchen „Auch schicken, was ich bisher geübt habe“ gilt für jedes Fach, auch wenn es erst später geöffnet wird.
- Eine nur angesehene Musterlösung zählt nicht als gelöste Aufgabe.
