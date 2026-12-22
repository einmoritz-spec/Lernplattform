/* Begleitmaterial der Zeitschriften (nur mit Code, plan/HEFTMATERIAL_PLAN.md)
   – im Heft (pdfleser.js): Knopf neben „Material zum Download“, auf der Heftseite: Knopf beim Beitrag
   – Klick öffnet eine Liste: ansehen (Zeile), drucken/abspielen, herunterladen, unten alles zusammen
   Liste je Heft: daten/heftmaterial/<heft>.json { "<S.>": { kasten: [PDF-Seite, x0, y0, x1, y1], m: [[Nr., Titel, Datei, Seiten, Bytes]] } }
   Dateien: material/<heft>/… (Cloudflare R2, kommen über sw.js nur auf freigeschaltete Geräte). */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    laden: svg('<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/>'),
    druck: svg('<path d="M7 9V3.5h10V9M7 17.5H4.5v-7a1.5 1.5 0 0 1 1.5-1.5h12a1.5 1.5 0 0 1 1.5 1.5v7H17"/><path d="M7 14h10v6.5H7z"/>'),
    start: svg('<path d="M8 5.5v13l10.5-6.5z"/>'), pause: svg('<path d="M9 6v12M15 6v12"/>')
  };
  const listen = {};
  const liste = id => listen[id] ||= fetch(`daten/heftmaterial/${id}.json`).then(r => r.ok ? r.json() : {}).catch(() => { delete listen[id]; return {}; });
  const url = (id, datei) => `material/${id}/${datei}`;
  const art = datei => datei.split(".").pop();
  const name = m => [m[0], m[1]].filter(Boolean).join(" ").replace(/[\\/:*?"<>|„“]/g, "").replace(/\s+/g, " ").trim();

  /* ---------- Dateien holen, speichern, drucken ---------- */
  async function holen(id, m) { const r = await fetch(url(id, m[2])); if (!r.ok) throw new Error(r.status); return r.blob(); }
  function speichern(blob, dateiname) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = dateiname; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
  let libP = null;
  const pdfLib = () => libP ||= new Promise((ok, nein) => { const s = document.createElement("script"); s.src = "../gemeinsam/lib/pdf-lib.min.js"; s.onload = () => ok(window.PDFLib); s.onerror = () => { libP = null; nein(new Error("pdf-lib")); }; document.head.append(s); });
  /* alle Blätter eines Beitrags als eine PDF */
  async function zusammen(id, ms) {
    const { PDFDocument } = await pdfLib(), aus = await PDFDocument.create();
    for (const m of ms) { const d = await PDFDocument.load(await (await holen(id, m)).arrayBuffer(), { ignoreEncryption: true }); (await aus.copyPages(d, d.getPageIndices())).forEach(p => aus.addPage(p)); }
    return new Blob([await aus.save()], { type: "application/pdf" });
  }
  const drucken = blob => window.PdfLeser.drucken(URL.createObjectURL(blob));

  /* ---------- Ton ---------- */
  let ton = null;
  function tonAus() { if (!ton) return; ton.a.pause(); ton.k.innerHTML = I.start; ton.k.dataset.tip = "Anhören"; ton = null; }
  async function hoeren(id, m, k) {
    if (ton?.k === k) { tonAus(); return; }
    tonAus();
    const a = new Audio(URL.createObjectURL(await holen(id, m))); ton = { a, k };
    k.innerHTML = I.pause; k.dataset.tip = "Pause"; a.onended = tonAus; await a.play();
  }

  /* ---------- Liste ---------- */
  let auf = null, filmZu = null;
  function zu() { if (filmZu) { filmZu(); return true; } if (!auf) return false; tonAus(); const a = auf; auf = null; a.el.remove(); a.knopf.classList.remove("an"); a.knopf.setAttribute("aria-expanded", "false"); a.ab(); return true; }
  async function oeffnen(knopf, id, seite, zurueck) {
    if (auf?.knopf === knopf) { zu(); return; }
    zu();
    const b = (await liste(id))[seite]; if (!b) return;
    const ms = b.m, pdfs = ms.filter(m => art(m[2]) === "pdf"), el = document.createElement("div");
    el.className = "hm-liste"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Material");
    const nr = ms.some(m => m[0]);
    const zeile = (m, i) => { const a = art(m[2]); return `<div class="hm-z" data-i="${i}"${a === "zip" ? "" : ' tabindex="0" role="button"'}>${nr ? `<b>${m[0] !== ms[i - 1]?.[0] ? esc(m[0]) : ""}</b>` : ""}<span>${esc(m[1])}</span>
      ${a === "pdf" ? `<button class="hm-k" data-t="druck" data-tip="Drucken">${I.druck}</button>` : a === "m4a" ? `<button class="hm-k" data-t="ton" data-tip="Anhören">${I.start}</button>` : a === "mp4" ? `<button class="hm-k" data-t="film" data-tip="Ansehen">${I.start}</button>` : ""}
      <button class="hm-k" data-t="laden" data-tip="Herunterladen">${I.laden}</button></div>`; };
    el.innerHTML = `<div class="hm-zs">${ms.map(zeile).join("")}</div>${ms.length > 1 ? `<div class="hm-z alle" data-i="alle"><span>Alle</span>${pdfs.length ? `<button class="hm-k" data-t="druck" data-tip="Alle drucken">${I.druck}</button>` : ""}<button class="hm-k" data-t="laden" data-tip="Alle herunterladen">${I.laden}</button></div>` : ""}`;
    const eltern = knopf.closest(".pdl-box") || document.body; eltern.append(el);
    const setzen = () => {
      const k = knopf.getBoundingClientRect(), r = eltern === document.body ? { left: 0, top: 0, right: innerWidth, bottom: innerHeight } : eltern.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
      el.style.left = Math.max(8, Math.min(k.left - r.left, r.right - r.left - w - 8)) + "px";
      const unten = k.bottom - r.top + 6; el.style.top = Math.max(8, unten + h > r.bottom - r.top - 8 ? (k.top - r.top - h - 6 > 8 ? k.top - r.top - h - 6 : r.bottom - r.top - h - 8) : unten) + "px";
    };
    if (eltern === document.body) el.classList.add("fest");
    setzen();
    const zs = el.firstElementChild, mehr = () => zs.classList.toggle("mehr", zs.scrollTop + zs.clientHeight < zs.scrollHeight - 4); mehr(); zs.addEventListener("scroll", mehr, { passive: true });
    const draussen = e => { if (!el.contains(e.target) && !knopf.contains(e.target)) zu(); };
    const taste = e => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); zu(); knopf.focus({ preventScroll: true }); } };
    const seit = performance.now(), rollen = e => { if (!el.contains(e.target) && performance.now() - seit > 250) zu(); };
    setTimeout(() => document.addEventListener("pointerdown", draussen, true)); window.addEventListener("keydown", taste, true); document.addEventListener("scroll", rollen, true); addEventListener("resize", zu);
    knopf.classList.add("an"); knopf.setAttribute("aria-expanded", "true");
    auf = { el, knopf, ab() { document.removeEventListener("pointerdown", draussen, true); window.removeEventListener("keydown", taste, true); document.removeEventListener("scroll", rollen, true); removeEventListener("resize", zu); } };
    const titel = window.heftBeitrag?.(id, seite) || "Material";
    const los = async (z, t, k) => {
      const m = ms[z.dataset.i];
      if (t === "ton") return hoeren(id, m, k);
      if (t === "film") return film(url(id, m[2]), m[1]);
      if (t === "ansehen") {
        const a = art(m[2]);
        if (a === "m4a") return hoeren(id, m, z.querySelector("[data-t=ton]"));
        if (a === "mp4") return film(url(id, m[2]), m[1]);
        if (a === "pdf") { zu(); ansehen(id, m, 1, zurueck); }
        return;
      }
      if (k.classList.contains("laeuft")) return;
      k.classList.add("laeuft");
      try {
        if (m) { const b = await holen(id, m); if (t === "druck") drucken(b); else speichern(b, `${name(m)}.${art(m[2])}`); }
        else {
          const alles = pdfs.length ? await zusammen(id, pdfs) : null;
          if (t === "druck") drucken(alles);
          else { if (alles) speichern(alles, `${titel} – Material.pdf`.replace(/[\\/:*?"<>|„“]/g, "")); for (const x of ms) if (art(x[2]) !== "pdf") speichern(await holen(id, x), `${name(x)}.${art(x[2])}`); }
        }
      } catch { k.classList.add("fehler"); setTimeout(() => k.classList.remove("fehler"), 1600); }
      k.classList.remove("laeuft");
    };
    el.addEventListener("click", e => { e.stopPropagation(); const k = e.target.closest(".hm-k"), z = e.target.closest(".hm-z"); if (!z) return; if (k) los(z, k.dataset.t, k); else if (z.dataset.i !== "alle") los(z, "ansehen", null); });
    el.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList.contains("hm-z")) los(e.target, "ansehen", null); });
  }
  function film(src, titel) {
    zu(); const d = document.createElement("div"); d.className = "hm-film"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", titel);
    d.innerHTML = `<video src="${esc(src)}" controls autoplay playsinline></video>`;
    const weg = filmZu = () => { filmZu = null; removeEventListener("keydown", taste, true); d.remove(); }, taste = e => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); weg(); } };
    d.onclick = e => { if (e.target === d) weg(); }; addEventListener("keydown", taste, true); document.body.append(d);
  }

  /* ---------- Knöpfe ---------- */
  const knopfHtml = (id, seite, n, text) => `<button type="button" class="hm-knopf" data-hm="${esc(id)}|${esc(seite)}" aria-haspopup="dialog" aria-expanded="false" aria-label="Material (${n})">${I.laden}${text ? "Material " : ""}${n}</button>`;
  /* im Heft: rechts neben die Überschrift „Material zum Download“; ohne Kasten sitzt der Knopf nur auf der Heftseite */
  async function anbringen(st, id, erneut) {
    const l = await liste(id);
    for (const [seite, b] of Object.entries(l)) {
      const s = b.kasten && st.seitenEl[b.kasten[0] - 1]; if (!s || s.querySelector(".hm-knopf")) continue;
      const [, , y0, x1, y1] = b.kasten;
      s.insertAdjacentHTML("beforeend", knopfHtml(id, seite, b.m.length));
      const k = s.lastElementChild; k.classList.add("imheft"); k.style.left = (x1 * 100 + 1.1).toFixed(2) + "%"; k.style.top = ((y0 + y1) * 50).toFixed(2) + "%";
      k.addEventListener("pointerdown", e => e.stopPropagation());
      k.addEventListener("click", e => { e.stopPropagation(); oeffnen(k, id, seite, () => erneut(b.kasten[0])); });
    }
  }
  document.addEventListener("click", e => {
    const k = e.target.closest?.(".hm-knopf:not(.imheft)"); if (!k) return;
    e.preventDefault(); e.stopPropagation(); const [id, s] = k.dataset.hm.split("|"); oeffnen(k, id, s, null);
  }, true);

  /* ein einzelnes Blatt im Leser (Beleg im Thema) */
  const ansehen = (id, m, seite, danach) => window.PdfLeser.oeffne({ url: new URL(url(id, m[2]), document.baseURI).href, seite, blaetter: true, titel: name(m), dateiname: name(m) + ".pdf", schluessel: `material:${id}/${m[2]}`, danach });
  async function blatt(id, beitrag, datei, seite) { zu(); const m = (await liste(id))[beitrag]?.m.find(m => m[2] === datei); if (m) ansehen(id, m, seite); }

  window.HeftMaterial = { knopfHtml, anbringen, oeffnen, blatt, zu };
})();
