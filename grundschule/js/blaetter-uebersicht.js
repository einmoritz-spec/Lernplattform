/* Übersicht aller fertigen Arbeitsblätter (#/blaetter): kleine Kacheln je Thema mit Illustration und dem ersten Blatt, dazu Fach, Bereich, Klasse und Suche.
   Ein Tipp auf die Kachel zeigt die Blätter des Themas, die Suche zeigt gleich die Blätter.
   Adressen: #/blaetter · #/blaetter/<fach> · #/blaetter/<fach>/<bereich> · Blätter eines Themas: #/blaetter/<fach>/thema/<id> · ein Blatt: #/blaetter/<von>/<id>
   (von und id wie in daten/arbeitsblaetter.json, z. B. #/blaetter/ab:mathe/geld/k2): zeigt die Blätter seines Themas und öffnet es groß.
   Karten, Vorschau und Großansicht kommen aus js/thema-blaetter.js, das Vergleichen beim Suchen aus js/suche.js.
   Die Klasse ist die Klassenwahl des Portals (Unterleiste). */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const IC = { such: svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), plus: svg('<path d="M12 5v14M5 12h14"/>'), ordner: svg('<path d="M3 6h6l2 2h10v11H3z"/>'), links: svg('<path d="M15 6l-6 6 6 6"/>') };
  const adresse = x => `#/blaetter/${x.von}/${x.id}`;
  let suchtext = "", beob = null, warOffen = "";
  /* zurück vom Bearbeiten eines direkt aufgerufenen Blatts: nicht gleich wieder groß öffnen */
  addEventListener("hashchange", () => { if (!/^#\/arbeitsblatt/.test(location.hash) && location.hash !== warOffen) warOffen = ""; });

  /* alle Blätter der sichtbaren Themen in der Reihenfolge des Portals; Suchfelder: Name vor Thema und Kurztext */
  async function alle(C) {
    const v = await ThemaBlaetter.verzeichnis(), out = [];
    for (const t of C.themen) for (const e of v[t.fach + "/" + t.id] || []) {
      const x = ThemaBlaetter.eintrag(e);
      out.push(Object.assign(x, { i: out.length, t, thema: t.fach + "/" + t.id, ti: Suche.glatt(x.name), tx: Suche.glatt(x.kurz + " " + t.titel + " " + t.kurz + " blatt blätter") }));
    }
    return out;
  }

  /* C: { teile (Adresse hinter „blaetter“), themen, faecher [[id, Name]], bereiche fach → [[id, Name]], klassen (Set), klassenWahl, alleKlassen, unterleiste, kern, da } */
  async function zeige(h, C) {
    beob?.disconnect(); beob = null;
    const p = C.teile, einzeln = p.length === 3 && p[1] !== "thema" ? { von: p[0] + "/" + p[1], id: p[2] } : null;
    const L = await alle(C); if (!C.da()) return;
    const wahl = einzeln && L.find(x => x.von === einzeln.von && x.id === einzeln.id);
    const nurThema = wahl ? wahl.t : p[1] === "thema" && L.find(x => x.thema === p[0] + "/" + p[2])?.t || null;   // Blätter eines Themas
    const fach = wahl ? wahl.t.fach : C.faecher.some(f => f[0] === p[0]) ? p[0] : "", imFach = L.filter(x => !fach || x.t.fach === fach);
    const bereiche = fach && !nurThema ? C.bereiche(fach).filter(([b]) => imFach.some(x => x.t.bereich === b)) : [];
    const bereich = !wahl && bereiche.some(b => b[0] === p[1]) ? p[1] : "";
    C.unterleiste(`<a href="#/blaetter" class="ul-l ${fach ? "" : "aktiv"}">Alle Fächer</a>${C.faecher.map(([f, n]) => `<a href="#/blaetter/${f}" class="ul-l ${f === fach ? "aktiv" : ""}">${esc(n)}</a>`).join("")}${wahl ? "" : C.klassenWahl}`);
    const eigene = (window.ABSpeicher?.liste?.() || []).filter(d => d.bs?.length).length;
    h.innerHTML = `<div class="seite bu">
      <div class="bu-kopf"><h2>${nurThema ? `Arbeitsblätter zu „<a href="#/thema/${nurThema.fach}/${nurThema.id}">${esc(nurThema.titel)}</a>“` : "Arbeitsblätter"}</h2>
        <a class="knopf" href="#/arbeitsblatt/alle">${IC.ordner}Meine Blätter${eigene ? ` (${eigene})` : ""}</a><a class="knopf primaer" href="#/arbeitsblatt/neu/leer">${IC.plus}Neues Blatt</a></div>
      ${nurThema ? `<a class="knopf bu-alle" href="#/blaetter/${fach}">${IC.links}Alle Blätter${fach ? " in " + esc(C.faecher.find(f => f[0] === fach)[1]) : ""}</a>`
        : `<div class="bu-filter"><label class="bu-such">${IC.such}<input type="search" placeholder="Fertige Blätter suchen" aria-label="Fertige Blätter suchen" value="${esc(suchtext)}" autocomplete="off"></label>
        ${bereiche.length > 1 ? `<nav class="bu-bereiche" aria-label="Bereich">${[["", "Alle Bereiche"], ...bereiche].map(([b, n]) => `<a href="#/blaetter/${fach}${b ? "/" + b : ""}" class="${b === bereich ? "an" : ""}">${esc(n)}</a>`).join("")}</nav>` : ""}</div>`}
      <p class="bu-zahl" role="status"></p><div class="bu-liste"></div></div>`;
    const liste = h.querySelector(".bu-liste"), zahl = h.querySelector(".bu-zahl");
    h.querySelectorAll(".bu-bereiche a").forEach(a => a.addEventListener("click", () => window.LP_ZURUECK?.reiter()));

    /* Vorschaubilder nur für das, was man sieht: das zuletzt ins Bild Gekommene zuerst; weit Entferntes wird wieder geleert (die Bilder sind groß) */
    const offen = new Set(); let laeuft = false, kern = null;
    async function zeichnen() {
      if (laeuft) return; laeuft = true;
      try {
        await (kern ||= C.kern());
        while (offen.size && C.da()) {
          const el = [...offen].pop(); offen.delete(el);
          if (!el.isConnected) continue;
          try { await ThemaBlaetter.bild(el, L[+el.closest("[data-i]").dataset.i]); el.dataset.da = "1"; } catch (e) { console.error(e); }
          await new Promise(f => setTimeout(f));
        }
      } catch (e) { console.error(e); kern = null; } laeuft = false;
    }
    const nah = new IntersectionObserver(es => { for (const e of es) if (!e.isIntersecting) offen.delete(e.target); else if (!e.target.dataset.da) offen.add(e.target); zeichnen(); }, { rootMargin: "300px 0px" });
    const fern = new IntersectionObserver(es => { for (const e of es) if (!e.isIntersecting && e.target.dataset.da) { e.target.innerHTML = ""; delete e.target.dataset.da; } }, { rootMargin: "4000px 0px" });
    beob = { disconnect() { nah.disconnect(); fern.disconnect(); offen.clear(); } };

    /* Kacheln: nach Fach, innerhalb eines Fachs nach Bereich */
    const kachel = g => {
      const il = window.Themenbild?.von(g.t), kl = [...new Set(g.l.map(x => x.klasse))].sort();
      return `<a class="bu-k" href="#/blaetter/${g.t.fach}/thema/${g.t.id}" data-i="${g.l[0].i}"><span class="bu-kb${il ? "" : " alt"}">${il || g.t.bild ? `<img src="${esc(il ? il.src : g.t.bild)}" alt="" loading="lazy">` : ""}<span class="bu-stapel${g.l.length > 1 ? " mehr" : ""}" aria-hidden="true"><span class="tb-bild"></span></span></span>
        <b>${esc(g.t.titel)}</b><small>${g.l.length} ${g.l.length === 1 ? "Blatt" : "Blätter"}<span> · Kl. ${esc(kl.join(", "))}</span></small></a>`;
    };
    function themen(G) {
      const teile = fach ? C.bereiche(fach).map(([b, n]) => [n, bereich ? "" : `${fach}/${b}`, G.filter(g => g.t.bereich === b)]) : C.faecher.map(([f, n]) => [n, f, G.filter(g => g.t.fach === f)]);
      return teile.filter(x => x[2].length).map(([n, zu, gs]) => `<section class="bu-f" style="--f:var(--${gs[0].t.fach})">${bereich ? "" : `<h3><a href="#/blaetter/${zu}">${esc(n)}</a><small>${gs.length} ${gs.length === 1 ? "Thema" : "Themen"}</small></h3>`}<div class="bu-kacheln">${gs.map(kachel).join("")}</div></section>`).join("");
    }

    function fuelle() {
      const S = !nurThema && suchtext.trim() ? Suche.vergleich(suchtext) : null, kl = S?.klasse;
      const passt = L.map(x => ({ x, p: S ? S.punkte(x) : { s: 0 } })).filter(y => y.p && (!nurThema || y.x.t === nurThema));
      const l = passt.filter(({ x }) => (!fach || x.t.fach === fach) && (!bereich || x.t.bereich === bereich) && (wahl || !C.klassen.size || C.klassen.has(+x.klasse)) && (!kl || +x.klasse === kl));
      const gruppen = new Map();
      for (const y of l) { const g = gruppen.get(y.x.thema) || { t: y.x.t, l: [], s: 0 }; g.l.push(y.x); g.s = Math.max(g.s, y.p.s); gruppen.set(y.x.thema, g); }
      const G = [...gruppen.values()]; if (S) G.sort((a, b) => b.s - a.s);
      nah.disconnect(); fern.disconnect(); offen.clear();
      zahl.textContent = l.length ? `${l.length} ${l.length === 1 ? "Blatt" : "Blätter"}${G.length > 1 ? ` zu ${G.length} Themen` : ""}` : "";
      const kacheln = !S && !nurThema;
      liste.innerHTML = (kacheln ? themen(G) : G.map(g => `<section class="bu-g" style="--n:${g.l.length};--f:var(--${g.t.fach})">${nurThema ? "" : `<h3><a href="#/thema/${g.t.fach}/${g.t.id}">${esc(g.t.titel)}</a></h3>`}
        <div class="tb-raster">${g.l.map(x => ThemaBlaetter.karte(x, x.i, `<span class="bu-kl">Klasse ${esc(x.klasse)}</span>`)).join("")}</div></section>`).join(""))
        || `<div class="bu-leer"><p>Hier gibt es kein passendes Blatt.</p>${passt.length ? `<button class="knopf" data-weit>${passt.length} ${passt.length === 1 ? "Blatt" : "Blätter"} ${nurThema ? "" : "in allen Fächern und Klassen "}zeigen</button>` : ""}</div>`;
      liste.querySelectorAll(".tb-bild").forEach(b => { nah.observe(b); fern.observe(b); });
    }
    fuelle();
    const feld = h.querySelector(".bu-such input"); let uhr = 0;
    if (feld) feld.oninput = () => { suchtext = feld.value; clearTimeout(uhr); uhr = setTimeout(() => { if (C.da()) fuelle(); }, 120); };
    const gross = async x => { try { await ThemaBlaetter.oeffne(x); } catch (e) { console.error(e); } };
    liste.onclick = e => {
      if (e.target.closest("[data-weit]")) { suchtext = suchtext.replace(/\b(klasse|kl\.?)\s*[1-4]\b|\b[1-4]\.?\s*klasse\b/gi, "").trim(); C.alleKlassen(); return; }
      const k = e.target.closest(".tb-blatt"); if (k && !e.target.closest("a")) gross(L[+k.dataset.i]);
    };
    if (wahl && warOffen !== adresse(wahl)) gross(wahl);
    warOffen = wahl ? adresse(wahl) : "";
  }
  window.BlaetterUebersicht = { zeige, adresse };
})();
