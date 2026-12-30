/* Fächersymbole als Vorlage für malen.py: node symbole.js <ordner>   (Server wie bei aufnehmen.js) */
const { chromium } = require("playwright");
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 348, height: 348 } });
  for (const n of ["mathe", "deutsch", "sachunterricht", "schulgarten", "werken", "englisch", "kunst", "musik", "gestalten", "arbeitsblatt"]) { await p.setContent(`<body style="margin:0"><img src="http://localhost:8765/grundschule/bilder/symbol-${n}.svg" style="width:348px;height:348px;display:block">`); await p.waitForFunction(() => document.images[0].complete); await p.screenshot({ path: `${process.argv[2]}/sym-${n}.png` }); }
  await b.close(); })();
