/* Klassenwerkzeug Modell: ein 3D-Modell groß an der Tafel, allein oder in der Anordnung, auch mehrfach (Liste und Laden: js/modelle.js).
   Drehen und Zoomen mit Finger oder Maus. Mit dem Stift bleibt das Modell stehen; die Striche gehören zur gezeigten Ansicht und sind weg, sobald es sich bewegt.
   Die Ansicht wird je Klasse gemerkt (einst „modell“, weitere Felder „modell2“ …). Plan: plan/MODELLE.md */
(() => {
  const { $, ic, esc, einst, speichern } = KL, M = () => window.Modelle, alle = new Map();

  function Instanz(el, nr, ctx) {
    const E = () => einst(nr ? "modell" + (nr + 1) : "modell", { modell: "", stand: null, quelle: "" });
    let lauf = null, nrLauf = 0, sp = 0;
    const I = { el };
    const still = () => { nrLauf++; clearTimeout(sp); if (lauf) { E().stand = lauf.lage(); speichern(); lauf.weg(); lauf = null; } };

    function wahl() {
      still();
      el.innerHTML = `<div class="kla-wahl"><h2>Modell wählen</h2><div class="kw-bi-raster kw-mo-wahl">${M().LISTE.map(m => `<button class="kw-bi-kachel" data-m="${esc(m.id)}"><img alt="" src="${M().bild(m)}"><span>${esc(m.t)}</span></button>`).join("")}</div></div>`;
      el.querySelector(".kla-wahl").onclick = ev => { const k = ev.target.closest("[data-m]"); if (k) { Object.assign(E(), { modell: k.dataset.m, stand: null, quelle: "" }); speichern(); zeichne(); } };
    }
    async function zeichne() {
      still(); const e = E(), l = M().LISTE, m = M().modell(e.modell) || (l.length === 1 ? l[0] : null); if (!m) return wahl();
      const mein = nrLauf, zumThema = LPPruefen.adresse(e.quelle) && /^#\/thema\//.test(e.quelle);
      el.innerHTML = `<div class="kw-mo"><div class="kw-mo-feld kw-stift-ziel"></div><div class="kw-mo-kn">
          ${l.length > 1 && !ctx?.eingebettet ? `<button data-t="wahl" data-tip="Anderes Modell" aria-label="Anderes Modell">${ic("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z")}</button>` : ""}
          <button data-t="teilen" data-tip="Teilen" aria-label="Teilen">${ic("M18 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 21.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4")}</button>
          ${zumThema ? `<a href="${esc(e.quelle)}" data-tip="Zum Thema" aria-label="Zum Thema">${ic("M14 4h6v6M20 4l-9 9M18 14v5H5V6h5")}</a>` : ""}</div></div>`;
      const feld = $(".kw-mo-feld", el), w = $(".kw-mo", el);
      w.addEventListener("click", ev => { if (ev.target.closest('[data-t="wahl"]')) { E().modell = ""; speichern(); wahl(); } if (ev.target.closest('[data-t="teilen"]')) M().teilen(m, lauf); });
      try {
        const x = await M().starte(feld, m, { stand: e.stand,
          beiRege: () => w.classList.add("laeuft"),
          beiRuhe: s => { w.classList.remove("laeuft"); marke(feld, m, s); clearTimeout(sp); sp = setTimeout(() => { if (lauf) { E().stand = s; speichern(); } }, 400); } });
        if (mein !== nrLauf) { x?.weg(); return; }
        if (x?.fehler) throw x.fehler; lauf = x;
      } catch (f) {
        console.error(f); if (mein !== nrLauf || !el.isConnected) return;
        el.innerHTML = `<div class="kw-leer"><b>${navigator.onLine === false ? "Ohne Internet lässt sich das Modell nicht laden." : "Das Modell lässt sich hier nicht öffnen."}</b><button class="kw-knopf leise">Noch einmal versuchen</button></div>`; $("button", el).onclick = zeichne;
      }
    }
    /* Striche gehören zur Ansicht. Der leere Knoten lässt die Stift-Ebene neu nachsehen (js/klasse/stift.js) */
    function marke(feld, m, s) {
      const k = `modell:${m.id}:${Object.values(s).map(x => typeof x === "number" ? Math.round(x * 20) / 20 : typeof x === "boolean" ? +x : x).join(",")}`; if (feld.dataset.stiftK === k) return;
      feld.dataset.stiftK = k; const t = document.createElement("i"); t.hidden = true; feld.append(t); t.remove();
    }
    I.start = zeichne; I.weg = still; I.halt = () => lauf?.halt();
    return I;
  }

  /* Stift an: Abspielen anhalten, sonst wären die Striche gleich wieder weg */
  let stift = false;
  new MutationObserver(() => { const an = document.body.classList.contains("kw-stift-an"); if (an && !stift) alle.forEach(i => i.halt()); stift = an; }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  KL.werkzeug("modell", {
    name: "Modell", ic: "m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9", mehrfach: true,
    zeige(seite, ctx) {
      for (const [e, i] of alle) if (!e.isConnected || e === seite) { i.weg(); alle.delete(e); }
      const i = Instanz(seite, ctx?.nr || 0, ctx); alle.set(seite, i); i.start();
    },
    weg() { alle.forEach(i => i.weg()); alle.clear(); },
  });
})();
