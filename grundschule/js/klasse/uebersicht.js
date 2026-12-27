/* Übersicht der Tafel: alle Werkzeuge mit Namen, nach Gruppen. Erscheint beim ersten Öffnen (und wenn eine Adresse kein Werkzeug nennt);
   danach öffnet die Tafel das zuletzt benutzte Werkzeug, und dieselben Gruppen stehen im Menü oben links (menueHandy in kern.js).
   Kein Werkzeug: steht nicht in KL.REIHE und lässt sich nicht in eine Anordnung legen. */
(() => {
  const { ic, esc, W } = KL;
  W.uebersicht = {
    name: "Übersicht",
    zeige(seite) {
      seite.innerHTML = `<div class="kw-ue"><h1>Was soll an die Tafel?</h1>
        <div class="kw-ue-gruppen">${KL.gruppen().map(g => `<section class="kw-ue-g-${g.id}"><h2>${esc(g.name)}</h2><nav>${g.werkzeuge.map(w =>
          `<a href="#/klasse/${w}" data-w="${w}">${ic(W[w].ic || "M4 4h16v16H4z")}<span>${esc(W[w].name)}</span></a>`).join("")}</nav></section>`).join("")}</div></div>`;
      seite.oncontextmenu = e => { const a = e.target.closest("a[data-w]"); if (a) { e.preventDefault(); KL.werkzeugMenue(a); } };
    },
  };
})();
