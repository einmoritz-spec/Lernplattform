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

  /* Eintrag des Verzeichnisses als Objekt; key = Thema „fach/id“ */
  const eintrag = ([klasse, name, von, id, st, kurz], i, key) => ({ i, klasse, name, von, id, st, kurz, key });
  /* Eine Karte: Bild (füllt vorschau), Name, Niveau, Zeile darunter (unten). Auch in der Übersicht (js/blaetter-uebersicht.js) */
  const karte = (x, unten = "") => `
      <article class="tb-blatt" data-i="${x.i}"><span class="tb-rahmen"><button class="tb-bild" aria-label="${esc(x.name)} groß zeigen"></button>${window.Merk?.knopf("bl:" + x.von + "|" + x.id) || ""}</span>
        <b>${esc(x.name)}</b>${niveau(x.st)}${unten}</article>`;
  const doc = async x => { const b = await Beispielstunden.holen(x.von), y = b.blaetter.find(z => z.id === x.id); return { b, y, d: Beispielstunden.blattDoc(y) }; };
  /* erste Seite als Bild (der Arbeitsblatt-Kern muss geladen sein) */
  async function vorschau(bild, x) {
    const { d } = await doc(x); await AB.sprachenBereit?.(d);
    const s = Beispielstunden.seiten(d, "tb" + x.i); if (!s.length) return;
    bild.innerHTML = s[0] + (s.length > 1 ? `<span class="tb-n">${s.length} Seiten</span>` : "");
  }
  /* Blatt groß mit Lösung; „Bearbeiten und drucken“ legt die Kopie im Ordner mit dem Namen des Themas ab */
  async function gross(x, titel) {
    const { b, y, d } = await doc(x);
    await Beispielstunden.zeigeBlatt(d, x.name, async () => { const m = await Beispielstunden.blaetterAnlegen({ ...b, blaetter: [y] }, titel); location.hash = "#/arbeitsblatt/" + m.get(y.id).id; }, "Bearbeiten und drucken");
  }

  /* box: Platz auf der Seite; t: Thema { titel }, key „fach/id“, klassen: gewählte Klassen (Set, leer = alle), kern: lädt den Arbeitsblatt-Kern */
  async function zeige(box, { key, titel, klassen, kern }) {
    const alle = (await verzeichnis())[key] || [];
    if (!box.isConnected) return;
    if (!alle.length) { box.closest(".abschnitt")?.remove(); return; }
    const l = alle.map((e, i) => eintrag(e, i, key)).filter(x => !klassen.size || klassen.has(+x.klasse));
    if (!l.length) { box.innerHTML = `<p class="tb-leer">Für die gewählte Klasse gibt es hier kein Blatt.</p>`; return; }
    const gruppen = Object.groupBy ? Object.groupBy(l, x => x.klasse) : l.reduce((a, x) => ((a[x.klasse] ||= []).push(x), a), {});
    box.innerHTML = Object.keys(gruppen).sort().map(k => `<section class="tb-g"><h3>Klasse ${esc(k)}</h3><div class="tb-raster">${gruppen[k].map(x => karte(x, x.von.startsWith("ab:") ? `<p>${esc(x.kurz)}</p>` : `<a href="#/gestalten/planung/beispiele/${esc(x.von)}" data-tip="Beispielstunde ansehen">${esc(x.kurz)}</a>`)).join("")}</div></section>`).join("");
    box.onclick = async e => {
      const el = e.target.closest(".tb-blatt"); if (!el || e.target.closest("a")) return;
      const x = l.find(q => q.i === +el.dataset.i);
      try { await gross(x, titel); } catch (err) { console.error(err); }
    };
    /* Vorschaubilder nacheinander, damit die Seite bedienbar bleibt */
    try { await kern(); } catch (e) { console.error(e); return; }
    for (const x of l) {
      if (!box.isConnected) return;
      const bild = box.querySelector(`[data-i="${x.i}"] .tb-bild`); if (!bild) continue;
      try { await vorschau(bild, x); } catch (e) { console.error(e); }
      await new Promise(f => setTimeout(f));
    }
  }
  window.ThemaBlaetter = { zeige, verzeichnis, eintrag, karte, vorschau, gross };
})();
