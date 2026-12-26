/* Klassenwerkzeug Thema: aus einem Thema gezielt etwas an die Tafel holen – nur Belegtes:
   Quellenbilder (Bücher, Fibeln, Duden; nie selbst gezeichnete SVG), Spiele aus dem Klassenleben mit Tafelansicht,
   eigene Arbeitsblätter, die dem Thema zugeordnet sind (doc.s.themen = ["fach/id"]),
   dazu die passenden Artikel aus dem Klexikon (js/klexikon.js) und kurze Filme von Terra X (js/filme.js).
   Ablauf: Übersicht (Kacheln, Suche, Fach-/Klassenfilter) → Thema (Reiter Bilder / Filme / Klexikon / Spiele / Arbeitsblätter) → an der Tafel.
   Blatt, Film, Artikel und Spiel laufen eingebettet mit den vorhandenen Werkzeugen (js/klasse/blatt.js, js/klasse/film.js, js/kl-tafel.js).
   Auswahl je Klasse und Feld (einst „thema“, weitere Felder „thema2“ …). Plan: plan/TAFEL_THEMA_PLAN.md. */
(() => {
  const { $, $$, ic, esc, einst, speichern, W } = KL;
  const FACH = { sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", deutsch: "Deutsch", mathe: "Mathematik", werken: "Werken" };
  const IC = {
    such: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5", zurueck: "M15 5l-7 7 7 7", vor: "M9 5l7 7-7 7",
    raster: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", plus: "M12 5v14M5 12h14", x: "M6 6l12 12M18 6L6 18",
    blatt: "M6 2h9l5 5v15H6zM14 2v6h6", haken: "M5 12.5l4.5 4.5L19 7", ab: "M7 10l5 5 5-5",
  };
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const kurzTitel = s => String(s).split(" – ")[0];
  const klein = s => window.kleinBild?.(s) || s;
  const EINBETT = 40; // eingebettete Blätter nutzen eigene Einstellungen („blatt41“ …), damit Blatt-Felder unberührt bleiben
  let index = null, spieleJe = null, laden = null, lebenLaden = null;
  const alle = new Map();

  /* ---------- Daten ---------- */
  const bilderVon = t => window.Tafel.quellBilder(t);
  const blaetterVon = key => (window.ABSpeicher?.liste() || []).filter(d => (d.s?.themen || []).includes(key) && (d.bs || []).length);
  const artikelVon = key => window.Klexikon?.artikelZu(key) || [];
  const spieleVon = key => spieleJe?.get(key) || [];
  const filmeVon = key => window.Filme?.THEMEN[key] || [];
  const modelleVon = key => window.Modelle?.vonThema(key) || [];
  function vorbereiten() {
    return laden ||= Promise.all([
      fetch("daten/index.json").then(r => r.json()).then(d => { index = d; }),
      fetch("daten/klassenleben.json").then(r => r.json()).then(d => {
        spieleJe = new Map();
        for (const e of d.eintraege) {
          if (!(e.tafel || e.kinder?.length)) continue;
          for (const k of new Set([...JSON.stringify(e).matchAll(/#\/thema\/([a-z]+\/[a-z0-9-]+)/g)].map(m => m[1]))) (spieleJe.get(k) || spieleJe.set(k, []).get(k)).push(e);
        }
      }).catch(() => { spieleJe = new Map(); }),
      window.ABSpeicher?.init().catch(() => { }),
    ]);
  }
  /* Klassenleben-Tafel (für Spiele) erst bei Bedarf */
  function lebenVorbereiten() {
    const teil = (tag, attr) => new Promise((ok, fehl) => { const x = document.createElement(tag); Object.assign(x, attr); x.onload = ok; x.onerror = fehl; document.head.append(x); });
    const css = h => document.querySelector(`link[href="${h}"]`) ? null : teil("link", { rel: "stylesheet", href: h });
    return lebenLaden ||= Promise.all([css("css/klassenleben.css"), css("css/kl-tafel.css"),
      window.KLFig ? null : teil("script", { src: "js/kl-figuren.js" }), window.KLTafel ? null : teil("script", { src: "js/kl-tafel.js" })]).then(() => KLTafel.bereit);
  }

  function Instanz(el, nr) {
    const E = () => einst(nr ? "thema" + (nr + 1) : "thema", { fach: "", id: "", reiter: "", i: -1, blatt: "", spiel: "", artikel: "", film: "", modell: "", fachF: "alle", klF: "" });
    let q = "", ro = null, roT = 0, nat = null, z = { s: 1, x: 0, y: 0 };
    const I = { el };
    const thema = () => { const e = E(); return index.find(t => t.fach === e.fach && t.id === e.id); };

    function zeichne() {
      const e = E(), t = e.id && thema();
      if (!t) { e.id = ""; return uebersicht(); }
      if (e.artikel && W.klexikon) return artikelZeigen(t);
      if (e.blatt && ABSpeicher.holen(e.blatt)) return blattZeigen(t);
      if (e.spiel && spieleVon(t.fach + "/" + t.id).some(s => s.id === e.spiel)) return spielZeigen(t);
      if (e.film && filmeVon(t.fach + "/" + t.id).includes(e.film)) return filmZeigen(t);
      if (e.modell && modelleVon(t.fach + "/" + t.id).some(m => m.id === e.modell)) return modellZeigen(t);
      e.blatt = e.spiel = e.film = e.modell = "";
      if (e.i >= 0 && bilderVon(t)[e.i]) return bildZeigen(t);
      e.i = -1; themaZeigen(t);
    }

    /* ---------- Übersicht ---------- */
    function uebersicht() {
      const e = E();
      if (!e.klF) { const m = /[1-4]/.exec(KL.klasse()?.name || ""); e.klF = m ? (+m[0] <= 2 ? "12" : "34") : "alle"; }
      const faecher = Object.keys(FACH).filter(f => index.some(t => t.fach === f && inhalt(t)));
      if (e.fachF !== "alle" && !faecher.includes(e.fachF)) e.fachF = "alle";
      el.innerHTML = `<div class="kw-th kw-th-ueber">
        <div class="kw-th-kopf">
          <h2>Thema</h2>
          <label class="kw-th-such">${ic(IC.such)}<input placeholder="Thema suchen …" autocomplete="off" spellcheck="false" value="${esc(q)}"></label>
          ${faecher.length > 1 ? `<div class="kw-seg klein kw-th-faecher">${["alle", ...faecher].map(f => `<button data-fach="${f}" class="${e.fachF === f ? "an" : ""}">${f === "alle" ? "Alle" : `<i style="background:var(--${f})"></i>${FACH[f]}`}</button>`).join("")}</div>` : ""}
          <div class="kw-seg klein kw-th-kl">${[["alle", "Alle"], ["12", "Kl. 1/2"], ["34", "Kl. 3/4"]].map(([k, n]) => `<button data-kl="${k}" class="${e.klF === k ? "an" : ""}">${n}</button>`).join("")}</div>
        </div>
        <div class="kw-th-liste"></div></div>`;
      const inp = $(".kw-th-such input", el);
      inp.oninput = () => { q = inp.value; liste(); };
      inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Escape" && q) { q = inp.value = ""; liste(); } };
      $(".kw-th-kopf", el).onclick = ev => {
        const f = ev.target.closest("[data-fach]")?.dataset.fach, k = ev.target.closest("[data-kl]")?.dataset.kl;
        if (f) e.fachF = f; else if (k) e.klF = k; else return;
        speichern(); $$("[data-fach]", el).forEach(b => b.classList.toggle("an", b.dataset.fach === e.fachF)); $$("[data-kl]", el).forEach(b => b.classList.toggle("an", b.dataset.kl === e.klF)); liste();
      };
      liste();
    }
    const inhalt = t => { const k = t.fach + "/" + t.id; return bilderVon(t).length + filmeVon(k).length + modelleVon(k).length + spieleVon(k).length + blaetterVon(k).length; };
    function liste() {
      const e = E(), box = $(".kw-th-liste", el); if (!box) return;
      const w = norm(q.trim()).split(/\s+/).filter(Boolean);
      const passt = t => (e.fachF === "alle" || t.fach === e.fachF)
        && (e.klF === "alle" || t.klassen.some(k => e.klF === "12" ? k <= 2 : k >= 3))
        && w.every(x => norm(t.titel + " " + t.kurz).includes(x));
      const l = index.filter(passt), mit = l.filter(inhalt).sort((a, b) => kurzTitel(a.titel).localeCompare(kurzTitel(b.titel), "de")), ohne = l.filter(t => !inhalt(t));
      const meta = t => { const k = t.fach + "/" + t.id, n = bilderVon(t).length, f = filmeVon(k).length, s = spieleVon(k).length, b = blaetterVon(k).length;
        return [n && `${n} ${n === 1 ? "Bild" : "Bilder"}`, f && `${f} ${f === 1 ? "Film" : "Filme"}`, s && `${s} ${s === 1 ? "Spiel" : "Spiele"}`, b && `${b} ${b === 1 ? "Blatt" : "Blätter"}`].filter(Boolean).join(" · "); };
      const vorschau = t => { const b = [...bilderVon(t).map(x => klein(x.src)), ...filmeVon(t.fach + "/" + t.id).map(id => `daten/filme/${id}.webp`)].slice(0, 3);
        return b.length ? b.map(x => `<img alt="" loading="lazy" src="${esc(x)}">`).join("") : `<span class="kw-th-ohnebild">${ic(spieleVon(t.fach + "/" + t.id).length ? "M5 5h14v14H5zM9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01" : IC.blatt)}</span>`; };
      box.innerHTML = (mit.length ? `<div class="kw-th-raster">${mit.map(t => `<button class="kw-th-karte" data-k="${esc(t.fach)}/${esc(t.id)}" style="--f:var(--${esc(t.fach)})">
          <span class="kw-th-vorschau">${vorschau(t)}</span><b>${esc(kurzTitel(t.titel))}</b><small><i></i>${meta(t)}</small></button>`).join("")}</div>`
          : `<div class="kw-th-nix">${q ? "Kein Thema mit Bildern oder Blättern gefunden." : "Hier gibt es noch nichts für die Tafel."}</div>`)
        + (ohne.length ? `<details class="kw-th-weitere"${q ? " open" : ""}><summary>Weitere Themen<small>${ohne.length}</small>${ic(IC.ab)}</summary>
          <p>Noch ohne Bilder aus Quellen – hier lassen sich eigene Arbeitsblätter zuordnen.</p>
          <div>${ohne.sort((a, b) => a.titel.localeCompare(b.titel, "de")).map(t => `<button data-k="${esc(t.fach)}/${esc(t.id)}" style="--f:var(--${esc(t.fach)})"><i></i>${esc(kurzTitel(t.titel))}</button>`).join("")}</div></details>` : "");
      box.onclick = ev => {
        const k = ev.target.closest("[data-k]")?.dataset.k; if (!k) return;
        const [fach, id] = k.split("/"); Object.assign(E(), { fach, id, reiter: "", i: -1, blatt: "", spiel: "", artikel: "", film: "", modell: "" }); speichern(); zeichne();
      };
    }

    /* ---------- Thema: Reiter Bilder / Filme / Spiele / Arbeitsblätter ---------- */
    function themaZeigen(t) {
      const e = E(), key = t.fach + "/" + t.id, bi = bilderVon(t), sp = spieleVon(key), bl = blaetterVon(key);
      const reiter = [["bilder", "Bilder", bi.length], ["filme", "Filme", filmeVon(key).length], ["modelle", "3D", modelleVon(key).length], ["klexikon", "Klexikon", artikelVon(key).length], ["spiele", "Spiele", sp.length], ["blaetter", "Arbeitsblätter", bl.length]].filter(([r, , n]) => n || r === "blaetter");
      if (!reiter.some(([r, , n]) => r === e.reiter && (n || r === "blaetter"))) e.reiter = (reiter.find(([, , n]) => n) || ["blaetter"])[0];
      el.innerHTML = `<div class="kw-th kw-th-thema" style="--f:var(--${esc(t.fach)})">
        <div class="kw-th-kopf">
          <button class="kw-th-zur" data-t="ueber" data-tip="Alle Themen (Esc)">${ic(IC.zurueck)}</button>
          <div class="kw-th-titel"><small>${FACH[t.fach]}</small><h2>${esc(kurzTitel(t.titel))}</h2></div>
          ${reiter.length > 1 ? `<div class="kw-seg klein kw-th-reiter">${reiter.map(([r, n, z]) => `<button data-r="${r}" class="${e.reiter === r ? "an" : ""}">${n}<small>${z || ""}</small></button>`).join("")}</div>` : ""}
        </div>
        <div class="kw-th-inhalt"></div></div>`;
      $(".kw-th-kopf", el).onclick = ev => {
        if (ev.target.closest('[data-t="ueber"]')) { e.id = ""; speichern(); return zeichne(); }
        const r = ev.target.closest("[data-r]")?.dataset.r; if (!r || r === e.reiter) return;
        e.reiter = r; speichern(); $$("[data-r]", el).forEach(b => b.classList.toggle("an", b.dataset.r === r)); reiterInhalt(t);
      };
      reiterInhalt(t);
    }
    function reiterInhalt(t) {
      const e = E(), key = t.fach + "/" + t.id, box = $(".kw-th-inhalt", el);
      if (e.reiter === "bilder") {
        box.innerHTML = `<div class="kw-th-bilder">${bilderVon(t).map((b, i) => `<button data-i="${i}"><span><img alt="" loading="lazy" src="${esc(klein(b.src))}"></span>${b.titel ? `<small>${esc(b.titel)}</small>` : ""}</button>`).join("")}</div>`;
        box.onclick = ev => { const b = ev.target.closest("[data-i]"); if (!b) return; e.i = +b.dataset.i; z = { s: 1, x: 0, y: 0 }; speichern(); zeichne(); };
      } else if (e.reiter === "klexikon") {
        box.innerHTML = `<div class="kw-kx-raster"></div>`;
        Klexikon.bildFehler($(".kw-kx-raster", box), i => i.remove());
        Klexikon.kacheln(artikelVon(key)).then(l => { const r = $(".kw-kx-raster", box); if (r) r.innerHTML = l.map(k => `<button class="kw-kx-k" data-a="${esc(k.titel)}"><span>${ic(W.klexikon.ic)}${k.bild ? `<img src="${esc(k.bild)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}</span><b>${esc(k.titel)}</b></button>`).join(""); });
        box.onclick = ev => { const b = ev.target.closest("[data-a]"); if (!b) return; e.artikel = b.dataset.a; speichern(); zeichne(); };
      } else if (e.reiter === "filme") {
        box.innerHTML = `<div class="kw-leer"><b>Filme werden geladen …</b></div>`;
        Filme.daten().then(() => { if (box.isConnected && e.reiter === "filme") box.innerHTML = `<div class="kw-th-bilder kw-th-filme">${Filme.vonThema(key).map(f => `<button data-f="${esc(f.id)}"><span><img alt="" loading="lazy" src="${Filme.poster(f)}"><i>${Filme.IC.play}${Filme.dauer(f.s)}</i></span><small>${esc(f.t)}</small></button>`).join("")}</div>`; })
          .catch(() => { if (box.isConnected) box.innerHTML = `<div class="kw-leer"><b>Die Filme konnten nicht geladen werden.</b></div>`; });
        box.onclick = ev => { const b = ev.target.closest("[data-f]"); if (!b) return; e.film = b.dataset.f; speichern(); zeichne(); };
      } else if (e.reiter === "modelle") {
        box.innerHTML = `<div class="kw-th-bilder kw-th-filme">${modelleVon(key).map(m => `<button data-m="${esc(m.id)}"><span><img alt="" loading="lazy" src="${Modelle.bild(m)}"></span><small>${esc(m.t)}</small></button>`).join("")}</div>`;
        box.onclick = ev => { const b = ev.target.closest("[data-m]"); if (!b) return; e.modell = b.dataset.m; speichern(); zeichne(); };
      } else if (e.reiter === "spiele") {
        box.innerHTML = `<div class="kw-th-spiele">${spieleVon(key).map(s => `<button data-s="${esc(s.id)}"><b>${esc(s.titel)}</b><small>${esc(s.kurz || s.unter || "")}</small></button>`).join("")}</div>`;
        box.onclick = ev => { const b = ev.target.closest("[data-s]"); if (!b) return; e.spiel = b.dataset.s; speichern(); zeichne(); };
      } else {
        const bl = blaetterVon(key);
        box.innerHTML = `<div class="kw-th-blaetter">${bl.map(d => `<div class="kw-th-blatt" data-d="${esc(d.id)}" role="button" tabindex="0">
            <span class="kw-th-blatt-bild">${ic(IC.blatt)}</span><b>${esc(d.name || d.s?.titel || "Arbeitsblatt")}</b>
            <small>${d.bs.length} ${d.bs.length === 1 ? "Baustein" : "Bausteine"}</small>
            <button class="kw-th-weg" data-weg="${esc(d.id)}" data-tip="Zuordnung lösen">${ic(IC.x)}</button></div>`).join("")}
          <button class="kw-th-blatt kw-th-neu" id="kwThZu${nr}" data-zu>${ic(IC.plus)}<b>Blatt zuordnen</b></button></div>`;
        box.onclick = ev => {
          const weg = ev.target.closest("[data-weg]")?.dataset.weg;
          if (weg) { zuordnen(weg, key, false); return reiterInhalt(t); }
          if (ev.target.closest("[data-zu]")) return zuordnenPop(ev.target.closest("[data-zu]"), t);
          const d = ev.target.closest("[data-d]")?.dataset.d; if (!d) return;
          e.blatt = d; speichern(); zeichne();
        };
      }
    }
    function zuordnen(id, key, an) {
      const d = ABSpeicher.holen(id); if (!d) return;
      const l = new Set(d.s.themen || []); an ? l.add(key) : l.delete(key);
      d.s.themen = [...l]; if (!d.s.themen.length) delete d.s.themen; ABSpeicher.speichere(d);
    }
    function zuordnenPop(knopf, t) {
      const key = t.fach + "/" + t.id;
      const docs = [...ABSpeicher.liste()].filter(d => (d.bs || []).length).sort((a, b) => (b.geaendert || 0) - (a.geaendert || 0));
      const zeile = d => `<button data-d="${esc(d.id)}" data-s="${esc(norm(d.name + " " + (d.s?.ordner || "")))}" class="${(d.s?.themen || []).includes(key) ? "an" : ""}"><i>${ic(IC.haken)}</i><span>${esc(d.name || "Arbeitsblatt")}${d.s?.ordner ? `<small>${esc(d.s.ordner)}</small>` : ""}</span></button>`;
      KL.pop(knopf, `<div class="kw-th-zu">${docs.length > 8 ? `<input placeholder="Blatt suchen …" autocomplete="off">` : ""}
        <div class="kw-th-zu-l">${docs.map(zeile).join("") || `<p>Noch keine Arbeitsblätter gespeichert.</p>`}</div></div>`, p => {
        p.classList.add("kw-th-zu-pop");
        const inp = $("input", p); if (inp) { inp.onkeydown = ev => ev.stopPropagation(); inp.oninput = () => { const w = norm(inp.value.trim()); $$("[data-s]", p).forEach(b => b.hidden = w && !b.dataset.s.includes(w)); }; }
        $(".kw-th-zu-l", p).onclick = ev => {
          const b = ev.target.closest("[data-d]"); if (!b) return;
          const an = !b.classList.contains("an"); b.classList.toggle("an", an); zuordnen(b.dataset.d, key, an);
          const box = $(".kw-th-inhalt", el); if (box) { const alt = $(".kw-th-zu-pop"); reiterInhalt(t); if (alt) document.body.append(alt); }
          const n = blaetterVon(key).length, r = $('[data-r="blaetter"] small', el); if (r) r.textContent = n || "";
        };
      });
    }

    /* ---------- Bild groß an der Tafel ---------- */
    function bildZeigen(t) {
      const e = E(), l = bilderVon(t), b = l[e.i];
      el.innerHTML = `<div class="kw-werk kw-bild kw-th-bild">
        <div class="kw-buehne"><div class="kw-bi-rahmen kw-stift-ziel" data-stift-k="themabild:${esc(b.src).slice(0, 200)}"><img alt="" draggable="false"></div>${b.titel ? `<p class="kw-th-name">${esc(b.titel)}</p>` : ""}</div>
        <div class="kw-dock">
          <button class="kw-rund" data-t="zurueck" data-tip="Voriges Bild (←)" ${e.i > 0 ? "" : "disabled"}>${ic(IC.zurueck)}</button>
          <span class="kw-bl-stand">${e.i + 1} / ${l.length}</span>
          <button class="kw-rund" data-t="vor" data-tip="Nächstes Bild (→)" ${e.i < l.length - 1 ? "" : "disabled"}>${ic(IC.vor)}</button>
          <button class="kw-rund leise" data-t="raster" data-tip="Alle Bilder (Esc)">${ic(IC.raster)}</button>
        </div></div>`;
      const img = $(".kw-bi-rahmen img", el);
      img.onload = () => { nat = [img.naturalWidth || 800, img.naturalHeight || 600]; passen(); };
      img.src = b.src;
      $(".kw-dock", el).onclick = ev => {
        const k = ev.target.closest("[data-t]")?.dataset.t;
        if (k === "vor" || k === "zurueck") blaettern(k === "vor" ? 1 : -1); else if (k === "raster") zurRaster();
      };
      zoomBinden();
    }
    function blaettern(d) { const e = E(), t = thema(), n = bilderVon(t).length, i = e.i + d; if (i < 0 || i >= n) return; e.i = i; z = { s: 1, x: 0, y: 0 }; speichern(); bildZeigen(t); }
    function zurRaster() { E().i = -1; E().blatt = E().spiel = E().artikel = E().film = E().modell = ""; speichern(); zeichne(); }
    /* Rahmen so groß wie das Bild im Feld (damit die Stift-Ebene zum Bild passt) */
    function passen() {
      const bu = $(".kw-th-bild .kw-buehne", el), r = $(".kw-bi-rahmen", el); if (!bu || !r || !nat) return;
      const cap = ($(".kw-th-name", el)?.offsetHeight || 0) * 1.3;
      const s = Math.min(bu.clientWidth * .96 / nat[0], (bu.clientHeight - cap - 8) * .97 / nat[1], 4);
      r.style.width = nat[0] * s + "px"; r.style.height = nat[1] * s + "px"; zoom(z.s > 1 ? z : { s: 1, x: 0, y: 0 }, false);
    }
    function zoom(n, weich = true) {
      const r = $(".kw-bi-rahmen", el); if (!r) return;
      const w = r.offsetWidth, h = r.offsetHeight;
      n.x = Math.min(0, Math.max(w - w * n.s, n.x)); n.y = Math.min(0, Math.max(h - h * n.s, n.y));
      if (n.s <= 1) n = { s: 1, x: 0, y: 0 };
      z = n; r.classList.toggle("weich", weich); $(".kw-th-bild", el)?.classList.toggle("gezoomt", z.s > 1);
      r.style.transform = z.s > 1 ? `translate(${z.x}px,${z.y}px) scale(${z.s})` : "";
    }
    /* Tippen: heran (2,5×) an der Stelle bzw. wieder heraus; herangezoomt ziehen = verschieben */
    function zoomBinden() {
      const r = $(".kw-bi-rahmen", el); let p = null;
      r.onpointerdown = ev => { if (window.KL.stift?.zeichnet) return; p = { x: ev.clientX, y: ev.clientY, zx: z.x, zy: z.y, weg: 0 }; r.setPointerCapture(ev.pointerId); };
      r.onpointermove = ev => { if (!p) return; const dx = ev.clientX - p.x, dy = ev.clientY - p.y; p.weg = Math.max(p.weg, Math.hypot(dx, dy)); if (z.s > 1 && p.weg > 6) zoom({ s: z.s, x: p.zx + dx, y: p.zy + dy }, false); };
      r.onpointerup = ev => {
        if (!p) return; const war = p; p = null; if (war.weg > 6) return;
        if (z.s > 1) return zoom({ s: 1, x: 0, y: 0 });
        const b = r.getBoundingClientRect(), s = 2.5, px = ev.clientX - b.left, py = ev.clientY - b.top; // ungezoomt: Rahmen = Bild
        zoom({ s, x: px - px * s, y: py - py * s });
      };
      r.onpointercancel = () => { p = null; };
    }

    /* ---------- Arbeitsblatt, Film und Spiel eingebettet ---------- */
    /* Blatt und Film: kleiner Zurück-Knopf oben links; beim Spiel führt der Titel oben links zurück (wie bei „Aktivierung“) */
    function einbett(t, art) {
      el.innerHTML = `<div class="kw-th-einbett" data-art="${art}">${art !== "spiel" ? `<button class="kw-th-zur kw-th-zur-schwebe" data-tip="Zurück zu „${esc(kurzTitel(t.titel))}“ (Esc)">${ic(IC.zurueck)}</button>` : ""}<div class="kw-th-ein"></div></div>`;
      if ($(".kw-th-zur", el)) $(".kw-th-zur", el).onclick = zurRaster;
      return $(".kw-th-ein", el);
    }
    function blattZeigen(t) {
      const e = E(), box = einbett(t, "blatt"), schl = "blatt" + (EINBETT + nr + 1);
      const b = einst(schl, { doc: "", b: "", seite: 0, zoom: "" });
      if (b.doc !== e.blatt) Object.assign(b, { doc: e.blatt, b: "", seite: 0, zoom: "" });
      // „Anderes Blatt“ führt zurück zu den Blättern des Themas
      box.addEventListener("click", ev => { if (ev.target.closest('[data-t="wahl"]')) { ev.stopPropagation(); zurRaster(); } }, true);
      W.blatt.zeige(box, { nr: EINBETT + nr });
    }
    function artikelZeigen(t) {
      const e = E(), box = einbett(t, "klexikon"), k = einst("klexikon" + (EINBETT + nr + 1), { titel: "", seite: 0, zuletzt: [] });
      if (k.titel !== e.artikel && k.von !== e.artikel) Object.assign(k, { titel: e.artikel, seite: 0 });
      k.von = e.artikel;   // Weiterleitungen: der Artikel kann etwas anders heißen als der Verweis
      W.klexikon.zeige(box, { nr: EINBETT + nr, zurueck: zurRaster });
    }
    function filmZeigen(t) {
      const e = E(), box = einbett(t, "film");
      const f = einst("film" + (EINBETT + nr + 1), { film: "", sek: 0, quelle: "", zuletzt: [] });
      if (f.film !== e.film) Object.assign(f, { film: e.film, sek: 0, quelle: "" });
      box.addEventListener("click", ev => { if (ev.target.closest('[data-t="wahl"]')) { ev.stopPropagation(); zurRaster(); } }, true);
      W.film.zeige(box, { nr: EINBETT + nr });
    }
    function modellZeigen(t) {
      const e = E(), key = t.fach + "/" + t.id, box = einbett(t, "modell"), m = einst("modell" + (EINBETT + nr + 1), { modell: "", stand: null, quelle: "" });
      if (m.modell !== e.modell || m.thema !== key) Object.assign(m, { modell: e.modell, thema: key, stand: Modelle.modell(e.modell).themen[key], quelle: "" });
      W.modell.zeige(box, { nr: EINBETT + nr, eingebettet: true });
    }
    async function spielZeigen(t) {
      const e = E(), s = spieleVon(t.fach + "/" + t.id).find(x => x.id === e.spiel), box = einbett(t, "spiel");
      box.innerHTML = `<div class="kw-leer"><b>Wird geladen …</b></div>`;
      try { await lebenVorbereiten(); } catch { box.innerHTML = `<div class="kw-leer"><b>Das Spiel konnte nicht geladen werden.</b></div>`; return; }
      if (!box.isConnected) return;
      box.innerHTML = `<div class="kla-rahmen"></div>`;
      KLTafel.oeffne(s, { in: $(".kla-rahmen", box), wechseln: zurRaster });
    }

    I.taste = ev => {
      const e = E(); if (!index || !e.id) return false;
      if ($(".kw-th-bild", el)) {
        if (ev.key === "ArrowRight" || ev.key === "PageDown") { blaettern(1); return true; }
        if (ev.key === "ArrowLeft" || ev.key === "PageUp") { blaettern(-1); return true; }
        if (ev.key === "Escape") { if (z.s > 1) zoom({ s: 1, x: 0, y: 0 }); else zurRaster(); return true; }
        return false;
      }
      if (ev.key !== "Escape") return false;
      if ($(".kw-th-thema", el)) { e.id = ""; speichern(); zeichne(); return true; }
      if ($(".kw-th-einbett", el)) { zurRaster(); return true; }
      return false;
    };
    I.start = () => {
      el.innerHTML = `<div class="kw-leer"><b>Themen werden geladen …</b></div>`;
      vorbereiten().then(() => {
        if (!alle.has(el)) return; zeichne(); ro?.disconnect(); let alt = "";
        ro = new ResizeObserver(() => { const r = el.getBoundingClientRect(), k = Math.round(r.width / 8) + "x" + Math.round(r.height / 8); if (k === alt) return; alt = k; clearTimeout(roT); roT = setTimeout(passen, 100); });
        ro.observe(el);
      }).catch(() => { laden = null; if (alle.has(el)) el.innerHTML = `<div class="kw-leer"><b>Die Themen konnten nicht geladen werden.</b></div>`; });
    };
    I.weg = () => { ro?.disconnect(); clearTimeout(roT); };
    return I;
  }

  function fokusInstanz() {
    if (KL.aktiv === "thema") return [...alle.values()][0];
    if (KL.aktiv !== "raster") return null;
    return [...alle.values()].find(i => i.el.closest(".kw-feld")?.classList.contains("fokus"));
  }
  addEventListener("keydown", ev => {
    if (!alle.size || !/^#\/klasse/.test(location.hash) || ev.target.matches?.("input, textarea, select, [contenteditable]") || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if ($(".kw-ov") || $(".kw-pop") || (ev.key === "Escape" && KL.stift?.an)) return;
    const i = fokusInstanz(); if (i?.taste(ev)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);

  KL.werkzeug("thema", {
    name: "Thema", ic: "M4 5h16v11H4zM9 20l3-4 3 4M8 9h8M8 12h5", mehrfach: true,
    tasten: [["→ / ←", "Nächstes / voriges Bild"], ["Esc", "Zurück (Bild → Thema → alle Themen)"], ["Klick aufs Bild", "Heranzoomen"]],
    zeige(seite, ctx) {
      for (const [f, i] of alle) if (!f.isConnected || f === seite) { i.weg(); alle.delete(f); }
      const i = Instanz(seite, ctx?.nr || 0); alle.set(seite, i); i.start();
    },
    weg() { alle.forEach(i => i.weg()); alle.clear(); },
  });
})();
