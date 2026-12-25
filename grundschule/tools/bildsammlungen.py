#!/usr/bin/env python3
"""Feste Bildsammlungen für js/artenstimmen.js: Wolken und Verkehrszeichen, Bilder von Wikimedia Commons.

Quelle sind die Tabellen WOLKEN, WOLKENBILDER und ZEICHEN. Jedes Bild ist einzeln angesehen. Texte zu den Wolken nach dem
Wetterlexikon des Deutschen Wetterdienstes, zu den Verkehrszeichen nach der StVO (Anlagen 1 bis 3, §§ 2, 19, 26).
Die Jahreszahl im Namen der Zeichen bei Commons sagt, seit wann es das Zeichen in dieser Form gibt.
Die Dateien der Verkehrszeichen stammen aus der verkleinerten Fassung derselben Commons-Dateien in den npm-Paketen @road-signs/de und
@osm-traffic-signs/converter (Commons ließ zu wenige Abrufe zu). Beim Andreaskreuz sind die Maßangaben entfernt.
Nur Bilder mit CC0, CC BY, CC BY-SA oder gemeinfrei. Urheber und Lizenz stehen in der Tabelle bzw. kommen beim Laden von Commons.

Erzeugt:  bilder/sachunterricht/wolken/, bilder/sachunterricht/verkehrszeichen/   (nur Fehlendes wird geladen, dafür Netz nötig)
          daten/arten/wolken.json, daten/arten/verkehrszeichen.json
          tools/bildsammlungen.json    (Urheber und Lizenz je Bild, damit es ohne Netz geht)
          tools/bildquellen.json       (danach läuft tools/bildquellen.py)
Danach:   python3 tools/vorschau_erzeugen.py && python3 tools/bildindex.py && python3 tools/bildquellen_pruefen.py
Aufruf:   python3 tools/bildsammlungen.py              (im Ordner grundschule/)
"""
import html
import io
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageOps

WURZEL = Path(__file__).resolve().parent.parent
MERK = WURZEL / "tools" / "bildsammlungen.json"
MAX, GUETE = 1280, 82
COMMONS = "https://commons.wikimedia.org/"

