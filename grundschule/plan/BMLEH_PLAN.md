# BMLEH-Fibeln und Material einarbeiten – Umsetzungsplan

> **Für die Umsetzung (Sonnet):** Aufgabe für Aufgabe abarbeiten, Häkchen `- [ ]` → `- [x]` setzen und nach jeder Aufgabe committen und pushen. Vorher `grundschule/plan/FACHBUCH_VORGEHEN.md` lesen: Dort stehen die Grundsätze, die hier überall gelten. Bei Unklarheiten bei Moritz nachfragen, statt etwas zu erfinden.

**Ziel:** 21 kostenlose Broschüren und Materialien des Bundeslandwirtschaftsministeriums (BMLEH/BMEL) so ins Grundschulportal einbauen, dass Moritz Sachunterricht und Schulgarten direkt damit planen kann. Die Themen sollen fachlich belegt sein (S.-Verweise), jede Art bekommt einen Steckbrief, Originalseiten lassen sich als Pop-up öffnen und drucken, dazu kommen wenige, aber ergiebige Arbeitsblatt-Bausteine.

**Architektur:** Die Original-PDFs liegen im Repo (frei verteilbare Ministeriumsbroschüren). `[[<kürzel> S]]`-Verweise öffnen sie an der richtigen Seite. Druckfertige Materialien (Karten, Spiele, Arbeitsblätter, Poster) werden wie beim Materialband als Einzel-PDF + WebP ausgeschnitten und als Pop-up gezeigt. Die Themen-Markdowns bekommen neu den Block `:::steckbrief`. Bild-Wort-Bausteine nutzen `AB.bildsatz(...)` aus `js/blatt/bausteine-bild.js`.

**Technik:** Python 3 (`tools/build.py`, `tools/fachbuch/*`), Vanilla-JS (`js/app.js`, `js/blatt/*`), poppler (`pdftotext`, `pdfimages`, `pdftoppm`), `qpdf`, Playwright für Screenshots.

**Entscheidung:** Moritz hat den Entwurf am 14.12.2026 freigegeben („Sieht gut aus“).

## Ansätze (erwogen)

| Ansatz | Vorteil | Nachteil | Wahl |
|---|---|---|---|
| **A: Themen überarbeiten + Steckbrief-Karten + Original-Pop-ups + wenige Bild-Bausteine** | nutzt die Stärken der Fibeln (Steckbriefe, Zeichnungen, druckfertige Materialien), passt zur Schulgarten-Vorlage | viel Inhaltsarbeit | ✔ gewählt |
| B: nur Literaturliste + S.-Verweise | schnell | Bilder und Materialien bleiben ungenutzt, Themen bleiben unbelegt | ✘ |
| C: jede Fibel als eigenes „Buch“ mit Lese-Ansicht | sehr vollständig | Inhalte doppelt, keine Verbindung zu den Themen, widerspricht „gut sortiert statt lange Scrollseite“ | ✘ |

## Quellen und Kürzel

Seitenzahl im Heft = PDF-Seite (Versatz 0, bei allen Fibeln geprüft). Ablage: Link auf das Original bei bmleh.de (`https://www.bmleh.de/SharedDocs/Downloads/DE/Broschueren/<Name>.pdf?__blob=publicationFile`, Seiten geprüft identisch); im Repo nur noch bfp, htp, zgtas, zgtbb unter `grundschule/literatur/bmleh/<kürzel>.pdf`. Zum Bearbeiten mit den Tools das PDF von dort herunterladen. Früher: `grundschule/literatur/bmleh/<kürzel>.pdf` (Quelle: `/mnt/user-data/uploads/<präfix>-<name>.pdf`; ist der Upload weg, Moritz um erneutes Hochladen bitten).

