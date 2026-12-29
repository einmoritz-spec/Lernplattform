/* Merkliste: Lesezeichen für Themen, Beispielstunden, fertige Arbeitsblätter und Klassenleben-Ideen; Seite #/merkliste
   Gespeichert wird je Eintrag ein Schlüssel in gsp.merk (Portal.merkListe):
     „fach/id“ Thema · „st:<Kennung>“ Beispielstunde · „bl:<Kennung>|<Blatt>“ fertiges Arbeitsblatt (Kennung wie in js/planung-beispiele.js, auch „ab:…“) · „kl:<id>“ Klassenleben
   Merk.knopf(schlüssel) liefert das Lesezeichen als HTML. Den Klick behandelt diese Datei für die ganze App, auch auf Karten, die selbst anklickbar sind. */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hat = key => window.Portal.merkListe().includes(key);
  const wort = an => an ? "Gemerkt" : "Merken";

  /* ohne klasse: runder Knopf oben rechts in einem Element mit position:relative */
  const knopf = (key, klasse = "mz-ecke") => { const an = hat(key);
    return `<button type="button" class="${klasse}${an ? " an" : ""}" data-mz="${esc(key)}" data-ansehen data-tip="${wort(an)}" aria-label="Merken" aria-pressed="${an}"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button>`; };
  const huelle = (key, html) => `<div class="mz-h" data-mzkarte="${esc(key)}">${html}${knopf(key)}</div>`;

  document.addEventListener("click", e => {
    const auf = e.target.closest?.("[data-mzblatt]");
    if (auf && !e.ctrlKey && !e.metaKey) { e.preventDefault(); e.stopPropagation(); oeffne(auf.dataset.mzblatt).catch(console.error); return; }
    const k = e.target.closest?.("[data-mz]"); if (!k) return;
    e.preventDefault(); e.stopPropagation();
    const key = k.dataset.mz, an = window.Portal.merkUmschalten(key);
    /* dasselbe Lesezeichen kann mehrfach zu sehen sein (Karte und großes Blatt) */
    document.querySelectorAll("[data-mz]").forEach(x => { if (x.dataset.mz !== key) return; x.classList.toggle("an", an); x.dataset.tip = wort(an); x.setAttribute("aria-pressed", an); });
    /* auf der Merkliste bleibt die Karte blass stehen, bis man die Seite verlässt: ein zweiter Klick holt sie zurück */
    document.querySelectorAll("[data-mzkarte]").forEach(x => { if (x.dataset.mzkarte === key) x.classList.toggle("mz-weg", !an); });
  }, true);

  const beispiele = () => Promise.all([window.Portal.cssLaden("css/planung.css"), window.Portal.cssLaden("css/planung-beispiele.css"), window.Beispielstunden || window.Portal.ladeSkript("js/planung-beispiele.js")]);

  /* Alles Gemerkte, was es noch gibt, in der Reihenfolge des Merkens: { key, art, t, … } */
  async function eintraege({ Z, klassenleben }) {
    const l = Z.merk, mit = v => l.some(k => k.startsWith(v)), themen = new Map(Z.index.map(t => [t.fach + "/" + t.id, t]));
    const [stunden, blaetter, kl] = await Promise.all([
      mit("st:") ? beispiele().then(() => Beispielstunden.verzeichnis()).catch(() => []) : [],
      mit("bl:") ? ThemaBlaetter.verzeichnis() : {},
      mit("kl:") ? klassenleben().catch(() => null) : null]);
    const st = new Map(stunden.map(x => ["st:" + x.id, x])), bl = new Map();
    if (mit("bl:")) for (const [thema, xs] of Object.entries(blaetter)) for (const z of xs) { const x = ThemaBlaetter.eintrag(z); bl.set(x.key, { ...x, thema }); }
    return l.map(key => {
      if (themen.has(key)) return { key, art: "thema", t: themen.get(key) };
      const s = st.get(key); if (s) return themen.has(s.thema) ? { key, art: "stunde", t: themen.get(s.thema), s } : null;
      const b = bl.get(key); if (b) return themen.has(b.thema) ? { key, art: "blatt", t: themen.get(b.thema), b } : null;
      const e = kl?.eintraege.find(e => "kl:" + e.id === key); return e ? { key, art: "kl", e, kat: kl.kategorien.find(k => k.id === e.kategorie) } : null;
    }).filter(Boolean);
  }

  /* Gemerktes Blatt groß zeigen (Startseite) */
  async function oeffne(key) {
    const alle = await ThemaBlaetter.verzeichnis();
    for (const xs of Object.values(alle)) for (const z of xs) { const x = ThemaBlaetter.eintrag(z); if (x.key === key) { await beispiele(); return ThemaBlaetter.oeffne(x); } }
  }

  /* Noch nichts gemerkt: Szene über die ganze Seite (js/leer-szene.js) mit Wegen dorthin, wo es Lesezeichen gibt */
  function leer(ziel) {
    ziel.innerHTML = `<div class="seite mz-leer-kopf"><div class="bereich-titel"><h2>Merkliste</h2></div></div>
      <div class="mz-leer"><b>Noch nichts gemerkt</b><p>Tippe auf das Lesezeichen <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg> und du findest es hier wieder.</p>
      <div class="ls-wege"><a class="haupt" href="#/blaetter">Fertige Blätter</a><a href="#/gestalten/planung/beispiele">Beispielstunden</a><a href="#/gestalten">Klassenleben</a></div></div>`;
    const el = ziel.querySelector(".mz-leer"); el.style.setProperty("--ls-top", Math.round(el.getBoundingClientRect().top + scrollY) + "px"); LeerSzene.an(el, "merkliste");
  }

  /* ctx: { Z, klassenleben, klBereit, karte, kern, da } */
  async function seite(ziel, ctx) {
    const alle = await eintraege(ctx), nur = art => alle.filter(x => x.art === art);
    const th = nur("thema"), st = nur("stunde"), bl = nur("blatt"); let kl = nur("kl");
    if (kl.length) try { await ctx.klBereit(); } catch { kl = []; }
    if (!ctx.da()) return;
    const teil = (id, name, l, html) => l.length ? `<section class="mz-teil" id="merk-${id}"><h3>${name}<small>${l.length}</small></h3>${html()}</section>` : "";
    if (!th.length && !st.length && !bl.length && !kl.length) return leer(ziel);
    ziel.innerHTML = `<div class="seite"><div class="bereich-titel"><h2>Merkliste</h2></div>
      ${teil("themen", "Themen", th, () => `<div class="raster">${th.map(x => huelle(x.key, ctx.karte(x.t))).join("")}</div>`)}
      ${teil("stunden", "Beispielstunden", st, () => `<div class="pb-raster">${st.map(x => Beispielstunden.karte(x.s, x.t.titel)).join("")}</div>`)}
      ${teil("blaetter", "Arbeitsblätter", bl, () => `<div class="tb-raster"></div>`)}
      ${teil("ideen", "Klassenleben", kl, () => `<div class="kl-karten">${kl.map(x => huelle(x.key, KLeben.karte(x.e, x.e.kategorie).replace('class="kl-k', `style="--kl:${x.kat?.farbe}" class="kl-k`))).join("")}</div>`)}</div>`;
    if (bl.length) { await beispiele(); await ThemaBlaetter.karten(ziel.querySelector("#merk-blaetter .tb-raster"), bl.map(x => ({ ...x.b, wo: `Klasse ${x.b.klasse} · ${x.t.titel}` })), ctx.kern); }
  }

  window.Merk = { knopf, huelle, hat, eintraege, oeffne, seite };
})();
