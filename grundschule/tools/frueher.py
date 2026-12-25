#!/usr/bin/env python3
"""Sammlung „Früher und heute“ für js/artenstimmen.js: Zeitreihen aus Fotos des Bundesarchivs und Fotos von heute, alle von Wikimedia Commons.

Quelle sind die Tabellen THEMEN und FOTOS. Jedes Foto ist einzeln angesehen. Keine Propagandabilder, keine Uniformen aus der NS-Zeit.
Die Texte sagen nur, was auf den Fotos zu sehen ist oder in der Beschreibung des Bundesarchivs steht. Deren Wortlaut stammt aus der
Entstehungszeit und ist oft politisch gefärbt, deshalb nie übernehmen. Das Jahr ist das Jahr der Aufnahme.
Weiße Ränder und die eingebrannte Bildunterschrift des Bundesarchivs sind abgeschnitten, Urheber und Lizenz stehen dafür bei jedem Foto.

Erzeugt:  bilder/sachunterricht/frueher/    (nur Fehlendes wird geladen, dafür Netz nötig)
          daten/arten/frueher.json
          tools/frueher.json                (Urheber und Lizenz je Foto, damit es ohne Netz geht)
          tools/bildquellen.json            (danach läuft tools/bildquellen.py)
Danach:   python3 tools/klexikon.py && python3 tools/vorschau_erzeugen.py && python3 tools/bildindex.py && python3 tools/bildquellen_pruefen.py
Aufruf:   python3 tools/frueher.py          (im Ordner grundschule/)
"""
import io
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

import bildsammlungen as bs

WURZEL = Path(__file__).resolve().parent.parent
MERK = WURZEL / "tools" / "frueher.json"
ORDNER = "sachunterricht/frueher"
BREITE, GUETE = 960, 80   # die alten Fotos sind bei Commons nur 800 Pixel groß

