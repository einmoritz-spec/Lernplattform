/* Art laden: die Kennung ist der Dateiname in arten/, „<art>-<kleid>“ ein anderes Kleid aus derselben Datei (außer es gibt eine eigene): w Weibchen, jung, winter, herbst, w-winter, w-herbst. */
"use strict";
const fs = require("fs"), path = require("path"), ORT = path.join(__dirname, "arten"), DATEN = process.env.DATEN || path.join(__dirname, "daten");
function lade(id) {
  let datei = path.join(ORT, id + ".js"), kleid = "";
  const m = /^(.+?)-(w-winter|w-herbst|w|jung|winter|herbst)$/.exec(id); if (!fs.existsSync(datei) && m) { datei = path.join(ORT, m[1] + ".js"); kleid = m[2]; }
  if (!fs.existsSync(datei)) throw Error("keine Art-Datei für „" + id + "“, vorhanden: " + alle().join(" "));
  return { id, kleid, ...require(datei)(kleid) };
}
const alle = () => fs.readdirSync(ORT).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3));
/* erstes Argument der Werkzeuge: die Kennung */
const kennung = arg => { const id = arg.shift(); if (!id || id.startsWith("-") || /[\/.]/.test(id)) { console.error("Kennung fehlt, etwa: node " + path.basename(process.argv[1]) + " maeusebussard …\nArten: " + alle().join(" ")); process.exit(1); } return id; };
const datei = id => path.join(DATEN, id + ".bin");
module.exports = { lade, alle, kennung, datei, DATEN };
