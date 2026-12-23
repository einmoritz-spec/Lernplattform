/* Seite eines Zeitschriftenhefts: links Titelseite und „Heft öffnen“, rechts der Inhalt in Spalten und die Themen,
   darunter die Nachbarhefte. ← → blättert. Kachel, Reihe und Beitragszeile kommen aus js/zeitschriften.js. */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const PFEIL = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  /* Materialangabe aus dem Heft: Liegen die Blätter hinter dem Knopf, bleibt nur stehen, was man sonst noch braucht */
  function noetig(a, dateien) {
    let t = a.material || ""; if (!t) return "";
    if (dateien) { t = (t.match(/zusätzlich (?:benötigt:?\s*)?(.+)$/s) || [])[1] || ""; }
    return t.replace(/^(?:zusätzlich )?benötigt:?\s*/i, "").replace(/(\s+(M|[a-d]))+$/, "").trim();
  }
  let akt = null;

  async function zeige(el, { heft: h, hefte, thema, pdf }) {
    await ZSStart.ladeCover();
    const l = hefte.filter(x => x.reihe === h.reihe).sort(ZSStart.neueste), i = l.indexOf(h), n = ZSStart.nr(h);
    const gruppen = ZSStart.ARTEN.map(([art, name]) => [name || art, h.artikel.filter(a => a.art === art)]).filter(g => g[1].length);
    const themen = [...new Set(h.artikel.flatMap(a => a.themen))].map(thema).filter(Boolean);
    const zu = (x, name, d) => x ? `<a href="#/zeitschriften/${x.id}" data-blatt aria-label="${name}: ${esc(x.titel)}">${PFEIL(d)}</a>` : `<span>${PFEIL(d)}</span>`;
    el.innerHTML = `<div class="hf">
      <aside class="hf-l"><div class="hf-fest">${h.pdf || pdf.da ? `<button class="hf-c" data-zsheft="${h.id}|1" tabindex="-1" aria-hidden="true">${ZSStart.cover(h, { gross: true })}</button>` : `<div class="hf-c">${ZSStart.cover(h, { gross: true })}</div>`}
        <div class="hf-k">${h.nur ? `<p class="hf-nur">Nur Material</p>` : `${h.pdf || pdf.da ? `<button class="hf-auf" data-zsheft="${h.id}|1">Heft öffnen</button>` : ""}${h.pdf ? "" : `<button class="hf-pdf">${pdf.da ? "PDF ersetzen" : "PDF hinterlegen"}</button>`}`}</div></div></aside>
      <header class="hf-kopf"><div><h1 lang="de">${esc(h.titel)}</h1><p>${esc(h.reihenname)}, <span>${n ? `Heft ${n}, ` : ""}${esc(h.jahr)}</span></p></div>${l.length > 1 ? `<div class="hf-blatt">${zu(l[i - 1], "Neueres Heft", "M15 6l-6 6 6 6")}${zu(l[i + 1], "Älteres Heft", "M9 6l6 6-6 6")}</div>` : ""}</header>
      <div class="hf-m"><div class="hf-i"></div>
        ${themen.length ? `<nav class="hf-t" aria-label="Themen">${themen.map(t => `<a href="${esc(t.href)}">${esc(t.titel)}</a>`).join("")}</nav>` : ""}</div>
      ${l.length > 1 ? `<div class="hf-w"></div>` : ""}</div>`;
    const teile = gruppen.flatMap(([name, as], g) => as.map(a => {
      const m = noetig(a, h.mat?.[a.seite]);
      return { g, name: gruppen.length > 1 ? name : "", html: ZSStart.beitrag(h, a, `${a.text && a.text.trim() !== a.titel.trim() ? `<p>${a.text}</p>` : ""}${m ? `<p class="hf-n">${h.mat?.[a.seite] ? "Außerdem nötig" : "Material"}: ${esc(m)}</p>` : ""}`) };
    }));
    akt = { el, h, l, teile, i: el.querySelector(".hf-i"), w: el.querySelector(".hf-w") }; inhalt(); nachbarn();
    const p = el.querySelector(".hf-pdf"); if (p) p.onclick = pdf.waehlen;
    /* Blättern ersetzt die Adresse: Zurück führt gleich zur Übersicht */
    el.querySelectorAll("[data-blatt]").forEach(a => a.onclick = e => { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); location.replace(a.href); });
  }
  /* Inhalt auf Spalten verteilen: möglichst gleich hoch und möglichst ohne eine Rubrik zu trennen; geht es nicht anders,
     steht ihr Name in der nächsten Spalte noch einmal, damit alle Spalten gleich beginnen */
  function inhalt() {
    const { i: el, teile: t } = akt, KOPF = 60, n = Math.min(t.length, Math.max(1, Math.min(3, Math.floor((el.clientWidth + 48) / 508))));
    const spalte = (a, b) => t.slice(a, b).map((x, k) => (x.name && (!k || t[a + k - 1].g !== x.g) ? `<h2>${esc(x.name)}</h2>` : "") + x.html).join("");
    el.style.setProperty("--n", n);
    el.innerHTML = `<div>${spalte(0, t.length)}</div>`; if (n === 1) return;
    const hoch = [...el.querySelectorAll(".zs-zeile")].map(z => z.offsetHeight), ideal = el.firstElementChild.offsetHeight / n;
    const hoehe = (a, b) => { let s = 0; for (let k = a; k < b; k++) s += hoch[k] + (t[k].name && (k === a || t[k - 1].g !== t[k].g) ? KOPF : 0); return s; };
    let best = null;
    const suche = (a, rest, max, strafe, schnitte) => {
      if (rest === 1) { const w = Math.max(max, hoehe(a, t.length)) + strafe; if (!best || w < best.w) best = { w, schnitte: [...schnitte, t.length] }; return; }
      for (let b = a + 1; b <= t.length - rest + 1; b++) suche(b, rest - 1, Math.max(max, hoehe(a, b)), strafe + (t[b].name && t[b].g === t[b - 1].g ? ideal * .1 : 0), [...schnitte, b]);
    };
    suche(0, n, 0, 0, [0]);
    el.innerHTML = best.schnitte.slice(1).map((b, k) => `<div>${spalte(best.schnitte[k], b)}</div>`).join("");
  }
  const da = () => akt?.el.querySelector(".hf") && /^#\/zeitschriften\/./.test(location.hash);
  function nachbarn() { if (akt.w) akt.w.innerHTML = ZSStart.reihe(akt.l, ZSStart.spalten(akt.w), akt.h); }
  let t = 0, breite = innerWidth;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (da() && innerWidth !== breite) { breite = innerWidth; inhalt(); nachbarn(); } }, 120); });
  document.addEventListener("keydown", e => {
    if (!da() || e.altKey || e.ctrlKey || e.metaKey || !/^Arrow(Left|Right)$/.test(e.key) || e.target.matches?.("input, textarea") || document.querySelector(".overlay:not([hidden]), .pdl-box, .hm-liste")) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const a = akt.l[akt.l.indexOf(akt.h) + (e.key === "ArrowRight" ? 1 : -1)]; if (a) location.replace("#/zeitschriften/" + a.id);
  }, true);
  window.ZSHeft = { zeige };
})();
