/* Seitenwechsel ohne Ruck: Die alte Seite bleibt stehen, bis Daten und die ersten Bilder der neuen da sind, dann wird weich übergeblendet.
   Das Bild einer Themenkarte wächst dabei in den Kopf der Themenseite (und beim Zurückgehen wieder in die Karte).
   Überblendet der Browser (View Transitions), kostet das keine eigene Rechenarbeit; ältere Browser blenden nur den neuen Inhalt ein.
   app.js ruft auf: holen(adressen) vorab, los(zeichnen, von, nach) beim Wechsel, bilder(el) nach jedem Zeichnen. Stile: css/uebergang.css */
window.Uebergang = (() => {
  "use strict";
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)"), warte = ms => new Promise(ok => setTimeout(ok, ms));
  const hoechstens = (p, ms) => Promise.race([Promise.resolve(p).catch(() => { }), warte(ms)]);

  /* Bilder vorab holen und entpacken. Die letzten 40 bleiben im Speicher, dann stehen sie beim Zeichnen sofort da */
  const da = new Map();
  function holen(adressen) {
    return Promise.all(adressen.map(a => {
      let x = da.get(a);
      if (x) da.delete(a);
      else { const i = new Image(); i.src = a; x = { i, p: i.decode().catch(() => da.delete(a)) }; }
      da.set(a, x); if (da.size > 40) da.delete(da.keys().next().value);
      return x.p;
    }));
  }

  /* Nach dem Zeichnen: Bilder im Blickfeld gleich laden, alles noch Fehlende blendet beim Eintreffen ein statt aufzuspringen */
  const WO = ".kbild img,.tbild img,.st-app img,.st-dock img,.stw-ic img";
  const imBlick = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  function bilder(wurzel) {
    const offen = [...wurzel.querySelectorAll(WO)].filter(i => !i.complete), jetzt = offen.filter(imBlick);
    for (const i of jetzt) i.loading = "eager";
    for (const i of offen) if (!i.classList.contains("ueb-wartet")) {
      i.classList.add("ueb-wartet");
      const fertig = () => { i.classList.remove("ueb-wartet"); if (i.naturalWidth && !ruhig.matches) { i.classList.add("ueb-da"); i.addEventListener("animationend", () => i.classList.remove("ueb-da"), { once: true }); } };
      i.addEventListener("load", fertig, { once: true }); i.addEventListener("error", fertig, { once: true });
    }
    return Promise.all(jetzt.map(i => i.decode().catch(() => { })));
  }

  /* Bild, das mitwandert: auf der Themenseite das Kopfbild, sonst die Karte dieses Themas */
  const adresse = h => h.split("?")[0], istThema = h => /^#\/thema\//.test(h);
  function wanderbild(hier, dort) {
    const el = istThema(hier) ? document.querySelector("#themaKopf .tbild") : istThema(dort) ? document.querySelector(`#haupt a.karte[href="${CSS.escape(adresse(dort)).replace(/\\([#/-])/g, "$1")}"] .kbild`) : null;
    return el && imBlick(el) ? el : null;
  }

  let laeuft = null;
  /* zeichnen(): baut die neue Seite, Promise wenn fertig. Dauert das zu lange, geht es ohne Warten weiter (dann kommt die Ladeanzeige) */
  async function los(zeichnen, von, nach) {
    if (!document.startViewTransition || ruhig.matches || document.hidden) {
      await zeichnen(); const h = document.querySelector("#haupt");
      if (!ruhig.matches) h.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
      return;
    }
    laeuft?.skipTransition();
    const zeigtThema = istThema(von) !== istThema(nach), alt = zeigtThema && wanderbild(von, nach); let neu = null, seite;
    if (alt) alt.style.viewTransitionName = "ueb-bild";
    const t = laeuft = document.startViewTransition(async () => {
      if (alt) alt.style.viewTransitionName = "";
      seite = zeichnen(); await hoechstens(seite, 400);
      await hoechstens(bilder(document.querySelector("#haupt")), 120);
      if (alt && (neu = wanderbild(nach, von))) neu.style.viewTransitionName = "ueb-bild";
    });
    t.ready.catch(() => { });
    t.finished.catch(() => { }).then(() => { if (neu) neu.style.viewTransitionName = ""; if (laeuft === t) laeuft = null; });
    await t.updateCallbackDone; await seite;
  }
  return { holen, bilder, los, hoechstens };
})();
