/* Kopf, Reiter und schmale Leiste der Themenseiten (js/thema-navigation.js) am Computer, Tablet und Handy.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node grundschule/tools/test/thema_navigation_test.js */
const { chromium } = require("playwright");
const B = process.argv[2] || "http://localhost:8765/grundschule/index.html";
let schlecht = 0;
const ok = (was, ja, info = "") => { if (!ja) schlecht++; console.log((ja ? "ok     " : "FEHLER ") + was + (ja || info === "" ? "" : " · " + JSON.stringify(info))); };
const GERAETE = [["Computer", 1440, 900], ["Tablet quer", 1180, 820], ["Tablet", 820, 1180], ["Tablet klein", 768, 1024], ["Handy", 390, 844], ["Handy klein", 360, 740]];

async function lauf(b, [name, width, height]) {
  const handy = width <= 700, touch = width < 1200;
  const c = await b.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, serviceWorkers: "block" }), p = await c.newPage(), err = [];
  p.setDefaultTimeout(12000); p.on("pageerror", e => err.push(e.message));
  const w = ms => p.waitForTimeout(ms), t = (was, ja, info) => ok(name + ": " + was, ja, info);
  const auf = async z => { await p.goto(B + z); await p.waitForSelector("#themaReiter a.aktiv"); await w(700); };
  try {
    await auf("#/thema/mathe/einmaleins");
    const l = await p.evaluate(() => {
      const r = s => { const e = document.querySelector(s); if (!e || !e.getClientRects().length) return null; const x = e.getBoundingClientRect(); return { l: x.left, r: x.right, o: x.top, u: x.bottom }; };
      const a = [...document.querySelectorAll("#themaReiter a")].map(e => e.getBoundingClientRect());
      return { zurueck: r("#themaZurueck"), faecher: r("#reiter"), land: r(".land-knopf"), unter: r("#unterleiste > *"), leiste: r("#leiste"), text: r("#a-sachinfo .text p, #a-sachinfo p"), titel: r("#themaKopf h1"),
        a: a.map(x => [x.left, x.right, x.top, x.bottom]), breit: document.documentElement.scrollWidth, suche: r("#kMenue"), namen: [...document.querySelectorAll("#themaReiter a")].map(e => e.innerText.trim().split("\n")[0]) };
    });
    t("keine Fächer, kein Bundesland, keine Unterleiste im Kopf", !l.faecher && !l.land && !l.unter, l);
    t("nichts ragt seitlich heraus", l.breit <= width, l.breit);
    t("Titel steht auf der Seite", !!l.titel);
    t("Reiter in einer Zeile, ohne Überlappung", l.a.every((x, i) => Math.abs(x[2] - l.a[0][2]) < 2 && x[1] <= width + 1 && (!i || x[0] >= l.a[i - 1][1] - 1)), l.a);
    if (handy) {
      t("Reiter am unteren Rand, groß genug", l.a[0][3] >= height - 40 && l.a.every(x => x[3] - x[2] >= 40), l.a);
      const pille = await p.evaluate(() => { const n = document.querySelector("#themaReiter"), x = n.getBoundingClientRect(); return { l: x.left, r: innerWidth - x.right, u: innerHeight - x.bottom, rund: parseFloat(getComputedStyle(n).borderRadius) >= x.height / 2 - 1, passt: [...n.querySelectorAll("a")].every(a => a.scrollWidth <= a.clientWidth) }; });
      t("Reiter stehen als Pille frei", pille.l >= 8 && Math.abs(pille.l - pille.r) < 2 && pille.u >= 8 && pille.rund && pille.passt, pille);
    } else {
      t("Reiter beginnen links nach dem Zurück-Pfeil", l.a[0][0] - l.zurueck.r < 40, [l.zurueck, l.a[0]]);
      t("Reiter stoßen nicht an die Knöpfe rechts", l.a.at(-1)[1] < l.suche.l, l);
      t("Leiste schmal und neben dem Text", l.leiste.r - l.leiste.l <= 130 && l.leiste.r <= l.text.l, [l.leiste, l.text]);
    }
    /* Seit dem großen Themenbild im Kopf (29.12.2026, Entscheidung von Moritz) beginnt der Text tiefer als vorher */
    t("Inhalt beginnt früh", l.text.o < (handy ? 480 : 400), l.text.o);
    const k = await p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(), b = r("#themaKopf .tbild"), g = document.createRange(), h = (g.selectNodeContents(document.querySelector("#themaKopf h1")), g.getBoundingClientRect()), a = r("#merkKnopf"), i = document.querySelector("#themaKopf .tbild img"); return { bl: b.left, br: b.right, bu: b.bottom, ho: h.top, hr: h.right, ar: a.right, da: i.naturalWidth > 0, kopf: r("#themaKopf").height }; });
    t("Themenbild geht bis an den rechten Rand", k.da && Math.abs(k.br - width) < 2 && (!handy || Math.abs(k.bl) < 2), k);
    t("Titel und Knöpfe liegen nicht auf dem Bild", handy ? k.ho >= k.bu : k.hr < k.bl + 100 && k.ar < k.bl, k);
    await p.click("#themaKopf .quellen-gruppe > a"); await w(300);
    t("Liste der Quellen liegt ganz vorn", await p.evaluate(() => { const l = document.querySelector("#themaKopf .quellen-liste"), x = l.getBoundingClientRect(); return x.height > 20 && x.left >= 0 && x.right <= innerWidth + 1 && [[8, 8], [x.width / 2, x.height - 8]].every(([a, b]) => x.top + b > innerHeight - 70 || l.contains(document.elementFromPoint(x.left + a, x.top + b))); }));
    await p.evaluate(() => document.querySelectorAll(".chip-gruppe.offen").forEach(e => e.classList.remove("offen")));

    /* Titel wandert beim Lesen in den Kopf */
    await p.evaluate(() => scrollTo(0, 1500)); await w(500);
    if (!handy) t("Titel im Kopf nach dem Rollen", await p.evaluate(() => document.documentElement.classList.contains("titel-weg") && document.querySelector(".tn-titel").getClientRects().length > 0));
    const vor = await p.evaluate(() => scrollY);
    if (handy) {
      await p.evaluate(() => scrollBy(0, -200)); await w(400);
      await p.click("#themaInhalt"); await p.waitForSelector(".m-blatt.auf");
      t("Inhaltsliste offen", await p.evaluate(() => document.querySelectorAll(".m-blatt.auf a, .m-blatt.auf button").length > 3));
      await p.keyboard.press("Escape"); await w(500); t("Esc schließt nur die Liste", !await p.$(".m-blatt.auf") && /thema\/mathe\/einmaleins/.test(p.url()));
    } else {
      await p.click("#leiste .eintrag.aktiv"); await w(250);
      const n = await p.evaluate(() => { const e = document.querySelector(".tn-liste"), r = e?.getBoundingClientRect(); return e && r.height ? [e.querySelectorAll("a").length, r.right, r.bottom] : null; });
      t("Liste der Unterkapitel im Bild", n && n[0] > 3 && n[1] <= width && n[2] <= height, n);
      await p.keyboard.press("Escape"); await w(300);
      t("Esc schließt nur die Liste", !await p.evaluate(() => document.querySelector(".tn-liste")?.getClientRects().length) && /thema\/mathe\/einmaleins/.test(p.url()) && Math.abs(await p.evaluate(() => scrollY) - vor) < 5);
      await p.click("#leiste .eintrag.aktiv"); await w(250); await p.locator(".tn-liste a").nth(3).click(); await w(900);
      t("Sprung zum Unterkapitel, Liste zu", !await p.evaluate(() => document.querySelector(".tn-liste")?.getClientRects().length) && await p.evaluate(() => scrollY) !== vor);
    }

    /* Reiter, Klassenfilter, Zurück */
    await p.evaluate(() => scrollTo(0, 0)); await w(400);
    await p.click('#themaReiter a[data-g="material"]'); await w(900);
    t("Reiter wechselt den Inhalt", await p.evaluate(() => document.querySelector('#themaReiter a[data-g="material"]').classList.contains("aktiv") && !!document.querySelector("#a-blaetter")?.getClientRects().length));
    const filter = "#a-blaetter h2 [data-klasse], #a-blaetter h2 button, #a-blaetter h2 a";
    t("Klassenfilter neben den Arbeitsblättern", await p.locator(filter).count() >= 4, await p.locator(filter).count());

    /* Menü */
    await p.click("#kMenue"); await p.waitForSelector("#kKlasse", { state: "visible" });
    const m = await p.evaluate(() => ({ dunkel: !!document.querySelector("#kMDunkel"), land: document.querySelectorAll("#landMenue button, #landMenue a").length }));
    t("Menü: Klassenwerkzeuge, dunkler Modus, Bundesland", m.dunkel && m.land >= 4, m);
    await p.locator("#kMDunkel").scrollIntoViewIfNeeded(); await p.click("#kMDunkel"); await w(300);
    t("Dunkler Modus schaltet", await p.evaluate(() => document.documentElement.classList.contains("gs-dunkel")));
    if (await p.isVisible("#kKlasse")) { await p.keyboard.press("Escape"); await w(200); }

    await p.evaluate(() => scrollTo(0, 0)); await w(400); await p.click("#themaZurueck"); await w(700);
    t("Pfeil führt zur Übersicht, Fächer wieder da", /#\/mathe/.test(p.url()) && await p.evaluate(() => !document.querySelector("#themaReiter") && !document.documentElement.classList.contains("thema")), p.url());

    /* Themenfeld */
    await auf("#/thema/sachunterricht/teich-see");
    t("Themenfeld: Nachbarthemen unter dem Titel, nichts ragt heraus", await p.evaluate(() => document.querySelectorAll(".th-feld a").length > 5 && document.documentElement.scrollWidth <= innerWidth));

    /* Lehrplan nutzt weiter die breite Leiste */
    await p.goto(B + "#/lehrplan/mathe/th/b1-0"); await w(1200);
    t("Lehrplan lädt", await p.evaluate(() => !!document.querySelector(".lp-seite") && !document.documentElement.classList.contains("thema")));
    t("keine Skriptfehler", !err.length, err);
  } catch (e) { t("Abbruch", false, e.message.slice(0, 300)); }
  await c.close();
}
(async () => {
  const b = await chromium.launch();
  for (let i = 0; i < GERAETE.length; i += 3) await Promise.all(GERAETE.slice(i, i + 3).map(g => lauf(b, g)));
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "Alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
