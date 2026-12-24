/* Stundenplanung · „An der Tafel halten“: die Stunde Phase für Phase im Vollbild.
   Für die Kinder: Ziel der Stunde, Phase, Arbeitsform als Bild (Bilder des Tafeltools), Material, ein Zeitbalken, der sich
   flüssig füllt, und alle Phasen als Leiste. Für die Lehrkraft (Taste „l“): Lehrkraft- und Kindertätigkeit der Phase.
   Tasten: ←/→ Phase, Leertaste Pause, l Notizen, Esc schließen. */
(() => {
  const L = () => window.PL;
  const BILD = { kl: "plenum", ea: "einzel", pa: "partner", ga: "gruppe" };
  let el = null, raf = 0;

  async function bilderLaden() {
    if (window.KL_BILDER) return;
    await new Promise(ok => { const s = document.createElement("script"); s.src = "js/klasse/arbeitsform-bilder.js"; s.onload = s.onerror = ok; document.head.append(s); });
  }

  /* zeigeBlatt(ref): Blätter der Beispielansicht; sonst die gespeicherten */
  async function blatt(ref) {
    await window.ABSpeicher.init();
    const d = ABSpeicher.holen(ref); if (!d) return window.PlanKlassen?.hinweis("Dieses Blatt gibt es nicht mehr");
    await window.Beispielstunden.zeigeBlatt(d, d.name || "Arbeitsblatt");
  }

  async function start(p, t, zeigeBlatt = blatt) {
    await bilderLaden();
    const { esc, IC, uhr } = L(), V = window.PlanungVerlauf;
    const phasen = [...p.phasen, ...(p.reserve ? [p.reserve] : [])].filter(x => +x.min > 0); if (!phasen.length) return;
    let i = 0, pause = false, notizen = false, start = performance.now(), vorher = 0; // vorher: bereits gelaufene ms der Phase
    document.querySelector(".ph")?.remove();
    el = document.createElement("div"); el.className = "ph"; el.style.setProperty("--f", `var(--${t?.fach || "zs-fm"})`);
    document.body.append(el); document.body.classList.add("ph-auf");
    try { await document.documentElement.requestFullscreen?.(); } catch { }

    const ziel = p.kinderziel || "";
    const zeichne = () => {
      const x = phasen[i], B = window.KL_BILDER || {};
      const bilder = (x.soz || []).map(k => B[BILD[k]]).filter(Boolean);
      const ges = phasen.reduce((a, y) => a + (+y.min || 0), 0);
      el.innerHTML = `<div class="ph-oben"><span>${esc(p.titel || t?.titel || "Stunde")}</span>
          <button class="ph-k ${notizen ? "an" : ""}" data-notiz data-tip="Notizen für dich (l)">${IC.ueber}</button><button class="ph-k" data-zu data-tip="Schließen (Esc)">${IC.weg}</button></div>
        ${ziel ? `<div class="ph-ziel"><small>Unser Ziel</small>${esc(ziel)}</div>` : ""}
        <div class="ph-mitte">
          <button class="ph-pfeil" data-schritt="-1" ${i ? "" : "disabled"} aria-label="Vorige Phase">${IC.links}</button>
          <div class="ph-buehne">
            <div class="ph-nr">${i + 1} / ${phasen.length}</div>
            <h1>${esc(x.phase || "Phase")}</h1>
            ${bilder.length ? `<div class="ph-bilder">${bilder.map((b, j) => `${j ? `<span class="ph-dann">${IC.links}</span>` : ""}<figure>${b[2]}<figcaption>${esc(b[0].replace(/\u00ad/g, ""))}</figcaption></figure>`).join("")}</div>` : ""}
            ${x.ort ? `<div class="ph-ort">${esc(x.ort)}</div>` : ""}
            ${x.medien.length ? `<div class="ph-mat">${x.medien.map(m => m.typ === "karten" ? `<button data-karten="${esc(m.ref)}">${esc(m.name)}</button>` : m.typ === "blatt" && m.ref ? `<button data-blatt="${esc(m.ref)}">${esc(m.name)}</button>` : `<span>${esc(m.name)}</span>`).join("")}</div>` : ""}
          </div>
          <button class="ph-pfeil rechts" data-schritt="1" ${i < phasen.length - 1 ? "" : "disabled"} aria-label="Nächste Phase">${IC.links}</button>
        </div>
        <div class="ph-zeit"><div class="ph-balken"><i id="phFuell"></i></div><div class="ph-zt"><b id="phText"></b><button class="ph-k" data-pause aria-label="Pause">${pause ? IC.play : `<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>`}</button></div></div>
        ${notizen ? `<div class="ph-notiz"><div><small>Lehrkraft</small>${esc(x.lehrer || "–")}</div><div><small>Kinder</small>${esc(x.kinder || "–")}</div>${(x.teile || []).map(y => `<div><small>${esc(y.n)}</small>${esc(y.t)}</div>`).join("")}${V.auftragListe(x).length ? `<div><small>Arbeitsauftrag</small>${V.auftragListe(x).map(([n, t]) => `<b>${esc(n)}</b> ${esc(t)}`).join("<br>")}</div>` : ""}${x.methoden.length ? `<div><small>Methode</small>${esc(x.methoden.join(", "))}</div>` : ""}</div>` : ""}
        <div class="ph-leiste">${phasen.map((y, j) => `<button class="${j < i ? "vorbei" : j === i ? "jetzt" : ""}" data-gehe="${j}" style="flex:${+y.min} 1 0" data-art="${y === p.reserve ? "reserve" : V.art(y.phase)}"><b>${esc(y.phase || "Phase")}</b><small>${y.min}'</small></button>`).join("")}</div>`;
    };
    const ms = () => (+phasen[i].min || 1) * 60000;
    const gelaufen = () => vorher + (pause ? 0 : performance.now() - start);
    const tick = () => {
      if (!el?.isConnected) return;
      const g = gelaufen(), anteil = Math.min(1, g / ms()), f = el.querySelector("#phFuell"), tx = el.querySelector("#phText");
      if (f) { f.style.width = anteil * 100 + "%"; f.parentElement.classList.toggle("voll", anteil >= 1); }
      if (tx) { const m = Math.floor(g / 60000), s = Math.floor(g / 1000) % 60; tx.textContent = anteil >= 1 ? "Zeit vorbei" : `${m}:${String(s).padStart(2, "0")} von ${phasen[i].min} Min.`; }
      raf = requestAnimationFrame(tick);
    };
    const gehe = j => { if (j < 0 || j >= phasen.length) return; i = j; vorher = 0; start = performance.now(); zeichne(); };
    const umschalten = () => { if (pause) { start = performance.now(); pause = false; } else { vorher = gelaufen(); pause = true; } zeichne(); };
    const zu = () => { cancelAnimationFrame(raf); removeEventListener("keydown", taste, true); el.remove(); el = null; document.body.classList.remove("ph-auf"); if (document.fullscreenElement) document.exitFullscreen?.().catch(() => { }); };
    const taste = e => {
      if (!el || document.querySelector(".pk-hg, .pb-gross")) return;
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); zu(); }
      else if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); e.stopPropagation(); gehe(i + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); e.stopPropagation(); gehe(i - 1); }
      else if (e.key === " ") { e.preventDefault(); e.stopPropagation(); umschalten(); }
      else if (e.key === "l" || e.key === "L") { e.preventDefault(); e.stopPropagation(); notizen = !notizen; zeichne(); }
    };
    el.onclick = e => {
      const s = e.target.closest("[data-schritt]"), g = e.target.closest("[data-gehe]");
      if (s) gehe(i + +s.dataset.schritt); else if (g) gehe(+g.dataset.gehe);
      else if (e.target.closest("[data-karten]")) { const k = (p.karten || []).find(y => y.id === e.target.closest("[data-karten]").dataset.karten); if (k) window.PlanKarten.oeffnen(k); }
      else if (e.target.closest("[data-blatt]")) zeigeBlatt(e.target.closest("[data-blatt]").dataset.blatt, true);
      else if (e.target.closest("[data-pause]")) umschalten();
      else if (e.target.closest("[data-notiz]")) { notizen = !notizen; zeichne(); }
      else if (e.target.closest("[data-zu]")) zu();
    };
    addEventListener("keydown", taste, true);
    document.addEventListener("fullscreenchange", function fs() { if (!document.fullscreenElement) document.removeEventListener("fullscreenchange", fs); });
    zeichne(); tick();
  }
  window.PlanungHalten = { start };
})();
