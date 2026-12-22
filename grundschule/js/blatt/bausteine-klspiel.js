/* Arbeitsblatt – Spielanleitung (Klassenleben): die Regeln „Für die Kinder“ eines Spiels als Karte zum Austeilen,
   ganz-, halb- oder viertelseitig, mehrere Spiele auf einem Bogen. Daten: AB.KL_KARTEN (js/blatt/klassenleben-karten.js,
   erzeugt von tools/klassenleben.py aus inhalte/klassenleben/*.md). Gleicher Aufbau wie „Spielanleitung Wald“. */
(() => {
"use strict";
const { satz, txt, S, FARBE, PT, r2, baustein } = AB;
const T = (text, o, c) => AB.satzSprache ? AB.satzSprache(text, o, c) : satz(text, o);
const esc = s => String(s ?? "").replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
/* Farbfamilie Klassenleben-Spiele (Terrakotta), hell genug für den Druck – abschaltbar */
const TITEL = "#9a3b28", PUNKT = "#d9735d", FLAECHE = "#fbefe9";
const K = () => AB.KL_KARTEN || [];
const karte = id => K().find(k => k.id === id) || K()[0];
AB.festeTexte = [...(AB.festeTexte || []), "So geht's:", ...K().flatMap(k => [k.titel, ...k.kinder])];
const liste = d => { const l = (d.spiele || [d.spiel]).filter(id => K().some(k => k.id === id)); return l.length ? l : [K()[0]?.id].filter(Boolean); };

/* Text der Karte (Titel, „So geht's:“, Regeln mit Nummern) in Breite w bei Schriftgröße fs */
function text(d, c, k, w, fs, farbig) {
  const o = { fam: c.fam }, eng = w < 120 ? .7 : 1; let y = 0, svg = "";
  const t = T(`**${k.titel}**`, { ...o, size: fs * (eng < 1 ? 1.3 : 1.45), w, x0: 0, y0: y, farbe: farbig ? TITEL : FARBE.tinte }, c); svg += t.svg; y += t.h + fs * PT * .55 * eng;
  const lab = T("So geht's:", { ...o, size: fs * .82, w, x0: 0, y0: y, farbe: FARBE.grau }, c); svg += lab.svg; y += lab.h + fs * PT * .15;
  const r = fs * PT * .62, ein = r * 2 + fs * PT * .45;
  k.kinder.forEach((z, i) => {
    const s = T(z, { ...o, size: fs, w: w - ein, x0: ein, y0: y }, c), cy = y + fs * PT * .62;
    svg += S.kreis(r, cy, r, farbig ? { fill: PUNKT, farbe: "none" } : { farbe: FARBE.linie, d: .3 });
    svg += txt(r, cy + r * .42, String(i + 1), { fam: c.fam, size: fs * .78, b: true, anchor: "mitte", farbe: farbig ? "#fff" : FARBE.tinte, ohneHilfe: true });
    svg += s.svg; y += s.h + fs * PT * .35 * eng;
  });
  return { svg, h: y };
}
/* eine Karte im Kasten w × h: größte Schrift, die passt; Text etwas oberhalb der Mitte */
function kartenSvg(d, c, k, w, h) {
  const farbig = d.farbig !== false, pad = Math.min(8, Math.max(4, w * .05)), iw = w - 2 * pad, ih = h - 2 * pad;
  for (let fs = Math.min(c.size * 1.9, 26); fs >= 7; fs -= .5) {
    const t = text(d, c, k, iw, fs, farbig);
    if (t.h <= ih) {
      const frei = ih - t.h;
      return (farbig ? S.rect(pad * .4, pad * .4, w - pad * .8, h - pad * .8, { fill: FLAECHE, farbe: "none", rx: 3 }) : "")
        + `<g transform="translate(${r2(pad)} ${r2(pad + frei * .35)})">${t.svg}</g>`;
    }
  }
  return "";
}
/* Auswahl: Kategorien zugeklappt, Suche über alle Spiele; Zustand bleibt beim Neuzeichnen der Seitenleiste */
const offen = new Set(); let such = "";
const klein = t => String(t).toLowerCase(), passt = k => !such || klein(k.titel + " " + k.unter).includes(klein(such));
document.addEventListener("input", e => {
  const f = e.target.closest?.(".ab-klsp-such"); if (!f) return;
  such = f.value.trim();
  f.parentElement.querySelectorAll("details").forEach(d => { let n = 0;
    d.querySelectorAll("[data-id]").forEach(b => { b.hidden = !passt(karte(b.dataset.id)); n += !b.hidden; });
    d.hidden = !n; d.open = such ? n > 0 : offen.has(d.dataset.u); });
});
document.addEventListener("click", e => { const d = e.target.closest?.(".ab-klsp-wahl summary")?.parentElement; if (d && !such) offen[d.open ? "delete" : "add"](d.dataset.u); });
baustein("klspiel", {
  blatt: () => AB.BOGEN_BLATT(),
  name: "Spielanleitung", kat: "material", ohneBeispiel: true, neu: true,
  such: "spielanleitung anleitung spiel spiele regeln karte ausschneiden klassenleben bingo fußballquiz wanderrechnen fruchtsalat würfel bewegung",
  ic: "M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",
  neu: () => ({ anw: "", spiele: [K()[0]?.id].filter(Boolean), groesse: "halb", fuellen: true, farbig: true }),
  f: [
    { t: "eigen", k: "spiele", l: "Spiele", html: d => { const an = liste(d), gr = new Map();
      for (const k of K()) { if (!gr.has(k.unter)) gr.set(k.unter, []); gr.get(k.unter).push(k); }
      return `<div class="ab-klsp-wahl"><input type="search" class="ab-klsp-such" placeholder="Suchen …" autocomplete="off" spellcheck="false" value="${esc(such)}">${[...gr].map(([u, l]) => { const n = l.filter(k => an.includes(k.id)).length, da = l.filter(passt).length;
        return `<details data-u="${esc(u)}"${such ? (da ? " open" : " hidden") : offen.has(u) ? " open" : ""}><summary>${esc(u)}<small>${n ? `<b>${n}</b> / ` : ""}${l.length}</small></summary><div class="ab-klsp">${l.map(k => `<button class="${an.includes(k.id) ? "an" : ""}" data-a="spiel" data-id="${k.id}"${passt(k) ? "" : " hidden"}>${esc(k.titel)}</button>`).join("")}</div></details>`; }).join("")}</div>`; } },
    { t: "wahl", k: "groesse", l: "Größe", o: [["ganz", "Ganze Seite"], ["halb", "Halbe Seite"], ["viertel", "Viertel"]] },
    { t: "an", k: "fuellen", l: "Seite mit Kopien füllen", standard: true, wenn: d => d.groesse !== "ganz" },
    { t: "an", k: "farbig", l: "Farbig", standard: true },
  ],
  /* noch eine Anleitung derselben Größe: kommt in die vorhandene (füllt freie Felder, keine zweite Schneidekante) */
  zusammen(nb, b) {
    const g = nb.groesse || "halb"; if (g === "ganz" || (b.groesse || "halb") !== g) return false;
    nb.spiele = [...liste(nb), ...liste(b)]; nb.fuellen = false; return true;
  },
  aktion: { spiel(d, ds) { const l = liste(d); d.spiele = l.includes(ds.id) ? (l.length > 1 ? l.filter(x => x !== ds.id) : l) : [...l, ds.id]; } },
  render(d, c) {
    const gr = d.groesse || "halb", l = liste(d);
    const sp = gr === "viertel" ? 2 : 1, zeilen = gr === "ganz" ? 1 : 2, proSeite = sp * zeilen;
    const anzahl = d.fuellen === false || gr === "ganz" ? l.length : Math.max(proSeite, Math.ceil(l.length / proSeite) * proSeite);
    const cache = {};
    return AB.kartenBogen(c, d, sp, zeilen, anzahl, (i, w, h) => { const id = l[i % l.length]; return cache[id] ||= kartenSvg(d, c, karte(id), w, h); });
  },
});
/* Aus dem Klassenleben: „Als Anleitung drucken“ öffnet den Editor mit diesem Spiel */
AB.klSpielBaustein = id => ({ typ: "klspiel", spiele: [id], groesse: "halb", fuellen: true, farbig: true });
})();
