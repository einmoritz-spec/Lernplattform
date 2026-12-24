/* Bildquellen auf dem Arbeitsblatt (plan/BILDQUELLEN.md): nachfragen, Zeile unten, Schalter, Kopieren, Erinnerung vor dem Druck.
   Aufruf: node grundschule/tools/test/bildquellen_test.js [URL] [Ordner für Bildschirmfotos]   (vorher im Repo: python3 -m http.server 8766) */
const { chromium } = require("playwright");
const URL_ = process.argv[2] || "http://localhost:8766/grundschule/#/arbeitsblatt", FOTOS = process.argv[3];
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info !== "" ? " (" + info + ")" : "")); };

async function seite(br) {
  const c = await br.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block", deviceScaleFactor: FOTOS ? 2 : 1, acceptDownloads: true }), p = await c.newPage(); p.setDefaultTimeout(8000);
  p.on("pageerror", e => ok("Skriptfehler", false, e.message)); await p.addInitScript(() => { window.print = () => { window.GEDRUCKT = (window.GEDRUCKT || 0) + 1; }; });
  await p.goto(URL_); await p.waitForSelector("#abBib .ab-bib-el", { state: "attached", timeout: 60000 }); await p.waitForTimeout(800);
  await p.evaluate(() => {
    const doc = () => { const a = ABSpeicher.aktuell; return typeof a === "function" ? a() : a; };
    window.T = {
      doc, b: () => doc().bs.find(b => b.id === document.querySelector(".ab-bs.gewaehlt")?.dataset.id),
      rein: e => { const o = { bubbles: true, cancelable: true, button: 0, pointerId: 1, pointerType: "mouse", clientX: 50, clientY: 50 }; e.dispatchEvent(new PointerEvent("pointerdown", o)); document.dispatchEvent(new PointerEvent("pointerup", o)); },
      zeile: () => [...document.querySelectorAll(".ab-seite")].map(s => [...s.querySelectorAll("[data-bq] text, [data-bq] circle")].map(t => t.textContent.trim() || "·").join(" ")),
      /* Bild (Farbfläche, je Aufruf anders) wie aus der Zwischenablage einfügen */
      ablage: async html => {
        const c = document.createElement("canvas"); c.width = 160; c.height = 100; const x = c.getContext("2d"); x.fillStyle = `hsl(${Math.random() * 360} 60% 60%)`; x.fillRect(0, 0, 160, 100); x.fillStyle = "#fff"; x.fillRect(Math.random() * 100, 20, 30, 30);
        const dt = new DataTransfer(); dt.items.add(new File([await new Promise(r => c.toBlob(r, "image/png"))], "bild.png", { type: "image/png" })); if (html) dt.setData("text/html", html);
        (document.activeElement || document.body).dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
      },
    };
  });
  p.w = (t = 250) => p.waitForTimeout(t); p.zeile = async () => (await p.evaluate(() => T.zeile())).join(" | ");
  p.neu = async typ => { await p.evaluate(typ => T.rein([...document.querySelectorAll("#abBib .ab-bib-el")].find(x => x.dataset.typ === typ)), typ); await p.w(350); };
  p.einfuegen = async html => { await p.evaluate(() => document.activeElement?.blur()); await p.evaluate(h => T.ablage(h), html || ""); await p.waitForSelector(".ab-qf"); };
  return p;
}
const F = (p, k) => p.locator(`.ab-qf [data-f=${k}]`), K = (p, q) => p.locator(`.ab-qf [data-q=${q}]`), E = (p, s) => p.locator("#abEig " + s).first();
const foto = async (p, name, sel) => { if (FOTOS) await (sel ? p.locator(sel).first() : p).screenshot({ path: `${FOTOS}/${name}.png` }); };

