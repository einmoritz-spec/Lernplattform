/* Filme: kurze Clips von Terra X (ZDF) unter CC BY oder CC BY-SA, abgespielt direkt von Wikimedia Commons.
   Ausgewählt von Hand für die Grundschule. Im Repo liegen nur Angaben (daten/filme.json), Vorschaubilder und Untertitel (daten/filme/).
   Einstiege mit derselben Oberfläche (flaeche): Knopf „Filme“ in der Mediathek der Themenseiten (einbau, THEMEN) und als Fenster mit Suche,
   aus der Tafelkarte „Film“ (waehleFilm, js/klasse/film.js) und beim Einfügen eines Bilds (waehlen: Standbild).
   Standbilder gehen über js/fremdbild.js aufs Arbeitsblatt und an die Tafel, eingebettet und mit Quelle.
   Auswahl, Regeln und Werkzeug: plan/FILME.md, tools/filme.py */
window.Filme = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ORT = "https://upload.wikimedia.org/wikipedia/commons/";

/* Thema → Filme in der Reihenfolge, in der sie dort stehen */
const THEMEN = {
  "sachunterricht/wetter": ["wind", "wasserkreislauf", "schnee", "wetterprognose", "hurrikan"],
  "sachunterricht/luft": ["wind", "atmung"],
  "sachunterricht/wasser": ["wasserkreislauf", "trinkwasser-woher", "trinkwasser-ruhr", "welle", "mineralwasser"],
  "sachunterricht/trinken": ["mineralwasser", "trinkwasser-woher"],
  "sachunterricht/gewaesser": ["wasserkreislauf", "fluss-bedroht", "maeander"],
  "sachunterricht/bach-fluss": ["fluss-bedroht", "maeander"],
  "sachunterricht/meer-kueste": ["welle", "wale", "zugvoegel-routen"],
  "sachunterricht/strom": ["stromkreis"],
  "werken/stromkreis-modell": ["stromkreis"],
  "sachunterricht/fische": ["fluss-bedroht"],
  "sachunterricht/saeugetiere-am-wasser": ["wale"],
  "sachunterricht/insekten-bienen": ["insekten", "honig"],
  "schulgarten/bienenfreundlich": ["insekten", "honig"],
  "schulgarten/nuetzlinge": ["insekten", "schnecken"],
  "sachunterricht/voegel": ["zugvoegel-routen", "pfuhlschnepfe", "schlafende-voegel", "zugvoegel-licht"],
  "sachunterricht/wasservoegel": ["pfuhlschnepfe", "zugvoegel-routen"],
  "sachunterricht/baeume": ["fotosynthese", "baumringe", "herbstblaetter", "baeume-kommunizieren", "baeume-stadt"],
  "sachunterricht/wald": ["baeume-kommunizieren", "wolf", "wald-eiszeit", "baumringe"],
  "sachunterricht/fotosynthese": ["fotosynthese", "herbstblaetter"],
  "werken/holz-baum-brett": ["baumringe"],
  "sachunterricht/pflanzen-wachstum": ["sonnenblumen", "rankpflanze", "fotosynthese"],
  "schulgarten/kletterpflanzen": ["rankpflanze"],
  "schulgarten/blumen-zierpflanzen": ["sonnenblumen"],
  "schulgarten/boden-kompost": ["humus"],
  "schulgarten/gartenjahr-klima": ["baeume-stadt", "lebensmittel-klima"],
  "sachunterricht/haustiere": ["katze"],
  "sachunterricht/nahrungskette": ["savanne", "insekten"],
  "sachunterricht/nachhaltigkeit": ["nachhaltigkeit", "lebensmittel-klima"],
  "sachunterricht/saison-region": ["lebensmittel-klima"],
  "sachunterricht/lebensmittel-wertschaetzen": ["lebensmittel-klima", "nachhaltigkeit"],
  "sachunterricht/muell": ["nachhaltigkeit"],
  "sachunterricht/koerper-sinne": ["herz", "atmung", "farben-sehen", "gleichgewicht", "laerm", "hand"],
  "sachunterricht/skelett-bewegung": ["hand", "gleichgewicht"],
  "sachunterricht/schall": ["laerm", "elefanten"],
  "sachunterricht/licht-schatten": ["farben-sehen"],
  "sachunterricht/zaehne": ["zahnspange"],
  "sachunterricht/sonnensystem": ["himmelskoerper", "erdkruemmung", "satelliten"],
  "sachunterricht/kompass": ["zugvoegel-licht"],
  "sachunterricht/demokratie": ["demokratie", "wahlen", "briefwahl", "kommunalpolitik", "bundeskanzler"],
  "sachunterricht/erfindungen": ["rad", "feuer"],
  "werken/fahrzeugbau": ["rad"],
  "sachunterricht/feuer": ["feuer"],
  "sachunterricht/frueher-heute": ["burgleben"],
  "sachunterricht/bundesland-lsa": ["magdeburg"],
};