GRUPPEN = [("schule", "Schule"), ("haushalt", "Haushalt"), ("kindheit", "Kindheit"), ("verkehr", "Verkehr"), ("einkaufen", "Einkaufen"), ("arbeit", "Arbeit"), ("technik", "Technik"), ("orte", "Gleicher Ort")]
# Kürzel | Name | Gruppen | Klexikon-Artikel | Suchwörter | Text
THEMEN = """
klassenzimmer | Im Klassenzimmer | schule | Schule | Unterricht Klasse Schulbank Lehrerin | 1947 sitzen die Kinder in langen Holzbänken hintereinander. 1956 schauen alle nach vorn zur Lehrerin. 2013 stehen die Tische in Gruppen, und an den Wänden hängt viel zum Lernen.
tafel | An der Tafel | schule technik | Schule | Kreide schreiben Whiteboard digital Smartboard | 1954 schreiben die Kinder mit Kreide. 2017 schreibt ein Mädchen in Frankreich mit einem Stift auf einer digitalen Tafel.
schultag | Der erste Schultag | schule kindheit | Schultüte | Einschulung Schultüte Zuckertüte Ranzen | Eine Schultüte gibt es 1948 und auch 1998. Vergleiche die Kleidung und die Schulranzen.
pause | In der Pause | schule kindheit | Schule | Schulhof Hof spielen | 1957 spielen die Kinder vor einer Dorfschule. 1988 ist der Schulhof in Bonn groß und asphaltiert.
geraete | Lernen mit Geräten | schule technik | Computer | Schulfunk Radio Computer Laptop Internet | 1949 hört eine Mädchenklasse in Hamburg Schulfunk, das ist Unterricht aus dem Radio. 1987 teilen sich drei Schüler einen großen Computer. 2011 suchen Schüler am Laptop im Internet.
schulessen | Essen in der Schule | schule kindheit | Schule | Schulspeisung Brötchen Hunger Nachkriegszeit | Nach dem Krieg gab es wenig zu essen. In einem Teil von Berlin bekamen Schulkinder 1946 jeden Tag ein Brötchen in der Schule.
kueche | In der Küche | haushalt | Küche | kochen Herd Spüle | 1953 steht ein Wasserkessel auf dem Herd. 1957 gilt eine Küche mit eingebauter Spüle als modern. 2024 sind auch Herd und Backofen eingebaut.
waschen | Wäsche waschen | haushalt technik | Waschmaschine | Waschtag Waschhaus Waschmaschine Waschbecken | 1957 wäscht eine Frau mit den Händen in einem Becken. 1961 benutzen die Leute einer Siedlung in Nürnberg zusammen ein Waschhaus. 2023 steht die Waschmaschine zu Hause.
buegeln | Bügeln | haushalt | Haushalt | Bügeleisen Bügelmaschine Wäsche | Bügeln mit der Hand macht Mühe. Die Bügelmaschine von 1957 zieht die Wäsche über eine Walze.
abwaschen | Geschirr spülen | haushalt technik | Haushalt | abwaschen abtrocknen Spülmaschine Geschirrspüler | 1951 und 1958 wird das Geschirr in einer Schüssel gespült. 2026 erledigt das eine Spülmaschine.
heizen | Heizen | haushalt technik | Kohle | Ofen Kachelofen Kohle Heizung warm | 1949 baut ein Handwerker einen Kachelofen. 1991 liegen in Naumburg Kohlen auf der Straße. Eine Mutter und ihr Kind tragen sie in den Keller. 2022 regelt ein kleines Gerät an der Wand die Wärme.
kuehlen | Essen kühl halten | haushalt technik | Kühlschrank | Eismann Eis Kühlschrank Eisschrank | Im heißen Sommer 1957 bringt der Eismann in Berlin lange Stangen aus Eis. Damit bleiben Lebensmittel kühl. 2021 braucht der Kühlschrank nur Strom.
wohnen | So sahen Zimmer aus | haushalt kindheit | Haushalt | Wohnzimmer Kinderzimmer Möbel Wohnung | Das Kinderzimmer von 1952 gehört zu einer Musterwohnung in Berlin. Im Wohnzimmer von 1961 hängen runde Papierlampen. Was sieht bei dir anders aus?
spielplatz | Auf dem Spielplatz | kindheit | Spielplatz | Schaukel Sandkasten Rutsche Trümmer spielen | 1946 spielen Kinder in Berlin zwischen zerstörten Häusern. 1955 schaukeln viele zusammen, 1960 ist der Sandkasten voll. 1988 und 2023 gibt es große Klettergeräte.
roller | Roller fahren | kindheit verkehr | Spielzeug | Tretroller Kinder | 1948 haben die Roller kleine Räder. 1961 rollen sie auf dicken Reifen.
hof | Spielen im Hof | kindheit | Spielzeug | Ringelreihen Kreisspiel Drehorgel Leierkasten Straße | 1930 tanzen Kinder in Berlin im Kreis. 1952 spielt im Hof ein Mann auf der Drehorgel.
spielsachen | Spielsachen | kindheit | Spielzeug | Puppe Bausteine Kaufladen Kaufmannsladen Waage | 1948 hat ein Mädchen Waschtag mit den Puppen. 1960 bauen Jungen mit kleinen Steinen. 1988 wiegt ein Kind im Kaufladen Waren ab. Womit spielst du?
schlitten | Schlitten fahren | kindheit | Spielzeug | Rodeln Winter Schnee Trümmer | Im Winter um 1947 rodeln Kinder in Berlin sogar von Trümmerhaufen, also von den Resten zerstörter Häuser.
kindergarten | Im Kindergarten | kindheit | Kindergarten | Mittagsschlaf essen Kita | 1930 sitzen die Kinder im Freien an einem runden Tisch. 1948 halten sie Mittagsschlaf, daneben stehen Schaukelpferde. 1953 hilft eine Frau beim Essen.
weihnachtsmarkt | Auf dem Weihnachtsmarkt | kindheit | Weihnachten | Weihnachtsmann Advent Buden | 1923 steht in Berlin ein Knusperhäuschen. 1948 trifft ein Kind den Weihnachtsmann vor dem Berliner Dom. 2016 gibt es in Freiburg noch immer Buden aus Holz.
weihnachtsbaum | Am Weihnachtsbaum | kindheit | Weihnachten | Heiligabend Geschenke Familie | Eine Familie feiert 1975 Weihnachten. Die Kinder sitzen auf dem Teppich unter dem Baum. Wie feiert ihr Feste?
taxi | Taxi fahren | verkehr technik | Auto | Droschke Kraftdroschke Auto Elektroauto | Taxis hießen früher Droschken. Um 1900 sitzen alle im Freien. Die Droschke von 1904 fährt mit Strom, und der Fahrer sitzt hinter dem Fahrgast. 2006 ist das Taxi hell und hat ein Schild auf dem Dach.
strassenbahn | Mit der Straßenbahn | verkehr | Straßenbahn | Tram Pferd Karlsruhe Bonn Berlin | Um 1935 fahren in Berlin Pferdewagen und Straßenbahn nebeneinander. 1961 und 2017 ist die Straßenbahn in Karlsruhe zu sehen, 1988 der Innenraum einer Bahn in Bonn.
regeln | Den Verkehr regeln | verkehr | Ampel | Polizist Polizei Verkehrserziehung Fahrrad Ampel | 1925 regelt ein Polizist in Berlin den Verkehr mit den Armen. Die weißen Binden mit dem Ring sind gut zu sehen. 1961 üben Kinder mit der Polizei und einer Ampel.
eisenbahn | Mit der Eisenbahn | verkehr technik orte | Eisenbahn | Dampflok Lokomotive Zug ICE Schienenzeppelin Bahnhof Ostbahnhof | 1928 steht eine Dampflok im Schlesischen Bahnhof in Berlin. Heute heißt er Ostbahnhof, und 2025 hält dort ein ICE. Der Schienenzeppelin von 1931 hatte hinten einen Propeller.
luftschiff | Mit dem Luftschiff | verkehr technik | Luftschiff | Zeppelin fliegen Friedrichshafen | 1928 halten viele Menschen das Luftschiff „Graf Zeppelin“ an Seilen fest. 1929 essen die Fahrgäste an Bord in einem Speisesaal.
pferdewagen | Mit dem Pferdewagen | verkehr einkaufen | Pferde | Pferd Fuhrwerk Kartoffelschalen Holz tauschen | 1930 kommt in Berlin ein Pferdewagen durch die Straßen. Die Leute geben Kartoffelschalen ab und bekommen dafür kleines Holz.
laden | Lebensmittel einkaufen | einkaufen | Supermarkt | Selbstbedienung Theke Kasse Kaufhalle Laden | Lange holten Verkäuferinnen die Ware, wie an der Wursttheke von 1952. In Augsburg konnte man sich 1949 schon selbst bedienen. 1974 gibt es in Erfurt viele Kassen. 2014 ist fast alles im Regal.
wochenmarkt | Auf dem Wochenmarkt | einkaufen | Markt | Obst Gemüse Marktstand Bonn Freiburg | Obst und Gemüse am Stand kaufen: Das geht 1957, 1988 und 2018. Suche, was gleich geblieben ist.
baecker | Beim Bäcker | arbeit einkaufen | Bäcker | Backstube Brot Bäckerei Ofen | 1947 schieben Bäcker in Plauen Brote in den Ofen. 1951 wird das Brot über die Theke gereicht, 1988 auch. 2024 zeigen zwei Menschen ihr Gebäck in der Backstube.
getreide | Getreide ernten | arbeit technik | Getreide | Mähdrescher dreschen Bauer Pferd Korn Landwirtschaft | 1952 dreschen viele Menschen zusammen mit einer Maschine. 1957 fährt auf einem großen Gut schon ein Mähdrescher, 1958 mäht ein Bauer noch mit dem Pferd. Neues kommt nicht überall gleichzeitig an. 2023 schafft ein Mähdrescher das Feld allein.
kartoffeln | Kartoffeln ernten | arbeit technik | Kartoffel | Kartoffelroder Acker Landwirtschaft | Im August 1957 sammeln viele Menschen die Kartoffeln mit den Händen auf. Im September 1957 hilft auf einem anderen Hof schon eine Maschine. 2016 zieht ein Traktor eine große Erntemaschine.
melken | Kühe melken | arbeit technik | Milch | Kuh Melkmaschine Melkroboter Bauernhof | Im Januar 1952 melkt eine junge Frau mit den Händen. Im November 1952 zeigt ein Bauer eine neue Melkmaschine. 2025 melkt ein Roboter.
schornsteinfeger | Schornsteinfeger | arbeit | Schornsteinfeger | Kaminkehrer Dach Besen Glück | 1947 und 2009 steigen Schornsteinfeger aufs Dach. 1983 arbeiten sie auf dem Schweriner Schloss. 1965 wollen Kinder in Berlin an den Besen.
post | Pakete austragen | arbeit verkehr | Post | Postbote Paketbote Paket Briefträger | Vor Weihnachten 1956 trägt ein Postbote die Pakete auf der Schulter. 2025 fährt ein Paketauto durch die Stadt.
feuerwehr | Bei der Feuerwehr | arbeit | Feuerwehr | Feuerwehrmann Alarm Spritze Kahn Rutschstange | Im Spreewald fährt die Feuerwehr 1930 mit dem Kahn zum Feuer. In Berlin rutschen die Männer bei Alarm an Stangen hinunter.
bergbau | Im Bergwerk | arbeit | Bergbau | Bergmann Kohle Zeche Ruhrgebiet | 1961 arbeitet ein Bergmann in Essen an einer großen Maschine. Auf dem Helm trägt er eine Lampe.
telefonieren | Telefonieren | technik | Telefon | Telefonzelle Handy Smartphone Vermittlung Fräulein vom Amt | 1928 verbindet eine Frau die Gespräche mit der Hand. 1949 hat das Telefon ein Kabel. 1961 und 1988 geht man unterwegs in eine Telefonzelle. 2026 passt das Telefon in die Hand.
radio | Radio hören | technik | Radio | Rundfunk Kofferradio Kopfhörer Antenne | 1924 hört ein kleines Kind mit Kopfhörern Radio. Daneben steht eine große Antenne. 1954 kann man das Radio an den Strand mitnehmen.
fernsehen | Fernsehen | technik | Fernsehen | Fernseher Fernsehgerät Wohnzimmer | 1960 schauen viele Leute in Höhnstedt zusammen auf ein kleines Gerät. Das Bild von 1969 ist Werbung für einen neuen Farbfernseher.
computer | Computer | technik arbeit | Computer | Rechner Laptop Rechenzentrum | 1965 füllt ein Computer ein ganzes Zimmer. 1974 steht einer an der Universität Leipzig. 1988 passt er auf einen Schreibtisch, 2018 in eine Tasche.
litfasssaeule | Neues an der Litfaßsäule | technik | Zeitung | Plakat Werbung Nachrichten | 1946 lesen Menschen in Berlin, was auf den Plakaten an der Säule steht. Wo erfährst du Neuigkeiten?
freiburg | Freiburg: Münsterplatz | orte einkaufen | Freiburg im Breisgau | Markt Kaufhaus Platz Baden-Württemberg | Das Haus mit den spitzen Türmchen ist das Historische Kaufhaus. 1961 ist davor Wochenmarkt, 2018 ist der Platz fast leer. Woran erkennst du das Haus wieder?
erfurt | Erfurt: Domplatz | orte einkaufen | Erfurt | Dom Markt Blumen Thüringen Obelisk | 1965 werden auf dem Domplatz Blumen verkauft. Den Dom und den spitzen Obelisken davor siehst du auch 2017.
leipzig | Leipzig: Altes Rathaus | orte einkaufen | Leipzig | Markt Rathaus Sachsen | 1956 ist vor dem Alten Rathaus Wochenmarkt. 2026 ist kein Markt zu sehen. Vergleiche das Dach mit den Giebeln.
stralsund | Stralsund: Rathaus | orte verkehr | Stralsund | Markt Rathaus Pferdewagen Mecklenburg-Vorpommern Ostsee | 1953 fährt ein Pferdewagen am Rathaus vorbei. Die Bögen unten am Haus sind auch 2021 zu sehen.
verkehrsturm | Berlin: Verkehrsturm | orte verkehr | Ampel | Potsdamer Platz Ampel Uhr | Der Turm auf dem Potsdamer Platz half 1925, den Verkehr zu regeln. 2009 steht dort ein Nachbau. Die Häuser dahinter sind neu.
"""
# Dateiname | Thema | Jahr | Datei bei Commons | Zuschnitt in Pixeln bei 960 Breite (links oben rechts unten), leer = weiße Ränder selbst finden
FOTOS = """
klassenzimmer-1947 | klassenzimmer | 1947 | Bundesarchiv Bild 183-S77547, Jungen und Mädchen im Schulunterricht.jpg | 
klassenzimmer-1956 | klassenzimmer | 1956 | Bundesarchiv B 145 Bild-F004093-0006, Bonn, Volksschule Venusberg.jpg | 
klassenzimmer-2013 | klassenzimmer | 2013 | Grundschule Haus St Marien Neumarkt - Klassenzimmer 01.JPG | 
tafel-1954 | tafel | 1954 | Bundesarchiv B 145 Bild-F001323-0008, Bonn, Münsterschule.jpg | 
tafel-2017 | tafel | 2017 | Dijon-P1010697.jpg | 
schultag-1948 | schultag | 1948 | Bundesarchiv Bild 183-2005-0830-506, Erster Schultag, Schulspeisung u. Schultüten.jpg | 
schultag-1998 | schultag | 1998 | Schultüte.jpg | 
pause-1957 | pause | 1957 | Bundesarchiv Bild 183-46504-0004, Prötzel, Schulhof der Zentralschule.jpg | 
pause-1988 | pause | 1988 | Bundesarchiv B 145 Bild-F079045-0028, Bonn, Schüler auf dem Schulhof.jpg | 
geraete-1949 | geraete | 1949 | Bundesarchiv Bild 183-2005-0802-515, Hamburg, Hören von Schulfunksendungen.jpg | 
geraete-1987 | geraete | 1987 | Bundesarchiv Bild 183-1987-0427-302, Dittersdorf, Schüler an einem Computer.jpg | 
geraete-2011 | geraete | 2011 | Wikipedia-Schulprojekt an der Waldorfschule Düsseldorf (4095).jpg | 
schulessen-1946 | schulessen | Oktober 1946 | Bundesarchiv Bild 183-2005-0830-510, Berlin, Schulspeisung.jpg | 
kueche-1953 | kueche | 1953 | Bundesarchiv Bild 183-18343-0008, Nordhausen, Blick in eine Küche.jpg | 
kueche-1957 | kueche | 1957 | Bundesarchiv B 145 Bild-F004729-0002, Lobberich, moderner Bauernhof.jpg | 
kueche-2024 | kueche | 2024 | 2024-09-28 ORM Offenburg 041.jpg | 
waschen-1957 | waschen | 1957 | Bundesarchiv B 145 Bild-F004729-0007, Lobberich, moderner Bauernhof.jpg | 
waschen-1961 | waschen | 1961 | Bundesarchiv B 145 Bild-F010863-0003, Nürnberg-Zollhaus, Neubaugebiet, Waschhaus.jpg | 
waschen-2023 | waschen | 2023 | 1. Zora (Domestic work, País Valencià, 2023).jpg | 
buegeln-1954 | buegeln | 1954 | Bundesarchiv Bild 183-28148-0001, Beim Bügeln.jpg | 
buegeln-1957 | buegeln | 1957 | Bundesarchiv B 145 Bild-F004729-0006, Lobberich, moderner Bauernhof.jpg | 
abwaschen-1951 | abwaschen | 1951 | Bundesarchiv Bild 183-12913-0005, Berlin, Abwaschen.jpg | 
abwaschen-1958 | abwaschen | 1958 | Bundesarchiv Bild 183-59747-0001, Beim Abwaschen.jpg | 
abwaschen-2026 | abwaschen | 2026 | Blonde woman loading dishes into a dishwasher in a bright kitchen.jpg | 
heizen-1949 | heizen | 1949 | Bundesarchiv Bild 183-2005-0711-527, Bau eines Kachelofens.jpg | 
heizen-1991 | heizen | 1991 | Bundesarchiv B 145 Bild-F089025-0030, Naumburg, Kohlelieferung an Haushalt.jpg | 
heizen-2022 | heizen | 2022 | Heat pump control panel repair.jpg | 
kuehlen-1957 | kuehlen | 1957 | Bundesarchiv Bild 183-47890-0001, Berlin, Kinder mit dem Eismann.jpg | 
kuehlen-2021 | kuehlen | 2021 | Fruits and Vegetables in Refrigerator - 50837631333.jpg | 
wohnen-1952 | wohnen | 1952 | Bundesarchiv Bild 183-14500-0124, Berlin, Musterwohnung, Kinderzimmer.jpg | 
wohnen-1961 | wohnen | 1961 | Bundesarchiv B 145 Bild-F011036-0001, Langen, Neubaugebiet, Wohnraum.jpg | 
spielplatz-1946 | spielplatz | 1946 | Bundesarchiv Bild 183-M1205-323, Berlin, Savignyplatz, spielende Kinder.jpg | 
spielplatz-1955 | spielplatz | 1955 | Bundesarchiv Bild 183-33165-0001, Erfurt, Spielplatz, Schaukel.jpg | 
spielplatz-1960 | spielplatz | 1960 | Bundesarchiv B 145 Bild-F008026-0004, Bonn, Hofgartenwiese, Spielplatz.jpg | 
spielplatz-1988 | spielplatz | 1988 | Bundesarchiv B 145 Bild-F079078-0023, Bonn, Spielplatz.jpg | 
spielplatz-2023 | spielplatz | 2023 | Kletterstruktur mit Leiter und Rutsche Spielplatz Donauspiel Deichgärten.jpg | 
roller-1948 | roller | 1948 | Bundesarchiv Bild 183-19000-2205, Berlin, Kinder mit Roller.jpg | 
roller-1961 | roller | 1961 | Bundesarchiv Bild 183-81440-0002, Berlin, Weißer See, Kinder mit Tretroller.jpg | 
hof-1930 | hof | 1930 | Bundesarchiv B 145 Bild-P063067, Berlin, Jüdenhof, Kinder beim Spielen.jpg | 
hof-1952 | hof | 1952 | Bundesarchiv Bild 183-15091-0008, Berlin, Hinterhof, spielende Kinder.jpg | 
spielsachen-1948 | spielsachen | 1948 | Bundesarchiv Bild 183-2005-0823-514, Kleines Mädchen spielt mit Puppen.jpg | 
spielsachen-1960 | spielsachen | 1960 | Bundesarchiv B 145 Bild-F009208-0008, Bonn, Kinder im Waisenhaus.jpg | 
spielsachen-1988 | spielsachen | 1988 | Bundesarchiv Bild 183-1988-0218-013, Kindergarten, Kinder beim Spiel.jpg | 
schlitten-1947 | schlitten | um 1947 | Bundesarchiv Bild 183-2005-0825-512, Kinder beim Rodeln.jpg | 6 6 954 650
kindergarten-1930 | kindergarten | 1930 | Bundesarchiv Bild 102-10200, Berlin-Dahlem, Montessori-Kinderheim.jpg | 
kindergarten-1948 | kindergarten | 1948 | Bundesarchiv Bild 183-2005-0822-509, Berlin, Mittagsschlaf im Betriebskindergarten.jpg | 
kindergarten-1953 | kindergarten | 1953 | Bundesarchiv Bild 183-19761-0001, Isseroda, Blick in den Kindergarten.jpg | 
weihnachtsmarkt-1923 | weihnachtsmarkt | 1923 | Bundesarchiv Bild 102-00739, Berlin, Weihnachstmarkt.jpg | 
weihnachtsmarkt-1948 | weihnachtsmarkt | 1948 | Bundesarchiv Bild 183-2005-0807-525, Berlin, Kind und Weihnachtsmann.jpg | 
weihnachtsmarkt-2016 | weihnachtsmarkt | 2016 | Weihnachtsmarkt in Freiburg, Rathausplatz.jpg | 
weihnachtsbaum-1975 | weihnachtsbaum | 1975 | Bundesarchiv B 145 Bild-F047326-0007, Weihnachten vor dem Baum.jpg | 
taxi-1900 | taxi | um 1900 | Bundesarchiv Bild 183-J0716-500-003, Berlin, erste Kraftdroschke.jpg | 
taxi-1904 | taxi | 1904 | Bundesarchiv Bild 183-1990-1126-500, Kraftdroschke.jpg | 
taxi-2006 | taxi | 2006 | Taxi - Mercedes E-Klasse Alternativ.jpg | 
strassenbahn-1935 | strassenbahn | um 1935 | Bundesarchiv Bild 183-1988-1107-500, Berlin, Winter, Pferdegespann und Straßenbahn.jpg | 
strassenbahn-1961 | strassenbahn | 1961 | Bundesarchiv B 145 Bild-F009814-0001, Karlsruhe, Innenstadt mit Straßenbahn.jpg | 
strassenbahn-1988 | strassenbahn | 1988 | Bundesarchiv B 145 Bild-F079046-0008, Bonn, Omnibus.jpg | 
strassenbahn-2017 | strassenbahn | 2017 | Karlsruhe tram 2017 1 (cropped).jpg | 
regeln-1925 | regeln | 1925 | Bundesarchiv Bild 102-01330, Berlin, Verkehrspolizist.jpg | 
regeln-1961 | regeln | 1961 | Bundesarchiv B 145 Bild-F010106-0005, Kinder bei Verkehrserziehung durch Polizei.jpg | 
eisenbahn-1928 | eisenbahn | 1928 | Bundesarchiv Bild 102-01341A, Berlin, Schlesischer Bahnhof, Dampflokomotive 17 1105.jpg | 
eisenbahn-1931 | eisenbahn | 1931 | Bundesarchiv Bild 102-11901, Schienenzeppelin.jpg | 
eisenbahn-2025 | eisenbahn | 2025 | DB ICE4 9230 Berlin Ostbahnhof 11 25.jpg | 
luftschiff-1928 | luftschiff | 1928 | Bundesarchiv Bild 102-00734, Friedrichshafen, Luftschiff Graf Zeppelin.jpg | 
luftschiff-1929 | luftschiff | 1929 | Bundesarchiv Bild 102-08200, Speisesaal an Bord des "Graf Zeppelin".jpg | 
pferdewagen-1930 | pferdewagen | Berlin, 1930 | Bundesarchiv B 145 Bild-P049705, Berlin, Straßenverkauf mit Pferdewagen.jpg | 
laden-1949 | laden | 1949 | Bundesarchiv Bild 183-2005-0807-506, Augsburg, Erster Selbstbedienungsladen.jpg | 
laden-1952 | laden | 1952 | Bundesarchiv Bild 183-16644-0002, Berlin, Zentralmarkthalle, HO-Verkaufsstelle, Wursttheke.jpg | 
laden-1974 | laden | 1974 | Bundesarchiv Bild 183-N0525-0007, Erfurt, Kaufhalle, Kassen.jpg | 
laden-2014 | laden | 2014 | Rewe interior.jpg | 
wochenmarkt-1957 | wochenmarkt | 1957 | Bundesarchiv B 145 Bild-F004632-0004, Bonn, Marktstände auf dem Markt.jpg | 
wochenmarkt-1988 | wochenmarkt | 1988 | Bundesarchiv B 145 Bild-F079081-0020, Bonn, Marktstände.jpg | 
wochenmarkt-2018 | wochenmarkt | 2018 | Münsterplatz (Freiburg im Breisgau) jm88080.jpg | 
baecker-1947 | baecker | 1947 | Bundesarchiv Bild 183-2005-0728-517, Plauen, Bäckerei.jpg | 
baecker-1951 | baecker | 1951 | Bundesarchiv Bild 183-09585-0004, Berlin, Einkauf beim Bäcker.jpg | 
baecker-1988 | baecker | 1988 | Bundesarchiv B 145 Bild-F079097-0017, Göttingen, Bäckerei.jpg | 
baecker-2024 | baecker | 2024 | Arnd Erbel in der Backstube in Dachsbach.jpg | 
getreide-1952 | getreide | 1952 | Bundesarchiv Bild 183-15844-0001, Worin, Ernte, Dreschen.jpg | 
getreide-1957 | getreide | 1957 | Bundesarchiv B 145 Bild-F004599-0002, Zülpich, Getreideernte.jpg | 
getreide-1958 | getreide | 1958 | Bundesarchiv B 145 Bild-F005927-0004, Westerwald, Getreideernte.jpg | 
getreide-2023 | getreide | 2023 | Steinfeld Mähdrescher Luftbild-20230811-RM-171654.jpg | 
kartoffeln-1957 | kartoffeln | August 1957 | Bundesarchiv B 145 Bild-F004601-0007, Zülpich, Kartoffelernte.jpg | 
kartoffeln-1957b | kartoffeln | September 1957 | Bundesarchiv B 145 Bild-F004733-0003, Lobberich, Kartoffelernte.jpg | 
kartoffeln-2016 | kartoffeln | 2016 | John Deere 6534 and WM Kartoffeltechnik WM 4500 DSC00301.jpg | 
melken-1952 | melken | Januar 1952 | Bundesarchiv Bild 183-13294-0001, Friedenburg, Bäuerin beim Melken.jpg | 
melken-1952b | melken | November 1952 | Bundesarchiv Bild 183-17369-0001, Barby, Bauer eine Melkmaschine präsentierend.jpg | 
melken-2025 | melken | 2025 | Lely astronaut 2.jpg | 
schornsteinfeger-1947 | schornsteinfeger | 1947 | Bundesarchiv Bild 183-2005-0712-522, Berlin, Schornsteinfeger.jpg | 
schornsteinfeger-1965 | schornsteinfeger | 1965 | Bundesarchiv Bild 183-D1224-0012-004, Berlin, Schornsteinfeger mit Kindern.jpg | 
schornsteinfeger-1983 | schornsteinfeger | 1983 | Bundesarchiv Bild 183-1983-0201-009, Schwerin, Schornsteinfeger.jpg | 
schornsteinfeger-2009 | schornsteinfeger | 2009 | Kaminkehrer vertical.JPG | 
post-1956 | post | 1956 | Bundesarchiv Bild 183-43422-0001, Briefträger der Deutschen Post mit Paketen.jpg | 
post-2025 | post | 2025 | DHL, Fuerth (LRM 20250208 133618-RR).jpg | 
feuerwehr-1930 | feuerwehr | Oktober 1930 | Bundesarchiv Bild 102-10578, Spreewälder Feuerwehr bei Übung.jpg | 
feuerwehr-1930b | feuerwehr | November 1930 | Bundesarchiv Bild 102-10731, Berlin, Alarm bei der Feuerwehr.jpg | 
bergbau-1961 | bergbau | Essen, 1961 | Bundesarchiv B 145 Bild-F009346-0002, Essen, Bergmann am Kreiselwipper.jpg | 
telefonieren-1928 | telefonieren | 1928 | Bundesarchiv Bild 102-09292, Telefonistin.jpg | 
telefonieren-1949 | telefonieren | 1949 | Bundesarchiv Bild 183-2005-0825-508, Kleines Mächen mit Telefon.jpg | 
telefonieren-1961 | telefonieren | 1961 | Bundesarchiv B 145 Bild-F011047-0004, Wohnungsbau Frankfurt-Main, Telefonzelle.jpg | 
telefonieren-1988 | telefonieren | 1988 | Bundesarchiv B 145 Bild-F079092-0003, Göttingen, Telefonzelle.jpg | 
telefonieren-2026 | telefonieren | 2026 | Persona con telefono.jpg | 
radio-1924 | radio | 1924 | Bundesarchiv Bild 102-08942, Baby hört Radioprogramm.jpg | 
radio-1954 | radio | 1954 | Bundesarchiv Bild 183-26271-0003, Paar im Strandkorb mit Radio.jpg | 
fernsehen-1960 | fernsehen | 1960 | Bundesarchiv Bild 183-72585-0001, Hoehnstedt, Bauern vor dem Fernsehgerät.jpg | 
fernsehen-1969 | fernsehen | 1969 | Bundesarchiv Bild 183-H0812-0031-001, Werbung, RFT Color 20, Fernseher.jpg | 
computer-1965 | computer | 1965 | Bundesarchiv B 145 Bild-F021173-0013, Bonn, Computer im Bundestag.jpg | 
computer-1974 | computer | 1974 | Bundesarchiv Bild 183-N0813-0307, Leipzig, Universität, Rechenzentrum, Computer.jpg | 
computer-1988 | computer | 1988 | Bundesarchiv B 145 Bild-F077869-0019, Jugend-Computerschule mit IBM-PC.jpg | 
computer-2018 | computer | 2018 | Editaton- Dědictví - Evropské příběhy (20).jpg | 
litfasssaeule-1946 | litfasssaeule | Berlin, 1946 | Bundesarchiv Bild 183-2005-0820-519, Berlin, Interssantes an der Litfaßsäule.jpg | 
freiburg-1961 | freiburg | 1961 | Bundesarchiv B 145 Bild-F010469-0003, Freiburg-Breisgau, Markt am Münsterplatz.jpg | 
freiburg-2018 | freiburg | 2018 | 20180423 11 Freiburg - Münsterplatz (39894412760).jpg | 
erfurt-1965 | erfurt | 1965 | Bundesarchiv Bild 183-D0813-0005-001, Erfurt, Wochenmarkt, Domplatz, Dom.jpg | 
erfurt-2017 | erfurt | 2017 | Erfurter Dom und Severikirche..2H1A4456WI.jpg | 
leipzig-1956 | leipzig | 1956 | Bundesarchiv Bild 183-36400-0039, Leipzig, "Altes Rathaus", Wochenmarkt, Wegweiser.jpg | 
leipzig-2026 | leipzig | 2026 | Altes Rathaus (Stará radnice), Leipzig, Sasko, Německo 2026.jpg | 
stralsund-1953 | stralsund | 1953 | Bundesarchiv Bild 183-18512-0006, Stralsund, Rathaus, Pferdefuhrwerk.jpg | 
stralsund-2021 | stralsund | 2021 | 2021 Stralsund 07.jpg | 
verkehrsturm-1925 | verkehrsturm | 1925 | Bundesarchiv Bild 102-01702, Berlin, Ampel am Potsdamer Platz.jpg | 
verkehrsturm-2009 | verkehrsturm | 2009 | Verkehrsturm auf dem Potsdamer Platz - geograph.org.uk - 8736.jpg | 
"""


