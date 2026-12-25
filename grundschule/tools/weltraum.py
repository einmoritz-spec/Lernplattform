"""Weltraumbilder: feste Auswahl aus der Bilddatenbank der NASA (images.nasa.gov) für das Thema „Sonne, Mond und Planeten“.

Quelle ist die Tabelle LISTE. Titel und Texte sind aus der Beschreibung übersetzt, die die NASA zum Bild veröffentlicht;
nur was dort steht, gehört hinein. Aufgenommen sind nur Bilder, bei denen NASA (allein oder mit ihren Partnern in der Mission)
als Urheber genannt ist. Weggelassen: Bilder mit ESA-Copyright, CC BY-NC-SA oder anderen Rechten, siehe plan/WELTRAUMBILDER.md.

Erzeugt:  bilder/sachunterricht/weltraum/<name>.webp   (nur fehlende werden geladen, dafür Netz nötig)
          daten/weltraum.json                          (für js/weltraum.js und tools/bildindex.py)
          tools/bildquellen.json                       (Quelle je Bild, danach läuft tools/bildquellen.py)
Danach:   python3 tools/vorschau_erzeugen.py && python3 tools/bildindex.py
Aufruf:   python3 tools/weltraum.py                    (im Ordner grundschule/)
"""
import io
import json
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

WURZEL = Path(__file__).resolve().parent.parent
ORDNER = "sachunterricht/weltraum"
ZIEL = WURZEL / "bilder" / ORDNER
MAX, GUETE = 1400, 82

# Urheber: Kürzel → Text auf dem Blatt
WER = {
    "nasa": "NASA", "jpl": "NASA/JPL", "jplc": "NASA/JPL-Caltech", "usgs": "NASA/JPL/USGS", "sdo": "NASA/SDO", "sdog": "NASA/Goddard/SDO", "svs": "NASA/Goddard Scientific Visualization Studio",
    "merkur": "NASA/Johns Hopkins APL/Carnegie Institution", "duber": "NASA/Goddard/SDO/Genna Duberstein", "noaa": "NASA/NOAA", "suomi": "NASA/NOAA/Suomi NPP", "lroc": "NASA/Goddard/Arizona State University",
    "gemi": "NASA/Aubrey Gemignani", "ingalls": "NASA/Bill Ingalls", "kowsky": "NASA/Joel Kowsky", "bord": "NASA/Eric Bordelon", "msss": "NASA/JPL-Caltech/MSSS",
    "tamu": "NASA/JPL-Caltech/MSSS/Texas A&M Univ.", "arizona": "NASA/JPL-Caltech/University of Arizona", "gsfca": "NASA/JPL-Caltech/GSFC/Univ. of Arizona", "arizonaj": "NASA/JPL/University of Arizona",
    "dlr": "NASA/JPL/DLR", "ssi": "NASA/JPL/Space Science Institute", "ssic": "NASA/JPL-Caltech/Space Science Institute", "hubble": "NASA, ESA und A. Simon", "hubbleu": "NASA, ESA, A. Simon u. a.", "hubblem": "NASA, ESA, Hubble Heritage Team (STScI/AURA), J. Bell, M. Wolff",
    "pluto": "NASA/Johns Hopkins APL/Southwest Research Institute", "dawn": "NASA/JPL-Caltech/UCLA/MPS/DLR/IDA", "webb": "NASA, ESA, CSA, STScI", "saeulen": "NASA, ESA, Hubble Heritage Team (STScI/AURA)",
    "orion": "NASA/JPL-Caltech/STScI", "shelton": "NASA/George Shelton", "valcarcel": "NASA/Josh Valcarcel", "marko": "NASA/Robert Markowitz",
}
GRUPPEN = [("planeten", "Alle Planeten"), ("sonne", "Sonne"), ("merkur", "Merkur"), ("venus", "Venus"), ("erde", "Erde"), ("tagnacht", "Tag und Nacht"), ("mond", "Mond"), ("phasen", "Mondphasen"),
           ("finsternis", "Finsternisse"), ("mars", "Mars"), ("jupiter", "Jupiter"), ("saturn", "Saturn"), ("uranus", "Uranus"), ("neptun", "Neptun"), ("klein", "Zwergplaneten, Asteroiden, Kometen"),
           ("sterne", "Sterne und Galaxien"), ("mondlandung", "Mondlandung"), ("iss", "Leben im All"), ("raketen", "Raketen und Sonden")]

