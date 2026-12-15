/* Klassenwerkzeug Namen ziehen: rollende Namen, ohne Wiederholung bis alle dran waren, Abwesende werden übersprungen. */
(() => {
  const { $, $$, ic, esc, einst, speichern, anwesend, klasse, ohneKlasse } = KL;
  let el, taste, rollt = false, ergebnis = [];
  const E = () => einst("ziehen", { anzahl: 1, wiederholen: false });

  /* Auswahl: erst die, die noch nicht dran waren; reicht es nicht, beginnt eine neue Runde */
  function auswahl(k, n) {
    const da = anwesend(k), zufall = l => l.map(c => [Math.random(), c]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    if (E().wiederholen) return { wahl: zufall(da).slice(0, n), runde: false };
    const schon = new Set(k.gezogen);
    const wahl = zufall(da.filter(c => !schon.has(c.id))).slice(0, n);
    let runde = false;
    if (wahl.length < n || wahl.length === 0) {
      runde = true; k.gezogen = [];
      wahl.push(...zufall(da.filter(c => !wahl.includes(c))).slice(0, n - wahl.length));
    }
    return { wahl, runde };
  }
  function ziehen() {
    const k = klasse(); if (!k || rollt) return;
    const da = anwesend(k); if (!da.length) return;
    const { wahl, runde: neueRunde } = auswahl(k, Math.min(E().anzahl, da.length));
    rollt = true;
    const karten = $$(".kw-z-name", el);
    let t = 0, schritte = 14;
    const rollen = s => {
      karten.forEach(c => { c.textContent = da[Math.floor(Math.random() * da.length)].name; c.classList.add("rollt"); });
      if (s < schritte) { t = 35 + s * s * 1.1; setTimeout(() => rollen(s + 1), t); return; }
      ergebnis = wahl;
      if (!E().wiederholen) k.gezogen.push(...wahl.map(c => c.id));
      speichern(); rollt = false; zeichne(neueRunde);
    };
    $(".kw-z-buehne", el).classList.add("rollen");
    rollen(0);
  }

  function zeichne(neueRunde) {
    const k = klasse();
    if (!k || !k.kinder.length) { ohneKlasse(el, "Für das Ziehen braucht es eine Klassenliste."); return; }
    const da = anwesend(k), schon = new Set(k.gezogen), e = E();
    const n = Math.min(e.anzahl, da.length || 1);
    el.innerHTML = `<div class="kw-ziehen">
      <div class="kw-z-buehne n${n}">${Array.from({ length: n }, (_, i) => `<div class="kw-z-karte"><span class="kw-z-name ${ergebnis[i] ? "neu" : "leer"}">${ergebnis[i] ? esc(ergebnis[i].name) : "?"}</span></div>`).join("")}</div>
      <div class="kw-z-bedien">
        <div class="kw-seg" id="kwZAnz">${[1, 2, 3].map(a => `<button data-a="${a}" class="${e.anzahl === a ? "an" : ""}">${a} ${a === 1 ? "Name" : "Namen"}</button>`).join("")}</div>
        <button class="kw-knopf haupt gross" id="kwZLos">${ic("M4 4h5l10 10-5 5L4 9zM7.5 7.5h.1")}Ziehen</button>
        <button class="kw-rund ${e.wiederholen ? "an" : ""}" id="kwZWdh" data-tip="${e.wiederholen ? "Mit Wiederholung" : "Ohne Wiederholung, bis alle dran waren"}">${ic("M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4")}</button>
        <button class="kw-rund" id="kwZNeu" data-tip="Neue Runde">${ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4")}</button>
      </div>
      ${neueRunde ? `<div class="kw-z-runde">Neue Runde</div>` : ""}
      ${e.wiederholen ? "" : `<div class="kw-z-liste">${da.map(c => `<span class="${schon.has(c.id) ? "dran" : ""}">${esc(c.name)}</span>`).join("")}</div>`}
    </div>`;
    $("#kwZLos", el).onclick = ziehen;
    $("#kwZAnz", el).onclick = ev => { const b = ev.target.closest("button"); if (!b) return; e.anzahl = +b.dataset.a; ergebnis = []; speichern(); zeichne(); };
    $("#kwZWdh", el).onclick = () => { e.wiederholen = !e.wiederholen; speichern(); zeichne(); };
    $("#kwZNeu", el).onclick = () => { k.gezogen = []; ergebnis = []; speichern(); zeichne(); };
  }

  KL.werkzeug("ziehen", {
    name: "Namen ziehen",
    zeige(seite) {
      el = seite; ergebnis = []; zeichne();
      taste = ev => { if (ev.key === " " && !ev.target.matches("input, textarea, select, [contenteditable]")) { ev.preventDefault(); ziehen(); } };
      document.addEventListener("keydown", taste);
    },
    weg() { document.removeEventListener("keydown", taste); el = null; },
  });
})();
