/* Voreingestellt ist auf der Startseite der Stil „Buntstift“. Tests und Werkzeuge, die die lebendige Landschaft brauchen, holen sich Playwright hierüber:
   const { chromium } = require("./lebendig.js");   Ein in „gsp.szene“ gespeicherter Stil geht vor */
const pw = require("playwright"), launch = pw.chromium.launch.bind(pw.chromium), dazu = async c => { await c.addInitScript(() => { window.SZ_STIL = "leben"; }); return c; };
module.exports = { ...pw, chromium: { launch: async (...a) => { const b = await launch(...a), neu = b.newContext.bind(b); b.newContext = async (...x) => dazu(await neu(...x)); b.newPage = async (...x) => { const c = await b.newContext(...x), p = await c.newPage(); p.once("close", () => c.close().catch(() => { })); return p; }; return b; } } };
