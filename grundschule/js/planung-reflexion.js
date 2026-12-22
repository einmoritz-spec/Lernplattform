/* Reflexion einer Stunde: Kurzreflexion (Tänzer u. a. 2020, S. 271), Reflexion nach der Empfehlung des Studienseminars Erfurt,
   Kriterienkataloge (Meyer 2004, Helmke 2007, Peschel 2002: Grade der Öffnung)
   (referendariat/reflexion-auswertung.pdf) und Beobachtungs- und Reflexionshilfen nach Kahlert (2022, S. 272–277, Module A–H). Satzanfänge wörtlich aus daten/planung-literatur.json.
   Werte in p.reflexion = { module: ["kurz","A",…], werte: { "A.3": 4, "A.1": "…" } } (js/planung.js). */
(() => {
  const L = () => window.PL;

  function gewaehlt(p, ei) {
    const r = p.reflexion ||= { module: [], werte: {} };
    if (!r.module.length) r.module = ei?.module?.length ? [...ei.module] : ["kurz"];
    return r.module;
  }
  const label = it => typeof it === "string" ? it : it.t;
  /* Kriterienkataloge aus planung-literatur.json (Meyer, Helmke, Peschel …): je { titel, kurzname, tip, quelle, seite, linkTitel, beleg, items } */
  const KATALOGE = ["meyer", "helmke", "peschel", "fauth"];
  const katalog = (LIT, id) => KATALOGE.includes(id) ? LIT[id] : null;
  const stufeText = (it, v) => `Stufe ${v}${it.stufen?.[v] ? " – " + it.stufen[v] : ""}`;

  function zeige(el, p, { LIT, ei, aendern }) {
    const { esc, IC, $, $$, sLink } = L();
    const K = LIT.kahlert, KZ = LIT.kurz, r = p.reflexion ||= { module: [], werte: {} };
    const wahl = gewaehlt(p, ei);
    const ziele = p.ziele.filter(Boolean);
    const zeichne = () => {
      el.innerHTML = `<div class="pl-r">
        <div class="pl-box pl-r-wahl"><div class="pl-e-chips">
          <button class="pl-e-chip ${wahl.includes("kurz") ? "an" : ""}" data-m="kurz">Kurz</button>
          ${LIT.seminar ? `<button class="pl-e-chip ${wahl.includes("seminar") ? "an" : ""}" data-m="seminar">Studienseminar</button>` : ""}
          ${KATALOGE.filter(id => LIT[id]).map(id => `<button class="pl-e-chip ${wahl.includes(id) ? "an" : ""}" data-m="${id}" data-tip="${esc(LIT[id].tip || LIT[id].titel)}">${esc(LIT[id].kurzname || id)}</button>`).join("")}
          ${K.module.map(m => `<button class="pl-e-chip ${wahl.includes(m.id) ? "an" : ""}" data-m="${m.id}">${m.id} · ${esc(m.name)}</button>`).join("")}
        </div><button class="pl-rund pl-r-bogen" id="prBogen" data-tip="Beobachtungsbogen drucken">${IC.bogen}</button></div>
        <div class="pl-r-raster">${wahl.map(id => id === "kurz" ? karteKurz() : id === "seminar" ? karteSeminar() : katalog(LIT, id) ? karteKatalog(id) : karte(K.module.find(m => m.id === id))).join("")}</div>
      </div>`;
    };
    const wert = k => r.werte[k];
    const zeile = (key, nr, it) => {
      const art = it.art, aus = it.aus === "lernvoraussetzungen" && wert(key) == null && (window.LernVoraussetzungen?.kurz(p) || p.lernvoraussetzungen);
      const eingabe = art === "stufe"
        ? `<span class="pl-seg pl-r-skala pl-r-stufe" data-w="${key}">${[0, 1, 2, 3, 4, 5].map(n => `<button data-n="${n}" class="${wert(key) === n ? "an" : ""}"${it.stufen?.[n] ? ` data-tip="${esc(it.stufen[n])}"` : ""}>${n}</button>`).join("")}</span><span class="pl-r-pol">${esc(it.pole || "geschlossen … offen")}</span>${wert(key) != null && wert(key) !== "" && it.stufen?.[wert(key)] ? `<div class="pl-r-stufentext">${esc(it.stufen[wert(key)])}</div>` : ""}`
        : art === "skala"
        ? `<span class="pl-seg pl-r-skala" data-w="${key}">${[5, 4, 3, 2, 1].map(n => `<button data-n="${n}" class="${wert(key) === n ? "an" : ""}">${n}</button>`).join("")}</span><span class="pl-r-pol">trifft voll zu … trifft nicht zu</span>`
        : art === "janein"
          ? `<span class="pl-seg pl-r-skala" data-w="${key}">${["ja", "nein"].map(n => `<button data-n="${n}" class="${wert(key) === n ? "an" : ""}">${n}</button>`).join("")}</span>`
          : `<div contenteditable="plaintext-only" class="pl-frei" data-t="${key}" data-leer="…">${esc(aus ? aus : (wert(key) || ""))}</div>`;
      return `<div class="pl-r-z"><span class="nr">${nr}</span><div><div class="pl-r-l">${esc(label(it))}${it.zusatz ? ` <small>${esc(it.zusatz)}</small>` : ""}${aus ? ` <em class="pl-r-aus">aus der Planung</em>` : ""}</div>${eingabe}</div></div>`;
    };
    const zieleKasten = () => ziele.length ? `<div class="pl-r-ziele"><span>Lernziele der Stunde</span><ul>${ziele.map(z => `<li>${esc(z)}</li>`).join("")}</ul></div>` : "";
    const karte = m => `<section class="pl-box pl-r-k"><h3>${esc(m.titel)}${sLink("kahlert", m.seite, "Kahlert: Beobachtungs- und Reflexionshilfen, Modul " + m.id)}</h3>
      ${m.ziele ? zieleKasten() : ""}${m.items.map((it, i) => zeile(`${m.id}.${i + 1}`, i + 1, it)).join("")}</section>`;
    const karteKurz = () => `<section class="pl-box pl-r-k"><h3>Kurzreflexion${sLink("tlgus", KZ.seite, "Leitfragen zur Rückbesinnung (Grittner in Tänzer u. a., 2020)")}</h3>
      ${KZ.items.map((it, i) => zeile(`kurz.${i + 1}`, i + 1, it)).join("")}</section>`;
    const karteSeminar = () => { const S = LIT.seminar; return S ? `<section class="pl-box pl-r-k"><h3>${esc(S.titel)}${sLink(S.quelle, S.seite, "Studienseminar Erfurt: Empfehlung zur Auswertung von Unterrichtsstunden")}</h3>
      ${zieleKasten()}${S.items.map((it, i) => zeile(`seminar.${i + 1}`, i + 1, it)).join("")}</section>` : ""; };
    const karteKatalog = id => { const M = LIT[id]; return M ? `<section class="pl-box pl-r-k"><h3>${esc(M.titel)}${sLink(M.quelle, M.seite, M.linkTitel || M.titel)}</h3>
      ${M.items.map((it, i) => zeile(`${id}.${i + 1}`, i + 1, it)).join("")}</section>` : ""; };
    zeichne();
    el.onclick = x => {
      const m = x.target.closest("[data-m]"), s = x.target.closest("[data-w] [data-n]");
      if (m) { const id = m.dataset.m; r.module = wahl.includes(id) ? wahl.filter(y => y !== id) : [...wahl, id].sort((a, b) => { const o = x => x === "kurz" ? 0 : x === "seminar" ? 1 : KATALOGE.includes(x) ? 2 + KATALOGE.indexOf(x) / 10 : 3; return o(a) - o(b) || a.localeCompare(b); }); if (!r.module.length) r.module = [id]; wahl.splice(0, wahl.length, ...r.module); aendern(); zeichne(); return; }
      if (s) { const k = s.parentElement.dataset.w, n = isNaN(+s.dataset.n) ? s.dataset.n : +s.dataset.n; r.werte[k] = r.werte[k] === n ? "" : n; aendern(); if (s.parentElement.classList.contains("pl-r-stufe")) { zeichne(); return; } $$("button", s.parentElement).forEach(b => b.classList.toggle("an", String(r.werte[k]) === b.dataset.n)); return; }
      if (x.target.closest("#prBogen")) bogen(p, LIT, wahl);
    };
    el.oninput = x => { const f = x.target.closest("[data-t]"); if (!f) return; r.werte[f.dataset.t] = f.innerText.trim(); f.closest(".pl-r-z")?.querySelector(".pl-r-aus")?.remove(); aendern(); };
  }

  /* Beobachtungsbogen: gewählte Module mit Schreiblinien, zum Mitnehmen in die Stunde (A4 hoch) */
  function bogen(p, LIT, wahl) {
    const { esc, themaVon, datumDe } = L(), t = themaVon(p);
    const zeile = (nr, it) => it.art === "stufe" ? `<div class="pl-b-z"><span>${nr}</span><div>${esc(label(it))}${it.zusatz ? ` <small>${esc(it.zusatz)}</small>` : ""}<div class="pl-b-skala">${esc((it.pole || "geschlossen … offen").split(" … ")[0])} ${[0, 1, 2, 3, 4, 5].map(n => `<i>${n}</i>`).join("")} ${esc((it.pole || "geschlossen … offen").split(" … ")[1] || "")}</div></div></div>`
      : it.art === "skala" ? `<div class="pl-b-z"><span>${nr}</span><div>${esc(label(it))}<div class="pl-b-skala">trifft voll zu ${[5, 4, 3, 2, 1].map(n => `<i>${n}</i>`).join("")} trifft nicht zu</div></div></div>`
      : it.art === "janein" ? `<div class="pl-b-z"><span>${nr}</span><div>${esc(label(it))}<div class="pl-b-skala"><i>ja</i><i>nein</i></div></div></div>`
        : `<div class="pl-b-z"><span>${nr}</span><div>${esc(label(it))}${it.zusatz ? ` <small>${esc(it.zusatz)}</small>` : ""}<div class="pl-b-linien"><i></i><i></i>${it.zusatz ? "<i></i>" : ""}</div></div></div>`;
    const teile = wahl.map(id => {
      if (id === "kurz") return `<section><h2>Kurzreflexion</h2>${LIT.kurz.items.map((it, i) => zeile(i + 1, it)).join("")}<div class="pl-b-q">Tänzer u. a. (2020), S. ${LIT.kurz.seite}</div></section>`;
      const kt = katalog(LIT, id);
      if (kt) return `<section><h2>${esc(kt.titel)}</h2>${kt.items.map((it, i) => zeile(i + 1, it)).join("")}<div class="pl-b-q">${esc(kt.beleg || "")}, S. ${esc(kt.seite)}</div></section>`;
      if (id === "seminar" && LIT.seminar) return `<section><h2>${esc(LIT.seminar.titel)}</h2>${LIT.seminar.items.map((it, i) => zeile(i + 1, it)).join("")}<div class="pl-b-q">Staatliches Studienseminar Erfurt · ${esc(LIT.seminar.dauer || "")}</div></section>`;
      const m = LIT.kahlert.module.find(x => x.id === id);
      return `<section><h2>${esc(m.titel)}</h2>${m.items.map((it, i) => zeile(i + 1, it)).join("")}<div class="pl-b-q">Kahlert (2022), S. ${esc(m.seite)}</div></section>`;
    }).join("");
    L().druckeHtml(`<div class="pl-b"><header><b>Beobachtung und Reflexion</b><span>${esc([p.titel || t?.titel || "", window.PlanKlassen?.anzeige(p, true) || (p.klasse ? "Klasse " + p.klasse : ""), datumDe(p.datum)].filter(Boolean).join(" · "))}</span></header>${teile}</div>`, true);
  }

  /* Für die Übersichts-PDF der Stunde: nur beantwortete Punkte */
  function druckZusammenfassung(p, LIT) {
    if (!LIT || !p.reflexion) return "";
    const { esc } = L(), w = p.reflexion.werte || {};
    const teil = (titel, items, pre) => {
      const z = items.map((it, i) => [it, w[`${pre}.${i + 1}`] ?? (it.aus === "lernvoraussetzungen" ? (window.LernVoraussetzungen?.kurz(p) || p.lernvoraussetzungen) : "")]).filter(([, v]) => v !== "" && v != null);
      return z.length ? `<div class="pl-u-ref"><h3>${esc(titel)}</h3><dl class="pl-u-dl">${z.map(([it, v]) => `<dt>${esc(label(it))}</dt><dd>${esc(it.art === "skala" ? v + " von 5" : it.art === "stufe" ? stufeText(it, v) : v)}</dd>`).join("")}</dl></div>` : "";
    };
    const inhalt = (p.reflexion.module || []).map(id => id === "kurz" ? teil("Kurzreflexion", LIT.kurz.items, "kurz") : id === "seminar" ? (LIT.seminar ? teil(LIT.seminar.titel, LIT.seminar.items, "seminar") : "") : katalog(LIT, id) ? teil(LIT[id].titel, LIT[id].items, id) : (m => m ? teil(m.titel, m.items, m.id) : "")(LIT.kahlert.module.find(x => x.id === id))).join("");
    return inhalt ? `<section class="pl-u-k"><h2>Reflexion</h2>${inhalt}</section>` : "";
  }

  window.PlanungReflexion = { zeige, druckZusammenfassung, KATALOGE, stufeText };
})();