const IC = {
  film: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m10.3 9.2 4.7 2.8-4.7 2.8z"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>',
  suche: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  links: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  kopie: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/></svg>',
  blatt: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/></svg>',
  bild: '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.3" cy="9.7" r="1.6"/><path d="m4 17.5 5-4.7 3.3 3 3.2-3.3 5 5"/></svg>',
  haken: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>',
  raus: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>',
};

/* ---------- Daten ---------- */
let laden = null, alle = [], je = new Map();
const daten = () => laden ||= fetch("daten/filme.json").then(r => { if (!r.ok) throw new Error("fehler"); return r.json(); })
  .then(l => { alle = l; je = new Map(l.map(f => [f.id, f])); return l; }).catch(e => { laden = null; throw e; });
const film = id => je.get(id);
const vonThema = thema => (THEMEN[thema] || []).map(film).filter(Boolean);
const seite = f => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.datei.replace(/ /g, "_")).replace(/%2C/g, ",");
const poster = f => `daten/filme/${f.id}.webp`;
const dauer = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const lizenz = f => f.sa ? "CC BY-SA 4.0" : "CC BY 4.0";
const lizenzUrl = f => `https://creativecommons.org/licenses/${f.sa ? "by-sa" : "by"}/4.0/deed.de`;

/* Fassungen eines Films: Chrome, Firefox und neue Safari nehmen WebM, ältere iPhones und iPads HLS oder MOV. Der Browser nimmt die erste, die er kann. */
function quellen(f, gross) {
  const n = encodeURIComponent(f.datei.replace(/ /g, "_")).replace(/[!'()*]/g, c => "%" + c.charCodeAt(0).toString(16).toUpperCase()), t = `${ORT}transcoded/${f.pfad}/${n}/${n}.`;
  const webm = x => [t + x + "p.vp9.webm", 'video/webm; codecs="vp9, opus"'], l = [];
  for (const x of gross ? ["1080", "720", "480"] : ["480", "720", "1080"]) if (f.f.includes(x)) l.push(webm(x));
  l.push([`${ORT}${f.pfad}/${n}`, "video/webm"]);
  if (f.f.includes("hls")) l.push([t + "3x1080p.vp9.fmp4.m3u8", "application/vnd.apple.mpegurl"]);
  if (f.f.includes("mov")) l.push([t + "360p.mpeg4.mov", "video/quicktime"]);
  return l;
}
/* o: { gross: beste Fassung zuerst, stumm } */
function video(f, o = {}) {
  const v = document.createElement("video");
  v.crossOrigin = "anonymous"; v.playsInline = true; v.preload = "metadata"; v.controls = !o.stumm; v.muted = !!o.stumm;   // crossOrigin: sonst lässt sich kein Standbild entnehmen
  v.setAttribute("controlslist", "nodownload noremoteplayback"); v.setAttribute("aria-label", f.t);
  if (!o.stumm) v.poster = poster(f);
  v.innerHTML = quellen(f, o.gross).map(([u, t]) => `<source src="${esc(u)}" type="${esc(t)}">`).join("") + (f.ut && !o.stumm ? `<track kind="subtitles" srclang="de" label="Deutsch" src="daten/filme/${f.id}.vtt">` : "");
  return v;
}
/* tu() einmal, sobald sich keine Fassung laden lässt: Fehler melden die einzelnen <source>, daher erst nachsehen, ob noch eine übrig ist */
const beiFehler = (v, tu) => { let t = 0; const sehen = () => { clearTimeout(t); t = setTimeout(() => { if (v.error || v.networkState === 3) { v.removeEventListener("error", sehen, true); tu(); } }, 60); }; v.addEventListener("error", sehen, true); };

/* ---------- Standbild ---------- */
const alsBlob = v => new Promise((ok, nein) => {
  const c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight; if (!c.width) return nein(new Error("kein Bild"));
  c.getContext("2d").drawImage(v, 0, 0); c.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92);
});
/* Bild an der Stelle sek in bester Auflösung, aus einem eigenen, unsichtbaren Player */
function holeBild(f, sek) {
  const v = video(f, { gross: true, stumm: true }); v.preload = "auto";
  let t = 0;
  return new Promise((ok, nein) => {
    t = setTimeout(() => nein(new Error("zu langsam")), 20000);
    beiFehler(v, () => nein(new Error("nicht da")));
    v.addEventListener("loadeddata", () => { v.currentTime = Math.max(.05, Math.min(sek, (v.duration || f.s) - .1)); }, { once: true });
    v.addEventListener("seeked", () => alsBlob(v).then(ok, nein), { once: true });
    v.load();
  }).finally(() => { clearTimeout(t); v.innerHTML = ""; v.removeAttribute("src"); v.load(); });
}
/* sek: Stelle im Film; ohne Angabe das Vorschaubild. v: Player, der gerade diese Stelle zeigt (Ersatz, falls der eigene Abruf scheitert) */
function alsFremd(f, sek, v) {
  const s = Math.round((sek || f.p) * 10) / 10;
  return { id: `terrax:${f.id}:${s}`, titel: f.t, bq: { a: "netz", w: `Standbild aus „${f.t}“: ${f.von}`, l: lizenz(f), u: seite(f) },
    hole: () => holeBild(f, s).catch(e => { if (v?.readyState >= 2 && Math.abs(v.currentTime - s) < .2) return alsBlob(v); throw e; }) };
}

/* ---------- Oberfläche ---------- */
const css = () => { for (const h of ["css/pflanzenfotos.css", "css/filme.css"]) { if (document.querySelector(`link[href="${h}"]`)) continue; const l = document.createElement("link"); l.rel = "stylesheet"; l.href = h; document.head.appendChild(l); } };
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const quelle = f => { const h = new Date(), z = x => String(x).padStart(2, "0"); return `Film: „${f.t}“. ${f.von}, ${lizenz(f)} (${lizenzUrl(f)}). ${seite(f)} (abgerufen am ${z(h.getDate())}.${z(h.getMonth() + 1)}.${h.getFullYear()})`; };

/* el: Fenster (.overlay) oder Platz auf der Themenseite (ein = true) */
function flaeche(el, ein) {
let Zs = null, v = null;
const $ = s => el.querySelector(s);
css();
el.innerHTML = `<div class="pfo fil${ein ? " ein" : ""}" ${ein ? "" : 'role="dialog" aria-modal="true" aria-label="Filme"'}>
    ${ein ? "" : `<header class="pfo-kopf"><h2 class="pfo-titel">${IC.film}<span>Filme</span></h2>
      <form class="pfo-suche" role="search">${IC.suche}<input type="search" maxlength="60" enterkeyhint="search" autocomplete="off" placeholder="Film suchen" aria-label="Film suchen"></form>
      <button class="pfo-zu" type="button" data-tip="Schließen (Esc)" aria-label="Schließen">${IC.zu}</button></header>
    <div class="pfo-chips" role="group" aria-label="Bereiche"></div>`}
    <div class="pfo-inhalt" tabindex="-1" aria-live="polite"></div>
    <div class="pfo-gross" hidden></div>
    <footer class="pfo-fuss"><span>Filme: Terra X (ZDF), über <a href="https://commons.wikimedia.org/wiki/Category:Videos_by_Terra_X" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></span><span>Frei nutzbar mit Quelle, zum Abspielen brauchst du Internet</span></footer>
  </div>`;
(ein ? el.firstElementChild : el).addEventListener("click", klick);
if (!ein) { $(".pfo-suche").addEventListener("submit", e => { e.preventDefault(); if (matchMedia("(hover:none)").matches) $("input").blur(); }); $("input").addEventListener("input", () => { zurueck(); Zs.bereich = ""; chips(); liste(); }); }

/* o: { thema, film: gleich öffnen } auf der Themenseite; im Fenster { nimmt: "film" | "bild", fertig(…) } */
async function start(o = {}) {
  still(); Zs = { ...o, l: [], bereich: "", akt: null }; const Z = Zs;
  $(".pfo-gross").hidden = true; $(".pfo").classList.remove("mit-gross");
  if (!ein) $("input").value = "";
  $(".pfo-inhalt").innerHTML = `<div class="pfo-raster lade" role="status" aria-label="Filme werden geladen">${'<span class="pfo-k"><span class="pfo-bild"></span><b></b><i></i></span>'.repeat(ein ? Math.min(4, THEMEN[o.thema]?.length || 4) : 8)}</div>`;
  try { await daten(); } catch { if (Zs === Z) $(".pfo-inhalt").innerHTML = `<div class="pfo-leer">${IC.film}<b>Die Filme lassen sich gerade nicht laden</b><div><button type="button" class="knopf" data-nochmal>Noch einmal versuchen</button></div></div>`; return; }
  if (Zs !== Z) return;
  chips(); liste(); if (o.film && film(o.film)) gross(o.film);
}
function ende() { still(); Zs = null; const g = $(".pfo-gross"); if (g) g.innerHTML = ""; }
const still = () => { v?.pause(); v = null; };

function chips() {
  if (ein) return;
  $(".pfo-chips").innerHTML = ["", ...new Set(alle.map(f => f.b))].map(b => `<button type="button" data-b="${esc(b)}" class="${b === Zs.bereich ? "an" : ""}" aria-pressed="${b === Zs.bereich}">${esc(b || "Alle")}</button>`).join("");
}
function liste() {
  const w = ein ? [] : norm($("input").value.trim()).split(/\s+/).filter(Boolean);
  Zs.l = ein ? vonThema(Zs.thema) : alle.filter(f => (!Zs.bereich || f.b === Zs.bereich) && w.every(x => norm([f.t, f.k, f.b, ...f.w].join(" ")).includes(x)));
  $(".pfo-inhalt").innerHTML = Zs.l.length ? `<div class="pfo-raster">${Zs.l.map(karte).join("")}</div>`
    : `<div class="pfo-leer">${IC.film}<b>Kein Film gefunden</b><p>Versuch es mit einem anderen Wort oder wähle oben einen Bereich.</p></div>`;
  $(".pfo-inhalt").scrollTop = 0;
}
const karte = f => `<div class="pfo-karte"><button type="button" class="pfo-k" data-film="${f.id}">
    <span class="pfo-bild"><img src="${poster(f)}" alt="" loading="lazy"><span class="fil-play">${IC.play}</span><small>${dauer(f.s)}</small></span>
    <b>${esc(f.t)}</b><i>${f.leicht ? "leicht verständlich" : "mit Fachwörtern"}</i></button></div>`;

/* ---------- Film groß ---------- */
function gross(id) {
  const f = film(id), g = $(".pfo-gross"), bild = Zs.nimmt === "bild"; still(); Zs.akt = f;
  g.innerHTML = `<div class="pfo-buehne fil-buehne"></div>
    <aside class="pfo-seite"><button type="button" class="pfo-zurueck">${IC.links}Alle Filme</button>
      <h3>${esc(f.t)}</h3><p class="fil-kurz">${esc(f.k)}</p>
      <div class="pfo-tun">${bild ? `<button type="button" class="knopf pfo-haupt" data-bild="nimm">${IC.bild}<span>Dieses Bild einfügen</span></button><p class="fil-tipp">Halte den Film an der passenden Stelle an.</p>`
        : `<button type="button" class="knopf pfo-haupt" data-tafel>${window.TafelBild.IC}<span>Film an die Tafel</span></button>
        <div class="fil-stand"><b>Standbild</b><span>Halte den Film an der passenden Stelle an.</span><div><button type="button" class="knopf" data-bild="blatt">${IC.blatt}<span>Aufs Arbeitsblatt</span></button><button type="button" class="knopf" data-bild="tafel">${window.TafelBild.IC}<span>An die Tafel</span></button></div><p class="fil-meldung" role="status"></p></div>`}</div>
      ${f.w.length ? `<p class="fil-woerter"><b>Vorher klären</b>${f.w.map(x => `<span>${esc(x)}</span>`).join("")}</p>` : ""}
      ${f.ut ? `<details class="fil-text"><summary>Gesprochener Text</summary><div></div></details>` : ""}
      <p class="fil-quelle">${esc(f.von)}, <a href="${lizenzUrl(f)}" target="_blank" rel="noopener noreferrer">${lizenz(f)}</a></p>
      <div class="fil-wege"><button type="button" class="knopf" data-kopie>${IC.kopie}<span>Quelle kopieren</span></button><a class="knopf" href="${esc(seite(f))}" target="_blank" rel="noopener noreferrer">${IC.raus}Original</a></div></aside>`;
  v = video(f, { gross: !ein && innerWidth > 1100 }); const mein = v;
  $(".fil-buehne").append(v);
  if (ein && innerWidth > 900) $(".fil-buehne").append(...g.querySelectorAll(".fil-woerter, .fil-text"));   // breite Themenseite: Platz unter dem Film nutzen
  beiFehler(v, () => { if (v !== mein || mein.readyState) return; $(".fil-buehne").innerHTML = `<div class="fil-fehlt"><b>${navigator.onLine === false ? "Du bist offline" : "Der Film lässt sich gerade nicht laden"}</b><button type="button" class="knopf" data-film="${f.id}">Noch einmal versuchen</button></div>`; });
  $(".fil-text")?.addEventListener("toggle", async e => {
    const d = e.target.querySelector("div"); if (!e.target.open || d.textContent) return;
    try { const r = await fetch(`daten/filme/${f.id}.vtt`), t = await r.text(); if (!r.ok) throw 0; d.textContent = vttText(t); d.insertAdjacentHTML("beforeend", `<small>${vttHer(t)}</small>`); } catch { d.textContent = "Lässt sich gerade nicht laden."; }
  });
  g.hidden = false; $(".pfo").classList.add("mit-gross");
  $(".pfo-zurueck").focus({ preventScroll: true });
  if (ein) { const r = el.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .6) el.closest(".abschnitt")?.scrollIntoView({ behavior: "smooth" }); }
}
function zurueck() {
  const g = $(".pfo-gross"); if (g.hidden) return;
  const id = Zs.akt?.id; still(); g.hidden = true; g.innerHTML = ""; $(".pfo").classList.remove("mit-gross"); Zs.akt = null;
  if (g.contains(document.activeElement) || document.activeElement === document.body) $(`.pfo-k[data-film="${id}"]`)?.focus({ preventScroll: true });
}
async function standbild(k) {
  const f = Zs.akt, ziel = k.dataset.bild, sp = k.querySelector("span"), text = sp.textContent, Z = Zs, mv = v, m = $(".fil-meldung");
  const b = alsFremd(f, mv?.currentTime, mv); mv?.pause();
  if (ziel === "nimm") { Zs.fertig(b); return; }
  if (m) m.textContent = "";
  k.disabled = true; k.classList.add("laeuft"); sp.textContent = "Wird geholt …";
  try {
    if (ziel === "tafel") { const t = await Fremdbild.fuerTafel(b); if (Zs === Z && Z.akt === f) { const quelle = location.hash; if (!ein) el.hidden = true; TafelBild.senden({ ...t, quelle }); } return; }
    if (!Fremdbild.istDrauf(b)) await Fremdbild.aufsBlatt(b);
    if (m?.isConnected) m.innerHTML = `${IC.haken}Liegt auf dem Arbeitsblatt. <a href="#/arbeitsblatt">Öffnen</a>`;
  } catch (e) { console.error(e); if (m?.isConnected) m.textContent = "Das Standbild ließ sich nicht holen. Versuch es noch einmal."; }
  finally { if (k.isConnected) { k.disabled = false; k.classList.remove("laeuft"); sp.textContent = text; } }
}
async function kopieren(k) {
  let ok = false; const text = quelle(Zs.akt);
  try { await navigator.clipboard.writeText(text); ok = true; } catch { const t = document.createElement("textarea"); t.value = text; k.after(t); t.select(); try { ok = document.execCommand("copy"); } catch { } t.remove(); }
  k.innerHTML = (ok ? IC.haken : IC.kopie) + `<span>${ok ? "Kopiert" : "Nicht möglich"}</span>`;
  setTimeout(() => { if (k.isConnected) k.innerHTML = IC.kopie + "<span>Quelle kopieren</span>"; }, 1800);
}
function klick(e) {
  const t = e.target, b = s => t.closest(s); let k;
  if (!ein && (t === el || b(".pfo-zu"))) { el.hidden = true; return; }
  if (!ein && b(".fil-meldung a")) { el.hidden = true; return; }
  if (k = b("[data-film]")) { if (Zs.nimmt === "film") Zs.fertig(film(k.dataset.film)); else gross(k.dataset.film); }
  else if (k = b(".pfo-chips [data-b]")) { zurueck(); Zs.bereich = k.dataset.b; $("input").value = ""; chips(); liste(); }
  else if (b(".pfo-zurueck")) zurueck();
  else if (b("[data-tafel]")) { const id = Zs.akt.id, s = v?.currentTime || 0; still(); if (!ein) el.hidden = true; anDieTafel(id, s); }
  else if (k = b("[data-bild]")) standbild(k);
  else if (k = b("[data-kopie]")) kopieren(k);
  else if (b("[data-nochmal]")) start(Zs);
}
/* true = Taste verbraucht */
function taste(e) {
  if (e.key === "Escape" && Zs?.akt && (!ein || $(".pfo-gross").matches(":focus-within"))) { zurueck(); return true; }
  return false;
}
return { el, start, ende, taste, pause: () => v?.pause(), laeuft: () => !!Zs };
}
/* Wer den Text geschrieben hat, steht als NOTE vorn in der Datei */
const vttHer = t => { const u = /^NOTE Untertitel: .*?(https:\S+)/m.exec(t); return u ? `Text: <a href="${esc(u[1])}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, CC BY-SA 4.0` : "Automatisch mitgeschrieben, kleine Fehler sind möglich."; };
const vttText = t => t.replace(/^WEBVTT[^\n]*\n/, "").split(/\n\n+/).filter(x => !x.trim().startsWith("NOTE")).map(x => x.split("\n").filter(z => z && !z.includes("-->") && !/^\d+$/.test(z)).join(" ")).filter(Boolean).join(" ");

