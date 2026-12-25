/* Fenster „Vogelstimmen“: Fotos und Tonaufnahmen zu Tierarten, aufgebaut wie die Pflanzenfotos (css/pflanzenfotos.css).
   Je Tiergruppe eine Datei daten/arten/<sammlung>.json:
     { titel, gruppen: [[id, Name]], arten: [{ name, latein, key, g: [gruppen], fotos: [{ id, w, l, o }], toene: [{ u, art, s, w, l, o }] }] }
   key = Nummer der Art bei GBIF, w = Urheber, l = Lizenz, o = Seite des Originals, s = Sekunden.
   Fotos: iNaturalist, nur CC BY und CC0, von Hand ausgesucht. Töne: xeno-canto, ausgesucht mit tools/artenstimmen.py.
   Nichts davon liegt im Repo, der Browser lädt beides erst beim Ansehen und Abspielen.
   Andere Arten findet die Suche live über die offene Datenbank GBIF (ohne Schlüssel). */
window.Artenstimmen = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss").replace(/[\s-]+/g, "");
const GBIF = "https://api.gbif.org/v1/", BILDER = "https://inaturalist-open-data.s3.amazonaws.com/photos/";
const TON = "b1047888-ae52-4179-9dd5-5448ea342a24", FOTO = "50c9509d-22c7-4a22-a47d-8c48425ef4a7", TAXA = "d7dddbf4-2cf0-4f39-9b2a-bb099caae36c";

/* Sammlungen: Beschriftung, Themen mit der Gruppe, die zuerst offen ist, und die Tierklasse für die freie Suche */
const SAMMLUNG = {
  voegel: { knopf: "Vogelstimmen", tier: "Vogel", klasse: 212, tip: "Fotos und Aufnahmen heimischer Vögel", themen: {
    "sachunterricht/voegel": "", "sachunterricht/tiere-winter": "garten", "sachunterricht/wald": "wald", "sachunterricht/wiese": "feld",
    "sachunterricht/wasservoegel": "wasser", "sachunterricht/teich-see": "wasser", "sachunterricht/bach-fluss": "wasser", "sachunterricht/meer-kueste": "wasser" } },
};

const svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
const IC = {
  ton: svg('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>'),
  suche: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  zu: svg('<path d="M6 6l12 12M18 6 6 18"/>'), links: svg('<path d="m15 6-6 6 6 6"/>'), rechts: svg('<path d="m9 6 6 6-6 6"/>'),
  kopie: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/>'),
  haken: svg('<path d="m5 12 5 5 9-10"/>'), raus: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
  spiel: '<svg class="voll" viewBox="0 0 24 24"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L9.2 4.5a.8.8 0 0 0-1.2.7z"/></svg>',
  pause: '<svg class="voll" viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
};
const zeit = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const bildUrl = (f, gr) => BILDER + f.id.replace(/(\d+)\.(\w+)$/, `$1/${gr}.$2`);
const web = u => /^https?:\/\//.test(u || "") ? u : "";

/* ---------- Daten ---------- */
const geladen = new Map(), merk = new Map();
const holeJson = async (u, wart = 20000) => { const r = await fetch(u, { signal: AbortSignal.timeout?.(wart) }); if (!r.ok) throw new Error(r.status); return r.json(); };
function daten(s) {
  if (!geladen.has(s)) geladen.set(s, holeJson(`daten/arten/${s}.json`).catch(e => { geladen.delete(s); throw e; }));
  return geladen.get(s);
}
const lizenz = u => /publicdomain\/zero/.test(u || "") ? "CC0" : (m => m ? `CC ${m[1].toUpperCase()} ${m[2]}` : "")(/licenses\/([a-z-]+)\/(\d\.\d)/.exec(u || ""));
const vorkommen = p => holeJson(GBIF + "occurrence/search?" + new URLSearchParams(p)).then(d => d.results || []);
const RUFE = { song: "Gesang", drumming: "Trommeln", call: "Ruf", "alarm call": "Warnruf", "flight call": "Flugruf", "begging call": "Bettelruf" };

