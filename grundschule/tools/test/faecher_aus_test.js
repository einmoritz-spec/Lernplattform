/* Fächer ein- und ausschalten: Musik (später Kunst, Englisch) ist anfangs aus und dann nirgends zu sehen, eingeschaltet überall da.
   Aufruf: Server im Ordner über grundschule/ auf Port 8765 (python3 -m http.server 8765), dann  node tools/test/faecher_aus_test.js */
const { chromium } = require("playwright"), U = (process.env.URL || "http://localhost:8765") + "/grundschule/";
let fehler = 0; const ok = (b, t) => { console.log((b ? "ok     " : "FEHLER ") + t); if (!b) fehler++; };
(async () => {
  const br = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const neu = async an => { const c = await br.newContext({ viewport: { width: 1440, height: 950 }, serviceWorkers: "block" }); await c.addInitScript(l => { if (location.protocol === "about:") return; if (!localStorage.getItem("gsp.faecherAn")) localStorage.setItem("gsp.faecherAn", JSON.stringify(l)); }, an); const p = await c.newPage(); p.js = []; p.on("pageerror", e => p.js.push(e.message)); return p; };
  const auf = async (p, h) => { await p.goto("about:blank"); await p.goto(U + h); await p.waitForFunction(() => document.querySelector("#haupt, main")?.children.length, null, { timeout: 30000 }); await p.waitForTimeout(900); };
  const p0 = await neu([]); await auf(p0, "#/"); const F = await p0.evaluate(() => Object.entries(Faecher.F).map(([id, f]) => ({ id, name: f.name, spaeter: !!f.spaeter, editor: f.editor })));
  const spaet = F.filter(f => f.spaeter); ok(spaet.length > 0 && spaet.every(f => f.id), "spätere Fächer: " + spaet.map(f => f.name).join(", "));
  /* was auf den Seiten von einem Fach zu finden ist */
  const sehen = async (p, f, soll) => {
    const w = soll ? "da" : "weg", gut = (n, t) => ok(soll ? n > 0 : n === 0, `${f.name} ${soll ? "an" : "aus"}: ${t} ${w} (${n})`);
    await auf(p, "#/"); gut(await p.locator(`a[href="#/${f.id}"]`).count(), "Startseite und Kopfzeile");
    gut(await p.evaluate(id => Object.keys(localStorage) && (window.Faecher.sichtbar().includes(id) ? 1 : 0), f.id), "Fächerliste");
    await p.evaluate(() => Suche.auf ? Suche.auf() : document.querySelector("#kSuche")?.click()); const feld = p.locator("#suchEingabe");
    if (await feld.isVisible().catch(() => false)) { await feld.fill(f.name); await p.waitForTimeout(1800); gut(await p.locator(`#suchTreffer a[href^="#/thema/${f.id}/"], #suchTreffer a[href="#/${f.id}"], #suchTreffer a[href^="#/lehrplan/${f.id}"]`).count(), "Suche nach dem Fach"); if (f.id === "musik") { await feld.fill("Bruder Jakob"); await p.waitForTimeout(700); gut(await p.locator('a[href="#/musik/lieder/bruder-jakob"]').count(), "Lied in der Suche"); } await p.keyboard.press("Escape"); } else ok(false, "Suche nicht gefunden");
    await auf(p, "#/arbeitsblatt"); await p.waitForFunction(() => window.ABEditor && document.querySelector("#abBib .ab-bib-el"), null, { timeout: 60000 });
    const hatBst = await p.evaluate(id => (AB.themenBausteine || []).some(t => t.fach === id), f.id);   // neues Fach noch ohne eigene Bausteine: dann ist auch eingeschaltet nichts da
    if (soll && !hatBst) console.log("Hinweis " + f.name + ": noch keine eigenen Bausteine");
    if (!soll || hatBst) gut(await p.locator(`.ab-rail [data-fach="${f.editor}"], .ab-fach[data-fach="${f.editor}"]`).count(), "Bausteine im Editor");
    if (!soll || hatBst) gut(await p.evaluate(k => ABEditor.bausteinListe().filter(e => e.f === k).length, f.editor), "Bausteinliste");
    for (const h of ["#/gestalten/planung", "#/gestalten/jahr", "#/blaetter", "#/gestalten/planung/beispiele", "#/gestalten/beobachtungen", "#/lehrplan/deutsch"]) { await auf(p, h); if (!soll) gut(await p.evaluate(n => [...document.querySelectorAll("main *, #haupt *, header *, nav *")].filter(e => !e.children.length && e.textContent.trim() === n && e.offsetParent).length, f.name), h); }
    await auf(p, `#/thema/${f.id}/x`); if (!soll) ok(/ausgeschaltet/.test(await p.locator("body").innerText()), f.name + " aus: alter Link erklärt sich");
    await auf(p, `#/${f.id}`); ok(/ausgeschaltet/.test(await p.locator("#haupt, main").first().innerText()) !== soll, `${f.name} ${soll ? "an" : "aus"}: Fachseite`);
  };
  const paar = async f => { const a = await neu([]), b = await neu([f.id]); await Promise.all([sehen(a, f, false), sehen(b, f, true)]); ok(!a.js.length && !b.js.length, f.name + ": keine Skriptfehler " + [...a.js, ...b.js].slice(0, 3).join(" | ")); };
  await Promise.all(spaet.map(paar));
  /* Schalter in den Einstellungen */
  const p = await neu([]), f = spaet[0]; await auf(p, "#/"); await p.evaluate(() => document.querySelector("#kFaecher").click()); await p.waitForSelector(`[data-fachan="${f.id}"]`, { state: "attached" });
  ok(!(await p.locator(`[data-fachan="${f.id}"]`).isChecked()), "Einstellungen: " + f.name + " anfangs aus"); ok(await p.locator('[data-fachan="deutsch"]').isChecked(), "Einstellungen: Deutsch anfangs an");
  await p.evaluate(id => document.querySelector(`[data-fachan="${id}"]`).click(), f.id); await p.waitForTimeout(500); ok(await p.locator(`a[href="#/${f.id}"]`).count() > 0, "Einschalten wirkt sofort");
  await p.evaluate(() => document.querySelector('[data-fachan="deutsch"]').click()); await p.waitForTimeout(400); ok(await p.locator('a[href="#/deutsch"]').count() === 0 && await p.locator(`a[href="#/${f.id}"]`).count() > 0, "Deutsch aus, " + f.name + " bleibt an");
  await p.evaluate(id => document.querySelector(`[data-fachan="${id}"]`).click(), f.id); await p.waitForTimeout(400); ok(await p.locator(`a[href="#/${f.id}"]`).count() === 0, "Ausschalten wirkt sofort");
  /* Gemerktes und Favoriten: aus = nicht zu sehen, aber noch gespeichert; an = wieder da */
  if (F.some(x => x.id === "musik" && x.spaeter)) for (const an of [false, true]) {
    const q = await neu(an ? ["musik"] : []); await q.addInitScript(() => { if (location.protocol === "about:") return; localStorage.setItem("gsp.merk", '["musik/stimme"]'); });
    await auf(q, "#/merkliste"); ok((await q.locator('a[href="#/thema/musik/stimme"]').count() > 0) === an && (await q.locator("#merkZahl").textContent()) === (an ? "1" : ""), "Merkliste, Musik " + (an ? "an" : "aus"));
    ok(await q.evaluate(() => localStorage.getItem("gsp.merk")) === '["musik/stimme"]', "Gemerktes bleibt gespeichert");
    await auf(q, "#/arbeitsblatt"); await q.waitForFunction(() => window.ABEditor && document.querySelector("#abBib .ab-bib-el"), null, { timeout: 60000 });
    const k = await q.evaluate(() => Object.keys(localStorage).find(x => /abFav$/.test(x)) || Object.keys(localStorage).find(x => /abBibZuletzt$/.test(x))?.replace("abBibZuletzt", "abFav") || "gsp.abFav");
    await q.addInitScript(k => { if (location.protocol !== "about:") localStorage.setItem(k, '[{"typ":"liedblatt","preset":"musik|lieder-lernen|0","name":"Liedblatt"}]'); }, k);
    await auf(q, "#/arbeitsblatt"); await q.waitForFunction(() => window.ABEditor && document.querySelector("#abBib .ab-bib-el"), null, { timeout: 60000 });
    ok((await q.locator('#abBib .ab-fach[data-fach="fav"] [data-preset^="musik|"]').count() > 0) === an, "Favoriten im Editor, Musik " + (an ? "an" : "aus") + " (" + k + ")");
  }
  await br.close(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
