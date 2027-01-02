/* Mediathek: ein einziger Bereich je Themenseite für alles zum Ansehen, Anhören und Nachschlagen. Ein Suchfeld sucht in allem zugleich,
   „Alles“ zeigt die Sammlungen gemischt. Gibt es zu einer Sache mehreres (Foto, Stimme, Zeichnung, Klexikon, Wort), liegt es auf einer Karte.
   Die Sammlungen bleiben eigene Dateien und melden sich hier an:
     Mediathek.anmelden({ id, name: Knopf, titel: Überschrift, wenn es die einzige ist, ic: SVG,
       da: (thema, t) => bool,                      gibt es zu diesem Thema etwas? t = Inhalt der Themendatei
       karten: async (thema, q, t) => [Karte],      ohne q die Auswahl für „Alles“, mit q die Treffer
       einbau: (el, thema, t) => f,                 baut die eigene Ansicht, sobald sie zum ersten Mal geöffnet wird
       zeige: (el, o, thema, f) => {},              öffnet darin einen Eintrag, f = Rückgabe von einbau
       still: () => {},                             freiwillig: Ton oder Film anhalten
       fotos, live, mehr })                         Bilder beim Einfügen ins Arbeitsblatt und an der Tafel, siehe js/bilddatenbanken.js
     Karte = { titel, bild, art: „Foto“, o: für zeige, fremd: () => Bild für js/fremdbild.js }, freiwillig dazu
             text (statt Bild), ganz (Bild nicht beschneiden), dunkel (dunkler Grund), ton (Aufnahme aus js/artenstimmen.js), film (Länge „1:23“, zeigt ein Abspielzeichen), kx (Klexikon-Artikel dazu)
   Eine eigene Suche in der Ansicht (.pfo-suche) wird ausgeblendet, das gemeinsame Suchfeld bedient sie. Beschreibung: plan/MEDIATHEK.md */
