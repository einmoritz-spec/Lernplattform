# Wortschatz der Themen – Vorgehen und Format

Ziel: Zu jedem Thema ein gründlicher, belegter Fachwortschatz. Er erscheint auf der Themenseite als kleiner
Wortschatz-Browser und im Gesamtbrowser (Burger-Menü „Wortschatz“, zusammen mit den Grammatik-Fachbegriffen).

## Format (Abschnitt `## Wortschatz` in `inhalte/<fach>/<thema>.md`)

```
## Wortschatz
### Körperbau
- der Bürzel: Schwanzansatz des Vogels; dort sitzt die Bürzeldrüse, deren Fett das Gefieder wasserdicht macht [[tpw 47]]
- der Schnabel: … [[tpw 46]]
### Nahrung
- gründeln: mit dem Vorderkörper unter Wasser nach Nahrung suchen, der Hinterleib ragt heraus [[tpw 68]]
- die Gründelente: … [[tpw 68]] {bild: sachunterricht/tpw/voegel/stockente-a.webp}
```

- Eine Zeile pro Wort: `- Wort: Erklärung [[werk S.]]`. Nomen **immer mit Artikel** (der/die/das), Verben im Infinitiv, Adjektive in der Grundform.
- Gruppen mit `### Name`, sobald es mehr als etwa 8 Wörter sind (2–6 sinnvolle Gruppen, Reihenfolge wie die Sache aufgebaut ist).
- Beleg: dieselben Kürzel wie im Thema (`[[tpw 68]]`, `[[gsg 136]]`, `[[gsm-2024-1 9]]` …). Die Seite muss die Stelle sein, an der das Wort im Thema belegt ist.
- Nur wenn ein Wort für das Thema wirklich gebraucht wird und in keiner Quelle des Themas steht: `[[ohne Beleg]]` dahinter.
- Optional `{bild: pfad}` (Pfad ohne `bilder/`, Bild muss im Thema vorkommen). Ohne Angabe nimmt der Build ein Themenbild, dessen Titel genau das Wort ist.
- Optional `{mz: die Mehrzahl}`, wenn das Duden-Grundschulwörterbuch das Wort nicht hat und die Mehrzahl wichtig ist.
- Artikel, Silbentrennung und Mehrzahl ergänzt der Build automatisch aus dem Duden-Grundschulwörterbuch.

## Inhaltliche Regeln (Moritz' Vorgaben)

1. **Nichts Ausgedachtes.** Die Erklärung kommt aus dem belegten Inhalt des Themas (Sachinfo, Steckbriefe, Tabellen,
   Typische Fehler …) – möglichst nah am Wortlaut der Quelle, sinngleich, nie vereinfacht-falsch. Keine eigenen Fakten hinzufügen und keine Erklärung selbst formulieren: Erklärt der Text ein Wort nicht, kommt es nicht in den Wortschatz.
2. Fachlich richtig und vollständig: keine Verkürzungen, die falsch werden (Beispiel: nicht „fünf Sinne“).
3. Ein Wort gehört hinein, wenn es ein **Fachbegriff des Themas** ist, den Kinder der angegebenen Klassen lernen
   oder die Lehrkraft im Unterricht braucht (fett gedruckte Begriffe, Tabellenköpfe, Lehrplan-Fachwortschatz).
   Kein reines Lehrerwissen ohne Grundschulbezug (z. B. Fachtermini der Didaktik nur in Deutsch-Didaktik-Themen, wo sie Thema sind).
4. Gründlich: typische Themen ~12–30 Wörter, kleine Themen weniger – nichts erzwingen, keine Masse.
5. Ein Wort pro Zeile (keine Listen wie „Notruf, fünf W, Leitstelle“ – jedes einzeln).
6. Mathe: Fachbegriffe in der Form, wie sie der Lehrplan/die Literatur nennen (z. B. „der Summand“, „die Summe“).
   Deutsch: in Grammatik-Themen die Begriffe so, wie der Duden sie nennt (Fachbegriff und deutsche Bezeichnung).
7. Keine Kindernamen (Datenschutz), keine Drive-Links.
