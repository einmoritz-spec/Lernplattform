/* Art laden: die Kennung ist der Dateiname in arten/, „<art>-w“ das Weibchen, „<art>-winter“ das Winterkleid und so weiter aus derselben Datei (außer es gibt eine eigene), kleid ist der Teil nach dem ersten Strich. */
"use strict";
const fs = require("fs"), path = require("path"), ORT = path.join(__dirname, "arten"), DATEN = process.env.DATEN || path.join(__dirname, "daten");
function lade(id) {
  let datei = path.join(ORT, id + ".js"), kleid = "";
  /* „stockente-schlicht“: die längste Kennung, für die es eine Datei gibt, der Rest ist das Kleid */
  for (let i = id.lastIndexOf("-"); i > 0 && !fs.existsSync(datei); i = id.lastIndexOf("-", i - 1)) { const d = path.join(ORT, id.slice(0, i) + ".js"); if (fs.existsSync(d)) { datei = d; kleid = id.slice(i + 1); } }
  if (!fs.existsSync(datei)) throw Error("keine Art-Datei für „" + id + "“, vorhanden: " + alle().join(" "));
  return { id, kleid, ...require(datei)(kleid) };
}
const alle = () => fs.readdirSync(ORT).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3));
/* erstes Argument der Werkzeuge: die Kennung */
const kennung = arg => { const id = arg.shift(); if (!id || id.startsWith("-") || /[\/.]/.test(id)) { console.error("Kennung fehlt, etwa: node " + path.basename(process.argv[1]) + " maeusebussard …\nArten: " + alle().join(" ")); process.exit(1); } return id; };
const datei = id => path.join(DATEN, id + ".bin");
module.exports = { lade, alle, kennung, datei, DATEN };
