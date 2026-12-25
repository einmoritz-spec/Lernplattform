/* Wortschatz-Browser
   – auf der Themenseite klein: nur die Wörter des Themas (Gruppen aus „### …“ im Abschnitt Wortschatz)
   – im Burger-Menü groß: alle Wörter aller Themen (daten/wortschatz.json) zusammen mit den Grammatik-Fachbegriffen
     (js/blatt/fachbegriffe-daten.js), Suche, Filter nach Fach und Klasse.
   Artikel, Silbentrennung und Mehrzahl stammen aus dem Duden Grundschulwörterbuch (gwb, mit S.-Beleg). */
window.Wortbrowser = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fett = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");   // **…** = im Buch fett
const ohneFett = s => String(s ?? "").replace(/\*\*/g, "");
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss");
const coll = new Intl.Collator("de", { sensitivity: "base", numeric: true });
const FACH = { mathe: "Mathe", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken", grammatik: "Grammatik" };
const IC = {
  suche: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  text: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 10h16M4 14h10M4 18h7"/><circle cx="18" cy="17" r="3"/><path d="m20.2 19.2 1.8 1.8"/></svg>',
  zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
};

/* ---------- Daten ---------- */
let alle = null;
function gesamtLaden() {
  return alle ||= Promise.all([
    fetch("daten/wortschatz.json").then(r => r.json()).catch(() => []),
    (window.FACHBEGRIFFE ? Promise.resolve() : (window.ladeSkriptWB?.("js/blatt/fachbegriffe-daten.js") || Promise.resolve())).catch(() => {}),
  ]).then(([ws]) => {
    const nach = new Map(ws.map(z => [norm(z.w), z]));
    for (const r of window.FACHBEGRIFFE || []) {
      const nm = window.fachbegriffNamen ? window.fachbegriffNamen(r) : { f: r[0], b: r[1] };
      const fb = { b: nm.b, bsp: r[2], g: r[3], q: r[4], s: r[5], f: nm.f };
      const z = nach.get(norm(r[0]));
      if (z) z.fb = fb;
      else { const n = { w: r[0], t: [], fb }; ws.push(n); nach.set(norm(r[0]), n); }
    }
    ws.sort((a, b) => coll.compare(a.w, b.w));
    for (const z of ws) {
      z.such = norm([z.w, ...z.t.map(t => String(t.e).replace(/<[^>]+>/g, " ")), z.fb ? z.fb.b + " " + z.fb.f + " " + ohneFett(z.fb.bsp) : ""].join(" "));
      z.faecher = new Set(z.t.map(t => t.f)); if (z.fb) z.faecher.add("grammatik");
      z.kl = new Set(z.t.flatMap(t => t.kl || []));
    }
    return { liste: ws, nach };
  });
}

/* ---------- gemeinsame Bausteine ---------- */
const artikel = z => z.art || (z.gwb && z.gwb.a) || "";
function kopfHtml(z) {
  const g = z.gwb || {}, art = artikel(z);
  const info = [];
  if (g.t && g.t.includes("|")) info.push(`<span class="wb-silben" data-tip="Silbentrennung (Duden)">${esc(g.t).replace(/\|/g, "<i>|</i>")}</span>`);
  const mz = z.mz || g.f;
  if (mz) info.push(`<span>${/^(die|der|das) /.test(mz) ? "Mehrzahl: " : ""}${esc(mz)}</span>`);
  if (g.s) info.push(`<a class="quelle" href="#" data-buch="gwb|${g.s}" data-tip="Duden – Das Grundschulwörterbuch · S. ${g.s}\nöffnet das PDF auf S. ${g.s}">S. ${g.s}</a>`);
  return `<div class="wb-kopf"><h3>${art ? `<span class="wb-art">${esc(art)}</span> ` : ""}${esc(z.w)}</h3>${info.length ? `<div class="wb-info">${info.join('<span class="wb-pkt">·</span>')}</div>` : ""}</div>`;
}
function bildHtml(src, w, bt) {
  if (!src) return "";
  const k = window.kleinBild ? window.kleinBild(src) : src;
  return `<figure class="wb-bild"><img src="${esc(k)}" data-gross="${esc(src)}" alt="${esc(bt || w)}" loading="lazy" decoding="async">${bt ? `<figcaption>${esc(bt)}</figcaption>` : ""}</figure>`;
}
function fbHtml(fb, w) {
  return `<div class="wb-fb"><div class="wb-fb-z">${fb.f !== w ? `<span>${esc(fb.f)}</span>` : ""}<b>${esc(fb.b).replace(/\n/g, "<br>")}</b></div>
    ${fb.bsp ? `<div class="wb-bsp">${fett(fb.bsp)}</div>` : ""}
    <div class="wb-q"><span>${esc(fb.g)}</span><a class="quelle" href="#" data-buch="${esc(fb.q)}|${fb.s}">S. ${fb.s}</a></div></div>`;
}
const fachPunkt = f => `<i class="wb-punkt" style="background:var(--${f === "grammatik" ? "deutsch" : f})"></i>`;

function tastatur(root, liste, waehle) {
  root.addEventListener("keydown", e => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const k = [...liste().querySelectorAll(".wb-w")];
    if (!k.length) return;
    let i = k.findIndex(b => b.classList.contains("an"));
    i = Math.max(0, Math.min(k.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)));
    e.preventDefault(); e.stopPropagation();
    waehle(+k[i].dataset.i); k[i].scrollIntoView({ block: "nearest" });
  });
}