| Kürzel | Werk | S. | Ziel im Portal |
|---|---|---|---|
| `wf` | Die kleine Waldfibel – Entdecke den Wald | 96 | SU wald, baeume |
| `wfe` | Die kleine Waldfibel in einfacher Sprache | 56 | Differenzierung wald/baeume |
| `wb` | Unsere Waldbäume – Wissenswertes zur Posterserie | 96 | SU baeume, wald (Lehrerwissen, grüne Kästen = Forstwirtschaft) |
| `wbp` | Posterserie Waldbäume (Eiche, Kiefer, Fichte, Buche, Tanne, Kirsche, Stockwerke) | 7 | Material-Pop-ups baeume/wald |
| `tiw` | Ein Tag im Wald – Ideen für den Waldbesuch | 32 | SU wald: Unterrichtsgang, Spiele, Waldregeln |
| `wkk` | Wald-Klammerkarten | 6 | Material + Spiele wald |
| `wdo` | Wald-Dominospiel | 8 | Material + Spiele wald |
| `whb` | Wald-Herbarium (Blattalbum) | 6 | Material + Versuch baeume |
| `gwf` | Die kleine Gewässerfibel – Entdecke das Wasser | 92 | SU gewaesser, **neu** meer-kueste |
| `gaf` | Die kleine Gartenfibel – Entdecke den Garten | 80 | Schulgarten (mehrere), SU wiese/voegel/insekten |
| `bfp` | Bienenfreundliche Pflanzen – Lexikon | 48 | Schulgarten nuetzlinge, blumen-zierpflanzen; SU insekten-bienen |
| `laf` | Die kleine Landfibel – Entdecke die Landwirtschaft | 96 | **neu** landwirtschaft, SU nutzpflanzen |
| `lef` | Die kleine Leckerfibel – Entdeckt, wie's schmeckt | 64 | SU ernaehrung, nutzpflanzen |
| `htf` | Die kleine Tierfibel – Entdecke die Haustiere | 60 | SU haustiere (umbenannt aus haus-nutztiere) |
| `hta` | Arbeitsheft Haustiere (Kl. 3–6) | 8 | Material haustiere |
| `htp` | Tierfibel-Poster Hund + Katze (2 Dateien → 1 Material, 2 Seiten) | 2 | Material haustiere |
| `zgt` | Zu gut für die Tonne – Material für Lehrkräfte Kl. 3–6 | 16 | **neu** lebensmittel-wertschaetzen |
| `zgtab` | Zu gut für die Tonne – Arbeitsblattheft Kl. 3–6 | 9 | Material lebensmittel-wertschaetzen |
| `zgtas` | Zu gut für die Tonne – Ausschneidebogen | 1 | Material |
| `zgtbb` | Zu gut für die Tonne – Bastelbogen „Was gehört wohin?“ | 2 | Material |

Herausgeber: Bundesministerium für Landwirtschaft, Ernährung und Heimat (BMLEH), Berlin, bzw. bei älteren Heften BMEL. Jahr aus dem Impressum (letzte Seite) übernehmen.

## Globale Vorgaben (gelten für jede Aufgabe)

- Alle Grundsätze aus `FACHBUCH_VORGEHEN.md`: belegt statt erfunden, `[[ohne Beleg]]` für eigene Zusätze, Belege gebündelt hinter `###`-Überschriften, Material nie nachbauen, keine Personenfotos, keine Drive-Links, alles auf Deutsch, „S.“ statt „Seite“.
- Die Fibeln sind Kinderbroschüren mit **Steckbrief-Zahlen** (Höhe, Alter, Anteil am Wald …): nur übernehmen, wenn sie dort stehen. Weichen zwei BMLEH-Hefte voneinander ab (z. B. `wf` und `wb`): kein Kinder-Steckbrief zu diesem Wert, Eintrag in die Unsicherheitenliste.
- Vorwort und Grußwort des Ministers nie übernehmen.
- Schon vorhandene Aussagen in den Themen: Status wie beim Schulgarten-Buch – **belegt** (Verweis dazu), **korrigiert** (nach Fibel berichtigt), **ergänzt**, **ohne Beleg** (markieren, nicht löschen; die Liste geht am Ende an Moritz).
- Bilder: freigestellte Zeichnungen aus den PDFs (`pdfimages -png` holt die Rasterbilder samt Maske) → WebP über `python3 tools/webp.py`. Nie mit Rahmen, Bildunterschrift oder Textresten. Benennung: `bilder/sachunterricht/<thema>/<art>.webp` bzw. `bilder/schulgarten/<thema>/<art>.webp`, Kleinbuchstaben, Umlaute ausgeschrieben (`eichhoernchen.webp`).
- Lehrkraft-Wissen (Forstwirtschaft, Fangmethoden, Zahlen) → Sachinfo. Kinder-Aufgaben nur mit Grundschulbezug.
- Kinderaufgaben-Bausteine nur nach den Vorgaben in `FACHBUCH_VORGEHEN.md` Schritt 6 (inkl. „Erstes als Beispiel ausfüllen“, eigene Inhalte möglich, Lösung automatisch).
- Screenshots: jede geänderte Themenseite und jeden neuen Baustein per Playwright prüfen (auch mit eingeklappter Seitenleiste und am Handy), Screenshots an Moritz schicken.
- Commits ohne Co-Author- oder Claude-Zeilen. Pushen ist erlaubt.

## Worauf bei der Prüfung besonders achten

