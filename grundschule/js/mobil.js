/* Grundschulportal auf Tablet und Handy (Plan: plan/MOBIL_PLAN.md)
   - Bildschirmbreite statt fester 1280 px; Schalter „Desktop-Ansicht“ im Menü stellt das alte Verhalten her
   - Handy: Fachwahl am Logo (Fächer + Bundesland als Blatt von unten), Bereichswahl als ein Knopf,
     Seitenleiste als Inhaltsleiste mit Liste von unten, Kopfzeile blendet beim Runterscrollen aus
   Alles Weitere regelt css/mobil.css über Media-Queries (Handy ≤ 700 px, Tablet ≤ 1100 px). */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const HANDY = matchMedia("(max-width:700px)");
  const handy = () => HANDY.matches;
  const PFEIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';

  /* ---------- Desktop-Ansicht (Schalter) ---------- */
  const LS_DESKTOP = "gsp.desktop";
  const desktop = () => { try { return localStorage.getItem(LS_DESKTOP) === "1"; } catch { return false; } };
  const mobilGeraet = () => Math.min(screen.width, screen.height) < 1100 || matchMedia("(hover: none)").matches;
  const VP_MOBIL = "width=device-width, initial-scale=1, viewport-fit=cover";
  const vpPortal = () => desktop() ? "width=1280" : VP_MOBIL;

  /* ---------- Blatt von unten (Auswahllisten am Handy) ---------- */
  let offenesBlatt = null;
  function blatt(titel, inhalt, opt = {}) {
    blattZu(true);
    const el = document.createElement("div");
    el.className = "m-blatt" + (opt.klasse ? " " + opt.klasse : "");
    el.innerHTML = `<div class="m-blatt-box" role="dialog" aria-label="${esc(titel)}"><div class="m-blatt-griff"><i></i>${titel ? `<b>${esc(titel)}</b>` : ""}</div><div class="m-blatt-inhalt"></div></div>`;
    const box = $(".m-blatt-inhalt", el);
    typeof inhalt === "string" ? box.innerHTML = inhalt : box.append(inhalt);
    document.body.append(el);
    requestAnimationFrame(() => el.classList.add("auf"));
    el.addEventListener("click", e => {
      if (e.target === el) { blattZu(); return; }
      const a = e.target.closest("a[href]");
      if (a && !a.dataset.bleib) setTimeout(blattZu, 0);
    });
    // nach unten wischen schließt (am Griff oder wenn die Liste oben steht)
    const bx = $(".m-blatt-box", el);
    let y0 = null, dy = 0;
    bx.addEventListener("touchstart", e => { if (e.target.closest(".m-blatt-griff") || box.scrollTop <= 0) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
    bx.addEventListener("touchmove", e => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (dy > 0) { bx.style.transition = "none"; bx.style.transform = `translateY(${dy}px)`; } }, { passive: true });
    bx.addEventListener("touchend", () => { if (y0 == null) return; bx.style.transition = ""; bx.style.transform = ""; if (dy > 90) blattZu(); y0 = null; });
    offenesBlatt = el;
    return el;
  }
  function blattZu(sofort) {
    const el = offenesBlatt; if (!el) return; offenesBlatt = null;
    if (sofort) { el.remove(); return; }
    el.classList.remove("auf"); setTimeout(() => el.remove(), 220);
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape" && offenesBlatt) { e.stopImmediatePropagation(); blattZu(); } }, true);
  addEventListener("hashchange", () => blattZu(true));

  /* ---------- Fachwahl am Logo ---------- */
  function fachKnopf() {
    const zeile = $(".kopf-zeile"); if (!zeile || $("#mFach")) return;
    const k = document.createElement("button");
    k.id = "mFach"; k.className = "m-fach"; k.type = "button"; k.setAttribute("aria-haspopup", "true");
    k.innerHTML = `<span></span>${PFEIL}`;
    zeile.insertBefore(k, $("#reiter"));
    k.onclick = fachBlatt;
  }
  function fachKnopfText() {
    const k = $("#mFach"); if (!k || !window.Portal?.faecher) return;
    const akt = Portal.faecher().find(f => f.aktiv);
    $("span", k).textContent = akt ? akt.kurz : "Fächer";
    k.classList.toggle("lang", !!akt && akt.kurz.length > 16);
    k.classList.toggle("ohne", !akt);
  }
  function fachBlatt() {
    const P = window.Portal; if (!P?.faecher) return;
    const fs = P.faecher(), l = P.laender();
    const html = `<div class="m-liste">${fs.map(f => `<a href="${f.href}" class="m-zeile ${f.aktiv ? "aktiv" : ""}" style="--f:var(--${f.farbe})">
        ${f.bild ? `<img src="${esc(f.bild)}" alt="">` : `<i class="m-punkt"></i>`}<span>${esc(f.name)}</span>${f.n != null ? `<small>${f.n}</small>` : ""}</a>`).join("")}</div>
      ${l.liste.length > 1 ? `<div class="m-trenn">Bundesland</div>
      <div class="m-seg">${l.liste.map(([k, kurz, lang]) => `<button data-mland="${k}" class="${k === l.aktiv ? "an" : ""}" aria-label="${esc(lang)}">${esc(kurz)}</button>`).join("")}</div>` : ""}`;
    const el = blatt("", html, { klasse: "m-fachblatt" });
    el.addEventListener("click", e => { const b = e.target.closest("[data-mland]"); if (b) { P.landSetzen(b.dataset.mland); blattZu(); } });
  }

  /* Tablet: Reiter nur, wenn sie in eine Zeile passen – sonst wie am Handy „Fach ▾“ */
  function reiterPruefen() {
    const r = $("#reiter"), h = document.documentElement; if (!r) return;
    h.classList.remove("reiter-eng");
    if (handy()) return;
    const as = $$("a", r);
    const eng = as.length > 1 && (as[as.length - 1].offsetTop > as[0].offsetTop + 4 || r.scrollWidth > r.clientWidth + 2);
    h.classList.toggle("reiter-eng", eng);
  }
  addEventListener("resize", () => requestAnimationFrame(reiterPruefen));

  /* ---------- Unterleiste: am Handy ein Knopf mit dem aktiven Eintrag ---------- */
  function unterleiste(u) {
    $(".ul-wahl", u)?.remove();
    const as = $$(".ul-l", u); if (!as.length) return;
    const akt = as.find(a => a.classList.contains("aktiv")) || as[0];
    const k = document.createElement("button");
    k.className = "ul-wahl"; k.type = "button";
    k.innerHTML = `<span>${esc(akt.textContent)}</span>${PFEIL}`;
    u.prepend(k);
    k.onclick = () => {
      const titel = { lehrplan: "Lehrplan" }[location.hash.split("/")[1]] || "";
      blatt(titel, `<div class="m-liste">${as.map(a => `<a href="${esc(a.getAttribute("href"))}" class="m-zeile ${a.classList.contains("aktiv") ? "aktiv" : ""}"><span>${esc(a.textContent)}</span></a>`).join("")}</div>`);
    };
    wischen(k, r => { const i = as.indexOf(akt), n = as[i + r]; if (n) location.hash = n.getAttribute("href"); });
  }

  /* ---------- Seitenleiste → Inhaltsleiste ---------- */
  let leisteBeob = null;
  function inhaltsleiste() {
    leisteBeob?.disconnect(); leisteBeob = null;
    $$(".m-inhalt").forEach(x => x.remove());
    const leiste = $("#leiste"), wrap = $("#mitLeiste");
    if (!leiste || !wrap || !$(".eintrag", leiste)) return;
    const bar = document.createElement("button");
    bar.className = "m-inhalt"; bar.type = "button";
    bar.innerHTML = `<span class="m-inhalt-text"></span><small></small>${PFEIL}`;
    wrap.prepend(bar);
    const eintraege = () => $$(".eintrag", leiste);
    const titel = a => (a.childNodes[0]?.textContent || a.textContent).trim();
    const aktualisieren = () => {
      const es = eintraege(), i = Math.max(0, es.findIndex(a => a.classList.contains("aktiv")));
      $(".m-inhalt-text", bar).textContent = es[i] ? titel(es[i]) : "";
      $("small", bar).textContent = es.length > 1 ? `${i + 1}/${es.length}` : "";
    };
    aktualisieren();
    leisteBeob = new MutationObserver(aktualisieren);
    leisteBeob.observe(leiste, { subtree: true, attributes: true, attributeFilter: ["class"] });
    bar.onclick = () => {
      const kopie = document.createElement("div");
      kopie.className = "m-liste m-baum";
      for (const n of leiste.children) {
        if (n.matches(".einklapp")) continue;
        const x = n.cloneNode(true);
        $$(".einklapp", x).forEach(b => b.remove());
        if (x.matches?.(".unter")) { if (x.hidden || !x.children.length) continue; x.hidden = false; }
        kopie.append(x);
      }
      $$(".eintrag", kopie).forEach(a => a.classList.add("m-zeile"));
      const el = blatt("Inhalt", kopie, { klasse: "m-inhaltblatt" });
      $(".aktiv", kopie)?.scrollIntoView({ block: "center" });
      kopie.addEventListener("click", e => {
        const z = e.target.closest("[data-ziel]"); if (!z) return;
        e.preventDefault(); blattZu();
        springe(document.getElementById(z.dataset.ziel));
      });
      return el;
    };
    wischen(bar, r => {
      const es = eintraege(), i = es.findIndex(a => a.classList.contains("aktiv")), n = es[Math.max(0, i) + r];
      if (!n) return;
      if (n.dataset.ziel) springe(document.getElementById(n.dataset.ziel)); else location.hash = n.getAttribute("href");
    });
  }
  /* zu einem Abschnitt springen: Kopfzeile weg, Abschnitt direkt unter der Inhaltsleiste */
  function springe(el) {
    if (!el) return;
    if (handy()) { kopfSperre = Date.now(); document.body.classList.add("kopf-weg"); kopfHoehe(); }
    const leiste = $(".m-inhalt"), rand = (leiste && getComputedStyle(leiste).display !== "none" ? leiste.offsetHeight : 0) + (handy() ? 10 : 0);
    const y = el.getBoundingClientRect().top + scrollY - rand - (handy() ? 0 : ($("#kopf")?.offsetHeight || 0) + 70);
    scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  /* waagerechtes Wischen auf einer Leiste: r = +1 (nach links gewischt → weiter) / −1 */
  function wischen(el, fn) {
    let x0 = null, y0 = 0;
    el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", e => {
      if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { e.preventDefault(); fn(dx < 0 ? 1 : -1); }
    });
  }

  /* ---------- Kopfzeile am Handy: beim Runterscrollen weg, beim Hochscrollen wieder da ---------- */
  let letztY = 0, kopfSperre = 0;
  function kopfHoehe() {
    const k = $("#kopf"); if (!k) return;
    const weg = document.body.classList.contains("kopf-weg");
    document.documentElement.style.setProperty("--kopf-h", (weg ? 0 : k.offsetHeight) + "px");
  }
  addEventListener("scroll", () => {
    const y = scrollY, d = y - letztY; letztY = y;
    if (!handy() || document.body.classList.contains("ab-modus")) return;
    if (Date.now() - kopfSperre < 900) return;
    const weg = document.body.classList.contains("kopf-weg");
    if (y < 80) { if (weg) { document.body.classList.remove("kopf-weg"); kopfHoehe(); } return; }
    if (d > 6 && !weg) { document.body.classList.add("kopf-weg"); kopfHoehe(); }
    else if (d < -10 && weg) { document.body.classList.remove("kopf-weg"); kopfHoehe(); }
  }, { passive: true });

  /* ---------- Desktop-Schalter im Burger-Menü ---------- */
  function desktopEintrag() {
    const m = $("#gsMenue"); if (!m || $("#kDesktop") || !mobilGeraet()) return;
    const b = document.createElement("button");
    b.className = "gs-menue-eintrag"; b.id = "kDesktop";
    b.innerHTML = `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/></svg>Desktop-Ansicht<span class="m-schalter"><i></i></span>`;
    m.insertBefore(b, $("#kInfo"));
    const malen = () => b.classList.toggle("an", desktop());
    malen();
    b.addEventListener("click", () => {
      try { localStorage.setItem(LS_DESKTOP, desktop() ? "0" : "1"); } catch { }
      malen();
      const vp = document.querySelector('meta[name="viewport"]');
      if (vp && !document.body.classList.contains("ab-modus")) vp.content = vpPortal();
      setTimeout(() => { kopfHoehe(); window.dispatchEvent(new Event("resize")); }, 60);
    });
  }

  /* Handy: Dunkler Modus und Akzentfarbe aus der Kopfzeile ins Menü (sonst wird der Fachname abgeschnitten) */
  function darstellungEintraege() {
    const m = $("#gsMenue"); if (!m || $("#kMDunkel")) return;
    const kD = $(".knoepfe [data-gs-dunkel]"), kA = $(".knoepfe [data-gs-akzent]");
    const vor = $("#kDesktop") || $("#kInfo");
    if (kD) {
      const b = document.createElement("button");
      b.className = "gs-menue-eintrag m-nur-handy"; b.id = "kMDunkel";
      b.innerHTML = `<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>Dunkler Modus<span class="m-schalter"><i></i></span>`;
      m.insertBefore(b, vor);
      const malen = () => b.classList.toggle("an", document.documentElement.classList.contains("gs-dunkel"));
      malen(); new MutationObserver(malen).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      b.addEventListener("click", () => kD.click());
    }
    if (kA) {
      const b = document.createElement("button");
      b.className = "gs-menue-eintrag m-nur-handy"; b.id = "kMAkzent";
      b.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="15.5" cy="10" r="1.3"/></svg>Akzentfarbe`;
      m.insertBefore(b, vor);
      b.addEventListener("click", () => setTimeout(() => {
        kA.click();
        const p = $(".gsd-pop"), r = $("#kMenue")?.getBoundingClientRect();
        if (p && r) { p.style.top = Math.round(r.bottom + 6) + "px"; p.style.left = Math.max(8, innerWidth - p.offsetWidth - 8) + "px"; }
      }, 0));
    }
  }

  /* ---------- nach jedem Seitenwechsel ---------- */
  let kopfRO = null;
  function nachRoute() {
    if (!kopfRO && $("#kopf")) { kopfRO = new ResizeObserver(kopfHoehe); kopfRO.observe($("#kopf")); }
    fachKnopf(); fachKnopfText(); inhaltsleiste(); desktopEintrag(); darstellungEintraege(); reiterPruefen();
    document.fonts?.ready.then(reiterPruefen);
    document.body.classList.remove("kopf-weg"); kopfHoehe();
  }
  new ResizeObserver(kopfHoehe).observe(document.documentElement);
  HANDY.addEventListener?.("change", () => { document.body.classList.remove("kopf-weg"); kopfHoehe(); });

  window.Mobil = { vpPortal, desktop, unterleiste, nachRoute, blatt, blattZu, handy };
})();