async function antworten(br) {
  const p = await seite(br);
  // Buch mit Vorschlag und Seite
  await p.einfuegen(); await F(p, "t").fill("schulgärten anlegen"); await p.waitForSelector(".ab-qf [data-werk]");
  await p.locator(".ab-qf [data-werk]").first().click(); await F(p, "s").fill("29"); ok("Vorschau im Fenster", /Bild: Lehnert u\. a\. 2016, S\. 29/.test(await p.locator(".ab-qf-so").innerText()));
  await foto(p, "fenster", ".ab-qf-box"); await K(p, "ja").click(); await p.w();
  ok("Buch steht unten", await p.zeile() === "Bild: Lehnert u. a. 2016, S. 29", await p.zeile());
  ok("Quelle am Bild gespeichert", (await p.evaluate(() => T.b().bq))?.a === "buch");
  // Internet: Adresse aus der Ablage
  await p.einfuegen('<img src="https://upload.wikimedia.org/a/b.jpg">'); ok("Adresse vorausgefüllt", await F(p, "u").inputValue() === "https://upload.wikimedia.org/a/b.jpg");
  await F(p, "w").fill("M. Muster"); await F(p, "l").fill("CC BY 4.0"); await K(p, "ja").click(); await p.w();
  ok("Zwei Quellen in einer Zeile", await p.zeile() === "Bilder: Lehnert u. a. 2016, S. 29 · M. Muster, CC BY 4.0, upload.wikimedia.org", await p.zeile());
  const zwei = await p.zeile();
  // letzte Quelle wird vorgeschlagen, gleiche Quelle nur einmal
  await p.einfuegen(); ok("Letzte Quelle vorgeschlagen", /Wie beim letzten Bild/.test(await p.locator(".ab-qf-vor").innerText())); await p.locator(".ab-qf [data-vor]").first().click(); await p.w();
  ok("Gleiche Quelle nur einmal", await p.zeile() === zwei, await p.zeile());
  // selbst gemacht
  await p.einfuegen(); await p.locator(".ab-qf [data-art=eigen]").click(); await K(p, "ja").click(); await p.w();
  ok("Selbst gemacht: nichts auf dem Blatt", await p.zeile() === zwei); ok("Selbst gemacht: kein Hinweis", !await p.locator(".ab-bqfehlt").count());
  for (const k of await p.locator("#abEig .am-gruppe.zu .am-klapp").all()) await k.click();
  ok("Selbst gemacht: kein Schalter", !await E(p, "[data-k=herkunftAus]").count() && await E(p, "[data-bqsrc]").count() === 1);
  await foto(p, "blatt");
  await p.close();
}
async function schalter(br) {
  const p = await seite(br), S = () => E(p, "[data-k=herkunftAus]"), schalten = async () => { await p.evaluate(() => { const e = document.querySelector("#abEig [data-k=herkunftAus]"); e.click(); }); await p.w(); };
  await p.einfuegen(); await F(p, "t").fill("Mein Buch 2020"); await F(p, "s").fill("3-5"); await K(p, "ja").click(); await p.w();
  ok("Freie Eingabe", await p.zeile() === "Bild: Mein Buch 2020, S. 3–5", await p.zeile());
  if (!await S().isVisible()) for (const k of await p.locator("#abEig .am-gruppe.zu .am-klapp").all()) await k.click();
  ok("Schalter im Menü, Standard an", await S().isChecked()); ok("Schalter heißt „Quelle anzeigen“", /Quelle anzeigen/.test(await p.locator("#abEig").innerText()));
  await foto(p, "menue");
  const stelle = () => p.evaluate(() => [...document.querySelectorAll(".ab-bs[data-id]")].map(e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(); }).join(";")), vorher = await stelle();
  await schalten(); ok("Aus: Zeile weg", await p.zeile() === ""); ok("Aus: Quelle bleibt gespeichert", !!(await p.evaluate(() => T.b().bq))); ok("Aus: nichts verrutscht", await stelle() === vorher);
  await schalten(); ok("Wieder an", await p.zeile() === "Bild: Mein Buch 2020, S. 3–5");
  // Quelle im Menü ändern
  await E(p, "[data-bqsrc]").click(); await p.waitForSelector(".ab-qf"); ok("Ändern: alte Angabe steht da", await F(p, "t").inputValue() === "Mein Buch 2020"); await F(p, "s").fill("7"); await K(p, "ja").click(); await p.w();
  ok("Quelle geändert", await p.zeile() === "Bild: Mein Buch 2020, S. 7", await p.zeile());
  await p.keyboard.press("Control+z"); await p.w(); ok("Rückgängig", await p.zeile() === "Bild: Mein Buch 2020, S. 3–5", await p.zeile());
  // ganzes Blatt
  await p.evaluate(() => { T.doc().s.bqAus = true; ABEditor.waehle(document.querySelector(".ab-bs[data-id]").dataset.id); }); await p.evaluate(() => ABEditor.neu?.()); await p.w();
  const seiten = () => p.evaluate(() => { const d = T.doc(), L = AB.layout(d, { loes: false }); return L.seiten.map(x => /data-bq/.test(AB.seiteSvg(L, x, d))).join(); });
  ok("Ganzes Blatt aus", await seiten() === "false"); await p.evaluate(() => { delete T.doc().s.bqAus; }); ok("Ganzes Blatt an", await seiten() === "true");
  // duplizieren behält die Quelle
  await p.evaluate(() => ABEditor.waehle(document.querySelector(".ab-bs[data-id]").dataset.id)); await p.w(); const n = await p.evaluate(() => T.doc().bs.length);
  await p.keyboard.press("Control+d"); await p.w(400); const bq = await p.evaluate(() => T.doc().bs.map(b => b.bq?.t));
  ok("Duplikat behält die Quelle", bq.length === n + 1 && bq.every(t => t === "Mein Buch 2020"), JSON.stringify(bq));
  await p.close();
}
async function fehlt(br) {
  const p = await seite(br);
  await p.einfuegen(); await K(p, "weiss").click(); await p.w();
  ok("Weiß nicht: Hinweis an der Seite", (await p.locator(".ab-bqfehlt").innerText()) === "Quelle fehlt"); ok("Weiß nicht: nichts im Druck", await p.zeile() === "");
  await foto(p, "fehlt");
  await p.einfuegen(); await p.keyboard.press("Escape"); await p.w(); ok("Escape: Bild kommt, Quelle fehlt", (await p.locator(".ab-bqfehlt").innerText()) === "2 Quellen fehlen");
  await p.locator(".ab-bqfehlt").click(); await p.waitForSelector(".ab-qf"); await F(p, "t").fill("Heft A"); await K(p, "ja").click(); await p.w(400);
  ok("Hinweis fragt Bild für Bild", await p.locator(".ab-qf").count() === 1); await K(p, "zu").click(); await p.w(); ok("Eine eingetragen", await p.zeile() === "Bild: Heft A" && (await p.locator(".ab-bqfehlt").innerText()) === "Quelle fehlt", await p.zeile());
  // Erinnerung vor dem Druck
  const drucken = () => p.keyboard.press("Control+p");
  await drucken(); await p.w(500);
  const box = await p.evaluate(() => document.body.innerText.includes("Bei einem Bild fehlt die Quelle")); ok("Erinnerung vor dem Druck", box); await foto(p, "erinnerung");
  await p.getByRole("button", { name: "Trotzdem drucken" }).click(); await p.w(1500); ok("Trotzdem drucken", await p.evaluate(() => window.GEDRUCKT) >= 1);
  await p.evaluate(() => { for (const b of T.doc().bs) if (b.src && !b.bq) b.herkunftAus = true; }); await drucken(); await p.w(800);
  ok("Ausgeschaltet: keine Erinnerung", !await p.evaluate(() => document.body.innerText.includes("fehlt die Quelle")));
  await p.close();
}
async function appBilder(br) {
  const p = await seite(br);
  const r = await p.evaluate(() => ({ q: AB.BILDQUELLEN.q.length, tpw: AB.bq.text(AB.bq.appQuelle("bilder/sachunterricht/tpw/voegel/stockente.webp") || AB.bq.appQuelle("bilder/sachunterricht/tpw/voegel/austernfischer.webp")),
    eigen: AB.bq.appQuelle("bilder/mathe/symmetrie.svg")?.a, fremd: AB.bq.appQuelle("bilder/gibt/es/nicht.webp"), vorschau: AB.bq.text(AB.bq.appQuelle("bilder/_v/schulgarten/geraete/harke.webp")) }));
  ok("App-Bild kennt seine Quelle", /Gretler 2023, S\. /.test(r.tpw), r.tpw); ok("Eigene Zeichnung", r.eigen === "eigen"); ok("Unbekanntes Bild", r.fremd === null); ok("Vorschaubild", r.vorschau === "Lehnert u. a. 2016, S. 29", r.vorschau);
  // Randfälle der Zeile: nie über Inhalt oder Blattrand
  const lage = await p.evaluate(() => {
    const out = [], UM = Object.keys(AB.B).find(t => AB.B[t].umbruch), q = n => Array.from({ length: n }, (_, i) => ({ a: "buch", t: "Autorin Nummer " + i + " u. a. 20" + (10 + i), s: String(i + 3) })), px = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
    for (const fmt of ["a4", "a5"]) for (const quer of [false, true]) for (const rand of [6, 14, 30]) for (const zahl of ["", "l", "m", "r"]) for (const n of [1, 4, 14]) {
      const d = JSON.parse(JSON.stringify(T.doc())); Object.assign(d.s, { format: fmt, quer, rand, seitenzahl: !!zahl, szPos: zahl || "m" }); d.bs = q(n).map((bq, i) => ({ id: "t" + i, typ: "bild", src: px + "#" + i, ratio: 1, breite: 10, align: "links", unter: "", rahmen: false, bq }));
      if (zahl) { d.bs.push({ id: "um", typ: UM }, ...d.bs.map(b => ({ ...b, id: b.id + "b" }))); }   // zwei Seiten, sonst fehlt die Seitenzahl
      const L = AB.layout(d, { loes: false }); for (const s of L.seiten) { const svg = AB.seiteSvg(L, s, d), m = /<g data-bq="1">(.*?)<\/g>/s.exec(svg); if (!m) { out.push([fmt, quer, rand, zahl, n, "keine Zeile"]); continue; }
        const ys = [...m[1].matchAll(/ y="([\d.]+)"/g)].map(x => +x[1]), unten = Math.max(...ys), oben = Math.min(...ys), inhalt = Math.max(...s.stuecke.map(x => x.y + x.h));
        if (zahl) { const text = m[1].replace(/<[^>]*>/g, ""), nr = zahl === "l" ? L.m : zahl === "r" ? L.m + L.cw : L.m + L.cw / 2, xs = [...m[1].matchAll(/ x="([\d.]+)"/g)].map(x => +x[1]);
          if (L.seiten.length < 2) out.push("nur eine Seite"); if (zahl === "l" && Math.min(...xs) < nr + 5) out.push([fmt, quer, rand, zahl, n, "auf der Seitenzahl", text.length]); }
        if (unten > L.H - 2) out.push([fmt, quer, rand, zahl, n, "unter dem Blatt", unten, L.H]); if (oben < inhalt) out.push([fmt, quer, rand, zahl, n, "über Inhalt", oben, inhalt]); }
    } return out; });
  ok("Zeile bleibt im Rand", !lage.length, lage.length + ": " + JSON.stringify(lage.slice(0, 4)));
  await p.close();
}
/* Teilen: Quellen gehen mit, eigene Zeichnungen bleiben eigene; Ausschneidebögen tragen die Quelle in der Karte */
async function teilenUndKarten(br) {
  const p = await seite(br);
  await p.einfuegen(); await F(p, "t").fill("Mein Buch 2020"); await F(p, "s").fill("7"); await K(p, "ja").click(); await p.w();
  await p.evaluate(() => { const d = T.doc(), svg = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="red"/></svg>'); d.bs.push({ ...AB.B.bild.neu(), id: "eigenbild", typ: "bild", src: svg, ratio: 1, breite: 20 }); ABEditor.neuZeichnen?.();
    window.LernplattformTeilen = { ...(window.LernplattformTeilen || {}), werkzeug: async o => { window.LINK = await o.link("blatt"); } }; });
  await p.locator('[data-band="export"]').first().click(); await p.locator('[data-ex="teilen"]').first().click(); await p.waitForFunction(() => window.LINK);
  const link = await p.evaluate(() => window.LINK), q = await seite(br); await q.goto(link); await q.click(".ab-frage .ja"); await q.waitForSelector(".ab-seite [data-bq]", { state: "attached" }); await q.w(600);
  const geteilt = await q.evaluate(() => [...document.querySelectorAll(".ab-seite [data-bq] text")].map(t => t.textContent.trim()).join(" "));
  ok("Geteilt: Quelle dabei", geteilt === "Bild: Mein Buch 2020, S. 7", geteilt); ok("Geteilt: eigene Zeichnung bleibt eigene", !await q.locator(".ab-bqfehlt").count());
  await q.close();
  const k = await p.evaluate(() => { const out = [];
    for (const [typ, def] of Object.entries(AB.B)) { try { const d = JSON.parse(JSON.stringify(T.doc())); d.frei = []; if (typeof def.blatt === "object") Object.assign(d.s, def.blatt); d.bs = [{ ...def.neu?.(), id: "k", typ }]; const L = AB.layout(d, { loes: false });
      const an = L.seiten.map(s => AB.seiteSvg(L, s, d)).join(""); if (!an.includes("data-bqk")) continue;
      d.bs[0].herkunftAus = true; const M = AB.layout(d, { loes: false }), aus = M.seiten.map(s => AB.seiteSvg(M, s, d)).join("");
      out.push([typ, L.seiten.length === M.seiten.length, !aus.includes("data-bqk") && !aus.includes("data-bq=")]); } catch { /* braucht mehr Angaben */ } }
    return out; });
  ok("Ausschneidebögen mit Quelle in der Karte", k.length > 0, "keine gefunden"); for (const [typ, gleich, aus] of k) ok("Bogen " + typ + ": Schalter", gleich && aus === true, JSON.stringify([gleich, aus]));
  await p.close();
}
(async () => {
  const br = await chromium.launch();
  await Promise.all([antworten, schalter, fehlt, appBilder, teilenUndKarten].map(t => t(br).catch(e => ok(t.name, false, e.message.split("\n").slice(0, 9).join(" ")))));
  await br.close(); console.log(`${gut} in Ordnung, ${fehler} Fehler`); process.exit(fehler ? 1 : 0);
})();