/* Art ohne feste Auswahl: Aufnahmen und Fotos live bei GBIF suchen */
function nachladen(a) {
  if (a.toene && a.fotos) return Promise.resolve(a);
  if (!merk.has(a.key)) merk.set(a.key, (async () => {
    const land = (l, basis) => { const p = new URLSearchParams(basis); l.forEach(x => p.append("country", x)); return p; };
    const nah = ["DE", "AT", "CH", "NL", "DK", "PL", "FR", "GB"];
    const toene = async l => (await vorkommen(land(l, { datasetKey: TON, mediaType: "Sound", taxonKey: a.key, limit: 150 }))).flatMap(o => {
      const m = (o.media || []).find(x => x.type === "Sound" && x.format === "audio/mpeg"), art = RUFE[(o.behavior || "").trim().toLowerCase()], nr = /XC(\d+)/.exec(o.catalogNumber || "")?.[1], s = parseInt(m?.description) || 0;
      return m && art && nr && s >= 4 && s <= 150 && lizenz(m.license) && m.identifier.startsWith("https://xeno-canto.org/sounds/") ? [{ u: m.identifier, art, s, w: m.creator || o.recordedBy || "unbekannt", l: lizenz(m.license), o: "https://xeno-canto.org/" + nr }] : [];
    });
    const fotos = async l => (await vorkommen(land(l, [["datasetKey", FOTO], ["mediaType", "StillImage"], ["license", "CC_BY_4_0"], ["license", "CC0_1_0"], ["taxonKey", a.key], ["limit", 60]]))).flatMap(o => {
      const m = (o.media || [])[0], id = /open-data[^/]*\/photos\/(\d+)\/original\.(\w+)$/.exec(m?.identifier || ""), li = lizenz(m?.license);
      return id && /^CC(0| BY \d)/.test(li) && !/dead|tot/i.test(o.vitality || "") ? [{ id: id[1] + "." + id[2], w: m.rightsHolder || m.creator || "unbekannt", l: li, o: o.references || "" }] : [];
    });
    const [t, f] = await Promise.all([toene(nah).then(x => x.length > 2 ? x : toene([])), fotos(nah).then(x => x.length > 2 ? x : fotos([]))]);
    const je = {}, wer = new Set(), reihe = Object.values(RUFE);
    a.toene = t.sort((x, y) => Math.abs(x.s - 25) - Math.abs(y.s - 25)).filter(x => (je[x.art] = (je[x.art] || 0) + 1) <= 3).sort((x, y) => reihe.indexOf(x.art) - reihe.indexOf(y.art));
    a.fotos = f.filter(x => !wer.has(x.w) && wer.add(x.w)).slice(0, 6);
    return a;
  })().catch(e => { merk.delete(a.key); throw e; }));
  return merk.get(a.key);
}
async function fremde(q) {
  const S = SAMMLUNG[Zs.s];
  const d = await holeJson(GBIF + "species/search?" + new URLSearchParams([["rank", "SPECIES"], ["status", "ACCEPTED"], ["highertaxonKey", S.klasse], ["datasetKey", TAXA], ["qField", "VERNACULAR"], ["qField", "SCIENTIFIC"], ["limit", 30], ["q", q]]));
  const w = norm(q), aus = [];
  for (const x of d.results || []) {
    const de = (x.vernacularNames || []).filter(v => v.language === "deu").map(v => v.vernacularName), name = de.find(n => norm(n) === w) || de.find(n => norm(n).includes(w)) || (norm(x.canonicalName).includes(w) ? de[0] || x.canonicalName : "");
    if (name) aus.push({ name: name[0].toUpperCase() + name.slice(1), latein: x.canonicalName, key: x.key, g: [] });
  }
  return aus.sort((a, b) => (norm(b.name) === w) - (norm(a.name) === w) || a.name.length - b.name.length).slice(0, 12);
}