def rand(im):
    """Weißer Rand und Streifen mit der Bildunterschrift → Ausschnitt. Heller Himmel darf nicht als Rand gelten, deshalb oben und links nur wenig"""
    a = np.asarray(im.convert("L"))
    zeilen, spalten = (a > 222).mean(1), (a > 222).mean(0)

    def lauf(v, anteil):
        letzte = 0
        for i in range(int(anteil * len(v))):
            if v[i] > .86:
                letzte = i + 1
            elif i - letzte > 6:
                break
        return letzte + 3 if letzte else 2
    return lauf(spalten, .03), lauf(zeilen, .03), im.width - lauf(spalten[::-1], .15), im.height - lauf(zeilen[::-1], .35)


def urheber(datei, w):
    """Bundesarchiv verlangt „Bundesarchiv, Signatur / Fotograf“; ohne bekannten Namen „o. Ang.“"""
    m = re.match(r"Bundesarchiv[ _](B[ _]145[ _])?Bild[ _-]([\w-]+)", datei)
    w = re.sub(r"\s*(Unknown author|Unknown|Unbekannt)\b\s*", " ", w).strip(" ;,")
    w = re.sub(r"\s*\[ ?\d ?\]", "", re.sub(r"^([\w-]+), ([\w. ]+)$", r"\2 \1", w))   # „Steiner, Egon“ umdrehen, Fußnoten weg
    return f"Bundesarchiv, {'B 145 Bild-' if m[1] else 'Bild '}{m[2]} / {w or 'o. Ang.'}" if m else w


