/* Bildschirmtastatur für Touch-Geräte (Handy, Tablet) – ersetzt in Textfeldern die Tastatur des Geräts.
   Einbinden: <script src="../gemeinsam/tastatur-belegung.js" defer></script>
              <script src="../gemeinsam/tastatur.js" defer data-sprache="en" data-akzent="#ffc845" data-akzent-text="#1b1f27"
                      data-haupt="#1b2b4f" data-kopf=".topbar,.subbar" data-dunkel=".gs-dunkel"></script>
   Felder: data-tastatur="de|en|mix|ziffern|term|zahl|aus" (am Feld oder einem Vorfahren), enterkeyhint, data-tastatur-gruppe (Container),
   Mathe: data-tastatur-var="t" (Variable), data-tastatur-extra="; < >" (Zusatzreihe, ␣ = Leerzeichen); Optionen standard="term", ziffern="zahl".
   Eigene Ebenen eines Fachs: Bildschirmtastatur.belege({ ebenen, tasten, varianten }), siehe unten bei „belege“ und chemie/js/tastatur.js;
   data-tastatur-zeile="₂ ⁺ →" gibt mehrzeiligen Textfeldern eine Zusatzreihe über den Buchstaben.
   Die Systemtastatur bleibt über inputmode="none" zu; Schreibmarke, Markieren und Einfügen macht weiter der Browser.
   Plan und Entscheidungen: gemeinsam/plan/TASTATUR_PLAN.md · Prüfen: python3 gemeinsam/tools/tastatur_pruefen.py */
