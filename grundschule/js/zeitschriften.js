/* Startseite der Zeitschriften (Plan: plan/ZEITSCHRIFTEN_START_PLAN.md)
   - Handy und Tablet: Bühne – ein Cover groß in der Mitte, durchblättern mit dem Finger oder über die Leiste darunter
   - größere Bildschirme: „Alle“ als Zeitstrahl (eine Zeile je Reihe, Cover fächern unter der Maus auf),
     einzelne Reihen als Cover-Wand; ein Klick klappt das Inhaltsverzeichnis in der Coverfarbe auf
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
  const cover = (h, { gross = false, spaeter = false } = {}) => `<span class="zc" style="--zs:var(--zs-${h.reihe})">${ersatz(h)}${COVER[h.id]?.b ? `<img ${spaeter ? "data-src" : "src"}="${bild(h, gross)}" alt="" draggable="false" decoding="async" onerror="this.remove()">` : ""}</span>`;
  const verzeichnis = h => `<div class="zi-kopf"><div><h2>${esc(h.titel)}</h2><p>${esc(h.reihenname)} ${esc(nummer(h))}</p></div>
      <div class="zi-knoepfe"><a class="zi-knopf leise" href="#/zeitschriften/${h.id}">Details</a>${h.nur ? "" : `<button class="zi-knopf" data-zsheft="${h.id}|1">Heft öffnen</button>`}</div></div>
    <div class="zi-liste ${gefiltert() ? "sucht" : ""}">${ARTEN.map(([art, name]) => [name || art, h.artikel.filter(a => a.art === art)]).filter(g => g[1].length).map(([name, l]) => `<h3>${esc(name)}</h3>${l.map(a => `<button class="zi-a ${treffer.get(h)?.has(a) ? "tr" : ""}" data-zs="${h.id}|${a.seite}"><span lang="de">${esc(a.titel)}</span>${a.klassen ? `<small>Kl. ${esc(a.klassen.replace(/\s*[–-]\s*/, "–"))}</small>` : ""}${a.os ? "" : `<small>S. ${a.seite}</small>`}</button>`).join("")}`).join("")}</div>`;
  const klappe = h => `<div class="zk zi ${hell(h)}" data-klappe="${h.id}" style="${farbe(h)}"><div>${verzeichnis(h)}</div>${cover(h, { gross: true })}</div>`;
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
  const aufklappen = el => { if (!ruhig.matches) el.animate([{ clipPath: "inset(-14px 0 100% 0 round 16px)" }, { clipPath: "inset(-14px 0 0 0 round 16px)" }], { duration: 280, easing: "cubic-bezier(.2,.8,.2,1)" }); };
  const pfeil = (el, k) => { const r = k.getBoundingClientRect(), e = el.getBoundingClientRect(); el.style.setProperty("--px", Math.max(24, Math.min(e.width - 24, r.left + r.width / 2 - e.left)) + "px"); };
  /* Klappe samt Cover darüber ins Bild holen, ohne unnötig zu springen */
  function insBild(oben, unten) {
    const kopf = ($("#kopf", document)?.getBoundingClientRect().bottom || 0) + 14, o = oben.getBoundingClientRect().top, u = unten.getBoundingClientRect().bottom;
    if (u > innerHeight - 16 || o < kopf) scrollBy({ top: Math.min(u - innerHeight + 24, o - kopf) || 0, behavior: ruhig.matches ? "auto" : "smooth" });
  }

  /* ---------- Cover-Wand (eine Reihe) ---------- */
  function wand() {
    const feld = $(".zp-feld", wurzel); let liste = [];
    const zuletzt = h => +h.jahr * 1000 + (folge(h) || +h.nr || 0);
    function neu(animiert) {
      liste = passend().sort((a, b) => anzahl(b) - anzahl(a) || zuletzt(b) - zuletzt(a));
      if (liste.length === 1 && !S.offen) S.offen = liste[0].id;
      feld.innerHTML = liste.length ? `<div class="zw">${liste.map(h => `<button class="zw-h ${S.offen === h.id ? "offen" : ""}" data-h="${h.id}" aria-expanded="${S.offen === h.id}" style="${farbe(h)}">${cover(h)}${gefiltert() ? `<i class="zw-n">${anzahl(h)}</i>` : ""}<b>${esc(h.titel)}</b><small>${esc(nummer(h))}</small></button>`).join("")}</div>` : leer();
      klappen(animiert);
    }
    function klappen(animiert) {
      const alt = $(".zk", feld), k = S.offen && $(`[data-h="${S.offen}"]`, feld); alt?.remove();
      $$(".zw-h", feld).forEach(x => { x.classList.toggle("offen", x === k); x.setAttribute("aria-expanded", x === k); });
      if (!k) return;
      let z = k; while (z.nextElementSibling && z.nextElementSibling.offsetTop === k.offsetTop) z = z.nextElementSibling;
      z.insertAdjacentHTML("afterend", klappe(D.find(h => h.id === S.offen)));
      const el = $(".zk", feld); pfeil(el, k);
      if (animiert) { aufklappen(el); insBild(k, el); }
    }
    feld.onclick = e => { const k = e.target.closest("[data-h]"); if (!k) return; S.offen = S.offen === k.dataset.h ? null : k.dataset.h; klappen(true); };
    neu();
    return { neu, zu: () => { const id = S.offen; S.offen = null; klappen(); $(`[data-h="${id}"]`, feld)?.focus({ preventScroll: true }); }, breite: () => klappen(),
      blaettern: r => { const i = liste.findIndex(h => h.id === S.offen), n = liste[i + r]; if (i >= 0 && n) { S.offen = n.id; klappen(); const k = $(`[data-h="${n.id}"]`, feld); insBild(k, $(".zk", feld)); } return i >= 0; } };
  }

  /* ---------- Zeitstrahl (alle Reihen) ---------- */
  function zeitstrahl() {
    const feld = $(".zp-feld", wurzel), reihen = Object.keys(KURZ).filter(r => D.some(h => h.reihe === r));
    /* Erscheinungszeit: Heftnummer im Jahr; bei fortlaufend nummerierten Heften nach der Reihenfolge (erstes Jahr endet mit dem letzten Heft) */
    const zeit = new Map();
    reihen.forEach(r => {
      const voll = HEFTE_IM_JAHR[r] || 4, hs = D.filter(h => h.reihe === r), erstes = Math.min(...hs.map(h => +h.jahr));
      hs.forEach(h => {
        const g = hs.filter(x => x.jahr === h.jahr).sort((a, b) => +a.nr - +b.nr);
        const n = platz(h) || g.indexOf(h) + 1 + (+h.jahr === erstes ? Math.max(0, voll - g.length) : 0);
        zeit.set(h, +h.jahr + (n - .5) / Math.max(voll, g.length));
      });
    });
    const ganze = D.filter(h => !h.nur).map(h => zeit.get(h)), T0 = Math.min(...ganze), T1 = Math.max(...ganze);
    /* Hefte, von denen nur das Material da ist (älter als die Zeitachse): eigene Zeile unter ihrer Reihe, von links gleichmäßig */
    const zeilenVon = reihen.flatMap(r => {
      const nach = l => l.sort((a, b) => zeit.get(a) - zeit.get(b)), voll = nach(D.filter(h => h.reihe === r && !h.nur)), nur = nach(D.filter(h => h.reihe === r && h.nur));
      nur.forEach((h, i) => zeit.set(h, T0 + i / Math.max(nur.length - 1, 11) * (T1 - T0)));   // wenige Hefte links zusammen statt weit auseinander
      return [[r, voll, voll.length], [r, nur, `Material ${[...new Set([nur[0]?.jahr, nur.at(-1)?.jahr])].join("–")}`]].filter(z => z[1].length);
    });
    let zeilen = [], tip, strahl, cw = 0, hoch = 0, lauf = 0;
    const GROSS = 2.15;
    const breite = () => zeilen[0].el.clientWidth, bx = t => cw / 2 + (t - T0) / (T1 - T0) * (breite() - cw);

    function bauen() {
      hoch = Math.round(Math.max(98, Math.min(176, (innerHeight - 262) / zeilenVon.length))); cw = (hoch - 20) * .708;
      feld.innerHTML = `<div class="zz" style="--zh:${hoch}px;--cw:${cw}px"><div class="zz-j"></div>${zeilenVon.map(([r, hs, klein]) => { return `<div class="zz-r" data-r="${r}" style="--zs:var(--zs-${r})"><a class="zz-name" href="#/zeitschriften/${r}">${esc(hs[0].reihenname)}<small>${klein}</small></a><div class="zz-z">${hs.map(h => `<button class="zz-h" data-h="${h.id}" aria-label="${esc(h.titel)}, ${esc(KURZ[r])} ${esc(nummer(h))}">${cover(h)}</button>`).join("")}</div></div>`; }).join("")}<div class="zz-t" hidden></div></div>`;
      strahl = $(".zz", feld); tip = $(".zz-t", feld);
      zeilen = $$(".zz-r", feld).map(r => { const el = $(".zz-z", r); return { r, el, k: $$(".zz-h", el).map(b => ({ b, h: D.find(h => h.id === b.dataset.h) })), kraft: 0, ziel: 0, f: 0, n: null }; });
      const jahre = []; for (let j = Math.ceil(T0); j <= T1; j++) jahre.push(j);
      $(".zz-j", feld).innerHTML = (bx(jahre[0]) > 60 ? `<span style="left:0">${jahre[0] - 1}</span>` : "") + jahre.map(j => `<span class="l" style="left:${bx(j)}px">${j}</span>`).join("");
      zeilen.forEach(z => {
        z.el.onpointermove = z.el.onpointerdown = e => fokus(z, e.clientX - z.el.getBoundingClientRect().left);
        z.k.forEach(o => { o.b.onfocus = () => { if (o.b.matches(":focus-visible")) fokus(z, bx(zeit.get(o.h))); }; });
        z.el.onclick = e => { const o = e.detail === 0 ? z.k.find(o => o.b === e.target.closest(".zz-h")) : z.n; if (!o) return; S.offen = S.offen === o.h.id ? null : o.h.id; klappen(true); };
      });
      strahl.onpointerleave = () => fokus(null);
      neu(); klappen();
    }
    /* Fischauge: um den Mauszeiger rücken die Cover auseinander und werden größer, die Enden der Zeile bleiben stehen */
    function legen(z) {
      const w = breite();
      z.k.forEach(o => {
        const x = bx(zeit.get(o.h)); let nx = x, g = 1;
        if (z.kraft > .001) {
          const d = x - z.f, m = d < 0 ? z.f : w - z.f, t = Math.min(1, Math.abs(d) / Math.max(m, 1)), v = 1.9 * z.kraft * Math.min(1, m / (cw * 2.5));
          nx = z.f + Math.sign(d) * m * ((v + 1) * t / (v * t + 1)); g = 1 + (GROSS - 1) * z.kraft * Math.exp(-((d / (cw * .8)) ** 2));
        }
        const halb = cw * g / 2; o.x = Math.max(halb, Math.min(w - halb, nx));
        o.b.style.transform = `translateX(${(o.x - cw / 2).toFixed(1)}px) scale(${g.toFixed(3)})`;
        o.b.style.zIndex = 10 + Math.round((g - 1) * 200) + (anzahl(o.h) ? 5 : 0) + (S.offen === o.h.id ? 3 : 0);
      });
      z.r.style.zIndex = z.kraft > .05 ? 50 : "";
    }
    function gang() {
      let weiter = false;
      zeilen.forEach(z => { if (z.kraft === z.ziel) return; z.kraft = Math.abs(z.ziel - z.kraft) < .004 || ruhig.matches ? z.ziel : z.kraft + (z.ziel - z.kraft) * .24; if (z.kraft !== z.ziel) weiter = true; legen(z); if (z.ziel) schild(z); });
      lauf = weiter ? requestAnimationFrame(gang) : 0;
    }
    function schild(z) {
      const h = z.n.h, n = anzahl(h);
      tip.hidden = false; tip.innerHTML = `${esc(h.titel)}<small>${esc(KURZ[h.reihe])} ${esc(nummer(h))}${n ? ` · ${n} ${n === 1 ? "Beitrag" : "Beiträge"}` : ""}</small>`;
      const tw = tip.offsetWidth / 2; tip.style.left = Math.max(tw, Math.min(strahl.clientWidth - tw, z.el.offsetLeft + z.n.x)) + "px"; tip.style.top = z.r.offsetTop + hoch - 5 + "px";
    }
    function fokus(z, x) {
      zeilen.forEach(o => { o.ziel = o === z ? 1 : 0; });
      if (z) {
        z.f = Math.max(0, Math.min(breite(), x));
        const nah = l => l.reduce((a, b) => !a || Math.abs(bx(zeit.get(b.h)) - z.f) < Math.abs(bx(zeit.get(a.h)) - z.f) ? b : a, null);
        const tr = gefiltert() ? nah(z.k.filter(o => anzahl(o.h))) : null;   // beim Suchen rasten Treffer in der Nähe ein
        z.n = tr && Math.abs(bx(zeit.get(tr.h)) - z.f) < cw * .8 ? tr : nah(z.k); if (z.n === tr && tr) z.f = bx(zeit.get(tr.h));
        legen(z); schild(z);
      } else tip.hidden = true;
      if (!lauf) lauf = requestAnimationFrame(gang);
    }
    function klappen(animiert) {
      $(".zk", feld)?.remove(); zeilen.forEach(z => z.k.forEach(o => { o.b.classList.toggle("offen", S.offen === o.h.id); o.b.setAttribute("aria-expanded", S.offen === o.h.id); }));
      const z = S.offen && zeilen.find(z => z.k.some(o => o.h.id === S.offen)); if (!z) return;
      z.r.insertAdjacentHTML("afterend", klappe(D.find(h => h.id === S.offen))); fokus(null);
      const el = $(".zk", feld), x = bx(zeit.get(D.find(h => h.id === S.offen))) + z.el.offsetLeft; el.style.setProperty("--px", x + "px");
      if (animiert) { aufklappen(el); insBild(z.r, el); }
    }
    function neu() { if (!S.offen) klappen(); zeilen.forEach(z => { z.r.classList.toggle("ohne", gefiltert() && !z.k.some(o => anzahl(o.h))); z.k.forEach(o => o.b.classList.toggle("weg", gefiltert() && !anzahl(o.h))); legen(z); }); }
    bauen();
    return { neu, zu: () => { S.offen = null; klappen(); }, breite: bauen,
      blaettern: r => { const z = S.offen && zeilen.find(z => z.k.some(o => o.h.id === S.offen)); if (!z) return false; const l = z.k.filter(o => !gefiltert() || anzahl(o.h) || o.h.id === S.offen), n = l[l.findIndex(o => o.h.id === S.offen) + r]; if (n) { S.offen = n.h.id; klappen(); insBild(z.r, $(".zk", feld)); } return true; } };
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
  const welcher = () => buehne() ? "buehne" : S.reihe ? "wand" : "strahl";
  function bauen() {
    modus = welcher();
    wurzel.innerHTML = `<div class="zp zp-${modus}">${werkzeug()}<div class="zp-feld"></div></div>`;
    suchen(); ansicht = { buehne: buehneBauen, wand, strahl: zeitstrahl }[modus](); werkzeugBinden(); zaehlen();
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
      if (ansicht.zu && S.offen && $(".zk", wurzel)) { halt(); ansicht.zu(); return; }
      if (S.q) { halt(); $(".zp-weg", wurzel).click(); return; }
    }
    if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !e.target.matches?.("input, textarea") && ansicht.blaettern(e.key === "ArrowRight" ? 1 : -1)) halt();
  }, true);

  window.ZSStart = {
    /* Seite, von der aus „Details“ geöffnet wurde (für Zurück) */
    get adresse() { return S ? "#/zeitschriften" + (S.reihe ? "/" + S.reihe : "") : null; },
    async zeige(el, { hefte, reihe, themen }) {
      COVER ||= await fetch("daten/cover.json").then(r => r.json()).catch(() => ({}));
      if (!/^#\/zeitschriften/.test(location.hash)) return;
      D = hefte; themaName = themen; wurzel = el; S ||= neuerStand();
      S.reihe = reihe; letzteBreite = innerWidth; letzteHoehe = innerHeight;
      if (S.offen && !buehne() && !S.vonDetails) S.offen = null;   // nach „Details“ ist das Heft wieder aufgeklappt
      S.vonDetails = false;
      if (S.offen && !basis().some(h => h.id === S.offen)) S.offen = null;
      bauen();
    }
  };
})();
