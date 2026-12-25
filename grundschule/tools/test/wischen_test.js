/* Pop-ups mit dem Finger scrollen: Wischen muss auch gehen, wenn der Finger auf einer Kachel mit overflow:hidden liegt.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/wischen_test.js */
const { chromium } = require("playwright");
const WURZEL = process.env.WURZEL || "http://localhost:8765/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const handy = { viewport: { width: 412, height: 906 }, deviceScaleFactor: 2.8425 }, tablet = { viewport: { width: 1024, height: 768 }, deviceScaleFactor: 2 };
(async () => {
  const b = await chromium.launch();
  const seite = async (g, adresse) => {
    const c = await b.newContext({ serviceWorkers: "block", hasTouch: true, isMobile: true, ...g }), p = await c.newPage(); p.setDefaultTimeout(20000);
    await c.route(/^https:\/\//, r => r.abort()); await p.goto(WURZEL + adresse); const cdp = await c.newCDPSession(p);
    /* von (x, y) aus nach oben wischen */
    p.wisch = async (x, y) => {
      const t = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
      await t("touchStart", y); for (let i = 1; i <= 8; i++) { await t("touchMove", y - i * 15); await p.waitForTimeout(16); } await t("touchEnd"); await p.waitForTimeout(250);
    };
    return p;
  };
  /* auf jede Art von Element in der Liste einmal den Finger setzen */
  const ueberall = async (p, was, teile) => {
    for (const t of teile) {
      const o = await p.evaluate(t => {
        const l = document.querySelector(".bb-inhalt"), r = l.getBoundingClientRect(), e = l.querySelector(t); if (!e) return null; l.scrollTop = 0;
        const m = () => { const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; };
        l.scrollTop = Math.max(0, m()[1] - r.top - r.height / 2); return { ort: m(), start: l.scrollTop, rest: l.scrollHeight - l.clientHeight - l.scrollTop };
      }, t);
      if (!o) { pruefe(`${was}: ${t} gefunden`, false); continue; }
      await p.wisch(...o.ort); pruefe(`${was}: Wischen auf ${t}`, o.rest > 20 && await p.evaluate(() => document.querySelector(".bb-inhalt").scrollTop) - o.start >= Math.min(60, o.rest - 2));
    }
  };
  const browser = (name, g) => async () => {
    const p = await seite(g, "grundschule/#/thema/sachunterricht/voegel"); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 });
    await p.evaluate(() => { Bildbrowser.oeffnen({ waehlen() {} }); }); await p.waitForSelector(".bb-inhalt .bb-ordner"); await p.waitForTimeout(500);
    const hinten = await p.evaluate(() => scrollY);
    await ueberall(p, name + ", Ordner", [".bb-mosaik", ".bb-o-name"]);
    await p.fill(".bb-suche input", "Baum"); await p.waitForSelector(".bb-inhalt .bb-bild"); await p.waitForTimeout(900); await p.evaluate(() => document.activeElement.blur());
    await ueberall(p, name + ", Bilder", [".bb-rahmen", ".bb-bild figcaption"]);
    const m = await p.evaluate(() => { const l = document.querySelector(".bb-inhalt"), r = l.getBoundingClientRect(); l.scrollTop = 0; return [r.left + r.width / 2, r.top + 200]; });
    const k = await p.evaluate(() => { const r = document.querySelector(".bb-suche").getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2 + 130]; }); await p.wisch(...m); await p.wisch(...k);
    pruefe(name + ": Seite dahinter steht still", await p.evaluate(() => scrollY) === hinten);
  };
  /* dieselbe Regel steht in allen drei Fächern: Liste mit überstehender Kachel in einem Pop-up, langer Hintergrund */
  const fach = name => async () => {
    const p = await seite(handy, name + "/"); await p.waitForTimeout(800);
    await p.evaluate(() => {
      document.body.innerHTML = `<div style="height:5000px"></div><div class="overlay" style="padding:0"><div id="kurz" style="width:100px;height:300px;overflow:auto;background:#fff">kurz</div><div id="liste" style="width:200px;height:500px;overflow:auto;background:#fff">${`<div style="height:300px;overflow:hidden"><div style="height:310px">Kachel</div></div>`.repeat(6)}</div></div>`; scrollTo(0, 0);
    });
    const mitte = id => p.evaluate(id => { const r = document.getElementById(id).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .6]; }, id);
    await p.wisch(...await mitte("liste")); pruefe(name + ": Liste im Pop-up scrollt", await p.evaluate(() => document.getElementById("liste").scrollTop) > 60);
    await p.evaluate(() => { const l = document.getElementById("liste"); l.scrollTop = 1e5; }); await p.wisch(...await mitte("liste")); await p.wisch(...await mitte("kurz"));
    pruefe(name + ": am Ende der Liste bleibt die Seite dahinter stehen", await p.evaluate(() => scrollY) === 0);
  };
  await Promise.all([browser("Handy", handy), browser("Tablet", tablet), fach("grundschule"), fach("englisch"), fach("mathe")].map((t, i) => t().catch(e => pruefe("Teil " + (i + 1) + ": " + e.message.slice(0, 300), false)))); await b.close();
  console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