WOLKEN_GRUPPEN = [("tief", "Tiefe Wolken"), ("mittel", "Mittelhohe Wolken"), ("hoch", "Hohe Wolken"), ("turm", "Hoch aufgetürmte Wolken"), ("mehr", "Nebel und Kondensstreifen")]
# Kürzel | Name | Fachwort | Gruppen | Suchwörter | Text
WOLKEN = """
cumulus | Haufenwolke | Cumulus | tief | Schönwetterwolke Quellwolke Blumenkohl | Sie sieht oben oft aus wie ein Blumenkohl und ist unten fast gerade. In der Sonne leuchtet sie weiß. Im Volksmund heißt sie Schönwetterwolke.
stratus | Schichtwolke | Stratus | tief | Hochnebel grau Sprühregen | Eine gleichmäßig graue Wolkenschicht. Aus ihr können Sprühregen oder Schnee fallen.
stratocumulus | Haufenschichtwolke | Stratocumulus | tief | Schollen Ballen Walzen | Graue und weiße Ballen, Walzen oder Schollen, die zu einer Schicht zusammenwachsen können. Fast immer hat sie dunkle Stellen.
altocumulus | Schäfchenwolke | Altocumulus | mittel | Schäfchenwolken Schafe | Viele kleine weiße oder graue Wolken, die wie eine Schafherde am Himmel stehen. Meist haben sie einen deutlichen Schatten.
altostratus | Mittelhohe Schichtwolke | Altostratus | mittel | Mattglas grau | Eine graue oder bläuliche Schicht. An dünnen Stellen sieht man die Sonne wie durch Mattglas.
cirrus | Federwolke | Cirrus | hoch | Eiswolke Haarlocke Fäden | Zarte weiße Fäden oder Bänder, ganz weit oben. Sie bestehen meist aus feinen Eiskristallen. Cirrus ist lateinisch und heißt Haarlocke.
cirrocumulus | Kleine Schäfchenwolke | Cirrocumulus | hoch | Schäfchenwolken Eiswolke Körnchen | Sehr kleine, körnige oder gerippelte weiße Wölkchen ohne Schatten. Sie bestehen fast nur aus Eiskristallen.
cirrostratus | Schleierwolke | Cirrostratus | hoch | Eiswolke Schleier Halo Ring | Ein dünner, durchscheinender Schleier aus Eiskristallen. Oft ist ein heller Ring um die Sonne zu sehen, ein Halo.
nimbostratus | Regenwolke | Nimbostratus | turm | Regen Schnee Dauerregen Landregen | Eine dichte, oft dunkle Wolkenschicht, aus der länger Regen oder Schnee fällt. Die Sonne ist nicht mehr zu sehen.
cumulonimbus | Gewitterwolke | Cumulonimbus | turm | Gewitter Amboss Blitz Hagel Schauer | Eine mächtige Wolke, hoch wie ein Berg oder Turm. Oben ist sie oft breit wie ein Amboss, unten sehr dunkel.
nebel | Nebel | Wolke am Boden | mehr | Dunst | Nebel besteht aus winzigen Wassertröpfchen in der Luft am Boden. Man sieht weniger als einen Kilometer weit.
kondensstreifen | Kondensstreifen | Wolke vom Flugzeug | mehr | Flugzeug Streifen | Diese Wolken macht der Mensch: Der Wasserdampf in den Abgasen von Flugzeugen wird zu Tröpfchen, die schnell zu Eiskristallen gefrieren.
"""
# Dateiname | Wolke | Datei bei Commons | was das Foto zeigt (freiwillig)
WOLKENBILDER = """
cumulus-1 | cumulus | Cumulus humilis Schönwald im Schwarzwald 20180810.jpg | 
cumulus-2 | cumulus | Cumulus humilis clouds.jpg | 
cumulus-3 | cumulus | Cumulus mediocris-1.jpg | 
stratus-1 | stratus | Cloud layer above Badderfjorden, Kvænangen, Troms, Norway, 2014 August.jpg | 
stratus-2 | stratus | 2019-11-30 12 58 05 Stratus clouds over a field along Old Ox Road in the Dulles section of Sterling, Loudoun County, Virginia.jpg | 
stratus-3 | stratus | 2020-05-18 09 13 58 Stratus clouds with bases that are about 700 feet above ground level over the KLWX WSR-88D NEXRAD in the Dulles section of Sterling, Loudoun County, Virginia.jpg | 
stratocumulus-1 | stratocumulus | Stratocumulus and cumulus over Gåseberg.jpg | 
stratocumulus-2 | stratocumulus | Stratocumulus-Mixtur über den Rhön, 4. Juli 2020 II.jpg | 
altocumulus-1 | altocumulus | Altocumulus and cumulus over Gåseberg.jpg | 
altocumulus-2 | altocumulus | Altocumulus-Tag in Limburg am 19.05.2020 X.jpg | 
altostratus-1 | altostratus | Astranslucidus01.jpg | 
altostratus-2 | altostratus | Cirrostratus transformiert zu Altostratus III.jpg | 
cirrus-1 | cirrus | Cirrus clouds with 3D look.jpg | 
cirrus-2 | cirrus | Cirrus Sierra.JPG | 
cirrocumulus-1 | cirrocumulus | Cirrocumulus clouds Thousand Oaks July 2010.jpg | 
cirrocumulus-2 | cirrocumulus | 2025-07-29 11 09 00 Cirrocumulus clouds viewed from Ann M. Banchoff Park in the Mountainview section of Ewing Township, Mercer County, New Jersey.jpg | 
cirrostratus-1 | cirrostratus | 22°-Ring in Cirrostratus, Weitwinkelaufnahme.jpg | 
cirrostratus-2 | cirrostratus | Cirrostratus transformiert zu Altostratus II.jpg | 
nimbostratus-1 | nimbostratus | Nimbostratus praecipitatio.JPG | 
nimbostratus-2 | nimbostratus | Nimbostratus over Tartu.JPG | 
cumulonimbus-1 | cumulonimbus | Cumulonimbus incus over Warsaw, Poland.jpg | 
cumulonimbus-2 | cumulonimbus | Cumulonimbus-incus.JPG | 
cumulonimbus-3 | cumulonimbus | Cumulonimbus capillatus incus-pjt.jpg | aus dem Flugzeug
cumulonimbus-4 | cumulonimbus | Four Cumulonimbus Incus.jpg | vier in einer Reihe
nebel-1 | nebel | Dülmen, Leuste, Bäume im Nebel -- 2020 -- 5041.jpg | 
nebel-2 | nebel | Landguet Ried im Nebel 01.jpg | 
nebel-3 | nebel | Truppachtal Nebel 2043513.jpg | im Tal
kondensstreifen-1 | kondensstreifen | Plane contrail in Esbjerg.jpg | 
kondensstreifen-2 | kondensstreifen | Contrail, clearer plane, sep 11 2026.jpg | 
"""

