/* Bildbrowser: alle Bilder der App als Ordnerbaum (Themen, Steckbriefe, Mathe-Bilder, Zeitschriften, Materialseiten)
   mit Suche, Ordner-Kacheln, Vorschau und Tastatursteuerung.
   Daten: daten/bilder.json (erzeugt von tools/bildindex.py).

   Bildbrowser.oeffnen({ waehlen(bild), hochladen?: async () => bild|null, eigene?: [{src, titel}], fremd?: (f) => … })  – als Fenster (Arbeitsblatt)
   Bildbrowser.einbetten(element, { vorschau: true })                                                   – als Seite (Galerie)
   bild = { src, titel }; blatt: true = fürs Arbeitsblatt, Filme kommen dort als QR-Code; fremd schaltet die Datenbanken dazu (js/bilddatenbanken.js): eigener Ordner und gemeinsame Suche, f wie in js/fremdbild.js
   nur: id = zeigt allein diesen Ordner mit eigenen Fotos (js/meinefotos.js), beiZu() = geschlossen, ohne etwas zu wählen */
window.Bildbrowser = (() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => String(s || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[̀-ͯ]/g, "");
const ls = {
  get(k, d) { try { const v = localStorage.getItem("gsp.bb." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("gsp.bb." + k, JSON.stringify(v)); } catch {} },
};
const IC = {
  suche: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  hoch: '<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 17v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2"/></svg>',
  pfeil: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  links: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  lupe: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.2-4.2M11 8.5v5M8.5 11h5"/></svg>',
  klein: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>',
  gross: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>',
  uhr: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
  eigen: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 3-3 4 4"/></svg>',
  themen: '<svg viewBox="0 0 24 24"><path d="M4 6.5A1.5 1.5 0 0 1 5.5 5H10l2 2h6.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/></svg>',
  steck: '<svg viewBox="0 0 24 24"><path d="M12 21c-5-2-7-6-7-11 3 0 5 1 7 3 2-2 4-3 7-3 0 5-2 9-7 11zM12 13v8"/></svg>',
  mathe: '<svg viewBox="0 0 24 24"><path d="M5 8h5M7.5 5.5v5M14 8h5M5 16l4 0M14.5 14.5l4 4M18.5 14.5l-4 4"/></svg>',
  heft: '<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6"/></svg>',
  material: '<svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/></svg>',
  ordner: '<svg viewBox="0 0 24 24"><path d="M4 6.5A1.5 1.5 0 0 1 5.5 5H10l2 2h6.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/></svg>',
};
const ICON_OBEN = { "Themen": IC.themen, "Steckbriefe & Bildersätze": IC.steck, "Mathe-Bilder": IC.mathe, "Zeitschriften": IC.heft, "Materialseiten": IC.material };
const GROESSEN = [120, 165, 230];

/* ---------- Daten ---------- */
let laden = null;
function daten() {
  laden ||= fetch("daten/bilder.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(baue).catch(e => { laden = null; throw e; });
  return laden;
}
function baue(roh) {
  const knoten = roh.g.map(([name, eltern, sort, link], i) => ({ id: "g" + i, name, eltern, sort, link: link || "", kinder: [], bilder: [], n: 0 }));
  const oben = [];
  knoten.forEach(k => { if (k.eltern >= 0) { k.eltern = knoten[k.eltern]; k.eltern.kinder.push(k); } else { k.eltern = null; oben.push(k); } });
  const bilder = roh.b.map(([src, titel, g, ug]) => { const b = { src: "bilder/" + src, titel, k: knoten[g], ug: ug || "" }; knoten[g].bilder.push(b); return b; });
  const sortiere = l => l.sort((a, b) => a.sort - b.sort);
  sortiere(oben); knoten.forEach(k => sortiere(k.kinder));
  const zaehle = k => (k.n = k.bilder.length + k.kinder.reduce((s, c) => s + zaehle(c), 0));
  oben.forEach(zaehle);
  knoten.forEach(k => { k.pfad = []; for (let x = k; x; x = x.eltern) k.pfad.unshift(x); k.such = norm(k.pfad.map(x => x.name).join(" ")); });
  bilder.forEach(b => { b.such = norm(b.titel + " " + b.ug) + " " + b.k.such; });
  return { knoten, oben, bilder, nachId: Object.fromEntries(knoten.map(k => [k.id, k])) };
}
/* erste Bilder eines Ordners (für das Kachel-Mosaik), breit gestreut über die Unterordner */
function titelbilder(k, n = 4) {
  if (k.vorne) return k.vorne;
  const out = [];
  const lauf = (x, tiefe) => { if (out.length >= n) return; if (x.bilder.length) out.push(x.bilder[Math.min(x.bilder.length - 1, tiefe ? 0 : 0)]); for (const c of x.kinder) lauf(c, tiefe + 1); };
  lauf(k, 0);
  if (out.length < n) { const alle = []; const sammle = x => { alle.push(...x.bilder); x.kinder.forEach(sammle); }; sammle(k); for (const b of alle) { if (out.length >= n) break; if (!out.includes(b)) out.push(b); } }
  return out.slice(0, n);
}
const merkeZuletzt = b => { if (!b?.src || b.src.startsWith("data:")) return; ls.set("zuletzt", [{ src: b.src, titel: b.titel || "", ...(b.fremd ? { fremd: b.fremd().id } : {}) }, ...ls.get("zuletzt", []).filter(x => x.src !== b.src)].slice(0, 48)); };

/* ---------- Oberfläche ---------- */
function baueBrowser(wurzel, opt) {
  const z = { d: null, db: null, dbNach: new Map(), dbId: new Map(), wahl: opt.nur || null, q: "", filter: "alles", sieb: {}, live: null, offen: new Set(), gr: ls.get("groesse", 1), leiste: ls.get("leiste", true), liste: [], vorschauI: -1 };
  const DB = opt.fremd ? window.Bilddatenbanken : null; if (opt.nur) z.leiste = false;
  wurzel.classList.add("bb");
  wurzel.innerHTML = `
    <aside class="bb-leiste"><div class="bb-baum"></div></aside>
    <button class="bb-ausklapp" data-tip="Ordner einblenden" aria-label="Ordner einblenden">${IC.pfeil}</button>
    <section class="bb-haupt">
      <div class="bb-kopf">
        <label class="bb-suche">${IC.suche}<input type="search" placeholder="${opt.nur ? "Meine Fotos durchsuchen" : "Bilder suchen"}" autocomplete="off" spellcheck="false"></label>
        <div class="bb-knoepfe">
          <button class="bb-kn" data-a="kleiner" data-tip="Kleiner" aria-label="Kleiner">${IC.klein}</button>
          <button class="bb-kn" data-a="groesser" data-tip="Größer" aria-label="Größer">${IC.gross}</button>
          ${opt.hochladen ? `<button class="bb-kn" data-a="hochladen" data-tip="Eigenes Bild hochladen" aria-label="Eigenes Bild hochladen">${IC.hoch}</button>` : ""}
          ${opt.schliessen ? `<button class="bb-kn" data-a="zu" data-tip="Schließen" aria-label="Schließen">${IC.zu}</button>` : ""}
        </div>
      </div>
      <div class="bb-fremd" hidden></div>
      <div class="bb-filter" role="group" aria-label="Treffer eingrenzen" hidden></div>
      <div class="bb-sieb" role="group" aria-label="Meine Fotos filtern" hidden></div>
      <div class="bb-zeilen"></div>
      <div class="bb-inhalt" tabindex="-1"><div class="bb-laden">Bilder werden geladen …</div></div>
    </section>
    <div class="bb-vorschau" hidden></div>`;
  const inhalt = $(".bb-inhalt", wurzel), baum = $(".bb-baum", wurzel), inp = $(".bb-suche input", wurzel), zeilen = $(".bb-zeilen", wurzel), filter = $(".bb-filter", wurzel), vor = $(".bb-vorschau", wurzel);
  const setzeGroesse = () => { wurzel.style.setProperty("--bb-gr", GROESSEN[z.gr] + "px"); $('[data-a="kleiner"]', wurzel).disabled = z.gr === 0; $('[data-a="groesser"]', wurzel).disabled = z.gr === GROESSEN.length - 1; };
  const setzeLeiste = () => wurzel.classList.toggle("ohne-leiste", !z.leiste);
  setzeGroesse(); setzeLeiste(); wurzel.classList.toggle("bb-nur", !!opt.nur);
  let fremd = [];
  const setzeFremd = () => { const el = $(".bb-fremd", wurzel); fremd = opt.nur ? [] : DB?.rest() || []; el.hidden = !fremd.length; el.innerHTML = fremd.length ? `<span>Mehr Bilder</span>${fremd.map(s => `<button type="button" data-fremd="${esc(s.id)}">${s.ic}${esc(s.name)}</button>`).join("")}` : ""; };
  setzeFremd();

  /* virtuelle Ordner: Zuletzt verwendet, Eigene Bilder */
  const virtuell = () => {
    const v = [];
    const zul = ls.get("zuletzt", []).map(b => b.fremd ? z.dbId.get(b.fremd) : b).filter(Boolean);
    if (zul.length) v.push({ id: "zuletzt", name: "Zuletzt verwendet", icon: IC.uhr, kinder: [], bilder: zul.map(b => ({ ...b, kurz: b.titel, k: null, ug: "" })), n: zul.length, pfad: [], virtuell: true });
    const eig = opt.eigene?.() || [];
    if (eig.length) v.push({ id: "eigene", name: "Eigene Bilder", icon: IC.eigen, kinder: [], bilder: eig.map(b => ({ ...b, k: null, ug: "" })), n: eig.length, pfad: [], virtuell: true });
    v.forEach(x => (x.pfad = [x]));
    return v;
  };
  let virt = [];
  const knotenVon = id => virt.find(x => x.id === id) || z.dbNach.get(id) || z.d?.nachId[id];
  /* die Datenbanken gleich hinter „Themen“ */
  const eigene = () => z.db?.eigene || [];
  const oberste = () => { if (opt.nur) return eigene().filter(k => k.id === opt.nur); const l = [...z.d.oben]; if (z.db) l.splice(1, 0, z.db); return [...virt, ...eigene(), ...l]; };

  /* ---------- Baum links ---------- */
  function zeichneBaum() {
    const zweig = (k, tiefe) => {
      const hatKinder = k.kinder.length > 0, auf = z.offen.has(k.id), aktiv = z.wahl === k.id, imPfad = z.wahl && knotenVon(z.wahl)?.pfad?.includes(k);
      return `<div class="bb-ast${aktiv ? " aktiv" : ""}${imPfad && !aktiv ? " im-pfad" : ""}" data-k="${k.id}" style="--t:${tiefe}">
        ${hatKinder ? `<button class="bb-auf${auf ? " offen" : ""}" data-auf="${k.id}" aria-label="${auf ? "Zuklappen" : "Aufklappen"}">${IC.pfeil}</button>` : `<span class="bb-auf-platz"></span>`}
        ${tiefe === 0 ? `<span class="bb-ic">${k.icon || ICON_OBEN[k.name] || IC.ordner}</span>` : ""}
        <span class="bb-name">${esc(k.name)}</span><span class="bb-n">${k.n}</span></div>${hatKinder && auf ? k.kinder.map(c => zweig(c, tiefe + 1)).join("") : ""}`;
    };
    const erst = `<button class="bb-einklapp" data-tip="Ordner ausblenden" aria-label="Ordner ausblenden">${IC.links}</button>`;
    baum.innerHTML = oberste().map((k, i) => (i === 0 ? erst : "") + zweig(k, 0)).join("");
    $(".bb-ast.aktiv", baum)?.scrollIntoView({ block: "nearest" });
  }
  /* ---------- Handy: wischbare Zeilen oben ---------- */
  function zeichneZeilen() {
    const k = z.wahl ? knotenVon(z.wahl) : null;
    const reihen = [oberste()];
    if (k) { for (const x of k.pfad) if (x.kinder.length) reihen.push(x.kinder); }
    const aktiv = new Set(k ? k.pfad.map(x => x.id) : []);
    zeilen.innerHTML = reihen.map(r => `<div class="bb-zeile">${r.map(x => `<button class="bb-chip${aktiv.has(x.id) ? " aktiv" : ""}" data-k="${x.id}">${esc(x.name)}</button>`).join("")}</div>`).join("");
    zeilen.querySelectorAll(".bb-chip.aktiv").forEach(c => c.scrollIntoView({ inline: "center", block: "nearest" }));
  }

  /* ---------- Inhalt rechts ---------- */
  const bildchen = b => b.fremd ? `<img src="${esc(b.klein)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"${b.ganz ? "" : ' class="foto"'}>` : `<img src="${esc(kleinBild(b.src))}" alt="" loading="lazy" decoding="async">`;
  const kachel = (b, i, voll) => `<figure class="bb-bild" data-i="${i}" tabindex="-1"><div class="bb-rahmen">${bildchen(b)}${b.warnung ? `<small class="bb-warnung">${esc(b.warnung)}</small>` : ""}${b.film ? `<small class="bb-film">${opt.blatt ? "QR-Code zum Film" : "Film"} · ${esc(b.film)}</small>` : ""}</div>${b.k?.eigen ? `<figcaption><b>${esc(b.titel)}</b>${esc(b.kurz)}</figcaption>` : (t => t && (voll || t !== b.ug) ? `<figcaption>${esc(t)}</figcaption>` : "")(b.fremd && !voll ? b.kurz : b.titel)}<button class="bb-lupe" data-lupe="${i}" data-tip="Vorschau" aria-label="Vorschau">${IC.lupe}</button></figure>`;
  const ordnerKachel = k => {
    const tb = k.virtuell ? k.bilder.slice(0, 4) : titelbilder(k);
    return `<button class="bb-ordner" data-k="${k.id}"><span class="bb-mosaik n${tb.length}">${tb.map(bildchen).join("")}</span><span class="bb-o-name">${esc(k.name)}</span><span class="bb-o-n">${k.n} ${k.eigen ? k.n === 1 ? "Foto" : "Fotos" : k.n === 1 ? "Bild" : "Bilder"}</span></button>`;
  };
  let stapel = [], beobachter = null;
  /* rendert die Bildliste in Häppchen (große Ordner / Suchergebnisse) */
  function bilderRaster(liste, gruppiert, kopfVon, danach = "") {   // danach: HTML hinter der Auswahl aus den Datenbanken
    z.liste = liste;
    stapel = []; let akt = null;
    const rein = (b, i) => { const key = gruppiert ? kopfVon(b) : ""; if (!akt || akt.key !== key) stapel.push(akt = { key, items: [] }); akt.items.push(i); };
    liste.forEach(rein);
    let pos = 0;
    const html = [];
    const mehr = () => {
      let n = 0; const teile = [];
      while (pos < stapel.length && n < 240) { const s = stapel[pos++]; teile.push(`${s.key ? `<h4 class="bb-ug">${s.key}</h4>` : ""}<div class="bb-raster">${s.items.map(i => kachel(liste[i], i, s.key === AUSWAHL || s.key === MEINE)).join("")}</div>${(typeof danach === "object" ? danach[s.key] : s.key === AUSWAHL && danach) || ""}`); n += s.items.length; }
      return teile.join("");
    };
    html.push(mehr());
    /* weitere Bilder hinten anhängen, ohne dass sich etwas verschiebt */
    const dazu = l => { akt = null; l.forEach(b => rein(b, liste.push(b) - 1)); };
    return { html: html.join(""), weiter: () => pos < stapel.length ? mehr() : "", dazu };
  }
  function nachladen(weiter) {
    beobachter?.disconnect(); $(".bb-sentinel", inhalt)?.remove();
    const sentinel = document.createElement("div"); sentinel.className = "bb-sentinel"; const ende = $(".bb-trennen", inhalt); ende ? ende.before(sentinel) : inhalt.appendChild(sentinel);
    beobachter = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; const h = weiter(); if (!h) { beobachter.disconnect(); sentinel.remove(); return; } sentinel.insertAdjacentHTML("beforebegin", h); }, { root: inhalt, rootMargin: "600px" });
    beobachter.observe(sentinel);
  }
  /* ---------- Suche in den Datenbanken ---------- */
  const AUSWAHL = "Aus den Datenbanken", MEINE = "Meine Fotos";
  const jeArt = l => { const m = new Map(); for (const b of l) { const s = b.k.id + "|" + b.kopf; m.has(s) ? m.get(s).push(b) : m.set(s, [b]); } return [...m.values()].flat(); };
  const dbTreffer = () => { const l = z.db ? DB.suche(z.db, z.q) : [], da = new Set(l.map(b => b.gross)); const neu = (z.live?.q === z.q ? z.live.l : []).filter(b => !da.has(b.gross) && da.add(b.gross)); return neu.length ? DB.sortiere([...l, ...neu], z.q) : l; };
  const istMeins = b => !!b.k?.eigen, fremde = () => dbTreffer().filter(b => !istMeins(b)), meine = () => dbTreffer().filter(istMeins);
  const sucht = () => z.live?.q === z.q && z.live.laeuft;
  let anhaengen = null;
  /* Treffer aus dem Netz kommen nach: oben neu zeichnen, solange niemand scrollt oder mit den Pfeiltasten unterwegs ist, sonst nur die Zahlen */
  function sucheLive() {
    clearTimeout(liveUhr); if (!DB) return; const q = z.q;
    if (norm(q).trim().length < 3) { z.live = null; return; }
    if (z.live?.q === q) return;
    z.live = { q, l: [], laeuft: true };
    liveUhr = setTimeout(() => DB.live(q, l => nachgeliefert(q, l)).then(() => { if (z.live?.q === q) { z.live.laeuft = false; nachgeliefert(q, []); } }), 450);
  }
  let liveUhr = 0;
  function nachgeliefert(q, l) {
    if (!wurzel.isConnected || z.live?.q !== q) return;
    const vorher = new Set(fremde()); z.live.l.push(...l); const neu = fremde().filter(b => !vorher.has(b));
    if (z.q !== q) return;
    zeichneFilter();
    if (z.filter === "db" && anhaengen && vorher.size) { if (neu.length) anhaengen(jeArt(neu)); return; }
    if (z.filter === "app" || z.filter === "meine" || (!neu.length && !$(".bb-sucht", inhalt)) || inhalt.scrollTop > 40 || !vor.hidden || inhalt.contains(document.activeElement) && document.activeElement !== inhalt) return;
    zeichneInhalt();
  }
  let zahlApp = 0;
  const plattform = q => { const gesehen = new Set(); return z.d.bilder.filter(b => q.every(w => b.such.includes(w)) && !gesehen.has(b.src) && gesehen.add(b.src)); };
  function zeichneFilter() {
    const an = !!DB && !!norm(z.q).trim(); filter.hidden = !an || !!opt.nur; if (filter.hidden) return;
    const n = fremde().length, knopf = (id, name, zahl) => `<button type="button" data-filter="${id}" aria-pressed="${z.filter === id}">${name}${zahl == null ? "" : ` <i>${zahl}</i>`}</button>`;
    filter.innerHTML = knopf("alles", "Alles") + knopf("app", "Plattform", zahlApp) + knopf("db", "Datenbanken", n) + (eigene().length ? knopf("meine", MEINE, meine().length) : "") + (sucht() ? `<span class="bb-warte" role="status" aria-label="Weitere Bilder werden gesucht"></span>` : "");
  }
  /* Filter für eigene Fotos: im Ordner und in der Suche, wenn nur sie gezeigt werden. Hinter jeder Möglichkeit steht, wie viele Fotos sie mit den übrigen Filtern bringt */
  const siebOrdner = () => norm(z.q).trim() ? z.filter === "meine" && eigene()[0] : eigene().find(k => k.id === z.wahl);
  const werte = (b, id) => [].concat(b.f?.[id] ?? []), gesiebt = (l, ohne) => l.filter(b => Object.entries(z.sieb).every(([id, w]) => !w || id === ohne || werte(b, id).includes(w)));
  function zeichneSieb(l) {
    const el = $(".bb-sieb", wurzel), k = l?.length && siebOrdner(), an = document.activeElement?.dataset?.sieb; el.hidden = !k; if (!k) { el.innerHTML = ""; return; }
    const feld = s => {
      const n = new Map(); for (const b of gesiebt(l, s.id)) for (const w of werte(b, s.id)) n.set(w, (n.get(w) || 0) + 1);
      const wahl = z.sieb[s.id] || ""; if (wahl && !n.has(wahl)) n.set(wahl, 0);
      if (!n.size) return "";
      return `<label class="${wahl ? "an" : ""}"><select data-sieb="${s.id}" aria-label="${esc(s.name)}"><option value="">${esc(s.name)}</option>${[...n].sort((a, b) => s.sort(a[0], b[0])).map(([w, x]) => `<option value="${esc(w)}"${w === wahl ? " selected" : ""}>${esc(w)} (${x})</option>`).join("")}</select>${IC.pfeil}</label>`;
    };
    el.innerHTML = k.sieb.map(feld).join("") + (Object.values(z.sieb).some(Boolean) ? `<button type="button" data-sieb-weg>Zurücksetzen</button>` : "");
    if (an) $(`[data-sieb="${an}"]`, el)?.focus();
  }
  function zeichneInhalt() {
    beobachter?.disconnect(); anhaengen = null; let siebListe = null;
    const q = norm(z.q).split(/\s+/).filter(Boolean);
    let html = "", weiter = null;
    if (!q.length) filter.hidden = true;
    if (q.length && z.filter === "meine") {
      zahlApp = plattform(q).length; if (!opt.nur) sucheLive(); zeichneFilter();
      const l = siebListe = meine(), r = bilderRaster(jeArt(gesiebt(l)), false); weiter = r.weiter;
      html = r.html || `<p class="bb-leer">Keine eigenen Fotos zu „${esc(z.q)}“${gesiebt(l).length < l.length ? " mit diesen Filtern" : ""}.</p>`;
    } else if (q.length) {
      sucheLive();
      const db = fremde(), mein = meine(), auchApp = new Set(db.map(b => b.app).filter(Boolean));   // Weltraumbilder liegen auch in der App
      const treffer = plattform(q);
      const ordner = z.d.knoten.filter(k => k.kinder.length + k.bilder.length && q.every(w => norm(k.name).includes(w) || k.such.includes(w)) && q.some(w => norm(k.name).includes(w))).slice(0, 12);
      const ord = [...new Map(ordner.map(k => [k.id, k])).values()];
      treffer.sort((a, b) => a.k.pfad[0].sort - b.k.pfad[0].sort);
      zahlApp = treffer.length; zeichneFilter();
      if (z.filter === "alles" && auchApp.size) treffer.splice(0, treffer.length, ...treffer.filter(b => !auchApp.has(b.src)));
      const dbOrd = [...z.dbNach.values()].filter(k => q.every(w => k.such.includes(w)));
      if (z.filter === "db") treffer.length = ord.length = 0;
      if (z.filter === "app") db.length = 0; else ord.unshift(...dbOrd);
      const wo = b => (b.fremd ? [b.k.pfad.at(-1), { name: b.kopf }] : b.k.pfad).map(x => esc(x.name)).join(" <i>›</i> ");
      if (z.filter !== "alles") mein.length = 0;
      if (!treffer.length && !ord.length && !db.length && !mein.length) html = sucht() && z.filter !== "app" ? `<p class="bb-leer bb-sucht">Bilder werden gesucht …</p>` : `<p class="bb-leer">Keine Bilder zu „${esc(z.q)}“${{ app: " auf der Plattform", db: " in den Datenbanken" }[z.filter] || ""}.</p>`;
      else if (z.filter === "db") {
        if (ord.length) html += `<h4 class="bb-ug">Ordner</h4><div class="bb-ordner-raster">${ord.map(ordnerKachel).join("")}</div>`;
        const r = bilderRaster(jeArt(db), true, wo); html += r.html; weiter = r.weiter;
        anhaengen = l => { r.dazu(l); nachladen(r.weiter); };
      } else {
        /* je zwei Reihen eigene Fotos und aus den Datenbanken, dann die Bilder der Plattform */
        const zwei = Math.max(6, 2 * Math.floor((inhalt.clientWidth - 24) / (GROESSEN[z.gr] + 12))), vorn = l => l.slice(0, l.length <= zwei + 2 ? zwei + 2 : zwei), wahl = vorn(db), eig = vorn(mein);
        const rest = db.length > wahl.length ? `<button type="button" class="knopf bb-alle" data-filter="db">Alle ${db.length} aus den Datenbanken zeigen</button>` : "", ordner = ord.length ? `<h4 class="bb-ug">Ordner</h4><div class="bb-ordner-raster">${ord.slice(0, 12).map(ordnerKachel).join("")}</div>` : "";
        const alleMeine = mein.length > eig.length ? `<button type="button" class="knopf bb-alle" data-filter="meine">Alle ${mein.length} eigenen Fotos zeigen</button>` : "";
        const r = bilderRaster([...eig, ...wahl, ...treffer], true, b => istMeins(b) ? MEINE : b.fremd ? AUSWAHL : wo(b), { [MEINE]: alleMeine + (wahl.length ? "" : ordner), [AUSWAHL]: rest + ordner });
        html = (wahl.length || eig.length ? "" : ordner) + r.html; weiter = r.weiter;
      }
    } else if (opt.nur && !eigene().length) {
      html = `<p class="bb-leer">Deine Foto-Website ist gerade nicht erreichbar.</p>`; z.liste = [];
    } else if (!z.wahl) {
      html = `<div class="bb-ordner-raster gross">${oberste().map(ordnerKachel).join("")}</div>`;
      z.liste = [];
    } else {
      const k = knotenVon(z.wahl), bilder = k.sieb ? gesiebt(siebListe = k.bilder) : k.bilder;
      if (k.link && opt.vorschau) html += `<a class="bb-link" href="${esc(k.link)}">${esc(k.name)} öffnen ${IC.pfeil}</a>`;
      if (k.hinweis) html += `<p class="bb-hinweis">${esc(k.hinweis)}</p>`;
      if (k.mehr?.text) html += `<button type="button" class="knopf bb-mehr" data-mehr="${k.id}">${IC.suche}${esc(k.mehr.text)}</button>`;
      if (k.kinder.length) html += `<div class="bb-ordner-raster">${k.kinder.map(ordnerKachel).join("")}</div>`;
      if (k.bilder.length) {
        const r = bilderRaster(bilder, !k.eigen && bilder.some(b => b.ug), b => esc(b.ug));
        html += r.html || `<p class="bb-leer">Kein Foto passt zu diesen Filtern.</p>`; weiter = r.weiter;
        if (k.trennen) html += `<button type="button" class="bb-trennen">Verbindung zur Foto-Website trennen</button>`;
      } else if (!k.kinder.length) html += `<p class="bb-leer">Hier sind keine Bilder.</p>`;
      if (!k.bilder.length) z.liste = [];
    }
    inhalt.innerHTML = html; inhalt.scrollTop = 0; zeichneSieb(siebListe);
    if (weiter) nachladen(weiter);
  }
  function alles() { zeichneBaum(); zeichneZeilen(); zeichneInhalt(); }
  function waehleOrdner(id, aufklappen = true) {
    const k = knotenVon(id); if (!k) return;
    z.wahl = id; z.q = ""; z.filter = "alles"; z.sieb = {}; inp.value = "";
    /* nur der Weg zum gewählten Ordner bleibt aufgeklappt */
    if (aufklappen) { z.offen = new Set(k.pfad.filter(x => x.kinder.length).map(x => x.id)); ls.set("offen", [...z.offen]); }
    alles();
  }

  /* ---------- Vorschau ---------- */
  function vorschau(i) {
    const b = z.liste[i]; if (!b) return;
    z.vorschauI = i;
    const pfad = b.k ? b.k.pfad.filter(x => x.id) : [], bq = window.AB?.bq, quelle = b.fremd ? Fremdbild.nachweis(b.fremd().bq) : bq ? bq.text(b.bq || bq.appQuelle(b.src)) : "";   // im Arbeitsblatt-Editor auch die Quelle
    vor.innerHTML = `<div class="bb-v-box">
      <button class="bb-v-pfeil l" data-v="-1" aria-label="Vorheriges"${i ? "" : " disabled"}>${IC.links}</button>
      <figure><img src="${esc(b.fremd ? b.gross : b.src)}" alt=""${b.fremd ? ' referrerpolicy="no-referrer"' : ""}><figcaption><b>${esc(b.titel || "")}</b>${b.warnung ? ` <small class="bb-warnung">${esc(b.warnung)}</small>` : ""}${pfad.length ? `<span>${pfad.map(x => `<a data-k="${x.id}">${esc(x.name)}</a>`).join(" › ")}${b.ug && b.ug !== b.titel ? ` › ${esc(b.ug)}` : ""}</span>` : ""}${quelle ? `<span>Quelle: ${esc(quelle)}</span>` : ""}</figcaption></figure>
      <button class="bb-v-pfeil r" data-v="1" aria-label="Nächstes"${i < z.liste.length - 1 ? "" : " disabled"}>${IC.pfeil}</button>
      <div class="bb-v-knoepfe">${opt.waehlen ? `<button class="knopf haupt" data-v="nehmen">${b.film && opt.blatt ? "QR-Code zum Film einfügen" : "Einfügen"}</button>` : ""}${b.k?.link && opt.vorschau ? `<a class="knopf" href="${esc(b.k.link)}">${esc(b.k.name)} öffnen</a>` : ""}<button class="bb-kn" data-v="zu" data-tip="Schließen" aria-label="Schließen">${IC.zu}</button></div>
    </div>`;
    vor.hidden = false;
  }
  const vorschauZu = () => { vor.hidden = true; vor.innerHTML = ""; const f = inhalt.querySelector(`[data-i="${z.vorschauI}"]`); f?.focus({ preventScroll: true }); z.vorschauI = -1; };
  const nehmen = i => { const b = z.liste[i]; if (!b) return; if (!opt.waehlen) { vorschau(i); return; }
    if (b.fremd) { const f = b.fremd(); if (z.dbId.has(f.id)) merkeZuletzt(b); opt.schliessen(true); opt.fremd(f); return; }
    merkeZuletzt(b); opt.waehlen({ src: b.src, titel: b.titel, ...(b.bq ? { bq: b.bq } : {}) }); };

  /* ---------- Ereignisse ---------- */
  wurzel.addEventListener("click", async e => {
    const t = e.target;
    const v = t.closest("[data-v]");
    if (v) { const a = v.dataset.v; if (a === "zu") vorschauZu(); else if (a === "nehmen") nehmen(z.vorschauI); else { const n = z.vorschauI + +a; if (z.liste[n]) vorschau(n); } return; }
    if (t === vor) { vorschauZu(); return; }
    const fr = t.closest("[data-fremd]");
    if (fr) { const s = fremd.find(x => x.id === fr.dataset.fremd); opt.schliessen(); s.waehlen({ blatt: opt.blatt }).then(f => f && opt.fremd(f)); return; }
    const mehr = t.closest("[data-mehr]");
    if (mehr) { const k = knotenVon(mehr.dataset.mehr); opt.schliessen(); k.mehr.waehlen({ blatt: opt.blatt }).then(f => f && opt.fremd(f)); return; }
    if (t.closest("[data-sieb-weg]")) { z.sieb = {}; zeichneInhalt(); return; }
    if (t.closest(".bb-trennen")) { const k = knotenVon(z.wahl); if (await k.trennen()) { opt.schliessen(); } return; }
    const fi = t.closest("[data-filter]");
    if (fi) { z.filter = fi.dataset.filter; zeichneInhalt(); return; }
    const kn = t.closest("[data-a]");
    if (kn) {
      const a = kn.dataset.a;
      if (a === "kleiner" || a === "groesser") { z.gr = Math.max(0, Math.min(GROESSEN.length - 1, z.gr + (a === "kleiner" ? -1 : 1))); ls.set("groesse", z.gr); setzeGroesse(); }
      else if (a === "hochladen") { const r = await opt.hochladen(); if (r) { merkeZuletzt(r); opt.waehlen(r, true); } }
      else if (a === "zu") opt.schliessen();
      return;
    }
    if (t.closest(".bb-einklapp")) { z.leiste = false; ls.set("leiste", false); setzeLeiste(); return; }
    if (t.closest(".bb-ausklapp")) { z.leiste = true; ls.set("leiste", true); setzeLeiste(); return; }
    const auf = t.closest("[data-auf]");
    if (auf) { const id = auf.dataset.auf; z.offen.has(id) ? z.offen.delete(id) : z.offen.add(id); ls.set("offen", [...z.offen]); zeichneBaum(); return; }
    const lupe = t.closest("[data-lupe]");
    if (lupe) { vorschau(+lupe.dataset.lupe); return; }
    const k = t.closest("[data-k]");
    if (k) {
      if (!vor.hidden) vorschauZu();
      const id = k.dataset.k, knoten = knotenVon(id);
      /* zweiter Klick auf den aktiven Eintrag im Baum klappt zu */
      if (k.classList.contains("bb-ast") && z.wahl === id && knoten.kinder.length && z.offen.has(id)) { z.offen.delete(id); ls.set("offen", [...z.offen]); zeichneBaum(); return; }
      waehleOrdner(id); return;
    }
    const fig = t.closest(".bb-bild");
    if (fig) nehmen(+fig.dataset.i);
  });
  wurzel.addEventListener("change", e => { const s = e.target.closest?.("[data-sieb]"); if (s) { z.sieb[s.dataset.sieb] = s.value; zeichneInhalt(); } });
  let suchUhr = 0;
  inp.addEventListener("input", () => { clearTimeout(suchUhr); suchUhr = setTimeout(() => { if (!z.d) return; const neu = !z.q.trim(); z.q = inp.value; if (!z.q.trim()) z.filter = "alles"; else if (neu && eigene().some(k => k.id === z.wahl)) z.filter = "meine"; zeichneInhalt(); }, 120); });
  /* Wikimedia bremst bei vielen Bildern auf einmal und nennt 10 Sekunden Wartezeit: danach genau einmal neu versuchen */
  inhalt.addEventListener("error", e => {
    const i = e.target, r = i.closest?.(".bb-rahmen"); if (!r || !i.matches("img")) return;
    r.classList.add("fehlt"); if (i.dataset.nochmal || !/^https:/.test(i.src)) return;
    i.dataset.nochmal = "1"; i.addEventListener("load", () => r.classList.remove("fehlt"), { once: true });
    setTimeout(() => { if (i.isConnected) { const u = i.src; i.src = ""; i.src = u; } }, 11000 + Math.random() * 3000);
  }, true);
  /* Pfeiltasten im Raster, Enter = einfügen, Leertaste = Vorschau */
  const kacheln = () => [...inhalt.querySelectorAll(".bb-bild, .bb-ordner")];
  function bewege(akt, richtung) {
    const alle = kacheln(); if (!alle.length) return;
    let i = alle.indexOf(akt);
    if (i < 0) { alle[0].focus(); return; }
    const r = akt.getBoundingClientRect();
    let ziel = null;
    if (richtung === "l") ziel = alle[i - 1];
    else if (richtung === "r") ziel = alle[i + 1];
    else {
      const unten = richtung === "u";
      const kand = alle.filter(x => { const q = x.getBoundingClientRect(); return unten ? q.top > r.top + 4 : q.top < r.top - 4; });
      if (kand.length) { const zeile = unten ? Math.min(...kand.map(x => x.getBoundingClientRect().top)) : Math.max(...kand.map(x => x.getBoundingClientRect().top)); ziel = kand.filter(x => Math.abs(x.getBoundingClientRect().top - zeile) < 4).sort((a, b) => Math.abs(a.getBoundingClientRect().left - r.left) - Math.abs(b.getBoundingClientRect().left - r.left))[0]; }
    }
    if (ziel) { ziel.focus({ preventScroll: true }); ziel.scrollIntoView({ block: "nearest" }); }
  }
  function taste(e) {
    if (!wurzel.isConnected || wurzel.closest("[hidden]")) return false;
    if (!vor.hidden) {
      if (e.key === "Escape") { vorschauZu(); return true; }
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { const n = z.vorschauI + (e.key === "ArrowLeft" ? -1 : 1); if (z.liste[n]) vorschau(n); return true; }
      if (e.key === "Enter" && opt.waehlen) { nehmen(z.vorschauI); return true; }
      return false;
    }
    const akt = document.activeElement;
    const imRaster = akt && inhalt.contains(akt) && akt.matches(".bb-bild, .bb-ordner");
    if (e.key === "Escape") {
      if (z.q) { z.q = ""; z.filter = "alles"; inp.value = ""; zeichneInhalt(); return true; }
      if (z.wahl && !opt.nur) { const k = knotenVon(z.wahl); z.wahl = k.eltern?.id || null; alles(); return true; }
      if (opt.schliessen) { opt.schliessen(); return true; }
      return false;
    }
    if (akt === inp && e.key === "ArrowDown") { const k = kacheln()[0]; if (k) { k.focus({ preventScroll: true }); } return true; }
    if (imRaster) {
      const r = { ArrowLeft: "l", ArrowRight: "r", ArrowUp: "o", ArrowDown: "u" }[e.key];
      if (r) { const vorher = document.activeElement; bewege(akt, r); if (r === "o" && vorher === document.activeElement) inp.focus(); return true; }
      if (e.key === "Enter") { akt.click(); return true; }
      if (e.key === " " && akt.matches(".bb-bild")) { vorschau(+akt.dataset.i); return true; }
    }
    /* Tippen springt in die Suche */
    if (akt !== inp && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && e.key !== " " && opt.schliessen) { inp.focus(); return false; }
    return false;
  }

  /* Datenbanken dazu; kommen sie zu spät, wird nur neu gezeichnet, wenn dabei nichts verrutscht */
  const dbDa = DB ? DB.laden(opt.nur).catch(() => null).then(db => {
    setzeFremd(); if (!db) return;
    const rein = k => { k.such = norm(k.name); z.dbNach.set(k.id, k); k.kinder.forEach(rein); }; rein(db); db.eigene.forEach(rein);
    [...db.eigene, ...db.kinder].forEach(k => k.bilder.forEach(b => z.dbId.set(b.fremd().id, b)));
    z.db = db; if (!z.d || !wurzel.isConnected) return;
    virt = virtuell(); zeichneBaum(); zeichneZeilen(); if ((!z.wahl || z.q) && inhalt.scrollTop < 40 && vor.hidden) zeichneInhalt();
  }) : null;
  Promise.all([daten(), dbDa && Promise.race([dbDa, new Promise(ok => setTimeout(ok, opt.nur ? 30000 : 700))])]).then(([d]) => {
    z.d = d; virt = virtuell(); z.q = inp.value; if (opt.nur && z.q) z.filter = "meine";
    if (z.wahl && !knotenVon(z.wahl)) z.wahl = null;
    alles();
    if (opt.fokus && !matchMedia("(hover:none)").matches) inp.focus();
  }).catch(() => { inhalt.innerHTML = `<p class="bb-leer">Die Bilder konnten nicht geladen werden. Bitte prüfe die Internetverbindung.</p>`; });

  return { taste };
}

/* ---------- als Fenster ---------- */
function oeffnen(opt) {
  const ov = document.createElement("div"); ov.className = "overlay bb-fenster";
  ov.innerHTML = `<div class="bb-box"></div>`;
  document.body.appendChild(ov);
  const zu = gewaehlt => { ov.remove(); document.removeEventListener("keydown", tk, true); if (gewaehlt !== true) opt.beiZu?.(); };
  const b = baueBrowser($(".bb-box", ov), { ...opt, fokus: true, schliessen: zu, waehlen: (r, hochgeladen) => { zu(true); opt.waehlen(r, hochgeladen); } });
  const tk = e => { if (b.taste(e)) { e.preventDefault(); e.stopImmediatePropagation(); } else if (e.key !== "Tab" && !e.key.startsWith("F")) e.stopImmediatePropagation(); };
  document.addEventListener("keydown", tk, true);
  ov.addEventListener("pointerdown", e => { if (e.target === ov) zu(); });
  return zu;
}
/* ---------- als Seite ---------- */
function einbetten(el, opt = {}) {
  const b = baueBrowser(el, { ...opt, vorschau: true });
  const tk = e => { if (!el.isConnected) { document.removeEventListener("keydown", tk, true); return; } if (b.taste(e)) { e.preventDefault(); e.stopImmediatePropagation(); } };
  document.addEventListener("keydown", tk, true);
}

return { oeffnen, einbetten, daten, merkeZuletzt };
})();
