/* Lurche der Flusslandschaft: [Art, Gewicht, Platz, Angaben]. Zeichnen: js/lurch3d-becken.js, unter Wasser und an Land
   monate: Häufigkeit Januar bis Dezember, 0 bis 1. tag, daemm, nacht: Häufigkeit nach Tageszeit, regen: Faktor bei Regen. zahl: Tiere zusammen. nass: unter Wasser
   raum: Revier in Metern um den Platz (quer, zur Tiefe). fest: liegt da, kommt und geht nicht (Laich, Blatt mit Ei)
   Larven, Laich, Quappen und Molche leben nur in der fischfreien Bucht. Der Feuersalamander setzt Larven ab, keine Eier.
   Quellen: Feuersalamander LWF-Merkblatt 58 und HLNUG 2025; Grasfrosch NLWKN, Vollzugshinweise; Seefrosch und Bergmolch NABU, waldwissen.net. Die Zahlen selbst sind Schätzungen nach diesen Angaben. */
window.FlussLurche = (() => {
"use strict";
const LISTE = [
  /* erwachsen: Ende Februar bis Ende Oktober, nachts und bei Regen auch am Tag */
  ["feuersalamander", 5, "moos", { monate: [0, .15, .7, 1, 1, .8, .7, .8, 1, 1, .15, 0], tag: .02, daemm: .5, nacht: 1, regen: 12, zahl: 1, raum: [.40, .06] }],
  ["feuersalamander-jung", 2, "moos", { monate: [0, 0, .1, .2, .2, .4, 1, 1, 1, .5, 0, 0], tag: .02, daemm: .4, nacht: 1, regen: 10, zahl: 1, raum: [.20, .04] }],
  /* Larven: abgesetzt meist April und Mai, zwei bis vier Monate im Wasser */
  ["feuersalamander-larve", 4, "bucht", { monate: [0, 0, .3, 1, 1, .5, 0, 0, 0, 0, 0, 0], tag: .5, daemm: 1, nacht: 1, regen: 1, zahl: 3, nass: 1, raum: [.22, .06] }],
  ["feuersalamander-larve-gross", 4, "bucht", { monate: [0, 0, 0, 0, .3, 1, 1, .6, .1, 0, 0, 0], tag: .5, daemm: 1, nacht: 1, regen: 1, zahl: 2, nass: 1, raum: [.22, .06] }],
  ["grasfrosch", 3, "ufer", { monate: [0, .2, 1, .8, .5, .7, .8, .8, .8, .5, .05, 0], tag: .35, daemm: 1, nacht: 1, regen: 2, zahl: 1, raum: [.35, .05] }],
  ["grasfrosch-laich", 6, "bucht", { monate: [0, .1, 1, .7, 0, 0, 0, 0, 0, 0, 0, 0], tag: 1, daemm: 1, nacht: 1, regen: 1, zahl: 1, nass: 1, fest: 1 }],
  ["quappe", 5, "bucht", { monate: [0, 0, .1, 1, 1, .3, 0, 0, 0, 0, 0, 0], tag: 1, daemm: .6, nacht: .3, regen: 1, zahl: 7, nass: 1, raum: [.22, .08] }],
  ["quappe-beine", 4, "bucht", { monate: [0, 0, 0, 0, .4, 1, .3, 0, 0, 0, 0, 0], tag: 1, daemm: .6, nacht: .3, regen: 1, zahl: 4, nass: 1, raum: [.22, .08] }],
  ["jungfrosch", 3, "ufer", { monate: [0, 0, 0, 0, 0, .8, 1, .3, 0, 0, 0, 0], tag: .7, daemm: 1, nacht: .5, regen: 3, zahl: 2, raum: [.12, .04] }],
  /* Seefrosch: ruft Mai und Juni, Tag und Nacht, sonnt sich am Ufer */
  ["seefrosch", 4, "ufer", { monate: [0, 0, 0, .6, 1, 1, .9, .9, .7, .2, 0, 0], tag: 1, daemm: .9, nacht: .7, regen: .6, zahl: 1, ruft: [5, 6], raum: [.35, .05] }],
  /* Bergmolch: ab Mitte März im Wasser, ab Juni wieder an Land */
  ["bergmolch", 5, "bucht", { monate: [0, 0, .5, 1, 1, .4, 0, 0, 0, 0, 0, 0], tag: .7, daemm: 1, nacht: 1, regen: 1, zahl: 1, nass: 1, raum: [.24, .06] }],
  ["bergmolch-w", 4, "bucht", { monate: [0, 0, .4, 1, 1, .4, 0, 0, 0, 0, 0, 0], tag: .7, daemm: 1, nacht: 1, regen: 1, zahl: 1, nass: 1, raum: [.24, .06] }],
  ["bergmolch-ei", 2, "bucht", { monate: [0, 0, .1, 1, 1, .5, 0, 0, 0, 0, 0, 0], tag: 1, daemm: 1, nacht: 1, regen: 1, zahl: 1, nass: 1, fest: 1 }],
  ["bergmolch-larve", 3, "bucht", { monate: [0, 0, 0, 0, .3, 1, 1, 1, .4, 0, 0, 0], tag: .6, daemm: 1, nacht: 1, regen: 1, zahl: 2, nass: 1, raum: [.20, .06] }]];
/* monat 1 bis 12, zeit "tag", "daemm" oder "nacht", regen true oder false → Gewicht jeder Zeile jetzt */
const jetzt = (monat, zeit, regen) => LISTE.map(z => [z, z[1] * z[3].monate[monat - 1] * Math.min(1, z[3][zeit] * (regen ? z[3].regen : 1))]).filter(z => z[1] > 0);
/* zieht eine Zeile. plaetze: erlaubte Plätze (sonst alle), ohne: Arten, die schon da sind */
function waehle(monat, zeit, { plaetze, ohne = [], regen = false, zufall = Math.random } = {}) { const L = jetzt(monat, zeit, regen).filter(([z]) => (!plaetze || plaetze.includes(z[2])) && !ohne.includes(z[0])); let r = zufall() * L.reduce((s, z) => s + z[1], 0); for (const [z, g] of L) if ((r -= g) <= 0) return z; return null; }
return { LISTE, jetzt, waehle };
})();
