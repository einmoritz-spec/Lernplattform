/* Stift fürs Tafeltool: über jedem Feld (bzw. dem einzelnen Werkzeug) eine durchsichtige Zeichenebene – umkreisen, unterstreichen, annotieren.
   An/aus: Knopf oben rechts oder Taste „s“. Werkzeuge: Hand (aufdecken, blättern, ziehen – Striche bleiben sichtbar), Stift, Marker, Radierer (ganze Striche), Rückgängig, Alles löschen; vier Farben, zwei Stärken.
   Striche gehören zur Karte im Feld (wandern bei anderer Feldgröße mit, kommen zurück, wenn die Karte wieder gezeigt wird); auf einem
   Arbeitsblatt (.kw-stift-ziel) hängen sie am Blatt selbst – an der Aufgabe bzw. Seite, auch beim Heranzoomen. Gespeichert je Klasse,
   nur auf diesem Gerät (gsp.tafelstift); „Alles löschen“ räumt die gezeigten Karten leer. Mit einem echten Stift zeichnet nur der Stift (Handballen stört nicht).
   Plan: plan/TAFELTOOL_PLAN.md, Abschnitt 8. */
(() => {
  const { $, $$, ic } = KL;
  const HAND = '<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.500V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.9-6-2.3l-3.600-3.600a2 2 0 0 1 2.800-2.800L7 15"/>';
  const FARBEN = [["Schwarz", "#1e2633"], ["Rot", "#d63a2f"], ["Blau", "#2d6cdf"], ["Grün", "#1f9a5a"]];
  const S = { an: false, hand: false, werkzeug: "stift", farbe: 1, dick: false };
  /* Schlüssel der Karte → [{ werkzeug, farbe, b (Breite rel. zur Höhe), p: [[x,y] 0…1] }], je Klasse */
  const LS = "gsp.tafelstift";
  let alle = null;
  const lesen = () => { if (!alle) { try { alle = JSON.parse(localStorage.getItem(LS)) || {}; } catch { alle = {}; } } return alle; };
  const klasseId = () => KL.klasse?.()?.id || "_";
  const striche = {
    get: k => lesen()[klasseId()]?.[k],
    set: (k, v) => { const a = lesen(), o = a[klasseId()] ||= {}; if (v?.length) o[k] = v; else delete o[k]; if (!Object.keys(o).length) delete a[klasseId()]; geaendert(klasseId(), k); },
    get size() { return Object.keys(lesen()[klasseId()] || {}).length; },
  };
  /* Gespeichert werden nur die Karten, die dieses Fenster geändert hat; alles andere kommt aus dem Speicher –
     sonst überschriebe das Portal die Striche, die auf dem zweiten Bildschirm entstanden sind. */
  let merkT = 0, malt = false, nachholen = false;
  const neuHier = new Set();
  const geaendert = (kl, k) => { neuHier.add(JSON.stringify([kl, k])); clearTimeout(merkT); merkT = setTimeout(sichern, 400); };
  function mischen() {
    const hier = alle || {}; let da; try { da = JSON.parse(localStorage.getItem(LS)) || {}; } catch { da = {}; }
    for (const x of neuHier) { const [kl, k] = JSON.parse(x), l = hier[kl]?.[k]; if (l) (da[kl] ||= {})[k] = l; else if (da[kl]) { delete da[kl][k]; if (!Object.keys(da[kl]).length) delete da[kl]; } }
    alle = da;
  }
  function sichern() {
    clearTimeout(merkT); if (!neuHier.size) return;
    const r4 = v => Math.round(v * 1e4) / 1e4;
    mischen();
    for (const x of neuHier) { const [kl, k] = JSON.parse(x); (alle[kl]?.[k] || []).forEach(s => { s.p = s.p.map(([a, b]) => [r4(a), r4(b)]); s.b = r4(s.b); }); }
    try { localStorage.setItem(LS, JSON.stringify(alle)); neuHier.clear(); } catch { /* voll: dann bleibt es bis zum Neuladen */ }
  }
  addEventListener("pagehide", sichern);
  const auffrischen = () => { nachholen = false; if (KL.aktiv) ebenen().forEach(neu); };
  addEventListener("storage", ev => { if (ev.key !== LS && ev.key !== null) return; mischen(); if (malt) nachholen = true; else auffrischen(); });
  let stiftGesehen = 0, leiste = null;
  /* Rückgängig: jeder Schritt (ein Strich, ein Radierzug, „Alles löschen“) merkt sich, wie die betroffenen Karten vorher aussahen */
  const schritte = [];
  const vorher = e => [klasseId(), schluessel(e), [...(striche.get(schluessel(e)) || [])]];
  const merkeSchritt = teile => { if (!teile.length) return; schritte.push(teile); if (schritte.length > 60) schritte.shift(); };

  const schluessel = ebene => ebene.dataset.k;
  /* Ebenen anlegen: in der Anordnung je Feld, sonst über dem ganzen Werkzeug */
  function ebenen() {
    const ziele = [];
    const seite = $("#kwSeite"); if (!seite) return ziele;
    const felder = $$(".kw-feld", seite);
    const boxen = felder.length ? felder.map(f => [f, "feld:" + (f.dataset.w || "") + ":" + (f.dataset.k || "")]) : [[seite, "ganz:" + (KL.aktiv || "")]];
    boxen.forEach(([box, k]) => {
      /* Arbeitsblatt: Ebene auf dem Blatt (zoomt mit), statt über dem Feld */
      const eigen = $$(".kw-stift-ziel", box);
      /* Ebene über dem Feld (für den Rand daneben) – sie gehört zum gezeigten Inhalt; Striche auf dem Inhalt selbst landen in dessen Ebene */
      ziele.push([box, eigen.length ? k + "|" + eigen.map(z => z.dataset.stiftK).join(",") : k]);
      eigen.forEach(z => ziele.push([z, z.dataset.stiftK || k]));
    });
    return ziele.map(([box, k]) => {
      let e = [...box.children].find(x => x.classList?.contains("kw-stift-ebene"));
      if (!e) { e = document.createElementNS("http://www.w3.org/2000/svg", "svg"); e.setAttribute("class", "kw-stift-ebene"); box.append(e); binden(e); }
      if (e.dataset.k !== k || e.dataset.kl !== klasseId()) { e.dataset.k = k; e.dataset.kl = klasseId(); neu(e); }
      return e;
    });
  }
  const pfad = (pt, w, h) => {
    if (pt.length < 2) { const [x, y] = pt[0]; return `M${(x * w).toFixed(1)} ${(y * h).toFixed(1)}h.1`; }
    let d = `M${(pt[0][0] * w).toFixed(1)} ${(pt[0][1] * h).toFixed(1)}`;
    for (let i = 1; i < pt.length - 1; i++) {
      const [x1, y1] = pt[i], [x2, y2] = pt[i + 1];
      d += `Q${(x1 * w).toFixed(1)} ${(y1 * h).toFixed(1)} ${((x1 + x2) / 2 * w).toFixed(1)} ${((y1 + y2) / 2 * h).toFixed(1)}`;
    }
    const z = pt[pt.length - 1]; return d + `L${(z[0] * w).toFixed(1)} ${(z[1] * h).toFixed(1)}`;
  };
  const strichEl = (s, w, h) => `<path d="${pfad(s.p, w, h)}" fill="none" stroke="${KL.esc(s.farbe)}" stroke-width="${(s.b * h).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" ${s.werkzeug === "marker" ? 'stroke-opacity=".38"' : ""}/>`;
  function neu(e) {
    const r = e.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height);
    e.setAttribute("viewBox", `0 0 ${w} ${h}`);
    e.innerHTML = (striche.get(schluessel(e)) || []).map(s => strichEl(s, w, h)).join("");
  }

  function binden(e) {
    let aktiv = null, id = null;
    const pos = ev => { const r = e.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height]; };
    e.addEventListener("pointerdown", ev => {
      if (!S.an || S.hand) return;
      if (ev.pointerType === "pen") stiftGesehen = Date.now();
      // Handballen: Berührungen mit großer Fläche und Finger kurz nach dem Stift ignorieren
      if (ev.pointerType === "touch" && (Date.now() - stiftGesehen < 4000 || ev.width > 40 || ev.height > 40)) return;
      /* Feld-Ebene über einem Inhalt mit eigener Ebene (Blatt, Folie): dorthin weiterreichen */
      if (!e.parentElement?.classList.contains("kw-stift-ziel") && !ev._weiter) {
        const z = [...e.parentElement.querySelectorAll(".kw-stift-ziel > .kw-stift-ebene")].find(x => { const r = x.getBoundingClientRect(); return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom; });
        if (z) { ev.preventDefault(); ev.stopPropagation(); const n = new PointerEvent("pointerdown", ev); n._weiter = true; z.dispatchEvent(n); return; }
      }
      ev.preventDefault(); ev.stopPropagation();
      e.setPointerCapture(ev.pointerId); id = ev.pointerId; malt = true;
      if (S.werkzeug === "radierer") { aktiv = { radier: true, vor: vorher(e) }; radieren(e, ev); return; }
      const r = e.getBoundingClientRect(), basis = S.werkzeug === "marker" ? (S.dick ? 30 : 18) : (S.dick ? 7 : 3.6);
      aktiv = { werkzeug: S.werkzeug, farbe: FARBEN[S.farbe][1], b: basis / r.height, p: [pos(ev)] };
      aktiv.el = document.createElementNS("http://www.w3.org/2000/svg", "path");
      e.append(aktiv.el); zeichneAktiv(e);
    });
    e.addEventListener("pointermove", ev => {
      if (!aktiv || ev.pointerId !== id) return;
      if (aktiv.radier) { radieren(e, ev); return; }
      const evs = ev.getCoalescedEvents?.();   // bei Eingaben vom Pult leer
      (evs?.length ? evs : [ev]).forEach(x => { const p = pos(x), l = aktiv.p[aktiv.p.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) > .0015) aktiv.p.push(p); });
      zeichneAktiv(e);
    });
    const ende = ev => {
      if (!aktiv || ev.pointerId !== id) return;
      if (!aktiv.radier) { const { el: _, ...s } = aktiv; merkeSchritt([vorher(e)]); striche.set(schluessel(e), [...(striche.get(schluessel(e)) || []), s]); }
      else if (aktiv.vor[2].length !== (striche.get(schluessel(e)) || []).length) merkeSchritt([aktiv.vor]);
      aktiv = null; id = null; malt = false; neu(e); if (nachholen) auffrischen();
    };
    e.addEventListener("pointerup", ende); e.addEventListener("pointercancel", ende);
    function zeichneAktiv(e) {
      const r = e.getBoundingClientRect(), tmp = strichEl(aktiv, r.width, r.height);
      const t = document.createElementNS("http://www.w3.org/2000/svg", "g"); t.innerHTML = tmp;
      aktiv.el.replaceWith(t.firstChild); aktiv.el = e.lastChild;
    }
  }
  /* Radierer: ganze Striche, die der Radierer berührt */
  function radieren(e, ev) {
    const r = e.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height, liste = striche.get(schluessel(e)) || [];
    const tol = 14 / r.height, n = liste.length;
    const rest = liste.filter(s => !s.p.some(([px, py]) => Math.hypot((px - x) * r.width / r.height, py - y) < tol + s.b / 2));
    if (rest.length !== n) { striche.set(schluessel(e), rest); neu(e); }
  }

  /* ---------- an/aus und Leiste ---------- */
  function schalten(an = !S.an, fern = false) {
    if (!an && vorAuto != null) { S.farbe = vorAuto; vorAuto = null; }
    S.an = an; S.hand = false;
    document.body.classList.toggle("kw-stift-an", an);
    document.body.classList.remove("kw-stift-hand");
    document.body.classList.toggle("kw-stift-fern", an && fern);
    if (an) { ebenen(); zeigeLeiste(); } else leiste?.remove(), leiste = null;
    KL.obenNeu?.();
  }
  /* Die leere Tafel schaltet den Stift selbst ein (schwarz) und beim Verlassen wieder aus – nur, wenn er vorher aus war */
  let vorAuto = null;
  function auto(an) {
    if (!an) { if (vorAuto != null) schalten(false); return; }
    if (S.an) return;
    const vorher = S.farbe; S.farbe = 0; schalten(true); vorAuto = vorher;
  }
  /* Gibt es Striche auf diesem Inhalt (auch auf dem Rand daneben)? */
  const hat = teil => Object.keys(lesen()[klasseId()] || {}).some(k => k.split(/[|,]/).includes(teil));
  /* Leiste nur einmal bauen; danach nur die Zustände umschalten (Neuaufbau ließ die Einblend-Animation jedes Mal neu laufen – Flackern) */
  function zeigeLeiste() {
    if (leiste?.isConnected) { leisteNeu(); return; }
    leiste = document.createElement("div"); leiste.className = "kw-stift-leiste";
    const wz = [["stift", "Stift", "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"], ["marker", "Marker", `<rect x="9" y="2.5" width="6" height="11" rx="1.5"/><path d="M9 13.5l1 3h4l1-3M10.5 16.5v2.5l3-1.2v-1.3"/><path d="M4 21.5h16" style="stroke-width:2.6;opacity:.4"/>`], ["radierer", "Radierer", "M8 20h12M5 15l9-9 5 5-9 9H8z"]];
    leiste.innerHTML = `<button data-h data-tip="Hand: aufdecken und blättern">${ic(HAND)}</button>${wz.map(([k, n, d]) => `<button data-w="${k}" data-tip="${n}">${ic(d)}</button>`).join("")}
      <i></i>${FARBEN.map(([n, f], i) => `<button data-f="${i}" class="farbe ${S.farbe === i ? "an" : ""}" style="--f:${f}" data-tip="${n}"><span></span></button>`).join("")}
      <button data-d>${ic("M5 12h14")}</button>
      <i></i><button data-u data-tip="Rückgängig">${ic("M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3")}</button>
      <button data-x data-tip="Alles löschen">${ic("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3")}</button>
      <button data-aus data-tip="Stift aus (s)">${ic("M6 6l12 12M18 6 6 18")}</button>`;
    document.body.append(leiste); leisteNeu();
    leiste.onclick = ev => {
      const b = ev.target.closest("button"); if (!b) return;
      if ("h" in b.dataset) hand(true);
      else if (b.dataset.w) waehle(b.dataset.w);
      else if (b.dataset.f) farbe(+b.dataset.f);
      else if ("d" in b.dataset) { S.dick = !S.dick; leisteNeu(); }
      else if ("u" in b.dataset) rueck();
      else if ("x" in b.dataset) leeren();
      else if ("aus" in b.dataset) schalten(false);
    };
  }
  /* Hand: der Stift bleibt an, aber Tippen und Ziehen gelten wieder dem Inhalt */
  function hand(an) { S.hand = an; document.body.classList.toggle("kw-stift-hand", an); leisteNeu(); }
  function waehle(w) { S.werkzeug = w; hand(false); }
  function farbe(i) { S.farbe = i; if (S.werkzeug === "radierer") S.werkzeug = "stift"; hand(false); }
  function leeren() { const da = ebenen().filter(e => striche.get(schluessel(e))?.length); merkeSchritt(da.map(vorher)); da.forEach(e => { striche.set(schluessel(e), []); neu(e); }); }
  function leisteNeu() {
    if (!leiste) return;
    $("[data-h]", leiste).classList.toggle("an", S.hand);
    $$("[data-w]", leiste).forEach(b => b.classList.toggle("an", !S.hand && b.dataset.w === S.werkzeug));
    $$("[data-f]", leiste).forEach(b => b.classList.toggle("an", +b.dataset.f === S.farbe));
    const d = $("[data-d]", leiste); d.classList.toggle("an", S.dick); d.dataset.tip = S.dick ? "Dünn" : "Dick";
    const svg = $("svg", d); if (svg) svg.style.strokeWidth = S.dick ? 4.5 : 2;
  }
  function rueck() {
    /* nur Schritte, die man gerade sieht – nicht unbemerkt auf einer anderen Seite oder in einer anderen Klasse */
    const da = new Set(ebenen().map(schluessel)), i = schritte.findLastIndex(t => t.some(([kl, k]) => kl === klasseId() && da.has(k)));
    if (i >= 0) {
      const [s] = schritte.splice(i, 1);
      const a = lesen();
      s.forEach(([kl, k, liste]) => { const o = a[kl] ||= {}; if (liste.length) o[k] = liste; else delete o[k]; if (!Object.keys(o).length) delete a[kl]; geaendert(kl, k); });
      ebenen().forEach(neu); return;
    }
    /* nach dem Neuladen gibt es keine Schritte mehr: dann der zuletzt gezeichnete Strich */
    const e = zuletztEbene(); if (!e) return; const l = (striche.get(schluessel(e)) || []).slice(0, -1); striche.set(schluessel(e), l); neu(e); }
  let letzte = null;
  document.addEventListener("pointerup", ev => { const e = ev.target.closest?.(".kw-stift-ebene"); if (e) letzte = e; }, true);
  const zuletztEbene = () => letzte?.isConnected ? letzte : ebenen().find(e => (striche.get(schluessel(e)) || []).length);

  /* Ebenen nachziehen, wenn das Tafeltool neu zeichnet oder ein Feld seine Größe ändert */
  let raf = 0;
  const pruefen = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (!KL.aktiv) { if (S.an) schalten(false); return; } if (S.an || striche.size) ebenen(); }); };
  new MutationObserver(pruefen).observe(document.body, { childList: true, subtree: true });
  const ro = new ResizeObserver(es => es.forEach(x => x.target.querySelectorAll?.(":scope > .kw-stift-ebene").forEach(neu)));
  new MutationObserver(() => $$(".kw-feld, #kwSeite, .kw-stift-ziel").forEach(b => { if (!b._stiftRo) { b._stiftRo = 1; ro.observe(b); } })).observe(document.body, { childList: true, subtree: true });

  document.addEventListener("keydown", ev => {
    if (!KL.aktiv || KL.aktiv === "uebersicht" || ev.target.matches?.("input, textarea, select, [contenteditable]") || ev.altKey) return;
    const strg = ev.ctrlKey || ev.metaKey;
    if (ev.key === "s" && !strg) { ev.preventDefault(); ev.stopPropagation(); schalten(); }
    else if (S.an && ev.key === "z") { ev.preventDefault(); ev.stopPropagation(); rueck(); }
  }, true);
  addEventListener("hashchange", () => { if (!/^#\/klasse/.test(location.hash) && S.an) schalten(false); });

  /* Bedienung vom Pult (js/bildschirm.js): an/aus, Werkzeug, Farbe – die Leiste bleibt dabei auf der großen Tafel unsichtbar */
  function fern(tun, wert) {
    if (tun === "an") schalten(true, true);
    else if (tun === "aus") schalten(false);
    else if (!S.an) return;
    else if (tun === "hand") hand(true);
    else if (tun === "wz" && ["stift", "marker", "radierer"].includes(wert)) waehle(wert);
    else if (tun === "farbe" && FARBEN[wert]) farbe(wert);
    else if (tun === "dick") { S.dick = !S.dick; leisteNeu(); }
    else if (tun === "rueck") rueck();
    else if (tun === "leeren") leeren();
  }
  KL.stift = { schalten, fern, auto, hat, FARBEN, get an() { return S.an; }, get zeichnet() { return S.an && !S.hand; }, stand: () => ({ ...S }), ic: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3" };
})();
