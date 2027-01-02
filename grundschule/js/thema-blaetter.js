/* Themenseite, Reiter „Aufgaben & Material“: alle fertigen Arbeitsblätter zum Thema, nach Klasse geordnet (Plan: plan/ARBEITSBLAETTER_THEMA_PLAN.md)
   – Verzeichnis daten/arbeitsblaetter.json (erzeugt von tools/beispielstunden/werkzeug.js index): die Blätter der Beispielstunden und die eigenen
     Blätter des Themas (daten/arbeitsblaetter/<fach>/<id>.json, Kennung „ab:<fach>/<id>“)
   – die Klasse kommt aus der Auswahl in der Unterleiste
   – Klick zeigt das Blatt groß mit Lösung; „Bearbeiten und drucken“ legt eine Kopie unter „Meine Blätter“ an */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let IDX = null;
  const verzeichnis = () => IDX ||= fetch("daten/arbeitsblaetter.json").then(r => { if (!r.ok) throw new Error("arbeitsblaetter.json"); return r.json(); }).catch(() => { IDX = null; return {}; });
  const STUFE = { basis: "Basis", erw: "Erweitert" };
  const niveau = s => STUFE[s] ? `<span class="tb-stufe">${STUFE[s]}</span>`
    : s ? `<span class="tb-sterne" title="Aufgaben auf ${s.length === 1 ? "einem Niveau" : s.length + " Niveaus"}" aria-label="Niveau ${[...s].join(", ")}">${[...s].map(n => "★".repeat(+n)).join(" ")}</span>` : "";

  /* Zeile aus dem Verzeichnis; key: Schlüssel für die Merkliste */
  const eintrag = ([klasse, name, von, id, st, kurz]) => ({ key: `bl:${von}|${id}`, klasse, name, von, id, st, kurz });

  /* box: Platz auf der Seite; key „fach/id“, klassen: gewählte Klassen (Set, leer = alle), kern: lädt den Arbeitsblatt-Kern */
  async function zeige(box, { key, klassen, kern }) {
    const alle = (await verzeichnis())[key] || [];
    if (!box.isConnected) return;
    if (!alle.length) { box.closest(".abschnitt")?.remove(); return; }
    const l = alle.map(eintrag).filter(x => !klassen.size || klassen.has(+x.klasse));
    if (!l.length) { box.innerHTML = `<p class="tb-leer">Für die gewählte Klasse gibt es hier kein Blatt.</p>`; return; }
    const gruppen = Object.groupBy ? Object.groupBy(l, x => x.klasse) : l.reduce((a, x) => ((a[x.klasse] ||= []).push(x), a), {});
    box.innerHTML = Object.keys(gruppen).sort().map(k => `<section class="tb-g"><h3>Klasse ${esc(k)}</h3><div class="tb-raster" data-k="${esc(k)}"></div></section>`).join("");
    const raster = Object.keys(gruppen).sort().map(k => [box.querySelector(`[data-k="${k}"]`), gruppen[k]]);
    raster.forEach(([r, xs]) => zeichne(r, xs));
    try { await kern(); } catch (e) { console.error(e); return; }
    for (const [r, xs] of raster) await vorschau(r, xs);
  }

  /* Karten für beliebige Blätter (auch Merkliste); x.wo: Zeile über dem Namen, wenn die Klasse nicht schon darüber steht */
  async function karten(raster, l, kern) {
    zeichne(raster, l);
    try { await kern(); } catch (e) { console.error(e); return; }
    await vorschau(raster, l);
  }
  /* Eine Karte; i: Nummer in der Liste der Seite, unten: Zeile unter dem Namen. Auch in der Übersicht (js/blaetter-uebersicht.js) */
  const herkunft = x => x.von.startsWith("ab:") ? `<p>${esc(x.kurz)}</p>` : `<a href="#/gestalten/planung/beispiele/${esc(x.von)}" data-tip="Beispielstunde ansehen">${esc(x.kurz)}</a>`;
  const karte = (x, i, unten = herkunft(x)) => `
      <article class="tb-blatt" data-i="${i}" data-mzkarte="${esc(x.key)}"><button class="tb-bild" aria-label="${esc(x.name)} groß zeigen"></button>
        ${x.wo ? `<small>${esc(x.wo)}</small>` : ""}<b>${esc(x.name)}</b>${niveau(x.st)}${unten}${Merk.knopf(x.key)}</article>`;
  function zeichne(raster, l) {
    raster.innerHTML = l.map((x, i) => karte(x, i)).join("");
    raster.onclick = e => {
      const el = e.target.closest(".tb-blatt"); if (!el || e.target.closest("a")) return;
      oeffne(l[+el.dataset.i]).catch(console.error);
    };
  }
  /* Vorschaubilder nacheinander, damit die Seite bedienbar bleibt */
  async function vorschau(raster, l) {
    for (const [i, x] of l.entries()) {
      if (!raster.isConnected) return;
      try { const el = raster.querySelector(`[data-i="${i}"] .tb-bild`); if (el) await bild(el, x); } catch (e) { console.error(e); }
      await new Promise(f => setTimeout(f));
    }
  }
  const doc = async x => { const b = await Beispielstunden.holen(x.von), y = b.blaetter.find(z => z.id === x.id); return { b, y, d: Beispielstunden.blattDoc(y) }; };
  /* erste Seite als Bild in den Knopf (der Arbeitsblatt-Kern muss geladen sein) */
  async function bild(el, x) {
    let h = gesetzt.get(x.key);
    if (!h) {
      const { d } = await doc(x); await AB.sprachenBereit?.(d);
      const s = Beispielstunden.seiten(d, "tb" + x.key.replace(/\W/g, "_")); if (!s.length) return;
      h = s[0] + (s.length > 1 ? `<span class="tb-n">${s.length} Seiten</span>` : "");
    }
    gesetzt.delete(x.key); gesetzt.set(x.key, h); if (gesetzt.size > 60) gesetzt.delete(gesetzt.keys().next().value);
    el.innerHTML = h;
  }
  /* Ein Blatt zu setzen dauert am Handy bis zu einer Viertelsekunde. Die letzten 60 bleiben deshalb gemerkt, für Zurück, Filter und Rollen.
     Im Editor lassen sich Dinge umstellen, die auch hier gelten: danach neu setzen */
  const gesetzt = new Map(); addEventListener("hashchange", () => { if (/^#\/arbeitsblatt/.test(location.hash)) gesetzt.clear(); });
  /* Blatt groß zeigen; die Kopie zum Bearbeiten kommt in einen Ordner mit dem Namen des Themas */
  async function oeffne(x) {
    const { b, y, d } = await doc(x), thema = b.thema || x.von.replace(/^ab:/, "");
    await Beispielstunden.zeigeBlatt(d, x.name, async () => { const m = await Beispielstunden.blaetterAnlegen({ ...b, blaetter: [y] }, window.Portal.themaTitel(thema)); location.hash = "#/arbeitsblatt/" + m.get(y.id).id; }, "Bearbeiten und drucken", x.key);
  }
  window.ThemaBlaetter = { zeige, karten, karte, bild, oeffne, eintrag, verzeichnis };
})();