window.Bildschirmtastatur = (() => {
  "use strict";
  const B = window.TastaturBelegung;
  const SKRIPT = document.currentScript;
  const KEY = "lernplattform:tastatur", HW = "lernplattform:tastatur-hw";
  const html = document.documentElement;
  const jetzt = () => performance.now();
  const touch = matchMedia("(hover: none) and (pointer: coarse)").matches;
  const kannVibrieren = typeof navigator.vibrate === "function";
  const STANDARD = { an: null, gross: true, vibration: false, aussehen: "hell", groesse: "mittel" };
  const lesen = () => { try { return { ...STANDARD, ...(JSON.parse(localStorage.getItem(KEY)) || {}) }; } catch { return { ...STANDARD }; } };
  let E = lesen();
  let hw = (() => { try { return sessionStorage.getItem(HW) === "1"; } catch { return false; } })();
  const gewollt = () => E.an == null ? touch : !!E.an;
  const aktiv = () => gestartet && gewollt() && !hw;

  const IC = {
    shift: '<svg viewBox="0 0 24 24" class="lpt-i-aus"><path d="M12 4.5 4.5 12.5h4v6h7v-6h4z"/></svg><svg viewBox="0 0 24 24" class="lpt-i-an"><path d="M12 4.5 4.5 12.5h4v6h7v-6h4z" fill="currentColor"/></svg>',
    del: '<svg viewBox="0 0 24 24"><path d="M9 5.5h10.5a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H9L3 12z"/><path d="M12.2 9.4l5 5M17.2 9.4l-5 5"/></svg>',
    zeile: '<svg viewBox="0 0 24 24"><path d="M19.5 5.5v6.5a2 2 0 0 1-2 2H5"/><path d="M9 10l-4 4 4 4"/></svg>',
    weiter: '<svg viewBox="0 0 24 24"><path d="M4.5 12h14.5M13.5 6.5 19 12l-5.5 5.5"/></svg>',
    fertig: '<svg viewBox="0 0 24 24"><path d="M4.5 12.5l4.6 4.6L19.5 6.8"/></svg>',
    suche: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.2 15.2 20 20"/></svg>',
    weg: '<svg viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6"/></svg>',
    vor: '<svg viewBox="0 0 24 24"><path d="M15 5.5 8.5 12l6.5 6.5"/></svg>',
    nach: '<svg viewBox="0 0 24 24"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>',
    tastatur: '<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2.2"/><path d="M6 9.6h.01M9 9.6h.01M12 9.6h.01M15 9.6h.01M18 9.6h.01M6 12.5h.01M18 12.5h.01M8.5 15h7"/></svg>',
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const TYPEN = new Set(["", "text", "search", "tel", "url"]);
  const MATHE = new Set(["term", "fx", "zahl"]);   // Mathe-Ebenen (gemeinsam/plan/TASTATUR_MATHE_PLAN.md)
  const EIGEN = {};                                // Ebenen der Fächer: name → { reihen, raster, max, breit, … }
  const eigen = () => { const d = EIGEN[ebene]; return !d ? null : d.breit && innerWidth >= (d.ab || 600) && innerHeight >= (d.abHoehe || 560) ? { ...d, ...d.breit, istBreit: true } : d; };
  const tex = t => { try { return window.katex ? window.katex.renderToString(t, { throwOnError: false }) : esc(t); } catch { return esc(t); } };

  let opt = {}, gestartet = false;
  let root = null, tasten = null, leiste = null, extraEl = null, extraJetzt = null, vorschauEl = null, variantenEl = null, chip = null, spiegel = null;
  let feld = null, offen = false;
  let ebene = "buchstaben", sprache = "en", sprachTaste = false, art = "en", schmal = true, layoutKey = "";
  let shift = "aus", shiftAuto = false, shiftZeit = 0;
  let tippZiel = null, tippZeit = -1e9, letzteTaste = -1e9, letzterZeiger = 0, schliessT = 0;
  const wahl = new WeakMap();           // von Hand gewählte Sprache je Feld
  const zeiger = new Map();             // aktive Finger auf der Tastatur

  // ------------------------------------------------------------------ Felder
  function istFeld(el){
    if(!el || el.nodeType !== 1 || el.closest("#lpt-tastatur")) return false;
    if(el.tagName === "INPUT"){ if(!TYPEN.has((el.getAttribute("type") || "").toLowerCase())) return false; }
    else if(el.tagName !== "TEXTAREA") return false;
    if(el.readOnly || el.disabled) return false;
    return el.closest("[data-tastatur]")?.dataset.tastatur !== "aus";
  }
  function stumm(f){   // Systemtastatur aus
    if(f.dataset.lptIm == null) f.dataset.lptIm = f.hasAttribute("inputmode") ? f.getAttribute("inputmode") : "-";
    if(f.getAttribute("inputmode") !== "none") f.setAttribute("inputmode", "none");
  }
  function laut(f){    // Systemtastatur wieder wie vorher
    const a = f.dataset.lptIm; if(a == null) return;
    if(a === "-") f.removeAttribute("inputmode"); else f.setAttribute("inputmode", a);
    delete f.dataset.lptIm;
  }
  function anwenden(wurzel){
    if(!wurzel || wurzel.nodeType !== 1) return;
    const liste = wurzel.matches("input, textarea") ? [wurzel] : wurzel.querySelectorAll("input, textarea");
    if(aktiv()) liste.forEach(f => { if(istFeld(f)) stumm(f); });
    else liste.forEach(laut);
  }
  const sichtbarEl = x => x.getClientRects().length > 0 && getComputedStyle(x).visibility !== "hidden";
  const gruppe = f => f.closest("[data-tastatur-gruppe], .card, .dialog, .popover, [role=dialog], form") || f.closest("main");
  function felderVon(f){
    const g = f.type === "search" ? null : gruppe(f);
    if(!g) return [f];
    return [...g.querySelectorAll("input, textarea")].filter(x => x === f || (x.type !== "search" && istFeld(x) && sichtbarEl(x)));
  }
  function feldArt(f){
    const a = f.closest("[data-tastatur]")?.dataset.tastatur;
    if(a) return a;
    const im = f.dataset.lptIm && f.dataset.lptIm !== "-" ? f.dataset.lptIm : f.getAttribute("inputmode");
    if(im === "numeric" || im === "decimal" || f.type === "tel") return opt.ziffern || "ziffern";
    if(f.type === "search") return "mix";
    return opt.standard || opt.sprache || "en";
  }
  function enterArt(f){
    if(f.tagName === "TEXTAREA") return "zeile";
    const h = (f.getAttribute("enterkeyhint") || "").toLowerCase();
    if(h === "search" || f.type === "search") return "suche";
    if(h === "next") return "weiter";
    if(h) return "fertig";
    const l = felderVon(f);
    return l.indexOf(f) < l.length - 1 ? "weiter" : "fertig";
  }
  const grossFeld = f => f.tagName === "TEXTAREA" || f.hasAttribute("data-tastatur-gross");
  // Variable eines Mathe-Feldes: data-tastatur-var, sonst „Term mit t“ im Platzhalter, sonst x
  const varVon = f => f?.closest("[data-tastatur-var]")?.dataset.tastaturVar || (/\b(?:mit|nach)\s+([a-z])\b/.exec(f?.placeholder || "") || [])[1] || "x";

  // ------------------------------------------------------------------ Aufbau
  function bauen(){
    if(root) return;
    root = document.createElement("div");
    root.id = "lpt-tastatur"; root.className = "lpt";
    root.setAttribute("role", "group"); root.setAttribute("aria-label", "Bildschirmtastatur"); root.setAttribute("data-keep-de", "");
    root.innerHTML = `<div class="lpt-griff" data-f="weg" role="button" aria-label="${B.ansage.weg}">${IC.weg}</div>
      <div class="lpt-innen"><div class="lpt-leiste">
        <div class="lpt-lk" data-f="vor" role="button" aria-label="${B.ansage.vor}">${IC.vor}</div>
        <div class="lpt-lk" data-f="nach" role="button" aria-label="${B.ansage.nach}">${IC.nach}</div>
        <span class="lpt-zahl"></span><i class="lpt-frei"></i>
        <div class="lpt-lk" data-f="weg" role="button" aria-label="${B.ansage.weg}">${IC.weg}</div></div>
        <div class="lpt-extra" hidden></div><div class="lpt-tasten"></div></div>
      <div class="lpt-vorschau" hidden></div><div class="lpt-varianten" hidden></div>`;
    tasten = root.querySelector(".lpt-tasten"); leiste = root.querySelector(".lpt-leiste"); extraEl = root.querySelector(".lpt-extra");
    vorschauEl = root.querySelector(".lpt-vorschau"); variantenEl = root.querySelector(".lpt-varianten");
    document.body.appendChild(root);
    // Berührungen gehören nur der Tastatur: nichts davon erreicht die Seite (z. B. „lange drücken = Übersetzung“)
    const fuerSich = e => e.stopPropagation();
    root.addEventListener("pointerdown", e => { fuerSich(e); runter(e); });
    root.addEventListener("pointermove", e => { fuerSich(e); bewegen(e); });
    root.addEventListener("pointerup", e => { fuerSich(e); hoch(e); });
    root.addEventListener("pointercancel", e => { fuerSich(e); ende(e.pointerId); });
    root.addEventListener("lostpointercapture", e => { if(zeiger.has(e.pointerId)) ende(e.pointerId); });
    const halt = e => { fuerSich(e); if(e.cancelable) e.preventDefault(); };
    for(const t of ["touchstart", "touchmove", "touchend", "touchcancel"]) root.addEventListener(t, halt, { passive: false });
    for(const t of ["mousedown", "mouseup", "contextmenu", "dblclick", "selectstart"]) root.addEventListener(t, halt);
    root.addEventListener("click", e => {   // Bildschirmleser ohne Zeigerereignisse
      fuerSich(e);
      if(jetzt() - letzterZeiger < 700) return;
      const el = e.target.closest("[data-k],[data-f],[data-m]"); if(!el) return;
      const z = { el, k: el.dataset.k, f: el.dataset.f, m: el.dataset.m, x0: 0, y0: 0, x: 0, y: 0 };
      if(z.f === "del") loeschen(false); else ausloesen(z);
    });
    aussehen();
  }
  function aussehen(){
    if(!root) return;
    const d = opt.dunkelSel ? html.matches(opt.dunkelSel) || document.body.matches(opt.dunkelSel) : false;
    root.classList.toggle("lpt-dunkel", d);
    root.classList.toggle("lpt-navy", !d && E.aussehen === "navy");
    for(const [k, v] of Object.entries({ "--lpt-fach-akzent": opt.akzent, "--lpt-fach-akzent-tinte": opt.akzentText, "--lpt-fach-haupt": opt.haupt, "--lpt-fach-haupt-tinte": opt.hauptText }))
      if(v) root.style.setProperty(k, v);
  }

  function tokens(reihe){
    return reihe.split(" ").filter(Boolean).map(t => {
      const e = t.match(/^\{(m|zu):([^:{}]+)(?::([\d.]+))?\}$/);   // {m:name:2} breite Taste, {zu:ebene:2} Wechsel in eine eigene Ebene
      if(e) return e[1] === "m" ? { m: e[2], w: +(e[3] || 1) } : { zu: e[2], w: +(e[3] || 1) };
      const m = t.match(/^\{(\w+)(?::([\w.]+))?\}$/);
      if(!m) return { k: t, w: 1 };
      if(m[1] === "m") return { m: m[2], w: 1 };
      if(m[1] === "halb") return { halb: true, w: +(m[2] || 0.5) };
      return { f: m[1], w: +(m[2] || 1) };
    });
  }
  function tasteHtml(t){
    const st = `style="flex-grow:${t.w}${eigen()?.raster ? `;grid-column:span ${t.w}` : ""}"`;
    if(t.halb) return `<i class="lpt-halb" ${st}></i>`;
    if(t.zu) return `<div class="lpt-t lpt-fn lpt-wechsel" data-f="zu" data-zu="${t.zu}" ${st} role="button" aria-label="${esc(EIGEN[t.zu]?.name || t.zu)}"><span>${EIGEN[t.zu]?.taste || esc(t.zu)}</span></div>`;
    if(t.m) return matheHtml(t.m, st);
    if(t.k != null){
      const b = /^\p{L}$/u.test(t.k) ? " data-b" : "";
      const lage = t.k === "," || t.k === "." ? " lpt-tief" : t.k === "'" || t.k === '"' ? " lpt-hoch" : "";
      const m = !MATHE.has(ebene) ? "" : /^\p{L}$/u.test(t.k) ? " lpt-mv" : /^[\d,.]$/.test(t.k) ? "" : " lpt-mo";
      return `<div class="lpt-t${lage}${m}" data-k="${esc(t.k)}"${b} ${st} role="button" aria-label="${esc(t.k)}"><span>${m === " lpt-mv" ? tex(t.k) : esc(t.k)}</span></div>`;
    }
    const a = `role="button" aria-label="${B.ansage[t.f] || t.f}"`;
    switch(t.f){
      case "shift": return `<div class="lpt-t lpt-fn" data-f="shift" data-zustand="aus" ${st} ${a}>${IC.shift}</div>`;
      case "del": return `<div class="lpt-t lpt-fn" data-f="del" ${st} ${a}>${IC.del}</div>`;
      case "enter": return `<div class="lpt-t lpt-enter" data-f="enter" ${st} ${a}></div>`;
      case "space": return `<div class="lpt-t lpt-space" data-f="space" ${st} ${a}><span>${esc(ebene === "buchstaben" ? B.namen[sprache] || "" : "")}</span></div>`;
      case "zahlen": return `<div class="lpt-t lpt-fn" data-f="zahlen" ${st} ${a}>123</div>`;
      case "zeichen": return `<div class="lpt-t lpt-fn" data-f="zeichen" ${st} ${a}>#+=</div>`;
      case "buchstaben": return `<div class="lpt-t lpt-fn" data-f="buchstaben" ${st} ${a}>ABC</div>`;
      case "sprache": return `<div class="lpt-t lpt-fn lpt-klein" data-f="sprache" ${st} ${a}>${sprache === "de" ? "EN" : "DE"}</div>`;
      case "term": return `<div class="lpt-t lpt-fn" data-f="term" ${st} ${a}>${ebene === "zahl" ? `<span class="lpt-mtext">${tex("x\\;\\surd\\;\\pi")}</span>` : "123"}</div>`;
      case "fx": return `<div class="lpt-t lpt-fn" data-f="fx" ${st} ${a}>${tex("f(x)")}</div>`;
      case "pfeile": return `<div class="lpt-pf" ${st}><div class="lpt-t lpt-fn" data-f="links" role="button" aria-label="${B.ansage.links}">${IC.vor}</div><div class="lpt-t lpt-fn" data-f="rechts" role="button" aria-label="${B.ansage.rechts}">${IC.nach}</div></div>`;
    }
    return "";
  }
  function matheBeschriftung(name){
    const sp = B.mathe[name] || {};
    return sp.tex != null ? tex(sp.tex) : sp.html ?? esc(sp.text ?? name);
  }
  function matheHtml(name, st){
    const sp = B.mathe[name]; if(!sp) return "";
    const kl = (sp.art === "v" ? " lpt-mv" : sp.art === "o" ? " lpt-mo" : "") + (sp.klasse ? " " + sp.klasse : "");
    return `<div class="lpt-t lpt-m${kl}" data-m="${esc(name)}"${sp.vorschau ? " data-vorschau" : ""} ${st} role="button" aria-label="${esc(sp.ansage || sp.text || sp.tex || name)}">${sp.ecke ? `<small>${esc(sp.ecke)}</small>` : ""}<span>${matheBeschriftung(name)}</span></div>`;
  }
  // Jede Ebene (Buchstaben je Sprache, Zahlen, Zeichen, Ziffern, Mathe) wird einmal gebaut und danach nur umgeschaltet
  const ebenen = new Map();
  let aktiv_ = null;
  function zeichnen(){
    const breit = ebene === "term" && innerWidth >= 900;
    const eig = eigen();
    const key = ebene + "|" + sprache + "|" + sprachTaste + "|" + (breit || !!eig?.istBreit);
    if(key !== layoutKey){
      layoutKey = key;
      let c = ebenen.get(key);
      if(!c){
        const reihen = ebene === "buchstaben"
          ? [...(B.buchstaben[sprache] || B.buchstaben.en), sprachTaste || sprache !== (opt.sprache || "en") ? B.untenSprache : B.unten]
          : eig ? eig.reihen : B[breit ? "termBreit" : ebene];
        c = document.createElement("div"); c.className = "lpt-ebene" + (eig ? ` lpt-eigen lpt-e-${ebene}${eig.istBreit ? " lpt-e-breit" : ""}` : "");
        c.innerHTML = reihen.map(r => `<div class="lpt-reihe${eig?.raster ? " lpt-raster" : ""}"${eig?.raster ? ` style="--lpt-n:${eig.raster}"` : ""}>${tokens(r).map(tasteHtml).join("")}</div>`).join("");
        tasten.appendChild(c); ebenen.set(key, c);
      }
      for(const x of ebenen.values()){ const an = x === c; x.hidden = !an; x.classList.toggle("lpt-an", an); }
      aktiv_ = c;
      root.dataset.ebene = ebene; root.dataset.sprache = sprache;
    }
    zeigeShift(); zeigeEnter(); zeigeVar(); zeigeExtra();
  }
  // Variablentaste zeigt die Variable des Feldes
  function zeigeVar(){
    const v = varVon(feld);
    aktiv_?.querySelectorAll('[data-m="var"]').forEach(t => { if(t.dataset.var !== v){ t.dataset.var = v; t.innerHTML = `<span>${tex(v)}</span>`; t.setAttribute("aria-label", v); } });
  }
  // Zusatzreihe mit Zeichen für das Thema (data-tastatur-extra), nur in Mathe-Ebenen
  function zeigeExtra(){
    const zeile = feld?.tagName === "TEXTAREA" && ebene === "buchstaben";
    const s = !feld ? "" : MATHE.has(ebene) ? feld.closest("[data-tastatur-extra]")?.dataset.tastaturExtra || "" : zeile ? feld.closest("[data-tastatur-zeile]")?.dataset.tastaturZeile || "" : "";
    extraEl.classList.toggle("lpt-zeile", zeile);
    if(s === extraJetzt) return;
    extraJetzt = s;
    extraEl.innerHTML = s ? `<div class="lpt-reihe">${s.split(" ").filter(Boolean).map(z => z === "␣"
      ? `<div class="lpt-t lpt-mo lpt-x" data-k=" " role="button" aria-label="${B.ansage.space}"><span>␣</span></div>`
      : `<div class="lpt-t lpt-mo lpt-x" data-k="${esc(z)}" role="button" aria-label="${esc(z)}"><span>${/^\p{L}$/u.test(z) ? tex(z) : esc(z)}</span></div>`).join("")}</div>` : "";
    extraEl.hidden = !s;
  }
  function zeigeShift(){
    const s = aktiv_?.querySelector('[data-f="shift"]');
    if(s) s.dataset.zustand = shift;
    root.classList.toggle("lpt-gross", shift !== "aus" && ebene === "buchstaben");
  }
  let enterJetzt = "";
  function zeigeEnter(){
    const e = aktiv_?.querySelector('[data-f="enter"]'); if(!e || !feld) return;
    const a = enterArt(feld);
    if(e.dataset.art !== a || e.innerHTML === ""){ e.dataset.art = a; e.innerHTML = IC[a]; }
    enterJetzt = a;
  }
  function zeigeLeiste(){
    const l = feld ? felderVon(feld) : [];
    schmal = l.length < 2 || EIGEN[art]?.leiste === false;
    root.toggleAttribute("data-schmal", schmal);
    if(schmal) return;
    const i = l.indexOf(feld);
    leiste.querySelector(".lpt-zahl").textContent = `${i + 1} / ${l.length}`;
    leiste.querySelector('[data-f="vor"]').classList.toggle("lpt-aus", i <= 0);
    leiste.querySelector('[data-f="nach"]').classList.toggle("lpt-aus", i >= l.length - 1);
  }

  // ------------------------------------------------------------------ Größe und Platz
  function messen(){
    if(!root) return;
    const w = innerWidth, h = innerHeight, quer = w > h * 1.15;
    const handy = Math.min(w, h) < 560;
    let kh = quer ? (h < 480 ? 34 : h < 600 ? 38 : 40) : (handy ? 44 : 50);
    let fs = quer ? (h < 480 ? 17 : 19) : (handy ? 20 : 22);
    const f = { klein: .88, mittel: 1, gross: 1.12 }[E.groesse] || 1;
    kh *= f; fs *= f;
    const gap = handy || quer ? 6 : 7, pad = handy ? 5 : 7, eig = eigen(), reihen = eig ? eig.reihen.length : 4;
    const zusatz = extraEl && !extraEl.hidden;
    const extra = (schmal ? 0 : 40) + (zusatz ? Math.round(kh * .78) + gap : 0);
    if(eig?.hoehe) kh *= eig.hoehe;
    const max = h * (quer ? 0.5 : reihen > 4 ? 0.44 : 0.4);
    const gesamt = pad * 2 + reihen * kh + (reihen - 1) * gap + extra;
    if(gesamt > max) kh = (max - pad * 2 - (reihen - 1) * gap - extra) / reihen;
    kh = Math.max(30, Math.round(kh));
    const st = root.style;
    st.setProperty("--lpt-kh", kh + "px"); st.setProperty("--lpt-fs", Math.round(Math.min(fs, kh * .5)) + "px");
    st.setProperty("--lpt-gap", gap + "px"); st.setProperty("--lpt-pad", pad + "px");
    const breite = eig ? eig.max || 720 : ebene === "ziffern" || ebene === "zahl" ? 460 : MATHE.has(ebene) ? (w >= 900 ? 1240 : 720) : 1100;
    st.setProperty("--lpt-max", Math.min(w, breite) + "px");
    root.classList.toggle("lpt-handy", w < 600);
    html.style.setProperty("--lpt-h", hoehe() + "px");
    html.classList.toggle("lpt-eng", offen && h < 640);
  }
  const hoehe = () => root ? root.offsetHeight + (schmal ? 22 : 0) : 0;
  function obenFrei(){
    if(html.classList.contains("lpt-eng")) return 0;
    let o = 0;
    if(opt.kopf) document.querySelectorAll(opt.kopf).forEach(k => {
      const p = getComputedStyle(k).position; if(p !== "fixed" && p !== "sticky") return;
      const r = k.getBoundingClientRect(); if(r.height && r.top < 140 && r.bottom > o) o = r.bottom;
    });
    return o;
  }
  // Schreibmarke in mehrzeiligen Feldern: über einen unsichtbaren Spiegel mit gleicher Schrift und Breite gemessen
  function marke(f){
    const cs = getComputedStyle(f);
    if(!spiegel){ spiegel = document.createElement("div"); spiegel.className = "lpt-spiegel"; spiegel.setAttribute("aria-hidden", "true"); document.body.appendChild(spiegel); }
    for(const p of ["boxSizing", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth",
      "borderStyle", "fontFamily", "fontSize", "fontWeight", "fontStyle", "lineHeight", "letterSpacing", "wordSpacing", "textTransform", "textIndent", "tabSize"]) spiegel.style[p] = cs[p];
    spiegel.style.width = f.getBoundingClientRect().width + "px";
    spiegel.textContent = f.value.slice(0, f.selectionEnd ?? f.value.length);
    const m = document.createElement("span"); m.textContent = "\u200b"; spiegel.appendChild(m);
    return { top: m.offsetTop - (parseFloat(cs.borderTopWidth) || 0), lh: parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4 };
  }
  // Schreibmarke innerhalb des Feldes sichtbar halten (Feld mit eigener Scrollleiste)
  function innenSichtbar(f){
    if(f.tagName !== "TEXTAREA" || f.scrollHeight <= f.clientHeight + 1) return;
    const { top, lh } = marke(f);
    if(top < f.scrollTop) f.scrollTop = Math.max(0, top - 4);
    else if(top + lh > f.scrollTop + f.clientHeight) f.scrollTop = top + lh - f.clientHeight + 6;
  }
  // Schreibmarke in Bildschirmkoordinaten [oben, unten]
  function markePos(f = feld){
    if(!f) return null;
    const r = f.getBoundingClientRect();
    if(f.tagName !== "TEXTAREA") return [r.top, r.bottom];
    const { top, lh } = marke(f);
    const y = r.top + f.clientTop + top - f.scrollTop;
    return [y, y + lh];
  }
  function inFixiert(f){ for(let e = f; e && e !== document.body; e = e.parentElement) if(getComputedStyle(e).position === "fixed") return true; return false; }
  function scrollbarVon(f){
    for(let e = f.parentElement; e && e !== document.body && e !== html; e = e.parentElement){
      const o = getComputedStyle(e).overflowY;
      if((o === "auto" || o === "scroll") && e.scrollHeight > e.clientHeight + 2) return e;
    }
    return null;
  }
  let sichtT = 0;
  function sichtbar(weich){
    cancelAnimationFrame(sichtT);
    sichtT = requestAnimationFrame(() => {
      const f = feld; if(!f || !offen || !f.isConnected) return;
      innenSichtbar(f);
      const unten = innerHeight - hoehe() - 12, oben = obenFrei() + 10;
      const hoch = f.getBoundingClientRect();
      let [t, b] = f.tagName === "TEXTAREA" && hoch.height > (unten - oben) * .6 ? markePos(f).map((y, i) => i ? Math.min(y, hoch.bottom) : Math.max(y, hoch.top)) : [hoch.top, hoch.bottom];
      if(t >= oben && b <= unten) return;
      const ziel = oben + (unten - oben) * (f.tagName === "TEXTAREA" ? .6 : .55);
      let d = (t + b) / 2 - ziel;
      if(b - t > unten - oben) d = t - oben;
      const box = scrollbarVon(f);
      if(box){
        const vorher = box.scrollTop; box.scrollTop += d; d -= box.scrollTop - vorher;
        if(Math.abs(d) < 2) return;
      }
      if(inFixiert(f)) return;
      window.scrollBy({ top: d, behavior: weich ? "smooth" : "auto" });
    });
  }

  // ------------------------------------------------------------------ Öffnen / Schließen
  function oeffnen(f){
    if(!aktiv() || !istFeld(f)) return;
    bauen();
    clearTimeout(schliessT);
    stumm(f);
    const neu = f !== feld;
    feld = f;
    if(neu || !offen) einrichten(true);
    if(!offen){
      offen = true;
      aussehen();
      root.offsetHeight;   // Startlage für die Einblende-Animation
      root.dataset.offen = "1";
      html.classList.add("lpt-offen");
      verlaufRein();
    }
    messen();
    sichtbar(true);
    chipZeigen(false);
  }
  function einrichten(neu){
    art = feldArt(feld);
    sprache = wahl.get(feld) || (art === "de" ? "de" : art === "en" ? "en" : opt.sprache || "en");
    if(sprache !== "de" && sprache !== "en") sprache = "en";
    sprachTaste = ((art === "de" || art === "mix") && (opt.sprache || "en") !== "de") || wahl.has(feld);
    if(neu){ ebene = MATHE.has(art) ? art : art === "ziffern" ? "ziffern" : "buchstaben"; shift = "aus"; shiftAuto = false; }
    autoGross(); zeichnen(); zeigeLeiste();
  }
  function schliessen(){
    clearTimeout(schliessT);
    if(!offen) return;
    offen = false;
    zeiger.forEach((z, id) => ende(id)); variantenZu(); vorschau(null);
    delete root.dataset.offen;
    html.classList.remove("lpt-offen", "lpt-eng");
    feld = null;
    verlaufRaus();
  }
  function pruefeFeld(){
    const a = document.activeElement;
    if(offen && a === feld && feld.isConnected) return;   // Feld unverändert aktiv (auch wenn es gerade schreibgeschützt ist)
    if(a && a !== document.body && istFeld(a) && aktiv()) oeffnen(a);
    else schliessen();
  }
  function einklappen(){ const f = feld; schliessen(); f?.blur(); }

  // Zurück-Geste (Android, iOS) schließt zuerst die Tastatur: eigener Verlaufseintrag, solange sie offen ist
  let gepusht = false, popIgnorieren = 0, altRestore = null;
  function verlaufRein(){
    if(gepusht) return;
    try {
      history.pushState({ ...(history.state || {}), lpt: 1 }, "");
      gepusht = true;
      if(altRestore == null){ altRestore = history.scrollRestoration; history.scrollRestoration = "manual"; }
    } catch {}
  }
  function verlaufRaus(){
    if(!gepusht) return;
    gepusht = false;
    if(history.state && history.state.lpt){ popIgnorieren++; history.back(); }
    else restoreZurueck();
  }
  function restoreZurueck(){ if(altRestore != null){ try { history.scrollRestoration = altRestore; } catch {} altRestore = null; } }
  addEventListener("popstate", e => {
    if(popIgnorieren){ popIgnorieren--; restoreZurueck(); return; }
    if(gepusht && offen){ gepusht = false; restoreZurueck(); const f = feld; schliessen(); f?.blur(); return; }
    if(e.state && e.state.lpt && !offen){ popIgnorieren++; history.back(); }   // übrig gebliebener Eintrag: überspringen
  });

  // ------------------------------------------------------------------ Tippen
  function bereit(){
    if(!feld || !feld.isConnected){ pruefeFeld(); return false; }
    if(document.activeElement !== feld) feld.focus({ preventScroll: true });
    return true;
  }
  const CODE = { Enter: "Enter", Backspace: "Backspace", " ": "Space" };
  function senden(typ, key, f = feld){
    if(!f) return false;
    return f.dispatchEvent(new KeyboardEvent(typ, { key, code: CODE[key] || "", bubbles: true, cancelable: true, composed: true }));
  }
  function einfuegen(t){
    if(!feld || feld.readOnly) return;
    let ok = false;
    try { ok = document.execCommand("insertText", false, t); } catch {}
    if(!ok){
      const s = feld.selectionStart, e = feld.selectionEnd, max = feld.maxLength > -1 ? feld.maxLength : Infinity;
      if(feld.value.length - (e - s) + t.length > max) return;
      feld.setRangeText(t, s, e, "end");
      feld.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: t }));
    }
  }
  function zeichen(t){
    if(!bereit()) return;
    letzteTaste = jetzt();
    const f = feld;
    if(senden("keydown", t, f) && feld === f) einfuegen(t);
    senden("keyup", t, f);
    if(shift === "einmal"){ shift = "aus"; shiftAuto = false; }
    if((ebene === "zahlen" || ebene === "zeichen") && (t === " " || t === "'")) { ebene = "buchstaben"; }
    nachher();
  }
  function loeschen(wortweise){
    if(!bereit()) return;
    letzteTaste = jetzt();
    const f = feld;
    if(!senden("keydown", "Backspace", f) || feld !== f){ senden("keyup", "Backspace", f); return nachher(); }
    if(!feld.readOnly){
      let s = feld.selectionStart, e = feld.selectionEnd;
      if(s === e && wortweise){
        const v = feld.value; let i = s;
        while(i > 0 && /\s/.test(v[i - 1])) i--;
        while(i > 0 && !/\s/.test(v[i - 1])) i--;
        if(i < s){ feld.setSelectionRange(i, s); s = i; }
      } else if(s === e && EIGEN[art]?.loeschen){   // zusammengehörige Zeichen auf einmal, etwa „Na“
        const n = EIGEN[art].loeschen(feld.value.slice(0, s));
        if(n > 1){ feld.setSelectionRange(s - n, s); s -= n; }
      }
      if(s !== e || s > 0){
        let ok = false;
        try { ok = document.execCommand("delete"); } catch {}
        if(!ok){
          const a = feld.selectionStart, b = feld.selectionEnd, von = a === b ? Math.max(0, a - 1) : a;
          feld.setRangeText("", von, b, "end");
          feld.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "deleteContentBackward" }));
        }
      }
    }
    senden("keyup", "Backspace", f);
    nachher();
  }
  function enter(){
    if(!bereit()) return;
    letzteTaste = jetzt();
    const f = feld, vorher = f.value;
    const frei = senden("keydown", "Enter", f);
    if(frei && f.tagName === "TEXTAREA" && feld === f) einfuegen("\n");
    senden("keyup", "Enter", f);
    if(frei && f.tagName !== "TEXTAREA"){
      // Seite reagiert nicht selbst auf Enter: Formular absenden, sonst zum nächsten Feld bzw. Tastatur zu
      setTimeout(() => {
        if(document.activeElement !== f || !f.isConnected || f.value !== vorher) return;
        if(f.form){ f.form.requestSubmit ? f.form.requestSubmit() : f.form.submit(); return; }
        const l = felderVon(f), n = l[l.indexOf(f) + 1];
        if(n) springen(n); else einklappen();
      }, 0);
    }
    nachher();
    setTimeout(() => { letzteTaste = jetzt(); if(offen) pruefeFeld(); if(offen && feld){ einrichten(false); messen(); sichtbar(false); } }, 60);
  }
  // Mathe-Taste: Vorlage mit Schreibmarke („|“), Markierung wird eingeschlossen; Bruch je nach Stelle
  function matheTaste(name){
    if(!bereit()) return;
    letzteTaste = jetzt();
    const sp = B.mathe[name]; if(!sp) return;
    const ein = name === "var" ? varVon(feld) : sp.ein;
    const a = feld.selectionStart ?? feld.value.length, e = feld.selectionEnd ?? a, v = feld.value, sel = v.slice(a, e);
    let text, pos;
    if(ein === "BRUCH"){
      if(sel){ text = `(${sel})/()`; pos = text.length - 1; }
      else if(/[\p{L}\p{N})π²³]$/u.test(v.slice(0, a))){ text = "/()"; pos = 2; }
      else { text = "()/()"; pos = 1; }
    } else {
      const k = ein.indexOf("|");
      if(k >= 0){ const vor = ein.slice(0, k), nach = ein.slice(k + 1); text = vor + sel + nach; pos = sel ? text.length : vor.length; }
      else { text = sel && ein[0] === "^" ? `(${sel})${ein}` : ein; pos = text.length; }
    }
    einfuegen(text);
    if(ein === "BRUCH" || ein.includes("|") || sel) try { feld.setSelectionRange(a + pos, a + pos); } catch {}
    if(EIGEN[ebene]?.zurueck){ ebene = art; zeichnen(); messen(); }   // Auswahlebene (Periodensystem): nach einer Taste zurück
    nachher();
  }
  // ‹ ›: Schreibmarke bewegen; in Mathe vom Zähler direkt in den Nenner bzw. in die Hochzahl und zurück
  function pfeil(d){
    if(!bereit()) return;
    letzteTaste = jetzt();
    const v = feld.value, a = feld.selectionStart ?? 0, e = feld.selectionEnd ?? a, m = MATHE.has(ebene);
    let p;
    if(a !== e) p = d < 0 ? a : e;
    else if(d > 0){ const t = m && /^\)(?:\/\(|\^\()?/.exec(v.slice(a)); p = Math.min(v.length, a + (t ? t[0].length : 1)); }
    else { const t = m && /(?:\)\/|\)\^)\($/.exec(v.slice(0, a)); p = Math.max(0, a - (t ? t[0].length : 1)); }
    try { feld.setSelectionRange(p, p); } catch {}
    sichtbar(false);
  }
  function nachher(){
    autoGross(); zeichnen();
    sichtbar(false);
  }
  function autoGross(){
    if(!feld || !E.gross || shift === "fest" || ebene !== "buchstaben" || !grossFeld(feld)) return;
    const v = feld.value.slice(0, feld.selectionStart ?? feld.value.length);
    const soll = /(^\s*|[.!?]\s+|\n\s*)$/.test(v);
    if(soll && shift === "aus"){ shift = "einmal"; shiftAuto = true; }
    else if(!soll && shift === "einmal" && shiftAuto){ shift = "aus"; shiftAuto = false; }
  }
  function shiftTippen(){
    const t = jetzt();
    if(shift === "aus"){ shift = "einmal"; shiftZeit = t; }
    else if(shift === "einmal") shift = t - shiftZeit < 380 && !shiftAuto ? "fest" : "aus";
    else shift = "aus";
    shiftAuto = false;
    zeigeShift();
  }
  function markeSchieben(n){
    if(!bereit()) return;
    const p = Math.max(0, Math.min(feld.value.length, (n < 0 ? feld.selectionStart : feld.selectionEnd) + n));
    feld.setSelectionRange(p, p);
    letzteTaste = jetzt();
  }
  function springen(n){
    if(!n) return;
    letzteTaste = jetzt();
    n.focus({ preventScroll: true });
    const l = n.value.length; try { n.setSelectionRange(l, l); } catch {}
    if(document.activeElement === n && n !== feld) oeffnen(n);
  }
  function nachbar(d){
    const l = felderVon(feld); const n = l[l.indexOf(feld) + d];
    if(n) springen(n);
  }
  const gross = () => shift !== "aus" && ebene === "buchstaben";
  const zeichenFuer = k => gross() && /^\p{L}$/u.test(k) && k !== "ß" ? k.toUpperCase() : k;
  function variantenVon(k){
    if(MATHE.has(ebene)){ const s = B.variantenMathe?.[k]; return s ? s.split(" ") : null; }
    const s = (sprache === "de" && B.variantenDe[k]) || B.varianten[k];
    return s ? s.split(" ").map(zeichenFuer) : null;
  }
  // Varianten einer Mathe-Taste: Einträge sind Zeichen oder { m: Tastenname }
  function matheVarianten(name){
    if(name === "var"){ const v = varVon(feld); return [v, ...B.variablen.split(" ").filter(x => x !== v)]; }
    const s = B.mathe[name]?.v; if(!s) return null;
    return s.split(" ").map(x => B.mathe[x] ? { m: x } : x);
  }
  function vibrieren(){ if(E.vibration && kannVibrieren) try { navigator.vibrate(8); } catch {} }

  // ------------------------------------------------------------------ Finger auf der Tastatur
  function tasteBei(x, y){
    const el = document.elementFromPoint(x, y);
    return el && root.contains(el) ? el.closest("[data-k],[data-f],[data-m]") : null;
  }
  function druck(el, an){ el?.classList.toggle("lpt-druck", an); }
  function runter(e){
    e.preventDefault();
    letzterZeiger = jetzt();
    const el = e.target.closest("[data-k],[data-f],[data-m]");
    if(!el || !feld) return;
    if(el.classList.contains("lpt-aus")) return;
    // schnelles Tippen mit zwei Fingern: die vorige Taste sofort auslösen
    zeiger.forEach((z, id) => { if(z.k != null && !z.varianten){ ausloesen(z); ende(id); } });
    const z = { el, k: el.dataset.k, f: el.dataset.f, m: el.dataset.m, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY };
    zeiger.set(e.pointerId, z);
    druck(el, true); vibrieren();
    if(z.k != null){
      vorschau(el);
      if(variantenVon(z.k)) z.langT = setTimeout(() => variantenAuf(z), 340);
    } else if(z.m){
      vorschau(el);
      if(matheVarianten(z.m)) z.langT = setTimeout(() => variantenAuf(z), 340);
    } else if(z.f === "links" || z.f === "rechts"){
      const d = z.f === "links" ? -1 : 1; z.gedrueckt = true;
      pfeil(d); z.n = 0;
      const rep = () => { z.n++; pfeil(d); z.langT = setTimeout(rep, 70); };
      z.langT = setTimeout(rep, 420);
    } else if(z.f === "del"){
      loeschen(false); z.n = 0;
      const rep = () => { z.n++; loeschen(z.n > 12); z.langT = setTimeout(rep, z.n > 12 ? 170 : 65); };
      z.langT = setTimeout(rep, 420);
    } else if(z.f === "shift"){ shiftTippen(); }
  }
  function bewegen(e){
    const z = zeiger.get(e.pointerId); if(!z) return;
    z.x = e.clientX; z.y = e.clientY;
    if(z.varianten){ variantenWahl(z); return; }
    if(z.f === "space"){
      const schritt = innerWidth < 600 ? 9 : 12;
      if(!z.wisch && Math.abs(z.x - z.x0) > 14){ z.wisch = true; z.xw = z.x0 + Math.sign(z.x - z.x0) * 14; druck(z.el, false); }
      if(z.wisch){ const n = Math.trunc((z.x - z.xw) / schritt); if(n){ markeSchieben(n); z.xw += n * schritt; } }
      return;
    }
    if(z.k != null && !z.m){
      const u = tasteBei(z.x, z.y);
      if(u && u !== z.el && u.dataset.k != null){
        clearTimeout(z.langT); druck(z.el, false);
        z.el = u; z.k = u.dataset.k; druck(u, true); vorschau(u);
        if(variantenVon(z.k)) z.langT = setTimeout(() => variantenAuf(z), 340);
      }
    }
  }
  function hoch(e){
    const z = zeiger.get(e.pointerId); if(!z) return;
    ausloesen(z); ende(e.pointerId);
  }
  function ende(id){
    const z = zeiger.get(id); if(!z) return;
    clearTimeout(z.langT); druck(z.el, false);
    zeiger.delete(id);
    if(z.varianten) variantenZu();
    if(!zeiger.size) vorschau(null);
  }
  function ausloesen(z){
    if(z.fertig) return; z.fertig = true;
    if(z.varianten){ const v = z.varianten[z.sel]; if(v != null){ if(typeof v === "object") matheTaste(v.m); else zeichen(v); } return; }
    if(z.m) return matheTaste(z.m);
    if(z.k != null) return zeichen(zeichenFuer(z.k));
    switch(z.f){
      case "space": if(!z.wisch) zeichen(" "); else { letzteTaste = jetzt(); nachher(); } break;
      case "enter": enter(); break;
      case "zahlen": ebene = MATHE.has(art) ? (art === "zahl" || EIGEN[art] ? art : "term") : art === "ziffern" ? "ziffern" : "zahlen"; zeichnen(); messen(); break;
      case "zu": ebene = z.el.dataset.zu === "zurueck" ? art : z.el.dataset.zu; zeichnen(); messen(); sichtbar(false); break;
      case "term": ebene = "term"; zeichnen(); messen(); break;
      case "fx": ebene = "fx"; zeichnen(); messen(); break;
      case "links": if(!z.gedrueckt) pfeil(-1); break;
      case "rechts": if(!z.gedrueckt) pfeil(1); break;
      case "zeichen": ebene = "zeichen"; zeichnen(); break;
      case "buchstaben": ebene = "buchstaben"; autoGross(); zeichnen(); messen(); break;
      case "sprache": sprache = sprache === "de" ? "en" : "de"; wahl.set(feld, sprache); sprachTaste = true; zeichnen(); break;
      case "vor": nachbar(-1); break;
      case "nach": nachbar(1); break;
      case "weg": einklappen(); break;
    }
  }
  function vorschau(el){
    if(!vorschauEl) return;
    if(!el || !root.classList.contains("lpt-handy") || (el.dataset.k == null && el.dataset.vorschau == null)){ vorschauEl.hidden = true; return; }
    const r = el.getBoundingClientRect(), rr = root.getBoundingClientRect();
    const w = Math.max(r.width + 16, 46), h = r.height + 20;
    vorschauEl.textContent = el.dataset.k != null ? zeichenFuer(el.dataset.k) : el.querySelector("span").textContent;
    Object.assign(vorschauEl.style, { width: w + "px", height: h + "px",
      left: Math.max(2, Math.min(rr.width - w - 2, r.left - rr.left + r.width / 2 - w / 2)) + "px", top: (r.top - rr.top - h + 4) + "px" });
    vorschauEl.hidden = false;
  }
  function variantenAuf(z){
    const liste = z.m ? matheVarianten(z.m) : variantenVon(z.k); if(!liste) return;
    vorschau(null);
    z.varianten = liste; z.sel = Math.min(1, liste.length - 1);
    const r = z.el.getBoundingClientRect(), rr = root.getBoundingClientRect();
    const cw = Math.max(34, Math.min(48, r.width)), pad = 4;
    const breite = liste.length * cw + (liste.length - 1) * 2 + pad * 2;
    let left = r.left - rr.left + r.width / 2 - (z.sel + .5) * (cw + 2) - pad;
    left = Math.max(2, Math.min(rr.width - breite - 2, left));
    variantenEl.style.setProperty("--lpt-vw", cw + "px");
    const zeig = v => typeof v === "object" ? matheBeschriftung(v.m) : MATHE.has(ebene) && /^\p{L}$/u.test(v) ? tex(v) : esc(v);
    variantenEl.innerHTML = liste.map((v, i) => `<span class="lpt-v${i === z.sel ? " lpt-sel" : ""}">${zeig(v)}</span>`).join("");
    Object.assign(variantenEl.style, { left: left + "px", top: (r.top - rr.top - r.height - 18) + "px" });
    variantenEl.hidden = false;
    z.popLeft = rr.left + left + pad; z.cw = cw + 2; z.xs = z.x;
    vibrieren();
  }
  function variantenWahl(z){
    if(Math.abs(z.x - z.xs) < 8 && z.sel === Math.min(1, z.varianten.length - 1)) return;
    const i = Math.max(0, Math.min(z.varianten.length - 1, Math.floor((z.x - z.popLeft) / z.cw)));
    if(i !== z.sel){ z.sel = i; [...variantenEl.children].forEach((c, n) => c.classList.toggle("lpt-sel", n === i)); }
  }
  function variantenZu(){ if(variantenEl) variantenEl.hidden = true; }

  // ------------------------------------------------------------------ echte Tastatur, Knopf zum Zurückholen
  function chipZeigen(an){
    if(!an){ if(chip) chip.hidden = true; return; }
    if(!chip){
      chip = document.createElement("button");
      chip.id = "lpt-chip"; chip.type = "button"; chip.className = "lpt-chip";
      chip.setAttribute("aria-label", "Bildschirmtastatur einblenden"); chip.setAttribute("data-keep-de", "");
      chip.innerHTML = IC.tastatur;
      const halt = e => { if(e.cancelable) e.preventDefault(); };
      chip.addEventListener("pointerdown", halt); chip.addEventListener("mousedown", halt); chip.addEventListener("touchstart", halt, { passive: false });
      chip.addEventListener("touchend", e => { halt(e); zurueckholen(); }, { passive: false });
      chip.addEventListener("click", zurueckholen);
      document.body.appendChild(chip);
    }
    chip.hidden = false;
  }
  function zurueckholen(){
    hw = false; try { sessionStorage.removeItem(HW); } catch {}
    chipZeigen(false);
    anwenden(document.body);
    const a = document.activeElement;
    if(istFeld(a)) oeffnen(a);
  }
  function echteTaste(e){
    if(!e.isTrusted || hw || !gestartet || !gewollt() || e.isComposing) return;
    const k = e.key || "";
    if(k === "Unidentified" || k === "Process" || k === "Dead") return;
    if(!(k.length === 1 || /^(Backspace|Enter|Tab|Delete|Arrow|Home|End)/.test(k))) return;
    if(!istFeld(e.target)) return;
    hw = true; try { sessionStorage.setItem(HW, "1"); } catch {}
    const f = feld || e.target;
    schliessen();
    anwenden(document.body);
    if(document.activeElement === f) chipZeigen(true);
  }

  // ------------------------------------------------------------------ Seite beobachten
  function start(o = {}){
    if(gestartet) return api;
    const d = SKRIPT?.dataset || {};
    opt = { sprache: d.sprache || "en", akzent: d.akzent, akzentText: d.akzentText, haupt: d.haupt, hauptText: d.hauptText, kopf: d.kopf, dunkelSel: d.dunkel, standard: d.standard, ziffern: d.ziffern, ...o };
    gestartet = true;
    anwenden(document.body);
    new MutationObserver(liste => {
      for(const m of liste) for(const n of m.addedNodes) if(n.nodeType === 1 && n !== root && n !== spiegel) anwenden(n);
      if(offen && feld && !feld.isConnected) setTimeout(() => { if(offen && feld && !feld.isConnected) pruefeFeld(); }, 50);
    }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("pointerdown", e => {
      if(e.pointerType === "mouse" || !aktiv()) return;
      const f = e.target.closest?.("input, textarea");
      if(f && istFeld(f)){ stumm(f); tippZiel = f; tippZeit = jetzt(); }
    }, true);
    document.addEventListener("click", e => {
      if(offen || !aktiv()) return;
      const f = e.target;
      if(f === document.activeElement && istFeld(f) && (f === tippZiel || e.pointerType === "mouse")) oeffnen(f);
    }, true);
    document.addEventListener("focusin", e => {
      const f = e.target;
      if(!istFeld(f)){ return; }
      if(!aktiv()){ if(hw && gewollt()) chipZeigen(true); return; }
      stumm(f);
      clearTimeout(schliessT);
      const t = jetzt();
      if(offen || (f === tippZiel && t - tippZeit < 1500) || t - letzteTaste < 1000) oeffnen(f);
    });
    document.addEventListener("focusout", e => {
      if(chip && !chip.hidden && !istFeld(e.relatedTarget)) setTimeout(() => { if(!istFeld(document.activeElement)) chipZeigen(false); }, 50);
      if(!offen || e.target !== feld) return;
      if(istFeld(e.relatedTarget)) return;
      clearTimeout(schliessT);
      schliessT = setTimeout(pruefeFeld, 140);
    });
    document.addEventListener("keydown", echteTaste, true);
    document.addEventListener("selectionchange", () => { if(offen && document.activeElement === feld && !zeiger.size){ const v = shift; autoGross(); if(v !== shift) zeigeShift(); } });
    addEventListener("resize", () => { if(offen){ zeichnen(); messen(); sichtbar(false); } });
    document.addEventListener("gs-darstellung", aussehen);
    // App verlassen und zurück: Android stellt den Fokus wieder her und blendet dabei die Systemtastatur ein,
    // inputmode="none" zählt in dem Moment nicht. Schreibgeschützte Felder bekommen nie eine – also kurz sperren.
    let gesperrt = null, freiT = 0;
    const sperren = () => {
      const a = document.activeElement;
      if(!aktiv() || gesperrt || !istFeld(a)) return;
      clearTimeout(freiT);
      a.readOnly = true; gesperrt = a;
    };
    const freigeben = () => {
      clearTimeout(freiT);
      freiT = setTimeout(() => { const f = gesperrt; gesperrt = null; if(f) f.readOnly = false; }, 600);
    };
    document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" ? sperren() : freigeben());
    addEventListener("pagehide", sperren);
    addEventListener("pageshow", e => { if(e.persisted || gesperrt) freigeben(); });
    return api;
  }

  const api = {
    start,
    get verfuegbar(){ return touch; },
    kannVibrieren,
    einstellungen: () => ({ ...E, an: gewollt() }),
    setze(k, v){
      E[k] = v;
      try { localStorage.setItem(KEY, JSON.stringify(E)); } catch {}
      if(k === "an"){ if(v){ hw = false; try { sessionStorage.removeItem(HW); } catch {} } else schliessen(); anwenden(document.body); chipZeigen(false); }
      if(root){ aussehen(); if(offen){ einrichten(false); messen(); } }
    },
    schliessen: () => einklappen(),
    get offen(){ return offen; },
    markePos: () => markePos(),
    /* Eigene Ebenen eines Fachs. Ein Feld wählt sie mit data-tastatur="name".
       ebenen: { name: { reihen: ["…"], raster: 9 (gleich breite Spalten, Tastenbreiten dann ganzzahlig), max: 620 (größte Breite), hoehe: 1.1,
         leiste: false (keine Sprungleiste), breit: { reihen, raster, max }, ab: 600 (breite Fassung ab dieser Fensterbreite), abHoehe: 560,
         zurueck: true (nach einer Taste zur Ebene des Feldes), name, taste (Beschriftung der Taste {zu:name}), loeschen: textDavor → Anzahl } }
       tasten: wie „mathe“ in tastatur-belegung.js, dazu html, klasse, ecke (kleine Zahl), vorschau, ansage. {m:name:2} doppelt breit, {zu:zurueck} zurück. */
    belege({ ebenen: neu = {}, tasten: t = {}, varianten = {} }){
      Object.assign(B.mathe, t); Object.assign(B.variantenMathe, varianten);
      for(const [n, d] of Object.entries(neu)){ EIGEN[n] = d; MATHE.add(n); }
      layoutKey = "";
      if(offen) { einrichten(true); messen(); }
    },
  };
  if(SKRIPT && SKRIPT.hasAttribute("data-sprache")) start();
  return api;
})();
