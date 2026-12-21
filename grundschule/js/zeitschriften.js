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
  const KURZ = { gm: "Mathematik", gd: "Deutsch", gs: "Sachunterricht", fm: "Fördermagazin", gsm: "Grundschulmagazin", pg: "Praxis Grundschule" };
  const HEFTE_IM_JAHR = { gsm: 6 };   // sonst 4
  const ARTEN = [["Unterrichtsidee", "Unterrichtsideen"], ["Leistung & Beurteilung"], ["Grundlagen", "Zur Sache"], ["Knobelei"], ["Magazin"], ["Eltern"]];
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
  const nummer = h => h.heftnr ? `${h.heftnr.split("/")[0]}/${h.jahr}` : `${h.nr} · ${h.jahr}`;
  const farbe = h => { const c = COVER[h.id] || { h: "#5a6b7d", d: "#3a4654" }; return `--fh:${c.h};--fd:${c.d}`; };
  const hell = h => COVER[h.id]?.s ? "hell" : "";
  const ersatz = h => `<span class="zc-e"><small>${esc(h.reihenname)}</small><em>${esc(h.heftnr || h.nr)}</em><b lang="de">${esc(h.titel)}</b></span>`;
  const bild = (h, gross) => gross ? PFAD + h.id + ".webp" : window.kleinBild(PFAD + h.id + ".webp");
  const cover = (h, { gross = false, spaeter = false } = {}) => `<span class="zc" style="--zs:var(--zs-${h.reihe})">${ersatz(h)}${COVER[h.id]?.b ? `<img ${spaeter ? "data-src" : "src"}="${bild(h, gross)}" alt="" draggable="false" decoding="async" onerror="this.remove()">` : ""}</span>`;
  const verzeichnis = h => `<div class="zi-kopf"><div><h2>${esc(h.titel)}</h2><p>${esc(h.reihenname)} ${esc(nummer(h))}</p></div>
      <div class="zi-knoepfe"><a class="zi-knopf leise" href="#/zeitschriften/${h.id}">Details</a><button class="zi-knopf" data-zsheft="${h.id}|1">Heft öffnen</button></div></div>
    <div class="zi-liste ${gefiltert() ? "sucht" : ""}">${ARTEN.map(([art, name]) => [name || art, h.artikel.filter(a => a.art === art)]).filter(g => g[1].length).map(([name, l]) => `<h3>${esc(name)}</h3>${l.map(a => `<button class="zi-a ${treffer.get(h)?.has(a) ? "tr" : ""}" data-zs="${h.id}|${a.seite}"><span lang="de">${esc(a.titel)}</span>${a.klassen ? `<small>Kl. ${esc(a.klassen.replace(/\s*[–-]\s*/, "–"))}</small>` : ""}<small>S. ${a.seite}</small></button>`).join("")}`).join("")}</div>`;
  const klappe = h => `<div class="zk zi ${hell(h)}" data-klappe="${h.id}" style="${farbe(h)}"><div>${verzeichnis(h)}</div>${cover(h, { gross: true })}</div>`;
  const leer = () => `<p class="zp-leer">Nichts gefunden</p>`;

  const werkzeug = () => `<div class="zp-werk"><label class="zp-such">${LUPE}<input type="text" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="Thema oder Beitrag" aria-label="Thema oder Beitrag" value="${esc(S.q)}"><button class="zp-weg" aria-label="Suche leeren" ${S.q ? "" : "hidden"}>${KREUZ}</button></label>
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
    const zuletzt = h => +h.jahr * 1000 + +(h.heftnr ? h.heftnr.split("/")[0] : h.nr);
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
        const n = h.heftnr ? +h.heftnr.split("/")[0] : g.indexOf(h) + 1 + (+h.jahr === erstes ? Math.max(0, voll - g.length) : 0);
        zeit.set(h, +h.jahr + (n - .5) / Math.max(voll, g.length));
      });
    });
    const T0 = Math.min(...zeit.values()), T1 = Math.max(...zeit.values());
    let zeilen = [], tip, strahl, cw = 0, hoch = 0, lauf = 0;
    const GROSS = 2.15;
    const breite = () => zeilen[0].el.clientWidth, bx = t => cw / 2 + (t - T0) / (T1 - T0) * (breite() - cw);

    function bauen() {
      hoch = Math.round(Math.max(98, Math.min(176, (innerHeight - 262) / reihen.length))); cw = (hoch - 20) * .708;
      feld.innerHTML = `<div class="zz" style="--zh:${hoch}px;--cw:${cw}px"><div class="zz-j"></div>${reihen.map(r => { const hs = D.filter(h => h.reihe === r).sort((a, b) => zeit.get(a) - zeit.get(b)); return `<div class="zz-r" data-r="${r}" style="--zs:var(--zs-${r})"><a class="zz-name" href="#/zeitschriften/${r}">${esc(hs[0].reihenname)}<small>${hs.length}</small></a><div class="zz-z">${hs.map(h => `<button class="zz-h" data-h="${h.id}" aria-label="${esc(h.titel)}, ${esc(KURZ[r])} ${esc(nummer(h))}">${cover(h)}</button>`).join("")}</div></div>`; }).join("")}<div class="zz-t" hidden></div></div>`;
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

  /* ---------- Bühne (Handy, Tablet) ---------- */
  function buehneBauen() {
    const feld = $(".zp-feld", wurzel), ordnung = Object.keys(COVER), reihen = Object.keys(KURZ);
    const wann = h => +h.jahr + (h.heftnr ? (+h.heftnr.split("/")[0] - .5) / (HEFTE_IM_JAHR[h.reihe] || 4) : rang.get(h));
    const rang = new Map(); D.forEach(h => { if (h.heftnr) return; const g = D.filter(x => x.reihe === h.reihe && x.jahr === h.jahr).sort((a, b) => +a.nr - +b.nr), spaet = +h.jahr === Math.min(...D.filter(x => x.reihe === h.reihe).map(x => +x.jahr)) ? Math.max(0, 4 - g.length) : 0; rang.set(h, (g.indexOf(h) + spaet + .5) / Math.max(4, g.length)); });
    feld.innerHTML = `<div class="zb-b"><div class="zb-w" tabindex="0" role="group" aria-label="Hefte"></div></div><div class="zb-s"></div><div class="zb-i"></div>`;
    const b = $(".zb-b", feld), w = $(".zb-w", feld), str = $(".zb-s", feld), inf = $(".zb-i", feld), rahmen = $(".zp", wurzel);
    let liste = [], karten = [], knoepfe = [], pos = 0, ziel = 0, akt = -1, lauf = 0, H = 0;
    /* ab 9 Heften läuft die Bühne im Kreis: nach dem neuesten Heft kommt wieder das älteste */
    const ring = () => liste.length > 8, mod = i => ((i % liste.length) + liste.length) % liste.length;
    const abstand = d => ring() ? mod(d + liste.length / 2) - liste.length / 2 : d;
    function legen() {
      const cwB = H * .708, eng = innerWidth < 700;
      karten.forEach((c, i) => {
        const d = abstand(i - pos), a = Math.abs(d), s = Math.sign(d), t = Math.min(a, 1);
        if (a > 7) { if (c.style.display !== "none") c.style.display = "none"; return; }
        const im = c.querySelector("img[data-src]"); if (im) { im.src = im.dataset.src; im.removeAttribute("data-src"); }
        c.style.display = ""; c.style.width = cwB + "px"; c.style.marginLeft = -cwB / 2 + "px";
        c.style.transform = `translateX(${s * (t * cwB * (eng ? .62 : .86) + Math.max(a - 1, 0) * cwB * (eng ? .3 : .47))}px) translateZ(${-t * 170}px) rotateY(${-s * t * 48}deg)`;
        c.style.zIndex = 100 - Math.round(a * 10); c.style.setProperty("--schatten-c", (t * .2).toFixed(2));
      });
      const n = ring() ? mod(Math.round(pos)) : Math.max(0, Math.min(liste.length - 1, Math.round(pos)));
      if (n !== akt && liste[n]) {
        akt = n; const h = liste[n]; S.offen = h.id;
        rahmen.style.cssText = farbe(h); rahmen.classList.toggle("hell", !!hell(h));
        inf.innerHTML = verzeichnis(h);
        knoepfe.forEach((x, i) => { x.classList.toggle("an", i === n); x.classList.toggle("fern", Math.abs(i - n) > 7 + Math.max(0, 7 - n, 7 - (liste.length - 1 - n))); });
      }
    }
    function gang() { pos += (ziel - pos) * .17; if (Math.abs(ziel - pos) < .002 || ruhig.matches) { pos = ziel; lauf = 0; legen(); return; } legen(); lauf = requestAnimationFrame(gang); }
    const zu = n => {
      ziel = ring() ? n : Math.max(0, Math.min(liste.length - 1, n));
      if (Math.abs(ziel - pos) > 9) pos = ziel - Math.sign(ziel - pos) * 6;   // weite Sprünge: nur die letzten Hefte durchlaufen
      if (!lauf) lauf = requestAnimationFrame(gang);
    };
    const zuHeft = i => zu(Math.round(ziel) + Math.round(abstand(i - Math.round(ziel))));
    function neu() {
      cancelAnimationFrame(lauf); lauf = 0;
      liste = passend().sort((x, y) => wann(x) - wann(y) || reihen.indexOf(x.reihe) - reihen.indexOf(y.reihe));
      feld.classList.toggle("leer", !liste.length); rahmen.classList.toggle("ohne", !liste.length);
      if (!liste.length) { w.innerHTML = str.innerHTML = ""; inf.innerHTML = leer(); karten = knoepfe = []; akt = -1; return; }
      w.innerHTML = liste.map(h => cover(h, { gross: true, spaeter: true })).join(""); karten = [...w.children];
      let j = ""; str.innerHTML = liste.map(h => (h.jahr !== j ? `<span>${j = h.jahr}</span>` : "") + `<button tabindex="-1" aria-label="${esc(h.titel)}"><i style="--n:${ordnung.indexOf(h.id)}"></i></button>`).join(""); knoepfe = $$("button", str);
      str.hidden = liste.length < 2; str.style.setProperty("--anzahl", ordnung.length);
      const i = liste.findIndex(h => h.id === S.offen); akt = -1; pos = ziel = i >= 0 ? i : gefiltert() ? liste.reduce((m, h, k) => anzahl(h) >= anzahl(liste[m]) ? k : m, 0) : liste.length - 1; H = w.clientHeight; legen();
    }
    /* wischen, antippen, über die Leiste fahren */
    let x0 = null, p0 = 0, weg = 0, vx = 0, xL = 0, tL = 0;
    b.onpointerdown = e => { if (e.button) return; x0 = xL = e.clientX; tL = e.timeStamp; p0 = pos; weg = vx = 0; cancelAnimationFrame(lauf); lauf = 0; };
    b.onpointermove = e => {
      if (x0 === null) return; const d = e.clientX - x0; weg = Math.max(weg, Math.abs(d)); if (weg < 6) return;
      if (!b.hasPointerCapture(e.pointerId)) b.setPointerCapture(e.pointerId);
      const dt = e.timeStamp - tL; if (dt > 0) { vx = .6 * vx + .4 * (e.clientX - xL) / dt; xL = e.clientX; tL = e.timeStamp; }
      pos = p0 - d / (H * .4); if (!ring()) pos = Math.max(-.3, Math.min(liste.length - .7, pos)); ziel = pos; legen();
    };
    const ende = e => {
      if (x0 === null) return; x0 = null;
      if (weg >= 6) { const schwung = Math.max(-6, Math.min(6, -vx * 2.4)); zu(Math.abs(schwung) > .5 && Math.round(pos + schwung) === Math.round(p0) ? Math.round(p0) + Math.sign(schwung) : Math.round(pos + schwung)); return; }
      if (e.type === "pointercancel") { zu(Math.round(pos)); return; }
      const k = karten.indexOf(document.elementFromPoint(e.clientX, e.clientY)?.closest(".zc"));
      if (k >= 0 && k !== akt) zuHeft(k); else if (k === akt) $("[data-zsheft]", inf)?.click(); else zu(Math.round(pos));
    };
    b.onpointerup = b.onpointercancel = ende;
    let zieht = false; const strich = e => { const l = knoepfe.map((k, i) => [k, i]).filter(([k]) => k.offsetWidth); const [, i] = l.reduce((m, [k, i]) => { const r = k.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - e.clientX); return d < m[0] ? [d, i] : m; }, [1e9, -1]); if (i >= 0 && i !== mod(Math.round(ziel))) zuHeft(i); };
    str.onpointerdown = e => { zieht = true; str.setPointerCapture(e.pointerId); strich(e); }; str.onpointermove = e => { if (zieht && innerWidth >= 700) strich(e); }; str.onpointerup = str.onpointercancel = () => { zieht = false; };
    let rad = 0; b.onwheel = e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); rad += e.deltaX; if (Math.abs(rad) > 60) { zu(ziel + Math.sign(rad)); rad = 0; } };
    neu();
    return { neu, zu: null, breite: () => { H = w.clientHeight; legen(); }, blaettern: r => { if (!liste.length) return false; zu(Math.round(ziel) + r); return true; } };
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
