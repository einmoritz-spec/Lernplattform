/* „Zum Ausdrucken“: fertiges Druckmaterial, nur auf freigeschalteten Geräten (gemeinsam/hefte.js). Plan und Regeln: plan/DRUCKMATERIAL.md
   – Angaben: daten/druckmaterial.json (geschützt, von tools/bauen.py), Vorschau: druckmaterial/<id>/<Seite>.webp, PDF: material/druck/<id>.pdf (Cloudflare R2)
   – einbau(box, ort) hängt die Karten eines Orts ein („kl:<Kategorie>“, „eintrag:<id>“, „thema:<fach>/<id>“), ohne Treffer verschwindet box
   – oeffnen(id) zeigt das Druckfenster, seite(ziel) die Übersicht (#/gestalten/ausdrucken), kartenbild(m, i, b, h) eine Karte für die Tafel (js/klasse/karten.js) */
window.Druckmaterial = (() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    druck: svg('<path d="M7 9V3.5h10V9M7 17.5H4.5v-7a1.5 1.5 0 0 1 1.5-1.5h12a1.5 1.5 0 0 1 1.5 1.5v7H17"/><path d="M7 14h10v6.5H7z"/>'),
    tafel: svg('<rect x="3" y="3.5" width="18" height="12" rx="1.5"/><path d="M7.5 21l2.5-5.5M16.5 21L14 15.5"/>'),
    lupe: svg('<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/>'), zu: svg('<path d="M6 6l12 12M18 6L6 18"/>'), haken: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>')
  };
  const FACH = { gestalten: "Klassenleben", deutsch: "Deutsch", mathe: "Mathe", sachunterricht: "Sachunterricht", buecher: "Kinderbücher", vertretung: "Vertretung" };
  const frei = () => !!window.Hefte?.frei();
  let datenP = null, liste = [];
  /* [] ohne Code; nach einem Ladefehler beim nächsten Aufruf noch einmal versuchen */
  const daten = () => !frei() ? Promise.resolve([]) : datenP ||= Promise.resolve(window.Hefte.bereit).then(() => fetch("daten/druckmaterial.json")).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(l => liste = l).catch(() => { datenP = null; return []; });
  const finde = id => liste.find(m => m.id === id);
  const alleSeiten = m => [...new Set(m.teile.flatMap(t => t[1]))].sort((a, b) => a - b);
  const bild = (m, s) => `druckmaterial/${m.id}/${s}.webp`, pdf = m => new URL(`material/druck/${m.id}.pdf`, document.baseURI).href;
  const quer = (m, s) => m.mass[s][0] > m.mass[s][1], zahl = (n, e, v) => `${n} ${n === 1 ? e : v}`;

  /* ---------- Karten ---------- */
  function karte(m) {
    const s = m.teile[0][1][0], n = alleSeiten(m).length;
    return `<button type="button" class="dm-karte" data-druckmaterial="${esc(m.id)}"><span class="dm-bild"><img src="${bild(m, s)}" alt="" loading="lazy" width="${m.mass[s][0]}" height="${m.mass[s][1]}"></span>
      <b>${esc(m.titel)}</b><small>${esc(m.art)} · Klasse ${esc(m.klassen)} · ${zahl(n, "Seite", "Seiten")}</small></button>`;
  }
  async function einbau(box, ort) {
    const l = (await daten()).filter(m => m.orte.includes(ort)), ziel = box.querySelector("[data-dm-raster]") || box;
    if (!l.length) { box.remove(); return 0; }
    ziel.innerHTML = l.map(karte).join(""); ziel.classList.add("dm-raster"); box.hidden = false;
    const n = box.querySelector("[data-dm-n]"); if (n) n.textContent = l.length;
    return l.length;
  }
  document.addEventListener("click", e => { const k = e.target.closest?.("[data-druckmaterial]"); if (!k) return; e.preventDefault(); e.stopPropagation(); oeffnen(k.dataset.druckmaterial); }, true);

  /* ---------- Übersicht ---------- */
  const F = { q: "", fach: "", klasse: 0, art: "" };
  const glatt = s => String(s).toLowerCase().replace(/[äöüß]/g, c => ({ ä: "ae", ö: "oe", ü: "ue", ß: "ss" }[c]));
  const inKlasse = (m, k) => { const [a, b = a] = m.klassen.split("–").map(Number); return k >= a && k <= b; };
  const suchtext = m => [m.titel, m.art, m.kurz, m.von, FACH[m.fach] || "", m.schlagworte || "", ...m.teile.map(t => t[0])].join(" ");
  async function seite(ziel) {
    const l = await daten(); if (!ziel.isConnected) return;
    if (!l.length) { ziel.innerHTML = `<div class="seite leer">${frei() ? "Das Material konnte nicht geladen werden." : 'Diese Seite gibt es nur mit Zugangscode. Eingeben kannst du ihn bei den <a href="#/zeitschriften">Zeitschriften</a>.'}</div>`; return; }
    const faecher = Object.keys(FACH).filter(f => l.some(m => m.fach === f)), arten = [...new Set(l.flatMap(m => m.art.split(" und ")))].sort((a, b) => a.localeCompare(b, "de"));
    const chip = (k, w, t) => `<button type="button" class="dm-chip" data-f="${k}" data-w="${esc(w)}" aria-pressed="false">${esc(t)}</button>`;
    ziel.innerHTML = `<div class="seite dm-seite"><div class="dm-kopf"><h1>Zum Ausdrucken</h1><label class="dm-such">${I.lupe}<input type="search" placeholder="Suchen" aria-label="Material suchen" autocomplete="off" value="${esc(F.q)}"></label></div>
      <div class="dm-filter">${faecher.length > 1 ? `<div>${faecher.map(f => chip("fach", f, FACH[f])).join("")}</div>` : ""}<div>${[1, 2, 3, 4].map(k => chip("klasse", k, "Klasse " + k)).join("")}</div><div>${arten.map(a => chip("art", a, a)).join("")}</div></div>
      <div class="dm-raster gross"></div></div>`;
    const malen = () => {
      const w = glatt(F.q).split(/\s+/).filter(Boolean), t = l.filter(m => (!F.fach || m.fach === F.fach) && (!F.klasse || inKlasse(m, F.klasse)) && (!F.art || m.art.split(" und ").includes(F.art)) && w.every(x => glatt(suchtext(m)).includes(x)));
      ziel.querySelector(".dm-raster").innerHTML = t.map(karte).join("") || `<p class="dm-nichts">Nichts gefunden.</p>`;
      ziel.querySelectorAll("[data-f]").forEach(b => { const an = String(F[b.dataset.f]) === b.dataset.w; b.classList.toggle("an", an); b.setAttribute("aria-pressed", an); });
    };
    ziel.querySelector("input").oninput = e => { F.q = e.target.value; malen(); };
    ziel.querySelector(".dm-filter").onclick = e => { const b = e.target.closest("[data-f]"); if (!b) return; const k = b.dataset.f, w = k === "klasse" ? +b.dataset.w : b.dataset.w; F[k] = F[k] === w ? (k === "klasse" ? 0 : "") : w; malen(); };
    malen();
  }

  /* ---------- PDF: Seite oder Ausschnitt rendern ---------- */
  let dok = null;   // nur das zuletzt gebrauchte PDF bleibt offen (bis 37 MB)
  async function dokument(m) {
    if (dok?.id !== m.id) { const alt = dok; dok = { id: m.id, p: window.PdfLeser.dokument(pdf(m)) }; alt?.p.then(d => d.destroy()).catch(() => { }); const mein = dok; mein.p.catch(() => { if (dok === mein) dok = null; }); }
    return dok.p;
  }
  /* b = Ausschnitt [x0, y0, x1, y1] in Anteilen, breite × hoehe = Platz in Pixeln */
  async function rendern(m, s, breite, hoehe, b = [0, 0, 1, 1]) {
    const p = await (await dokument(m)).getPage(s), v = p.getViewport({ scale: 1 }), w = v.width * (b[2] - b[0]), h = v.height * (b[3] - b[1]), scale = Math.min(breite / w, hoehe / h);
    const c = document.createElement("canvas"); c.width = Math.round(w * scale); c.height = Math.round(h * scale);
    /* pdf.js schaltet beim Vergrößern die Glättung ab, schräge Kanten würden treppig: hier bleibt sie an */
    const g = c.getContext("2d", { alpha: false }); g.imageSmoothingQuality = "high"; Object.defineProperty(g, "imageSmoothingEnabled", { get: () => true, set() { } });
    await p.render({ canvasContext: g, viewport: p.getViewport({ scale, offsetX: -b[0] * v.width * scale, offsetY: -b[1] * v.height * scale }) }).promise;
    p.cleanup(); return c;
  }
  const kartenbild = (m, i, breite, hoehe) => rendern(m, m.karten[i][0], breite, hoehe, m.karten[i].slice(1));

  /* ---------- Drucken ---------- */
  const DPI = 300, STEG = 4;   // Abstand in mm
  /* Rand in mm: Drucker lassen am Blattrand ein paar Millimeter frei. „massstab“ druckt einzelne Seiten in Originalgröße, etwa ein Lineal */
  const rand = (m, pro) => m.massstab && pro === 1 ? 0 : 5;
  /* Blatt für 1, 2 oder 4 Seiten: quer oder hoch, Spalten und Zeilen */
  function aufteilung(m, seiten, pro) {
    const q = seiten.filter(s => quer(m, s)).length * 2 > seiten.length, blattQuer = pro === 2 ? !q : q;
    const [sp, ze] = pro === 4 ? [2, 2] : pro === 2 ? (blattQuer ? [2, 1] : [1, 2]) : [1, 1], [B, H] = blattQuer ? [297, 210] : [210, 297], RAND = rand(m, pro);
    return { blattQuer, sp, ze, B, H, RAND, b: (B - 2 * RAND - (sp - 1) * STEG) / sp, h: (H - 2 * RAND - (ze - 1) * STEG) / ze };
  }
  /* druckfertige Blätter als HTML, jede Seite als Bild mit 300 dpi in ihrer Größe auf dem Papier */
  async function bogen(m, seiten, { pro = 1, grau = false } = {}, melde = () => { }, laeuft = () => true) {
    const a = aufteilung(m, seiten, pro), px = mm => Math.round(mm / 25.4 * DPI), urls = [];
    try {
      for (const [i, s] of seiten.entries()) {
        if (!laeuft()) throw new DOMException("abgebrochen", "AbortError");
        melde(i + 1);
        const dreh = quer(m, s) !== a.b > a.h; let c = await rendern(m, s, px(dreh ? a.h : a.b), px(dreh ? a.b : a.h));
        if (dreh) { const d = document.createElement("canvas"); d.width = c.height; d.height = c.width; const g = d.getContext("2d"); g.translate(d.width, 0); g.rotate(Math.PI / 2); g.drawImage(c, 0, 0); c.width = c.height = 0; c = d; }
        if (grau) { const g = c.getContext("2d"); g.globalCompositeOperation = "saturation"; g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); }
        urls.push(await new Promise((ok, nein) => c.toBlob(b => b ? ok(URL.createObjectURL(b)) : nein(new Error("Bild")), "image/jpeg", .95))); c.width = c.height = 0;
      }
    } catch (e) { urls.forEach(u => URL.revokeObjectURL(u)); throw e; }
    const blaetter = []; for (let i = 0; i < urls.length; i += pro) blaetter.push(urls.slice(i, i + pro));
    return { urls, html: `<!DOCTYPE html><meta charset="utf-8"><title>${esc(m.titel)}</title><style>@page{size:A4 ${a.blattQuer ? "landscape" : "portrait"};margin:0}html,body{margin:0}
      div{box-sizing:border-box;width:${a.B}mm;height:${a.H - .3}mm;padding:${a.RAND}mm;display:grid;grid-template:repeat(${a.ze},${a.h - .3}mm)/repeat(${a.sp},${a.b}mm);gap:${STEG}mm;place-items:center;overflow:hidden;break-after:page}div:last-child{break-after:auto}
      img{display:block;max-width:100%;max-height:100%}</style>` + blaetter.map(b => `<div>${b.map(u => `<img src="${u}" alt="">`).join("")}</div>`).join("") };
  }
  /* Auszug aus dem Original ohne Umrechnung, geht nur bei PDFs ohne Sperre */
  let libP = null;
  const pdfLib = () => libP ||= new Promise((ok, nein) => { if (window.PDFLib) return ok(window.PDFLib); const s = document.createElement("script"); s.src = "../gemeinsam/lib/pdf-lib.min.js"; s.onload = () => ok(window.PDFLib); s.onerror = () => { libP = null; nein(new Error("pdf-lib")); }; document.head.append(s); });
  async function auszug(m, seiten) {
    const [{ PDFDocument }, r] = await Promise.all([pdfLib(), fetch(pdf(m))]); if (!r.ok) throw new Error(r.status);
    const d = await PDFDocument.load(await r.arrayBuffer()), aus = await PDFDocument.create();
    (await aus.copyPages(d, seiten.map(s => s - 1))).forEach(p => aus.addPage(p));
    return new Blob([await aus.save()], { type: "application/pdf" });
  }
  async function drucken(m, seiten, o, melde, laeuft) {
    if (!m.gesperrt && o.pro === 1 && !o.grau && navigator.pdfViewerEnabled !== false) {
      melde(0); const b = await auszug(m, seiten).catch(e => { console.warn("Auszug geht nicht, Seiten werden gerendert", e); return null; }); if (!laeuft()) return;
      if (b) { const u = URL.createObjectURL(b); window.PdfLeser.drucken(u); setTimeout(() => URL.revokeObjectURL(u), 300000); return; }
    }
    const { html, urls } = await bogen(m, seiten, o, melde, laeuft), weg = () => { f.remove(); urls.forEach(u => URL.revokeObjectURL(u)); };
    const f = document.createElement("iframe"); f.className = "pdl-druck"; document.body.append(f);
    const d = f.contentDocument; d.open(); d.write(html); d.close();
    await Promise.all([...d.images].map(i => i.decode().catch(() => { }))); if (!laeuft()) return weg();
    f.contentWindow.focus(); f.contentWindow.print(); setTimeout(weg, 300000);
  }

  /* ---------- Druckfenster ---------- */
  let auf = null;
  function schliessen(ausVerlauf) {
    const a = auf; if (!a) return Promise.resolve(); auf = null;
    removeEventListener("keydown", a.taste, true); a.el.remove(); document.documentElement.classList.remove("dm-auf"); a.vorher?.isConnected && a.vorher.focus({ preventScroll: true });
    if (ausVerlauf || !history.state?.dm) return Promise.resolve();
    return new Promise(ok => { const t = setTimeout(ok, 400); addEventListener("popstate", () => { clearTimeout(t); setTimeout(ok); }, { once: true }); history.back(); });
  }
  addEventListener("popstate", () => { if (auf && !history.state?.dm) schliessen(true); });
  addEventListener("hashchange", () => { if (auf && location.hash !== auf.hash) schliessen(true); });

  async function oeffnen(id) {
    await daten(); const m = finde(id); if (!m) return;
    await schliessen(); window.PdfLeser?.vorladen();
    const wahl = new Set(m.teile.filter(t => t[2] !== 0).flatMap(t => t[1])), o = { pro: 1, grau: false };
    const el = document.createElement("div"); el.className = "dm-pop";
    const seg = (k, l) => `<div class="dm-seg" role="group">${l.map(([w, t]) => `<button type="button" data-o="${k}" data-w="${w}">${t}</button>`).join("")}</div>`;
    el.innerHTML = `<section class="dm-box" role="dialog" aria-modal="true" aria-label="${esc(m.titel)}">
      <header><div><h2>${esc(m.titel)}</h2><p>${esc(m.kurz)}</p></div><button type="button" class="dm-rund" data-a="zu" aria-label="Schließen">${I.zu}</button></header>
      <div class="dm-seiten${m.teile.length > 6 ? " viele" : ""}" tabindex="-1">${m.teile.map((t, i) => `<section style="--n:${t[1].length}"><label class="dm-teil"><input type="checkbox" data-teil="${i}"><b>${esc(t[0])}</b><small>${zahl(t[1].length, "Seite", "Seiten")}</small></label>
        <div class="dm-blaetter">${t[1].map(s => `<div class="dm-s${quer(m, s) ? " quer" : ""}" data-s="${s}"><button type="button" class="dm-w" aria-label="Seite ${s}"><img src="${bild(m, s)}" alt="" loading="lazy" width="${m.mass[s][0]}" height="${m.mass[s][1]}"><i>${I.haken}</i></button><button type="button" class="dm-gross" data-gross="${s}" aria-label="Seite ${s} groß ansehen">${I.lupe}</button></div>`).join("")}</div></section>`).join("")}</div>
      <aside>
        <div class="dm-o"><span>Seiten pro Blatt</span>${seg("pro", [[1, "1"], [2, "2"], [4, "4"]])}</div>
        <div class="dm-o"><span>Farbe</span>${seg("grau", [[0, "Farbig"], [1, "Schwarz-Weiß"]])}</div>
        ${m.tipp ? `<p class="dm-tipp"><b>Tipp:</b> ${esc(m.tipp[0].toUpperCase() + m.tipp.slice(1))}.</p>` : ""}${m.hinweis ? `<p class="dm-tipp"><b>Gut zu wissen:</b> ${esc(m.hinweis)}</p>` : ""}
        <p class="dm-von">Material: ${esc(m.von)}. Klasse ${esc(m.klassen)}. Nur für deinen eigenen Unterricht.</p>
        <div class="dm-los"><p class="dm-fehler" role="alert" hidden></p><button type="button" class="dm-haupt" data-a="druck">${I.druck}<span></span></button>
        ${m.karten?.length ? `<button type="button" class="dm-neben" data-a="tafel">${I.tafel}An die Tafel</button>` : ""}</div>
      </aside></section>`;
    document.body.append(el); document.documentElement.classList.add("dm-auf");
    const $ = s => el.querySelector(s), $$ = s => [...el.querySelectorAll(s)], knopf = $('[data-a="druck"]'), a = auf = { el, hash: location.hash, vorher: document.activeElement, arbeitet: false };
    const gewaehlt = () => alleSeiten(m).filter(s => wahl.has(s));
    const malen = () => {
      $$(".dm-s").forEach(x => { const an = wahl.has(+x.dataset.s); x.classList.toggle("an", an); x.firstElementChild.setAttribute("aria-pressed", an); });
      $(".dm-seiten").classList.toggle("ungewaehlt", !wahl.size);
      $$("[data-teil]").forEach(x => { const s = m.teile[+x.dataset.teil][1], n = s.filter(y => wahl.has(y)).length; x.checked = n === s.length; x.indeterminate = n > 0 && n < s.length; });
      $$("[data-o]").forEach(x => { const an = +x.dataset.w === +o[x.dataset.o]; x.classList.toggle("an", an); x.setAttribute("aria-pressed", an); });
      if (a.arbeitet) return;
      const n = Math.ceil(wahl.size / o.pro); knopf.disabled = !n; knopf.lastElementChild.textContent = n ? `${zahl(n, "Blatt", "Blätter")} drucken` : "Keine Seite gewählt";
    };
    const los = async () => {
      if (a.arbeitet) return; const s = gewaehlt(), f = $(".dm-fehler"); a.arbeitet = true; f.hidden = true; el.classList.add("arbeitet");
      try { await drucken(m, s, { ...o }, i => { knopf.lastElementChild.textContent = i ? `Seite ${i} von ${s.length}` : "Wird vorbereitet"; }, () => auf === a); }
      catch (e) { if (auf === a) { console.error(e); f.textContent = navigator.onLine === false ? "Ohne Internet geht das Drucken hier nicht." : "Das PDF ließ sich nicht laden. Bitte noch einmal versuchen."; f.hidden = false; } }
      a.arbeitet = false; el.classList.remove("arbeitet"); malen();
    };
    el.addEventListener("click", async e => {
      if (e.target === el) return schliessen();
      const g = e.target.closest("[data-gross]"); if (g) return window.PdfLeser.oeffne({ url: pdf(m), seite: +g.dataset.gross, titel: m.titel, dateiname: m.titel + ".pdf", schluessel: "druck:" + m.id });
      const t = e.target.closest("[data-a]")?.dataset.a;
      if (t === "zu") return schliessen(); if (t === "druck") return los();
      if (t === "tafel") { try { localStorage.setItem("gsp.karten.zurTafel", m.id); } catch { } await schliessen(); location.hash = "#/klasse/karten"; return; }
      if (a.arbeitet) return;
      const k = e.target.closest("[data-o]"); if (k) { o[k.dataset.o] = k.dataset.o === "grau" ? k.dataset.w === "1" : +k.dataset.w; return malen(); }
      const s = e.target.closest(".dm-w"); if (s) { const n = +s.parentElement.dataset.s; wahl.has(n) ? wahl.delete(n) : wahl.add(n); malen(); }
    });
    el.addEventListener("change", e => { const i = e.target.dataset.teil; if (i == null) return; if (!a.arbeitet) m.teile[+i][1].forEach(s => e.target.checked ? wahl.add(s) : wahl.delete(s)); malen(); });
    a.taste = e => {
      if (document.getElementById("pdfLeser")) return;   // der Leser liegt darüber und hat eigene Tasten
      if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); schliessen(); }
      else if (e.key === "Tab") { const l = $$("button:not(:disabled), input"), i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); } e.stopImmediatePropagation(); }
      else if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation();   // Kurztasten der Seite dahinter
    };
    addEventListener("keydown", a.taste, true);
    try { history.pushState({ ...(history.state || {}), dm: 1 }, ""); } catch { }
    malen(); $(".dm-seiten").focus({ preventScroll: true });
  }

  return { daten, liste: () => liste, finde, einbau, oeffnen, seite, karte, suchtext, frei, bild, kartenbild, offen: () => !!auf, _test: { bogen, auszug, rendern } };
})();