/* ---------- An die Tafel ---------- */
/* öffnet die Tafelkarte „Film“ (js/klasse/film.js) mit diesem Film; sek: dort geht es weiter */
function anDieTafel(id, sek = 0) {
  const neu = { film: id, sek: sek > 1 ? Math.round(sek) : 0, quelle: location.hash };
  if (window.KL?.einst) { Object.assign(KL.einst("film", {}), neu); KL.speichern(); }
  else try {
    const D = JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}"), k = (D.klassen || []).find(x => x.id === D.aktiv), ort = k ? (k.einst ||= {}) : (D.einst ||= {});
    ort.film = { ...(ort.film || {}), ...neu }; localStorage.setItem("gsp.klassenwerkzeuge", JSON.stringify(D));
  } catch (e) { console.error(e); }
  location.hash = "#/klasse/film";
}

/* ---------- Als Fenster ---------- */
let fenster = null, vorher = null, beiZu = null;
function auf(o = {}) {
  if (!fenster) {
    const el = document.createElement("div"); el.className = "overlay"; el.id = "filmfenster"; el.hidden = true; document.body.appendChild(el);
    fenster = flaeche(el, false);
    new MutationObserver(() => { if (!el.hidden || !fenster.laeuft()) return; fenster.ende(); beiZu?.(); beiZu = null; vorher?.isConnected && vorher.focus({ preventScroll: true }); }).observe(el, { attributes: true, attributeFilter: ["hidden"] });
  }
  vorher = document.activeElement; const el = fenster.el;
  el.hidden = false; fenster.start(o);
  el.querySelector(matchMedia("(hover:none)").matches ? ".pfo-inhalt" : "input").focus({ preventScroll: true });
}
const aussuchen = nimmt => new Promise(ok => { beiZu = null; auf({ nimmt, fertig: x => { beiZu = null; fenster.el.hidden = true; ok(x); } }); beiZu = () => ok(null); });
const waehlen = () => aussuchen("bild"), waehleFilm = () => aussuchen("film");

