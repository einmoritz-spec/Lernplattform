/* Klassenwerkzeug Arbeitsblatt: ein gespeichertes Blatt an der Tafel – ein Baustein (für die Tafel neu umbrochen) oder eine ganze Seite.
   Lösungen per Tipp: Über der Aufgabe liegt die Lösungsfassung, nur ihre roten Teile, zunächst verdeckt. Ein Tipp deckt die Lösung
   an dieser Stelle auf (zusammenhängende Teile gemeinsam), ein zweiter Tipp verdeckt sie wieder. „Lösungen“ deckt alles auf.
   Funktioniert mit jedem Baustein, ohne dass er etwas Eigenes können muss. Auswahl je Klasse (einst „blatt“, weitere Felder „blatt2“ …).
   Ganze Seite: Klick auf eine Aufgabe zoomt heran, Klick daneben oder Esc wieder heraus.
   Tasten: → nächste Lösung aufdecken, ← zuletzt aufgedeckte wieder verdecken, ↓/↑ nächste/vorige Aufgabe (bzw. Seite), l alle.
   Plan: plan/TAFELTOOL_PLAN.md, Etappe 3. */
(() => {
  const { $, $$, ic, esc, einst, speichern } = KL;
  const ROT = "rgb(210, 47, 39)"; // FARBE.loes der Arbeitsblätter
  let laden = null, zuletzt = "";
  const alle = new Map(); // Feld → Instanz (in der Anordnung dürfen mehrere Arbeitsblätter nebeneinander stehen)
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


  const inhaltName = (d) => d.name || d.s?.titel || "Arbeitsblatt";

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
    return { W: w + 2, H: h + 1, auf: huelle(best.r.svg), loe: huelle(l.svg), teile: [] };
  }
  /* ganze Seite; teile = Aufgaben auf dieser Seite (mm, in Lesereihenfolge) für das Heranzoomen */
  function seiteSvgs(doc, i) {
    const L0 = AB.layout(doc, { loes: false }), L1 = AB.layout(doc, { loes: true });
    const n = L0.seiten.length, k = Math.max(0, Math.min(n - 1, i)), p = L0.seiten[k];
    const m = new Map();
    p.stuecke.forEach(st => {
      if (st.umbruch || !(st.h > 0) || !AB.B[st.b.typ] || AB.B[st.b.typ].umbruch) return;
      const r = m.get(st.b.id);
      if (!r) m.set(st.b.id, { id: st.b.id, x: st.x, y: st.y, r: st.x + st.w, u: st.y + st.h });
      else { r.x = Math.min(r.x, st.x); r.y = Math.min(r.y, st.y); r.r = Math.max(r.r, st.x + st.w); r.u = Math.max(r.u, st.y + st.h); }
    });
    const teile = [...m.values()].sort((a, b) => Math.abs(a.y - b.y) > 4 ? a.y - b.y : a.x - b.x);
    return { n, k, W: p.W || L0.W, H: p.H || L0.H, teile, auf: AB.seiteSvg(L0, p, doc, { id: "tfA" }), loe: AB.seiteSvg(L1, L1.seiten[k] || p, doc, { id: "tfL" }) };
  }

  /* ---------- eine Arbeitsblatt-Karte (eigenes Feld, eigene Einstellung) ---------- */
  function Instanz(el, nr) {
    const schl = nr ? "blatt" + (nr + 1) : "blatt";
    const E = () => einst(schl, { doc: "", b: "", seite: 0, zoom: "" });
    let offen = [], gruppen = [], g = null, s = 1, ro = null, roT = 0;
    const I = { el };

    function wahl() {
      E().zoom = "";
      const docs = [...ABSpeicher.liste()].filter(d => inhalt(d).length).sort((a, b) => (b.geaendert || b.erstellt || 0) - (a.geaendert || a.erstellt || 0));
      el.innerHTML = `<div class="kla-wahl kw-bl-wahl"><h2>Arbeitsblatt wählen</h2>
        ${docs.length ? `<input class="kla-such" placeholder="Suchen …" autocomplete="off" spellcheck="false">
        <div class="kla-liste">${docs.map(d => `<details data-d="${d.id}"${zuletzt === d.id ? " open" : ""}><summary>${esc(inhaltName(d))}<small>${[d.s?.klasse ? "Kl. " + d.s.klasse : "", datum(d.geaendert)].filter(Boolean).join(" · ")}</small></summary>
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
        const e = E(); zuletzt = e.doc = b.dataset.d || b.dataset.seite; e.b = b.dataset.b || ""; e.seite = 0; e.zoom = ""; speichern(); zeichne();
      });
    }

    function masse() {
      const bu = $(".kw-buehne", el), r = bu.getBoundingClientRect(), rand = Math.max(6, Math.min(r.width, r.height) * .02);
      return { w: Math.max(80, r.width - 2 * rand), h: Math.max(80, r.height - 2 * rand) };
    }

    function zeichne() {
      if (!el) return;
      const e = E(), doc = ABSpeicher.holen(e.doc);
      if (!doc) return wahl();
      const liste = inhalt(doc), b = e.b ? liste.find(x => x.id === e.b) : null;
      if (e.b && !b) e.b = "";
      let n = b ? liste.length : 1, i = b ? liste.indexOf(b) : (e.seite || 0);
      el.innerHTML = `<div class="kw-werk kw-blatt ${b ? "baustein" : "seite"}">
        <div class="kw-buehne"></div>
        <div class="kw-dock">
          <button class="kw-rund" data-t="zurueck" data-tip="${b ? "Vorige Aufgabe (↑)" : "Vorige Seite"}">${ic("M15 5l-7 7 7 7")}</button>
          <span class="kw-bl-stand"></span>
          <button class="kw-rund" data-t="vor" data-tip="${b ? "Nächste Aufgabe (↓)" : "Nächste Seite"}">${ic("M9 5l7 7-7 7")}</button>
          <button class="kw-knopf haupt" data-t="alle" data-tip="Nacheinander: → und ←">${ic('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')}<span>Lösungen</span></button>
          <div class="kw-seg klein"><button data-t="ansicht-b" class="${b ? "an" : ""}">Aufgabe</button><button data-t="ansicht-s" class="${b ? "" : "an"}">Seite</button></div>
          <button class="kw-rund leise" data-t="wahl" data-tip="Anderes Blatt">${ic("M6 2h9l5 5v15H6zM14 2v6h6")}</button>
        </div></div>`;
      const { w: fw, h: fh } = masse();
      try { g = b ? bausteinSvgs(doc, b, fw, fh) : seiteSvgs(doc, e.seite || 0); } catch (err) { console.error(err); g = null; }
      if (!g) return wahl();
      if (!b) { e.seite = i = g.k; n = g.n; }
      s = Math.min(fw / g.W, fh / g.H);
      const stiftK = `blatt:${doc.id}:${b ? b.id : "s" + g.k}`;
      $(".kw-buehne", el).innerHTML = `<div class="kw-bl-flaeche kw-stift-ziel ${b ? "" : "papier"}" data-stift-k="${esc(stiftK)}" style="width:${(g.W * s).toFixed(1)}px;height:${(g.H * s).toFixed(1)}px">${g.auf}<div class="kw-bl-loe">${g.loe}</div></div>`;
      $(".kw-bl-stand", el).textContent = `${b ? "Aufgabe" : "Seite"} ${i + 1} / ${n}`;
      $('[data-t="zurueck"]', el).disabled = i <= 0; $('[data-t="vor"]', el).disabled = i >= n - 1;
      offen = [];
      vorbereitenLoesung();
      $(".kw-dock", el).onclick = klick;
      /* Klick neben das Blatt: herauszoomen */
      $(".kw-buehne", el).onclick = ev => { if (E().zoom && !ev.target.closest(".kw-bl-flaeche") && !document.body.classList.contains("kw-stift-an")) zoomen(""); };
      if (e.zoom && !b && g.teile.some(t => t.id === e.zoom)) zoomen(e.zoom, false); else e.zoom = "";
    }

    /* Lösungsfassung: nur rote Teile behalten, in Gruppen zusammenfassen (was dicht beieinander liegt, gehört zusammen); Maße in mm */
    function vorbereitenLoesung() {
      const lo = $(".kw-bl-loe svg", el), fl = $(".kw-bl-flaeche", el); if (!lo) return;
      const teile = [];
      lo.querySelectorAll("text, path, line, rect, circle, ellipse, polyline, polygon, use, image").forEach(n => {
        if (n.closest("defs, clipPath, mask, pattern")) return;
        const cs = getComputedStyle(n), rot = cs.fill === ROT || (cs.stroke === ROT && cs.strokeWidth !== "0px");
        if (rot && !n.parentElement.closest(".loes-teil")) { n.classList.add("loes-teil"); teile.push(n); }
        else if (!rot) n.style.visibility = "hidden";
      });
      const box = fl.getBoundingClientRect(), f = g.W / box.width, luecke = 2.2;
      const R = teile.map(n => { const r = n.getBoundingClientRect(); return { n, l: (r.left - box.left) * f, t: (r.top - box.top) * f, r: (r.right - box.left) * f, b: (r.bottom - box.top) * f }; }).filter(r => r.r > r.l || r.b > r.t);
      const vater = R.map((_, i) => i), wurzel = i => vater[i] === i ? i : (vater[i] = wurzel(vater[i]));
      for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) {
        const a = R[i], c = R[j];
        if (a.l - luecke <= c.r && c.l - luecke <= a.r && a.t - luecke <= c.b && c.t - luecke <= a.b) vater[wurzel(i)] = wurzel(j);
      }
      const m = new Map();
      R.forEach((r, i) => { const w = wurzel(i); if (!m.has(w)) m.set(w, { teile: [], l: 1e9, t: 1e9, r: -1e9, b: -1e9 }); const x = m.get(w); x.teile.push(r.n); x.l = Math.min(x.l, r.l); x.t = Math.min(x.t, r.t); x.r = Math.max(x.r, r.r); x.b = Math.max(x.b, r.b); });
      /* Lesereihenfolge: zeilenweise von oben, in der Zeile von links */
      const roh = [...m.values()].sort((a, b) => (a.t + a.b) - (b.t + b.b)), zeilen = [];
      roh.forEach(x => { const z = zeilen[zeilen.length - 1], my = (x.t + x.b) / 2; if (z && Math.abs(my - z.y) < 3.5) z.l.push(x); else zeilen.push({ y: my, l: [x] }); });
      gruppen = zeilen.flatMap(z => z.l.sort((a, b) => a.l - b.l));
      fl.classList.toggle("ohne", !gruppen.length && !g.teile.length);
      fl.onpointerdown = ev => { fl._p = [ev.clientX, ev.clientY]; };
      fl.onpointerup = ev => {
        if (document.body.classList.contains("kw-stift-an") || !fl._p || Math.hypot(ev.clientX - fl._p[0], ev.clientY - fl._p[1]) > 12) return;
        const r = fl.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * g.W, y = (ev.clientY - r.top) / r.height * g.H;
        tippe(x, y);
      };
      stand();
    }
    const teil = id => g?.teile.find(t => t.id === id);
    const drin = (t, x, y, rand = 0) => x >= t.x - rand && x <= t.r + rand && y >= t.y - rand && y <= t.u + rand;
    /* Klick: ganze Seite → Aufgabe heranzoomen; herangezoomt bzw. Aufgabe → Lösung an der Stelle; daneben → herauszoomen */
    function tippe(x, y) {
      const e = E();
      if (!e.b) {
        if (!e.zoom) { const t = g.teile.find(t => drin(t, x, y, 2)); if (t) zoomen(t.id); return; }
        const t = teil(e.zoom); if (!t || !drin(t, x, y, 3)) { zoomen(""); return; }
      }
      loesungBei(x, y);
    }
    function loesungBei(x, y) {
      const z = E().zoom ? zoomFaktor() : 1, rand = 4 / Math.sqrt(z), weit = Math.max(rand, 14 / z);
      let best = -1, bd = 1e9;
      gruppen.forEach((gr, i) => { if (!imBereich(gr)) return; const d = Math.hypot(Math.max(gr.l - x, 0, x - gr.r), Math.max(gr.t - y, 0, y - gr.b)); if (d < bd) { bd = d; best = i; } });
      if (best < 0 || bd > weit) return;
      offen.includes(best) ? offen.splice(offen.indexOf(best), 1) : offen.push(best);
      stand();
    }
    /* welche Lösungen gerade gemeint sind: herangezoomt nur die der Aufgabe */
    function imBereich(gr) {
      const t = E().zoom && teil(E().zoom); if (!t) return true;
      const cx = (gr.l + gr.r) / 2, cy = (gr.t + gr.b) / 2; return drin(t, cx, cy, 1);
    }
    function schritt(d) {
      const ids = gruppen.map((gr, i) => i).filter(i => imBereich(gruppen[i]));
      if (d > 0) { const i = ids.find(i => !offen.includes(i)); if (i == null) return false; offen.push(i); }
      else { const zu = [...offen].reverse().find(i => ids.includes(i)); if (zu == null) return false; offen.splice(offen.lastIndexOf(zu), 1); }
      stand(); return true;
    }
    function alleUm() {
      const ids = gruppen.map((_, i) => i).filter(i => imBereich(gruppen[i])), auf = ids.length && ids.every(i => offen.includes(i));
      offen = auf ? offen.filter(i => !ids.includes(i)) : [...offen, ...ids.filter(i => !offen.includes(i))];
      stand();
    }
    function stand() {
      gruppen.forEach((gr, i) => gr.teile.forEach(n => n.classList.toggle("auf", offen.includes(i))));
      const k = $('[data-t="alle"]', el); if (!k) return;
      const ids = gruppen.map((_, i) => i).filter(i => imBereich(gruppen[i])), auf = ids.length && ids.every(i => offen.includes(i));
      k.classList.toggle("an", !!auf); k.disabled = !ids.length;
      $("span", k).textContent = auf ? "Lösungen aus" : "Lösungen";
    }

    /* Heranzoomen (nur ganze Seite): die Aufgabe füllt die Bühne; id "" = wieder ganze Seite */
    let zf = 1;
    const zoomFaktor = () => zf;
    function zoomen(id, weich = true) {
      const e = E(), fl = $(".kw-bl-flaeche", el), bu = $(".kw-buehne", el); if (!fl || !bu) return;
      const t = id && teil(id);
      e.zoom = t ? id : ""; speichern();
      fl.classList.toggle("weich", weich); el.querySelector(".kw-blatt")?.classList.toggle("gezoomt", !!t);
      let spot = $(".kw-bl-spot", fl);
      if (!t) { zf = 1; fl.style.transform = ""; spot?.classList.remove("an"); stand(); return; }
      if (!spot) { spot = document.createElement("div"); spot.className = "kw-bl-spot"; fl.append(spot); }
      const r2 = 1.5; // Aufgabe hell, der Rest der Seite tritt zurück
      Object.assign(spot.style, { left: (t.x - r2) * s + "px", top: (t.y - r2) * s + "px", width: (t.r - t.x + 2 * r2) * s + "px", height: (t.u - t.y + 2 * r2) * s + "px" });
      requestAnimationFrame(() => spot.classList.add("an"));
      const bw = bu.clientWidth, bh = bu.clientHeight, rand = 4, w = (t.r - t.x + 2 * rand) * s, h = (t.u - t.y + 2 * rand) * s;
      zf = Math.min(8, Math.max(1, Math.min(bw * .96 / w, bh * .96 / h)));
      const cx = ((t.x + t.r) / 2) * s, cy = ((t.y + t.u) / 2) * s;
      fl.style.transform = `translate(${(bw / 2 - fl.offsetLeft - cx * zf).toFixed(1)}px,${(bh / 2 - fl.offsetTop - cy * zf).toFixed(1)}px) scale(${zf.toFixed(4)})`;
      stand();
    }
    function aufgabeWeiter(d) {
      const e = E();
      if (e.b || !e.zoom) return blaettern(d);
      const i = g.teile.findIndex(t => t.id === e.zoom), t = g.teile[i + d];
      if (t) zoomen(t.id); else { zoomen(""); }
    }
    function blaettern(d) {
      const e = E(), doc = ABSpeicher.holen(e.doc), liste = doc ? inhalt(doc) : [];
      if (e.b) { const i = liste.findIndex(x => x.id === e.b), j = i + d; if (!liste[j]) return; e.b = liste[j].id; }
      else { const n = g?.n || 1, j = (e.seite || 0) + d; if (j < 0 || j >= n) return; e.seite = j; e.zoom = ""; }
      speichern(); zeichne();
    }
    function klick(ev) {
      const t = ev.target.closest("[data-t]")?.dataset.t; if (!t) return;
      const e = E(), doc = ABSpeicher.holen(e.doc), liste = doc ? inhalt(doc) : [];
      if (t === "alle") return alleUm();
      if (t === "wahl") { zuletzt = e.doc; wahl(); return; }
      if (t === "vor" || t === "zurueck") return blaettern(t === "vor" ? 1 : -1);
      if (t === "ansicht-b") { if (!e.b) e.b = (e.zoom && liste.some(x => x.id === e.zoom) ? e.zoom : liste[0]?.id) || ""; e.zoom = ""; }
      else if (t === "ansicht-s") { e.b = ""; e.zoom = ""; }
      speichern(); zeichne();
    }

    /* Tasten (nur die Karte mit dem Fokus) */
    I.taste = ev => {
      const doc = ABSpeicher.holen(E().doc); if (!doc || !g || !$(".kw-bl-flaeche", el)) return false;
      const e = E(), k = ev.key;
      if (k === "Escape") { if (!e.zoom) return false; zoomen(""); return true; }
      if (k === "ArrowRight") { schritt(1); return true; }
      if (k === "ArrowLeft") { schritt(-1); return true; }
      if (k === "ArrowDown") { aufgabeWeiter(1); return true; }
      if (k === "ArrowUp") { aufgabeWeiter(-1); return true; }
      if (k === "PageDown") { blaettern(1); return true; }
      if (k === "PageUp") { blaettern(-1); return true; }
      if (k === "l") { alleUm(); return true; }
      return false;
    };
    I.start = () => {
      el.innerHTML = `<div class="kw-leer"><b>Arbeitsblätter werden geladen …</b></div>`;
      vorbereiten().then(() => { if (!alle.has(el)) return; zeichne(); beobachten(); })
        .catch(err => { console.error(err); laden = null; if (alle.has(el)) el.innerHTML = `<div class="kw-leer"><b>Die Arbeitsblätter konnten nicht geladen werden.</b></div>`; });
    };
    /* Größe des Feldes ändert sich (Anordnung, Fenster): neu einpassen, aufgedeckte Lösungen und Zoom bleiben */
    function beobachten() {
      ro?.disconnect(); let alt = "";
      ro = new ResizeObserver(() => {
        const r = el.getBoundingClientRect(), k = Math.round(r.width / 8) + "x" + Math.round(r.height / 8); if (k === alt) return;
        const erst = !alt; alt = k; if (erst) return;
        clearTimeout(roT); roT = setTimeout(() => { if (!alle.has(el) || !ABSpeicher.holen(E().doc) || !$(".kw-bl-flaeche", el)) return; const o = [...offen]; zeichne(); offen = o.filter(i => i < gruppen.length); stand(); }, 160);
      });
      ro.observe(el);
    }
    I.weg = () => { ro?.disconnect(); clearTimeout(roT); };
    return I;
  }

  /* wer bekommt die Tasten: das einzelne Werkzeug oder in der Anordnung die Karte im angefassten Feld */
  function fokusInstanz() {
    if (KL.aktiv === "blatt") return [...alle.values()][0];
    if (KL.aktiv === "thema") return [...alle.values()].find(i => i.el.isConnected && i.el.closest(".kw-th-einbett")); // im Werkzeug „Thema“ eingebettet
    if (KL.aktiv !== "raster") return null;
    return [...alle.values()].find(i => i.el.closest(".kw-feld")?.classList.contains("fokus"));
  }
  addEventListener("keydown", ev => {
    if (!alle.size || !/^#\/klasse/.test(location.hash) || ev.target.matches?.("input, textarea, select, [contenteditable]") || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if ($(".kw-ov") || $(".kw-pop") || (ev.key === "Escape" && KL.stift?.an)) return;
    const i = fokusInstanz(); if (!i) return;
    if (i.taste(ev)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);

  KL.werkzeug("blatt", {
    name: "Arbeitsblatt", ic: "M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6", mehrfach: true,
    tasten: [["Klick", "Aufgabe heranzoomen (ganze Seite)"], ["→ / ←", "Nächste Lösung zeigen / verdecken"], ["↓ / ↑", "Nächste / vorige Aufgabe"], ["l", "Alle Lösungen ein/aus"], ["Esc", "Herauszoomen"]],
    zeige(seite, ctx) {
      for (const [f, i] of alle) if (!f.isConnected || f === seite) { i.weg(); alle.delete(f); }
      const i = Instanz(seite, ctx?.nr || 0); alle.set(seite, i); i.start();
    },
    weg() { alle.forEach(i => i.weg()); alle.clear(); },
  });
})();
