/* Duden Basiswissen Deutsch – Arbeitsblätter, Bereich „Texte schreiben“ (siehe bwgs/kern.js) */
(() => {
"use strict";
const blatt = AB.bwgsBlatt, B = "Texte schreiben";

blatt({ nr: 50, titel: "Sätze ordnen", klasse: "1/2", bereich: B, gruppe: "Erzählen", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Sätze nummerieren", typ: "ordnen", d: { anw: "Lies die Sätze und nummeriere sie in der richtigen Reihenfolge.", geschichte: "eigen",
    text: "Heute ist ein schöner Sommertag.\nLeon macht mit seiner Familie ein Picknick.\nPlötzlich ziehen am Himmel schwarze Wolken auf.\nOje! Was ist das?\nDicke Tropfen fallen auf die Picknickdecke." } },
  { name: "Einen Schluss wählen", typ: "auswahl", d: { anw: "Kreuze einen Schluss an, der dir gefällt, oder denke dir selbst einen aus.", nebeneinander: false,
    text: "\n- Schnell packt die Familie alles ein und läuft zum Auto. Dort wartet sie, bis es aufhört zu regnen.\n- Leon lacht und ruft: „Toll, jetzt muss ich heute Abend wenigstens nicht mehr duschen!“\n- Papa und Leon bauen aus der Picknickdecke ein gemütliches Zelt. Bald hört es wieder auf zu regnen.\n- …" } },
  { name: "Geschichte aufschreiben", typ: "linien", d: { anw: "Schreibe die Geschichte auf. Denke dir eine passende Überschrift aus.", z: 8, modus: "leer" } },
] });
})();
