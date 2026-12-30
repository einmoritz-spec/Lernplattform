/* Seefrosch: größter heimischer Frosch, olivgrün mit dunklen Flecken, oft heller Streif in der Rückenmitte, graue Schallblasen hinter den Mundwinkeln (NABU) */
"use strict";
module.exports = require("./teile/frosch.js")({ grund: [112, 122, 58], grund2: [78, 90, 46], fleck: [40, 42, 26], sprenkel: [62, 66, 36], bauch: [214, 208, 176], flanke: [150, 148, 92], leisten: [128, 116, 66], rueckenstreif: [168, 186, 92], flecken: .72, iris: [196, 160, 62], iris2: [92, 72, 30], trommel: [118, 98, 58], schallblasen: [124, 122, 116], schwimmhaut: .84, haut: [122, 118, 74], glanz: .55 },
  { name: "Seefrosch", zusatz: "Bis 14 cm lang, ruft im Mai und Juni laut am Wasser.", laenge: 11, massstab: 1.1, wesen: { rufen: 1, gewichte: { sitzen: 3, drehen: 1.5, huepfen: 1.5, rufen: 3, schwimmen: 3 } } });