# Name | NASA-Nummer | Gruppen | Urheber | Art (leer = Foto) | Titel | Text
LISTE = """
planeten-reihe | PIA11800 | planeten | jpl | Zeichnung | Sonne und acht Planeten | Die Planeten kreisen um die Sonne. In Wirklichkeit sind sie viel weiter voneinander entfernt als auf dieser Zeichnung.
planeten-montage | PIA03153 | planeten | jpl | Montage | Die Planeten von Merkur bis Neptun | Zusammengesetzt aus Bildern von Raumsonden. Von oben nach unten: Merkur, Venus, Erde mit Mond, Mars, Jupiter, Saturn, Uranus und Neptun.
planeten-komet | PIA10969 | planeten klein | jpl | Zeichnung | Acht Planeten, ein Komet und ein Asteroid | Eine künstlerische Darstellung. Größen und Abstände stimmen nicht.
sonne | GSFC_20171208_Archive_e001435 | sonne | sdog | Farben verändert | Die Sonne | Links leuchtet ein heller Ausbruch auf. Dabei schießt Material von der Sonne durch ihre Atmosphäre. Aufgenommen am 20. Juni 2013.
sonnenflecken | GSFC_20171208_Archive_e000923 | sonne | sdo |  | Sonnenflecken | Sonnenflecken sind kühlere Stellen auf der Sonne. Über diesen großen Fleck von 2014 hätten zehn Erden nebeneinander gepasst.
sonne-ausbruch | S74-23458 | sonne | nasa | Farben verändert | Riesiger Ausbruch auf der Sonne | Der Bogen am Rand ist mehr als 588.000 Kilometer lang. Fotografiert 1973 von der Raumstation Skylab.
merkur | PIA15162 | planeten merkur | merkur |  | Merkur | Merkur ist der innerste Planet des Sonnensystems. Zusammengesetzt aus Aufnahmen der Raumsonde Messenger.
merkur-farben | PIA16853 | merkur | merkur | Farben verstärkt | Merkur in verstärkten Farben | Die kräftigen Farben machen Unterschiede auf der Oberfläche sichtbar. Mit bloßem Auge sähe Merkur nicht so bunt aus.
merkur-krater | GSFC_20171208_Archive_e001834 | merkur | merkur |  | Krater auf Merkur | Dieser Krater liegt im großen Caloris-Becken. Fotografiert 2011 von Messenger, der ersten Raumsonde in einer Umlaufbahn um Merkur.
merkur-sonne | GSFC_20171208_Archive_e000343 | merkur sonne | duber | Montage | Merkur zieht vor der Sonne vorbei | Die kleinen schwarzen Punkte sind Merkur. Am 9. Mai 2016 zog er in siebeneinhalb Stunden vor der Sonne vorbei.
venus | PIA23791 | planeten venus | jplc | | Venus mit Wolken | Venus ist etwa so groß wie die Erde und ganz von dichten Wolken eingehüllt. Darunter ist es extrem heiß.
venus-oberflaeche | PIA00104 | venus | jpl | Computerbild | Venus ohne Wolken | So sieht die Oberfläche unter den Wolken aus. Die Raumsonde Magellan hat sie vermessen, ein Computer hat daraus das Bild berechnet.
erde | as17-148-22727 | planeten erde | nasa |  | Die Erde | Die Besatzung von Apollo 17 fotografierte die Erde 1972 auf dem Weg zum Mond. Zu sehen sind Afrika und unten das Eis der Antarktis.
erde-afrika-europa | GSFC_20171208_Archive_e000676 | erde | nasa |  | Afrika und Europa aus dem All | Mitteleuropa liegt oben im Bild, darunter die Sahara. Die Kamera war rund 1,6 Millionen Kilometer entfernt.
erde-mond | PIA00342 | erde mond | usgs | Montage | Erde und Mond | Zwei Aufnahmen der Raumsonde Galileo, zu einem Bild zusammengesetzt.
erde-mond-davor | GSFC_20171208_Archive_e000670 | erde mond | noaa |  | Der Mond zieht vor der Erde vorbei | Von diesem Satelliten aus sieht man die Rückseite des Mondes. Von der Erde aus ist sie nie zu sehen.
erdaufgang | as08-14-2383 | erde mond | nasa |  | Die Erde geht über dem Mond auf | Fotografiert am 24. Dezember 1968 aus dem Raumschiff Apollo 8.
polarlicht | iss030e119777 | erde iss | nasa |  | Polarlicht von oben | Polarlichter sieht man vor allem rund um die Arktis und die Antarktis. Ausgelöst werden sie vom Sonnenwind. Blick aus der Raumstation ISS.
erde-nacht | GSFC_20171208_Archive_e001591 | tagnacht erde | suomi | Montage | Afrika und Europa bei Nacht | Die hellen Punkte sind die Lichter der Städte. Zusammengesetzt aus Satellitenaufnahmen von 2012.
italien-nacht | iss025e009840 | tagnacht iss | nasa |  | Italien bei Nacht | Am Stiefel erkennt man Italien, davor liegt Sizilien. Fotografiert aus der Raumstation ISS.
sonnenaufgang | iss072e838362 | tagnacht iss | nasa |  | Sonnenaufgang über der Erde | Blick aus der Raumstation ISS auf die Grenze zwischen Tag und Nacht über dem Indischen Ozean.
mond | PIA00405 | mond | usgs |  | Der Mond | Der helle Krater mit den Strahlen unten im Bild heißt Tycho. Fotografiert 1992 von der Raumsonde Galileo.
mond-rueckseite | GSFC_20171208_Archive_e001939 | mond | lroc |  | Die Rückseite des Mondes | Der Mond zeigt der Erde immer dieselbe Seite. Seine Rückseite wurde erst 1959 zum ersten Mal fotografiert.
mond-krater | GSFC_20171208_Archive_e001873 | mond | lroc |  | Berg im Krater Tycho | Der Krater ist 82 Kilometer breit. Der Berg in seiner Mitte ragt 2 Kilometer über den Kraterboden.
mond-atmosphaere | iss002e9767 | mond erde iss | nasa |  | Der Mond über der Lufthülle der Erde | Der blaue Streifen ist die Lufthülle der Erde. Der Mond hat keine, deshalb ist sein Rand ganz scharf. Blick aus der Raumstation ISS.
phase-neumond | GSFC_20171208_Archive_e001857 | phasen | svs | Computerbild | Neumond | Die Seite des Mondes, die zu uns zeigt, liegt im Schatten. Das Bild zeigt schon die allererste schmale Sichel.
phase-zunehmende-sichel | GSFC_20171208_Archive_e001864 | phasen | svs | Computerbild | Zunehmende Mondsichel | Am frühen Abend im Südwesten zu sehen.
phase-erstes-viertel | GSFC_20171208_Archive_e001863 | phasen | svs | Computerbild | Zunehmender Halbmond | Am frühen Abend hoch im Süden zu sehen. Er heißt auch erstes Viertel.
phase-zunehmender-mond | GSFC_20171208_Archive_e001862 | phasen | svs | Computerbild | Zunehmender Mond | Am frühen Abend im Südosten zu sehen, danach fast die ganze Nacht.
phase-vollmond | GSFC_20171208_Archive_e001861 | phasen mond | svs | Computerbild | Vollmond | Er geht bei Sonnenuntergang auf und ist die ganze Nacht zu sehen.
phase-abnehmender-mond | GSFC_20171208_Archive_e001860 | phasen | svs | Computerbild | Abnehmender Mond | Er geht nach Sonnenuntergang auf und ist nach Sonnenaufgang noch im Südwesten zu sehen.
phase-letztes-viertel | GSFC_20171208_Archive_e001859 | phasen | svs | Computerbild | Abnehmender Halbmond | Er geht gegen Mitternacht auf und steht nach Sonnenaufgang im Süden. Er heißt auch letztes Viertel.
phase-abnehmende-sichel | GSFC_20171208_Archive_e001858 | phasen | svs | Computerbild | Abnehmende Mondsichel | Vor Sonnenaufgang tief im Osten zu sehen.
sonnenfinsternis | NHQ201708210100 | finsternis sonne | gemi |  | Totale Sonnenfinsternis | Der Mond verdeckt die Sonne ganz. Aufgenommen am 21. August 2017 in den USA.
sonnenfinsternis-teilweise | NHQ202608120103 | finsternis sonne | kowsky |  | Teilweise Sonnenfinsternis | Der Mond verdeckt nur einen Teil der Sonne. Aufgenommen am 12. August 2026 in den USA.
mondfinsternis | NHQ202211080005 | finsternis mond | kowsky |  | Mondfinsternis | Der Mond leuchtet rötlich, während er im Schatten der Erde steht. Aufgenommen am 8. November 2022 in den USA.
mondfinsternis-ablauf | MAF_20250314_LunarEclipse_composite | finsternis mond | bord | Montage | Ablauf einer Mondfinsternis | Sieben Aufnahmen vom 14. März 2025, vom Beginn bis zur totalen Finsternis.
mars | PIA00407 | planeten mars | usgs | Montage | Mars | Oben ist die helle Eiskappe zu sehen.
mars-hubble | GSFC_20171208_Archive_e000332 | mars | hubblem |  | Mars im Weltraumteleskop Hubble | Aufgenommen am 12. Mai 2016, als Mars der Erde nahe kam.
mars-vulkan | PIA00300 | mars | usgs | Montage | Vulkan Olympus Mons auf dem Mars | Er ist der größte bekannte Vulkan im Sonnensystem und am Fuß mehr als 600 Kilometer breit.
mars-sonnenuntergang | PIA19400 | mars | tamu |  | Sonnenuntergang auf dem Mars | Feiner Staub in der Marsluft lässt den Himmel rund um die Sonne blau leuchten. Fotografiert 2015 vom Rover Curiosity.
mars-rover-hubschrauber | PIA24542 | mars raketen | msss | Montage | Rover Perseverance und Hubschrauber Ingenuity | Ein Selfie auf dem Mars, zusammengesetzt aus 62 Einzelbildern. Der kleine Hubschrauber links steht rund 4 Meter vom Rover entfernt.
mars-rover | PIA22486 | mars raketen | msss | Montage | Rover Curiosity auf dem Mars | Das Selfie entstand 2018 während eines Staubsturms auf dem Mars.
mars-monde | PIA17305 | mars | gsfca | Montage | Mars und seine zwei Monde | Phobos ist der innere und Deimos der äußere Mond.
mars-phobos | PIA10368 | mars | arizona |  | Marsmond Phobos | Phobos ist der größere der beiden Marsmonde. Fotografiert 2008 aus 6.800 Kilometern Entfernung.
jupiter | PIA02873 | planeten jupiter | arizonaj | Computerbild | Jupiter | Aus vier Aufnahmen der Raumsonde Cassini berechnet. Der schwarze Punkt ist der Schatten des Mondes Europa.
jupiter-hubble | GSFC_20171208_Archive_e000103 | jupiter | hubble |  | Jupiter mit dem Großen Roten Fleck | Jupiter ist der größte Planet des Sonnensystems. Aufgenommen 2017 vom Weltraumteleskop Hubble.
jupiter-monde | PIA01400 | jupiter | dlr | Montage | Die vier größten Jupitermonde | Von links nach rechts: Io, Europa, Ganymed und Kallisto. Ihre Größen sind im richtigen Verhältnis gezeigt.
jupiter-familie | PIA00600 | jupiter | dlr | Montage | Jupiter mit seinen vier größten Monden | Von oben nach unten: Io, Europa, Ganymed und Kallisto. Der Große Rote Fleck ist ein Sturm und größer als die Erde.
saturn | PIA06193 | planeten saturn | ssi |  | Saturn mit seinen Ringen | Zusammengesetzt aus 126 Aufnahmen, die die Raumsonde Cassini 2004 gemacht hat. Die Farben sind natürlich.
saturn-abschied | PIA21345 | saturn | ssic |  | Saturn von oben | Einer der letzten Blicke der Raumsonde Cassini auf den ganzen Saturn, aufgenommen 2016. Sie umkreiste ihn 13 Jahre lang.
saturn-gegenlicht | PIA17172 | saturn erde | ssic | Montage | Saturn im Gegenlicht | Die Sonne steht hinter Saturn und lässt seine Ringe leuchten. Aufgenommen 2013 von der Raumsonde Cassini.
saturn-monde | PIA14912 | saturn | ssic |  | Saturnmonde Titan und Dione | Der orangefarbene Titan ist Saturns größter Mond. Er wirkt hier nur kleiner, weil er weiter entfernt ist.
uranus | PIA18182 | planeten uranus | jplc |  | Uranus | Aufgenommen 1986 von der Raumsonde Voyager 2.
uranus-hubble | stsci-h-p1906c-f-514x514.a | uranus | hubbleu | Farben verändert | Uranus mit heller Wolkenkappe | Über dem Nordpol liegt eine riesige helle Wolkendecke. Aufgenommen 2018 vom Weltraumteleskop Hubble.
neptun | PIA01492 | planeten neptun | jpl | Farben verstärkt | Neptun | Der dunkle Fleck in der Mitte ist ein Sturm. Aufgenommen von der Raumsonde Voyager 2 aus rund 7 Millionen Kilometern Entfernung.
neptun-wolken | PIA00063 | neptun | jpl |  | Wolken auf Neptun | Helle Wolkenstreifen in der Atmosphäre, fotografiert von der Raumsonde Voyager 2.
neptun-triton | PIA00317 | neptun | usgs | Farben verändert | Neptunmond Triton | Zusammengesetzt aus Aufnahmen, die Voyager 2 im Jahr 1989 beim Vorbeiflug gemacht hat.
pluto | PIA19952 | klein | pluto | Farben verstärkt | Zwergplanet Pluto | Fotografiert am 14. Juli 2015 von der Raumsonde New Horizons.
ceres | PIA18920 | klein | dawn |  | Zwergplanet Ceres | Fotografiert 2015 von der Raumsonde Dawn aus rund 46.000 Kilometern Entfernung.
vesta | PIA14894 | klein | dawn |  | Asteroid Vesta | Vesta ist von Kratern und langen Rillen bedeckt. Fotografiert 2011 von der Raumsonde Dawn.
komet | KSC-97pc558 | klein | shelton |  | Komet Hale-Bopp | Der Komet mit seinem hellen Schweif am Abendhimmel über Florida, fotografiert am 31. März 1997.
komet-neowise | NHQ202007180001 | klein iss | ingalls |  | Komet Neowise und Raumstation ISS | Der helle Strich oben ist die Raumstation ISS. Sie bewegte sich weiter, während die Kamera 10 Sekunden lang aufnahm.
sternschnuppe | NHQ202108110001 | klein sterne | ingalls |  | Sternschnuppe | Eine Sternschnuppe der Perseiden, die jedes Jahr wiederkehren. Fotografiert im August 2021, 30 Sekunden belichtet.
milchstrasse | PIA10748 | sterne | jplc | Zeichnung | Unsere Milchstraße | So stellt man sich unsere Galaxie von oben vor: mit einem Balken in der Mitte und großen Spiralarmen.
milchstrasse-iss | iss071e256593 | sterne iss | nasa |  | Die Milchstraße hinter einem Raumschiff | Blick aus der Raumstation ISS. Rechts ist ein Raumschiff vom Typ Dragon angedockt.
sternspuren | iss073e0427643 | sterne iss | nasa |  | Sternspuren | Die Kamera nahm 31 Minuten lang auf. Weil die Raumstation ISS dabei weiterflog, wurden aus den Sternen Bögen.
carinanebel | carina_nebula | sterne | webb | Farben verändert | Hier entstehen Sterne | Rand einer Gaswolke im Carinanebel, rund 7.600 Lichtjahre entfernt. Aufgenommen vom James-Webb-Weltraumteleskop in Infrarotlicht.
saeulen | GSFC_20171208_Archive_e000842 | sterne | saeulen | Farben verändert | Säulen der Schöpfung | Durch die Wolken aus Gas und Staub sind im Infrarotlicht auch Sterne dahinter zu sehen. Aufgenommen vom Weltraumteleskop Hubble.
orionnebel | PIA01322 | sterne | orion | Farben verändert | Orionnebel | In dieser Wolke aus Gas und Staub entstehen junge Sterne. Sie ist rund 1.500 Lichtjahre entfernt.
apollo-mannschaft | 8903695 | mondlandung | nasa |  | Die Mannschaft von Apollo 11 | Von links: Neil Armstrong, Michael Collins und Buzz Aldrin.
fussabdruck | as11-40-5878 | mondlandung mond | nasa |  | Fußabdruck auf dem Mond | Abdruck eines Astronautenstiefels im Mondstaub, fotografiert am 20. Juli 1969.
astronaut-mond | as11-40-5902 | mondlandung mond | nasa |  | Astronaut auf dem Mond | Buzz Aldrin geht am 20. Juli 1969 neben der Mondlandefähre. Neil Armstrong hat das Foto gemacht.
landefaehre | as11-40-5927 | mondlandung | nasa |  | Mondlandefähre von Apollo 11 | Mit dieser Fähre landeten Neil Armstrong und Buzz Aldrin auf dem Mond.
rueckflug-mond | as11-44-6642 | mondlandung erde | nasa |  | Landefähre, Mond und Erde | Die Landefähre kehrt zum Raumschiff zurück, das den Mond umkreist. Michael Collins hat das Foto gemacht.
mondauto | as17-146-22294 | mondlandung | nasa |  | Mondauto neben einem Felsen | Harrison Schmitt arbeitet 1972 bei Apollo 17 neben einem riesigen Felsblock. Vorn steht das Mondauto.
iss | iss066e081311 | iss raketen | nasa |  | Die Raumstation ISS | Fotografiert am 8. November 2021 aus einem Raumschiff, das gerade abgelegt hatte.
aussenbordeinsatz | iss038e020224 | iss | nasa |  | Astronaut im Weltall | Mike Hopkins arbeitet außen an der Raumstation ISS. Dort wurde eine kaputte Pumpe ausgetauscht.
haare | iss036e018174 | iss | nasa |  | Haare in der Schwerelosigkeit | Die Haare der Astronautin Karen Nyberg schweben in der Raumstation ISS nach oben.
wasserkugel | iss043e276537 | iss | nasa |  | Schwebende Wasserkugel | Terry Virts lässt in der Raumstation ISS eine Kugel aus Wasser schweben. Eine Brausetablette macht darin Blasen.
schlafen | iss016e008034 | iss | nasa |  | Schlafen im All | Daniel Tani schläft in seinem Schlafsack in der Raumstation ISS.
sport | iss036e005384 | iss | nasa |  | Sport im All | Luca Parmitano läuft in der Raumstation ISS auf einem Laufband.
pflanzen-iss | iss066e008110 | iss | nasa |  | Paprikapflanzen im All | In der Raumstation ISS wachsen scharfe Paprika. Mark Vande Hei hält ihr Wachstum mit Fotos fest.
gerst | jsc2013e069169 | iss | marko |  | Alexander Gerst im Raumanzug | Der deutsche Astronaut der ESA vor seinem ersten Flug, fotografiert 2013.
gerst-versuch | iss040e015532 | iss | nasa |  | Alexander Gerst bei einem Versuch | In der Raumstation ISS untersucht er 2014, wie sich Flüssigkeiten in der Schwerelosigkeit verhalten.
raketenstart | NHQ202211160031 | raketen | kowsky |  | Start der Mondrakete Artemis I | Die Rakete startete am 16. November 2022 in Florida mit dem Raumschiff Orion.
raketenstart-turm | NHQ202211160203 | raketen | ingalls |  | Die Rakete hebt ab | Start von Artemis I am Weltraumbahnhof in Florida, 2022.
spaceshuttle | 201102230004HQ | raketen | ingalls |  | Raumfähre Discovery am Startplatz | Die Raumfähre steht 2011 vor ihrem 39. und letzten Flug.
sojus | 201205150004HQ | raketen | ingalls |  | Start einer Sojus-Rakete | Die Rakete brachte 2012 drei Menschen von Kasachstan aus zur Raumstation ISS.
hubble-teleskop | s31-10-018 | raketen | nasa |  | Weltraumteleskop Hubble | Der Greifarm einer Raumfähre hält das Teleskop, bevor es ausgesetzt wird.
voyager | PIA14111 | raketen | jplc | Zeichnung | Raumsonde Voyager | Die beiden Voyager-Sonden sind 1977 gestartet.
landung-fallschirm | KSC-20221211-PH-JNV01-0004 | raketen | valcarcel |  | Rückkehr zur Erde | Das Raumschiff Orion schwebt an Fallschirmen in den Pazifik. Es war 25 Tage lang zum Mond und zurück unterwegs.
"""