1. **Materialschlüssel-Kollision**: Ein neuer Verweis `[[mat wkk:1]]` darf nie das Schulgarten-Material „1“ öffnen, und alle alten `[[mat 1.2]]` müssen weiter funktionieren. → Test in Aufgabe 1.
2. **S.-Verweis ohne lokale Datei**: Bei den BMLEH-Kürzeln öffnet der Link immer das PDF aus dem Repo an der richtigen Seite, auch ohne „Buch hinterlegen“. → Test in Aufgabe 1.
3. **Steckbrief ohne Bild oder mit fehlenden Feldern**: Die Karte darf keine leeren Zeilen und keinen kaputten Bildplatz zeigen. → Test in Aufgabe 2.
4. **Umbenennung haus-nutztiere**: Alte Links, Merkliste-Einträge und Perspektivrahmen-/Lehrplan-Verknüpfungen auf `haus-nutztiere` dürfen nicht ins Leere laufen. → Weiterleitung + Test in Aufgabe 8.
5. **Repo-Größe**: Die Original-PDFs bringen ca. 140 MB mit. Vor dem Push die Größe der Pages-Seite prüfen (`du -sh .` < 900 MB, sonst Moritz fragen). → Schritt in Aufgabe 1.

---

## Aufgabe 1: Quellen allgemein machen (Kürzel, PDFs im Repo, Material je Buch)

Schließt den offenen Punkt aus `FACHBUCH_VORGEHEN.md` („Buchkürzel im Materialschlüssel“).

**Dateien:**
- Neu: `grundschule/literatur/bmleh/*.pdf` (20 PDFs nach der Kürzeltabelle; `htp.pdf` = Hund- und Katzenposter mit `qpdf --empty --pages hund.pdf katze.pdf -- htp.pdf` zusammengefügt)
- Ändern: `grundschule/daten/literatur.json`, `grundschule/tools/build.py`, `grundschule/js/app.js`, `grundschule/tools/fachbuch/material_seite.py`, `material_mehrseitig.py`, `grundschule/plan/FACHBUCH_VORGEHEN.md`
- Test: `grundschule/tools/test/test_quellen.py`

**Schnittstellen:**
- Erzeugt: Markdown-Syntax `[[<id> <seiten>]]` für **jede** `id` aus `literatur.json` (z. B. `[[wf 12–13]]`); `[[mat <nr>]]` = Schulgarten-Materialband (bleibt so); `[[mat <id>:<nr>]]` = Material eines anderen Werks (z. B. `[[mat wkk:1]]`).
- Erzeugt: `material.json`-Schlüssel `"<id>:<nr>"` für neue Werke (alte Schlüssel `"1.1"` usw. bleiben unverändert); Datei `bilder/material/<id>-<nr>.pdf/.webp`.
- Erzeugt: `literatur.json`-Feld `"pdf": "literatur/bmleh/<id>.pdf"` (PDF liegt im Repo) und `"reihe": "bmleh"` (für die Gruppierung im Info-Fenster).
- Erzeugt: Skriptaufruf `material_seite.py <buch-id> <nr> <pdf> <seite> "<titel>"` und `material_mehrseitig.py <buch-id> <nr> <pdf> <von>-<bis> "<titel>"` (bisher implizit `lkbm`; ohne neues Argument bleibt das alte Verhalten).

- [ ] **Schritt 1: Test schreiben** `tools/test/test_quellen.py` (pytest, importiert `build.inline`):

```python
from build import inline
def test_alter_verweis_bleibt():
    assert 'data-buch="lkb|23"' in inline("[[lkb 23]]")
    assert 'data-buch="lkbm|1.2"' in inline("[[mat 1.2]]")
def test_neues_kuerzel():
    h = inline("[[wf 12–13]]")
    assert 'data-buch="wf|12"' in h and ">S. 12–13<" in h
def test_material_mit_kuerzel():
    h = inline("[[mat wkk:1]]")
    assert 'data-buch="mat|wkk:1"' in h and "lkbm" not in h
def test_unbekanntes_kuerzel_bleibt_text():
    assert "[[xyz 3]]" in inline("[[xyz 3]]")
```

