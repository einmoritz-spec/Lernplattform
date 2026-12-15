/* Klassenwerkzeug Timer: Scheibe wie ein Time Timer (Restzeit als Sektor) + große Ziffern, Stoppuhr.
   Zustand liegt in KL.T, damit der Timer beim Seitenwechsel weiterläuft (Chip in der Kopfzeile). */
(() => {
  const { $, $$, ic, T, zeit, einst, speichern, gong } = KL;
  const SKALEN = [5, 10, 15, 30, 60, 120];
  const VOR = [1, 2, 3, 5, 10, 15, 20, 30, 45];
  let el, hoerer, taste;
  const E = () => einst("timer", { ton: true, dauer: 5 });

  const skala = () => SKALEN.find(s => s * 60e3 >= T.dauer) || 120;
  function pt(r, a) { a = (a - 90) * Math.PI / 180; return [100 + r * Math.cos(a), 100 + r * Math.sin(a)]; }
  function sektor(anteil) {
    if (anteil <= 0) return "";
    if (anteil >= .9999) return `<circle cx="100" cy="100" r="84" class="kw-t-rest"/>`;
    const [x, y] = pt(84, anteil * 360);
    return `<path class="kw-t-rest" d="M100 100 L100 16 A84 84 0 ${anteil > .5 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z"/>`;
  }
  function scheibe() {
    const max = skala(), ab = T.modus === "ab";
    const anteil = ab ? (T.laeuft || T.fertig || T.rest !== T.dauer ? T.rest : T.dauer) / (max * 60e3) : ((T.gelaufen / 1000) % 60) / 60;
    const schritt = ab ? (max <= 15 ? 1 : max <= 30 ? 5 : max <= 60 ? 5 : 10) : 5;
    const beschr = ab ? (max <= 10 ? 1 : max <= 15 ? 5 : max <= 60 ? (max === 30 ? 5 : 10) : 20) : 15;
    const n = ab ? max : 60;
    let striche = "";
    for (let i = 0; i < n; i += (ab && max > 60 ? 5 : 1)) {
      const lang = i % schritt === 0, [x1, y1] = pt(lang ? 88 : 91, i / n * 360), [x2, y2] = pt(96, i / n * 360);
      striche += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${lang ? "lang" : ""}"/>`;
    }
    let zahlen = "";
    for (let i = 0; i < n; i += beschr) { const [x, y] = pt(108, i / n * 360); zahlen += `<text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}">${i}</text>`; }
    const knapp = ab && T.laeuft && T.rest <= Math.max(10e3, T.dauer * .1);
    return `<svg viewBox="-20 -20 240 240" class="${T.fertig ? "fertig" : ""} ${knapp ? "knapp" : ""}">
      <circle cx="100" cy="100" r="98" class="kw-t-rand"/>${sektor(anteil)}
      <g class="kw-t-striche">${striche}</g><g class="kw-t-zahlen">${zahlen}</g>
      <circle cx="100" cy="100" r="9" class="kw-t-knauf"/></svg>`;
  }
  function ziffern() { return T.fertig ? "0:00" : zeit(T.modus === "ab" ? (T.laeuft || T.rest !== T.dauer ? T.rest : T.dauer) : T.gelaufen); }

  function zeichne() {
    if (!el) return;
    $(".kw-t-scheibe", el).innerHTML = scheibe();
    const z = $(".kw-t-zahl", el); if (z && !z.querySelector("input")) z.textContent = ziffern();
    z?.classList.toggle("fertig", T.fertig);
    const s = $("#kwTStart", el);
    s.innerHTML = T.laeuft ? ic("M8 5v14M16 5v14") + "Pause" : ic('<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>') + (T.rest !== T.dauer || T.gelaufen ? "Weiter" : "Start");
    if (T.fertig) s.innerHTML = ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4") + "Neu";
    $$(".kw-t-vor button", el).forEach(b => b.classList.toggle("an", T.modus === "ab" && +b.dataset.m * 60e3 === T.dauer));
    $$(".kw-t-modus button", el).forEach(b => b.classList.toggle("an", b.dataset.modus === T.modus));
    el.classList.toggle("stoppuhr", T.modus === "auf");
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
    else if (T.fertig) { T.fertig = false; T.rest = min * 60e3; T.dauer = Math.max(T.dauer, T.rest); T.ende = Date.now() + T.rest; T.laeuft = true; zeichne(); }
    else setzeDauer(Math.max(60e3, T.rest + min * 60e3));
  }
  /* Ziffern anklicken → Zeit eintippen (5 = 5 Min., 2:30, 90s) */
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
  /* Scheibe ziehen = Zeit einstellen (wie am echten Time Timer) */
  function ziehen(e) {
    if (T.modus !== "ab" || T.laeuft) return;
    const svg = $(".kw-t-scheibe svg", el); const r = svg.getBoundingClientRect();
    const max = skala();
    const setze = ev => {
      const x = ev.clientX - (r.left + r.width / 2), y = ev.clientY - (r.top + r.height / 2);
      let a = Math.atan2(x, -y) * 180 / Math.PI; if (a < 0) a += 360;
      const schritt = max <= 15 ? 15e3 : max <= 60 ? 60e3 : 5 * 60e3;
      let ms = Math.round(a / 360 * max * 60e3 / schritt) * schritt; if (ms < schritt) ms = a > 300 ? max * 60e3 : schritt;
      T.dauer = ms; T.rest = ms; T.fertig = false; zeichne();
    };
    setze(e);
    const weiter = ev => setze(ev), los = () => { removeEventListener("pointermove", weiter); removeEventListener("pointerup", los); setzeDauer(T.dauer); };
    addEventListener("pointermove", weiter); addEventListener("pointerup", los);
  }

  KL.werkzeug("timer", {
    name: "Timer",
    zeige(seite) {
      el = seite;
      if (!T.laeuft && !T.fertig && T.rest === T.dauer && !T.gelaufen) { T.dauer = T.rest = E().dauer * 60e3; }
      el.innerHTML = `<div class="kw-timer">
        <div class="kw-t-scheibe" aria-hidden="true"></div>
        <div class="kw-t-bedien">
          <div class="kw-seg kw-t-modus"><button data-modus="ab">Timer</button><button data-modus="auf">Stoppuhr</button></div>
          <div class="kw-t-zahl" data-tip="Zeit eintippen"></div>
          <div class="kw-t-vor">${VOR.map(m => `<button data-m="${m}">${m}<small>Min.</small></button>`).join("")}</div>
          <div class="kw-t-knoepfe">
            <button class="kw-rund" id="kwTMinus" data-tip="1 Minute weniger (−)">${ic("M5 12h14")}</button>
            <button class="kw-knopf haupt gross" id="kwTStart"></button>
            <button class="kw-rund" id="kwTPlus" data-tip="1 Minute mehr (+)">${ic("M12 5v14M5 12h14")}</button>
            <button class="kw-rund" id="kwTZurueck" data-tip="Zurücksetzen (r)">${ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4")}</button>
            <button class="kw-rund ${E().ton ? "an" : ""}" id="kwTTon" data-tip="Gong am Ende">${E().ton ? ic("M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11") : ic("M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6")}</button>
          </div>
        </div></div>`;
      $(".kw-t-modus", el).onclick = e => { const b = e.target.closest("button"); if (!b || b.dataset.modus === T.modus) return; T.modus = b.dataset.modus; T.laeuft = false; T.fertig = false; T.gelaufen = 0; T.rest = T.dauer; zeichne(); KL.timerChip(); };
      $(".kw-t-vor", el).onclick = e => { const b = e.target.closest("button"); if (b) { if (T.modus !== "ab") T.modus = "ab"; setzeDauer(+b.dataset.m * 60e3); } };
      $("#kwTStart", el).onclick = startPause;
      $("#kwTZurueck", el).onclick = zurueck;
      $("#kwTPlus", el).onclick = () => plus(1);
      $("#kwTMinus", el).onclick = () => plus(-1);
      $("#kwTTon", el).onclick = () => { E().ton = !E().ton; speichern(); KL.neu(); };
      $(".kw-t-zahl", el).onclick = eintippen;
      $(".kw-t-scheibe", el).onpointerdown = ziehen;
      hoerer = was => { zeichne(); if (was === "ende" && E().ton) KL.gong(); };
      T.hoerer.add(hoerer);
      taste = e => {
        if (e.target.matches("input, textarea, select") || e.ctrlKey || e.altKey || e.metaKey) return;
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
  T.hoerer.add(was => { if (was === "ende" && KL.aktiv !== "timer" && E().ton) gong(); });
})();