/* ---------- Auswahl → Begriffskarten aufs Arbeitsblatt (js/blatt/bausteine-wortschatz.js) ---------- */
const RASTER = { 1: [1, 1], 2: [1, 2], 4: [2, 2], 6: [2, 3], 8: [2, 4], 9: [3, 3], 12: [3, 4], 16: [4, 4], 20: [4, 5] };
const INHALT = [["wort", "Wort"], ["wortbild", "Bild"], ["worterkl", "Erklärung"], ["alles", "Alles"], ["raten", "Rätsel"]];
const W = { wahl: new Map(), inhalt: "worterkl", ps: 8, leisten: new Set() };
const textOhne = h => { const d = document.createElement("div"); d.innerHTML = h || ""; d.querySelectorAll(".quelle,.ohnebeleg").forEach(x => x.remove()); return d.textContent.replace(/\s+/g, " ").trim(); };
const quelleVon = h => { const d = document.createElement("div"); d.innerHTML = h || ""; const q = d.querySelector(".quelle:not(.web)"); return q ? (q.dataset.tip || "").split("\n")[0] : ""; };
function zeile(it) {
  const t = s => String(s || "").replace(/[|\n]/g, " ").trim();
  return [`${it.art ? it.art + " " : ""}${t(it.w)}`, t(it.e), t(it.bild ? it.bild.replace(/^bilder\//, "bilder/") : ""), t(it.q)].join(" | ").replace(/( \| )+$/, "");
}
const rasterIc = n => { const [c, r] = RASTER[n]; let h = ""; for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) h += `<rect x="${1 + i * 14 / c + .6}" y="${1 + j * 20 / r + .6}" width="${14 / c - 1.2}" height="${20 / r - 1.2}" rx=".8"/>`; return `<svg viewBox="0 0 16 22" class="wb-rast">${h}</svg>`; };
function leisteZeichnen() {
  for (const el of W.leisten) {
    if (!el.isConnected) { W.leisten.delete(el); continue; }
    const n = W.wahl.size; el.hidden = !n; if (!n) continue;
    el.innerHTML = `<span class="wbl-n"><b>${n}</b> ${n === 1 ? "Karte" : "Karten"}</span>
      <span class="wbl-seg">${INHALT.map(([k, v]) => `<button data-inhalt="${k}"${W.inhalt === k ? ' class="an"' : ""}>${v}</button>`).join("")}</span>
      <span class="wbl-seg wbl-ps" data-tip="Karten pro Seite">${Object.keys(RASTER).map(k => `<button data-ps="${k}"${W.ps === +k ? ' class="an"' : ""} data-tip="${k} pro Seite">${rasterIc(k)}<i>${k}</i></button>`).join("")}</span>
      <button class="wbl-los">${'<svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/></svg>'}Aufs Arbeitsblatt</button>
      <button class="wbl-weg" data-tip="Auswahl aufheben">${IC.zu}</button>`;
  }
  document.querySelectorAll(".wbm-k[data-k]").forEach(k => k.classList.toggle("gew", W.wahl.has(k.dataset.k)));
}
function leiste(host) {
  const el = document.createElement("div"); el.className = "wbl"; el.hidden = true; host.appendChild(el); W.leisten.add(el);
  el.addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.inhalt) W.inhalt = b.dataset.inhalt;
    else if (b.dataset.ps) W.ps = +b.dataset.ps;
    else if (b.classList.contains("wbl-weg")) W.wahl.clear();
    else if (b.classList.contains("wbl-los")) { await aufsBlatt(el); return; }
    leisteZeichnen();
  });
  leisteZeichnen(); return el;
}
function waehlen(key, it) { W.wahl.has(key) ? W.wahl.delete(key) : W.wahl.set(key, it); leisteZeichnen(); }
async function aufsBlatt(el) {
  const knopf = el.querySelector(".wbl-los"); knopf.disabled = true;
  try {
    await window.Portal.blattKern();
    const doc = ABSpeicher.aktuell();
    const b = AB.vorschlagBaustein({ typ: "begriffskarten", d: { karten: [...W.wahl.values()].map(zeile).join("\n"), inhalt: W.inhalt, proSeite: String(W.ps) } });
    const bl = AB.B.begriffskarten?.blatt?.(b);
    if (bl && !doc.bs.some(x => x.typ !== "umbruch")) Object.assign(doc.s, bl);
    doc.bs.push(b); ABSpeicher.speichere(doc); window.Portal.zaehler?.();
    knopf.innerHTML = '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>Auf dem Arbeitsblatt';
    knopf.insertAdjacentHTML("afterend", `<a class="wbl-oeffnen" href="#/arbeitsblatt">Öffnen</a>`);
    el.querySelector(".wbl-oeffnen").onclick = () => { const ov = document.getElementById("fachb"); if (ov) ov.hidden = true; };
  } catch (err) { console.error(err); knopf.disabled = false; }
}
const wahlKnopf = '<button class="wb-wahl" data-tip="Für das Arbeitsblatt auswählen" aria-label="Auswählen"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9"/></svg></button>';

