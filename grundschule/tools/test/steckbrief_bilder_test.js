/* Steckbriefe auf der Themenseite: jede Karte hat ein Bild, Fotos nennen ihre Quelle (auch auf dem Arbeitsblatt), Schrift im dunklen Design lesbar.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/steckbrief_bilder_test.js [Ordner für Bilder] */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", ZIEL = process.argv[2];
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
/* Kontrast der sichtbaren Schrift im Arten-Browser gegen den nächsten deckenden Grund */
const kontrast = p => p.evaluate(() => {
  const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgb = f => { c.clearRect(0, 0, 1, 1); c.fillStyle = f; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data]; };
  const hell = f => { const [r, g, b] = f.map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const grund = e => { for (; e; e = e.parentElement) { const f = rgb(getComputedStyle(e).backgroundColor); if (f[3] === 255) return f.slice(0, 3); } return [255, 255, 255]; };
  return [...document.querySelectorAll(".artv-felder dt, .artv-felder dd, .arb-chip.an, .artv-reiter button, .artv-satz, .artv .arb-quellen a, .arb-k b")].map(e => {
    const a = hell(rgb(getComputedStyle(e).color).slice(0, 3)), b = hell(grund(e));
    return [(Math.max(a, b) + .05) / (Math.min(a, b) + .05), e.className || e.tagName, e.textContent.trim().slice(0, 30)];
  }).sort((x, y) => x[0] - y[0])[0];
});
(async () => {
  const b = await chromium.launch();
  const seite = async (weg, dunkel, groesse = { width: 412, height: 906 }) => {
    const c = await b.newContext({ viewport: groesse, deviceScaleFactor: 2, serviceWorkers: "block" }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await p.goto(BASIS + "#/thema/" + weg); await p.waitForSelector(".arb-k", { timeout: 30000 });
    await p.evaluate(d => document.documentElement.classList.toggle("gs-dunkel", d), dunkel);
    return p;
  };
  const voegel = async () => {
    const p = await seite("sachunterricht/voegel", true);
    const ohne = await p.evaluate(async () => {
      const k = [...document.querySelectorAll(".artenbrowser.frei .arb-k")], aus = [];
      for (const x of k) { const i = x.querySelector(".arb-bild img"); if (i) { i.loading = "eager"; await i.decode().catch(() => {}); } if (!i?.naturalWidth) aus.push(x.textContent.trim()); }
      return k.length ? aus : ["keine Karten"];
    });
    pruefe("Vögel: jeder Steckbrief zeigt ein Bild " + ohne.join(", "), !ohne.length);
    await p.locator(".arb-k", { hasText: "Grünspecht" }).scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
    if (ZIEL) await p.screenshot({ path: ZIEL + "/uebersicht.png" });
    for (const [n, w] of [["Stieglitz", "Alexis Tinker-Tsavalas"], ["Neuntöter", "Dietmar K. L. Moser"], ["Grünspecht", "nbasargin"]]) {
      await p.locator(".arb-k", { hasText: n }).click(); await p.waitForFunction(() => document.querySelector(".artv figure img")?.naturalWidth > 0);
      const t = await p.textContent(".artv-unter");
      pruefe(n + ": Foto mit Urheber und Lizenz", t.includes(w) && t.includes("CC BY 4.0") && /inaturalist\.org\/observations/.test(await p.getAttribute(".artv-unter a", "href")));
      const k = await kontrast(p); pruefe(`${n}: Schrift im dunklen Design, kleinster Kontrast ${k[0].toFixed(1)} (${k[2]})`, k[0] >= 4.5);
      if (ZIEL) await p.screenshot({ path: `${ZIEL}/${n === "Stieglitz" ? "stieglitz" : n === "Neuntöter" ? "neuntoeter" : "gruenspecht"}.png` });
      await p.keyboard.press("Escape"); await p.waitForSelector(".artv", { state: "detached" });
    }
    for (const n of ["Stieglitz", "Neuntöter"]) { await p.locator(".arb-k", { hasText: n }).click(); await p.click(".artv-waehl"); await p.keyboard.press("Escape"); await p.waitForSelector(".artv", { state: "detached" }); }
    await p.click(".arb-wahl .arb-los"); await p.click(".arb-oeffnen"); await p.waitForFunction(() => document.querySelector("svg image[href*='stieglitz']"), null, { timeout: 30000 });
    const s = await p.evaluate(() => [...document.querySelectorAll("svg")].map(x => x.textContent).join(" "));
    pruefe("Arbeitsblatt nennt beide Urheber", s.includes("Alexis Tinker-Tsavalas") && s.includes("Dietmar K. L. Moser"));
    if (ZIEL) { await p.setViewportSize({ width: 1280, height: 1100 }); await p.waitForTimeout(1200); await p.screenshot({ path: ZIEL + "/blatt.png" }); }
  };
  const andere = async (weg, dunkel) => {
    const p = await seite(weg, dunkel, { width: 1280, height: 900 }); await p.locator(".arb-k").first().click();
    const k = await kontrast(p); pruefe(`${weg}, ${dunkel ? "dunkel" : "hell"}: kleinster Kontrast ${k[0].toFixed(1)} (${k[1]}: ${k[2]})`, k[0] >= 4.5);
    if (ZIEL) await p.screenshot({ path: `${ZIEL}/${weg.split("/")[1]}-${dunkel ? "dunkel" : "hell"}.png` });
  };
  /* Lebensmittel: jede Karte mit Bild, jeder neue Steckbrief mit Text- und Fotoquelle, Quellen lassen sich überall ausblenden */
  const lebensmittel = async () => {
    const p = await seite("sachunterricht/ernaehrung", false, { width: 1280, height: 900 });
    const karten = await p.locator(".arb-k").count(), ohneQuelle = [], ohneBild = [], namen = [];
    const alle = await p.evaluate(async () => {   // jede Karte öffnen und Bild und Quellen lesen
      const aus = [];
      for (const k of [...document.querySelectorAll(".arb-k")]) {
        k.click(); const d = document.querySelector(".artv"), i = d.querySelector(".artv-buehne figure img");
        const unter = d.querySelector(".artv-unter small")?.textContent || "", foto = /^Foto/.test(unter), q = [...d.querySelectorAll(".arb-quellen li")].map(x => x.textContent); if (foto) q.push(unter);
        await i?.decode().catch(() => {}); aus.push({ name: d.querySelector("h2").textContent, bild: i?.naturalWidth > 0, foto, q });
        d.querySelector(".artv-zu").click(); while (document.querySelector(".artv")) await new Promise(r => setTimeout(r, 20));
      }
      return aus;
    });
    for (const a of alle) { namen.push(a.name); if (!a.bild) ohneBild.push(a.name); if (a.q.length < (a.foto ? 2 : 1) || a.foto && !/^Foto: .+(CC|gemeinfrei)/.test(a.q.at(-1))) ohneQuelle.push(a.name); }
    pruefe(`Lebensmittel: ${karten} Steckbriefe, alle Bilder laden ` + ohneBild.join(", "), karten >= 78 && !ohneBild.length);
    pruefe("Lebensmittel: alle mit Quelle für den Text und das Foto " + ohneQuelle.join(", "), !ohneQuelle.length);
    pruefe("Lebensmittel: kein Name doppelt", new Set(namen).size === karten);
    const karte = n => p.locator(".arb-k").filter({ has: p.getByText(n, { exact: true }) });
    await karte("Kichererbse").click();
    const t = await p.textContent(".artv-unter small"); pruefe("Kichererbse: Foto mit Urheber und Lizenz: " + t, /^Foto: .+(CC|gemeinfrei)/i.test(t) && await p.locator(".arb-quellen li").count() > 1);
    if (ZIEL) await p.screenshot({ path: ZIEL + "/lebensmittel.png" });
    await p.click("[data-quellen]"); pruefe("Quellen ausgeblendet", !await p.locator(".arb-quellen li").count());
    await p.keyboard.press("Escape"); await p.waitForSelector(".artv", { state: "detached" }); await karte("Tofu").click(); pruefe("bleiben beim nächsten Steckbrief ausgeblendet", !await p.locator(".arb-quellen li").count());
    await p.click("[data-quellen]"); pruefe("und kommen zurück", await p.locator(".arb-quellen li").count() > 1);
  };
  await Promise.all([lebensmittel(), voegel(), andere("sachunterricht/voegel", false), andere("sachunterricht/gewaesser", true), andere("sachunterricht/baeume", true)]);
  await b.close(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