- [ ] **Schritt 2:** `cd grundschule/tools && python3 -m pytest test/test_quellen.py -q` → 3 FAIL (`test_alter_verweis_bleibt` grün).
- [ ] **Schritt 3: `quelle()` in `build.py` verallgemeinern.** Erlaubte Kürzel = alle `id` aus `daten/literatur.json` (beim Start einlesen). Hinweistext `data-tip` = Feld `kurz` des Werks. Unbekanntes Kürzel → Text unverändert lassen und in `FEHLER` melden.
- [ ] **Schritt 4:** Tests laufen lassen → 4 PASS.
- [ ] **Schritt 5: `app.js` anpassen.** `buchOeffne(id, ref)`: `id === "mat"` → `matBlatt(ref)` mit Schlüssel `ref` (z. B. `wkk:1`); hat das Werk `pdf`, ohne lokale Datei `window.open(b.pdf + "#page=" + buchSeite(b, ref))`. `literaturHtml()`: Werke mit `pdf` zeigen „Öffnen“ statt „Buch hinterlegen“ und sind unter der Zwischenüberschrift „Broschüren des Bundeslandwirtschaftsministeriums“ gruppiert. Den Klick-Handler bei `app.js:289` (`data-buch^="lkbm|"`) auf `mat|` mit erweitern.
- [ ] **Schritt 6: PDFs ablegen und Werke eintragen.** Alle 20 Einträge nach der Kürzeltabelle in `literatur.json` (`fach`: `sachunterricht` oder `schulgarten`; `bfp` und `gaf` → `schulgarten`). Danach `du -sh /home/claude/lernplattform` (< 900 MB, siehe Prüfpunkt 5).
- [ ] **Schritt 7: Prüfen im Browser:** Server starten, Info-Fenster → Literatur fotografieren; einen Testverweis `[[wf 12]]` temporär in `wald.md` → Klick öffnet `wf.pdf#page=12` (Ahorn). Testverweis wieder entfernen.
- [ ] **Schritt 8:** `FACHBUCH_VORGEHEN.md`, Abschnitt „Offener Punkt“ ersetzen durch die neue Syntax (`[[<id> S]]`, `[[mat <id>:<nr>]]`, Skriptargument `<buch-id>`).
- [ ] **Schritt 9: Commit + Push** `Quellen: beliebige Werke, Material je Buch, BMLEH-Broschüren im Repo`.

## Aufgabe 2: Steckbrief-Karten

**Dateien:** Ändern `tools/build.py`, `css/*.css` (Datei, in der `.lp-blatt`/`.karte` gestaltet sind), Test `tools/test/test_steckbrief.py`

**Schnittstellen:**
- Erzeugt: Markdown-Block (in jedem Abschnitt erlaubt, vorgesehen für den neuen Abschnitt `## Steckbriefe`):

```
:::steckbrief Ahorn [[wf 12–13]]
bild: sachunterricht/wald/ahorn.webp
gruppe: Laubbäume
Lebensalter: bis 600 Jahre
Höhe: 30 bis 35 m
Erkennen: handförmig gelappte Blätter, geflügelte Früchte („Nasenzwicker“)
Text: kurzer Absatz in eigenen Worten (1–3 Sätze)
:::
```

  Erste Zeile = Name + optional Beleg. `bild:` und `gruppe:` sind Steuerfelder; jede andere `Feld: Wert`-Zeile wird eine Zeile der Eckdaten-Tabelle; `Text:` wird ein Absatz unter der Tabelle.
- Erzeugt HTML: `<details class="steckbrief" data-gruppe="…"><summary><img …><b>Name</b> <a class="quelle">…</a></summary><dl>…</dl><p>…</p></details>`. Aufeinanderfolgende Steckbriefe einer `gruppe` kommen in ein Raster `<div class="steck-raster">` mit Zwischenüberschrift = Gruppe. Standard zugeklappt, Raster zeilenweise (kein Spaltenfluss), Bild im Kopf klein und quadratisch angeschnitten, aufgeklappt groß und ungeschnitten.
- Neuer Abschnittsname „Steckbriefe“ in `ABSCHNITTE` (Reihenfolge: nach „Sachinfo“, vor „Typische Fehler“) und in der Seitenleiste.

- [ ] **Schritt 1: Tests** `test_steckbrief.py`: (a) Block mit allen Feldern → enthält `<details class="steckbrief"`, `<dt>Höhe</dt><dd>30 bis 35 m</dd>`, `data-buch="wf|12"`; (b) Block ohne `bild:` → kein `<img`; (c) zwei Blöcke gleicher `gruppe` → genau ein `steck-raster`; (d) Feld mit leerem Wert → keine leere `<dt>`.
- [ ] **Schritt 2:** pytest → FAIL.
- [ ] **Schritt 3:** Parser in `md()` ergänzen (Block bis `:::`), CSS für `.steckbrief`/`.steck-raster` im Stil der vorhandenen Karten.
- [ ] **Schritt 4:** pytest → PASS.
- [ ] **Schritt 5:** Testseite mit 3 Steckbriefen bauen, Desktop + Handy (390 px) + eingeklappte Seitenleiste fotografieren, prüfen: keine Lücken, Pin/Bild vollständig. Testinhalt entfernen.
- [ ] **Schritt 6: Commit + Push** `Themen: Steckbrief-Karten`.

## Aufgabe 3: Materialien als Pop-ups (alle druckfertigen Seiten)

Mit `material_seite.py` / `material_mehrseitig.py` aus Aufgabe 1. Titel nach Heft, Nummern fortlaufend je Werk.

