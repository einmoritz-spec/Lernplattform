/* Klassenwerkzeug Gruppen: Paare bis Fünfer oder feste Anzahl, Mischung zufällig / gemischt / ähnlich stark / Helfer-Paare / Paten-Paare.
   Regeln („nicht zusammen“, „zusammen“) haben Vorrang, danach die Mischung, dann „nicht wie letztes Mal“.
   Niveaus und Jahrgänge sind hier nie sichtbar (die Ansicht ist für die Kinder); eingestellt werden sie in der Klassenliste.
   Jahrgänge (nur bei gemischter Klasse mit Jahrgang je Kind, c.j): „Jahrgänge egal / gemischt / gleich“ und Paten-Paare (je ein älteres mit einem
   jüngeren Kind) – ein schwächerer Term als die Regeln. Plan: plan/JAHRGANG_PLAN.md, Etappe 3.
   Feste Einteilung (Klassenliste): ist sie eingeschaltet, ergibt „Zufällig“ immer genau diese Gruppen – mit derselben
   Animation, nur Reihenfolge der Gruppen und der Namen wechseln, damit es nach Zufall aussieht. */
(() => {
  const { $, $$, ic, esc, uid, einst, speichern, anwesend, klasse, niveau, ohneKlasse, FARBEN, FARB_RAND } = KL;
  const FARB_NAME = ["Blau", "Rot", "Grün", "Gelb", "Lila", "Türkis", "Rosa", "Oliv", "Orange", "Grau"];
  const TIERE = ["Igel", "Füchse", "Eulen", "Bienen", "Frösche", "Hasen", "Dachse", "Spechte", "Rehe", "Mäuse", "Biber", "Otter", "Störche", "Wölfe", "Schwäne"];
  const MISCH = [["zufall", "Zufällig", "ohne Niveaus"], ["gemischt", "Gemischt", "stärkere und schwächere Kinder in jeder Gruppe"],
    ["aehnlich", "Ähnlich stark", "Kinder mit ähnlichem Niveau zusammen"], ["helfer", "Helfer-Paare", "je ein stärkeres mit einem schwächeren Kind"],
    ["paten", "Paten-Paare", "je ein älteres mit einem jüngeren Kind"]];
  const JG = [["egal", "Egal"], ["gemischt", "Gemischt"], ["gleich", "Gleich"]];
  /* Würfel für „Neu bilden“: abgerundetes Quadrat mit fünf Augen */
  const WUERFEL = '<rect x="3.5" y="3.5" width="17" height="17" rx="4.2"/>' + [[8.4, 8.4], [15.6, 8.4], [12, 12], [8.4, 15.6], [15.6, 15.6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.55" fill="currentColor" stroke="none"/>`).join("");
  let el, warnungen = [], zieh = null;
  /* Rückgängig: die Einteilung vor „Neu bilden“, Verschieben oder einem festen Team (nur bis zum Neuladen) */
  const alte = [];
  const merkeAlte = k => { if (!k.aktuell?.gruppen?.length) return; alte.push({ kl: k.id, aktuell: structuredClone(k.aktuell), warnungen: [...warnungen] }); if (alte.length > 30) alte.shift(); };
  const hatAlte = k => alte.some(a => a.kl === k?.id);
  function zurueck() {
    const k = klasse(); if (!k || laeuft || !el) return;
    const i = alte.map(a => a.kl).lastIndexOf(k.id); if (i < 0) return;
    const [a] = alte.splice(i, 1); k.aktuell = a.aktuell; warnungen = a.warnungen; speichern(); zeichne();
  }
  const ZURUECK = "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3";
  const E = () => einst("gruppen", { art: "groesse", groesse: 4, anzahl: 6, rest: "gross", misch: "zufall", spalte: "allg", namen: "nummer", nichtWieder: true });
  /* Jahrgänge zählen nur bei gemischter Klasse, in der Kinder einen Jahrgang haben; sonst verhält sich alles wie vorher */
  const jgAktiv = (k = klasse()) => !!k && KL.jahrgaenge(k).length > 1 && (k.kinder || []).some(c => KL.jgZaehlt(c));
  const effektiv = (e, k) => { const x = { ...e }; if (!jgAktiv(k)) { x.jg = "egal"; if (x.misch === "paten") x.misch = "zufall"; } else if (!["egal", "gemischt", "gleich"].includes(x.jg)) x.jg = "egal"; return x; };

  /* ---------- Gruppengrößen ---------- */
  function groessen(n, e) {
    if (!n) return [];
    let g;
    if (e.art === "anzahl") g = Math.max(1, Math.min(e.anzahl, n));
    else { const s = e.groesse; g = Math.max(1, e.rest === "gross" ? Math.floor(n / s) : Math.ceil(n / s)); }
    const basis = Math.floor(n / g), extra = n % g;
    return Array.from({ length: g }, (_, i) => basis + (i < extra ? 1 : 0));
  }

  /* ---------- Bewertung einer Einteilung ---------- */
  function bewerter(kinder, k, e) {
    const idx = new Map(kinder.map((c, i) => [c.id, i]));
    const lv = kinder.map(c => niveau(c, e.spalte));
    const M = lv.reduce((a, b) => a + b, 0) / (lv.length || 1);
    const jg = kinder.map(c => KL.jgZaehlt(c)), paten = e.misch === "paten";
    const regeln = (k.regeln || []).map(r => [r.typ, idx.get(r.a), idx.get(r.b), r]).filter(r => r[1] != null && r[2] != null);
    // wer war zuletzt zusammen? (letzte Einteilung zählt stark, vorletzte schwach)
    const zuletzt = new Map();
    if (e.nichtWieder) (k.verlauf || []).slice(-2).forEach((v, vi) => v.forEach(gr => gr.forEach(a => gr.forEach(b => {
      if (a < b && idx.has(a) && idx.has(b)) { const key = idx.get(a) + "," + idx.get(b); zuletzt.set(key, (zuletzt.get(key) || 0) + (vi === (k.verlauf.slice(-2).length - 1) ? 3 : 1)); }
    }))));
    return (gruppe /* Index → Gruppe */, gruppen /* Listen von Indizes */) => {
      let c = 0;
      for (const [typ, a, b] of regeln) { const gleich = gruppe[a] === gruppe[b]; if (typ === "nein" ? gleich : !gleich) c += 1000; }
      for (const g of gruppen) {
        if (!g.length) continue;
        /* Jahrgänge (Kinder ohne Angabe zählen nicht): „gemischt“ bestraft Gruppen mit nur einem Jahrgang, „gleich“ jedes Kind außerhalb des häufigsten Jahrgangs;
           Paten-Paare: ein Paar aus demselben Jahrgang kostet mehr als eine einseitige Gruppe */
        if (e.jg !== "egal" || paten) {
          const js = g.map(i => jg[i]).filter(Boolean), zaehl = {}; js.forEach(x => { zaehl[x] = (zaehl[x] || 0) + 1; });
          const viele = Object.keys(zaehl).length, haupt = Math.max(0, ...Object.values(zaehl));
          if (paten) { if (g.length === 2 ? js.length === 2 && viele === 1 : js.length > 1 && viele === 1) c += g.length === 2 ? 12 : 6 * (js.length - 1); }
          else if (e.jg === "gemischt") { if (js.length > 1 && viele === 1) c += 6 * (js.length - 1); }
          else if (e.jg === "gleich") c += 6 * (js.length - haupt);
        }
        if (!paten) { // Paten-Paare achten nur auf den Jahrgang
          const l = g.map(i => lv[i]), m = l.reduce((x, y) => x + y, 0) / l.length;
          const sd = Math.sqrt(l.reduce((x, y) => x + (y - m) ** 2, 0) / l.length);
          if (e.misch === "gemischt" || (e.misch === "helfer" && g.length > 2)) c += (m - M) ** 2 * 6 * g.length + Math.max(0, 1.2 - sd) * 3;
          else if (e.misch === "aehnlich") c += l.reduce((x, y) => x + (y - m) ** 2, 0) * 3;
          else if (e.misch === "helfer") { const d = Math.max(...l) - Math.min(...l); c += (d - 2) ** 2 * 3; }
        }
        if (zuletzt.size) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
          const a = Math.min(g[i], g[j]), b = Math.max(g[i], g[j]); c += zuletzt.get(a + "," + b) || 0;
        }
      }
      return c;
    };
  }
  const mischen = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* Startaufteilung passend zur Mischung, danach Tauschsuche */
  function einteilen(kinder, k, e) {
    e = effektiv(e, k);
    const gr = groessen(kinder.length, e); if (!gr.length) return { gruppen: [], verletzt: [] };
    const lv = kinder.map(c => niveau(c, e.spalte)), jgw = kinder.map(c => KL.jgZaehlt(c) || 0);
    const kosten = bewerter(kinder, k, e);
    const start = () => {
      let ord = mischen(kinder.map((_, i) => i));
      if (e.misch === "paten") ord.sort((a, b) => jgw[b] - jgw[a]); // ältere zuerst, danach mit jüngeren gepaart
      else if (e.misch !== "zufall") ord.sort((a, b) => lv[b] - lv[a]); // stabil: Gleichstand bleibt zufällig
      const gruppen = gr.map(() => []);
      if (e.misch === "aehnlich") { let p = 0; gr.forEach((s, gi) => { for (let x = 0; x < s; x++) gruppen[gi].push(ord[p++]); }); }
      else if ((e.misch === "helfer" || e.misch === "paten") && gr.every(s => s <= 2)) { const h = Math.ceil(ord.length / 2); gr.forEach((s, gi) => { gruppen[gi].push(ord[gi]); if (s > 1) gruppen[gi].push(ord[gi + h]); }); }
      else if (e.misch === "zufall") { let p = 0; gr.forEach((s, gi) => { for (let x = 0; x < s; x++) gruppen[gi].push(ord[p++]); }); }
      else { // Schlangen-Verteilung: stark → schwach reihum hin und zurück
        let gi = 0, dir = 1;
        for (const i of ord) {
          let tries = 0; while (gruppen[gi].length >= gr[gi] && tries++ < gr.length * 2) { gi += dir; if (gi >= gr.length || gi < 0) { dir *= -1; gi += dir; } }
          gruppen[gi].push(i); gi += dir; if (gi >= gr.length || gi < 0) { dir *= -1; gi += dir; }
        }
      }
      return gruppen;
    };
    let best = null, bestK = Infinity;
    for (let neu = 0; neu < 6; neu++) {
      const gruppen = start(), gruppe = [];
      gruppen.forEach((g, gi) => g.forEach(i => gruppe[i] = gi));
      let akt = kosten(gruppe, gruppen), temp = 2;
      for (let it = 0; it < 6000 && akt > 0; it++) {
        const a = Math.floor(Math.random() * kinder.length), b = Math.floor(Math.random() * kinder.length);
        const ga = gruppe[a], gb = gruppe[b]; if (ga === gb) continue;
        const ia = gruppen[ga].indexOf(a), ib = gruppen[gb].indexOf(b);
        gruppen[ga][ia] = b; gruppen[gb][ib] = a; gruppe[a] = gb; gruppe[b] = ga;
        const neuK = kosten(gruppe, gruppen);
        if (neuK <= akt || Math.random() < Math.exp((akt - neuK) / temp)) akt = neuK;
        else { gruppen[ga][ia] = a; gruppen[gb][ib] = b; gruppe[a] = ga; gruppe[b] = gb; }
        temp *= .9993;
      }
      if (akt < bestK) { bestK = akt; best = gruppen.map(g => [...g]); }
      if (bestK < 1) break;
    }
    const gruppe = []; best.forEach((g, gi) => g.forEach(i => gruppe[i] = gi));
    const idx = new Map(kinder.map((c, i) => [c.id, i]));
    const verletzt = (k.regeln || []).filter(r => idx.has(r.a) && idx.has(r.b) && (r.typ === "nein" ? gruppe[idx.get(r.a)] === gruppe[idx.get(r.b)] : gruppe[idx.get(r.a)] !== gruppe[idx.get(r.b)]));
    // Bei „ähnlich stark“ nicht nach Stärke sortiert zeigen – die Reihenfolge verrät sonst die Niveaus
    return { gruppen: mischen(best.map(g => mischen(g.map(i => kinder[i].id)))), verletzt };
  }

  /* ---------- Feste Einteilung (aus der Klassenliste) ---------- */
  const festAn = k => !!(k.fest?.an && Object.values(k.fest.g || {}).some(Boolean));
  function festEinteilen(kinder, k) {
    const nach = new Map();
    const ohne = [];
    for (const c of kinder) { const g = k.fest.g?.[c.id]; if (g) { if (!nach.has(g)) nach.set(g, []); nach.get(g).push(c.id); } else ohne.push(c.id); }
    const gruppen = [...nach.values()];
    // Kinder ohne festgelegte Gruppe kommen in die jeweils kleinste Gruppe
    for (const id of mischen(ohne)) { if (!gruppen.length) { gruppen.push([id]); continue; } const min = Math.min(...gruppen.map(g => g.length)); mischen(gruppen.filter(g => g.length === min))[0].push(id); }
    return { gruppen: mischen(gruppen.map(g => mischen(g))), verletzt: [] };
  }

  /* ---------- Ansicht ---------- */
  function gruppenName(i, e) { const l = e.namen === "farbe" ? FARB_NAME : e.namen === "tier" ? TIERE : null; if (!l) return "Gruppe " + (i + 1); const r = Math.floor(i / l.length); return l[i % l.length] + (r ? " " + (r + 1) : ""); } // mehr Gruppen als Namen: „Blau 2“
  function merkenFuerVerlauf(k) {
    // eine Einteilung zählt für „nicht wie letztes Mal“, wenn sie mindestens 1 Minute stand
    if (k.aktuell && Date.now() - k.aktuell.zeit > 60e3 && !k.aktuell.gemerkt) { k.verlauf = [...(k.verlauf || []), k.aktuell.gruppen].slice(-5); k.aktuell.gemerkt = true; }
  }
  let taste = () => { };
  let laeuft = false;
  const warte = ms => new Promise(ok => setTimeout(ok, ms));
  const flugWeg = () => { document.querySelectorAll(".kw-g-flug").forEach(x => x.remove()); laeuft = false; };
  function bilden() {
    if (laeuft || !el) return;
    const k = klasse(); if (!k) return; merkenFuerVerlauf(k); merkeAlte(k);
    /* wo stehen die Namen jetzt (Liste oder alte Gruppen)? Von dort fliegen sie los */
    const quellen = new Map($$(".kw-g-raster [data-id], .kw-g-offen [data-id]", el).map(x => [x.dataset.id, { r: x.getBoundingClientRect(), fs: parseFloat(getComputedStyle(x).fontSize), text: x.firstChild?.textContent || x.textContent }]));
    const r = E().misch === "zufall" && festAn(k) ? festEinteilen(anwesend(k), k) : einteilen(anwesend(k), k, E());
    k.aktuell = { gruppen: r.gruppen, zeit: Date.now(), misch: E().misch };
    warnungen = r.verletzt; speichern();
    if (!quellen.size || matchMedia("(prefers-reduced-motion: reduce)").matches || !document.body.animate) { zeichne(true); return; }
    austeilen(quellen);
  }
  /* Animation (gut 2 s): Namen sammeln sich kurz als Stapel in der Mitte und werden dann in Runden ausgeteilt (jede Gruppe bekommt gleichzeitig ein Kind) */
  async function austeilen(quellen) {
    laeuft = true; const mein = el;
    const B = $(".kw-buehne", el).getBoundingClientRect(), mx = B.left + B.width / 2, my = B.top + B.height / 2;
    const pf = Math.max(15, Math.min(30, B.width / 26)), streu = Math.min(B.width * .3, 260), streuY = Math.min(B.height * .26, 170);
    const flug = new Map();
    [...quellen].forEach(([id, q], i) => {
      const d = document.createElement("div"); d.className = "kw-g-flug"; d.textContent = q.text;
      Object.assign(d.style, { left: q.r.left + "px", top: q.r.top + "px", width: q.r.width + "px", height: q.r.height + "px", fontSize: q.fs + "px" });
      document.body.append(d);
      const w = q.text.length * pf * .6 + 26, h = pf * 1.2 + 12;
      const ort = () => ({ left: mx - w / 2 + (Math.random() * 2 - 1) * streu + "px", top: my - h / 2 + (Math.random() * 2 - 1) * streuY + "px", width: w + "px", height: h + "px", fontSize: pf + "px", transform: `rotate(${(Math.random() * 44 - 22).toFixed(1)}deg)` });
      const start = { left: d.style.left, top: d.style.top, width: d.style.width, height: d.style.height, fontSize: d.style.fontSize, transform: "rotate(0deg)" };
      const ende = { ...ort(), left: mx - w / 2 + (Math.random() * 2 - 1) * streu * .35 + "px", top: my - h / 2 + (Math.random() * 2 - 1) * streuY * .35 + "px" };
      d.animate([start, ort(), ende], { duration: 560, delay: i * 5, easing: "cubic-bezier(.45,.05,.3,1)", fill: "both" });
      flug.set(id, { d, ende });
    });
    $(".kw-g-raster", el).classList.add("mischt");
    await warte(560 + quellen.size * 5 + 40);
    if (el !== mein || !el) { flugWeg(); return; }
    zeichne(false);
    const raster = $(".kw-g-raster", el); raster.classList.add("verteilt");
    const k = klasse(), gruppen = $$(".kw-g-karte", raster).map(karte => $$("li[data-id]", karte));
    const ziele = new Map(gruppen.flat().map(li => [li.dataset.id, { li, r: li.getBoundingClientRect(), fs: parseFloat(getComputedStyle(li).fontSize) }]));
    $$(".kw-g-karte", raster).forEach((karte, gi) => karte.animate([{ opacity: 0, transform: "scale(.88)" }, { opacity: 1, transform: "none" }], { duration: 240, delay: gi * 20, easing: "cubic-bezier(.2,1.3,.4,1)", fill: "backwards" }));
    /* reihum: erst jede Gruppe ihr erstes Kind, dann das zweite … */
    const reihe = []; const maxL = Math.max(0, ...gruppen.map(g => g.length));
    const runde = new Map();
    for (let j = 0; j < maxL; j++) gruppen.forEach((g, gi) => { if (g[j]) { reihe.push(g[j].dataset.id); runde.set(g[j].dataset.id, j + gi * .12); } });
    const takt = Math.min(190, 900 / Math.max(1, maxL)), vor = 120; // in Runden: alle Gruppen bekommen gleichzeitig ein Kind, Runde für Runde
    let offen = reihe.length;
    const fertig = () => { if (--offen <= 0) { raster.classList.remove("verteilt"); flugWeg(); } };
    reihe.forEach((id, i) => {
      const z = ziele.get(id), f = flug.get(id);
      const an = () => { z.li.classList.add("da"); f?.d.remove(); fertig(); };
      const wann = vor + runde.get(id) * takt;
      if (!f) { setTimeout(an, wann); return; }
      flug.delete(id);
      const a = f.d.animate([f.ende, { left: z.r.left + "px", top: z.r.top + "px", width: z.r.width + "px", height: z.r.height + "px", fontSize: z.fs + "px", transform: "rotate(0deg)" }],
        { duration: 400, delay: wann, easing: "cubic-bezier(.3,1.2,.45,1)", fill: "both" });
      f.d.style.zIndex = 96 + i;
      a.onfinish = an; a.oncancel = fertig;
    });
    flug.forEach(f => f.d.remove()); // wer nicht mehr dabei ist
    if (!reihe.length) { raster.classList.remove("verteilt"); flugWeg(); }
  }
  function zeichne(neu) {
    const k = klasse();
    if (!k || !k.kinder.length) { ohneKlasse(el, "Für Gruppen braucht es eine Klassenliste.", "gruppen"); return; }
    const e = E(), name = new Map(k.kinder.map(c => [c.id, c])), da = new Set(anwesend(k).map(c => c.id));
    /* gezeigt werden nur Anwesende; „roh“ merkt sich die Nummer der gespeicherten Gruppe, damit Fehlende beim Verschieben ihre Gruppe behalten */
    const roh = (k.aktuell?.gruppen || []).map((g, nr) => ({ nr, g: g.filter(id => name.has(id) && da.has(id)) })).filter(x => x.g.length), gruppen = roh.map(x => x.g);
    const drin = new Set(gruppen.flat()), offen = gruppen.length ? anwesend(k).filter(c => !drin.has(c.id)) : []; // später gekommen oder neu in der Klasse
    const spalten = k.spalten || [{ id: "allg", name: "Allgemein" }];
    const regelText = r => `${esc(name.get(r.a)?.name)} ${r.typ === "nein" ? "nicht mit" : "mit"} ${esc(name.get(r.b)?.name)}`;
    const n = gruppen.length, maxG = Math.max(1, ...gruppen.map(g => g.length));
    el.innerHTML = `<div class="kw-werk kw-gruppen">
      <div class="kw-buehne">
      ${warnungen.length ? `<div class="kw-g-warn">${ic("M12 3l10 18H2zM12 10v5M12 18v.1")}Nicht einzuhalten: ${warnungen.map(regelText).join(" · ")}</div>` : ""}
      ${offen.length ? `<div class="kw-g-offen"><b>Noch ohne Gruppe</b>${offen.map(c => `<span data-id="${esc(c.id)}" data-tip="Antippen: in die kleinste Gruppe">${esc(c.name)}</span>`).join("")}</div>` : ""}
      <div class="kw-g-raster ${neu ? "neu" : ""} ${n ? "" : "leer"}" style="--n:${n};--max:${maxG}">${gruppen.map((g, gi) => {
        return `<div class="kw-g-karte" data-g="${gi}" style="--gf:${FARBEN[gi % FARBEN.length]};--gr:${FARB_RAND[gi % FARB_RAND.length]};--d:${gi * 60}ms">
          <div class="kw-g-kopf"><b>${esc(gruppenName(gi, e))}</b></div>
          <ul>${g.map(id => `<li data-id="${id}">${esc(name.get(id).name)}</li>`).join("")}</ul></div>`;
      }).join("") || `<div class="kw-g-pool"><div class="kw-z-stand">${da.size} Kinder<button class="kw-z-da" id="kwGDa" data-tip="Wer fehlt heute? (a)">${k.kinder.length - da.size ? `${k.kinder.length - da.size} fehlen` : "alle da"}</button></div>
          <div class="kw-g-namen">${anwesend(k).map(c => `<span data-id="${esc(c.id)}">${esc(c.name)}</span>`).join("")}</div></div>`}</div>
      </div>
      <div class="kw-dock">
        <div class="kw-seg" id="kwGArt">${[2, 3, 4, 5].map(s => `<button data-s="${s}" class="${e.art === "groesse" && e.groesse === s ? "an" : ""}">${["", "", "Paare", "Dreier", "Vierer", "Fünfer"][s]}</button>`).join("")}<button data-s="anz" class="${e.art === "anzahl" ? "an" : ""}">${e.art === "anzahl" ? `<span class="kw-g-anz"><i data-d="-1">−</i>${e.anzahl} Gruppen<i data-d="1">+</i></span>` : "Anzahl"}</button></div>
        ${n ? `<button class="kw-knopf haupt gross wuerfel" id="kwGLos" data-tip="Neu bilden" aria-label="Neu bilden">${ic(WUERFEL)}</button>` : `<button class="kw-knopf haupt gross" id="kwGLos">Gruppen bilden</button>`}
        <div class="kw-dock-gruppe">
          ${n && hatAlte(k) ? `<button class="kw-rund" id="kwGZurueck" data-tip="Rückgängig (Strg+Z)" aria-label="Rückgängig">${ic(ZURUECK)}</button>` : ""}
          <button class="kw-rund" id="kwGTeams" data-tip="Feste Teams">${ic("M6 3h12v18l-6-4-6 4z")}</button>
          <button class="kw-rund leise" id="kwGMehr" data-tip="Einstellungen">${ic(KL.ICON_EINST)}</button>
        </div>
      </div>
    </div>`;
    /* Gruppen gleichmäßig auf Reihen verteilen (nie eine einzelne Gruppe allein in der letzten Reihe) */
    const raster = $(".kw-g-raster", el);
    if (n) {
      const maxS = Math.max(1, Math.floor(raster.clientWidth / (innerWidth < 600 ? 150 : 210)));
      /* Schriftgröße so wählen, dass die Gruppen die Bühne gut füllen (Höhe und längster Name) */
      const buehne = $(".kw-buehne", el), andere = [...buehne.children].filter(x => x !== raster).reduce((a, x) => a + x.offsetHeight + 12, 0);
      const luecke = parseFloat(getComputedStyle(raster).rowGap) || 16;
      const laengster = Math.max(2.4, ...gruppen.flat().map(id => KL.namenBreite(name.get(id)?.name || "")));
      const masse = reihen => {
        const spalten = Math.ceil(n / reihen), hoehe = (buehne.clientHeight - andere - luecke * (reihen - 1)) / reihen, breite = (raster.clientWidth - luecke * (spalten - 1)) / spalten;
        return { spalten, fb: (breite - 46) / laengster, fh: (hoehe - 20) / (maxG * 1.72 + 1.9) }; // 46: Ränder von Karte und Namensschild
      };
      let reihen = Math.ceil(n / Math.min(n, maxS)), m = masse(reihen);
      /* wird ein langer Name zu klein, lieber eine Reihe mehr, solange die Schrift dadurch wächst */
      for (let r = reihen + 1; m.fb < 24 && r <= n; r++) { const x = masse(r); if (Math.min(x.fb, x.fh) > Math.min(m.fb, m.fh)) { m = x; reihen = r; } }
      raster.style.gridTemplateColumns = `repeat(${m.spalten}, minmax(0, 1fr))`;
      const fs = Math.max(16, Math.min(64, m.fh, m.fb));
      if (!document.fonts.check("700 20px Andika")) document.fonts.load("700 20px Andika").then(l => { if (l.length) neuLayout(); }, () => { }); // erst mit der richtigen Schrift passt die Messung
      raster.style.setProperty("--fs", fs.toFixed(1) + "px");
    }
    /* Namensliste vor dem Bilden: Schrift so groß, wie der Platz es hergibt */
    const pool = $(".kw-g-namen", el);
    if (pool) {
      const b = $(".kw-buehne", el), l = anwesend(k), zeichen = l.reduce((a, c) => a + c.name.length * .6 + 2.2, 0) || 1;
      pool.style.setProperty("--pf", Math.max(17, Math.min(58, Math.sqrt(b.clientWidth * Math.max(120, b.clientHeight - 60) * .42 / (zeichen * 2.1)))).toFixed(1) + "px");
    }
    $("#kwGDa", el)?.addEventListener("click", () => KL.anwesenheit());
    $("#kwGLos", el).onclick = bilden;
    $("#kwGZurueck", el)?.addEventListener("click", zurueck);
    $("#kwGStart", el)?.addEventListener("click", bilden);
    $("#kwGArt", el).onclick = ev => {
      const d = ev.target.closest("[data-d]"); if (d) { e.anzahl = Math.max(2, Math.min(15, e.anzahl + +d.dataset.d)); speichern(); zeichne(); return; }
      const b = ev.target.closest("button"); if (!b) return;
      if (b.dataset.s === "anz") e.art = "anzahl"; else { e.art = "groesse"; e.groesse = +b.dataset.s; }
      if ((e.misch === "helfer" || e.misch === "paten") && !(e.art === "groesse" && e.groesse === 2)) e.misch = "gemischt";
      speichern(); zeichne();
    };
    $("#kwGMehr", el).onclick = ev => KL.pop(ev.currentTarget, `
      <div class="kw-pop-titel">Gruppen</div>
      <div class="kw-pop-zeile"><span>Mischung</span><div class="kw-seg klein" data-k="misch">${MISCH.filter(([m]) => (m !== "helfer" && m !== "paten") || (e.art === "groesse" && e.groesse === 2 && (m !== "paten" || jgAktiv(k)))).map(([m, t, tip]) => `<button data-v="${m}" data-tip="${tip}" class="${e.misch === m ? "an" : ""}">${t}</button>`).join("")}</div></div>
      ${jgAktiv(k) ? `<div class="kw-pop-zeile"><span>Jahrgänge</span><div class="kw-seg klein" data-k="jg">${JG.map(([m, t]) => `<button data-v="${m}" class="${(E().jg || "egal") === m ? "an" : ""}">${t}</button>`).join("")}</div></div>` : ""}
      <div class="kw-pop-zeile"><span>Rest</span><div class="kw-seg klein" data-k="rest"><button data-v="gross" class="${e.rest === "gross" ? "an" : ""}">größere Gruppen</button><button data-v="klein" class="${e.rest === "klein" ? "an" : ""}">kleinere Gruppen</button></div></div>
      <div class="kw-pop-zeile"><span>Namen</span><div class="kw-seg klein" data-k="namen"><button data-v="nummer" class="${e.namen === "nummer" ? "an" : ""}">Nummern</button><button data-v="farbe" class="${e.namen === "farbe" ? "an" : ""}">Farben</button><button data-v="tier" class="${e.namen === "tier" ? "an" : ""}">Tiere</button></div></div>
      ${spalten.length > 1 ? `<div class="kw-pop-zeile"><span>Niveau nach</span><div class="kw-seg klein" data-k="spalte">${spalten.map(s => `<button data-v="${esc(s.id)}" class="${e.spalte === s.id ? "an" : ""}">${esc(s.name)}</button>`).join("")}</div></div>` : ""}
      <label class="kw-pop-schalter"><input type="checkbox" ${e.nichtWieder ? "checked" : ""} data-k="nichtWieder"><span></span>Nicht wie letztes Mal</label>
      <button class="kw-pop-eintrag" data-tun="kopieren">${ic("M8 8h12v12H8zM4 16V4h12")}Gruppen kopieren</button>`, p => {
      p.onclick = ev2 => {
        const b = ev2.target.closest(".kw-seg button");
        if (b) { e[b.parentElement.dataset.k] = b.dataset.v; speichern(); zeichne(); $$("button", b.parentElement).forEach(x => x.classList.toggle("an", x === b)); }
        if (ev2.target.closest("[data-tun=kopieren]")) {
          const k2 = ev2.target.closest("[data-tun]"), text = gruppen.map((g, gi) => gruppenName(gi, e) + ": " + g.map(id => name.get(id).name).join(", ")).join("\n");
          const sag = ok => { k2.innerHTML = ic(ok ? "M5 12l5 5 9-10" : "M6 6l12 12M18 6L6 18") + (ok ? "Kopiert" : "Kopieren nicht erlaubt"); };
          (navigator.clipboard?.writeText(text) || Promise.reject()).then(() => sag(true), () => sag(false));
        }
      };
      p.onchange = ev2 => { if (ev2.target.dataset.k) { e[ev2.target.dataset.k] = ev2.target.checked; speichern(); } };
    });
    $("#kwGTeams", el).onclick = ev => KL.pop(ev.currentTarget, `
      <div class="kw-pop-titel">Feste Teams</div>
      ${(k.teams || []).map(t => `<div class="kw-pop-team"><button class="kw-pop-eintrag" data-laden="${esc(t.id)}">${esc(t.name)}<small>${t.gruppen.length} Gruppen</small></button><button class="kw-mini" data-loeschen="${esc(t.id)}" data-tip="Löschen">${ic("M6 6l12 12M18 6L6 18")}</button></div>`).join("") || `<div class="kw-pop-leer">Noch keine</div>`}
      ${gruppen.length ? `<div class="kw-pop-neu"><input placeholder="Name, z. B. Lesetandems" id="kwTeamName"><button class="kw-knopf haupt" data-sichern>Sichern</button></div>` : ""}`, p => {
      p.onclick = ev2 => {
        const l = ev2.target.closest("[data-laden]"), x = ev2.target.closest("[data-loeschen]");
        if (l) { const t = k.teams.find(t => t.id === l.dataset.laden); merkenFuerVerlauf(k); merkeAlte(k); k.aktuell = { gruppen: structuredClone(t.gruppen), zeit: Date.now(), misch: "fest" }; warnungen = []; speichern(); p.remove(); zeichne(true); }
        if (x) { k.teams = k.teams.filter(t => t.id !== x.dataset.loeschen); speichern(); x.closest(".kw-pop-team").remove(); }
        if (ev2.target.closest("[data-sichern]")) {
          const nm = $("#kwTeamName", p).value.trim() || "Teams " + new Date().toLocaleDateString("de-DE");
          k.teams = [...(k.teams || []), { id: uid(), name: nm, gruppen: structuredClone(gruppen) }]; speichern(); p.remove();
        }
      };
      $("#kwTeamName", p)?.addEventListener("keydown", ev2 => { if (ev2.key === "Enter") $("[data-sichern]", p).click(); });
    });
    /* Namen per Ziehen in eine andere Gruppe setzen (Maus und Finger) */
    $$(".kw-g-karte li, .kw-g-offen span", el).forEach(li => li.onpointerdown = ev => {
      ev.preventDefault();
      const r = li.getBoundingClientRect(), geist = li.cloneNode(true);
      geist.className = "kw-g-geist"; geist.style.width = r.width + "px"; document.body.append(geist);
      const setze = e2 => { geist.style.left = (e2.clientX - r.width / 2) + "px"; geist.style.top = (e2.clientY - r.height / 2) + "px"; };
      setze(ev); li.classList.add("weg");
      zieh = { id: li.dataset.id, von: +(li.closest(".kw-g-karte")?.dataset.g ?? -1) };
      const ziel = e2 => document.elementsFromPoint(e2.clientX, e2.clientY).find(x => x.classList?.contains("kw-g-karte"));
      const mv = e2 => { setze(e2); $$(".kw-g-karte", el).forEach(c => c.classList.toggle("ziel", c === ziel(e2))); };
      const up = e2 => {
        removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); geist.remove();
        const ab = e2.type === "pointercancel", z = ab ? null : ziel(e2); let nach = z ? +z.dataset.g : zieh.von;
        if (!ab && zieh.von < 0 && Math.hypot(e2.clientX - ev.clientX, e2.clientY - ev.clientY) < 8) nach = gruppen.reduce((m, g, i) => g.length < gruppen[m].length ? i : m, 0);
        if (nach !== zieh.von) {
          merkeAlte(k); k.aktuell.gruppen = k.aktuell.gruppen.map((g, nr) => { const r = g.filter(id => id !== zieh.id); return nr === roh[nach].nr ? [...r, zieh.id] : r; }).filter(g => g.length); speichern();
        }
        zieh = null; zeichne();
      };
      addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
    });
  }

  let layoutT = 0;
  const neuLayout = () => { clearTimeout(layoutT); layoutT = setTimeout(() => { if (el && !zieh && !document.querySelector(".kw-pop")) zeichne(); }, 180); };
  KL.werkzeug("gruppen", {
    name: "Gruppen", ic: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    tasten: [["Leertaste", "Gruppen bilden"], ["Strg+Z", "Rückgängig"]],
    zeige(seite) {
      flugWeg(); el = seite; warnungen = []; zeichne(); addEventListener("resize", neuLayout);
      document.removeEventListener("keydown", taste);
      taste = ev => {
        if (ev.key.toLowerCase() === "z" && (ev.ctrlKey || ev.metaKey) && !ev.shiftKey && KL.tastenFuer("gruppen") && !KL.stift?.an && !ev.target.matches("input, textarea, select, [contenteditable]")) { ev.preventDefault(); zurueck(); return; }
        if (ev.key === " " && KL.tastenFuer("gruppen") && !ev.target.matches("input, textarea, select, [contenteditable]") && klasse()?.kinder.length) { ev.preventDefault(); bilden(); } };
      document.addEventListener("keydown", taste);
    },
    weg() { const k = klasse(); if (k) { merkenFuerVerlauf(k); speichern(); } el = null; flugWeg(); removeEventListener("resize", neuLayout); document.removeEventListener("keydown", taste); },
  });
  KL.einteilen = einteilen; // für Tests
})();
