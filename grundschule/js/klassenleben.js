/* Unterricht gestalten › Klassenleben: Kategorieseite mit Ideen-Karten, Filtern und Detailkarte.
   Daten: daten/klassenleben.json (erzeugt von tools/klassenleben.py aus inhalte/klassenleben/*.md).
   Tafelansicht der Einträge: im Tafeltool (Werkzeug „Aktivierung“, js/klasse/aktiv.js mit js/kl-tafel.js). Plan: plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 1. */
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lsGet = (k, d) => { try { const v = localStorage.getItem("gsp." + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem("gsp." + k, JSON.stringify(v)); } catch { } };

  const SVG = (d, extra = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}>${d}</svg>`;
  const IC = {
    uhr: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    leute: SVG('<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.3"/><path d="M15.8 14.2c2.3.1 4 1.6 4.6 4.3"/>'),
    kiste: SVG('<path d="M4 8.5l8-4 8 4v7l-8 4-8-4z"/><path d="M4 8.5l8 4 8-4M12 12.5v7"/>'),
    tafel: SVG('<rect x="3" y="3.5" width="18" height="12" rx="1.5"/><path d="M7.5 21l2.5-5.5M16.5 21L14 15.5M10 7.5l4 2-4 2z"/>'),
    merk: SVG('<path d="M6 3h12v18l-6-4-6 4z"/>'),
    link: SVG('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
    zu: SVG('<path d="M6 6l12 12M18 6L6 18"/>'),
    zufall: SVG('<path d="M4 7h3.5c3.5 0 5.5 10 9 10H20M17.5 14.5L20 17l-2.5 2.5"/><path d="M4 17h3.5c1.3 0 2.4-1.4 3.4-3.2M13.1 10.2c1-1.8 2.1-3.2 3.4-3.2H20M17.5 4.5L20 7l-2.5 2.5"/>'),
    klasse: SVG('<path d="M4 19V8l8-4 8 4v11"/><path d="M9 19v-5h6v5"/>'),
    raum: SVG('<path d="M4 20V4h16v16z"/><path d="M4 14h5v6M15 4v6h5"/>'),
    raster: SVG('<rect x="3" y="4" width="18" height="13" rx="1.6"/><path d="M12 4v13M8 21h8M12 17v4"/>'),
    blatt: SVG('<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>'),
    extern: SVG('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  };
  const WIRKUNG = { aktivierend: "macht wach", konzentrierend: "fördert Konzentration", beruhigend: "beruhigt" };
  const WIRK_KURZ = { aktivierend: "Wach", konzentrierend: "Konzentriert", beruhigend: "Ruhig" };
  const STUFE = { ruhig: 1, mittel: 2, viel: 3, wenig: 1 };

  /* Bewegungspegel: drei Balken, gefüllt nach Bewegung, gefärbt nach Wirkung */
  const pegel = (e, gross) => `<span class="kl-pegel w-${e.wirkung}${gross ? " gross" : ""}" data-tip="Bewegung: ${esc(e.bewegung)}">${[1, 2, 3].map(i => `<i class="${i <= STUFE[e.bewegung] ? "an" : ""}"></i>`).join("")}</span>`;
  const minuten = e => `${esc(e.dauer)} Min.`;
  const hatTafel = e => !!(e.tafel || e.kinder?.length);

  /* Sammel-Eintrag (sammlung: fach/thema): verweist auf die Spiele eines Themas – Kopf führt zum Abschnitt, jedes Bild öffnet das Spiel */
  const sammlungLink = (e, spiel) => `#/thema/${e.sammlung}?${spiel ? "spiel=" + encodeURIComponent(spiel) : "abschnitt=exkursion"}`;
  function sammelKarte(e) {
    return `<div class="kl-sammlung">
      <a class="kl-s-kopf" href="${sammlungLink(e)}"><h4>${esc(e.titel)}</h4><span class="kl-s-ziel" data-tip="Im Thema Lebensraum Wald öffnen">${IC.extern}</span></a>
      <p>${esc(e.kurz)}</p>
      <div class="kl-s-teile">${e.teile.map(t => `<a href="${sammlungLink(e, t.id)}" data-tip="${esc(t.titel)}"><img src="bilder/_v/sachunterricht/exkursion/${esc(t.id)}.webp" alt="" loading="lazy"><span>${esc(t.titel)}</span></a>`).join("")}</div>
    </div>`;
  }
  function karte(e, katId) {
    if (e.sammlung) return sammelKarte(e);
    if (e.art === "wissen") return `<a class="kl-k kl-wissen" href="#/gestalten/klassenleben/${katId}/${e.id}" data-eintrag="${e.id}"><div class="kl-k-kopf"><h4>${esc(e.titel)}</h4></div><p>${esc(e.kurz)}</p></a>`;
    return `<a class="kl-k w-${e.wirkung}" href="#/gestalten/klassenleben/${katId}/${e.id}" data-eintrag="${e.id}">
      <div class="kl-k-kopf"><h4>${esc(e.titel)}</h4>${pegel(e)}</div>
      <p>${esc(e.kurz)}</p>
      <div class="kl-k-fuss"><span>${IC.uhr}${minuten(e)}</span><span class="soz">${IC.leute}<em>${esc(e.sozialform.replace(/\s*\(.*?\)/g, ""))}</em></span><span class="rechts">${e.ohneMaterial ? "" : `<span class="mat" data-tip="Material: ${esc(e.material.length > 60 ? e.material.slice(0, 58) + "…" : e.material)}">${IC.kiste}</span>`}${hatTafel(e) ? `<span class="taf" data-tip="mit Tafelansicht">${IC.tafel}</span>` : ""}</span></div>
    </a>`;
  }

  /* ---------- Filter ---------- */
  const F0 = { dauer: 0, wirkung: [], ohneMat: false };
  let F = Object.assign({}, F0, lsGet("klFilter", {}));
  const passt = e => (!F.dauer || e.dmin <= F.dauer) && (!F.wirkung.length || F.wirkung.includes(e.wirkung)) && (!F.ohneMat || e.ohneMaterial);
  const filterAktiv = () => F.dauer || F.wirkung.length || F.ohneMat;

  function filterLeiste(n) {
    const chip = (an, attr, inhalt, tip = "") => `<button class="kl-chip${an ? " an" : ""}" ${attr}${tip ? ` data-tip="${tip}"` : ""}>${inhalt}</button>`;
    return `<div class="kl-filter" role="toolbar" aria-label="Filter">
      <div class="kl-fg">${[[5, "bis 5 Min."], [10, "bis 10 Min."]].map(([d, t]) => chip(F.dauer === d, `data-dauer="${d}"`, t)).join("")}</div>
      <div class="kl-fg">${Object.keys(WIRKUNG).map(w => chip(F.wirkung.includes(w), `data-wirkung="${w}"`, `<i class="kl-punkt w-${w}"></i>${WIRK_KURZ[w]}`, WIRKUNG[w])).join("")}</div>
      <div class="kl-fg">${chip(F.ohneMat, "data-ohnemat", "ohne Material")}</div>
      <span class="kl-anzahl">${n} ${n === 1 ? "Idee" : "Ideen"}</span>
      ${filterAktiv() ? `<button class="kl-chip leise" data-zuruecksetzen>Filter aus</button>` : ""}
      <button class="kl-rund" data-zufall data-tip="Zufällige Idee">${IC.zufall}</button>
    </div>`;
  }

  /* ---------- Kategorieseite ---------- */
  let ctx = null;   // { kl, kat, ziel }
  function eintraegeVon(kl, kat) {
    return kl.eintraege.filter(e => e.kategorie === kat.id || e.auch?.some(a => a[0] === kat.id));
  }
  /* „auch“ kann dieselbe Kategorie mehrfach nennen (Liederbuch: Frühling, Herbst, Winter) */
  const unterVon = (e, kat) => e.kategorie === kat.id ? [e.unter] : e.auch.filter(a => a[0] === kat.id).map(a => a[1]);

  function seite(ziel, kl, kat, eintragId) {
    ctx = { kl, kat, ziel };
    zeichnen();
    if (eintragId) { const e = kl.eintraege.find(x => x.id === eintragId); if (e?.sammlung) { location.replace(sammlungLink(e)); return; } if (e) detail(e, false); }
  }
  /* Unterbereiche mit nur einer Karte stehen nebeneinander (sonst je eine fast leere Zeile) */
  const gruppenId = u => "kl-" + u.replace(/\W+/g, "-");
  function gruppenHtml(gr, kat) {
    const g = ([u, l]) => `<section class="kl-gruppe${l.length === 1 ? " einzeln" : ""}" id="${gruppenId(u)}"><h3>${esc(u)}<span>${l.length}</span></h3>
          <div class="kl-karten">${l.map(e => karte(e, kat.id)).join("")}</div></section>`;
    let out = "", lauf = [];
    const leeren = () => { if (lauf.length) out += lauf.length > 1 ? `<div class="kl-gruppen-reihe">${lauf.map(g).join("")}</div>` : g(lauf[0]); lauf = []; };
    for (const x of gr) { if (x[1].length === 1) lauf.push(x); else { leeren(); out += g(x); } }
    leeren(); return out;
  }
  function zeichnen() {
    const { kl, kat, ziel } = ctx;
    const alle = eintraegeVon(kl, kat), sichtbar = alle.filter(passt);
    const mit = kat.unter.map(u => [u, sichtbar.filter(e => unterVon(e, kat).includes(u))]);
    const zs = window.Portal?.zsKlassenleben?.(kat.id) || [];
    const leer = kat.unter.filter(u => !alle.some(e => unterVon(e, kat).includes(u)) && !zs.some(([zu]) => zu === u));
    const zsGr = kat.unter.map(u => [u, zs.filter(([zu]) => zu === u).map(x => x[1])]).filter(([, l]) => l.length);
    ziel.innerHTML = `
      ${window.Gestalten.kopf(kat.id, kat.name, "", mit.filter(([, l]) => l.length).map(([u, l]) => [gruppenId(u), u, l.length]))}
      ${alle.some(e => e.art !== "wissen") ? filterLeiste(sichtbar.length) : ""}
      ${gruppenHtml(mit.filter(([, l]) => l.length), kat)}
      ${alle.length && !sichtbar.length ? `<div class="kl-nichts">Keine Idee passt zu diesen Filtern. <button class="kl-chip" data-zuruecksetzen>Filter aus</button></div>` : ""}
      <section class="kl-gruppe" data-dm-ort hidden><h3>Zum Ausdrucken<span data-dm-n></span></h3><div data-dm-raster></div></section>
      ${zsGr.length ? `<section class="kl-zs"><h2>Aus den Zeitschriften</h2>${zsGr.map(([u, l]) => `<h3 class="gs-gruppe">${esc(u)}</h3>${window.Portal.zsKarten(l)}`).join("")}</section>` : ""}
      ${leer.length ? `<div class="kl-leer${alle.length ? "" : " nur"}">${alle.length ? "<span>Noch leer</span>" : ""}${leer.map(u => `<b>${esc(u)}</b>`).join("")}</div>` : ""}`;
    { const p = $("[data-dm-ort]", ziel); window.Druckmaterial ? Druckmaterial.einbau(p, "kl:" + kat.id) : p.remove(); }
    ziel.onclick = klick;
  }
  function klick(ev) {
    const k = ev.target.closest(".kl-k");
    if (k) { if (ev.ctrlKey || ev.metaKey || ev.button) return; ev.preventDefault(); detail(ctx.kl.eintraege.find(e => e.id === k.dataset.eintrag), true); return; }
    const c = ev.target.closest("[data-dauer],[data-wirkung],[data-ohnemat],[data-zuruecksetzen]");
    if (c) {
      if (c.dataset.dauer) F.dauer = F.dauer === +c.dataset.dauer ? 0 : +c.dataset.dauer;
      else if (c.dataset.wirkung) { const w = c.dataset.wirkung; F.wirkung = F.wirkung.includes(w) ? F.wirkung.filter(x => x !== w) : [...F.wirkung, w]; }
      else if ("ohnemat" in c.dataset) F.ohneMat = !F.ohneMat;
      else F = Object.assign({}, F0, { wirkung: [] });
      lsSet("klFilter", F); zeichnen(); return;
    }
    if (ev.target.closest("[data-zufall]")) {
      const l = eintraegeVon(ctx.kl, ctx.kat).filter(passt); if (!l.length) return;
      detail(l[Math.floor(Math.random() * l.length)], true);
    }
  }

  /* ---------- Detailkarte ---------- */
  let offen = null, schlucken = false;
  function merkKey(e) { return "kl:" + e.id; }
  function istGemerkt(e) { return (window.Portal?.merkListe?.() || []).includes(merkKey(e)); }

  function quelleHtml(e) {
    const q = e.quelle || {};
    if (q.werk) return `<span>Quelle: fit4future Bewegungspausen, Karte ${q.karte.startsWith("A") ? "Aktivierung" : "Entspannung"} ${q.karte.slice(1)}</span>
      <a class="kl-s" href="#" data-buch="${q.werk}|${q.seite}" data-tip="Originalkarte öffnen (S. ${q.seite} im Kartenset)">S. ${q.seite}</a>`;
    if (q.liste) return `<span>Quelle:</span> ${q.liste.map(w => w.blatt !== undefined ? `<span>${esc(w.text)}</span> <a class="kl-s" href="#" data-buch="${w.werk}|${esc(w.seite)}" data-tip="${w.blatt ? `öffnet das Blatt „${esc(w.blatt)}“` : "öffnet die Liste aller Blätter"}">Material</a>` : `<span>${esc(w.text)}</span> <a class="kl-s" href="#" data-buch="${w.werk}|${w.seite.split(/[,–-]/)[0].trim()}" data-tip="${esc(w.text)}, S. ${esc(w.seite)}">S. ${esc(w.seite)}</a>`).join("<span> · </span>")}`;
    return `<span>Quelle: ${esc(q.text)}</span>`;
  }
  function abschnitt(a) {
    const art = { "So geht's": "ablauf", "Wozu": "wozu", "Grenzen": "grenzen", "Varianten": "varianten", "Tipps": "tipps", "Vorlesen": "vorlesen" }[a.titel] || "sonst";
    return `<section class="kl-ab kl-ab-${art}"><h3>${esc(a.titel)}</h3>${a.html}</section>`;
  }
  /* Karten des Tafel-Werkzeugs zum Nachlesen (### Tafel im Eintrag) – nichts steht nur an der Tafel */
  function brettHtml(e) {
    const g = (e.brett?.g || []).filter(x => x.k.length); if (!g.length || e.tafel === "phasen") return "";
    const n = g.reduce((s, x) => s + x.k.length, 0);
    return `<details class="kl-ab kl-ab-brett"><summary><h3>Inhalt der Tafelansicht</h3><span>${n}</span></summary>${g.map(x => `${x.n ? `<h4>${esc(x.n)}</h4>` : ""}<ul>${x.k.map(k => `<li>${esc(k.t[0])}${k.t.slice(1).filter(Boolean).map(t => ` <em>${esc(t)}</em>`).join("")}</li>`).join("")}</ul>`).join("")}</details>`;
  }
  function detail(e, neuerEintrag) {
    if (!e) return;
    zu(true);
    const katId = ctx?.kat?.id || e.kategorie;
    const ziel = `#/gestalten/klassenleben/${katId}/${e.id}`;
    if (neuerEintrag && location.hash !== ziel) history.pushState({ kl: 1 }, "", ziel);
    const ab = Object.fromEntries(e.abschnitte.map(a => [a.titel, a]));
    const links = ["So geht's", "Vorlesen", "Varianten", "Tipps", "Druckvorlagen"].filter(t => ab[t]).map(t => abschnitt(ab[t])).join("") + brettHtml(e);
    const rechts = (e.kinder?.length ? `<section class="kl-kinder"><h3>Für die Kinder</h3><${e.folge ? "ol" : "ul"}>${e.kinder.map(k => `<li>${k}</li>`).join("")}</${e.folge ? "ol" : "ul"}>
        <button class="kl-tafelknopf" data-tafel>${IC.tafel}An der Tafel zeigen</button>
        ${e.kategorie === "spiele" || (e.auch || []).some(a => a[0] === "spiele") ? `<button class="kl-tafelknopf kl-blatt" data-baustein='${JSON.stringify({ typ: "klspiel", d: { spiele: [e.id] } })}'>${IC.blatt}Anleitung aufs Arbeitsblatt</button>` : ""}
        ${e.blatt ? `<button class="kl-tafelknopf kl-blatt" data-baustein='${JSON.stringify({ typ: e.blatt, d: {} })}'>${IC.blatt}Karten aufs Arbeitsblatt</button>` : ""}</section>` : "")
      + ["Wozu", "Grenzen"].filter(t => e.art !== "wissen" && ab[t]).map(t => abschnitt(ab[t])).join("")
      + e.abschnitte.filter(a => e.art !== "wissen" && !["So geht's", "Vorlesen", "Varianten", "Tipps", "Druckvorlagen", "Wozu", "Grenzen"].includes(a.titel)).map(abschnitt).join("");
    const wissenL = ["Was die Forschung zeigt", "Darauf kommt es an", "Beispiel"], wl = e.abschnitte.filter(a => wissenL.includes(a.titel)).map(abschnitt).join(""), wr = e.abschnitte.filter(a => !wissenL.includes(a.titel)).map(abschnitt).join("");
    const abc = e.abc ? `<section class="kl-ab kl-abc-liste"><h3>Das ABC</h3><div>${e.abc.map(([b, t], i) => `<span class="c${i % 5}"><b>${b}</b>${esc(t)}</span>`).join("")}</div></section>` : "";
    const el = document.createElement("div");
    el.className = "kl-pop"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", e.titel);
    el.innerHTML = `<article class="kl-box w-${e.wirkung}" style="--kl:${ctx?.kat?.farbe || "#1f8fbf"}">
      <header class="kl-box-kopf">
        <div class="kl-box-titel"><small>${esc(e.unter)}</small><h2>${esc(e.titel)}</h2><p>${esc(e.kurz)}</p></div>
        <div class="kl-box-knoepfe">
          ${hatTafel(e) ? `<button class="knopf primaer" data-tafel data-tip="Im Tafeltool zeigen (t)">${IC.tafel}Tafel</button>` : ""}
          <button class="kl-rund${istGemerkt(e) ? " an" : ""}" data-merken data-tip="${istGemerkt(e) ? "Gemerkt" : "Merken"}">${IC.merk}</button>
          <button class="kl-rund" data-link data-tip="Link kopieren">${IC.link}</button>
          <button class="kl-rund" data-zu data-tip="Schließen (Esc)" aria-label="Schließen">${IC.zu}</button>
        </div>
      </header>
      ${e.art === "wissen" ? "" : `<dl class="kl-fakten">
        <div><dt>${IC.uhr}Dauer</dt><dd>${minuten(e)}</dd></div>
        <div><dt>${IC.klasse}Klasse</dt><dd>${esc(e.klassen)}</dd></div>
        <div><dt>${IC.leute}Sozialform</dt><dd>${esc(e.sozialform)}</dd></div>
        <div><dt>${pegel(e, true)}Bewegung</dt><dd>${esc(e.bewegung)} · ${WIRKUNG[e.wirkung]}</dd></div>
        <div><dt>${IC.raum}Platz</dt><dd>${esc(e.platz)}</dd></div>
        <div class="${e.ohneMaterial ? "" : "mat"}"><dt>${IC.kiste}Material</dt><dd>${e.ohneMaterial ? "keins" : esc(e.material)}</dd></div>
      </dl>`}
      ${e.link ? `<a class="kl-extern" href="${esc(e.link.url)}" target="_blank" rel="noopener">${IC.extern}${esc(e.link.text)}</a>` : ""}
      <div class="kl-spalten">${e.art === "wissen" ? `<div>${wl}</div><div>${wr}</div>` : `<div>${links}</div><div>${rechts}</div>`}</div>
      ${abc}
      <section class="kl-ab dm-ab" data-dm-ort hidden><h3>Zum Ausdrucken</h3><div data-dm-raster></div></section>
      <footer class="kl-box-fuss">${quelleHtml(e)}${e.geaendert ? `<details><summary>Gegenüber der Vorlage geändert</summary>${e.geaendert}</details>` : ""}</footer>
    </article>`;
    document.body.append(el);
    { const p = $("[data-dm-ort]", el); window.Druckmaterial ? Druckmaterial.einbau(p, "eintrag:" + e.id) : p.remove(); }
    document.body.classList.add("kl-pop-offen");
    offen = { el, e, gepusht: neuerEintrag, katHash: `#/gestalten/klassenleben/${katId}` };
    el.addEventListener("click", ev => {
      if (ev.target === el || ev.target.closest("[data-zu]")) { zu(); return; }
      if (ev.target.closest("[data-tafel]")) { tafel(e); return; }
      const m = ev.target.closest("[data-merken]");
      if (m) { const an = window.Portal?.merkUmschalten?.(merkKey(e)); m.classList.toggle("an", !!an); m.dataset.tip = an ? "Gemerkt" : "Merken"; return; }
      const l = ev.target.closest("[data-link]");
      if (l) {
        const url = location.href.split("#")[0] + ziel;
        (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => { l.dataset.tip = "Kopiert"; l.classList.add("an"); setTimeout(() => { l.dataset.tip = "Link kopieren"; l.classList.remove("an"); }, 1600); }).catch(() => prompt("Link", url));
      }
    });
    requestAnimationFrame(() => el.classList.add("da"));
    $(".kl-box", el).focus?.();
  }
  function zu(still) {
    if (!offen) return;
    const o = offen; offen = null;
    o.el.remove(); document.body.classList.remove("kl-pop-offen");
    if (still) return;
    if (o.gepusht && history.state?.kl) { schlucken = true; history.back(); }
    else history.replaceState(null, "", o.katHash);
  }
  /* Tafel = Tafeltool (Werkzeug „Aktivierung“, js/klasse/aktiv.js); Esc führt dort zurück hierher */
  function tafel(e) {
    try { localStorage.setItem("gsp.kl.zurTafel", e.id); } catch { }
    if (offen) zu(true);
    location.hash = "#/klasse/aktiv";
  }
  addEventListener("keydown", ev => {
    if (!offen || window.Druckmaterial?.offen()) return;   // das Druckfenster liegt darüber
    if (ev.key === "Escape") { ev.preventDefault(); ev.stopImmediatePropagation(); zu(); }
    else if (ev.key === "t" && !ev.ctrlKey && !ev.metaKey && hatTafel(offen.e)) { ev.preventDefault(); ev.stopImmediatePropagation(); tafel(offen.e); }
    else if (!ev.target.closest?.(".kl-pop")) ev.stopImmediatePropagation();
  }, true);
  /* Zurück-Taste des Browsers: Karte schließen, wenn die Adresse nicht mehr passt */
  addEventListener("hashchange", () => { if (offen && !location.hash.endsWith("/" + offen.e.id)) { offen.el.remove(); offen = null; document.body.classList.remove("kl-pop-offen"); } });

  /* app.js fragt vor jedem Neuzeichnen: kam der Seitenwechsel nur vom Schließen der Karte? Dann bleibt die Seite stehen. */
  const ueberspringen = () => { const s = schlucken; schlucken = false; return s; };
  window.KLeben = { seite, ueberspringen, karte, detail: (e, kat) => { if (kat) ctx = Object.assign(ctx || {}, { kat }); detail(e, true); }, tafel };
})();
