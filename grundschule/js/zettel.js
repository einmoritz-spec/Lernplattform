/* Zettel (Post-its): kleben am Ding, nicht am Bildschirm – Plan: plan/ZETTEL_PLAN.md
   Anker: Seite/Bereich (Route) + Grundelement (id, Baustein-Typ, Listeneintrag, Blattseite) + Pfad + Textabdruck,
   Lage als Bruchteil der Fläche des Zielelements. Zettel an einem Baustein gelten für das Format (jedes Blatt). */
(() => {
  const LS = "gsp.zettel", LS_AUS = "gsp.zettelAus";
  const FARBEN = ["#fff3b0", "#ffe1bd", "#fbd9d3", "#f1ecc4"];
  const FARB_NAME = ["Gelb", "Apricot", "Rosé", "Sand"];
  const MIN_W = 64, MIN_H = 34, ENG = 110, EDIT_W = 170, EDIT_H = 96; // unter ENG: Leiste zeigt nur die gewählte Farbe
  const IC_ZETTEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v10l-6 6H5z"/><path d="M19 14h-6v6"/></svg>';
  const BLOCK = "p,li,h1,h2,h3,h4,h5,h6,figure,img,table,tr,dt,dd,blockquote,pre,label,button,a,input,select,.versuch,.karte,.vk,.lp-ref,.ab-f,.ab-bib-el,.eintrag,.ab-abschn,.ab-seg";
  const DECKEL = ".overlay:not([hidden]), #abDatei:not([hidden]), #abPlaner, .pv-pop";   // Vollbild-Planer (js/blatt/plan-vollbild.js) deckt den Editor ab
  const OBEN = ".overlay, #gsMenue, .ab-pop, #abDatei, #abPlaner, .pv-pop";

  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  let Z = lsGet(LS, []); if (!Array.isArray(Z)) Z = [];
  let speicherT = 0;
  const speichern = (sofort) => { clearTimeout(speicherT); const f = () => { lsSet(LS, Z); zaehler(); }; sofort ? f() : (speicherT = setTimeout(f, 250)); };

  /* ---------- Wo bin ich? ---------- */
  const imEditor = () => document.body.classList.contains("ab-modus");
  const blatt = () => { try { return typeof ABSpeicher !== "undefined" ? ABSpeicher.aktuell() : null; } catch { return null; } };
  const rk = () => imEditor() ? "ab:" + (blatt()?.id || "") : (location.hash.split("?")[0].replace(/\/$/, "") || "#");
  const passt = r => r === "*" || (r === "ab" ? imEditor() : r === rk());
  const typName = t => { try { return (typeof AB !== "undefined" && AB.B?.[t]?.name) || t; } catch { return t; } };
  const gewaehltTyp = () => $("#abSeiten .ab-bs.gewaehlt[data-typ]")?.dataset.typ || "";

  /* ---------- Anker ---------- */
  const abdruck = el => (el.tagName === "IMG" ? (el.getAttribute("src") || "").split("/").pop() : el.textContent || "")
    .replace(/\s+/g, " ").replace(/\d+/g, "#").trim().slice(0, 48);
  const pfad = (base, el) => { const p = []; while (el && el !== base) { p.unshift([...el.parentElement.children].indexOf(el)); el = el.parentElement; } return p; };
  const folge = (base, p) => p.reduce((e, i) => e && e.children[i], base);
  const ebenen = () => $$(".zt-ebene");
  const inEbene = el => !!el?.closest?.(".zt-ebene, .zt-toast, .zt-geist");
  const elementBei = (x, y) => document.elementsFromPoint(x, y).find(e => !inEbene(e) && e !== document.documentElement) || null;
  const idVorfahr = el => { while (el && el !== document.body) { if (el.id && !inEbene(el)) return el; el = el.parentElement; } return $("#haupt") || document.body; };
  const sichtbar = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const qs = v => '"' + String(v).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';

  /* ---------- der genaue Kasten ---------- */
  let mut = 0; // zählt DOM-Änderungen, damit gemerkte Kästen neu gesucht werden
  const LAYOUT = "html, body, main, #haupt, .seite, .inhalt, .mit-leiste, .abschnitt, .text, .raster, #abMitte, #abSeiten, .ab-seiten, #abEig, .ab-eig-inhalt, #abBib, .ab-editor, #abRahmen";
  /* vom getroffenen Element hoch bis zum ersten echten Kasten (Text-Spans und Symbole zählen nicht) */
  function boxVon(el) {
    if (el instanceof SVGElement && !el.closest("#abSeiten")) el = el.closest("svg")?.parentElement || el;
    while (el && el.parentElement && el !== document.body && getComputedStyle(el).display === "inline") el = el.parentElement;
    return el;
  }
  /* alle Kästen eines Bausteins: Textzonen + Rechtecke/Formen seiner Grafik */
  function kaesten(bs) {
    const g = bs.closest(".ab-seite")?.querySelector(`svg g[data-b=${qs(bs.dataset.id)}]`);
    const els = $$(".ab-zone", bs);
    if (g) els.push(...g.querySelectorAll("rect, path, polygon, polyline, circle, ellipse, image"));
    return els;
  }
  const flaeche = r => r.width * r.height;
  function kastenBei(bs, x, y) {
    let best = null, ba = Infinity;
    for (const e of kaesten(bs)) {
      const r = e.getBoundingClientRect();
      if (r.width < 12 || r.height < 10 || flaeche(r) < 260 || x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
      if (flaeche(r) < ba) { ba = flaeche(r); best = e; }
    }
    const rb = bs.getBoundingClientRect();
    if (best && flaeche(best.getBoundingClientRect()) > flaeche(rb) * .85) best = null; // der ganze Baustein
    return best;
  }
  const relBox = (r, rb) => ({ x: (r.left - rb.left) / (rb.width || 1), y: (r.top - rb.top) / (rb.height || 1), w: r.width / (rb.width || 1), h: r.height / (rb.height || 1) });
  const kastenCache = new WeakMap();
  function kastenWieder(part, sub) {
    let c = kastenCache.get(part); if (!c || c.mut !== mut) kastenCache.set(part, c = { mut, m: new Map() });
    if (c.m.has(sub)) return c.m.get(sub);
    const rb = part.getBoundingClientRect(); let best = null, bd = .05;
    for (const e of kaesten(part)) {
      const q = relBox(e.getBoundingClientRect(), rb), d = Math.abs(q.x - sub.x) + Math.abs(q.y - sub.y) + Math.abs(q.w - sub.w) + Math.abs(q.h - sub.h);
      if (d < bd) { bd = d; best = e; }
    }
    c.m.set(sub, best);
    return best;
  }

  /* der Block (Absatz, Bild, Feld …), neben dem man geklickt hat */
  function blockNahe(cont, x, y) {
    let best = null, bd = Infinity;
    for (const e of cont.querySelectorAll(BLOCK)) {
      if (inEbene(e)) continue;
      const r = e.getBoundingClientRect(); if (!r.width || !r.height || y < r.top || y > r.bottom) continue;
      const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0, d = dx * 4 + r.width * r.height / 1e5;
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }

  function ankerBei(x, y) {
    const hit = elementBei(x, y); if (!hit) return null;
    let a, ziel, base;
    const bs = hit.closest("#abSeiten .ab-bs[data-typ]");
    const bib = !bs && hit.closest(".ab-bib-el[data-typ]");
    const seite = !bs && !bib && hit.closest("#abSeiten .ab-seite[data-seite]");
    if (bs) {
      const typ = bs.dataset.typ, bid = bs.dataset.id;
      const gleiche = $$(`#abSeiten .ab-bs[data-typ=${qs(typ)}]:not(.fortsetzung)`), teile = $$(`#abSeiten .ab-bs[data-id=${qs(bid)}]`);
      base = bs; ziel = kastenBei(bs, x, y) || bs;
      a = { k: "fmt", typ, bid, i: Math.max(0, gleiche.findIndex(e => e.dataset.id === bid)), pt: Math.max(0, teile.indexOf(bs)), r: "ab", base: "", p: [] };
      if (ziel !== bs) a.sub = relBox(ziel.getBoundingClientRect(), bs.getBoundingClientRect());
    }
    else if (bib) {
      ziel = base = bib;
      const sel = ".ab-bib-el" + ["typ", "vor", "preset", "samml", "satz", "eigen"].map(k => bib.dataset[k] != null ? `[data-${k}=${qs(bib.dataset[k])}]` : "").join("");
      a = { k: "bib", r: "ab", base: sel, p: [] };
    } else if (seite) { ziel = base = seite; a = { k: "blatt", r: rk(), base: `#abSeiten .ab-seite[data-seite=${qs(seite.dataset.seite)}]`, p: [], s: +seite.dataset.seite }; }
    else {
      const cont = idVorfahr(hit);
      ziel = boxVon(hit);
      if (!ziel || !cont.contains(ziel) || ziel.matches(LAYOUT)) ziel = blockNahe(cont, x, y) || cont; // nur im Leerraum: der Kasten daneben
      base = idVorfahr(ziel);
      const p = pfad(base, ziel);
      a = { k: "el", r: "", base: "#" + CSS.escape(base.id), p, tx: p.length ? abdruck(ziel) : null, tag: ziel.tagName.toLowerCase() };
      if (ziel.closest("#abEig")) { a.k = "eig"; a.ctx = gewaehltTyp(); a.r = "ab"; }
      else if (ziel.closest("#abPlaner")) a.r = ziel.closest("#pvTab, #pvKarten, #pvVor") ? rk() : "ab";   // Inhalt des Plans gehört zum Blatt, Bedienung zum Editor
      else if (ziel.closest("#abRahmen")) a.r = "ab";
      else if (ziel.closest("#kopf, #gsMenue, .overlay")) a.r = ziel.closest("#zsDetail") ? rk() : "*";
      else a.r = rk();
    }
    const r = ziel.getBoundingClientRect();
    a.fx = r.width ? (x - r.left) / r.width : 0; a.fy = r.height ? (y - r.top) / r.height : 0;
    return { a, ziel, klein: !!ziel.closest("aside, nav, #leiste, .gs-menue, .ab-band, .ab-leiste, .ab-kopf, .overlay") };
  }

  function woVon(a, ziel) {
    const kurz = s => s ? "„" + (s.length > 44 ? s.slice(0, 42).trim() + " …" : s) + "“" : "";
    const txt = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
    if (a.k === "fmt") return { g: "Arbeitsblatt · Aufgabenformate", d: typName(a.typ) + (a.sub ? " · am Kasten" : "") + " · in allen Blättern" };
    if (a.k === "bib") return { g: "Arbeitsblatt · Bausteinliste", d: txt(ziel).slice(0, 60) };
    if (a.k === "eig") {
      const f = ziel.closest(".ab-f"), t = f ? f.firstElementChild || f : ziel.closest(".ab-abschn")?.querySelector("h4") || ziel;
      return { g: "Arbeitsblatt · Bearbeiten", d: typName(a.ctx) + " › " + (txt(t).slice(0, 40) || "Einstellungen") };
    }
    if (ziel?.closest?.("#abPlaner")) {
      const z = ziel.closest("[data-r]"), f = ziel.closest(".pv-c, label, .pv-chip");
      const was = ziel.matches("input, textarea") ? (ziel.value || ziel.placeholder) : txt(f || ziel);
      return { g: "Arbeitsblatt · Vollbild-Planer", d: [z && ziel.closest("#pvTab, #pvKarten") ? "Zeile " + (+z.dataset.r + 1) : "", kurz(String(was || "").slice(0, 60))].filter(Boolean).join(" · ") || "Planer" };
    }
    if (a.k === "blatt") return { g: "Arbeitsblatt · " + (blatt()?.name || "Arbeitsblatt"), d: "S. " + ((a.s || 0) + 1) };
    if (a.r === "ab") {
      const ort = ziel.closest("#abBib") ? "Bausteinliste" : ziel.closest("#abKopf") ? "Menüband" : ziel.closest("#abDatei") ? "Meine Blätter" : "";
      return { g: "Arbeitsblatt" + (ort ? " · " + ort : ""), d: txt(ziel).slice(0, 50) || ort || "Editor" };
    }
    if (a.r === "*") return { g: "Menü", d: txt(ziel).slice(0, 50) };
    const fach = txt($("#reiter a.aktiv")), titel = txt($("#haupt h1") || $("#haupt .bereich-titel h2"));
    const abs = ziel.closest(".abschnitt");
    const absName = abs ? txt(abs.querySelector("h2")) : "";
    return { g: [fach, titel].filter(Boolean).join(" › ") || "Startseite", d: [absName, a.p.length ? "neben " + kurz(txt(ziel)) : ""].filter(Boolean).join(" · ") || "auf der Seite" };
  }

  function finde(n) {
    const a = n.a; if (!passt(a.r)) return [];
    if (a.k === "eig" && gewaehltTyp() !== a.ctx) return [];
    if (a.k === "fmt") {
      let teile = a.bid ? $$(`#abSeiten .ab-bs[data-id=${qs(a.bid)}]`) : [];
      if (!teile.length) { // anderes Blatt: der n-te Baustein dieser Art
        const gl = $$(`#abSeiten .ab-bs[data-typ=${qs(a.typ)}]:not(.fortsetzung)`), b0 = gl[Math.min(a.i || 0, gl.length - 1)];
        if (!b0) return [];
        teile = $$(`#abSeiten .ab-bs[data-id=${qs(b0.dataset.id)}]`);
      }
      const part = teile[Math.min(a.pt || 0, teile.length - 1)];
      if (!a.sub) return [{ el: part, weg: false }];
      const k = kastenWieder(part, a.sub);
      if (k) return [{ el: k, weg: false }];
      const sub = a.sub; // Kasten gerade nicht da: an seiner Stelle im Baustein
      return [{ el: part, weg: false, rect: () => { const r = part.getBoundingClientRect(); return { left: r.left + sub.x * r.width, top: r.top + sub.y * r.height, width: sub.w * r.width, height: sub.h * r.height }; } }];
    }
    let bases;
    try { bases = [$(a.base)].filter(Boolean); } catch { return []; } // Format: am ersten Baustein dieser Art auf dem Blatt
    const out = [];
    for (const b of bases) {
      let el = folge(b, a.p || []), weg = false;
      if (el && a.tx != null && abdruck(el) !== a.tx) el = null;
      if (!el && a.tx) {
        const gl = (x, y) => { let i = 0; while (i < x.length && x[i] === y[i]) i++; return i; };
        el = $$(a.tag || "*", b).filter(e => abdruck(e) === a.tx).sort((e, f) => gl(pfad(b, f), a.p) - gl(pfad(b, e), a.p))[0] || null;
      }
      if (!el) { if (a.r === "*" || a.r === "ab") continue; el = b; weg = true; }
      out.push({ el, weg });
    }
    return out;
  }

  /* ---------- Darstellung ---------- */
  const ebene = document.createElement("div"), ebeneOben = document.createElement("div");
  ebene.className = "zt-ebene"; ebeneOben.className = "zt-ebene oben";
  document.body.append(ebene, ebeneOben);
  document.body.classList.toggle("zt-aus", !!lsGet(LS_AUS, false));
  const doms = new Map(); // "id#i" → Element
  let aktiv = null, blink = null, setzenModus = false;

  function baueDom(n, key) {
    const d = document.createElement("div");
    d.className = "zt"; d.dataset.id = n.id; d.dataset.key = key;
    d.innerHTML = `<div class="zt-leiste">${FARBEN.map((f, i) => `<button class="zt-farbe" data-f="${i}" style="background:${f}" aria-label="${FARB_NAME[i]}"></button>`).join("")}<span class="zt-griff"></span><button class="zt-k" data-a="zu" aria-label="Einklappen"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button><button class="zt-k" data-a="weg" aria-label="Löschen"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></button></div>
      <div class="zt-blatt"><textarea class="zt-text" spellcheck="false" placeholder="Notiz …" aria-label="Zettel"></textarea><div class="zt-fuss"></div></div>
      <button class="zt-ohr" data-a="auf" aria-label="Zettel aufklappen"></button>
      ${["n", "s", "e", "w", "ne", "nw", "se", "sw"].map(g => `<i class="zt-g ${g}" data-g="${g}"></i>`).join("")}`;
    const ta = $(".zt-text", d);
    ta.value = n.t || "";
    ta.addEventListener("input", () => { n.t = ta.value; speichern(); doms.forEach((o, k) => { if (o !== d && o.dataset.id === n.id) $(".zt-text", o).value = n.t; }); });
    ta.addEventListener("focus", () => { if (aktiv !== d) setAktiv(d); });
    ta.addEventListener("blur", () => setTimeout(() => {
      if (d.contains(document.activeElement)) return;
      if (!(n.t || "").trim() && Z.includes(n)) { Z = Z.filter(x => x !== n); speichern(true); zeichne(); return; }
      if (aktiv === d) setAktiv(null);
      d.classList.remove("farben"); delete d.dataset.handGross;
      anpassen(n, d); aussehen(n, d);
    }, 120));
    d.addEventListener("pointerdown", e => druecken(e, n, d));
    return d;
  }
  /* nach dem Schreiben: Größe ans Geschriebene anpassen (Breite nur, solange nie von Hand gezogen) */
  function anpassen(n, d) {
    const ta = $(".zt-text", d), bl = $(".zt-blatt", d); if (!ta || !bl || n.zu) return;
    const cs = getComputedStyle(bl), padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight), padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const fussH = 0; // Hinweis steht nur beim Bearbeiten unter dem Zettel
    const m = document.createElement("div");
    m.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere";
    document.body.append(m);
    const mess = (klein, breite) => {
      m.style.font = klein ? "12px/1.32 Andika,Nunito,sans-serif" : "14px/1.38 Andika,Nunito,sans-serif";
      m.style.width = breite ? breite + "px" : "max-content"; m.style.maxWidth = breite ? "" : "260px";
      m.textContent = (n.t || "") + "\u200b";
      return m.getBoundingClientRect();
    };
    let w = n.w;
    if (!n.wFest) {
      w = Math.max(MIN_W, Math.min(280, Math.ceil(mess(n.w < 150).width + padX + 4)));
      if ((w < 150) !== (n.w < 150)) w = Math.max(MIN_W, Math.min(280, Math.ceil(mess(w < 150).width + padX + 4)));
    }
    const h = Math.max(MIN_H, Math.min(480, Math.ceil(mess(w < 150, w - padX).height + padY + fussH + 2)));
    m.remove();
    if (w === n.w && h === n.h) return;
    n.w = w; n.h = h; speichern(true); zeichne();
  }

  function setAktiv(d) {
    if (aktiv && aktiv !== d) aktiv.classList.remove("aktiv");
    const alt = aktiv; aktiv = d;
    if (alt && alt !== d) { const na = Z.find(x => x.id === alt.dataset.id); if (na) aussehen(na, alt); }
    if (!d) return;
    d.classList.add("aktiv");
    { const nn = Z.find(x => x.id === d.dataset.id); if (nn) aussehen(nn, d); }
    const p = d.parentElement;
    if (p && p.lastElementChild !== d) { const f = d.contains(document.activeElement) ? document.activeElement : null; p.append(d); f?.focus({ preventScroll: true }); }
  }

  function aussehen(n, d) {
    d.style.setProperty("--c", FARBEN[n.c] || FARBEN[0]);
    d.style.setProperty("--r", (n.rot || 0) + "deg");
    if (!d.dataset.zieht) {
      const ed = d.classList.contains("aktiv") && !d.dataset.handGross; // beim Bearbeiten mindestens etwas größer
      const w = Math.max(ed ? EDIT_W : MIN_W, n.w), h = Math.max(ed ? EDIT_H : MIN_H, n.h);
      d.style.width = w + "px"; d.style.height = h + "px"; d.classList.toggle("klein", w < 150); d.classList.toggle("eng", w < ENG);
    }
    d.classList.toggle("zu", !!n.zu);
    $$(".zt-farbe", d).forEach(b => b.classList.toggle("an", +b.dataset.f === (n.c || 0)));
    const fuss = $(".zt-fuss", d); fuss.textContent = n.a.k === "fmt" ? typName(n.a.typ) + " · alle Blätter" : "";
    const ta = $(".zt-text", d); if (document.activeElement !== ta && ta.value !== (n.t || "")) ta.value = n.t || "";
  }

  const clipCache = new WeakMap();
  function clipVorfahren(el) {
    let l = clipCache.get(el); if (l) return l;
    l = []; let p = el.parentElement;
    while (p && p !== document.body && p !== document.documentElement) { const s = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(s.overflowX + s.overflowY)) l.push(p); p = p.parentElement; }
    clipCache.set(el, l); return l;
  }

  function zeichne() {
    if (document.body.classList.contains("zt-aus")) { doms.forEach(d => d.hidden = true); return; }
    const deckel = $$(DECKEL), gesehen = new Set();
    let zuBlinken = null;
    for (const n of Z) {
      const treffer = finde(n);
      if (treffer.length && n.weg !== treffer[0].weg) { n.weg = treffer[0].weg; speichern(); }
      treffer.forEach(({ el, rect }, i) => {
        const key = n.id + "#" + i; gesehen.add(key);
        let d = doms.get(key); if (!d) { d = baueDom(n, key); doms.set(key, d); }
        const oben = !!el.closest(OBEN), ziel = oben ? ebeneOben : ebene;
        if (d.parentElement !== ziel) { const f = d.contains(document.activeElement) ? document.activeElement : null; ziel.append(d); f?.focus({ preventScroll: true }); }
        aussehen(n, d);
        const r = rect ? rect() : el.getBoundingClientRect();
        let zeigen = r.width > 0 || r.height > 0;
        const x = r.left + n.a.fx * r.width, y = r.top + n.a.fy * r.height;
        if (zeigen && deckel.length && !deckel.some(o => o.contains(el))) zeigen = false;
        if (zeigen) for (const c of clipVorfahren(el)) { const q = c.getBoundingClientRect(); if (x < q.left - 2 || x > q.right + 2 || y < q.top - 2 || y > q.bottom + 2) { zeigen = false; break; } }
        if (d.dataset.zieht) zeigen = true;
        d.hidden = !zeigen;
        if (zeigen && !d.dataset.zieht) {
          const w = n.zu ? 18 : d.offsetWidth || n.w, W = document.documentElement.clientWidth;
          const xx = Math.max(2, Math.min(x, W - w - 4)), yy = y;
          d.style.transform = `translate(${Math.round(xx)}px,${Math.round(yy)}px)`;
        }
        if (zeigen && blink === n.id && !zuBlinken) zuBlinken = { d, el };
      });
    }
    for (const [k, d] of doms) if (!gesehen.has(k)) { if (d === aktiv) aktiv = null; d.remove(); doms.delete(k); }
    if (zuBlinken) {
      blink = null;
      zuBlinken.el.scrollIntoView({ block: "center", behavior: "smooth" });
      zuBlinken.d.classList.remove("blink"); void zuBlinken.d.offsetWidth; zuBlinken.d.classList.add("blink");
      bald(900);
    }
  }

  /* zeichnen, wenn sich etwas bewegt – kurz nachlaufen lassen, damit Animationen mitkommen */
  let rafId = 0, bisT = 0;
  function bald(ms = 350) {
    bisT = Math.max(bisT, performance.now() + ms);
    if (rafId) return;
    const lauf = () => { zeichne(); rafId = performance.now() < bisT ? requestAnimationFrame(lauf) : 0; };
    rafId = requestAnimationFrame(lauf);
  }
  new MutationObserver(ms => { if (ms.every(m => inEbene(m.target))) return; mut++; bald(); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "style", "open"] });
  document.addEventListener("scroll", () => bald(120), { capture: true, passive: true });
  window.addEventListener("resize", () => { mut++; bald(); });
  window.addEventListener("hashchange", () => bald(1200));
  document.addEventListener("transitionend", () => bald(60), true);

  /* ---------- Anfassen: verschieben, Größe, Farbe ---------- */
  function druecken(e, n, d) {
    if (e.button !== 0) return;
    const ziel = e.target, btn = ziel.closest("button:not(.zt-ohr)");
    if (btn) {
      e.preventDefault(); e.stopPropagation();
      if (btn.dataset.f != null) {
        if (d.classList.contains("eng") && !d.classList.contains("farben")) { d.classList.add("farben"); return; }
        d.classList.remove("farben"); n.c = +btn.dataset.f; speichern(true); zeichne(); $(".zt-text", d).focus();
      }
      else if (btn.dataset.a === "zu") { n.zu = true; speichern(true); d.classList.add("zu"); document.activeElement?.blur(); setAktiv(null); }
      else if (btn.dataset.a === "weg") loeschen(n);
      return;
    }
    const ta = $(".zt-text", d), g = ziel.dataset?.g;
    if (ziel === ta && document.activeElement === ta) {
      // beim Schreiben: Ziehen markiert Text, langes Gedrückthalten verschiebt den Zettel
      const x0 = e.clientX, y0 = e.clientY, id = e.pointerId;
      let lx = x0, ly = y0;
      const mv = ev => { lx = ev.clientX; ly = ev.clientY; if (Math.abs(lx - x0) + Math.abs(ly - y0) > 5) aus(); };
      const aus = () => { clearTimeout(tm); ta.removeEventListener("pointermove", mv); ta.removeEventListener("pointerup", aus); ta.removeEventListener("pointercancel", aus); };
      const tm = setTimeout(() => { aus(); const p = ta.selectionStart; ta.setSelectionRange(p, p); ziehen(n, d, lx, ly, id, null, null, true); }, 380);
      ta.addEventListener("pointermove", mv); ta.addEventListener("pointerup", aus); ta.addEventListener("pointercancel", aus);
      return;
    }
    e.preventDefault(); e.stopPropagation();
    const ohr = !!ziel.closest(".zt-ohr");
    ziehen(n, d, e.clientX, e.clientY, e.pointerId, g, () => {
      if (ohr) { n.zu = false; speichern(true); aussehen(n, d); }
      setAktiv(d); ta.focus({ preventScroll: true }); const l = ta.value.length; ta.setSelectionRange(l, l);
    });
  }

  /* Verschieben (ohne g) oder Größe ändern (g = Kante/Ecke); klick = Aufruf, wenn nicht bewegt */
  function ziehen(n, d, x0, y0, pid, g, klick, sofort) {
    const tm = d.style.transform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px/), r0 = d.getBoundingClientRect();
    const start = { l: tm ? +tm[1] : r0.left, t: tm ? +tm[2] : r0.top, w: d.offsetWidth || n.w, h: d.offsetHeight || n.h };
    let bewegt = !!sofort, l = start.l, t = start.t, w = start.w, h = start.h, px = x0, py = y0, raf = 0;
    d.dataset.zieht = "1"; if (sofort) d.classList.add("zieht");
    if (g) d.dataset.g = g;
    try { d.setPointerCapture(pid); } catch { }
    const anwenden = () => {
      raf = 0;
      const dx = px - x0, dy = py - y0;
      if (!g) { l = start.l + dx; t = start.t + dy; }
      else {
        if (g.includes("e")) w = Math.max(MIN_W, start.w + dx);
        if (g.includes("s")) h = Math.max(MIN_H, start.h + dy);
        if (g.includes("w")) { w = Math.max(MIN_W, start.w - dx); l = start.l + start.w - w; }
        if (g.includes("n")) { h = Math.max(MIN_H, start.h - dy); t = start.t + start.h - h; }
        d.style.width = w + "px"; d.style.height = h + "px"; d.classList.toggle("klein", w < 150); d.classList.toggle("eng", w < ENG);
      }
      d.style.transform = `translate(${l}px,${t}px)`;
    };
    const mv = ev => {
      px = ev.clientX; py = ev.clientY;
      if (!bewegt) { if (Math.abs(px - x0) + Math.abs(py - y0) < 4) return; bewegt = true; d.classList.add("zieht"); }
      if (!raf) raf = requestAnimationFrame(anwenden);
    };
    const up = () => {
      d.removeEventListener("pointermove", mv); d.removeEventListener("pointerup", up); d.removeEventListener("pointercancel", up);
      if (raf) { cancelAnimationFrame(raf); anwenden(); }
      delete d.dataset.zieht; delete d.dataset.g; d.classList.remove("zieht");
      if (!bewegt) { klick?.(); return; }
      if (g) { n.w = Math.round(w); n.h = Math.round(h); d.dataset.handGross = "1"; if (/[ew]/.test(g)) n.wFest = true; }
      if (!g) {
        const neu = ankerBei(l + 2, t + 2);
        if (neu) { const r = neu.ziel.getBoundingClientRect(); neu.a.fx = (l - r.left) / (r.width || 1); neu.a.fy = (t - r.top) / (r.height || 1); n.a = neu.a; n.wo = woVon(neu.a, neu.ziel); n.h_ = sprung(neu.a); n.weg = false; }
      } else {
        const tr = finde(n)[+d.dataset.key.split("#")[1]];
        if (tr) { const r = tr.rect ? tr.rect() : tr.el.getBoundingClientRect(); n.a.fx = (l - r.left) / (r.width || 1); n.a.fy = (t - r.top) / (r.height || 1); }
      }
      speichern(true); zeichne();
    };
    d.addEventListener("pointermove", mv); d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up);
  }

  const sprung = a => a.k === "fmt" || a.r === "ab" ? "#/arbeitsblatt" : a.r.startsWith("ab:") ? "#/arbeitsblatt/" + a.r.slice(3) : a.r === "*" ? "#/" : a.r;

  function neu(x, y) {
    const t = ankerBei(x, y); if (!t) return;
    if (document.body.classList.contains("zt-aus")) ausblenden(false);
    const klein = t.klein;
    const n = { id: uid(), t: "", c: 0, w: klein ? 124 : 180, h: klein ? 74 : 108, rot: +(Math.random() * 3 - 1.5).toFixed(1), a: t.a, wo: woVon(t.a, t.ziel), h_: sprung(t.a), at: Date.now() };
    const W = document.documentElement.clientWidth, H = window.innerHeight;
    const nx = Math.min(x, W - n.w - 6), ny = Math.min(y, H - n.h - 6);
    if (nx !== x || ny !== y) { const r = t.ziel.getBoundingClientRect(); if (r.width) n.a.fx = (nx - r.left) / r.width; if (r.height) n.a.fy = (Math.max(24, ny) - r.top) / r.height; }
    Z.push(n); speichern(true); zeichne();
    let best = null, bd = Infinity;
    doms.forEach(d => { if (d.dataset.id !== n.id || d.hidden) return; const r = d.getBoundingClientRect(), dd = Math.hypot(r.left - x, r.top - y); if (dd < bd) { bd = dd; best = d; } });
    if (best) { setAktiv(best); $(".zt-text", best).focus({ preventScroll: true }); }
  }

  let toastT = 0;
  function loeschen(n) {
    const i = Z.indexOf(n); if (i < 0) return;
    Z.splice(i, 1); speichern(true); zeichne();
    if (!(n.t || "").trim()) return;
    $(".zt-toast")?.remove(); clearTimeout(toastT);
    const t = document.createElement("div"); t.className = "zt-toast";
    t.innerHTML = `Zettel gelöscht <button>Rückgängig</button>`;
    $("button", t).onclick = () => { Z.splice(Math.min(i, Z.length), 0, n); speichern(true); zeichne(); t.remove(); seiteNeu(); };
    document.body.append(t); toastT = setTimeout(() => t.remove(), 6000);
    seiteNeu();
  }

  function ausblenden(an) {
    document.body.classList.toggle("zt-aus", an); lsSet(LS_AUS, an); zeichne(); zaehler(); seiteNeu();
  }

  /* ---------- Ankleben: „n“ oder Knopf ---------- */
  let maus = null;
  window.addEventListener("pointermove", e => { if (e.pointerType === "mouse") maus = { x: e.clientX, y: e.clientY }; }, { passive: true });
  document.addEventListener("mouseleave", () => maus = null);
  const geist = document.createElement("div"); geist.className = "zt-geist"; geist.hidden = true; document.body.append(geist);

  function setzenAn() {
    setzenModus = true; document.body.classList.add("zt-setzen");
    if (maus) { geist.hidden = false; geist.style.transform = `translate(${maus.x}px,${maus.y}px)`; }
  }
  function setzenAus() { setzenModus = false; document.body.classList.remove("zt-setzen"); geist.hidden = true; }
  window.addEventListener("pointermove", e => { if (setzenModus) { geist.hidden = false; geist.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; } }, { passive: true });
  window.addEventListener("pointerdown", e => {
    if (!setzenModus || inEbene(e.target)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const x = e.clientX, y = e.clientY; setzenAus();
    const schluck = ev => { ev.preventDefault(); ev.stopImmediatePropagation(); };
    window.addEventListener("click", schluck, { capture: true, once: true });
    setTimeout(() => window.removeEventListener("click", schluck, true), 400);
    neu(x, y);
  }, true);

  const tippt = t => t && (t.matches?.("input, textarea, select") || t.isContentEditable);
  window.addEventListener("keydown", e => {
    if (inEbene(e.target)) {
      e.stopImmediatePropagation(); // Editor-Kürzel (Entf, Strg+Z …) nicht auslösen
      if (e.key === "Escape") { e.preventDefault(); e.target.blur(); setAktiv(null); }
      return;
    }
    if (setzenModus && e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); setzenAus(); return; }
    if (document.body.classList.contains("nur-tafel")) return; // geteiltes Tafeltool: keine Zettel
    if ((e.key !== "n" && e.key !== "N") || e.ctrlKey || e.metaKey || e.altKey || tippt(e.target) || e.repeat) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.shiftKey) { ausblenden(!document.body.classList.contains("zt-aus")); return; }
    if (maus && elementBei(maus.x, maus.y)) neu(maus.x, maus.y); else setzenAn();
  }, true);
  for (const ev of ["paste", "copy", "cut"]) window.addEventListener(ev, e => { if (inEbene(e.target)) e.stopImmediatePropagation(); }, true);
  document.addEventListener("click", e => {
    const k = e.target.closest?.("[data-zettel-neu]"); if (!k) return;
    e.preventDefault(); e.stopPropagation(); setTimeout(setzenAn);
  });

  /* ---------- Zähler ---------- */
  function zaehler() {
    const n = Z.length;
    $$("[data-zettel-zahl]").forEach(z => z.textContent = n || "");
    $$("[data-zettel-neu]").forEach(k => k.classList.toggle("zt-aus-an", document.body.classList.contains("zt-aus")));
  }

  /* ---------- Sammlung ---------- */
  let seiteEl = null, filter = { q: "", c: null }, zu = new Set();
  function seite(el) {
    seiteEl = el;
    el.innerHTML = `<div class="seite zt-seite"><div class="zt-kopf"><h2>Zettel</h2>
      <label class="zt-such"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" placeholder="In allen Zetteln suchen …" value="${esc(filter.q)}"></label>
      <div class="zt-filter">${FARBEN.map((f, i) => `<button data-c="${i}" style="background:${f}" data-tip="${FARB_NAME[i]}" aria-label="Nur ${FARB_NAME[i]}"></button>`).join("")}</div>
      <div class="zt-werkz"><button data-w="sichern" data-tip="Als Datei sichern" aria-label="Als Datei sichern"><svg viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg></button><button data-w="laden" data-tip="Datei laden" aria-label="Datei laden"><svg viewBox="0 0 24 24"><path d="M12 16V5M7 9l5-5 5 5M5 20h14"/></svg></button><button data-w="aus" data-tip="" aria-label="Alle Zettel ein- oder ausblenden"></button></div></div>
      <div class="zt-gruppen"></div><input type="file" accept="application/json,.json" hidden></div>`;
    const inp = $(".zt-such input", el);
    inp.oninput = () => { filter.q = inp.value; liste(); };
    $(".zt-filter", el).onclick = e => { const b = e.target.closest("[data-c]"); if (!b) return; filter.c = filter.c === +b.dataset.c ? null : +b.dataset.c; liste(); };
    $(".zt-werkz", el).onclick = e => {
      const w = e.target.closest("[data-w]")?.dataset.w;
      if (w === "sichern") { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ zettel: Z }, null, 1)], { type: "application/json" })); a.download = "Zettel.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
      if (w === "laden") $("input[type=file]", el).click();
      if (w === "aus") ausblenden(!document.body.classList.contains("zt-aus"));
    };
    $("input[type=file]", el).onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { const j = JSON.parse(await f.text()); const neu = (j.zettel || j || []).filter(n => n && n.a); neu.forEach(n => Z.push({ ...n, id: uid() })); speichern(true); zeichne(); liste(); } catch { }
      e.target.value = "";
    };
    $(".zt-gruppen", el).onclick = e => {
      const k = e.target.closest(".zt-gk"); if (k) { const g = k.dataset.g; zu.has(g) ? zu.delete(g) : zu.add(g); liste(); return; }
      const w = e.target.closest("[data-weg]"); if (w) { const n = Z.find(x => x.id === w.dataset.weg); if (n) loeschen(n); liste(); return; }
      const c = e.target.closest(".zt-karte"); if (c) springe(Z.find(x => x.id === c.dataset.id));
    };
    liste();
  }
  function seiteNeu() { if (seiteEl?.isConnected && $(".zt-seite", seiteEl)) liste(); }
  function liste() {
    const el = seiteEl; if (!el?.isConnected) return;
    const aus = document.body.classList.contains("zt-aus");
    const ab = $('[data-w="aus"]', el);
    ab.dataset.tip = aus ? "Zettel einblenden" : "Zettel ausblenden"; ab.classList.toggle("an", aus);
    ab.innerHTML = aus ? '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6A17 17 0 0 0 2 12s4 7 10 7a9.7 9.7 0 0 0 4.4-1"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    $$(".zt-filter button", el).forEach(b => b.classList.toggle("an", filter.c === +b.dataset.c));
    const q = filter.q.trim().toLowerCase();
    const ns = Z.filter(n => (filter.c == null || (n.c || 0) === filter.c) && (!q || [n.t, n.wo?.g, n.wo?.d].join(" ").toLowerCase().includes(q)));
    const gr = new Map();
    [...ns].sort((a, b) => (b.at || 0) - (a.at || 0)).forEach(n => { const g = n.wo?.g || "Sonstiges"; if (!gr.has(g)) gr.set(g, []); gr.get(g).push(n); });
    $(".zt-gruppen", el).innerHTML = !Z.length ? `<div class="leer">Noch keine Zettel. ${matchMedia("(hover: none)").matches ? "Über das Menü (Zettel ankleben)" : "Mit <kbd>n</kbd>"} klebst du überall einen an.</div>`
      : !ns.length ? `<div class="leer">Nichts gefunden.</div>`
        : [...gr].map(([g, l]) => `<section class="zt-gruppe ${zu.has(g) ? "zu" : ""}"><button class="zt-gk" data-g="${esc(g)}"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>${esc(g)}<span>${l.length}</span></button>
          <div class="zt-raster">${l.map(n => `<div class="zt-karte" data-id="${n.id}" role="link" tabindex="0"><div class="zt-kb" style="--c:${FARBEN[n.c || 0]};--r:${n.rot || 0}deg">${esc(n.t || "") || "<i>leer</i>"}<button class="zt-kweg" data-weg="${n.id}" aria-label="Löschen"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></button></div>
            <div class="zt-herk">${n.weg ? '<b>Stelle nicht mehr gefunden · </b>' : ""}${esc(n.wo?.d || "")}</div></div>`).join("")}</div></section>`).join("");
  }
  function springe(n) {
    if (!n) return;
    if (document.body.classList.contains("zt-aus")) ausblenden(false);
    blink = n.id;
    const h = n.h_ || "#/";
    if (location.hash === h) bald(1500); else location.hash = h;
    setTimeout(() => { if (blink === n.id) blink = null; }, 6000);
  }

  window.Zettel = { seite, zaehler, neu, start: setzenAn, ICON: IC_ZETTEL };
  zaehler(); bald(600);
})();