| Schlüssel | Quelle (Seiten) | Titel | eingebunden in |
|---|---|---|---|
| `wkk:1` | wkk 1–6 | Klammerkarten: Bäume, Tiere und Pflanzen im Wald | wald (Spiele), baeume |
| `wdo:1` | wdo 1–8 | Wald-Domino (Vorder- und Rückseiten) | wald (Spiele) |
| `whb:1` | whb 1–6 | Mein Blattalbum (Herbarium) | baeume (Versuche) |
| `wbp:1` … `wbp:6` | wbp 1 … 6 | Poster Eiche, Kiefer, Fichte, Buche, Tanne, Kirsche | baeume (Steckbrief des Baums + Bilder) |
| `wbp:7` | wbp 7 | Poster Stockwerke des Waldes | wald (Sachinfo „Stockwerke“) |
| `htp:1`, `htp:2` | htp 1, 2 | Poster Hund, Poster Katze | haustiere |
| `hta:1` … `hta:4` | hta je Arbeitsblatt (Seitenzuordnung beim Ausschneiden prüfen) | AB 1 Der Hund, AB 2 Die Katze, AB 3 Meerschweinchen, Ratte und Co., AB 4 Fische und Vögel | haustiere (Aufgaben) |
| `zgtab:1` … | zgtab 2, 3–4, 5–6+7, 8, 9 | Thema 1 Warum werfen wir Lebensmittel weg?, Thema 2 Was sind Lebensmittel wert?, Thema 3 Wie lagern wir richtig? (mit Material 3B), Zusatzblatt Wie rettest du Lebensmittel?, Plakat Zu gut für die Tonne | lebensmittel-wertschaetzen |
| `zgtas:1` | zgtas 1 | Ausschneidebogen | lebensmittel-wertschaetzen |
| `zgtbb:1` | zgtbb 1–2 | Bastelbogen „Was gehört wohin?“ | lebensmittel-wertschaetzen, ernaehrung |
| `tiw:1` | tiw 14–15 | Spiele für kleine Entdecker | wald (Spiele und Methoden) |

- [ ] **Schritt 1:** Alle Materialien ausschneiden (Original-PDF-Seiten mit `qpdf`, Vorschaubild WebP), `material.json` ergänzen.
- [ ] **Schritt 2:** Jedes Pop-up einmal öffnen und fotografieren (Druck-Knopf + PDF-Speichern funktionieren, Mehrseitiges vollständig).
- [ ] **Schritt 3: Commit + Push** `Material: BMLEH-Karten, Spiele, Poster, Arbeitsblätter als Pop-up`.

## Aufgaben 4–9: Themen (je Aufgabe ein Bereich)

Jede Themen-Aufgabe läuft gleich ab (Ablauf je Kapitel aus `FACHBUCH_VORGEHEN.md`):
1. Seiten lesen (`pdftotext -layout -f P -l P`), Bilder holen.
2. Vorhandenes Thema prüfen (Status belegt/korrigiert/ergänzt/ohne Beleg), `buch:`-Zeile in der Kopfzeile ergänzen (z. B. `buch: wf 6–11, 76–89 | tiw 4–29 | mat wkk:1, wdo:1`).
3. Abschnitt `## Steckbriefe` mit den unten genannten Arten.
4. Abschnitte Bilder, Aufgaben, Versuche, Unterrichtsideen, Spiele und Methoden, Differenzierung, Wortschatz mit Fibel-Inhalten füllen und Material-Verweise setzen.
5. Querverweise zwischen den Themen (Abschnitt „Verwandte Themen“ bzw. die vorhandene Verlinkungsart des Portals).
6. `python3 tools/build.py` ohne Fehler, Seite fotografieren (Desktop, Handy, Seitenleiste eingeklappt), Screenshots an Moritz.
7. Commit + Push je Thema.

### Aufgabe 4: Wald und Bäume
- **wald** (SU): `wf` 6–11 (Aufgaben, Stockwerke, Waldregeln), 44–51 (Blumen, Beeren, Pilze, Ureinwohner), 76–89 (Forstwirtschaft, Holz, Klima, Holzernte, Waldgebiete, Zahlen); `wb` grüne Kästen (Forstwirtschaft) + Stockwerke; `tiw` ganz (Unterrichtsgang, Waldregeln 26 ff., Spiele 12–15, Ausflugsziele nur als kurze Liste ohne Adressen); `wfe` als Differenzierung (Seiten je Stichwort, S.-Links). Steckbriefe Waldtiere: Buntspecht, Dachs, Eichhörnchen, Erdkröte, Luchs, Reh, Rotfuchs, Rothirsch, Waldameise, Waldkauz, Wildkatze, Wildschwein (`wf` 52–75). Gruppen „Blumen“, „Beeren“, „Pilze“ als Steckbriefe nur, wenn die Fibel Eckdaten nennt, sonst als Bildreihe. **Giftige Pilze/Beeren** (Fliegenpilz, Knollenblätterpilz): im Steckbrief deutlich „giftig“, Waldregel „nichts essen ohne Fachwissen“ beibehalten.
- **baeume** (SU): Steckbriefe aller 16 Bäume aus `wf` 12–43 (Ahorn, Birke, Buche, Douglasie, Eberesche, Esche, Eiche, Erle, Fichte, Hainbuche, Haselnuss, Kiefer, Kirsche, Lärche, Linde, Tanne), Gruppen „Laubbäume“/„Nadelbäume“; `wb` als Lehrerwissen je Baum (Belege dahinter), Poster `wbp:1–6` im jeweiligen Steckbrief verlinkt; Herbarium `whb:1` unter Versuche.

