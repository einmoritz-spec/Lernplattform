/* Pflanzenfinder: Pflanzentabellen eines Themas (z. B. Bienenfreundlich gärtnern, BMLEH-Lexikon) als Blühkalender
   mit Filtern statt langer Tabellen. Platzhalter aus tools/build.py (:::pflanzenfinder … :::):
     <div class="pflanzenfinder"><script type="application/json">{ gruppen:[{t,beleg,intro}], pflanzen:[…] }</script></div>
   Pflanze: n Name, l Latein, g Gruppe, p/k Pollen/Nektar (Punkte 0–4), b [von, bis] Monat, bt Blütezeit (Wortlaut),
   li [Sonne, Halbschatten, Schatten], t Topf, h Hinweis (HTML), sp Spezialisten, fuss Hinweis zu *.
   Die Originaltabelle gibt es als Pop-up (Knopf „Tabelle“). Merkliste: localStorage gsp.pflanzenfinder.auswahl */
window.Pflanzenfinder = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss");
const ohneTags = s => String(s || "").replace(/<[^>]+>/g, "");
const MON = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const MON_LANG = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const LICHT = ["Sonne", "Halbschatten", "Schatten"];
const KURZ = { "Pflanzen für spezialisierte Wildbienen": "Für Spezialisten" };
const SPEICHER = "gsp.pflanzenfinder.auswahl";
const IC = {
  suche: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  tabelle: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/></svg>',
  stern: '<svg viewBox="0 0 24 24"><path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
  pfeil: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  warn: '<svg viewBox="0 0 24 24"><path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2v.1"/></svg>',
  biene: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="14" rx="4.2" ry="5.6"/><path d="M8.1 12h7.8M8 15.4h8M10.2 8.7 8 5.5M13.8 8.7 16 5.5"/><path d="M8.3 11C5 9.5 3.5 10.6 4 12.4s2.8 1.5 4.3.4M15.7 11c3.3-1.5 4.8-.4 4.3 1.4s-2.8 1.5-4.3.4"/></svg>',
  /* Licht: Sonne, Halbschatten (halb gefüllt), Schatten (Wolke) */
  l0: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>',
  l1: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a7.5 7.5 0 0 0 0 15z" fill="currentColor"/></svg>',
  l2: '<svg viewBox="0 0 24 24"><path d="M7 18.5h10.2a3.8 3.8 0 0 0 .5-7.6 5.6 5.6 0 0 0-10.9 1.2A3.2 3.2 0 0 0 7 18.5z"/></svg>',
  topf: '<svg viewBox="0 0 24 24"><path d="M5.5 12h13l-1.6 8.5H7.1z"/><path d="M4.5 12h15M12 12V8.5M12 8.5c0-2.6 1.6-4.4 4.6-4.6-.1 2.9-1.9 4.6-4.6 4.6zM12 10c0-2-1.3-3.5-3.8-3.6.1 2.3 1.5 3.6 3.8 3.6z"/></svg>',
};

let auswahl;
try { auswahl = new Set(JSON.parse(localStorage.getItem(SPEICHER) || "[]")); } catch { auswahl = new Set(); }
const merken = () => { try { localStorage.setItem(SPEICHER, JSON.stringify([...auswahl])); } catch {} };

const punkte = (z, titel) => `<span class="pf-pkt" title="${titel}: ${z} von 4">${[0, 1, 2, 3].map(i => `<i${i < z ? ' class="an"' : ""}></i>`).join("")}</span>`;
const lichtIc = li => `<span class="pf-licht" title="${LICHT.filter((_, i) => li[i]).join(", ")}">${li.map((x, i) => `<i class="${x ? "an" : ""}">${IC["l" + i]}</i>`).join("")}</span>`;
const bluehtIn = (p, m) => m >= p.b[0] && m <= p.b[1];
const sortName = p => norm(p.n.replace(/^\(.*?\)\s*/, ""));
const nameHtml = p => { const m = p.n.match(/^(\(.*?\))\s*(.*)$/); return m ? `<span class="pf-vor">${esc(m[1])}</span> ${esc(m[2])}` : esc(p.n); };