/* ---------- Abspielen: ein Ton für das ganze Fenster ---------- */
const ton = new Audio(); ton.preload = "none";
let laeuft = null;   // die Aufnahme, die gerade geladen ist
function spiele(t) {
  if (laeuft === t && !ton.paused) { ton.pause(); return; }
  if (laeuft !== t) { laeuft = t; t.fehlt = false; ton.src = t.u; }
  ton.play().catch(e => { if (e.name !== "AbortError" && laeuft === t) { t.fehlt = true; malen(); } });
  malen();
}
function still() { ton.pause(); if (laeuft) { laeuft = null; ton.removeAttribute("src"); ton.load(); } malen(); }
["play", "pause", "waiting", "playing", "timeupdate", "ended", "error"].forEach(e => ton.addEventListener(e, () => { if (e === "error" && laeuft) laeuft.fehlt = true; if (e === "ended") ton.currentTime = 0; malen(); }));
function malen() {
  if (!el || el.hidden) return;
  const an = laeuft && !ton.paused && !laeuft.fehlt;
  el.querySelectorAll("[data-ton]").forEach(k => {
    const t = tonVon(k), mein = !!t && t === laeuft, zeile = k.closest(".ast-ton");
    const auf = mein && an;
    if (k.dataset.an !== String(auf)) { k.dataset.an = auf; k.innerHTML = auf ? IC.pause : IC.spiel; k.setAttribute("aria-label", (auf ? "Anhalten: " : "Abspielen: ") + k.dataset.was); }
    k.classList.toggle("wartet", auf && ton.readyState < 3);
    if (!zeile) return k.classList.toggle("fehlt", !!t?.fehlt);
    zeile.classList.toggle("an", mein && !t.fehlt); zeile.classList.toggle("fehlt", !!t?.fehlt);
    const l = mein && ton.duration > 0 && isFinite(ton.duration) ? ton.duration : t.s, jetzt = mein ? ton.currentTime : 0;
    zeile.querySelector(".ast-zeit").textContent = mein && jetzt ? zeit(jetzt) + " / " + zeit(l) : zeit(l);
    const r = zeile.querySelector("input"); if (document.activeElement !== r || !r.matches(":active")) r.value = l ? jetzt / l * 1000 : 0; r.style.setProperty("--p", r.value / 10 + "%");
  });
}
const tonVon = k => { const [i, j] = k.dataset.ton.split("|"); return (i === "g" ? Zs?.art : Zs?.liste[i])?.toene?.[j]; };

/* ---------- Fenster ---------- */
let el = null, lauf = 0, Zs = null, vorher = null;
const $ = s => el.querySelector(s);
function bauen() {
  for (const h of ["css/pflanzenfotos.css", "css/artenstimmen.css"]) if (!document.querySelector(`link[href="${h}"]`)) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = h; document.head.appendChild(l); }
  el = document.createElement("div"); el.className = "overlay"; el.id = "artenstimmen"; el.hidden = true;
  el.innerHTML = `<div class="pfo" role="dialog" aria-modal="true" aria-labelledby="astTitel">
    <header class="pfo-kopf"><h2 id="astTitel">${IC.ton}<span></span></h2>
      <form class="pfo-suche" role="search">${IC.suche}<input type="search" maxlength="60" enterkeyhint="search" autocomplete="off"><button class="pfo-los">Suchen</button></form>
      <button class="pfo-zu" type="button" data-tip="Schließen (Esc)" aria-label="Schließen">${IC.zu}</button></header>
    <div class="pfo-chips" role="group" aria-label="Lebensraum"></div>
    <div class="pfo-inhalt" tabindex="-1" aria-live="polite"></div>
    <div class="pfo-gross" hidden></div>
    <footer class="pfo-fuss"><span>Aufnahmen: <a href="https://xeno-canto.org" target="_blank" rel="noopener noreferrer">xeno-canto.org</a>, Fotos: <a href="https://www.inaturalist.org" target="_blank" rel="noopener noreferrer">iNaturalist</a></span><span>Urheber und Lizenz stehen bei jedem Foto und jeder Aufnahme</span></footer>
  </div>`;
  document.body.appendChild(el);
  el.addEventListener("click", klick);
  $(".pfo-suche").addEventListener("submit", e => { e.preventDefault(); const q = $(".pfo-suche input").value.trim(); if (q.length < 2) return $(".pfo-suche input").focus(); if (matchMedia("(hover:none)").matches) $(".pfo-suche input").blur(); suche(q); });
  $(".pfo-suche input").addEventListener("input", e => { if (!Zs) return; const q = e.target.value.trim(); if (!q) gruppe(Zs.g); else if (q.length > 1) { const l = eigene(q); if (l.length) { zurueck(); lauf++; chips(null); zeigeListe(l); } } });
  el.addEventListener("input", e => { if (!e.target.matches(".ast-ton input") || !isFinite(ton.duration)) return; ton.currentTime = e.target.value / 1000 * ton.duration; });
  el.addEventListener("error", e => { if (e.target.matches?.("img")) e.target.closest(".pfo-bild, .pfo-buehne, .pfo-streifen button")?.classList.add("fehlt"); }, true);
  new MutationObserver(() => { if (el.hidden && Zs) { lauf++; still(); Zs = null; vorher?.isConnected && vorher.focus({ preventScroll: true }); } }).observe(el, { attributes: true, attributeFilter: ["hidden"] });
}

