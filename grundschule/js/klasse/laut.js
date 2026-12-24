/* Klassenwerkzeug Lautstärke: Geräuschampel über das Mikrofon (nur Pegel, keine Aufnahme) oder per Hand.
   Glättung gegen kurze Geräusche (Husten, Klappern); nach oben erst nach 1 s, zurück erst nach 2 s. */
(() => {
  const { $, $$, ic, einst, speichern, gong } = KL;
  const TAU = { kurz: .35, mittel: 1, lang: 2.5 };
  const FARBE = ["gruen", "gelb", "rot"];
  let el, mic = null, anlauf = 0, stufe = 0, kandidat = 0, seit = 0, pegel = 0, raf = 0, zuletzt = 0, rotSeit = 0;
  const E = () => einst("laut", { gelb: 45, rot: 70, empf: 0, glatt: "mittel", ton: false, hand: 0 });

  async function micAn() {
    const meiner = ++anlauf; // während das Mikrofon startet, kann man schon weg sein (oder noch einmal getippt haben)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      if (meiner !== anlauf) { stream.getTracks().forEach(t => t.stop()); return; }
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const an = ac.createAnalyser(); an.fftSize = 2048;
      ac.createMediaStreamSource(stream).connect(an);
      mic = { stream, ac, an, buf: new Float32Array(an.fftSize) };
      zuletzt = performance.now(); schleife(); zeichne();
    } catch (e) {
      if (meiner !== anlauf || !el) return;
      mic = null; zeichne();
      const h = $(".kw-l-hinweis", el); if (h) h.textContent = "Kein Mikrofon freigegeben – die Ampel lässt sich per Hand schalten.";
    }
  }
  function micAus() {
    anlauf++;
    cancelAnimationFrame(raf);
    if (mic) { mic.stream.getTracks().forEach(t => t.stop()); mic.ac.close?.(); mic = null; }
  }
  function schleife() {
    raf = requestAnimationFrame(schleife);
    if (!mic) return;
    const jetzt = performance.now(), dt = Math.min(.25, (jetzt - zuletzt) / 1000); zuletzt = jetzt;
    mic.an.getFloatTimeDomainData(mic.buf);
    let s = 0; for (const v of mic.buf) s += v * v;
    const db = 20 * Math.log10(Math.sqrt(s / mic.buf.length) + 1e-9);
    const roh = Math.max(0, Math.min(100, (db + 62 + E().empf) / 52 * 100));
    pegel += (roh - pegel) * (1 - Math.exp(-dt / TAU[E().glatt]));
    const ziel = pegel >= E().rot ? 2 : pegel >= E().gelb ? 1 : 0;
    if (ziel !== kandidat) { kandidat = ziel; seit = jetzt; }
    if (ziel !== stufe && jetzt - seit > (ziel > stufe ? 1000 : 2000)) {
      if (ziel === 2 && E().ton && jetzt - rotSeit > 10000) { gong(.7); rotSeit = jetzt; }
      stufe = ziel; ampel();
    }
    const f = $(".kw-l-fuell", el); if (f) f.style.width = pegel.toFixed(1) + "%";
  }
  /* Gesichter in den Lichtern: lächelnd, neutral, unzufrieden – so verstehen auch Kinder, die noch nicht lesen */
  const AUGEN = '<circle cx="35" cy="40" r="5.5"/><circle cx="65" cy="40" r="5.5"/>';
  const GESICHT = [
    `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor">${AUGEN}</g><path d="M30 60 Q50 78 70 60" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor">${AUGEN}</g><path d="M33 66 H67" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor">${AUGEN}</g><path d="M31 72 Q50 56 69 72" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`,
  ];
  const STATUS = [["Leise", "So ist es gut."], ["Etwas leiser", "Es wird zu laut."], ["Zu laut!", "Bitte leise sein."]];
  function ampel() {
    if (!el) return;
    const s = mic ? stufe : [0, 1, 2].includes(+E().hand) ? +E().hand : 0;
    $$(".kw-l-lampe", el).forEach(l => l.classList.toggle("an", +l.dataset.s === s));
    const w = $(".kw-laut", el); w?.setAttribute("data-stufe", FARBE[s]);
    const st = $(".kw-l-status", el); if (st) st.innerHTML = `<b>${STATUS[s][0]}</b><span>${STATUS[s][1]}</span>`;
  }
  function zeichne() {
    if (!el) return;
    const e = E();
    el.innerHTML = `<div class="kw-werk kw-laut ${mic ? "mit-mic" : "hand"}">
      <div class="kw-buehne">
        <div class="kw-l-ampel" role="group" aria-label="Ampel">
          ${[2, 1, 0].map(s => `<button class="kw-l-lampe ${FARBE[s]}" data-s="${s}" ${mic ? "tabindex=-1" : ""} aria-label="${["Grün", "Gelb", "Rot"][s]}">${GESICHT[s]}</button>`).join("")}
        </div>
        <div class="kw-l-rechts">
          <div class="kw-l-status" aria-live="polite"></div>
          ${mic ? `<div class="kw-l-skala">
            <div class="kw-l-balken"><i class="kw-l-fuell"></i></div>
            <span class="kw-l-marke gelb" data-k="gelb" style="left:${e.gelb}%" data-tip="Gelb ab hier – ziehen"></span>
            <span class="kw-l-marke rot" data-k="rot" style="left:${e.rot}%" data-tip="Rot ab hier – ziehen"></span>
          </div>` : ""}
          <div class="kw-l-hinweis"></div>
        </div>
      </div>
      <div class="kw-dock">
        <button class="kw-knopf ${mic ? "" : "haupt"} gross" id="kwLMic" data-tip="Nur der Pegel wird gemessen, nichts wird aufgenommen">${mic ? ic("M9 4a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3M4 4l16 16") + "Mikrofon aus" : ic("M9 4a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3") + "Mikrofon an"}</button>
        ${mic ? `<label class="kw-dock-regler">${ic("M3 12h3l3-7 4 14 3-7h5")}<span>Empfindlichkeit</span><input type="range" min="-20" max="20" step="1" value="${e.empf}" id="kwLEmpf"></label>`
          : `<div class="kw-seg" id="kwLHand">${[0, 1, 2].map(x => `<button data-s="${x}" class="${e.hand === x ? "an" : ""}"><i class="kw-l-punkt ${FARBE[x]}"></i>${["Grün", "Gelb", "Rot"][x]}</button>`).join("")}</div>`}
        <button class="kw-rund leise" id="kwLEinst" data-tip="Einstellungen">${ic(KL.ICON_EINST)}</button>
      </div></div>`;
    ampel();
    $("#kwLMic", el).onclick = () => mic ? (micAus(), zeichne()) : micAn();
    const hand = x => { E().hand = x; speichern(); ampel(); $$("#kwLHand button", el).forEach(b => b.classList.toggle("an", +b.dataset.s === x)); };
    $(".kw-l-ampel", el).onclick = ev => { const b = ev.target.closest(".kw-l-lampe"); if (!b || mic) return; hand(+b.dataset.s); };
    $("#kwLHand", el)?.addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) hand(+b.dataset.s); });
    $("#kwLEmpf", el)?.addEventListener("input", ev => { E().empf = +ev.target.value; speichern(); });
    $("#kwLEinst", el).onclick = ev => KL.pop(ev.currentTarget, `<div class="kw-pop-titel">Lautstärke</div>
      <div class="kw-pop-zeile"><span>Reaktion</span><div class="kw-seg klein" id="kwLGlatt">${Object.keys(TAU).map(k => `<button data-g="${k}" class="${E().glatt === k ? "an" : ""}">${{ kurz: "Schnell", mittel: "Mittel", lang: "Ruhig" }[k]}</button>`).join("")}</div></div>
      <label class="kw-pop-schalter"><input type="checkbox" data-k="ton" ${E().ton ? "checked" : ""}><span></span>Gong bei Rot</label>`, p => {
      p.onclick = ev2 => { const b = ev2.target.closest("[data-g]"); if (!b) return; E().glatt = b.dataset.g; speichern(); $$("[data-g]", p).forEach(x => x.classList.toggle("an", x === b)); };
      p.onchange = ev2 => { if (ev2.target.dataset.k) { E()[ev2.target.dataset.k] = ev2.target.checked; speichern(); } };
    });
    /* Schwellen direkt am Balken verschieben */
    $$(".kw-l-marke", el).forEach(m => m.onpointerdown = ev => {
      ev.preventDefault();
      const r = $(".kw-l-balken", el).getBoundingClientRect(), k = m.dataset.k;
      const mv = e2 => {
        let v = Math.round((e2.clientX - r.left) / r.width * 100);
        v = k === "gelb" ? Math.max(5, Math.min(E().rot - 5, v)) : Math.max(E().gelb + 5, Math.min(98, v));
        E()[k] = v; m.style.left = v + "%";
      };
      const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); speichern(); };
      addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
    });
  }

  KL.werkzeug("laut", {
    name: "Lautstärke", ic: "M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11",
    bleibt: true, // Klassenwechsel: Mikrofon läuft weiter, es gelten sofort die Grenzen der neuen Klasse
    zeige(seite) { el = seite; zeichne(); cancelAnimationFrame(raf); if (mic) schleife(); },
    weg() { micAus(); el = null; stufe = 0; pegel = 0; },
  });
})();