function init(el) {
  if (el._pf) return; el._pf = true;
  let d;
  try { d = JSON.parse(el.querySelector('script[type="application/json"]').textContent); } catch (e) { console.error(e); return; }
  const P = d.pflanzen.map((p, i) => ({ ...p, i, id: norm(p.n + " " + p.l).replace(/[^a-z0-9]+/g, "-"),
    such: norm([p.n, p.l, ohneTags(p.h), p.sp.join(" "), d.gruppen[p.g]?.t].join(" ")) }));
  const jetzt = new Date().getMonth() + 1;
  const Z = { q: "", g: -1, licht: -1, topf: false, pol: false, nek: false, mon: new Set(), nurAuswahl: false, sort: "name", offen: null };

  el.innerHTML = `<div class="pf-rahmen">
    <div class="pf-leiste">
      <label class="pf-suche">${IC.suche}<input type="search" placeholder="Pflanze, Biene, Standort …" aria-label="Pflanze suchen"></label>
      <div class="pf-seg pf-gruppen"></div>
      <button class="pf-tab-knopf" type="button" data-tip="Als Tabelle anzeigen">${IC.tabelle}<span>Tabelle</span></button>
    </div>
    <div class="pf-leiste pf-filter">
      <div class="pf-seg pf-lichtwahl">${LICHT.map((t, i) => `<button type="button" data-l="${i}">${IC["l" + i]}<span>${t}</span></button>`).join("")}</div>
      <button class="pf-chip" type="button" data-f="topf">${IC.topf}<span>Topf und Kübel</span></button>
      <span class="pf-trenn"></span>
      <button class="pf-chip" type="button" data-f="pol"><span>Pollen</span>${punkte(3, "mindestens")}</button>
      <button class="pf-chip" type="button" data-f="nek"><span>Nektar</span>${punkte(3, "mindestens")}</button>
      <span class="pf-trenn"></span>
      <button class="pf-chip pf-merk" type="button" data-f="auswahl">${IC.stern}<span>Auswahl</span><b></b></button>
      <span class="pf-zahl"></span>
      <label class="pf-sort"><select aria-label="Sortieren">
        <option value="name">A–Z</option><option value="bluete">Blühbeginn</option><option value="pol">Pollen</option><option value="nek">Nektar</option>
      </select>${IC.pfeil}</label>
    </div>
    <div class="pf-intro" hidden></div>
    <div class="pf-scroll">
      <div class="pf-kopf">
        <div class="pf-k-name"><button class="pf-reset" type="button" hidden>Filter zurücksetzen</button></div>
        <div class="pf-k-pn"><span>Pollen</span><span>Nektar</span></div>
        <div class="pf-kal pf-monate">${MON.map((m, i) => `<button type="button" class="pf-mon${i + 1 === jetzt ? " jetzt" : ""}" data-m="${i + 1}" title="${MON_LANG[i]}: was blüht?"><span class="pf-hist"><i></i></span><b>${m}</b></button>`).join("")}</div>
        <div class="pf-k-licht">Licht</div><div class="pf-k-topf" title="Topf und Kübel">${IC.topf}</div><div class="pf-k-hinw">Hinweis</div>
      </div>
      <div class="pf-liste"></div>
    </div>
  </div>`;
  const $ = s => el.querySelector(s), $$ = s => [...el.querySelectorAll(s)];
  const liste = $(".pf-liste");

  /* Gruppen */
  const gZahl = d.gruppen.map((_, g) => P.filter(p => p.g === g).length);
  $(".pf-gruppen").innerHTML = `<button type="button" data-g="-1" class="an">Alle <small>${P.length}</small></button>` +
    d.gruppen.map((g, i) => `<button type="button" data-g="${i}" title="${esc(g.t)}"><i class="pf-dot g${i}"></i>${esc(KURZ[g.t] || g.t)} <small>${gZahl[i]}</small></button>`).join("");

  function gefiltert() {
    const q = norm(Z.q).split(/\s+/).filter(Boolean);
    const l = P.filter(p => (Z.g < 0 || p.g === Z.g)
      && (Z.licht < 0 || p.li[Z.licht]) && (!Z.topf || p.t) && (!Z.pol || p.p >= 3) && (!Z.nek || p.k >= 3)
      && (!Z.nurAuswahl || auswahl.has(p.id))
      && (!Z.mon.size || [...Z.mon].some(m => bluehtIn(p, m)))
      && q.every(w => p.such.includes(w)));
    const S = { name: (a, b) => sortName(a).localeCompare(sortName(b), "de"),
      bluete: (a, b) => a.b[0] - b.b[0] || a.b[1] - b.b[1] || S.name(a, b),
      pol: (a, b) => b.p - a.p || b.k - a.k || S.name(a, b), nek: (a, b) => b.k - a.k || b.p - a.p || S.name(a, b) };
    return l.sort(S[Z.sort]);
  }

  function zeile(p) {
    const an = auswahl.has(p.id), off = Z.offen === p.id;
    const bar = `<span class="pf-bar g${p.g}${/sortenabh/i.test(p.bt) ? " vage" : ""}" style="grid-column:${p.b[0]}/${p.b[1] + 1}" title="Blütezeit: ${esc(p.bt)}"></span>`;
    return `<div class="pf-z${off ? " offen" : ""}${an ? " gew" : ""}" data-id="${p.id}">
      <button class="pf-stern" type="button" aria-label="${an ? "Aus der Auswahl nehmen" : "Zur Auswahl"}" data-tip="${an ? "Aus der Auswahl nehmen" : "Zur Auswahl"}">${IC.stern}</button>
      <div class="pf-name"><b>${nameHtml(p)}</b><i>${esc(p.l)}</i>${p.fuss ? `<span class="pf-w" title="Hinweis beachten">${IC.warn}</span>` : ""}${p.sp.length ? `<span class="pf-spz" title="Spezialisierte Wildbienen: ${esc(p.sp.join(", "))}">${IC.biene}</span>` : ""}</div>
      <div class="pf-pn">${punkte(p.p, "Pollen")}${punkte(p.k, "Nektar")}</div>
      <div class="pf-kal">${bar}</div>
      ${lichtIc(p.li)}
      <div class="pf-topf">${p.t ? `<i title="Für Topf oder Kübel geeignet">${IC.topf}</i>` : ""}</div>
      <div class="pf-hinw">${ohneTags(p.h)}</div>
      ${off ? detail(p) : ""}
    </div>`;
  }

  function detail(p) {
    const g = d.gruppen[p.g];
    return `<div class="pf-detail">
      <div class="pf-d-text">
        <p>${p.h}</p>
        ${p.sp.length ? `<div class="pf-d-spz"><span>${IC.biene}Spezialisierte Wildbienen</span>${p.sp.map(s => `<em>${esc(s)}</em>`).join("")}</div>` : ""}
        ${p.fuss ? `<div class="pf-d-warn">${IC.warn}<span>${p.fuss}</span></div>` : ""}
      </div>
      <div class="pf-d-meta"><span><b>Blütezeit</b> ${esc(p.bt)}</span><span><b>Licht</b> ${LICHT.filter((_, i) => p.li[i]).join(", ")}</span>
        <span><b>Topf</b> ${p.t ? "geeignet" : "–"}</span><span><b>${esc(g.t)}</b> <span class="pf-beleg">${g.beleg}</span></span></div>
    </div>`;
  }

  function zeichnen() {
    const l = gefiltert();
    liste.innerHTML = l.length ? l.map(zeile).join("")
      : `<div class="pf-nix">Keine Pflanze passt zu diesen Filtern.<button type="button" class="pf-reset2">Filter zurücksetzen</button></div>`;
    /* Blühkalender: wie viele der gezeigten Pflanzen blühen je Monat – in der Auswahl mit Lücken von März bis Oktober */
    const zahl = MON.map((_, i) => l.filter(p => bluehtIn(p, i + 1)).length), max = Math.max(1, ...zahl);
    $$(".pf-mon").forEach((b, i) => {
      const m = i + 1, z = zahl[i];
      b.querySelector(".pf-hist i").style.height = (z ? 3 + 23 * z / max : 0) + "px";
      b.classList.toggle("an", Z.mon.has(m));
      b.classList.toggle("luecke", Z.nurAuswahl && l.length > 0 && !z && m >= 3 && m <= 10);
      b.title = `${MON_LANG[i]}: ${z} ${z === 1 ? "Pflanze blüht" : "Pflanzen blühen"}` + (Z.nurAuswahl && !z && m >= 3 && m <= 10 ? " – Lücke in der Auswahl" : "") + "\nKlicken: nur diese zeigen";
    });
    $(".pf-zahl").textContent = l.length === P.length ? `${P.length} Pflanzen` : `${l.length} von ${P.length}`;
    $(".pf-merk b").textContent = auswahl.size || "";
    $(".pf-merk").hidden = !auswahl.size && !Z.nurAuswahl;
    const aktiv = Z.q || Z.g >= 0 || Z.licht >= 0 || Z.topf || Z.pol || Z.nek || Z.mon.size || Z.nurAuswahl;
    $(".pf-reset").hidden = !aktiv;
    const g = d.gruppen[Z.g];
    $(".pf-intro").hidden = !g;
    if (g) $(".pf-intro").innerHTML = `<p>${g.intro}</p><span class="pf-beleg">${g.beleg}</span>`;
    el._liste = l;
  }

  function zurueck() {
    Object.assign(Z, { q: "", g: -1, licht: -1, topf: false, pol: false, nek: false, nurAuswahl: false }); Z.mon.clear();
    $(".pf-suche input").value = "";
    $$(".pf-gruppen button").forEach(b => b.classList.toggle("an", b.dataset.g === "-1"));
    $$(".pf-lichtwahl button, .pf-chip").forEach(b => b.classList.remove("an"));
    zeichnen();
  }

  /* Bedienung */
  let warte;
  $(".pf-suche input").addEventListener("input", e => { clearTimeout(warte); warte = setTimeout(() => { Z.q = e.target.value; zeichnen(); }, 90); });
  $(".pf-sort select").addEventListener("change", e => { Z.sort = e.target.value; zeichnen(); });
  el.addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t || !el.contains(t)) {
      const z = e.target.closest(".pf-z");
      if (z && !e.target.closest("a, .pf-detail")) { Z.offen = Z.offen === z.dataset.id ? null : z.dataset.id; zeichnen(); }
      return;
    }
    if (t.dataset.g !== undefined) { Z.g = +t.dataset.g; $$(".pf-gruppen button").forEach(b => b.classList.toggle("an", b === t)); }
    else if (t.dataset.l !== undefined) { const l = +t.dataset.l; Z.licht = Z.licht === l ? -1 : l; $$(".pf-lichtwahl button").forEach(b => b.classList.toggle("an", +b.dataset.l === Z.licht)); }
    else if (t.dataset.f) { const k = { topf: "topf", pol: "pol", nek: "nek", auswahl: "nurAuswahl" }[t.dataset.f]; Z[k] = !Z[k]; t.classList.toggle("an", Z[k]); }
    else if (t.dataset.m) { const m = +t.dataset.m; Z.mon.has(m) ? Z.mon.delete(m) : Z.mon.add(m); }
    else if (t.matches(".pf-stern")) { const id = t.closest(".pf-z").dataset.id; auswahl.has(id) ? auswahl.delete(id) : auswahl.add(id); merken(); if (!auswahl.size) { Z.nurAuswahl = false; $(".pf-merk").classList.remove("an"); } }
    else if (t.matches(".pf-reset, .pf-reset2")) { zurueck(); return; }
    else if (t.matches(".pf-tab-knopf")) { tabelle(d, el._liste, P.length); return; }
    else return;
    zeichnen();
  });
  /* Beim Überfahren einer Zeile die Blühmonate im Kalenderkopf hervorheben */
  liste.addEventListener("mouseover", e => {
    const z = e.target.closest(".pf-z"); const p = z && P.find(x => x.id === z.dataset.id);
    $$(".pf-mon").forEach((b, i) => b.classList.toggle("hl", !!p && bluehtIn(p, i + 1)));
  });
  liste.addEventListener("mouseleave", () => $$(".pf-mon.hl").forEach(b => b.classList.remove("hl")));
  zeichnen();
}

