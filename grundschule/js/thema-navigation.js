/* Themenseite: Kopfzeile und schmale Leiste links (css/thema-navigation.css)
   - Kopfzeile: Zurück zum Bereich, daneben die Reiter; der Titel steht auf der Seite und rückt beim Scrollen klein in die Kopfzeile
   - Leiste: je Abschnitt ein kurzes Wort und das Unterkapitel, bei dem man gerade ist; Antippen des aktiven Eintrags öffnet die ganze Liste
   - Handy: Reiter unten am Rand, die Liste kommt über den Knopf in der Kopfzeile */
window.ThemaNav = (() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const HANDY = matchMedia("(max-width:700px)"), wurzel = document.documentElement;
  const IC = {
    zurueck: svg('<path d="M15 6l-6 6 6 6"/>'), weiter: svg('<path d="M9 6l6 6-6 6"/>'),
    inhalt: svg('<path d="M4 7h1.500M9.500 7H20M4 12h1.500M9.500 12H20M4 17h1.500M9.500 17H20"/>'),
    sachanalyse: svg('<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13"/>'),
    unterricht: svg('<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4"/>'),
    hefte: svg('<path d="M4 4h12v16H6a2 2 0 0 1-2-2zM16 8h4v10a2 2 0 0 1-4 0M7 8h6M7 12h6"/>'),
    material: svg('<path d="M6 2.500h8.500L19 7v14.500H6zM14 3v5h5M9 13h7M9 17h5"/>'),
    einordnung: svg('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9.500h6M9 13.500h6M9 17.500h4"/>'),
  };
  /* kurze Wörter für die Leiste; die Liste zeigt die vollen Namen */
  const KURZ = { fehler: "Fehler", mediathek: "Medien", lexikon: "Lexikon", beispiel: "Stunden", ideen: "Ideen", spiele: "Spiele", differenzierung: "Niveaus", blaetter: "Blätter", aufgaben: "Aufgaben",
    medien: "Bücher", zeitschriften: "Beiträge", perspektivrahmen: "Perspektiven", bildungsstandards: "Standards", ziele: "Ziele" };

  /* ---------- Kopfzeile ---------- */
  let teile = [], nav = null;
  /* reiter: [{ id, name, kurz, n }], zurueck: { href, name } */
  function kopf({ titel, zurueck, reiter, wahl }) {
    weg();
    wurzel.classList.add("thema");
    const neu = (tag, id, kl, html) => { const e = document.createElement(tag); if (id) e.id = id; e.className = kl; e.innerHTML = html; teile.push(e); return e; };
    const zeile = $(".kopf-zeile"), z = neu("a", "themaZurueck", "tn-zurueck", `${IC.zurueck}<span>${esc(zurueck.name)}</span>`);
    z.href = zurueck.href; z.setAttribute("aria-label", "Zurück zu " + zurueck.name);
    nav = neu("nav", "themaReiter", "th-reiter", reiter.map(r => `<a href="#" data-g="${r.id}">${IC[r.id] || ""}<span class="r-lang">${esc(r.name)}</span><span class="r-kurz">${esc(r.kurz || r.name)}</span>${r.n ? `<small>${r.n}</small>` : ""}</a>`).join(""));
    nav.setAttribute("aria-label", "Bereiche des Themas");
    nav.addEventListener("click", e => { const a = e.target.closest("a[data-g]"); if (!a) return; e.preventDefault(); wahl(a.dataset.g); });
    const t = neu("button", "", "tn-titel", `<span>${esc(titel)}</span>`);
    t.type = "button"; t.tabIndex = -1; t.setAttribute("aria-hidden", "true"); t.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
    const l = neu("button", "themaInhalt", "tn-inhalt", IC.inhalt);
    l.type = "button"; l.setAttribute("aria-label", "Inhalt"); l.onclick = () => window.Mobil?.inhaltAuf();
    zeile.insertBefore(z, $("#reiter")); zeile.insertBefore(t, $(".knoepfe", zeile)); $("#kSuche").before(l);
    platz(); titelPruefen();
  }
  /* Handy: außerhalb der Kopfzeile, denn die fährt beim Scrollen weg */
  function platz() { if (nav) HANDY.matches ? document.body.append(nav) : $("#themaZurueck").after(nav); }
  HANDY.addEventListener("change", platz);
  function weg() {
    zu(); teile.forEach(e => e.remove()); teile = []; nav = null; eintraege = [];
    wurzel.classList.remove("thema", "titel-weg");
  }
  function titelPruefen() {
    const h = $("#themaKopf h1"); if (!nav || !h) return;
    wurzel.classList.toggle("titel-weg", h.getBoundingClientRect().bottom < kopfUnten());
  }
  const kopfUnten = () => HANDY.matches && document.body.classList.contains("kopf-weg") ? 0 : $("#kopf").offsetHeight;

  /* ---------- Leiste ---------- */
  let eintraege = [], aktiv = null, unter = null, sperre = 0;
  const h4Text = h => [...h.childNodes].filter(n => !n.classList || !["seite-link", "quelle", "ohnebeleg", "h-q", "iz-q", "si-pfeil"].some(k => n.classList.contains(k))).map(n => n.textContent).join("").split(":")[0].trim();
  /* e: [{ id, name, key, land }] – die sichtbaren Abschnitte des Reiters */
  function leiste(liste) {
    zu();
    eintraege = liste.map(e => {
      const el = document.getElementById(e.id);
      return { ...e, el, unter: $$("h4", el).map((h, i) => { h.id ||= e.id + "-u" + i; return { id: h.id, el: h, name: h4Text(h) }; }).filter(u => u.name) };
    });
    const box = $("#leiste");
    box.innerHTML = `<div class="tn-leiste">${eintraege.map(e => `<a href="#" class="eintrag" data-ziel="${e.id}" title="${esc(e.name)}"><span>${esc(KURZ[e.key] || e.name.replace(/ (HE|TH|LSA)$/, ""))}${e.land ? ` <i>${esc(e.land)}</i>` : ""}</span><small></small></a>`).join("")}</div>`;
    /* ein einziger Abschnitt ohne Unterkapitel braucht keine Leiste */
    const leer = eintraege.length < 2 && !(eintraege[0]?.unter.length > 1);
    $("#mitLeiste").classList.toggle("ohne-leiste", leer);
    $("#themaInhalt").hidden = leer;
    box.onclick = ev => {
      const a = ev.target.closest("[data-ziel]"); if (!a) return;
      ev.preventDefault();
      const e = eintraege.find(x => x.id === a.dataset.ziel);
      if (a.closest(".tn-liste")) { zu(); gehe(a.dataset.ziel); }
      else if (e === aktiv && e.unter.length > 1) $(".tn-liste") ? zu() : auf();
      else { zu(); gehe(e.id); }
    };
    aktiv = unter = null; sperre = 0; spur();
  }
  function gehe(id) {
    const e = eintraege.find(x => x.id === id || x.unter.some(u => u.id === id)), u = e?.unter.find(x => x.id === id);
    if (!e) return;
    markiere(e, u || null); sperre = Date.now() + 900;
    (u?.el || e.el).scrollIntoView({ behavior: "smooth" });
  }
  function markiere(e, u) {
    if (e === aktiv && u === unter) return;
    aktiv = e; unter = u;
    $$("#leiste .tn-leiste .eintrag").forEach(a => {
      const an = a.dataset.ziel === e.id;
      a.classList.toggle("aktiv", an); a.classList.toggle("mehr", an && e.unter.length > 1);
      an ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
      $("small", a).textContent = an && u ? u.name : "";
    });
  }
  /* Wo liest man gerade? Der letzte Abschnitt bzw. die unterste Überschrift (zwei Spalten!) oberhalb der Lesekante */
  function spur() {
    if (!eintraege.length || Date.now() < sperre) return;
    const kante = kopfUnten() + 110, oben = el => el.getBoundingClientRect().top;
    let e = eintraege[0]; for (const x of eintraege) if (oben(x.el) <= kante) e = x;
    let u = null, best = -Infinity;
    for (const x of e.unter) { if (!x.el.offsetParent) continue; const y = oben(x.el); if (y <= kante && y > best + 4) { best = y; u = x; } }
    markiere(e, u);
  }
  let bild = 0;
  const nachBild = () => { if (!bild && nav) bild = requestAnimationFrame(() => { bild = 0; if (nav) { titelPruefen(); spur(); } }); };
  addEventListener("scroll", nachBild, { passive: true }); addEventListener("scrollend", () => { sperre = 0; }); addEventListener("resize", nachBild);

  /* Liste aller Abschnitte, der aktive mit seinen Unterkapiteln */
  const listeHtml = () => eintraege.map(e => `<a href="#" class="tn-a ${e === aktiv && !unter ? "an" : ""}" data-ziel="${e.id}">${esc(e.name)}</a>${e === aktiv && e.unter.length > 1 ? e.unter.map(u => `<a href="#" class="tn-u ${u === unter ? "an" : ""}" data-ziel="${u.id}">${esc(u.name)}</a>`).join("") : ""}`).join("");
  function auf() {
    const l = document.createElement("div"); l.className = "tn-liste"; l.innerHTML = listeHtml();
    $("#leiste").append(l); $("#leiste").classList.add("offen"); $(".an", l)?.scrollIntoView({ block: "nearest" });
  }
  function zu() { $(".tn-liste")?.remove(); $("#leiste")?.classList.remove("offen"); }
  document.addEventListener("pointerdown", e => { if ($(".tn-liste") && !e.target.closest("#leiste")) zu(); }, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && $(".tn-liste")) { e.preventDefault(); e.stopImmediatePropagation(); zu(); } }, true);

  return { kopf, leiste, weg, listeHtml, aktiv: () => !!nav };
})();
