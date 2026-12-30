/* Wassertiere der Flusslandschaft: [Art, Gewicht, Platz, Angaben]. Zeichnen: js/wasser3d-becken.js
   monate: Häufigkeit Januar bis Dezember, 0 bis 1. tag, daemm, nacht: Häufigkeit nach Tageszeit. zahl: Tiere zusammen. Bucht links bleibt frei für Larven und Laich
   Quellen: Edelkrebs dämmerungs- und nachtaktiv, überwintert im Versteck: nlwkn.niedersachsen.de/download/175254. Groppe dämmerungs- und nachtaktiv, tags zwischen Steinen versteckt: hlnug.de, Artensteckbrief 2020 Groppe.
   Elritze im Schwarm, sucht im Winter eigene Einstände auf: nlwkn.niedersachsen.de/download/50797. Äsche in Kolken und Rinnen, im Winter in langsamen Kolken: wasserundboden.kea-bw.de, Steckbrief Äsche.
   Die Zahlen selbst sind Schätzungen nach diesen Angaben. */
window.FlussTiere = (() => {
"use strict";
const LISTE = [
  ["bachforelle", 5, "kolk", { monate: [.6, .6, .8, 1, 1, 1, 1, 1, 1, .9, .7, .6], tag: .8, daemm: 1, nacht: .3, zahl: 1 }],
  ["bachforelle", 3, "unterstand", { monate: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], tag: 1, daemm: .6, nacht: .4, zahl: 1 }],
  ["aesche", 3, "kolk", { monate: [1, 1, .6, .5, .8, 1, 1, 1, 1, 1, 1, 1], tag: 1, daemm: .8, nacht: .1, zahl: 1 }],
  ["elritze", 4, "kolk", { monate: [.05, .05, .3, .8, 1, 1, 1, 1, .9, .6, .2, .05], tag: 1, daemm: .4, nacht: 0, zahl: 7 }],
  ["groppe", 2, "grund", { monate: [.7, .8, 1, 1, 1, 1, 1, 1, 1, .9, .8, .7], tag: .25, daemm: 1, nacht: 1, zahl: 1 }],
  ["edelkrebs", 2, "unterstand", { monate: [0, 0, .1, .4, .8, 1, 1, 1, 1, .8, .3, 0], tag: .05, daemm: .9, nacht: 1, zahl: 1 }],
  ["koecherfliege", 2, "grund", { monate: [.8, .9, 1, 1, .9, .5, .3, .3, .5, .7, .8, .8], tag: 1, daemm: .8, nacht: .5, zahl: 1 }]];
/* monat 1 bis 12, zeit "tag", "daemm" oder "nacht" → Gewicht jeder Zeile jetzt */
const jetzt = (monat, zeit) => LISTE.map(z => [z, z[1] * z[3].monate[monat - 1] * z[3][zeit]]).filter(z => z[1] > 0);
/* zieht eine Zeile, plaetze: erlaubte Plätze (sonst alle), ohne: Arten, die schon da sind */
function waehle(monat, zeit, { plaetze, ohne = [], zufall = Math.random } = {}) { const L = jetzt(monat, zeit).filter(([z]) => (!plaetze || plaetze.includes(z[2])) && !ohne.includes(z[0])); let r = zufall() * L.reduce((s, z) => s + z[1], 0); for (const [z, g] of L) if ((r -= g) <= 0) return z; return null; }
return { LISTE, jetzt, waehle };
})();