/* ---------- Auf der Themenseite ---------- */
let platz = null;
/* baut die Ansicht in der Mediathek (js/mediathek.js), geladen wird erst, wenn sie in Sicht kommt */
function einbau(el, thema) {
  platz?.ende(); platz = flaeche(el, true);
  const p = platz, b = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) los(); }, { rootMargin: "500px" });
  const los = o => { b.disconnect(); if (el.isConnected) return p.start({ thema, ...o }); };
  b.observe(el);
  return { zeige: id => los({ film: id }) };
}
document.addEventListener("keydown", e => {
  if (fenster && !fenster.el.hidden) {
    if (fenster.taste(e)) e.preventDefault();
    else if (e.key === "Escape") { e.preventDefault(); fenster.el.hidden = true; }
    else if (e.key === "Tab") {   // im Fenster bleiben
      const l = [...fenster.el.querySelectorAll("a[href], button, input, video, summary")].filter(x => !x.disabled && x.getClientRects().length), i = l.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); l.at(-1)?.focus(); } else if (!e.shiftKey && i === l.length - 1) { e.preventDefault(); l[0]?.focus(); }
    }
    e.stopImmediatePropagation();   // sonst löscht z. B. die Rücktaste den gewählten Baustein im Blatt dahinter
  } else if (platz?.el.isConnected && platz.laeuft() && !document.querySelector(".overlay:not([hidden])") && platz.taste(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);
addEventListener("hashchange", () => { if (platz && !platz.el.isConnected) { platz.ende(); platz = null; } });

/* Suche der Mediathek: Wortanfänge, im Titel auch mitten im Wort, in allen Filmen */
const treffer = q => { const w = norm(q).split(/\s+/).filter(Boolean); return alle.filter(f => { const t = norm(f.t), x = " " + norm([f.t, f.b, ...f.w].join(" ")).replace(/[^a-z0-9ß]+/g, " "); return w.every(y => x.includes(" " + y) || y.length > 3 && t.includes(y)); }); };
window.Mediathek.anmelden({ id: "filme", mehr: { id: "filme", text: "Anderes Standbild aussuchen" },
  fotos: async () => { const l = await daten(); return { gruppen: [...new Set(l.map(f => f.b))].map(b => [b, b]), bilder: l.map(f => ({ titel: f.t, kopf: f.t, kurz: "", g: [f.b], auch: f.w.join(" "), klein: poster(f), gross: poster(f), fremd: () => alsFremd(f) })) }; },
   name: "Filme", titel: "Filme", ic: IC.film, da: thema => thema in THEMEN,
  karten: async (thema, q) => { await daten(); return (q ? treffer(q) : vonThema(thema)).map(f => ({ titel: f.t, bild: poster(f), film: dauer(f.s), art: "Film", o: { film: f.id }, fremd: () => alsFremd(f) })); },
  einbau: (el, thema) => einbau(el, thema), zeige: (el, o, thema, f) => f.zeige(o.film), still: () => platz?.pause() });
window.Fremdbild.anmelden({ id: "filme", name: "Standbild aus Film", ic: IC.film, da: () => navigator.onLine !== false, waehlen });
return { THEMEN, IC, daten, film, vonThema, video, beiFehler, alsFremd, poster, dauer, seite, lizenz, anDieTafel, waehlen, waehleFilm, einbau, still: () => platz?.pause(), auf, norm };
})();
