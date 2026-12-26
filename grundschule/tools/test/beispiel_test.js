/* „Erstes als Beispiel ausfüllen“: Wo der Schalter angeboten wird, muss auf dem Blatt auch etwas dazukommen.
   Prüft jeden Baustein der Liste samt seinen Auswahlfeldern, die Verbinden-Aufgaben (Linie beginnt beim ersten Element)
   und Antworten aus mehreren Teilen (Bruch, Kreuzworträtsel, wörtliche Rede …).
   Aufruf: node grundschule/tools/test/beispiel_test.js [URL]   (vorher im Repo: python3 -m http.server 8766) */
const { chromium } = require("playwright");
const URL_ = process.argv[2] || "http://localhost:8766/grundschule/#/arbeitsblatt", TEILE = 4;
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info ? " (" + info + ")" : "")); };

async function seite(br) {
  const p = await (await br.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block" })).newPage();
  p.on("pageerror", e => ok("Skriptfehler", false, e.message));
  await p.goto(URL_); await p.waitForSelector("#abBib .ab-bib-el", { state: "attached", timeout: 60000 }); await p.waitForTimeout(1000);
  await p.evaluate(() => {
    const doc = () => { const a = ABSpeicher.aktuell; return typeof a === "function" ? a() : a; };
    window.T = {
      b: () => doc().bs.find(b => b.id === document.querySelector(".ab-bs.gewaehlt")?.dataset.id),
      rein: e => { const o = { bubbles: true, cancelable: true, button: 0, pointerId: 1, pointerType: "mouse", clientX: 50, clientY: 50 }; e.dispatchEvent(new PointerEvent("pointerdown", o)); document.dispatchEvent(new PointerEvent("pointerup", o)); document.querySelectorAll(".ab-pop").forEach(x => x.remove()); },
      leeren: () => { for (let i = 0; i < 5; i++) { const e = document.querySelector(".ab-bs[data-id]"); if (!e) break; ABEditor.waehle(e.dataset.id); document.querySelector('#abEig [data-a="weg"]')?.click(); } },
      setze: (b, loes) => AB.rendere(b, { ...AB.ctxBaustein(AB.ctxBasis(doc()), b, 180), loes }, 1).svg,
      // das Beispiel als Element im Dokument, damit sich die Lage messen lässt
      beispiel: b => { const d = document.createElement("div"); d.style.cssText = "position:fixed;left:0;top:0;width:1800px"; d.innerHTML = `<svg viewBox="0 0 180 300" width="1800" height="3000">${T.setze({ ...b, bsp: true }, false)}</svg>`; document.body.append(d); return d; },
    };
  });
  return p;
}
/* Schalter im Menü ↔ Wirkung auf dem Blatt */
async function liste(br, teil) {
  const p = await seite(br), n = await p.evaluate(() => document.querySelectorAll("#abBib .ab-bib-el").length);
  for (let i = teil; i < n; i += TEILE) {
    const r = await p.evaluate(async i => {
      const e = document.querySelectorAll("#abBib .ab-bib-el")[i]; if (!e || e.dataset.samml || e.dataset.satz || e.dataset.sympop) return [];
      T.rein(e); await new Promise(r => setTimeout(r, 40)); const d = T.b(); if (!d) return [];
      const def = AB.B[d.typ], out = [], name = def.name + " / " + e.textContent.trim();
      const schalter = !!document.querySelector('#abEig [data-k="bsp"]');
      if (!def.beispiel) out.push([name + ": Schalter passt zur Wirkung", schalter === (!def.umbruch && !def.ohneBeispiel && T.setze({ ...structuredClone(d), bsp: true }, false).includes("data-beispiel"))]);
      if (!def.beispiel && !def.ohneBeispiel && !def.umbruch) for (const f of (typeof def.f === "function" ? def.f(d) : def.f || [])) {
        if (f.t !== "wahl" || !Array.isArray(f.o) || f.o.length > 11) continue;
        for (const o of f.o) {
          const b = structuredClone(d); b[f.k] = Array.isArray(o) ? o[0] : o; if (f.gen) def.gen?.(b);
          const ohne = T.setze(b, false), rot = s => s.toLowerCase().split(AB.FARBE.loes.toLowerCase()).length + s.split("data-loes").length;
          if (rot(T.setze(b, true)) > rot(ohne)) out.push([`${name} [${f.k}=${b[f.k]}]: Lösung da, Beispiel auch`, T.setze({ ...b, bsp: true }, false).includes("data-beispiel")]);
        }
      }
      T.leeren(); return out;
    }, i);
    for (const [was, ja] of r) ok(was, ja);
  }
}
async function einzeln(br) {
  const p = await seite(br);
  /* Verbinden: genau die Linie(n) des ersten Elements, auch wenn das Gegenstück direkt daneben steht (waagerecht) */
  const linien = (name, b) => p.evaluate(({ b }) => {
    const def = AB.B[b.typ], out = [];
    for (let k = 0; k < 25; k++) {
      const x = { ...def.neu(), ...structuredClone(b), id: "t" + k }; def.gen?.(x); const d = T.beispiel(x);
      const l = [...d.querySelectorAll("[data-beispiel] line")].map(e => e.getBoundingClientRect()), punkte = [...d.querySelectorAll("circle")].map(e => e.getBoundingClientRect()).filter(q => q.width > 5 && q.width < 30);
      const links = Math.min(...punkte.map(q => q.left)), erster = punkte.filter(q => q.left - links < 5).sort((a, b) => a.top - b.top)[0], m = erster && erster.top + erster.height / 2;
      out.push(l.length > 0 && !!erster && l.every(q => Math.abs(q.top - m) < 8 || Math.abs(q.bottom - m) < 8)); d.remove();
    }
    return out.filter(x => !x).length;
  }, { b }).then(n => ok(name + ": Linie beginnt beim ersten Element", !n, n + " von 25 falsch"));
  await linien("Was schwingt?", { typ: "wasschwingt", modus: "verbinden", n: 9 });
  await linien("Verbinden", { typ: "zuordnen" });
  await linien("Reime", { typ: "reime", modus: "verbinden" });
  await linien("Wer lebt wo?", { typ: "werlebtwo", modus: "verbinden" });
  await linien("Leitfische", { typ: "flusslauf", modus: "fischregion" });
  /* Antworten aus mehreren Teilen: so viele Teile muss das Beispiel mindestens haben */
  for (const [name, b, sel, min] of [
    ["Bruch aufschreiben", { typ: "bruchteile", modus: "erkennen" }, "text", 2], ["Ziffernkarten", { typ: "ziffernkarten" }, "text", 3], ["Kreuzworträtsel", { typ: "kreuzwort" }, "text", 3],
    ["Wörtliche Rede", { typ: "rede" }, "text", 2], ["Kreuz bei Zufall", { typ: "zufall" }, "line,path", 2],
  ]) ok(name + ": ganze Antwort", await p.evaluate(({ b, sel }) => { const x = { ...AB.B[b.typ].neu(), ...b, id: "t" }; AB.B[b.typ].gen?.(x); const d = T.beispiel(x), n = d.querySelectorAll("[data-beispiel] :is(" + sel + ")").length; d.remove(); return n; }, { b, sel }) >= min);
}
(async () => {
  const br = await chromium.launch();
  await Promise.all([...Array.from({ length: TEILE }, (_, i) => liste(br, i)), einzeln(br)].map(x => x.catch(e => ok("Abbruch", false, e.message.slice(0, 300)))));
  await br.close(); console.log(`${gut} bestanden, ${fehler} fehlgeschlagen`); process.exit(fehler ? 1 : 0);
})();