### Aufgabe 5: Gewässer und Meer
- **gewaesser** (SU): `gwf` 46–91 (Fluss, See). Steckbriefe Fluss: Forelle, Europäischer Wels, Europäischer Aal, Zander, Fischotter, Atlantischer Lachs, Edelkrebs; See: Karpfen, Flussbarsch, Blaufelchen, Kormoran, Fischadler. Sammelseiten („Insekten, Muscheln und Co.“, „Mücke, Libelle und Co.“, „Quappe, Stichling und Co.“, „Natter, Molch und Co.“, „Reiher, Amsel und Co.“) als Bildreihen. Lebensräume Flussaue (62), Röhricht (84), Ökosysteme am See (72), Quelle bis Mündung (48) in die Sachinfo.
- **meer-kueste** (**neu**, SU, Klassen 3–4, Bereich `natur`): `gwf` 6–45. Sachinfo: Lebensräume im/am Meer, Watt (44), Ebbe und Flut, Küstenschutz (38), Fischfang und Fangmethoden (12, 28 – nur Lehrerwissen). Steckbriefe: Hering, Kabeljau, Seelachs, Nordseegarnele, Miesmuschel, Scholle, Makrele, Dornhai, Schweinswal, Ohrenqualle, Kegelrobbe. Bildreihen: „Muschel, Krebs und Co.“, „Alge, Gras und Co.“, „Möwe, Ente und Co.“. Lehrplanpunkte aus `daten/lehrplaene.json` (Suche „Meer“, „Lebensraum“, „Gewässer“) und Perspektivrahmen-Verknüpfung wie bei den anderen Themen; in `REIHE` hinter `gewaesser` einfügen, Themenbild `sachunterricht/meer.svg` im Stil der vorhandenen Themenbilder (`tools/bilder_su.py`).

### Aufgabe 6: Garten, Bienen, Wiese
- **Schulgarten** (vorhandene Themen mit `gaf` belegen/ergänzen): gartenarten (6), blumen-zierpflanzen (10–13, 30–33), gemueseanbau (14–19), obst-beeren (20–23, 34–37), garten-sinne bzw. Sicherheit „Ganz schön gefährlich“ (24), kraeuter-wildpflanzen (26–29, 38), gartenjahr-klima (40–43, 48–51), boden-kompost (44–47, Gärtnern ohne Torf), nuetzlinge (52–61, 66–79), lebensraeume-biotope (70). Steckbriefe nur dort, wo die Fibel einen Steckbrief hat (Stiefmütterchen, Kürbis, Rote Johannisbeere, Pfefferminze, Pfingstrose, Zwetschge, Schnecke, Maulwurf, Amsel, Wespe, Rotkehlchen).
- **bfp** in nuetzlinge (Bestäuber: „Was summt hier?“ S. 3 ff.) und blumen-zierpflanzen: Pflanzenliste als Tabelle (Name, Standort sonnig/halbschattig/schattig, Blütezeit, Pflanzort Balkon/Garten), nur was im Lexikon steht; Bilder der Pflanzen für einen Bildsatz (Aufgabe 10).
- **SU**: insekten-bienen (`bfp` Bestäuber, `laf` 48 Honigbiene, `lef` 60 Wie entsteht Honig?), voegel (`gaf` 64, 72, 78), wiese (nur, wo `gaf`/`laf` 24 Grünland wirklich passen).