/* ---------- Themen-Browser (klein) ---------- */
function imText(seite, wort) {
  const stamm = norm(wort.replace(/\(.*?\)/g, "").trim());
  if (stamm.length < 3) return null;
  const re = new RegExp("(^|[^a-z])" + stamm.slice(0, Math.max(3, stamm.length - (stamm.length > 6 ? 2 : 0))).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  for (const el of seite.querySelectorAll(".abschnitt p, .abschnitt li, .abschnitt td, .abschnitt dd, .abschnitt summary")) {
    if (el.closest(".wb")) continue;
    if (re.test(norm(el.textContent))) return el;
  }
  return null;
}
function thema(el, t) {
  const WS = t.wortschatz.map((w, i) => ({ ...w, w: w.wort, i }));
  const gruppen = [...new Set(WS.map(w => w.gruppe || ""))];
  let gr = "", offen = -1;
  el.innerHTML = `<div class="wbm va">
    <div class="wbm-leiste">${WS.length > 12 ? `<label class="wb-such">${IC.suche}<input type="search" placeholder="Wort suchen …" autocomplete="off"></label>` : ""}
      ${gruppen.length > 1 ? `<div class="wbm-gr"><button data-g="" class="an">Alle <small>${WS.length}</small></button>${gruppen.map(g => `<button data-g="${esc(g)}">${esc(g)}</button>`).join("")}</div>` : ""}<button class="wbm-alle" data-tip="Alle gezeigten Wörter für das Arbeitsblatt auswählen"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="m8 12.5 3 3 5-6"/></svg>Auswählen</button></div>
    <div class="wbm-raster"></div></div>`;
  const raster = el.querySelector(".wbm-raster"), inp = el.querySelector("input");
  const key = w => t.id + ":" + w.w, item = w => ({ art: artikel(w), w: w.w, e: textOhne(w.erkl), bild: w.bild || "", q: quelleVon(w.erkl) });
  leiste(el.querySelector(".wbm"));
  el.querySelector(".wbm-alle")?.addEventListener("click", () => {
    const l = [...raster.querySelectorAll(".wbm-k")].map(k => WS[+k.dataset.i]); const alleDa = l.every(w => W.wahl.has(key(w)));
    for (const w of l) alleDa ? W.wahl.delete(key(w)) : W.wahl.set(key(w), item(w)); leisteZeichnen(); });
  const karte = w => {
    const auf = w.i === offen, art = artikel(w), g = w.gwb || {};
    const bild = w.bild ? `<img class="wbm-bild" src="${esc(window.kleinBild ? window.kleinBild(w.bild) : w.bild)}" alt="${esc(w.bt || w.w)}" loading="lazy" decoding="async"${w.bt ? ` data-tip="${esc(w.bt)}"` : ""}>` : "";
    const mehr = auf ? `<div class="wbm-mehr">${[g.t && g.t.includes("|") ? `<span class="wb-silben">${esc(g.t).replace(/\|/g, "<i>|</i>")}</span>` : "", (w.mz || g.f) ? `<span>${esc(w.mz || g.f)}</span>` : "",
        g.s ? `<a class="quelle" href="#" data-buch="gwb|${g.s}" data-tip="Duden – Das Grundschulwörterbuch · S. ${g.s}\nöffnet das PDF auf S. ${g.s}">S. ${g.s}</a>` : ""].filter(Boolean).join('<span class="wb-pkt">·</span>')}
        <button class="wb-text" hidden>${IC.text}Im Text</button><span class="wb-auch"></span></div>` : "";
    return `<div class="wbm-k${auf ? " auf" : ""}${bild ? " mit-bild" : ""}${W.wahl.has(key(w)) ? " gew" : ""}" data-i="${w.i}" data-k="${esc(key(w))}">${wahlKnopf}${bild}<div class="wbm-t"><b>${art ? `<span class="wb-art">${esc(art)}</span> ` : ""}${esc(w.w)}</b> <span class="wbm-e">${w.erkl}</span>${mehr}</div></div>`;
  };
  const zeichne = () => {
    const q = norm(inp?.value);
    const l = WS.filter(w => (!gr || (w.gruppe || "") === gr) && (!q || norm(w.w + " " + (w.art || "")).includes(q)));
    raster.innerHTML = l.length ? (gr || q || gruppen.length < 2 ? l.map(karte).join("")
      : gruppen.map(g => { const ws = l.filter(w => (w.gruppe || "") === g); return ws.length ? `<div class="wbm-g">${esc(g)}</div>${ws.map(karte).join("")}` : ""; }).join(""))
      : `<p class="wb-leer">Nichts gefunden.</p>`;
    if (offen >= 0) ergaenze();
  };
  const ergaenze = () => {
    const k = raster.querySelector(".wbm-k.auf"); if (!k) return;
    const w = WS[offen], seite = el.closest(".thema, main") || document, ziel = imText(seite, w.w), kn = k.querySelector(".wb-text");
    if (ziel) { kn.hidden = false; kn.onclick = e => { e.stopPropagation(); ziel.scrollIntoView({ behavior: "smooth", block: "center" }); ziel.classList.remove("wb-blitz"); void ziel.offsetWidth; ziel.classList.add("wb-blitz"); }; }
    gesamtLaden().then(({ nach }) => {
      const z = nach.get(norm(w.w)), box = k.querySelector(".wb-auch"); if (!z || !box) return;
      const andere = z.t.filter(x => x.id !== t.id);
      if (andere.length || z.fb) box.innerHTML = `${andere.map(x => `<a href="#/thema/${x.f}/${x.id}" data-tip="Auch im Thema (${esc(FACH[x.f])})">${fachPunkt(x.f)}${esc(x.ti)}</a>`).join("")}${z.fb ? `<button class="wb-zu-fb">${fachPunkt("grammatik")}Grammatik</button>` : ""}`;
      box.querySelector(".wb-zu-fb")?.addEventListener("click", e => { e.stopPropagation(); gesamt(z.w); });
    });
  };
  raster.addEventListener("click", e => {
    const wk = e.target.closest(".wb-wahl"); if (wk) { const w = WS[+wk.closest(".wbm-k").dataset.i]; waehlen(key(w), item(w)); return; }
    if (e.target.closest("a, .wb-text, .wb-zu-fb")) return;
    const k = e.target.closest(".wbm-k"); if (!k) return;
    offen = +k.dataset.i === offen ? -1 : +k.dataset.i; zeichne();
  });
  el.querySelector(".wbm-gr")?.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    gr = b.dataset.g; el.querySelectorAll(".wbm-gr button").forEach(x => x.classList.toggle("an", x === b)); zeichne();
  });
  inp?.addEventListener("input", zeichne);
  zeichne();
  return { zeige: wort => { gr = ""; el.querySelectorAll(".wbm-gr button").forEach((x, i) => x.classList.toggle("an", !i)); offen = WS.findIndex(w => w.w === wort); zeichne(); raster.querySelector(".wbm-k.auf")?.scrollIntoView({ block: "nearest" }); } };
}

