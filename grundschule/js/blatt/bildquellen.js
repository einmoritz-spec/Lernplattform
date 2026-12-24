/* Bildquellen auf dem Arbeitsblatt (plan/BILDQUELLEN.md): Jedes fremde Bild kennt seine Quelle, sie steht klein unten im Seitenrand.
   Gespeichert wird sie am Bild selbst: { src, ratio, bq }, bei Bildern in Tabellenspalten als bq = { spalte: … } neben der Spalte,
   bei App-Bildern ohne eigenen Bildplatz (Bildersätze, Steckbriefe) als b.bqs = { pfad: … }.
     bq = { a: "buch", t: "Lehnert u. a. 2016", s: "29" } | { a: "netz", w: Urheber, l: Lizenz, u: Adresse } | { a: "eigen" }
   Bilder der App stehen in bildquellen-daten.js (erzeugt von tools/bildquellen.py). Fehlt alles, gilt: Quelle fehlt.
   Schalter: b.herkunftAus (Bearbeiten-Menü „Quelle anzeigen“), doc.s.bqAus (ganzes Blatt). Fehlen sie, ist die Quelle an. */
(() => {
"use strict";
const AB = window.AB, PT = 25.4 / 72;
const DATEN = () => AB.BILDQUELLEN || { q: [], b: {} };
const r2 = n => Math.round(n * 100) / 100;
const klein = s => String(s || "").toLowerCase().replace(/[^a-zäöüß0-9]+/g, " ").trim();
const roh = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'").replace(/&amp;/g, "&");

/* ---------- Bilder in einer fertigen Zeichnung ---------- */
function bilderIn(svg) {
  const out = new Set(), such = '<image href="';
  /* SVG mit Foto, das kern.js direkt eingesetzt hat: das ganze Bild zählt, nicht die Fotos darin */
  svg = svg.replace(/<svg data-svgbild="1" data-foto="(\d+)"[^]*?<\/svg>/g, (m, n) => { const src = AB.svgFoto(+n); if (src) out.add(src); return ""; });
  for (let i = svg.indexOf(such); i >= 0; i = svg.indexOf(such, i)) { i += such.length; const e = svg.indexOf('"', i); if (e < 0) break; out.add(roh(svg.slice(i, e))); i = e; }
  return [...out];
}
const merk = new WeakMap();
const bilderVon = r => { if (!r?.svg) return []; let l = merk.get(r); if (!l) merk.set(r, l = bilderIn(r.svg)); return l; };

/* ---------- Quelle eines Bilds ---------- */
/* alle Stellen eines Bausteins, an denen ein Bild gespeichert ist: fn(objekt, schlüssel) */
function plaetze(o, fn) {
  if (!o || typeof o !== "object") return;
  for (const k of Object.keys(o)) {
    if (k === "tx" || k === "bq" || k === "bqs") continue;
    const v = o[k];
    if (typeof v === "string") { if (/^(data:image\/|bilder\/)/.test(v)) fn(o, k); }
    else if (v && typeof v === "object") plaetze(v, fn);
  }
}
const amPlatz = (o, k) => k === "src" ? o.bq?.a ? o.bq : null : o.bq?.[k]?.a ? o.bq[k] : null;
function gespeichert(b, src) {
  if (b.bqs?.[src]) return b.bqs[src];
  let q = null; plaetze(b, (o, k) => { if (!q && o[k] === src) q = amPlatz(o, k); });
  return q;
}
function appQuelle(src) {
  const m = /(?:^|\/)bilder\/(?:_v\/)?(?:(.+)\/)?([^/?]+)/.exec(src); if (!m) return null;
  const D = DATEN(), o = D.b[m[1] || ""], v = o?.[m[2]] ?? o?.["*"]; if (v == null) return null;
  if (v === -1) return { a: "eigen" };
  const [i, s] = Array.isArray(v) ? v : [v, ""], q = D.q[i]; return q ? { a: "buch", t: q[0], s, titel: q[1] || "", app: true } : null;
}
/* eigene Zeichnung: SVG im Blatt ohne eingebettetes Pixelbild (Hochgeladenes wird immer ein Pixelbild) */
const svgMerk = new Map();
function gezeichnet(src) {
  if (!/^data:image\/svg/i.test(src)) return false;
  let ja = svgMerk.get(src);
  if (ja === undefined) {
    const k = src.indexOf(","); let s = src.slice(k + 1);
    try { s = /;base64/i.test(src.slice(0, k)) ? atob(s) : decodeURIComponent(s); } catch { }
    if (svgMerk.size > 400) svgMerk.clear(); svgMerk.set(src, ja = !/<image\b/i.test(s));
  }
  return ja;
}
/* null = Quelle fehlt */
const quelle = (b, src) => gespeichert(b, src) || appQuelle(src) || (gezeichnet(src) ? { a: "eigen" } : null);

const domain = u => { const m = /^(?:https?:\/\/)?(?:www\.)?([^/?#\s]+)/i.exec(String(u || "").trim()); return m ? m[1] : ""; };
const mitS = s => /^\d/.test(s) ? "S. " + s : s;   // „29“ → „S. 29“, „Material 3.5“ bleibt
const seitenText = s => String(s || "").trim().replace(/^S\.\s*/, "").replace(/\s*-\s*/g, "–");
function text(q) {
  if (!q || q.a === "eigen") return "";
  if (q.a === "netz") return [q.w, q.l, domain(q.u)].map(x => String(x || "").trim()).filter(Boolean).join(", ");
  const s = seitenText(q.s); return [String(q.t || "").trim(), s && mitS(s)].filter(Boolean).join(", ");
}
/* zusammengesetztes Bild aus mehreren Büchern: t = "Buch A, S. 3 · Buch B, S. 5" */
const teile = q => q?.a === "buch" && !q.s && / · /.test(q.t || "") ? q.t.split(" · ").map(x => { const m = /^(.*), S\. (.+)$/.exec(x); return { a: "buch", t: m ? m[1] : x, s: m ? m[2] : "" }; }) : [q];
/* mehrere Quellen in einer Zeile: gleiche nur einmal, Seiten desselben Buchs zusammen */
function zusammen(qs) {
  const m = new Map();
  for (const q of qs.flatMap(teile)) {
    const buch = q?.a === "buch", k = buch ? String(q.t || "").trim() : text(q); if (!k) continue;
    if (!m.has(k)) m.set(k, new Set()); if (buch) for (const s of seitenText(q.s).split(/\s*,\s*/)) if (s) m.get(k).add(s);
  }
  const zahl = s => /^\d/.test(s) ? parseFloat(s) : 1e9;
  return [...m].map(([k, s]) => s.size ? `${k}, ${mitS([...s].sort((a, b) => zahl(a) - zahl(b)).join(", "))}` : k);
}
/* steht das Buch schon in der Quellenzeile des Bausteins (b.herkunft)? */
function schonDa(b, q) {
  if (!b.herkunft || !q.app) return false;
  const h = klein(b.herkunft), t = klein(String(q.titel).split(/ [–-] /)[0]);
  return !!t && h.includes(t) || h.includes(klein(q.t));
}

/* ---------- ein Baustein, eine Seite ---------- */
/* alle Bilder eines Bausteins (oder freien Bilds) mit Quelle: [{ src, q }] */
const liste = (b, r) => (b.typ ? bilderVon(r) : b.src ? [b.src] : []).map(src => ({ src, q: quelle(b, src) }));
/* braucht der Baustein den Schalter „Quelle anzeigen“? */
const fremd = (b, r) => liste(b, r).filter(x => x.q?.a !== "eigen");
const an = (doc, b) => !doc?.s?.bqAus && !b.herkunftAus;
const zeile = l => { const t = zusammen(l); return t.length ? (t.length > 1 ? "Bilder: " : "Bild: ") + t.join(" · ") : ""; };
function seite(doc, p) {
  const qs = [], fehlt = [];
  const rein = (b, l, drin) => { for (const { src, q } of l) if (!q) fehlt.push({ b, src }); else if (!drin && !schonDa(b, q)) qs.push(q); };
  for (const st of p.stuecke) if (st.r?.svg && (st.h || st.frei) && an(doc, st.b)) rein(st.b, liste(st.b, st.r), st.r.svg.includes("data-bqk"));
  for (const f of doc.frei || []) if (f.src && (f.seite || 0) === (p.orig ?? p.nr) && an(doc, f)) rein(f, liste(f));
  return { text: zeile(qs), qs, fehlt };
}
/* alle Bilder ohne Quelle (Bausteine mit ausgeschaltetem Schalter zählen nicht): [{ b, src }] */
function fehlend(doc, L) {
  const out = [], da = new Set();
  for (const p of L.seiten) for (const x of seite(doc, p).fehlt) { const k = (x.b.id || "") + "|" + x.src; if (!da.has(k)) { da.add(k); out.push(x); } }
  return out;
}

/* ---------- Zeichnen ---------- */
const FAM = "Andika", GR = 5.5;
function umbrechen(t, w, gr) {
  const out = []; let z = "";
  for (let wort of t.split(" ")) {
    while (AB.mess(wort, FAM, gr) > w && wort.length > 4) {   // sehr lange Wörter (Adressen)
      let n = wort.length - 1; while (n > 3 && AB.mess(wort.slice(0, n), FAM, gr) > w) n--;
      if (z) { out.push(z); z = ""; } out.push(wort.slice(0, n)); wort = wort.slice(n);
    }
    const v = z ? z + " " + wort : wort;
    if (z && AB.mess(v, FAM, gr) > w) { out.push(z); z = wort; } else z = v;
  }
  if (z) out.push(z); return out;
}
const malen = (zeilen, x, y, gr, art) => AB.txPause(() => `<g data-bq${art}="1">${zeilen.map((t, i) => AB.txt(x, r2(y + i * gr * PT * 1.2), t, { fam: FAM, size: gr, farbe: AB.FARBE.grau })).join("")}</g>`);
/* Zeile unten im Seitenrand (layout.js, seiteSvg). Sie nimmt nie Platz vom Inhalt: bei schmalem Rand rückt sie in freien Raum
   darüber, sonst bleibt sie klein im Rand. Steht die Seitenzahl links oder in der Mitte, bleibt daneben Platz frei. */
function seitenzeile(L, p, doc, zahl) {
  const { text: t } = seite(doc, p); if (!t) return "";
  const x0 = L.m + (p.dx || 0), grund = L.H - L.m - (p.heftSeite === "unten" ? L.heft : 0);
  const w = zahl === "m" ? L.cw / 2 - 6 : zahl ? L.cw - 10 : L.cw, x = zahl === "l" ? x0 + 10 : x0;
  let gr = GR, z = umbrechen(t, w, gr);
  while (z.length > 3 && gr > 4) { gr -= .5; z = umbrechen(t, w, gr); }
  const lh = gr * PT * 1.2, inhalt = Math.max(0, ...p.stuecke.filter(s => !s.umbruch).map(s => s.y + s.h)) + 3;
  const tiefste = L.H - Math.min(5, L.m * .6), start = grund + 3, ende = start + (z.length - 1) * lh;
  return malen(z, x, ende > tiefste ? Math.max(Math.min(start, inhalt), start - (ende - tiefste)) : start, gr, "");
}
/* Ausschneidekarten: klein im Rand unter der Karte (layout.js, kartenBogen). rand = Abstand der Karte zur Schnittlinie in mm */
function kartenzeile(doc, d, svg, w, h, rand) {
  if (!an(doc, d)) return "";
  const l = bilderIn(svg).map(src => quelle(d, src)).filter(q => q && !schonDa(d, q)), t = zeile(l); if (!t) return "";
  let gr = 4.5, z = umbrechen(t, w, gr); const max = rand >= 6 ? 2 : 1;
  while (z.length > max && gr > 3) { gr -= .25; z = umbrechen(t, w, gr); }
  return malen(z, 0, h + 2, gr, "k");
}

/* ---------- Ändern ---------- */
/* Quelle eines Bilds in einem Baustein oder freien Bild setzen (q = null: unbekannt) */
function setzen(b, src, q) {
  let da = false;
  plaetze(b, (o, k) => {
    if (o[k] !== src) return; da = true;
    if (k === "src") { if (q) o.bq = q; else delete o.bq; } else { o.bq = { ...(o.bq || {}) }; if (q) o.bq[k] = q; else delete o.bq[k]; }
  });
  if (da) return;
  b.bqs = { ...(b.bqs || {}) }; if (q) b.bqs[src] = q; else delete b.bqs[src]; if (!Object.keys(b.bqs).length) delete b.bqs;
}

AB.bq = { bilderIn, quelle, appQuelle, text, domain, liste, fremd, seite, fehlend, seitenzeile, kartenzeile, setzen, zusammen, zeile, seitenText };
})();
