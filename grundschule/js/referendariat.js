/* Referendariat (Burger-Menü): Unterlagen des Staatlichen Studienseminars Erfurt (Lehramt Grundschule) zum Nachlesen.
   Liste: daten/referendariat.json, Dateien: referendariat/<id>.pdf (Word-Vorlagen .docx). Jeder Eintrag ist zugleich
   ein Literatur-Eintrag „ref-<id>“, deshalb öffnet ein Klick den eingebauten Leser (data-buch) – genauso wie „S.“-Links
   aus der Planung. Ausfüllbare Formulare öffnet „Ausfüllen“ im PDF-Betrachter des Browsers (dort lassen sie sich ausfüllen).
   Plan: plan/REFERENDARIAT_PLAN.md */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const SVG = {
    lupe: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`,
    dok: '<svg viewBox="0 0 24 24"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h5"/></svg>',
    form: '<svg viewBox="0 0 24 24"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/><path d="M8 17l1-3 5.5-5.5 2 2L11 16z"/></svg>',
    word: '<svg viewBox="0 0 24 24"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8 12l1.3 5 1.7-4 1.7 4L14 12"/></svg>',
    stift: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
    runter: '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  };
  /* Gruppen in der Unterleiste: was zusammen gebraucht wird */
  const GRUPPEN = [
    { id: "planung", name: "Planung und Prüfung", kat: ["planung", "blp", "pruefung"] },
    { id: "fach", name: "Fachseminare", kat: ["ma", "de", "hsk"] },
    { id: "ausbildung", name: "Ausbildung", kat: ["formate", "vd", "vorlagen"] },
    { id: "grundlagen", name: "Recht und Bildungsplan", kat: ["recht", "bildung"] },
  ];
  let D = null;
  const laden = () => D ? Promise.resolve(D) : fetch("daten/referendariat.json").then(r => r.json()).then(d => (D = d));

  const zeile = e => {
    const meta = e.word ? "Word-Vorlage" : `${e.seiten} S.`;
    const haupt = e.word
      ? `<a class="rf-z" href="${esc(e.word)}" download><span class="rf-i">${SVG.word}</span><span class="rf-t"><b>${esc(e.titel)}</b><small>${meta}</small></span></a>`
      : `<a class="rf-z" href="#" data-buch="ref-${esc(e.id)}|${e.start || 1}"><span class="rf-i">${e.form ? SVG.form : SVG.dok}</span><span class="rf-t"><b>${esc(e.titel)}</b><small>${meta}${e.form ? " · ausfüllbar" : ""}</small></span></a>`;
    const extra = e.form ? `<a class="rf-k" href="referendariat/${esc(e.id)}.pdf" target="_blank" rel="noopener" data-tip="Im PDF-Betrachter ausfüllen">${SVG.stift}</a>`
      : e.word ? "" : `<a class="rf-k" href="referendariat/${esc(e.id)}.pdf" download data-tip="Herunterladen">${SVG.runter}</a>`;
    return `<div class="rf-zeile">${haupt}${extra}</div>`;
  };

  async function zeige(haupt, unterleiste, gruppe) {
    await laden();
    const g = GRUPPEN.find(x => x.id === gruppe);
    unterleiste(`<a href="#/referendariat" class="ul-l ${!g ? "aktiv" : ""}">Alle</a>` + GRUPPEN.map(x => `<a href="#/referendariat/${x.id}" class="ul-l ${x === g ? "aktiv" : ""}">${esc(x.name)}</a>`).join(""));
    const kats = D.kategorien.filter(k => !g || g.kat.includes(k.id));
    const inKat = k => [...D.eintraege.filter(e => e.kat === k && !e.gruppe), ...(D.auch || []).filter(a => a.kat === k).map(a => D.eintraege.find(e => e.id === a.id)).filter(Boolean)];
    /* viele gleichartige Dateien (z. B. inhaltliche Schwerpunkte je Fach) als eine Karte mit Chips */
    const gruppen = k => { const m = new Map(); D.eintraege.filter(e => e.kat === k && e.gruppe).forEach(e => m.set(e.gruppe, [...(m.get(e.gruppe) || []), e])); return [...m]; };
    const gruppeHtml = ([name, es]) => `<div class="rf-zeile rf-gruppe"><span class="rf-i">${SVG.dok}</span><div class="rf-t"><b>${esc(name)}</b>
      <div class="rf-chips">${es.map(e => `<a href="#" data-buch="ref-${esc(e.id)}|1" data-tip="${esc(e.seiten)} S.">${esc(e.kurz)}</a>`).join("")}</div></div></div>`;
    /* Ratgeber aus der Zeitschriftensammlung (nur mit Code geladen) stehen beim Vorbereitungsdienst */
    const rat = (window.Portal?.hefte() || []).filter(h => h.reihe === "bp" && /referendar/i.test(h.titel));
    const ratZeile = h => `<div class="rf-zeile"><a class="rf-z" href="#/zeitschriften/${esc(h.id)}"><span class="rf-i">${SVG.dok}</span><span class="rf-t"><b>${esc(h.titel)}</b><small>bildung+ · ${esc(h.jahr)}</small></span></a></div>`;
    haupt.innerHTML = `<div class="seite rf-seite"><label class="rf-such">${SVG.lupe}<input type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" aria-label="Unterlagen filtern" placeholder="Unterlagen filtern"></label><p class="rf-leer" hidden>Keine Unterlage gefunden.</p>${kats.map(k => {
      const es = inKat(k.id), gr = gruppen(k.id); const rz = k.id === "vd" ? rat : [];
      if (!es.length && !gr.length && !rz.length) return "";
      const hinweis = D.hinweise?.[k.id], links = D.links?.[k.id] || [];
      return `<section class="rf-kat" id="rf-${k.id}"><div class="bereich-titel"><h2>${esc(k.name)}</h2><span class="n">${es.length + rz.length + gr.reduce((n, g) => n + g[1].length, 0)}</span></div>
        ${hinweis || links.length ? `<p class="rf-hinweis">${esc(hinweis || "")}${links.map(l => ` <a href="${esc(l.url)}" target="_blank" rel="noopener">${SVG.link}${esc(l.text)}</a>`).join("")}</p>` : ""}
        <div class="rf-liste">${rz.map(ratZeile).join("")}${es.map(zeile).join("")}${gr.map(gruppeHtml).join("")}</div></section>`;
    }).join("")}</div>`;
    const feld = haupt.querySelector(".rf-such input");
    feld.oninput = () => filtern(haupt, feld.value);
  }

  /* Alle Wörter müssen im Titel oder im Namen des Bereichs stehen; der Name einer Karte mit Chips zählt für alle ihre Chips */
  const glatt = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss");
  function filtern(haupt, q) {
    const w = glatt(q).split(/\s+/).filter(Boolean), passt = t => { t = glatt(t); return w.every(x => t.includes(x)); };
    let alle = 0;
    haupt.querySelectorAll(".rf-kat").forEach(s => {
      let n = 0; const kat = s.querySelector("h2").textContent + " ";
      s.querySelectorAll(".rf-zeile").forEach(z => {
        const name = z.querySelector("b").textContent, chips = [...z.querySelectorAll(".rf-chips a")];
        chips.forEach(c => { c.hidden = !passt(kat + name + " " + c.textContent); });
        const k = chips.length ? chips.filter(c => !c.hidden).length : +passt(kat + name);
        z.hidden = !k; n += k;
      });
      s.hidden = !n; s.querySelector(".n").textContent = n; alle += n;
    });
    haupt.querySelector(".rf-leer").hidden = !!alle;
  }

  window.Referendariat = { zeige, laden };
})();
