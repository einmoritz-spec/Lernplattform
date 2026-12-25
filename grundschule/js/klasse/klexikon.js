/* Klassenwerkzeug Klexikon: ein Artikel aus dem Kinderlexikon klexikon.zum.de an der Tafel, in kurzen Seiten mit großer Schrift und je einem Bild.
   Daten, Aufteilung in Seiten und Themenzuordnung: js/klexikon.js. Der Artikel wird bei jedem Öffnen frisch geholt, gespeichert sind nur Name und Seite
   (einst „klexikon“, weitere Felder „klexikon2“ …). Die Schrift wächst, bis der Text das Feld füllt.
   Tasten: → / ← blättern, Esc verkleinert das Bild. */
(() => {
  const { $, $$, ic, esc, einst, speichern } = KL;
  const K = () => window.Klexikon;
  const BUCH = "M12 6.5C10 5 7.3 4.5 3.5 4.5v13.5c3.8 0 6.5.5 8.5 2 2-1.5 4.7-2 8.5-2V4.5c-3.8 0-6.5.5-8.5 2zM12 6.5V20";
  const alle = new Map();
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  let index = null;

  function Instanz(el, nr, zurThema) {
    const E = () => einst(nr ? "klexikon" + (nr + 1) : "klexikon", { titel: "", seite: 0, zuletzt: [] });
    let a = null, s = [], lauf = 0, ro = null, roT = 0, thema = "", gross = false;
    const I = { el };

    /* ---------- Auswahl ---------- */
    const kachel = k => `<button class="kw-kx-k" data-a="${esc(k.titel)}"><span>${ic(BUCH)}${k.bild ? `<img src="${esc(k.bild)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}</span><b>${esc(k.titel)}</b></button>`;
    async function wahl() {
      const nrL = ++lauf; a = null; gross = false;
      index ||= await fetch("daten/index.json").then(r => r.json()).catch(() => []);
      if (nrL !== lauf || !el.isConnected) return;
      el.innerHTML = `<div class="kw-kx-wahl"><div class="kw-kx-kopf"><h2>Klexikon</h2><label class="kw-th-such">${ic("M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5")}<input placeholder="Artikel oder Thema suchen …" autocomplete="off" spellcheck="false" maxlength="60" aria-label="Artikel oder Thema suchen"></label></div><div class="kw-kx-liste"></div></div>`;
      const inp = $("input", el); let t = 0;
      inp.oninput = () => { clearTimeout(t); t = setTimeout(() => zeigeListe(inp.value.trim()), 300); };
      inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Enter") { clearTimeout(t); zeigeListe(inp.value.trim()); } else if (ev.key === "Escape" && inp.value) { inp.value = ""; zeigeListe(""); } };
      $(".kw-kx-liste", el).onclick = ev => {
        const k = ev.target.closest("[data-a]"), th = ev.target.closest("[data-th]");
        if (k) oeffne(k.dataset.a); else if (th) { thema = th.dataset.th; inp.value = ""; zeigeListe(""); }
      };
      K().bildFehler($(".kw-kx-liste", el), i => i.remove());
      zeigeListe("");
    }
    async function zeigeListe(q) {
      const nrL = ++lauf, box = $(".kw-kx-liste", el), kurz = t => t.titel.split(" – ")[0];
      const themen = index.filter(t => K().THEMEN[t.fach + "/" + t.id]).sort((x, y) => kurz(x).localeCompare(kurz(y), "de"));
      const knoepfe = l => `<div class="kw-kx-themen">${l.map(t => `<button data-th="${esc(t.fach)}/${esc(t.id)}" style="--f:var(--${esc(t.fach)})"><i></i>${esc(kurz(t))}</button>`).join("")}</div>`;
      if (q.length >= 2) {
        const tr = themen.filter(t => norm(t.titel).includes(norm(q))), oben = tr.length ? `<h3>Themen</h3>${knoepfe(tr)}` : "";
        box.innerHTML = oben + `<p class="kw-bl-nix">Wird gesucht …</p>`;
        let l; try { l = await K().suche(q); } catch { if (nrL === lauf) box.innerHTML = oben + `<p class="kw-bl-nix">Das Klexikon lässt sich gerade nicht laden.</p>`; return; }
        if (nrL === lauf) box.innerHTML = oben + (l.length ? `<h3>Artikel</h3><div class="kw-kx-raster">${l.map(kachel).join("")}</div>` : `<p class="kw-bl-nix">Dazu gibt es keinen Artikel.</p>`);
        return;
      }
      const t = themen.find(x => x.fach + "/" + x.id === thema);
      if (t) {
        const l = await K().kacheln(K().artikelZu(thema)); if (nrL !== lauf) return;
        box.innerHTML = `<h3><button class="kw-th-zur" data-th="" aria-label="Alle Themen">${ic("M15 5l-7 7 7 7")}</button>${esc(kurz(t))}</h3><div class="kw-kx-raster">${l.map(kachel).join("")}</div>`; box.scrollTop = 0;
        return;
      }
      const z = await K().kacheln((E().zuletzt || []).map(x => x.titel)); if (nrL !== lauf) return;
      box.innerHTML = (z.length ? `<h3>Zuletzt an der Tafel</h3><div class="kw-kx-raster">${z.map(kachel).join("")}</div>` : "") + `<h3>Themen</h3>${knoepfe(themen)}`;
    }
    function oeffne(titel) { Object.assign(E(), { titel, seite: 0 }); speichern(); zeichne(); }

    /* ---------- Artikel ---------- */
    async function zeichne() {
      const e = E(); if (!e.titel) return wahl();
      const nrL = ++lauf; gross = false;
      if (a?.titel !== e.titel) el.innerHTML = `<div class="kw-leer"><b>Der Artikel wird geladen …</b></div>`;
      try { a = await K().artikel(e.titel); }
      catch {
        if (nrL !== lauf || !el.isConnected) return; a = null;
        el.innerHTML = `<div class="kw-leer">${ic(BUCH)}<b>„${esc(e.titel)}“ lässt sich gerade nicht laden.</b><div class="kw-kx-knoepfe"><button class="kw-knopf haupt" data-n>Noch einmal</button><button class="kw-knopf leise" data-w>Anderer Artikel</button></div></div>`;
        $("[data-n]", el).onclick = zeichne; $("[data-w]", el).onclick = andere; return;
      }
      if (nrL !== lauf || !el.isConnected) return;
      s = K().seiten(a); e.titel = a.titel; e.seite = Math.max(0, Math.min(s.length - 1, e.seite | 0));
      e.zuletzt = [{ titel: a.titel }, ...(e.zuletzt || []).filter(x => x.titel !== a.titel)].slice(0, 12); speichern();
      el.innerHTML = `<div class="kw-werk kw-kx"><div class="kw-buehne"></div>
        <div class="kw-dock">
          <button class="kw-rund" data-t="zurueck" data-tip="Zurück (←)" aria-label="Vorige Seite">${ic("M15 5l-7 7 7 7")}</button>
          <span class="kw-bl-stand"></span>
          <button class="kw-rund" data-t="vor" data-tip="Weiter (→)" aria-label="Nächste Seite">${ic("M9 5l7 7-7 7")}</button>
          <button class="kw-rund leise" data-t="wahl" data-tip="${zurThema ? "Andere Artikel zum Thema" : "Anderer Artikel"}" aria-label="Anderer Artikel">${ic(BUCH)}</button>
        </div></div>`;
      $(".kw-dock", el).onclick = ev => { const t = ev.target.closest("[data-t]")?.dataset.t; if (t === "wahl") andere(); else if (t) blaettern(t === "vor" ? 1 : -1); };
      seite();
    }
    const andere = () => zurThema ? zurThema() : wahl();
    function seite() {
      const e = E(), x = s[e.seite], bu = $(".kw-buehne", el), titel = a.titel; gross = false;
      const text = x.text.length ? `<div class="kw-kx-text">${x.text.map(t => t.punkt ? `<p class="punkt">${esc(t.t)}</p>` : `<p>${esc(t.t)}</p>`).join("")}</div>` : "";
      bu.innerHTML = `<div class="kw-kx-seite kw-stift-ziel${x.bild ? text ? " mit-bild" : " nur-bild" : ""}" data-stift-k="klexikon:${esc(titel)}:${e.seite}">
        <h2>${esc(x.h)}</h2>${text}
        ${x.bild ? `<figure><button aria-label="Bild groß zeigen"${x.bild.b && x.bild.h ? ` style="aspect-ratio:${x.bild.b}/${x.bild.h}"` : ""}><img src="${esc(x.bild.gross)}" alt="${esc(x.bild.titel)}" draggable="false" referrerpolicy="no-referrer"></button><figcaption><span>${esc(x.bild.titel)}</span><small></small></figcaption></figure>` : ""}
        <small class="kw-kx-quelle">klexikon.zum.de, „${esc(titel)}“, ${K().LIZENZ}</small></div>`;
      $(".kw-bl-stand", el).textContent = `${e.seite + 1} / ${s.length}`;
      $('[data-t="zurueck"]', el).disabled = e.seite < 1; $('[data-t="vor"]', el).disabled = e.seite >= s.length - 1;
      const img = $("img", bu);
      if (img) {
        img.onerror = () => { if (img.src !== x.bild.klein) { img.src = x.bild.klein; return; } const k = $(".kw-kx-seite", bu); if (!k) return; k.classList.remove("mit-bild"); $("figure", k)?.remove(); passen(); };
        img.onload = passen;
        $("figure button", bu).onclick = () => { if (x.text.length) { gross = !gross; $(".kw-kx-seite", bu).classList.toggle("gross", gross); passen(); } };
        K().nachweise(titel).then(m => { const q = m.get(x.bild.name), k = $("figcaption small", bu); if (q && k && img.isConnected) { k.textContent = Fremdbild.nachweis({ ...q, u: "" }); passen(); } }).catch(() => { });
      }
      passen(); document.fonts?.ready.then(passen);
      const n = s[e.seite + 1]?.bild; if (n) new Image().src = n.gross;   // nächstes Bild vorab
    }
    /* größte Schrift, bei der der Text ins Feld passt */
    function passen() {
      const t = $(".kw-kx-text", el); if (!t || gross) return;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
      let u = 11, o = Math.max(20, Math.min(r.width * .042, r.height * .068, 76));
      const passt = g => { t.style.fontSize = g + "px"; return t.scrollHeight <= t.clientHeight + 1 && t.scrollWidth <= t.clientWidth + 1; };
      if (!passt(o)) { for (let i = 0; i < 9; i++) { const m = (u + o) / 2; passt(m) ? u = m : o = m; } passt(Math.floor(u)); }
    }
    function blaettern(d) { const e = E(), n = e.seite + d; if (!a || n < 0 || n >= s.length) return; e.seite = n; speichern(); seite(); }

    I.taste = ev => {
      if (!a || !$(".kw-kx-seite", el)) return false;
      if (ev.key === "Escape" && gross) { gross = false; $(".kw-kx-seite", el).classList.remove("gross"); passen(); return true; }
      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") { blaettern(ev.key === "ArrowRight" ? 1 : -1); return true; }
      return false;
    };
    I.start = () => { zeichne(); ro = new ResizeObserver(() => { clearTimeout(roT); roT = setTimeout(passen, 80); }); ro.observe(el); };
    I.weg = () => { lauf++; ro?.disconnect(); clearTimeout(roT); };
    return I;
  }

  function fokusInstanz() {
    const l = [...alle.values()].filter(i => i.el.isConnected);
    if (KL.aktiv === "raster") return l.find(i => i.el.closest(".kw-feld")?.classList.contains("fokus"));
    return l[0];
  }
  addEventListener("keydown", ev => {
    if (!alle.size || !/^#\/klasse/.test(location.hash) || ev.target.matches?.("input, textarea, select, [contenteditable]") || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if ($(".kw-ov") || $(".kw-pop") || (ev.key === "Escape" && KL.stift?.an)) return;
    const i = fokusInstanz(); if (i?.taste(ev)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);

  KL.werkzeug("klexikon", {
    name: "Klexikon", ic: BUCH, mehrfach: true,
    tasten: [["→ / ←", "Weiter / zurück"], ["Bild antippen", "Groß zeigen"], ["Esc", "Bild verkleinern"]],
    zeige(seite, ctx) {
      for (const [f, i] of alle) if (!f.isConnected || f === seite) { i.weg(); alle.delete(f); }
      const i = Instanz(seite, ctx?.nr || 0, ctx?.zurueck); alle.set(seite, i); i.start();
    },
    weg() { alle.forEach(i => i.weg()); alle.clear(); },
  });
})();
