/* Tafel-Werkzeuge des Klassenlebens: Rituale, Rückmeldung und Abläufe (Stimmung, Zielscheibe, Satzanfänge, Kugellager …).
   Anmeldung und Hilfen: js/kl-tafel.js (KLTafel.art, KLTafel.H). Styles: css/kl-tafel-klasse.css. */
(() => {
  const { $, $$, esc, lsGet, lsSet, I, S, sprich, einpassen: fit, countdown, frage, bild, kartenModus, phasenModus, zeitText } = KLTafel.H, art = KLTafel.art;
  /* nach dem Laden der Schrift noch einmal einpassen, sonst läuft fetter Text beim ersten Mal über */
  const einpassen = (box, min, max) => { fit(box, min, max); document.fonts?.ready.then(() => { if (box.isConnected) fit(box, min, max); }); };
  const klasse = () => window.KL?.klasse?.() || null;
  const namen = () => { const k = klasse(); if (!k) return []; return (window.KL.anwesend?.(k) || k.kinder).map(c => c.name); };
  const jeKlasse = (e, k) => `${k}.${e.id}.${klasse()?.id || "ohne"}`;
  const heute = () => new Date().toDateString();
  const gruppenChips = (g, i) => g.length > 1 ? `<span class="klt-takte">${g.map((x, k) => `<button class="klt-chip${k === i ? " an" : ""}" data-gr="${k}">${esc(x.n || "Alle")}</button>`).join("")}</span>` : "";
  const gewaehlt = (e, g) => Math.max(0, Math.min(g.length - 1, lsGet("gr." + e.id, 0)));
  const chip = (attr, text, an) => `<button class="klt-chip${an ? " an" : ""}" ${attr}>${text}</button>`;
  const takt = (attr, liste, wert) => `<span class="klt-takte">${liste.map(([v, t]) => chip(`data-${attr}="${v}"`, t, String(v) === String(wert))).join("")}</span>`;
  const tasteStumm = inp => { inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Enter" || ev.key === "Escape") { ev.preventDefault(); inp.blur(); } }; };

  /* kleines Eingabefenster (Enter im Feld = neue Zeile, Esc = abbrechen) */
  function dialog(titel, hinweis, text, fertig, zeilen = 7) {
    $(".klt-frage", S.el)?.remove();
    const f = document.createElement("div"); f.className = "klt-frage";
    f.innerHTML = `<div class="klt-frage-box breit" role="dialog" aria-label="${esc(titel)}"><h3>${esc(titel)}</h3><p>${esc(hinweis)}</p><textarea rows="${zeilen}" spellcheck="false">${esc(text)}</textarea>
      <div><button class="klt-chip" data-nein>Abbrechen</button><button class="knopf primaer" data-ja>Speichern</button></div></div>`;
    const t = $("textarea", f); t.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Escape") f.remove(); };
    f.ja = () => { const z = t.value.split("\n").map(x => x.trim()).filter(Boolean); f.remove(); fertig(z); };
    f.onclick = ev => { ev.stopPropagation(); if (ev.target.closest("[data-ja]")) f.ja(); else if (ev.target.closest("[data-nein]") || ev.target === f) f.remove(); };
    S.el.append(f); t.focus();
  }

  /* ---------- Satzkarten: alle auf einen Blick, Antippen holt eine groß (Gruppen = Seiten) ---------- */
  function satzModus(e, brett) {
    const G = brett.g.filter(g => g.k.length); let gr = gewaehlt(e, G), i = -1;
    const leiste = () => `${gruppenChips(G, gr)}${i >= 0 ? chip("data-alle", "Alle zeigen") : ""}`;
    const M = {
      pfeile: true,
      steuer: () => `<span class="kk-satz-leiste">${leiste()}</span>`,
      zeige(b) {
        const K = G[gr].k, kopf = brett.o.kopf || "";
        const karte = (k, n) => { const p = bild(k.b); return `<button class="kk-satz" data-satz="${n}">${p ? `<i>${p}</i>` : ""}<span dir="auto">${esc(k.t[0])}</span>${k.t[1] ? `<small>${esc(k.t[1])}</small>` : ""}</button>`; };
        b.innerHTML = `<div class="kk-saetze${i >= 0 ? " eine" : ""}">${kopf ? `<h2>${esc(kopf)}</h2>` : ""}<div class="kk-saetze-box"><div class="klt-fit"><div class="kk-raster" style="--s:${i >= 0 || K.length < 4 ? 1 : K.length > 8 ? 3 : 2}">${i >= 0 ? karte(K[i], i) : K.map(karte).join("")}</div></div></div></div>`;
        M.groesse(b);
        const l = $(".kk-satz-leiste", S.el); if (l) { l.innerHTML = leiste(); l.closest(".klt-unten").hidden = !l.closest(".klt-unten").textContent.trim(); }
      },
      groesse(b) { const x = $(".kk-saetze-box", b); if (x) einpassen(x, 14, i >= 0 ? 110 : 58); },
      weiter(b, d = 1) {
        const n = G[gr].k.length; i += d; if (i >= n || i < -1) i = i >= n ? -1 : n - 1;
        M.zeige(b); if (i >= 0) sprich(G[gr].k[i].t[0]);
      },
      klick(ev, b) {
        const g = ev.target.closest("[data-gr]"); if (g) { gr = +g.dataset.gr; lsSet("gr." + e.id, gr); i = -1; M.zeige(b); return true; }
        if (ev.target.closest("[data-alle]")) { i = -1; M.zeige(b); return true; }
        const s = ev.target.closest("[data-satz]"); if (s) { if (i >= 0) i = -1; else { i = +s.dataset.satz; sprich(G[gr].k[i].t[0]); } M.zeige(b); return true; }
      },
    };
    return M;
  }

  /* ---------- Zwei Ansichten in einem Reiter (Umschalter unten): z. B. Ablauf und Satzanfänge ---------- */
  function zweiModus(e, erst, zweit, n1, n2, start2) {
    let k = 0, frisch = true; const M = [erst, zweit];
    const Z = {
      pfeile: true,
      steuer: () => `${takt("sicht", [[0, esc(n1)], [1, esc(n2)]], k)}<span class="kk-sub">${M[k].steuer?.() || ""}</span>`,
      zeige(b) { S.el.classList.toggle("ohne-pfeile", !M[k].pfeile); M[k].zeige(b); M[k].binden?.(b); },
      weiter(b, d) { M[k].weiter?.(b, d); }, taste(t, b) { if (!M[k].taste?.(t, b)) M[k].weiter?.(b, 1); return true; },
      groesse(b) { M[k].groesse?.(b); }, stopp() { M.forEach(m => m.stopp?.()); }, binden() { },
      klick(ev, b) {
        const s = ev.target.closest("[data-sicht]");
        if (!s) return M[k].klick?.(ev, b);
        M[k].stopp?.(); k = +s.dataset.sicht; b.onpointerdown = null; $(".klt-unten", S.el).innerHTML = Z.steuer();
        if (k === 1 && frisch) { frisch = false; if (start2) M[1].weiter(b); }
        Z.zeige(b); return true;
      },
    };
    return Z;
  }
  /* Ablauf in Schritten (erste Gruppe) und daneben Satzkarten oder ein Kartenstapel (alle weiteren Gruppen) */
  function ablaufPlus(e, brett) {
    const [erste, ...rest] = brett.g, o = brett.o;
    const ph = phasenModus({ ...e, brett: { o, g: [erste] } });
    const zweit = o.zweit === "karten" ? kartenModus({ ...e, brett: { o: { knopf: o.knopf, kopf: o.kopfzwei }, g: rest } })
      : satzModus(e, { o: { kopf: o.kopfzwei }, g: rest });
    return zweiModus(e, ph, zweit, "Ablauf", o.zweitname || "Satzanfänge", o.zweit === "karten");
  }

  /* ---------- Gegenstände: vier Bilder mit Satzanfang ---------- */
  const svg = (inhalt, vb = "0 0 100 100") => `<svg class="kk-bunt" viewBox="${vb}" aria-hidden="true">${inhalt}</svg>`;
  const DINGE = {
    Stein: svg('<ellipse cx="50" cy="86" rx="38" ry="6" fill="#000" opacity=".12"/><path d="M12 66C10 48 24 30 44 26c18-4 36 6 43 24 7 17-2 30-20 33-18 3-30 2-41-1C17 79 13 75 12 66z" fill="#8d939e"/><path d="M24 52c6-13 18-19 30-18" stroke="#c3c8d0" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="64" cy="66" r="3" fill="#6e747e"/><circle cx="38" cy="68" r="2.4" fill="#6e747e"/><circle cx="73" cy="52" r="2" fill="#6e747e"/>'),
    Feder: svg('<path d="M24 82C24 46 48 16 86 10c0 14-4 22-10 28l-12 2 8 6c-6 8-12 12-20 15l-11-1 5 7c-8 6-15 10-21 15z" fill="#5bb8d9"/><path d="M14 94C30 70 50 44 80 16" stroke="#1f6f93" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M40 62l-4-16M52 47l-2-17M45 57l17-3M57 41l17-4" stroke="#1f6f93" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>'),
    Herz: svg('<path d="M50 86C22 68 10 52 10 36c0-13 10-22 21-22 8 0 15 4 19 12 4-8 11-12 19-12 11 0 21 9 21 22 0 16-12 32-40 50z" fill="#e5484d"/><path d="M22 36c0-7 5-12 11-12" stroke="#ffb3b5" stroke-width="5.5" fill="none" stroke-linecap="round"/>'),
    Glühbirne: svg('<path d="M50 4v7M15 18l6 5M85 18l-6 5M6 46h8M94 46h-8" stroke="#f5b800" stroke-width="4.5" stroke-linecap="round"/><path d="M50 17c-17 0-28 12-28 27 0 10 5 15 9 20 3 4 5 7 5 11h28c0-4 2-7 5-11 4-5 9-10 9-20 0-15-11-27-28-27z" fill="#ffd43b"/><path d="M41 49l9 9 9-9M50 58v17" stroke="#b07d00" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="36" y="76" width="28" height="8" rx="3" fill="#8d939e"/><rect x="39" y="85" width="22" height="8" rx="3" fill="#6e747e"/>'),
  };
  function dingeModus(e, brett) {
    const G = brett.g; let gr = gewaehlt(e, G), i = -1;
    const M = {
      pfeile: true,
      steuer: () => `<span class="kk-gr">${gruppenChips(G, gr)}</span>`,
      zeige(b) {
        const K = G[gr].k, karte = (k, n) => `<button class="kk-ding" data-ding="${n}">${DINGE[k.t[0]] || ""}<b>${esc(k.t[0])}</b><span>${esc(k.t[1])}</span></button>`;
        b.innerHTML = `<div class="kk-dinge${i >= 0 ? " eine" : ""}">${i >= 0 ? karte(K[i], i) : K.map(karte).join("")}</div>`;
      },
      weiter(b, d = 1) { const n = G[gr].k.length; i += d; if (i >= n || i < -1) i = i >= n ? -1 : n - 1; M.zeige(b); if (i >= 0) sprich(G[gr].k[i].t[1]); },
      klick(ev, b) {
        const g = ev.target.closest("[data-gr]"); if (g) { gr = +g.dataset.gr; lsSet("gr." + e.id, gr); $(".kk-gr", S.el).innerHTML = gruppenChips(G, gr); M.zeige(b); return true; }
        const d = ev.target.closest("[data-ding]"); if (d) { i = i >= 0 ? -1 : +d.dataset.ding; M.zeige(b); if (i >= 0) sprich(G[gr].k[i].t[1]); return true; }
      },
    };
    return M;
  }

  /* ---------- Hand: fünf Satzanfänge an den Fingern ---------- */
  /* Fingerachsen: [x1, y1, x2, y2, Breite] in der Zeichnung 400×420; Reihenfolge Daumen … kleiner Finger */
  const FINGER = [[140, 320, 52, 232, 62], [155, 250, 122, 82, 54], [205, 240, 205, 44, 56], [254, 248, 287, 76, 54], [290, 288, 356, 152, 48]];
  const handSvg = an => {
    const linie = ([x1, y1, x2, y2], w, farbe, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${farbe}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
    const ballen = 'M128 262C150 228 270 226 296 268C318 312 298 372 264 392C236 408 172 408 150 390C118 364 108 296 128 262Z';
    return `<svg class="kk-bunt" viewBox="0 0 400 420" aria-hidden="true">
      <g>${FINGER.map(f => linie(f, f[4] + 12, "var(--tinte)")).join("")}<path d="${ballen}" fill="var(--tinte)" stroke="var(--tinte)" stroke-width="12"/></g>
      <path d="${ballen}" fill="var(--kk-haut)"/>${FINGER.map((f, k) => `<g class="kk-finger" data-finger="${k}">${linie(f, f[4], k === an ? "var(--w)" : "var(--kk-haut)")}</g>`).join("")}
      <path d="M150 300q50-24 122-2M158 338q36 18 92 8" stroke="var(--tinte)" stroke-width="4" fill="none" stroke-linecap="round" opacity=".25"/></svg>`;
  };
  function handModus(e, brett) {
    const K = brett.g[0].k; let i = -1;
    const M = {
      pfeile: true,
      steuer: () => "",
      zeige(b) {
        b.innerHTML = i < 0
          ? `<div class="kk-hand">${handSvg(-1)}${K.map((k, n) => `<button class="kk-fl f${n}" data-finger="${n}"><small>${esc(k.t[0])}</small>${esc(k.t[1])}</button>`).join("")}</div>`
          : `<div class="kk-hand-eine"><button data-finger="${i}" aria-label="Zurück zur ganzen Hand">${handSvg(i)}</button><div><small>${esc(K[i].t[0])}</small><b>${esc(K[i].t[1])}</b></div></div>`;
      },
      weiter(b, d = 1) { i += d; if (i >= K.length || i < -1) i = i >= K.length ? -1 : K.length - 1; M.zeige(b); if (i >= 0) sprich(K[i].t[1]); },
      klick(ev, b) { const f = ev.target.closest("[data-finger]"); if (f) { const n = +f.dataset.finger; i = i === n ? -1 : n; M.zeige(b); if (i >= 0) sprich(K[i].t[1]); return true; } },
    };
    return M;
  }

  /* ---------- Zielscheibe: Ringe 1–5, ein Feld je Aussage, Antippen setzt einen Punkt ---------- */
  function zielModus(e, brett) {
    const G = brett.g; let gr = gewaehlt(e, G);
    const eigene = () => lsGet("aussagen." + e.id, []);
    const aussagen = () => eigene().length ? eigene() : G[gr].k.map(k => k.t[0]);
    let punkte = [];
    const laden = () => { punkte = lsGet(jeKlasse(e, "punkte"), []); if (!Array.isArray(punkte)) punkte = []; };
    const merken = () => lsSet(jeKlasse(e, "punkte"), punkte);
    laden();
    const R = 250, pol = (r, w) => [(r * Math.cos(w)).toFixed(1), (r * Math.sin(w)).toFixed(1)];
    const M = {
      steuer: () => `<span class="kk-gr">${eigene().length ? "" : gruppenChips(G, gr)}</span>${chip("data-aendern", "Aussagen ändern")}${chip("data-zurueckp", "Rückgängig")}${chip("data-leeren", "Leeren")}`,
      zeige(b) {
        const A = aussagen(), n = A.length, ab = -Math.PI / 2, schritt = 2 * Math.PI / n;
        const ringe = [1, 2, 3, 4, 5].map(k => `<circle r="${R - (k - 1) * 50}" class="r${k % 2}"/>`);
        const linien = n > 1 ? A.map((_, k) => { const [x, y] = pol(R, ab + k * schritt); return `<line x1="0" y1="0" x2="${x}" y2="${y}"/>`; }).join("") : "";
        const zahlen = [1, 2, 3, 4, 5].map(k => `<text x="0" y="${-(R - (k - 1) * 50 - 25)}">${k}</text>`).join("");
        const marken = A.map((a, k) => { const w = ab + (k + .5) * schritt, c = Math.cos(w), s = Math.sin(w), seite = Math.abs(c) < .25 ? "m" : c > 0 ? "r" : "l";
          return `<div class="kk-aussage ${seite} ${s < -.25 ? "o" : s > .25 ? "u" : "mm"}">${esc(a)}</div>`; }).join("");
        b.innerHTML = `<div class="kk-ziel">${marken}<svg class="kk-bunt kk-scheibe" viewBox="-262 -262 524 524">${ringe.join("")}${linien}${zahlen}
          ${punkte.map(([x, y]) => `<circle class="p" cx="${x}" cy="${y}" r="11"/>`).join("")}</svg></div>`;
      },
      weiter() { }, taste() { return true; },
      klick(ev, b) {
        const s = ev.target.closest(".kk-scheibe");
        if (s) { const q = s.getBoundingClientRect(), x = Math.round((ev.clientX - q.left) / q.width * 524 - 262), y = Math.round((ev.clientY - q.top) / q.height * 524 - 262); if (Math.hypot(x, y) <= R) { punkte.push([x, y]); merken(); M.zeige(b); } return true; }
        const g = ev.target.closest("[data-gr]"); if (g) { gr = +g.dataset.gr; lsSet("gr." + e.id, gr); punkte = []; merken(); $(".kk-gr", S.el).innerHTML = gruppenChips(G, gr); M.zeige(b); return true; }
        if (ev.target.closest("[data-zurueckp]")) { punkte.pop(); merken(); M.zeige(b); return true; }
        if (ev.target.closest("[data-leeren]")) { if (punkte.length) frage("Alle Punkte löschen?", `${punkte.length} Punkte liegen auf der Scheibe.`, "Löschen", () => { punkte = []; merken(); M.zeige(b); }); return true; }
        if (ev.target.closest("[data-aendern]")) {
          dialog("Aussagen", "Eine Zeile je Aussage, 2 bis 6 Zeilen. Leer speichern holt die Vorschläge zurück. Die Punkte werden gelöscht.", aussagen().join("\n"), z => { lsSet("aussagen." + e.id, z.slice(0, 6)); punkte = []; merken(); $(".klt-unten", S.el).innerHTML = M.steuer(); M.zeige(b); }); return true;
        }
      },
    };
    return M;
  }

  /* ---------- Seil: Ich-kann-Satz, zwei Enden, je Kind ein Stein ---------- */
  function seilModus(e, brett) {
    const G = brett.g; let gr = gewaehlt(e, G), i = 0, steine = [];
    const eigene = () => lsGet("eigen." + e.id, []);
    const saetze = () => eigene().length ? eigene() : G[gr].k.map(k => k.t[0]);
    const ENDEN = ["Das fällt mir noch schwer.", "Das kann ich schon sicher."];
    const enden = () => { const x = lsGet("enden." + e.id, ENDEN); return Array.isArray(x) && x.length === 2 ? x : ENDEN; };
    const welle = x => 50 + 9 * Math.sin(x / 1000 * Math.PI * 3);
    const M = {
      pfeile: true,
      steuer: () => `<span class="kk-gr">${eigene().length ? "" : gruppenChips(G, gr)}</span>${chip("data-aendern", "Sätze ändern")}${chip("data-enden", "Enden ändern")}${chip("data-zurueckp", "Rückgängig")}
        <button class="knopf primaer klt-naechst" data-naechst>${I.weiter}Nächster Satz</button>`,
      zeige(b) {
        const s = saetze(), [a, z] = enden();
        const d = Array.from({ length: 51 }, (_, k) => `${k ? "L" : "M"}${k * 20} ${welle(k * 20).toFixed(1)}`).join("");
        const hoch = []; const stein = steine.map(x => { const n = hoch.filter(y => Math.abs(y - x) < 28).length; hoch.push(x); return `<i style="left:${x / 10}%;top:calc(${welle(x)}% - ${n} * 4.6vh)"></i>`; }).join("");
        b.innerHTML = `<div class="kk-seil"><h2>${esc(s[i % s.length] || "")}</h2>
          <div class="kk-seil-feld" data-seil><svg class="kk-bunt" viewBox="-12 0 1024 100" preserveAspectRatio="none"><path d="${d}" class="tau"/><path d="${d}" class="drall"/></svg>${stein}</div>
          <div class="kk-enden"><p><span>${esc(a)}</span></p><p><span>${esc(z)}</span></p></div></div>`;
      },
      weiter(b, d = 1) { const n = saetze().length; i = (i + d + n) % n; steine = []; M.zeige(b); sprich(saetze()[i]); },
      klick(ev, b) {
        const f = ev.target.closest("[data-seil]");
        if (f) { const q = f.getBoundingClientRect(); steine.push(Math.round(Math.max(0, Math.min(1, (ev.clientX - q.left) / q.width)) * 1000)); M.zeige(b); return true; }
        const g = ev.target.closest("[data-gr]"); if (g) { gr = +g.dataset.gr; lsSet("gr." + e.id, gr); i = 0; steine = []; $(".kk-gr", S.el).innerHTML = gruppenChips(G, gr); M.zeige(b); return true; }
        if (ev.target.closest("[data-zurueckp]")) { steine.pop(); M.zeige(b); return true; }
        const neu = () => { i = 0; steine = []; $(".klt-unten", S.el).innerHTML = M.steuer(); M.zeige(b); };
        if (ev.target.closest("[data-aendern]")) { dialog("Ich-kann-Sätze", "Eine Zeile je Satz. Leer speichern holt die Vorschläge zurück.", saetze().join("\n"), z => { lsSet("eigen." + e.id, z.slice(0, 40)); neu(); }); return true; }
        if (ev.target.closest("[data-enden]")) { dialog("Die zwei Enden", "Erste Zeile: linkes Ende. Zweite Zeile: rechtes Ende.", enden().join("\n"), z => { lsSet("enden." + e.id, z.length >= 2 ? z.slice(0, 2) : ENDEN); neu(); }, 3); return true; }
      },
    };
    return M;
  }

  /* ---------- Wetterbilder: wie geht es dir? ---------- */
  const sonne = (x, y, r) => `<g stroke="#f0a500" stroke-width="5" stroke-linecap="round">${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const w = k * Math.PI / 4, c = Math.cos(w), s = Math.sin(w); return `<path d="M${(x + c * (r + 7)).toFixed(1)} ${(y + s * (r + 7)).toFixed(1)}L${(x + c * (r + 15)).toFixed(1)} ${(y + s * (r + 15)).toFixed(1)}"/>`; }).join("")}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc42e"/>`;
  const wolke = (dy, f) => `<path transform="translate(0 ${dy})" d="M26 74a17 17 0 0 1-1-34 23 23 0 0 1 43-7 19 19 0 0 1 7 41z" fill="${f}"/>`;
  const tropfen = [30, 48, 66].map(x => `<path d="M${x} 74l-6 16" stroke="#2d6cdf" stroke-width="6" stroke-linecap="round"/>`).join("");
  const WETTER = [
    ["Sonnig", svg(sonne(50, 50, 24))],
    ["Heiter", svg(sonne(64, 34, 18) + wolke(8, "#aebfd8"))],
    ["Bewölkt", svg(wolke(0, "#9aa7bd"))],
    ["Regnerisch", svg(wolke(-12, "#7f8ea8") + tropfen)],
    ["Gewitter", svg(wolke(-14, "#59657c") + '<path d="M52 58L36 80h11l-6 18 24-27H53l7-13z" fill="#ffc42e"/>')],
  ];
  function wetterModus(e) {
    let d = lsGet(jeKlasse(e, "wetter"), null); if (!d || d.tag !== heute()) d = { tag: heute(), z: [] };   // z: [Wetter, Name?]
    let mitNamen = false, wahl = "";
    const merken = () => lsSet(jeKlasse(e, "wetter"), d);
    const M = {
      steuer: () => `${namen().length ? chip("data-namen", "Mit Namen", mitNamen) : ""}${chip("data-zurueckp", "Rückgängig")}${chip("data-leeren", "Neu beginnen")}`,
      zeige(b) {
        const da = d.z.map(x => x[1]);
        b.innerHTML = `<div class="kk-wetter"><h2>Wie geht es dir heute?</h2><div class="kk-wetter-reihe">${WETTER.map(([n, s], k) => { const z = d.z.filter(x => x[0] === k);
          return `<button data-wetter="${k}">${s}<b>${n}</b><em>${z.length || ""}</em><span>${z.filter(x => x[1]).map(x => `<i>${esc(x[1])}</i>`).join("")}</span></button>`; }).join("")}</div>
          ${mitNamen ? `<div class="kk-namen">${namen().filter(n => !da.includes(n)).map(n => `<button class="${n === wahl ? "an" : ""}" data-kind="${esc(n)}">${esc(n)}</button>`).join("")}</div>` : ""}</div>`;
      },
      weiter() { }, taste() { return true; },
      klick(ev, b) {
        const k = ev.target.closest("[data-kind]"); if (k) { wahl = k.dataset.kind; M.zeige(b); return true; }
        const w = ev.target.closest("[data-wetter]");
        if (w) { if (mitNamen && !wahl) return true; d.z.push(mitNamen ? [+w.dataset.wetter, wahl] : [+w.dataset.wetter]); wahl = ""; merken(); M.zeige(b); return true; }
        const n = ev.target.closest("[data-namen]"); if (n) { mitNamen = !mitNamen; n.classList.toggle("an", mitNamen); M.zeige(b); return true; }
        if (ev.target.closest("[data-zurueckp]")) { d.z.pop(); merken(); M.zeige(b); return true; }
        if (ev.target.closest("[data-leeren]")) { d.z = []; merken(); M.zeige(b); return true; }
      },
    };
    return M;
  }

  /* ---------- Stimmungssonne: Farbkreise um die Sonne legen ---------- */
  const BUNT = ["#e5484d", "#f76b15", "#f5c400", "#46a758", "#2bb3c0", "#2d6cdf", "#8a4fd8", "#ec4fa0", "#8b5a2b", "#8a8f98", "#1e2633", "#ffffff"];
  function sonneModus(e) {
    let l = [];
    const platz = i => { const ring = i < 14 ? 0 : 1, n = ring ? 18 : 14, k = ring ? i - 14 : i, w = -Math.PI / 2 + (k * 5 % n) / n * 2 * Math.PI, r = ring ? 290 : 208; return [(Math.cos(w) * r * 1.18).toFixed(0), (Math.sin(w) * r).toFixed(0)]; };
    const M = {
      steuer: () => `${chip("data-zurueckp", "Rückgängig")}${chip("data-leeren", "Neu beginnen")}`,
      zeige(b) {
        b.innerHTML = `<div class="kk-sonne"><h2>Wie fühlst du dich heute?</h2>
          <svg class="kk-bunt kk-kreis" viewBox="-390 -320 780 640"><g transform="scale(2.4)">${sonne(0, 0, 40)}</g>
          ${l.map((f, i) => { const [x, y] = platz(i); return `<circle class="s" data-weg="${i}" cx="${x}" cy="${y}" r="30" fill="${f}"/>`; }).join("")}</svg>
          <div class="kk-farben">${BUNT.map(f => `<button data-farbe="${f}" style="--f:${f}" aria-label="Farbe"></button>`).join("")}</div></div>`;
      },
      weiter() { }, taste() { return true; },
      klick(ev, b) {
        const f = ev.target.closest("[data-farbe]"); if (f) { if (l.length < 32) l.push(f.dataset.farbe); M.zeige(b); return true; }
        const w = ev.target.closest("[data-weg]"); if (w) { l.splice(+w.dataset.weg, 1); M.zeige(b); return true; }
        if (ev.target.closest("[data-zurueckp]")) { l.pop(); M.zeige(b); return true; }
        if (ev.target.closest("[data-leeren]")) { l = []; M.zeige(b); return true; }
      },
    };
    return M;
  }

  /* ---------- Daumenprobe: eine Frage, drei Daumen ---------- */
  const daumenSvg = w => `<svg class="klf" viewBox="0 0 100 100"><g transform="rotate(${w} 50 50)">${KLFig.F.regel.daumen.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g></svg>`;
  function daumenModus(e, brett) {
    const G = brett.g; let gr = gewaehlt(e, G), i = 0;
    const M = {
      pfeile: true,
      steuer: () => `<span class="kk-gr">${gruppenChips(G, gr)}</span><button class="knopf primaer klt-naechst" data-naechst>${I.weiter}Nächste Frage</button>`,
      zeige(b) {
        b.innerHTML = `<div class="kk-daumen"><h2>${esc(G[gr].k[i].t[0])}</h2><div>${[["Ja", 0, "#2f9e44"], ["Ein bisschen", 90, "#e8a100"], ["Nein", 180, "#d9483b"]]
          .map(([t, w, f]) => `<p style="--f:${f}">${daumenSvg(w)}<b>${t}</b></p>`).join("")}</div></div>`;
      },
      weiter(b, d = 1) { const n = G[gr].k.length; i = (i + d + n) % n; M.zeige(b); sprich(G[gr].k[i].t[0]); },
      klick(ev, b) { const g = ev.target.closest("[data-gr]"); if (g) { gr = +g.dataset.gr; lsSet("gr." + e.id, gr); i = 0; $(".kk-gr", S.el).innerHTML = gruppenChips(G, gr); M.zeige(b); return true; } },
    };
    return M;
  }

  /* ---------- Uhr groß auf der Bühne (für Schreibaufträge) ---------- */
  function uhrTeil(sek) {
    let u = null;
    return {
      knopf: () => `<button class="knopf primaer klt-naechst" data-uhr>${u?.laeuft ? I.pause + "Pause" : I.play + zeitText(sek) + " starten"}</button>`,
      malen(b) { u?.malen($(".klt-uhr", b)); },
      druecken(b) { if (u?.laeuft) u.pause(); else { if (!u || u.rest <= 0) u = countdown(sek, () => { const k = $("[data-uhr]", S.el); if (k) k.innerHTML = I.play + zeitText(sek) + " starten"; }); u.start($(".klt-uhr", b)); } const k = $("[data-uhr]", S.el); if (k) k.innerHTML = u.laeuft ? I.pause + "Pause" : I.play + "Weiter"; },
      stopp() { u?.stopp(); u = null; },
    };
  }

  /* ---------- Drei, zwei, eins ---------- */
  function dreiModus(e, brett) {
    const G = brett.g; let gr = gewaehlt(e, G); const uhr = uhrTeil(+brett.o.zeit || 180);
    const M = {
      steuer: () => `<span class="kk-gr">${gruppenChips(G, gr)}</span>${uhr.knopf()}`,
      zeige(b) {
        b.innerHTML = `<div class="kk-drei">${G[gr].k.map(k => `<p><b>${esc(k.t[0])}</b><span>${esc(k.t[1])}</span></p>`).join("")}<div class="klt-uhr" hidden></div></div>`;
        uhr.malen(b);
      },
      stopp() { uhr.stopp(); },
      taste(t, b) { uhr.druecken(b); return true; },
      klick(ev, b) {
        if (ev.target.closest("[data-uhr]")) { uhr.druecken(b); return true; }
        const g = ev.target.closest("[data-gr]"); if (g) { gr = +g.dataset.gr; lsSet("gr." + e.id, gr); uhr.stopp(); $(".klt-unten", S.el).innerHTML = M.steuer(); M.zeige(b); return true; }
      },
    };
    return M;
  }

  /* ---------- Vier Wörter / Eine Minute: die Lehrkraft tippt die Wörter oder das Thema an die Tafel ---------- */
  function woerterModus(e, brett) {
    const n = +brett.o.felder || 1, uhr = brett.o.zeit ? uhrTeil(+brett.o.zeit) : null;
    let w = lsGet(jeKlasse(e, "woerter"), []); if (!Array.isArray(w)) w = [];
    const M = {
      steuer: () => `${chip("data-leeren", "Leeren")}${uhr ? uhr.knopf() : ""}`,
      zeige(b) {
        b.innerHTML = `<div class="kk-woerter n${n}"><h2>${esc(brett.o.kopf || "")}</h2><div>${Array.from({ length: n }, (_, k) =>
          `<input data-wort="${k}" value="${esc(w[k] || "")}" placeholder="${n > 1 ? "Wort " + (k + 1) : "Thema eintippen"}" maxlength="${n > 1 ? 24 : 40}" autocomplete="off" spellcheck="false">`).join("")}</div>${uhr ? `<div class="klt-uhr" hidden></div>` : ""}</div>`;
        $$("[data-wort]", b).forEach((inp, k) => {
          const passen = () => inp.style.setProperty("--l", Math.max(n > 1 ? 9 : 14, inp.value.length));
          passen(); tasteStumm(inp);
          inp.oninput = () => { w[k] = inp.value; lsSet(jeKlasse(e, "woerter"), w); passen(); };
          inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Enter") { ev.preventDefault(); const x = $(`[data-wort="${k + 1}"]`, b); x ? x.focus() : inp.blur(); } if (ev.key === "Escape") inp.blur(); };
        });
        uhr?.malen(b);
      },
      stopp() { uhr?.stopp(); },
      taste(t, b) { uhr?.druecken(b); return true; },
      klick(ev, b) {
        if (ev.target.closest("[data-uhr]")) { uhr.druecken(b); return true; }
        if (ev.target.closest("[data-leeren]")) { w = []; lsSet(jeKlasse(e, "woerter"), w); uhr?.stopp(); $(".klt-unten", S.el).innerHTML = M.steuer(); M.zeige(b); return true; }
      },
    };
    return M;
  }

  /* ---------- Morgen-Checkliste: abhaken, Zeilen je Klasse anpassbar, Haken gelten einen Tag ---------- */
  function checkModus(e, brett) {
    const std = brett.g[0].k;
    const zeilen = () => { const x = lsGet(jeKlasse(e, "zeilen"), []); return x.length ? x.map(t => ({ t: [t] })) : std; };
    let d = lsGet(jeKlasse(e, "haken"), null); if (!d || d.tag !== heute()) d = { tag: heute(), an: [] };
    const merken = () => lsSet(jeKlasse(e, "haken"), d);
    const M = {
      steuer: () => `${chip("data-aendern", "Liste ändern")}${chip("data-leeren", "Haken löschen")}`,
      zeige(b) {
        b.innerHTML = `<div class="kk-check"><div class="klt-fit"><h2>Guten Morgen!</h2>${zeilen().map((z, k) => { const p = bild(z.b);
          return `<button class="${d.an.includes(k) ? "an" : ""}" data-haken="${k}"><em><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></em>${p ? `<i>${p}</i>` : ""}<span>${esc(z.t[0])}</span></button>`; }).join("")}</div></div>`;
        M.groesse(b);
      },
      groesse(b) { const x = $(".kk-check", b); if (x) einpassen(x, 16, 56); },
      weiter(b, dir = 1) { const n = zeilen().length; if (dir < 0) d.an.pop(); else { const k = [...Array(n).keys()].find(x => !d.an.includes(x)); if (k != null) d.an.push(k); } merken(); M.zeige(b); },
      klick(ev, b) {
        const h = ev.target.closest("[data-haken]"); if (h) { const k = +h.dataset.haken; d.an = d.an.includes(k) ? d.an.filter(x => x !== k) : [...d.an, k]; merken(); M.zeige(b); return true; }
        if (ev.target.closest("[data-leeren]")) { d.an = []; merken(); M.zeige(b); return true; }
        if (ev.target.closest("[data-aendern]")) { dialog("Unsere Morgen-Liste", "Eine Zeile je Aufgabe, höchstens 8. Leer speichern holt den Vorschlag zurück.", zeilen().map(z => z.t[0]).join("\n"), z => { lsSet(jeKlasse(e, "zeilen"), z.slice(0, 8)); d.an = []; merken(); M.zeige(b); }, 9); return true; }
      },
    };
    return M;
  }

  /* ---------- Klassenämter: Amt und Namen, weitergeben in der Reihenfolge der Klassenliste ---------- */
  function aemterModus(e, brett) {
    const std = brett.g[0].k;
    let d = lsGet(jeKlasse(e, "aemter"), null);
    if (!d || !Array.isArray(d.a)) d = { a: std.map(k => ({ n: k.t[0], je: +k.t[1] || 1, b: k.b || "", w: [] })), z: 0 };
    const merken = () => lsSet(jeKlasse(e, "aemter"), d);
    const verteilen = () => { const l = klasse()?.kinder.map(c => c.name) || []; if (!l.length) return;
      for (const a of d.a) { a.w = []; for (let n = 0; n < a.je && n < l.length; n++) a.w.push(l[d.z++ % l.length]); } d.z %= l.length; merken(); };
    const M = {
      steuer: () => `${chip("data-aendern", "Ämter ändern")}${chip("data-leeren", "Namen löschen")}${klasse()?.kinder.length ? `<button class="knopf primaer klt-naechst" data-weiter>${I.weiter}${d.a.some(a => a.w.length) ? "Weitergeben" : "Verteilen"}</button>` : ""}`,
      zeige(b) {
        b.innerHTML = `<div class="kk-aemter"><h2>Unsere Ämter</h2><div class="kk-aemter-box"><div class="klt-fit"><div class="kk-aemter-raster">${d.a.map((a, k) => { const p = bild(a.b);
          return `<button data-amt="${k}">${p ? `<i>${p}</i>` : ""}<b>${esc(a.n)}</b><span>${a.w.length ? a.w.map(esc).join(", ") : "–"}</span></button>`; }).join("")}</div></div></div></div>`;
        M.groesse(b);
      },
      groesse(b) { const x = $(".kk-aemter-box", b); if (x) einpassen(x, 14, 44); },
      weiter() { }, taste() { return true; },
      klick(ev, b) {
        const neu = () => { $(".klt-unten", S.el).innerHTML = M.steuer(); M.zeige(b); };
        if (ev.target.closest("[data-weiter]")) { if (d.a.some(a => a.w.length)) frage("Ämter weitergeben?", "Die nächsten Kinder der Klassenliste sind dran.", "Weitergeben", () => { verteilen(); neu(); }); else { verteilen(); neu(); } return true; }
        const a = ev.target.closest("[data-amt]");
        if (a) { const x = d.a[+a.dataset.amt]; dialog(x.n, "Ein Name je Zeile.", x.w.join("\n"), z => { x.w = z.slice(0, 6); x.je = Math.max(1, x.w.length || x.je); merken(); neu(); }, 4); return true; }
        if (ev.target.closest("[data-leeren]")) { frage("Alle Namen löschen?", "Die Ämter bleiben stehen.", "Löschen", () => { d.a.forEach(x => x.w = []); merken(); neu(); }); return true; }
        if (ev.target.closest("[data-aendern]")) { dialog("Ämter", "Eine Zeile je Amt, höchstens 12. Leer speichern holt den Vorschlag zurück.", d.a.map(x => x.n).join("\n"), z => {
          const alt = d.a; d.a = z.length ? z.slice(0, 12).map(n => alt.find(x => x.n === n) || { n, je: 1, b: "", w: [] }) : std.map(k => ({ n: k.t[0], je: +k.t[1] || 1, b: k.b || "", w: [] })); merken(); neu(); }, 12); return true; }
      },
    };
    return M;
  }

  /* ---------- Regel der Woche: eine Regel groß; „Freitag“ blickt zurück ---------- */
  function regelModus(e, brett) {
    const V = brett.g[0].k.map(k => k.t[0]); let fr = false, wahl = false;
    let regel = lsGet(jeKlasse(e, "regel"), "");
    const M = {
      steuer: () => `${chip("data-waehlen", "Regel wählen", wahl)}${chip("data-selbst", "Selbst schreiben")}${chip("data-freitag", "Rückblick am Freitag", fr)}`,
      zeige(b) {
        if (wahl || !regel) { b.innerHTML = `<div class="kk-saetze"><h2>Welche Regel üben wir diese Woche?</h2><div class="kk-saetze-box"><div class="klt-fit"><div class="kk-raster" style="--s:2">${V.map((v, k) => `<button class="kk-satz" data-regel="${k}"><span>${esc(v)}</span></button>`).join("")}</div></div></div></div>`; einpassen($(".kk-saetze-box", b), 14, 48); return; }
        b.innerHTML = `<div class="kk-regel"><small>Unsere Regel der Woche</small><div class="kk-regel-box"><div class="klt-fit">${esc(regel)}</div></div>${fr ? `<h3>Wie hat es geklappt?</h3><div class="kk-daumen"><div>${[["Gut", 0, "#2f9e44"], ["Geht so", 90, "#e8a100"], ["Noch nicht", 180, "#d9483b"]].map(([t, w, f]) => `<p style="--f:${f}">${daumenSvg(w)}<b>${t}</b></p>`).join("")}</div></div>` : ""}</div>`;
        M.groesse(b);
      },
      groesse(b) { const x = $(".kk-regel-box", b); if (x) einpassen(x, 24, 130); },
      weiter() { }, taste() { return true; },
      klick(ev, b) {
        const neu = () => { $(".klt-unten", S.el).innerHTML = M.steuer(); M.zeige(b); };
        const setzen = t => { regel = t; lsSet(jeKlasse(e, "regel"), t); wahl = fr = false; neu(); };
        const r = ev.target.closest("[data-regel]"); if (r) { setzen(V[+r.dataset.regel]); return true; }
        if (ev.target.closest("[data-waehlen]")) { wahl = !wahl; fr = false; neu(); return true; }
        if (ev.target.closest("[data-freitag]")) { fr = !fr; wahl = false; neu(); return true; }
        if (ev.target.closest("[data-selbst]")) { dialog("Unsere Regel", "Sag, was wir tun: „Wir …“ oder „Ich …“", regel, z => setzen(z.join(" ").slice(0, 120)), 2); return true; }
      },
    };
    return M;
  }

  /* ---------- Leiter: Stufen von unten nach oben (- {bild} Titel | Satz | Kartenfarbe) ---------- */
  function leiterModus(e, brett) {
    const K = brett.g[0].k; let an = -1;
    const M = {
      pfeile: true,
      steuer: () => "",
      zeige(b) {
        b.innerHTML = `<div class="kk-leiter">${K.map((k, n) => { const p = bild(k.b), f = k.t[2];
          return `<button class="${an === n ? "an" : an >= 0 ? "aus" : ""}" style="--n:${n}" data-stufe="${n}"><b>${n + 1}</b>${f ? `<i class="karte ${f === "gelb" ? "gelb" : "rot"}"></i>` : p ? `<i>${p}</i>` : ""}<strong>${esc(k.t[0])}</strong><span>${esc(k.t[1])}</span></button>`; }).join("")}</div>`;
      },
      weiter(b, d = 1) { an += d; if (an >= K.length || an < -1) an = an >= K.length ? -1 : K.length - 1; M.zeige(b); },
      klick(ev, b) { const s = ev.target.closest("[data-stufe]"); if (s) { const n = +s.dataset.stufe; an = an === n ? -1 : n; M.zeige(b); return true; } },
    };
    return M;
  }

  /* ---------- Bereit für den Tag: Gesicht mit Händen, ein Schritt nach dem anderen ---------- */
  /* Hand: Ballen außen, vier Finger zeigen nach rechts; erst alle Umrisse, dann die Füllung – so bleibt nur der Außenrand */
  const HAND = (x, y, w, sp = 1) => {
    const teile = [[-20, -15, 16, -15, 11], [-20, -4, 24, -4, 11], [-20, 7, 21, 7, 11], [-20, 18, 12, 18, 10], [-30, 3, -20, 3, 34], [-22, -18, -6, -27, 11]];
    const lage = (farbe, plus) => teile.map(([x1, y1, x2, y2, d]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${farbe}" stroke-width="${d + plus}" stroke-linecap="round"/>`).join("");
    return `<g transform="translate(${x} ${y}) scale(${sp} 1) rotate(${w})">${lage("var(--tinte)", 6)}${lage("var(--kk-haut)", 0)}<path d="M-14 -9.5H10M-14 1.5H16M-14 12.5H8" stroke="var(--tinte)" stroke-width="1.8" stroke-linecap="round"/></g>`;
  };
  const pfeil = d => `<path d="${d}" stroke="var(--w)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const gesicht = (augenZu) => `<circle cx="47" cy="106" r="14" fill="var(--kk-haut)" stroke="var(--tinte)" stroke-width="3.4"/><circle cx="173" cy="106" r="14" fill="var(--kk-haut)" stroke="var(--tinte)" stroke-width="3.4"/>
    <circle cx="110" cy="104" r="66" fill="var(--kk-haut)" stroke="var(--tinte)" stroke-width="3.4"/>
    ${augenZu ? '<path d="M76 101q10 8 20 0M124 101q10 8 20 0" stroke="var(--tinte)" stroke-width="4" fill="none" stroke-linecap="round"/>' : '<circle cx="86" cy="100" r="6" fill="var(--tinte)"/><circle cx="134" cy="100" r="6" fill="var(--tinte)"/>'}
    <path d="M86 134q24 20 48 0" stroke="var(--tinte)" stroke-width="4.4" fill="none" stroke-linecap="round"/>`;
  const BEREIT = {
    stirn: () => gesicht(false) + HAND(80, 66, 6) + HAND(140, 66, 6, -1) + pfeil("M62 24H22M32 14L20 24l12 10") + pfeil("M158 24h40M188 14l12 10-12 10"),
    ohren: () => gesicht(false) + HAND(40, 130, -62) + HAND(180, 130, -62, -1) + pfeil("M22 80q10-14 26-10M198 80q-10-14-26-10"),
    augen: () => gesicht(true) + HAND(72, 104, -8) + HAND(148, 104, -8, -1) + pfeil("M62 24H22M32 14L20 24l12 10") + pfeil("M158 24h40M188 14l12 10-12 10"),
    platz: () => `<g stroke="var(--tinte)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M14 132h192M34 134v50M186 134v50" fill="none"/>
      <path d="M46 130l10-52h58l-8 52z" fill="var(--karte)"/><path d="M68 92h32M65 106h32" fill="none"/><path d="M134 130l38-62 14 9-38 62-17 7z" fill="#ffc42e"/></g>${pfeil("M86 34l16 16 32-34")}`,
  };
  function bereitModus(e, brett) {
    const K = brett.g[0].k; let i = 0;
    const M = {
      pfeile: true,
      steuer: () => `<span class="klt-zahl"></span><button class="knopf primaer klt-naechst" data-naechst>${I.weiter}Nächster Check</button>`,
      zeige(b) {
        const k = K[i];
        b.innerHTML = `<div class="kk-bereit"><svg class="kk-bunt" viewBox="0 0 220 190">${(BEREIT[k.t[0]] || BEREIT.platz)()}</svg><div><p>${esc(k.t[1])}</p><b>${esc(k.t[2])}</b></div></div>`;
        const z = $(".klt-zahl", S.el); if (z) z.textContent = `${i + 1} / ${K.length}`;
      },
      weiter(b, d = 1) { i = (i + d + K.length) % K.length; M.zeige(b); sprich(`${K[i].t[1]} ${K[i].t[2]}`); },
    };
    return M;
  }

  /* ---------- Eine Karte für alle Gruppen: welches Merkmal zählt heute? (- Merkmal | Ansage | Gruppengröße) ---------- */
  const MERKMAL = {
    Tier: '<path d="M22 40L18 14l22 12q10-3 20 0l22-12-4 26q8 10 8 22c0 16-16 28-36 28S14 78 14 62q0-12 8-22z" fill="#c98a4b"/><circle cx="37" cy="54" r="5" fill="#1e2633"/><circle cx="63" cy="54" r="5" fill="#1e2633"/><path d="M42 68h16l-8 9z" fill="#1e2633"/>',
    Zahl: '<rect x="12" y="12" width="76" height="76" rx="18" fill="#2d6cdf"/><text x="50" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="62" fill="#fff">7</text>',
    Farbe: '<circle cx="50" cy="31" r="23" fill="#e5484d"/><circle cx="30" cy="66" r="23" fill="#2d6cdf"/><circle cx="70" cy="66" r="23" fill="#f5c400"/>',
    Form: '<path d="M27 10L50 50H4z" fill="#46a758"/><rect x="54" y="14" width="38" height="38" fill="#8a4fd8"/><circle cx="50" cy="76" r="20" fill="#f76b15"/>',
  };
  function mehrModus(e, brett) {
    const K = brett.g[0].k; let i = -1;
    const M = {
      steuer: () => i >= 0 ? chip("data-alle", "Anderes Merkmal") : "",
      zeige(b) {
        b.innerHTML = i < 0 ? `<div class="kk-mehr"><h2>Was zählt heute?</h2><div>${K.map((k, n) => `<button data-merk="${n}">${svg(MERKMAL[k.t[0]] || "")}<b>${esc(k.t[0])}</b><span>${esc(k.t[2])}</span></button>`).join("")}</div></div>`
          : `<div class="kk-mehr eins">${svg(MERKMAL[K[i].t[0]] || "")}<h2>Heute zählt <em>${esc(K[i].t[1])}</em>.</h2><p>Findet euch ${esc(K[i].t[2])}.</p></div>`;
        $(".klt-unten", S.el).innerHTML = M.steuer(); $(".klt-unten", S.el).hidden = i < 0;
      },
      weiter() { }, taste() { return true; },
      klick(ev, b) {
        const m = ev.target.closest("[data-merk]"); if (m) { i = +m.dataset.merk; M.zeige(b); sprich(`Heute zählt ${K[i].t[1]}. Findet euch ${K[i].t[2]}.`); return true; }
        if (ev.target.closest("[data-alle]")) { i = -1; M.zeige(b); return true; }
      },
    };
    return M;
  }

  /* ---------- Kugellager: Bild der zwei Kreise, Frage, wer spricht; nur der Außenkreis rückt ---------- */
  function kugelModus(e, brett) {
    const G = brett.g; let gr = gewaehlt(e, G), i = 0, s = 0, dreh = 0, sek = lsGet("sprechzeit." + e.id, 60), uhr = null;
    const SCHRITT = [["innen", "Innenkreis erzählt.", "Der Außenkreis hört zu."], ["aussen", "Außenkreis ist dran.", "Sag zuerst, was du gehört hast. Dann erzähl selbst."], ["weiter", "Außenkreis: einen Platz nach links.", "Der Innenkreis bleibt sitzen. Begrüßt euch."]];
    const figuren = (r, kl, nach) => Array.from({ length: 8 }, (_, k) => `<g transform="rotate(${k * 45})"><g transform="translate(0 ${-r})"><path d="M-9 ${nach * 17}L0 ${nach * 30}L9 ${nach * 17}Z" class="${kl}"/><circle r="21" class="${kl}"/><text transform="rotate(${-k * 45 - (kl === "a" ? dreh * 45 : 0)})">${k + 1}</text></g></g>`).join("");
    const M = {
      pfeile: true,
      steuer: () => `<span class="kk-gr">${gruppenChips(G, gr)}</span>${takt("sek", [[30, "30 s"], [60, "1 Min."], [120, "2 Min."]], sek)}
        <button class="knopf primaer klt-naechst" data-naechst>${I.weiter}Weiter</button>`,
      zeige(b) {
        const [wer, titel, satz] = SCHRITT[s];
        b.innerHTML = `<div class="kk-kugel ${wer}"><svg class="kk-bunt" viewBox="-180 -180 360 360"><g class="aussen" style="transform:rotate(${(wer === "weiter" ? dreh - 1 : dreh) * 45}deg)">${figuren(142, "a", 1)}</g><g>${figuren(72, "i", -1)}</g>
          ${wer === "weiter" ? '<path d="M-20 -172A173 173 0 0 1 80 -154" class="pf"/><path d="M62 -173L84 -153L56 -146" class="pf"/>' : ""}</svg>
          <div class="kk-kugel-text"><small>${esc(titel)}</small><h2>${esc(G[gr].k[i].t[0])}</h2><p>${esc(satz)}</p><div class="klt-uhr" hidden></div></div></div>`;
        if (wer === "weiter") { const a = $(".aussen", b); a.getBoundingClientRect(); a.style.transform = `rotate(${dreh * 45}deg)`; }
        uhr?.malen($(".klt-uhr", b));
      },
      weiter(b, d = 1) {
        uhr?.stopp(); uhr = null;
        if (d > 0) { if (s === 2) { s = 0; i = (i + 1) % G[gr].k.length; } else { s++; if (s === 2) dreh++; } }
        else { if (s === 2) dreh--; if (s === 0) { if (!i && !dreh) return; i = (i - 1 + G[gr].k.length) % G[gr].k.length; s = 2; } else s--; }
        M.zeige(b);
        if (s < 2) { uhr = countdown(sek); uhr.start($(".klt-uhr", b)); }
        sprich(s === 0 ? G[gr].k[i].t[0] : SCHRITT[s][1]);
      },
      stopp() { uhr?.stopp(); },
      klick(ev, b) {
        const g = ev.target.closest("[data-gr]"); if (g) { gr = +g.dataset.gr; lsSet("gr." + e.id, gr); i = s = 0; uhr?.stopp(); uhr = null; $(".kk-gr", S.el).innerHTML = gruppenChips(G, gr); M.zeige(b); return true; }
        const z = ev.target.closest("[data-sek]"); if (z) { sek = +z.dataset.sek; lsSet("sprechzeit." + e.id, sek); $$("[data-sek]", S.el).forEach(x => x.classList.toggle("an", x === z)); uhr?.stopp(); uhr = null; M.zeige(b); if (s < 2) { uhr = countdown(sek); uhr.start($(".klt-uhr", b)); } return true; }
      },
    };
    return M;
  }

  /* ---------- Placemat: Ablauf und das Plakat mit 3 oder 4 Feldern ---------- */
  function plakatModus() {
    let n = lsGet("plakat", 4);
    const kind = (x, y, k) => `<g class="kind" transform="translate(${x} ${y})"><circle r="24"/><text>${k}</text></g>`;
    const feld = (x, y, t) => `<text class="t" x="${x}" y="${y}">${t}</text>`;
    const M = {
      steuer: () => takt("kinder", [[3, "3 Kinder"], [4, "4 Kinder"]], n),
      zeige(b) {
        const teile = n === 4
          ? `<path d="M200 60L330 165M680 60L550 165M200 440L330 335M680 440L550 335"/><rect class="mitte" x="330" y="165" width="220" height="170" rx="10"/>${feld(440, 115, "Feld 1")}${feld(615, 250, "Feld 2")}${feld(440, 390, "Feld 3")}${feld(265, 250, "Feld 4")}${kind(440, 26, 1)}${kind(716, 250, 2)}${kind(440, 474, 3)}${kind(164, 250, 4)}`
          : `<path d="M440 60V170M340 320L200 440M540 320L680 440"/><path class="mitte" d="M440 170L540 320H340Z"/>${feld(315, 190, "Feld 1")}${feld(565, 190, "Feld 2")}${feld(440, 390, "Feld 3")}${kind(164, 160, 1)}${kind(716, 160, 2)}${kind(440, 474, 3)}`;
        b.innerHTML = `<div class="kk-plakat"><svg class="kk-bunt" viewBox="130 0 620 500"><rect x="200" y="60" width="480" height="380" rx="12"/>${teile}${feld(440, n === 4 ? 258 : 285, "Gruppe")}</svg></div>`;
      },
      weiter() { }, taste() { return true; },
      klick(ev, b) { const k = ev.target.closest("[data-kinder]"); if (k) { n = +k.dataset.kinder; lsSet("plakat", n); $$("[data-kinder]", S.el).forEach(x => x.classList.toggle("an", x === k)); M.zeige(b); return true; } },
    };
    return M;
  }

  art("satzkarten", "Karten", satzModus);
  art("ablauf-plus", "Ablauf", ablaufPlus);
  art("placemat", "Ablauf", (e, br) => zweiModus(e, phasenModus({ ...e, brett: br }), plakatModus(), "Ablauf", "Plakat"));
  art("gegenstaende", "Gegenstände", dingeModus);
  art("hand", "Hand", handModus);
  art("zielscheibe", "Zielscheibe", zielModus);
  art("seil", "Seil", seilModus);
  art("wetter", "Wetter", (e, br) => br.g.length ? zweiModus(e, wetterModus(e), satzModus(e, br), "Wetter", "Starke Sätze") : wetterModus(e));
  art("sonne", "Sonne", sonneModus);
  art("daumen", "Fragen", daumenModus);
  art("drei", "3 – 2 – 1", dreiModus);
  art("woerter", "Tafel", woerterModus);
  art("checkliste", "Liste", checkModus);
  art("aemter", "Ämter", aemterModus);
  art("regelwoche", "Diese Woche", regelModus);
  art("leiter", "Leiter", leiterModus);
  art("bereit", "Check", bereitModus);
  art("merkmal", "Ansage", mehrModus);
  art("kugellager", "Kugellager", kugelModus);

  const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "css/kl-tafel-klasse.css";
  css.onload = () => { if (S.el) dispatchEvent(new Event("resize")); };   // schon Gezeichnetes mit den Styles neu einpassen
  document.head.append(css);
})();
