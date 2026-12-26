/* Tafel-Werkzeuge des Klassenlebens: Spiele mit Teams, Feldern und Rateaufgaben (Fußballquiz, Punktequiz, Käsekästchen, Bingo, Würfel, Formen, Körper, Diktat, Lesetexte …).
   Anmeldung und Hilfen: js/kl-tafel.js (KLTafel.art, KLTafel.H). */
(() => {
  const { $, $$, esc, lsGet, lsSet, zufall, ohneWdh, I, S, sprich, einpassen, start, countdown } = KLTafel.H, art = KLTafel.art;

  const G = KLTafel.H;
  const F = () => KLFig.F;
  const mischen = l => { l = [...l]; for (let n = l.length - 1; n > 0; n--) { const r = Math.floor(Math.random() * (n + 1)); [l[n], l[r]] = [l[r], l[n]]; } return l; };
  const chips = (attr, werte, an) => `<span class="klt-takte">${werte.map(([w, n]) => `<button class="klt-chip${String(w) === String(an) ? " an" : ""}" data-${attr}="${esc(w)}">${esc(n)}</button>`).join("")}</span>`;
  const haupt = (attr, text) => `<button class="knopf primaer klt-naechst" data-${attr}>${I.weiter}${text}</button>`;
  const leiste = html => { const u = $(".klt-unten", S.el); if (u) { u.innerHTML = html; u.hidden = !html.trim(); } };
  const TEAMFARBEN = ["#d9363e", "#2563c9", "#2f9e44", "#b96a00"];
  /* Text einpassen und nachziehen, wenn sich der Platz ändert (Leiste, Drehen) oder die Schrift fertig geladen ist */
  const passe = (box, min, max) => { const f = () => { if (box.isConnected) einpassen(box, min, max); }; f(); new ResizeObserver(f).observe(box); document.fonts?.ready.then(f); };
  /* Namen ändern: kleines Fenster mit einem Feld je Team (Enter = speichern) */
  function namenFragen(namen, fertig) {
    $(".klt-frage", S.el)?.remove();
    const f = document.createElement("div"); f.className = "klt-frage";
    f.innerHTML = `<div class="klt-frage-box" role="dialog" aria-label="Namen"><h3>Namen</h3>${namen.map((n, i) => `<input class="kls-name" style="--t:${TEAMFARBEN[i]}" value="${esc(n)}" maxlength="18" autocomplete="off" spellcheck="false">`).join("")}
      <div><button class="klt-chip" data-nein>Abbrechen</button><button class="knopf primaer" data-ja>Speichern</button></div></div>`;
    f.ja = () => { const neu = $$("input", f).map((x, i) => x.value.trim() || namen[i]); f.remove(); fertig(neu); };
    f.onclick = ev => { ev.stopPropagation(); if (ev.target.closest("[data-ja]")) f.ja(); else if (ev.target.closest("[data-nein]")) f.remove(); };
    f.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Enter") { ev.preventDefault(); f.ja(); } if (ev.key === "Escape") f.remove(); };
    S.el.append(f); $("input", f).select();
  }
  /* Karten eines Eintrags: Gruppen aus „### Tafel“, dazu eigene */
  const gruppenVon = (e, brett) => {
    const eigen = lsGet("eigen." + e.id, []).map(z => ({ t: String(z).split("|").map(x => x.trim()) })).filter(k => k.t[0]);
    return [...brett.g, ...(eigen.length ? [{ n: "Eigene", k: eigen }] : [])];
  };

  /* ================= Fußballquiz ================= */
  const BALL = `<g><circle r="30" fill="#fff" stroke="#1e2633" stroke-width="4"/><path d="M0 -11L10.5 -3.4L6.5 9H-6.5L-10.5 -3.4Z" fill="#1e2633"/><path d="M0 -11V-29M10.5 -3.4L27.5 -9M6.5 9L17 24M-6.5 9L-17 24M-10.5 -3.4L-27.5 -9" stroke="#1e2633" stroke-width="3.5" fill="none"/></g>`;
  const FELDX = [70, 214, 357, 500, 643, 786, 930];
  function fussball(e, brett) {
    const key = "fussball." + e.id;
    let z = Object.assign({ namen: ["1. FC Wand", "1. FC Fenster"], tore: [0, 0], pos: 3, weg: [] }, lsGet(key, {}));
    let gruppe = lsGet("gruppe." + e.id, ""), stapel = [], frageI = -1, offen = false, auf = false, jubel = -1, t = 0, buehne;
    const gruppen = () => gruppenVon(e, brett);
    const g = () => gruppen().find(x => x.n === gruppe) || gruppen()[0];
    const sichern = () => lsSet(key, z);
    const neuerStapel = () => { stapel = mischen(g()?.k || []); frageI = -1; };
    neuerStapel();
    const feld = () => `<svg class="kls-platz" viewBox="0 0 1000 480" preserveAspectRatio="xMidYMid meet">
      <rect x="40" y="20" width="920" height="440" rx="14" fill="#3f9c55"/>
      ${[0, 2, 4].map(i => `<rect x="${40 + i * 153.33}" y="20" width="153.33" height="440" fill="#ffffff" opacity=".07"/>`).join("")}
      <g fill="none" stroke="#fff" stroke-width="5" opacity=".9"><rect x="55" y="35" width="890" height="410"/><path d="M500 35V445"/><circle cx="500" cy="240" r="85"/>
        <rect x="55" y="130" width="120" height="220"/><rect x="825" y="130" width="120" height="220"/></g>
      <rect x="6" y="160" width="49" height="160" rx="6" fill="${TEAMFARBEN[0]}" opacity=".9"/><rect x="945" y="160" width="49" height="160" rx="6" fill="${TEAMFARBEN[1]}" opacity=".9"/>
      <path d="M6 193H55M6 227H55M6 260H55M6 293H55M22 160V320M38 160V320M945 193H994M945 227H994M945 260H994M945 293H994M961 160V320M977 160V320" stroke="#fff" stroke-width="2" opacity=".6"/>
      ${FELDX.map((x, i) => i > 0 && i < 6 ? `<circle cx="${x}" cy="240" r="13" fill="#fff" opacity=".85"/>` : "").join("")}
      <g class="kls-ball" style="transform:translate(${FELDX[z.pos]}px,240px)">${BALL}</g></svg>`;
    const team = i => `<button class="kls-team" data-team="${i}" style="--t:${TEAMFARBEN[i]}" aria-label="${esc(z.namen[i])} hat richtig geantwortet">
      <span class="n">${esc(z.namen[i])}</span><b>${z.tore[i]}</b><small>${i ? "← richtig" : "richtig →"}</small></button>`;
    const frageHtml = () => {
      if (!g()) return "";
      if (!offen) return `<div class="kls-frage"><button class="klt-chip kls-knopf" data-fragezeigen>Frage zeigen</button></div>`;
      const k = stapel[frageI];
      return `<div class="kls-frage offen"><div class="t"><span class="q">${esc(k.t[0])}</span>${k.t[1] ? `<span class="a${auf ? " auf" : ""}">${esc(k.t[1])}</span>` : ""}</div>
        ${k.t[1] && !auf ? `<button class="klt-chip kls-knopf" data-loesung>Lösung</button>` : `<button class="klt-chip kls-knopf" data-fragezeigen>Nächste Frage</button>`}</div>`;
    };
    const M = {
      steuer: () => `${chips("gruppe", gruppen().map(x => [x.n, x.n]), g()?.n)}<button class="klt-k" data-eigene data-tip="Eigene Fragen schreiben">${I.stift}</button>
        <button class="klt-chip" data-namen>Namen</button><button class="klt-chip" data-undo>Rückgängig</button><button class="klt-chip" data-neustart>Neues Spiel</button>`,
      zeige(b) {
        buehne = b;
        b.innerHTML = `<div class="kls kls-fb"><div class="kls-stand">${team(0)}<i>:</i>${team(1)}</div><div class="kls-feld">${feld()}${jubel >= 0 ? `<div class="kls-tor" style="--t:${TEAMFARBEN[jubel]}" data-anstoss><b>TOR!</b><span>${esc(z.namen[jubel])}</span></div>` : ""}</div>${frageHtml()}</div>`;
      },
      naechste(b) { if (!g()) return; frageI++; if (frageI >= stapel.length) { neuerStapel(); frageI = 0; } offen = true; auf = false; M.zeige(b); sprich(stapel[frageI].t[0]); },
      anstoss(b) { clearTimeout(t); jubel = -1; z.pos = 3; sichern(); M.zeige(b); },
      tipp(i, b) {
        if (jubel >= 0) return;
        z.weg.push([z.pos, z.tore[0], z.tore[1]]); if (z.weg.length > 60) z.weg.shift();
        const alt = z.pos; z.pos += i ? -1 : 1;
        const tor = z.pos >= 6 || z.pos <= 0;
        if (tor) z.tore[i]++;
        sichern(); offen = false; auf = false; M.zeige(b);
        /* Ball vom alten Feld aus rollen lassen */
        const ball = $(".kls-ball", b); ball.style.transition = "none"; ball.style.transform = `translate(${FELDX[alt]}px,240px)`; ball.getBoundingClientRect(); ball.style.transition = ""; ball.style.transform = `translate(${FELDX[z.pos]}px,240px)`;
        if (tor) t = setTimeout(() => { jubel = i; M.zeige(b); sprich("Tor!"); window.KL?.gong?.(); t = setTimeout(() => M.anstoss(b), 3500); }, 650);
      },
      weiter(b) { if (jubel >= 0) M.anstoss(b); else if (offen && !auf && stapel[frageI]?.t[1]) { auf = true; M.zeige(b); } else M.naechste(b); },
      taste(k, b) { M.weiter(b); return true; },
      stopp() { clearTimeout(t); if (z.pos >= 6 || z.pos <= 0) { z.pos = 3; sichern(); } },
      klick(ev, b) {
        const x = s => ev.target.closest(s);
        if (x("[data-team]")) { M.tipp(+x("[data-team]").dataset.team, b); return true; }
        if (x("[data-anstoss]")) { M.anstoss(b); return true; }
        if (x("[data-fragezeigen]")) { M.naechste(b); return true; }
        if (x("[data-loesung]")) { auf = true; M.zeige(b); return true; }
        if (x("[data-gruppe]")) { gruppe = x("[data-gruppe]").dataset.gruppe; lsSet("gruppe." + e.id, gruppe); offen = false; neuerStapel(); leiste(M.steuer()); M.zeige(b); return true; }
        if (x("[data-eigene]")) { G.schreiben(e, "Wie viel ist 6 · 7? | 42\nWie heißt unser Schulhund? | Bruno", () => { gruppe = lsGet("eigen." + e.id, []).length ? "Eigene" : ""; lsSet("gruppe." + e.id, gruppe); offen = false; neuerStapel(); leiste(M.steuer()); M.zeige(b); }); return true; }
        if (x("[data-namen]")) { namenFragen(z.namen, n => { z.namen = n; sichern(); M.zeige(b); }); return true; }
        if (x("[data-undo]")) { clearTimeout(t); jubel = -1; const v = z.weg.pop(); if (v) { z.pos = v[0]; z.tore = [v[1], v[2]]; sichern(); } M.zeige(b); return true; }
        if (x("[data-neustart]")) { G.frage("Neues Spiel?", "Spielstand und Ball werden zurückgesetzt.", "Neues Spiel", () => { clearTimeout(t); jubel = -1; z = { namen: z.namen, tore: [0, 0], pos: 3, weg: [] }; sichern(); offen = false; neuerStapel(); M.zeige(b); }); return true; }
      },
    };
    return M;
  }
  art("fussballquiz", "Spielfeld", fussball);

  /* ================= Punktequiz ================= */
  /* Gruppen „Runde: Thema“ mit je drei Karten (10, 20, 30 Punkte). Eigene Zeilen: „Thema | Frage | Lösung“. */
  function punktequiz(e, brett) {
    const key = "punkte." + e.id;
    const runden = () => {
      const r = new Map();
      const dazu = (runde, thema, k) => { if (!r.has(runde)) r.set(runde, new Map()); const t = r.get(runde); if (!t.has(thema)) t.set(thema, []); if (t.get(thema).length < 3) t.get(thema).push(k); };
      for (const g of brett.g) { const [a, b] = g.n.split(":").map(x => x.trim()); for (const k of g.k) dazu(a, b || a, k.t); }
      for (const z of lsGet("eigen." + e.id, [])) { const [thema, q, a] = String(z).split("|").map(x => x.trim()); if (q) dazu("Eigene", thema, [q, a || ""]); }
      return r;
    };
    let z = Object.assign({ runde: "", anzahl: 2, namen: ["Team 1", "Team 2", "Team 3", "Team 4"], punkte: [0, 0, 0, 0], weg: {}, dran: 0, verlauf: [] }, lsGet(key, {}));
    let offen = null, auf = false;
    const R = () => runden();
    const runde = () => R().has(z.runde) ? z.runde : [...R().keys()][0];
    const themen = () => [...(R().get(runde()) || new Map())].slice(0, 5);
    const sichern = () => lsSet(key, z);
    const nr = (t, i) => runde() + "/" + t + "/" + i;
    const merken = () => { z.verlauf.push(JSON.stringify([z.punkte, z.weg, z.dran])); if (z.verlauf.length > 50) z.verlauf.shift(); };
    const stand = (tipp) => `<div class="kls-teams">${z.namen.slice(0, z.anzahl).map((n, i) => `<button class="kls-pt${i === z.dran && !tipp ? " dran" : ""}" style="--t:${TEAMFARBEN[i]}" data-${tipp ? "gibt" : "dran"}="${i}"><span>${esc(n)}</span><b>${tipp ? "+" + tipp : z.punkte[i]}</b></button>`).join("")}${tipp ? `<button class="kls-pt kein" data-gibt="-1"><span>Niemand</span><b>0</b></button>` : ""}</div>`;
    const M = {
      steuer: () => `${R().size > 1 ? chips("runde", [...R().keys()].map(x => [x, x]), runde()) : ""}${chips("anzahl", [[2, "2 Teams"], [3, "3"], [4, "4"]], z.anzahl)}
        <button class="klt-k" data-eigene data-tip="Eigene Fragen schreiben">${I.stift}</button><button class="klt-chip" data-namen>Namen</button><button class="klt-chip" data-undo>Rückgängig</button><button class="klt-chip" data-neustart>Neues Spiel</button>`,
      zeige(b) {
        const T = themen();
        if (offen) {
          const [thema, i] = offen, k = T.find(x => x[0] === thema)?.[1][i];
          if (!k) { offen = null; return M.zeige(b); }
          b.innerHTML = `<div class="kls kls-pq offen"><small>${esc(thema)} · ${(i + 1) * 10}</small>
            <div class="kls-gross"><div class="klt-fit"><b>${esc(k[0])}</b><span class="a${auf ? " auf" : ""}">${esc(k[1] || "")}</span></div></div>
            ${auf || !k[1] ? stand((i + 1) * 10) : `<div class="kls-zwei"><button class="klt-chip kls-knopf" data-zu>Zurück</button><button class="kls-haupt" data-loesung>Lösung</button></div>`}</div>`;
          passe($(".kls-gross", b), 18, 72); return;
        }
        const alle = T.every(([t, k]) => k.every((_, i) => z.weg[nr(t, i)] != null));
        const best = Math.max(...z.punkte.slice(0, z.anzahl));
        b.innerHTML = `<div class="kls kls-pq"><div class="kls-raster" style="--n:${T.length}">
          ${T.map(([t, k], s) => `<h3 style="grid-column:${s + 1}">${esc(t)}</h3>` + [0, 1, 2].map(i => { const w = z.weg[nr(t, i)];
            return !k[i] ? "" : `<button style="grid-column:${s + 1};grid-row:${i + 2}${w != null && w >= 0 ? `;--t:${TEAMFARBEN[w]}` : ""}" class="${w != null ? "weg" + (w >= 0 ? " team" : "") : ""}" data-feld="${s},${i}">${(i + 1) * 10}</button>`; }).join("")).join("")}</div>
          ${alle ? `<p class="kls-sieg">${esc(z.namen.slice(0, z.anzahl).filter((_, i) => z.punkte[i] === best).join(" und "))} ${z.punkte.slice(0, z.anzahl).filter(p => p === best).length > 1 ? "gewinnen" : "gewinnt"}!</p>` : ""}
          ${stand(0)}</div>`;
      },
      taste(k, b) { if (offen && !auf) { auf = true; M.zeige(b); } return true; },
      klick(ev, b) {
        const x = s => ev.target.closest(s);
        const f = x("[data-feld]");
        if (f) { const [s, i] = f.dataset.feld.split(",").map(Number), t = themen()[s][0]; if (z.weg[nr(t, i)] != null) return true; offen = [t, i]; auf = false; M.zeige(b); sprich(themen()[s][1][i][0]); return true; }
        if (x("[data-loesung]")) { auf = true; M.zeige(b); return true; }
        if (x("[data-zu]")) { offen = null; M.zeige(b); return true; }
        const gi = x("[data-gibt]");
        if (gi && offen) { const i = +gi.dataset.gibt, [t, n] = offen; merken(); if (i >= 0) z.punkte[i] += (n + 1) * 10; z.weg[nr(t, n)] = i; z.dran = (z.dran + 1) % z.anzahl; sichern(); offen = null; M.zeige(b); return true; }
        if (x("[data-dran]")) { z.dran = +x("[data-dran]").dataset.dran; sichern(); M.zeige(b); return true; }
        if (x("[data-runde]")) { z.runde = x("[data-runde]").dataset.runde; offen = null; sichern(); leiste(M.steuer()); M.zeige(b); return true; }
        if (x("[data-anzahl]")) { z.anzahl = +x("[data-anzahl]").dataset.anzahl; z.dran %= z.anzahl; sichern(); leiste(M.steuer()); M.zeige(b); return true; }
        if (x("[data-namen]")) { namenFragen(z.namen.slice(0, z.anzahl), n => { z.namen.splice(0, n.length, ...n); sichern(); M.zeige(b); }); return true; }
        if (x("[data-undo]")) { if (offen) offen = null; else { const v = z.verlauf.pop(); if (v) { [z.punkte, z.weg, z.dran] = JSON.parse(v); z.dran %= z.anzahl; sichern(); } } M.zeige(b); return true; }
        if (x("[data-neustart]")) { G.frage("Neues Spiel?", "Alle Felder werden wieder frei, die Punkte stehen auf 0.", "Neues Spiel", () => { Object.assign(z, { punkte: [0, 0, 0, 0], weg: {}, dran: 0, verlauf: [] }); offen = null; sichern(); M.zeige(b); }); return true; }
        if (x("[data-eigene]")) { G.schreiben(e, "Wasser | Wie heißt gefrorenes Wasser? | Eis\nWasser | Bei wie viel Grad gefriert es? | 0 Grad\nWasser | Wie heißt Wasser als Gas? | Wasserdampf\n(je Thema drei Zeilen: 10, 20, 30 Punkte)", () => {
          const l = lsGet("eigen." + e.id, []).filter(y => !y.startsWith("(")); lsSet("eigen." + e.id, l); if (l.length) z.runde = "Eigene"; offen = null; sichern(); leiste(M.steuer()); M.zeige(b); }); return true; }
      },
    };
    return M;
  }
  art("punktequiz", "Quizwand", punktequiz);

  /* ================= Käsekästchen ================= */
  function kaesekaestchen(e) {
    const key = "kaese." + e.id, GROESSEN = { klein: [3, 3], mittel: [5, 4], gross: [7, 5] };
    let z = Object.assign({ g: "mittel", namen: ["Rot", "Blau"], zuege: [] }, lsGet(key, {}));
    const sichern = () => lsSet(key, z);
    /* Zustand aus den Zügen neu berechnen: Striche „h x y“ (oben am Kästchen x,y) bzw. „v x y“ (links davon) */
    function stand() {
      const [W, H] = GROESSEN[z.g] || GROESSEN.mittel, strich = new Map(), feld = {}, punkte = [0, 0];
      let dran = 0;
      const zu = (x, y) => strich.has(`h ${x} ${y}`) && strich.has(`h ${x} ${y + 1}`) && strich.has(`v ${x} ${y}`) && strich.has(`v ${x + 1} ${y}`);
      for (const s of z.zuege) {
        if (strich.has(s)) continue;
        strich.set(s, dran);
        let neu = 0;
        for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (feld[x + "," + y] == null && zu(x, y)) { feld[x + "," + y] = dran; punkte[dran]++; neu++; }
        if (!neu) dran = 1 - dran;
      }
      return { W, H, strich, feld, punkte, dran, ende: punkte[0] + punkte[1] === W * H };
    }
    const M = {
      steuer: () => `${chips("groesse", [["klein", "3 × 3"], ["mittel", "5 × 4"], ["gross", "7 × 5"]], z.g)}<button class="klt-chip" data-namen>Namen</button><button class="klt-chip" data-undo>Rückgängig</button><button class="klt-chip" data-neustart>Neues Spiel</button>`,
      zeige(b) {
        const s = stand(), { W, H } = s, C = 100, R = 18;
        const linie = (k, x1, y1, x2, y2) => { const w = s.strich.get(k);
          return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${w == null ? "frei" : "voll"}${k === z.zuege[z.zuege.length - 1] ? " neu" : ""}"${w == null ? "" : ` style="--t:${TEAMFARBEN[w]}"`}/>`; };
        let felder = "", striche = "", treffer = "", punkte = "";
        for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) { const w = s.feld[x + "," + y];
          if (w != null) felder += `<rect x="${x * C + 5}" y="${y * C + 5}" width="${C - 10}" height="${C - 10}" rx="10" fill="${TEAMFARBEN[w]}" opacity=".85"/><text x="${x * C + 50}" y="${y * C + 66}">${esc(z.namen[w][0].toUpperCase())}</text>`; }
        /* Trefferfläche je Strich: die Raute zwischen seinen Enden und den beiden Kästchenmitten – zusammen lückenlos und ohne Überlappung */
        const raute = (k, p) => s.strich.has(k) ? "" : `<polygon points="${p}" data-strich="${k}"/>`;
        for (let x = 0; x <= W; x++) for (let y = 0; y <= H; y++) {
          if (x < W) { striche += linie(`h ${x} ${y}`, x * C, y * C, (x + 1) * C, y * C); treffer += raute(`h ${x} ${y}`, `${x * C},${y * C} ${x * C + 50},${y * C - 50} ${(x + 1) * C},${y * C} ${x * C + 50},${y * C + 50}`); }
          if (y < H) { striche += linie(`v ${x} ${y}`, x * C, y * C, x * C, (y + 1) * C); treffer += raute(`v ${x} ${y}`, `${x * C},${y * C} ${x * C + 50},${y * C + 50} ${x * C},${(y + 1) * C} ${x * C - 50},${y * C + 50}`); }
          punkte += `<circle cx="${x * C}" cy="${y * C}" r="9"/>`;
        }
        const sieger = s.punkte[0] === s.punkte[1] ? "Unentschieden!" : `${z.namen[s.punkte[0] > s.punkte[1] ? 0 : 1]} gewinnt!`;
        const seite = i => `<div class="kls-kk-team${!s.ende && s.dran === i ? " dran" : ""}" style="--t:${TEAMFARBEN[i]}"><span>${esc(z.namen[i])}</span><b>${s.punkte[i]}</b><small>${!s.ende && s.dran === i ? "ist dran" : "&nbsp;"}</small></div>`;
        b.innerHTML = `<div class="kls kls-kk">${seite(0)}<div class="kls-kk-brett"><svg viewBox="${-R * 3} ${-R * 3} ${W * C + R * 6} ${H * C + R * 6}" preserveAspectRatio="xMidYMid meet">
          <g class="felder">${felder}</g><g class="striche">${striche}</g><g class="treffer">${treffer}</g><g class="punkte">${punkte}</g></svg>${s.ende ? `<p class="kls-sieg">${esc(sieger)}</p>` : ""}</div>${seite(1)}</div>`;
      },
      taste() { return true; },
      klick(ev, b) {
        const x = q => ev.target.closest(q);
        const s = x("[data-strich]");
        if (s) { z.zuege.push(s.dataset.strich); sichern(); M.zeige(b); return true; }
        const gr = x("[data-groesse]");
        if (gr) { const wechsel = () => { z.g = gr.dataset.groesse; z.zuege = []; sichern(); leiste(M.steuer()); M.zeige(b); };
          if (gr.dataset.groesse !== z.g) { if (z.zuege.length && !stand().ende) G.frage("Größe ändern?", "Das laufende Spiel wird beendet.", "Neu beginnen", wechsel); else wechsel(); } return true; }
        if (x("[data-namen]")) { namenFragen(z.namen, n => { z.namen = n; sichern(); M.zeige(b); }); return true; }
        if (x("[data-undo]")) { z.zuege.pop(); sichern(); M.zeige(b); return true; }
        if (x("[data-neustart]")) { const neu = () => { z.zuege = []; sichern(); M.zeige(b); }; if (z.zuege.length && !stand().ende) G.frage("Neues Spiel?", "Alle Striche werden gelöscht.", "Neues Spiel", neu); else neu(); return true; }
      },
    };
    return M;
  }
  art("kaesekaestchen", "Spielfeld", kaesekaestchen);

  /* ================= Bingo ================= */
  const zz = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const BINGO = {
    "Bis 20": { zahlen: () => Array.from({ length: 20 }, (_, i) => i + 1), aufgabe: r => { const l = []; if (r >= 2) { const a = zz(1, r - 1); l.push(`${a} + ${r - a}`); } if (r <= 19) { const c = zz(1, 20 - r); l.push(`${r + c} − ${c}`); } return zufall(l); } },
    "Bis 100": { zahlen: () => mischen(Array.from({ length: 89 }, (_, i) => i + 11)).slice(0, 24), aufgabe: r => { if (r <= 95 && Math.random() < .5) { const c = zz(5, Math.min(40, 100 - r)); return `${r + c} − ${c}`; } const a = zz(5, r - 5); return `${a} + ${r - a}`; } },
    "Einmaleins": { zahlen: () => mischen([...new Set(Array.from({ length: 81 }, (_, i) => (2 + Math.floor(i / 9)) * (2 + i % 9)))]).slice(0, 24),
      aufgabe: r => { const l = []; for (let a = 2; a <= 10; a++) if (r % a === 0 && r / a >= 2 && r / a <= 10) l.push(`${a} · ${r / a}`); return zufall(l); } },
  };
  function bingo(e, brett) {
    const key = "bingo." + e.id;
    const wortGruppen = () => gruppenVon(e, brett).filter(g => g.k.filter(k => k.t[1]).length >= 16);
    const arten = () => [...Object.keys(BINGO), ...wortGruppen().map(g => g.n)];
    let z = lsGet(key, null);
    const sichern = () => lsSet(key, z);
    function neu(a) {
      if (!arten().includes(a)) a = arten()[0];
      let karten;   // je Feld: Ergebnis (w) und Aufgabe (f)
      if (BINGO[a]) karten = BINGO[a].zahlen().map(r => ({ w: String(r), f: BINGO[a].aufgabe(r) }));
      else karten = mischen(wortGruppen().find(g => g.n === a).k.filter(k => k.t[1])).slice(0, 24).map(k => ({ w: k.t[1], f: k.t[0] }));
      const zahl = !!BINGO[a];
      z = { a, zahl, wahl: karten.map(k => k.w).sort((x, y) => zahl ? x - y : x.localeCompare(y, "de")), folge: mischen(karten), i: -1, auf: false, pruefen: false };
      sichern();
    }
    if (!z || !arten().includes(z.a) || !Array.isArray(z.folge)) neu(z?.a);
    const gefallen = () => z.folge.slice(0, z.i + (z.auf ? 1 : 0)).map(k => k.w);
    const gitter = an => `<div class="kls-zahlen${z.zahl ? "" : " woerter"}" style="--s:${z.wahl.length > 20 ? 6 : 5}">${z.wahl.map(w => `<span class="${an && an.includes(w) ? "an" : ""}">${esc(w)}</span>`).join("")}</div>`;
    const M = {
      steuer: () => `${chips("bart", arten().map(x => [x, x]), z.a)}<button class="klt-k" data-eigene data-tip="Eigene Wortpaare schreiben">${I.stift}</button>
        <button class="klt-chip" data-neustart>Neues Spiel</button>${z.i >= 0 ? `<button class="klt-chip" data-pruefen>${z.pruefen ? "Zur Aufgabe" : "Nachprüfen"}</button>` : ""}
        ${z.i < 0 ? haupt("los", "Erste Aufgabe") : haupt("los", z.auf || z.pruefen ? "Nächste Aufgabe" : "Lösung")}`,
      zeige(b) {
        if (z.i < 0) b.innerHTML = `<div class="kls kls-bingo"><h2>Such dir <em>16</em> ${z.zahl ? "Zahlen" : "Wörter"} aus.</h2>${gitter()}<button class="kls-haupt" data-los>${I.play}Alle fertig?</button></div>`;
        else if (z.pruefen) b.innerHTML = `<div class="kls kls-bingo"><h2>Schon dran gewesen</h2>${gitter(gefallen())}</div>`;
        else { const k = z.folge[z.i];
          b.innerHTML = `<div class="kls kls-bingo auf-"><small>${z.i + 1} / ${z.folge.length}${z.zahl ? "" : " · Kreuze das Gegenteil an"}</small><div class="kls-gross"><div class="klt-fit"><b>${esc(k.f)}</b><span class="a${z.auf ? " auf" : ""}">${z.zahl ? "= " : ""}${esc(k.w)}</span></div></div>
            <button class="kls-haupt" data-los>${z.auf ? (z.i + 1 >= z.folge.length ? "Alle Aufgaben waren dran" : "Nächste Aufgabe") : "Lösung"}</button></div>`;
          if (z.pruefen) return; passe($(".kls-gross", b), 24, z.zahl ? 190 : 120); }
      },
      weiter(b) {
        if (z.pruefen) { z.pruefen = false; }
        else if (z.i < 0) z.i = 0;
        else if (!z.auf) z.auf = true;
        else if (z.i + 1 < z.folge.length) { z.i++; z.auf = false; } else z.pruefen = true;
        sichern(); leiste(M.steuer()); M.zeige(b);
        if (z.i >= 0 && !z.auf && !z.pruefen) sprich(z.folge[z.i].f.replace("·", "mal").replace("−", "minus"));
      },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const x = q => ev.target.closest(q);
        const frisch = (a) => { neu(a); leiste(M.steuer()); M.zeige(b); };
        const mitFrage = f => { if (z.i > 0) G.frage("Neues Spiel?", "Die laufende Runde wird beendet.", "Neues Spiel", f); else f(); };
        if (x("[data-los]")) { M.weiter(b); return true; }
        if (x("[data-pruefen]")) { z.pruefen = !z.pruefen; sichern(); leiste(M.steuer()); M.zeige(b); return true; }
        if (x("[data-bart]")) { const a = x("[data-bart]").dataset.bart; if (a !== z.a) mitFrage(() => frisch(a)); return true; }
        if (x("[data-neustart]")) { mitFrage(() => frisch(z.a)); return true; }
        if (x("[data-eigene]")) { G.schreiben(e, "Wort | was angekreuzt wird\ngroß | klein\nHund | Welpe\n(mindestens 16 Paare)", () => { const l = lsGet("eigen." + e.id, []).filter(y => !y.startsWith("(")); lsSet("eigen." + e.id, l); frisch(l.filter(y => y.includes("|")).length >= 16 ? "Eigene" : z.a); }); return true; }
      },
    };
    return M;
  }
  art("bingo", "Bingo", bingo);

  /* ================= Würfel (Bewegungs-Aufgabe oder Gruppengröße) ================= */
  const AUGEN = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const wuerfelSvg = n => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="20" class="w"/>${AUGEN[n].map(p => `<circle cx="${25 + 25 * (p % 3)}" cy="${25 + 25 * Math.floor(p / 3)}" r="9"/>`).join("")}</svg>`;
  const TUN = () => { const f = F(); return [["{n}-mal hüpfen", f.abc.D], ["{n}-mal klatschen", f.klatschen], ["{n}-mal in die Knie gehen", f.abc.A], ["{n} Hampelmänner", f.abc.S], ["{n}-mal stampfen", f.abc.Q],
    ["{n}-mal schnipsen", f.schnipsen], ["{n}-mal in die Luft boxen", f.abc.H], ["{n}-mal zwinkern", f.regel.auge], ["{n} Sekunden auf einem Bein stehen", f.abc.U]]; };
  const KIND = `<svg viewBox="0 0 40 70"><circle cx="20" cy="12" r="10"/><path d="M20 25c-9 0-14 6-14 14v9h6v19h6V50h4v17h6V48h6v-9c0-8-5-14-14-14z"/></svg>`;
  function wuerfel(e, brett) {
    const gruppen = brett.o.art === "gruppen";
    let max = lsGet("wmax." + e.id, 6), n = 0, tun = null, t = 0, laeuft = false, ohne = lsGet("wohne." + e.id, false);
    const M = {
      steuer: () => `${chips("max", [[3, "bis 3"], [4, "bis 4"], [6, "bis 6"]], max)}${gruppen ? "" : `<button class="klt-chip${ohne ? " an" : ""}" data-ohne>Nur Würfel</button>`}${haupt("wurf", "Würfeln")}`,
      zeige(b) {
        const text = !n || laeuft ? "" : gruppen ? `<b>${n} Kinder</b><span>gehen zusammen.</span><div class="kls-kinder">${KIND.repeat(n)}</div>`
          : ohne ? "" : `<b>${esc(tun[0].replace("{n}-mal", n === 1 ? "Einmal" : n + "-mal").replace("{n} Hampelmänner", n === 1 ? "1 Hampelmann" : n + " Hampelmänner").replace("{n} Sekunden", n === 1 ? "1 Sekunde" : n + " Sekunden"))}</b><i>${tun[1]}</i>`;
        b.innerHTML = `<div class="kls kls-w${text ? " mit" : ""}"><button class="kls-wuerfel${laeuft ? " rollt" : ""}" data-wurf aria-label="Würfeln">${wuerfelSvg(n || 5)}</button>${text ? `<div class="kls-wtext">${text}</div>` : !n ? `<p>Antippen zum Würfeln</p>` : ""}</div>`;
      },
      weiter(b) {
        if (laeuft) return; laeuft = true;
        const min = gruppen ? 2 : 1; let k = 0;
        const schritt = () => {
          n = zz(min, max);
          if (++k < 9) { M.zeige(b); t = setTimeout(schritt, 70 + k * 10); return; }
          laeuft = false; { const l = TUN(); tun = ohneWdh(l, l.find(x => x[0] === tun?.[0])); } M.zeige(b);
          sprich(gruppen ? `${n} Kinder` : String(n));
        };
        schritt();
      },
      stopp() { clearTimeout(t); laeuft = false; },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const x = q => ev.target.closest(q);
        if (x("[data-wurf]")) { M.weiter(b); return true; }
        if (x("[data-max]")) { max = +x("[data-max]").dataset.max; lsSet("wmax." + e.id, max); n = 0; leiste(M.steuer()); M.zeige(b); return true; }
        if (x("[data-ohne]")) { ohne = !ohne; lsSet("wohne." + e.id, ohne); leiste(M.steuer()); M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("spielwuerfel", "Würfel", wuerfel);

  /* ================= Reise zu den Formen ================= */
  const vieleck = p => `<polygon points="${p}"/>`;
  const FORMEN = {
    Dreieck: ["50,8 94,86 6,86", "12,14 88,86 12,86", "4,70 96,70 34,22", "30,10 78,90 8,74"].map(vieleck),
    Viereck: ["14,14 86,14 86,86 14,86", "4,26 96,26 96,74 4,74", "30,8 70,8 70,92 30,92", "22,22 92,30 80,82 8,70"].map(vieleck),
    Kreis: ['<circle cx="50" cy="50" r="42"/>'],
  };
  function formen(e) {
    let form = null, zeichnung = "", wort = lsGet("nurwort." + e.id, false);
    const M = {
      steuer: () => `<button class="klt-chip${wort ? " an" : ""}" data-nurwort>Nur das Wort</button>${haupt("stopp", form ? "Weiter tanzen" : "Stopp – Form zeigen")}`,
      zeige(b) {
        b.innerHTML = form ? `<button class="kls kls-form f-${form}" data-stopp>${wort ? "" : `<svg viewBox="0 0 100 100">${zeichnung}</svg>`}<b>${form}</b></button>`
          : `<button class="kls kls-form musik" data-stopp>${F().regel.musik}<b>Tanzt um die Formen!</b></button>`;
      },
      weiter(b) { if (form) form = null; else { form = ohneWdh(Object.keys(FORMEN), M.alt); M.alt = form; zeichnung = zufall(FORMEN[form]); sprich(form); } leiste(M.steuer()); M.zeige(b); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        if (ev.target.closest("[data-stopp]")) { M.weiter(b); return true; }
        if (ev.target.closest("[data-nurwort]")) { wort = !wort; lsSet("nurwort." + e.id, wort); leiste(M.steuer()); M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("formen-reise", "Formen", formen);

  /* ================= Körper-Suche ================= */
  const kf = d => `<path class="fl" d="${d}"/>`, kk = d => `<path d="${d}"/>`, kv = d => `<path class="verdeckt" d="${d}"/>`;
  const KOERPER = {
    Kugel: ["die Kugel", "zur Kugel", `<circle class="fl" cx="50" cy="50" r="40"/>${kk("M10 50C10 63 90 63 90 50")}${kv("M10 50C10 37 90 37 90 50")}<ellipse class="licht" cx="36" cy="32" rx="10" ry="6" transform="rotate(-35 36 32)"/>`],
    Würfel: ["der Würfel", "zum Würfel", kf("M16 32H68V84H16Z") + kf("M16 32L32 16H84L68 32Z") + kf("M68 32L84 16V68L68 84Z") + kv("M32 16V68H84M32 68L16 84")],
    Quader: ["der Quader", "zum Quader", kf("M5 42H75V80H5Z") + kf("M5 42L25 24H95L75 42Z") + kf("M75 42L95 24V62L75 80Z") + kv("M25 24V62H95M25 62L5 80")],
    Zylinder: ["der Zylinder", "zum Zylinder", kf("M20 22V78C20 93 80 93 80 78V22") + `<ellipse class="fl" cx="50" cy="22" rx="30" ry="11"/>` + kv("M20 78C20 64 80 64 80 78")],
    Kegel: ["der Kegel", "zum Kegel", kf("M50 8L18 78C18 93 82 93 82 78Z") + kv("M18 78C18 64 82 64 82 78")],
    Pyramide: ["die Pyramide", "zur Pyramide", kf("M50 10L10 78H68Z") + kf("M50 10L68 78L92 60Z") + kv("M10 78L34 60H92M34 60L50 10")],
  };
  const koerperSvg = k => `<svg class="kls-k" viewBox="0 0 100 100">${KOERPER[k][2]}</svg>`;
  const EIGENSCHAFT = [["kann rollen", ["Kugel", "Zylinder", "Kegel"]], ["kann nicht rollen", ["Würfel", "Quader", "Pyramide"]], ["hat eine Spitze", ["Kegel", "Pyramide"]],
    ["hat 8 Ecken", ["Würfel", "Quader"]], ["hat 6 Flächen", ["Würfel", "Quader"]], ["hat keine Ecken und keine Kanten", ["Kugel"]], ["hat Kreise als Flächen", ["Zylinder", "Kegel"]],
    ["hat nur Quadrate als Flächen", ["Würfel"]], ["hat Dreiecke als Flächen", ["Pyramide"]], ["hat 5 Ecken", ["Pyramide"]]];
  const WEGE = ["Lauf", "Hüpf", "Schleich", "Geh rückwärts", "Geh auf Zehenspitzen"];
  function koerper(e) {
    let da = lsGet("koerper." + e.id, null); if (!Array.isArray(da) || !da.every(k => KOERPER[k]) || da.length < 2) da = ["Kugel", "Würfel", "Quader", "Zylinder", "Kegel"];
    let art_ = lsGet("kart." + e.id, "bild"), ruf = null, auf = false;
    const neu = () => {
      if (art_ === "eigenschaft") { const l = EIGENSCHAFT.map(([t, k]) => [t, k.filter(x => da.includes(x))]).filter(x => x[1].length && x[1].length < da.length);
        ruf = ohneWdh(l.length ? l : [["kann rollen", ["Kugel"]]], l.find(x => x[0] === ruf?.[0])); }
      else { const k = ohneWdh(da, ruf?.[1]?.[0]); ruf = [ohneWdh(WEGE, ruf?.[0]) + " " + KOERPER[k][1] + "!", [k]]; }
      auf = false;
    };
    const M = {
      steuer: () => `${chips("kart", [["bild", "Name und Bild"], ["name", "Nur Name"], ["eigenschaft", "Eigenschaft"]], art_)}
        <span class="klt-takte">${Object.keys(KOERPER).map(k => `<button class="klt-chip${da.includes(k) ? " an" : ""}" data-da="${k}" data-tip="Liegt bei uns">${k}</button>`).join("")}</span>${haupt("naechst", "Nächstes Kind")}`,
      zeige(b) {
        if (!ruf) { b.innerHTML = `<div class="kls kls-koe start"><div class="reihe">${da.map(k => `<figure>${koerperSvg(k)}<figcaption>${k}</figcaption></figure>`).join("")}</div><button class="kls-haupt" data-naechst>${I.play}Erste Aufgabe</button></div>`; return; }
        if (art_ === "eigenschaft") b.innerHTML = `<div class="kls kls-koe"><small>Lauf zu einem Körper, der …</small><h2>${esc(ruf[0])}.</h2>
          ${auf ? `<div class="reihe">${ruf[1].map(k => `<figure>${koerperSvg(k)}<figcaption>${k}</figcaption></figure>`).join("")}</div>` : `<button class="klt-chip kls-knopf" data-kauf>Welche passen?</button>`}</div>`;
        else b.innerHTML = `<div class="kls kls-koe"><h2>${esc(ruf[0])}</h2>${art_ === "bild" || auf ? `<div class="reihe eins"><figure>${koerperSvg(ruf[1][0])}</figure></div>` : `<button class="klt-chip kls-knopf" data-kauf>Bild zeigen</button>`}</div>`;
      },
      weiter(b) { neu(); M.zeige(b); sprich(art_ === "eigenschaft" ? "Lauf zu einem Körper, der " + ruf[0] : ruf[0]); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const x = q => ev.target.closest(q);
        if (x("[data-kauf]")) { auf = true; M.zeige(b); return true; }
        if (x("[data-kart]")) { art_ = x("[data-kart]").dataset.kart; lsSet("kart." + e.id, art_); ruf = null; leiste(M.steuer()); M.zeige(b); return true; }
        if (x("[data-da]")) { const k = x("[data-da]").dataset.da; const l = da.includes(k) ? da.filter(y => y !== k) : Object.keys(KOERPER).filter(y => y === k || da.includes(y)); if (l.length >= 2) { da = l; lsSet("koerper." + e.id, da); ruf = null; leiste(M.steuer()); M.zeige(b); } return true; }
      },
    };
    return M;
  }
  art("koerper", "Körper", koerper);

  /* ================= Formen-Diktat: Satz für Satz, am Ende das Kontrollbild ================= */
  const R_ = "#d9363e", B_ = "#2563c9", N_ = "#2f9e44", Y_ = "#e8a800";
  const re = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" fill="${c}"/>`;
  const kr = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" fill="${c}"/>`;
  const dr = (p, c) => `<polygon points="${p}" stroke="${c}" fill="${c}"/>`;
  const DIKTATE = [
    ["Das Haus", [["Male in die Mitte ein großes blaues Viereck.", re(60, 90, 100, 100, B_)],
      ["Setze oben auf das Viereck ein rotes Dreieck.", dr("60,90 160,90 110,35", R_)],
      ["Male unten in das Viereck ein kleines grünes Viereck.", re(95, 148, 30, 42, N_)],
      ["Male oben rechts neben das Dreieck einen gelben Kreis.", kr(188, 40, 20, Y_)]]],
    ["Das Schiff", [["Male unten ein langes, flaches grünes Viereck.", re(35, 135, 150, 35, N_)],
      ["Setze oben auf das Viereck ein großes rotes Dreieck.", dr("65,135 155,135 110,45", R_)],
      ["Male oben links neben das Dreieck einen gelben Kreis.", kr(40, 40, 20, Y_)],
      ["Male unter das Viereck drei kleine blaue Kreise nebeneinander.", kr(60, 190, 11, B_) + kr(110, 190, 11, B_) + kr(160, 190, 11, B_)]]],
    ["Der Roboter", [["Male in die Mitte ein großes blaues Viereck.", re(70, 88, 80, 80, B_)],
      ["Setze oben auf das blaue Viereck ein kleineres grünes Viereck.", re(83, 38, 54, 50, N_)],
      ["Male in das grüne Viereck zwei rote Kreise nebeneinander.", kr(98, 60, 7, R_) + kr(122, 60, 7, R_)],
      ["Setze oben auf das grüne Viereck ein gelbes Dreieck.", dr("85,38 135,38 110,8", Y_)],
      ["Male unten an das blaue Viereck zwei schmale rote Vierecke: eines links, eines rechts.", re(78, 168, 18, 42, R_) + re(124, 168, 18, 42, R_)]]],
    ["Das Gesicht", [["Male in die Mitte einen großen gelben Kreis.", kr(110, 115, 75, Y_)],
      ["Male oben in den Kreis zwei kleine blaue Kreise nebeneinander.", kr(85, 87, 11, B_) + kr(135, 87, 11, B_)],
      ["Male in die Mitte des Kreises ein kleines grünes Dreieck.", dr("98,128 122,128 110,104", N_)],
      ["Male darunter, noch im Kreis, ein langes schmales rotes Viereck.", re(80, 148, 60, 14, R_)],
      ["Setze oben auf den Kreis ein rotes Dreieck.", dr("82,45 138,45 110,6", R_)],
      ["Male links und rechts außen an den Kreis je ein kleines grünes Viereck.", re(11, 103, 24, 24, N_) + re(185, 103, 24, 24, N_)]]],
  ];
  const diktatBild = (d, bis) => `<svg viewBox="0 0 220 220" class="kls-kreide">${DIKTATE[d][1].slice(0, bis).map(x => x[1]).join("")}</svg>`;
  function diktat(e) {
    let d = 0, i = -1, bild_ = 0;   // bild_: 0 Sätze, 1 Kontrollbild
    const M = {
      pfeile: true,
      steuer: () => `${chips("d", DIKTATE.map((x, k) => [k, x[0]]), d)}${i >= 0 ? `<button class="klt-chip" data-kontrolle>${bild_ ? "Zum Satz" : "Kontrollbild"}</button>` : ""}<span class="klt-zahl">${i >= 0 && !bild_ ? `${i + 1} / ${DIKTATE[d][1].length}` : ""}</span>${haupt("naechst", i < 0 ? "Erster Satz" : "Nächster Satz")}`,
      zeige(b) {
        const s = DIKTATE[d][1];
        if (bild_) { b.innerHTML = `<div class="kls kls-dik"><h2>So kann dein Bild aussehen.</h2>${diktatBild(d, s.length)}</div>`; return; }
        if (i < 0) { b.innerHTML = `<div class="kls kls-dik"><h2>${DIKTATE[d][0]}</h2><p>Nimm Kreide in Blau, Rot, Grün und Gelb.</p><button class="kls-haupt" data-naechst>${I.play}Erster Satz</button></div>`; return; }
        b.innerHTML = `<div class="kls kls-dik"><div class="kls-gross"><div class="klt-fit"><b>${esc(s[i][0])}</b></div></div>
          <button class="kls-haupt" data-${i + 1 < s.length ? "naechst" : "kontrolle"}>${i + 1 < s.length ? "Nächster Satz" : "Bild aufdecken"}</button></div>`;
        passe($(".kls-gross", b), 22, 88);
      },
      weiter(b, dir = 1) {
        const n = DIKTATE[d][1].length;
        if (bild_) { if (dir < 0) bild_ = 0; } else if (dir < 0) i = Math.max(-1, i - 1); else if (i + 1 < n) i++; else bild_ = 1;
        leiste(M.steuer()); M.zeige(b); if (i >= 0 && !bild_) sprich(DIKTATE[d][1][i][0]);
      },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const x = q => ev.target.closest(q);
        if (x("[data-d]")) { d = +x("[data-d]").dataset.d; i = -1; bild_ = 0; leiste(M.steuer()); M.zeige(b); return true; }
        if (x("[data-kontrolle]")) { bild_ = 1 - bild_; leiste(M.steuer()); M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("diktat", "Diktat", diktat);

  /* ================= Gemeinsam bis 20: Zähler mit Rekord ================= */
  function zaehler(e) {
    let ziel = lsGet("ziel." + e.id, 20), rekord = lsGet("rekord." + e.id, 0), n = 0, zuletzt = 0;
    const M = {
      steuer: () => `${chips("ziel", [[10, "bis 10"], [20, "bis 20"], [30, "bis 30"]], ziel)}<button class="klt-chip" data-undo>Eins zurück</button><button class="klt-chip" data-rekordweg>Rekord löschen</button>`,
      zeige(b) {
        b.innerHTML = `<div class="kls kls-zaehl${n >= ziel ? " fertig" : ""}"><small>${rekord ? `Unser Rekord: <b>${rekord}</b>` : "&nbsp;"}</small>
          <button class="zahl" data-plus aria-label="Nächste Zahl">${n || "0"}</button>
          <p>${n >= ziel ? "Geschafft!" : zuletzt && !n ? `Bis ${zuletzt} gekommen. Noch einmal!` : "Antippen bei jeder neuen Zahl"}</p>
          <button class="kls-vorn" data-vorn>Zwei gleichzeitig – von vorn</button></div>`;
      },
      weiter(b) { if (n >= ziel) return; n++; if (n > rekord) { rekord = n; lsSet("rekord." + e.id, rekord); } if (n === ziel) window.KL?.gong?.(); M.zeige(b); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const x = q => ev.target.closest(q);
        if (x("[data-plus]")) { M.weiter(b); return true; }
        if (x("[data-vorn]")) { zuletzt = n || zuletzt; n = 0; M.zeige(b); return true; }
        if (x("[data-undo]")) { if (n > 0) { if (rekord === n) { rekord--; lsSet("rekord." + e.id, rekord); } n--; } M.zeige(b); return true; }
        if (x("[data-ziel]")) { ziel = +x("[data-ziel]").dataset.ziel; lsSet("ziel." + e.id, ziel); n = 0; leiste(M.steuer()); M.zeige(b); return true; }
        if (x("[data-rekordweg]")) { G.frage("Rekord löschen?", "Der gemerkte Rekord steht dann wieder auf 0.", "Löschen", () => { rekord = 0; lsSet("rekord." + e.id, 0); n = 0; zuletzt = 0; M.zeige(b); }); return true; }
      },
    };
    return M;
  }
  art("zaehler", "Zähler", zaehler);

  /* ================= Blind geführt: die vier Zeichen auf dem Rücken ================= */
  function blind() {
    const ruecken = treffer => `<svg viewBox="0 0 100 110"><circle cx="50" cy="22" r="17" class="haar"/><path d="M50 40C28 40 16 48 15 62L11 104H25L29 74V108H71V74L75 104H89L85 62C84 48 72 40 50 40Z" class="pulli"/>
      ${treffer.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" class="tipp"/><circle cx="${x}" cy="${y}" r="16" class="ring"/>`).join("")}</svg>`;
    const Z = [["Linke Schulter", "nach links", [[28, 51]], '<path d="M19 12H4M10 6L4 12L10 18"/>'], ["Rücken", "geradeaus", [[50, 70]], '<path d="M12 21V4M6 10L12 4L18 10"/>'],
      ["Rechte Schulter", "nach rechts", [[72, 51]], '<path d="M5 12H20M14 6L20 12L14 18"/>'], ["Beide Schultern", "Stopp!", [[28, 51], [72, 51]], '<path d="M8 3H16L21 8V16L16 21H8L3 16V8Z"/>']];
    return { zeige(b) { b.innerHTML = `<div class="kls kls-blind">${Z.map(([w, r, t, p], i) => `<figure class="${i === 3 ? "stopp" : ""}">${ruecken(t)}<figcaption><span>${w}</span><b><svg viewBox="0 0 24 24">${p}</svg>${r}</b></figcaption></figure>`).join("")}</div>`; }, taste() { return true; } };
  }
  art("blind", "Zeichen", blind);

  /* ================= Vorlesetexte ================= */
  const textWahl = (e, brett) => {
    let n = lsGet("text." + e.id, 0);
    const g = () => gruppenVon(e, brett);
    if (!(n >= 0 && n < g().length)) n = 0;
    return { get n() { return n; }, set(k) { n = k; lsSet("text." + e.id, n); }, alle: g, g: () => g()[n] || { n: "", k: [] },
      chips: () => chips("text", g().map((x, k) => [k, x.n]), n) };
  };
  /* Lesekönig: Text mit nummerierten Sätzen – antippen markiert, bis wohin fehlerfrei gelesen wurde */
  function lesetext(e, brett) {
    const T = textWahl(e, brett); let bis = -1;
    const M = {
      steuer: () => `${T.chips()}<button class="klt-k" data-eigene data-tip="Eigenen Text schreiben">${I.stift}</button><button class="klt-chip" data-frei>Markierung weg</button>`,
      zeige(b) {
        b.innerHTML = `<div class="kls kls-lesen"><div class="klt-fit">${T.g().k.map((k, i) => `<p class="${i <= bis ? "gut" : ""}" data-satz="${i}"><em>${i + 1}</em><span>${esc(k.t[0])}</span></p>`).join("")}</div></div>`;
        passe($(".kls-lesen", b), 15, 54);
      },
      taste(k, b) { if (bis + 1 < T.g().k.length) { bis++; M.zeige(b); } return true; },
      klick(ev, b) {
        const x = q => ev.target.closest(q);
        if (x("[data-satz]")) { const i = +x("[data-satz]").dataset.satz; bis = bis === i ? i - 1 : i; M.zeige(b); return true; }
        if (x("[data-frei]")) { bis = -1; M.zeige(b); return true; }
        if (x("[data-text]")) { T.set(+x("[data-text]").dataset.text); bis = -1; leiste(M.steuer()); M.zeige(b); return true; }
        if (x("[data-eigene]")) { G.schreiben(e, "Ein Satz je Zeile.\nHeute scheint die Sonne.\nMia holt ihr Rad aus dem Keller.", () => { bis = -1; T.set(lsGet("eigen." + e.id, []).length ? T.alle().length - 1 : 0); leiste(M.steuer()); M.zeige(b); }); return true; }
      },
    };
    return M;
  }
  art("lesetext", "Lesetext", lesetext);

  /* Wörter raten ([Wort] = Lücke) und Fehler-Spiel ([falsch>richtig] = eingebauter Fehler): Satz für Satz */
  function satzModus(e, brett) {
    const T = textWahl(e, brett), fehler = brett.o.art === "fehler";
    let i = -1, auf = new Set(), loes = false;
    const teile = s => s.split(/\[([^\]]+)\]/);
    const alleFehler = () => T.g().k.flatMap(k => teile(k.t[0]).filter((_, n) => n % 2));
    let gefunden = new Set();
    const satz = s => teile(s).map((x, n) => {
      if (n % 2 === 0) return fehler ? x.split(/(\s+)/).map(w => /\S/.test(w) ? `<span class="w" data-w>${esc(w)}</span>` : w).join("") : esc(x);
      if (!fehler) return `<button class="luecke${auf.has(n) ? " auf" : ""}" data-l="${n}">${auf.has(n) ? esc(x) : "&nbsp;"}</button>`;
      const [f, r] = x.split(">"), da = gefunden.has(i + ":" + n);
      return da ? `<span class="falsch"><s>${esc(f)}</s> <ins>${esc(r)}</ins></span>` : f.split(" ").map(w => `<span class="w" data-f="${n}">${esc(w)}</span>`).join(" ");
    }).join("");
    const M = {
      pfeile: true,
      steuer: () => `${T.chips()}<button class="klt-chip" data-anfang>Von vorn</button>${fehler && i >= 0 ? `<button class="klt-chip" data-alle>${loes ? "Zum Text" : "Alle Fehler"}</button>` : ""}${haupt("naechst", i < 0 ? "Anfangen" : "Weiter")}`,
      zeige(b) {
        const s = T.g().k, zahl = fehler ? `${gefunden.size} von ${alleFehler().length} Fehlern` : "";
        if (loes) { b.innerHTML = `<div class="kls kls-satz"><small>${zahl} gefunden</small><ul>${s.flatMap((k, si) => teile(k.t[0]).map((x, n) => n % 2 ? `<li class="${gefunden.has(si + ":" + n) ? "da" : ""}"><s>${esc(x.split(">")[0])}</s> → <b>${esc(x.split(">")[1])}</b></li>` : "")).join("")}</ul></div>`; return; }
        if (i < 0) { b.innerHTML = `<div class="kls kls-satz"><h2>${esc(T.g().n)}</h2><p>${fehler ? `Hier sind <b>${alleFehler().length}</b> Fehler versteckt.` : "Welches Wort fehlt?"}</p><button class="kls-haupt" data-naechst>${I.play}Anfangen</button></div>`; return; }
        b.innerHTML = `<div class="kls kls-satz"><small>Satz ${i + 1} von ${s.length}${zahl ? " · " + zahl : ""}</small><div class="kls-gross"><div class="klt-fit"><p>${satz(s[i].t[0])}</p></div></div>
          <button class="kls-haupt" data-naechst>${i + 1 < s.length ? "Weiter" : fehler ? "Alle Fehler zeigen" : "Ende – noch eine Geschichte?"}</button></div>`;
        passe($(".kls-gross", b), 22, 76);
      },
      weiter(b, d = 1) {
        const n = T.g().k.length;
        if (loes) { if (d < 0) loes = false; }
        else if (d < 0) { if (i > 0) { i--; auf = new Set(); } }
        else if (i + 1 < n) { i++; auf = new Set(); }
        else if (fehler) loes = true;
        else { T.set((T.n + 1) % T.alle().length); i = -1; auf = new Set(); }
        leiste(M.steuer()); M.zeige(b);
      },
      taste(k, b) {
        if (!fehler && i >= 0) { const l = $(".luecke:not(.auf)", b); if (l) { auf.add(+l.dataset.l); M.zeige(b); return true; } }
        M.weiter(b); return true;
      },
      klick(ev, b) {
        const x = q => ev.target.closest(q);
        if (x("[data-l]")) { auf.add(+x("[data-l]").dataset.l); M.zeige(b); return true; }
        if (x("[data-f]")) { gefunden.add(i + ":" + x("[data-f]").dataset.f); M.zeige(b); return true; }
        if (x("[data-w]")) { const w = x("[data-w]"); w.classList.remove("nein"); void w.offsetWidth; w.classList.add("nein"); return true; }
        const neu = () => { i = -1; auf = new Set(); gefunden = new Set(); loes = false; leiste(M.steuer()); M.zeige(b); };
        if (x("[data-text]")) { T.set(+x("[data-text]").dataset.text); neu(); return true; }
        if (x("[data-anfang]")) { neu(); return true; }
        if (x("[data-alle]")) { loes = !loes; leiste(M.steuer()); M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("saetze", "Geschichte", satzModus);

  /* ================= Die Nachricht reist: vorlesen, dann Runde für Runde abhaken ================= */
  function nachricht(e, brett) {
    const T = textWahl(e, brett); let ansicht = "start", runde = 0, da = {};
    const text = () => T.g().k.find(k => k.t[0] === "Text")?.t[1] || "";
    const teile = () => T.g().k.filter(k => k.t[0] !== "Text");
    const M = {
      steuer: () => `${T.chips()}${chips("ansicht", [["start", "Start"], ["text", "Nachricht"], ["haken", "Abhaken"]], ansicht)}<button class="klt-chip" data-leer>Haken löschen</button>`,
      zeige(b) {
        if (ansicht === "start") b.innerHTML = `<div class="kls kls-nach start"><h2>${esc(T.g().n)}</h2><p>Wer draußen war, steht mit dem <b>Rücken zur Tafel</b>.</p><button class="kls-haupt" data-ansicht="text">${I.play}Nachricht vorlesen</button></div>`;
        else if (ansicht === "text") { b.innerHTML = `<div class="kls kls-nach"><div class="kls-gross"><div class="klt-fit"><p>${esc(text())}</p></div></div><button class="kls-haupt" data-ansicht="haken">Zum Abhaken</button></div>`; passe($(".kls-gross", b), 18, 60); sprich(text()); }
        else {
          const t = teile(), zahl = r => t.filter((_, i) => da[r + ":" + i]).length;
          b.innerHTML = `<div class="kls kls-nach haken"><div class="runden">${[0, 1, 2, 3, 4].map(r => `<button data-runde="${r}" class="${r === runde ? "an" : ""}"><small>Kind ${r + 1}</small><b>${zahl(r) || "·"}</b></button>`).join("")}</div>
            <div class="liste">${t.map((k, i) => `<button data-teil="${i}" class="${da[runde + ":" + i] ? "da" : ""}"><em>${esc(k.t[0])}</em><span>${esc(k.t[1])}</span><i></i></button>`).join("")}</div></div>`;
        }
      },
      taste() { return true; },
      klick(ev, b) {
        const x = q => ev.target.closest(q);
        const geh = () => { leiste(M.steuer()); M.zeige(b); };
        if (x("[data-ansicht]")) { ansicht = x("[data-ansicht]").dataset.ansicht; geh(); return true; }
        if (x("[data-runde]")) { runde = +x("[data-runde]").dataset.runde; M.zeige(b); return true; }
        if (x("[data-teil]")) { const k = runde + ":" + x("[data-teil]").dataset.teil; da[k] = !da[k]; M.zeige(b); return true; }
        if (x("[data-leer]")) { da = {}; runde = 0; M.zeige(b); return true; }
        if (x("[data-text]")) { T.set(+x("[data-text]").dataset.text); da = {}; runde = 0; ansicht = "start"; geh(); return true; }
      },
    };
    return M;
  }
  art("nachricht", "Nachricht", nachricht);

  const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "css/kl-tafel-spiele.css"; document.head.append(css);
})();
