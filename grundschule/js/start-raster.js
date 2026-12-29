/* Startseite · Widgets lückenlos anordnen (js/start.js).
   Jedes Widget kommt dorthin, wo es am weitesten oben passt; bleibt unter einem Widget Platz bis zum nächsten,
   wird es bis dorthin gestreckt (die Inhalte verteilen sich, css/start.css). Spaltenbreiten bleiben im CSS
   (.stw, .gM, .gL). Einspaltig (Handy) ordnet das normale Raster an. */
(() => {
  const LUECKE = 150, ENDE = 130, FAST = 30; // ab dieser Lücke rückt ein späteres Widget vor; unten höchstens so viel strecken; fast gleiche Unterkanten angleichen
  function packen(r) {
    if (!r?.isConnected) return;
    const l = [...r.querySelectorAll(":scope>.stw")];
    r.classList.remove("dicht"); l.forEach(s => { s.style.gridRow = s.style.gridColumn = s.style.height = ""; });
    if (!l.length) return;
    const breite = s => +(/span (\d+)/.exec(getComputedStyle(s).gridColumnEnd) || getComputedStyle(s).gridColumn.match(/span (\d+)/) || [0, 12])[1];
    const alle = l.map(s => ({ s, b: breite(s), h: Math.ceil(s.offsetHeight) }));
    const ggt = (a, b) => b ? ggt(b, a % b) : a, schritt = alle.reduce((a, x) => ggt(a, x.b), 12); /* nur Breite 8: Schritt 4 */ if (schritt >= 12) return;
    const gap = parseFloat(getComputedStyle(r).columnGap) || 18, n = 12 / schritt, oben = Array(n).fill(0), unten = Array(n).fill(null), rest = [...alle];
    const platz = b => { const k = Math.max(1, Math.round(b / schritt)); let best = null; for (let c = 0; c + k <= n; c++) { const y = Math.max(...oben.slice(c, c + k)); if (!best || y < best.y) best = { c, k, y }; } return best; };
    const setze = (x, p) => { x.c = p.c; x.k = p.k; x.y = p.y;
      for (let c = p.c; c < p.c + p.k; c++) { const u = unten[c]; if (u) u.bis = Math.min(u.bis ?? Infinity, p.y - gap); unten[c] = x; oben[c] = p.y + x.h + gap; }
      for (const u of new Set(unten)) { if (!u || u === x || u.bis != null) continue; const a = u.y + u.h, b = x.y + x.h; if (a === b || Math.abs(a - b) > FAST) continue;
        const z = a < b ? u : x, bis = Math.max(a, b); z.h = bis - z.y; for (let c = z.c; c < z.c + z.k; c++) if (unten[c] === z) oben[c] = bis + gap; } };
    while (rest.length) {
      const x = rest[0], p = platz(x.b);
      /* große Lücke unter einem Nachbarn? dann erst ein späteres schmales Widget dort hinein */
      let vor = null;
      if (p.k > 1) for (let c = p.c; c < p.c + p.k && !vor; c++) { const frei = p.y - oben[c]; if (frei > LUECKE) { const i = rest.findIndex((y, j) => j && y.b === schritt && y.h + gap <= frei + 40); if (i > 0) vor = [i, { c, k: 1, y: oben[c] }]; } }
      if (vor) setze(rest.splice(vor[0], 1)[0], vor[1]); else { rest.shift(); setze(x, p); }
    }
    /* unterste Widgets an den tieferen Nachbarn angleichen */
    const tief = [...new Set(unten)].filter(x => x && x.bis == null), kante = x => x.y + x.h;
    for (const reihe of [tief, [...tief].reverse()]) reihe.forEach((x, i) => { const v = reihe[i - 1]; if (v && kante(v) > kante(x) && kante(v) - kante(x) <= ENDE) x.h = kante(v) - x.y; });
    alle.forEach(x => {
      const h = x.bis != null ? Math.max(x.h, x.bis - x.y) : x.h;
      x.s.style.gridColumn = `${x.c * schritt + 1} / span ${x.b}`; x.s.style.gridRow = `${x.y + 1} / span ${h}`; x.s.style.height = h + "px";
    });
    r.classList.add("dicht");
  }
  let r = null, geplant = 0, mo = null;
  const spaeter = () => { if (geplant) return; geplant = requestAnimationFrame(() => { geplant = 0; packen(r); }); };
  addEventListener("resize", spaeter); document.fonts?.ready.then(spaeter);
  /* Raster beobachten: neu anordnen, sobald sich Inhalte ändern (Stile zählen nicht, daher keine Schleife) */
  window.StartRaster = { an(el) { mo?.disconnect(); r = el; mo = new MutationObserver(spaeter); mo.observe(el, { childList: true, subtree: true }); packen(r); }, neu: spaeter };
})();
