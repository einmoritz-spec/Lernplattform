/* „An die Tafel“ für die Bilder im Abschnitt „Bilder“ unten in jedem Thema (.bilder): Beim Überfahren eines Bildes erscheint oben rechts ein kleiner Tafel-Knopf
   (Handy/Tablet: Bild lange drücken). Ein Tipp legt das Bild in die Tafelkarte „Bild“ (js/klasse/bild.js) und öffnet das Tafeltool;
   Esc führt zurück. Alle so gezeigten Bilder sammeln sich in „Zuletzt an der Tafel“ (je Gerät, gsp.tafel.bilder).
   Eigene Bilder (hochgeladen) liegen in IndexedDB und werden als „idb:<id>“ verwiesen – so bleibt der localStorage klein. */
window.TafelBild = (() => {
  const LS = "gsp.tafel.bilder", MAX = 40;
  const IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20l4-4 4 4"/></svg>';
  const liste = () => { try { return JSON.parse(localStorage.getItem(LS)) || []; } catch { return []; } };
  const merken = l => { try { localStorage.setItem(LS, JSON.stringify(l.slice(0, MAX))); } catch { } };

  /* ---------- eigene Bilder in IndexedDB ---------- */
  let dbP = null;
  const db = () => dbP ||= new Promise((ok, fehl) => { const r = indexedDB.open("gsp-tafelbilder", 1); r.onupgradeneeded = () => r.result.createObjectStore("bilder"); r.onsuccess = () => ok(r.result); r.onerror = () => fehl(r.error); });
  const idb = async (art, ...a) => { const d = await db(); return new Promise((ok, fehl) => { const t = d.transaction("bilder", art === "get" ? "readonly" : "readwrite"), r = t.objectStore("bilder")[art](...a); r.onsuccess = () => ok(r.result); r.onerror = () => fehl(r.error); }); };
  const cache = new Map();
  async function url(src) {
    if (!String(src).startsWith("idb:")) return src;
    if (!cache.has(src)) cache.set(src, idb("get", src.slice(4)).then(d => d || ""));
    return cache.get(src);
  }
  function hochladen() {
    return new Promise(ok => {
      const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
      inp.onchange = () => {
        const f = inp.files[0]; if (!f) return ok(null);
        const img = new Image(), u = URL.createObjectURL(f);
        img.onload = async () => {
          const s = Math.min(1, 2000 / Math.max(img.width, img.height)), c = document.createElement("canvas");
          c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
          const g = c.getContext("2d"), png = /png|gif|svg/.test(f.type);
          if (!png) { g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); }
          g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
          const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
          try { await idb("put", c.toDataURL(png ? "image/png" : "image/jpeg", .88), id); } catch { return ok(null); }
          ok({ src: "idb:" + id, titel: f.name.replace(/\.[a-z0-9]+$/i, "") });
        };
        img.onerror = () => ok(null); img.src = u;
      };
      inp.click();
    });
  }

  /* steckt das Bild noch in einem Feld oder Tafelbild irgendeiner Klasse? Dann bleibt es gespeichert, auch wenn es aus der Liste fällt */
  const gebraucht = src => { try { return [localStorage.getItem("gsp.klassenwerkzeuge") || "", JSON.stringify(window.KL?.D || "")].some(t => t.includes(`"${src}"`)); } catch { return true; } };
  const loeschen = src => { if (String(src).startsWith("idb:") && !gebraucht(src)) idb("delete", src.slice(4)).catch(() => { }); };

  /* ---------- in die Liste und ans Tafeltool ---------- */
  function aufnehmen(b) {
    const l = liste().filter(x => x.src !== b.src);
    l.unshift({ src: b.src, titel: b.titel || "", quelle: b.quelle || "", bq: b.bq || null, ton: b.ton || null, t: Date.now() });
    /* aus der Liste gefallene eigene Bilder auch aus IndexedDB löschen */
    l.slice(MAX).forEach(x => loeschen(x.src));
    merken(l);
  }
  function entfernen(src) {
    merken(liste().filter(x => x.src !== src));
    loeschen(src);
  }
  function senden(b) {
    aufnehmen(b);
    const neu = { src: b.src, titel: b.titel || "", quelle: b.quelle || "", bq: b.bq || null, ton: b.ton || null };   // bq: Nachweis fremder Bilder, ton: Aufnahme dazu (js/fremdbild.js)
    if (window.KL?.einst) { Object.assign(KL.einst("bild", {}), neu); KL.speichern(); }
    else try {
      const D = JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}"), k = (D.klassen || []).find(x => x.id === D.aktiv), ort = k ? (k.einst ||= {}) : (D.einst ||= {});
      ort.bild = { ...(ort.bild || {}), ...neu }; localStorage.setItem("gsp.klassenwerkzeuge", JSON.stringify(D));
    } catch { }
    $("#lupe") && ($("#lupe").hidden = true);
    location.hash = "#/klasse/bild";
  }
  const $ = s => document.querySelector(s);

  /* ---------- Knopf über Bildern ---------- */
  const MIN = 72;
  let knopf = null, ziel = null, wegT = 0;
  const erlaubt = img => {
    if (!(img instanceof HTMLImageElement) || !img.isConnected) return false;
    if (document.body.classList.contains("kw-modus") || document.body.classList.contains("nur-tafel")) return false;
    if (!img.closest(".bilder")) return false; /* nur die Bilder im Themenbereich „Bilder“, nicht überall in der App */
    if (img.closest(".ab-rahmen, header, .kopf, #kopf, .logo, button, .tb-knopf, [data-keine-tafel]")) return false;
    const r = img.getBoundingClientRect(); if (r.width < MIN || r.height < MIN * .6) return false;
    const s = img.currentSrc || img.src; return !!s && !/\.ico$|icon/i.test(s);
  };
  function titelVon(img) {
    const fig = img.closest("figure"), cap = fig?.querySelector("figcaption")?.textContent.trim();
    if (img.alt?.trim()) return img.alt.trim();
    if (cap) return cap.replace(/\s+/g, " ").slice(0, 120);
    if (img.title) return img.title;
    const k = img.closest("[data-titel]")?.dataset.titel; if (k) return k;
    const sek = img.closest("section, article, .karte, .vk, .kl-pop, .bb-vorschau");
    const h = sek?.querySelector("h1, h2, h3, h4, b"); return h?.textContent.trim().replace(/\s+/g, " ").slice(0, 120) || document.querySelector("h1")?.textContent.trim() || "";
  }
  function quelleVon(img) {
    const b = { src: img.dataset.gross || img.currentSrc || img.src, titel: titelVon(img), quelle: location.hash };
    try { const u = new URL(b.src, location.href); if (u.origin === location.origin) b.src = u.pathname.replace(/^.*?\/grundschule\//, "") + u.search; } catch { }
    return b;
  }
  function zeige(img, fest) {
    if (!knopf) {
      knopf = document.createElement("button"); knopf.className = "tafelbild-knopf"; knopf.innerHTML = IC + "<span>An die Tafel</span>";
      knopf.setAttribute("aria-label", "An die Tafel");
      knopf.addEventListener("pointerdown", e => e.stopPropagation(), true);
      knopf.onclick = e => { e.preventDefault(); e.stopPropagation(); const i = ziel; verstecken(); if (i?.isConnected) senden(quelleVon(i)); };
      knopf.onmouseenter = () => clearTimeout(wegT);
      knopf.onmouseleave = () => planeWeg();
      document.body.append(knopf);
    }
    ziel = img; clearTimeout(wegT);
    const r = img.getBoundingClientRect(), k = knopf;
    k.classList.toggle("fest", !!fest);
    k.style.right = Math.max(6, Math.min(innerWidth - 40, innerWidth - r.right + 8)) + "px"; // rechtsbündig: die Beschriftung klappt nach links auf
    k.style.top = Math.max(6, Math.min(innerHeight - 40, r.top + 8)) + "px";
    k.classList.add("da");
    if (fest) wegT = setTimeout(verstecken, 4000);
  }
  function verstecken() { clearTimeout(wegT); knopf?.classList.remove("da", "fest"); ziel = null; }
  const planeWeg = () => { clearTimeout(wegT); wegT = setTimeout(verstecken, 220); };

  document.addEventListener("mouseover", e => {
    const img = e.target.closest?.("img");
    if (img && erlaubt(img)) zeige(img);
    else if (ziel && !e.target.closest?.(".tafelbild-knopf") && e.target !== ziel) planeWeg();
  }, { passive: true });
  /* Touch: Bild lange drücken */
  document.addEventListener("contextmenu", e => {
    const img = e.target.closest?.("img");
    if (!img || !erlaubt(img) || !matchMedia("(pointer: coarse)").matches) return;
    e.preventDefault(); zeige(img, true);
  });
  addEventListener("scroll", () => ziel && !knopf?.classList.contains("fest") && verstecken(), { passive: true, capture: true });
  addEventListener("hashchange", verstecken);

  /* ein mitgeschicktes eigenes Bild ablegen (Teilen im Tafeltool) – gibt den Verweis zurück, unter dem es hier liegt */
  async function ablegen(src, daten) {
    let id = src.slice(4);
    const da = await idb("get", id).catch(() => null);
    if (da && da !== daten) id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    if (da !== daten) await idb("put", daten, id);
    cache.delete("idb:" + id);
    return "idb:" + id;
  }
  return { senden, liste, entfernen, url, hochladen, aufnehmen, ablegen, IC };
})();