# passender Klexikon-Artikel (danach tools/klexikon.py), bei allen anderen Wolken „Wolke“
KLEXIKON = {"nebel": "Nebel", "cumulonimbus": "Gewitter", "350": "Zebrastreifen", "131": "Ampel"}

# von Commons als fertig gerechnetes Bild geholt, die SVG-Datei war nicht zu bekommen
ALS_WEBP = {"123", "133", "151", "308"}

ZEICHEN_GRUPPEN = [("fuss", "Zu Fuß"), ("rad", "Mit dem Rad"), ("vorfahrt", "Vorfahrt"), ("gefahr", "Gefahrzeichen"), ("gebot", "Gebote"), ("verbot", "Verbote"), ("hinweis", "Hinweise"), ("zusatz", "Zusatzschilder")]
# Nummer | Name | Gruppen | Suchwörter | Text | Datei bei Commons (ohne „Zeichen “ oder „Zusatzzeichen “ und „.svg“); vierstellige Nummern sind Zusatzzeichen
ZEICHEN = """
350 | Fußgängerüberweg | fuss rad hinweis | Zebrastreifen | Hier ist ein Zebrastreifen. Fahrzeuge müssen anhalten, wenn jemand über die Straße gehen möchte. | 350-10 - Fußgängerüberweg (rechts), StVO 1992
239 | Gehweg | fuss gebot | Fußweg | Dieser Weg ist für Menschen zu Fuß. Kinder müssen hier bis zum 8. Geburtstag und dürfen bis zum 10. Geburtstag auch Rad fahren. | 239 - Sonderweg Fußgänger, StVO 1992
237 | Radweg | rad gebot | Fahrrad | Wer Rad fährt, muss diesen Radweg benutzen. Zu Fuß darf man hier nicht gehen. | 237 - Sonderweg Radfahrer, StVO 1992
240 | Gemeinsamer Geh- und Radweg | fuss rad gebot | Fußweg Fahrrad | Alle teilen sich den Weg. Wer Rad fährt, muss ihn benutzen und auf Menschen zu Fuß Rücksicht nehmen. | 240 - Gemeinsamer Fuß- und Radweg, StVO 1992
245 | Busspur | rad gebot | Bus Bussonderfahrstreifen Linienbus | Diese Spur ist für Linienbusse. Rad fahren darf man hier nur, wenn ein Schild darunter es erlaubt. | 245 - Bussonderfahrstreifen, StVO 2013
241 | Getrennter Rad- und Gehweg | fuss rad gebot | Fußweg Fahrrad | Der Weg ist geteilt. Wer Rad fährt, muss die Seite mit dem Fahrrad benutzen, wer geht, die andere Seite. | 241-30 - getrennter Rad- und Fußweg, StVO 1992
242.1 | Fußgängerzone | fuss rad gebot | Innenstadt | Hier beginnt ein Bereich für Menschen zu Fuß. Rad fahren darf man nur, wenn ein Schild darunter es erlaubt. | 242.1 - Beginn einer Fußgängerzone, StVO 2009
325.1 | Verkehrsberuhigter Bereich | fuss rad hinweis | Spielstraße | Hier darf man auf der ganzen Straße gehen und spielen. Fahrzeuge fahren nur so schnell, wie man zu Fuß geht. | 325.1 - Beginn eines verkehrsberuhigten Bereichs, StVO 2009
325.2 | Ende des verkehrsberuhigten Bereichs | fuss rad hinweis | Spielstraße | Ab hier darf man nicht mehr auf der Straße spielen. Wer herausfährt, lässt die anderen vor. | 325.2 - Ende eines verkehrsberuhigten Bereichs, StVO 2009
136 | Kinder | fuss gefahr | Schule Spielplatz | Achtung, hier sind oft Kinder unterwegs, zum Beispiel an einer Schule. Wer fährt, muss besonders aufpassen. | 136-10 - Kinder, Aufstellung rechts, StVO 1992
356 | Verkehrshelfer | fuss hinweis | Schülerlotse Lotse | Hier helfen Schülerlotsen beim Überqueren der Straße. | 356 - Verkehrshelfer, StVO 1992
224 | Haltestelle | fuss hinweis gebot | Bus Straßenbahn | Hier halten Busse oder Straßenbahnen. | 224 - Haltestelle, StVO 2017
224-51 | Haltestelle für Schulbusse | fuss gebot | Schulbus Bus | Hier hält der Schulbus. | 224-51 - Schulbushaltestelle (mit Zusatzzeichen 1042-36), StVO 2017
131 | Ampel | fuss rad gefahr | Lichtzeichenanlage | Achtung, gleich kommt eine Ampel. | 131 - Lichtzeichenanlage, StVO 1970
259 | Verbot für Fußgänger | fuss verbot | zu Fuß | Hier darf man nicht zu Fuß gehen. | 259 - Verbot für Fußgänger, StVO 1992
201 | Andreaskreuz | fuss rad vorfahrt gebot | Bahnübergang Zug Schranke | Züge haben Vorrang. Man wartet, wenn ein Zug kommt, rotes Licht blinkt oder sich die Schranke senkt. | 201-50 – Andreaskreuz - Dem Schienenverkehr Vorrang gewähren! StVO 1992
151 | Bahnübergang | fuss rad gefahr | Zug Schienen Eisenbahn | Achtung, gleich kommen Schienen. Dort haben Züge Vorrang. | 151 - Bahnübergang, StVO 2013
206 | Halt. Vorfahrt gewähren | rad vorfahrt gebot | Stoppschild Stopp Stop | Hier muss man immer anhalten. Dann lässt man die anderen zuerst fahren. | 206 - Halt! Vorfahrt gewähren! StVO 2017
205 | Vorfahrt gewähren | rad vorfahrt gebot | Vorfahrt achten | Die anderen dürfen zuerst fahren. Wenn jemand kommt, muss man warten. | 205 - Vorfahrt gewähren! StVO 1970
301 | Vorfahrt | rad vorfahrt hinweis | | An der nächsten Kreuzung oder Einmündung darf man zuerst fahren. | 301 - Vorfahrt, StVO 1970
306 | Vorfahrtstraße | rad vorfahrt hinweis | Hauptstraße | Auf dieser Straße hat man an jeder Kreuzung Vorfahrt, bis ein anderes Schild kommt. | 306 - Vorfahrtstraße, StVO 1970
307 | Ende der Vorfahrtstraße | rad vorfahrt hinweis | Hauptstraße | Ab hier hat man nicht mehr an jeder Kreuzung Vorfahrt. | 307 - Ende der Vorfahrtstraße, StVO 1981
102 | Kreuzung mit Vorfahrt von rechts | rad vorfahrt gefahr | rechts vor links Einmündung | An der nächsten Kreuzung gilt rechts vor links: Wer von rechts kommt, darf zuerst fahren. | 102 - Kreuzung oder Einmündung mit Vorfahrt von rechts, StVO 1970
208 | Vorrang des Gegenverkehrs | rad vorfahrt gebot | Engstelle | An einer engen Stelle dürfen die zuerst fahren, die entgegenkommen. | 208 - Dem Gegenverkehr Vorrang gewähren! StVO 1970
308 | Vorrang vor dem Gegenverkehr | rad vorfahrt hinweis | Engstelle | An einer engen Stelle darf man zuerst fahren. Wer entgegenkommt, wartet. | 308 - Vorrang vor dem Gegenverkehr, StVO 1992
244.1 | Fahrradstraße | rad gebot | Fahrrad | Diese Straße ist für Fahrräder da. Autos dürfen nur hinein, wenn ein Schild darunter es erlaubt. Niemand darf schneller als 30 fahren. | 244.1 - Beginn einer Fahrradstraße, StVO 2013
244.3 | Fahrradzone | rad gebot | Fahrrad Zone | Hier beginnt ein Gebiet mit lauter Straßen für Fahrräder. Autos dürfen nur hinein, wenn ein Schild darunter es erlaubt. Niemand darf schneller als 30 fahren. | 244.3 - Beginn einer Fahrradzone, StVO 2020
254 | Verbot für Radverkehr | rad verbot | Fahrrad | Hier darf man nicht Rad fahren. | 254 - Verbot für Radfahrer, StVO 1992
250 | Verbot für Fahrzeuge aller Art | rad verbot | Durchfahrt verboten | Hier darf niemand fahren, auch nicht mit dem Rad. Das Fahrrad schieben ist erlaubt. | 250 - Verbot für Fahrzeuge aller Art, StVO 1992
267 | Verbot der Einfahrt | rad verbot | Einbahnstraße Einfahrt verboten | Hier darf man nicht hineinfahren, auch nicht mit dem Rad. Oft ist es das Ende einer Einbahnstraße. | 267 - Verbot der Einfahrt, StVO 1970
220 | Einbahnstraße | rad gebot | Pfeil | In dieser Straße fahren alle nur in die Richtung, in die der Pfeil zeigt. | 220-20 - Einbahnstraße, rechtsweisend, StVO 2017
209 | Vorgeschriebene Fahrtrichtung: rechts | rad gebot | abbiegen Pfeil | Hier muss man nach rechts fahren. | 209 - vorgeschriebene Fahrtrichtung (rechts), StVO 1970
214-10 | Vorgeschriebene Fahrtrichtung: geradeaus oder links | rad gebot | abbiegen Pfeil | Hier darf man geradeaus fahren oder nach links abbiegen, aber nicht nach rechts. | 214-10 - Vorgeschriebene Fahrtrichtung, Geradeaus oder links, StVO 2017
222 | Rechts vorbei | rad gebot | Pfeil Hindernis | An einem Hindernis muss man rechts vorbeifahren. | 222 - Vorgeschriebene Vorbeifahrt, Rechts vorbei, StVO 2017
215 | Kreisverkehr | rad vorfahrt gebot | Kreisel | Hier fahren alle rechts herum um die Mitte. | 215 - Kreisverkehr, StVO 2000
277.1 | Zweiräder nicht überholen | rad verbot | Überholverbot Abstand | Autos dürfen hier keine Fahrräder und Motorräder überholen. | 277.1 - Verbot des Überholens von einspurigen Fahrzeugen für mehrspurige Kraftfahrzeuge und Krafträdern mit Beiwagen; StVO 2020
138 | Radverkehr | rad gefahr | Fahrrad | Achtung, hier fahren oft Menschen mit dem Rad über die Straße oder auf die Straße. | 138-10 - Radverkehr, StVO 2013
133 | Fußgänger | fuss gefahr | zu Fuß | Achtung, hier gehen oft Menschen über die Straße oder am Rand der Straße. | 133-10 - Fußgänger (Aufstellung rechts), StVO 1992
101 | Gefahrstelle | rad gefahr | Achtung Ausrufezeichen Vorsicht | Achtung, hier ist es gefährlich. Ein Schild darunter kann sagen, was los ist. | 101 - Gefahrstelle, StVO 1970
114 | Schleuder- oder Rutschgefahr | rad gefahr | rutschig glatt Nässe | Achtung, hier kann es rutschig sein, zum Beispiel bei Nässe oder Schmutz. | 114 - Schleuder- oder Rutschgefahr, StVO 2013
112 | Unebene Fahrbahn | rad gefahr | Buckel holprig | Achtung, die Straße ist hier holprig. | 112 – Unebene Fahrbahn, StVO 1970
120 | Verengte Fahrbahn | rad gefahr | Engstelle eng schmal | Achtung, die Straße wird schmaler. | 120 - Verengte Fahrbahn, StVO 1970
108 | Gefälle | rad gefahr | bergab steil Berg | Achtung, hier geht es steil bergab. | 108-10 - Gefälle, StVO 2017
123 | Arbeitsstelle | fuss rad gefahr | Baustelle Bauarbeiten | Achtung, hier wird gebaut oder gearbeitet. | 123 - Arbeitsstelle, StVO 2013
142 | Wildwechsel | gefahr | Reh Hirsch Tiere | Achtung, hier laufen oft wilde Tiere über die Straße. | 142-10 - Wildwechsel, Aufstellung rechts, StVO 1992
274 | Höchstgeschwindigkeit 30 | verbot | Tempo 30 | Schneller als 30 Kilometer in der Stunde darf hier niemand fahren. | 274-30 - Zulässige Höchstgeschwindigkeit, StVO 2017
274.1 | Tempo-30-Zone | verbot | Zone Geschwindigkeit | Hier beginnt ein Gebiet, in dem niemand schneller als 30 fahren darf. | 274.1 - Beginn einer Tempo 30-Zone, StVO 2013
260 | Verbot für Kraftfahrzeuge | rad verbot | Auto Motorrad | Autos und Motorräder dürfen hier nicht fahren. Mit dem Fahrrad darf man weiterfahren. | 260 - Verbot für Krafträder und Mofas und sonstige mehrspurige Kraftfahrzeuge, StVO 1992
283 | Absolutes Haltverbot | verbot | Halteverbot | Autos dürfen hier nicht auf der Fahrbahn halten. | 283-50 - Absolutes Haltverbot, StVO 2013
286 | Eingeschränktes Haltverbot | verbot | Halteverbot Parkverbot | Autos dürfen hier höchstens drei Minuten halten. Länger geht es nur zum Ein- und Aussteigen, Beladen oder Entladen. | 286-50 - Eingeschränktes Halteverbot (ohne Richtungspfeil), StVO 1992
314 | Parken | hinweis | Parkplatz | Hier dürfen Autos parken. | 314 - Parken, StVO 2017
357 | Sackgasse | rad hinweis | | Diese Straße hat am Ende keine Durchfahrt. | 357 - Sackgasse, StVO 1992
357-50 | Sackgasse mit Durchgang | fuss rad hinweis | durchlässig Schleichweg | Autos kommen hier am Ende nicht weiter. Zu Fuß und mit dem Rad geht es weiter. | 357-50 - Durchlässige Sackgasse für Fußgänger und Radverkehr, StVO 2009
310 | Ortstafel | hinweis | Ortsschild gelb | Hier beginnt ein Ort. Ab hier gelten die Regeln für Straßen im Ort. | 310 - Ortstafel Vorderseite, StVO 2017
311 | Ortsende | hinweis | Ortsschild Ortstafel gelb Rückseite | Hier endet der Ort. Oben steht, welcher Ort als Nächstes kommt. | 311 - Ortstafel Rückseite, StVO 2017
330.1 | Autobahn | fuss rad hinweis | Auto | Hier beginnt eine Autobahn. Zu Fuß oder mit dem Rad darf man nicht hinein. | 330.1 - Autobahn, StVO 2013
331.1 | Kraftfahrstraße | fuss rad hinweis | Auto Schnellstraße | Diese Straße ist nur für schnelle Fahrzeuge. Zu Fuß oder mit dem Rad darf man nicht hinein. | 331.1 - Kraftfahrstraße, StVO 2013
1022-10 | Radverkehr frei | rad zusatz | Radfahrer frei Fahrrad | Das Schild darüber gilt nicht für Fahrräder. Unter dem Schild „Gehweg“ heißt es: Rad fahren ist erlaubt, aber nur so schnell, wie man zu Fuß geht. | 1022-10 - Radfahrer frei, StVO 1992
1000-32 | Radverkehr von links und rechts | rad zusatz | Fahrrad Pfeile beide Richtungen | Achtung, hier kommen Fahrräder aus beiden Richtungen. | 1000-32 - Radfahrer kreuzen von rechts und links, StVO 1997
1012-32 | Radfahrer absteigen | rad zusatz | Fahrrad schieben Baustelle | Hier soll man absteigen und das Fahrrad schieben, zum Beispiel an einer Baustelle. | 1012-32 - Radfahrer absteigen (420x231), StVO 1992
1002-10 | Abknickende Vorfahrt | rad vorfahrt zusatz | Vorfahrtstraße abbiegen Kurve | Die dicke Linie zeigt, wo die Vorfahrtstraße weitergeht. Hier biegt sie nach links ab. | 1002-10 - Verlauf der Vorfahrtsstraße an Kreuzungen (von unten nach links), StVO 1992
1020-30 | Anlieger frei | rad zusatz | Anwohner | Wer hier wohnt oder jemanden besucht, darf trotz des Schildes darüber hineinfahren. | 1020-30 - Anlieger frei (600x330), StVO 1992
"""


