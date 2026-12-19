/* Klassenwerkzeug Arbeitsform: Symbolkarten für Sozialform, Lautstärke und Weiteres, groß an der Tafel, dazu der Auftrag.
   Darf in der Anordnung mehrfach stehen (z. B. ein Auftrag je Gruppe oder Jahrgang); jedes Feld hat eigene Einstellungen
   (einst „arbeitsform“, weitere Felder „arbeitsform2“ …) und – sobald zwei Felder da sind – eine eigene Überschrift. Plan: plan/JAHRGANG_PLAN.md, Etappe 3. */
(() => {
  const { $, ic, esc, einst, speichern } = KL;
  const SYM = window.KL_BILDER;
  const GRUPPEN = [["sozial", "Sozialform"], ["laut", "Lautstärke"], ["weiter", "Weiteres"]];
  const alle = new Map(); // Feld → Instanz
  const schl = nr => nr ? "arbeitsform" + (nr + 1) : "arbeitsform";

  function Instanz(el, nr, mehr) {
    const E = () => { const e = einst(schl(nr), { sozial: "einzel", laut: "fluestern", weiter: "", auftrag: "", leiste: true }); for (const g of ["sozial", "laut", "weiter"]) if (e[g] && !SYM[e[g]]) e[g] = ""; return e; };
    function zeichne() {
      const e = E(), gew = GRUPPEN.map(([g]) => e[g]).filter(Boolean);
      /* Überschrift nur, wenn mehrere Arbeitsform-Felder nebeneinander stehen (oder schon eine gesetzt ist) – sonst sieht alles aus wie vorher */
      const titel = mehr || e.titel ? `<div class="kw-a-titel" contenteditable="plaintext-only" spellcheck="false" data-leer="Überschrift">${esc(e.titel || "")}</div>` : "";
      /* gemischte Klasse: leere Auftragszeile wie die Überschrift klickbar (Platzhalter nur beim Überfahren); normale Klasse unverändert */
      const misch = KL.jahrgaenge().length > 1;
      el.innerHTML = `<div class="kw-werk kw-arbeit${misch ? " kw-misch" : ""}">
        <div class="kw-buehne">
          ${titel}
          <div class="kw-a-karten n${gew.length}">${gew.map(k => `<div class="kw-a-karte k-${SYM[k][1]}">${SYM[k][2]}<b>${SYM[k][0]}</b></div>`).join("") || `<div class="kw-a-leer">Unten eine Arbeitsform wählen</div>`}</div>
          <div class="kw-a-auftrag" contenteditable="plaintext-only" spellcheck="false" data-leer="Auftrag eintippen …">${esc(e.auftrag)}</div>
        </div>
        <div class="kw-dock kw-a-leiste ${e.leiste ? "" : "zu"}">
          ${GRUPPEN.map(([g, n]) => `<div class="kw-a-gruppe"><span>${n}</span><div>${Object.entries(SYM).filter(([, s]) => s[1] === g).map(([k, s]) =>
            `<button data-k="${k}" data-g="${g}" data-tip="${s[0].replace(/\u00ad|-\s/g, "")}" class="${e[g] === k ? "an" : ""}">${s[2]}<small>${s[0]}</small></button>`).join("")}</div></div>`).join("")}
          <button class="kw-rund leise kw-a-klapp" data-tip="${e.leiste ? "Auswahl einklappen" : "Auswahl zeigen"}">${ic(e.leiste ? "M6 9l6 6 6-6" : "M6 15l6-6 6 6")}</button>
        </div></div>`;
      $(".kw-a-leiste", el).onclick = ev => {
        if (ev.target.closest(".kw-a-klapp")) { E().leiste = !E().leiste; speichern(); zeichne(); return; }
        const b = ev.target.closest("button[data-k]"); if (!b) return;
        E()[b.dataset.g] = E()[b.dataset.g] === b.dataset.k ? "" : b.dataset.k; speichern(); zeichne();
      };
      const a = $(".kw-a-auftrag", el), t = $(".kw-a-titel", el);
      a.oninput = () => { E().auftrag = a.innerText.trim(); speichern(); };
      const taste = ev => { if (ev.key === "Escape") { ev.stopPropagation(); ev.target.blur(); } if (ev.key === "Enter" && !ev.shiftKey) { ev.preventDefault(); ev.target.blur(); } };
      a.onkeydown = taste;
      if (t) { t.oninput = () => { const x = E(); if (t.innerText.trim()) x.titel = t.innerText.trim(); else delete x.titel; speichern(); }; t.onkeydown = taste; }
    }
    return { zeichne };
  }

  KL.werkzeug("arbeit", {
    name: "Arbeitsform", ic: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="8" r="2.5"/><path d="M2.5 20a5.5 5.5 0 0 1 11 0M13.5 15.5a4.5 4.5 0 0 1 8 3.5"/>', mehrfach: true,
    zeige(seite, ctx) {
      for (const f of [...alle.keys()]) if (!f.isConnected || f === seite) alle.delete(f);
      const i = Instanz(seite, ctx?.nr || 0, (ctx?.anzahl || 1) > 1); alle.set(seite, i); i.zeichne();
    },
    weg() { alle.clear(); },
  });
  KL.SYM_ARBEIT = SYM;
})();
