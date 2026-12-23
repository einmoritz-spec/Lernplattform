/* Bearbeiten-Menü (plan/BEARBEITEN_MENUE.md): jeder Baustein der Liste, jede Stufe, dazu die Bedienelemente.
   Aufruf: node grundschule/tools/test/menue_test.js [URL]   (vorher im Repo: python3 -m http.server 8766) */
const { chromium } = require("playwright");
const URL_ = process.argv[2] || "http://localhost:8766/grundschule/#/arbeitsblatt", TEILE = 4;
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info ? " (" + info + ")" : "")); };

async function seite(br) {
  const p = await (await br.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block" })).newPage(); p.setDefaultTimeout(8000);
  p.on("pageerror", e => ok("Skriptfehler", false, e.message));
  await p.goto(URL_); await p.waitForSelector("#abBib .ab-bib-el", { state: "attached", timeout: 60000 }); await p.waitForTimeout(1000);
  await p.evaluate(() => {
    window.T = {
      doc: () => { const a = ABSpeicher.aktuell; return typeof a === "function" ? a() : a; },
      b: () => T.doc().bs.find(b => b.id === document.querySelector(".ab-bs.gewaehlt")?.dataset.id),
      rein: e => { const o = { bubbles: true, cancelable: true, button: 0, pointerId: 1, pointerType: "mouse", clientX: 50, clientY: 50 }; e.dispatchEvent(new PointerEvent("pointerdown", o)); document.dispatchEvent(new PointerEvent("pointerup", o)); document.querySelectorAll(".ab-pop").forEach(x => x.remove()); },
      leeren: () => { for (let i = 0; i < 5; i++) { const e = document.querySelector(".ab-bs[data-id]"); if (!e) break; ABEditor.waehle(e.dataset.id); document.querySelector('#abEig [data-a="weg"]')?.click(); } },
    };
  });
  return p;
}
/* alle Einträge der Bausteinliste */
async function liste(br, teil) {
  const p = await seite(br), n = await p.evaluate(() => document.querySelectorAll("#abBib .ab-bib-el").length);
  for (let i = teil; i < n; i += TEILE) {
    const r = await p.evaluate(async i => {
      const e = document.querySelectorAll("#abBib .ab-bib-el")[i], w = t => new Promise(r => setTimeout(r, t)), box = document.querySelector("#abEig"), f = [];
      if (!e || e.dataset.samml || e.dataset.satz || e.dataset.sympop) return null;
      T.rein(e); await w(60); const d = T.b(); if (!d) return null;
      const name = box.querySelector("h3")?.textContent, pruefe = wo => {
        if (!box.querySelector(".am-gruppe")) f.push(wo + "kein Menü");
        if (/undefined|NaN/.test(box.innerText)) f.push(wo + "undefined im Text");
        for (const s of box.querySelectorAll(".ab-seg[role=group]:not([data-stufe])")) if (!s.querySelector(".an")) f.push(wo + "ohne Stand: " + s.closest(".ab-f").textContent.slice(0, 40));
        for (const x of box.querySelectorAll("input[type=number]")) if (x.value === "") f.push(wo + "Zahl ohne Stand: " + x.dataset.k);
        for (const x of box.querySelectorAll("[data-auswahl]")) if (/Bitte wählen/.test(x.textContent)) f.push(wo + "Auswahl ohne Stand: " + x.dataset.k);
        for (const x of box.querySelectorAll("button,label")) if (x.clientWidth && x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).overflow !== "visible") f.push(wo + "abgeschnitten: " + x.textContent.slice(0, 40));
      };
      box.querySelector(".am-gruppe.zu .am-klapp")?.click(); pruefe("");
      for (const v of ["leicht", "knifflig", "mittel"]) { const s = box.querySelector(`[data-stufe] [data-v=${v}]`); if (!s) continue; s.click(); await w(5); pruefe(v + ": "); if (box.querySelector("[data-stufe] .an")?.dataset.v !== v) f.push("Stufe " + v + " nicht markiert"); if (T.b().niveau) f.push("Stufe druckt Sterne"); }
      T.leeren(); return { name, f: [...new Set(f)] };
    }, i);
    if (r) ok(r.name + " [" + i + "]", !r.f.length, r.f.slice(0, 3).join("; "));
  }
}
async function bedienung(br) {
  const p = await seite(br), E = s => p.locator("#abEig " + s).first(), W = (t = 250) => p.waitForTimeout(t), B = () => p.evaluate(() => T.b());
  const neu = async typ => { await p.evaluate(typ => T.rein([...document.querySelectorAll("#abBib .ab-bib-el")].find(x => x.dataset.typ === typ)), typ); await W(350); };
  await neu("zahlenmauer");
  const n = E("input[type=number][data-k=n]");
  await n.fill("200"); await n.press("Tab"); ok("Zahlfeld zeigt den Höchstwert", +(await n.inputValue()) === (await B()).n && (await B()).n < 200);
  await n.fill(""); await n.press("Tab"); ok("Leeres Zahlfeld bekommt den alten Wert", +(await n.inputValue()) === (await B()).n);
  await E('[data-schritt="1"][data-k=max]').click(); await W(); ok("Zahlenraum springt von 20 auf 50", (await B()).max === 50);
  ok("Stand „Angepasst“", /Angepasst/.test(await E("[data-stufenstand]").innerText()));
  await E("[data-p=zurueck]").click(); await W(); ok("Zurücksetzen", (await B()).max === 20);
  await p.keyboard.press("Control+z"); await W(); ok("Rückgängig nach Zurücksetzen", (await B()).max === 50);
  await E("[data-auswahl]").click(); await W(); ok("Aufgaben nach Bildern", await p.locator(".am-karte").count() > 1);
  await p.keyboard.press("Escape"); await W(); ok("Escape schließt nur die Auswahl", !await p.locator(".am-ansicht").count() && await p.locator("#abEig .am-gruppe").count() > 0);
  await E("[data-p=fest]").click(); await W(); ok("Gesperrt: kein Würfeln", await E("[data-a=wuerfel]").isDisabled());
  await neu("lueckentext"); const text = E(".ab-ce[data-k=text]"); await text.click();
  const marke = w => p.evaluate(w => { const t = document.createTreeWalker(document.querySelector("#abEig .ab-ce[data-k=text]"), 4); let k; while (k = t.nextNode()) { const i = k.data.indexOf(w); if (i >= 0) { getSelection().setBaseAndExtent(k, i, k, i + w.length); return; } } }, w);
  await marke("bunten"); await E("[data-p^=luecke]").click(); await W(400); ok("Lücke aus markiertem Wort", (await B()).text.includes("[bunten]"));
  await marke("bunten"); await E("[data-p^=luecke]").click(); await W(400); ok("Lücke wieder weg", !(await B()).text.includes("[bunten]"));
  await neu("saisonkalender"); await E("[data-mehrliste-k]").click(); await p.locator("[data-am=keine]").click(); ok("Keine: Hinweis statt leerer Aufgabe", await p.locator("[data-am-leer]").isVisible() && (await B()).items.length > 0);
  await p.locator("[data-am=alle]").click(); await W(); ok("Alle", !await p.locator(".am-el:not(.an)").count()); ok("Auswählen sperrt nicht", !(await B()).fest);
}
(async () => {
  const br = await chromium.launch();
  await Promise.all([...Array.from({ length: TEILE }, (_, i) => liste(br, i)), bedienung(br)].map(x => x.catch(e => ok("Abbruch", false, e.message.slice(0, 300)))));
  await br.close(); console.log(`${gut} bestanden, ${fehler} fehlgeschlagen`); process.exit(fehler ? 1 : 0);
})();
