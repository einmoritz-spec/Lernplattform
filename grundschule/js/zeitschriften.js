/* Zeitschriften: Übersicht (Plan: plan/ZEITSCHRIFTEN_START_PLAN.md)
   - Handy und Tablet: Bühne – ein Cover groß in der Mitte, durchblättern mit dem Finger oder über die Leiste darunter
   - größere Bildschirme: Regal – „Alle“ mit einer Reihe Hefte je Zeitschrift (neueste zuerst, lückenlos), eine Zeitschrift mit allen Heften;
     mit Suche oder Klasse stattdessen gleich die passenden Beiträge. Nichts bewegt sich beim Überfahren.
   Ein Klick auf ein Heft öffnet die Heftseite (js/zeitschriften-heft.js), die Kachel, Reihe und Zeile von hier nutzt.
   Titelseiten und Farben: tools/cover_erzeugen.py → bilder/zeitschriften/cover/, daten/cover.json.
   Beiträge öffnen über data-zs, Hefte über data-zsheft (beides app.js). */
(() => {
  "use strict";
  const $ = (s, el) => el.querySelector(s), $$ = (s, el) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KURZ = { gm: "Mathematik", gd: "Deutsch", gs: "Sachunterricht", fm: "Fördermagazin", gsm: "Grundschulmagazin", kk: "KreativKlasse", htw: "HTW Praxis", pg: "Praxis Grundschule", gsz: "Grundschulzeitschrift", bp: "bildung+" };
  const HEFTE_IM_JAHR = { gsm: 6, kk: 6, htw: 6, gsz: 6 };   // sonst 4
  const ARTEN = [["Unterrichtsidee", "Unterrichtsideen"], ["Leistung & Beurteilung"], ["Grundlagen", "Zur Sache"], ["Knobelei"], ["Magazin"], ["Eltern"], ["Material"]];
  const LUPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>', KREUZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';
  const PFAD = "bilder/zeitschriften/cover/";
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)");

  let D = [], COVER = null, themaName = t => t, wurzel = null, S = null, ansicht = null;
  const neuerStand = () => ({ q: "", kl: 0, reihe: "", offen: null });

  /* ---------- Gerät ---------- */
  const touchGeraet = matchMedia("(pointer: coarse)").matches && !matchMedia("(any-pointer: fine)").matches
    || /Android|iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const buehne = () => !window.Mobil?.desktop() && (touchGeraet || innerWidth <= 1100);

  /* ---------- Suche ---------- */
  const UML = { "ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss" };
  const glatt = s => " " + String(s ?? "").toLowerCase().replace(/[äöüß]/g, c => UML[c]).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const klassen = a => { const m = String(a.klassen || "").match(/(\d)(?:\s*[–-]\s*(\d))?/); return m ? [+m[1], +(m[2] || m[1])] : null; };
  let treffer = new Map();            // Heft → Menge passender Beiträge
  const gefiltert = () => !!(S.q.trim() || S.kl);
  function suchen() {
    treffer = new Map(); if (!gefiltert()) return;
    const w = glatt(S.q).trim().split(" ").filter(Boolean);
    const lauf = feld => D.forEach(h => {
      const l = h.artikel.filter(a => { const k = klassen(a); return (!S.kl || k && S.kl >= k[0] && S.kl <= k[1]) && w.every(x => feld(a, h).includes(x)); });
      if (l.length) treffer.set(h, new Set(l));
    });
    lauf((a, h) => a._s ??= glatt([a.titel, a.ut, h.titel, ...(a.themen || []).map(themaName)].join(" ")));
    if (!treffer.size && w.length) lauf(a => a._t ??= glatt([a.titel, a.ut, a.text, a.material, a.autor].join(" ")));   // sonst auch in den Kurztexten
  }
  const basis = () => D.filter(h => !S.reihe || h.reihe === S.reihe);
  const passend = () => basis().filter(h => !gefiltert() || treffer.has(h));
  const anzahl = h => treffer.get(h)?.size || 0;

  /* ---------- Bausteine ---------- */
  const folge = h => /^\d+\//.test(h.heftnr || "") ? parseInt(h.heftnr, 10) : 0;   // Nummer im Jahr aus „2/26“; „Ref“ o. Ä. hat keine
  const platz = h => folge(h) || (h.reihe === "gsz" && +h.nr > 300 ? (+h.nr - 1) % 6 + 1 : 0);   // Grundschulzeitschrift zählt durch: 331 = Februar
  const nummer = h => folge(h) ? `${folge(h)}/${h.jahr}` : `${h.heftnr || h.nr} · ${h.jahr}`;
  const farbe = h => { const c = COVER[h.id] || { h: "#5a6b7d", d: "#3a4654" }; return `--fh:${c.h};--fd:${c.d}`; };
  const hell = h => COVER[h.id]?.s ? "hell" : "";
  const ersatz = h => `<span class="zc-e"><small>${esc(h.reihenname)}</small><em>${esc(h.heftnr || h.nr)}</em><b lang="de">${esc(h.titel)}</b></span>`;
  const bild = (h, gross) => gross ? PFAD + h.id + ".webp" : window.kleinBild(PFAD + h.id + ".webp");
  const cover = (h, { gross = false, spaeter = false } = {}) => `<span class="zc" style="--zs:var(--zs-${h.reihe})">${ersatz(h)}${COVER[h.id]?.b ? `<img ${spaeter ? "data-src" : "src"}="${bild(h, gross)}" alt="" draggable="false" decoding="async" ${gross || spaeter ? "" : 'loading="lazy"'} onerror="this.remove()">` : ""}</span>`;
  const verzeichnis = h => `<div class="zi-kopf"><div><h2>${esc(h.titel)}</h2><p>${esc(h.reihenname)} ${esc(nummer(h))}</p></div>
      <div class="zi-knoepfe"><a class="zi-knopf leise" href="#/zeitschriften/${h.id}">Details</a>${h.nur ? "" : `<button class="zi-knopf" data-zsheft="${h.id}|1">Heft öffnen</button>`}</div></div>
    <div class="zi-liste ${gefiltert() ? "sucht" : ""}">${ARTEN.map(([art, name]) => [name || art, h.artikel.filter(a => a.art === art)]).filter(g => g[1].length).map(([name, l]) => `<h3>${esc(name)}</h3>${l.map(a => `<button class="zi-a ${treffer.get(h)?.has(a) ? "tr" : ""}" data-zs="${h.id}|${a.seite}"><span lang="de">${esc(a.titel)}</span>${a.klassen ? `<small>Kl. ${esc(a.klassen.replace(/\s*[–-]\s*/, "–"))}</small>` : ""}${a.os ? "" : `<small>S. ${a.seite}</small>`}</button>`).join("")}`).join("")}</div>`;
  /* Kennung überall gleich: Heftnummer, dann Jahr */
  const nr = h => folge(h) || (/^\d+$/.test(h.nr) ? h.nr : "");
  const lfd = h => +h.jahr * 1000 + (folge(h) || +String(h.nr).split("-").pop() || 0);
  const neueste = (a, b) => lfd(b) - lfd(a);
  const LADEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/></svg>';
  const kachel = (h, akt) => `<a class="zh ${akt === h ? "akt" : ""}" href="#/zeitschriften/${h.id}" ${akt === h ? 'aria-current="page"' : ""}>${cover(h)}<small>${nr(h) ? `<i>${nr(h)}</i>` : ""}${esc(h.jahr)}${h.nur ? `<em role="img" aria-label="Nur Material" data-tip="Nur Material">${LADEN}</em>` : ""}</small><b lang="de">${esc(h.titel).replace(/ –/g, "\u00a0–")}</b></a>`;
  const jahre = l => { const j = l.map(h => +h.jahr), a = Math.min(...j), b = Math.max(...j); return a === b ? a : `${a}–${b}`; };
  const kopf = l => `<header class="zr-kopf"><h2><a href="#/zeitschriften/${l[0].reihe}">${esc(l[0].reihenname)}</a></h2><span>${l.length} ${l.length === 1 ? "Heft" : "Hefte"}, ${jahre(l)}</span></header>`;
  /* wie viele Kacheln nebeneinander passen; die Breite kommt aus --kachel (css/zeitschriften.css) */
  function spalten(el, art = "") {
    const m = document.createElement("i"); m.className = "zr-mass " + art; el.append(m); const s = getComputedStyle(m), k = m.offsetWidth, g = parseFloat(s.marginRight); m.remove();
    return Math.max(2, Math.floor((el.clientWidth + g) / (k + g)));
  }
  /* eine Zeile einer Zeitschrift; mit Heft in der Mitte (Heftseite) statt ab dem neuesten */
  function reihe(l, n, mitte) {
    const i = mitte ? Math.max(0, Math.min(l.length - n, l.indexOf(mitte) - Math.floor(n / 2))) : 0, b = Math.min(n, Math.max(2, l.length));
    return `<section class="zr" style="--b:${b}">${kopf(l)}${l.length > n ? `<a class="zr-alle" href="#/zeitschriften/${l[0].reihe}" aria-label="Alle Hefte: ${esc(l[0].reihenname)}">Alle ansehen</a>` : ""}<div class="zr-h">${l.slice(i, i + n).map(h => kachel(h, mitte)).join("")}</div></section>`;
  }
  /* ein Beitrag: links Seite und Klasse, dann Titel, rechts das Material */
  const seiten = a => a.os ? "" : `S. ${a.seite}${a.bis > a.seite ? "–" + a.bis : ""}`;
  const beitrag = (h, a, mehr = "") => `<div class="zs-zeile" data-zs="${h.id}|${a.seite}"><span class="zb-o">${seiten(a)}${a.klassen ? `<small>Kl. ${esc(a.klassen.replace(/\s*[–-]\s*/, "–"))}</small>` : ""}</span><div><a href="#" data-zs="${h.id}|${a.seite}" lang="de">${esc(a.titel)}</a>${mehr}</div>${h.mat?.[a.seite] ? HeftMaterial.knopfHtml(h.id, a.seite, h.mat[a.seite]) : ""}</div>`;
  const leer = () => `<p class="zp-leer">Nichts gefunden</p>`;

  const werkzeug = () => `<div class="zp-werk"><label class="zp-such">${LUPE}<input type="text" enterkeyhint="search" autocomplete="off" spellcheck="false" aria-label="Thema oder Beitrag" value="${esc(S.q)}"><button class="zp-weg" aria-label="Suche leeren" ${S.q ? "" : "hidden"}>${KREUZ}</button></label>
    <div class="zp-kl" role="group" aria-label="Klasse"><span>Kl.</span>${[1, 2, 3, 4].map(k => `<button data-zkl="${k}" class="${S.kl === k ? "an" : ""}" aria-pressed="${S.kl === k}" aria-label="Klasse ${k}">${k}</button>`).join("")}</div><span class="zp-n" aria-live="polite"></span></div>`;
  function zaehlen() {
    const n = $(".zp-n", wurzel), l = passend(); if (!n) return;
    const b = l.reduce((s, h) => s + anzahl(h), 0), hefte = l.length === 1 ? "1 Heft" : l.length + " Hefte";
    n.textContent = !gefiltert() ? hefte : b ? `${b} ${b === 1 ? "Beitrag" : "Beiträge"} in ${l.length === 1 ? "1 Heft" : l.length + " Heften"}` : "Nichts gefunden";
  }
  function werkzeugBinden() {
    const i = $(".zp-such input", wurzel), weg = $(".zp-weg", wurzel);
    const neu = () => { weg.hidden = !i.value; S.offen = null; suchen(); zaehlen(); ansicht.neu(); };
    let t = 0; i.oninput = () => { S.q = i.value; clearTimeout(t); t = setTimeout(neu, 90); };
    i.onkeydown = e => { if (e.key === "Enter") i.blur(); };
    weg.onclick = e => { e.preventDefault(); i.value = S.q = ""; neu(); };
    $$("[data-zkl]", wurzel).forEach(b => b.onclick = () => { S.kl = S.kl === +b.dataset.zkl ? 0 : +b.dataset.zkl; $$("[data-zkl]", wurzel).forEach(x => { const an = +x.dataset.zkl === S.kl; x.classList.toggle("an", an); x.setAttribute("aria-pressed", an); }); neu(); });
  }

  /* ---------- Regal ---------- */
  function regal() {
    const feld = $(".zp-feld", wurzel);
    function alle() {
      const n = spalten(feld), gruppen = Object.keys(KURZ).map(r => D.filter(h => h.reihe === r).sort(neueste)).filter(l => l.length);
      /* volle Reihen zuerst, kleine Zeitschriften teilen sich danach eine Zeile */
      const voll = gruppen.filter(l => l.length >= n), rest = gruppen.filter(l => l.length < n).sort((a, b) => b.length - a.length);
      return `<div class="zr-alles" style="--n:${n}">${[...voll, ...rest].map(l => reihe(l, n)).join("")}</div>`;
    }
    const eine = () => `<div class="zr-wand" style="--n:${spalten(feld, "gross")}">${basis().sort(neueste).map(h => kachel(h)).join("")}</div>`;
    /* Treffer: je Heft das Cover mit den passenden Beiträgen; jedes Heft kommt in die gerade kürzeste Spalte */
    function ergebnisse() {
      const l = passend().sort((a, b) => (S.q.trim() ? anzahl(b) - anzahl(a) : 0) || neueste(a, b)); if (!l.length) return leer();
      const n = Math.max(1, Math.floor((feld.clientWidth + 48) / 508)), sp = Array.from({ length: n }, () => ({ hoch: 0, html: "" }));
      l.forEach(h => {
        const as = h.artikel.filter(a => treffer.get(h).has(a)), z = sp.reduce((m, x) => x.hoch < m.hoch ? x : m);
        z.hoch += Math.max(150, 60 + as.length * 45) + 32;
        z.html += `<article class="ze"><a class="ze-c" href="#/zeitschriften/${h.id}" tabindex="-1" aria-hidden="true">${cover(h)}</a><div><h2><a href="#/zeitschriften/${h.id}">${esc(h.titel)}</a></h2><p>${esc(h.reihenname)}${nr(h) ? " " + nr(h) : ""}, ${esc(h.jahr)}</p>${as.map(a => beitrag(h, a)).join("")}</div></article>`;
      });
      return `<div class="ze-sp">${sp.map(x => `<div>${x.html}</div>`).join("")}</div>`;
    }
    const neu = () => { feld.innerHTML = gefiltert() ? ergebnisse() : S.reihe ? eine() : alle(); };
    neu();
    return { neu, zu: null, breite: neu, blaettern: () => false };
  }

  /* ---------- Bühne (Handy, Tablet) ----------
     pos = Stelle zwischen den Heften (Kommazahl). Alles Sichtbare – Cover, Farbe, Leiste, Inhaltsverzeichnis – hängt nur an pos
     und wird höchstens einmal je Bild gezeichnet; so gehen Finger und Ausrollen ohne Bruch ineinander über. */
  function buehneBauen() {
    const feld = $(".zp-feld", wurzel), ordnung = Object.keys(COVER), reihen = Object.keys(KURZ);
    const rang = new Map(); D.forEach(h => { if (platz(h)) return; const g = D.filter(x => x.reihe === h.reihe && x.jahr === h.jahr).sort((a, b) => +a.nr - +b.nr), spaet = +h.jahr === Math.min(...D.filter(x => x.reihe === h.reihe).map(x => +x.jahr)) ? Math.max(0, 4 - g.length) : 0; rang.set(h, (g.indexOf(h) + spaet + .5) / Math.max(4, g.length)); });
    const wann = h => +h.jahr + (platz(h) ? (platz(h) - .5) / (HEFTE_IM_JAHR[h.reihe] || 4) : rang.get(h));
    feld.innerHTML = `<div class="zb-b"><div class="zb-w" tabindex="0" role="group" aria-label="Hefte"></div></div><div class="zb-s"></div><div class="zb-i"></div>`;
    const b = $(".zb-b", feld), w = $(".zb-w", feld), str = $(".zb-s", feld), inf = $(".zb-i", feld), rahmen = $(".zp", wurzel);
    rahmen.insertAdjacentHTML("afterbegin", `<i class="zb-f"></i><i class="zb-f"></i>`);
    const [farbeA, farbeB] = $$(".zb-f", rahmen);
    let liste = [], karten = [], knoepfe = [], pos = 0, ziel = 0, akt = -1, H = 0, eng = true, bild = 0, fahrt = null, grundA = -1, grundB = -1;
    const DICHT = 27;                       // Abstand der kleinen Cover in der Handy-Leiste
    const klemme = (x, a, z) => Math.max(a, Math.min(z, x));
    /* ab 9 Heften läuft die Bühne im Kreis: nach dem neuesten Heft kommt wieder das älteste */
    const ring = () => liste.length > 8, mod = i => ((i % liste.length) + liste.length) % liste.length;
    const abstand = d => ring() ? mod(d + liste.length / 2) - liste.length / 2 : d;
    const stelle = i => ring() ? mod(i) : klemme(i, 0, liste.length - 1);
    const schritt = () => H * .708 * (eng ? .85 : .95);   // so weit wandert der Finger für ein Heft

    function legen() {
      const cw = H * .708, [aussen, innen] = eng ? [.3, .32] : [.47, .39];
      karten.forEach((k, i) => {
        const d = abstand(i - pos), a = Math.abs(d);
        if (a < 9 && k.im) { k.im.src = k.im.dataset.src; k.im = null; }
        if (a > 5.5) { if (k.da) { k.da = false; k.el.style.visibility = "hidden"; } return; }
        if (!k.da) { k.da = true; k.el.style.visibility = ""; }
        /* in der Mitte ziehen die Cover schnell auseinander, damit sie sich beim Wechsel nicht durchdringen */
        const s = Math.sign(d), u = 1 - Math.min(a, 1), weich = 1 - u * u;
        k.el.style.transform = `translate3d(${(s * cw * (aussen * a + innen * (1 - u * u * u))).toFixed(2)}px,0,${(-170 * weich).toFixed(1)}px) rotateY(${(-s * 48 * weich).toFixed(2)}deg)`;
        const z = 100 - Math.round(a * 10); if (z !== k.z) k.el.style.zIndex = k.z = z;
        const o = Math.round(weich * 20) / 100; if (o !== k.o) k.nacht.style.opacity = k.o = o;
      });
      /* Farbe: von einem Heft zum nächsten überblenden */
      const unten = Math.floor(pos), rest = pos - unten, f0 = stelle(unten), f1 = stelle(unten + 1);
      if (f0 !== grundA) { grundA = f0; farbeA.style.cssText = farbe(liste[f0]); }
      if (f1 !== grundB) { grundB = f1; farbeB.style.cssText = farbe(liste[f1]); }
      farbeB.style.opacity = rest.toFixed(3);
      /* Inhaltsverzeichnis: blendet beim Verlassen aus und beim Ankommen ein, getauscht wird unsichtbar */
      const nah = Math.round(pos), n = stelle(nah);
      if (n !== akt && (!fahrt || Math.abs(ziel - pos) < .5)) inhalt(n);
      inf.style.opacity = n === akt ? klemme(1.15 - Math.abs(pos - nah) * 2.6, 0, 1).toFixed(3) : 0;
      if (eng) knoepfe.forEach((x, i) => {
        const d = abstand(i - pos), a = Math.abs(d), da = a < 9; if (!da && !x._da) return; x._da = da; x.style.visibility = da ? "" : "hidden"; if (!da) return;
        const u = 1 - Math.min(a, 1); x.style.transform = `translate3d(${(d * DICHT + Math.sign(d) * (1 - u * u) * 7).toFixed(2)}px,0,0) scale(${(.72 + .28 * u).toFixed(3)})`; x.style.zIndex = 20 - Math.round(a);
      });
    }
    function inhalt(n) {
      akt = n; const h = liste[n]; S.offen = h.id;
      rahmen.classList.toggle("hell", !!hell(h)); inf.innerHTML = verzeichnis(h);
      knoepfe.forEach((x, i) => x.classList.toggle("an", i === n));
    }
    const zeichnen = () => { bild ||= requestAnimationFrame(takt); };
    /* Ausrollen: gedämpfte Feder, die mit dem Tempo des Fingers startet und nie über das Ziel hinausschießt; unabhängig von der Bildrate */
    function takt(jetzt) {
      bild = 0;
      if (fahrt) {
        fahrt.t0 ??= jetzt - 8; const t = (jetzt - fahrt.t0) / 1000, r = (fahrt.a + fahrt.b * t) * Math.exp(-fahrt.w * t);
        pos = ziel + r; if (Math.abs(r) < .0015 && t > .05 || ruhig.matches) { fahrt = null; ziel = pos = ring() ? mod(ziel) : ziel; }
      }
      legen(); if (fahrt) zeichnen();
    }
    function zu(n, tempo = 0) {
      ziel = ring() ? n : klemme(n, 0, liste.length - 1);
      if (Math.abs(ziel - pos) > 6) pos = ziel - Math.sign(ziel - pos) * 3;   // weite Sprünge: nur die letzten Hefte durchlaufen
      const a = pos - ziel, w = 13, grenze = w * Math.abs(a);
      fahrt = { a, b: (a * tempo < 0 ? klemme(tempo, -grenze, grenze) : klemme(tempo, -3, 3)) + w * a, w, t0: null }; zeichnen();
    }
    const zuHeft = i => { const r = Math.round(pos); zu(r + Math.round(abstand(i - r))); };
    function messen() { H = w.clientHeight; eng = innerWidth <= 700; const cw = H * .708; karten.forEach(k => { k.el.style.width = cw + "px"; k.el.style.marginLeft = -cw / 2 + "px"; }); knoepfe.forEach(x => { x.style.cssText = ""; x._da = true; }); }
    function neu() {
      cancelAnimationFrame(bild); bild = 0; fahrt = null;
      liste = passend().sort((x, y) => wann(x) - wann(y) || reihen.indexOf(x.reihe) - reihen.indexOf(y.reihe));
      feld.classList.toggle("leer", !liste.length); rahmen.classList.toggle("ohne", !liste.length); akt = grundA = grundB = -1; inf.style.opacity = "";
      if (!liste.length) { w.innerHTML = str.innerHTML = ""; inf.innerHTML = leer(); karten = knoepfe = []; return; }
      w.innerHTML = liste.map(h => cover(h, { gross: true, spaeter: true })).join("");
      karten = [...w.children].map(el => { el.insertAdjacentHTML("beforeend", `<i class="zc-nacht"></i>`); return { el, im: el.querySelector("img[data-src]"), nacht: el.lastElementChild, da: true }; });
      let j = ""; str.innerHTML = liste.map(h => (h.jahr !== j ? `<span>${j = h.jahr}</span>` : "") + `<button tabindex="-1" aria-label="${esc(h.titel)}"><i style="--n:${ordnung.indexOf(h.id)}"></i></button>`).join(""); knoepfe = $$("button", str);
      str.hidden = liste.length < 2; str.style.setProperty("--anzahl", ordnung.length);
      const i = liste.findIndex(h => h.id === S.offen); pos = ziel = i >= 0 ? i : gefiltert() ? liste.reduce((m, h, k) => anzahl(h) >= anzahl(liste[m]) ? k : m, 0) : liste.length - 1; messen(); legen();
    }

    /* Wischen auf der Bühne: einmal wischen = ein Heft. Nur wer weiter zieht als anderthalb Hefte, landet beim nächstgelegenen. */
    let zug = null;
    const tempo = z => { const l = z.spur, e = l[l.length - 1], a = l.find(p => e.t - p.t < 90) || e; return e.t > a.t && z.zuletzt - e.t < 60 ? (e.x - a.x) / (e.t - a.t) : 0; };
    b.onpointerdown = e => { if (e.button || zug || !liste.length) return; zug = { id: e.pointerId, x0: e.clientX, start: Math.round(fahrt ? ziel : pos), p0: pos, faehrt: false, spur: [{ x: e.clientX, t: e.timeStamp }] }; if (fahrt) { zug.lief = true; fahrt = null; } };
    b.onpointermove = e => {
      if (!zug || e.pointerId !== zug.id) return;
      if (!zug.faehrt) { if (Math.abs(e.clientX - zug.x0) < 5) return; zug.faehrt = true; zug.rest = (zug.x0 - e.clientX) / schritt(); zug.x0 = e.clientX; try { b.setPointerCapture(e.pointerId); } catch { } }   // ohne Ruck losfahren
      zug.spur.push({ x: e.clientX, t: e.timeStamp }); if (zug.spur.length > 12) zug.spur.shift();
      let p = zug.p0 - (e.clientX - zug.x0) / schritt();
      if (!ring()) { const m = liste.length - 1; p = p < 0 ? p * .35 : p > m ? m + (p - m) * .35 : p; }
      pos = p; zeichnen();
    };
    b.onpointerup = b.onpointercancel = e => {
      if (!zug || e.pointerId !== zug.id) return; const z = zug; zug = null; z.zuletzt = e.timeStamp;
      if (!z.faehrt) {
        const k = e.type === "pointerup" && !z.lief ? karten.findIndex(k => k.el === document.elementFromPoint(e.clientX, e.clientY)?.closest(".zc")) : -1;
        if (k >= 0 && k !== akt) zuHeft(k); else if (k >= 0) $("[data-zsheft]", inf)?.click(); else zu(z.start);
        return;
      }
      const v = -tempo(z) / schritt() * 1000, weg = pos - z.p0 + z.rest;   // Hefte je Sekunde, gezogene Hefte (auch wenn noch ein Ausrollen lief)
      const n = Math.abs(weg) > 1.5 ? Math.round(pos) : Math.abs(v) > .9 ? (v * weg < 0 ? z.start : z.start + Math.sign(v)) : z.start + (Math.abs(weg) > .28 ? Math.sign(weg) : 0);
      zu(n, v);
    };
    /* Leiste: am Handy mitziehen (schnelles Blättern), sonst mit dem Finger über alle Hefte fahren */
    let leiste = null;
    const daneben = e => { let m = 1e9, n = -1; knoepfe.forEach((k, i) => { const r = k.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - e.clientX); if (d < m) { m = d; n = i; } }); if (n >= 0 && n !== stelle(Math.round(ziel))) zuHeft(n); };
    str.onpointerdown = e => { if (e.button || leiste || !liste.length) return; leiste = { id: e.pointerId, x0: e.clientX, p0: pos, zieht: false }; if (eng) fahrt = null; else { str.setPointerCapture(e.pointerId); daneben(e); } };
    str.onpointermove = e => {
      if (!leiste || e.pointerId !== leiste.id) return; if (!eng) { daneben(e); return; }
      if (!leiste.zieht) { if (Math.abs(e.clientX - leiste.x0) < 5) return; leiste.zieht = true; leiste.x0 = e.clientX; str.setPointerCapture(e.pointerId); }
      const p = leiste.p0 - (e.clientX - leiste.x0) / DICHT; pos = ring() ? p : klemme(p, 0, liste.length - 1); zeichnen();
    };
    str.onpointerup = str.onpointercancel = e => {
      if (!leiste || e.pointerId !== leiste.id) return; const l = leiste; leiste = null; if (!eng) return;
      if (l.zieht || e.type !== "pointerup") zu(Math.round(pos)); else { const r = str.getBoundingClientRect(); zu(Math.round(pos + (e.clientX - r.left - r.width / 2) / DICHT)); }
    };
    let rad = 0, radT = 0, sperre = 0;
    b.onwheel = e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (e.timeStamp - radT > 160) rad = 0; radT = e.timeStamp; if (e.timeStamp < sperre) return; rad += e.deltaX; if (Math.abs(rad) > 40) { zu(Math.round(ziel) + Math.sign(rad)); rad = 0; sperre = e.timeStamp + 260; } };
    neu();
    return { neu, zu: null, breite: () => { messen(); legen(); }, blaettern: r => { if (!liste.length) return false; zu(Math.round(ziel) + r); return true; } };
  }

  /* ---------- Seite ---------- */
  let modus = "";
  const welcher = () => buehne() ? "buehne" : "regal";
  function bauen() {
    modus = welcher();
    wurzel.innerHTML = `<div class="zp zp-${modus}">${werkzeug()}<div class="zp-feld"></div></div>`;
    suchen(); ansicht = { buehne: buehneBauen, regal }[modus](); werkzeugBinden(); zaehlen();
  }
  const da = () => wurzel && $(".zp", wurzel)?.isConnected;
  let bt = 0, letzteBreite = 0, letzteHoehe = 0;
  addEventListener("resize", () => { clearTimeout(bt); bt = setTimeout(() => {
    if (!da() || innerWidth === letzteBreite && (modus === "buehne" || Math.abs(innerHeight - letzteHoehe) < 60)) return;   // Bildschirmtastatur ändert nur die Höhe
    letzteBreite = innerWidth; letzteHoehe = innerHeight; welcher() === modus ? ansicht.breite() : bauen();
  }, 120); });
  addEventListener("hashchange", () => { if (!/^#\/zeitschriften/.test(location.hash)) { S = null; wurzel = null; } else if (S && D.some(h => location.hash === "#/zeitschriften/" + h.id)) S.vonDetails = true; });
  document.addEventListener("keydown", e => {
    if (!da() || e.altKey || e.ctrlKey || e.metaKey || document.querySelector(".overlay:not([hidden])")) return;
    const halt = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (e.key === "Escape") {
      if (e.target.matches?.(".zp-such input") && !window.GSP_ZURUECK?.aktiv) { halt(); e.target.blur(); return; }
      if (S.q) { halt(); $(".zp-weg", wurzel).click(); return; }
    }
    if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !e.target.matches?.("input, textarea") && ansicht.blaettern(e.key === "ArrowRight" ? 1 : -1)) halt();
  }, true);

  /* vor dem Öffnen eines Hefts die Stelle merken: Zurück landet genau dort */
  document.addEventListener("click", e => { if (da() && e.target.closest?.('a[href^="#/zeitschriften/"]')) S.y = scrollY; }, true);

  const ladeCover = async () => { COVER ||= await fetch("daten/cover.json").then(r => r.json()).catch(() => ({})); };
  window.ZSStart = {
    buehne, ladeCover, cover, farbe, hell, nr, neueste, spalten, reihe, beitrag, ARTEN,
    /* Seite, von der aus „Details“ geöffnet wurde (für Zurück) */
    get adresse() { return S ? "#/zeitschriften" + (S.reihe ? "/" + S.reihe : "") : null; },
    async zeige(el, { hefte, reihe, themen }) {
      await ladeCover();
      if (!/^#\/zeitschriften/.test(location.hash)) return;
      D = hefte; themaName = themen; wurzel = el; S ||= neuerStand();
      S.reihe = reihe; letzteBreite = innerWidth; letzteHoehe = innerHeight;
      const y = S.vonDetails ? S.y : 0; S.vonDetails = false; if (!buehne()) S.offen = null;
      if (S.offen && !basis().some(h => h.id === S.offen)) S.offen = null;
      bauen(); if (y && !buehne()) scrollTo(0, y);
    }
  };
})();