/* o: { sammlung: "voegel", thema: "sachunterricht/wald", latein, name } – mit latein gleich die Großansicht dieser Art */
async function auf(o = {}) {
  if (!el) bauen();
  const s = o.sammlung || "voegel", S = SAMMLUNG[s];
  vorher = document.activeElement; const nr = ++lauf;
  Zs = { s, g: S.themen[o.thema] || "", alle: [], liste: [], art: null, bild: 0 };
  $("#astTitel span").textContent = S.knopf; const ein = $(".pfo-suche input"); ein.value = ""; ein.placeholder = "Deutscher oder lateinischer Name"; ein.setAttribute("aria-label", S.tier + " suchen");
  $(".pfo-gross").hidden = true; $(".pfo").classList.remove("mit-gross", "eine"); $(".pfo-chips").innerHTML = ""; lade();
  el.hidden = false; $(".pfo-inhalt").focus({ preventScroll: true });
  let d;
  try { d = await daten(s); } catch { if (nr === lauf) $(".pfo-inhalt").innerHTML = hinweis("Die Liste lässt sich gerade nicht laden", "", `<button type="button" class="knopf" data-neu>Noch einmal versuchen</button>`); Zs && (Zs.start = o); return; }
  if (nr !== lauf) return;
  Zs.alle = d.arten; Zs.gruppen = d.gruppen;
  $(".pfo-chips").innerHTML = [["", "Alle"], ...d.gruppen].map(([k, n]) => `<button type="button" data-g="${esc(k)}">${esc(n)}</button>`).join("");
  gruppe(Zs.g);
  if (o.latein) {
    const a = d.arten.find(x => x.latein === o.latein); if (a) return gross(a);
    ein.value = o.name || o.latein; lade();
    try { const m = await holeJson(GBIF + "species/match?" + new URLSearchParams({ kingdom: "Animalia", name: o.latein })); if (nr !== lauf) return; if (!m.usageKey) throw 0; chips(null); const a = { name: o.name || o.latein, latein: o.latein, key: m.acceptedUsageKey || m.usageKey, g: [] }; zeigeListe([a]); gross(a); }
    catch { if (nr === lauf) fehler(o.name || o.latein); }
  }
}
const hinweis = (titel, text, knoepfe = "") => `<div class="pfo-leer">${IC.ton}<b>${titel}</b>${text ? `<p>${text}</p>` : ""}${knoepfe ? `<div>${knoepfe}</div>` : ""}</div>`;
const lade = () => { $(".pfo-inhalt").innerHTML = `<div class="pfo-raster lade" role="status" aria-label="Wird geladen">${'<span class="pfo-k"><span class="pfo-bild"></span><b></b><i></i></span>'.repeat(8)}</div>`; };
const fehler = q => { $(".pfo-inhalt").innerHTML = hinweis("Die Suche antwortet gerade nicht", navigator.onLine === false ? "Du bist offline." : "", `<button type="button" class="knopf" data-nochmal="${esc(q)}">Noch einmal versuchen</button>`); };
const chips = g => el.querySelectorAll(".pfo-chips button").forEach(b => { const an = b.dataset.g === g; b.classList.toggle("an", an); b.setAttribute("aria-pressed", an); });
const eigene = q => { const w = norm(q); return Zs.alle.filter(a => norm(a.name).includes(w) || norm(a.latein).includes(w)).sort((a, b) => norm(b.name).startsWith(w) - norm(a.name).startsWith(w)); };

