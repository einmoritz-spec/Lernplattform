# Prüfung aller „[[ohne Beleg]]“-Stellen im Grundschulbereich

Auftrag (Moritz, 17.12.2026): jede Stelle mit `[[ohne Beleg]]` in `inhalte/<fach>/*.md` prüfen –
fachlich richtig? Beleg aus den Quellen der App (literatur.json, Zeitschriften-Volltexte) oder aus guten
externen Quellen (Fachbücher, Universitäten/Forschungsprojekte, Behörden, Fachgesellschaften, Museen, Duden).
Nicht als Beleg: Studyflix, Lernhelfer, Blogs, Foren, Arbeitsblatt-Anbieter, Shops, KI-Seiten, Wikipedia.
Gefunden → Beleg statt `[[ohne Beleg]]` (neue Web-Quellen mit `"web": true` und `apa` in `daten/literatur.json`).
Nicht belegbar → streichen oder auf das Belegbare kürzen; alter Wortlaut steht unten, damit man ihn wiederherstellen kann.

**Regel seit 21.12.2026 (Moritz: „Ja“):** Unbelegte **Sachaussagen** werden nach erfolgloser Suche gestrichen, der alte Wortlaut kommt hierher.
**Unterrichtstipps** (Vorgehen, Spielideen, Arbeitsregeln) bleiben mit `[[ohne Beleg]]` stehen. Erst suchen, dann streichen.

Reihenfolge: Mathe → Deutsch → Sachunterricht → Schulgarten → Werken. Ausgangsstand: 1.331 Stellen in 135 Dateien
(Mathe 39 Dateien, Deutsch 23, Sachunterricht 32 + 1 Artdatei, Schulgarten 20, Werken 20).

Zählweise je Datei: **geprüft** = Anzahl der Stellen; **belegt** = Aussage unverändert, Beleg ergänzt;
**korrigiert** = Aussage berichtigt oder an die Quelle angepasst und belegt; **gestrichen** = ganz oder teilweise entfernt (Wortlaut unten).

Arbeitshilfen: `python3 tools/ohne_beleg.py` (Stand je Fach), `python3 tools/ohne_beleg.py inhalte/<fach>/<datei>.md` (Stellen mit Abschnitt), `python3 tools/ohne_beleg_protokoll.py eintrag.json` (Zeile hier eintragen).

## Stand und Übergabe (17.12.2026)

- **Mathe fertig** (39 Dateien, 442 Stellen: 5 belegt, 43 korrigiert/umformuliert und belegt, 394 gestrichen). Gestrichen wurden vor allem
  allgemeine „Weitere Ideen“, Spiele, Differenzierungs-Stichpunkte und „Typische Fehler“ ohne Quelle; Sachinfo-Aussagen wurden,
  wo möglich, mit Heften (Volltext), PIKAS/primakom/Mahiko, Matherad, Padberg & Wartha oder neuen Web-Quellen belegt.
- **Deutsch fertig** (23 Dateien, 235 Stellen: 2 belegt, 22 korrigiert/umformuliert und belegt, 211 gestrichen). Sachinfo-Absätze wurden mit Duden (gsg, gwb, ssf), Handreichungen (hgr, sks), Heften und neuen Web-Quellen belegt (Amtliches Regelwerk 2024 `rdrreg`, Duden das/dass, BGG § 6, OVGU Niederdeutsch); Listen ohne Quelle (Weitere Ideen, Spiele, Differenzierung, Typische Fehler) gestrichen. Zusätzlich (keine Ohne-Beleg-Stelle, auf Moritz' Hinweis): Dehnungs-h in `doppelkonsonant-dehnung` präzisiert – das h „dehnt“ nichts, steht nur vor l/m/n/r und dort nicht immer (Regelwerk § 8); silbeninitiales h als Fachbegriff ergänzt.
- **Schulgarten fertig** (20 Dateien, 121 Stellen: 11 belegt, 36 korrigiert/angepasst und belegt, 74 gestrichen). Belegt vor allem mit
  Lehnert/Köhler/Benkowitz (lkb, Seiten = gedruckte Seiten, PDF-Seite = Seite − 1), Gartenfibel, Bienenlexikon, BZfE-Milchforscher (Hygiene)
  und neuen Web-Quellen (UBA-Kompostfibel, NABU, RiSU, Lexikon der Biologie, LANUV, LfL, BfN-Schriften 731, Sächs. Landesanstalt).
  Der Materialband (mat) liegt nicht als PDF vor und ließ sich nicht durchsuchen. RiSU- und BfN-Seiten stammen aus WebFetch
  (kmk.org und der BfN-PDF sind für curl gesperrt) und konnten nicht am PDF gegengeprüft werden.
- **Werken fertig** (20 Dateien, 289 Stellen: 6 belegt, 66 korrigiert/angepasst und belegt, 217 gestrichen). Sicherheit belegt mit
  DGUV 202-068 (Sicheres Bohren), RiSU 2023, Unterweisungshilfe Technik (Kultusministerium BW), GUV-SI 8037 Papier (`guvpap`),
  DGUV Keramik (dgk), NEPSI/BG RCI (Quarzfeinstaub), KomNet NRW (Öllappen), Suva und Deutsche Bahn (Strom/Oberleitung);
  Werkzeugtechnik mit der Tippliste Holzwerkzeuge des LI Hamburg (`lihhwz`) und dem Werkzeugführerschein der Uni Rostock;
  Lehrplanaussagen mit `lpwe26`/`lpwe10` (verweisen auf die mitgelieferten PDFs unter `lehrplaene/pdf/`, Seiten = PDF-Seiten).
  Hinweise: `guvpap`, `bwi22`, `risu` sind gedruckte Seitenzahlen aus WebFetch (Hosts für curl gesperrt, nicht am PDF gegengeprüft);
  publikationen.dguv.de leitet WebFetch auf die Startseite um – `dguvbo` (Plakat, 1 Seite) ist nach dem Suchindex belegt.
  Ohne verlässliche Quelle gestrichen und ggf. später neu zu belegen: Seifenlauge beim Nassfilzen handwarm temperieren,
  Nadelregeln beim Nähen, „Kinder vom Brennofen fernhalten“, Steckdosen-/Kabelregeln im Energie-Thema, Linkshänderschere.
- **Offen:** Sachunterricht (32 + `arten/…/pflanzen.md`) – Stand jederzeit mit `python3 tools/ohne_beleg.py`.
- **Sachunterricht fertig** (32 Dateien + `arten/tpw/pflanzen.md`, 244 Stellen: 3 belegt, 65 korrigiert/umformuliert und belegt, 176 gestrichen). Belegt vor allem mit BMLEH-/BZfE-Heften, Schulgarten-Handbuch, Heften (Volltext), Spektrum-Lexika, NABU/Deutsche Wildtier Stiftung, Gesetzestexten (BNatSchG, BArtSchV, TierSchNutztV, TierSchHuV, FrSaftErfrischGetrV, LMIV) und Behördenseiten. Die zunächst nicht ladbaren PDFs (Gewässerfibel, Waldbäume, Ein Tag im Wald, Haustierfibel, Zu gut für die Tonne, BfR-Solanin) liegen jetzt komprimiert im Dateien-Repo; alle 230 Zitate daraus wurden nachgeprüft (siehe Fortschritt); Leitsätze für Erfrischungsgetränke (Neufassung 2023) nicht frei abrufbar.
- **Offen:** Sachunterricht (32 + `arten/…/pflanzen.md`), Werken (20; teilweise begonnen) – Stand jederzeit mit
  `python3 tools/ohne_beleg.py`.
- **Vorgehen je Datei** (so wurde Mathe gemacht):
  1. `python3 tools/ohne_beleg.py inhalte/<fach>/<datei>.md` – Stellen mit Abschnitt.
  2. Quellen der App durchsuchen: `python3 tools/ohne_beleg_hilfen/q.py <thema> "<Regex>"` durchsucht die dem Thema zugeordneten
     Heftbeiträge (Volltext) und die Textfassungen der `buch:`-Quellen unter `/tmp/ob/txt/<kürzel>.txt` (vorher erzeugen:
     Repo Lernplattform-Dateien mit `--filter=blob:none --no-checkout` klonen, `git sparse-checkout set grundschule/literatur/…`,
     dann `pdftotext -layout` je PDF; PIKAS-PDFs mit curl von pikas.dzlm.de). mahiko/primakom/oar.ptb.de sind für curl gesperrt,
     WebFetch geht.
  3. Doppeltes (steht schon belegt im Thema) → streichen; belegbar → Beleg bzw. an die Quelle angepasst; sonst streichen.
  4. Reine Listenpunkte/Absätze ohne Beleg: `python3 tools/ohne_beleg_hilfen/streich.py [--absatz] <fach> <datei ohne .md> …`
     (protokolliert hier automatisch; Zeilen mit weiteren Belegen bricht es ab → von Hand kürzen).
  5. Neue Web-Quelle: `python3 tools/ohne_beleg_hilfen/web.py <id> "<kurz>" "<titel>" "<verlag>" <jahr|""> <fach> <url> '<apa-json>'`,
     danach `python3 tools/ohne_beleg_hilfen/buchzeile.py <id,id,…>` (trägt neue Quellen in die `buch:`-Zeilen ein, damit sie im Themenkopf erscheinen).
  6. `python3 tools/build.py`; Screenshot mit Hover: `python3 tools/ohne_beleg_hilfen/shot.py <fach> <thema> <kürzel> out.png`.
- `tools/quellen_pruefen.py` meldet 467 Probleme – alle schon vorher vorhanden (Heft-Kürzel wie gsm-2023-3 werden als fehlende
  literatur.json-Einträge gemeldet), keine aus dieser Prüfung.
- **Hinweis:** Bei der PTB-Broschüre (`ptbsi`) sind die Seiten die gedruckten Seiten der PTB-Mitteilungen (Tab. 7 S. 29, Tab. 8 S. 31,
  Größenwerte S. 15, Einheitenzeichen S. 33); ob PDF-Seite und gedruckte Seite übereinstimmen, konnte nicht geprüft werden (Host gesperrt).

## Fortschritt

| Fach | Datei | geprüft | belegt | korrigiert | gestrichen |
|---|---|---|---|---|---|
| mathe | roemische-zahlen.md | 25 | 0 | 7 | 18 |
| mathe | zeit-uhr.md | 19 | 0 | 4 | 15 |
| mathe | programmieren.md | 19 | 1 | 4 | 14 |
| mathe | muster-folgen.md | 19 | 0 | 5 | 14 |
| mathe | umfang-flaeche.md | 18 | 0 | 7 | 11 |
| mathe | vergroessern-parkette.md | 17 | 0 | 1 | 16 |
| mathe | gewichte.md | 16 | 0 | 5 | 11 |
| mathe | geodreieck-zirkel.md | 16 | 0 | 2 | 14 |
| mathe | schriftliche-multiplikation.md | 3 | 0 | 0 | 3 |
| mathe | schriftliche-subtraktion.md | 4 | 0 | 0 | 4 |
| mathe | zahlenraum-1000.md | 4 | 0 | 0 | 4 |
| mathe | zufall.md | 4 | 0 | 0 | 4 |
| mathe | halbschriftlich.md | 5 | 0 | 0 | 5 |
| mathe | schriftliche-addition.md (Sachinfo) | 1 | 0 | 0 | 1 |
| mathe | wuerfelgebaeude.md (Sachinfo) | 2 | 0 | 0 | 2 |
| mathe | zahlenmauern.md (Sachinfo) | 1 | 0 | 0 | 1 |
| mathe | sachaufgaben.md (Typische Fehler) | 1 | 0 | 1 | 0 |
| mathe | kombinatorik.md | 5 | 0 | 0 | 5 |
| mathe | schriftliche-addition.md | 4 | 0 | 0 | 4 |
| mathe | daten-diagramme.md | 5 | 0 | 0 | 5 |
| mathe | wuerfelgebaeude.md | 3 | 0 | 0 | 3 |
| mathe | zahlenmauern.md | 4 | 0 | 0 | 4 |
| mathe | sachaufgaben.md | 6 | 0 | 0 | 6 |
| mathe | laengen.md (Sachinfo) | 1 | 0 | 0 | 1 |
| mathe | einspluseins.md (Typische Fehler) | 1 | 0 | 1 | 0 |
| mathe | symmetrie.md (Sachinfo) | 1 | 0 | 0 | 1 |
| mathe | zahlenraum-million.md (Sachinfo) | 1 | 0 | 0 | 1 |
| mathe | zahlzerlegung.md (Sachinfo) | 1 | 0 | 0 | 1 |
| mathe | zahlenraum-100.md | 9 | 0 | 0 | 9 |
| mathe | symmetrie.md | 8 | 0 | 0 | 8 |
| mathe | zahlenraum-million.md | 6 | 0 | 0 | 6 |
| mathe | zahlzerlegung.md | 10 | 0 | 0 | 10 |
| mathe | laengen.md | 10 | 0 | 0 | 10 |
| mathe | einspluseins.md | 10 | 0 | 0 | 10 |
| mathe | schriftliche-division.md (Sachinfo/Fehler) | 4 | 2 | 0 | 2 |
| mathe | brueche-komma.md (Sachinfo/Fehler) | 6 | 0 | 2 | 4 |
| mathe | division.md (Sachinfo/Fehler) | 2 | 0 | 1 | 1 |
| mathe | ebene-figuren.md (Sachinfo/Fehler) | 1 | 0 | 1 | 0 |
| mathe | schriftliche-division.md | 7 | 0 | 0 | 7 |
| mathe | brueche-komma.md | 6 | 0 | 0 | 6 |
| mathe | koerpernetze.md | 12 | 0 | 0 | 12 |
| mathe | rechengesetze.md | 12 | 0 | 0 | 12 |
| mathe | rechnen-bis-100.md | 12 | 0 | 0 | 12 |
| mathe | division.md | 11 | 0 | 0 | 11 |
| mathe | ebene-figuren.md | 12 | 0 | 0 | 12 |
| mathe | geld.md (Sachinfo) | 1 | 0 | 1 | 0 |
| mathe | hohlmasse.md (Sachinfo) | 1 | 0 | 1 | 0 |
| mathe | einmaleins.md | 13 | 0 | 0 | 13 |
| mathe | geld.md / zuordnungen.md (Fachlich genauer) | 2 | 2 | 0 | 0 |
| mathe | zuordnungen.md (Sachinfo, Satzteil) | 1 | 0 | 0 | 1 |
| mathe | einmaleins.md | 0 | 0 | 0 | 0 |
| mathe | geld.md | 13 | 0 | 0 | 13 |
| mathe | hohlmasse.md | 12 | 0 | 0 | 12 |
| mathe | koerper.md | 15 | 0 | 0 | 15 |
| mathe | orientierung-raum.md | 14 | 0 | 0 | 14 |
| mathe | zahlen-bis-20.md | 15 | 0 | 0 | 15 |
| mathe | zuordnungen.md | 11 | 0 | 0 | 11 |
| deutsch | adjektive.md | 1 | 0 | 1 | 0 |
| deutsch | kleine-wortarten.md | 1 | 0 | 1 | 0 |
| deutsch | nomen.md | 1 | 0 | 1 | 0 |
| deutsch | pronomen.md | 2 | 0 | 0 | 2 |
| deutsch | rechtschreibstrategien.md | 2 | 1 | 1 | 0 |
| deutsch | satzarten.md | 1 | 0 | 0 | 1 |
| deutsch | satzgefuege.md | 1 | 0 | 0 | 1 |
| deutsch | satzglieder.md | 1 | 0 | 0 | 1 |
| deutsch | verben.md | 2 | 0 | 1 | 1 |
| deutsch | woerterbuch.md | 1 | 0 | 1 | 0 |
| deutsch | wortfamilien.md | 1 | 0 | 1 | 0 |
| deutsch | doppelkonsonant-dehnung.md | 12 | 0 | 2 | 10 |
| deutsch | grossschreibung.md | 12 | 0 | 1 | 11 |
| deutsch | s-laute.md | 20 | 0 | 4 | 16 |
| deutsch | satzzeichen.md | 13 | 1 | 2 | 10 |
| schulgarten | aussaat-keimung.md | 8 | 0 | 2 | 6 |
| schulgarten | bienenfreundlich.md | 2 | 0 | 2 | 0 |
| schulgarten | saatgut-vermehrung.md | 10 | 1 | 2 | 7 |
| schulgarten | blumen-zierpflanzen.md | 9 | 1 | 1 | 7 |
| schulgarten | boden-kompost.md | 10 | 1 | 3 | 6 |
| schulgarten | ernte-verwertung.md | 11 | 2 | 2 | 7 |
| schulgarten | faerbe-faser-oelpflanzen.md | 3 | 0 | 2 | 1 |
| schulgarten | forschen-im-garten.md | 3 | 1 | 0 | 2 |
| schulgarten | gaertnern-ohne-garten.md | 2 | 0 | 1 | 1 |
| schulgarten | garten-sinne.md | 2 | 0 | 1 | 1 |
| schulgarten | kletterpflanzen.md | 4 | 0 | 2 | 2 |
| sachunterricht | kinderrechte.md | 21 | 0 | 11 | 10 |
| sachunterricht | tiere-winter.md (Sachinfo) | 7 | 0 | 5 | 2 |
| sachunterricht | tiere-winter.md | 16 | 0 | 0 | 16 |
| sachunterricht | fotosynthese.md | 3 | 0 | 3 | 0 |
| sachunterricht | pflanzen-wachstum.md (Sachinfo/Versuche) | 9 | 0 | 2 | 7 |
| sachunterricht | pflanzen-wachstum.md | 9 | 0 | 0 | 9 |
| werken | werkraum-sicherheit.md | 16 | 0 | 5 | 11 |
| werken | bohren-nageln-leimen.md | 14 | 0 | 5 | 9 |
| werken | saegen-feilen-schleifen.md | 15 | 0 | 4 | 11 |
| werken | oberflaechen.md | 13 | 0 | 3 | 10 |
| deutsch | sprachvielfalt.md | 21 | 0 | 5 | 16 |
| deutsch | erzaehlen.md | 21 | 0 | 0 | 21 |
| deutsch | gespraechsregeln.md | 25 | 0 | 1 | 24 |
| deutsch | vortragen.md | 24 | 0 | 0 | 24 |
| deutsch | szenisches-spiel.md | 25 | 0 | 0 | 25 |
| deutsch | vorlesen.md | 14 | 0 | 0 | 14 |
| deutsch | zuhoeren.md | 23 | 0 | 0 | 23 |
| deutsch | lesestrategien.md | 11 | 0 | 0 | 11 |
| werken | holz-baum-brett.md | 16 | 2 | 3 | 11 |
| werken | papier-sorten.md | 16 | 0 | 3 | 13 |
| werken | schneiden-kleben.md | 14 | 0 | 4 | 10 |
| werken | buchbinden.md | 13 | 0 | 4 | 9 |
| werken | energie-kraftwerk.md | 15 | 0 | 3 | 12 |
| schulgarten | gartenarten.md | 6 | 0 | 1 | 5 |
| schulgarten | gartengeraete.md | 5 | 0 | 1 | 4 |
| schulgarten | gartenjahr-klima.md | 6 | 0 | 4 | 2 |
| schulgarten | gemueseanbau.md | 10 | 2 | 3 | 5 |
| schulgarten | kraeuter-wildpflanzen.md | 7 | 2 | 1 | 4 |
| schulgarten | lebensraeume-biotope.md | 3 | 0 | 1 | 2 |
| schulgarten | nuetzlinge.md | 9 | 1 | 3 | 5 |
| schulgarten | obst-beeren.md | 6 | 0 | 3 | 3 |
| schulgarten | schulgarten-gestalten.md | 5 | 0 | 1 | 4 |
| sachunterricht | nutzpflanzen.md (Sachinfo, Hinweis, Ideen) | 10 | 0 | 9 | 1 |
| sachunterricht | nutzpflanzen.md | 7 | 0 | 0 | 7 |
| sachunterricht | landwirtschaft.md (Sachinfo, Steckbrief, Versuch, Idee) | 6 | 0 | 5 | 1 |
| sachunterricht | landwirtschaft.md | 9 | 0 | 0 | 9 |
| sachunterricht | nahrungskette.md (Sachinfo) | 6 | 0 | 4 | 2 |
| sachunterricht | nahrungskette.md | 9 | 0 | 0 | 9 |
| sachunterricht | wald.md (Sachinfo, Exkursion: Belege und Satzteile) | 7 | 0 | 4 | 3 |
| sachunterricht | wald.md | 8 | 0 | 0 | 8 |
| werken | stromkreis-modell.md | 17 | 1 | 3 | 13 |
| werken | ton.md | 17 | 0 | 2 | 15 |
| werken | fasern-faeden.md | 16 | 0 | 2 | 14 |
| werken | filzen.md | 14 | 0 | 3 | 11 |
| werken | weben.md | 13 | 1 | 1 | 11 |
| werken | naehen-sticken.md | 17 | 0 | 2 | 15 |
| werken | knoten-flechten.md | 12 | 0 | 4 | 8 |
| sachunterricht | fruehblueher.md (Sachinfo) | 3 | 0 | 2 | 1 |
| sachunterricht | fruehblueher.md | 10 | 0 | 0 | 10 |
| sachunterricht | voegel.md (Steckbrief Amsel) | 1 | 0 | 1 | 0 |
| sachunterricht | voegel.md | 11 | 0 | 0 | 11 |
| sachunterricht | amphibien.md (Sachinfo, Idee Krötenzaun) | 2 | 0 | 1 | 1 |
| sachunterricht | amphibien.md | 8 | 0 | 0 | 8 |
| sachunterricht | gewaesser-erkunden.md (Satzteile) | 3 | 0 | 0 | 3 |
| sachunterricht | gewaesser-erkunden.md | 7 | 0 | 0 | 7 |
| sachunterricht | saeugetiere-am-wasser.md (Sachinfo) | 4 | 0 | 2 | 2 |
| sachunterricht | saeugetiere-am-wasser.md | 5 | 0 | 0 | 5 |
| sachunterricht | bach-fluss.md (Satzteile) | 1 | 0 | 0 | 1 |
| sachunterricht | gewaesser.md (Satzteile) | 1 | 0 | 0 | 1 |
| sachunterricht | teich-see.md (Satzteile) | 2 | 0 | 0 | 2 |
| sachunterricht | wasserpflanzen.md (Satzteile) | 1 | 0 | 0 | 1 |
| sachunterricht | bach-fluss.md | 4 | 0 | 0 | 4 |
| sachunterricht | gewaesser.md | 4 | 0 | 0 | 4 |
| sachunterricht | teich-see.md | 2 | 0 | 0 | 2 |
| sachunterricht | wasserpflanzen.md | 3 | 0 | 0 | 3 |
| sachunterricht | meer-kueste.md (Ebbe und Flut) | 2 | 1 | 1 | 0 |
| sachunterricht | meer-kueste.md | 2 | 0 | 0 | 2 |
| sachunterricht | wasservoegel.md / fische.md / kleintiere-im-wasser.md (Sachinfo) | 3 | 0 | 2 | 1 |
| sachunterricht | wasservoegel.md | 4 | 0 | 0 | 4 |
| sachunterricht | fische.md | 2 | 0 | 0 | 2 |
| sachunterricht | kleintiere-im-wasser.md | 3 | 0 | 0 | 3 |
| werken | konstruktionen.md | 15 | 0 | 6 | 9 |
| werken | messen-anreissen.md | 14 | 0 | 4 | 10 |
| werken | planen-orientierungshilfen.md | 12 | 0 | 4 | 8 |
| werken | praesentieren-bewerten.md | 10 | 2 | 1 | 7 |
| sachunterricht | ernaehrung.md (Getränke, Verbrauchsdatum, Elternbrief) | 3 | 1 | 2 | 0 |
| sachunterricht | ernaehrung.md | 2 | 0 | 0 | 2 |
| sachunterricht | feuer.md (Geschichte) / baeume.md (BWI 2022) | 2 | 1 | 1 | 0 |
| sachunterricht | feuer.md | 2 | 0 | 0 | 2 |
| sachunterricht | haustiere.md (Züchter) | 1 | 0 | 1 | 0 |
| sachunterricht | haustiere.md | 2 | 0 | 0 | 2 |
| sachunterricht | deutschland.md (Region einordnen) | 1 | 0 | 0 | 1 |
| sachunterricht | deutschland.md | 1 | 0 | 0 | 1 |
| sachunterricht | milch / zaehne / lebensmittel-wertschaetzen / trinken / obst-gemuese (Sachinfo, Hinweise) | 5 | 0 | 5 | 0 |
| sachunterricht | zaehne.md | 1 | 0 | 0 | 1 |
| sachunterricht | lebensmittel-wertschaetzen.md | 1 | 0 | 0 | 1 |
| sachunterricht | trinken.md | 1 | 0 | 0 | 1 |
| sachunterricht | obst-gemuese.md | 1 | 0 | 0 | 1 |
| sachunterricht | wiese.md | 5 | 0 | 3 | 2 |
| arten | tpw/pflanzen.md (Besenheide) | 1 | 0 | 1 | 0 |
| sachunterricht | Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar) | 230 | 5 | 19 | 3 |

## Neue Web-Quellen (daten/literatur.json)

| Kürzel | Quelle | genutzt in |
|---|---|---|
| hemmerz | Hemme (2019), Spektrum der Wissenschaft: Römische und arabische Zahlen | roemische-zahlen |
| duhiiii | Deutsches Uhrenmuseum Furtwangen: IIII oder IV? | roemische-zahlen |
| maaaeg | Huffman (2022), MAA Convergence: ägyptische Hieroglyphenzahlen | roemische-zahlen |
| csubin | CS Unplugged (University of Canterbury): Binärzahlen, CC BY-SA 4.0 | roemische-zahlen |
| ptbsi | PTB (2025): Das Internationale Einheitensystem (SI), Tabelle 8 | zeit-uhr |
| ada1015 | Elspaß & Möller (2012): Atlas zur deutschen Alltagssprache, Uhrzeit 10.15 | zeit-uhr |
| giprim | GI (2019): Kompetenzen für informatische Bildung im Primarbereich | programmieren |
| flpmlsa | Fachlehrplan Mathematik Sachsen-Anhalt (2026) als Beleg im Text | programmieren |
| brgg | Breidenstein, Fritzlar & Tyagunova (2025): Streichhölzer, Umfang und Inhalt von Flächen (peDOCS) | umfang-flaeche |
| lisarf | LISA Sachsen-Anhalt (2026): Impulse für die Unterrichtsentwicklung – Raum und Form | umfang-flaeche |
| phfzs | Deißler (2005), PH Freiburg: Vorlesungsfolien Geometrie Kap. 4 (Ähnlichkeit, k²) | vergroessern-parkette |
| rdrreg | Rat für deutsche Rechtschreibung (2024): Amtliches Regelwerk | pronomen, doppelkonsonant-dehnung |
| duddass | Duden Sprachratgeber: das oder dass | s-laute |
| ubakf | UBA (2015): Kompostfibel | boden-kompost |
| nabrw | NABU (2026): Der Regenwurm im Porträt | boden-kompost |
| splbr | Lexikon der Biologie (Spektrum, 1999): Ranken | kletterpflanzen |
| vnkrk16 | Lux (2016), Vereinte Nationen 2/2016: Rechte des Kindes, Tagungen 2015 | kinderrechte |
| unsom15 | UN SRSG Violence against Children (2015): Somalia 196. Vertragsstaat | kinderrechte |
| krkwl | BMFSFJ: UN-Kinderrechtskonvention im Wortlaut (Art. 7) | kinderrechte |
| lpbkgg | LpB Baden-Württemberg (2025): Kinderrechte im Grundgesetz | kinderrechte |
| dkhwlv | Deutsches Kinderhilfswerk (2025): Kinderrechte in der Landesverfassung | kinderrechte |
| nabuwi | NABU (Bosch): Wie Tiere den Winter überstehen | tiere-winter |
| nabueh | NABU: Vogelporträt Eichelhäher | tiere-winter |
| nabuigel | NABU: Unterschlupf für Winterschläfer (Igel) | tiere-winter |
| dwsmaul | Deutsche Wildtier Stiftung: Maulwurf | tiere-winter |
| spetio | Lexikon der Biologie (Spektrum): Etiolement | fotosynthese |
| splkp | Lexikon der Biologie (Spektrum): Lichtkompensationspunkt | fotosynthese |
| splgo | Lexikon der Biologie (Spektrum): Grundorgane | pflanzen-wachstum |
| skblu | Kompaktlexikon der Biologie (Spektrum): Blüte | pflanzen-wachstum |
| risu | KMK (2023): Richtlinie zur Sicherheit im Unterricht (RiSU) | faerbe-faser-oelpflanzen, werkraum-sicherheit |
| kmbwte | Kultusministerium Baden-Württemberg (2025): Unterweisungshilfe für das technische Arbeiten | werkraum-sicherheit |
| dguvbo | DGUV (2023): Sicheres Bohren, DGUV Information 202-068 | werkraum-sicherheit |
| ukbdok | Unfallkasse Berlin: Eine gute Dokumentation ist wichtig (Verbandbuch) | werkraum-sicherheit |
| lihhwz | Kretzschmar & Schneider (LI Hamburg): Tippliste Holzwerkzeuge | bohren-nageln-leimen u. a. |
| urwfha | Universität Rostock: Werkzeugführerschein, Arbeiten mit dem Hammer | bohren-nageln-leimen |
| urwffs | Universität Rostock: Werkzeugführerschein, Die Feinsäge | saegen-feilen-schleifen |
| urwfls | Universität Rostock: Werkzeugführerschein, Die Laubsäge | saegen-feilen-schleifen |
| komnet | KomNet NRW (LGA NRW, 2020): Aufbewahrung ölgetränkter Lappen nach DGUV Information 205-001 | oberflaechen |
| bggs6 | Behindertengleichstellungsgesetz § 6 (Gebärdensprache) | sprachvielfalt |
| ovgund | OVGU Magdeburg (2023): Niederdeutsch in Sachsen-Anhalt | sprachvielfalt |
| bwi22 | BMEL/Thünen (2024): Der Wald in Deutschland, BWI 2022 | holz-baum-brett |
| bnwdarr | BauNetz Wissen Holz: Glossar Darrdichte | holz-baum-brett |
| urwfho | Universität Rostock: Werkzeugführerschein, Der Werkstoff Holz | holz-baum-brett |
| guvpap | Bundesverband der Unfallkassen (1996): Papier – Ein Handbuch für Lehrkräfte, GUV-SI 8037 (gedruckte Seiten) | papier-sorten u. a. |
| lpwe26 | Thüringer Lehrplan Werken 2026 (Erprobungsfassung) als Beleg im Text | schneiden-kleben u. a. |
| lpwe10 | Thüringer Lehrplan Werken 2010 als Beleg im Text | schneiden-kleben u. a. |
| bmwenetz | BMWE: Das deutsche Stromnetz | energie-kraftwerk |
| ubaee | UBA: Indikator Anteil Erneuerbare am Bruttostromverbrauch | energie-kraftwerk |
| suvast | Suva: Stromschlag | energie-kraftwerk, stromkreis-modell |
| dbstrom | Deutsche Bahn: Vorsicht Strom! | energie-kraftwerk |
| dbsich | Deutsche Bahn: Sicher unterwegs | energie-kraftwerk |
| lanuvns | LANUV NRW (2022): Methodik-Papier Niederschlagssumme (Klimaatlas) | gartenjahr-klima |
| nabkg | NABU: Gärtnern unter neuen Klimabedingungen | gartenjahr-klima |
| splsk | Lexikon der Biologie (Spektrum, 1999): Sproßknolle | gemueseanbau |
| bfn731 | Nehring & Rabitsch (2025): Gebietsfremde Gefäßpflanzen in Deutschland (BfN-Schriften 731) | lebensraeume-biotope |
| lflsf | LfL Bayern (2024): Schwebfliegen in der Agrarlandschaft | nuetzlinge |
| slkern | Wilcke (2006), Sächs. Landesanstalt für Landwirtschaft: Lagerung von Kernobst | obst-beeren |
| spstae | Lexikon der Biologie (Spektrum): Stärkepflanzen | nutzpflanzen |
| tschnv45 | TierSchNutztV § 45 (gesetze-im-internet.de) | landwirtschaft |
| thoeko | Thünen-Institut (2019): Was der Ökolandbau für Umwelt und Gesellschaft leistet | landwirtschaft |
| nabufl | NABU: Vogelporträt Feldlerche | landwirtschaft |
| sglnk | Lexikon der Geowissenschaften (Spektrum): Nahrungskette | nahrungskette |
| sknn | Kompaktlexikon der Biologie (Spektrum): Nahrungsnetz | nahrungskette |
| sglmyk | Lexikon der Geowissenschaften (Spektrum): Mykorrhiza | wald |
| nlgazk | NLGA: Merkblatt Zecken für Kindergemeinschaftseinrichtungen | wald |
| bnatsg44 | BNatSchG §§ 7, 44 | wald |
| bartschv | BArtSchV Anlage 1 (Weinbergschnecke) | wald |
| bfstrom | SenBJF Berlin (2026): Fachbrief Sachunterricht Nr. 5, Unterrichtsreihe Strom, Energie und Schaltungen | stromkreis-modell |
| nepsi | BG RCI (2020): NEPSI-Blatt 2.2.23 Plastische Formgebung – Keramik (Quarzfeinstaub) | ton |
| pwwolle | Planet Wissen (WDR/SWR): Die Geschichte der Wolle | fasern-faeden, filzen |
| wdweb | wissen.de-Lexikon: Weberei | fasern-faeden, weben |
| isbfilz | ISB Bayern (2022): Lernaufgabe „Unterwasserwelt gefilzt“ | filzen |
| nabuam | NABU: Vogelporträt Amsel | voegel |
| nabukw | NABU: Aktion Krötenwanderung | amphibien |
| nabuas | NABU: Amphibien schützen | amphibien |
| rpbwbib | Regierungspräsidien Baden-Württemberg: Bibermanagement | saeugetiere-am-wasser |
| shseeh | Land Schleswig-Holstein: Seehundmanagement (Fund eines Heulers) | saeugetiere-am-wasser |
| nlpgez | Nationalparkverwaltung Niedersächsisches Wattenmeer: Faltblatt Gezeiten | meer-kueste |
| dsagez | Sager & Hagen (2017), Deutsches Schiffahrtsarchiv 40: Gezeiten | meer-kueste |
| berwvf | Bezirksamt Treptow-Köpenick (Berlin): Wasservögel nicht füttern | wasservoegel |
| spfried | Lexikon der Biologie (Spektrum): Friedfische | fische |
| frsaftv5 | FrSaftErfrischGetrV Anlage 5 (Fruchtnektar) | ernaehrung |
| lmiv | LMIV (EU) 1169/2011, Anhang X | ernaehrung |
| imbwfw | IM Baden-Württemberg: Feuerwehr – Historisches | feuer |
| bfchron | Strumpf (2026): Chronik der Berliner Feuerwehr | feuer |
| thbwipm | Thünen-Institut (2024): Pressemitteilung Bundeswaldinventur 2022 | baeume |
| tschhuv2 | Tierschutz-Hundeverordnung § 2 | haustiere |
| skkar | Kompaktlexikon der Biologie (Spektrum): Zahnkaries | zaehne |
| sepg | Lexikon der Ernährung (Spektrum): Propionsäure-Gärung | milch |
| spebr | Lexikon der Chemie (Spektrum): enzymatische Bräunung | lebensmittel-wertschaetzen |
| dojbbv | Dörken & Jagel (2012), Jahrb. Bochumer Bot. Ver. 3: Besenheide und Schneeheide | arten/pflanzen (Besenheide) |
| anlkaul | Cigler/Grün Stadt Zürich: Aktion Kaulquappenaufzucht (ANL Bayern) | amphibien, gewaesser |

## Vorher falsch (Korrekturen)
- mathe/roemische-zahlen.md: „Ein Zeichen steht höchstens dreimal hintereinander“ ohne Ausnahme – M darf beliebig oft stehen (Hemme); IIII war lange die übliche Schreibweise (Uhrenmuseum). Ägyptische Zahlen als „Bündelungssystem“ → additives System zur Basis zehn.
- mathe/zeit-uhr.md: „viertel 4“/„dreiviertel 4“ „besonders in Sachsen und Thüringen“ – laut Atlas zur deutschen Alltagssprache in einem breiten Streifen quer durch Deutschland und im Osten Österreichs (rückläufig).
- mathe/programmieren.md: Algorithmus als „Schritt-für-Schritt-Anleitung“ – nach GI: ausführbare Handlungsvorschrift, eindeutig, endlich.
- mathe/muster-folgen.md: Typischer Fehler „Bei wachsenden Figuren wird immer die gleiche Anzahl dazugelegt, obwohl sie wächst“ unklar – fachlich: bei figurierten Zahlen sind die Zuwächse nicht konstant (Steinweg, gm-76).
- deutsch/rechtschreibstrategien.md: Merken: „Fahrrad“ als Merkwort ohne Regel – Fahrrad ist eine Zusammensetzung (fahr- + Rad) und lässt sich durch Zerlegen erschließen; Merkwörter jetzt mit Duden-Beispielen (Vogel, Vater, Haar).
- deutsch/wortfamilien.md: Wortfamilie: „Der Stamm wird gleich geschrieben, auch wenn sich der Vokal ändert (fahren – Fähre)“ – widersprüchlich (der Vokal ändert sich ja); jetzt Duden-Definition. Abgrenzung zum Wortfeld ohne Beleg gestrichen.
- deutsch/grossschreibung.md: Weitere Ideen (gestrichen): „Wortarten-Symbole: … Adjektiv = Quadrat“ – in der Montessori-Wortsymbolik ist das Adjektiv ein (dunkelblaues) Dreieck, kein Quadrat.
- deutsch/s-laute.md: „Das stimmhafte s summt (Rose, Hase, lesen)“ ohne Einschränkung – im süddeutschen, österreichischen und schweizerischen Standard wird s am Silbenanfang meist stimmlos gesprochen; gestrichen.
- deutsch/s-laute.md: das/dass-Ersatzprobe nur mit „dieses/welches“ – Duden nennt dies(es), jenes oder welches.
- schulgarten/boden-kompost.md: Kompostwurm als *Eisenia foetida* – gültige Schreibweise *Eisenia fetida* (NABU).
- schulgarten/boden-kompost.md: „Regenwürmer werden beim Teilen zu zwei Würmern (nein, meist stirbt ein Teil)“ ungenau – nur das Vorderende kann weiterleben (NABU).
- schulgarten/gaertnern-ohne-garten.md: Sicherheit: „Holz und Werkzeug gehören nicht in Kinderhände“ pauschal falsch – Grundschulkinder arbeiten im Werkunterricht mit Holz und Handwerkzeug; die RiSU beschränkt Elektrosägen und Akkubohrschrauber.
- schulgarten/kletterpflanzen.md: „Gurke, Kürbis, Flaschenkürbis, Luffa … klettern mit Sprossranken“ – Kürbisgewächse haben nach dem Lexikon der Biologie Blattranken; Sprossranken hat die Weinrebe, die Passionsblume Seitensprossranken (lkb 108).
- schulgarten/kletterpflanzen.md: Sicherheit: „Bohr-, Säge- und Hammerarbeiten … führen Erwachsene aus“ pauschal – nach RiSU sind Elektrosägen (außer Stich-/Dekupiersäge) für Schüler ausgeschlossen, Akkubohrschrauber erst ab Kl. 5/6 unter Aufsicht.
- sachunterricht/kinderrechte.md: „In den Landesverfassungen sind Kinderrechte verankert“ pauschal – Hamburg nennt sie nur in der Präambel, seine Verfassung enthält keine Grundrechte (DKHW 2025). „Recht auf eine Staatsangehörigkeit“ → nach Art. 7 das Recht, eine Staatsangehörigkeit zu erwerben.
- sachunterricht/tiere-winter.md (Sachinfo): „Bei der Winterruhe sinkt die Körpertemperatur nur wenig“ – nach NABU Winterruhe ohne Absenkung der Körpertemperatur.
- sachunterricht/fotosynthese.md: „Bei Licht stellen Pflanzen viel mehr Sauerstoff her, als sie verbrauchen“ – gilt erst oberhalb des Lichtkompensationspunkts; bei schwachem Licht gleichen sich Fotosynthese und Atmung aus.
- sachunterricht/pflanzen-wachstum.md (Sachinfo/Versuche): Keimversuch mit Kresse: „Kresse keimt nur mit Wasser und Wärme“ (Schale im Kühlschrank) – ohne Beleg und so nicht haltbar; Versuch gestrichen.
- werken/werkraum-sicherheit.md: Späne an der Bohrmaschine „mit Handfeger oder Pinsel“ entfernen – nach DGUV 202-068 Bohrspäne nur bei stillstehender Bohrspindel mit einem Staubsauger; Holzstaub wird aufgesaugt, nicht gekehrt oder abgeblasen (RiSU).
- werken/bohren-nageln-leimen.md: Späne an der Tischbohrmaschine „bei Stillstand mit Pinsel“ entfernen – nach DGUV 202-068 mit einem Staubsauger bei stillstehender Bohrspindel.
- werken/bohren-nageln-leimen.md: Nagellänge „2,5- bis 3-mal“ die Dicke des oberen Holzes – nach Uni Rostock ein Drittel im oberen, zwei Drittel im unteren Werkstück (also etwa dreimal).
- werken/bohren-nageln-leimen.md: „Schraubverbindungen sind lösbar und halten fester als Nägel“ – auch Nagelverbindungen gelten als lösbar (Uni Rostock); Aussage gestrichen.
- werken/saegen-feilen-schleifen.md: Feinsäge „Die Zähne zeigen vom Griff weg, gesägt wird beim Vorschieben“ ohne Einschränkung – viele Feinsägen arbeiten nur schwach auf Stoß, solche mit schwenkbarer Angel auf Stoß und Zug (Uni Rostock).
- werken/saegen-feilen-schleifen.md: Laubsägeblatt „erst oben einspannen“ – laut LI Hamburg zuerst an der unteren Schraube einsetzen.
- werken/saegen-feilen-schleifen.md: Schleifstaub „mit Handfeger“ entfernen – Tische und Boden mit einem Staubsauger (Klasse M) reinigen (LI Hamburg; RiSU: Staub nicht aufkehren).
- werken/schneiden-kleben.md: Handhebelschere „Lehrplan 2026, Kl. 3/4“ – der Lehrplan nennt sie (fakultativ) nur für Klassenstufe 4.
- werken/schneiden-kleben.md: „Lösemittelhaltige Kleber gehören nicht in die Grundschule“ – die Handreichung setzt Alleskleber ein (Gefahrstoffverordnung beachten); laut GUV-SI 8037 nur mit ausreichender Lüftung und sofort verschließen.
- schulgarten/gemueseanbau.md: Tabelle „Gemüse nach Pflanzenteilen“: Radieschen und Rote Bete als „Wurzel“ – botanisch Hypokotylknollen (Lexikon der Biologie: Sproßknolle i. w. S.); jetzt die Einteilung des Buchs (Wurzel- und Sprossgemüse, Blatt-, Fruchtgemüse).
- schulgarten/schulgarten-gestalten.md: Beetbreite „höchstens etwa 1,20 m“ – das Buch nennt für Schulbeete die doppelte Armlänge der Schüler (bei Grundschulkindern weniger); jetzt Buchwortlaut.
- sachunterricht/landwirtschaft.md (Sachinfo, Steckbrief, Versuch, Idee): Steckbrief Feldlerche: „die meisten Feldlerchen ziehen im Herbst nach Südwesteuropa (die Fibel nennt sie „Standvogel“)“ – nach NABU Standvogel und Kurzstreckenzieher, häufig überwinternd bei uns, teilweise Ausweichen nach Süden; die Fibel lag also nicht falsch.
- sachunterricht/landwirtschaft.md (Sachinfo, Steckbrief, Versuch, Idee): Kleingruppenhaltung: Frist und Härtefall nach § 45 TierSchNutztV gelten für Anlagen, die vor dem 22.04.2016 genehmigt oder in Benutzung genommen wurden.
- sachunterricht/nahrungskette.md (Sachinfo): „Eine Nahrungskette beginnt immer mit einer Pflanze“ – Destruenten-Nahrungsketten beginnen beim abgestorbenen Bestandsabfall (Kompaktlexikon der Biologie); grüne Pflanzen sind die typischen Produzenten.
- werken/stromkreis-modell.md: „In der Schule wird nur mit Batterien gearbeitet“ – die Handreichung erlaubt die Schülerstromversorgung (Flachbatterie oder zentrale Stromversorgung bis 24 Volt).
- werken/fasern-faeden.md: „Das Schaf wird im Frühjahr geschoren“ – in Deutschland meist einmal im Jahr zwischen April und Mitte Juni (Planet Wissen).
- sachunterricht/fruehblueher.md (Sachinfo): Schutz: „Viele sind giftig (… Winterling, Buschwindröschen)“ und Schneeglöckchen als Beispiel ohne Beleg – jetzt nur die nach BArtSchV besonders geschützten Märzenbecher und Leberblümchen (nur wild lebende Vorkommen).
- sachunterricht/voegel.md (Steckbrief Amsel): Amsel „24 bis 29 cm“ → nach NABU 23–29 cm.
- sachunterricht/voegel.md (Steckbrief Amsel): Weitere Idee „Federsammlung: Federn sammeln“ – Federn heimischer Wildvögel darf man nach dem BNatSchG nicht in Besitz nehmen; gestrichen.
- sachunterricht/wasservoegel.md / fische.md / kleintiere-im-wasser.md (Sachinfo): fische.md: „Ein Friedfisch ist deshalb kein Pflanzenfresser“ – nach Lexikon der Biologie sind Friedfische pflanzen- und kleintierfressende Fische.
- sachunterricht/wasservoegel.md / fische.md / kleintiere-im-wasser.md (Sachinfo): fische.md, Versuch „Warmes Wasser enthält weniger Gas“: Schlusssatz „dass sich Gas im Wasser bei Wärme löst“ war verkehrt (bei Wärme löst sich weniger Gas); Versuch ohne Beleg gestrichen.
- sachunterricht/wasservoegel.md / fische.md / kleintiere-im-wasser.md (Sachinfo): wasservoegel.md: „oder nur mit geeignetem Futter“ füttern – Behörden raten, Wasservögel gar nicht zu füttern.
- werken/messen-anreissen.md: „In Klasse 1/2 wird in cm, ab Klasse 3/4 in mm gemessen“ – laut Lehrplan 2026 in der Schuleingangsphase cm-Einheiten, mm-Einheiten in Klassenstufe 4.
- sachunterricht/haustiere.md (Züchter): „Hunde- und Katzenwelpen sollen frühestens mit acht Wochen …“ – die Verordnung gilt nur für Hunde und verlangt „über acht Wochen“; Katzen gestrichen.
- sachunterricht/wiese.md: „Naturnahe Pflege (ein- bis zweimal im Jahr mähen) – auch ein Rasen kann zur Blumenwiese werden“ war zu einfach: nach dem Schulgarten-Handbuch reicht es nicht, das Mähen einzustellen; der Boden muss ausgemagert werden (zweimalige Mahd mit Abtransport des Heus, oft mehr als 10 Jahre).
- sachunterricht/Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar): amphibien/gewaesser: Krötenwanderung mit [[gwf 61]] belegt – steht auf gwf 89; Metamorphose-Schritte (Hinterbeine vor Vorderbeinen, Lungenatmung) stehen nicht in der Fibel, jetzt [[anlkaul 1]]
- sachunterricht/Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar): gewaesser/teich-see/fische/wasservoegel: Sicherheitsregeln („rutschige Ufer meiden“, „Hände waschen“, „Rettungsregeln“, „Ufer nicht betreten“) mit [[gwf 77]] belegt – dort steht nur Mückenschutz; ersetzt durch die Regeln aus [[tpw 46–48]]
- sachunterricht/Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar): gewaesser/teich-see: „Müll, Dünger, Abwasser, Begradigung, Wasserentnahme belasten Gewässer“ mit [[gwf 57]] belegt – steht dort nicht; ersetzt durch [[gsm-2026-3 24]]
- sachunterricht/Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar): wasservoegel/gewaesser: „Viele Wasservögel fetten ihr Gefieder (Bürzeldrüse)“ mit [[gwf 56–57]] belegt – richtig gwf 67, dort: Gänse, Enten, Wasseramseln; Reiher mit verkümmerter Bürzeldrüse
- sachunterricht/Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar): haustiere: „Leinenpflicht und Hundeführerschein je nach Bundesland verschieden“ – Fibel nennt keine Leinenpflicht, nur: Hundeführerschein in einigen Teilen Pflicht (htf 25)
- sachunterricht/Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar): haustiere: Online-Welpen/Händler nur mit htf 23, Essigwasser nur mit htf 9 belegt – ergänzt htf 31 bzw. htf 40; Vögel htf 54–59
- sachunterricht/Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar): wald: „Mischwälder artenreicher als Monokulturen“, Boden-/Kohlenstoffaussagen mit [[wb 10]] belegt – stehen dort nicht; jetzt wf 3, 29, 80, wb 89, tiw 4–8; Rettungs-App mit wb 29 belegt – steht in tiw 28
- sachunterricht/Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar): lebensmittel-wertschaetzen: Schimmel-Regeln mit zgt 10 belegt – Grundwissen steht auf zgt 8

## Gestrichene Stellen (alter Wortlaut)

### mathe/roemische-zahlen.md

- Sachinfo „Zahlensysteme im Vergleich“ (ersetzt): Unsere Zahlschrift ist ein **Stellenwertsystem**: zehn Ziffern 0 bis 9, der Wert einer Ziffer hängt von ihrer Stelle ab. Andere Kulturen schrieben Zahlen anders: Römische Zahlen sind ein **additives System**, ägyptische Zeichen ein **Bündelungssystem**. Der Vergleich zeigt, warum das Stellenwertsystem so mächtig und die Null so wichtig ist.
- Sachinfo „Regeln“ (ersetzt): Die Werte werden **addiert** (III = 3, XVI = 16). Steht ein kleineres Zeichen **vor** einem größeren, wird es **abgezogen** (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900). Ein Zeichen steht höchstens dreimal hintereinander (auf Uhren steht aber oft IIII statt IV). Es gibt keine Null.
- Sachinfo „Ägyptische Zahlen“ (Teil gestrichen): … ein **Additionssystem** ohne Stellenwert, das keine Null brauchte.
- Sachinfo „Zweiersystem“ (Satz gestrichen): So lässt sich zeigen, dass auch ein Stellenwertsystem mit anderer Basis funktioniert.
- Typische Fehler: VV statt X; IIII statt IV (auf Uhren ist IIII allerdings üblich). → „VV statt X“ gestrichen
- Typische Fehler: Römische Zahlen werden stellenweise gelesen.
- **Römische Zahlen suchen:** Uhren, Kirchen, Buchkapitel, Jahreszahlen an Gebäuden fotografieren.
- **Geheimschrift-Werkstatt:** Mit ägyptischen Zeichen Nachrichten schreiben.
- **Zweiersystem mit Fingern:** Mit einer Hand bis 31 zählen.
- **Römische Zahlen legen:** Mit Streichhölzern oder Stäbchen Zahlen legen, Streichholz-Rätsel („Lege eine Streichholz um: VI + IV = X“).
- **Eigene Zahlschrift erfinden:** Kinder entwerfen ein eigenes Zahlsystem und schreiben eine Botschaft mit Zahlen.
- **Rechnen ohne Null:** Aufgaben mit römischen Zahlen lösen und das Problem erleben.
- **Geburtsjahre schreiben:** Das Jahr der Einschulung oder der Geburt in römischen Zahlen.
- **Binärarmband:** Perlen in zwei Farben als Binärzahl – Namen oder Alter kodieren.
- **Zahlensystem-Museum:** Poster zu römischen, ägyptischen, babylonischen und indisch-arabischen Zahlen.
- **Römisches Domino:** Zahlen und römische Zeichen verbinden.
- **Zahlen-Memory:** Römische und arabische Schreibweisen.
- **Zahlen-Kryptografie:** Kinder verschlüsseln Botschaften in selbst gewählten Zahlzeichen.
- **Binär-Fingerspiel:** An den Fingern bis 31 zählen (jeder Finger = eine Potenz von 2).
- **Zahlenrätsel:** „Ich bin das römische Zeichen für 50. Welcher Buchstabe bin ich?“
- **Hilfen:** Tabelle mit allen Zeichen, Umwandlungsschritte auf Karten.
- **Fördern:** Erst bis 20 (I bis XX), dann bis 100.
- **Fordern:** Große Zahlen (MCMXCIX), Subtraktionsregel erklären, Binärzahlen umrechnen, Zahlensysteme vergleichen.
- **Fächerverbindung:** Geschichte (Römer, Ägypter), Technik (Computer).

### mathe/zeit-uhr.md

- Sachinfo „Zeit als Größe“ (ersetzt): Zeit ist eine besonders abstrakte Größe: Man kann sie nicht sehen oder anfassen. Kinder unterscheiden **Zeitpunkte** (Wann? – Uhrzeit, Datum: 8:15 Uhr) und **Zeitspannen** (Wie lange? – Dauer: 45 Minuten). Erste Zugänge sind Rhythmen: Tagesablauf, Wochentage, Jahreszeiten.
- Sachinfo „Die Uhr lesen lernen“ (ersetzt): Umgangssprachlich: „Viertel nach 3“, „halb 4“ (= 3:30!), „Viertel vor 4“, regional auch „viertel 4“ (= 3:15) und „dreiviertel 4“ (= 3:45), besonders in Sachsen und Thüringen.
- Sachinfo „Die Uhr lesen lernen“: Die Reihenfolge ist wichtig: erst **volle Stunden**, dann **halbe**, dann **Viertelstunden**, dann **Fünf-Minuten-Schritte** und zuletzt **genaue Minuten**. Der kleine Zeiger zeigt die Stunde, der große die Minuten.
- Sachinfo „Einheiten“ (ersetzt, gestrichen: Woche, 365/366 Tage, „52 Wochen und einen Tag“): 1 min = 60 s, 1 h = 60 min, 1 Tag = 24 h, 1 Woche = 7 Tage, 1 Jahr = 12 Monate = 365 Tage (Schaltjahr 366); ein Jahr hat 52 Wochen und einen Tag (im Schaltjahr zwei Tage).
- Sachinfo „Digital und analog“: **Analoge Uhren** zeigen den Zeitverlauf anschaulich, **digitale Uhren** liefern genaue Zahlen. Kinder sollen beide Zeitangaben kennen und die **24-Stunden-Angabe** (15:30 Uhr = halb vier nachmittags) verstehen.
- Sachinfo „Rechnen mit Zeit“: Zeitspannen werden durch **Ergänzen** berechnet, am besten in Schritten am **Zeitstrahl**: von 7:45 Uhr bis 9:10 Uhr → 15 min bis 8:00, 1 h bis 9:00, 10 min → 1 h 25 min. Wichtig: 1 h = 60 min, nicht 100.
- Unterrichtsideen (doppelt zu primakom „Wandkalender“): - **Klassenkalender:** Geburtstage, Feiertage, Ferien.
- „Halb 4“ wird als 4:30 Uhr verstanden.
- Stunden- und Minutenzeiger werden verwechselt.
- Zeitspannen werden wie Dezimalzahlen berechnet (9:10 − 7:45 = 1:65).
- **Lernuhr** (siehe Ausprobieren) und Bastel-Uhren aus Papptellern.
- **Tagesablauf-Zeitstrahl:** Kinder zeichnen ihren Tag mit Uhrzeiten und Tätigkeiten.
- **Eine Minute schätzen:** Augen zu, aufstehen, wenn man glaubt, eine Minute ist um.
- **Stundenplan-Rechnen:** Wie lange dauert Schule? Wie viele Minuten Pause?
- **Zeit in der Geschichte:** Sonnenuhr, Sanduhr, Kerzenuhr, Wasseruhr bauen und vergleichen.
- **Uhr-Memory:** Analoge und digitale Uhren, Zeitwort und Uhr.
- **Zeigerstellen mit dem Körper:** Arme als Zeiger – „Zeige 6:15 Uhr“.
- **Zeitspannen-Duell:** Karten mit Start- und Endzeit, wer die Dauer zuerst nennt, gewinnt.

### mathe/programmieren.md

- Sachinfo „Informatisches Denken“ (ersetzt): Ein **Algorithmus** ist eine eindeutige Schritt-für-Schritt-Anleitung, die zu einem Ziel führt – wie ein Rezept, eine Spielregel oder eine Wegbeschreibung. **Programmieren** heißt, Algorithmen so aufzuschreiben, dass eine Maschine sie ausführen kann. In der Grundschule geht es um **Denkweisen**: Probleme zerlegen, Muster erkennen, Schritte planen, Fehler suchen.
- Sachinfo „Stufen“: 1. **Unplugged (analog):** ohne Computer – Kinder steuern sich gegenseitig mit Pfeilkarten durch ein Raster, Roboter-Spiele, Tanz-Algorithmen. 2. **Programmierbare (Boden-)Roboter:** Bee-Bot, Blue-Bot, Ozobot – Befehle eingeben und ausprobieren. 3. **Visuelle Programmierung:** Blöcke zusammensetzen, z. B. Scratch Jr, Scratch, Open Roberta, Calliope mini.
- Sachinfo „Grundbegriffe“ (durch GI-Grundbausteine ersetzt; „Schleife“ steht schon unter „Begriffe des Programmierens“): - **Befehl:** einzelne Anweisung (vor, links drehen) - **Sequenz:** Reihenfolge der Befehle - **Schleife:** Wiederholung („4-mal: vor, rechts“) [[pkedform 5]] - **Bedingung:** wenn – dann - **Debuggen:** Fehler finden, Programm prüfen und verbessern
- Links/rechts-Drehungen aus Sicht des Roboters werden verwechselt.
- Drehen und Bewegen werden zu einem Befehl zusammengezogen.
- Schleifen werden nicht genutzt, Programme werden sehr lang.
- **Roboter-Spiel auf dem Schulhof:** Ein Kind ist Roboter, das andere programmiert.
- **Tanz-Algorithmus:** Eine Choreografie als Befehlsfolge mit Schleifen.
- **Pixelbilder:** Bilder als Zahlencodes – Grundidee digitaler Bilder.
- **Scratch Jr:** Einfache Geschichten und Animationen programmieren.
- **Roboter-Befehl:** Partnerspiel mit Pfeilkarten.
- **Schleifen-Tanz:** Bewegungen wiederholen („3-mal klatschen, 2-mal stampfen“).
- **Fehler-Fahndung:** Ein Programm hat einen Fehler, wer findet ihn zuerst?

### mathe/muster-folgen.md

- Sachinfo „Muster als Grundidee“ (ersetzt): Mathematik wird oft als **„Wissenschaft von den Mustern“** bezeichnet. Kinder sollen Regelmäßigkeiten **erkennen, beschreiben, fortsetzen, begründen** und **selbst erfinden**. Das schult genaues Hinsehen und Begründen. In der Grundschule sind das **Farb- und Formenfolgen**, **Zahlenfolgen** und **Muster in Rechnungen**. [[ohne Beleg]]
- Sachinfo „Arten von Mustern“ (ersetzt): Wiederholungsmuster (ABAB, AABAAB), Zahlenfolgen (2, 4, 6, 8 …; 1, 2, 4, 8 …; 1, 4, 9, 16 … Quadratzahlen), wachsende Muster und Figurenfolgen (Plättchentreppen, Streichholzfiguren, Dreieckszahlen), Muster in Rechnungen (1 + 9, 2 + 8 …; 11 · 11, 111 · 111), Muster in der Hundertertafel sowie Bandornamente und Parkette. [[ohne Beleg]]
- Sachinfo „Beschreiben und Begründen“ (ersetzt): Kinder lernen, Regeln in Worten auszudrücken („Es kommen immer 3 dazu“) und vorherzusagen („Das 10. Muster hat … Plättchen“). Gute Muster-Aufgaben fragen nicht nur nach dem nächsten Glied, sondern nach der **Regel** und nach der **Begründung** („Warum bleibt die Summe immer 10?“). Bei wachsenden Figuren hilft die Frage: **Was bleibt gleich, was kommt dazu?** So lernen Kinder, Vermutungen aufzustellen und zu prüfen. Sprache und Zeichnung unterstützen. [[ohne Beleg]]
- Sachinfo „Muster fordern und fördern“ (ersetzt): Muster eignen sich für **natürliche Differenzierung**: Alle Kinder können ein Muster entdecken, verschiedene Tiefen erreichen und ihre Entdeckungen mitteilen. [[ohne Beleg]]
- Typische Fehler (ersetzt): - Bei wachsenden Figuren wird immer die gleiche Anzahl dazugelegt, obwohl sie wächst. [[ohne Beleg]]
- Nur das nächste Glied wird betrachtet, die Regel nicht verallgemeinert.
- **Musterketten:** Aus Perlen, Plättchen oder Steckwürfeln Muster legen und fortsetzen.
- **Mustertheater:** Kinder stellen sich als Muster auf (stehen – sitzen – hocken). Kinder stellen Muster mit Bewegungen dar (klatschen, stampfen, hüpfen).
- **Hundertertafel-Muster:** Reihen färben, Muster beschreiben (Diagonalen, Zickzack).
- **Streichholz-Muster:** Treppen und Zäune bauen, wie viele Hölzer für n Stufen?
- **Muster in der Natur:** Schneckenhäuser, Blätter, Sonnenblumen; Fibonacci als Ausblick.
- **Muster auf Stoffen:** Stoffmuster sammeln und beschreiben.
- **Zahlenfolgen erfinden:** Eine Regel ausdenken, Partner findet sie.
- **Rhythmus und Musik:** Rhythmusmuster klatschen und notieren.
- **Muster raten:** Ein Kind legt den Anfang, die anderen setzen fort.
- **Wer findet die Regel?** Zahlenfolge vorgeben, Regel erraten.
- **Muster-Memory:** Musterkarten und passende Regel.
- **Stempelmuster:** Mit Stempeln Muster legen.
- **Muster klatschen:** Rhythmen im Kreis weitergeben.

### mathe/umfang-flaeche.md

- Der **Umfang** ist die Länge der Randlinie (Zaun um einen Garten), der **Flächeninhalt** die Größe der Fläche (Rasen im Garten). Beide Größen können unabhängig voneinander verändert werden: Zwei Rechtecke mit gleichem Umfang können verschiedenen Flächeninhalt haben und umgekehrt.
- Flächen werden mit Einheitsquadraten ausgelegt (Kästchen, Fliesen, Plättchen) und gezählt; beim Rechteck geht das schnell mit **Reihen mal Spalten** – ein Bezug zum Einmaleins-Punktefeld. Danach kommen Einheiten: **1 cm²** ist die Fläche eines Quadrats mit 1 cm Seitenlänge. Rechteck: Fläche = Länge · Breite; Umfang = 2 · (Länge + Breite). Die Formeln entstehen aus dem Auslegen; zusammengesetzte Figuren werden zerlegt.
- Ein Würfel mit 1 cm Kantenlänge hat den Rauminhalt 1 cm³; ein Quader mit 4 cm, 3 cm und 2 cm Kantenlänge hat 24 cm³. Liter und Milliliter hängen damit zusammen: 1 l = 1 dm³.
- Flächeninhalt und Umfang werden verwechselt.
- Es wird angenommen, größere Fläche bedeute immer größeren Umfang.
- **Zaun bauen:** Mit 20 Streichhölzern oder einem Faden (fester Umfang) möglichst große Weideflächen umzäunen.
- **Geobrett:** Figuren mit gleichem Umfang, aber verschiedenem Flächeninhalt spannen.
- Beim Umfang auf Kästchenpapier werden die Kästchen am Rand gezählt statt der Randstrecken.
- Einheiten werden verwechselt (cm statt cm²).
- Unterrichtsideen „Quader aus 12 Würfeln“ (nur letzter Satz gestrichen): … Ohne Berücksichtigung der Lage gibt es vier Quader: 1 × 1 × 12, 1 × 2 × 6, 1 × 3 × 4, 2 × 2 × 3.
- **Fliesenleger:** Den Tisch oder Klassenraum mit Quadraten (z. B. Zeitungsquadraten, 1 m²) auslegen.
- **Pentominos:** Alle 12 Pentominos haben denselben Flächeninhalt (5 Quadrate) – aber auch denselben Umfang? (Nein: einer hat 10, die anderen 12 Kästchenseiten.)
- **Verpackungen:** Rauminhalt von Schachteln mit Würfeln bestimmen.
- **Wer hat die größte Fläche?** Mit einem Faden mit festem Umfang Formen legen.
- **Quadrat-Zauber:** Mit 12 Plättchen alle Rechtecke legen.
- **Schätzduell:** Fläche eines Kartons schätzen, dann auslegen.
- **Hilfen:** Karopapier, Auslegematerial, Einheitswürfel.
- **Fordern:** zusammengesetzte Figuren, Aufgaben mit fehlender Seite, Optimierungsfragen (Welches Rechteck hat bei gegebenem Umfang die größte Fläche?).

### mathe/vergroessern-parkette.md

- Wird eine Figur **maßstäblich vergrößert**, werden alle Strecken mit demselben Faktor multipliziert: Bei **2 : 1** werden alle Seiten doppelt so lang, bei **1 : 2** wird verkleinert. Die Form bleibt gleich, die Winkel bleiben erhalten, nur die Größe ändert sich (**Ähnlichkeit**). Auf Kästchenpapier gelingt das gut: Aus 1 Kästchen werden 2. Der **Maßstab** gibt den Faktor an – bei Landkarten und Plänen ist das alltäglich (1 : 100: 1 cm auf dem Plan sind 100 cm in Wirklichkeit). Bei einer Vergrößerung mit 2 : 1 wird die Fläche viermal so groß.
- Sachinfo „Welche Figuren pflastern lückenlos?“ (gestrichen, Definition und Escher stehen schon belegt unter „Parkettieren“): Ein **Parkett** bedeckt eine Fläche lückenlos und ohne Überlappung mit Figuren. Mit Quadraten, Rechtecken, gleichseitigen Dreiecken und regelmäßigen Sechsecken geht das, ebenso mit jedem beliebigen Dreieck und jedem Viereck; mit regelmäßigen Fünfecken nicht. Die Winkel, die an einem Punkt zusammenstoßen, müssen zusammen 360° ergeben. M. C. Escher hat Parkette mit Tieren gestaltet; Kinder können eigene Parkettfiguren erfinden, indem sie an einer Seite eines Quadrats etwas wegschneiden und es an der gegenüberliegenden Seite wieder ansetzen.
- Nur eine Seite wird verdoppelt, die Form verzerrt sich.
- Beim Vergrößern werden Abstände nicht mitvergrößert.
- Parkettfiguren werden mit Lücken oder überlappend gelegt.
- Beim Fortsetzen eines Bandornaments wird die Grundeinheit nicht erkannt.
- **Parkettwerkstatt:** Mit Moosgummi-Formen Parkette legen und aufkleben.
- **Escher-Parkette:** Eine Seite eines Quadrats verändern und das Stück gegenüber ansetzen.
- **Vergrößern mit Gitter:** Ein Bild auf ein größeres Gitter übertragen.
- **Maßstab erleben:** Zimmer im Maßstab 1 : 20 zeichnen oder Modelle bauen.
- **Karten lesen:** Maßstab von Karten untersuchen und Entfernungen bestimmen.
- **Parkett-Puzzle:** Formen so legen, dass keine Lücken entstehen.
- **Zeichen-Staffel:** Eine Gruppe beginnt ein Muster, die nächste setzt es fort.
- **Vergrößerungs-Rätsel:** Original und vergrößertes Bild zuordnen.
- **Hilfen:** Schablonen, Gitterpapier, Vorlagen zum Nachfahren.
- **Fordern:** Maßstabsrechnen, Parkette mit mehreren Formen, Bandornamente nach ihren Symmetrien ordnen.
- **Fächerverbindung Kunst:** Escher, Ornamente, Mosaike.

### mathe/gewichte.md

- Sachinfo (doppelt zu „Repräsentanten selbst auswiegen“): Wie bei den Längen geht der Weg vom **direkten Vergleich** (in den Händen abwägen) über die **Balkenwaage** zum Wiegen mit **Standardeinheiten**.
- Sachinfo „Masse und Gewicht“ (doppelt zum belegten Folgeabsatz und zu „Die Besonderheit des Gewichts“): Im Alltag sagen wir „Gewicht“, fachlich meint man die **Masse** (in g, kg, t). Das Gewicht ist die Kraft, mit der ein Körper zur Erde gezogen wird. Für die Grundschule genügt: Wir **wiegen** und sprechen vom Gewicht, die Einheiten sind g, kg und t.
- Einheiten (zusammengefasst und belegt): - 1 kg = 1 000 g (½ kg = 500 g, ¼ kg = 250 g) / - 1 t = 1 000 kg
- Sachinfo „Wiegen“ (ersetzt; gestrichen: Briefwaage, „Waage auf null stellen, Last gleichmäßig legen“): Waagen: **Balkenwaage** (Gleichgewicht), Küchenwaage, Personenwaage, Briefwaage, Federwaage. Kinder lernen, die passende Waage auszuwählen und zu benutzen: Waage auf null stellen, Last gleichmäßig legen, Skala ablesen. Auch das **Vergleichen** ohne Zahlen (Balkenwaage im Gleichgewicht) ist wichtig.
- Sachinfo (doppelt zu „Gewicht fühlen“): Schwer bedeutet nicht groß: Ein Wattebausch ist groß und leicht, ein Stein klein und schwer.
- Größe wird mit Gewicht gleichgesetzt.
- Skalen werden falsch abgelesen (Zwischenstriche).
- Beim Umrechnen fehlen Nullen (2 kg 50 g wird als 250 g geschrieben statt 2 050 g).
- **Wiegestationen:** Schulsachen schätzen, wiegen und nach Gewicht ordnen.
- **1-kg-Tüten packen:** Mit Sand, Reis oder Kastanien genau 1 kg abfüllen.
- **Rezepte wiegen:** Backen und Kochen mit Mengenangaben in g und kg.
- **Briefwaage:** Briefe wiegen, Portotabelle lesen.
- **Gewicht raten:** Gegenstand mit geschlossenen Augen heben und schätzen.
- **Leicht oder schwer?** Gegenstände nach Gewicht sortieren.
- **Mit der Waage im Gleichgewicht:** Gewichte kombinieren, bis die Waage ausgeglichen ist.

### mathe/geodreieck-zirkel.md

- Sachinfo „Geodreieck richtig nutzen“ (doppelt zu „Parallelen und rechte Winkel zeichnen“): Mit dem Geodreieck zeichnet man gerade Linien, parallele und senkrechte Linien und misst Strecken und Winkel. Genaues Arbeiten erfordert Übung und Geduld.
- Sachinfo „Zirkel und Kreis“ (ersetzt; Durchmesser und Zirkelhaltung stehen belegt unter „Umgang mit dem Zirkel“): Ein Kreis besteht aus allen Punkten, die vom **Mittelpunkt M** den gleichen Abstand haben. Dieser Abstand ist der **Radius r**. Der **Durchmesser d** ist doppelt so lang wie der Radius. So geht's: Radius einstellen, Spitze fest in den Mittelpunkt setzen, Zirkel am Griff gleichmäßig drehen. Zirkelmuster (Blumen, Rosetten) sind eine kreative Anwendung.
- Sachinfo „Vierecke zeichnen“ (gehört zu Ebene Figuren, dort belegt): Quadrat, Rechteck, Raute, Parallelogramm, Trapez und Drachenviereck lassen sich nach Eigenschaften ordnen (parallele Seiten, gleich lange Seiten, rechte Winkel). Das Quadrat hat alle diese Eigenschaften und gehört zu allen Familien. Beim Zeichnen werden die Eigenschaften erlebbar: Rechteck mit 4 rechten Winkeln, Parallelogramm mit zwei Paaren paralleler Seiten, Raute mit 4 gleich langen Seiten.
- Radius und Durchmesser werden verwechselt.
- Beim Messen wird am Rand statt beim Nullpunkt angesetzt.
- Die Zirkelspitze verrutscht, der Kreis schließt nicht.
- **Zirkelkunst:** Rosetten, Blumenmuster und Mandalas mit dem Zirkel zeichnen und ausmalen.
- **Haus der Vierecke:** Vierecke nach Eigenschaften sortieren.
- **Geodreieck-Führerschein:** Stationen mit Aufgaben (Messen, Parallelen, rechte Winkel).
- **Plan zeichnen:** Klassenzimmer oder Schulhof maßstabsgetreu zeichnen.
- **Winkel suchen:** Im Raum rechte Winkel finden und prüfen.
- **Zeichenrätsel:** Ein Kind beschreibt eine Figur, das andere zeichnet.
- **Schätzen und Messen:** Länge schätzen, dann messen – wer liegt am nächsten?
- **Linienrennen:** Mit Geodreieck Linien in Spuren zeichnen, ohne den Rand zu berühren.
- **Hilfen:** Geodreieck mit farbigen Markierungen, Linienvorlagen; Geodreieck und Zirkel für Linkshänder bereithalten.
- **Fordern:** Winkel messen und zeichnen, Figuren nach Beschreibung konstruieren.

### mathe/schriftliche-multiplikation.md

- Unterrichtsideen / Weitere Ideen: - **Anwendungen:** Preise, Wegstrecken, Verpackungseinheiten.
- Spiele und Methoden: - **Ergebnis-Bingo:** Karten mit Produkten.
- Spiele und Methoden: - **Multiplikations-Memory:** Aufgabe und Ergebnis mit Malkreuz.

### mathe/schriftliche-subtraktion.md

- Typische Fehler / Weitere: - Kinder, die zu Hause ein anderes Verfahren gezeigt bekommen, mischen die Übertragstechniken.
- Unterrichtsideen / Weitere Ideen: - **Tauschbörse mit Spielgeld:** 1-€-Münzen in 10-ct-Münzen tauschen und so Minusaufgaben lösen.
- Unterrichtsideen / Weitere Ideen: - **Nullen-Werkstatt:** Gezielt Aufgaben wie 600 − 248 oder 1000 − 374 untersuchen.
- Spiele und Methoden: - **Subtraktions-Bingo:** Bingokarten mit Differenzen.

### mathe/zahlenraum-1000.md

- Typische Fehler / Weitere: - Beim Weiterzählen über Hunderter: Auf 299 folgt „2100“ statt 300.
- Unterrichtsideen / Weitere Ideen: - **Tausend sammeln:** Die Klasse sammelt 1000 Dinge und bündelt sie in Zehnerbecher und Hunderterkisten.
- Unterrichtsideen / Weitere Ideen: - **Zahlenstrahl im Flur:** Ein 10 m langer Strahl, jeder Meter ein Hunderter.
- Spiele und Methoden: - **Zahlenjagd:** Zahlenkarten im Raum verstecken, Aufgaben wie „Finde die Zahl 758“.

### mathe/zufall.md

- Unterrichtsideen / Weitere Ideen: - **Würfelrennen:** 11 Pferde (2–12) laufen bei ihrer Würfelsumme einen Schritt – welches gewinnt am häufigsten?
- Unterrichtsideen / Weitere Ideen: - **Münzwurf-Serien:** Kinder werfen 50-mal, Ergebnisse als Strichliste.
- Unterrichtsideen / Weitere Ideen: - **Wetterbericht:** Was bedeutet „30 Prozent Regenwahrscheinlichkeit“?
- Spiele und Methoden: - **Würfelduell:** Wer hat mehr Sechsen?

### mathe/halbschriftlich.md

- Unterrichtsideen / Weitere Ideen: - **Aufgabenpäckchen mit Mustern:** 27 · 4, 27 · 40, 27 · 400.
- Unterrichtsideen / Weitere Ideen: - **Rechenweg-Kärtchen:** Kärtchen mit Teilschritten in die richtige Reihenfolge bringen.
- Spiele und Methoden: - **Rechenwege raten:** Ein Kind rechnet, die anderen raten, welche Strategie benutzt wurde.
- Spiele und Methoden: - **Fehlerjäger:** Rechenwege mit Fehlern finden und korrigieren.
- Differenzierung: - **Hinweis:** Nicht alle Kinder müssen alle Strategien nutzen – wichtig ist, dass sie einen sicheren Weg haben und andere verstehen.

### mathe/schriftliche-addition.md (Sachinfo)

- Sachinfo „Produktives Üben mit Ziffernkarten“ (Satz gestrichen): Hintergrund: Drei dreistellige Summanden verbrauchen alle neun Ziffernkarten; ihre Ziffernsumme ist 45, deshalb ist jede so gebildete Summe durch 9 teilbar.

### mathe/wuerfelgebaeude.md (Sachinfo)

- Sachinfo „Bauplan und Ansichten im Vergleich“: Ein Bauplan beschreibt ein Würfelgebäude, das nach den Bauregeln gebaut ist, **vollständig**: Für jedes Feld steht fest, wie hoch der Turm dort ist. Seitenansichten und eine einfache Draufsicht (nur der Umriss von oben) reichen dagegen nicht immer: Würfel, die von allen Seiten verdeckt sind, zeigt keine Ansicht.
- Sachinfo „Was heißt verschieden?“ (Absatz gestrichen, Matherad-Teil bleibt): Bei den 15 Gebäuden zählen Gebäude als gleich, wenn man sie auf der Bauunterlage nur dreht; Spiegelbilder (z. B. ein „L“ und ein umgekehrtes „L“ aus vier Würfeln) zählen als verschieden – sonst sind es 12. Darf man Gebäude auch kippen oder umdrehen, werden es noch weniger. Deshalb vorher gemeinsam klären, was „gleich“ und „verschieden“ bedeuten soll.

### mathe/zahlenmauern.md (Sachinfo)

- Sachinfo „Rechendreiecke“: Innen liegen Plättchen oder Zahlen in den drei Feldern, außen steht die Summe der beiden angrenzenden Felder. Rechendreiecke können vorwärts (innen → außen) und rückwärts (aus den Außenzahlen die Innenzahlen finden) gelöst werden. Rückwärts ist anspruchsvoller und lädt zum Probieren und systematischen Denken ein.

### mathe/sachaufgaben.md (Typische Fehler)

- Typische Fehler (ersetzt): - Schlüsselwörter werden mechanisch übersetzt („mehr“ heißt immer plus): „Anna hat 8 Murmeln, das sind 3 mehr als Ben. Wie viele hat Ben?“ – gerechnet wird trotz „mehr“ minus.

### mathe/kombinatorik.md

- Unterrichtsideen / Weitere Ideen: - **Anziehpuppen:** Papierpuppen mit Kleidung – alle Kombinationen legen.
- Unterrichtsideen / Weitere Ideen: - **Eiscafé:** Becher mit zwei Kugeln aus Papier gestalten.
- Unterrichtsideen / Weitere Ideen: - **Fahnen gestalten:** Mit drei Farben dreistreifige Fahnen – wie viele?
- Spiele und Methoden: - **Möglichkeiten-Jagd:** Wer findet in einer Minute die meisten Möglichkeiten?
- Spiele und Methoden: - **Rate die Reihenfolge:** Drei Kinder stellen sich auf, wer findet alle Aufstellungen?

### mathe/schriftliche-addition.md

- Unterrichtsideen / Weitere Ideen: - **Mit Geld rechnen:** Scheine und Münzen tauschen, um das Bündeln sichtbar zu machen.
- Unterrichtsideen / Weitere Ideen: - **Plakat „So geht’s“:** Schritt für Schritt mit Beispiel gestalten.
- Spiele und Methoden: - **Ziffernkarten-Duell:** Jedes Kind bildet aus sechs Karten zwei dreistellige Zahlen; wessen Summe liegt näher an der Zielzahl?
- Spiele und Methoden: - **Summen-Bingo:** Karten mit Summen, Aufgaben werden genannt.

### mathe/daten-diagramme.md

- Typische Fehler / Weitere: - Strichlisten ohne Fünferbündel sind schwer zu zählen.
- Unterrichtsideen / Weitere Ideen: - **Wetterbeobachtung:** Einen Monat Temperatur messen und als Liniendiagramm zeichnen.
- Unterrichtsideen / Weitere Ideen: - **Schulweg-Verkehrszählung:** Autos, Fahrräder, Fußgänger zählen (mit Sicherheit).
- Unterrichtsideen / Weitere Ideen: - **Daten im Schulgarten:** Pflanzenhöhen, Ernteerträge.
- Spiele und Methoden: - **Schätzspiel:** Wie viele Kinder mögen Pizza? Schätzen, dann umfragen.

### mathe/wuerfelgebaeude.md

- Typische Fehler / Weitere: - Vorder- und Seitenansicht werden verwechselt.
- Unterrichtsideen / Weitere Ideen: - **Würfelstadt:** Gemeinsam eine Stadt bauen, Pläne zeichnen.
- Unterrichtsideen / Weitere Ideen: - **Mindestens – höchstens:** Zu einer Ansicht das kleinste und das größte passende Gebäude bauen.

### mathe/zahlenmauern.md

- Typische Fehler / Weitere: - Beim Rückwärtsrechnen in der Mauer wird addiert statt subtrahiert.
- Typische Fehler / Weitere: - Entdeckerpäckchen werden gerechnet, aber das Muster wird nicht beschrieben.
- Unterrichtsideen / Weitere Ideen: - **Pyramiden im Schulhof:** Mit Kreide große Zahlenmauern malen, Kinder besetzen Steine.
- Spiele und Methoden: - **Ratespiel:** „Mein Deckstein ist 15, welche Grundzahlen?“

### mathe/sachaufgaben.md

- Unterrichtsideen / Weitere Ideen: - **Fermi-Fragen:** Wöchentliche Schätzfrage mit Lösungsplakat.
- Unterrichtsideen / Weitere Ideen: - **Aufgaben-Doktor:** Aufgaben mit fehlenden oder zu vielen Angaben „heilen“.
- Unterrichtsideen / Weitere Ideen: - **Tagesaufgabe:** Jeden Tag eine Aufgabe aus dem Schulalltag (Mittagessen, Pausenverkauf, Busfahrt).
- Unterrichtsideen / Weitere Ideen: - **Aufgaben im Projekt:** Klassenfahrt, Schulfest, Schulgarten mit Rechnungen planen.
- Spiele und Methoden: - **Rechengeschichten raten:** Rechnung wird genannt, Kinder erfinden die Geschichte.
- Spiele und Methoden: - **Detektiv-Spiel:** Welche Angaben brauchen wir? Streiche Unwichtiges.

### mathe/laengen.md (Sachinfo)

- Sachinfo „Stufen beim Einführen eines Größenbereichs“ (ganzer Abschnitt): ### Stufen beim Einführen eines Größenbereichs Kinder durchlaufen typischerweise diese Stufen: 1. **Direkt vergleichen** (Stifte nebeneinanderlegen) 2. **Indirekt vergleichen** (mit einem Band) 3. Mit **Körpermaßen** messen (Spanne, Elle, Schritt, Fuß) – und feststellen, dass die Ergebnisse verschieden sind 4. Mit **genormten Einheiten** messen: Millimeter, Zentimeter, Dezimeter, Meter, Kilometer

### mathe/einspluseins.md (Typische Fehler)

- Typische Fehler (ersetzt durch Beleg aus gm-78 S. 8, Balkenwaagen-Satz bleibt): - Das Gleichheitszeichen wird als „ergibt“ verstanden, nicht als „ist gleich viel wie“ (3 + 4 = ☐ + 5 wird mit 7 gelöst). 

### mathe/symmetrie.md (Sachinfo)

- Sachinfo: Manche Figuren haben mehrere Achsen (Quadrat 4, Rechteck 2, gleichseitiges Dreieck 3, Kreis unendlich viele – jede Gerade durch den Mittelpunkt), andere keine (z. B. ein Parallelogramm, das weder Rechteck noch Raute ist). Die Diagonalen eines Rechtecks sind keine Symmetrieachsen, es sei denn, es ist ein Quadrat.

### mathe/zahlenraum-million.md (Sachinfo)

- Sachinfo: Große Zahlen werden durch Vergleiche vorstellbar: Eine Million Sekunden sind etwa 11,5 Tage.

### mathe/zahlzerlegung.md (Sachinfo)

- Sachinfo: Verdoppeln und Halbieren sind besondere Zerlegungen in zwei gleiche Teile; nur gerade Zahlen lassen sich in zwei gleiche (ganze) Teile zerlegen.

### mathe/zahlenraum-100.md

- Typische Fehler / Weitere: - In der Hundertertafel wird nach unten mit +1 statt +10 gedacht.
- Unterrichtsideen / Weitere Ideen: - **Hundertertafel-Puzzle:** Zerschnittene Tafelausschnitte wieder zusammensetzen.
- Unterrichtsideen / Weitere Ideen: - **Zahlenstrahl-Kordel:** Eine lange Schnur durchs Klassenzimmer mit Wäscheklammern und Zahlenkarten – Zahlen einordnen.
- Unterrichtsideen / Weitere Ideen: - **Zahlen-Steckbrief:** Zu einer Zahl (z. B. 63) alle Eigenschaften sammeln: Nachbarn, Zehner, Einer, Zerlegungen, gerade/ungerade.
- Unterrichtsideen / Weitere Ideen: - **Münzen und Scheine:** Mit Spielgeld Beträge legen und erkennen, dass Zehner und Einer „gebündelt“ sind.
- Spiele und Methoden: - **Hunderterfeld-Schatzsuche:** Ein Kind versteckt einen Schatz auf einer Zahl, die anderen fragen („Liegt er zwischen 40 und 50?“).
- Spiele und Methoden: - **Zahlenwürfeln:** Mit zwei Würfeln Zehner und Einer bestimmen; wer die größere Zahl hat, gewinnt.
- Spiele und Methoden: - **Zahlen raten:** „Ich denke mir eine Zahl bis 100“, Ja-Nein-Fragen (mit geschickten Fragen reichen 7).
- Differenzierung: - **Fordern:** Zahlen mit Bedingungen finden (Quersumme 9, nur ungerade Ziffern), Zahlenraum erweitern (bis 1000 erkunden).

### mathe/symmetrie.md

- Unterrichtsideen / Weitere Ideen: - **Symmetrie-Fotojagd:** Symmetrische Dinge im Schulgelände fotografieren.
- Unterrichtsideen / Weitere Ideen: - **Buchstaben-Forschung:** Welche Buchstaben sind symmetrisch (waagerechte, senkrechte Achse)?
- Unterrichtsideen / Weitere Ideen: - **Mandalas:** Muster mit Dreh- und Spiegelsymmetrie zeichnen.
- Unterrichtsideen / Weitere Ideen: - **Wörter spiegeln:** Mit dem Spiegel „OTTO“ oder „TOT“ untersuchen.
- Spiele und Methoden: - **Spiegelbild-Tanz:** Ein Kind bewegt sich, das andere spiegelt.
- Spiele und Methoden: - **Gitterbilder spiegeln:** Partner ergänzt die Hälfte.
- Spiele und Methoden: - **Symmetrie-Memory:** Figur und passende Spiegelfigur.
- Differenzierung: - **Fordern:** Figuren mit mehreren Achsen, Drehsymmetrie, schräge Achsen.

### mathe/zahlenraum-million.md

- Typische Fehler / Weitere: - Nullen werden beim Schreiben vergessen (Fünfzigtausendsieben → 5 007).
- Typische Fehler / Weitere: - Beim Runden wird nur die nächste Ziffer verändert, die übrigen Stellen werden nicht zu Nullen.
- Typische Fehler / Weitere: - Beim Runden über einen Übergang (39 960 auf Hunderter → 40 000) entstehen Fehler.
- Unterrichtsideen / Weitere Ideen: - **Große Zahlen in der Zeitung:** Artikel nach großen Zahlen durchsuchen; sind sie gerundet?
- Unterrichtsideen / Weitere Ideen: - **Einwohnerzahlen:** Städte des eigenen Bundeslands ordnen, runden und am Zahlenstrahl einordnen.
- Spiele und Methoden: - **Rundungsduell:** Kartenzahl ziehen, wer sie richtig rundet, bekommt Punkte.

### mathe/zahlzerlegung.md

- Typische Fehler / Weitere: - Tauschaufgaben werden nicht als zusammengehörig erkannt.
- Unterrichtsideen / Weitere Ideen: - **Schüttelbox:** Plättchen in einer Schachtel mit Trennwand schütteln; die Ergebnisse werden in einer Strichliste gesammelt. Welche Zerlegung kommt am häufigsten?
- Unterrichtsideen / Weitere Ideen: - **Zahlenhaus-Straße:** Für jede Zahl von 2 bis 10 ein Haus an die Wand; Kinder ergänzen fehlende Stockwerke.
- Unterrichtsideen / Weitere Ideen: - **Doppelt sehen:** Mit Spiegel und Plättchen verdoppeln.
- Unterrichtsideen / Weitere Ideen: - **Handspiel:** Die Hände zeigen 10 Finger; die Hand hinter dem Rücken zeigt, wie viele fehlen.
- Unterrichtsideen / Weitere Ideen: - **Zahlenrätsel:** „Ich habe 9 Murmeln, 4 in der linken Hand. Wie viele in der rechten?“
- Spiele und Methoden: - **Fingerblitz:** Die Lehrkraft nennt eine Zahl (7), die Kinder zeigen blitzschnell mit beiden Händen eine Zerlegung (3 und 4).
- Spiele und Methoden: - **Zerlegungs-Quartett:** Karten mit Zerlegungen sammeln; wer vier Zerlegungen einer Zahl hat, hat ein Quartett.
- Spiele und Methoden: - **Domino mit Zerlegung:** Dominosteine als Zerlegungen lesen (Punkte links und rechts) und nach Summe sortieren.
- Differenzierung: - **Tipp:** Auf Zerlegungen mit 0 und gleichen Teilen (3 + 3) achten – sie werden oft vergessen.

### mathe/laengen.md

- Typische Fehler / Weitere: - Messen beginnt am Linealrand oder bei 1.
- Typische Fehler / Weitere: - Einheiten werden weggelassen („Der Tisch ist 80 lang“).
- Typische Fehler / Weitere: - Gemischte Angaben werden falsch umgewandelt (1 m 5 cm wird als 15 cm statt 105 cm geschrieben).
- Unterrichtsideen / Weitere Ideen: - **Körpermaße-Tag:** Tisch mit Spannen, Klassenraum mit Schritten messen – warum kommen verschiedene Zahlen heraus?
- Unterrichtsideen / Weitere Ideen: - **Meterband-Ausstellung:** Gegenstände sammeln, die etwa 1 m, 10 cm, 1 cm lang sind.
- Unterrichtsideen / Weitere Ideen: - **Weitsprung-Messung:** Sprungweiten messen und in Tabellen eintragen.
- Unterrichtsideen / Weitere Ideen: - **Schulweg messen:** Wie viele Schritte, wie viele Meter?
- Unterrichtsideen / Weitere Ideen: - **Messen im Schulgarten:** Beetlängen, Pflanzenhöhen und Wuchs im Jahr.
- Spiele und Methoden: - **Schätzduell:** Länge eines Gegenstands schätzen, wer am besten liegt, gewinnt.
- Spiele und Methoden: - **Einheiten-Quiz:** „Ist ein Auto 4 cm, 4 dm oder 4 m lang?“

### mathe/einspluseins.md

- Typische Fehler / Weitere: - Bei Minusaufgaben wird die größere Zahl von der kleineren abgezogen.
- Unterrichtsideen / Weitere Ideen: - **Rechenkonferenz:** Drei Kinder erklären, wie sie 7 + 8 gerechnet haben – verdoppeln, über die 10, mit der 5. [Ablauf, Rollen und Druckvorlagen](#/gestalten/klassenleben/kooperativ/mathekonferenz).
- Unterrichtsideen / Weitere Ideen: - **Rechenschiffe:** Kinder malen Aufgaben als Rechenschiff, das Ergebnis steht auf der Fahne.
- Unterrichtsideen / Weitere Ideen: - **Tägliches Kopfrechnen:** Jeden Morgen 3 Blitzaufgaben, Fortschritte im Kopfrechenheft eintragen.
- Spiele und Methoden: - **Würfel-Plus:** Zwei Würfel, Summe nennen; Variante mit 3 Würfeln oder Würfel mit Zahlen bis 10.
- Spiele und Methoden: - **Wettlauf zur 20:** Auf dem Zahlenstrahl wird vorwärts gegangen; wer genau auf der 20 landet, gewinnt.
- Spiele und Methoden: - **Rechen-Memory:** Aufgabe und Ergebnis als Paare, auch Aufgabe und Zwanzigerfeld.
- Spiele und Methoden: - **Tauschaufgaben-Domino:** Aufgabe und Tauschaufgabe zusammenlegen.
- Differenzierung: - **Hilfen:** Zwanzigerfeld, Rechenschiffchen und Fünferstreifen bereithalten; Aufgaben im Zehnerraum zuerst sichern.
- Differenzierung: - **Fordern:** Aufgaben mit drei Summanden, Aufgabenfamilien (3 + 5 = 8, 5 + 3, 8 − 3, 8 − 5), Zahlenmauern mit Lücken.

### mathe/schriftliche-division.md (Sachinfo/Fehler)

- Sachinfo „Weitere Hinweise“: Vor dem Rechnen sollte **überschlagen** werden, wie viele Stellen das Ergebnis hat (846 : 3 → Ergebnis über 200, also dreistellig). Der Rest muss immer kleiner als der Divisor sein.
- Typische Fehler: - Der Rest wird größer als der Divisor.
- (belegt, nur Beleg ergänzt) - Marvins Fehler gehört zu dem bei Mahiko beschriebenen Typ „nicht das maximale Vielfache nutzen“: In 23 nimmt er nur 6 · 3 = 18, der Rest 5 ist größer als der Divisor; danach schreibt er das Teilergebnis 18 zweistellig ins Ergebnis. Richtig: 786.

### mathe/brueche-komma.md (Sachinfo/Fehler)

- Sachinfo „Wichtige Zusammenhänge“ (vier Zeilen durch das Beispiel aus Padberg & Wartha ersetzt): - ½ h = 30 min, ¼ h = 15 min, ¾ h = 45 min
- ½ kg = 500 g, ¼ kg = 250 g
- ½ m = 50 cm, ¼ m = 25 cm
- ½ l = 500 ml, ¼ l = 250 ml, ¾ l = 750 ml
- Typische Fehler (ersetzt): - 1,5 kg wird als 1 kg 5 g verstanden (richtig: 1 kg 500 g).
- Typische Fehler: - 2,5 h werden als 2 h 50 min gedeutet (richtig: 2 h 30 min).

### mathe/division.md (Sachinfo/Fehler)

- Sachinfo „Den Rest prüfen und deuten“ (gekürzt, Sachaufgaben-Beispiele gestrichen): Nicht jede Division geht auf. 14 : 3 = 4 Rest 2, weil 4 · 3 = 12 und 14 − 12 = 2. Der Rest ist immer **kleiner als der Divisor** (Teiler). In Sachaufgaben muss man überlegen, was der **Rest bedeutet**: 17 Kinder, Autos mit 5 Plätzen → man braucht 4 Autos; 17 Kekse, je 5 pro Tüte → 3 volle Tüten, 2 Kekse bleiben übrig.
- Sachinfo „Teilen und die Null“: 0 : 5 = 0, aber durch 0 kann man **nicht** teilen – 5 : 0 ist nicht definiert, weil keine Zahl mal 0 die 5 ergibt.

### mathe/ebene-figuren.md (Sachinfo/Fehler)

- Typische Fehler (ersetzt): - Nur gleichseitige Dreiecke werden als Dreiecke anerkannt.

### mathe/schriftliche-division.md

- Unterrichtsideen / Weitere Ideen: - **Teilen mit Geld:** 846 € (Scheine und Münzen) auf 3 Personen aufteilen; Hunderter müssen gewechselt werden.
- Unterrichtsideen / Weitere Ideen: - **Verteilen mit Dienes-Material:** Hunderter, Zehner, Einer auf Gruppen verteilen und entbündeln.
- Unterrichtsideen / Weitere Ideen: - **Probe-Partner:** Ein Kind dividiert, das andere prüft mit der Malaufgabe.
- Spiele und Methoden: - **Quotienten-Bingo:** Ergebnisse auf Bingokarten, Aufgaben werden genannt.
- Spiele und Methoden: - **Rest gesucht:** Wer findet zu 50 einen Teiler mit Rest 2?
- Differenzierung: - **Fördern:** Zuerst einstellige Divisoren ohne Rest, dann mit Rest; erst dreistellige, dann vierstellige Dividenden.
- Differenzierung: - **Fordern:** Zehnerzahlen als Divisor, Rest-Interpretationen in Sachaufgaben.

### mathe/brueche-komma.md

- Unterrichtsideen / Weitere Ideen: - **Pizza- und Kuchenbruchteile:** Papierkreise falten und Brüche zeigen.
- Unterrichtsideen / Weitere Ideen: - **Rezepte umrechnen:** Zutaten halbieren, Viertel nehmen, verdoppeln.
- Unterrichtsideen / Weitere Ideen: - **Kommajagd:** Dezimalzahlen im Supermarktprospekt suchen.
- Unterrichtsideen / Weitere Ideen: - **Musik:** Notenwerte (Ganze, Halbe, Viertel) als Brüche erleben.
- Spiele und Methoden: - **Bruch-Memory:** Bruch, Bild, Dezimalzahl.
- Spiele und Methoden: - **Bruchstreifen-Wettlauf:** Wer legt zuerst ein Ganzes aus verschiedenen Teilen?

### mathe/koerpernetze.md

- Sachinfo / Wie viele Würfelnetze? 11, 20 oder 64: Die Zahl hängt davon ab, was als „gleich“ gilt. Lässt man gedrehte und gespiegelte (umgedrehte) Netze als gleich gelten, gibt es **11** Würfelnetze. Zählt man Spiegelbilder als verschieden und nur gedrehte Netze als gleich, sind es **20**; in fester Lage auf dem Kästchenpapier (jede Drehung und Spiegelung einzeln gezählt) sind es **64**. Die PIKAS-Basisinfos sprechen von „zwanzig Netzformen“ – gemeint ist die Zählung, bei der nur Drehungen gleich gelten; erst durch Spiegeln (Umdrehen) werden daraus die 11.
- Sachinfo / Quader und andere Körper [[pkcwnu4 3]]: Ein Quadernetz besteht aus sechs Rechtecken, von denen je zwei gleich groß sind (gegenüberliegende Flächen). Weitere Netze: quadratische Pyramide (ein Quadrat und vier Dreiecke), Tetraeder (vier Dreiecke), Zylinder (ein Rechteck und zwei Kreise).
- Sachinfo / Netze in der Praxis: Verpackungen werden als Netze gestanzt und zusammengeklebt. Wer Schachteln aufschneidet, sieht, wie ein Netz entsteht – ein praxisnaher Anlass zum Experimentieren.
- Typische Fehler / Weitere: - Netze mit vier Quadraten im 2×2-Block werden für Würfelnetze gehalten.
- Typische Fehler / Weitere: - Gegenüberliegende Flächen werden falsch bestimmt.
- Unterrichtsideen / Weitere Ideen: - **Verpackungen aufschneiden:** Schachteln zerlegen und Netze vergleichen.
- Unterrichtsideen / Weitere Ideen: - **Netze entwerfen:** Eigene Körper (Haus, Zelt) mit Netzen konstruieren.
- Unterrichtsideen / Weitere Ideen: - **Geschenkschachteln bauen:** Aus Karton Verpackungen entwerfen und gestalten.
- Unterrichtsideen / Weitere Ideen: - **Kalender-Würfel:** Ein Netz mit Zahlen gestalten.
- Spiele und Methoden: - **Netz oder nicht?** Karten mit Netzen vorlegen, Kinder entscheiden und begründen.
- Spiele und Methoden: - **Wo liegt die rote Fläche?** Im Netz ist eine Fläche markiert; welche liegt gegenüber?
- Differenzierung: - **Fordern:** Quadernetze mit Maßen konstruieren, Oberflächeninhalt berechnen.

### mathe/rechengesetze.md

- Sachinfo / Klammern und Rechenreihenfolge: Was in **Klammern** steht, wird zuerst gerechnet. **Punkt vor Strich** bedeutet: Mal und Geteilt werden vor Plus und Minus gerechnet: 3 + 4 · 5 = 23, aber (3 + 4) · 5 = 35. Der Rechenbaum und farbige Markierungen helfen, die Reihenfolge zu sehen. Typisches Missverständnis: Kinder rechnen strikt von links nach rechts.
- Typische Fehler / Weitere: - Punkt vor Strich wird missachtet (3 + 4 · 5 = 35).
- Typische Fehler / Weitere: - Beim Verteilen wird ein Teil vergessen: 7 · 16 = 70 + 6.
- Unterrichtsideen / Weitere Ideen: - **Klammer-Rätsel:** Wie viele verschiedene Ergebnisse kann man mit Klammern bei 2 + 3 · 4 − 1 erreichen?
- Unterrichtsideen / Weitere Ideen: - **Punktefelder zerschneiden:** 6 · 8 zerlegen in 5 · 8 + 1 · 8 – Felder ausschneiden und neu legen.
- Unterrichtsideen / Weitere Ideen: - **Rechenbaum zeichnen:** Aufgaben mit Klammern als Baum darstellen.
- Unterrichtsideen / Weitere Ideen: - **Rechenregeln-Plakat:** Eigene Beispiele für Tausch- und Verteilungsgesetz mit Bildern.
- Spiele und Methoden: - **Vorteil oder nicht?** Aufgabenkarten ziehen, Rechenvorteil nennen und anwenden.
- Spiele und Methoden: - **Klammer-Memory:** Aufgaben mit Klammern und ohne – gleiche Ergebnisse zuordnen.
- Spiele und Methoden: - **Würfelaufgaben mit Klammern:** Würfelergebnisse in die Aufgabe (a + b) · c einsetzen.
- Differenzierung: - **Hilfen:** Punktefelder und Material zum Erkunden; Beispiele mit kleinen Zahlen.
- Differenzierung: - **Fordern:** Rechenvorteile bei großen Zahlen (25 · 48), Klammeraufgaben mit mehreren Klammern, Begründungen mit Punktefeldern.

### mathe/rechnen-bis-100.md

- Sachinfo / Überschlagen und Kontrollieren: Kinder sollen Ergebnisse **überschlagen** (47 + 25 ≈ 50 + 25 = 75) und überprüfen („Es müssen mehr als 70 sein“). Das hilft, Stellenwertfehler (47 + 25 = 612) zu entdecken.
- Typische Fehler / Weitere: - Bei 52 − 27 stellenweise: 50 − 20 = 30, 2 − 7 wird als 7 − 2 = 5 gerechnet („kleinere von größerer“).
- Typische Fehler / Weitere: - Bei Hilfsaufgaben wird in die falsche Richtung korrigiert (45 + 29 = 45 + 30 + 1).
- Typische Fehler / Weitere: - Der Zehnerübergang wird vergessen (38 + 5 = 33).
- Unterrichtsideen / Weitere Ideen: - **Rechenwege-Galerie:** Eine Aufgabe, viele Lösungswege – Kinder hängen ihre Rechenstriche aus und vergleichen.
- Unterrichtsideen / Weitere Ideen: - **Einkaufen bis 1 €:** Mit Spielgeld und Preisschildern bis 100 ct rechnen.
- Unterrichtsideen / Weitere Ideen: - **Fehlerdetektive:** Aufgaben mit absichtlichen Fehlern (z. B. 35 + 28 = 513) – Fehler finden, erklären, verbessern.
- Unterrichtsideen / Weitere Ideen: - **Zahlenmauern selber bauen:** Kinder bauen Mauern, die genau 100 oben ergeben.
- Spiele und Methoden: - **Rechen-Domino:** Aufgaben und Ergebnisse passen aneinander.
- Spiele und Methoden: - **Zielzahl 100:** Mit zwei Würfeln erwürfelte Zahlen werden addiert; wer genau 100 trifft, gewinnt.
- Spiele und Methoden: - **Memory mit Rechenwegen:** Aufgabe und passender Rechenstrich zusammen.
- Differenzierung: - **Fordern:** Mehrere Wege finden, begründen, welcher am geschicktesten ist; Aufgaben mit Bedingungen („Ergebnis genau 100“).

### mathe/division.md

- Typische Fehler / Weitere: - Dividend und Divisor werden vertauscht (3 : 12).
- Typische Fehler / Weitere: - Der Rest ist größer als der Divisor (17 : 5 = 2 R 7).
- Typische Fehler / Weitere: - In Sachaufgaben wird der Rest ignoriert (25 Kinder, Autos mit 4 Plätzen → 6 Autos statt 7).
- Unterrichtsideen / Weitere Ideen: - **Rest-Detektive:** Sachaufgaben, bei denen der Rest unterschiedlich zu deuten ist (ein Auto mehr, Rest bleibt übrig).
- Unterrichtsideen / Weitere Ideen: - **Aufgabenfamilien-Poster:** Eine Mal- und die zugehörigen Geteiltaufgaben auf Plakaten sammeln.
- Unterrichtsideen / Weitere Ideen: - **Verpackungsspiel:** Mit Eierkartons und Schachteln Aufteilsituationen nachbauen.
- Spiele und Methoden: - **Gerecht teilen:** Eine Handvoll Plättchen wird auf Teller verteilt; was übrig bleibt, wird als Rest benannt.
- Spiele und Methoden: - **Rest-Bingo:** Karten mit Ergebnissen und Rest („4 R 2“).
- Spiele und Methoden: - **Geteilt-Memory:** Aufgabe und Ergebnis als Paare.
- Differenzierung: - **Fordern:** Teilen mit Rest, Sachaufgaben mit Resten, Teilen größerer Zahlen (360 : 4 über 36 : 4).
- Differenzierung: - **Achtung:** Immer „Wie viele in jeder Gruppe?“ und „Wie viele Gruppen?“ unterscheiden lassen.

### mathe/ebene-figuren.md

- Typische Fehler / Weitere: - Würfel und Quadrat werden verwechselt.
- Typische Fehler / Weitere: - Gedrehte oder gespiegelte Pentominos werden für verschiedene gehalten.
- Unterrichtsideen / Weitere Ideen: - **Formen-Steckbriefe:** Jede Form bekommt einen Steckbrief mit Eigenschaften.
- Unterrichtsideen / Weitere Ideen: - **Formen-Collage:** Bilder (Haus, Stadt, Tier) nur aus Formen kleben.
- Unterrichtsideen / Weitere Ideen: - **Falten und Schneiden:** Aus Papier Dreiecke, Rechtecke und Quadrate falten und die Eigenschaften prüfen.
- Unterrichtsideen / Weitere Ideen: - **Formen mit dem Körper:** Gruppen bilden mit ihren Körpern ein Dreieck oder Quadrat.
- Unterrichtsideen / Weitere Ideen: - **Formenrätsel:** „Ich habe vier Ecken, alle Seiten gleich lang, aber keine rechten Winkel.“ (Raute)
- Spiele und Methoden: - **Spiele mit Quadratmehrlingen:** z. B. Ubongo, Penta, Callisto – Flächen schnell und vorausschauend auslegen.
- Spiele und Methoden: - **Formen-Bingo:** Karten mit Formen, Eigenschaften werden genannt.
- Spiele und Methoden: - **Wer bin ich?** Formen anhand ihrer Eigenschaften erraten.
- Differenzierung: - **Fordern:** Vierecke systematisch ordnen, Eigenschaften begründen („Ist jedes Quadrat ein Rechteck?“).
- Differenzierung: - **Hinweis:** Drehung und Lage variieren (Quadrat auf der Ecke), damit die Formen unabhängig von der Position erkannt werden.

### mathe/geld.md (Sachinfo)

- Sachinfo „Geld als Lernfeld“ (ersetzt; gestrichen: „erste Größe“, „seit 2019 … gesetzliches Zahlungsmittel“, „1 € = 100 ct als Anwendungsfall des Stellenwertsystems“): Geld verbindet Zahlen, Größen und Alltag; für viele Kinder ist es die erste **Größe**, mit der sie rechnen. Es gibt **8 Münzen** (1, 2, 5, 10, 20, 50 Cent, 1 €, 2 €) und **7 Scheine** (5, 10, 20, 50, 100, 200, 500 €; der 500-€-Schein wird seit 2019 nicht mehr ausgegeben, bleibt aber gesetzliches Zahlungsmittel). Kinder lernen sie und ihre Wertigkeit kennen. Die Umrechnung **1 € = 100 ct** ist ein Anwendungsfall des Stellenwertsystems.

### mathe/hohlmasse.md (Sachinfo)

- Sachinfo (ersetzt; gestrichen: „Fassungsvermögen, Rauminhalt von Flüssigkeiten und Gefäßen“, „ein Würfel mit 10 cm Kantenlänge“): Hohlmaße beschreiben, **wie viel in ein Gefäß hineinpasst** (Fassungsvermögen, Rauminhalt von Flüssigkeiten und Gefäßen). Die Einheiten sind **Liter (l)** und **Milliliter (ml)**: 1 l = 1 000 ml. Außerdem gilt 1 l = 1 dm³ (ein Würfel mit 10 cm Kantenlänge).

### mathe/einmaleins.md

- Sachinfo / Muster an der Hundertertafel: Wenn man die Reihen in der Hundertertafel farbig markiert, entstehen **Muster**: Die 5er-Reihe bildet zwei Spalten, die 10er-Reihe eine Spalte, die 9er-Reihe (bis 81) eine Schrägreihe. Die Quersummen der Zahlen der 9er-Reihe bis 90 ergeben immer 9.
- Typische Fehler / Weitere: - Malaufgaben werden mit Plusaufgaben verwechselt (3 · 5 = 8).
- Typische Fehler / Weitere: - 0 · n wird als n gerechnet.
- Typische Fehler / Weitere: - Reihen werden nur „heruntergesagt“, einzelne Aufgaben können nicht gezielt abgerufen werden.
- Unterrichtsideen / Weitere Ideen: - **Einmaleins-Plakat:** Jede Reihe in der Hundertertafel färben – welche Muster entstehen?
- Unterrichtsideen / Weitere Ideen: - **Malwinkel:** Mit einem Papierwinkel am Hunderterpunktefeld Aufgaben abdecken.
- Unterrichtsideen / Weitere Ideen: - **Eigenes Einmaleinsbuch:** Zu jeder Reihe eine Seite mit Bildern, Kernaufgaben und Ableitungen.
- Unterrichtsideen / Weitere Ideen: - **Kopfrechen-Rituale:** Täglich fünf Aufgaben, Lieblingsreihe der Woche.
- Spiele und Methoden: - **Würfel-Einmaleins:** Zwei Würfel, Produkt berechnen; mit zwei Zehnerwürfeln bis 100.
- Spiele und Methoden: - **Kartenduell:** Zwei Kinder decken je eine Karte auf, wer zuerst das Produkt nennt, gewinnt beide Karten.
- Spiele und Methoden: - **Einmaleins-Bingo:** Karte mit Ergebnissen, Aufgaben werden genannt.
- Spiele und Methoden: - **Wer bin ich?** „Ich bin 24, ich stehe in der 3er- und in der 4er-Reihe.“ Zahlen erraten.
- Differenzierung: - **Hilfen:** Einmaleins-Tafel und Punktefeld als Nachschlagehilfe; Malaufgaben mit Material legen.

### mathe/zuordnungen.md (Sachinfo, Satzteil)

- Sachinfo „Nicht alles ist proportional“ (erster Teil gestrichen, Friseurbeispiel bleibt): Ein Kind ist mit 5 Jahren 1,10 m groß – mit 10 Jahren aber nicht 2,20 m: Doppelt so alt heißt nicht doppelt so groß. Auch bei Fahrpreisen mit Grundgebühr gilt keine Proportionalität.

### mathe/geld.md

- Sachinfo / Schreibweisen: Preise werden auf zwei Arten geschrieben: **2,50 €** (mit Komma) und **2 € 50 ct**; auch in Cent ist möglich: 3,45 € = 3 € 45 ct = 345 ct. Kinder sollten die Schreibweisen lesen und ineinander umwandeln.
- Sachinfo / Rechnen mit Geld: - **Wechselgeld** bestimmen: Beim Herausgeben wird oft **ergänzt** – bei 3,70 € Preis und 5 € Zahlung legt man zum Preis dazu, bis 5 € erreicht sind.
- Typische Fehler / Weitere: - Größere Münzen werden für wertvoller gehalten (die 10-Cent-Münze ist kleiner als die 5-Cent-Münze).
- Typische Fehler / Weitere: - 3,5 € wird als 3 € 5 ct gelesen.
- Typische Fehler / Weitere: - Beim Wechselgeld wird subtrahiert statt ergänzt und dabei verrechnet.
- Unterrichtsideen / Weitere Ideen: - **Prospektrechnen:** Einkaufsliste mit 10 € Budget planen.
- Unterrichtsideen / Weitere Ideen: - **Münz-Fühlspiel:** Münzen ertasten (Rand, Größe, Dicke).
- Unterrichtsideen / Weitere Ideen: - **Flohmarkt:** Eigene Gegenstände mit Preisen anbieten, Einnahmen berechnen.
- Unterrichtsideen / Weitere Ideen: - **Münzen-Forschung:** Bildseite, Wertseite, Land; Münzdurchreiben mit Bleistift.
- Unterrichtsideen / Weitere Ideen: - **Geld im Wandel:** Tauschhandel, Muscheln, Münzen, Papiergeld und Karten – eine Zeitleiste.
- Spiele und Methoden: - **Wer zuerst 5 Euro hat?** Würfeln und Münzen sammeln; immer sofort gegen die nächstgrößere Münze eintauschen.
- Spiele und Methoden: - **Wechselgeld-Duell:** Kassenkinder geben Wechselgeld, Prüfer kontrolliert.
- Spiele und Methoden: - **Preisraten:** Gegenstände schätzen und mit realen Preisen vergleichen.

### mathe/hohlmasse.md

- Sachinfo / Weitere Stützpunkte: - 1 ml ≈ 20 Tropfen (ein Tropfen ≈ 0,05 ml)
- Sachinfo / Weitere Stützpunkte: - 5 ml ≈ Teelöffel
- Sachinfo / Weitere Stützpunkte: - 200 ml: Trinkpäckchen; 250 ml ≈ Tasse
- Sachinfo / Weitere Stützpunkte: - ½ l = 500 ml: kleine Wasserflasche; 1 l: Milchtüte; 10 l: Putzeimer
- Sachinfo / Messen [[pkepkmk 1]]: Auf die **Skala** achten: Wie viele Striche entsprechen wie vielen ml? Ablesen auf Augenhöhe.
- Typische Fehler: - Umrechnungen mit Komma: 1,5 l wird als 150 ml statt 1 500 ml umgewandelt.
- Typische Fehler: - Messbecher werden schräg abgelesen.
- Unterrichtsideen / Weitere Ideen: - **Litersammlung:** Verpackungen mit Mengenangaben ordnen.
- Unterrichtsideen / Weitere Ideen: - **Rezepte:** Kochen mit Messbechern, Flüssigkeiten abmessen.
- Unterrichtsideen / Weitere Ideen: - **Regenmesser bauen** und Regenmengen sammeln.
- Spiele und Methoden: - **Schätzen und Messen:** Wie viel passt in den Becher? Zuerst schätzen, dann messen.
- Spiele und Methoden: - **Zielgießen:** Eine bestimmte Menge einschenken, Abweichung messen.

### mathe/koerper.md

- Sachinfo / Körper und ihre Flächen, Kanten und Ecken: Kugel, Zylinder und Kegel haben **gekrümmte** Flächen und können rollen.
- Sachinfo / Körper im Alltag: Verpackungen (Quader, Zylinder), Bälle (Kugel), Dächer (Prisma), Eistüten (Kegel). Das Suchen im Alltag macht Geometrie sichtbar. Erst Handlung, dann Beschreibung, dann Begriff: bauen, abtasten, Kantenmodelle aus Knete und Stäbchen, Abdrücke von Flächen, Netze aufschneiden.
- Typische Fehler: - Ein Würfel wird „Quadrat“ genannt – Körper und Fläche werden verwechselt.
- Typische Fehler: - Beim Zählen der Kanten werden welche doppelt gezählt.
- Typische Fehler: - Die gekrümmte Fläche bei Zylinder und Kegel wird nicht als Fläche erkannt.
- Typische Fehler: - Ein Würfel wird nicht als Quader anerkannt.
- Unterrichtsideen / Weitere Ideen: - **Körperausstellung:** Verpackungen aus dem Alltag sammeln und sortieren.
- Unterrichtsideen / Weitere Ideen: - **Abdrücke:** Mit Farbe oder Knete Flächen von Körpern abdrucken und zuordnen.
- Unterrichtsideen / Weitere Ideen: - **Eigene Verpackung entwerfen:** Aus Karton eine Verpackung für ein Geschenk bauen.
- Spiele und Methoden: - **Rollt oder rutscht?** Körper auf einer schiefen Ebene prüfen.
- Spiele und Methoden: - **Fühlsack:** Ein Körper im Fühlsack, Kinder raten nach Fragen („Hat er Ecken?“).
- Spiele und Methoden: - **Körper-Memory:** Körper und Name oder Abdruck.
- Spiele und Methoden: - **Bauen nach Anweisung:** Ein Kind baut ein Bauwerk, das andere beschreibt es.
- Differenzierung: - **Fördern:** Erst Würfel, Quader, Kugel; dann Zylinder, Pyramide, Kegel, Prisma.
- Differenzierung: - **Fordern:** Zahl der Flächen, Kanten und Ecken systematisch vergleichen, Beziehungen entdecken (Eulerscher Polyedersatz als Ausblick), Körper aus Netzen bauen, Körper mit Einheitswürfeln ausmessen.

### mathe/orientierung-raum.md

- Sachinfo / Links und rechts, Pläne und Wege: Links und rechts sind für viele Kinder lange schwierig. Hilfen: Körperbezug (linke Hand), ein Armband an einem Handgelenk, Spiele mit Bewegung. Verwechslungen kommen auch dann vor, wenn das Gegenüber eine andere Sicht hat (rechts von mir ist links von dir). Der Weg führt von der Handlung (Weg gehen) über das Modell (Wege mit Spielfiguren) und das Bild (Skizze) zum Plan (Draufsicht, Symbole, Legende). Wegbeschreibungen sind zugleich Befehlsfolgen – das verbindet Raumorientierung mit informatischem Denken.
- Typische Fehler / Weitere: - Links und rechts werden aus der Sicht des Gegenübers vertauscht.
- Typische Fehler / Weitere: - Wegbeschreibungen vergessen Richtungswechsel.
- Unterrichtsideen / Weitere Ideen: - **Schatzsuche im Schulhaus:** Kinder schreiben Wegbeschreibungen und folgen denen der Mitschüler.
- Unterrichtsideen / Weitere Ideen: - **Mein Schulweg als Plan:** Skizze des eigenen Schulwegs mit wichtigen Orten.
- Unterrichtsideen / Weitere Ideen: - **Klassenzimmer-Modell:** Klassenzimmer im Schuhkarton nachbauen; Draufsicht zeichnen.
- Unterrichtsideen / Weitere Ideen: - **Roboter-Spiel:** Ein Kind ist der „Roboter“, das andere steuert mit Befehlen („Zwei Schritte vor, nach links drehen“).
- Unterrichtsideen / Weitere Ideen: - **Fotos aus verschiedenen Perspektiven:** Einen Gegenstand von vorn, hinten, oben fotografieren und zuordnen.
- Spiele und Methoden: - **Simon sagt:** „Simon sagt, tippe mit der rechten Hand an das linke Ohr.“
- Spiele und Methoden: - **Blinde Karawane:** Ein Kind führt ein anderes mit geschlossenen Augen durch den Raum.
- Spiele und Methoden: - **Schiffe versenken (einfach):** Koordinaten in einem Quadratgitter.
- Spiele und Methoden: - **Pfeilkarten-Spiel:** Mit Karten (vor, rechts, links) einen Weg legen.
- Differenzierung: - **Fördern:** Gleiche Blickrichtung zwischen Kind und Partner, später Perspektivwechsel.
- Differenzierung: - **Fordern:** Pläne mit Koordinaten, Wegbeschreibungen für Fremde.

### mathe/zahlen-bis-20.md

- Sachinfo / Zahlen schreiben: Die 6 und die 9 sowie die 2 und die 5 werden häufig vertauscht oder gespiegelt; bei Zahlen wie 12 oder 21 kommt es zu Zahlendrehern. Spiegelschreibung ist in Klasse 1 häufig und kein Grund zur Sorge, sollte aber beobachtet werden.
- Typische Fehler / Weitere: - Die Zahlen 13 bis 19 werden in der Sprechweise umgekehrt notiert (31 statt 13), weil wir „drei-zehn“ sagen.
- Typische Fehler / Weitere: - Das letzte Zahlwort wird nicht als Anzahl verstanden („Wie viele?“ – das Kind zählt erneut).
- Unterrichtsideen / Weitere Ideen: - **Blitzblick-Rituale:** Punktebilder kurz zeigen (1–2 Sekunden), Kinder nennen die Anzahl und erklären, wie sie sie gesehen haben.
- Unterrichtsideen / Weitere Ideen: - **Zahlenstrahl auf dem Schulhof:** Mit Kreide bis 20 aufmalen und Sprünge machen.
- Unterrichtsideen / Weitere Ideen: - **Zahlenkarten an der Wäscheleine:** Karten von 0 bis 20 aufhängen; Kinder ordnen und finden fehlende Karten.
- Unterrichtsideen / Weitere Ideen: - **Zahlenjagd:** Zahlen im Schulgebäude suchen und fotografieren (Raumnummer, Uhr, Kalender).
- Unterrichtsideen / Weitere Ideen: - **Mengen schätzen:** Ein Glas mit Muggelsteinen (bis 20) – erst schätzen, dann gemeinsam strukturiert legen und bestimmen.
- Unterrichtsideen / Weitere Ideen: - **Ziffern formen:** Ziffern aus Knete, Seil, Sand oder mit dem Finger auf den Rücken des Partners schreiben.
- Spiele und Methoden: - **Wer hat mehr?** Zwei Kinder würfeln gleichzeitig, wer mehr hat, bekommt einen Punkt (auch mit zwei Würfeln und Zahlvergleich).
- Spiele und Methoden: - **Zahlenfangen:** Eine Zahlenkarte wird verdeckt aufgehängt; die Klasse fragt „Ist sie größer als 10?“ – Ja/Nein, bis die Zahl erraten ist.
- Spiele und Methoden: - **Das Zwanzigerfeld-Spiel:** Zwei Kinder legen abwechselnd 1 bis 3 Plättchen ins Feld; wer das 20. legt, gewinnt.
- Spiele und Methoden: - **Stuhlkreis-Zählen:** Reihum zählen, bei Zahlen mit 5 oder 10 aufstehen; Variante rückwärts.
- Differenzierung: - **Hilfen:** Zwanzigerfeld und Fünferstreifen bereitlegen; Mengen bis 5 sicher simultan erfassen lassen, bevor weitere dazukommen.
- Differenzierung: - **Fordern:** Zahlen über 20 erkunden, Zahlenreihen mit Lücken ergänzen, „Zahl-Rätsel“ erfinden (Ich bin größer als 12 und kleiner als 15 …).

### mathe/zuordnungen.md

- Sachinfo / Was ist eine Zuordnung?: Viele Alltagssituationen enthalten **Zuordnungen**: Eine Zuordnung verbindet zwei Größen – jeder Anzahl Hefte ist ein Preis zugeordnet, jeder Fahrzeit eine Strecke. Sie wird als **Tabelle**, **Pfeildiagramm**, **Text** oder **Graph** dargestellt. Zuordnungen sind Vorbereitung auf die Funktionen der Sekundarstufe.
- Sachinfo / Proportionale Zuordnungen: Bei **proportionalen Zuordnungen** gilt: Verdoppelt sich die eine Größe, verdoppelt sich auch die andere – die doppelte Menge kostet den doppelten Preis. Das Friseurangebot ist (bis 1,50 m) proportional: 1 cm mehr kostet immer 8 ct mehr.
- Sachinfo / Proportionale Zuordnungen: In der Tabelle wird vervielfacht und geteilt. Hilfreich ist der Preis für 1 (**Einheitspreis**): Wenn 3 Hefte 6 € kosten, kostet 1 Heft 2 €, also kosten 7 Hefte 14 €. Das ist eine Vorstufe des **Dreisatzes**.
- Typische Fehler / Weitere: - Es wird addiert statt vervielfacht (3 Hefte 6 €, 6 Hefte 9 €).
- Typische Fehler / Weitere: - Jede Zuordnung wird für proportional gehalten.
- Unterrichtsideen / Weitere Ideen: - **Rezepte hochrechnen:** Für 4, 8, 12 Personen Rezepte berechnen.
- Unterrichtsideen / Weitere Ideen: - **Proportional oder nicht?** Kartensortierung mit Alltagssituationen.
- Unterrichtsideen / Weitere Ideen: - **Graphen zeichnen:** Wachstum einer Pflanze, Wassermenge pro Zeit.
- Unterrichtsideen / Weitere Ideen: - **Geschwindigkeit erfahren:** Mit Schritten messen: Wie weit in 10 Sekunden?
- Spiele und Methoden: - **Zuordnungs-Memory:** Tabelle, Graph und Situation zuordnen.
- Spiele und Methoden: - **Tabellen-Detektive:** Fehler in Tabellen finden.

### deutsch/adjektive.md

- Sachinfo / Adjektive beim Schreiben (ersetzt): Treffende Adjektive machen Beschreibungen genau und Geschichten lebendig – nicht möglichst viele, sondern passende. **Wortfelder** (*kalt – eisig, kühl, frostig*) erweitern den Wortschatz; Vergleiche wie „schnell wie der Blitz“ regen zum kreativen Schreiben an. Im Arbeitsblatt-Editor sind Adjektive **grün** markiert.

### deutsch/kleine-wortarten.md

- Sachinfo / Im Unterricht (ersetzt): Präpositionen lassen sich gut handelnd einführen (Gegenstand *auf, unter, neben* den Tisch legen) und mit Bildern üben; Wo-/Wohin-Fragen helfen besonders Kindern, die Deutsch als Zweitsprache lernen. Im Arbeitsblatt-Editor sind Präpositionen **braun**, Adverbien **orange**, Zahlwörter **hellgrün** und Konjunktionen **rosa** markiert.

### deutsch/nomen.md

- Sachinfo / Im Unterricht (ersetzt): Kinder lernen Nomen **immer mit Artikel**. Für Kinder mit anderer Herkunftssprache ist der Artikel besonders schwer, weil es ihn in vielen Sprachen nicht oder anders gibt – Fehler sind hier Entwicklungsschritte. Farbige Artikelkarten und Sammelplakate helfen beim Merken. Im Arbeitsblatt-Editor sind Nomen **blau**, Artikel **hellblau** markiert.

### deutsch/pronomen.md

- Sachinfo / Stellvertreter und Begleiter: **Pronomen** (Fürwörter) stehen **für** ein Nomen (Stellvertreter: *er, sie, es*) oder **begleiten** es (*mein Freund, dieser Rock*). Sie vermeiden Wiederholungen und schaffen Textzusammenhang: *Anna kommt. Sie bringt ein Buch.* Wie Nomen werden sie gebeugt.
- Sachinfo / Höflichkeitsform (gekürzt): **Sie, Ihnen, Ihr** werden in der Anrede großgeschrieben (Erwachsene, förmliche Anlässe); unter Kindern sagt man *du*. Mit der **Ersatzprobe** (Nomen durch Pronomen ersetzen) prüft man, welche Wörter zusammengehören. Auf klaren Bezug achten: *Tim und Max spielen. Er lacht.* – Wer lacht? Im Arbeitsblatt-Editor sind Pronomen **violett** markiert.

### deutsch/rechtschreibstrategien.md

- Sachinfo / Die vier Grundstrategien im Unterricht (FRESCH) (ersetzt): 4. **Merken:** Merkwörter folgen keiner Regel (*Vater, Vogel, Hexe, Saal, Fahrrad*). Sie werden mit Wörterlisten, Karteien und häufigem Schreiben gelernt; schwierige Stellen farbig markieren.

### deutsch/satzarten.md

- Sachinfo / Satzgrenzen und Wirkung: Satzgrenzen erkennen ist Voraussetzung für das Lesen und das Setzen der Satzschlusszeichen; Hilfen sind Vorlesen mit Pausen, Umstellproben und die Großschreibung am Satzanfang. Typisch sind Endlossätze mit „und dann“. Satzarten verändern die Wirkung: „Gib mir das Buch!“ klingt anders als „Kannst du mir bitte das Buch geben?“

### deutsch/satzgefuege.md

- Sachinfo / Im Unterricht: Satzgefüge machen Texte genauer und abwechslungsreicher als Reihen mit „und dann“. Die Verbstellung am Ende des Nebensatzes ist ein gutes Erkennungszeichen; das Komma lernen Kinder über diese Regel. Bindewörter sind im Arbeitsblatt-Editor **rosa** markiert.

### deutsch/satzglieder.md

- Sachinfo / Proben im Unterricht: Neben **Umstell-** und **Frageprobe** helfen die **Ersatzprobe** (ein Satzglied durch ein anderes ersetzen, Wiederholungen vermeiden), die **Weglassprobe** (Was ist unverzichtbar?) und die **Erweiterungsprobe** (Texte anschaulicher machen). Satzglieder helfen beim Schreiben (Satzanfänge variieren) und beim Setzen von Kommas.

### deutsch/verben.md

- Sachinfo / Aktiv und Passiv [[gsg 48–49]] (gekürzt): Im **Aktiv** sagt man, was jemand tut (*Sam repariert das Fahrrad*), im **Passiv**, was mit jemandem oder etwas gemacht wird (*Das Fahrrad wird von Sam repariert*). Das Passiv wird mit *werden* gebildet und gibt es in allen Zeitformen. In den Grundschul-Lehrplänen spielt es kaum eine Rolle.
- Sachinfo / Verben im Unterricht (ersetzt): Zeitformprobe: Ein Wort ist ein Verb, wenn man es in eine andere Zeitform setzen kann (*er läuft → er lief*). Treffende Verben machen Texte lebendig (*schleichen* statt *gehen*); Wortfelder wie *sagen – flüstern, rufen, brüllen* erweitern den Ausdruck. Im Arbeitsblatt-Editor sind Verben **rot** markiert.

### deutsch/woerterbuch.md

- Sachinfo / Im Unterricht (ersetzt): Voraussetzung fürs Nachschlagen ist ein sicheres **Alphabet** (vorwärts und rückwärts, Vorgänger und Nachfolger von Buchstaben). Die **Leitwörter** oben auf der Seite zeigen das erste und letzte Wort der Seite und sparen Blättern. Digitale Wörterbücher helfen schnell, oft mit Vorlesefunktion; auch dort gilt: Grundform eingeben, Ergebnis prüfen – und man muss ungefähr wissen, wie das Wort beginnt.

### deutsch/wortfamilien.md

- Sachinfo / Wortfamilie [[gsg 73]] (ersetzt): Eine **Wortfamilie** besteht aus Wörtern **verschiedener Wortarten** mit dem **gleichen Wortstamm** – zusammengesetzte und abgeleitete: *spielen, der Spieler, die Spielerei, das Ballspiel, spielerisch, verspielt, das Spielzeug*. Der Stamm wird in der Regel gleich geschrieben, auch wenn sich der Vokal ändert (*fahren – Fähre*); das hilft beim **Ableiten** in der Rechtschreibung (*Bäume* von *Baum*). Abgrenzung: Ein **Wortfeld** sammelt Wörter **ähnlicher Bedeutung** (*gehen, laufen, rennen*), eine Wortfamilie Wörter **gleichen Stamms**.

### deutsch/doppelkonsonant-dehnung.md

- Sachinfo / Weitere Merkhilfe (ersetzt): > Nach l, n, r – das merke ja – steht nie tz und nie ck (*Wolke, Herz, Pilz*).
- Typische Fehler / Weitere: - *Kaze, Zuker* – tz und ck nicht angewendet.
- Unterrichtsideen / Weitere Ideen: - **Silbenbögen** malen und Doppelkonsonanten einfärben.
- Unterrichtsideen / Weitere Ideen: - **Reimwort-Ketten:** Wörter mit gleicher Schreibung sammeln (Mitte, Bitte, Kitte).
- Unterrichtsideen / Weitere Ideen: - **Wortfamilien:** Fall, fallen, Fälle, Fallobst.
- Unterrichtsideen / Weitere Ideen: - **Dehnungs-h-Detektive:** Wörter mit Dehnungs-h sammeln und aufs Merkplakat schreiben.
- Unterrichtsideen / Weitere Ideen: - **Regelplakat gestalten:** Beispiele mit Bildern.
- Spiele und Methoden: - **Memory:** Wort und Silbenbild.
- Spiele und Methoden: - **Kurz-lang-Sortierspiel:** Wörter sortieren.
- Spiele und Methoden: - **Wörterdomino:** Wörter mit gleicher Schreibung verbinden.
- Differenzierung: - **Fördern:** Erst Doppelkonsonanten an zweisilbigen Wörtern (*Sonne, Mutter*), Dehnungs-h später als Merkwörter.
- Differenzierung (ersetzt): - **Fordern:** ck/tz, silbentrennendes h über die Grundform, Rechtschreibgespräch.

### deutsch/grossschreibung.md

- Sachinfo / Nominalisierung (Klasse 3/4) (ersetzt): Wenn ein Verb oder Adjektiv als Nomen gebraucht wird, schreibt man es groß: *das Laufen, beim Spielen, das Schöne, etwas Schönes, viel Gutes*. Erkennungszeichen: Artikel, Präposition mit Artikel (*beim* Laufen), Mengenwörter (*viel, etwas, nichts, alles*). Die Höflichkeitsanrede *Sie, Ihnen* wird ebenfalls großgeschrieben.
- Typische Fehler / Weitere: - Abstrakte Nomen klein (*die angst*).
- Typische Fehler / Weitere: - Nominalisierungen werden nicht erkannt (*beim schwimmen*).
- Unterrichtsideen / Weitere Ideen: - **Nomen-Detektive:** Im Text alle Nomen suchen und markieren.
- Unterrichtsideen / Weitere Ideen: - **Wortarten-Symbole:** Nomen = Dreieck, Verb = Kreis, Adjektiv = Quadrat.
- Unterrichtsideen / Weitere Ideen: - **Nominalisierung entdecken:** Satzpaare vergleichen („Wir laufen.“ – „Das Laufen macht Spaß.“).
- Unterrichtsideen / Weitere Ideen: - **Abstrakta sammeln:** Gefühle und Gedanken (Angst, Freude, Mut) und ihre Artikel.
- Unterrichtsideen / Weitere Ideen: - **Nomen-Plakat:** Nomen aus der Umgebung (Tiere, Pflanzen, Gegenstände) – zusammen mit Abstrakta, damit „Nomen sind Dinge“ nicht hängen bleibt.
- Spiele und Methoden: - **Stadt-Land-Fluss mit Nomen:** Nur Nomen zulässig.
- Spiele und Methoden: - **Wortarten-Memory:** Wort und Wortart zuordnen.
- Differenzierung: - **Fördern:** Erst Satzanfang und Namen, dann Nomen mit Bild und Artikel, früh auch Abstrakta.
- Differenzierung: - **Fordern:** Erweiterungsprobe, Nominalisierungen, Mengenwörter, Zeitangaben („am Abend“, „heute Morgen“).

### deutsch/s-laute.md

- Sachinfo / Stimmhaft und stimmlos: Für Kinder heißt das: Das stimmhafte s „summt“ (*Rose, Hase, lesen*), das stimmlose s „zischt“ (*Wasser, Fuß, Haus*).
- Sachinfo / Verlängern: s am Wortende (ersetzt): Das Verlängern zeigt auch, ob s, ss oder ß: *Haus – Häuser* (summt → s), *Fluss – Flüsse* (kurzer Vokal → ss), *Fuß – Füße* (langer Vokal → ß).
- Sachinfo / Wechsel im Wortstamm (ersetzt): Der s-Laut kann im Wortstamm wechseln: *essen – aß*, *fließen – floss*, *wissen – wusste*. Die Schreibung richtet sich nach dem Vokal: lang (*aß* – ß), kurz (*floss* – ss).
- Sachinfo / das oder dass? (ersetzt): Hilfreich ist die **Ersatzprobe**: Lässt sich *das* durch *dieses* oder *welches* ersetzen, schreibt man *das*, sonst *dass*.
- Sachinfo / In der Schweiz (ersetzt): Das ß wird in der Schweiz und in Liechtenstein nicht verwendet; dort schreibt man immer ss. Das ist ein guter Anlass, über **Sprachunterschiede** zu sprechen.
- Typische Fehler: - *Strasse, Fuss* – ß nach langem Vokal vergessen.
- Typische Fehler: - *Waßer* – ß nach kurzem Vokal.
- Typische Fehler: - *das/dass* verwechselt.
- Unterrichtsideen / Weitere Ideen: - **s-Laut-Ampel:** Wörter in Gruppen s, ss, ß sortieren.
- Unterrichtsideen / Weitere Ideen: - **das/dass-Ersatzprobe:** Detektivkarte mit „dieses/welches“.
- Unterrichtsideen / Weitere Ideen: - **Verlängern und prüfen:** Wörter in die Mehrzahl setzen.
- Unterrichtsideen / Weitere Ideen: - **Wortfamilien:** Wasser, wässern, Wässerchen; groß, größer, Größe.
- Unterrichtsideen / Weitere Ideen: - **Schweizer Rechtschreibung:** Unterschiede kennenlernen.
- Spiele und Methoden: - **s-Laut-Memory:** Wort und Laut.
- Spiele und Methoden: - **Ersatzprobe-Duell:** Wer findet zuerst die richtige Schreibung?
- Spiele und Methoden: - **Lautjagd:** Texte nach s-Lauten durchsuchen.
- Spiele und Methoden: - **Bingo mit s-Wörtern.**
- Differenzierung: - **Fördern:** Erst ss nach kurzem Vokal (wie andere Doppelkonsonanten), dann ß, später das/dass.
- Differenzierung: - **Fordern:** Wechsel im Wortstamm, Texte mit das/dass schreiben.
- Unterrichtsideen / Aus der Handreichung (Satz gestrichen): Übertragen auf die s-Laute: Wortkarten mit ss und ß aus dem Grundwortschatz sortieren lassen.

### deutsch/satzzeichen.md

- Sachinfo / Komma bei Aufzählungen (ersetzt): Das Komma trennt die Glieder einer **Aufzählung**; vor *und* bzw. *oder* steht kein Komma: *Ich esse Äpfel, Birnen und Pflaumen.* Auch vor *aber* und *sondern* steht ein Komma.
- Sachinfo / Wörtliche Rede (ersetzt): Das Zeichensetzen bei wörtlicher Rede ist eine typische Hürde und wird mit **Comics** (Sprechblasen → Text) gut geübt.
- Typische Fehler (ganze Liste, „eigene Erfahrung“): Satzschlusszeichen fehlen, Texte werden zu „Bandwurmsätzen“. – Redezeichen beide oben. – Doppelpunkt beim vorangestellten Begleitsatz fehlt. – Komma vor *und* in Aufzählungen.
- Unterrichtsideen / Weitere Ideen: - **Satzzeichen-Theater:** Kinder sind Satzzeichen und stellen sich in den Satz. Kinder sprechen Sätze und führen Satzzeichen als Gesten ein.
- Unterrichtsideen / Weitere Ideen: - **Comic → Text:** Sprechblasen in wörtliche Rede umschreiben.
- Unterrichtsideen / Weitere Ideen: - **Vorlesen mit Satzzeichen:** Stimme hebt sich beim Fragezeichen. Lesen mit Pausen und Betonung.
- Unterrichtsideen / Weitere Ideen: - **Satzzeichen-Detektive:** Texte ohne Zeichen ergänzen.
- Unterrichtsideen / Weitere Ideen: - **Satzzeichen-Plakat:** Zeichen, Namen, Beispiele.
- Unterrichtsideen / Weitere Ideen: - **Textlupe:** Satzzeichen in eigenen Texten prüfen.
- Unterrichtsideen / Weitere Ideen: - **Punkt-und-Komma-Spiel:** Die Bedeutung ändert sich („Komm, wir essen, Oma.“).
- Unterrichtsideen / Weitere Ideen: - **Wörtliche Rede im Märchen:** Märchen aus dem Buch als Dialog umschreiben.
- Spiele und Methoden (ganze Liste): **Satzzeichen-Würfel:** Würfel mit Zeichen, Sätze bilden. – **Satzzeichen-Bingo:** Karten mit Sätzen und Zeichen. – **Rote Karten:** Falsche Zeichensetzung markieren. – **Wörtliche-Rede-Theater:** Dialoge aufschreiben und vorspielen. – **Satzzeichen-Puzzle:** Sätze und Zeichen ordnen.
### schulgarten/aussaat-keimung.md

- Sachinfo / Aufbau eines Samens (ersetzt durch Buchwortlaut): Samenschale, Keimling (Würzelchen, Sprossknospe) und Nährgewebe oder dicke Keimblätter mit Vorrat.
- Versuche / Was braucht der Samen? (umgestellt): Vier Schalen mit Kresse: (1) feucht und warm, (2) trocken, (3) feucht im Kühlschrank, (4) unter Wasser. Täglich beobachten und notieren.
- Versuche / Bohne im Glas: Löschpapier an die Innenwand eines Glases legen, eine Bohne dazwischen stecken, unten etwas Wasser. So sieht man Wurzel und Spross wachsen; ein Keimtagebuch führen.
- Unterrichtsideen / Weitere Ideen: - **Samen sortieren:** Größe, Form, Farbe.
- Unterrichtsideen / Weitere Ideen: - **Kressebild:** Kressesamen auf Watte in Form.
- Unterrichtsideen / Weitere Ideen: - **Aussaatkalender** zeichnen.
- Spiele und Methoden: - **Samen-Memory** und **Samen-Raten** (Fühlkiste).
- Spiele und Methoden: - **Aussaat-Würfelspiel:** Welche Saat in welchem Monat?

### schulgarten/bienenfreundlich.md

- Typische Fehler (an die Quelle angepasst): Ein gefüllt blühender Garten sei bienenfreundlich – gefüllte Blüten bieten oft kaum Pollen und Nektar.
- Versuche / Blütenbesuch zählen (an lkb 149 angepasst): Zehn Minuten lang an einer Pflanze zählen, wie viele Insekten kommen; verschiedene Pflanzen vergleichen und mit den Pollen- und Nektarwerten im Lexikon abgleichen.

### schulgarten/saatgut-vermehrung.md

- Typische Fehler (an lkb 50 angepasst): Jede Pflanze brauche Samen, um sich zu vermehren.
- Versuche / Stecklinge im Wasserglas (an lkb 149 angepasst): Triebe von Minze oder Pelargonie in ein Glas Wasser stellen und beobachten, wann Wurzeln erscheinen. Im Buch wird Sand statt Wasser verwendet; vergleichen!
- Versuche / Samen zählen: Wie viele Samen hat eine Sonnenblume oder eine Tomate? Schätzen, zählen, Mittelwert der Klasse bilden.
- Unterrichtsideen: - **Samenbomben** nur mit heimischen Wildblumen.
- Unterrichtsideen: - **Besuch einer Gärtnerei oder Baumschule** (Okulieren).
- Spiele und Methoden: - **Samen-Memory** und **Samen-Rätsel (Fühlsack).**
- Spiele und Methoden: - **Pflanzenkreislauf-Puzzle:** Stationen in die richtige Reihenfolge legen.
- Spiele und Methoden: - **Vermehrungs-Zuordnung:** Pflanze und passende Vermehrungsart finden.
- Spiele und Methoden: - **Tauschspiel:** Samen gegen Samen.

### schulgarten/blumen-zierpflanzen.md

- Versuche / Wettwachsen der Sonnenblumen (an lkb 149 angepasst): Jedes Kind sät eine Sonnenblume. Jede Woche messen und in einer Tabelle eintragen, am Ende ein Diagramm zeichnen.
- Typische Fehler: - Alle Blumen seien gut für Bienen.
- Versuche / Blumenzwiebel im Glas: Eine Hyazinthenzwiebel auf ein Glas mit Wasser setzen, dunkel stellen, bis Wurzeln wachsen, dann hell stellen und die Blüte beobachten.
- Unterrichtsideen: - **Zwiebelblumen-Aktion:** Muster oder Schullogo aus Zwiebeln stecken.
- Unterrichtsideen: - **Sonnenblumen-Wettbewerb.**
- Spiele und Methoden: - **Blumen-Memory** mit Blüte und Namen.
- Spiele und Methoden: - **Wer bin ich? (Blume).**
- Spiele und Methoden: - **Blumen-Bingo im Garten.**

### schulgarten/boden-kompost.md

- Sachinfo / Was ist Boden? (doppelt zu lkb 24/27): Gute Gartenerde ist **krümelig**: Bakterien und Pilze verkitten Mineralteilchen und Humus zu stabilen Krümeln.
- Sachinfo / Bodentiere (ersetzt): Regenwürmer lockern den Boden und verarbeiten pflanzliche Abfälle. Es gibt verschiedene Arten: der **Tauwurm** (*Lumbricus terrestris*) und der kleine, rötliche **Dungwurm** (*Eisenia foetida*) vom Kompost.
- Sachinfo / Was auf den Kompost darf (ersetzt): Kranke Pflanzenteile gehören besser nicht auf den Kompost
- Sachinfo / Was auf den Kompost darf (ersetzt): Wurst, Knochen, Käse, Katzenstreu, Glas und Glanzpapier gehören ebenfalls nicht auf den Kompost
- Typische Fehler (ersetzt): Regenwürmer werden beim Teilen zu zwei Würmern (nein, meist stirbt ein Teil).
- Versuche / Regenwurm-Glas: Ein großes Glas abwechselnd mit Sand und dunkler Erde schichten, Laub obenauf, 2–3 Regenwürmer hinein, dunkel und feucht halten. Nach einigen Tagen sind die Schichten vermischt; die Würmer danach in den Garten zurücksetzen.
- Unterrichtsideen / Weitere Ideen: - **Kompost-Ampel:** Bildkarten sortieren (darf drauf / mit Vorsicht / darf nicht drauf).
- Unterrichtsideen / Weitere Ideen: - **Bodenprofil graben (Spatenstich) und zeichnen.**
- Unterrichtsideen / Weitere Ideen: - **Boden-Tasting:** Fühlen, riechen, Farbpalette.
- Unterrichtsideen / Weitere Ideen: - **Humus-Kunst:** Malen mit Erdfarben.

### schulgarten/ernte-verwertung.md

- Sachinfo / Hygiene beim Verarbeiten (an mfj 16 angepasst): Hände und Gemüse waschen, saubere Arbeitsflächen, sicherer Umgang mit Messern.
- Unterrichtsideen (an lkb 189 angepasst): **Marktstand** auf dem Schulfest mit Preisschildern.
- Versuche / Braune Äpfel: Drei Apfelscheiben: eine mit Zitronensaft beträufeln, eine in Wasser legen, eine so lassen. Nach einer Stunde vergleichen.
- Versuche / Trocknen und wiegen: Apfelringe oder Kräuter vor und nach dem Trocknen wiegen: Das Wasser ist verdunstet.
- Unterrichtsideen: - **Schulgarten-Kochbuch** mit Rezepten der Klasse.
- Spiele und Methoden: - **Erntespiel:** Wurzel-, Blatt- und Fruchtgemüse sortieren und richtig „ernten“.
- Spiele und Methoden: - **Memory: Saison.**
- Spiele und Methoden: - **Wer bin ich?**
- Spiele und Methoden: - **Marktstand-Rollenspiel.**

### schulgarten/faerbe-faser-oelpflanzen.md

- Unterrichtsideen (an lkb 106 angepasst): **Wolle in Naturfarben** färben und filzen.
- Differenzierung (an RiSU angepasst): **Sicherheit:** Kochen, Lauge und Schnellkochtopf bei der Fasergewinnung sind Sache von Erwachsenen.
- Spiele und Methoden: - **Farben-Memory** mit Pflanze und Farbe.

### schulgarten/forschen-im-garten.md

- Spiele und Methoden: - **Pflanzennamen-Quiz** mit Schildern abgedeckt.
- Differenzierung: - **Hilfen:** Forscherbogen mit vorgegebenen Schritten.

### schulgarten/gaertnern-ohne-garten.md

- Differenzierung (ersetzt): **Sicherheit:** Beim Bau von Hochbeeten und Rankhilfen helfen Erwachsene, Holz und Werkzeug gehören nicht in Kinderhände.
- Spiele und Methoden: - **Gießprotokoll** führen.

### schulgarten/garten-sinne.md

- Differenzierung (an BfR angepasst): **Sicherheit:** Nur sicher essbare Pflanzen probieren, Allergien beachten.
- Differenzierung: - **Hilfen:** Wortspeicher mit Adjektiven für Gerüche und Oberflächen.

### schulgarten/kletterpflanzen.md

- Sachinfo / Strategien und Beispiele (ersetzt): Gurke, Kürbis, Flaschenkürbis, Luffa, Passionsblume und Weinrebe klettern genau genommen mit Sprossranken, nicht durch Winden.
- Differenzierung (ersetzt): **Sicherheit:** Bohr-, Säge- und Hammerarbeiten beim Rosenbogen und beim Rankgerüst führen Erwachsene aus.
- Spiele und Methoden: - **Wer klettert wie?** Fotos der Kletterorgane den Pflanzen zuordnen.
- Spiele und Methoden: - **Wettbewerb:** Welche Bohne ist nach vier Wochen am höchsten?
### sachunterricht/kinderrechte.md

- Sachinfo „Rechte und Wirklichkeit“ (ersetzt): Nicht überall werden Kinderrechte eingehalten: **Kinderarbeit**, **Krieg**, **Armut**, **fehlende Schulen**. Auch in Deutschland gibt es **Kinderarmut**, Gewalt und Mobbing. Kinder vergleichen Lebensbedingungen, überlegen, was sie selbst tun können, und lernen, wo sie **Hilfe** bekommen (Nummer gegen Kummer, Jugendamt).
- Sachinfo „Rechte und Pflichten“: Kinder haben auch **Pflichten** (Rücksicht, Regeln, Schulpflicht). Rechte bedeuten nicht, alles tun zu dürfen: Die **Rechte anderer** sind zu achten.
- Sachinfo „Kinderrechte in Deutschland“ (ersetzt): Kinderrechte stehen bisher nicht ausdrücklich im **Grundgesetz** (Stand 2026); ob und wie sie aufgenommen werden, wird seit Jahren politisch diskutiert. In den Landesverfassungen sind Kinderrechte verankert. Wichtig ist die **Beteiligung von Kindern** in Schule und Gemeinde (Klassenrat, Kinderparlament).
- Typische Fehler: Kinderrechte werden mit „Ich darf alles“ verwechselt.
- Typische Fehler: Rechte werden als selbstverständlich angesehen.
- Weitere Ideen (ersetzt): **Kinderrechte-Ausstellung** zum 20. November. / **Plakat „Meine Rechte“.** / **Kinderrechte-Rap oder -Lied.** / **Kinder der Welt:** Wie leben Kinder in anderen Ländern? / **Spendenlauf oder Aktion mit Hilfsorganisationen (UNICEF, Plan, Save the Children).** / **Kinderrechte-Spaziergang durch die Schule.**
- Weitere Ideen: **Kinderrechte-Memory** mit Bildkarten.
- Weitere Ideen: **Klassenrat** als gelebte Beteiligung (steht schon bei „Wir haben die Wahl“).
- Spiele und Methoden: **Kinderrechte-Memory.** / **Ich habe das Recht auf ...:** Satzspiel. / **Rollenspiele.** / **Quiz.** / **Welt-Karten-Spiel.**

### sachunterricht/tiere-winter.md (Sachinfo)

- Sachinfo „Fünf Überwinterungsstrategien“, Hinweis (ersetzt): Der Maulwurf hält aber weder Winterschlaf noch Winterruhe: Er bleibt aktiv und gräbt seine Gänge tiefer unter die Frostgrenze. Fische sind im Winter nur träger; sie werden deshalb hier nicht aufgeführt.
- Sachinfo „Weitere Hinweise“ (ersetzt): Weckt man einen Winterschläfer, verbraucht er viel Energie – das kann lebensgefährlich sein. / Bei der **Winterruhe** sinkt die Körpertemperatur nur wenig. Zur Winterruhe zählt auch der Braunbär.
- Sachinfo „Anpassung der Körper“: Fettpolster, Verhalten (zusammen kuscheln), Farbwechsel (Schneehase, Hermelin). Auch Pflanzen reagieren: Blätter fallen, Zwiebeln speichern.
- Sachinfo „Menschen helfen – aber richtig“ (ersetzt): Vögel füttern (nur im Winter, sauberes Futter), Laub- und Reisighaufen im Garten lassen, **Igelhaus** bauen. **Wildtiere nicht stören**: Schlafende Igel nicht in die Wohnung holen (nur kranke, untergewichtige oder verletzte).
- Sachinfo „Falsche Vorstellungen“ (doppelt): Nicht alle Tiere halten Winterschlaf; „Winterruhe“ ist etwas anderes. Und nicht jeder Vogel fliegt weg (viele bleiben).

### sachunterricht/tiere-winter.md

- Typische Fehler: - Winterruhe und Winterschlaf werden verwechselt.
- Versuche / Fett hält warm: Eine Hand in einen Gefrierbeutel mit Speiseöl- oder Fettschicht („Fetthandschuh“) stecken, die andere Hand in einen leeren Beutel. Beide in Eiswasser tauchen. Welche Hand friert schneller?
- Versuche / Fell und Federn als Wärmeschutz: Zwei Gläser mit warmem Wasser: Eines in Wolle oder Federn wickeln, das andere nicht. Nach 20 Minuten die Temperatur messen. Kinder erkennen: Luft zwischen Fasern isoliert.
- Versuche / Spuren im Schnee: Spuren von Katze, Hund, Hase, Reh und Vogel erkunden und im Gips abformen (Hinweis auf Naturschutz: Wildspuren nur fotografieren).
- Unterrichtsideen / Weitere Ideen: - **Spurensuche im Schnee:** Spuren lesen und zeichnen.
- Unterrichtsideen / Weitere Ideen: - **Futterstelle für Vögel beobachten:** Beobachtungsbogen, Strichliste.
- Unterrichtsideen / Weitere Ideen: - **Igelhaus im Schulgarten bauen:** Laub, Reisig und Holz.
- Unterrichtsideen / Weitere Ideen: - **Wintertier-Steckbriefe:** Wie überwintert es?
- Unterrichtsideen / Weitere Ideen: - **Tierfiguren-Rollenspiel:** Verschiedene Überwinterungsstrategien spielen.
- Unterrichtsideen / Weitere Ideen: - **Mein Winterquartier:** Kinder erfinden ein Winterquartier für ein Tier.
- Unterrichtsideen / Weitere Ideen: - **Futterglocken basteln:** Meisenknödel selbst gießen (ohne Netz).
- Unterrichtsideen / Weitere Ideen: - **Wintertagebuch:** Beobachtungen im Winter festhalten.
- Spiele und Methoden: - **Überwinterungs-Memory:** Tier und Strategie.
- Spiele und Methoden: - **Winterschlaf-Spiel:** Kinder „schlafen“ ein und wachen auf.
- Spiele und Methoden: - **Wer bin ich?** Winterstrategien raten.
- Spiele und Methoden: - **Quiz:** Winterschlaf – Winterruhe – Winterstarre.

### sachunterricht/fotosynthese.md

- Sachinfo „Warum Fotosynthese für alle wichtig ist“ (ersetzt): Jede **Nahrungskette** beginnt mit Pflanzen (Erzeugern). Auch wer Fleisch isst, lebt letztlich von der Fotosynthese.
- Sachinfo „Pflanzen atmen auch“ (ersetzt): Pflanzen **atmen** Tag und Nacht wie Tiere: Sie verbrauchen Sauerstoff und geben Kohlenstoffdioxid ab. Bei Licht stellen sie durch Fotosynthese aber **viel mehr Sauerstoff her**, als sie selbst verbrauchen.
- Sachinfo „Ohne Licht keine Fotosynthese“ (ersetzt): Im Dunkeln bilden Keimlinge kein Blattgrün: Sie werden **gelb, lang und dünn** und wachsen dem Licht entgegen. Wenn ihr Vorrat im Samen aufgebraucht ist, sterben sie ohne Licht ab.

### sachunterricht/pflanzen-wachstum.md (Sachinfo/Versuche)

- Sachinfo „Was Pflanzen zum Wachsen brauchen“ (ersetzt): Pflanzen brauchen **Licht, Wasser, Luft (Kohlenstoffdioxid), Wärme und Nährstoffe** (im Boden). Mit Hilfe von Licht bilden sie in den grünen Blättern Zucker (Fotosynthese) und geben dabei Sauerstoff ab.
- Sachinfo „Versuche gut planen“: Im Keimversuch wird immer nur **eine Bedingung verändert** (z. B. mit/ohne Wasser), alles andere bleibt gleich. So lernen Kinder naturwissenschaftliches Arbeiten: Vermutung – Versuch – Beobachtung – Ergebnis.
- Sachinfo „Aufbau einer Pflanze“ (ersetzt): Eine Blütenpflanze besteht aus **Wurzel, Sprossachse (Stängel), Blättern und Blüte**:
- Sachinfo „Verschiedene Keimlinge“: Die **Bohne** (Zweikeimblättrige) keimt mit einer Wurzel, dann zeigt sich ein gebogener Spross. Der **Mais** oder **Weizen** (Einkeimblättrige) bildet ein einzelnes Keimblatt. In der Grundschule genügt: Alle Samen enthalten einen **kleinen Pflanzenkeim** und einen **Vorrat**.
- Sachinfo „Wachstum beobachten“: Wachstum lässt sich **messen** (cm pro Woche), **zeichnen** und **fotografieren**. Das **Wachstumstagebuch** verbindet Sachunterricht, Mathematik und Deutsch. Wichtig: **Fehlschläge** (Samen faulen, Pflanzen vertrocknen) sind Lerngelegenheiten.
- Versuch „Keimversuch mit Kresse“: **Material:** 4 Schalen, Watte, Kressesamen, Wasser / 1. Schale 1: Watte nass, warm, hell / 2. Schale 2: Watte trocken / 3. Schale 3: Watte nass, im Kühlschrank / 4. Schale 4: Watte nass, im dunklen Schrank / **Ergebnis:** Kresse keimt nur mit Wasser und Wärme; im Dunkeln keimt sie, wird aber gelb und lang.
- Versuch „Bohnenglas“: Eine eingeweichte Bohne zwischen Glaswand und nasses Küchenpapier stecken. So sieht man Wurzel und Spross wachsen.
- Versuch „Licht und Dunkel“: Gleiche Bohnenkeimlinge: einer im Hellen, einer im Dunkeln, einer im Schrank mit Licht von der Seite. Täglich beobachten und zeichnen. Ergebnis: Ohne Licht werden Pflanzen lang, dünn und blass; sie wachsen zum Licht hin.
- Versuch „Wasser und Wurzel“: Im Bohnenglas sieht man: Die Wurzel wächst zuerst und immer nach unten (Schwerkraft). Glas drehen und beobachten: Die Wurzel biegt sich wieder nach unten.

### sachunterricht/pflanzen-wachstum.md

- Unterrichtsideen / Weitere Ideen: - **Klassengarten auf der Fensterbank mit Wachstumskalender:** Bohnen, Kresse, Radieschen, Sonnenblumen.
- Unterrichtsideen / Weitere Ideen: - **Samensammlung aus Obst und Gemüse:** Kerne von Apfel, Kürbis, Tomate, Paprika sammeln, vergleichen und aussäen.
- Unterrichtsideen / Weitere Ideen: - **Schulgarten:** eigene Beete anlegen (in Thüringen eigenes Fach).
- Unterrichtsideen / Weitere Ideen: - **Wachstumstagebuch:** Messen, zeichnen, fotografieren.
- Unterrichtsideen / Weitere Ideen: - **Zeitraffer-Film:** Mit Tablet jeden Tag ein Foto und daraus einen Film machen.
- Unterrichtsideen / Weitere Ideen: - **Pflanzen-Steckbrief:** Wurzel, Stängel, Blatt, Blüte, Frucht.
- Unterrichtsideen / Weitere Ideen: - **Kresse-Igel:** Kressesamen auf nassen Wattebausch (Eierschale) keimen lassen.
- Unterrichtsideen / Weitere Ideen: - **Pflanzen als Mitbewohner:** Pflege der Klassenzimmerpflanzen übernehmen.
- Unterrichtsideen / Weitere Ideen: - **Pflanzenwerkstatt:** Stecklinge ziehen (Usambaraveilchen, Zimmerlinde, Grünlilie).
### werken/werkraum-sicherheit.md

- Sachinfo „Belehrung und Werkraumordnung“ (ersetzt): Die Handreichung (2013) verweist auf die KMK-Richtlinien zur Sicherheit im Unterricht in der Fassung von 2003; maßgeblich ist heute die überarbeitete **RiSU** (Fassung 2023) in der Umsetzung des jeweiligen Landes.
- Sachinfo „Weitere Regeln“ (ersetzt): Ergänzend zur Werkraumordnung: lange **Haare zusammenbinden**, Schals, Ketten, Armbänder und Uhren ablegen. An Maschinen (z. B. Tischbohrmaschine) **Schutzbrille** tragen und **keine Handschuhe** – drehende Teile können Handschuhe, Haare und Schmuck erfassen. Späne nie mit der Hand oder durch Pusten entfernen, sondern mit Handfeger oder Pinsel bei stillstehender Maschine.
- Sachinfo „Der Werkraum als Lernort“ (ersetzt): Der Werkunterricht ist an den **Werkraum** gebunden: Dort gibt es Werkbänke oder stabile Tische, Schraubstöcke, eine geordnete Werkzeugwand, Materiallager und einen Erste-Hilfe-Kasten. Feste Plätze für jedes Werkzeug (Umrisse an der Wand) machen sofort sichtbar, ob alles zurückgelegt wurde. Die Werkraumordnung wird zu Beginn des Schuljahres gemeinsam besprochen.
- Sachinfo „Sicher mit Werkzeugen umgehen“ (ersetzt): Werkzeuge **mit der Spitze bzw. Schneide nach unten** tragen, nicht damit laufen oder herumfuchteln.
- Sachinfo „Den Arbeitsplatz einrichten“: Rechtshänder legen das Werkzeug rechts, das Material links bereit (Linkshänder umgekehrt). Auf dem Tisch liegt nur, was gebraucht wird; eine **Unterlage** (Pappe, Schneidunterlage, Zeitung beim Kleistern) schützt den Tisch. Am Ende: Material sortieren, Reste aufheben (Restekiste), Tisch abwischen, kehren, Hände waschen.
- Sachinfo „Wenn doch etwas passiert“ (ersetzt): Kleine Schnitt- und Schürfwunden versorgt die Lehrkraft aus dem Erste-Hilfe-Kasten; jede Verletzung wird gemeldet und im **Verbandbuch** eingetragen. Kinder lernen: sofort Bescheid sagen, Werkzeug ablegen, nicht weiterarbeiten.
- Sachinfo „Werkzeugführerschein“: Viele Schulen arbeiten mit einem **Werkzeugführerschein**: Erst nach Einweisung und kleiner Prüfung (Werkzeug benennen, sicher halten, sachgerecht benutzen, aufräumen) darf ein Kind mit Säge, Bohrer oder Handhebelschere selbstständig arbeiten.
- Typische Fehler: - Mit der Schere oder der Säge in der Hand durch den Raum gehen.
- Typische Fehler: - Das Werkstück nur mit der Hand festhalten statt einspannen.
- Typische Fehler: - Handschuhe an der Bohrmaschine tragen („weil es sicherer aussieht“) – genau das ist gefährlich.
- Typische Fehler: - Späne mit dem Mund wegpusten (Splitter fliegen in die Augen).
- Unterrichtsideen / Weitere Ideen: - **Werkraum-Rallye** zu Schuljahresbeginn: Werkzeuge an der Wand finden, Feuerlöscher und Erste-Hilfe-Kasten zeigen, Fluchtweg ablaufen.
- Unterrichtsideen / Weitere Ideen: - **Werkraumordnung gemeinsam formulieren** und als Plakat mit Piktogrammen gestalten (DB).
- Unterrichtsideen / Weitere Ideen: - **Werkzeugführerschein** mit Stationen: Benennen, Halten, Einspannen, Aufräumen.
- Unterrichtsideen / Weitere Ideen: - **Umrisse der Werkzeuge** an der Werkzeugwand nachzeichnen.
- Unterrichtsideen / Weitere Ideen: - **Aufräum-Dienste** im Wechsel (Kehren, Werkzeugkontrolle, Restekiste).

### werken/bohren-nageln-leimen.md

- Sachinfo „Vorstechen und Bohren von Hand“ (ersetzt): **Spitz- oder Nagelbohrer** (Vorstecher): kleines Loch vorstechen, damit der Bohrer nicht verläuft und Schrauben besser greifen.
- Sachinfo „Tischbohrmaschine“ (ersetzt, mit den drei folgenden Punkten): Durchgangslöcher in **Vollholz** bohrt deshalb die **Lehrkraft** an der **Tischbohrmaschine**; die Kinder schauen zu und bohren selbst mit Hand- oder Drillbohrer. Für das Bohren an der Maschine gilt: Werkstück im **Maschinenschraubstock** spannen, Abfallholz unterlegen. – **Schutzbrille** tragen, lange Haare zusammenbinden, Schmuck und **Handschuhe** ablegen. – Bohrer gerade ansetzen, gleichmäßig und ohne Gewalt bohren, Späne nur bei Stillstand mit Pinsel entfernen.
- Sachinfo „Nageln“ (ersetzt): Der **Nagel** soll etwa **2,5- bis 3-mal so lang** sein, wie das obere (anzunagelnde) Holzstück dick ist.
- Sachinfo „Schrauben“ (ersetzt): Schraubverbindungen sind **lösbar** und halten fester als Nägel. Holz **vorbohren** (Bohrer etwas dünner als die Schraube), passenden **Schraubendreher** wählen (Schlitz oder Kreuzschlitz, richtige Größe), mit Druck und gleichmäßigem Drehen **im Uhrzeigersinn** eindrehen („rechts rein, links raus“).
- Sachinfo „Leimen“ (ersetzt): **Holzleim** (Weißleim) verbindet Holzteile dauerhaft. Klebeflächen müssen sauber, trocken und staubfrei sein. Leim **dünn auf beide Flächen** auftragen, Teile zusammenfügen und mit **Zwingen** oder Gewichten **pressen**. Austretenden Leim sofort feucht abwischen (trockener Leim nimmt keine Beize oder Lasur an). Presszeit je nach Leim etwa 15–30 Minuten, voll belastbar nach einigen Stunden.
- Versuche „Welche Verbindung hält am besten?“: Je zwei Leisten werden genagelt, geschraubt und geleimt. Nach dem Trocknen werden sie belastet (Gewichte anhängen): Was hält am meisten?
- Versuche „Holz spaltet“: Nägel einmal nah am Rand und einmal weiter innen einschlagen. Was passiert?
- Typische Fehler: - Ohne Unterlage bohren – der Bohrer fährt in den Tisch, das Holz franst aus.
- Typische Fehler: - Den Hammer kurz am Kopf fassen.
- Typische Fehler: - Zu dicke Schrauben ohne Vorbohren – das Holz spaltet.
- Typische Fehler: - Zu viel Leim und keine Pressung.
- Unterrichtsideen / Weitere Ideen: - **Nagelbrett-Bilder** (Fadenbilder mit Nägeln und Wolle).
- Unterrichtsideen / Weitere Ideen: - **Kleiner Kasten oder Vogelfutterhaus** mit Nägeln oder Schrauben (Stückliste nutzen).
- Unterrichtsideen / Weitere Ideen: - **Werkzeugführerschein Bohren** mit Hand- bzw. Drillbohrer (die Tischbohrmaschine bedient laut Handreichung nur die Lehrkraft).

### werken/saegen-feilen-schleifen.md

- Sachinfo „Feinsäge“ (ersetzt): Die **Feinsäge** (Rückensäge) hat ein dünnes Blatt mit feinen Zähnen und eine **Rückenverstärkung**, damit sich das Blatt nicht verbiegt. Sie arbeitet **auf Stoß**: Die Zähne zeigen vom Griff weg, gesägt wird beim Vorschieben. Sie dient für gerade Schnitte in **Leisten** und Stäben.
- Sachinfo „Laubsäge“ (ersetzt): Die **Laubsäge** hat einen U-förmigen Bügel und ein sehr dünnes, auswechselbares Blatt. Sie arbeitet **auf Zug**: Das Blatt wird so eingespannt, dass die **Zähne zum Griff** (nach unten) zeigen; gesägt wird beim Herunterziehen. Sie dient für **Kurven** und Formen in **Sperrholz** (3–6 mm).
- Sachinfo „Laubsäge“, Punkt ohne Kennzeichnung (ersetzt): **Blatt einspannen:** Zähne nach außen und zum Griff, erst oben einspannen, Bügel leicht zusammendrücken, unten einspannen. Richtig gespannt klingt das Blatt beim Anzupfen hell.
- Sachinfo „Raspeln und Feilen“ (doppelt zur Tabelle der Handreichung): **Raspel:** einzelne, grobe Zähne – trägt schnell viel Holz ab, die Oberfläche wird rau.
- Sachinfo „Schleifen“ (ersetzt): **Schleifpapier** hat eine **Körnung**: Je **größer die Zahl**, desto **feiner** (z. B. 80 grob, 120 mittel, 180–240 fein). Man beginnt grob und wird immer feiner. Für ebene Flächen wird das Papier um einen **Schleifklotz** gelegt; geschliffen wird **in Faserrichtung**, damit keine Kratzer quer zur Maserung entstehen. Kanten werden leicht gebrochen (abgerundet), damit sie nicht splittern. Staub mit Handfeger, nicht pusten.
- Sachinfo „Sicherheit“ (ersetzt): Werkstück immer einspannen, Hände aus der Säge- und Feilrichtung, nicht mit dem Finger am Sägeblatt fühlen, Sägen nur mit Blattschutz weglegen.
- Versuche „Körnung vergleichen“: Drei Holzstücke mit Körnung 80, 120 und 180 schleifen und mit geschlossenen Augen befühlen. Welche Reihenfolge ergibt die glatteste Oberfläche?
- Versuche „Säge auf Stoß oder Zug?“: Zahnform mit der Lupe betrachten und zeichnen: In welche Richtung „beißen“ die Zähne?
- Typische Fehler: - Mit viel Druck sägen – die Säge verkantet, das Laubsägeblatt reißt.
- Typische Fehler: - Laubsägeblatt falsch herum einspannen (Zähne nach oben).
- Typische Fehler: - Bei Kurven die Laubsäge drehen statt das Werkstück.
- Typische Fehler: - Quer zur Faser schleifen – sichtbare Kratzer.
- Unterrichtsideen / Weitere Ideen: - **Sägeführerschein:** gerader Schnitt mit Sägelade, Wellenlinie mit der Laubsäge.
- Unterrichtsideen / Weitere Ideen: - **Laubsägearbeiten:** Tiere als Kühlschrankmagnete, Puzzle, Schlüsselbrett.
- Unterrichtsideen / Weitere Ideen: - **Leisten-Bilderrahmen** mit Sägelade (Gehrung 45°).
- Unterrichtsideen / Weitere Ideen: - **Werkzeug-Steckbriefe** zu Säge, Raspel, Feile (DS).

### werken/oberflaechen.md

- Sachinfo „Warum Holz behandelt wird“: Unbehandeltes Holz nimmt Feuchtigkeit und Schmutz auf, wird fleckig, kann quellen, reißen oder grau werden. Eine **Oberflächenbehandlung** schützt das Holz und macht Werkstücke **langlebiger** (BNE). Sie hebt außerdem die **Maserung** hervor oder gibt dem Werkstück Farbe.
- Sachinfo „Vorbereitung“ (ersetzt): Fläche zum Schluss fein **schleifen** (Körnung 180–240), Staub gründlich entfernen, Unterlage auslegen, Raum **lüften**. In der Grundschule nur **wasserbasierte** oder natürliche, kindgeeignete Mittel verwenden.
- Sachinfo „Die Verfahren“ (Tabelle Verfahren – Was passiert? – Wirkung): **Ölen** – Öl (z. B. Leinöl, Hartöl) zieht ins Holz ein und härtet an der Luft aus – natürliche Optik, Maserung wird kräftiger („angefeuert“), wasserabweisend | **Wachsen** – Wachs (z. B. Bienenwachs) wird aufgetragen und poliert – seidiger Glanz, angenehmer Griff, leichter Schutz | **Beizen** – Beize färbt die obersten Holzfasern – Farbe, Maserung bleibt sichtbar; kein Schutz – danach versiegeln | **Lasieren** – dünne, farbige, durchscheinende Schicht – Farbe und Schutz, Maserung sichtbar | **Lackieren** – geschlossene, deckende oder klare Schicht auf dem Holz – starker Schutz, Glanz; Maserung bei Klarlack sichtbar
- Sachinfo „Arbeitstechnik“ (ersetzt): Mit Pinsel, Schwamm oder Lappen **dünn und in Faserrichtung** auftragen. Lieber zwei dünne Schichten als eine dicke; dazwischen trocknen lassen und eventuell leicht nachschleifen (Zwischenschliff). Öl nach etwa 15–20 Minuten mit einem Lappen abnehmen, was nicht eingezogen ist.
- Sachinfo „Achtung: Öllappen“ (ersetzt): Mit **trocknenden Ölen** (z. B. Leinöl) getränkte Lappen können sich durch die Reaktion mit Luftsauerstoff erhitzen und **von selbst entzünden**, wenn sie zusammengeknüllt liegen bleiben. Lappen deshalb **ausgebreitet** an der Luft auf nicht brennbarem Untergrund trocknen lassen oder mit Wasser durchtränkt in einem **verschlossenen Metallbehälter** entsorgen. Das erledigt die Lehrkraft.
- Versuche „Wassertropfen-Test“: Ein Brett in Felder teilen: unbehandelt, geölt, gewachst, lasiert, lackiert. Nach dem Trocknen auf jedes Feld einen Wassertropfen setzen: Wo perlt er ab, wo zieht er ein?
- Typische Fehler: - Auf staubiges Holz streichen – Staubkörner kleben fest.
- Typische Fehler: - Zu dick auftragen – es entstehen Nasen und Tropfen.
- Typische Fehler: - Quer zur Faser streichen.
- Typische Fehler: - Öllappen zusammengeknüllt in den Papierkorb werfen.
- Unterrichtsideen / Weitere Ideen: - **Musterbrett** mit allen Oberflächen für die Werkraumwand.
- Unterrichtsideen / Weitere Ideen: - **Eigenes Werkstück** (Schlüsselbrett, Untersetzer) passend behandeln und die Wahl begründen.
- Unterrichtsideen / Weitere Ideen: - **Möbel früher und heute:** Wie wurde Holz früher geschützt? (KB)

### deutsch/sprachvielfalt.md

- Sachinfo: In vielen Klassen werden **mehrere Sprachen** gesprochen: Deutsch, Türkisch, Arabisch, Russisch, Polnisch, Englisch, Ukrainisch und mehr. Mehrsprachigkeit ist eine **Ressource**: Kinder können vergleichen, übersetzen und besitzen oft besondere Sprachsensibilität; Sprachvergleiche machen Strukturen des Deutschen bewusst (Artikel, Wortstellung, Schrift). Wertschätzung stärkt **Selbstvertrauen und Lernmotivation**.
- Sachinfo / Dialekte und Standardsprache (ersetzt): Dialekte in den drei Ländern:
- Sachinfo / Dialekte (Liste zur Stelle): **Hessisch** (z. B. *Ebbelwoi* für Apfelwein)
- Sachinfo / Dialekte (Liste zur Stelle): **Thüringisch** (z. B. *Rostbrätel*, *nu* für ja)
- Sachinfo / Dialekte (Liste zur Stelle): **Sachsen-Anhalt:** im Süden ostmitteldeutsche Mundarten (z. B. Anhaltisch), im Norden niederdeutsche (Altmärkisch)
- Sachinfo / Gebärdensprache (ersetzt): Die **Deutsche Gebärdensprache (DGS)** ist eine eigenständige Sprache mit eigener Grammatik und eigenem Wortschatz, kein „Zeichenalphabet“. Sie wird mit Händen, Mimik und Körperhaltung gesprochen und ist in Deutschland als Sprache anerkannt; ein **Fingeralphabet** ergänzt sie. Gehörlose Menschen sind eine **Sprachgemeinschaft**. Kinder lernen einfache Gebärden und erleben Verständigung ohne Lautsprache.
- Sachinfo / Sprachregister: Je nach Situation sprechen wir anders: **Umgangssprache/Alltagssprache**, **Standardsprache**, **Bildungssprache**, **Fachsprache**, **Jugendsprache**, **formelle Sprache**, digitale Kommunikation (Emojis, Abkürzungen). Kinder lernen **angemessen** zu sprechen („Was passt zu wem?“) und **sprachliche Vielfalt** wertzuschätzen.
- Sachinfo / Sprachwandel: Sprachen verändern sich: Neue Wörter (Handy, Selfie), Fremdwörter, alte Wörter verschwinden. **Lehnwörter** (Fenster, Kaffee, Sofa) zeigen, wie Sprachen sich beeinflussen.
- Sachinfo / Sprachwandel: > Jedes Kind darf zeigen, welche Sprachen es spricht – das stärkt und macht die Klasse reicher.
- Typische Fehler / Weitere: - Dialekte werden als „falsches Deutsch“ abgewertet.
- Typische Fehler / Weitere: - Mehrsprachigkeit wird als Defizit gesehen.
- Unterrichtsideen / Weitere Ideen (ersetzt): - **Sprachenporträt:** Kinder malen ihre Sprachen in eine Körperumriss-Figur.
- Unterrichtsideen / Weitere Ideen (ersetzt): - **Willkommensplakat** in allen Klassensprachen.
- Unterrichtsideen / Weitere Ideen (ersetzt): - **Mehrsprachiges Buch:** Kinder bringen Bücher aus ihren Sprachen mit.
- Unterrichtsideen / Weitere Ideen: - **Gebärdensprach-Workshop** mit gehörlosen Gästen.
- Unterrichtsideen / Weitere Ideen: - **Wörter aus aller Welt:** Begrüßung, Zahlen, Familie in allen Klassensprachen sammeln.
- Unterrichtsideen / Weitere Ideen: - **Dialekt-Forschung:** Großeltern befragen, Dialektwörter sammeln.
- Unterrichtsideen / Weitere Ideen: - **Lehnwörter-Detektive:** Wörter aus anderen Sprachen im Deutschen suchen.
- Unterrichtsideen / Weitere Ideen: - **Sprachen-Landkarte:** Auf einer Weltkarte die Sprachen der Klasse markieren.
- Spiele und Methoden: - **Hallo in allen Sprachen:** Begrüßungsrunde.
- Spiele und Methoden: - **Wörter-Memory:** Gleiche Wörter in verschiedenen Sprachen.
- Spiele und Methoden: - **Gebärden-Pantomime:** Wörter in Gebärden zeigen.
- Spiele und Methoden: - **Dialekt-Quiz:** Dialektwörter raten.
- Spiele und Methoden: - **Sprachenrätsel:** „Welche Sprache ist das?“ (Audio).

### deutsch/erzaehlen.md

- Sachinfo: Mündliches Erzählen ist die Grundlage und Brücke zum späteren Schreiben. Kinder erzählen von **Erlebnissen**, **Fantasiegeschichten**, **Bildern** oder **Märchen**. Sie lernen, **in einer sinnvollen Reihenfolge** zu erzählen, wichtige Informationen zu geben (Wer? Wo? Wann? Was?), Gefühle zu beschreiben, Spannung aufzubauen und ihre Zuhörer zu **fesseln**.
- Sachinfo / Erzählanlässe: Erlebnisse aus Ferien, Wochenende oder Ausflug (Montagskreis), Bilder, Bildergeschichten und Bilderbücher ohne Text, Gegenstände im Beutel, Erzählsteine, Erzählwürfel (Figur, Ort, Problem), Fantasiereisen, Reizwörter. Wichtig ist eine **angstfreie Atmosphäre**, in der alle sprechen dürfen und niemand unterbrochen wird.
- Sachinfo / Erzählmittel: Gute Erzählungen haben einen **Anfang** (Wer? Wo? Wann?), eine spannende **Mitte** (Was passiert?) und einen **Schluss** (Wie endet es?) und nutzen Wörter wie *zuerst, dann, plötzlich, zum Schluss*. Lebendig wird es durch wörtliche Rede („‚Hilfe!‘, rief Mia“), treffende Verben und Adjektive, Gestik und Mimik und die Stimme (laut – leise, schnell – langsam). Beim mündlichen Erzählen wirken auch **Pausen** und **Betonung**.
- Sachinfo / Fördermöglichkeiten: Kinder mit wenig Wortschatz profitieren von Bildern, Gegenständen und Sprechanlässen mit Struktur (Erzählkarten, Satzanfänge). Mehrsprachige Kinder dürfen zunächst in ihrer Erstsprache erzählen und anschließend gemeinsam ins Deutsche übersetzen.
- Sachinfo / Fördermöglichkeiten: > Viele Kinder kommen mit sehr unterschiedlichen Erzählerfahrungen in die Schule. Erzählen braucht feste Zeiten und eine wertschätzende Atmosphäre.
- Typische Fehler / Weitere: - „Und dann … und dann …“ als einzige Verknüpfung.
- Unterrichtsideen / Weitere Ideen: - **Montagskreis mit Erzählstein:** Wochenenderlebnisse reihum.
- Unterrichtsideen / Weitere Ideen: - **Erzählwürfel selbst basteln:** Würfel mit Bildern (Tiere, Orte, Gegenstände); Geschichte aus gewürfelten Bildern.
- Unterrichtsideen / Weitere Ideen: - **Fantasiereise:** Mit geschlossenen Augen eine Reise unternehmen und danach erzählen.
- Unterrichtsideen / Weitere Ideen: - **Geschichtenkoffer:** Gegenstände in einem Koffer (Schlüssel, Muschel, Brief) als Erzählanlass.
- Unterrichtsideen / Weitere Ideen: - **Tonaufnahme:** Kinder nehmen ihre Geschichten auf und hören sie an.
- Unterrichtsideen / Weitere Ideen: - **Märchenerzähler einladen:** Erzählerinnen und Erzähler aus der Region oder Eltern, die in ihrer Erstsprache erzählen.
- Spiele und Methoden: - **Geschichtenkette:** Jeder sagt nur einen Satz und reicht den Gegenstand weiter.
- Spiele und Methoden: - **Wahrheit oder Lüge?** Ein Kind erzählt eine kurze Geschichte, die anderen raten, ob sie wahr ist.
- Spiele und Methoden: - **Bildkarten-Erzählen:** Drei Bildkarten ziehen, Geschichte erfinden.
- Spiele und Methoden: - **Pantomime-Geschichte:** Eine Geschichte ohne Worte vorspielen.
- Spiele und Methoden: - **Erzählbühne:** Im Kreis eine Geschichte mit Geräuschen und Bewegungen begleiten.
- Differenzierung: - **Hilfen:** Bilderfolge, Satzanfänge („Zuerst … Dann … Zum Schluss …“), Wortkarten zu Gefühlen und Orten.
- Differenzierung: - **Fördern:** Kurze Erzählungen zu einem Bild, Nacherzählen mit Bildern, Erzählen in kleiner Runde.
- Differenzierung: - **Fordern:** Eigenständige Spannungsbögen, wörtliche Rede, verschiedene Perspektiven, Geschichten weitererzählen.
- Differenzierung (Satz gestrichen): Auch ruhige Kinder können sich über Tonaufnahmen oder kleine Gruppen sicher fühlen.

### deutsch/gespraechsregeln.md

- Sachinfo / Typische Regeln (ersetzt): Gesprächsregeln wirken am besten, wenn die Klasse sie **gemeinsam** erarbeitet (Was braucht ein gutes Gespräch?) und mit Symbolen sichtbar aufhängt. Besser als Verbote sind **positiv formulierte Regeln**: - Ich höre zu, wenn jemand spricht, und schaue ihn an. - Ich lasse andere ausreden. - Ich melde mich. - Ich bleibe beim Thema. - Ich gehe auf das ein, was mein Vorredner gesagt hat. - Ich spreche freundlich und sage, wenn ich etwas nicht verstehe. - Niemand wird ausgelacht oder abgewertet.
- Sachinfo / Gesprächsformen (Satzteil gestrichen): in Klasse 3/4 übernehmen Kinder Rollen wie Moderator, Zeitwächter oder Protokollant.
- Sachinfo: Gesprächskompetenz ist eine Grundlage für Lernen und Zusammenleben: Sprechen und Zuhören sind nicht nur Mittel, sondern **eigener Lernbereich**. Kinder lernen, einander zuzuhören, sich zu beteiligen, auf Beiträge anderer **einzugehen**, ihre **Meinung zu begründen** und Konflikte **lösungsorientiert** und sprachlich zu lösen.
- Sachinfo / Ich-Botschaften und Feedback: Statt Vorwürfen („Du nervst!“, „Du nimmst immer meine Sachen!“) sagen Kinder, was sie **fühlen und brauchen**: „Ich ärgere mich, wenn du mein Lineal nimmst, ohne zu fragen.“ – „Ich bin verärgert, weil ich nicht ausreden durfte. Ich möchte, dass du mich ausreden lässt.“ Feedback folgt der Reihenfolge: **Positives – Verbesserungsvorschlag**.
- Sachinfo / Ich-Botschaften und Feedback: > Feedback-Regel: erst etwas Gelungenes nennen, dann einen Tipp geben.
- Typische Fehler / Weitere: - Beiträge werden aneinandergereiht, ohne aufeinander einzugehen.
- Typische Fehler / Weitere: - Regeln werden genannt, aber nicht eingehalten – sie brauchen ständige Übung und Rückmeldung.
- Typische Fehler / Weitere: - In Konflikten werden Du-Botschaften und Vorwürfe verwendet.
- Unterrichtsideen / Weitere Ideen: - **Regeln-Plakat gemeinsam entwickeln:** Mit Symbolen (Ohr, Hand, Mund, Augen) und eigenen Zeichnungen gestalten.
- Unterrichtsideen / Weitere Ideen: - **Klassenrat einführen:** Wöchentlich mit Wandzeitung (Ich lobe / Ich kritisiere / Ich wünsche); Rollen (Leitung, Protokoll, Zeitwächter) wechseln.
- Unterrichtsideen / Weitere Ideen: - **Fishbowl-Diskussion:** Innenkreis diskutiert, Außenkreis beobachtet – zu Themen wie Handy in der Schule, Schulhofregeln oder Klassenfahrt.
- Unterrichtsideen / Weitere Ideen: - **Streitschlichter:** Kinder ausbilden, die Konflikte in der Pause begleiten.
- Unterrichtsideen / Weitere Ideen: - **Gefühlskarten:** Gefühle benennen und passende Ich-Botschaften formulieren.
- Unterrichtsideen / Weitere Ideen: - **Rollenspiele:** Schwierige Gesprächssituationen (Entschuldigung, Nein-Sagen, Bitte) spielen.
- Unterrichtsideen / Weitere Ideen: - **Meinungslinie:** Kinder stellen sich zu einer Aussage (stimme zu – stimme nicht zu) auf einer Linie auf und begründen.
- Spiele und Methoden: - **Stille Post:** Wie verändert sich eine Nachricht beim Weitergeben? Was bedeutet das für gutes Zuhören?
- Spiele und Methoden: - **Wer hat’s gesagt?** Kinder fassen den vorherigen Beitrag zusammen, bevor sie ihren sagen.
- Spiele und Methoden: - **Ja-Nein-Spiel:** Ein Gespräch führen, ohne „ja“ oder „nein“ zu sagen.
- Spiele und Methoden: - **Standpunkte wechseln:** Ein Kind vertritt in der Diskussion die Gegenmeinung.
- Spiele und Methoden: - **Ampelkarten:** Rot = ich möchte unterbrechen, Gelb = ich habe eine Frage, Grün = ich stimme zu.
- Spiele und Methoden: - **Sprechblasen-Würfel:** Ein Würfel mit Satzanfängen („Ich finde, …“, „Mir ist aufgefallen, …“).
- Differenzierung: - **Hilfen:** Satzanfänge als Karten („Ich möchte …“, „Ich bin nicht einverstanden, weil …“), Bildkarten zu Regeln, kleine Gruppen statt großer Runde.
- Differenzierung: - **Fördern:** Zuhören üben mit Partner (Wiederholen, was das Gegenüber gesagt hat), sprechen vor wenigen Kindern.
- Differenzierung: - **Fordern:** Moderationsrolle, Diskussionsleitung, Protokoll führen, begründete Stellungnahmen.
- Differenzierung: - **Mehrsprachigkeit:** Mehrsprachige Begrüßungen und Regelplakate wertschätzen; Gesprächsanlässe bieten, in denen Kinder sicher beitragen können.

### deutsch/vortragen.md

- Sachinfo / Aufbau (mit Liste): Ein Vortrag hat drei Teile: 1. **Einleitung:** Wer bin ich, was ist mein Thema? Neugier wecken 2. **Hauptteil:** 3–5 wichtige Informationen in sinnvoller Reihenfolge 3. **Schluss:** Zusammenfassung, eigene Meinung, Frage ans Publikum
- Sachinfo / Vortrag und Präsentation: Ab Klasse 3 halten Kinder **kleine Vorträge**: Buchvorstellungen, Sachreferate, Gedichtvorträge. Sie lernen, **Wissen und Ideen** vor anderen vorzustellen. Das umfasst die **Vorbereitung** (Thema wählen, Informationen sammeln, Stichwörter notieren), die **Gestaltung** mit **Medien** (Plakat, Bilder, Modelle, digitale Folien) und den **Auftritt** (frei, laut und deutlich sprechen, mit Blickkontakt). Der Vortrag fördert Sprechen, Strukturieren und Selbstvertrauen.
- Sachinfo / Stichwortzettel und Plakat (Satz gestrichen): Kein ganzer Text und keine vollständigen Sätze – sonst wird abgelesen.
- Sachinfo / Rückmeldung (Satz gestrichen): Nach dem Vortrag: Was war gut? Was kann man verbessern? Kriterienkarte („Ich spreche laut“, „Ich schaue die Zuhörer an“) hilft bei **fairer Bewertung**. Videofeedback kann zusätzlich helfen.
- Sachinfo / Kinder, denen das Sprechen vor der Klasse schwerfällt: > Kriterien vorher bekannt geben: Dann können Mitschüler gezieltes Feedback geben.
- Typische Fehler: - Ablesen eines ganzen Textes.
- Typische Fehler: - Zu schnell und zu leise sprechen.
- Unterrichtsideen / Weitere Ideen: - **Expertenstunde:** Kinder stellen ihr Lieblingsthema (Tiere, Hobby, Land) vor.
- Unterrichtsideen / Weitere Ideen: - **Buchkoffer:** Wöchentlich stellt ein Kind ein Buch vor – mit Gegenständen aus der Handlung.
- Unterrichtsideen / Weitere Ideen: - **Videofeedback:** Vorträge filmen, selbst anschauen und gemeinsam auswerten.
- Unterrichtsideen / Weitere Ideen: - **Plakat gestalten:** Informationen übersichtlich und ansprechend darstellen.
- Unterrichtsideen / Weitere Ideen: - **Vortrag mit Modell:** Etwas vorführen (Experiment, Basteln, Rezept).
- Unterrichtsideen / Weitere Ideen: - **Zeitschaltuhr:** Vorträge zwischen 2 und 5 Minuten üben.
- Unterrichtsideen / Weitere Ideen: - **Kinderuni-Stunde:** Fragen von Kindern werden von Experten beantwortet (Eltern, Gäste).
- Unterrichtsideen / Weitere Ideen: - **Interviews:** Kinder befragen Menschen und stellen ihre Ergebnisse vor.
- Spiele und Methoden: - **Mini-Vortrag in 60 Sekunden:** Ein Thema aus der Wundertüte.
- Spiele und Methoden: - **Zeig-und-Erzähl:** Ein Gegenstand wird erklärt.
- Spiele und Methoden: - **Frage-Antwort-Spiel:** Das Publikum stellt Fragen, der Vortragende antwortet.
- Spiele und Methoden: - **Wer hat zugehört?** Das Publikum erhält Fragen zu Informationen aus dem Vortrag.
- Spiele und Methoden: - **Standbilder statt Worte:** Thema nur mit Bildern darstellen.
- Differenzierung: - **Hilfen:** Satzanfänge, Vortragsvorlagen, Plakatrahmen, Üben mit kleinen Gruppen.
- Differenzierung: - **Fördern:** Kurzer Vortrag mit Bildern, Partner unterstützt.
- Differenzierung: - **Fordern:** Längere Vorträge, Medieneinsatz (Tablet, digitale Präsentation), Quellenangaben, Fragen vorbereiten.
- Differenzierung: - **Hinweis:** Lampenfieber ernst nehmen und mit Üben und kleinen Schritten begegnen. Statt Vorlesen vor der ganzen Klasse kann in Klein- oder Zweiergruppen geübt oder ein Text in einer entspannten Situation aufgenommen und dann im Unterricht abgespielt werden. [[sks 82]]

### deutsch/szenisches-spiel.md

- Sachinfo / Formen: Szenisches Spiel hat viele Formen – von der Pantomime bis zum geprobten Theaterstück.
- Sachinfo: Szenisches Spiel verbindet **Sprache, Körper und Fantasie**. Kinder versetzen sich in **Figuren** hinein, erproben Rollen und Sprache mit Stimme, Mimik und Gestik und spüren Gefühle nach. Das fördert Textverstehen, Sprechausdruck und soziale Kompetenzen. Es ist eine Form des handelnden Lernens, die alle Kinder einbezieht – auch jene, die sonst wenig sprechen.
- Sachinfo / Bezug zu Texten: Märchen, Gedichte, Bilderbücher und Fabeln lassen sich **szenisch erschließen**: Welche Gefühle hat die Figur? Wie spricht und bewegt sie sich? Was denkt sie in diesem Moment (Hilfs-Ich hinter der Figur)? So wird Textverständnis **erlebt** statt abgefragt.
- Sachinfo / Sicherer Rahmen: Wichtig: Regeln (niemand wird ausgelacht), Freiwilligkeit bei Auftritten, Aufwärmspiele, Rollenwechsel. Auch **Beobachtung** und **Feedback** (Was hat mir gefallen?) sind Teil des Lernens.
- Sachinfo / Sicherer Rahmen: > Begriffe: **Kulisse** (Hintergrund), **Requisit** (Gegenstand im Spiel), **Regieanweisung** (steht in Klammern im Text).
- Typische Fehler: - Mit dem Rücken zum Publikum spielen.
- Typische Fehler: - Zu leise sprechen.
- Typische Fehler: - Figuren werden überzogen, die Geschichte geht verloren.
- Unterrichtsideen / Weitere Ideen: - **Aufwärmspiele:** Spiegelspiel, Gefühle-Würfel, Zauberstab, Raumlauf, Bewegungsgeschichten.
- Unterrichtsideen / Weitere Ideen: - **Märchen-Theater zum Schulfest:** Gemeinsam ein Märchen einstudieren, Kostüme und Kulissen bauen.
- Unterrichtsideen / Weitere Ideen: - **Hörspiel-Variante:** Statt Bühne ein Hörspiel mit Geräuschen.
- Unterrichtsideen / Weitere Ideen: - **Standbilder bauen:** Szenen aus Geschichten als Bilder darstellen und mit Gedanken versehen.
- Unterrichtsideen / Weitere Ideen: - **Handpuppen und Schattentheater:** Figuren bauen, kleine Szenen spielen.
- Unterrichtsideen / Weitere Ideen: - **Rollenkarten:** Alltagssituationen (Einkauf, Streit, Arztbesuch) spielen.
- Unterrichtsideen / Weitere Ideen: - **Theaterbesuch:** Kindertheater erleben und anschließend darüber sprechen.
- Spiele und Methoden: - **Spiegelspiel:** Ein Kind führt, das andere folgt wie ein Spiegel.
- Spiele und Methoden: - **Raumlauf:** Gehen in verschiedenen Stimmungen (müde, fröhlich, ängstlich).
- Spiele und Methoden: - **Pantomime-Raten:** Tätigkeiten vorspielen.
- Spiele und Methoden: - **Zip-Zap:** Konzentrations- und Reaktionsspiel.
- Spiele und Methoden: - **Emotionsstatuen:** Gefühle als Standbild darstellen.
- Spiele und Methoden: - **Gruppenbild:** In 10 Sekunden ein Bild aus Körpern bauen (Schiff, Haus, Baum).
- Differenzierung: - **Hilfen:** Rollenkarten mit Text, Souffleur, Bildvorlagen, Rollen mit wenig Text.
- Differenzierung: - **Fördern:** Pantomime und Chorsprechen vor Einzelauftritten.
- Differenzierung: - **Fordern:** Eigene Szenen schreiben, Regie führen, Sprechweisen variieren, Stimmung durch Licht und Musik gestalten.
- Differenzierung: - **Hinweis:** Zurückhaltende Kinder nicht drängen; Aufgaben im Hintergrund (Kulissen, Technik) sind ebenso wichtig.

### deutsch/vorlesen.md

- Sachinfo / Vorlesen mit Ausdruck: Gutes Vorlesen beachtet **Satzzeichen** (Stimme hebt sich bei Fragen), variiert die **Stimme** (laut – leise, schnell – langsam, Figurenstimmen), zeigt Gefühle, setzt **Pausen** und sucht **Blickkontakt**. Vorbereitung: **Probelesen**, Text markieren (Betonungen, Pausenstriche).
- Sachinfo / Vorleser sein: Auch Kinder sollen anderen vorlesen: kleineren Kindern, Eltern, Senioren. Das schafft **Anlass und Stolz**.
- Typische Fehler / Weitere: - Raten von Wortendungen.
- Unterrichtsideen / Weitere Ideen: - **Vorlesestunde** mit Lesesessel.
- Unterrichtsideen / Weitere Ideen: - **Leseflüssigkeitskurven sichtbar machen:** Wörter pro Minute mit Diagramm.
- Unterrichtsideen / Weitere Ideen: - **Vorlese-Wettbewerb:** Mit Kriterienkarte (laut, deutlich, betont).
- Unterrichtsideen / Weitere Ideen: - **Hörbuch aufnehmen:** Kinder lesen Geschichten vor und nehmen sie auf.
- Unterrichtsideen / Weitere Ideen: - **Lesepatenschaften:** Ältere Kinder lesen jüngeren vor.
- Unterrichtsideen / Weitere Ideen: - **Lesen im Kreis:** Reihum ein Satz.
- Unterrichtsideen / Weitere Ideen: - **Bilderbuchkino:** Bilderbuch mit Beamer, ein Kind liest vor.
- Spiele und Methoden: - **Betonungsspiel:** Satz in verschiedenen Gefühlen lesen (froh, traurig, wütend).
- Spiele und Methoden: - **Leseraten:** Ein Kind liest, die anderen raten die Figur.
- Spiele und Methoden: - **Laut-leise-Lesen:** Ein Text wird in verschiedenen Lautstärken gelesen.
- Spiele und Methoden: - **Lesestafette:** Teams lesen Abschnitte nacheinander.

### deutsch/zuhoeren.md

- Sachinfo: Zuhören ist mehr als Hören – es ist eine **aktive** Tätigkeit: aufmerksam sein, Gehörtes aufnehmen, ordnen, Wichtiges merken, Verständnisfragen stellen, Gehörtes wiedergeben. Viele Kinder haben wenig Übung im konzentrierten Zuhören, gleichzeitig ist Unterricht stark auf Hören angewiesen. Zuhören lässt sich **systematisch üben** und ist Voraussetzung für Lesen, Schreiben und soziales Lernen.
- Sachinfo / Hörstrategien (Satz gestrichen): **Hörauftragskarten** machen den Auftrag konkret („Wer kommt in der Geschichte vor?“).
- Sachinfo / Hörmedien: Vorlesegeschichten, Hörspiele, Hörbücher, Kinderpodcasts und Radiosendungen bieten Anlässe für **konzentriertes Zuhören** und gezieltes Üben des Hörverstehens. Kinder untersuchen, wie **Geräusche, Musik und Stimmen** Stimmung erzeugen, und können eigene Hörspiele aufnehmen.
- Sachinfo / Zuhören und Hörverstehen im Alltag: Hörverständnis ist Teil der **Lesekompetenz**: Wer Geschichten gut verstehen kann, wenn sie vorgelesen werden, versteht auch geschriebene Texte besser. Regelmäßiges Vorlesen ist deshalb zentral.
- Sachinfo / Zuhören und Hörverstehen im Alltag: > Ein Hörauftrag vor dem Hören („Achte darauf, wer …“) verbessert das Verstehen deutlich.
- Typische Fehler / Weitere: - Kinder hören „irgendwie“ zu, ohne Ziel.
- Typische Fehler / Weitere: - Nach längeren Texten bleiben nur Anfang und Ende hängen.
- Unterrichtsideen / Weitere Ideen: - **Geräusche-Memory und -Raten:** Geräusche aufnehmen und zuordnen.
- Unterrichtsideen / Weitere Ideen: - **Hörspiel-Werkstatt:** Eine Geschichte vertonen mit Geräuschen, Musik und Sprechrollen, mit dem Tablet aufnehmen und vorspielen.
- Unterrichtsideen / Weitere Ideen: - **Hörauftragskarten:** Zu Vorlesegeschichten Aufträge verteilen (Figuren, Orte, Gefühle).
- Unterrichtsideen / Weitere Ideen: - **Vorlesestunde:** Regelmäßiges Vorlesen mit anschließendem Gespräch.
- Unterrichtsideen / Weitere Ideen: - **Stilleübungen:** Lauschen im Schulgarten, Klangspaziergang durch die Schule.
- Unterrichtsideen / Weitere Ideen: - **Hörbuch-Ecke:** Kopfhörer, Hörbücher und Hörspiele in der Leseecke.
- Unterrichtsideen / Weitere Ideen: - **Diktatspiele:** Kinder zeichnen nach Anweisungen (Hörverständnis prüfen).
- Unterrichtsideen / Weitere Ideen: - **Radiosendung gestalten:** Nachrichten, Interviews, Wetterbericht aufnehmen.
- Spiele und Methoden: - **Stille Post:** Hörgenauigkeit üben.
- Spiele und Methoden: - **Blinde Kuh der Stimmen:** Eine Stimme erkennen.
- Spiele und Methoden: - **Geräusche raten:** Mit geschlossenen Augen Geräusche erkennen.
- Spiele und Methoden: - **Simon sagt:** Anweisungen genau befolgen.
- Spiele und Methoden: - **Wo ist der Wecker?** Ein tickender Wecker wird versteckt, Kinder suchen ihn mit den Ohren.
- Differenzierung: - **Hilfen:** Bildkarten zu Hörtexten, kürzere Texte, Wiederholung, Pausen.
- Differenzierung (Satz gestrichen): Zuhören üben in kurzen Einheiten mit konkreten Aufträgen.
- Differenzierung: - **Fordern:** Längere Hörtexte, Notizen anfertigen, Hörspiele analysieren, Interviews führen.

### deutsch/lesestrategien.md

- Sachinfo / Lesetechniken (Klasse 3/4): **Überfliegendes** Lesen (Worum geht es? Schnell nach Stichwörtern suchen), **selektives** Lesen (gezielt Information suchen), **genaues** Lesen, **Zeilen- und Abschnittslesen**, **Markieren** mit Farben, **Randnotizen**. In Klasse 3/4 kommen **Schlüsselwörter und Stichwortzettel** dazu.
- Sachinfo / Lautes Denken (Satz gestrichen): Beispiel: „Das Wort kenne ich nicht, ich lese weiter und schaue, ob ich es verstehe.“ So lernen Kinder, **Verstehen zu überwachen**.
- Typische Fehler: - Alles markieren.
- Typische Fehler: - Lesen ohne Ziel.
- Typische Fehler: - Nur explizite Informationen werden gefunden, Schlussfolgerungen fehlen.
- Unterrichtsideen / Weitere Ideen: - **Lesedetektive mit Strategiekarten:** Karten mit Aufgaben pro Phase.
- Unterrichtsideen / Weitere Ideen: - **Textlupe:** Schlüsselwörter, Überschriften, Abschnitte markieren.
- Unterrichtsideen / Weitere Ideen: - **Fragen an den Text:** Wer? Was? Wo? Wann? Warum?
- Unterrichtsideen / Weitere Ideen: - **Lesetagebuch:** Fragen, Notizen und Gedanken festhalten.
- Unterrichtsideen / Weitere Ideen: - **Textvergleich:** Zwei Texte zum gleichen Thema vergleichen.
- Unterrichtsideen / Weitere Ideen: - **Quiz selbst erstellen:** Kinder schreiben Fragen zu einem Text für Mitschüler.
### werken/holz-baum-brett.md

- Sachinfo „Holz arbeitet“ (ersetzt): Holz nimmt Feuchtigkeit aus der Luft auf und **quillt**, beim Trocknen **schwindet** es. Dadurch können sich Bretter verziehen oder reißen.
- Sachinfo „Holzwerkstoffe“ (ersetzt; Tabelle Werkstoff – Aufbau – Eigenschaften): Die Übersicht ist eine eigene Zusammenstellung. | **Vollholz** – gewachsenes Holz aus einem Stück – Maserung, Äste, arbeitet stark | **Sperrholz** – dünne **Furnierlagen**, deren Faserrichtung jeweils **um 90° versetzt** ist, verleimt; meist ungerade Anzahl (3, 5, 7 Lagen) – arbeitet kaum, verzieht sich wenig, stabil auch bei geringer Dicke – ideal für Laubsägearbeiten | **Spanplatte** – Holzspäne mit Leim gepresst – günstig, Kanten bröseln | **Faserplatte** (MDF, Hartfaser) – feine Holzfasern gepresst – glatte Oberfläche, gut fräsbar
- Sachinfo „Handelsformen“ (ersetzt): **Brett** (flach, breit), **Bohle** (dicker), **Latte** und **Leiste** (schmal), **Kantholz** und **Vierkantstab** (quadratischer Querschnitt), **Rundstab** (rund), **Platten** (Sperrholz, Spanplatte).
- Versuche „Nagelprobe“: Gleich große Klötze aus Kiefer, Fichte, Linde, Buche und Eiche: Mit je drei gleichen Hammerschlägen einen Nagel einschlagen, Eindringtiefe messen und in einer Tabelle festhalten.
- Versuche „Holz quillt“: Ein Stück Weichholz genau messen, über Nacht in Wasser legen, erneut messen. Dann trocknen lassen. Auch ein Sperrholzstück gleicher Größe testen.
- Versuche „Jahresringe zählen“: Baumscheiben betrachten: Wie alt war der Baum? Wo ist die Rinde, wo das Kernholz? Breite und schmale Ringe vergleichen: Welche Jahre waren gut, welche mager (siehe „Was die Jahresringe erzählen“)?
- Sachinfo / Im Sägewerk: - Im Sägewerk werden die Stämme **entrindet** und zu **Brettern, Bohlen, Kanthölzern und Leisten** gesägt.
- Typische Fehler: - „Holz ist Holz“ – dabei unterscheiden sich Härte, Farbe und Geruch deutlich.
- Typische Fehler: - Sperrholz für ein gewachsenes Brett halten.
- Typische Fehler: - Frisches, feuchtes Holz verbauen – es verzieht sich.
- Unterrichtsideen / Weitere Ideen: - **Waldexkursion mit Försterin** oder Besuch im Sägewerk (BO).
- Unterrichtsideen / Weitere Ideen: - **Holzmuster-Kiste:** Holzarten nach Farbe, Gewicht, Geruch, Härte vergleichen.
- Unterrichtsideen / Weitere Ideen: - **Holz-Steckbriefe** für heimische Bäume (Verbindung Sachunterricht Wald).
- Unterrichtsideen / Weitere Ideen: - **Ausstellung:** Gegenstände aus Holz früher und heute (KB).

### werken/papier-sorten.md

- Sachinfo „Gebrauch und Nutzen“: Papier begegnet Kindern überall: Hefte, Bücher, Zeitungen, Verpackungen, Taschentücher, Tapeten, Fahrkarten, Geldscheine. Es lässt sich bedrucken, beschreiben, falten, kleben und wiederverwerten. Papier wurde vor rund 2000 Jahren in **China** erfunden und kam über die arabische Welt nach Europa; die erste deutsche Papiermühle entstand 1390 in Nürnberg.
- Sachinfo „Vom Baum zum Papier“, Schritt 1 (ersetzt): **Holz** (meist Fichte, Kiefer, Buche, Eukalyptus) wird entrindet und zerkleinert.
- Sachinfo „Papier, Karton und Pappe“ (ersetzt): Unterschieden wird nach dem **Flächengewicht** (Grammatur, g/m²) und der Steifigkeit.
- Sachinfo „Eigenschaften erforschen“ (Tabelle Eigenschaft – Probe): Die Proben sind eine eigene Zusammenstellung. | Oberflächenbeschaffenheit – befühlen: glatt, rau, geprägt, glänzend | Reißfestigkeit – Streifen gleicher Breite zerreißen | Saugfähigkeit – Streifen in gefärbtes Wasser hängen, Steighöhe messen | Härte / Steifigkeit – biegen, mit dem Fingernagel eindrücken | Lichtdurchlässigkeit – gegen das Licht oder auf eine Schrift halten
- Sachinfo „Laufrichtung“ (ersetzt): In der Papiermaschine richten sich die Fasern überwiegend in **Laufrichtung** der Bahn aus. Papier lässt sich deshalb **in Laufrichtung** leichter gerade reißen, biegen und falzen.
- Versuche „Saugfähigkeit“: Streifen verschiedener Papiere (Küchenpapier, Zeitung, Kopierpapier, Fotokarton) gleich breit schneiden, unten in gefärbtes Wasser hängen. Nach 5 Minuten die Steighöhe messen und in eine Tabelle eintragen.
- Versuche „Reißfestigkeit“: Gleich breite Streifen an einen Haken hängen und Wäscheklammern oder Gewichte anhängen, bis sie reißen.
- Versuche „Laufrichtung“: Ein Blatt Zeitungspapier längs und quer reißen: Welcher Riss wird gerader? Einen Papierstreifen anfeuchten und beobachten, in welche Richtung er sich rollt.
- Typische Fehler: - „Pappe ist einfach dickes Papier, Karton ist eine Kiste.“ – Karton ist hier der Werkstoff, nicht die Schachtel.
- Typische Fehler: - Laufrichtung beim Zuschneiden nicht beachten – das Werkstück wellt sich beim Kleben.
- Typische Fehler: - Glauben, Papier werde nur aus gefällten Bäumen gemacht (Altpapier ist wichtigster Rohstoff).
- Unterrichtsideen / Weitere Ideen: - **Papier-Sammlung:** Kinder bringen Papiersorten mit; gemeinsames Fühl- und Sortierplakat.
- Unterrichtsideen / Weitere Ideen: - **Papier-Detektive:** Eigenschaften testen und in einer Tabelle festhalten (Methodenkompetenz).
- Unterrichtsideen / Weitere Ideen: - **Papierverbrauch der Klasse** eine Woche lang wiegen und Sparideen sammeln (BNE).
- Unterrichtsideen / Weitere Ideen: - **Geschichte des Papiers:** von Papyrus und Pergament über China bis zur Papiermühle (KB).
- Unterrichtsideen / Weitere Ideen: - **Exkursion** in eine Papierfabrik oder ein Papiermuseum.

### werken/schneiden-kleben.md

- Sachinfo „Die Schere“ (ersetzt): Eine gute Kinderschere hat **abgerundete Spitzen**, scharfe Klingen und passt zur Hand; für Linkshänder gibt es **Linkshänderscheren** (die Klingen liegen andersherum, sodass man die Linie sieht). Halten: Daumen oben im kleinen Griff, Mittel- und Ringfinger im großen, der Zeigefinger stützt. Die Schere zeigt **vom Körper weg**, das Papier wird mit der anderen Hand geführt.
- Sachinfo „Handhebelschere und Papierschneidemaschine“ (ersetzt): Für lange, gerade Schnitte in Karton und Pappe gibt es die **Handhebelschere** (Lehrplan 2026, Kl. 3/4, fakultativ) bzw. die **Papierschneidemaschine** (Lehrplan 2010). Nur nach Einweisung, einzeln, mit Fingern hinter dem Anschlag und Schutzleiste; nach dem Schnitt Hebel immer ganz nach unten und sichern.
- Sachinfo „Lochen“ (ersetzt): Mit der **Lochzange** (Revolverlochzange mit verschiedenen Durchmessern) stanzt man Löcher in Karton, z. B. für Fäden oder Musterklammern. Das **Locheisen** wird mit dem Hammer auf einer Holz- oder Kunststoffunterlage durchgeschlagen.
- Sachinfo „Klebstoffe“ (ersetzt): Regeln: **Unterlage** nehmen, Klebstoff **sparsam** und von der Mitte zum Rand verstreichen, Klebeflächen **andrücken**, Reste sofort wegwischen, Tube oder Stift schließen. Lösemittelhaltige Kleber gehören nicht in die Grundschule.
- Versuche „Welcher Kleber hält?“: Papierstreifen mit Klebestift, Bastelkleber und Weißleim auf Karton kleben, trocknen lassen und abziehen. Was hält am besten? Was wellt sich?
- Sachinfo / Schneidtechniken: - **Gerader Riss:** mit langen Schnitten, die Schere nicht ganz schließen, damit keine Treppen entstehen.
- Typische Fehler: - Mit der Schere „knabbern“ statt in langen Schnitten zu schneiden.
- Typische Fehler: - Bei Kurven die Schere drehen statt das Papier.
- Typische Fehler: - Zu viel Klebstoff – das Papier wellt sich und klebt an den Fingern.
- Typische Fehler: - Klebestift ohne Kappe austrocknen lassen.
- Unterrichtsideen / Weitere Ideen: - **Schneideführerschein:** gerade Linie, Welle, Zickzack, Spirale, Kreis.
- Unterrichtsideen / Weitere Ideen: - **Collage** aus ausgeschnittenen Zeitschriftenformen (Formen und Farben, KB).
- Unterrichtsideen / Weitere Ideen: - **Scherenschnitt** (gefaltetes Papier, symmetrische Muster – Verbindung Mathe).
- Unterrichtsideen / Weitere Ideen: - **Tisch- oder Fensterschmuck** zu Jahreszeiten.

### werken/buchbinden.md

- Sachinfo „Pappe beziehen“ (ersetzt): Beim **Beziehen** wird eine Pappe mit Papier (z. B. Kleisterpapier) überzogen. Grundregeln:
- Sachinfo „Gelenkverbindung mit Buchbinderleinen“ (ersetzt): Für eine **Mappe** oder einen Bucheinband werden zwei Pappen mit einem Streifen **Buchbinderleinen** verbunden.
- Sachinfo „Leinenecken“ (ersetzt): **Leinenecken** schützen die Ecken eines Einbands.
- Sachinfo „Werkzeuge“ (ersetzt): Stahlmaßstab, Bleistift, Schere oder Handhebelschere, Falzbein, Pinsel, Kleister/Weißleim, Makulatur (Altpapier als Unterlage), Gewichte zum Pressen.
- Versuche „Laufrichtung beim Beziehen“: Zwei Pappstreifen beziehen: einmal mit gleicher, einmal mit gekreuzter Laufrichtung. Nach dem Trocknen vergleichen.
- Typische Fehler: - Pappe statt Papier einkleistern – das Papier wirft Falten.
- Typische Fehler: - Ecken nicht abschrägen – es entstehen dicke Klumpen.
- Typische Fehler: - Gelenk zu schmal – die Mappe lässt sich nicht schließen.
- Typische Fehler: - Laufrichtungen kreuzen – der Einband wölbt sich.
- Unterrichtsideen / Weitere Ideen: - **Zeichenmappe** oder **Notizbuch** mit eigenem Kleisterpapier (Projekt über mehrere Wochen).
- Unterrichtsideen / Weitere Ideen: - **Einfache Heftung** (Fadenheftung mit drei Löchern) für ein kleines Buch.
- Unterrichtsideen / Weitere Ideen: - **Besuch in einer Buchbinderei** oder Video eines Handwerksbetriebs (BO).
- Unterrichtsideen / Weitere Ideen: - **Lieblingsbuch-Schutzhülle** aus Packpapier.

### werken/energie-kraftwerk.md

- Sachinfo „Energieträger“ (ersetzt): Strom wird aus **Energieträgern** gewonnen:
- Sachinfo „Wie ein Kraftwerk Strom erzeugt“: In den meisten Kraftwerken dreht sich ein **Generator** – ähnlich wie ein Fahrraddynamo:
- Sachinfo „Der Weg des Stroms“ (ersetzt): 1. **Kraftwerk** – 2. **Umspannwerk:** Die Spannung wird stark erhöht (Hochspannung), damit unterwegs wenig Energie verloren geht. – 3. **Hochspannungsleitungen** an großen **Strommasten** über weite Strecken. – 4. **Umspannwerk** nahe der Stadt: Spannung wird verringert. – 5. **Trafostation** im Wohngebiet: Spannung wird auf **230 V** gesenkt. – 6. **Hausanschluss** mit **Stromzähler** und Sicherungskasten. – 7. **Steckdose** und Lampe.
- Sachinfo „Gefahren“ (ersetzt): 230 V aus der Steckdose und Hochspannung sind **lebensgefährlich**: nie etwas in Steckdosen stecken, keine beschädigten Kabel berühren, nie auf Strommasten oder Bahnwagen klettern, Abstand zu Oberleitungen und heruntergefallenen Leitungen halten, Drachen nicht in der Nähe von Leitungen steigen lassen.
- Sachinfo „Früher und heute“: Licht kam früher von Kerzen, Öl- und Gaslampen. Ab Ende des 19. Jahrhunderts setzte sich die elektrische **Glühlampe** durch, heute die **LED**. Viele Haushaltsgeräte (Waschmaschine, Staubsauger, Kühlschrank) haben die Arbeit im Haushalt stark verändert (KB).
- Versuche „Dynamo“: Ein Fahrraddynamo an eine Lampe anschließen und das Rad drehen: Bewegung wird zu Strom.
- Versuche „Solarzelle“: Eine kleine Solarzelle an einen Motor anschließen: Was passiert in der Sonne, im Schatten, unter einer Abdeckung?
- Sachinfo / Strom sparen: - Licht ausschalten, wenn niemand im Raum ist.
- Typische Fehler: - „Der Strom kommt aus der Steckdose.“ – Die Steckdose ist nur das Ende eines langen Weges.
- Typische Fehler: - Glauben, ausgeschaltete Geräte im Stand-by verbrauchen nichts.
- Typische Fehler: - Strom und Energie gleichsetzen: Strom ist eine Form, Energie zu transportieren.
- Unterrichtsideen / Weitere Ideen: - **Stromdetektive:** Welche Geräte gibt es zu Hause und in der Schule? Welche laufen im Stand-by?
- Unterrichtsideen / Weitere Ideen: - **Energiespar-Plakat** für die Klasse (BNE).
- Unterrichtsideen / Weitere Ideen: - **Recherche** zu Windrädern oder Solaranlagen in der Nähe (MB); Exkursion zu einem Windpark oder Wasserkraftwerk.
- Unterrichtsideen / Weitere Ideen: - **Rollenspiel:** Die Reise eines Stromteilchens vom Kraftwerk zur Lampe.
### schulgarten/gartenarten.md

- Sachinfo / Gartenarten im Vergleich (Tabelle): Hausgarten: gehört zum Wohnhaus; Kleingarten (Schrebergarten): gepachtete Parzelle in einer Kleingartenanlage, mit Laube; Bauerngarten: Gemüse, Kräuter und Blumen gemischt; Gemeinschaftsgarten: viele Menschen gärtnern gemeinsam, oft in der Stadt; Park: öffentlicher Garten zur Erholung; Klostergarten: Heil- und Küchenkräuter
- Differenzierung (an lkb 163 angepasst): **Hinweis:** Nicht alle Kinder haben einen Garten, Balkon, Park und Fensterbank einbeziehen.
- Unterrichtsideen: - **Gartenspaziergang** im Ort: Gartenarten fotografieren und ordnen.
- Unterrichtsideen: - **Mein Wunschgarten:** Plakat mit Begründung.
- Differenzierung: - **Hilfen:** Bildkarten der Gartenarten, Wortspeicher.
- Differenzierung: - **Fördern:** Zwei Funktionen des Schulgartens benennen.

### schulgarten/gartengeraete.md

- Unterrichtsideen / Weitere Ideen (an lkb 32 angepasst): **Gerätewand** mit Umrissen malen, damit jedes Gerät seinen Platz hat.
- Unterrichtsideen / Weitere Ideen: - **Geräte-Steckbriefe:** Name, Aufgabe, Pflege.
- Spiele und Methoden: - **Geräte-Memory:** Bild und Name (Bildvorlage: die Gerätetafel aus dem Buch).
- Spiele und Methoden: - **Fühlsack:** Gerät ertasten.
- Spiele und Methoden: - **Wer bin ich?** Ich habe Zinken …

### schulgarten/gartenjahr-klima.md

- Sachinfo / Wetter beobachten (ersetzt): Temperatur, Niederschlag, Wind und Sonne wirken auf Pflanzen. Eine Wetterstation mit Thermometer und Regenmesser misst das Gartenwetter. Ein Liter Wasser pro Quadratmeter entspricht 1 mm Niederschlag.
- Sachinfo / Klimawandel im Garten (an NABU angepasst): Längere Hitze- und Trockenperioden, Starkregen, mildere Winter und Spätfröste nach früher Blüte werden häufiger. Der Wasserbedarf steigt. Mulch, Wasserspeicher, Schattenplätze, Hecken als Windschutz, angepasste Pflanzen und humusreicher Boden helfen.
- Versuche / Regenmesser bauen (Satz ergänzt, belegt): Eine Plastikflasche mit geraden Wänden … Täglich ablesen und eine Tabelle führen.
- Versuche / Mulch oder nicht? (Beleg-Satz ergänzt): Zwei Töpfe mit gleicher Erde gleich gießen, einen mit Rasenschnitt abdecken. Nach drei Tagen Feuchtigkeit vergleichen oder wiegen.
- Unterrichtsideen: - **Regentonne aufstellen und Wasserverbrauch messen.**
- Unterrichtsideen: - **Wetterstation** im Schulgarten mit Wetterprotokoll.

### schulgarten/gemueseanbau.md

- Sachinfo / Gemüse nach Pflanzenteilen (Tabelle, ersetzt durch lkb 47–48): Wurzel: Möhre, Radieschen, Rote Bete; Sprossknolle: Kartoffel, Kohlrabi; Stängel: Rhabarber; Blatt: Salat, Spinat, Mangold; Blüte: Blumenkohl, Brokkoli; Frucht: Tomate, Gurke, Kürbis, Zucchini, Paprika; Samen: Erbse, Bohnenkerne, Mais
- Versuche / Gehackt oder nicht? (Beleg-Satz ergänzt): Zwei gleich große Beetstücke gleich gießen, eines hacken, eines nicht. Nach zwei Tagen mit dem Finger prüfen, wo die Erde feuchter ist.
- Unterrichtsideen (an lkb 143 angepasst): **Gemüse-Steckbriefe** (Aussaat, Ernte, Pflanzenteil, Zehrer).
- Unterrichtsideen: - **Kürbis-Wettbewerb** (Größe, Gewicht).
- Spiele und Methoden: - **Beet-Rätsel:** Welche Pflanze passt neben welche? (mit der Nachbar-Tabelle)
- Spiele und Methoden: - **Welcher Pflanzenteil?** Sortierspiel.
- Spiele und Methoden: - **Gemüse-Memory** und **Gemüse-Quartett.**
- Spiele und Methoden: - **Fühlkiste Gemüse.**

### schulgarten/kraeuter-wildpflanzen.md

- Unterrichtsideen (an lkb 143 angepasst): **Wildkräuter-Steckbriefe.**
- Steckbriefe: Ernte: laufend vom Frühjahr bis in den Herbst
- Unterrichtsideen: - **Kräuter-Duftkissen** füllen.
- Spiele und Methoden: - **Wildkräuter-Bingo.**
- Spiele und Methoden: - **Wer bin ich? (Kräuterrätsel).**

### schulgarten/lebensraeume-biotope.md

- Sachinfo / Pflanzen für den Gartenteich (gekürzt, belegt): … Beide sind nicht einheimisch (Nordamerika bzw. Asien) … Einheimische Alternative ist das Gewöhnliche Pfeilkraut (*Sagittaria sagittifolia*).
- Unterrichtsideen: - **Biotop-Patenschaften** für Klassen.
- Spiele und Methoden: - **Wer wohnt wo?** Tiere und Biotope zuordnen.

### schulgarten/nuetzlinge.md

- Steckbriefe / Schwebfliege (an LfL angepasst): Wissenswert: Die Larven vieler Schwebfliegenarten fressen Blattläuse; diese Arten legen ihre Eier in der Nähe von Blattlauskolonien ab.
- Typische Fehler (Beleg ergänzt): Gift sei die einzige Hilfe gegen Blattläuse.
- Unterrichtsideen (an lkb 143 angepasst): **Gartentiere-Steckbriefe.**
- Typische Fehler: - Alle Insekten im Garten seien schädlich.
- Spiele und Methoden: - **Nützling oder Schädling? (Sortierspiel),** dabei zeigen, dass die Einteilung einseitig ist.
- Spiele und Methoden: - **Memory** mit Gartentieren.
- Spiele und Methoden: - **Quiz: Wer frisst wen?**
- Spiele und Methoden: - **Rollenspiel: Gartenbewohner.**

### schulgarten/obst-beeren.md

- Steckbriefe / Johannisbeere (auf gaf 21 gekürzt): Erntezeit: ab etwa dem Johannistag (24. Juni) bis August, je nach Sorte
- Typische Fehler (Beleg ergänzt): Ein Apfel wird zum Pflücken abgerissen.
- Unterrichtsideen (an lkb 149 angepasst): **Baumpatenschaft:** einen Obstbaum ein Jahr beobachten und fotografieren.
- Unterrichtsideen: - **Apfel aufschneiden:** Kerngehäuse, Kerne, Stern entdecken.
- Spiele und Methoden: - **Beeren-Memory** mit Früchten und Blüten.
- Spiele und Methoden: - **Vitamin-C-Wettlauf:** Früchte nach Vitamin-C-Gehalt ordnen.

### schulgarten/schulgarten-gestalten.md

- Sachinfo / Beete anlegen (ersetzt durch Buchwortlaut): Beete sind höchstens etwa 1,20 m breit, damit man von beiden Seiten bis zur Mitte greifen kann. Auf den Wegen läuft man, die Beete betritt man nicht, sonst verdichtet sich der Boden.
- Unterrichtsideen / Weitere Ideen: - **Beet abstecken** mit Schnur und Stöcken (Längen und Flächen in Mathematik).
- Differenzierung: - **Hilfen:** Vorgezeichneter Plan, Symbole, Materialkarten.
- Differenzierung: - **Fördern:** Elemente im Garten benennen und einem Nutzungsraum zuordnen.
- Differenzierung: - **Fordern:** Maßstabsplan zeichnen, Standortanalyse.

### sachunterricht/nutzpflanzen.md (Sachinfo, Hinweis, Ideen)

- Sachinfo „Von der Pflanze zur Nahrung“ (ersetzt): **Nutzpflanzen** liefern Nahrung, Futter, Rohstoffe oder Energie.
- Sachinfo „Getreide“ (ersetzt): Getreide sind **Gräser**, deren Körner wir essen. Aus ihnen entstehen **Mehl, Brot, Nudeln, Flocken, Bier**.
- Sachinfo „Getreide“: **Vom Korn zum Brot:** säen – wachsen – ernten (Mähdrescher) – mahlen (Mühle) – Teig kneten – backen (Bäckerei).
- Sachinfo „Kartoffel“ (ersetzt): Botanisch ist die Knolle ein Speicherorgan an unterirdischen Ausläufern, nicht die Frucht. Auch die grünen Beeren, grünen Pflanzenteile und grünen Stellen der Knolle sind **giftig** (Solanin). Im Frühjahr werden **Saatkartoffeln** gelegt; aus einer wachsen viele neue Knollen, die im Spätsommer und Herbst geerntet werden.
- Sachinfo „Weitere Nutzpflanzen“ (ersetzt): **Zuckerrübe** (Zucker), **Raps** (Öl), **Sonnenblume** (Öl), **Lein** (Leinöl, Stoff), **Hülsenfrüchte** (Erbse, Bohne, Linse – Eiweiß). Auch Gemüse und Obst, Kräuter, Gewürze, Tee.
- Sachinfo „Pflanzenschutz“ (ersetzt): … genauer legen sie ihre Eier in Schädlinge wie Weiße Fliegen oder Blattläuse, und die Larven entwickeln sich darin.
- Unterrichtsideen, Hinweis zur Leckerfibel (Teil gestrichen): … am Herd und mit heißem Essigwasser oder kochendem Fruchtaufstrich arbeiten nur Erwachsene.
- Weitere Ideen (ersetzt): **Kartoffeln anpflanzen im Schulgarten oder in einem Eimer:** Pflanzen, häufeln, ernten. / **Mühlenbesuch** oder Bäckerei. / **Getreide-Fühlkiste:** Körner und Ähren unterscheiden.

### sachunterricht/nutzpflanzen.md

- Typische Fehler: - Kartoffeln werden für Wurzeln gehalten (es sind Sprossknollen).
- Typische Fehler: - Mehl „wächst“ – der Weg vom Korn wird nicht gesehen.
- Unterrichtsideen / Weitere Ideen: - **Brot-Tag:** Brot backen, verschiedene Brote vergleichen.
- Unterrichtsideen / Weitere Ideen: - **Kartoffelküche:** Kartoffeln auf viele Arten zubereiten, Sorten verkosten.
- Unterrichtsideen / Weitere Ideen: - **Nutzpflanzenweg:** Vom Feld zum Teller als Wandfries.
- Unterrichtsideen / Weitere Ideen: - **Kartoffeldruck:** Stempel aus Kartoffeln.
- Unterrichtsideen / Weitere Ideen: - **Getreidefeld besuchen:** Landwirt kommt, erklärt Ernte.

### sachunterricht/landwirtschaft.md (Sachinfo, Steckbrief, Versuch, Idee)

- Sachinfo „Der Code auf dem Ei“ (ersetzt): Seit dem 1. Januar 2026 ist die Kleingruppenhaltung in Deutschland nicht mehr erlaubt; nur mit einer behördlichen Härtefall-Genehmigung dürfen bestehende Anlagen noch höchstens bis Ende 2028 genutzt werden (Tierschutz-Nutztierhaltungsverordnung).
- Sachinfo „Tierwohl und Tierschutz“: Das Thema eignet sich, um mit Kindern über **Tierwohl** und **Konsum** zu sprechen – sachlich informieren, ohne zu moralisieren oder Schuldgefühle auszulösen.
- Sachinfo „Ökolandbau“ (ersetzt): Kritisch wird angemerkt, dass der Ökolandbau je Hektar meist weniger erntet und für dieselbe Menge Lebensmittel mehr Fläche braucht.
- Steckbrief Feldlerche (ersetzt): Lebensweise: Bodenbrüter; die meisten Feldlerchen ziehen im Herbst nach Südwesteuropa (die Fibel nennt sie „Standvogel“)
- Versuch „Butter selbst herstellen“ (ersetzt): Ohne Rührgerät geht es auch im fest verschlossenen Schraubglas: kräftig schütteln, bis sich Butter und Buttermilch trennen.
- Weitere Ideen (ersetzt): **Milchprodukte-Werkstatt:** Butter, Quark, Joghurt herstellen.

### sachunterricht/landwirtschaft.md

- Typische Fehler: - Milch „kommt aus dem Supermarkt“ – der Weg vom Hof wird nicht gesehen.
- Versuche / Ist das Ei noch frisch? [[lef 47]]: Zusätzlich rohe Eier aufschlagen (Schale, Hagelschnur, Eiweiß, Dotter) und hart gekochte Eier aufschneiden, um die Luftkammer zu finden. Nach dem Anfassen roher Eier Hände waschen.
- Versuche / Getreide keimen lassen [[laf 11]]: Weizen- oder Gerstenkörner auf feuchter Watte keimen lassen und täglich beobachten.
- Unterrichtsideen / Weitere Ideen: - **Bauernhofbesuch (Lernort Bauernhof):** Tiere und Maschinen kennenlernen, Fragen an Landwirtinnen und Landwirte stellen.
- Unterrichtsideen / Weitere Ideen: - **Getreide-Ausstellung:** Ähren und Körner sammeln, mit den Steckbriefen bestimmen.
- Unterrichtsideen / Weitere Ideen: - **Eier-Detektive:** Eiercodes im Supermarkt entschlüsseln und Haltungsformen vergleichen.
- Unterrichtsideen / Weitere Ideen: - **Bio-Siegel suchen:** Verpackungen mitbringen und nach EU-Bio-Logo und deutschem Bio-Siegel sortieren.
- Unterrichtsideen / Weitere Ideen: - **Landwirtschaft in Zahlen:** Diagramme zur Flächennutzung zeichnen.
- Unterrichtsideen / Weitere Ideen: - **Tiere im Dorf:** Welche Nutztiere gibt es in der Umgebung?

### sachunterricht/nahrungskette.md (Sachinfo)

- Sachinfo, Einleitung (ersetzt): In der Natur sind Lebewesen durch **Nahrungsbeziehungen** verbunden. Eine **Nahrungskette** zeigt, wie Energie von Pflanzen zu Tieren übertragen wird. Sie beginnt immer mit einer **Pflanze** (Erzeuger, **Produzent**), die mit Sonnenlicht Nahrung herstellt (**Fotosynthese**, eigenes Thema). Dann folgen **Konsumenten** (Pflanzenfresser, Fleischfresser); dazu kommen **Destruenten** (Zersetzer: Pilze, Bakterien, Würmer):
- Sachinfo: Der Pfeil bedeutet „wird gefressen von“.
- Sachinfo „Nahrungsnetz“ (ersetzt): In der Natur sind Ketten **verknüpft**: Ein Tier hat mehrere Nahrungsquellen und mehrere Fressfeinde. Das **Nahrungsnetz** zeigt Abhängigkeiten. Fällt eine Art weg, hat das Folgen für viele andere.
- Sachinfo „Gleichgewicht“ (ersetzt): Räuber und Beute beeinflussen sich: Gibt es viele Mäuse, haben Füchse und Eulen genug Futter und bekommen mehr Junge. Im **Gleichgewicht** schwankt die Zahl der Tiere um einen Mittelwert: viele Mäuse → mehr Füchse und Eulen → weniger Mäuse → weniger Füchse und Eulen. Fällt ein Glied weg, gerät das Netz durcheinander. Menschen können das Gleichgewicht **stören** (Jagd, Lebensraumverlust, eingeschleppte Arten).
- Sachinfo „Artenvielfalt und Artenschutz“ (ersetzt): **Biodiversität** ist die Vielfalt von Arten, Lebensräumen und Genen. Viele Arten sind gefährdet; sie stehen auf der **Roten Liste**. Artenschutz: Lebensräume erhalten, Naturschutzgebiete, nachhaltig wirtschaften, Pestizide reduzieren, Zugvögel schützen, Wiederansiedlung (z. B. **Luchs im Harz**), Rückkehr des **Wolfs**.
- Sachinfo „Falsche Vorstellungen“ (doppelt): „Raubtiere sind böse“ stimmt nicht: Sie sind Teil des Gleichgewichts. „Tiere füttern hilft immer“ – Wildtiere sollten nicht gefüttert werden.

### sachunterricht/nahrungskette.md

- Unterrichtsideen / Weitere Ideen: - **Nahrungsnetz des Waldes legen:** Mit den Nahrungsbeziehungen aus der Waldfibel (Tabelle in der Sachinfo) Karten legen und mit Pfeilen verbinden, z. B. Haselnuss → Eichhörnchen → Baummarder, Haselnuss → Maus → Waldkauz.
- Unterrichtsideen / Weitere Ideen: - **Nahrungsnetz-Spiel mit Wollknäuel:** Kinder sind Pflanzen und Tiere, verbinden sich mit Wollfäden.
- Unterrichtsideen / Weitere Ideen: - **Rote-Liste-Plakat zu Tieren der Region:** Gefährdete Arten recherchieren.
- Unterrichtsideen / Weitere Ideen: - **Nahrungskettenkarten:** Eigene Ketten legen und erklären.
- Unterrichtsideen / Weitere Ideen: - **Wer frisst was im Teich/Wald/Wiese?** Lebensraumspezifische Netze.
- Unterrichtsideen / Weitere Ideen: - **Spurensuche und Gewölle:** Eulengewölle zerlegen (Fachhandel) und Beutetiere bestimmen.
- Unterrichtsideen / Weitere Ideen: - **Artenschutz-Projekt:** Nistkästen, Blühstreifen, Laubhaufen.
- Unterrichtsideen / Weitere Ideen: - **Gleichgewichts-Simulation:** Mit Bohnen und Würfeln Räuber-Beute-Zahlen spielen.
- Unterrichtsideen / Weitere Ideen: - **Tierporträts:** Steckbrief mit Nahrung und Fressfeinden.

### sachunterricht/wald.md (Sachinfo, Exkursion: Belege und Satzteile)

- Sachinfo „Kreislauf im Wald“ (ersetzt): Der Fachbegriff **Mykorrhiza** steht nicht in den Broschüren.
- Sachinfo „Verhalten im Wald“ (Satzteil): Bei Gewitter nicht unter Bäumen Schutz suchen.
- Exkursion Naturentdecker, Vorbereitung (Satz): Dafür gibt es die zusätzliche Tüte „Körper“ mit Aufträgen zum Gleichgewichts- und Temperatursinn.
- Exkursion Memory, Achtung (ersetzt): Federn heimischer Wildvögel darf man nach dem Bundesnaturschutzgesetz grundsätzlich nicht mitnehmen, und die Weinbergschnecke ist besonders geschützt; leere Häuser vorher prüfen, ob nicht doch etwas darin wohnt.
- Exkursion Barfußpfad, Achtung (ersetzt): Den Untergrund vorher auf Scherben, Dornen und spitze Äste absuchen; nach dem Waldtag den Körper auf Zecken absuchen.
- Regeln für alle Spiele (ersetzt): Vor dem Essen Hände waschen; nach dem Waldtag auf Zecken absuchen.
- Exkursion Barfußpfad, Ablauf (Satz): Wer nicht barfuß gehen kann oder möchte (Kälte, Verletzung, Unsicherheit), geht in Socken oder Schuhen mit – barfuß bleibt das Ziel.

### sachunterricht/wald.md

- Sachinfo / Forstwirtschaft und Nachhaltigkeit [[wb 6, 14–15, 24–25, 36–37, 40–41, 52–53, 58–59, 66, 88–89]]: - Das Begleitheft betont, dass der deutsche Wald ein seit Jahrhunderten genutzter **Kulturwald** und keine Plantage sei: viele heimische Baumarten, meist Naturverjüngung ohne Kahlschlag, Produktionszeiten über 100 Jahre, keine flächige Düngung. Das ist die Sicht der Forstwirtschaft; Naturschutzverbände bewerten manche Waldbewirtschaftung kritischer.
- Exkursion / Varianten: - Nur einzelne Tüten ausgeben (z. B. nur Hören und Riechen) oder die Tüte „Körper“ ergänzen.
- Exkursion / Achtung: > Nichts probieren oder in den Mund nehmen; Tiere nur anschauen. Zum Riechen und Ertasten nur Dinge weitergeben, die die Lehrkraft freigegeben hat – keine Pilze, keine unbekannten Pflanzen, nichts Stacheliges. Den Geschmackssinn lässt das Spiel bewusst aus.
- Exkursion / Vorbereitung: - Im Arbeitsblatt-Baustein „Wald-Bingo“ zieht jede Karte ihre Motive in eigener Reihenfolge; mehr Motive als Felder wählen, damit die Karten verschieden sind.
- Exkursion / Achtung: > Gefundene Tiere und Pflanzen werden nur angekreuzt, nicht gepflückt oder eingesammelt. Das Feld „Müll“ heißt: zeigen statt anfassen – Glasscherben oder Spritzen kann es auch im Wald geben.
- Exkursion / Vorbereitung: - Gut findbare Farben: Dunkelgrün, Hellgrün, Gelb, Orange, Rot, Hellbraun, Dunkelbraun, Grau, Schwarz, Weiß; Rosa und Lila eher im Frühling und Sommer.
- Exkursion / Achtung: > Nur sammeln, was am Boden liegt, und die Fundstücke nach dem Raten wieder zurücklegen.
- Exkursion / Regeln für alle Spiele: - Fundstücke nach dem Spiel wieder in den Wald zurücklegen; nichts probieren oder in den Mund nehmen.

### werken/stromkreis-modell.md

- Sachinfo „Der einfache Stromkreis“ (ersetzt): Strom fließt nur in einem **geschlossenen Kreis**: vom einen Pol der **Spannungsquelle** (Batterie) durch die **Leitung** zum **Verbraucher** (Glühlampe, LED, Motor, Summer) und zurück zum anderen Pol. Ein **Schalter** öffnet und schließt den Kreis. In der Schule wird nur mit **Batterien** (z. B. Flachbatterie 4,5 V) gearbeitet. Eine **LED** leuchtet nur, wenn sie richtig herum (langes Bein zum Pluspol) und meist mit Vorwiderstand angeschlossen ist.
- Sachinfo „Schaltzeichen und Schaltplan“ (Einleitungssatz): Ein **Schaltplan** zeigt einen Stromkreis mit genormten **Schaltzeichen** (nach DIN EN 60617) und geraden Linien für die Leitungen:
- Sachinfo „Leiter und Nichtleiter“ (ersetzt): Baut man in den Stromkreis eine Lücke und überbrückt sie mit verschiedenen Gegenständen, zeigt die Lampe an, ob der Stoff **leitet**:
- Sachinfo „Funktionsprobe und Fehlersuche“: Leuchtet die Lampe nicht, wird der Kreis Schritt für Schritt geprüft: Ist die Batterie voll? Sitzen alle Stecker und Klemmen fest? Ist die Lampe eingeschraubt und heil? Ist der Kreis wirklich geschlossen? Ist der Schalter geschlossen? Ist die LED richtig herum?
- Sachinfo „Sicherheit“ (ersetzt): **Nie** an der **Steckdose** (230 V) experimentieren – Lebensgefahr!
- Versuche „Reihe oder parallel?“: Zwei Lampen erst hintereinander, dann nebeneinander anschließen. Helligkeit vergleichen, eine Lampe herausdrehen.
- Versuche „Heißer Draht“: Gebogener Draht, Ring an einem Kabel, Lampe oder Summer: Berührt der Ring den Draht, schließt sich der Kreis.
- Sachinfo / Reihen- und Parallelschaltung: - **Reihenschaltung:** Mehrere Lampen liegen **hintereinander** in einem Kreis. Sie leuchten **schwächer**. Fällt eine aus, sind **alle** aus.
- Typische Fehler: - Nur ein Kabel zur Lampe führen („der Strom geht hin und verbraucht sich“).
- Typische Fehler: - Im Schaltplan krumme Linien oder Bauteile statt Zeichen malen.
- Typische Fehler: - Schalter falsch einbauen, sodass er den Kreis gar nicht unterbricht.
- Typische Fehler: - LED falsch herum anschließen.
- Unterrichtsideen / Weitere Ideen: - **Schaltplan-Diktat:** Ein Kind zeichnet, das andere baut nach.
- Unterrichtsideen / Weitere Ideen: - **Fragespiel** mit Kontakten (Musterbeutelklammern) und Signallampe: Richtige Antwort – Lampe leuchtet.
- Unterrichtsideen / Weitere Ideen: - **Laterne oder Schatztruhe mit Licht** als Werkstück.
- Unterrichtsideen / Weitere Ideen: - **Elektrische Geräte früher und heute:** Licht aus Kerze, Gaslaterne, Glühlampe, LED (KB).

### werken/ton.md

- Sachinfo „Der Werkstoff Ton“: Im Töpferbedarf heißt ein sehr bildsamer Ton mit wenig Magerung **fett**, ein Ton mit viel Sand oder Schamotte **mager**: Fetter Ton lässt sich gut formen, schwindet aber stärker; magerer Ton ist weniger geschmeidig, schwindet weniger und eignet sich für dickere Stücke.
- Sachinfo „Tonstaub und Hygiene“ (ersetzt): Getrockneter Ton enthält Quarz. Wird er trocken gekehrt, abgeschliffen oder zerbröselt, entsteht feiner Staub, der beim Einatmen auf Dauer die Lunge schädigen kann (Silikose). Deshalb Tische, Werkzeuge und Boden nach der Tonarbeit **feucht abwischen**, nicht trocken kehren oder abblasen; trockene Tonreste in Wasser einweichen statt zerbröseln; Schleifarbeiten an trockenen Rohlingen nur wenig und möglichst feucht, nicht in der ganzen Klasse gleichzeitig. Nach der Arbeit Hände waschen; am Tonplatz nicht essen und trinken. Den Brennofen nur die Lehrkraft bedienen lassen; während des Brandes und Abkühlens bleiben Kinder vom Ofen fern (heiße Oberflächen).
- Sachinfo „Ohne Brennofen“: Ungebrannter Ton bleibt nach dem Trocknen zerbrechlich und wird in Wasser wieder weich. Trockene, ungebrannte Stücke und Reste lassen sich deshalb einweichen und wieder verwenden. Wer keinen Brennofen hat, kann ungebrannte Arbeiten als Ausstellungsstücke nutzen oder einen Brennofen einer anderen Schule, einer Töpferei oder einer Volkshochschule anfragen. Lufttrocknende Modelliermassen sind kein Ton im Sinne der Keramik; sie werden nach Herstellerangabe verarbeitet.
- Typische Fehler (ersetzt): Teile nur aneinanderdrücken, ohne anzuritzen und zu verstreichen – sie lösen sich beim Trocknen oder Brennen.
- Sachinfo / Weitere Hinweise zum Formen: - **Tonkugel:** ein Stück Ton zwischen den flachen Händen kreisend rollen, bis die Kugel rund und glatt ist.
- Sachinfo / Weitere Hinweise zum Formen: - **Plattentechnik:** Ton mit einem Rundholz zwischen zwei gleich dicken Leisten gleichmäßig dick ausrollen; aus der Platte Teile schneiden (z. B. nach Schablone), die Kanten anritzen und zusammenfügen.
- Sachinfo / Weitere Hinweise zum Formen: - **Schlicker:** Viele Anleitungen streichen auf die angeritzten Flächen zusätzlich Schlicker (mit Wasser zu einem dicken Brei angerührter Ton, möglichst vom selben Ton), bevor die Teile zusammengedrückt und verstrichen werden. Das Handbuch nennt nur Anritzen und Verstreichen.
- Sachinfo / Weitere Hinweise zum Formen: - **Wandstärke:** Figuren und Gefäße möglichst gleichmäßig dick arbeiten; dicke Stücke von unten aushöhlen.
- Typische Fehler / Weitere typische Fehler: - Eingeschlossene Luft (z. B. in zusammengeklappten Teilen oder massiven Figuren) – das Stück kann beim Brennen reißen oder platzen.
- Typische Fehler / Weitere typische Fehler: - Sehr dicke oder ungleich dicke Wände – das Stück trocknet ungleichmäßig und reißt leichter.
- Typische Fehler / Weitere typische Fehler: - Mit zu nassen Händen arbeiten – der Ton wird schmierig und sackt zusammen.
- Unterrichtsideen / Weitere Ideen: - **Daumenschale als Schälchen** für Kleinigkeiten (Büroklammern, Schmuck), mit Stäbchen oder Naturmaterialien verziert.
- Unterrichtsideen / Weitere Ideen: - **Abdrücke:** Blätter, Muscheln oder Rinde in eine Tonplatte drücken (Fliese, Anhänger mit Loch).
- Unterrichtsideen / Weitere Ideen: - **Ton im Wandel der Zeit:** Tonscherben, Ziegel und Blumentopf mitbringen; was ist gebrannt, was nicht? Verbindung zu Sachunterricht (Geschichte, KB).
- Unterrichtsideen / Weitere Ideen: - **Trocknen beobachten:** gleich große Tonplättchen messen, nach einigen Tagen wieder messen und vergleichen (Schwund).
- Differenzierung: - **Hilfen:** vorbereitete, gleich große Tonportionen; feuchtes Tuch am Platz; bei der Daumenschale die Hand führen.
- Differenzierung: - **Fordern:** Gefäß aus Würsten aufbauen, Henkel garnieren, Plattengefäß nach Schablone.

### werken/fasern-faeden.md

- Sachinfo „Trieseln“: In Deutschland sagt man dazu meist **aufdröseln** (siehe Versuch „Faden aufdröseln“).
- Sachinfo „Woher kommen die Fasern?“ (mit Tabelle Herkunft – Beispiele): Die Einteilung ist eine eigene Zusammenstellung. | **tierisch** – Schafwolle, Alpaka, Seide (vom Seidenspinner) | **pflanzlich** – Baumwolle (Samenhaare), Leinen (Stängel des Flachses), Hanf, Jute | **künstlich** (Chemiefasern) – Polyester, Polyamid (aus Erdöl), Viskose (aus Holz-Zellulose)
- Sachinfo „Von der Wolle zum Faden“, Schritt 1 (ersetzt): **Schur:** Das Schaf wird im Frühjahr geschoren; das ganze Fell heißt **Vlies**.
- Sachinfo „Von der Baumwolle zum Faden“: Baumwolle wächst als Strauch in warmen Ländern (z. B. Indien, China, USA, Brasilien). Aus der Blüte entsteht eine **Kapsel**, in der die Samen mit weißen Haaren sitzen. Die Kapseln platzen auf, die Baumwolle wird **gepflückt**, die Samen werden **entkörnt**, die Fasern gereinigt, kardiert und **versponnen**. Baumwollanbau braucht viel Wasser – Kleidung lange tragen und reparieren schont Ressourcen (BNE).
- Sachinfo „Fäden untersuchen“: Ein Faden lässt sich **aufdröseln**: Ein Garn besteht oft aus mehreren gedrehten Einzelfäden, diese aus vielen kurzen Fasern. Mit **Lupe** und **Befühlen** vergleichen die Kinder Stärke (dick, dünn) und Struktur (glatt, flauschig, kraus, glänzend). In Kl. 3/4: **Reißprobe** (Dehnbarkeit und Reißfestigkeit) – Wolle dehnt sich, Baumwolle reißt eher plötzlich.
- Sachinfo „Stoffe unterscheiden“ (ersetzt): **Gewebe:** zwei Fadensysteme kreuzen sich rechtwinklig (**Kette** längs, **Schuss** quer). Am Rand franst es aus.
- Versuche „Faden aufdröseln“: Ein Wollgarn aufdrehen: Wie viele Einzelfäden? Einen Einzelfaden weiter aufdrehen, bis nur Fasern übrig sind. Unter die Lupe legen und zeichnen.
- Versuche „Selbst einen Faden drehen“: Ein Büschel Märchenwolle etwas auseinanderziehen und zwischen den Fingern (oder an einer Handspindel) verdrehen. Wie lange hält der Faden ohne Drehung?
- Versuche „Reißprobe (Kl. 3/4)“: Gleich lange Fäden (Wolle, Baumwolle, Polyester) an einem Ende festhalten, langsam ziehen: Was dehnt sich? Was reißt zuerst?
- Typische Fehler: - „Wolle kommt vom Schaf, also ist jeder Pullover aus Wolle.“ – Viele Pullover sind aus Kunstfasern.
- Typische Fehler: - Faser und Faden verwechseln: Die Faser ist das kurze Härchen, der Faden ist daraus gedreht.
- Typische Fehler: - Baumwolle für eine Wolle vom Tier halten.
- Unterrichtsideen / Weitere Ideen: - **Stoff-Detektive:** Stoffreste mit Lupe untersuchen und sortieren (Gewebe, Gestrick, Filz).
- Unterrichtsideen / Weitere Ideen: - **Etiketten lesen:** Woraus ist meine Kleidung? (Pflegeetikett)
- Unterrichtsideen / Weitere Ideen: - **Schaf-Besuch** oder Schäferin einladen, Rohwolle befühlen (BO).
- Unterrichtsideen / Weitere Ideen: - **Spinnen früher und heute:** Handspindel ausprobieren, Bilder einer Spinnerei (KB).

### werken/filzen.md

- Sachinfo „Lernaufgabe Vom Schaf, das seine Wolle verlor“: Die Seifenlauge so temperieren, dass die Kinder sie gut anfassen können (Verbrühungsgefahr).
- Sachinfo „Warum verfilzt Wolle?“ (ersetzt): Wollhaare tragen auf der Oberfläche winzige **Schuppen** und sind **gekräuselt**. Durch **Wärme**, **Feuchtigkeit**, **Seife** (öffnet die Schuppen) und **Reibung** schieben sich die Haare ineinander und **verhaken sich** – so fest, dass man sie nicht mehr lösen kann. Ein Wollpullover, der zu heiß gewaschen wird, verfilzt genauso und schrumpft. Filz ist eine der ältesten Textiltechniken der Menschheit; Nomadenvölker bauen bis heute Jurten aus Filz (KB).
- Sachinfo „Nassfilzen einer Fläche“, Schritt 1 (ersetzt): Auf Noppenfolie oder einer Bambusmatte dünne Wolllagen (Märchenwolle, Kammzug) auslegen, jede Lage **quer zur vorherigen**.
- Sachinfo „Nassfilzen einer Kugel“: Wolle fest zu einem Knäuel wickeln, in warmes Seifenwasser tauchen und zwischen den Händen erst ganz sanft, dann immer fester **rollen**. Es entstehen Ketten, Murmeln oder Figuren.
- Sachinfo „Trockenfilzen (Nadelfilzen)“ (ersetzt): Eine **Filznadel** hat kleine **Widerhaken**. Sticht man sie immer wieder in Wolle auf einer Schaumstoffunterlage, verhaken sich die Fasern. So entstehen Figuren oder Motive auf Filzplatten. Die Nadeln sind **sehr spitz und brechen leicht** – nur unter Aufsicht, gerade auf und ab stechen, Finger weg von der Stichstelle, ggf. Fingerschutz.
- Versuche „Schuppen sichtbar machen“: Ein Wollhaar zwischen Daumen und Zeigefinger hin- und herrollen: Es wandert in eine Richtung (wegen der Schuppen). Mit einem Baumwollfaden vergleichen.
- Versuche „Was braucht der Filz?“: Vier Wollbüschel gleich lange reiben: nur trocken, nur mit kaltem Wasser, mit warmem Wasser, mit warmem Seifenwasser. Welches filzt?
- Typische Fehler: - Zu viel Wasser – die Wolle schwimmt weg; zu wenig – sie filzt nicht.
- Typische Fehler: - Gleich am Anfang zu kräftig reiben – die Fasern verschieben sich.
- Typische Fehler: - Mit der Filznadel schräg stechen oder hebeln – die Nadel bricht.
- Unterrichtsideen / Weitere Ideen: - **Filzkugeln** für eine Kette oder ein Mobile.
- Unterrichtsideen / Weitere Ideen: - **Filzbild** als Gemeinschaftsarbeit zu einem Thema (Jahreszeiten, Unterwasserwelt).
- Unterrichtsideen / Weitere Ideen: - **Filzhülle** für einen Stein (Handschmeichler) oder eine Seife (Seifensäckchen).
- Unterrichtsideen / Weitere Ideen: - **Filz in anderen Kulturen:** Jurte, Filzhut (KB).

### werken/weben.md

- Sachinfo „Webgeräte“: **Kartonwebrahmen:** ein Stück fester Karton mit eingeschnittenen Kerben oben und unten.
- Sachinfo „Arbeitsschritte“, Schritt 1 (ersetzt): **Kette spannen:** Kettfaden gleichmäßig straff um die Kerben oder Nägel führen, Anfang und Ende festknoten.
- Sachinfo „Muster“: Streifen (Farbwechsel nach einigen Reihen), Karos (Kette und Schuss in Farben), Einweben anderer Materialien (Stoffstreifen, Federn, Zweige, Bast). Webstühle gibt es seit der Jungsteinzeit; die Erfindung mechanischer Webstühle veränderte im 18./19. Jahrhundert die Arbeitswelt (KB, BO).
- Versuche „Papierweben“ (Satz): Die eingeschnittenen Streifen entsprechen der Kette, die eingewebten Papierstreifen dem Schuss – so wird das Prinzip schnell sichtbar (Schuleingangsphase).
- Versuche „Gewebe untersuchen“: Ein grobes Gewebe ausfransen: Welche Fäden sind Kette, welche Schuss? (Kette läuft parallel zur festen Webkante.)
- Sachinfo / Webgeräte: - **Kartonwebrahmen:** ein Stück fester Karton mit eingeschnittenen Kerben oben und unten.
- Typische Fehler: - Schussfaden zu straff – das Gewebe wird in der Mitte schmal.
- Typische Fehler: - Zwei Reihen hintereinander gleich weben – das Gewebe hält nicht.
- Typische Fehler: - Kette zu locker gespannt.
- Unterrichtsideen / Weitere Ideen: - **Kartonwebrahmen bauen** und ein kleines Webbild (Untersetzer, Puppenteppich) weben.
- Unterrichtsideen / Weitere Ideen: - **Naturweben** an einem Astrahmen mit Gräsern, Federn und Blättern (Verbindung Schulgarten).
- Unterrichtsideen / Weitere Ideen: - **Gemeinschaftsweben** an einem großen Rahmen (z. B. Schulzaun) mit Stoffresten (BNE).
- Unterrichtsideen / Weitere Ideen: - **Weben früher:** Webstuhl im Museum, Weberberufe (KB, BO).

### werken/naehen-sticken.md

- Sachinfo „Arbeitsmittel“: **Sticknadeln** haben ein großes Öhr und eine stumpfe Spitze (für Zählstoffe wie Aida oder Stramin), **Nähnadeln** eine scharfe Spitze. Dazu: Stick- oder Nähgarn, **Stoffschere** (nur für Stoff!), Stecknadeln mit Kopf, Nadelkissen, **Einfädler**, Schneiderkreide, Schablonen. Nadeln werden nach der Stunde **gezählt** und ins Nadelkissen gesteckt.
- Sachinfo „Faden vorbereiten“, Schritt 1: Faden etwa **so lang wie der Arm** abschneiden (längere Fäden verknoten sich).
- Sachinfo „Die Stiche“ (ersetzt; Tabelle Stich – So geht er – Verwendung): Die Stiche sind eine eigene Zusammenstellung. | **Vorstich** – gleich lange Stiche auf und ab, wie eine gestrichelte Linie – Heften, einfache Naht, Zierlinie | **Steppstich** – einen Stich vor, einen halben zurück: Oben entsteht eine durchgehende Linie – feste Naht | **Überwendlichstich** – Faden wird immer von derselben Seite über die Stoffkante geführt – Kanten zusammennähen (z. B. Filztasche) | **Langettenstich** – Schlaufenstich an der Kante: Nadel von vorn einstechen, Faden unter der Nadel durchführen – Kanten einfassen, Zierrand | **Kreuzstich** – zwei schräge Stiche über ein Kästchen, die sich kreuzen; alle Oberstiche in dieselbe Richtung – Sticken auf Zählstoff
- Sachinfo „Fadenende sichern“ (ersetzt): Am Ende den Faden auf der Rückseite **vernähen**: mehrmals unter vorhandenen Stichen durchziehen oder einen kleinen Knoten in einer Schlaufe bilden. Faden erst dann abschneiden.
- Sachinfo „Stoff verarbeiten“: Teile mit **Schablone oder Schnittmuster** auf den Stoff übertragen, mit der Stoffschere **zuschneiden**, mit Stecknadeln oder Vorstich **heften**, dann nähen. Für Anfänger eignet sich **Filz**: Er franst nicht aus.
- Sachinfo „Applikation und Knopf“: Eine **Applikation** ist ein Stoff- oder Filzmotiv, das mit Überwendlich- oder Langettenstichen auf einen Grundstoff genäht (oder bei kleinen Teilen geklebt) wird. **Knopf annähen:** Position markieren, von hinten durch ein Loch nach oben, durch das gegenüberliegende Loch nach unten, mehrmals wiederholen (bei vier Löchern parallel oder über Kreuz), Faden einige Male um die Stiche unter dem Knopf wickeln (**Stiel**), hinten vernähen.
- Sachinfo „Sicherheit“: Nadeln nie in den Mund nehmen, immer ins Nadelkissen stecken, vom Körper weg stechen, Abstand zum Nachbarn.
- Versuche „Welche Naht hält?“: Zwei Stoffstreifen einmal mit Vorstich, einmal mit Steppstich verbinden und vorsichtig auseinanderziehen.
- Typische Fehler: - Viel zu langer Faden – er verknotet sich ständig.
- Typische Fehler: - Endknoten vergessen – der Faden rutscht durch.
- Typische Fehler: - Stiche ungleich lang oder zu weit vom Rand.
- Typische Fehler: - Mit der Papierschere Stoff schneiden (und umgekehrt).
- Unterrichtsideen / Weitere Ideen: - **Nähführerschein:** Einfädeln, Knoten, Vorstich, Vernähen, Knopf.
- Unterrichtsideen / Weitere Ideen: - **Stickkarten:** Löcher in Karton vorstechen, mit Wolle besticken (Schuleingangsphase als Vorübung).
- Unterrichtsideen / Weitere Ideen: - **Filztäschchen** oder **Handyhülle** mit Überwendlichstich und Applikation.
- Unterrichtsideen / Weitere Ideen: - **Kreuzstich-Lesezeichen** auf Aida.
- Unterrichtsideen / Weitere Ideen: - **Reparatur-Werkstatt:** Knöpfe annähen, kleine Löcher stopfen (BNE).

### werken/knoten-flechten.md

- Sachinfo „Knoten“ (ersetzt): **Überhandknoten (einfacher Knoten):** Mit dem Fadenende eine Schlaufe legen und das Ende durch die Schlaufe ziehen. Er dient zum Anbinden, als **Endknoten** beim Nähen oder – mit zwei Fäden zusammen – zum **Verlängern** eines Fadens.
- Sachinfo „Kordel drehen“ (ersetzt): Eine Kordel ist ein Faden, der durch Drehen **dicker und fester** wird:
- Sachinfo „Dreier-Zopf flechten“ (ersetzt): Drei Stränge (Wolle, Stoffstreifen, Bast) oben zusammenknoten und befestigen. Abwechselnd den **rechten Strang über den mittleren** und den **linken Strang über den mittleren** legen. Gleichmäßig ziehen, am Ende verknoten. Daraus werden Armbänder, Schlüsselanhänger, Henkel oder Haarbänder.
- Sachinfo „Fadenlegen“ (ersetzt): Fäden werden geschnitten, gelegt und aufgeklebt:
- Versuche „Wie fest ist eine Kordel?“: Einen einfachen Faden und eine Kordel aus demselben Faden belasten (z. B. mit einem Eimerchen Sand): Was hält mehr?
- Typische Fehler: - Beim Kordeldrehen loslassen, bevor die Enden zusammen sind – alles verheddert sich.
- Typische Fehler: - Beim Zopf zweimal dieselbe Seite nehmen.
- Typische Fehler: - Zu dünne Fäden für Anfänger.
- Unterrichtsideen / Weitere Ideen: - **Schleifen-Führerschein:** Schuhe binden üben (Schuhattrappe aus Karton).
- Unterrichtsideen / Weitere Ideen: - **Kordel als Aufhänger** für Fensterschmuck oder Anhänger.
- Unterrichtsideen / Weitere Ideen: - **Freundschaftsbänder** flechten und verschenken.
- Unterrichtsideen / Weitere Ideen: - **Fadenbild** als Gemeinschaftswerk (Jahreszeitenbild).
### sachunterricht/fruehblueher.md (Sachinfo)

- Sachinfo „Zwiebel, Knolle, Erdspross“ (Satz): Die Blätter dürfen deshalb nicht zu früh abgeschnitten werden (z. B. im Garten oder Rasen).
- Sachinfo „Erkennungsmerkmale einiger Frühblüher“ (ganzer Abschnitt): **Schneeglöckchen:** weiß, hängende Blüten, oft Februar. / **Märzenbecher:** ähnelt dem Schneeglöckchen, mit gleich langen Blütenblättern; **giftig**. / **Winterling:** gelb, oft im Februar. / **Buschwindröschen:** weißer Teppich im Wald; Blüten schließen sich bei Regen. / Diese Merkmale sind eigene Ergänzung.
- Sachinfo „Schutz und Giftigkeit“ (ersetzt): Viele Frühblüher in der freien Natur stehen unter **Naturschutz** (z. B. Märzenbecher, Leberblümchen, Schneeglöckchen) und dürfen nicht gepflückt oder ausgegraben werden. Viele sind außerdem **giftig** (Schneeglöckchen, Märzenbecher, Winterling, Buschwindröschen). Kinder lernen: **Nicht pflücken, nicht essen, Hände waschen.** Auch Bienen und Hummeln brauchen Frühblüher als erste Nahrung.

### sachunterricht/fruehblueher.md

- Typische Fehler: - Zwiebel und Knolle werden gleichgesetzt.
- Typische Fehler: - Frühblüher werden für „unbeständig“ gehalten, weil sie im Sommer verschwinden.
- Unterrichtsideen / Weitere Ideen: - **Frühblüher-Spaziergang mit Bestimmungskarten:** Gruppen suchen und fotografieren, nicht pflücken.
- Unterrichtsideen / Weitere Ideen: - **Zwiebeln pflanzen im Herbst im Schulgarten:** Krokus, Narzissen, Tulpen; im Frühling beobachten.
- Unterrichtsideen / Weitere Ideen: - **Frühblüher-Kalender:** Wann blüht was? Beobachtungen eintragen.
- Unterrichtsideen / Weitere Ideen: - **Frühblüher-Plakat:** Zeichnungen und Steckbriefe.
- Unterrichtsideen / Weitere Ideen: - **Zwiebeln und Knollen sammeln:** Vergleichen (Zwiebel, Knolle, Rhizom).
- Unterrichtsideen / Weitere Ideen: - **Insekten im Frühling beobachten:** Welche Tiere besuchen die ersten Blüten?
- Unterrichtsideen / Weitere Ideen: - **Schneeglöckchenfest:** Kleine Gedichte, Bilder, Lieder.
- Unterrichtsideen / Weitere Ideen: - **Naturtagebuch:** Wöchentliche Beobachtung an einem Ort.

### sachunterricht/voegel.md (Steckbrief Amsel)

- Steckbrief Amsel: Größe: 24 bis 29 cm

### sachunterricht/voegel.md

- Sachinfo / Weitere Schnabelformen: - **Kegelförmig, kurz und kräftig:** Körnerfresser (Spatz, Fink)
- Sachinfo / Weitere Schnabelformen: - **Haken:** Greifvögel (Mäusebussard, Turmfalke)
- Sachinfo / Weitere Schnabelformen: - **Seihschnabel:** Ente
- Unterrichtsideen / Weitere Ideen: - **Nistkasten bauen mit Eltern oder Hausmeister:** Lochgröße je nach Vogelart.
- Unterrichtsideen / Weitere Ideen: - **Stunde der Wintervögel (NABU) mitmachen:** Zählen, melden, auswerten.
- Unterrichtsideen / Weitere Ideen: - **Vogelstimmen mit App erkennen:** Zum Beispiel mit Bestimmungs-Apps.
- Unterrichtsideen / Weitere Ideen: - **Vogelbeobachtung mit Fernglas:** Spaziergang mit Beobachtungsbogen.
- Unterrichtsideen / Weitere Ideen: - **Vogelfutter selber herstellen:** Fettfutter in Töpfen, Futtersäulen.
- Unterrichtsideen / Weitere Ideen: - **Vogel-Steckbriefe:** Merkmale, Nahrung, Nest.
- Unterrichtsideen / Weitere Ideen: - **Zugvogelweg:** Strecke auf der Karte nachzeichnen, Kilometer berechnen.
- Unterrichtsideen / Weitere Ideen: - **Federsammlung:** Federn sammeln (nur Funde, keine Wildvögel stören).

### sachunterricht/amphibien.md (Sachinfo, Idee Krötenzaun)

- Sachinfo „Krötenwanderung“ (ersetzt): Dass Kröten im Frühjahr bei Dunkelheit und feuchtem Wetter wandern und beim Retten mit nassen Händen getragen werden sollten, nennt das Buch nicht.
- Unterrichtsideen: **Amphibienschutz:** Besuch eines Krötenzauns mit Betreuern (nur mit Erwachsenen); Frage: Warum an der Straße? [[gwf 61]]

### sachunterricht/amphibien.md

- Sachinfo / Frosch, Kröte, Unke, Molch, Salamander unterscheiden: Ob Frosch und Kröte „glatte oder warzige Haut“ genau trennt, erklärt das Buch nicht; für Kinder gilt als Faustregel nur, was beim Tier steht.
- Sachinfo / Laichschnüre und Laichballen: Für die ungefähre Regel „Kröten: Schnüre, Frösche: Ballen“ gibt das Buch bei Wechsel- und Erdkröte Beispiele, aber keine allgemeine Aussage.
- Sachinfo / Hautgifte, Warntracht und Abwehr: Handlungsregel: Amphibien nicht anfassen. Hautsekrete reizen Schleimhäute; nach Kontakt Hände waschen.
- Sachinfo / Ringelnatter und Sumpfschildkröte: Reptilien am Wasser: Das Buch stellt sie im Kapitel „Reptilien und Amphibien“ vor. Es sind **Reptilien**, keine Amphibien.
- Unterrichtsideen: - **Froschentwicklung** mit Fotoreihe oder Film; kein Laich aus der Natur.
- Spiele und Methoden: - **Rufe-Memory:** Tiere und Rufe zuordnen.
- Spiele und Methoden: - **Wer bin ich?** Merkmale raten (gelber Bauch, Haftscheiben, Hochzeitskleid).
- Spiele und Methoden: - **Weg der Kröte:** Spielfeld mit Straße, Zaun, Tunnel; Kinder als Kröten.

### sachunterricht/gewaesser-erkunden.md (Satzteile)

- Sachinfo „Verhaltensregeln am Wasser“ (Satzteil): Was das Buch nicht sagt und hier ergänzt wird: Vorher Erlaubnis und Regeln des Gewässers klären (Eigentümer, Schutzgebiet); genug Erwachsene für die Gruppengröße; Hände nach dem Wasserkontakt waschen, bevor gegessen wird; Wunden abdecken; Gewässer mit sichtbarem Müll oder Algenteppichen meiden; Rettungsregeln vorher besprechen.
- Sachinfo „Wo und wie beobachtet man was?“ (Satzteil): Steine danach wieder zurücklegen.
- Unterrichtsideen Müllsammelaktion (Satzteil): Handschuhe und Aufsicht ergänzen.

### sachunterricht/gewaesser-erkunden.md

- Sachinfo / Tiere schonend beobachten und zurücksetzen: Was das Buch nicht sagt: Laich von Fröschen und Kröten nicht anfassen oder mitnehmen; Amphibien nicht mit trockenen oder eincremten Händen anfassen, sondern gar nicht fangen; Kescher und Gefäße zwischen verschiedenen Gewässern abspülen.
- Sachinfo / Tümpeln: Kleintiere im Bach, Tümpel, Teich und Weiher: Ablauf: Kescher oder Sieb durch Pflanzen und über den Grund führen, Fang vorsichtig in die weiße Schale kippen, mit Becherlupe betrachten, nach Bestimmungskarte oder Buch einordnen, danach zurücksetzen (siehe oben). Hinweis: Die Verwendung der Kleintiere als Anzeiger für Wassergüte gehört nicht zu den Aussagen dieses Buchabschnitts.
- Sachinfo / Notizbuch, Zeichnen und Handy: Eine Beobachtungsseite könnte enthalten: Datum, Ort, Wetter, Skizze, Name (Bestimmungsbuch oder Steckbriefe), Besonderheiten.
- Sachinfo / Spurensuche am Strand: Angespültes nicht anfassen, wenn man es nicht kennt; Funde nur in Maßen mitnehmen.
- Spiele und Methoden: - **Packliste-Kim-Spiel:** Gegenstände ansehen, abdecken, aufschreiben, was fehlt.
- Spiele und Methoden: - **Blinde Beschreibung:** Ein Kind beschreibt ein Tier aus der Schale, die anderen raten.
- Spiele und Methoden: - **Regel-Ampel:** Verhaltensregeln als Richtig/Falsch-Karten.

### sachunterricht/saeugetiere-am-wasser.md (Sachinfo)

- Sachinfo „Der Biber“: Der Biber ist ein „Gestalter“, weil er Wasserstände verändert; was daraus für andere Tiere oder Menschen folgt, sagt das Buch nicht.
- Tabelle Biber/Bisam/Nutria (ersetzt): im Buch keine Angabe (heimische Art)
- Sachinfo „Robben und Schweinswal“ (ersetzt): Ein verlassen wirkendes Robbenjunges nicht anfassen und nicht anlocken; Erwachsene informieren.
- Sachinfo „Anpassungen ans Wasser“ (Satz): Eine zusammenfassende Erklärung („Anpassung“) gibt das Buch nicht.

### sachunterricht/saeugetiere-am-wasser.md

- Versuche / Biberzahn-Modell: Ein Holzstück mit meißelförmigem Werkzeug (z. B. Schnitzeisen) bearbeiten und mit dem Nagen vergleichen; Nagespuren an gefällten Ästen ansehen (am Ufer oder Bild).
- Unterrichtsideen: - **Fledermausabend** (mit Naturschutzverband): Ultraschall hörbar machen (Detektor).
- Spiele und Methoden: - **Wer bin ich?** Tier beschreiben (Schwanz, Größe, Ort), die anderen raten.
- Spiele und Methoden: - **Ja-Nein-Quiz:** „Frisst es Fische?“ „Ist es ein Nagetier?“
- Spiele und Methoden: - **Memory:** Tier und Spur/Wohnung.

### sachunterricht/bach-fluss.md (Satzteile)

- Sachinfo „Gewässerschutz am Fließgewässer“ (Satz): Hilfen im Alltag: kein Müll, Kläranlagen, Gewässerrandstreifen erhalten, Wasser sparen.

### sachunterricht/gewaesser.md (Satzteile)

- Sachinfo „Was Wasser für Lebewesen ausmacht“ (Satz): Seerose und Wasserpest bieten Tieren außerdem Verstecke.

### sachunterricht/teich-see.md (Satzteile)

- Sachinfo „Die Pflanzenzonen eines Sees“ (Satz): Seerose und Wasserpest bieten Tieren außerdem Verstecke.
- Sachinfo „Nährstoffe und Überdüngung“ (Satz): Hilfen im Alltag: kein Müll, Kläranlagen, Gewässerrandstreifen erhalten, Wasser sparen.

### sachunterricht/wasserpflanzen.md (Satzteile)

- Sachinfo „Ufergehölze und Erlenbruch“ (Sätze): Das sind Bäume, die mit zeitweise nassen Füßen zurechtkommen. Eine **Aue** ist das Land am Fluss, das bei Hochwasser überflutet wird.

### sachunterricht/bach-fluss.md

- Sachinfo / Von der Quelle bis zur Mündung: > In Hessen fließen z. B. Main, Lahn und Fulda, in Thüringen Saale und Werra, in Sachsen-Anhalt Elbe und Saale.
- Versuche / Fluss im Sandkasten: Prallhang und Gleithang: Im Sandkasten eine Rinne mit einer Kurve graben und Wasser langsam durchlaufen lassen. Beobachten, an welcher Seite der Kurve der Sand ausgewaschen wird (außen) und wo er liegen bleibt (innen). Hintergrund: [[tpw 28]]
- Versuche / Wo ist die Strömung am stärksten?: In einer Wasserrinne oder einem Bach kleine Blätter oder Korken in der Mitte und am Rand ins Wasser setzen und die Geschwindigkeit vergleichen. Nur mit Aufsicht und an flachen Stellen. Hintergrund: [[tpw 29]]
- Versuche / Wo verstecken sich Bachtiere?: Am Bach (mit Aufsicht und Kescher oder weißer Schale) Steine vorsichtig umdrehen und die Tiere auf der Unterseite betrachten; danach alle Tiere und Steine an denselben Platz zurücksetzen. Hintergrund: [[tpw 29]]

### sachunterricht/gewaesser.md

- Sachinfo / Sicherheit am Wasser: > In Sachsen-Anhalt fließen Elbe und Saale, in Thüringen Saale und Werra, in Hessen Main, Lahn und Fulda.
- Sachinfo / Gewässerschutz: Hilfen im Alltag: kein Müll, Kläranlagen, Gewässerrandstreifen erhalten, Wasser sparen.
- Versuche / Oberflächenspannung: Eine Büroklammer vorsichtig mit einem Stück Papier auf Wasser legen. Das Papier sinkt, die Klammer schwimmt. Ein Tropfen Spülmittel – und sie geht unter.
- Versuche / Wasserproben: Wasserproben von Teich und Leitungswasser in Gläsern vergleichen: Farbe, Geruch, Trübung, Schwebeteilchen unter der Lupe. Teichwasser mit Mikroskop betrachten (wenn vorhanden).

### sachunterricht/teich-see.md

- Versuche / Kaltes und warmes Wasser schichten: Zwei gleiche Gläser: eines mit kaltem, eines mit warmem Wasser (mit Lebensmittelfarbe gefärbt). Das gefärbte warme Wasser vorsichtig über einen Löffel auf das kalte gießen: Es bleibt oben liegen. Beobachten, wie sich die Schichten erst nach längerer Zeit mischen. So lässt sich die Sommerschichtung im See veranschaulichen (warmes Wasser ist leichter und „schwimmt“ oben). Hintergrund: [[tpw 13–14]]
- Versuche / Eine Pfütze trocknet aus: Zwei flache Schalen mit gleich viel Wasser, eine in der Sonne, eine im Schatten. Messen, wie lange das Wasser jeweils bleibt. Dazu passt die Frage: Welche Tiere müssten sich beeilen, um sich zu entwickeln? Hintergrund: [[tpw 17]]

### sachunterricht/wasserpflanzen.md

- Sachinfo / Giftpflanzen – Achtung: Nichts am Wasser pflücken oder essen. Der Wasserschierling gehört zu den Doldenblütlern; auch [[art Schmalblättriger Merk]] und [[art Großer Wasserfenchel]] sind Doldenblütler und sehen ihm ähnlich. Deshalb gilt: nur Pflanzen essen, die man sicher kennt – und im Unterricht gar nichts am Wasser pflücken.
- Versuche / Wasser auf Blättern: Ein Schwimmblatt (z. B. von Seerose oder Schwimmfarn) oder ein Blatt im Garten mit Wassertropfen betrachten: Perlen die Tropfen ab? Beim Schwimmfarn nennt das Buch wasserabstoßende Härchen. Nur Blätter von Pflanzen nehmen, die nicht geschützt sind – oder Fotos verwenden. [[tpw 294–295]]
- Versuche / Torfmoos als Wasserspeicher: Ein trockenes Moospolster (z. B. gekauftes Torfmoos aus dem Gartenbedarf) wiegen, in Wasser tauchen und wieder wiegen. Das Buch sagt, Torfmoos könne das 20-Fache seines Trockengewichts speichern; der Versuch selbst stammt nicht aus dem Buch. [[tpw 296–297]]

### sachunterricht/meer-kueste.md

- Versuche / Schlick- und Sandwatt: In ein hohes Glas mit Wasser eine Mischung aus Sand, feiner Erde und etwas Kies geben, umrühren und stehen lassen. Grobe Körner sinken schnell, feine Teilchen erst nach Stunden: So erklärt sich, warum es Sand- und Schlickwatt gibt.
- Versuche / Salz- und Süßwasser: Ein Ei in Leitungswasser sinkt, in stark gesalzenem Wasser schwimmt es. So erfahren Kinder, dass Salzwasser andere Eigenschaften hat.

### sachunterricht/wasservoegel.md / fische.md / kleintiere-im-wasser.md (Sachinfo)

- wasservoegel.md, Sachinfo „Schutz und Beobachten“ (ersetzt): **Füttern:** Brot ist kein gutes Futter für Enten und Schwäne; besser nicht füttern oder nur mit geeignetem Futter.
- fische.md, Sachinfo „Friedfisch und Raubfisch“ (ersetzt): Die Bezeichnung **Friedfisch** kommt im Buch nicht vor; üblich ist sie für Fische, die keine anderen Fische jagen. Ein Friedfisch ist deshalb kein Pflanzenfresser: Rotauge, Karpfen und Schleie fressen Würmer, Schnecken und Insektenlarven.
- kleintiere-im-wasser.md, Tabelle Filtrierer (Teil): außerdem Dreikantmuschel und Wasserflöhe

### sachunterricht/wasservoegel.md

- Sachinfo / Schwimmen, Schwimmhäute und Verwandtes: Wozu Schwimmhäute dienen (Fläche vergrößern, besser abstoßen), erklärt das Buch nicht.
- Sachinfo / Zugvögel, Wintergäste und Jahresvögel: Die Begriffe „Zugvogel“, „Wintergast“ und „Jahresvogel“ als Einteilung sind eine Ordnungshilfe; die Porträts ordnen viele Arten nur in einem Satz zu.
- Versuche / Feder und Wasser: Eine Vogelfeder (z. B. Entenfeder) und ein Stück Stoff nacheinander mit Wasser beträufeln. Was passiert mit den Tropfen? Danach die Feder leicht mit Speiseöl einreiben und wiederholen.
- Versuche / Schnabel-Werkstatt: Aus einem Becher mit Wasser, Erbsen und Reiskörnern „Futter“ besorgen: mit einem Löffel (Löffelente), einer Pinzette (Austernfischer), einem Sieb (Seihen) oder einer Zange (Haken). Welches Werkzeug eignet sich wofür?

### sachunterricht/fische.md

- Sachinfo / Körperbau und Atmung: **Flossen:** In den Porträts kommen Rücken-, Brust-, Bauch-, After- und Schwanzflosse sowie die Fettflosse vor, eine beschriftete Körperzeichnung gibt es im Buch nicht. Welche Flosse wofür dient (Steuern, Antrieb, Stabilität), ist im Buch nicht erklärt.
- Versuche / Warmes Wasser enthält weniger Gas: Ein Glas mit kaltem Leitungswasser und ein Glas mit lauwarmem Wasser nebeneinander stellen; nach einiger Zeit zeigen sich im wärmeren Glas mehr kleine Gasbläschen an der Glaswand. So kann man sichtbar machen, dass sich Gas im Wasser bei Wärme löst.

### sachunterricht/kleintiere-im-wasser.md

- Sachinfo / Stechen und Beißen: Beim Keschern keine Tiere mit bloßen Fingern anfassen, die stechen können; mit Löffel oder Pinsel umsetzen.
- Versuche / Wasserläufer und Wasserhaut: Beobachtet am Teich oder Bach einen Wasserläufer: Wie bewegt er sich? Wo sind die Wasserdellen unter den Füßen? In der Klasse: Eine Büroklammer vorsichtig auf ein kleines Stück Papier legen und auf Wasser setzen. Das Papier sinkt, die Klammer bleibt oben; ein Tropfen Spülmittel lässt sie untergehen. Die Wasseroberfläche als „Haut“ nennt das Buch auf S. 7; der Versuch selbst steht nicht im Buch. [[tpw 7]]
- Spiele und Methoden: - **Strömungsspiel:** In einer Wanne eine Strömung erzeugen; wer sich festhalten kann, bleibt (Haken, Saugnapf, flacher Körper) – Rollenspiel zu den Anpassungen.

### werken/konstruktionen.md

- Sachinfo „Technische Objekte und Modelle“ (ersetzt): Viele Dinge in der Umgebung der Kinder müssen **stabil** sein: Gartenzaun, Leiter, Tisch, Stuhl, Klapphocker, Verkehrsschild, Brücke, Baugerüst, Hochstand, Kletterturm, Sägebock, Schaukel. Im Werkunterricht werden solche **Realobjekte** betrachtet und als **Modell** mit einem **Modellbaukasten** (Lochstreifen, Winkel, Platten, Schrauben, Muttern, Achsen, Räder) nachgebaut. Ein Modell ist kleiner und vereinfacht, zeigt aber die wichtigen Teile und ihre Funktion.
- Sachinfo „Dreieck und Viereck“ (ersetzt): Verbindet man vier Lochstreifen zu einem **Viereck** mit je einer Schraube an den Ecken, lässt es sich leicht zur Seite **verschieben** (es wird zum Parallelogramm). Ein **Dreieck** aus drei Streifen bleibt dagegen **formstabil** – seine Form kann sich nicht ändern, solange die Seiten gleich lang bleiben. Baut man in das Viereck eine schräge **Strebe** (Diagonale) ein, entstehen zwei Dreiecke: Das Viereck wird stabil. Dieses Prinzip steckt in Fachwerkhäusern, Brücken, Strommasten, Kränen und Gerüsten.
- Sachinfo „Ein- und Zweilochverschraubung“ (ersetzt): **Einlochverschraubung:** Zwei Bauteile sind mit **einer** Schraube verbunden – sie lassen sich gegeneinander **drehen** (bewegliche Verbindung, **Gelenk**).
- Sachinfo „Kontern“ (ersetzt): Bewegliche Gelenke dürfen sich nicht von selbst lösen. Darum wird **gekontert**: Die erste Mutter wird nur so fest gedreht, dass das Gelenk **noch beweglich** ist. Dann wird eine zweite Mutter (**Kontermutter**) darauf gedreht und gegen die erste festgezogen, während man die erste mit dem **Schraubenschlüssel** festhält. Die beiden Muttern blockieren sich gegenseitig.
- Sachinfo „Werkzeuge“ (ersetzt): **Schraubendreher:** muss genau in den Schlitz passen, wird mit Druck gedreht.
- Sachinfo „Montagefolge“ (ersetzt): Bauteile **auswählen** und übersichtlich ablegen – nach Vorlage (Modell der Lehrkraft, Bild, Schemaskizze) oder eigener Idee **montieren** – Stabilität **testen** (belasten, wackeln) – **korrigieren** – präsentieren – demontieren und Teile sortiert zurücklegen.
- Versuche „Belastungsprobe“: Dreieck, Viereck und Viereck mit Strebe aus Lochstreifen bauen, auf den Tisch stellen und von der Seite drücken. Was passiert? Ergebnis zeichnen.
- Versuche „Ein Loch oder zwei?“: Zwei Lochstreifen einmal mit einer, einmal mit zwei Schrauben verbinden und vergleichen: beweglich oder starr?
- Typische Fehler: - Ein Viereck ohne Strebe bauen und sich wundern, dass es umkippt.
- Typische Fehler: - Gelenke zu fest anziehen – sie bewegen sich nicht mehr; oder gar nicht kontern – sie lösen sich.
- Typische Fehler: - Schraubendreher in falscher Größe – der Schlitz wird beschädigt.
- Unterrichtsideen / Weitere Ideen: - **Stabilitäts-Detektive:** Fotos von Brücken, Gerüsten, Stühlen sammeln und Dreiecke markieren.
- Unterrichtsideen / Weitere Ideen: - **Modell nach Vorlage:** Leiter, Sägebock, Schaukel oder Verkehrsschild.
- Unterrichtsideen / Weitere Ideen: - **Brückenbau-Wettbewerb:** Welche Brücke aus Baukastenteilen trägt die meisten Gewichte?
- Unterrichtsideen / Weitere Ideen: - **Alternative Materialien:** Strebenprinzip mit Zahnstochern und Knete, Papierrollen oder Holzstäben (Selbst- und Sozialkompetenz 2010).

### werken/messen-anreissen.md

- Sachinfo „Anreißen“: **Anreißen** heißt: die Form oder Schnittlinie auf das Material zeichnen, bevor man schneidet oder sägt. Auf Papier, Karton und Holz nimmt man einen **gut gespitzten Bleistift** (hart, z. B. HB oder H), auf Stoff Schneiderkreide oder einen speziellen Markierstift. Je feiner die Linie, desto genauer wird das Werkstück.
- Sachinfo „Mit Schablonen anreißen“ (ersetzt): Eine **Schablone** ist eine feste Vorlage aus Pappe oder dünnem Sperrholz. Man legt sie auf, hält sie gut fest und fährt mit dem Bleistift am Rand entlang. Schablonen werden **sparsam** gelegt – am Rand des Materials, Formen dicht nebeneinander. In der Schuleingangsphase ist das Anreißen mit Schablone die wichtigste Technik.
- Sachinfo „Mit dem Stahlmaßstab messen“ (ersetzt): Der **Stahlmaßstab** ist ein Metalllineal, dessen Skala direkt bei **0 an der Kante** beginnt. Er ist gerade, verbiegt nicht und dient zugleich als Schneidlineal. In Klasse 1/2 wird in **cm**, ab Klasse 3/4 in **mm** gemessen (1 cm = 10 mm). Regeln:
- Sachinfo „Rechte Winkel anreißen“ (ersetzt): Auf Papier und Karton hilft das **Geodreieck** oder der **Flachwinkel**, auf Holz der **Anschlagwinkel**: Sein dicker Schenkel wird an die Bezugskante gedrückt, am dünnen Schenkel zieht man die Linie – sie steht dann genau rechtwinklig zur Kante.
- Versuche „Wer misst am genauesten?“: Alle messen dieselbe Leiste in mm. Ergebnisse an der Tafel sammeln: Warum gibt es Unterschiede? (Ablesen, Startpunkt, Bleistiftstrich)
- Versuche „Lichtspalt sehen“: Mehrere Holzklötze mit dem Anschlagwinkel prüfen und nach „winklig“ und „nicht winklig“ sortieren.
- Typische Fehler: - Ab der 1 statt ab der 0 messen.
- Typische Fehler: - Schräg von der Seite ablesen.
- Typische Fehler: - Mit stumpfem oder weichem Bleistift breite Linien ziehen.
- Typische Fehler: - Schablone mitten auf das Material legen und viel Abfall erzeugen.
- Unterrichtsideen / Weitere Ideen: - **Mess-Werkstatt:** Gegenstände im Raum in cm und mm messen und schätzen (Verbindung zu Mathe: Längen).
- Unterrichtsideen / Weitere Ideen: - **Schablonen-Puzzle:** Wer legt die meisten Formen auf ein Blatt?
- Unterrichtsideen / Weitere Ideen: - **Winkel-Detektive:** rechte Winkel im Werkraum suchen und prüfen.

### werken/planen-orientierungshilfen.md

- Sachinfo „Warum planen?“ (ersetzt): Bevor ein Werkstück entsteht, klären die Kinder: **Was soll es können?** (Verwendungszweck) – **Welches Material passt?** – **Welche Schritte in welcher Reihenfolge?** – **Welche Werkzeuge und Hilfsmittel?** Wer plant, verschwendet weniger Material und kann seine Arbeit selbst kontrollieren. In der Schuleingangsphase ordnen die Kinder vorgegebene Schritte mit Hilfe, bis Klasse 4 planen sie den Ablauf weitgehend selbstständig.
- Sachinfo „Die Orientierungshilfen“ (Tabelle Hilfe – Was zeigt sie? – Wann?, ersetzt): **Original** – das fertige Werkstück zum Anschauen und Anfassen – von Anfang an | **Methodische Reihe** – jedes Zwischenstadium als echtes Teil oder Foto nebeneinander, Schritt für Schritt – ab Klasse 1, auch digital | **Piktogramme** – kleine Bildzeichen für Tätigkeiten und Werkzeuge (schneiden, kleben, falzen) – ab Klasse 1 | **Arbeitsablaufplan** – Tabelle: Schritt – Tätigkeit – Werkzeug/Hilfsmittel – ab Klasse 2/3 | **technische Skizze** – Form und Maße eines Teils in einer Ansicht – lesen ab Klasse 1/2, selbst zeichnen in Klasse 3/4 | **Stückliste** – Tabelle aller Teile: Nummer, Anzahl, Benennung, Maße, Werkstoff – Klasse 3/4 (Holz)
- Sachinfo „Methodische Reihe“: Die Methodische Reihe ist die wichtigste Hilfe im Werkunterricht der Grundschule: Kinder sehen, wie das Werkstück nach Schritt 1, 2, 3 … aussehen muss, und vergleichen ihr eigenes Teil damit (**Selbstkontrolle**). Sie kann an der Tafel hängen, auf einem Tisch liegen oder als Fotostrecke auf dem Tablet gezeigt werden.
- Sachinfo „Technische Skizze“ (ersetzt): Eine einfache technische Skizze zeigt das Teil **in einer Ansicht** mit **Maßangaben** in mm (bei Holz) oder cm. Maßlinien enden mit Pfeilen, die Maßzahl steht über der Linie. Im Lehrplan 2026 ist das Lesen verbindlich, das eigene Erstellen in Klasse 3/4 fakultativ.
- Sachinfo „Stückliste“ (Beispieltabelle, ersetzt): Pos. 1 – 1 – Grundbrett – 200 × 80 × 18 – Kiefer | Pos. 2 – 2 – Seitenleiste – 80 × 20 × 10 – Kiefer | Pos. 3 – 4 – Nagel – 30 – Stahl
- Typische Fehler: - Sofort losarbeiten, ohne das Original genau anzusehen – dann fehlt später ein Teil.
- Typische Fehler: - Arbeitsschritte vertauschen (z. B. erst kleben, dann ausschneiden).
- Typische Fehler: - Maße aus der Skizze in der falschen Einheit übernehmen (cm statt mm).
- Unterrichtsideen / Weitere Ideen: - **Methodische Reihe selbst erstellen:** Kinder fotografieren ihre Zwischenstände und legen eine digitale Reihe an (MB).
- Unterrichtsideen / Weitere Ideen: - **Durcheinander-Reihe:** Zwischenstände vertauschen, Kinder bringen sie in die richtige Reihenfolge.
- Unterrichtsideen / Weitere Ideen: - **Piktogramm-Werkstatt:** eigene Bildzeichen für Tätigkeiten erfinden und als Arbeitsplan verwenden.
- Unterrichtsideen / Weitere Ideen: - **Vom Original zur Skizze:** ein einfaches Holzteil messen und skizzieren (Kl. 3/4).

### werken/praesentieren-bewerten.md

- Sachinfo „Präsentieren“ (ersetzt): Am Ende einer Werkaufgabe stellen die Kinder ihr Werkstück vor: **Was habe ich gebaut? Wie bin ich vorgegangen? Was war schwierig? Was würde ich anders machen?** Beim Präsentieren wird Fachsprache geübt (DS). Die Werkstücke werden **vergleichend betrachtet** – nicht um ein „bestes“ zu küren, sondern um verschiedene Lösungen zu entdecken und kreative Ideen wertzuschätzen.
- Sachinfo / Formen: - **Werkstück-Galerie:** Alle Werkstücke liegen aus, Kinder gehen herum und kleben Punkte oder schreiben Rückmeldungen.
- Typische Fehler: - Kriterien erst nach der Arbeit nennen.
- Typische Fehler: - Nur das fertige Produkt bewerten und den Arbeitsprozess übersehen.
- Typische Fehler: - Rückmeldungen wie „schön“ oder „doof“ ohne Begründung.
- Unterrichtsideen / Weitere Ideen: - **Kriterien gemeinsam finden:** Am Original überlegen, woran man ein gelungenes Werkstück erkennt.
- Unterrichtsideen / Weitere Ideen: - **Ausstellung** im Schulhaus oder beim Schulfest mit Werkstück-Kärtchen (Name, Werkstoff, Technik).
- Unterrichtsideen / Weitere Ideen: - **Fotoreportage** über den Arbeitsprozess als digitale Präsentation (MB).
### sachunterricht/ernaehrung.md (Getränke, Verbrauchsdatum, Elternbrief)

- Sachinfo „Was steckt in Getränken?“ (gekürzt): Die Werte für Fruchtsaftgetränk und Fruchtnektar sind jeweils der niedrigste Mindestanteil; er hängt von der Frucht ab. Ein Fruchtsaftgetränk aus Zitrusfrüchten enthält mindestens 6 %, aus anderen Früchten mindestens 10 %, aus Kernobst (Äpfel, Birnen) oder Trauben mindestens 30 % (Leitsätze für Erfrischungsgetränke). – Die Leitsätze wurden 2023 neu gefasst (BAnz AT 16.05.2024 B3); die aktuellen Werte waren nicht frei abrufbar.
- Sachinfo „So gelingt Ernährungsbildung“ (gekürzt): Familien essen unterschiedlich (zum Beispiel vegetarisch, halal, koscher, vegan). Keine Bewertung von Familien oder Körpern, keine Diäten oder Gewichtsthemen.

### sachunterricht/ernaehrung.md

- Sachinfo / Was der Körper braucht: Ausgewogene Ernährung liefert dem Körper **Energie** (Kohlenhydrate, Fette), **Baustoffe** (Eiweiß), **Schutzstoffe** (Vitamine, Mineralstoffe), **Ballaststoffe** und **Wasser**. Die DGE zeigt das außerdem im **Ernährungskreis**.
- Sachinfo / Lebensmittelkennzeichnung: Zutatenlisten, Nährwerttabelle, Bio-Siegel, Haltungsform-Kennzeichnung, Nutri-Score. Kinder lernen, einfache Angaben zu lesen. **Allergene** müssen gekennzeichnet sein.

### sachunterricht/feuer.md (Geschichte) / baeume.md (BWI 2022)

- feuer.md, Sachinfo „Die Feuerwehr“ (ersetzt): Zur Geschichte: Organisierte Löschmannschaften gab es schon früh (in Hamburg die „Wittkittel“ seit 1676). Als erste Freiwillige Feuerwehren in Deutschland gelten Meißen (1841) und Durlach (1846); die erste Berufsfeuerwehr entstand 1851 in Berlin.

### sachunterricht/feuer.md

- Unterrichtsideen / Weitere Ideen: - **Rauchwarnmelder-Check** zu Hause.
- Differenzierung / Hinweis: - Bei Kindern mit Brand-Erfahrung behutsam vorgehen.

### sachunterricht/haustiere.md (Züchter)

- Sachinfo „Woher bekomme ich mein Tier?“ (ersetzt): Hunde- und Katzenwelpen sollen frühestens mit acht Wochen von der Mutter getrennt werden – für Hunde schreibt das die Tierschutz-Hundeverordnung vor.

### sachunterricht/haustiere.md

- Steckbriefe: Besonders: eines der ältesten Haustiere, die nur zur Freude gehalten werden
- Typische Fehler: - Ein wedelnder Schwanz heißt immer „freundlich“ – auf den ganzen Körper achten: Ohren, Blick, Haltung.

### sachunterricht/deutschland.md (Region einordnen)

- Sachinfo „Die eigene Region einordnen“ (Satz; Links bleiben): Der Wohnort liegt in einem Landkreis oder einer kreisfreien Stadt, diese in einem Bundesland, das Bundesland in der Bundesrepublik Deutschland und Deutschland in Europa.

### sachunterricht/deutschland.md

- Unterrichtsideen: - **Bundesland-Steckbrief:** Jede Gruppe stellt ein Bundesland vor (Landeshauptstadt, Fluss, Sehenswürdigkeit).

### sachunterricht/milch / zaehne / lebensmittel-wertschaetzen / trinken / obst-gemuese (Sachinfo, Hinweise)

- milch.md (ersetzt): Bei Käse wie Emmentaler bilden aber Propionsäurebakterien das Gas (Kohlenstoffdioxid).
- zaehne.md (ersetzt): Zucker schadet den Zähnen vor allem, weil Bakterien im Zahnbelag daraus Säuren bilden.
- lebensmittel-wertschaetzen.md (ersetzt): Beim Aufschneiden reagieren Stoffe aus dem Fruchtfleisch mit Hilfe eines Enzyms mit dem Sauerstoff der Luft. Zitronensaft (Vitamin C, Säure) bremst das. Ein brauner Schnitz ist nicht verdorben.
- trinken.md (ersetzt): Für die Praxis: Hände waschen, Früchte und Kräuter gründlich waschen, Unverträglichkeiten vorher erfragen.
- obst-gemuese.md (ersetzt): Für die Praxis: Hände waschen, Milchunverträglichkeiten vorher erfragen, den Mixer bedienen Erwachsene.

### sachunterricht/zaehne.md

- Versuche / Zahnschmelz und Säure (Ei-Versuch) [[mat mes:16]]: Eierschale besteht aus Kalk, ähnlich wie Zahnschmelz. Ein hartgekochtes Ei über Nacht in Cola legen, ein zweites in Essig, ein drittes in Wasser (Vergleich). Am nächsten Tag vergleichen: verfärbt, angegriffen? Im Essig löst sich die Schale auf. Ergebnis: Säure greift Kalk an – und schadet dem Zahnschmelz.

### sachunterricht/lebensmittel-wertschaetzen.md

- Sachinfo / Was und wie viel werfen wir weg? [[zgt 1]]: - Die 78 kg der Landfibel sind vermutlich der ältere Wert für das Berichtsjahr 2020; das Lehrkräfteheft nennt für 2022 74,5 kg (siehe oben).

### sachunterricht/trinken.md

- Sachinfo / Wasser und Saft in der Leckerfibel [[lef 36, 38, 40]]: Die Leckerfibel nennt etwa einen Liter am Tag; das BZfE-Heft zählt sechs Getränkebausteine (siehe oben) – beides sind Orientierungswerte.

### sachunterricht/obst-gemuese.md

- Versuche / Geheimbotschaften auf Bananen [[lef 33]]: Mit einer Stecknadel oder einem Zahnstocher arbeiten; nach dem Versuch die Banane bald essen.

### sachunterricht/wiese.md

- Sachinfo „Lebensraum Wiese“ (ersetzt): Eine Wiese ist eine **Lebensgemeinschaft** aus Gräsern, Kräutern, Blumen und vielen Tieren. Sie entsteht durch regelmäßiges **Mähen oder Beweiden** – ohne den Menschen würden dort langsam Büsche und Bäume wachsen. Es gibt **Fettwiesen** (viele Nährstoffe, wenige Arten) und **Magerwiesen** (nährstoffarm, sehr artenreich). Eine **Blumenwiese** mit Margerite, Wiesen-Salbei, Klee, Hahnenfuß und Glockenblume bietet Nahrung für Insekten.
- Sachinfo „Stockwerke der Wiese“: **Boden:** Regenwurm, Ameisen, Maulwurf
- Sachinfo „Typische Wiesenpflanzen“: Gräser (Knäuelgras, Wiesen-Fuchsschwanz), Wiesen-Schaumkraut, Löwenzahn, Gänseblümchen, Spitzwegerich, Weißklee, Rotklee, Margerite, Hahnenfuß, Wiesen-Flockenblume. Viele sind **Nahrungspflanzen** für Raupen.
- Sachinfo „Bedeutung und Gefährdung“ (ersetzt): Wiesen sind Futter für Nutztiere, Lebensraum für **Insekten** und Vögel, speichern Wasser und schützen den Boden. Blühende, selten gemähte Wiesen sind besonders artenreich – doch sie sind seltener geworden: durch **intensive Düngung**, **frühes Mähen** und **Bebauung**. Naturnahe Pflege (**ein- bis zweimal im Jahr mähen**, Randstreifen stehen lassen) hilft Insekten. Auch ein **Rasen** im Garten kann zur Blumenwiese werden.
- Sachinfo „Verhaltensregeln“ (ersetzt): Beim Erkunden Pflanzen und Tiere **nicht unnötig stören**: auf den Wegen bleiben, Pflanzen nicht ausreißen, Tiere nur kurz in Becherlupen beobachten und wieder freilassen. Im Frühjahr nicht in Wiesen gehen, in denen **Wildtiere** brüten. **Zecken beachten** (lange Kleidung, danach absuchen) und Kinder mit **Allergien** schützen.

### arten/tpw/pflanzen.md (Besenheide)

- Steckbrief Besenheide, „Mehr“ (gekürzt): Sie blüht spät im Jahr (August bis Oktober), wenn sonst wenig blüht – darum ist sie eine wichtige Insektenweide. Das Buch nennt hier Mai bis Juli; das ist ein Fehler, nach botanischen Floren blüht die Besenheide im Spätsommer und Herbst.

### sachunterricht/Nachprüfung gwf/htf/wb/tiw/zgt/bfrsol (PDFs jetzt lesbar)

- gewaesser.md Sicherheit: Hände waschen nach Wasserkontakt, Rettungsregeln besprechen; Gewässer nur mit Aufsicht erkunden, rutschige Ufer meiden.
- wasservoegel.md Sicherheit: Ufer nicht betreten.
- haustiere.md: Leinenpflicht … je nach Bundesland verschieden geregelt.

## Sachinfos ganz ohne Beleg und ohne Marke (21.12.2026)

Bei 32 von 206 Themen hatte die Sachinfo weder eine Quelle noch die Marke „ohne Beleg“ (23 Sachunterricht, 7 Werken, 2 Deutsch). Alle 32 sind bearbeitet:
belegt mit Lehrplänen (neu: `lpslsa26`, `lpsth26`, `lpsth15`, `prsu13`), Heften, vorhandenen Werken und 70+ neuen Webquellen (DWD, IQWiG, DGUV, bpb, StVO/StVZO, LEIFIphysik, PTB, DPMA, Statistikämter …);
der Rest ist mit `[[ohne Beleg]]` markiert (nichts gestrichen, weil sonst ganze Abschnitte fehlen würden). `tools/quellen_pruefen.py` meldet den Fall künftig.

Die Webquellen wurden über die Textauszüge der Suche geprüft, nicht auf der ganzen Seite; vollständiger nachgelesen sind nur DGUV 204-008 (bis S. 75) und die StVO (§§ 2–39).

**Inhaltlich berichtigt** (alter Wortlaut in der Git-Geschichte):
- Erste Hilfe: Schürfwunden in der Schule nicht auswaschen/desinfizieren (vorher: mit Wasser reinigen); große Verbrennungen nicht kühlen (vorher: „nur kühlen“); kleine Verbrennung handwarm, höchstens 10 Min. (BIÖG) – das DRK nennt abweichend kühles Wasser, mindestens 20 Min.; Fragen der Leitstelle nach DGUV.
- Hessen: 6 statt 5 kreisfreie Städte (Hanau seit 2026). Sachsen-Anhalt: größte Stadt ist Magdeburg, nicht Halle.
- Skelett: etwa 210 statt 206 Knochen (IQWiG); Knie ist ein Dreh-Scharniergelenk. Pubertät: Beginn etwa 9. bzw. 11. Lebensjahr (IQWiG).
- Schulweg: Sichtweiten „25 m / über 100 m“ ohne Quelle entfernt; Gehen ohne Gehweg nach § 25 StVO. Fahrrad: Rückstrahler nach § 67 StVZO, Verkehrszeichen nach § 39 StVO.
- Erfindungen: Goebel als Erfinder der Glühlampe entfernt (widerlegte Legende); Watt hat die Dampfmaschine verbessert, nicht erfunden. Energie: Kernkraftwerke sind abgeschaltet.

### Zweite Runde (21.12.2026): weitere Belege für die markierten Stellen

In 21 der 32 Themen Quellen ergänzt (Belege in den 32 Sachinfos: 226 → 305). Die Zahl der Marken sinkt nur von 233 auf 225, weil bisher ganz markierte Absätze und Abschnitte aufgeteilt wurden: Belegtes trägt jetzt die Quelle, die Marke steht nur noch am unbelegten Rest.
Auch hier gilt: Webquellen über Textauszüge der Suche geprüft, nicht auf der ganzen Seite. DGUV 204-008 zusätzlich S. 80–127 ausgewertet.

**Inhaltlich berichtigt:**
- Wetter: Cumulus sind Haufen-/Schönwetterwolken, keine „Schäfchenwolken“; Cirrus heißt Federwolke, nicht Schleierwolke (Schleier = Cirrostratus, DWD). Auch im Wortschatz geändert.
- Sachsen-Anhalt: Landschaften nach Himmelsrichtungen geordnet (Fläming im Osten, Harz im Westen). Hessen: Welterbe Mathildenhöhe Darmstadt ergänzt.  Salziger See gestrichen (seit Ende des 19. Jh. weitgehend trockengelegt; aus dem Gedächtnis, ohne Quelle).
- Erste Hilfe: Verdacht auf Knochenbruch: beruhigen, nicht bewegen, 112. Schulweg: am Zebrastreifen warten, bis das Auto angehalten hat.
- Mobbing: „über längere Zeit“, durch eine oder mehrere Personen. Schwangerschaft: 40 Wochen.

**Noch offen (Stand Runde 2):** v. a. Demokratie, Magnetismus, Kompass, Medien, Ortsgeschichte, Lebensgeschichte, Beschreiben, Brief und Werken (Programmieren, Kleisterpapier, Seilwinde/Kran, Getriebe). Danach: 164 Abschnitte ohne Quelle und ohne Marke in 60 anderen Themen.

### Dritte Runde (21.12.2026): Demokratie, Magnetismus, Kompass, Medien

Belege in den 32 Sachinfos: 305 → 332, Marken 225 → 221. Webquellen wieder über Textauszüge der Suche geprüft.

**Inhaltlich berichtigt/ergänzt:**
- Magnetismus: Verschluckte Magnete – Gefahr genau benannt (zwei Magnete oder Magnet + Metall) und Notruf ergänzt; Herzschrittmacher nach Herzstiftung (nicht direkt auflegen); Eisen schirmt ab.
- Medien: Altersfreigaben sind keine pädagogische Empfehlung; Bildschirmpause beim Essen und eine Stunde vor dem Schlafen.
- Demokratie: Wahlalter 16 mit Thüringen und Sachsen-Anhalt (Kommunalwahl, Stand 2021); DDR als Diktatur und friedliche Revolution ausgeführt.
- Kompass: Polarstern über den Großen Wagen finden; Einnorden mit Anlegekante.

### Vierte Runde (21.12.2026): 164 Abschnitte ohne Quelle und ohne Marke in 60 Themen

Kein Abschnitt steht mehr ohne Quelle und ohne Marke da. Ausnahme: drei reine Verweis-Abschnitte (Deutschland, Gewässer, Comics/Bilderbücher).
- **Mit Quellen bearbeitet (8 Themen):** Sonnensystem, Insekten/Bienen, Vögel, Zähne, Wasser, Internet, Körper/Sinne, Müll.
- **Nur markiert, Quellensuche steht aus (52 Themen):** alle übrigen; `[[ohne Beleg]]` an der Abschnittsüberschrift.

Stand über alle Sachinfos: 4306 Belege, 392 Marken.

**Inhaltlich berichtigt:** Amsel ist Teilzieher, kein reiner Standvogel (NABU); am Schwanz sitzen Steuer-, keine Schwungfedern; Bienenvolk bis zu 60 000 (NABU); blaues Glas zu Grün; Sigmund Jähn stammt aus dem sächsischen Vogtland (Thüringer Bezug gestrichen, ohne Quelle).

### Fünfte Runde (21.12.2026): nicht zitierfähige Quellen ersetzt, 13 Sachunterrichtsthemen belegt

Belege in allen Sachinfos: 4927 → 5059, Marken 392 → 380 (neu gezählt ohne Materialverweise).

**Ersetzt bzw. entfernt (12 Quellen):** Vorlesungsfolien Uni Hohenheim, Buchrezension zu Haarmann, Planet Wissen (Buchdruck, Eisenbahn),
Thüringer Tourismus GmbH (3), NABU-Kindergruppe, „Mülltrennung wirkt“ (3), derklassenrat.de.
Dafür: Waldbaum- und Landfibel, Bienenlexikon, Deutsches Museum, Denkmalpflege in Baden-Württemberg, Landesmuseum Halle, Deutsche Nationalbibliothek,
Thüringer Landesamt für Statistik, UNESCO-Kommission, Lexikon der Biologie, Umweltbundesamt, Fördermagazin 1/2024. Zwei Adressen berichtigt (DWD, HanisauLand).

**Belegt (13 Themen):** Bäume, Stoffe, Schall, Schwimmen/Sinken, Berufe, Konsum/Werbung, Fotosynthese, Wald, Wiese, Pläne/Karten, Früher/Heute, Klassengemeinschaft, Mein Körper –
vor allem mit Perspektivrahmen, Lehrplänen, BMLEH-Fibeln und Heften; Webquellen wieder über Textauszüge der Suche geprüft.

**Inhaltlich berichtigt:**
- Berufe: Bürgergeld → Grundsicherung für Arbeitsuchende (seit 1. Juli 2026, BMAS).
- Schall: Risiko ab etwa 80 bis 85 Dezibel (IQWiG), vorher „über 85“.
- Früher/Heute: Schulpflicht in Preußen 1717 nur ein erster Versuch, noch 1794 weit von der Durchsetzung entfernt.
- Karten: Farben auf physischen Karten zeigen die Höhe; „Grün = Wiese, Wald“ war falsch.
- Stoffe: Eisen rostet (vorher „manche Metalle“). Wiese: Schichten nach BfN/NABU.
- Rennsteig 169 km. Dampfmaschine: Watt-Patent 1769, 60 % weniger Brennstoff; Hinweis auf die Eisenbahn ohne neue Quelle gestrichen.
- Fahrzeugbau: „über Rundhölzer gerollt“ und die Ausbreitung nach Indien/China gestrichen (keine zitierfähige Quelle).

**Ältere Quellen, die noch zu prüfen sind:** Planet Wissen (Wolle), wissen.de (Weberei), Stuttgarter Zeitung (Vögel auf Euroscheinen), visit.brussels, dezeen, designingbuildings.co.uk (EU-Gebäude).

### Sechste Runde (21.12.2026): Deutsch

16 Themen mit Bildungsstandards 2022 (neu: `kmkdp22`), Lehrplänen Sachsen-Anhalt und Thüringen, Scheerer-Neumann, Spinner und Heften belegt, alle am Volltext geprüft (keine Websuche).
Vorlesen: Satz „95 Prozent aller Wörter“ (ohne Quelle) durch eine belegte Aussage aus Fördermagazin 4/2024 ersetzt.
Mathe: neun Überschriften ohne Inhalt entfernt (darunter stand nur noch ein Merksatz); drei doppelte Merksätze gestrichen, einer belegt.

Stand über alle Sachinfos: 5175 Belege, 356 Marken.

**Noch offen:** Werken (z. B. Kraftwerk, Feilen, Schaltzeichen, Webgeräte), Mathe (z. B. Geodreieck, Körper), Reste in Beschreiben, Brief, Sagen, Märchen-Gattung, Orts- und Lebensgeschichte sowie einzelne Unterrichtstipps.

### Siebte Runde (21.12.2026): alte Quellen, Werken, Mathe

**Sechs ältere Quellen ersetzt:** Stuttgarter Zeitung, visit.brussels, designingbuildings.co.uk, dezeen, Planet Wissen, wissen.de.
Dafür: LBV, NABU, „Tiere und Pflanzen am Wasser“, Amt für Veröffentlichungen der EU, EU-Kommission, Rat der EU, BZL, LAVES, LWL, Lexikon der Biologie, Deutsches Museum, LVR-Industriemuseum.

**Belegt:** Kraftwerk, Strom sparen, Weben, Filzen, Feilen, Papierschöpfen (Heft gs-95 am Volltext), Getriebe, Roboterspiel, Programmierumgebungen, Körper, Zuordnungen.
Webquellen sind über Textauszüge der Suche geprüft (NABU und LBV über die Seite selbst), Hefte und Lehrpläne am Volltext.

**Inhaltlich berichtigt:**
- Schafschur: Mitte Mai bis Ende Juni (BZL, LAVES), vorher „April bis Mitte Juni“.
- Berlaymont: „1967 fertig“ → „in den 1960er-Jahren gebaut“ (die EU-Quellen nennen 1967 und 1968).

**Gestrichen (alter Wortlaut):**
- Geld: „Farben: die vertraute Farbe jedes Scheins bleibt erhalten.“ samt Farbspalte der neuen Scheine (grau, rot, blau, orange, grün, gelb); Berlaymont „kreuzförmig mit vier Flügeln, 14 Stockwerke“.
- Vögel: „alle sechs Vogelarten brüten auch in Deutschland“; Mauerläufer „im Winter auch tiefere Lagen“; Bienenfresser „zum Beispiel am Kaiserstuhl“; Säbelschnäbler „Wattenmeer …, vor allem an der Nordsee“.
- Fasern/Filzen: „das geschorene Fell heißt Vlies“; „Die Außenschicht des Wollhaars ist schuppig“.
- Weben: „Holzrahmen mit Nägeln oder Kerben“; „Schulwebrahmen (z. B. mit Litzenstab …)“.
- Fahrzeugbau: „Später entstand das leichtere Speichenrad, noch später Räder mit Eisenreifen, Gummi und Luftreifen“ (Luftreifen jetzt nach DPMA); „Das Fahrzeug ist stabil gebaut (Streben, Zweilochverschraubung, Platten)“; Wortschatz Rundholz, Speichenrad.
- Kraftwerk: „Kühlschranktür schnell schließen“. Holz: „luftgetrocknet oder in Trockenkammern getrocknet, sonst verzieht es sich und schimmelt“.
- Programmieren: MakeCode („kostenlos im Browser“); „In Thüringen hat die Landesmedienanstalt (TLM) Grundschullehrkräfte im Programmieren mit dem Minicomputer Calliope mini fortgebildet“.
- Roboterspiel: „Saug- und Mähroboter, Roboterarme in Fabriken, automatische Kassen, Pakete sortierende Anlagen“.
- Körper: Kegel „1 Kante, 1 Spitze“. Teilbarkeit: Abschnitt „Warum interessant?“ und „Teiler treten immer paarweise auf“.
- Geodreieck: „Geodreieck richtig nutzen“ (Parallelen und rechte Winkel stehen darunter schon mit Beleg; weggefallen sind Nullpunkt und Winkelmessen).

Stand über alle Sachinfos: 5237 Belege, 331 Marken.

**Noch offen, noch nicht im Netz gesucht:** Falten/Falzen (Faltlinien, Grundformen, Falzbein), Fördertechnik (Seilwinde, Sperrrad, Kran-Tabelle, Treträder), Baugruppen des Fahrzeugs, Flussdiagramm-Symbole, Aussehen der Schaltzeichen, Pyramide.
Danach Reste in Deutsch und Sachunterricht.

### Achte Runde (21.12.2026): Rest Werken, Pyramide, Teile des Sachunterrichts

**Belegt:** Falten/Falzen (Falzbein, Faltlinien, Origami), Fördertechnik (Seilwinde, Kran, Baustelle, Geschichte), Fahrzeug (Fahrgestell, Deichsel, Achsschenkellenkung), Flussdiagramm, Pyramide,
Hessen, Sachsen-Anhalt, Thüringen (Wappen, Nachbarländer, Landkreise, Himmelsscheibe), Sinne, Insekten, Energie, Strom, Notrufnummern, Verkehrszeichen; dazu viele Wortschatz-Zeilen derselben Themen.
Webquellen nur über Textauszüge der Suche geprüft; Fachbücher und Lehrpläne am Volltext.

**Inhaltlich berichtigt:**
- Faltlinien: „Bergfalte Strich-Punkt“ gilt nicht überall; Spektrum nennt durchgezogen für Berg- und gestrichelt für Talfalten.
- Sinne: „je nach Einteilung 8 bis über 20“ → „mehr als zehn“ (dasGehirn.info).
- Energie: „Fast alle Energie auf der Erde stammt ursprünglich von der Sonne“ → drei Quellen der erneuerbaren Energien (LEIFIphysik).

**Gestrichen bzw. gekürzt (alter Wortlaut):**
- Falten: „Bei Karton wird die Faltlinie vorher mit dem Falzbein entlang eines Lineals vorgerillt“; Falzbein „flacher Stab aus Knochen, Kunststoff oder Holz …, hinterlässt keine Glanzstellen, wenn man ein Blatt Papier dazwischen legt“.
- Kran-Tabelle: Zeilen Turm, Ausleger, Laufkatze (jetzt im Text), „Seil, Rolle, Haken“; Turm „Streben machen ihn stabil“.
- Fördertechnik, Geschichte: „Im Mittelalter halfen Tretradkräne beim Bau von Domen und Burgen“ (jetzt Kölner Dom).
- Sinne: Tasten „Berührung, Druck, Vibration“; „Schmerzsensoren in fast allen Körpergeweben“; Interozeption „Atmung, Harndrang“.
- Insekten: Libellen als Beispiel für unvollständige Verwandlung. Energie: Kernenergie „Uran“. Hessen: „größter Flughafen Deutschlands“ → „großer Flughafen“.

Stand über alle Sachinfos: 5309 Belege, 308 Marken.

**Noch offen:** Schaltzeichen-Tabelle (SUPRA und LEIFIphysik zeigen die Symbole nur als Bild), Aufgaben der Kran- und Fahrzeugteile, Sperrrad; Städte, Flüsse und Sehenswürdigkeiten der drei Länder;
im Sachunterricht u. a. Internet, Müll, Vögel, Wetter, Zähne, Zeit, Skelett, Schwimmen; in Deutsch Beschreiben, Brief, Sagen, Märchen als Gattung, Gedichte.

### Neunte Runde (21.12.2026): Deutsch-Gattungen und Schreibformen, weitere Teile des Sachunterrichts

**Belegt:** Beschreiben, Brief und E-Mail, Fabeln, Sagen, Märchen als Gattung, Gedichte (Vers, Strophe, Reim, Rhythmus, Vortrag), Einzelstellen in Anlaute, Erzählung, Kinderbuch, Lesenlernen, Szenisches Spiel;
Zähne (Aufbau, Zahnwechsel, KAI), Wetter (Federwolke, Nebel), Müll (Recycling, Meer, Export), Internet (Aufbau, Altersgrenzen, Prüfen), Vögel (Ei, Orientierung), Erde und Sonne (Tag, Jahr, Jahreszeiten, Sonnenfinsternis), Sommerzeit, Thüringen (Flüsse, Stauseen), Sachsen-Anhalt (Wein, Romanik); dazu viele Wortschatz-Zeilen.
Webquellen nur über Textauszüge der Suche geprüft; Hefte, Lehrpläne und Fachbücher am Volltext. Heft-Themen ergänzt: gm-74 S. 12 `beschreiben`, fm-2024-3 S. 2 `internet`.

**Inhaltlich berichtigt:**
- Internet: „Viele Messenger sind erst ab 13 bzw. 16 Jahren erlaubt“ → WhatsApp und TikTok ab 13, bis 18 nur mit Zustimmung der Eltern (Internet-ABC; ältere Seiten von klicksafe und bpb nennen für WhatsApp noch 16).
- Gedichte: Rhythmus „Wechsel von betonten und unbetonten Silben“ (das ist das Metrum) → „entsteht aus Betonung, Tempo und Pausen“.
- Märchen: Zahlen „3, 7 und 12“ → „3 und 7“.
- Müll: Reihenfolge „… recyceln – entsorgen“ → fünf Stufen der Abfallhierarchie.

**Gestrichen bzw. gekürzt (alter Wortlaut):**
- Fabel: „Löwe = mächtig“ als Beispiel; „Aufbau: Ausgangssituation – Rede und Gegenrede – überraschende Lösung – Lehre“ (jetzt Konflikt, Wendepunkt, Lehre nach gd-82), samt der drei Wortschatz-Zeilen.
- Märchen: Michael Ende als Autor von Kunstmärchen; „Märchen gibt es in allen Kulturen“; „Mut, Angst, Neid, Freundschaft und Gerechtigkeit. Sie können Kindern helfen, eigene Gefühle zu erkennen“.
- Beschreiben: „(Fundsache, Fundbüro-Zettel, Lieblingsspielzeug, Steckbrief)“; „von oben nach unten oder vom Auffälligen zum Detail“; „markante Punkte“; „Satzanfänge variieren“; Beispieladjektive; „genaue Mengen und Maße“.
- Brief: „Ein Brief an Oma klingt anders als eine Bewerbung …“; „Textsortenwissen heißt, die Wirkung der Sprache zu steuern“ (samt Wortschatz-Zeile).
- Gedichte: „gewinnen dabei Sprachgefühl, Wortschatz und Ausdruck“. Kinderbuch: Büchertauschbörsen.
- Zähne: Eckzähne „festhalten, reißen“; KAI „insgesamt etwa 2–3 Minuten“. Internet: „Datum, Beweisbild“; Kindersuchmaschine Helles Köpfchen (steht weiter in der Linkliste).
- Müll weltweit: „Müll in Entwicklungsländern, Wegwerfkultur … globale Folgen“. Erde: „In etwa 365 Tagen“. Weltbild: „Thüringen nennt beide im Lehrplan“ (stimmt für den Lehrplan 2015, S. 18; für die Sachinfo entbehrlich).

Stand über alle Sachinfos: 5407 Belege, 280 Marken.

**Noch offen:** Skelett (eine Suche schlug fehl), Definition Klima/Klimawandel, Weltbilder und Raumfahrt, Körperbau der Vögel, Vogelporträts, Sagen in Sachsen-Anhalt, Städte und Sehenswürdigkeiten der drei Länder, Konsum und Werbung, Mediennutzung,
Wasser, Stoffe, Schwimmen, Magnetismus, Luft, Hebel, Kompass, Karten und weitere Einzelstellen.

### Zehnte Runde (21.12.2026): große Werke für ganze Themen im Sachunterricht

**Neue zusammenhängende Quellen:** Spiralcurricula der Deutschen Telekom Stiftung zu Schwimmen und Sinken (2017), Kräfte und Gleichgewicht (2021) und Magnetismus (2020); „Hessen ist …“ (Hessische Landesregierung 2022); UBA „Rund um das Trinkwasser“ jetzt mit Seitenzahlen.
Kleinere Schriften: Kartenlesen (LVermGeo Rheinland-Pfalz, LGL Baden-Württemberg), Luft (SUPRA, SINUS/Wodzinski, Uni Münster KoViU, Stiftung Kinder forschen), DLR „Unser Sonnensystem“, Statistisches Monatsheft Thüringen 7/2026. Mehr genutzt: `bpbep`, `dvrkv`, `uiukw`, `gvs`, `tpw`, `laf`.

**Belegt:** Schwimmen und Sinken, Hebel, Magnetismus, Luft, Wasser, Kompass, Karten, Konsum und Werbung, Demokratie, Wetter und Klima, Energie, Weltbilder und Raumfahrt, Schulweg, Wiese, Hessen, Thüringen (Teile).

**Noch am Original nachzusehen:** Die Online-PDFs lassen sich in der Arbeitsumgebung nicht laden. Offen sind deshalb:
- ob gedruckte Seite und PDF-Seite übereinstimmen (`versatz` steht überall auf 0) bei `moelsw`, `moelkg`, `hesist`, `ubatw`;
- genauer Titel der Handreichung `wodz`; Vornamen der Autorinnen und Autoren der drei Spiralcurricula (im Verzeichnis steht vorerst die Stiftung);
- Seitenzahlen zu `moelmg` (vorerst ohne Seite).

**Geändert bzw. gekürzt (alter Wortlaut):**
- Schwimmen, Wortschatz: „Ein als Boot geformter Knetklumpen schwimmt …“ bleibt markiert; „Metall, Stein und Glas sinken (als Klumpen)“ → über die Dichte erklärt.
- Hebel: „Alle erleichtern … spart aber keine Energie“ (Wortschatz) → „weniger Kraft, dafür ein längerer Weg“.
- Demokratie, Wortschatz Diktatur: „in der Menschen ihre Meinung nicht frei sagen dürfen“ → „keine freien Wahlen, keine Meinungsfreiheit“.
- Wetter: „über viele Jahre (Jahrzehnte)“ → „mindestens 30 Jahre“.
- Energie: „Stoßlüften statt Kipp-Fenster“ → „kurz lüften“.
- Konsum: Grundbedürfnisse „Sicherheit, Gesundheit, Zuneigung“ → Liste aus „Geld verstehen“ S. 7. Schulweg: „Reden“ als Ablenkung.
- Hessen: Weltnaturerbe „alte“ Buchenwälder → Buchenwälder.

Stand über alle Sachinfos: 5462 Belege, 272 Marken.

### Elfte Runde (21.12.2026): Zitate der zehnten Runde am Original, dazu Sachsen-Anhalt, Skelett, Vögel, Ort, Erfindungen

**Am Volltext geprüft (PDFs von Moritz):** `moelsw`, `moelkg`, `moelmg`, `hesist`, `ubatw`, `wodz`. 37 Seitenlinks auf Zielseite und Inhalt geprüft. Namen, Titel, Umfang und Seitenversatz nachgetragen (`moelkg` +2; `moelmg` und `hesist` mit `seitenkarte`, weil Leerblätter bzw. Doppelseiten).
**Berichtigt:** Wasserhärte S. 6 → S. 8, 50. Offene Punkte der zehnten Runde sind damit erledigt.
**Entfallen:** `suplu`, `msluft`, `skfluft` – die Aussagen zur Luft trägt jetzt allein `wodz` (S. 10, 33–34).

**Neue Quellen (nur über Textauszüge der Suche bzw. des Abrufs geprüft):** `anlvoe`, `bwvog`, `bzgahalt`, `gvske`, `gvgel`, `gvmus`, `lsalk`, `lsawill`, `denkakt`, `draeg21`, `iflort`, `nileben`, `musham`, `goeerf`, `goetel`, `bpbhw`, `bpbind`. Bei `lsalk` ist die Umrechnung auf PDF-Doppelseiten angenommen, bei `denkakt`, `draeg21`, `musham` der Versatz 0 – am Original nachsehen.

**Geändert bzw. gestrichen (alter Wortlaut):**
- Skelett: Ranzen „höchstens ca. 10 bis 12 %“ → 10 % (BZgA). Drehgelenk „(Hals)“ → zwischen Elle und Speiche. Oberschenkelknochen „der längste und stärkste“ → der größte. Wortschatz Knochen: „ein Erwachsener hat etwa 210“ (steht weiter in der Sachinfo).
- Hebel: „Gebt mir einen festen Punkt, und ich hebe die Welt aus den Angeln.“ → Archimedes und die schweren Steine.
- Magnetismus: „Gold oder Silber“; „durch Papier, Holz, Glas, Wasser …“; Türschließer.
- Luft: aufgeblasener Ballon auf der Balkenwaage → Fußball leer und aufgepumpt; „Drachen“; Rauchen als Ursache (Wortschatz).
- Kompass: „flach halten“, „Kompassdose drehen, bis N oben ist“ (Sachinfo).
- Schwimmen: „Kork“, „Stein oder Glas“ als Beispiele; Wortschatz „Ein als Boot geformter Knetklumpen …“.
- Vögel: „Insektensterben“ als Ursache (Sachinfo), „ohne Salz, sauber“ beim Winterfutter; „Vögel leben fast überall: Wald, Garten, Stadt, Gewässer“.
- Früher und heute: „spielten gemeinsam auf der Straße“, „Kreisel“. Ortsgeschichte: Endung „-rode“; „Erhalten ist oft teuer, aber wertvoll“; „z. B. an Verfolgte der NS-Zeit“ (Sachinfo).
- Sachsen-Anhalt: „Weizen“; „Auenwälder an der Elbe“. Berufe: Handwerk und Industrie neu erklärt.

Stand über alle Sachinfos: 5544 Belege, 241 Marken.

### Nachtrag zur elften Runde (21.12.2026): tote Links ersetzt

Moritz meldete zwei Fehler. Im Browser nachgesehen: Das Landesportal Sachsen-Anhalt ist umgezogen, alte `fileadmin`-Adressen und Unterseiten sind gelöscht. **WebFetch liefert auch gelöschte Seiten aus dem Zwischenspeicher – neue Adressen deshalb immer live im Browser öffnen, bevor sie eingetragen werden.**
- `lsalk` (Broschüre 2017, gelöscht) → `lsakr`, `lsagesch` (Landesportal), `lsamal` (Statistisches Landesamt 2019, Versatz 2), `lsawein`. Entfallen, weil nur dort belegt: Zuckerfabrik Klein Wanzleben; Otto I. „912 in Wallhausen geboren“.
- `lsawb` → `lsawill`; neue Adressen für `lsakk`, `lsawill`, `lsahoh`, `bwvog`, `nileben` (DOI).
- `draeg21` (NiBiS, gelöscht) → `draeg23` (Aufsatz desselben Autors, Universitätsverlag Kiel 2023, S. 177–193).
- `iflort` (Nationalatlas, gelöscht) entfällt; -dorf/-hausen wieder „ohne Beleg“.
- Nicht prüfbar (Server antwortet hier nicht): `lglkar`, `dlrmis`. `draeg23` zeigt automatischen Browsern eine Zugangsprüfung.

### Zweiter Nachtrag (21.12.2026): neun Quellen am Original geprüft

Moritz hat die Dateien hochgeladen. Vollständig im Text nachgesehen und auf genaue Seiten umgestellt: `anlvoe`, `bzgahalt`, `denkakt`, `draeg23`, `dlrmis`, `lglkar`, `lsamal`, `lsawill`, `musham`.
- **Versatz:** `musham` 2 (vorher falsch 0), `dlrmis` 2, `lsamal` 2, `draeg23` −176, übrige 0. `anlvoe` zählt ab dem Aktionsteil „A 1_1 …“; dort gelten die PDF-Seiten.
- **Berichtigt:** Der Arendsee ist nicht der größte See des Landes (so das Landesportal), sondern der sechstgrößte; der größte ist der Geiseltalsee mit 1 853 ha. Bode 161 statt 166 km. Beides nach den Tabellen des Statistischen Landesamts (neu: `lsageb`, live geöffnet); `lsamal` S. 13 nennt die Goitzsche ebenfalls als zweitgrößten See.
- **Neu belegt:** Gefieder, Vogel (Körperbau), naturnahe Gärten (`anlvoe`); Übung der Muskeln, Sitzen unterbrechen (`bzgahalt`); kulturelles Erbe (`denkakt` 22); Hexentanzplatz (`lsamal` 22); Draufsicht, Kompassdose (`lglkar`).
- **Geändert (alter Wortlaut):** „Durch Training werden Muskeln stärker.“ „Zeugnisse der Vergangenheit, für die Kinder Verantwortung erleben.“ „Kompassdose: Man dreht sie, bis N oben ist.“
- **Titelangaben berichtigt:** `bzgahalt` „vorbeugen“ statt „vermeiden“; `dlrmis` mit Autorin und Jahr; `lglkar` 4. Aufl. 2024.

**Im Leser der App:** `wodz`, `hesist`, `ubatw`, `moelmg`, `moelkg`, `moelsw` liegen jetzt als Lesefassung im Dateien-Repo.

Stand über alle Sachinfos: 5546 Belege, 241 Marken.

## Linkprüfung (21.12.2026)

Neun weitere PDFs liegen im Datei-Repo und öffnen im eingebauten Leser: anlvoe, denkakt, bzgahalt, musham, lsamal, lsawill, lglkar, dlrmis, draeg23.

Live im Browser geöffnet: fast alle PDFs außerhalb von dzlm.de (ca. 170), dazu Stichproben. **Nicht geprüft:** ca. 185 PDFs auf dzlm.de (Stichprobe von 9 in Ordnung), 3 PDFs auf shop.bioeg.de, ca. 430 Webseiten. Dafür: `python3 tools/links_pruefen.py` am eigenen Rechner.

Unklar (Sperre oder keine Antwort, nicht als tot gewertet): shop.duden.de (2), verwaltungsportal.hessen.de, zobodat.at, bmv.de Verkehrs-ABC, dlr.de ErdeMond_07 und UnserSonnensystem_08, ptb.de mst06, kinderundjugendmedien.de.

| Tote Quelle | Ersatz |
|---|---|
| selter04, dmkt77, dmkt88, kmbwte, lio | gleiche Quelle, neue Adresse; kmbwte jetzt seitengenau (S. 1–3 am Original gelesen) |
| nlpgez | Faltblatt „Phänomen Gezeiten“ (Ausgabe 2025) |
| nabbr | lnvbr, S. 10–11. Alt: „Blütenschicht: Schmetterlinge, Wildbienen, Schwebfliegen, Käfer, Honigbienen“ – Honigbienen stehen dort nicht, dafür Hummeln |
| nabbox | anlsch |
| lbsmae | lhmae |
| lbsvor | lhvor, lfbbes. Alt: „richtige Reihenfolge mit Wörtern wie zuerst, dann, danach, anschließend“; „keine Gefühle, keine eigene Meinung“ |
| lbslyr | lhged, lhrhy. Alt: „meist kurz … sagt viel mit wenigen Worten“; „Rhythmus: entsteht aus Betonung, Tempo und Pausen“ |

### Vollständiger Lauf (22.12.2026, tools/links_pruefen.py einmalig über GitHub Actions)

798 Adressen: 749 in Ordnung, 5 tot, 44 vom Skript nicht klärbar. Damit sind auch dzlm.de, bioeg.de und alle Webseiten geprüft.

| Weg | Ersatz |
|---|---|
| gubma | pwbuch |
| dpmafr | spfahr |
| lvrkett | braunsd |
| unsom15 | unnsom |
| duhiiii | duhvier (gleiches Museum) |
| bfnwi (Domain abgeschaltet) | hewies S. 2–3. Alt: „eigenes Kleinklima“; „dicht am Boden ist es meist feucht, schattig und windstill“ – „windstill“ ist nicht belegt, gestrichen |
| nabins (NABU-Neubau: Zugriff nicht erlaubt) | lhins |
| gsv13 (die-grundschrift.de nicht erreichbar) | PDF liegt im Repo, nur die Adresse im Literaturverzeichnis entfernt |

Im Browser nachgesehen und in Ordnung: giprim, thbwipm, bwi22, brgg, goetel, goeerf, dbswo.
Zurzeit nicht erreichbar, Quelle bleibt: csubin (Universität sperrt bis Anfang Januar 2027), maaaeg (Server aus, zusätzlich mactaeg).
Von hier nicht prüfbar (Server antwortet nicht oder lehnt ab): gesetze-im-internet.de, base.bund.de, bmi.bund.de, bmv.de, ptb.de, herzstiftung.de, schleswig-holstein.de, schulportal-thueringen.de, shop.duden.de, zobodat.at, friedrich-verlag.de, doi.org (peschel02), hls-dhs-dss.ch, baunetzwissen.de, consilium.europa.eu, op.europa.eu.