# weiße Ränder, eingeblendete Bildnummern und (Venus) die zweite Fassung in verstärkten Farben abschneiden: links, oben, rechts, unten als Anteil am ganzen Bild
BESCHNITT = {"italien-nacht": (0, 0, 1, .968), "mond-atmosphaere": (0, 0, 1, .966), "venus": (0, 0, .487, 1), "komet": (.028, .104, .973, .896)}


def hole(u):
    with urllib.request.urlopen(urllib.parse.quote(u, safe=":/~%?=&+"), timeout=90) as r:
        return r.read()


def lade(nr, ziel):
    d = json.loads(hole("https://images-api.nasa.gov/search?" + urllib.parse.urlencode({"nasa_id": nr})))["collection"]["items"]
    if not d:
        sys.exit(f"{nr}: nicht gefunden")
    l = [x for x in d[0]["links"] if x.get("render") == "image" and x.get("width")]
    # die kleinste Fassung, die für MAX reicht, sonst die größte
    gross = sorted(l, key=lambda x: max(x["width"], x["height"]))
    x = next((x for x in gross if max(x["width"], x["height"]) >= MAX), gross[-1])
    im = Image.open(io.BytesIO(hole(x["href"]))).convert("RGB")
    if ziel.stem in BESCHNITT:
        l, o, r, u = BESCHNITT[ziel.stem]
        im = im.crop((round(l * im.width), round(o * im.height), round(r * im.width), round(u * im.height)))
    im.thumbnail((MAX, MAX), Image.LANCZOS)
    im.save(ziel, "WEBP", quality=GUETE, method=6)


