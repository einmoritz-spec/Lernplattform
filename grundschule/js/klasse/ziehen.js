/* Klassenwerkzeug Namen ziehen: rollende Namen, ohne Wiederholung bis alle dran waren, Abwesende werden übersprungen. */
(() => {
  const { $, $$, ic, esc, einst, speichern, anwesend, klasse, ohneKlasse } = KL;
  let el, taste, rollt = false, rollT = 0, ergebnis = [];
  const E = () => einst("ziehen", { anzahl: 1, wiederholen: false, liste: true });

  /* Auswahl: erst die, die noch nicht dran waren; reicht es nicht, beginnt eine neue Runde */
  function auswahl(k, n) {
    const da = anwesend(k), zufall = l => l.map(c => [Math.random(), c]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    if (E().wiederholen) return { wahl: zufall(da).slice(0, n), runde: false };
    const schon = new Set(k.gezogen);
    const wahl = zufall(da.filter(c => !schon.has(c.id))).slice(0, n);
    let runde = false;
    if (wahl.length < n || wahl.length === 0) {
      runde = true;
      wahl.push(...zufall(da.filter(c => !wahl.includes(c))).slice(0, n - wahl.length));
    }
    return { wahl, runde };
  }
  /* weg vom Werkzeug oder neu gezeichnet: das Rollen abbrechen – niemand gilt als „dran“, den keiner gesehen hat */
  const abbrechen = () => { clearTimeout(rollT); rollt = false; };
  function ziehen() {
    const k = klasse(); if (!k || rollt) return;
    const da = anwesend(k); if (!da.length) return;
    const { wahl, runde: neueRunde } = auswahl(k, Math.min(E().anzahl, da.length));
    rollt = true;
    const karten = $$(".kw-z-name", el);
    let t = 0, schritte = 14;
    const rollen = s => {
      karten.forEach(c => { c.textContent = da[Math.floor(Math.random() * da.length)].name; c.className = "kw-z-name rollt"; void c.offsetWidth; c.classList.add("tick"); });
      if (s < schritte) { t = 35 + s * s * 1.1; rollT = setTimeout(() => rollen(s + 1), t); return; }
      ergebnis = wahl;
      if (neueRunde) k.gezogen = [];
      if (!E().wiederholen) k.gezogen.push(...wahl.map(c => c.id));
      speichern(); rollt = false; zeichne(neueRunde);
    };
    $(".kw-z-karten", el).classList.add("rollen"); $(".kw-z-karten", el).classList.remove("wartet");
    rollen(0);
  }

  function zeichne(neueRunde) {
    const k = klasse();
    if (!k || !k.kinder.length) { ohneKlasse(el, "Für das Ziehen braucht es eine Klassenliste.", "ziehen"); return; }
    const da = anwesend(k), schon = new Set(k.gezogen), e = E();
    const n = Math.min(e.anzahl, da.length || 1), dran = da.filter(c => schon.has(c.id)).length;
    el.innerHTML = `<div class="kw-werk kw-ziehen">
      <div class="kw-buehne">
        <div class="kw-z-karten n${n} ${ergebnis.length ? "" : "wartet"}">${Array.from({ length: n }, (_, i) => `<div class="kw-z-karte ${ergebnis[i] ? "voll" : ""}"><span class="kw-z-name ${ergebnis[i] ? "neu" : "leer"}">${ergebnis[i] ? esc(ergebnis[i].name) : "?"}</span></div>`).join("")}</div>
        ${neueRunde ? `<div class="kw-z-runde">Alle waren dran – neue Runde</div>` : ""}
        ${e.wiederholen || !e.liste ? "" : `<div class="kw-z-liste"><div class="kw-z-stand">${dran} von ${da.length} waren dran<button class="kw-z-da" data-tip="Wer fehlt heute? (a)">${k.kinder.length - da.length ? `${k.kinder.length - da.length} fehlen` : "alle da"}</button></div>
          <div class="kw-z-namen">${da.map(c => `<button data-id="${esc(c.id)}" class="${schon.has(c.id) ? "dran" : ""} ${ergebnis.some(x => x.id === c.id) ? "jetzt" : ""}" data-tip="${schon.has(c.id) ? "Wieder in den Topf" : "Als dran markieren"}">${esc(c.name)}</button>`).join("")}</div></div>`}
      </div>
      <div class="kw-dock">
        <div class="kw-seg" id="kwZAnz">${[1, 2, 3].map(a => `<button data-a="${a}" class="${e.anzahl === a ? "an" : ""}">${a} ${a === 1 ? "Name" : "Namen"}</button>`).join("")}</div>
        <button class="kw-knopf haupt gross" id="kwZLos" data-tip="Ziehen (Leertaste)">${ic("M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5")}Ziehen</button>
        ${e.wiederholen ? "" : `<button class="kw-rund" id="kwZNeu" data-tip="Neue Runde: alle wieder in den Topf">${ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4")}</button>`}
        <button class="kw-rund leise" id="kwZEinst" data-tip="Einstellungen">${ic(KL.ICON_EINST)}</button>
      </div></div>`;
    $("#kwZLos", el).onclick = ziehen;
    $(".kw-z-da", el)?.addEventListener("click", () => KL.anwesenheit());
    $("#kwZAnz", el).onclick = ev => { const b = ev.target.closest("button"); if (!b) return; e.anzahl = +b.dataset.a; ergebnis = []; speichern(); zeichne(); };
    $("#kwZNeu", el)?.addEventListener("click", () => { k.gezogen = []; ergebnis = []; speichern(); zeichne(); });
    $(".kw-z-namen", el)?.addEventListener("click", ev => {
      const b = ev.target.closest("[data-id]"); if (!b) return;
      const id = b.dataset.id; k.gezogen = schon.has(id) ? k.gezogen.filter(x => x !== id) : [...k.gezogen, id]; speichern(); zeichne();
    });
    $("#kwZEinst", el).onclick = ev => KL.pop(ev.currentTarget, `<div class="kw-pop-titel">Namen ziehen</div>
      <label class="kw-pop-schalter"><input type="checkbox" data-k="wiederholen" ${e.wiederholen ? "" : "checked"}><span></span>Jedes Kind erst einmal, dann neue Runde</label>
      <label class="kw-pop-schalter"><input type="checkbox" data-k="liste" ${e.liste ? "checked" : ""}><span></span>Namen unten zeigen</label>`, p => {
      p.onchange = ev2 => { const kk = ev2.target.dataset.k; if (!kk) return; e[kk] = kk === "wiederholen" ? !ev2.target.checked : ev2.target.checked; speichern(); zeichne(); };
    });
  }

  KL.werkzeug("ziehen", {
    name: "Namen ziehen", tasten: [["Leertaste", "Ziehen"]], ic: "M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5",
    zeige(seite) {
      abbrechen(); document.removeEventListener("keydown", taste);
      el = seite; ergebnis = []; zeichne();
      taste = ev => { if (ev.key === " " && KL.tastenFuer("ziehen") && !ev.target.matches("input, textarea, select, [contenteditable]")) { ev.preventDefault(); ziehen(); } };
      document.addEventListener("keydown", taste);
    },
    weg() { abbrechen(); document.removeEventListener("keydown", taste); el = null; },
  });
})();