function zeigeListe(l) {
  Zs.liste = l; const box = $(".pfo-inhalt"); box.scrollTop = 0;
  box.innerHTML = `<div class="pfo-raster">${l.map((a, i) => { const f = a.fotos?.[0], t = a.toene?.[0]; return `<div class="ast-k">
    <button type="button" class="pfo-k" data-i="${i}"><span class="pfo-bild${f ? "" : " ohne"}">${f ? `<img src="${esc(bildUrl(f, "medium"))}" alt="" loading="lazy" referrerpolicy="no-referrer">` : IC.ton}</span><b>${esc(a.name)}</b><i>${esc(a.latein)}</i></button>
    ${t ? `<button type="button" class="ast-spiel" data-ton="${i}|0" data-was="${esc(a.name)}, ${esc(t.art)}"></button>` : ""}</div>`; }).join("")}</div>`;
  malen();
}
function gruppe(g) { lauf++; zurueck(); still(); Zs.g = g; $(".pfo-suche input").value = ""; chips(g); zeigeListe(g ? Zs.alle.filter(a => a.g.includes(g)) : Zs.alle); }
async function suche(q) {
  zurueck(); still(); chips(null); const nr = ++lauf, l = eigene(q);
  if (l.length) { zeigeListe(l); if (l.length === 1) gross(l[0]); return; }
  lade();
  try {
    const f = await fremde(q); if (nr !== lauf) return;
    if (!f.length) { $(".pfo-inhalt").innerHTML = hinweis(`Kein ${esc(SAMMLUNG[Zs.s].tier)} mit dem Namen „${esc(q)}“ gefunden`, "Versuch es mit einem Teil des Namens oder mit dem lateinischen Namen."); return; }
    zeigeListe(f); if (f.length === 1) gross(f[0]);
  } catch { if (nr === lauf) fehler(q); }
}