/* ---------- Gesamtbrowser (Burger): dasselbe schlanke Raster über alle Fächer ---------- */
let G = { fach: "", kl: 0, q: "" };
const ohneBeleg = h => { const d = document.createElement("div"); d.innerHTML = h; d.querySelectorAll(".quelle,.ohnebeleg").forEach(x => x.remove()); return d.textContent.trim(); };
async function gesamt(start) {
  const ov = document.getElementById("fachb"), box = document.getElementById("fachbInhalt");
  box.classList.add("wb-gross-box");
  box.innerHTML = `<div class="wbg"><div class="wb-oben"><h2>Wortschatz</h2>
      <label class="wb-such">${IC.suche}<input type="search" placeholder="Wort, Thema oder Fachbegriff suchen …" autocomplete="off"></label><span class="wb-zahl"></span><button class="wb-schliessen" data-tip="Schließen">${IC.zu}</button>
      <div class="wb-filter">${Object.entries({ "": "Alle", ...FACH }).map(([k, v]) => `<button data-fach="${k}"${k === G.fach ? ' class="an"' : ""}>${k ? fachPunkt(k) : ""}${v}</button>`).join("")}
        <span class="wb-trenn"></span>${[0, 1, 2, 3, 4].map(k => `<button data-kl="${k}"${k === G.kl ? ' class="an"' : ""}>${k ? "Kl. " + k : "Alle Kl."}</button>`).join("")}</div></div>
    <div class="wbg-abc">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(b => `<button data-b="${b}">${b}</button>`).join("")}</div>
    <div class="wbg-rumpf va"><div class="wbm-raster"><p class="wb-leer">Lädt …</p></div></div></div>`;
  ov.hidden = false;
  const inp = box.querySelector(".wb-such input"), raster = box.querySelector(".wbm-raster"), rumpf = box.querySelector(".wbg-rumpf");
  G.q = start || ""; inp.value = G.q;
  const { liste: L } = await gesamtLaden();
  let sicht = [], gezeigt = 0, offen = null;
  const passt = z => (!G.fach || z.faecher.has(G.fach)) && (!G.kl || z.kl.has(G.kl) || (G.fach === "grammatik" && z.fb));
  const karte = z => {
    const auf = z === offen, art = artikel(z), g = z.gwb || {};
    const erst = z.fb ? esc(z.fb.b.split("\n")[0]) : ohneBeleg(z.t[0]?.e || "");
    const bild = z.bild ? `<img class="wbm-bild" src="${esc(window.kleinBild ? window.kleinBild(z.bild) : z.bild)}" alt="${esc(z.bt || z.w)}" loading="lazy" decoding="async">` : "";
    const pk = [...z.faecher].map(fachPunkt).join("");
    let mehr = "";
    if (auf) {
      const info = [g.t && g.t.includes("|") ? `<span class="wb-silben">${esc(g.t).replace(/\|/g, "<i>|</i>")}</span>` : "", (z.mz || g.f) ? `<span>${esc(z.mz || g.f)}</span>` : "",
        g.s ? `<a class="quelle" href="#" data-buch="gwb|${g.s}" data-tip="Duden – Das Grundschulwörterbuch · S. ${g.s}\nöffnet das PDF auf S. ${g.s}">S. ${g.s}</a>` : ""].filter(Boolean).join('<span class="wb-pkt">·</span>');
      mehr = `<div class="wbg-mehr">${info ? `<div class="wbm-mehr">${info}</div>` : ""}${z.fb ? fbHtml(z.fb, z.w) : ""}
        ${z.t.map(t => `<div class="wb-bed"><a class="wb-thema" href="#/thema/${t.f}/${t.id}">${fachPunkt(t.f)}${esc(t.ti)}${t.g ? `<small>${esc(t.g)}</small>` : ""}</a><div class="wb-erkl">${t.e}</div></div>`).join("")}</div>`;
    }
    return `<div class="wbm-k${auf ? " auf" : ""}${W.wahl.has("g:" + z.w) ? " gew" : ""}" data-w="${esc(z.w)}" data-k="${esc("g:" + z.w)}">${wahlKnopf}${bild}<div class="wbm-t"><b>${art ? `<span class="wb-art">${esc(art)}</span> ` : ""}${esc(z.w)}<span class="wbg-pk">${pk}</span></b> ${auf ? "" : `<span class="wbm-e">${erst}</span>`}${mehr}</div></div>`;
  };
  // Ohne Suche: je Buchstabe ein eigenes Raster – beim Nachladen wird nur der neue Abschnitt berechnet, nicht die ganze Liste (flüssiges Scrollen)
  const stueck = () => {
    const teil = sicht.slice(gezeigt, gezeigt + 120);
    raster.querySelector(".wbg-mehr-laden")?.remove();
    if (G.q) raster.insertAdjacentHTML("beforeend", teil.map(karte).join(""));
    else {
      const kopf = z => { const b = norm(z.w)[0] || "#"; return /[a-z]/.test(b) ? b.toUpperCase() : "#"; };
      let k0 = gezeigt ? kopf(sicht[gezeigt - 1]) : "", h = "", fort = "", i = 0;
      while (i < teil.length && kopf(teil[i]) === k0) fort += karte(teil[i++]);
      if (fort) raster.lastElementChild?.insertAdjacentHTML("beforeend", fort);
      while (i < teil.length) {
        const k = kopf(teil[i]); let c = "";
        while (i < teil.length && kopf(teil[i]) === k) c += karte(teil[i++]);
        h += `<div class="wbm-g">${k}</div><div class="wbm-raster wbg-abs">${c}</div>`;
      }
      raster.insertAdjacentHTML("beforeend", h);
    }
    gezeigt = Math.min(sicht.length, gezeigt + 120);
    if (gezeigt < sicht.length) {
      raster.insertAdjacentHTML("beforeend", `<div class="wbg-mehr-laden"></div>`);
      new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); stueck(); } }, { root: rumpf, rootMargin: "1200px" }).observe(raster.querySelector(".wbg-mehr-laden"));
    }
  };
  const zeichne = () => {
    const q = norm(G.q);
    sicht = L.filter(passt);
    if (q) {   // Treffer: genau > Anfang > im Wort > in Thema/Erklärung
      const rang = z => { const w = norm(z.w); return w === q ? 0 : w.startsWith(q) ? 1 : w.includes(q) ? 2 : z.such.includes(q) ? 3 : 9; };
      sicht = sicht.map(z => [rang(z), z]).filter(([r]) => r < 9).sort((a, b) => a[0] - b[0] || coll.compare(a[1].w, b[1].w)).map(([, z]) => z);
    }
    const da = new Set(sicht.map(z => (norm(z.w)[0] || "").toUpperCase()));
    abc.hidden = !!q; abc.querySelectorAll("button").forEach(x => x.disabled = !da.has(x.dataset.b));
    box.querySelector(".wb-zahl").textContent = `${sicht.length.toLocaleString("de-DE")} ${sicht.length === 1 ? "Wort" : "Wörter"}`;
    raster.innerHTML = sicht.length ? "" : `<p class="wb-leer">Nichts gefunden.</p>`; raster.classList.toggle("abschnitte", !q);
    gezeigt = 0; rumpf.scrollTop = 0;
    if (sicht.length) stueck();
    if (q && sicht.length && norm(sicht[0].w) === q) { offen = sicht[0]; raster.querySelector(".wbm-k").outerHTML = karte(offen); }
  };
  const gItem = z => { const t = z.t.find(x => !G.fach || x.f === G.fach) || z.t[0];
    return { art: artikel(z), w: z.w, e: t ? textOhne(t.e) : z.fb ? z.fb.b.split("\n")[0] + (z.fb.bsp ? " (z. B. " + ohneFett(z.fb.bsp).split("\n")[0] + ")" : "") : "", bild: z.bild || "", q: t ? quelleVon(t.e) : "" }; };
  leiste(box.querySelector(".wbg"));
  raster.addEventListener("click", e => {
    const wk = e.target.closest(".wb-wahl"); if (wk) { const z = sicht.find(x => x.w === wk.closest(".wbm-k").dataset.w); if (z) waehlen("g:" + z.w, gItem(z)); return; }
    if (e.target.closest(".wb-thema")) { ov.hidden = true; return; }
    if (e.target.closest("a")) return;
    const k = e.target.closest(".wbm-k"); if (!k) return;
    const z = sicht.find(x => x.w === k.dataset.w); if (!z) return;
    const alt = offen; offen = z === offen ? null : z;
    if (alt && alt !== z) { const ak = [...raster.querySelectorAll(".wbm-k")].find(x => x.dataset.w === alt.w); if (ak) ak.outerHTML = karte(alt); }
    k.outerHTML = karte(z);
  });
  box.querySelector(".wb-schliessen").onclick = () => { ov.hidden = true; };
  const abc = box.querySelector(".wbg-abc");
  abc.addEventListener("click", e => {
    const b = e.target.closest("[data-b]"); if (!b || b.disabled) return;
    const find = () => [...raster.querySelectorAll(".wbm-g")].find(h => h.textContent === b.dataset.b);
    let h = find(); while (!h && gezeigt < sicht.length) { stueck(); h = find(); }
    if (h) rumpf.scrollTo({ top: h.offsetTop - 6, behavior: "smooth" });
  });
  box.querySelector(".wb-filter").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.fach !== undefined) G.fach = b.dataset.fach; else G.kl = +b.dataset.kl;
    box.querySelectorAll(".wb-filter button").forEach(x => x.classList.toggle("an", x.dataset.fach !== undefined ? x.dataset.fach === G.fach : +x.dataset.kl === G.kl));
    zeichne();
  });
  let tm = 0; inp.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(() => { G.q = inp.value.trim(); zeichne(); }, 120); });
  zeichne();
  if (matchMedia("(pointer:fine)").matches) setTimeout(() => inp.focus(), 30);
}

return { thema, gesamt, laden: gesamtLaden };
})();