def hole(u):
    """Commons bremst oft (429): so lange warten, wie der Server verlangt."""
    for _ in range(80):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "GrundschuleBilder/1.0 (Unterrichtsmaterial)"}), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503):
                raise
            time.sleep(max(int(e.headers.get("retry-after") or 60), 5) + 1)
        except (urllib.error.URLError, ConnectionError, TimeoutError):
            time.sleep(8)
    sys.exit("Commons antwortet nicht: " + u)


def angaben(datei, svg=False):
    """Adresse, Urheber und Lizenz einer Datei bei Commons"""
    q = json.loads(hole(COMMONS + "w/api.php?" + urllib.parse.urlencode({
        "action": "query", "format": "json", "formatversion": 2, "prop": "imageinfo", "titles": "File:" + datei,
        "iiprop": "url|extmetadata", "iiurlwidth": MAX, "iiextmetadatafilter": "Artist|LicenseShortName"})))
    i = q["query"]["pages"][0]["imageinfo"][0]
    wert = lambda k: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", i["extmetadata"].get(k, {}).get("value", "")))).strip()
    return {"bild": i["url"] if svg else i["thumburl"], "w": wert("Artist"), "l": wert("LicenseShortName"), "o": i["descriptionurl"]}


def lizenz(l):
    l = {"Public domain": "gemeinfrei", "CC0 1.0": "CC0"}.get(l, l)
    assert l in ("gemeinfrei", "CC0") or re.fullmatch(r"CC BY(-SA)? \d\.\d( [a-z]{2})?", l), l
    return l