### Aufgabe 7: Landwirtschaft und Ernährung
- **landwirtschaft** (**neu**, SU, Klassen 3–4, Bereich `natur`, Titel „Landwirtschaft und Bauernhof“): `laf` 6–49, 76–95. Inhalte: Getreide, weitere Nutzpflanzen, Grünland, Ackerkräuter, Feldtiere, Tierhaltung, Wein und Hopfen, Landtechnik, Ökolandbau, Zahlen. Steckbriefe: Weichweizen, Gerste, Mais, Zuckerrübe, Raps, Sonnenblume, Hausrind, Hausschwein, Haushuhn, Honigbiene. Der Nutztier-Teil aus `haus-nutztiere` zieht hierher (siehe Aufgabe 8). In `REIHE` vor `nutzpflanzen`.
- **nutzpflanzen** (SU): `laf` 50–75 (Gemüse, Obst: Steckbriefe Spargel, Möhre, Zwiebel, Kartoffel, Weißkohl, Apfel, Erdbeere), `lef` Brot, Nudel, Kartoffel, Möhre, Erbse, Tomate, Gurke, Apfel, Erdbeere, Banane (Herkunft, Verarbeitung). Doppelte Arten (Kartoffel, Möhre, Apfel, Erdbeere in `laf` *und* `lef`) bekommen **einen** Steckbrief mit beiden Belegen.
- **ernaehrung** (SU): `lef` 6–7 Frühstück aus aller Welt, 10 Müsli, 26 Gewürze, 34 Obst von nah und fern, 36–41 Wasser/Saft/Getränke, 42–55 Milch, Käse, Ei, Fischstäbchen, Hähnchen, Wurst, alternative Proteinquellen, 58–63 Zucker, Salziges. Versuche nur, wenn die Fibel sie anleitet. Bastelbogen `zgtbb:1` (Lagerung) verlinken.

### Aufgabe 8: Haustiere (Umbau haus-nutztiere)
- Thema-ID `haus-nutztiere` → `haustiere`, Titel „Haustiere“. Nutztier-Inhalte nach `landwirtschaft` verschieben (ohne Verlust; vorhandene Versuche „Butter schütteln“, „Eier untersuchen“ wandern mit).
- **Weiterleitung**: In `app.js` eine Tabelle `UMBENANNT = { "haus-nutztiere": "haustiere" }` für alte Hash-Links und Merkliste-Einträge; in `tools/build.py`/Lehrplan- und Perspektivrahmen-Zuordnung alle Vorkommen von `haus-nutztiere` ersetzen (`grep -rn haus-nutztiere grundschule`). Test: `#/thema/sachunterricht/haus-nutztiere` öffnet `haustiere`; ein Merkliste-Eintrag mit alter ID wird angezeigt.
- Inhalte aus `htf`: Steckbriefe Kaninchen, Ratte, Meerschweinchen, Degu, Farbmaus, Labrador Retriever, West Highland White Terrier, Pudel, Französische Bulldogge, Guppy, Platy, Panzerwels, Goldfisch, Hauskatze, Heilige Birma, Norwegische Waldkatze, Kanarienvogel, Wellensittich, Nymphensittich (Gruppen: Kleintiere, Hunde, Fische, Katzen, Vögel). Sachinfo: Welches Tier passt zu mir? (10), Woher bekomme ich mein Tier? (30), Wie pflege ich mein Tier? (40), Sprache der Hunde (24) und Katzen (50), Freigänger (44), Schlange, Spinne und Co. (52).
- **Arbeitsheft `hta`**: Die Lösungsseiten im Heft beziehen sich auf eine **ältere Ausgabe** der Tierfibel (z. B. „Hund, Aufgabe 1: Seite 22/23“). Die Lösungen deshalb über den Inhalt der vorliegenden `htf` belegen, die passenden neuen Seiten im Thema angeben und jede Abweichung in die Unsicherheitenliste schreiben. Die Arbeitsblätter selbst nur als Original-Pop-up (`hta:1–4`), nicht nachbauen.

### Aufgabe 9: Lebensmittel wertschätzen (neu)
> **Stand 14.12.2026:** Das Thema `lebensmittel-wertschaetzen` ist angelegt (BZfE-Heft `mlr`, Material `mlr:1–8`, die Pop-ups `zgtab:1–5`, `zgtas:1`, `zgtbb:1` sind unter „Material „Zu gut für die Tonne!““ verlinkt). Offen ist nur noch das Grundwissen und die Tagesabläufe aus `zgt` (Lehrkräfteheft lag der BZfE-Sitzung nicht vor) – in das vorhandene Thema einarbeiten, nicht neu anlegen.
- **lebensmittel-wertschaetzen** (**neu**, SU, Klassen 3–4, Bereich wie `muell`/`konsum-werbung`, Titel „Lebensmittel wertschätzen“): `zgt` ist ein fertiger Unterrichtsentwurf (3 Themen, je 1.–2. Tag, Zeitbedarf, Ziele, Grundwissen). Sachinfo = Grundwissen für Lehrkräfte (in eigenen Worten, belegt); Unterrichtsideen = die Tagesabläufe je Thema als zugeklappte Karten mit Dauer/Material/Ziel und Verweis auf das passende Arbeitsblatt `zgtab:*`. Querverweise zu muell, ernaehrung, konsum-werbung, nutzpflanzen. In `REIHE` hinter `muell`. Zahlen (z. B. kg weggeworfener Lebensmittel pro Kopf) nur mit Beleg und mit Erscheinungsjahr des Hefts.

## Aufgabe 10: Arbeitsblatt-Bausteine

