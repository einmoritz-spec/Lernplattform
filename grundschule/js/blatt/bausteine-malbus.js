/* Arbeitsblatt – Mal-Bus (Malkreuz 2 × 2)
   Vorlage: F. Emrich, „Mia fährt den Mal-Bus 1“ und „Mia rechnet Mal mit großen Zahlen“ (ZUM-Wiki, CC BY-SA 4.0).
   Am äußeren Rand stehen zwei Zahlen oben (a, b) und zwei links (c, d); innen stehen die Produkte c·a, c·b, d·a, d·b.
   Aufgaben wie im Heft: ausrechnen · Randzahlen finden · Kreuz und quer · Zahlen verloren · eine Zahl fehlt ganz.
   Jede Aufgabe wird vom Löser geprüft: Es gibt genau eine Lösung (bei „verloren“ bis auf Vertauschen der Zeilen/Spalten
   bzw. oben und links – das ergibt denselben Bus). Mehrdeutige oder unlösbare Busse (wie im Heft S. 8–10) entstehen nicht. */
(() => {
"use strict";
const { txt, S, FARBE, PT, r2, mischen, baustein, raster } = AB;
const L = FARBE.loes;
const zahl = n => String(n);
const ANW = {
  innen: "Rechne diese Busse aus.",
  rand: "Welche Zahlen müssen außen stehen? Trage ein!",
  kreuz: "Hier fehlen nun Zahlen innen und außen. Du musst ein wenig probieren, damit du zur Lösung kommst.",
  verloren: "Diese Busse haben ihre Zahlen verloren. Setze die Zahlen an der richtigen Stelle ein!",
  fehlt: "Diese Busse haben ihre Zahlen verloren. Eine Zahl fehlt ganz. Trage sie in das leere Kästchen ein!",
};
const ERKL = "Am äußeren Rand stehen Zahlen. Diese Zahlen musst du multiplizieren (malnehmen). Die Ergebnisse schreibst du in die mittleren Felder.";
const KEYS = ["o0", "o1", "l0", "l1", "c00", "c01", "c10", "c11"];
const INNEN = ["c00", "c01", "c10", "c11"], RAND = ["o0", "o1", "l0", "l1"];

/* Zahlenbereiche: woraus der Generator zieht (gen) und was beim Lösen erlaubt ist (alle) */
const E10 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
/* Bei Zehnerzahlen stehen oben nur Zehner, links nur Einer: sonst wandert der Faktor 10 und nichts ist eindeutig */
const BEREICH = {
  e1x1: { oben: [2, 3, 4, 5, 6, 7, 8, 9], links: [2, 3, 4, 5, 6, 7, 8, 9], alleO: E10, alleL: E10 },
  zehner: { oben: [20, 30, 40, 50, 60, 70, 80, 90], links: [2, 3, 4, 5, 6, 7, 8, 9], alleO: [10, 20, 30, 40, 50, 60, 70, 80, 90], alleL: E10 },
};
const HINWEIS_Z = " Oben stehen Zehnerzahlen.";
const werte = ([a, b, c, d]) => ({ o0: a, o1: b, l0: c, l1: d, c00: c * a, c01: c * b, c10: d * a, c11: d * b });
/* derselbe Bus, nur Zeilen/Spalten oder oben/links vertauscht */
const schluessel = ([a, b, c, d]) => { const p = [Math.min(a, b), Math.max(a, b)].join(","), q = [Math.min(c, d), Math.max(c, d)].join(","); return [p, q].sort().join("|"); };

function loesungen(bekannt, z) {
  const { alleO: A, alleL: B } = BEREICH[z], out = [];
  for (const a of A) for (const b of A) for (const c of B) for (const d of B) {
    const w = werte([a, b, c, d]);
    if (Object.entries(bekannt).every(([k, v]) => w[k] === v)) out.push([a, b, c, d]);
  }
  return out;
}
const sortiert = l => [...l].sort((x, y) => x - y).join(",");
/* „verloren“: alle 8 Zahlen gegeben – eindeutig bis auf Vertauschen */
function verlorenEindeutig(t, z) {
  const ziel = sortiert(Object.values(werte(t))), { alleO: A, alleL: B } = BEREICH[z], k = new Set();
  for (const a of A) for (const b of A) for (const c of B) for (const d of B) if (sortiert(Object.values(werte([a, b, c, d]))) === ziel) k.add(schluessel([a, b, c, d]));
  return k.size === 1;
}
/* „fehlt“: 7 Zahlen gegeben – die fehlende Zahl und der Bus müssen eindeutig sein */
function fehltEindeutig(t, weg, z) {
  const w = Object.values(werte(t)), rest = [...w]; rest.splice(rest.indexOf(weg), 1);
  const { alleO: A, alleL: B } = BEREICH[z], k = new Set(), fehl = new Set();
  for (const a of A) for (const b of A) for (const c of B) for (const d of B) {
    const v = Object.values(werte([a, b, c, d])), r = [...v];
    let ok = true; for (const x of rest) { const i = r.indexOf(x); if (i < 0) { ok = false; break; } r.splice(i, 1); }
    if (ok) { k.add(schluessel([a, b, c, d])); fehl.add(r[0]); }
  }
  return k.size === 1 && fehl.size === 1;
}
const eindeutig = (t, bekannt, z) => { const l = loesungen(bekannt, z); return l.length === 1; };

function zieh(z, alt) {
  const B = BEREICH[z];
  for (let n = 0; n < 60; n++) {
    const [a, b] = mischen(B.oben), [c, d] = mischen(B.links);
    const t = [a, b, c, d], k = t.join(",");
    if (!alt.has(k)) { alt.add(k); return t; }
  }
  return [B.oben[0], B.oben[1], B.links[0], B.links[1]];
}
function eins(modus, z, alt, schwer) {
  let best = null;
  /* die Art der Aufgabe wird nie still gewechselt: weiterziehen, bis ein eindeutiger Bus da ist */
  for (let v = 0; v < 2000; v++) {
    if (v === 120 && best) return best;
    const t = zieh(z, alt), w = werte(t);
    if (modus === "innen") return { t, sicht: RAND };
    if (modus === "rand") { const bek = Object.fromEntries(INNEN.map(k => [k, w[k]])); if (eindeutig(t, bek, z)) return { t, sicht: INNEN }; continue; }
    if (modus === "kreuz") {
      /* Felder nacheinander weglassen, solange die Lösung eindeutig bleibt; Ziel: 4 (schwer 3) Zahlen bleiben stehen */
      let sicht = [...KEYS]; const ziel = schwer ? 3 : 4;
      for (const k of mischen([...KEYS])) {
        if (sicht.length <= ziel) break;
        const probe = sicht.filter(x => x !== k);
        if (!probe.some(x => RAND.includes(x)) || !probe.some(x => INNEN.includes(x))) continue;  // innen und außen soll etwas stehen
        if (eindeutig(t, Object.fromEntries(probe.map(x => [x, w[x]])), z)) sicht = probe;
      }
      if (sicht.length === ziel) return { t, sicht };
      if (!best || sicht.length < best.sicht.length) best = { t, sicht };
      continue;
    }
    if (modus === "verloren") { if (verlorenEindeutig(t, z)) return { t, sicht: [], vorrat: mischen(Object.values(w)) }; continue; }
    if (modus === "fehlt") {
      const kand = mischen(Object.values(w));
      for (const weg of kand) if (fehltEindeutig(t, weg, z)) {
        const r = [...Object.values(w)]; r.splice(r.indexOf(weg), 1);
        return { t, sicht: [], vorrat: mischen(r), fehlt: weg };
      }
      continue;
    }
  }
  return best || { t: zieh(z, alt), sicht: RAND };
}
function busGen(d) {
  if (!d.anw || Object.values(ANW).some(a => d.anw === a || d.anw === a + HINWEIS_Z)) d.anw = ANW[d.modus || "innen"] + (d.zahlen === "zehner" && (d.modus || "innen") !== "innen" ? HINWEIS_Z : "");
  const alt = new Set();
  d.items = Array.from({ length: d.n || 4 }, () => eins(d.modus || "innen", d.zahlen || "e1x1", alt, d.schwer));
}

/* Zeichnen: schlichter Bus (Aufbau mit Fenster, zwei Räder), darauf die Tabelle */
function bus(it, i, ox, oy, k, c, d, fs) {
  const w = werte(it.t), farbig = d.farbig !== false, rand = farbig ? "#eef1f4" : "#fff";
  const pad = k * .42, cab = k * 1.15, tw = 3 * k, bw = pad + tw + pad + cab, bh = pad + tw + pad * .7, rad = k * .42;
  let s = S.rect(ox, oy, bw, bh, { d: .45, rx: 3, fill: farbig ? "#fbf3ea" : "#fff", farbe: "#8d96a0" });
  s += S.rect(ox + pad + tw + pad * .7, oy + pad, cab - pad * 1.2, k * 1.1, { d: .35, rx: 1.4, fill: farbig ? "#e3edf5" : "#fff", farbe: "#8d96a0" });
  for (const cx of [ox + pad + k * .75, ox + bw - cab * .55]) s += S.kreis ? S.kreis(cx, oy + bh, rad, { d: .45, fill: "#fff", farbe: "#6f7b87" }) + S.kreis(cx, oy + bh, rad * .38, { d: .35, fill: farbig ? "#dfe3e8" : "#fff", farbe: "#6f7b87" })
    : `<circle cx="${r2(cx)}" cy="${r2(oy + bh)}" r="${r2(rad)}" fill="#fff" stroke="#6f7b87" stroke-width=".45"/>`;
  const tx = ox + pad, ty = oy + pad;
  const zelle = (key, x, y, hint) => {
    const g = it.sicht.includes(key), v = w[key];
    s += S.rect(x, y, k, k, { d: .4, fill: hint ? rand : "#fff" });
    AB.txMeta({ z: [i, key] });
    if (g || c.loes) s += txt(x + k / 2, y + k / 2 + fs * PT * .35, zahl(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: g ? FARBE.tinte : L, b: g && RAND.includes(key) });
    else { AB.txMeta({ z: [i, key], leer: true }); s += txt(x + k / 2, y + k / 2 + fs * PT * .35, "0", { fam: c.fam, size: fs, anchor: "mitte", farbe: "transparent" }); }
    AB.txMeta(null);
  };
  s += S.rect(tx, ty, k, k, { d: .4, fill: rand }) + txt(tx + k / 2, ty + k / 2 + fs * PT * .35, "·", { fam: c.fam, size: fs * 1.3, b: true, anchor: "mitte" });
  zelle("o0", tx + k, ty, true); zelle("o1", tx + 2 * k, ty, true);
  zelle("l0", tx, ty + k, true); zelle("l1", tx, ty + 2 * k, true);
  zelle("c00", tx + k, ty + k); zelle("c01", tx + 2 * k, ty + k); zelle("c10", tx + k, ty + 2 * k); zelle("c11", tx + 2 * k, ty + 2 * k);
  let h = bh + rad;
  /* Zahlenvorrat unter dem Bus („Zahlen verloren“) */
  if (it.vorrat) {
    /* acht Kästchen in zwei Reihen zu vier; bei „fehlt“ ist das letzte leer */
    const vk = k * .78, gap = k * .22, vw = 4 * vk + 3 * gap, x0 = ox + (bw - vw) / 2, y0 = oy + h + 2.5;
    const alle = [...it.vorrat, ...(it.fehlt != null ? [null] : [])], fv = fs * .9;
    alle.forEach((v, j) => {
      const x = x0 + (j % 4) * (vk + gap), y = y0 + Math.floor(j / 4) * (vk + gap);
      s += S.rect(x, y, vk, vk, { d: v == null ? .6 : .35, rx: .8 });
      if (v != null) s += txt(x + vk / 2, y + vk / 2 + fv * PT * .35, zahl(v), { fam: c.fam, size: fv, anchor: "mitte" });
      else if (c.loes) s += txt(x + vk / 2, y + vk / 2 + fv * PT * .35, zahl(it.fehlt), { fam: c.fam, size: fv, anchor: "mitte", farbe: L });
    });
    h += 2.5 + 2 * vk + gap;
  }
  return { s, w: bw, h };
}

baustein("malbus", {
  name: "Mal-Bus", kat: "mathe", neu: true,
  such: "mal bus malbus malkreuz maltabelle einmaleins multiplizieren malnehmen randzahlen zahlen verloren knobeln mia",
  ic: "M3 6h13l5 5v6H3zM3 11h18M8 6v11M12 6v11M14 6h2l3 4M7 18.5a1.5 1.5 0 1 0 0 .1M17 18.5a1.5 1.5 0 1 0 0 .1",
  neu: () => ({ anw: ANW.innen, modus: "innen", zahlen: "e1x1", n: 4, farbig: true, erkl: false }),
  anw: ANW.innen,
  f: [{ t: "katwahl", k: "modus", l: "Aufgabe", o: [["Rechnen", [["innen", "Es startet einfach (innen ausrechnen)"], ["rand", "Nun anders herum (Randzahlen)"]]],
        ["Knobeln", [["kreuz", "Kreuz und quer"], ["verloren", "Zahlen verloren"], ["fehlt", "Eine Zahl fehlt ganz"]]]], gen: true },
    { t: "wahl", k: "zahlen", l: "Zahlen", o: [["e1x1", "Einmaleins"], ["zehner", "Mit Zehnerzahlen (z. B. 30 · 4)"]], gen: true },
    { t: "an", k: "schwer", l: "Nur 3 Zahlen vorgeben", gen: true, wenn: d => d.modus === "kreuz" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true },
    { t: "an", k: "erkl", l: "So rechnest du (Erklärung)" },
    { t: "an", k: "farbig", l: "Farbig" },
    { t: "wuerfel" }],
  gen: busGen,
  /* eigene Zahlen: Randzahl anklicken und ändern – innen rechnet sich mit; nur wenn die Aufgabe eindeutig bleibt */
  zahlEdit(d, [i, k], v) {
    const it = d.items?.[i]; if (!it || !RAND.includes(k) || !Number.isInteger(v) || v < 1 || v > 1000) return false;
    const t = [...it.t]; t[RAND.indexOf(k)] = v; const w = werte(t), z = d.zahlen || "e1x1";
    const B = BEREICH[z]; if (!t.every((x, j) => (j < 2 ? B.alleO : B.alleL).includes(x) || x > 10)) return false;
    if (d.modus === "rand" || d.modus === "kreuz") { const bek = Object.fromEntries(it.sicht.map(x => [x, w[x]])); if (loesungen(bek, z).length > 1) return false; }
    it.t = t;
    if (it.vorrat) { const r = Object.values(w); if (it.fehlt != null) { const wegI = r.indexOf(it.fehlt) >= 0 ? r.indexOf(it.fehlt) : 0; it.fehlt = r[wegI]; r.splice(wegI, 1); } it.vorrat = mischen(r); }
    return true;
  },
  render(d, c) {
    if (!d.items) busGen(d);
    const maxV = Math.max(...d.items.flatMap(it => Object.values(werte(it.t)))), st = String(maxV).length;
    /* Kästchen so groß, wie die Breite es zulässt (gut zum Hineinschreiben), aber nicht riesig */
    const k0 = Math.max(9, st * 2.9 + 4.5), gapY = 6, bw = k => k * .84 + 3 * k + k * 1.15;
    const R0 = raster(d.items.length, c.w, bw(k0) + 4, 8);
    const k = Math.min(13, Math.max(k0, (R0.zw - 6) / 5)), fs = Math.min(c.size * 1.15, (k - 2.5) / (st * .6) / PT);
    const busW = bw(k);
    let svg = "", y0 = 0; const br = [];
    if (d.erkl) {
      const e = AB.satz([{ t: ERKL }], { w: c.w - 6, size: c.size * .9, fam: c.fam, y0: 2.5 });
      svg += S.rect(.2, .2, c.w - .4, e.h + 4.5, { d: .35, rx: 2, strich: "1.6 1.1" }) + `<g transform="translate(3 0)">${e.svg}</g>`;
      y0 = e.h + 9; br.push(y0);
    }
    const R = R0;
    const hoehen = d.items.map(it => bus(it, 0, 0, 0, k, c, d, fs).h), zh = Math.max(...hoehen);
    d.items.forEach((it, i) => {
      const p = R.pos(i), b = bus(it, i, 0, 0, k, c, d, fs);
      svg += `<g transform="translate(${r2(p.x + (R.zw - b.w) / 2)} ${r2(y0 + p.z * (zh + gapY))})">${b.s}</g>`;
    });
    const h = y0 + R.zeilen * (zh + gapY) - gapY;
    for (let z = 1; z <= R.zeilen; z++) br.push(y0 + z * (zh + gapY) - gapY);
    return { h, svg, br };
  },
});
Object.assign(AB.B.malbus, { stufen: { leicht: { modus: "innen" }, mittel: { modus: "rand" }, knifflig: { modus: "kreuz" } } });
/* Forscherfrage wie bei den anderen Mathe-Bausteinen */
{
  const def = AB.B.malbus, orig = def.render;
  const w = def.f.findIndex(f => f.t === "wuerfel"); def.f.splice(w, 0, ...AB.FRAGE_FELDER());
  def.render = function (d, c) { const r = orig.call(this, d, c), f = AB.forscher(d, c, r.h); return f.h ? { h: r.h + f.h, svg: r.svg + f.svg, br: [...(r.br || []), r.h, ...f.br] } : r; };
}
AB.malbusLoesungen = loesungen;  // für Tests
})();
