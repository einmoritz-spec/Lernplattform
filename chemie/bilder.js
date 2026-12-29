// Alle Bilder der Chemie. Fotos und Zeichnungen immer mit Quelle, eigene Schemata stehen in js/schemata.js
import { TREIBHAUS, HOCHOFEN } from './js/schemata.js';
const c = (n) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(n.replaceAll(' ', '_'))}`;
// Name, Beschreibung, Unterschrift, [Datei bei Wikimedia Commons, Urheber, Lizenz, Änderung?], weitere Felder
const foto = (name, alt, unterschrift, [datei, urheber, lizenz, aenderung], mehr = {}) => ({ src: `bilder/${name}.webp`, alt, unterschrift, quelle: { titel: datei.replace(/\.\w+$/, ''), urheber, lizenz, url: c(datei), ...(aenderung ? { aenderung } : {}) }, ...mehr });

export const BILDER = {
  ghs: foto('ghs', 'Sechs GHS-Piktogramme: Flamme, Flamme über Kreis, Ätzwirkung, Totenkopf, Ausrufezeichen, Umwelt', 'Obere Reihe: entzündbar, brandfördernd, ätzend. Untere Reihe: giftig, reizend, umweltgefährlich', ['GHS-pictogram-flamme.svg', 'Vereinte Nationen (UNECE)', 'gemeinfrei', 'sechs Piktogramme zusammengestellt'], { breit: 420 }),
  brenner: foto('brenner', 'Vier Flammen eines Gasbrenners, von gelb leuchtend bis fast unsichtbar blau', '1: Luftzufuhr geschlossen. 4: Luftzufuhr ganz offen, rauschende Flamme', ['Bunsen burner flame types.jpg', 'Arthur Jan Fijałkowski', 'CC BY-SA 3.0']),
  geraete: foto('geraete', 'Bechergläser, Kolben und ein Messzylinder mit farbigen Lösungen', 'Bechergläser, Erlenmeyerkolben, Messzylinder und Messkolben', ['Lab glassware.jpg', 'Tweenk', 'CC BY 3.0']),
  destillation: foto('destillation', 'Zeichnung einer Destillationsapparatur mit Kolben, Kühler und Vorlage', 'Aufbau einer Destillation', ['Simple distillation apparatus.svg', 'Quantockgoblin, Slashme', 'gemeinfrei', 'Ziffern entfernt'], { breit: 460, punkte: [
    { x: 17.4, y: 74, name: 'Destillierkolben', text: 'Hier siedet das Gemisch.' }, { x: 15, y: 92, name: 'Heizplatte mit Heizbad', text: 'Erwärmt gleichmäßig und ohne offene Flamme.' },
    { x: 17.4, y: 16, name: 'Thermometer', text: 'Zeigt die Temperatur des Dampfes, also welcher Stoff gerade übergeht.' }, { x: 53, y: 56, name: 'Kühler', text: 'Der Dampf wird im inneren Rohr wieder flüssig.' },
    { x: 78, y: 47, name: 'Kühlwasser hinein', text: 'Das Wasser kommt unten hinein, damit der Mantel immer ganz gefüllt ist.' }, { x: 47, y: 38, name: 'Kühlwasser heraus', text: 'Oben fließt das erwärmte Wasser ab.' },
    { x: 88.5, y: 85, name: 'Vorlage', text: 'Sammelt das Destillat.' }] }),
  chromatografie: foto('chromatografie', 'Streifen, auf dem schwarze Tinte in blaue, gelbe und rote Flecken getrennt ist', 'Schwarze Stiftfarbe, getrennt auf einer dünnen Trägerschicht', ['TLC black ink.jpg', 'Natrij', 'CC BY-SA 3.0']),
  metalle: foto('metalle', 'Holzspule mit glänzendem Kupferdraht', 'Kupfer lässt sich zu feinem Draht ziehen', ['100 1871.jpg', 'Hawyih', 'gemeinfrei'], { breit: 320 }),
  wasserlaeufer: foto('wasserlaeufer', 'Wasserläufer steht auf der Wasseroberfläche', 'Die Oberflächenspannung trägt den Wasserläufer', ['Gerris lacustris.jpg', 'Hans Hillewaert', 'CC BY-SA 4.0']),
  saurerregen: foto('saurerregen', 'Viele abgestorbene Nadelbäume in einem Bergwald', 'Durch sauren Regen geschädigter Wald im Isergebirge', ['Acid rain woods1.JPG', 'Lovecz', 'gemeinfrei']),
  salz: foto('salz', 'Große würfelförmige Salzkristalle in einer Höhle', 'Salzkristalle im Bergwerk Merkers in Thüringen', ['2007.10.09 Merkers sodium chloride crystals.jpg', 'Wampi', 'CC BY-SA 3.0']),
  tropfstein: foto('tropfstein', 'Tropfsteine an Decke und Boden einer Höhle', 'Tropfsteine in der Atta-Höhle in Attendorn', ['Atta-Höhle.jpg', 'Rainer Lippert', 'gemeinfrei'], { breit: 380 }),
  diamantgraphit: foto('diamantgraphit', 'Schwarzer glänzender Graphit neben einem durchsichtigen Diamanten', 'Graphit und Diamant: beides reiner Kohlenstoff', ['Graphite-and-diamond-with-scale.jpg', 'Robert M. Lavinsky', 'CC BY-SA 3.0']),
  treibhaus: { svg: TREIBHAUS, alt: 'Schema: Sonnenlicht erwärmt den Boden, Treibhausgase strahlen einen Teil der Wärme zurück', unterschrift: 'Treibhausgase halten einen Teil der Wärmestrahlung zurück' },
  raffinerie: foto('raffinerie', 'Raffinerie mit vielen Türmen hinter einem Getreidefeld', 'Raffinerie in Leuna, Sachsen-Anhalt (2009)', ['Industrie- und Chemiepark Infraleuna Leuna Total Raffinerie ehem Leunawerke Sachsen-Anhalt Foto 2009 Wolfgang Pehlemann DSCN2964.jpg', 'Wolfgang Pehlemann', 'CC BY-SA 3.0 de', 'zugeschnitten']),
  bananen: foto('bananen', 'Gelbe Bananen in einem Verkaufsregal', 'Ethen lässt grüne Bananen gelb werden', ['Bananas.jpg', 'Steve Hopson', 'CC BY-SA 2.5']),
  gaerung: foto('gaerung', 'Zwei gebogene Gärröhrchen aus Kunststoff in einer Hand', 'Gärröhrchen: Kohlenstoffdioxid kann heraus, Luft nicht hinein', ['Fermentation lock.JPG', 'KVDP', 'gemeinfrei'], { breit: 320 }),
  ameisen: foto('ameisen', 'Rote Waldameise auf einem Blatt', 'Waldameisen verspritzen zur Abwehr Methansäure', ['Arukuklane.jpg', 'Käpik', 'CC BY-SA 4.0']),
  knoellchen: foto('knoellchen', 'Wurzel mit rosa Knöllchen vor schwarzem Hintergrund', 'In den Knöllchen dieses Schneckenklees leben Bakterien, die Stickstoff binden', ['Medicago italica root nodules 2.JPG', 'Ninjatacoshell', 'CC BY-SA 3.0']),
  katalysator: foto('katalysator', 'Aufgeschnittener Autokatalysator mit feinem Wabenkörper', 'Aufgeschnittener Katalysator: Die Waben ergeben eine riesige Oberfläche', ['Aufgeschnittener Metall Katalysator für ein Auto.jpg', 'Stahlkocher', 'CC BY-SA 2.0']),
  hochofen: { svg: HOCHOFEN, alt: 'Schnitt durch einen Hochofen mit den Zonen Vorwärmen, Reduktion, Kohlung und Schmelzen', unterschrift: 'Zonen im Hochofen' },
  ei: foto('ei', 'Spiegelei mit festem weißem Eiklar', 'Beim Braten denaturiert das Eiweiß und wird fest', ['Fried Egg 2.jpg', 'Matthew Murdoch', 'CC BY 2.0']),
  kupfer: foto('kupfer', 'Stapel dünner Kupferplatten mit einem Etikett', 'Stapel von Katoden aus elektrolytisch gereinigtem Kupfer', ['Copper cathode UMMCII Uralelectromed.jpg', 'Niklitov', 'CC BY-SA 4.0'], { breit: 340 }),
  bleiakku: foto('bleiakku', 'Blaue Autobatterie mit zwei Polen', 'Bleiakku mit 12 V aus sechs Zellen', ['Photo-CarBattery.jpg', 'Shaddack', 'gemeinfrei'], { breit: 380 }),
  rost: foto('rost', 'Stark verrostete Verschraubung', 'Eisen rostet, wo Wasser und Sauerstoff hinkommen', ['Rust03102006.JPG', 'David Corby (Miskatonic)', 'CC BY 2.5']),
  kunststoff: foto('kunststoff', 'Offener Sack mit hellblauen Kunststoffkügelchen', 'Kunststoffgranulat, der Rohstoff für viele Gegenstände', ['Plastic pellets.jpg', 'SuSanA Secretariat', 'CC BY 2.0']),
  recycling: foto('recycling', 'Sieben Recyclingzeichen: 1 PET, 2 HDPE, 3 PVC, 4 LDPE, 5 PP, 6 PS, 7 Other', 'Am Zeichen erkennt man die Sorte. HDPE und LDPE sind PE-HD und PE-LD, 7 steht für alle anderen', ['Resin identification code.svg', 'Filtre', 'CC0', 'Ausschnitt']),
};