def zeichner(w):
    """Bei Commons stehen lange Sätze („erstes Hochladen durch …, neu umgesetzt durch Mediatus“)"""
    return " und ".join(x for x in ("MarianSigler", "Mediatus") if x in w) or "Zeichnung nach StVO"


def svg_putzen(t, name):
    """Feste Größe (sonst fehlt Firefox das Seitenverhältnis), ohne Titel; Andreaskreuz ohne Maßangaben"""
    t = re.sub(r"<title.*?</title>\s*", "", t, flags=re.S)
    if name == "201.svg":
        t = re.sub(r"<path(?:(?!/>).)*?fill-rule:nonzero(?:(?!/>).)*?/>\s*", "", t, flags=re.S)
    t = t.replace("xlink:href", "href")
    kopf = re.search(r"<svg[^>]*>", t)[0]
    b, h = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', kopf).groups() if "viewBox" in kopf else re.search(r'width="([\d.]+).*?height="([\d.]+)', kopf, re.S).groups()
    return t.replace(kopf, f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}" width="{round(float(b))}" height="{round(float(h))}">').strip() + "\n"


def zeilen(t, n):
    for z in t.strip().splitlines():
        f = [x.strip() for x in z.split("|")]
        assert len(f) == n, z
        yield f


def art(nr):
    return "Zusatzzeichen " if re.match(r"\d{4}", nr) else "Zeichen "


