/* Klassenwerkzeug Tafel: eine leere Tafel zum Anschreiben – ohne Linien, mit Lineatur 1–4 (wie im Arbeitsblatt-Editor) oder Karos,
   mit mehreren Seiten. Jede Seite hat ein festes Format (150 × 80 mm) und wird als Ganzes vergrößert: so bleiben die Striche am
   Beamer, am Pult und am Handy an derselben Stelle. Plan: plan/TAFELTOOL_PLAN.md, Abschnitt 9. */
(() => {
  const { $, $$, ic, esc, einst, speichern, uid } = KL;
  const B = 150, H = 80;
  const GRUENDE = [["0", "Leer"], ["1", "Lineatur 1"], ["2", "2"], ["3", "3"], ["4", "4"], ["k7", "Karo"]];

  /* Die Lineaturen kommen aus dem Arbeitsblatt-Editor; dafür genügt sein Grundbaustein */
  let laden = null;
  const lineaturLaden = () => window.AB ? Promise.resolve() : (laden ||= window.Portal.ladeSkript("js/blatt/kern.js").catch(e => { laden = null; throw e; }));
  function grund(g) {
    if (g === "0" || !window.AB) return "";
    AB.setzeLinEigen({});   // Standardabstände, nicht die eines zuletzt geöffneten Arbeitsblatts
    const l = AB.LINEATUR[g]; if (!l) return "";
    const w = l.karo ? Math.floor((B - 3) / l.karo) * l.karo : B - 10;
    const z = Math.floor((l.karo ? H - 2 : H) / l.raster);
    const x = AB.lineatur(g, w, z, { ohneErweiterung: true });
    return `<g transform="translate(${(B - w) / 2} ${(H - x.h) / 2})">${x.svg}</g>`;
  }

  /* Seiten je Feld (einst „brett“, „brett2“ …); neue Tafel: Lineatur passend zur Klasse */
  function daten(nr) {
    const e = einst(nr ? "brett" + (nr + 1) : "brett", { seiten: [], i: 0 });
    if (!Array.isArray(e.seiten) || !e.seiten.length) {
      const j = KL.jahrgaenge()[0] || +/(?:^|\D)([1-4])(?!\d)/.exec(KL.klasse()?.name || "")?.[1];   // sonst aus „3a“
      e.seiten = [{ id: uid(), g: j >= 1 && j <= 4 ? String(j) : "0" }]; e.i = 0; speichern();
    }
    e.i = Math.min(Math.max(0, e.i | 0), e.seiten.length - 1);
    return e;
  }

  const alle = new Map(); // Feld → blättern(±1)
  function instanz(seite, nr) {
    seite.innerHTML = `<div class="kw-werk kw-brett"><div class="kw-buehne"><div class="kw-br-raum"></div></div>
      <div class="kw-dock">
        <div class="kw-seg">${GRUENDE.map(([g, n]) => `<button data-g="${g}">${n}</button>`).join("")}</div>
        <div class="kw-dock-gruppe">
          <button class="kw-rund leise" data-s="zurueck" aria-label="Vorige Seite">${ic("M15 6l-6 6 6 6")}</button>
          <span class="kw-br-nr"></span>
          <button class="kw-rund leise" data-s="vor" aria-label="Nächste Seite">${ic("M9 6l6 6-6 6")}</button>
          <button class="kw-rund" data-s="neu" data-tip="Neue Seite" aria-label="Neue Seite">${ic("M12 5v14M5 12h14")}</button>
        </div>
      </div></div>`;
    const buehne = $(".kw-br-raum", seite), dock = $(".kw-dock", seite);

    function leiste() {
      const e = daten(nr), s = e.seiten[e.i];
      $$("[data-g]", dock).forEach(b => b.classList.toggle("an", b.dataset.g === s.g));
      $(".kw-br-nr", dock).textContent = `${e.i + 1} / ${e.seiten.length}`;
      $('[data-s="zurueck"]', dock).disabled = e.i === 0;
      $('[data-s="vor"]', dock).disabled = e.i === e.seiten.length - 1;
    }
    /* das Blatt trägt die Kennung der Seite – daran hängen die Stift-Striche */
    function blatt() {
      const e = daten(nr), s = e.seiten[e.i];
      buehne.innerHTML = `<div class="kw-br-blatt kw-stift-ziel" data-stift-k="brett:${esc(s.id)}"><svg class="kw-br-grund" viewBox="0 0 ${B} ${H}" aria-hidden="true">${grund(s.g)}</svg></div>`;
      leiste();
    }

    /* eine leer verlassene Seite verschwindet wieder – so braucht es keinen Löschknopf */
    function blaettern(d) {
      const e = daten(nr), s = e.seiten[e.i]; if (!e.seiten[e.i + d]) return;
      const weg = !KL.stift?.hat("brett:" + s.id);
      if (weg) e.seiten.splice(e.i, 1);
      e.i += d < 0 ? -1 : weg ? 0 : 1;
      speichern(); blatt();
    }
    alle.set(seite, blaettern);
    dock.onclick = ev => {
      const b = ev.target.closest("button"); if (!b || b.disabled) return;
      const e = daten(nr), s = e.seiten[e.i];
      if (b.dataset.g) {
        s.g = b.dataset.g; speichern(); leiste();
        $(".kw-br-grund", buehne).innerHTML = grund(s.g);
        return;
      }
      if (b.dataset.s !== "neu") return blaettern(b.dataset.s === "zurueck" ? -1 : 1);
      if (!KL.stift?.hat("brett:" + s.id)) return; // noch leer: das ist schon die neue Seite
      e.seiten.splice(e.i + 1, 0, { id: uid(), g: s.g }); e.i++;
      speichern(); blatt();
    };
    blatt();
    lineaturLaden().then(() => { if (seite.isConnected) blatt(); }).catch(() => { });
  }

  const TASTEN = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 };
  addEventListener("keydown", ev => {
    const d = TASTEN[ev.key]; if (!d || !alle.size || !KL.tastenFuer("brett") || ev.ctrlKey || ev.altKey || ev.metaKey || ev.target.matches?.("input, textarea, select, [contenteditable]") || $(".kw-ov, .kw-pop")) return;
    const f = [...alle].find(([s]) => KL.aktiv === "brett" || s.closest(".kw-feld")?.classList.contains("fokus")); if (!f) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); f[1](d);
  }, true);

  KL.werkzeug("brett", {
    name: "Leere Tafel", ic: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21l2-4M16 21l-2-4M7 13h6"/>', mehrfach: true,
    tasten: [["→ / ←", "Nächste / vorige Seite"]],
    zeige(seite, ctx) {
      for (const f of [...alle.keys()]) if (!f.isConnected || f === seite) alle.delete(f);
      instanz(seite, ctx?.nr || 0);
      /* allein auf der Tafel: gleich schreiben können (schwarz) */
      if (!ctx?.feld && !window.Bildschirm?.IST_TV) KL.stift?.auto(true);
    },
    weg() { alle.clear(); KL.stift?.auto(false); },
  });
})();
