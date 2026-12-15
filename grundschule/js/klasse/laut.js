/* Klassenwerkzeug Lautstärke: Geräuschampel über das Mikrofon (nur Pegel, keine Aufnahme) oder per Hand.
   Glättung gegen kurze Geräusche (Husten, Klappern); nach oben erst nach 1 s, zurück erst nach 2 s. */
(() => {
  const { $, $$, ic, einst, speichern, gong } = KL;
  const TAU = { kurz: .35, mittel: 1, lang: 2.5 };
  const FARBE = ["gruen", "gelb", "rot"];
  let el, mic = null, stufe = 0, kandidat = 0, seit = 0, pegel = 0, raf = 0, zuletzt = 0, rotSeit = 0;
  const E = () => einst("laut", { gelb: 45, rot: 70, empf: 0, glatt: "mittel", ton: false, hand: 0 });

  async function micAn() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const an = ac.createAnalyser(); an.fftSize = 2048;
      ac.createMediaStreamSource(stream).connect(an);
      mic = { stream, ac, an, buf: new Float32Array(an.fftSize) };
      zuletzt = performance.now(); schleife(); zeichne();
    } catch (e) {
      mic = null; zeichne();
      const h = $(".kw-l-hinweis", el); if (h) h.textContent = "Kein Mikrofon freigegeben – die Ampel lässt sich per Hand schalten.";
    }
  }
  function micAus() {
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
  function ampel() {
    const s = mic ? stufe : E().hand;
    $$(".kw-l-lampe", el).forEach((l, i) => l.classList.toggle("an", 2 - i === s));
    el?.querySelector(".kw-laut")?.setAttribute("data-stufe", FARBE[s]);
  }
  function zeichne() {
    if (!el) return;
    const e = E();
    el.innerHTML = `<div class="kw-laut ${mic ? "mit-mic" : "hand"}">
      <div class="kw-l-ampel" role="group" aria-label="Ampel">
        ${[2, 1, 0].map(s => `<button class="kw-l-lampe ${FARBE[s]}" data-s="${s}" ${mic ? "tabindex=-1" : ""} aria-label="${["Grün", "Gelb", "Rot"][s]}"></button>`).join("")}
      </div>
      <div class="kw-l-rechts">
        <button class="kw-knopf ${mic ? "" : "haupt"} gross" id="kwLMic" data-tip="Nur der Pegel wird gemessen, nichts wird aufgenommen">${mic ? ic("M9 4a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3M4 4l16 16") + "Mikrofon aus" : ic("M9 4a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3") + "Mikrofon an"}</button>
        <div class="kw-l-hinweis"></div>
        <div class="kw-l-skala ${mic ? "" : "aus"}">
          <div class="kw-l-balken"><i class="kw-l-fuell"></i></div>
          <span class="kw-l-marke gelb" data-k="gelb" style="left:${e.gelb}%" data-tip="Gelb ab hier – ziehen"></span>
          <span class="kw-l-marke rot" data-k="rot" style="left:${e.rot}%" data-tip="Rot ab hier – ziehen"></span>
        </div>
        <div class="kw-l-einst">
          <label>Empfindlichkeit<input type="range" min="-20" max="20" step="1" value="${e.empf}" id="kwLEmpf"></label>
          <div><span>Glättung</span><div class="kw-seg klein" id="kwLGlatt">${Object.keys(TAU).map(k => `<button data-g="${k}" class="${e.glatt === k ? "an" : ""}">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div></div>
          <button class="kw-rund ${e.ton ? "an" : ""}" id="kwLTon" data-tip="Gong bei Rot">${e.ton ? ic("M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6") : ic("M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6")}</button>
        </div>
      </div></div>`;
    ampel();
    $("#kwLMic", el).onclick = () => mic ? (micAus(), zeichne()) : micAn();
    $(".kw-l-ampel", el).onclick = ev => { const b = ev.target.closest(".kw-l-lampe"); if (!b || mic) return; E().hand = +b.dataset.s; speichern(); ampel(); };
    $("#kwLEmpf", el).oninput = ev => { E().empf = +ev.target.value; speichern(); };
    $("#kwLGlatt", el).onclick = ev => { const b = ev.target.closest("button"); if (!b) return; E().glatt = b.dataset.g; speichern(); $$("#kwLGlatt button", el).forEach(x => x.classList.toggle("an", x === b)); };
    $("#kwLTon", el).onclick = () => { E().ton = !E().ton; speichern(); zeichne(); };
    /* Schwellen direkt am Balken verschieben */
    $$(".kw-l-marke", el).forEach(m => m.onpointerdown = ev => {
      ev.preventDefault();
      const r = $(".kw-l-balken", el).getBoundingClientRect(), k = m.dataset.k;
      const mv = e2 => {
        let v = Math.round((e2.clientX - r.left) / r.width * 100);
        v = k === "gelb" ? Math.max(5, Math.min(E().rot - 5, v)) : Math.max(E().gelb + 5, Math.min(98, v));
        E()[k] = v; m.style.left = v + "%";
      };
      const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); speichern(); };
      addEventListener("pointermove", mv); addEventListener("pointerup", up);
    });
  }

  KL.werkzeug("laut", {
    name: "Lautstärke",
    zeige(seite) { el = seite; zeichne(); if (mic) schleife(); },
    weg() { micAus(); el = null; stufe = 0; pegel = 0; },
  });
})();
