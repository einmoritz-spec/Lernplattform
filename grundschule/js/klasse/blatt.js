/* Klassenwerkzeug Arbeitsblatt: ein gespeichertes Blatt an der Tafel – ein Baustein (für die Tafel neu umbrochen) oder eine ganze Seite.
   Lösungen per Tipp: Über der Aufgabe liegt die Lösungsfassung, nur ihre roten Teile, zunächst verdeckt. Ein Tipp deckt die Lösung
   an dieser Stelle auf (zusammenhängende Teile gemeinsam), ein zweiter Tipp verdeckt sie wieder. „Lösungen“ deckt alles auf.
   Funktioniert mit jedem Baustein, ohne dass er etwas Eigenes können muss. Auswahl je Klasse (einst „blatt“).
   Plan: plan/TAFELTOOL_PLAN.md, Etappe 3. */
(() => {
  const { $, $$, ic, esc, einst, speichern } = KL;
  const E = () => einst("blatt", { doc: "", b: "", seite: 0 });
  const ROT = "rgb(210, 47, 39)"; // FARBE.loes der Arbeitsblätter
  let el = null, laden = null, offen = new Set(), gruppen = [], ro = null, zuletzt = "";
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* Blatt-Skripte (Bausteine, Speicher) und nur die Schriften aus blatt.css nachladen */
  function vorbereiten() {
    return laden ||= (async () => {
      if (!document.getElementById("klBlattSchriften")) {
        const css = await fetch("css/blatt.css").then(r => r.text());
        const st = document.createElement("style"); st.id = "klBlattSchriften";
        st.textContent = (css.match(/@font-face\s*\{[^}]*\}/g) || []).join("\n").replace(/url\(\.\.\/fonts\//g, "url(fonts/");
        document.head.append(st);
      }
      if (!document.querySelector('link[href="css/kl-tafel.css"]')) await new Promise(ok => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "css/kl-tafel.css"; l.onload = l.onerror = ok; document.head.append(l); }); // Auswahlliste wie bei „Aktivierung“
      await (window.Portal?.blattKern || window.blattKern)();
    })();
  }

  const name = b => {
    const def = AB.B[b.typ], t = String(b.anw || b.titel || b.text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return [def?.name || b.typ, t && t.length > 70 ? t.slice(0, 68) + " …" : t];
  };
  const inhalt = doc => doc.bs.filter(b => AB.B[b.typ] && !AB.B[b.typ].umbruch && !b.frei);
  const datum = t => t ? new Date(t).toLocaleDateString("de-DE", { day: "numeric", month: "short" }) : "";

  /* ---------- Auswahl ---------- */
  function wahl() {
    const docs = [...ABSpeicher.liste()].filter(d => inhalt(d).length).sort((a, b) => (b.geaendert || b.erstellt || 0) - (a.geaendert || a.erstellt || 0));
    el.innerHTML = `<div class="kla-wahl kw-bl-wahl"><h2>Arbeitsblatt wählen</h2>
      ${docs.length ? `<input class="kla-such" placeholder="Suchen …" autocomplete="off" spellcheck="false">
      <div class="kla-liste">${docs.map(d => `<details data-d="${d.id}"${zuletzt === d.id ? " open" : ""}><summary>${esc(d.name || d.s?.titel || "Arbeitsblatt")}<small>${[d.s?.klasse ? "Kl. " + d.s.klasse : "", datum(d.geaendert)].filter(Boolean).join(" · ")}</small></summary>
        <div><button data-seite="${d.id}" data-s="${esc(norm(d.name + " ganze seite"))}" class="kw-bl-ganz"><b>Ganze Seite</b><small>wie gedruckt</small></button>
        ${inhalt(d).map(b => { const [n, t] = name(b); return `<button data-d="${d.id}" data-b="${b.id}" data-s="${esc(norm(d.name + " " + n + " " + t))}"><b>${esc(n)}</b>${t ? `<small>${esc(t)}</small>` : ""}</button>`; }).join("")}</div></details>`).join("")}</div>`
      : `<p class="kw-bl-nix">Noch keine gespeicherten Arbeitsblätter.</p><a class="kw-knopf haupt" href="#/arbeitsblatt">${ic("M12 5v14M5 12h14")}Arbeitsblatt anlegen</a>`}</div>`;
    const such = $(".kla-such", el);
    if (such) {
      such.oninput = () => { const q = norm(such.value.trim());
        $$("details", el).forEach(d => { let n = 0; $$("button", d).forEach(b => { const ja = !q || b.dataset.s.includes(q); b.hidden = !ja; n += ja; }); d.hidden = !n; if (q) d.open = n > 0; }); };
      such.onkeydown = ev => ev.stopPropagation();
    }
    $(".kla-liste", el)?.addEventListener("click", ev => {
      const b = ev.target.closest("[data-b], [data-seite]"); if (!b) return;
      const e = E(); zuletzt = e.doc = b.dataset.d || b.dataset.seite; e.b = b.dataset.b || ""; e.seite = 0; speichern(); zeichne();
    });
  }

  /* ---------- Zeichnen ---------- */
  /* verfügbare Fläche der Bühne (nach dem Aufbau gemessen) */
  function masse() {
    const bu = $(".kw-buehne", el), r = bu.getBoundingClientRect(), rand = Math.max(6, Math.min(r.width, r.height) * .02);
    return { w: Math.max(80, r.width - 2 * rand), h: Math.max(80, r.height - 2 * rand) };
  }
  /* Baustein: Breite so wählen, dass er das Feld am besten füllt (schmalere Breite = neu umbrochen, größere Schrift) */
  function bausteinSvgs(doc, b, fw, fh) {
    const c0 = AB.ctxBasis(doc, false), c1 = AB.ctxBasis(doc, true);
    let best = null;
    for (const w of [88, 110, 135, 160, 182, 215, 250]) {
      let r; try { r = AB.rendere(b, AB.ctxBaustein(c0, b, w), 0); } catch { continue; }
      if (!r?.h) continue;
      const s = Math.min(fw / w, fh / r.h);
      if (!best || s > best.s * 1.04) best = { w, r, s };
    }
    if (!best) return null;
    const l = AB.rendere(b, AB.ctxBaustein(c1, b, best.w), 0), h = Math.max(best.r.h, l.h || 0) + 1, w = best.w;
    const huelle = s => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${w + 2} ${h + 1}" fill="#16202b" stroke="none" stroke-width="0" style="font-kerning:none">${s}</svg>`;
    return { W: w + 2, H: h + 1, auf: huelle(best.r.svg), loe: huelle(l.svg) };
  }
  function seiteSvgs(doc, i) {
    const L0 = AB.layout(doc, { loes: false }), L1 = AB.layout(doc, { loes: true });
    const n = L0.seiten.length, k = Math.max(0, Math.min(n - 1, i)), p = L0.seiten[k];
    return { n, k, W: p.W || L0.W, H: p.H || L0.H, auf: AB.seiteSvg(L0, p, doc, { id: "tfA" }), loe: AB.seiteSvg(L1, L1.seiten[k] || p, doc, { id: "tfL" }) };
  }

  function zeichne() {
    if (!el) return;
    const e = E(), doc = ABSpeicher.holen(e.doc);
    if (!doc) return wahl();
    const liste = inhalt(doc), b = e.b ? liste.find(x => x.id === e.b) : null;
    if (e.b && !b) { e.b = ""; }
    let n = b ? liste.length : 1, i = b ? liste.indexOf(b) : (e.seite || 0);
    el.innerHTML = `<div class="kw-werk kw-blatt ${b ? "baustein" : "seite"}">
      <div class="kw-buehne"></div>
      <div class="kw-dock">
        <button class="kw-rund" data-t="zurueck" ${i > 0 ? "" : "disabled"} data-tip="${b ? "Vorige Aufgabe" : "Vorige Seite"}">${ic("M15 5l-7 7 7 7")}</button>
        <span class="kw-bl-stand">${b ? "Aufgabe" : "Seite"} ${i + 1} / ${n}</span>
        <button class="kw-rund" data-t="vor" ${i < n - 1 ? "" : "disabled"} data-tip="${b ? "Nächste Aufgabe" : "Nächste Seite"}">${ic("M9 5l7 7-7 7")}</button>
        <button class="kw-knopf haupt" data-t="alle">${ic('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')}<span>Lösungen</span></button>
        <div class="kw-seg klein"><button data-t="ansicht-b" class="${b ? "an" : ""}">Aufgabe</button><button data-t="ansicht-s" class="${b ? "" : "an"}">Seite</button></div>
        <button class="kw-rund leise" data-t="wahl" data-tip="Anderes Blatt">${ic("M6 2h9l5 5v15H6zM14 2v6h6")}</button>
      </div></div>`;
    const { w: fw, h: fh } = masse();
    let g;
    try { g = b ? bausteinSvgs(doc, b, fw, fh) : seiteSvgs(doc, e.seite || 0); } catch (err) { console.error(err); g = null; }
    if (!g) return wahl();
    if (!b) { e.seite = i = g.k; n = g.n; }
    const s = Math.min(fw / g.W, fh / g.H);
    $(".kw-buehne", el).innerHTML = `<div class="kw-bl-flaeche ${b ? "" : "papier"}" style="width:${(g.W * s).toFixed(1)}px;height:${(g.H * s).toFixed(1)}px">${g.auf}<div class="kw-bl-loe">${g.loe}</div></div>`;
    $(".kw-bl-stand", el).textContent = `${b ? "Aufgabe" : "Seite"} ${i + 1} / ${n}`;
    $('[data-t="zurueck"]', el).disabled = i <= 0; $('[data-t="vor"]', el).disabled = i >= n - 1;
    offen = new Set();
    vorbereitenLoesung();
    $(".kw-dock", el).onclick = klick;
  }

  /* Lösungsfassung: nur rote Teile behalten, in Gruppen zusammenfassen (was dicht beieinander liegt, gehört zusammen) */
  function vorbereitenLoesung() {
    const lo = $(".kw-bl-loe svg", el), fl = $(".kw-bl-flaeche", el); if (!lo) return;
    const teile = [];
    lo.querySelectorAll("text, path, line, rect, circle, ellipse, polyline, polygon, use, image").forEach(n => {
      if (n.closest("defs, clipPath, mask, pattern")) return;
      const cs = getComputedStyle(n), rot = cs.fill === ROT || (cs.stroke === ROT && cs.strokeWidth !== "0px");
      if (rot && !n.parentElement.closest(".loes-teil")) { n.classList.add("loes-teil"); teile.push(n); }
      else if (!rot) n.style.visibility = "hidden";
    });
    const box = fl.getBoundingClientRect(), mm = box.width / parseFloat(lo.viewBox.baseVal.width || 1), luecke = 2.2 * mm;
    const R = teile.map(n => { const r = n.getBoundingClientRect(); return { n, l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top }; }).filter(r => r.r > r.l || r.b > r.t);
    /* Gruppen per Nähe (Union-Find) */
    const vater = R.map((_, i) => i), wurzel = i => vater[i] === i ? i : (vater[i] = wurzel(vater[i]));
    for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) {
      const a = R[i], c = R[j];
      if (a.l - luecke <= c.r && c.l - luecke <= a.r && a.t - luecke <= c.b && c.t - luecke <= a.b) vater[wurzel(i)] = wurzel(j);
    }
    const m = new Map();
    R.forEach((r, i) => { const w = wurzel(i); if (!m.has(w)) m.set(w, { teile: [], l: 1e9, t: 1e9, r: -1e9, b: -1e9 }); const g = m.get(w); g.teile.push(r.n); g.l = Math.min(g.l, r.l); g.t = Math.min(g.t, r.t); g.r = Math.max(g.r, r.r); g.b = Math.max(g.b, r.b); });
    gruppen = [...m.values()]; gruppen.mm = mm;
    fl.classList.toggle("ohne", !gruppen.length);
    fl.onpointerdown = ev => { fl._p = [ev.clientX, ev.clientY]; };
    fl.onpointerup = ev => {
      if (document.body.classList.contains("kw-stift-an") || !fl._p || Math.hypot(ev.clientX - fl._p[0], ev.clientY - fl._p[1]) > 12) return;
      const x = ev.clientX - fl.getBoundingClientRect().left, y = ev.clientY - fl.getBoundingClientRect().top;
      tippen(x, y);
    };
    stand();
  }
  function tippen(x, y) {
    const mm = gruppen.mm, rand = 4 * mm, weit = 14 * mm;
    let best = null, bd = 1e9;
    gruppen.forEach((g, i) => {
      const dx = Math.max(g.l - x, 0, x - g.r), dy = Math.max(g.t - y, 0, y - g.b), d = Math.hypot(dx, dy);
      if (d < bd) { bd = d; best = i; }
    });
    if (best == null || bd > (bd <= rand ? rand : weit)) return;
    offen.has(best) ? offen.delete(best) : offen.add(best);
    stand();
  }
  function stand() {
    gruppen.forEach((g, i) => g.teile.forEach(n => n.classList.toggle("auf", offen.has(i))));
    const k = $('[data-t="alle"]', el); if (!k) return;
    const alle = gruppen.length && offen.size === gruppen.length;
    k.classList.toggle("an", !!alle); k.disabled = !gruppen.length;
    $("span", k).textContent = alle ? "Lösungen aus" : "Lösungen";
  }
  function klick(ev) {
    const t = ev.target.closest("[data-t]")?.dataset.t; if (!t) return;
    const e = E(), doc = ABSpeicher.holen(e.doc), liste = doc ? inhalt(doc) : [];
    if (t === "alle") { offen = offen.size === gruppen.length ? new Set() : new Set(gruppen.map((_, i) => i)); stand(); return; }
    if (t === "wahl") { zuletzt = e.doc; wahl(); return; }
    if (t === "ansicht-b") { if (!e.b) e.b = liste[0]?.id || ""; }
    else if (t === "ansicht-s") e.b = "";
    else if (t === "vor" || t === "zurueck") {
      const d = t === "vor" ? 1 : -1;
      if (e.b) { const i = liste.findIndex(x => x.id === e.b), j = i + d; if (liste[j]) e.b = liste[j].id; }
      else e.seite = (e.seite || 0) + d;
    }
    speichern(); zeichne();
  }

  /* Größe des Feldes ändert sich (Anordnung, Fenster): neu einpassen */
  let roT = 0;
  const beobachten = () => { ro?.disconnect(); let alt = ""; ro = new ResizeObserver(() => { const r = el?.getBoundingClientRect(); if (!r) return; const k = Math.round(r.width / 8) + "x" + Math.round(r.height / 8); if (k === alt) return; const erst = !alt; alt = k; if (erst) return; clearTimeout(roT); roT = setTimeout(() => { if (el && ABSpeicher.holen(E().doc)) { const o = new Set(offen); zeichne(); if (o.size) { offen = new Set([...o].filter(i => i < gruppen.length)); stand(); } } }, 160); }); ro.observe(el); };

  KL.werkzeug("blatt", {
    name: "Arbeitsblatt", ic: "M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6",
    tasten: [["l", "Alle Lösungen ein/aus"], ["Bild ↑/↓", "Vorige/nächste Aufgabe"]],
    zeige(seite) {
      el = seite; el.innerHTML = `<div class="kw-leer"><b>Arbeitsblätter werden geladen …</b></div>`;
      vorbereiten().then(() => { if (el !== seite) return; zeichne(); beobachten(); })
        .catch(err => { console.error(err); laden = null; if (el === seite) seite.innerHTML = `<div class="kw-leer"><b>Die Arbeitsblätter konnten nicht geladen werden.</b></div>`; });
      document.addEventListener("keydown", taste);
    },
    weg() { ro?.disconnect(); ro = null; document.removeEventListener("keydown", taste); el = null; },
  });
  function taste(ev) {
    if (!el || !KL.tastenFuer("blatt") || ev.target.matches?.("input, textarea, select, [contenteditable]") || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    const k = { l: "alle", PageDown: "vor", PageUp: "zurueck" }[ev.key];
    if (k && $(`[data-t="${k}"]`, el) && !$(`[data-t="${k}"]`, el).disabled) { ev.preventDefault(); $(`[data-t="${k}"]`, el).click(); }
  }
  /* aus dem Arbeitsblatt-Editor: „An die Tafel“ (Blatt und optional Baustein) */
  KL.blattZurTafel = (docId, bId) => { const e = E(); e.doc = docId; e.b = bId || ""; e.seite = 0; speichern(); };
})();