def foto(name, datei, schnitt, merk):
    ziel = WURZEL / "bilder" / ORDNER / (name + ".webp")
    m = merk.get(datei)
    if not m or not ziel.exists():
        a = bs.angaben(datei)
        roh = bs.hole(re.sub(r"/\d+px-", f"/{BREITE}px-", a.pop("bild")).split("?")[0])
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(roh))).convert("RGB")
        speichere(im, ziel, datei, schnitt)
        m = merk[datei] = a
        MERK.write_text(json.dumps(merk, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print("geladen", name)
    return {"n": f"{ORDNER}/{name}.webp", "w": urheber(datei, m["w"]), "l": bs.lizenz(m["l"]), "o": m["o"]}


def speichere(im, ziel, datei, schnitt):
    if schnitt or datei.startswith("Bundesarchiv"):
        im = im.crop([int(x) for x in schnitt.split()] if schnitt else rand(im))
    ziel.parent.mkdir(parents=True, exist_ok=True)
    im.save(ziel, "WEBP", quality=GUETE, method=6)


def unterzeile(jahre):
    """„1947, 1956 und 2013“"""
    return " und ".join(x for x in (", ".join(jahre[:-1]), jahre[-1]) if x)


def main():
    merk = json.loads(MERK.read_text(encoding="utf-8")) if MERK.exists() else {}
    fotos = list(bs.zeilen(FOTOS, 5))
    themen = {z[0]: z for z in bs.zeilen(THEMEN, 6)}
    assert {f[1] for f in fotos} == set(themen), {f[1] for f in fotos} ^ set(themen)
    arten = []
    for k, name, g, kx, wort, x in themen.values():
        l = [{**foto(d, datei, schnitt, merk), "was": jahr} for d, t, jahr, datei, schnitt in fotos if t == k]
        arten.append({"name": name, "latein": unterzeile([f["was"] for f in l]), "kx": kx, "x": x, "wort": wort, "g": g.split(), "toene": [], "fotos": l,
                      **({"folge": [[i, f["was"]] for i, f in enumerate(l)]} if len(l) > 1 else {})})
    bs.schreibe("frueher", "Früher und heute", GRUPPEN, arten)

    p = WURZEL / "tools" / "bildquellen.json"
    q = json.loads(p.read_text(encoding="utf-8"))
    q["werke"] = {k: v for k, v in q["werke"].items() if not k.startswith("frueher-")}
    q["bilder"] = {k: v for k, v in q["bilder"].items() if not k.startswith(ORDNER + "/")}
    for f in (f for a in arten for f in a["fotos"]):
        k = "frueher-" + Path(f["n"]).stem
        q["werke"][k] = [f"{f['w']}, {f['l']}, commons.wikimedia.org", f"{f['w']}, {f['l']}"]
        q["bilder"][f["n"]] = k
    p.write_text(json.dumps(q, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    subprocess.run([sys.executable, str(WURZEL / "tools" / "bildquellen.py")], check=True)


if __name__ == "__main__":
    main()
