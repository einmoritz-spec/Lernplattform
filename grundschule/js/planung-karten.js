/* Stundenplanung · „Vorher erledigen“ und „Karten und Texte“
   p.vorher = [{ id, t, tage, ok }]           Vorbereitung mit Vorlauf (0 = am selben Tag); die Woche erinnert rechtzeitig daran
   p.karten = [{ id, name, art, gr, stufe, saetze, liste: [{ v, r, bild, bq, n }], text }]
     art „karten“: Vorderseite v, Rückseite r, n = wie oft diese Karte im Satz liegt (sonst 1);
     bild = App-Bild („bilder/…“), Bildzeichen („zeichen:schauen“), Punktbild („punkte:7“), Zeigeruhr („uhr:7“, „uhr:7:30“), leeres Feld zum Malen oder Einkleben („malen“) oder eigenes Bild („data:image/…“); gr = streifen | klein | mittel | gross
     art „text“: Vorlesetext, Reim, Tafelbild …; stufe „“ | basis | erw; saetze = wie oft die Karten gedruckt werden
   bq = Quelle eines eigenen Bilds (Aufbau: plan/BILDQUELLEN.md); fehlt sie, zeigt das Fenster „Quelle fehlt“
   quelleAus = true: Bildquellen nicht auf die Karten drucken (fehlt es, stehen sie klein am unteren Kartenrand)
   Im Verlauf liegen Karten als Material { typ: "karten", ref: id, name }. */
