/* Wie lebendig.js, aber im voreingestellten Stil: Playwright, bei dem auf der Startseite die Landschaft steht statt des schlichten Hintergrunds.
   const { chromium } = require("./landschaft.js");   Ein in „gsp.hg“ gespeicherter Hintergrund geht vor */
const pw = require("playwright"), launch = pw.chromium.launch.bind(pw.chromium), dazu = async c => { await c.addInitScript(() => { window.SZ_HG = "ohne"; }); return c; };
module.exports = { ...pw, chromium: { launch: async (...a) => { const b = await launch(...a), neu = b.newContext.bind(b); b.newContext = async (...x) => dazu(await neu(...x)); b.newPage = async (...x) => { const c = await b.newContext(...x), p = await c.newPage(); p.once("close", () => c.close().catch(() => { })); return p; }; return b; } } };