window.Mediathek = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss").replace(/\(.*?\)/g, "").replace(/[\s-]+/g, "");
/* Einzahl und Mehrzahl zusammenbringen: Buche/Buchen, Frosch/Frösche */
const stamm = s => { const n = norm(s); return n.length > 4 ? n.replace(/(en|n|e)$/, "") : n; };
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC = {
  alles: svg('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  bild: svg('<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="m4 17 5-4 3.5 2.5L16 12l4.5 4"/>'), wort: svg('<path d="M4 18 9 6l5 12M5.8 14h6.4"/><circle cx="17.5" cy="15" r="3"/><path d="M20.5 12v6"/>'),
  suche: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'), zu: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  spiel: '<svg viewBox="0 0 24 24" class="voll" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>', pause: '<svg viewBox="0 0 24 24" class="voll" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
};

const REIHE = ["bilder", "filme", "modelle", "instrumente", "wolken", "verkehrszeichen", "frueher", "weltraum", "tiere", "voegel", "pflanzen", "spuren", "pilze", "klexikon", "wortschatz"];
/* Themen, bei denen etwas anderes vorn steht, danach folgt REIHE */
const VORN = {
  "musik/orchester": ["instrumente"], "musik/band-welt": ["instrumente"], "musik/orff": ["instrumente"], "musik/genau-hoeren": ["instrumente"],
  "sachunterricht/sonnensystem": ["modelle"],
  "sachunterricht/tiere-winter": ["spuren", "tiere", "voegel"], "sachunterricht/voegel": ["voegel"], "sachunterricht/wasservoegel": ["voegel"],
  "sachunterricht/baeume": ["pflanzen"], "sachunterricht/wald": ["pflanzen"], "sachunterricht/obst-gemuese": ["pflanzen"], "sachunterricht/nutzpflanzen": ["pflanzen"], "sachunterricht/saison-region": ["pflanzen"],
  "schulgarten/obst-beeren": ["pflanzen"], "schulgarten/gemueseanbau": ["pflanzen"],
  "sachunterricht/haustiere": ["tiere"], "sachunterricht/insekten-bienen": ["tiere"], "sachunterricht/amphibien": ["tiere"],
  "sachunterricht/wetter": ["wolken"], "sachunterricht/schulweg": ["verkehrszeichen"], "sachunterricht/fahrrad": ["verkehrszeichen"],
  "sachunterricht/frueher-heute": ["frueher"], "sachunterricht/ortsgeschichte": ["frueher"], "sachunterricht/lebensgeschichte": ["frueher"], "sachunterricht/erfindungen": ["frueher"],
};
/* Wessen Foto und Name die gemeinsame Karte bekommt, wenn mehrere Sammlungen dieselbe Sache haben */
const RANG = ["instrumente", "tiere", "voegel", "pflanzen", "pilze", "spuren", "wolken", "verkehrszeichen", "frueher", "weltraum", "bilder", "filme", "modelle", "klexikon", "wortschatz"];
const platzIn = (reihe, id) => { const i = reihe.indexOf(id); return i < 0 ? reihe.length : i; };

const alle = new Map();
const anmelden = s => { alle.set(s.id, s); };
function fuer(thema, t) {
  const reihe = [...new Set([...(VORN[thema] || []), ...REIHE])];
  return [...alle.values()].filter(s => s.da(thema, t)).sort((a, b) => platzIn(reihe, a.id) - platzIn(reihe, b.id));
}
const quellen = () => [...alle.values()].sort((a, b) => platzIn(REIHE, a.id) - platzIn(REIHE, b.id));
const titel = l => l.length === 1 ? l[0].titel : "Mediathek";

/* ---------- Bilder der App und Wortschatz ---------- */
const ohneTags = h => { const d = new DOMParser().parseFromString(h || "", "text/html"); d.querySelectorAll(".quelle, .ohnebeleg").forEach(x => x.remove()); return d.body.textContent.replace(/\s+/g, " ").trim(); };
const eigenes = (src, name) => ({ id: src, titel: name, eigen: src });
const liste = t => { const g = new Set(); return (t.bilder || []).filter(b => b.src && !g.has(b.src) && g.add(b.src)); };
anmelden({ id: "bilder", name: "Bilder", titel: "Bilder", ic: IC.bild, da: (thema, t) => liste(t).length > 0 || t.abschnitte.some(a => a.key === "bilder"),
  karten: async (thema, q, t) => liste(t).filter(b => !q || norm(b.titel).includes(norm(q))).map(b => ({ titel: (b.titel || "").trim() || t.titel, bild: window.kleinBild(b.src), ganz: true, art: "Bild", o: { src: b.src }, fremd: () => eigenes(b.src, b.titel) })),
  einbau: (el, thema, t) => window.Portal.themaBilder(el, t), zeige: (el, o, thema, f) => f.zeige(o.src) });
/* Übersicht: Wörter mit Bild oder Erklärung, nackte Wörter nur, wenn es nichts anderes gibt. Die Suche findet alle */
const woerter = (t, q) => { if (q) return t.wortschatz.filter(w => norm(w.wort).includes(norm(q))); const l = t.wortschatz.filter(w => w.bild || ohneTags(w.erkl)); return l.length ? l : t.wortschatz; };
anmelden({ id: "wortschatz", name: "Wortschatz", titel: "Wortschatz", ic: IC.wort, da: (thema, t) => t.wortschatz.length > 0,
  karten: async (thema, q, t) => woerter(t, q).map(w => ({ titel: w.wort, vor: w.art || w.gwb?.a || "", bild: w.bild ? window.kleinBild(w.bild) : "", ganz: true, text: ohneTags(w.erkl), art: "Wort", o: { wort: w.wort }, fremd: w.bild ? () => eigenes(w.bild, w.wort) : null })),
  einbau: (el, thema, t) => window.Wortbrowser.thema(el, t), zeige: (el, o, thema, f) => f.zeige(o.wort) });

/* Bilder der App stehen mit ihrem Pfad auf dem Blatt (Quellen: plan/BILDQUELLEN.md), fremde eingebettet (js/fremdbild.js) */
const istDrauf = f => f.eigen ? !!window.ABSpeicher?.aktuell()?.bs.some(b => b.typ === "bild" && b.src === f.eigen) : Fremdbild.istDrauf(f);
async function aufsBlatt(f) {
  if (!f.eigen) return Fremdbild.aufsBlatt(f);
  const i = new Image(); i.src = f.eigen; await Promise.all([i.decode(), window.Portal.blattKern()]);
  const ratio = i.naturalHeight / i.naturalWidth, doc = ABSpeicher.aktuell();
  doc.bs.push(AB.vorschlagBaustein({ typ: "bild", d: { src: f.eigen, ratio, breite: ratio > 1 ? 45 : 70 } })); ABSpeicher.speichere(doc); window.Portal.zaehler();
}
async function anDieTafel(f) { return f.modell ? window.Modelle.anDieTafel(f.modell.id, f.modell.stand) : f.video ? window.Filme.anDieTafel(f.video.id) : f.eigen ? window.TafelBild.senden({ src: f.eigen, titel: f.titel, quelle: location.hash }) : Fremdbild.anDieTafel(f); }

/* ---------- Karten zusammenführen ---------- */
/* paare = [[Sammlung, Karten]] → [{ …Karte, id, teile: [{ id, art, o }] }], abwechselnd aus allen Sammlungen, nächste Reihenfolge wie die Knöpfe */
function mische(paare, mitKlexikon) {
  const nach = new Map(), aus = new Map(paare.map(([s]) => [s.id, []])), jeKx = new Map();
  for (const [, l] of paare) for (const k of l) if (k.kx) jeKx.set(k.kx, (jeKx.get(k.kx) || 0) + 1);
  for (const [s, l] of [...paare].sort((a, b) => platzIn(RANG, a[0].id) - platzIn(RANG, b[0].id))) for (const k of l) {
    const teil = { id: s.id, art: k.art, o: k.o }, st = stamm(k.titel), da = nach.get(st);
    if (da) {
      if (da.id === s.id) { if (s.id !== "wortschatz" && s.id !== "klexikon") aus.get(s.id).push({ ...k, id: s.id, teile: [teil] }); continue; }   // zwei Bilder mit gleichem Namen
      if (!da.teile.some(x => x.id === s.id)) da.teile.push(teil);
      if (!da.bild && k.bild) Object.assign(da, { bild: k.bild, ganz: k.ganz, dunkel: k.dunkel, fremd: k.fremd });
      continue;
    }
    const neu = { ...k, id: s.id, teile: [teil] };
    if (k.kx && mitKlexikon) { neu.teile.push({ id: "klexikon", art: "Klexikon", o: { titel: k.kx } }); if (jeKx.get(k.kx) === 1) nach.set(stamm(k.kx), neu); }
    nach.set(st, neu); aus.get(s.id).push(neu);
  }
  const reihen = paare.map(([s]) => aus.get(s.id)), l = [];
  for (let i = 0; reihen.some(r => i < r.length); i++) for (const r of reihen) if (r[i]) l.push(r[i]);
  return l;
}

/* ---------- Oberfläche ---------- */
const NATUR = new Set(["tiere", "voegel", "spuren", "pilze"]), SACHE = /^(sachunterricht|schulgarten)\//;
/* Karten, hinter denen ein Tier, eine Pflanze, ein Pilz … steckt, öffnen die eine große Ansicht (js/artenverbund.js). Steht die Art in einem Buch, bekommt die Karte „Steckbrief“ dazu */
async function arten(l, thema) {
  if (!SACHE.test(thema) || !window.Artenbrowser) return false;
  const d = await window.Artenbrowser.alle(); let neu = false;
  for (const k of l) {
    if (k.natur !== undefined) continue;
    const t = k.teile.find(x => NATUR.has(x.id)), wer = { name: k.titel, latein: t?.o.latein || "" }, buch = window.Artenbrowser.finde(d, wer); k.natur = null;
    if (t || buch) { k.natur = { ...wer, sammlung: t?.id, klein: k.bild || "" }; if (buch) k.teile = [...k.teile, { id: "steckbrief", art: "Steckbrief", o: {} }]; neu = true; }
  }
  return neu;
}
const ERST = 15, MEHR = 20;
const merker = thema => "gsp.mediathek." + thema;
const gemerkt = thema => { try { return sessionStorage.getItem(merker(thema)); } catch { return null; } };
let da = null;   // die Mediathek der offenen Themenseite

function einbau(el, thema, t) {
  const l = fuer(thema, t), $ = s => el.querySelector(s);
  for (const h of ["css/pflanzenfotos.css", "css/artenstimmen.css", "css/mediathek.css"]) if (!document.querySelector(`link[href="${h}"]`)) document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: h }));
  if (l.length === 1) { const f = l[0].einbau(el, thema, t); da = { el, l, oeffne: (id, o) => { l[0].zeige(el, o, thema, f); hin(); } }; return; }
  el.innerHTML = `<div class="med">
    <form class="pfo-suche med-suche" role="search">${IC.suche}<input type="search" maxlength="60" enterkeyhint="search" autocomplete="off" placeholder="In allem suchen" aria-label="In allen Sammlungen suchen"></form>
    <div class="med-arten" role="tablist" aria-label="Sammlungen">${[{ id: "alles", name: "Alles", ic: IC.alles }, ...l].map(s => `<button type="button" role="tab" id="med-r-${s.id}" aria-controls="med-${s.id}" data-med="${s.id}">${s.ic}<span>${esc(s.name)}</span></button>`).join("")}</div>
    <div class="med-flaeche med-alles" id="med-alles" role="tabpanel" aria-labelledby="med-r-alles"></div>
    ${l.map(s => `<div class="med-flaeche" id="med-${s.id}" data-sammlung="${s.id}" role="tabpanel" aria-labelledby="med-r-${s.id}" hidden></div>`).join("")}</div>`;
  const feld = $(".med-suche input"), box = $("#med-alles"), offen = new Map();   // offen: Sammlung → { f, q }
  let art = "alles", q = "", lauf = 0, karten = [], zahl = ERST, sicht = false;

  /* ---------- „Alles“ und Treffer ---------- */
  const teileHtml = k => k.teile.map((x, j) => `<button type="button" data-teil="${j}">${esc(x.art)}</button>`).join("");
  /* Seite der großen Ansicht, auf die ein Wort unter der Karte führt */
  const SEITE = { spuren: { satz: "spuren" }, klexikon: { reiter: "klexikon" }, steckbrief: { reiter: "steckbrief" } };
  async function teil(k, nr, wort) {
    const x = k.teile[nr]; if (k.natur === undefined) await arten(karten, thema).catch(() => { });
    if (!k.natur || ["bilder", "wortschatz", "filme", "modelle"].includes(x.id) && (wort || k.id === x.id)) return oeffne(x.id, x.o);
    window.Artenstimmen.still(); const l = karten.slice(0, zahl).filter(y => y.natur);
    window.Artenverbund.auf(l.map(y => y.natur), l.indexOf(k), { ...SEITE[x.id] || { satz: "fotos" }, foto: x.o.foto });
  }
  const karteHtml = (k, i) => {
    const f = k.fremd?.();
    return `<div class="med-k" data-i="${i}">
      <button type="button" class="pfo-k" data-teil="0" aria-label="${esc(k.titel)}"><span class="pfo-bild${k.bild ? "" : " text"}${k.ganz ? " ganz" : ""}${k.dunkel ? " dunkel" : ""}">${k.bild ? `<img src="${esc(k.bild)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<span>${esc(k.text || k.titel)}</span>`}${k.film ? `<span class="med-film">${IC.spiel}</span><small>${esc(k.film)}</small>` : ""}</span></button>
      ${f ? `<span class="bild-kn">${Fremdbild.knoepfe(k.titel, { tafel: "data-tafel", blatt: "data-blatt", an: istDrauf(f), text: f.video ? "QR-Code aufs Blatt" : undefined })}</span>` : ""}
      ${k.ton ? `<button type="button" class="med-ton" data-ton aria-label="${esc(k.titel)}: ${esc(k.ton.art)} abspielen">${IC.spiel}</button>` : ""}
      <span class="med-teile">${teileHtml(k)}</span>
      <button type="button" class="med-titel" data-teil="0" tabindex="-1"><b>${k.vor ? `<i>${esc(k.vor)}</i> ` : ""}${esc(k.titel)}</b></button></div>`;
  };
  const raster = () => {
    box.innerHTML = karten.length ? `<div class="pfo-raster">${karten.slice(0, zahl).map(karteHtml).join("")}</div>${karten.length > zahl ? `<button type="button" class="knopf pfo-mehr">Mehr zeigen</button>` : ""}`
      : `<div class="pfo-leer">${IC.suche}<b>Nichts zu „${esc(q)}“ gefunden</b><p>Versuch es mit einem anderen oder kürzeren Wort.</p></div>`;
    malen(); const jetzt = karten; arten(karten, thema).then(neu => { if (!neu || karten !== jetzt || !box.isConnected) return;
      box.querySelectorAll(".med-k").forEach(x => { const k = karten[x.dataset.i]; if (k.natur) x.querySelector(".med-teile").innerHTML = teileHtml(k); }); }).catch(() => { });
  };
  async function alles(nur) {
    const nr = ++lauf, quellen = nur ? [nur] : l, fertig = new Map(); zahl = ERST;
    box.innerHTML = `<div class="pfo-raster lade" role="status" aria-label="Wird geladen">${'<span class="pfo-k"><span class="pfo-bild"></span><b></b></span>'.repeat(5)}</div>`;
    const jede = quellen.map(s => Promise.resolve().then(() => s.karten(thema, q, t)).catch(e => { console.warn(s.id, e); return []; }).then(k => { fertig.set(s, k); }));
    const zeichne = () => mische(quellen.filter(s => fertig.has(s)).map(s => [s, fertig.get(s)]), !nur && l.some(s => s.id === "klexikon"));
    await Promise.race([Promise.all(jede), new Promise(ok => setTimeout(ok, 1500))]); if (nr !== lauf) return;
    const frueh = fertig.size; karten = zeichne();
    if (karten.length || frueh === quellen.length) raster();
    if (frueh === quellen.length) return;
    await Promise.all(jede); if (nr !== lauf) return;   // langsame Quellen hinten anhängen, damit nichts unter dem Finger wegspringt
    const schon = new Set(karten.map(k => k.id + k.titel)); karten = [...karten, ...zeichne().filter(k => !schon.has(k.id + k.titel))]; raster();
  }

  /* ---------- Wechseln ---------- */
  function zeigeArt(id, { merken = true, o } = {}) {
    l.forEach(s => s.still?.()); art = id;
    const s = l.find(x => x.id === id);
    el.querySelectorAll("[data-med]").forEach(k => { const an = k.dataset.med === id; k.classList.toggle("an", an); k.setAttribute("aria-selected", an); k.tabIndex = an ? 0 : -1; if (an && merken) { const c = k.parentNode; c.scrollTo({ left: k.offsetLeft - c.clientWidth / 2 + k.offsetWidth / 2, behavior: "smooth" }); } });
    if (merken) try { sessionStorage.setItem(merker(thema), id); } catch { }
    feld.placeholder = s ? s.name + " durchsuchen" : "In allem suchen";
    if (!sicht) return zeigeFlaeche(id);
    if (!s) { zeigeFlaeche("alles"); return alles(); }
    let p = $("#med-" + id), z = offen.get(id);
    if (!z || (!o && z.q !== q && !q)) {   // immer ein frisches Element: am alten hängen noch die Klicks der vorigen Ansicht, sonst landet ein Bild doppelt auf dem Blatt
      const neu = p.cloneNode(false); p.replaceWith(neu); p = neu; offen.set(id, z = { q: "", f: s.einbau(p, thema, t) });
    }
    if (o) { zeigeFlaeche(id); z.q = q; return s.zeige(p, o, thema, z.f); }
    if (!q || z.q === q) return zeigeFlaeche(id);
    const f = p.querySelector(".pfo-suche input");
    if (!f) { zeigeFlaeche("alles"); return alles(s); }
    z.q = q; zeigeFlaeche(id); sucheIn(p, f);
  }
  /* die eigene Suche der Sammlung bedienen; sie lädt vielleicht noch ihre Liste */
  async function sucheIn(p, f) {
    const wort = q, laedt = () => p.querySelector(".lade") || p.querySelector(".pfo-inhalt:empty"); for (let i = 0; i < 100 && laedt() && wort === q; i++) await new Promise(ok => setTimeout(ok, 50));
    if (wort === q && f.isConnected) { f.value = wort; f.form.requestSubmit(); }
  }
  const zeigeFlaeche = id => el.querySelectorAll(".med-flaeche").forEach(x => x.hidden = x.id !== "med-" + id);

  /* ---------- Bedienung ---------- */
  let warte = 0;
  const suchen = () => { clearTimeout(warte); const neu = feld.value.trim(); if (neu === q || neu.length === 1) return; q = neu; zeigeArt(art, { merken: false }); };
  feld.addEventListener("input", () => { clearTimeout(warte); warte = setTimeout(suchen, 350); });
  $(".med-suche").addEventListener("submit", e => { e.preventDefault(); e.stopPropagation(); suchen(); if (matchMedia("(hover:none)").matches) feld.blur(); });
  const leiste = $(".med-arten");
  leiste.addEventListener("click", e => { const k = e.target.closest("[data-med]"); if (!k) return; if (k.dataset.med === art && !q) offen.delete(art); zeigeArt(k.dataset.med); });
  leiste.addEventListener("keydown", e => {
    const k = [...leiste.children], i = k.indexOf(e.target.closest("[data-med]")), n = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: k.length - 1 }[e.key];
    if (i < 0 || n === undefined) return;
    e.preventDefault(); e.stopPropagation(); const x = k[(n + k.length) % k.length]; zeigeArt(x.dataset.med); x.focus();
  });
  box.addEventListener("error", e => { if (e.target.matches?.("img")) e.target.closest(".pfo-bild")?.classList.add("fehlt"); }, true);
  box.addEventListener("click", e => {
    if (e.target.closest(".pfo-mehr")) { const ab = zahl; zahl += MEHR; raster(); box.querySelector(`.med-k[data-i="${ab}"] .pfo-k`)?.focus({ preventScroll: true }); return; }
    const k = karten[e.target.closest(".med-k")?.dataset.i], b = e.target.closest("button"); if (!k || !b) return;
    if ("teil" in b.dataset) teil(k, +b.dataset.teil, !!b.closest(".med-teile"));
    else if ("ton" in b.dataset) window.Artenstimmen.spiele(k.ton);
    else if ("blatt" in b.dataset) {
      const f = k.fremd(); if (istDrauf(f)) { location.hash = "#/arbeitsblatt"; return; }
      Fremdbild.knopfTut(b, async () => { await aufsBlatt(f); Fremdbild.knopfDrauf(b); });
    } else if ("tafel" in b.dataset) Fremdbild.knopfTut(b, () => anDieTafel(k.fremd()));
  });
  function malen() {
    const t = window.Artenstimmen?.spielt();
    box.querySelectorAll("[data-ton]").forEach(b => { const an = !!t && karten[b.parentNode.dataset.i]?.ton === t; if (b.classList.contains("an") !== an) { b.classList.toggle("an", an); b.innerHTML = an ? IC.pause : IC.spiel; } });
  }
  /* Eintrag in seiner Sammlung öffnen */
  function oeffne(id, o) { sicht = true; zeigeArt(id, { o }); hin(); }
  da = { el, l, oeffne, malen };

  const m = gemerkt(thema); zeigeArt(l.some(s => s.id === m) ? m : "alles", { merken: false });
  new IntersectionObserver((es, b) => { if (!es.some(x => x.isIntersecting)) return; b.disconnect(); if (el.isConnected && !sicht) { sicht = true; zeigeArt(art, { merken: false }); } }, { rootMargin: "500px" }).observe(el);
}
/* zur Mediathek rollen, falls ihr Anfang nicht zu sehen ist */
function hin() { const a = da.el.closest(".abschnitt") || da.el, y = a.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .6) a.scrollIntoView({ block: "start" }); }

/* von außen: Eintrag oder nur die Sammlung öffnen, false = gibt es auf dieser Seite nicht */
function oeffne(id, o) { if (!hat(id)) return false; da.oeffne(id, o); return true; }
const hat = id => !!da?.el.isConnected && da.l.some(s => s.id === id);
Nachher.holen().then(() => window.Artenstimmen?.beiTon(() => { if (da?.el.isConnected) da.malen?.(); }));   // Artenstimmen kommt nach diesem Skript
return { anmelden, fuer, quellen, titel, einbau, oeffne, hat, istDrauf, aufsBlatt, anDieTafel, REIHE };
})();