/* ---------- Großansicht ---------- */
async function gross(a) {
  if (Zs.art !== a) still();
  Zs.art = a; Zs.bild = 0; const g = $(".pfo-gross");
  g.hidden = false; $(".pfo").classList.add("mit-gross"); $(".pfo-inhalt").scrollTop && (Zs.y = $(".pfo-inhalt").scrollTop);
  const kopf = `<button type="button" class="pfo-zurueck">${IC.links}Alle Vögel</button><h3>${esc(a.name)}</h3><i>${esc(a.latein)}</i>`.replace("Alle Vögel", Zs.liste.length > 1 ? "Zur Übersicht" : "Alle " + (Zs.s === "voegel" ? "Vögel" : "Tiere"));
  if (!a.toene || !a.fotos) {
    g.innerHTML = `<div class="pfo-buehne"></div><aside class="pfo-seite">${kopf}<p role="status">Fotos und Aufnahmen werden gesucht …</p></aside>`;
    try { await nachladen(a); } catch { if (Zs?.art === a) $(".pfo-seite p").outerHTML = `<p>Die Suche antwortet gerade nicht.</p><div class="pfo-tun"><button type="button" class="knopf" data-wieder>Noch einmal versuchen</button></div>`; return; }
    if (Zs?.art !== a) return;
  }
  const viele = a.fotos.length > 1; let art = "";
  g.innerHTML = `<div class="pfo-buehne">${a.fotos.length ? `<img alt="" referrerpolicy="no-referrer"><span class="pfo-fehlt">Dieses Foto lässt sich nicht laden</span>
      ${viele ? `<button type="button" class="pfo-pf l" data-s="-1" aria-label="Voriges Foto">${IC.links}</button><button type="button" class="pfo-pf r" data-s="1" aria-label="Nächstes Foto">${IC.rechts}</button>` : ""}<span class="ast-foto"></span>` : `<span class="pfo-fehlt da">Kein freies Foto gefunden</span>`}</div>
    <aside class="pfo-seite">${kopf}
      <div class="ast-toene">${a.toene.map((t, j) => { const neu = t.art !== art; art = t.art; return `${neu ? `<h4>${esc(t.art)}</h4>` : ""}<div class="ast-ton"><button type="button" data-ton="g|${j}" data-was="${esc(t.art)}, ${esc(t.w)}"></button>
        <div><input type="range" min="0" max="1000" value="0" aria-label="Stelle in der Aufnahme"><span class="ast-wer"><a href="${esc(web(t.o))}" target="_blank" rel="noopener noreferrer" data-tip="Aufnahme bei xeno-canto öffnen">${esc(t.w)}</a>, ${esc(t.l)}</span></div>
        <span class="ast-zeit"></span><button type="button" class="ast-kopie" data-kopie="t${j}" aria-label="Quelle der Aufnahme kopieren" data-tip="Quelle kopieren">${IC.kopie}</button></div>`; }).join("") || `<p>Keine passende Aufnahme gefunden.</p>`}</div>
      ${viele ? `<h4>Fotos</h4><div class="pfo-streifen">${a.fotos.map((f, j) => `<button type="button" data-b="${j}" aria-label="Foto ${j + 1}"><img src="${esc(bildUrl(f, "small"))}" alt="" loading="lazy" referrerpolicy="no-referrer"></button>`).join("")}</div>` : ""}</aside>`;
  if (a.fotos.length) zeigeBild(); malen();
  $(".pfo-zurueck").focus({ preventScroll: true });
}
function zeigeBild() {
  const a = Zs.art, f = a.fotos[Zs.bild], img = $(".pfo-buehne img");
  $(".pfo-buehne").classList.remove("fehlt");
  img.src = bildUrl(f, "medium"); img.alt = `${a.name}, Foto ${Zs.bild + 1}`;   // klein sofort, groß sobald geladen
  const v = new Image(); v.referrerPolicy = "no-referrer"; v.onload = () => { if (Zs?.art === a && a.fotos[Zs.bild] === f) { img.src = v.src; $(".pfo-buehne").classList.remove("fehlt"); } }; v.src = bildUrl(f, "large");
  $(".ast-foto").innerHTML = `<a href="${esc(web(f.o))}" target="_blank" rel="noopener noreferrer">Foto: ${esc(f.w)}, ${esc(f.l)}</a><button type="button" data-kopie="f" aria-label="Quelle des Fotos kopieren" data-tip="Quelle kopieren">${IC.kopie}</button>`;
  el.querySelectorAll(".pfo-streifen button").forEach((x, j) => x.classList.toggle("an", j === Zs.bild));
}
function blaettern(s) { const l = Zs.art.fotos.length; if (l < 2) return; Zs.bild = (Zs.bild + s + l) % l; zeigeBild(); }
function zurueck() {
  const g = $(".pfo-gross"); if (g.hidden) return;
  const i = Zs.liste.indexOf(Zs.art); g.hidden = true; g.innerHTML = ""; $(".pfo").classList.remove("mit-gross"); Zs.art = null; still();
  $(".pfo-inhalt").scrollTop = Zs.y || 0; Zs.y = 0; $(`.pfo-k[data-i="${i}"]`)?.focus({ preventScroll: true });
}
const heute = () => new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
const quelle = (a, x, was) => `${was}: ${a.name} (${a.latein}). ${x.w}, ${was === "Foto" ? "iNaturalist" : "xeno-canto"}, ${x.l}. ${x.o} (abgerufen am ${heute()})`;
async function kopieren(k) {
  const a = Zs.art, w = k.dataset.kopie, text = w === "f" ? quelle(a, a.fotos[Zs.bild], "Foto") : quelle(a, a.toene[+w.slice(1)], "Tonaufnahme");
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch { const f = document.createElement("textarea"); f.value = text; k.after(f); f.select(); try { ok = document.execCommand("copy"); } catch { } f.remove(); }
  if (ok) { k.innerHTML = IC.haken; setTimeout(() => { if (k.isConnected) k.innerHTML = IC.kopie; }, 1600); }
}

