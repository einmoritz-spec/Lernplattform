/* Darstellung: dunkler Modus und Akzentfarbe – für das ganze Grundschulportal (Portal, Arbeitsblatt, Zettel).
   Gespeichert in localStorage: gsp.dunkel ("1"/"0"), gsp.akzent (Schlüssel aus FARBEN oder leer = Fachfarben).
   Die Klassen werden schon im <head> gesetzt (kein helles Aufblitzen), hier nur Knöpfe und Umschalten. */
window.GSD = (() => {
  "use strict";
  /* Schnellwahl unter der Farbfläche; frei wählbar ist jede Farbe (gespeichert als #rrggbb) */
  const FARBEN = ["#2d6cdf", "#0e8a93", "#23935a", "#7c8f1c", "#c48a0e", "#d9622b", "#e2513b", "#c2417a", "#7a5cc7", "#546178"];
  const IC = {
    sonne: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
    mond: '<svg viewBox="0 0 24 24"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>',
  };
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem("gsp." + k); if (v === null) localStorage.removeItem("gsp." + k); else localStorage.setItem("gsp." + k, v); } catch { return null; } };
  const html = document.documentElement;
  const istDunkel = () => ls("dunkel") === "1";
  const istHex = a => /^#[0-9a-f]{6}$/i.test(a || "");
  const akzent = () => { const a = ls("akzent"); return istHex(a) ? a.toLowerCase() : ""; };
  /* Farbumrechnung HSV <-> Hex */
  const hex2hsv = h => { const r = parseInt(h.slice(1, 3), 16) / 255, g = parseInt(h.slice(3, 5), 16) / 255, b = parseInt(h.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), d = max - Math.min(r, g, b); let hu = 0;
    if (d) hu = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(hu * 60 + 360) % 360, max ? d / max : 0, max]; };
  const hsv2hex = (h, s, v) => { const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
    return "#" + [f(5), f(3), f(1)].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join(""); };
  /* nur anzeigen (beim Ziehen), ohne zu speichern */
  function zeigeAkzent(a) { if (a) { html.dataset.akzent = "frei"; html.style.setProperty("--akzent-wahl", a); } else { delete html.dataset.akzent; html.style.removeProperty("--akzent-wahl"); }
    document.querySelectorAll("[data-gs-akzent]").forEach(k => { k.innerHTML = punkt(a); }); }

  function anwenden() {
    const d = istDunkel(), a = akzent();
    html.classList.toggle("gs-dunkel", d);
    if (document.body) document.body.classList.toggle("ab-dunkel", d);
    zeigeAkzent(a);
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = d ? "#1b1d20" : "#faf8f4";
    document.querySelectorAll("[data-gs-dunkel]").forEach(k => { if (!k.querySelector(".gsd-wechsel")) k.innerHTML = WECHSEL; k.dataset.tip = d ? "Heller Modus (d)" : "Dunkler Modus (d)"; k.setAttribute("aria-label", k.dataset.tip); });
  }
  const punkt = a => `<i class="gsd-punkt${a ? "" : " fach"}"${a ? ` style="--p:${a}"` : ""}></i>`;
  /* Sonne und Mond übereinander – CSS dreht das eine heraus, das andere herein */
  const WECHSEL = `<span class="gsd-wechsel">${IC.sonne.replace("<svg", '<svg class="gsd-sonne"')}${IC.mond.replace("<svg", '<svg class="gsd-mond"')}</span>`;
  /* Umschalten: neues Aussehen wächst als Kreis aus dem Knopf (View Transitions); ohne Unterstützung oder bei „Bewegung reduzieren“ sofort */
  let laeuft = null;
  function setzeDunkel(an, von) {
    const los = () => { ls("dunkel", an ? "1" : "0"); anwenden(); document.dispatchEvent(new CustomEvent("gs-darstellung")); };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return los();
    laeuft?.skipTransition();
    const k = (von?.getClientRects().length ? von : null) || [...document.querySelectorAll("[data-gs-dunkel]")].find(b => b.getClientRects().length);
    const r = k ? k.getBoundingClientRect() : { left: innerWidth - 60, top: 20, width: 0, height: 0 };
    const x = r.left + r.width / 2, y = r.top + r.height / 2, rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const zu = !an; // zurück zu hell: das Dunkle zieht sich in den Knopf zurück
    html.classList.add("gs-wechsel"); html.classList.toggle("gs-wechsel-zu", zu);
    laeuft = document.startViewTransition(los);
    laeuft.ready.then(() => {
      const kreis = [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`];
      html.animate({ clipPath: zu ? kreis.reverse() : kreis },
        { duration: zu ? 460 : 520, easing: zu ? "cubic-bezier(.55,0,.7,.4)" : "cubic-bezier(.3,0,.2,1)", fill: "both",
          pseudoElement: zu ? "::view-transition-old(root)" : "::view-transition-new(root)" });
    }).catch(() => { });
    laeuft.finished.finally(() => { html.classList.remove("gs-wechsel", "gs-wechsel-zu"); laeuft = null; });
  }
  function setzeAkzent(a) { ls("akzent", a || null); anwenden(); document.dispatchEvent(new CustomEvent("gs-darstellung")); }

  /* Farbwahl: kleines Feld direkt unter dem Knopf – Fachfarben, Farbfläche, Farbton, Schnellwahl, Hex */
  let pop = null, popKnopf = null;
  function zu() { pop?.remove(); pop = null; popKnopf?.setAttribute("aria-expanded", "false"); popKnopf = null; }
  function auf(knopf) {
    if (pop && popKnopf === knopf) return zu();
    zu(); popKnopf = knopf; knopf.setAttribute("aria-expanded", "true");
    let [h, sa, v] = hex2hsv(akzent() || "#2d6cdf");
    pop = document.createElement("div"); pop.className = "gsd-pop";
    pop.innerHTML = `<button class="gsd-fach" data-fach><i class="gsd-punkt fach"></i>Fachfarben</button>
      <div class="gsd-flaeche" aria-label="Sättigung und Helligkeit"><i class="gsd-griff"></i></div>
      <div class="gsd-ton" aria-label="Farbton"><i class="gsd-griff"></i></div>
      <div class="gsd-fuss"><div class="gsd-schnell">${FARBEN.map(c => `<button data-c="${c}" style="--p:${c}" aria-label="${c}"></button>`).join("")}</div>
      <input class="gsd-hex" maxlength="7" spellcheck="false" aria-label="Farbcode"></div>`;
    document.body.appendChild(pop);
    const fl = pop.querySelector(".gsd-flaeche"), ton = pop.querySelector(".gsd-ton"), hx = pop.querySelector(".gsd-hex"), fach = pop.querySelector("[data-fach]");
    const zeichne = (frei = true) => {
      const c = hsv2hex(h, sa, v);
      fl.style.setProperty("--h", Math.round(h));
      const g1 = fl.firstElementChild; g1.style.left = sa * 100 + "%"; g1.style.top = (1 - v) * 100 + "%"; g1.style.setProperty("--g", c);
      const g2 = ton.firstElementChild; g2.style.left = h / 3.6 + "%"; g2.style.setProperty("--g", `hsl(${h} 100% 50%)`);
      if (document.activeElement !== hx) hx.value = frei ? c : "";
      hx.placeholder = c;
      fach.classList.toggle("an", !frei);
      return c;
    };
    zeichne(!!akzent());
    const ziehen = (el, setze) => el.addEventListener("pointerdown", e => {
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      const bewege = ev => { const r = el.getBoundingClientRect(); setze(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (ev.clientY - r.top) / r.height))); zeigeAkzent(zeichne()); };
      bewege(e); el.onpointermove = bewege;
      el.onpointerup = el.onpointercancel = () => { el.onpointermove = el.onpointerup = el.onpointercancel = null; setzeAkzent(zeichne()); };
    });
    ziehen(fl, (x, y) => { sa = x; v = 1 - y; });
    ziehen(ton, x => { h = Math.min(359.9, x * 360); });
    fach.onclick = () => { setzeAkzent(""); zeichne(false); };
    pop.querySelector(".gsd-schnell").onclick = e => { const c = e.target.dataset.c; if (!c) return; [h, sa, v] = hex2hsv(c); hx.blur(); setzeAkzent(zeichne()); };
    hx.oninput = () => { let t = hx.value.trim(); if (!t.startsWith("#")) t = "#" + t; if (istHex(t)) { [h, sa, v] = hex2hsv(t.toLowerCase()); setzeAkzent(zeichne()); } };
    hx.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); zu(); } e.stopPropagation(); };
    hx.onblur = () => zeichne(!!akzent());
    const r = knopf.getBoundingClientRect(), b = pop.offsetWidth;
    pop.style.top = Math.round(r.bottom + 6) + "px";
    pop.style.left = Math.round(Math.max(8, Math.min(innerWidth - b - 8, r.right - b))) + "px";
  }

  document.addEventListener("click", e => {
    const d = e.target.closest("[data-gs-dunkel]"); if (d) { e.preventDefault(); setzeDunkel(!istDunkel(), d); return; }
    const k = e.target.closest("[data-gs-akzent]"); if (k) { e.preventDefault(); e.stopPropagation(); auf(k); return; }
  });
  document.addEventListener("pointerdown", e => { if (pop && !e.target.closest(".gsd-pop, [data-gs-akzent], [data-gs-farbwahl]")) zu(); }, true);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && pop) { e.stopImmediatePropagation(); zu(); return; }
    if (e.key !== "d" || e.ctrlKey || e.altKey || e.metaKey || e.target.matches?.("input, textarea, select") || e.target.isContentEditable) return;
    if ([...document.querySelectorAll(".overlay")].some(o => !o.hidden)) return;
    e.preventDefault(); setzeDunkel(!istDunkel());
  }, true);
  addEventListener("resize", zu); addEventListener("scroll", () => { if (pop && document.activeElement?.className !== "gsd-hex") zu(); }, { passive: true });
  /* anderer Tab hat umgestellt */
  addEventListener("storage", e => { if (e.key === "gsp.dunkel" || e.key === "gsp.akzent") { anwenden(); document.dispatchEvent(new CustomEvent("gs-darstellung")); } });

  if (document.body) anwenden(); else document.addEventListener("DOMContentLoaded", anwenden);
  return { istDunkel, setzeDunkel, akzent, setzeAkzent, anwenden, FARBEN, IC, punkt, farbwahl: auf,
    /* fertige Knöpfe für andere Kopfleisten (Arbeitsblatt) */
    knoepfe: (cls = "") => `<button class="${cls}" data-gs-dunkel data-tip="${istDunkel() ? "Heller Modus (d)" : "Dunkler Modus (d)"}">${WECHSEL}</button>` };
})();
