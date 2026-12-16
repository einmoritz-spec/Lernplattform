/* Klassenwerkzeug Timer: Zifferblatt wie ein Time Timer (Restzeit als Fläche, feine Skala, Ziehgriff) + große Ziffern, Stoppuhr.
   Zustand liegt in KL.T, damit der Timer beim Seitenwechsel weiterläuft (Chip in der Kopfzeile, im Vollbild kleine Uhr oben rechts). */
(() => {
  const { $, $$, ic, T, zeit, einst, speichern, gong } = KL;
  const SKALEN = [5, 10, 15, 20, 30, 45, 60, 90, 120];
  const VOR = [1, 2, 3, 5, 10, 15, 20, 30, 45, 60];
  const FARBEN = { blau: ["Blau", "#3d7be0"], rot: ["Rot", "#e2574a"], gruen: ["Grün", "#2f9e66"], lila: ["Lila", "#8a5fd6"], orange: ["Orange", "#e98a1f"] };
  let el, hoerer, taste, ziehSkala = 0;
  const E = () => einst("timer", { ton: true, dauer: 5, farbe: "blau", ziffern: true, warnen: true });

  const skala = () => ziehSkala || SKALEN.find(s => s * 60e3 >= T.dauer) || 120;
  /* Maße im 240er-Raster: Rand 116, Zahlenring 101, Striche 86–92, Spur/Fläche 80 */
  const C = 120, R_FL = 80, R_ST = 86;
  const pt = (r, a) => { a = (a - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  const f1 = n => n.toFixed(2);
  /* Kreisausschnitt von a0 bis a1 (Anteile, 0 = oben, im Uhrzeigersinn) */
  function teil(a0, a1, kl, r = R_FL) {
    if (a1 - a0 <= 0.0005) return "";
    if (a0 <= 0 && a1 >= .9995) return `<circle cx="${C}" cy="${C}" r="${r}" class="${kl}"/>`;
    const [x0, y0] = pt(r, a0 * 360), [x1, y1] = pt(r, Math.min(.9999, a1) * 360);
    return `<path class="${kl}" d="M${C} ${C}L${f1(x0)} ${f1(y0)}A${r} ${r} 0 ${a1 - a0 > .5 ? 1 : 0} 1 ${f1(x1)} ${f1(y1)}Z"/>`;
  }
  function sektor(anteil, r = R_FL) {
    if (anteil <= 0.0005) return "";
    if (anteil >= .9995) return `<circle cx="${C}" cy="${C}" r="${r}" class="kw-t-rest"/>`;
    const [x, y] = pt(r, anteil * 360);
    return `<path class="kw-t-rest" d="M${C} ${C}L${C} ${C - r}A${r} ${r} 0 ${anteil > .5 ? 1 : 0} 1 ${f1(x)} ${f1(y)}Z"/>`;
  }
  /* Skala: Zahlen alle L Minuten (höchstens 15), Striche je Minute und feiner (höchstens 120) */
  function skalaSvg(minuten, sekundenSkala) {
    const n = sekundenSkala ? 60 : minuten;
    const L = sekundenSkala ? 5 : [1, 2, 5, 10, 15, 30].find(l => n % l === 0 && n / l <= 15);
    const fein = sekundenSkala ? 1 : [10, 15, 30, 60, 120, 300].find(m => minuten * 60 / m <= 120); // Sekunden
    const gesamt = sekundenSkala ? 60 : minuten * 60;
    let striche = "", zahlen = "";
    for (let s = 0; s < gesamt; s += fein) {
      const a = s / gesamt * 360, einheit = sekundenSkala ? s : s / 60;
      const art = einheit % L === 0 ? "gross" : (!sekundenSkala && s % 60 === 0) ? "mittel" : "klein";
      const [x1, y1] = pt(R_ST, a), [x2, y2] = pt(R_ST + (art === "gross" ? 8 : art === "mittel" ? 6 : 3.5), a);
      striche += `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" class="${art}"/>`;
    }
    for (let v = 0; v < n; v += L) { const [x, y] = pt(104.5, v / n * 360); zahlen += `<text x="${f1(x)}" y="${f1(y)}" dy=".35em">${v}</text>`; }
    return `<g class="kw-t-striche">${striche}</g><g class="kw-t-zahlen">${zahlen}</g>`;
  }
  /* Warnzonen am Ende: gelb (letzte 25 %, 30 s bis 5 min), rot (letzte 10 %, 15 s bis 2 min) */
  const zonen = () => { const rot = Math.min(120e3, Math.max(15e3, T.dauer * .1)); return { rot, gelb: Math.max(rot + 10e3, Math.min(300e3, Math.max(30e3, T.dauer * .25))) }; };
  function zone() {
    if (T.modus !== "ab" || !E().warnen || T.fertig || (!T.laeuft && T.rest === T.dauer)) return "";
    const z = zonen(), r = restMs(); return r <= z.rot ? "rot" : r <= z.gelb ? "gelb" : "";
  }
  function restMs() { return T.laeuft || T.fertig || T.rest !== T.dauer ? T.rest : T.dauer; }
  /* Zeiger an der Kante der Fläche: schlank, mit Gegengewicht; zum Einstellen ein kleiner Griff am Rand */
  function zeiger(grad, griff) {
    const [x, y] = pt(R_FL - 1, grad), [gx, gy] = pt(-12, grad);
    return `<line x1="${f1(gx)}" y1="${f1(gy)}" x2="${f1(x)}" y2="${f1(y)}" class="kw-t-zeiger"/>`
      + (griff ? `<circle cx="${f1(pt(R_FL, grad)[0])}" cy="${f1(pt(R_FL, grad)[1])}" r="6.5" class="kw-t-griff"/>` : "");
  }
  function scheibe() {
    const ab = T.modus === "ab", max = skala();
    let innen = "";
    if (ab) {
      const anteil = Math.min(1, restMs() / (max * 60e3));
      /* erst wenn die Zeit in der gelben Zone ist: Restfläche innen geteilt in Gelb und (letzter Teil) Rot */
      const zn = zone(), g = max * 60e3;
      if (zn) { const z = zonen(); innen = teil(0, Math.min(anteil, z.rot / g), "kw-t-rest rot") + teil(z.rot / g, anteil, "kw-t-rest gelb"); }
      else innen = sektor(anteil);
      innen += T.fertig ? "" : zeiger(anteil * 360, !T.laeuft);
    } else {
      const s = (T.gelaufen / 1000) % 60;
      innen = sektor(s / 60) + zeiger(s * 6, false);
    }
    const zn = zone();
    return `<svg viewBox="0 0 240 240" class="${T.fertig ? "fertig" : ""} ${zn ? "zone-" + zn : ""}" role="img" aria-label="Zifferblatt">
      <defs>
        <radialGradient id="kwTVerlauf" cx="50%" cy="50%" r="50%"><stop offset="0" class="kw-t-v1"/><stop offset="1" class="kw-t-v2"/></radialGradient>
        <radialGradient id="kwTSpur" cx="50%" cy="50%" r="50%"><stop offset=".86" class="kw-t-s1"/><stop offset="1" class="kw-t-s2"/></radialGradient>
        <linearGradient id="kwTRand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="kw-t-r1"/><stop offset="1" class="kw-t-r2"/></linearGradient>
        <radialGradient id="kwTGelb" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f9d982"/><stop offset="1" stop-color="#f2b52b"/></radialGradient>
        <radialGradient id="kwTRot" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f7a092"/><stop offset="1" stop-color="#ec5a48"/></radialGradient>
        <radialGradient id="kwTKappe" cx="40%" cy="35%" r="70%"><stop offset="0" class="kw-t-k1"/><stop offset="1" class="kw-t-k2"/></radialGradient>
      </defs>
      <circle cx="${C}" cy="${C}" r="117" class="kw-t-rand"/>
      <circle cx="${C}" cy="${C}" r="113" class="kw-t-gesicht"/>
      <circle cx="${C}" cy="${C}" r="${R_FL}" class="kw-t-spur"/>${innen}
      ${skalaSvg(max, !ab)}
      <circle cx="${C}" cy="${C}" r="7" class="kw-t-kappe"/><circle cx="${C}" cy="${C}" r="2.2" class="kw-t-kappe-punkt"/></svg>`;
  }
  const ziffern = () => T.fertig ? "0:00" : zeit(T.modus === "ab" ? restMs() : T.gelaufen);
  function info() {
    if (T.modus !== "ab") return T.laeuft || !T.gelaufen ? "" : "angehalten";
    if (T.fertig) return "Zeit ist um!";
    if (T.laeuft) return "bis " + new Date(T.ende + 500).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }) + " Uhr";
    return T.rest !== T.dauer ? "pausiert" : "";
  }

  function zeichne() {
    if (!el) return;
    $(".kw-t-uhr", el).innerHTML = scheibe();
    const z = $(".kw-t-zahl", el); if (z && !z.querySelector("input")) z.textContent = ziffern();
    z?.classList.toggle("fertig", T.fertig);
    const i = $(".kw-t-info", el); i.textContent = info(); i.classList.toggle("fertig", T.fertig);
    const s = $("#kwTStart", el);
    s.innerHTML = T.fertig ? ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4") + "Neu"
      : T.laeuft ? ic('<rect x="6.5" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/>') + "Pause"
      : ic('<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>') + (T.rest !== T.dauer || T.gelaufen ? "Weiter" : "Start");
    $$(".kw-t-vor button", el).forEach(b => b.classList.toggle("an", T.modus === "ab" && +b.dataset.m * 60e3 === T.dauer));
    $$(".kw-t-modus button", el).forEach(b => b.classList.toggle("an", b.dataset.modus === T.modus));
    const w = el.querySelector(".kw-timer");
    w.classList.toggle("stoppuhr", T.modus === "auf"); w.classList.toggle("laeuft", T.laeuft);
    w.style.setProperty("--tf", (FARBEN[E().farbe] || FARBEN.blau)[1]);
    w.classList.toggle("ohne-ziffern", !E().ziffern);
    const zn = zone(); w.classList.toggle("zone-gelb", zn === "gelb"); w.classList.toggle("zone-rot", zn === "rot");
  }

  /* Bedienung */
  function setzeDauer(ms) {
    ms = Math.max(5e3, Math.min(120 * 60e3, Math.round(ms / 1000) * 1000));
    T.dauer = ms; T.rest = ms; T.laeuft = false; T.fertig = false; E().dauer = ms / 60e3; speichern(); zeichne(); KL.timerChip();
  }
  function startPause() {
    if (T.modus === "ab") {
      if (T.fertig) { T.fertig = false; T.rest = T.dauer; zeichne(); return; }
      if (T.laeuft) { T.laeuft = false; T.rest = Math.max(0, T.ende - Date.now()); }
      else { T.ende = Date.now() + T.rest; T.laeuft = true; }
    } else {
      if (T.laeuft) { T.laeuft = false; T.gelaufen = Date.now() - T.start; }
      else { T.start = Date.now() - T.gelaufen; T.laeuft = true; }
    }
    zeichne(); KL.timerChip();
  }
  function zurueck() { T.laeuft = false; T.fertig = false; T.rest = T.dauer; T.gelaufen = 0; zeichne(); KL.timerChip(); }
  function plus(min) {
    if (T.modus !== "ab") return;
    if (T.laeuft) { T.ende = Math.max(Date.now() + 1000, T.ende + min * 60e3); T.rest = T.ende - Date.now(); T.dauer = Math.max(T.dauer, T.rest); zeichne(); }
    else if (T.fertig) { if (min < 0) return; T.fertig = false; T.rest = min * 60e3; T.dauer = Math.max(T.dauer, T.rest); T.ende = Date.now() + T.rest; T.laeuft = true; zeichne(); }
    else setzeDauer(Math.max(60e3, T.rest + min * 60e3));
    KL.timerChip();
  }
  /* Ziffern antippen → Zeit eintippen (5 = 5 Min., 2:30, 90s) */
  function eintippen() {
    if (T.modus !== "ab" || T.laeuft) return;
    const z = $(".kw-t-zahl", el);
    z.innerHTML = `<input value="${zeit(T.dauer)}" inputmode="numeric" aria-label="Zeit">`;
    const i = $("input", z); i.select();
    const fertig = ok => {
      const v = i.value.trim().replace(",", ".");
      if (ok && v) {
        let ms = NaN;
        if (/^\d+:\d{1,2}$/.test(v)) { const [m, s] = v.split(":").map(Number); ms = (m * 60 + s) * 1000; }
        else if (/^\d+(\.\d+)?\s*s$/i.test(v)) ms = parseFloat(v) * 1000;
        else if (/^\d+(\.\d+)?$/.test(v)) ms = parseFloat(v) * 60e3;
        if (ms > 0) { z.textContent = ""; setzeDauer(ms); return; }
      }
      z.textContent = ziffern();
    };
    i.onkeydown = e => { if (e.key === "Enter") fertig(true); if (e.key === "Escape") { e.stopPropagation(); fertig(false); } };
    i.onblur = () => fertig(true);
  }
  /* Zifferblatt ziehen = Zeit einstellen (wie am echten Time Timer); die Skala bleibt beim Ziehen stehen */
  function ziehen(e) {
    if (T.modus !== "ab" || T.laeuft) return;
    e.preventDefault();
    if (T.fertig) { T.fertig = false; }
    const r = $(".kw-t-uhr svg", el).getBoundingClientRect(), max = skala(); ziehSkala = max;
    const schritt = max <= 15 ? 15e3 : max <= 60 ? 60e3 : 5 * 60e3;
    let letzterWinkel = null;
    const setze = ev => {
      const x = ev.clientX - (r.left + r.width / 2), y = ev.clientY - (r.top + r.height / 2);
      let a = Math.atan2(x, -y) * 180 / Math.PI; if (a < 0) a += 360;
      if (letzterWinkel != null && letzterWinkel > 300 && a < 60) a = 359.9; // über die 0 hinaus = voll
      if (letzterWinkel != null && letzterWinkel < 60 && a > 300 && T.dauer <= schritt) a = 0.1;
      letzterWinkel = a;
      const ms = Math.max(schritt, Math.min(max * 60e3, Math.round(a / 360 * max * 60e3 / schritt) * schritt));
      T.dauer = ms; T.rest = ms; zeichne();
    };
    setze(e);
    const los = () => { removeEventListener("pointermove", setze); removeEventListener("pointerup", los); removeEventListener("pointercancel", los); ziehSkala = 0; setzeDauer(T.dauer); };
    addEventListener("pointermove", setze); addEventListener("pointerup", los); addEventListener("pointercancel", los);
  }
  function einstellungen(knopf) {
    KL.pop(knopf, `<div class="kw-pop-titel">Timer</div>
      <label class="kw-pop-schalter"><input type="checkbox" data-k="ton" ${E().ton ? "checked" : ""}><span></span>Gong am Ende</label>
      <label class="kw-pop-schalter"><input type="checkbox" data-k="ziffern" ${E().ziffern ? "checked" : ""}><span></span>Ziffern zeigen</label>
      <label class="kw-pop-schalter"><input type="checkbox" data-k="warnen" ${E().warnen ? "checked" : ""}><span></span>Gegen Ende gelb, zum Schluss rot</label>
      <div class="kw-pop-zeile"><span>Farbe</span><div class="kw-farbwahl">${Object.entries(FARBEN).map(([k, [n, f]]) => `<button data-f="${k}" class="${E().farbe === k ? "an" : ""}" style="--f:${f}" aria-label="${n}" data-tip="${n}"></button>`).join("")}</div></div>`, p => {
      p.onchange = ev => { const k = ev.target.dataset.k; if (k) { E()[k] = ev.target.checked; speichern(); zeichne(); } };
      p.onclick = ev => { const b = ev.target.closest("[data-f]"); if (!b) return; E().farbe = b.dataset.f; speichern(); $$("[data-f]", p).forEach(x => x.classList.toggle("an", x === b)); zeichne(); };
    });
  }

  /* Timer neben einem anderen Werkzeug: Popover an der kleinen Uhr oben links.
     Ein Tipp auf eine Dauer startet sofort; Pause, ±1 Min., zurück, zum großen Timer, ausblenden. */
  const MINI_VOR = [1, 2, 3, 5, 10, 15, 20, 30];
  KL.miniTimer = anker => {
    const html = () => {
      const laeuftAb = T.modus === "ab";
      return `<div class="kw-mt-vor">${MINI_VOR.map(m => `<button data-m="${m}" class="${laeuftAb && T.dauer === m * 60e3 ? "an" : ""}">${m}<small>Min.</small></button>`).join("")}</div>
      <div class="kw-mt-leiste">
        ${laeuftAb ? `<button class="kw-rund" data-t="minus" data-tip="1 Minute weniger">${ic("M5 12h14")}</button>` : ""}
        <button class="kw-knopf haupt" data-t="start">${T.laeuft ? ic('<rect x="6.5" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/>') + "Pause" : ic('<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>') + (T.fertig ? "Neu" : T.rest !== T.dauer || T.gelaufen ? "Weiter" : "Start")}</button>
        ${laeuftAb ? `<button class="kw-rund" data-t="plus" data-tip="1 Minute mehr">${ic("M12 5v14M5 12h14")}</button>` : ""}
        <button class="kw-rund" data-t="zurueck" data-tip="Zurücksetzen">${ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4")}</button>
      </div>
      <div class="kw-mt-unten"><a href="#/klasse/timer">${ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>')}Großer Timer</a>
        <button data-t="weg">${ic(KL.AUGE_ZU)}Ausblenden</button></div>`;
    };
    KL.pop(anker, html(), p => {
      p.classList.add("kw-mt-pop");
      const neu = () => { p.innerHTML = html(); KL.timerChip(); };
      p.onclick = e => {
        const m = e.target.closest("[data-m]");
        if (m) { T.modus = "ab"; setzeDauer(+m.dataset.m * 60e3); startPause(); p.remove(); KL.timerChip(); return; }
        const b = e.target.closest("[data-t]"); if (!b) { if (e.target.closest("a")) p.remove(); return; }
        const t = b.dataset.t;
        if (t === "start") { if (T.fertig) { zurueck(); } startPause(); }
        else if (t === "plus") plus(1);
        else if (t === "minus") plus(-1);
        else if (t === "zurueck") zurueck();
        else if (t === "weg") { zurueck(); T.mini = false; p.remove(); KL.timerChip(); return; }
        neu();
      };
    });
  };

  KL.werkzeug("timer", {
    name: "Timer", tasten: [["Leertaste", "Start / Pause"], ["r", "Zurücksetzen"], ["+ −", "1 Minute mehr / weniger"]], ic: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>',
    zeige(seite) {
      el = seite;
      if (!T.laeuft && !T.fertig && T.rest === T.dauer && !T.gelaufen) { T.dauer = T.rest = E().dauer * 60e3; }
      el.innerHTML = `<div class="kw-werk kw-timer">
        <div class="kw-buehne">
          <div class="kw-t-uhr"></div>
          <div class="kw-t-anzeige"><div class="kw-t-zahl"></div><div class="kw-t-info"></div></div>
        </div>
        <div class="kw-dock">
          <div class="kw-seg kw-t-modus"><button data-modus="ab">Timer</button><button data-modus="auf">Stoppuhr</button></div>
          <div class="kw-t-vor">${VOR.map(m => `<button data-m="${m}">${m}<small>Min.</small></button>`).join("")}</div>
          <div class="kw-dock-gruppe">
            <button class="kw-rund kw-t-nur-ab" id="kwTMinus" data-tip="1 Minute weniger (−)">${ic("M5 12h14")}</button>
            <button class="kw-knopf haupt gross" id="kwTStart"></button>
            <button class="kw-rund kw-t-nur-ab" id="kwTPlus" data-tip="1 Minute mehr (+)">${ic("M12 5v14M5 12h14")}</button>
            <button class="kw-rund" id="kwTZurueck" data-tip="Zurücksetzen (r)">${ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4")}</button>
          </div>
          <button class="kw-rund leise" id="kwTEinst" data-tip="Einstellungen">${ic(KL.ICON_EINST)}</button>
        </div></div>`;
      $(".kw-t-modus", el).onclick = e => { const b = e.target.closest("button"); if (!b || b.dataset.modus === T.modus) return; T.modus = b.dataset.modus; T.laeuft = false; T.fertig = false; T.gelaufen = 0; T.rest = T.dauer; zeichne(); KL.timerChip(); };
      $(".kw-t-vor", el).onclick = e => { const b = e.target.closest("button"); if (b) { if (T.modus !== "ab") T.modus = "ab"; setzeDauer(+b.dataset.m * 60e3); } };
      $("#kwTStart", el).onclick = startPause;
      $("#kwTZurueck", el).onclick = zurueck;
      $("#kwTPlus", el).onclick = () => plus(1);
      $("#kwTMinus", el).onclick = () => plus(-1);
      $("#kwTEinst", el).onclick = ev => einstellungen(ev.currentTarget);
      $(".kw-t-zahl", el).onclick = eintippen;
      $(".kw-t-uhr", el).onpointerdown = ziehen;
      hoerer = was => { zeichne(); if (was === "ende" && E().ton) KL.gong(); };
      T.hoerer.add(hoerer);
      taste = e => {
        if (e.target.matches("input, textarea, select") || e.target.isContentEditable || e.ctrlKey || e.altKey || e.metaKey || !KL.tastenFuer("timer")) return;
        if (e.key === " ") { e.preventDefault(); startPause(); }
        else if (e.key === "r") zurueck();
        else if (e.key === "+") plus(1);
        else if (e.key === "-") plus(-1);
      };
      document.addEventListener("keydown", taste);
      zeichne();
    },
    weg() { T.hoerer.delete(hoerer); document.removeEventListener("keydown", taste); el = null; },
  });
  /* Ende auch hören, wenn man gerade woanders ist */
  T.hoerer.add(was => { if (was === "ende" && !KL.sichtbar("timer") && E().ton) gong(); });
})();