function klick(e) {
  const t = e.target, b = s => t.closest(s); let k;
  if (t === el || b(".pfo-zu")) el.hidden = true;
  else if (k = b("[data-ton]")) { const x = tonVon(k); x && spiele(x); }
  else if (k = b("[data-g]")) gruppe(k.dataset.g);
  else if (k = b(".pfo-k[data-i]")) gross(Zs.liste[+k.dataset.i]);
  else if (b(".pfo-zurueck")) Zs.liste.length > 1 ? zurueck() : gruppe(Zs.g);
  else if (k = b("[data-s]")) blaettern(+k.dataset.s);
  else if (k = b("[data-b]")) { Zs.bild = +k.dataset.b; zeigeBild(); }
  else if (k = b("[data-kopie]")) kopieren(k);
  else if (k = b("[data-nochmal]")) suche(k.dataset.nochmal);
  else if (b("[data-wieder]")) gross(Zs.art);
  else if (b("[data-neu]")) auf(Zs.start);
}
/* Vor den Tasten der Seite: Esc (auch die Zurück-Taste) schließt erst die Großansicht, ←/→ blättert durch die Fotos */
document.addEventListener("keydown", e => {
  if (!el || el.hidden || !Zs) return;
  const offen = !$(".pfo-gross").hidden;
  if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); offen ? zurueck() : el.hidden = true; }
  else if (offen && (e.key === "ArrowLeft" || e.key === "ArrowRight") && !e.target.matches?.("input") && Zs.art?.fotos) { e.preventDefault(); e.stopImmediatePropagation(); blaettern(e.key === "ArrowRight" ? 1 : -1); }
  else if (e.key === "Tab") {   // im Fenster bleiben
    const l = [...el.querySelectorAll("a[href], button, input")].filter(x => !x.disabled && x.getClientRects().length), i = l.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); l.at(-1)?.focus(); } else if (!e.shiftKey && i === l.length - 1) { e.preventDefault(); l[0]?.focus(); }
  }
}, true);
let x0 = null;
document.addEventListener("touchstart", e => { x0 = e.touches.length === 1 && e.target.closest?.("#artenstimmen .pfo-buehne") ? e.touches[0].clientX : null; }, { passive: true });
document.addEventListener("touchend", e => { if (x0 == null || !Zs?.art?.fotos) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) blaettern(d < 0 ? 1 : -1); }, { passive: true });

/* ---------- Einstiege ---------- */
/* Themenseite: Knopf neben der Überschrift „Sachinfo“, bei Pflanzenthemen neben „Pflanzenfotos“ */
function themenKnopf(key) {
  const h = document.querySelector('.abschnitt[data-key="sachinfo"]>h2'); if (!h) return;
  for (const [s, S] of Object.entries(SAMMLUNG)) {
    if (!(key in S.themen) || h.querySelector(`[data-stimmen="${s}"]`)) continue;
    const b = document.createElement("button"); b.type = "button"; b.className = "knopf pfo-knopf"; b.dataset.stimmen = s; b.dataset.tip = S.tip;
    b.innerHTML = IC.ton + `<span>${S.knopf}</span>`; b.onclick = () => auf({ sammlung: s, thema: key }); h.appendChild(b);
  }
}
/* Steckbrief: lateinischer Name (Gattung und Art), wenn das Tier zu einer Sammlung gehört, sonst leer */
const suchwort = a => /^Vögel$/.test(a.gruppe || "") && a.latein ? a.latein.split(/[,(]/)[0].trim().split(/\s+/).slice(0, 2).join(" ") : "";
return { auf, themenKnopf, suchwort, SAMMLUNG };
})();