Nur diese, weil sie wirklich als Arbeitsblatt genutzt würden. Bildsätze über `AB.bildsatz(id, { name, ordner, quelle, items: [{ f, w, a, z? }] })` in einer neuen Datei `js/blatt/bausteine-bmleh.js` (in `BLATT_SKRIPTE` und `EDITOR_SKRIPTE` direkt nach `bausteine-bild` eintragen), damit alle vorhandenen Bild-und-Wort-Modi (Verbinden, Wofür, Beschriften, Zeichnen, Einkreisen, Ankreuzen, Lückenwörter, Memory) sofort gehen. Achtung: `bausteine-bild.js` hängt `".png"` an (`quelle = (s, it) => s.ordner + it.f + ".png"`) → Feld `endung` im Bildsatz einführen (Standard `.png`, BMLEH-Sätze `.webp`). `z` nur mit Beleg.

| Bildsatz-ID | Name | Inhalt | Quelle |
|---|---|---|---|
| `waldbaeume` | Waldbäume | 16 Bäume (Blatt/Zweig-Zeichnung) | wf 12–43 |
| `waldfruechte` | Früchte und Samen der Waldbäume | Eichel, Buchecker, Zapfen, Ahornfrucht … (nur was abgebildet ist) | wf, wkk |
| `waldtiere` | Tiere im Wald | 12 Waldtiere | wf 52–75 |
| `meerestiere` | Tiere an Meer und Küste | 11 Arten | gwf 10–43 |
| `fluss-see` | Tiere an Fluss und See | Fluss- und Seearten | gwf 50–91 |
| `bauernhof` | Tiere auf dem Bauernhof | Rind, Schwein, Huhn, Schaf, Ziege … | laf 34–49 |
| `getreide` | Getreide | Weizen, Gerste, Mais, Roggen, Hafer … | laf 8–15 |
| `haustiere` | Haustiere | Kleintiere, Hund, Katze, Fische, Vögel | htf |
| `bienenpflanzen` | Bienenfreundliche Pflanzen | Auswahl mit klaren Zeichnungen/Fotos ohne Personen | bfp |

Zusätzlich je ein eigener Baustein, nur wenn er beim Bauen überzeugt (sonst weglassen und Moritz Bescheid geben):
- `wald-stockwerke`: Stockwerke des Waldes beschriften/zuordnen (Schichten als Zeichnung, Tiere/Pflanzen in die richtige Schicht ziehen bzw. verbinden), Lösung automatisch; Quelle wf 8–9, wbp 7.
- `fluss-lauf`: Von der Quelle bis zur Mündung – Abschnitte (Oberlauf, Mittellauf, Unterlauf, Mündung) beschriften und Tiere zuordnen; Quelle gwf 48–49. Nur bauen, wenn die Fibel die Abschnitte klar benennt.
- `lebensmittel-lagern`: Was gehört wohin? (Kühlschrankfächer, Vorratsschrank, Obstschale) – Lebensmittel zuordnen; Quelle zgtbb, zgtab 7. Eigene Lebensmittel möglich.

- [ ] Jeder Bildsatz/Baustein: alle Modi mit und ohne Lösung rendern (`tools/test/baustein_shot.py <typ>`), auch ½ Breite und Lesehilfe; Screenshots an Moritz. Vorschläge in `js/blatt/vorschlaege.js` je Thema eintragen. Bausteinliste: Sachunterricht → Thema → Unterkategorie.
- [ ] Commit + Push je Bildsatz-Gruppe.

## Aufgabe 11: Abschluss

- [ ] Liste aller `[[ohne Beleg]]`-Stellen in den bearbeiteten Themen (Thema, Satz) und aller Unsicherheiten (Widersprüche zwischen Heften, alte Seitenangaben im Arbeitsheft Haustiere, unklare Bildzuordnungen) als `grundschule/plan/BMLEH_OFFEN.md` und als Nachricht an Moritz.
- [ ] Vollständigkeitsabgleich: Für jedes Kürzel jede Seite des Inhaltsverzeichnisses einem Thema/Steckbrief/Material zuordnen (Tabelle in `BMLEH_OFFEN.md`, Spalte „eingebaut in“); was bewusst weggelassen wurde (Vorwort, Impressum, Ausflugs-Adressen), mit Grund nennen.
- [ ] `tools/test/pruef_alle.py` und `python3 tools/build.py` ohne Fehler; Startseite Sachunterricht zeigt die neuen Themen (meer-kueste, landwirtschaft, lebensmittel-wertschaetzen, haustiere).
- [ ] `FACHBUCH_VORGEHEN.md` um „Broschüren (frei verteilbar) liegen als PDF im Repo, Steckbrief-Block“ ergänzen.
- [ ] Commit + Push `BMLEH: Abschluss, offene Punkte`.