def main():
    ZIEL.mkdir(parents=True, exist_ok=True)
    gruppen = {k for k, _ in GRUPPEN}
    bilder, regeln = [], {}
    for z in LISTE.strip().splitlines():
        name, nr, gr, wer, art, titel, text = [x.strip() for x in z.split("|")]
        gr = gr.split()
        assert set(gr) <= gruppen, (name, gr)
        ziel = ZIEL / f"{name}.webp"
        if not ziel.exists():
            lade(nr, ziel); print("geladen", name)
        with Image.open(ziel) as im:
            b, h = im.size
        assert name not in {x["n"] for x in bilder}, name
        bilder.append({"n": name, "id": nr, "g": gr, "w": WER[wer], **({"a": art} if art else {}), "t": titel, "x": text, "b": b, "h": h})
        regeln[f"{ORDNER}/{name}.webp"] = "nasa-" + wer
    for f in ZIEL.glob("*.webp"):
        if f.stem not in {x["n"] for x in bilder}:
            f.unlink(); print("entfernt", f.name)
    (WURZEL / "daten" / "weltraum.json").write_text(json.dumps({"ordner": f"bilder/{ORDNER}/", "gruppen": GRUPPEN, "bilder": bilder}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    p = WURZEL / "tools" / "bildquellen.json"
    q = json.loads(p.read_text(encoding="utf-8"))
    q["werke"] = {k: v for k, v in q["werke"].items() if not k.startswith("nasa-")}
    q["bilder"] = {k: v for k, v in q["bilder"].items() if not k.startswith(ORDNER + "/")}
    q["werke"].update({"nasa-" + k: [f"{WER[k]}, images.nasa.gov", WER[k]] for k in dict.fromkeys(v[5:] for v in regeln.values())})
    q["bilder"].update(regeln)
    p.write_text(json.dumps(q, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    subprocess.run([sys.executable, str(WURZEL / "tools" / "bildquellen.py")], check=True)
    print(len(bilder), "Bilder")


if __name__ == "__main__":
    main()