def bild(ordner, name, datei, merk):
    """→ [Eintrag für „fotos“]; lädt die Datei, wenn sie fehlt, mit --ohne-netz bleibt sie dann weg"""
    ziel = WURZEL / "bilder" / ordner / name
    m = merk.get(datei)
    if (not m or not ziel.exists()) and "--ohne-netz" in sys.argv:
        print("fehlt noch", name)
        return []
    if not m or not ziel.exists():
        a = angaben(datei, ziel.suffix == ".svg")
        roh = hole(a.pop("bild"))
        ziel.parent.mkdir(parents=True, exist_ok=True)
        if ziel.suffix == ".svg":
            ziel.write_text(svg_putzen(roh.decode("utf-8"), name), encoding="utf-8")
            a["w"] = zeichner(a["w"])
        elif ordner.endswith("verkehrszeichen"):
            Image.open(io.BytesIO(roh)).convert("RGBA").save(ziel, "WEBP", lossless=True, method=6)
            a["w"] = zeichner(a["w"])
        else:
            a["w"] = a["w"].split(" --")[0].strip()
            im = ImageOps.exif_transpose(Image.open(io.BytesIO(roh))).convert("RGB")
            im.thumbnail((MAX, MAX), Image.LANCZOS)
            im.save(ziel, "WEBP", quality=GUETE, method=6)
        m = merk[datei] = a
        MERK.write_text(json.dumps(merk, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print("geladen", name)
    return [{"n": f"{ordner}/{name}", "w": m["w"], "l": lizenz(m["l"]), "o": m["o"]}]


def schreibe(id, titel, gruppen, arten):
    kennt = {k for k, _ in gruppen}
    for a in arten:
        assert set(a["g"]) <= kennt, a
    (WURZEL / "daten" / "arten" / f"{id}.json").write_text(json.dumps({"titel": titel, "gruppen": gruppen, "arten": arten}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(id, len(arten), "Einträge,", sum(len(a["fotos"]) for a in arten), "Bilder")


def main():
    merk = json.loads(MERK.read_text(encoding="utf-8")) if MERK.exists() else {}
    wolken = [{"name": n, "latein": u, "kx": KLEXIKON.get(k, "Wolke"), "x": x, "wort": w, "g": g.split(), "toene": [], "fotos": [
        {**b, **({"was": was} if was else {})} for d, k2, c, was in zeilen(WOLKENBILDER, 4) if k2 == k for b in bild("sachunterricht/wolken", d + ".webp", c, merk)]} for k, n, u, g, w, x in zeilen(WOLKEN, 6)]
    zeichen = [{"name": n, "latein": art(nr) + nr, **({"kx": KLEXIKON[nr]} if nr in KLEXIKON else {}), "x": x, "wort": w, "g": g.split(), "toene": [], "fotos": [
        {**b, "breite": 30} for b in bild("sachunterricht/verkehrszeichen", nr + (".webp" if nr in ALS_WEBP else ".svg"), f"{art(nr)}{c}.svg", merk)]} for nr, n, g, w, x, c in zeilen(ZEICHEN, 6)]
    wolken, zeichen = ([a for a in l if a["fotos"]] for l in (wolken, zeichen))
    schreibe("wolken", "Wolken", WOLKEN_GRUPPEN, wolken)
    schreibe("verkehrszeichen", "Verkehrszeichen", ZEICHEN_GRUPPEN, zeichen)

    p = WURZEL / "tools" / "bildquellen.json"
    q = json.loads(p.read_text(encoding="utf-8"))
    alt = ("sachunterricht/wolken/", "sachunterricht/verkehrszeichen/")
    q["werke"] = {k: v for k, v in q["werke"].items() if not k.startswith("commons-")}
    q["bilder"] = {k: v for k, v in q["bilder"].items() if not k.startswith(alt)}
    for f in (f for a in wolken + zeichen for f in a["fotos"]):
        k = "commons-" + re.sub(r"[^a-z0-9]+", "-", (f["w"] + " " + f["l"]).lower()).strip("-")
        q["werke"][k] = [f"{f['w']}, {f['l']}, commons.wikimedia.org", f"{f['w']}, {f['l']}"]
        q["bilder"][f["n"]] = k
    p.write_text(json.dumps(q, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    subprocess.run([sys.executable, str(WURZEL / "tools" / "bildquellen.py")], check=True)


if __name__ == "__main__":
    main()