/* Pop-up: die gefilterten Pflanzen als Tabelle im Wortlaut der Quelle, je Gruppe */
function tabelle(d, l, gesamt) {
  const alt = document.querySelector(".pf-pop"); alt?.remove();
  const pk = z => "●".repeat(z) + "○".repeat(4 - z);
  const teile = d.gruppen.map((g, gi) => {
    const zl = l.filter(p => p.g === gi); if (!zl.length) return "";
    const fuss = [...new Set(zl.filter(p => p.fuss).map(p => `<p class="pf-fuss">Hinweis zu * (${esc(p.n)}): ${p.fuss}</p>`))].join("");
    return `<h4>${esc(g.t)} <span class="pf-beleg">${g.beleg}</span></h4>
      <table class="tab"><thead><tr><th>Pflanze</th><th>Pollen</th><th>Nektar</th><th>Blütezeit</th><th>Licht</th><th>Topf</th><th>Hinweis</th></tr></thead><tbody>` +
      zl.map(p => `<tr><td><strong>${esc(p.n)}</strong> <em>${esc(p.l)}</em></td><td class="pf-tp">${pk(p.p)}</td><td class="pf-tp">${pk(p.k)}</td><td>${esc(p.bt)}</td>` +
        `<td>${LICHT.filter((_, i) => p.li[i]).join(", ")}</td><td>${p.t ? "ja" : ""}</td><td>${p.h}${p.sp.length ? ` Spezialisten: ${esc(p.sp.join(", "))}.` : ""}${p.fuss ? "*" : ""}</td></tr>`).join("") +
      `</tbody></table>${fuss}`;
  }).join("");
  const pop = document.createElement("div");
  pop.className = "pf-pop";
  pop.innerHTML = `<div class="pf-pop-fenster" role="dialog" aria-label="Pflanzenlexikon als Tabelle">
    <div class="pf-pop-kopf"><b>Pflanzenlexikon</b><span>${l.length === gesamt ? `${gesamt} Pflanzen` : `${l.length} von ${gesamt} Pflanzen (gefiltert)`}</span>
      <button type="button" class="pf-pop-zu" aria-label="Schließen" data-tip="Schließen (Esc)">${IC.zu}</button></div>
    <div class="pf-pop-inhalt text">${teile || '<p class="pf-nix">Keine Pflanzen.</p>'}</div></div>`;
  document.body.appendChild(pop);
  const zu = () => { pop.remove(); document.removeEventListener("keydown", taste, true); };
  const taste = e => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); zu(); } };
  document.addEventListener("keydown", taste, true);
  pop.addEventListener("click", e => { if (e.target === pop || e.target.closest(".pf-pop-zu")) zu(); });
}

new MutationObserver(m => {
  for (const x of m) for (const n of x.addedNodes) if (n.nodeType === 1) {
    if (n.matches?.(".pflanzenfinder")) init(n);
    n.querySelectorAll?.(".pflanzenfinder").forEach(init);
  }
}).observe(document.body, { childList: true, subtree: true });
document.querySelectorAll(".pflanzenfinder").forEach(init);
return { init };
})();