window.PlanKarten = (() => {
  const L = () => window.PL;
  const s = (w, x = "") => `<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#1e2633" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${w}</g>${x}</svg>`;
  const kopf = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r - 4} ${y + r + 17}v-5a${r + 4} ${r + 4} 0 0 1 ${2 * r + 8} 0v5"/>`;
  const ZEICHEN = {
    schauen: ["Schauen", s(`<path d="M6 32s10-16 26-16 26 16 26 16-10 16-26 16S6 32 6 32z"/><circle cx="32" cy="32" r="8"/>`)],
    hoeren: ["Zuhören", s(`<path d="M20 26a13 13 0 0 1 26 0c0 9-9 11-10 19-1 7-9 9-13 4"/><path d="M27 27a6 6 0 0 1 12 0c0 4-5 4-5 9"/>`)],
    sprechen: ["Sprechen", s(`<path d="M10 12h44v30H30L18 54V42h-8z"/><path d="M20 23h24M20 31h16"/>`)],
    leise: ["Leise", s(`<circle cx="32" cy="30" r="20"/><path d="M24 25v1M40 25v1M26 39h12"/><path d="M32 33v23"/>`)],
    lesen: ["Lesen", s(`<path d="M32 18c-6-5-14-6-24-6v36c10 0 18 1 24 6 6-5 14-6 24-6V12c-10 0-18 1-24 6zM32 18v36"/>`)],
    schreiben: ["Schreiben", s(`<path d="M12 52l4-14L42 12l10 10-26 26z"/><path d="M36 18l10 10M34 54h20"/>`)],
    malen: ["Malen", s(`<path d="M50 10 30 34l6 6 20-24z"/><path d="M28 36c-8 0-8 10-18 12 6 8 24 8 26-4"/>`)],
    schneiden: ["Schneiden", s(`<circle cx="16" cy="46" r="7"/><circle cx="48" cy="46" r="7"/><path d="M20 40 44 8M44 40 20 8"/>`)],
    kleben: ["Kleben", s(`<path d="M22 26h20v30H22zM26 26v-8h12v8M28 18V8h8v10M22 38h20"/>`)],
    bauen: ["Bauen", s(`<path d="M8 36h22v18H8zM34 36h22v18H34zM21 14h22v18H21z"/>`)],
    allein: ["Allein", s(kopf(32, 22, 10))],
    zuzweit: ["Zu zweit", s(kopf(19, 24) + kopf(45, 24))],
    gruppe: ["In der Gruppe", s(kopf(32, 13, 6) + kopf(14, 33, 6) + kopf(50, 33, 6))],
    kreis: ["Sitzkreis", s(Array.from({ length: 8 }, (_, i) => `<circle cx="${(32 + 21 * Math.cos(i * Math.PI / 4)).toFixed(1)}" cy="${(32 + 21 * Math.sin(i * Math.PI / 4)).toFixed(1)}" r="5"/>`).join(""))],
    tauschen: ["Tauschen", s(`<path d="M10 24h40M40 12l12 12-12 12M54 44H14M24 34 12 44l12 12"/>`)],
    warten: ["Warten", s(`<path d="M18 8h28M18 56h28M22 8c0 14 20 16 20 24S22 42 22 56M42 8c0 14-20 16-20 24s20 10 20 24"/>`)],
    holen: ["Holen", s(`<path d="M8 28h48l-5 26H13zM20 28l8-18M44 28l-8-18"/>`)],
    aufraeumen: ["Aufräumen", s(`<path d="M10 30h44v24H10zM32 6v28M22 24l10 10 10-10"/>`)],
    waschen: ["Hände waschen", s(`<path d="M12 14h24a8 8 0 0 1 8 8v4M12 8v14M44 34v4M38 44v4M50 44v4M44 52v4"/>`)],
    fuehlen: ["Fühlen", s(`<path d="M20 34V17a4 4 0 0 1 8 0v13M28 28V11a4 4 0 0 1 8 0v17M36 29V15a4 4 0 0 1 8 0v22c0 11-5 18-14 18-8 0-12-5-20-19a4 4 0 0 1 7-4l5 6"/>`)],
    klopfen: ["Klopfen", s(`<path d="M18 30h24v16a8 8 0 0 1-8 8h-8a8 8 0 0 1-8-8zM18 30v-6h6v6M24 24v-3h6v9M30 21h6v9M36 24h6v6M14 14l-4-5M28 12V6M42 14l4-5"/>`)],
    klatschen: ["Klatschen", s(`<path d="M20 52 12 34c-1-4 4-6 6-3l6 9V16c0-5 7-5 7 0v34M44 52l8-18c1-4-4-6-6-3l-6 9V16c0-5-7-5-7 0M20 8l-3-4M32 7V2M44 8l3-4"/>`)],
    bewegen: ["Bewegen", s(`<circle cx="38" cy="11" r="6"/><path d="M34 22 22 28l-4 9M34 22l-3 16 10 7-2 13M31 38l-6 9-13 2M34 22l8 8h9"/>`)],
    essen: ["Essen", s(`<path d="M18 8v14a6 6 0 0 0 12 0V8M24 8v48M44 56V8c-7 3-8 16-8 24h8"/>`)],
    messen: ["Messen", s(`<path d="M6 24h52v18H6zM14 24v8M22 24v5M30 24v8M38 24v5M46 24v8"/>`)],
    lupe: ["Untersuchen", s(`<circle cx="27" cy="27" r="17"/><path d="M40 40l16 16"/>`)],
    fragen: ["Fragen", s(`<path d="M22 22a10 10 0 1 1 15 9c-4 2-5 4-5 9M32 50v1"/>`)],
    gut: ["Daumen hoch", s(`<path d="M10 30h10v24H10zM20 32l10-20c6 0 7 4 6 9l-2 7h15c4 0 6 4 4 7l-6 16c-1 2-3 3-5 3H20"/>`)],
    schlecht: ["Daumen runter", s(`<g transform="translate(0 64) scale(1 -1)"><path d="M10 30h10v24H10zM20 32l10-20c6 0 7 4 6 9l-2 7h15c4 0 6 4 4 7l-6 16c-1 2-3 3-5 3H20"/></g>`)],
    sonne: ["Sonne", s(`<circle cx="32" cy="32" r="11"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5"/>`)],
    wasser: ["Wasser", s(`<path d="M32 8c10 14 16 21 16 30a16 16 0 0 1-32 0c0-9 6-16 16-30z"/>`)],
    wind: ["Wind", s(`<path d="M6 24h32c9 0 9-13 0-13M6 34h44c9 0 9 13 0 13M6 44h22c8 0 8 11 0 11"/>`)],
    stein: ["Stein", s(`<path d="M6 48 12 28 28 16 46 20 58 38 54 50 10 52zM12 28l16 6 18-14M28 34l-4 18M28 34l30 4"/>`)],
    pflanze: ["Pflanze", s(`<path d="M32 56V26M32 38c-12 0-17-6-18-16 12 0 18 6 18 16zM32 30c0-11 6-17 18-18 0 12-7 18-18 18zM18 56h28"/>`)],
    haus: ["Haus", s(`<path d="M8 32 32 10l24 22M14 28v26h36V28M27 54V40h10v14"/>`)],
    riechen: ["Riechen", s(`<path d="M34 8c-2 12-14 22-14 32 0 6 5 8 9 6 2 6 12 6 14-1 5-1 6-7 3-11"/><path d="M12 50c3 3 0 6 3 8M50 50c3 3 0 6 3 8"/>`)],
    schmecken: ["Schmecken", s(`<path d="M8 26c8-8 16-8 24-4 8-4 16-4 24 4-6 12-14 16-24 16S14 38 8 26zM8 26c16 4 32 4 48 0"/><path d="M24 41v6a8 8 0 0 0 16 0v-6M32 42v6"/>`)],
    plus: ["Kommt dazu", s(`<path d="M32 12v40M12 32h40"/>`)],
    minus: ["Geht weg", s(`<path d="M12 32h40"/>`)],
    pfeil: ["Pfeil nach rechts", s(`<path d="M8 32h46M38 16l16 16-16 16"/>`)],
    links: ["Pfeil nach links", s(`<path d="M56 32H10M26 16 10 32l16 16"/>`)],
    oben: ["Pfeil nach oben", s(`<path d="M32 56V10M16 26l16-16 16 16"/>`)],
    unten: ["Pfeil nach unten", s(`<path d="M32 8v46M16 38l16 16 16-16"/>`)],
    ja: ["Ja", s(`<path d="M12 34l14 14 26-32"/>`)],
    nein: ["Nein", s(`<path d="M16 16l32 32M48 16 16 48"/>`)],
  };
  const zeichen = b => /^zeichen:/.test(b || "") ? ZEICHEN[b.slice(8)] : null;

  /* ---------- Darstellung ---------- */
  const GR = { streifen: ["Satzstreifen", 1, 8, 34], klein: ["Klein", 3, 7, 39], mittel: ["Mittel", 2, 4, 68], gross: ["Groß", 1, 2, 137] }; // Name, Spalten, Zeilen je A4-Seite, Höhe in mm
  const STUFE = { "": "Alle", basis: "Basis", erw: "Erweitert" };
  const neuId = () => L().uid();
  /* Punktbild in Fünfergruppen, je Reihe zehn */
  const punkte = b => { const n = Math.min(100, +(/^punkte:(\d+)$/.exec(b || "")?.[1] || 0)); if (!n) return ""; const sp = n <= 5 ? n : n <= 10 ? 5 : 10, ze = Math.ceil(n / sp);
    return `<svg viewBox="0 0 ${sp * 12 + (sp > 5 ? 6 : 0)} ${ze * 12 + (ze > 5 ? 6 : 0)}" aria-hidden="true"><g fill="currentColor">${Array.from({ length: n }, (_, i) => { const x = i % sp, y = Math.floor(i / sp); return `<circle cx="${x * 12 + 6 + (sp > 5 && x > 4 ? 6 : 0)}" cy="${y * 12 + 6 + (ze > 5 && y > 4 ? 6 : 0)}" r="4.6"/>`; }).join("")}</g></svg>`; };
  /* Zeigeruhr */
  const uhr = b => { const [, h, m] = /^uhr:(\d{1,2})(?::([0-5]\d))?$/.exec(b || "") || []; if (h == null || +h > 24) return ""; const min = +(m || 0), z = (w, r) => `${(32 + r * Math.sin(w * Math.PI / 180)).toFixed(1)} ${(32 - r * Math.cos(w * Math.PI / 180)).toFixed(1)}`;
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#fff" stroke="#1e2633" stroke-width="2.5"/>${Array.from({ length: 12 }, (_, i) => `<text x="${z((i + 1) * 30, 22.5).split(" ")[0]}" y="${(+z((i + 1) * 30, 22.5).split(" ")[1] + 2.7).toFixed(1)}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e2633">${i + 1}</text>`).join("")}<path d="M32 32L${z((+h % 12) * 30 + min / 2, 12)}" stroke="#1e2633" stroke-width="3.6" stroke-linecap="round"/><path d="M32 32L${z(min * 6, 18)}" stroke="#1e2633" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="32" r="2" fill="#1e2633"/></svg>`; };
  const bildHtml = b => { if (/^uhr:/.test(b || "")) return uhr(b); if (b === "malen") return `<span class="pk-malen"></span>`; if (/^punkte:/.test(b || "")) return punkte(b); const z = zeichen(b); return z ? z[1] : b ? `<img src="${L().esc(/^data:image\/svg/.test(b) ? b.replace(/#/g, "%23") : b)}" alt="">` : ""; }; // ein rohes „#“ beendet die Daten-Adresse
  const hatRueck = k => k.art !== "text" && (k.liste || []).some(x => x.r);
  const imSatz = k => k.liste.reduce((a, x) => a + Math.max(1, +x.n || 1), 0);
  const anzahl = k => k.art === "text" ? "Text" : `${imSatz(k)} ${imSatz(k) === 1 ? "Karte" : "Karten"}${k.saetze > 1 ? ` · ${k.saetze} Sätze` : ""}`;
  const fehlt = (p, id) => !(p.karten || []).some(k => k.id === id);

  /* Kleine Vorschau eines Kartensatzes (Beispielansicht, Kasten in der Planung) */
  const vorschau = (k, n = 4) => { const { esc } = L(); return k.art === "text" ? `<span class="pk-vt">${esc(k.text || "")}</span>`
    : `<span class="pk-vk">${k.liste.slice(0, n).map(x => `<i>${x.bild ? bildHtml(x.bild) : ""}${x.v ? `<em>${esc(x.v)}</em>` : ""}</i>`).join("")}${k.liste.length > n ? `<small>+${k.liste.length - n}</small>` : ""}</span>`; };
  const kachel = k => { const { esc } = L(); return `<button class="pk-kachel" data-karten="${esc(k.id)}"><b>${esc(k.name || "Karten")}</b><small>${esc([anzahl(k), k.stufe ? STUFE[k.stufe] : ""].filter(Boolean).join(" · "))}</small>${vorschau(k)}</button>`; };

  /* Schriftgröße in pt: die größte, mit der alle Karten eines Satzes auf ihre Karte passen; gleich für den ganzen Satz.
     GF: innere Breite und Höhe in mm, größte und kleinste Schrift. Passt ein Text auch klein nicht, ist passt = false. */
  const GF = { streifen: [180, 28, 36, 14], klein: [57, 33, 48, 10], mittel: [86, 59, 72, 11], gross: [172, 120, 150, 16] };
  let stift;
  function schrift(k, seite) {
    const gr = GF[k.gr] ? k.gr : "mittel", [W, H, max, min] = GF[gr], c = stift ||= document.createElement("canvas").getContext("2d"), pt = .3528;
    const l = (k.liste || []).filter(x => x[seite]).map(x => { const bild = seite === "v" && x.bild; return { t: String(x[seite]).split("\n").map(z => z.split(/[ \t]+/)), w: gr === "streifen" && bild ? W - 34 : W, h: H, bild: bild && gr !== "streifen" }; });
    const geht = (g, anteil) => l.every(({ t, w, h, bild }) => { c.font = `700 ${g}px Nunito, sans-serif`; const b = x => c.measureText(x).width * pt; let n = 0;
      for (const z of t) { n++; let akt = ""; for (const wo of z) { if (b(wo) > w) return false; const neu = akt ? akt + " " + wo : wo; if (b(neu) > w) { n++; akt = wo; } else akt = neu; } }
      return n * g * pt * 1.3 <= (bild ? h * anteil : h); });
    // Mit Bild: erst dem Bild knapp zwei Drittel lassen, solange die Schrift gut lesbar bleibt, sonst halb und halb
    for (let g = max; g >= min * 1.6; g--) if (geht(g, .36)) return { g, passt: true };
    for (let g = max; g >= min; g--) if (geht(g, .5)) return { g, passt: true };
    return { g: min, passt: false };
  }

  /* ---------- Drucken: A4 hoch, Schneidelinien, Rückseiten gespiegelt ---------- */
  const appBild = b => /^bilder\//.test(b || ""), eigenesFoto = b => /^data:image\/(?!svg)/.test(b || "");
  const mitQuelle = x => appBild(x.bild) || eigenesFoto(x.bild), ohneQuelle = l => l.filter(k => !k.quelleAus).flatMap(k => (k.liste || []).filter(x => eigenesFoto(x.bild) && !x.bq));
  /* „Woher ist das Bild?“ aus dem Arbeitsblatt-Editor. Das Fenster braucht AB.bq; ist der Editor nicht geladen, gibt es AB nur,
     solange gefragt wird, sonst hielte der Rest der App den Editor für geladen. */
  const skript = src => new Promise((ok, nein) => { const e = document.createElement("script"); e.src = src; e.onload = ok; e.onerror = () => nein(new Error(src)); document.head.append(e); });
  let leihAB = null;
  async function nachQuelle(x) {
    const leihen = !window.AB; if (leihen) window.AB = leihAB ||= {};
    try {
      if (!window.AB.bq) await skript("js/blatt/bildquellen.js"); if (!window.ABQuelle) await skript("js/blatt/quelle-fragen.js");
      const q = await window.ABQuelle.frage({ src: x.bild, q: x.bq || null, aendern: !!x.bq });
      if (q) x.bq = q; else if (q === null) delete x.bq;   // undefined: ohne Angabe geschlossen, alles bleibt
      return q;
    } catch { window.PlanKlassen?.hinweis("Die Quelle ließ sich gerade nicht abfragen"); return undefined; }
    finally { if (leihen && window.AB === leihAB) delete window.AB; }
  }
  /* Vor dem Drucken an fehlende Quellen erinnern. true = drucken */
  async function quellenPruefen(l, aendern) {
    const f = ohneQuelle(l); if (!f.length || !aendern) return true;
    try { if (!window.ABFrage) await skript("js/blatt/frage.js"); } catch { return true; }
    const w = await window.ABFrage.frage({ titel: f.length === 1 ? "Bei einem Bild fehlt die Quelle" : `Bei ${f.length} Bildern fehlt die Quelle`, text: "Du kannst sie jetzt eintragen oder ohne Angabe weitermachen.", ja: "Trotzdem drucken", nein: "Eintragen" });
    if (w === false) for (const x of f) { if (!await nachQuelle(x)) break; aendern(); }
    return w === true || w === false && !ohneQuelle(l).length;
  }
  /* Bildquellen (plan/BILDQUELLEN.md): Die Skripte laufen nur im Druckfenster, der Arbeitsblatt-Editor lädt seine eigenen */
  function quellenZeigen(w) {
    const bq = w.AB?.bq; if (!bq) return;
    for (const f of w.document.querySelectorAll("[data-quelle], [data-bq]")) { const t = bq.text(f.dataset.bq ? JSON.parse(f.dataset.bq) : bq.appQuelle(f.dataset.quelle)); if (t) { const s = w.document.createElement("small"); s.className = "pk-quelle"; s.textContent = "Bild: " + t; f.append(s); } }
  }
  function seitenHtml(k) {
    const { esc } = L();
    if (k.art === "text") return `<section class="pk-text"><h1>${esc(k.name)}</h1><div>${esc(k.text || "").replace(/\n/g, "<br>")}</div></section>`;
    const [, sp, ze] = GR[k.gr] || GR.mittel, je = sp * ze, l = Array.from({ length: Math.max(1, k.saetze || 1) }, () => k.liste.filter(x => x.v || x.bild || x.r).flatMap(x => Array(Math.max(1, +x.n || 1)).fill(x))).flat(), aus = [], ruecken = hatRueck(k), fs = { v: schrift(k, "v").g, r: schrift(k, "r").g };
    const feld = (x, seite) => `<div class="pk-f"${x && seite === "v" && !k.quelleAus ? appBild(x.bild) ? ` data-quelle="${esc(x.bild)}"` : x.bq && eigenesFoto(x.bild) ? ` data-bq="${esc(JSON.stringify(x.bq))}"` : "" : ""}>${x ? (seite === "r" ? `<span>${esc(x.r || "")}</span>` : `${x.bild ? `<figure>${bildHtml(x.bild)}</figure>` : ""}${x.v ? `<span>${esc(x.v)}</span>` : ""}`) : ""}</div>`;
    for (let i = 0; i < l.length; i += je) {
      const teil = l.slice(i, i + je); while (teil.length % sp) teil.push(null);
      const blatt = (t, seite) => `<section class="pk-seite pk-${k.gr || "mittel"}" style="--pk-fs:${fs[seite]}pt">${t.map(x => feld(x, seite)).join("")}</section>`;
      aus.push(blatt(teil, "v"));
      if (ruecken) aus.push(blatt(Array.from({ length: teil.length / sp }, (_, z) => teil.slice(z * sp, z * sp + sp).reverse()).flat(), "r")); // beidseitig über die lange Kante
    }
    return aus.join("");
  }
  function drucken(l) {
    const { esc } = L(); document.querySelectorAll("#pkDruck").forEach(x => x.remove());
    const f = document.createElement("iframe"); f.id = "pkDruck"; f.setAttribute("aria-hidden", "true"); f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0;visibility:hidden";
    f.srcdoc = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><base href="${esc(new URL(".", location.href).href)}"><title>${esc(l.length === 1 ? l[0].name : "Karten und Texte")}</title><link rel="stylesheet" href="css/app.css"><link rel="stylesheet" href="css/planung-karten.css"></head><body class="pk-druck">${l.map(seitenHtml).join("")}${l.some(k => !k.quelleAus && (k.liste || []).some(mitQuelle)) ? `<script src="js/blatt/bildquellen-daten.js"><\/script><script src="js/blatt/bildquellen.js"><\/script>` : ""}</body></html>`;
    f.onload = async () => { const w = f.contentWindow, d = f.contentDocument; try { quellenZeigen(w); } catch { } try { await d.fonts.ready; await Promise.all([...d.images].map(i => i.decode().catch(() => { }))); } catch { } w.addEventListener("afterprint", () => setTimeout(() => f.remove(), 500)); w.focus(); w.print(); };
    document.body.append(f);
  }

  /* ---------- Fenster: ansehen, bearbeiten, drucken ---------- */
  /* o.aendern fehlt = nur ansehen */
  function oeffnen(k, o = {}) {
    const { esc, IC, $, $$ } = L(), nur = !o.aendern; $(".pk-hg")?.remove();
    const hg = document.createElement("div"); hg.className = "pl-abb-hg pk-hg"; document.body.append(hg);
    const seg = (feld, l) => `<div class="pl-seg" data-feld="${feld}">${l.map(([v, n]) => `<button data-v="${v}" class="${String(k[feld] || "") === v ? "an" : ""}">${n}</button>`).join("")}</div>`;
    const karte = (x, i) => `<div class="pk-k" data-i="${i}">${nur ? (x.bild ? `<span class="pk-b">${bildHtml(x.bild)}</span>` : "") : `<button class="pk-b ${x.bild ? "" : "leer"}" data-bild aria-label="Bild wählen">${x.bild ? bildHtml(x.bild) : `${IC.plus}Bild`}</button>`}
        ${nur ? `<p>${esc(x.v)}</p>${x.r ? `<p class="pk-r"><small>Rückseite</small>${esc(x.r)}</p>` : ""}` : `${eigenesFoto(x.bild) ? `<button class="pk-q${x.bq || k.quelleAus ? "" : " fehlt"}" data-q>${x.bq ? "Quelle ändern" : "Quelle fehlt"}</button>` : ""}<textarea data-f="v" rows="2" placeholder="Vorderseite" aria-label="Vorderseite">${esc(x.v)}</textarea><textarea data-f="r" rows="1" placeholder="Rückseite" aria-label="Rückseite">${esc(x.r)}</textarea><button class="pk-weg" data-weg aria-label="Karte entfernen">${IC.weg}</button><button class="pk-n" data-n aria-label="Anzahl im Satz" data-tip="So oft liegt die Karte im Satz">${Math.max(1, +x.n || 1)}×</button>`}${nur && x.n > 1 ? `<span class="pk-n">${+x.n}×</span>` : ""}</div>`;
    const zeichne = () => {
      hg.innerHTML = `<div class="pl-abb pk" role="dialog" aria-label="Karten und Texte"><div class="pl-abb-kopf">${nur ? `<b>${esc(k.name)}</b>` : `<input class="pk-name" value="${esc(k.name)}" placeholder="Name" aria-label="Name">`}<span style="flex:1"></span>
          <button class="pl-knopf" data-druck>${IC.druck}Drucken</button><button class="pl-abb-x" aria-label="Schließen">${IC.weg}</button></div>
        ${nur || k.art === "text" ? "" : `<div class="pk-optionen">${seg("gr", Object.entries(GR).map(([v, g]) => [v, g[0]]))}${seg("stufe", Object.entries(STUFE))}<label class="pk-saetze">Sätze<input type="number" min="1" max="30" value="${k.saetze || 1}"></label>${k.liste.some(mitQuelle) ? `<label class="pk-saetze pk-qs"><input type="checkbox"${k.quelleAus ? "" : " checked"}>Quelle anzeigen</label>` : ""}</div>`}
        <div class="pl-abb-liste">${k.art === "text" ? (nur ? `<div class="pk-lang">${esc(k.text)}</div>` : `<textarea class="pk-lang" placeholder="Vorlesetext, Reim, Tafelbild …" aria-label="Text">${esc(k.text)}</textarea>`)
          : `<div class="pk-raster">${k.liste.map(karte).join("")}${nur ? "" : `<button class="pk-neu" data-neu>${IC.plus}Karte</button>`}</div>`}</div>
        ${nur ? "" : `<div class="pl-abb-fuss"><button class="pl-klein" data-loeschen>${IC.muell}Löschen</button><button class="pl-knopf haupt" data-fertig>Fertig</button></div>`}</div>`;
      $$("textarea[data-f]", hg).forEach(hoehe);
    };
    const hoehe = t => { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; };
    const zu = () => { hg.remove(); removeEventListener("keydown", taste, true); o.fertig?.(); };
    const taste = e => { if (e.key !== "Escape" || $(".bb-fenster, .pl-pop, .ab-qf, .ab-frage")) return; e.stopPropagation(); e.preventDefault(); zu(); };
    addEventListener("keydown", taste, true); hg.onpointerdown = e => { if (e.target === hg) zu(); };
    if (!nur) hg.oninput = e => {
      const t = e.target, i = t.closest("[data-i]")?.dataset.i;
      if (t.matches(".pk-name")) { k.name = t.value.trim(); o.name?.(k); } else if (t.matches(".pk-lang")) k.text = t.value;
      else if (t.closest(".pk-qs")) { if (t.checked) delete k.quelleAus; else k.quelleAus = true; o.aendern(); zeichne(); $(".pk-qs input", hg)?.focus(); return; }
      else if (t.closest(".pk-saetze")) k.saetze = Math.max(1, Math.min(30, +t.value || 1));
      else if (t.dataset.f) { k.liste[i][t.dataset.f] = t.value; hoehe(t); } else return;
      o.aendern();
    };
    /* Mehrere Zeilen in eine leere Karte einfügen: eine Karte je Zeile */
    if (!nur) hg.onpaste = e => {
      const t = e.target, i = +t.closest("[data-i]")?.dataset.i, z = (e.clipboardData?.getData("text") || "").split(/\r?\n/).map(x => x.trim()).filter(Boolean);
      if (t.dataset.f !== "v" || t.value || z.length < 2) return; e.preventDefault(); k.liste.splice(i, 1, ...z.map(x => { const [v, r = ""] = x.split("\t"); return { v, r, bild: "" }; })); o.aendern(); zeichne();
    };
    hg.onclick = e => {
      const nimm = a => e.target.closest(`[${a}]`), i = +(e.target.closest("[data-i]")?.dataset.i ?? -1);
      if (nimm("data-fertig") || e.target.closest(".pl-abb-x")) { zu(); return; }
      if (nimm("data-druck")) { quellenPruefen([k], nur ? null : () => { o.aendern(); zeichne(); }).then(ja => ja && drucken([k])); return; }
      if (nur) return;
      const v = nimm("data-v"); if (v && v.closest("[data-feld]")) { k[v.closest("[data-feld]").dataset.feld] = v.dataset.v; o.aendern(); $$("button", v.parentElement).forEach(x => x.classList.toggle("an", x === v)); return; }
      if (nimm("data-neu")) { k.liste.push({ v: "", r: "", bild: "" }); o.aendern(); zeichne(); $$('textarea[data-f="v"]', hg).at(-1)?.focus(); return; }
      if (nimm("data-weg")) { k.liste.splice(i, 1); o.aendern(); zeichne(); return; }
      if (nimm("data-loeschen")) { const b = nimm("data-loeschen"); if (!b.classList.contains("frage")) { b.classList.add("frage"); b.lastChild.nodeValue = "Wirklich löschen?"; return; } o.loeschen?.(k); zu(); return; }
      if (nimm("data-n")) { const x = k.liste[i]; L().pop(nimm("data-n"), `<div class="pl-pop-titel">So oft im Satz</div><div class="pk-zahlen">${[1, 2, 3, 4, 5, 6, 8, 10, 12, 20].map(n => `<button data-z="${n}" class="${(+x.n || 1) === n ? "an" : ""}">${n}</button>`).join("")}</div>`, pp => { pp.classList.add("pk-pop"); pp.onclick = ev => { const z = ev.target.closest("[data-z]"); if (!z) return; if (+z.dataset.z > 1) x.n = +z.dataset.z; else delete x.n; pp.remove(); o.aendern(); zeichne(); }; }); return; }
      if (nimm("data-q")) { nachQuelle(k.liste[i]).then(q => { if (q !== undefined) { o.aendern(); zeichne(); } }); return; }
      if (nimm("data-bild")) bildWaehlen(nimm("data-bild"), k.liste[i], () => { o.aendern(); zeichne(); });
    };
    zeichne(); if (!nur && !k.name) $(".pk-name", hg)?.focus();
  }
  /* Eigenes Bild klein rechnen: Planungen liegen im Browserspeicher */
  async function verkleinern(datei) {
    const b = await createImageBitmap(datei), f = Math.min(1, 480 / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = Math.round(b.width * f); c.height = Math.round(b.height * f);
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", .78);
  }
  function bildWaehlen(knopf, x, fertig) {
    const { pop, esc, IC } = L();
    pop(knopf, `<div class="pl-pop-titel">Bildzeichen</div><div class="pk-zeichen">${Object.entries(ZEICHEN).map(([k, [n, b]]) => `<button data-z="${k}" class="${x.bild === "zeichen:" + k ? "an" : ""}" aria-label="${esc(n)}" title="${esc(n)}">${b}</button>`).join("")}</div>
      <button class="pl-pop-eintrag" data-bb>${IC.buch}Bild aus der App</button><label class="pl-pop-eintrag" tabindex="0">${IC.plus}Eigenes Bild<input type="file" accept="image/*" hidden></label>
      <button class="pl-pop-eintrag" data-malen>${IC.karten || ""}Leeres Feld zum Malen</button><div class="pl-pop-eintrag pk-pz">Punkte<input type="number" min="1" max="100" value="${/^punkte:/.test(x.bild || "") ? x.bild.slice(7) : ""}" placeholder="7" aria-label="Anzahl der Punkte"></div><div class="pl-pop-eintrag pk-pz">Uhrzeit<input type="time" data-uhr value="${/^uhr:/.test(x.bild || "") ? x.bild.slice(4).split(":").map(y => y.padStart(2, "0")).concat("00").slice(0, 2).join(":") : ""}" aria-label="Uhrzeit"></div>${x.bild ? `<button class="pl-pop-eintrag leise" data-ohne>${IC.weg}Kein Bild</button>` : ""}`, pp => {
      pp.classList.add("pk-pop");
      const zeit = pp.querySelector("[data-uhr]"); zeit.onchange = () => { if (!zeit.value) return; const [h, m] = zeit.value.split(":"); delete x.bq; x.bild = `uhr:${+h}:${m}`; pp.remove(); fertig(); };
      const zahl = pp.querySelector(".pk-pz input"); zahl.onchange = () => { const n = Math.max(1, Math.min(100, +zahl.value || 0)); if (!+zahl.value) return; delete x.bq; x.bild = "punkte:" + n; pp.remove(); fertig(); };
      pp.querySelector("input[type=file]").onchange = async e => { const d = e.target.files[0]; if (!d) return; try { x.bild = await verkleinern(d); delete x.bq; pp.remove(); fertig(); if (await nachQuelle(x)) fertig(); } catch { window.PlanKlassen?.hinweis("Das Bild ließ sich nicht öffnen"); } };
      pp.onclick = e => {
        if (e.target.closest("[data-malen]")) { delete x.bq; x.bild = "malen"; pp.remove(); fertig(); return; }
        const z = e.target.closest("[data-z]"); if (z) { delete x.bq; x.bild = "zeichen:" + z.dataset.z; } else if (e.target.closest("[data-ohne]")) { delete x.bq; x.bild = ""; }
        else if (e.target.closest("[data-bb]")) { pp.remove(); window.Bildbrowser.oeffnen({ waehlen: async b => { delete x.bq; if (b.bq) x.bq = b.bq; x.bild = b.src; fertig(); if (eigenesFoto(b.src) && !x.bq && await nachQuelle(x)) fertig(); } }); return; } else return;
        pp.remove(); fertig();
      };
    });
  }

  /* ---------- Kästen in der Planung ---------- */
  const VORLAUF = [[0, "am selben Tag"], [1, "am Vortag"], [2, "2 Tage vorher"], [3, "3 Tage vorher"], [7, "1 Woche vorher"], [14, "2 Wochen vorher"], [21, "3 Wochen vorher"], [28, "4 Wochen vorher"], [42, "6 Wochen vorher"]];
  const vorlauf = n => (VORLAUF.find(x => x[0] === +n) || [0, n % 7 ? `${n} Tage vorher` : `${n / 7} Wochen vorher`])[1];
  const sortiert = l => [...(l || [])].sort((a, b) => b.tage - a.tage);
  const vorherListe = p => { const { esc } = L(); return p.vorher?.length ? `<ul class="pk-vorher-l">${sortiert(p.vorher).map(x => `<li><b>${esc(vorlauf(x.tage))}</b><span>${esc(x.t)}</span></li>`).join("")}</ul>` : ""; };
  const kaesten = p => { const { esc, IC } = L(); return `<div class="pl-zwei pk-zwei">
      <section class="pl-box" id="plVorherBox"><h3>Vorher erledigen</h3><div class="pk-vorher">${sortiert(p.vorher).map(x => `<div class="pk-v ${x.ok ? "ok" : ""}" data-v="${esc(x.id)}"><button class="pk-haken" role="checkbox" aria-checked="${!!x.ok}" aria-label="Erledigt">${x.ok ? IC.haken : ""}</button><div contenteditable="plaintext-only" data-leer="Was ist zu tun?">${esc(x.t)}</div><button class="pk-wann" data-wann>${esc(vorlauf(x.tage))}</button><button class="pk-weg" data-vweg aria-label="Entfernen">${IC.weg}</button></div>`).join("")}</div><button class="pl-klein" id="pkVNeu">${IC.plus}Aufgabe</button></section>
      <section class="pl-box" id="plKartenBox"><h3>Karten und Texte</h3>${p.karten?.length ? `<div class="pk-kacheln">${p.karten.map(kachel).join("")}</div>` : ""}<div class="pk-fuss"><button class="pl-klein" data-kneu="karten">${IC.plus}Karten</button><button class="pl-klein" data-kneu="text">${IC.plus}Text</button>${p.karten?.length > 1 ? `<button class="pl-klein" id="pkAlle">${IC.druck}Alle drucken</button>` : ""}</div></section></div>`; };
  function bearbeiten(p, id, aendern, voll) {
    const k = (p.karten || []).find(x => x.id === id); if (!k) return;
    const medien = f => [...p.phasen, ...(p.reserve ? [p.reserve] : [])].forEach(x => { x.medien = f(x.medien); });
    oeffnen(k, { aendern, fertig: voll, name: () => medien(l => l.map(m => m.typ === "karten" && m.ref === id ? { ...m, name: k.name || "Karten" } : m)),
      loeschen: () => { p.karten = p.karten.filter(x => x.id !== id); medien(l => l.filter(m => !(m.typ === "karten" && m.ref === id))); aendern(); } });
  }
  const anlegen = (p, art) => { const k = { id: neuId(), name: "", art, gr: "mittel", stufe: "", saetze: 1, liste: art === "text" ? [] : [{ v: "", r: "", bild: "" }], text: "" }; (p.karten ||= []).push(k); return k; };
  function binden(el, p, { aendern, voll }) {
    const { $, pop, esc } = L(), box = $("#plVorherBox", el), kb = $("#plKartenBox", el); if (!box) return;
    const von = e => (p.vorher || []).find(x => x.id === e.target.closest("[data-v]")?.dataset.v);
    box.oninput = e => { const x = von(e); if (x) { x.t = e.target.innerText.trim(); aendern(); } };
    const neu = () => { const x = { id: neuId(), t: "", tage: 1 }; (p.vorher ||= []).push(x); aendern(); voll().then(() => $(`[data-v="${x.id}"] [contenteditable]`, el)?.focus()); };
    box.onkeydown = e => { if (e.key === "Enter" && e.target.isContentEditable) { e.preventDefault(); neu(); } };
    box.onclick = e => {
      if (e.target.closest("#pkVNeu")) { neu(); return; } const x = von(e); if (!x) return;
      if (e.target.closest(".pk-haken")) { if (x.ok) delete x.ok; else x.ok = true; aendern(); voll(); }
      else if (e.target.closest("[data-vweg]")) { p.vorher = p.vorher.filter(y => y !== x); if (!p.vorher.length) delete p.vorher; aendern(); voll(); }
      else if (e.target.closest("[data-wann]")) pop(e.target.closest("[data-wann]"), `<div class="pl-pop-titel">Wann?</div>${VORLAUF.map(([n, t]) => `<button class="pl-pop-eintrag ${n === x.tage ? "an" : ""}" data-t="${n}">${esc(t)}</button>`).join("")}<div class="pl-pop-neu"><input type="number" min="0" max="365" value="${x.tage}" aria-label="Tage vorher"><span class="pk-tage">Tage vorher</span></div>`, pp => {
        const setze = n => { x.tage = Math.max(0, Math.min(365, Math.round(+n) || 0)); pp.remove(); aendern(); voll(); };
        pp.onclick = ev => { const b = ev.target.closest("[data-t]"); if (b) setze(b.dataset.t); }; pp.querySelector("input").onkeydown = ev => { if (ev.key === "Enter") setze(ev.target.value); };
      });
    };
    kb.onclick = e => { const n = e.target.closest("[data-kneu]"); if (n) { const k = anlegen(p, n.dataset.kneu); aendern(); bearbeiten(p, k.id, aendern, voll); } else if (e.target.closest("#pkAlle")) quellenPruefen(p.karten, aendern).then(ja => ja && drucken(p.karten)); };
    /* Kacheln und Material-Chips öffnen die Karten */
    el.querySelector(".pl-koerper").addEventListener("click", e => { const b = e.target.closest("[data-karten]"); if (b && !e.target.closest(".pl-chip-weg")) { e.preventDefault(); bearbeiten(p, b.dataset.karten, aendern, voll); } });
  }
  /* Was jetzt vorzubereiten ist: offene Aufgaben kommender Stunden, deren Vorlauf begonnen hat */
  function faellig(P, heute) {
    const tag = d => Math.round(new Date(d + "T12:00") / 864e5), h = tag(heute);
    return P.filter(p => p.datum && p.datum >= heute).flatMap(p => (p.vorher || []).filter(x => !x.ok && x.t && tag(p.datum) - x.tage <= h).map(x => ({ p, x, rest: tag(p.datum) - x.tage - h }))).sort((a, b) => a.p.datum.localeCompare(b.p.datum) || b.x.tage - a.x.tage);
  }
  const WT = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  /* Kasten „Jetzt vorbereiten“ (Woche, Alle Planungen); neu = Ansicht neu zeichnen */
  const faelligHtml = (P, heute) => { const { esc, themaVon } = L(), l = faellig(P, heute); return l.length ? `<section class="pk-faellig"><h3>Jetzt vorbereiten</h3>${l.map(({ p, x }) => { const d = new Date(p.datum + "T12:00"); return `<div><button class="pk-haken" role="checkbox" aria-checked="false" aria-label="Erledigt" data-vorher="${esc(p.id)}|${esc(x.id)}"></button><span>${esc(x.t)}</span><a href="#/gestalten/planung/${esc(p.id)}">${p.datum === heute ? "heute" : `${WT[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}.`} · ${esc(p.titel || themaVon(p)?.titel || "Stunde")}</a></div>`; }).join("")}</section>` : ""; };
  const faelligBinden = (el, neu) => el.querySelector(".pk-faellig")?.addEventListener("click", e => { const b = e.target.closest("[data-vorher]"); if (!b) return; const [pid, vid] = b.dataset.vorher.split("|"), p = L().fuer(pid), x = p?.vorher?.find(y => y.id === vid); if (!x) return; x.ok = true; p.geaendert = Date.now(); L().speichern(); neu(); });
  return { faelligHtml, faelligBinden, ZEICHEN, zeichen, kaesten, binden, bearbeiten, anlegen, oeffnen, drucken, seitenHtml, schrift, vorschau, kachel, vorherListe, vorlauf, faellig, fehlt, anzahl };
})();
