/* Arbeitsblatt – Musik: Rhythmuszeilen, Notennamen, Notenlinien, Liedblatt, Klangpartitur, Hörbogen.
   Rhythmusbausteine und Silben nach Lehrplan Musik Thüringen 2026, S. 20; Notenzeichen aus js/musik/zeichen.js, Lieder aus daten/lieder.json (js/musik/lieder.js).
   Die Bausteine sind „versteckt“ und stehen nur unter dem Fach Musik (AB.themenBausteine). Ist das Fach aus, fehlen sie überall. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, wahl, baustein } = AB, Z = MusikZeichen, BS = Z.BAUSTEINE;
const L = FARBE.loes, fsz = c => c.size * PT, g = (x, y, s) => `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`;
const leiste = (x, y, w, la) => Array.from({ length: 5 }, (_, i) => S.linie(x, y + i * la, x + w, y + i * la, { farbe: "#4a5563", d: .2 })).join("");
const strich = (x, y1, y2, d = .35, f = FARBE.tinte) => S.linie(x, y1, x, y2, { d, farbe: f });
const platz = (c, t) => ({ h: 12, svg: S.rect(0, 0, c.w, 10, { rx: 2, farbe: FARBE.hell }) + txt(4, 6.4, t, { fam: c.fam, size: 11, farbe: FARBE.grau }) });

/* =====================================================================
   1. Rhythmuszeilen
   ===================================================================== */
const RZ = {
  lesen: ["Lesen und klatschen", "Sprich den Rhythmus. Dann klatsche ihn.", "sprechen"],
  silben: ["Silben schreiben", "Schreibe die Rhythmussilben darunter.", "schreiben"],
  striche: ["Taktstriche setzen", "Setze die Taktstriche.", "schreiben"],
  luecke: ["Noten ergänzen", "In jedem Kasten fehlt ein Baustein. Ergänze ihn.", "schreiben"],
  erfinden: ["Selbst erfinden", "Erfinde einen Rhythmus und schreibe ihn auf.", "schreiben"],
};
const RZ_ANW = Object.values(RZ).map(r => r[1]);
const laenge = b => b.reduce((s, x) => s + BS[x].d, 0);
const auswahl = d => Object.keys(BS).filter(k => (d.vorrat === "alle" || !BS[k].ab) && (d.vorrat !== "zwei" || k === "v" || k === "aa" || (d.pause && k === "pv")) && (d.pause || BS[k].n[0] > 0) && BS[k].d <= +d.takt);
/* ein Takt, der gut klingt: nicht mit Pause beginnen, nie zwei Pausen hintereinander */
function takt(d, letzter) {
  for (let v = 0; v < 60; v++) { const b = []; let l = 0; while (l < +d.takt) { const k = wahl(auswahl(d).filter(id => BS[id].d <= d.takt - l && !(BS[id].n[0] < 0 && (!l || BS[b.at(-1)].n[0] < 0)))); if (!k) break; b.push(k); l += BS[k].d; } if (l === +d.takt && !(letzter && b.at(-1) === "aa")) return b; }
  return Array(+d.takt).fill("v");
}
const zeile = d => { const t = []; for (let i = 0; i < +d.takte; i++) for (let v = 0; v < 12; v++) { const n = takt(d, i === d.takte - 1); if (v === 11 || !t.some(x => x.join() === n.join())) { t.push(n); break; } } return t.flat(); };
baustein("rhythmuszeile", {
  name: "Rhythmus lesen und schreiben", kat: "sache", versteckt: true, such: "musik rhythmus noten viertel achtel halbe pause klatschen silben ta ti takt taktstrich kodaly lesen schreiben",
  ic: "M7 17V6h10v11M7 17a2.5 2 0 1 1-5 0 2.5 2 0 0 1 5 0zM17 17a2.5 2 0 1 1-5 0 2.5 2 0 0 1 5 0zM21 5v14",
  neu: () => ({ anw: RZ.lesen[1], sym: ["sprechen"], modus: "lesen", takt: 4, takte: 2, n: 4, vorrat: "vier", pause: true, silben: true, sicht: "noten", items: [] }),
  anw: RZ.lesen[1],
  stufen: { leicht: { vorrat: "zwei", takte: 1 }, mittel: { vorrat: "vier", takte: 2 }, knifflig: { vorrat: "alle", takte: 2 } },
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: Object.entries(RZ).map(([k, v]) => [k, v[0]]), gen: true },
    { t: "zahl", k: "n", l: "Zeilen", min: 1, max: 10, gen: true, wenn: d => !d.bau },
    { t: "wahl", k: "takt", l: "Takt", o: [["2", "2/4"], ["3", "3/4"], ["4", "4/4"]], gen: true, wenn: d => !d.bau },
    { t: "zahl", k: "takte", l: "Takte je Zeile", min: 1, max: 4, gen: true, wenn: d => !d.bau },
    { t: "wahl", k: "vorrat", l: "Bausteine", o: [["zwei", "Viertel und Achtel"], ["vier", "Dazu die halbe Note"], ["alle", "Dazu punktierte und ganze Note"]], gen: true, wenn: d => !d.bau },
    { t: "an", k: "pause", l: "Mit Pausen", gen: true, wenn: d => !d.bau },
    { t: "wuerfel", l: "Neue Rhythmen" },
    { t: "an", k: "silben", l: "Rhythmussilben zeigen", wenn: d => d.modus === "lesen" || d.modus === "luecke" },
    { t: "wahl", k: "sicht", l: "Darstellung", o: [["noten", "Noten"], ["balken", "Balken"]], wenn: d => d.modus === "lesen" },
  ],
  gen(d) {
    const m = RZ[d.modus] || RZ.lesen; if (!d.anw || RZ_ANW.includes(d.anw)) d.anw = m[1]; if (!d.sym?.length || (d.sym.length === 1 && ["sprechen", "schreiben"].includes(d.sym[0]))) d.sym = [m[2]];
    d.takt = +d.takt || 4; d.takte = Math.max(1, Math.min(4, +d.takte || 2));
    if (d.bau) { d.items = [d.bau.filter(x => BS[x])]; }
    else { const da = new Set(), out = []; for (let i = 0; i < d.n; i++) { let z, v = 0; do z = zeile(d); while (da.has(z.join()) && ++v < 30); da.add(z.join()); out.push(z); } d.items = out; }
    d.weg = d.items.map(z => { const w = []; let l = 0, t = [], ti = 0; z.forEach((id, i) => { t.push(i); l += BS[id].d; if (l % d.takt === 0) { const k = t.filter(j => BS[z[j]].n[0] > 0); w.push(wahl(k.length ? k : t)); t = []; ti++; } }); return w; });
  },
  render(d, c) {
    const T = +d.takt || 4; if (!d.items?.length || !d.weg) this.gen(d);
    const soll = T * (+d.takte || 2), nr = d.items.length > 1 ? 7 : 0, kopf = 8, W = c.w - nr - kopf, sw = Math.min(W / soll, 17), la = Math.min(2.7, sw * .17), kl = la * 3.6;
    const mitS = d.modus === "silben" || (d.silben && (d.modus === "lesen" || d.modus === "luecke")), sz = Math.min(c.size, 13), rh = kl + la + (mitS || d.modus === "silben" ? 9 : 3) + (d.modus === "erfinden" ? 9 : 0);
    let y = 0, svg = ""; const br = [];
    d.items.forEach((z, k) => {
      const yk = y + kl + 1, x0 = nr + kopf, ende = x0 + sw * Math.max(soll, d.bau ? laenge(z) : 0); let s = "";
      if (nr) s += txt(0, yk + sz * PT * .35, `${k + 1}.`, { fam: c.fam, size: sz, b: true });
      s += txt(nr + 2.6, yk - la * .9, String(T), { fam: c.fam, size: la / PT * 2, b: true, anchor: "mitte" }) + txt(nr + 2.6, yk + la * .9, "4", { fam: c.fam, size: la / PT * 2, b: true, anchor: "mitte" });
      if (d.modus === "erfinden") {
        s += S.linie(x0, yk, ende, yk, { farbe: FARBE.grau, d: .25 }); for (let t = 0; t <= soll; t++) s += t % T ? S.linie(x0 + t * sw, yk - 1, x0 + t * sw, yk + 1, { farbe: FARBE.hell, d: .3 }) : strich(x0 + t * sw, yk - kl, yk + la, t === soll ? .8 : .35);
      } else {
        let l = 0; s += strich(x0, yk - kl, yk + la);
        z.forEach((id, i) => {
          const b = BS[id], x = x0 + l * sw, w = b.d * sw, fehlt = d.modus === "luecke" && d.weg[k]?.includes(i); let xs;
          if (d.sicht === "balken" && d.modus === "lesen") { let p = 0; xs = b.n.map(n => { const a = Math.abs(n) / (b.d * 2) * w, q = x + p; p += a; s += S.rect(q + .7, yk - la * 2.2, a - 1.4, la * 2, { rx: 1, fill: n > 0 ? "#cfd8e3" : "#fff", farbe: n > 0 ? FARBE.linie : FARBE.grau, strich: n > 0 ? "" : "1 1" }); return q + a / 2; }); }
          else if (fehlt) { s += S.rect(x + 1, yk - kl, w - 2, kl + la, { rx: 1.2, farbe: FARBE.grau }); if (c.loes) s += Z.baustein(id, x, yk, w, la, { farbe: L }).svg; xs = null; }
          else { const q = Z.baustein(id, x, yk, w, la, { farbe: FARBE.tinte }); s += q.svg; xs = q.xs; }
          if (xs && (mitS && d.modus !== "silben" || (d.modus === "silben" && c.loes))) xs.forEach((q, j) => { if (b.silben[j]) s += txt(q, yk + la + 5.6, b.silben[j], { fam: c.fam, size: sz, anchor: "mitte", farbe: d.modus === "silben" ? L : FARBE.tinte }); });
          if (d.modus === "silben" && xs) xs.forEach((q, j) => { if (b.silben[j]) { const u = Math.min(sw / (b.n.length + .3) - 1.4, 11) / 2; s += S.linie(q - u, yk + la + 7, q + u, yk + la + 7, { farbe: FARBE.linie, d: .25 }); } });
          l += b.d;
          if (l % T === 0) { const schluss = i === z.length - 1; if (d.modus !== "striche" || schluss) s += strich(x0 + l * sw, yk - kl, yk + la, schluss ? .8 : .35); else if (c.loes) s += strich(x0 + l * sw, yk - kl, yk + la, .6, L); }
        });
      }
      svg += s; y += rh + 3; br.push(y);
    });
    return { h: y, svg, br };
  },
  word: d => (d.items || []).map((z, i) => ({ text: `${i + 1}. ${z.map(id => BS[id].silben.filter(Boolean).join(" ") || "(Pause)").join("  ")}` })),
});

/* =====================================================================
   2. Notennamen im Violinschlüssel. Stufe 0 = c', 7 = c''
   ===================================================================== */
const NN = ["c'", "d'", "e'", "f'", "g'", "a'", "h'", "c''", "d''", "e''", "f''"], KURZ = s => "cdefgah"[s % 7];
const WORTE = ["DACH", "FACH", "AFFE", "HEFE", "FEE", "EHE", "ECHEGA", "EGGE", "CAFE", "ACH", "DA", "HE"].filter(w => w.length > 2 && w !== "ECHEGA");
const NM = {
  benennen: ["Noten benennen", "Wie heißen die Noten? Schreibe die Namen darunter.", "schreiben"],
  malen: ["Noten eintragen", "Zeichne die Noten in die Notenlinien.", "schreiben"],
  worte: ["Wörter aus Noten", "Die Notennamen ergeben Wörter. Schreibe sie auf.", "schreiben"],
};
const NM_ANW = Object.values(NM).map(r => r[1]);
/* Notenlinien mit Schlüssel; liefert die Höhe der Linien und yVon(stufe) */
function system(x, y, w, la, schl = true, f) { const u = y + 4 * la; return { svg: leiste(x, y, w, la) + strich(x + w, y, u, .35) + (schl ? Z.zeichen("viol", x + la * .4, u - la, la, f || FARBE.tinte) : ""), yv: s => u + la - s * la / 2 }; }
const ganzeNote = (x, s, sy, la, f, dauer = 2) => { const y = sy.yv(s), b = Z.breite(dauer >= 8 ? "kopf1" : "kopf", la); return (s === 0 ? S.linie(x - b / 2 - la * .45, y, x + b / 2 + la * .45, y, { d: .25, farbe: f || "#4a5563" }) : "") + Z.note(x - b / 2, y, la, dauer, { farbe: f || FARBE.tinte, ab: s >= 6 }).svg; };
baustein("notennamen", {
  name: "Notennamen", kat: "sache", versteckt: true, such: "musik noten notennamen violinschlüssel notenlinien c d e f g a h lesen schreiben tonleiter wörter",
  ic: "M3 7h18M3 11h18M3 15h18M3 19h18M13 15V5",
  neu: () => ({ anw: NM.benennen[1], sym: ["schreiben"], modus: "benennen", bis: "7", n: 16, wn: 6, oktave: false, erste: true, items: [] }),
  anw: NM.benennen[1],
  stufen: { leicht: { bis: "4", n: 8 }, mittel: { bis: "7", n: 16 }, knifflig: { bis: "10", n: 24 } },
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: Object.entries(NM).map(([k, v]) => [k, v[0]]), gen: true },
    { t: "zahl", k: "n", l: "Noten", min: 4, max: 40, gen: true, wenn: d => d.modus !== "worte" },
    { t: "zahl", k: "wn", l: "Wörter", min: 2, max: 8, gen: true, wenn: d => d.modus === "worte" },
    { t: "wahl", k: "bis", l: "Töne", o: [["4", "c' bis g'"], ["7", "c' bis c''"], ["10", "c' bis f''"]], gen: true, wenn: d => d.modus !== "worte" },
    { t: "wuerfel", l: "Andere Noten" },
    { t: "an", k: "erste", l: "Erste Note vorgeben", wenn: d => d.modus !== "worte" },
    { t: "an", k: "oktave", l: "Mit Strichen (c', c'')", wenn: d => d.modus !== "worte" },
  ],
  gen(d) {
    const m = NM[d.modus] || NM.benennen; if (!d.anw || NM_ANW.includes(d.anw)) d.anw = m[1];
    if (d.modus === "worte") { d.items = mischen(WORTE).slice(0, d.wn); return; }
    const max = +d.bis || 7, out = []; let topf = [];
    while (out.length < d.n) { if (!topf.length) topf = mischen(Array.from({ length: max + 1 }, (_, i) => i)); const i = topf.findIndex(s => s !== out.at(-1)); out.push(topf.splice(Math.max(0, i), 1)[0]); }
    d.items = out;
  },
  render(d, c) {
    if (!d.items?.length || (typeof d.items[0] === "string") !== (d.modus === "worte")) this.gen(d);
    const la = 2.2, o = { fam: c.fam, size: Math.min(c.size, 14), anchor: "mitte" }, br = []; let svg = "", y = 0;
    if (d.modus === "worte") {
      const sp = c.w > 120 ? 2 : 1, W = (c.w - (sp - 1) * 8) / sp, max = Math.max(...d.items.map(w => w.length)), nw = Math.min(12, (W - la * 5) / max);
      d.items.forEach((w, i) => {
        const x = i % sp * (W + 8), b = la * 4.5 + nw * w.length, sy = system(x, y + 6, b, la); svg += sy.svg;
        [...w].forEach((b2, k) => { const cx = x + la * 4.5 + nw * (k + .45), st = "CDEFGAH".indexOf(b2); svg += ganzeNote(cx, st, sy, la) + S.linie(cx - nw * .38, y + 27, cx + nw * .38, y + 27, { d: .3 }); if (c.loes) svg += txt(cx, y + 25.8, b2, { ...o, farbe: L }); });
        if (i % sp === sp - 1 || i === d.items.length - 1) { y += 33; br.push(y); }
      });
      return { h: y, svg, br };
    }
    const nw = 14.5, je = Math.max(3, Math.floor((c.w - la * 5) / nw)), rest = (c.w - la * 5) / je;
    for (let i = 0; i < d.items.length; i += je) {
      const teil = d.items.slice(i, i + je), sy = system(0, y + 7, c.w, la); svg += sy.svg;
      teil.forEach((s, k) => {
        const cx = la * 5 + rest * (k + .45), vor = d.erste !== false && i + k === 0, name = d.oktave ? NN[s] : KURZ(s), malen = d.modus === "malen";
        if (!malen || c.loes || vor) svg += ganzeNote(cx, s, sy, la, malen && !vor ? L : null, malen ? 8 : 2);
        if (malen || c.loes || vor) svg += txt(cx, y + 26.6, name, { ...o, farbe: malen || vor ? FARBE.tinte : L });
        if (!malen) svg += S.linie(cx - 4, y + 28, cx + 4, y + 28, { d: .3 });
      });
      y += 34; br.push(y);
    }
    return { h: y, svg, br };
  },
  word: d => (d.items || []).map((s, i) => ({ text: `${i + 1}. ____` })),
});

/* =====================================================================
   3. Notenlinien
   ===================================================================== */
baustein("notenlinien", {
  name: "Notenlinien", kat: "sache", versteckt: true, such: "musik notenlinien notenpapier leer violinschlüssel nachspuren noten schreiben komponieren",
  ic: "M3 6h18M3 9.5h18M3 13h18M3 16.5h18M3 20h18",
  neu: () => ({ n: 4, gr: "mittel", schl: "an", takte: 0 }),
  f: [
    { t: "zahl", k: "n", l: "Zeilen", min: 1, max: 14 },
    { t: "wahl", k: "gr", l: "Größe", o: [["klein", "Klein"], ["mittel", "Mittel"], ["gross", "Groß"]] },
    { t: "wahl", k: "schl", l: "Violinschlüssel", o: [["an", "Gedruckt"], ["spur", "Zum Nachspuren"], ["aus", "Ohne"]] },
    { t: "zahl", k: "takte", l: "Takte je Zeile", min: 0, max: 6 },
  ],
  render(d, c) {
    const la = { klein: 1.9, mittel: 2.6, gross: 3.6 }[d.gr] || 2.6, ab = la * 4.8; let y = la * 1.4, svg = ""; const br = [];
    for (let i = 0; i < Math.max(1, +d.n || 4); i++) {
      if (d.schl === "spur") { const n = Math.floor(c.w / (la * 5)); svg += leiste(0, y, c.w, la) + strich(c.w, y, y + 4 * la); for (let k = 0; k < n; k++) if (k < Math.ceil(n * .6)) svg += Z.zeichen("viol", la * .6 + k * la * 5, y + 3 * la, la, k ? "#c3cad2" : FARBE.tinte); }
      else svg += system(0, y, c.w, la, d.schl !== "aus").svg;
      const t = +d.takte || 0, x0 = d.schl === "an" ? la * 4.5 : 0; for (let k = 1; k < t; k++) svg += strich(x0 + (c.w - x0) * k / t, y, y + 4 * la, .3);
      y += 4 * la + ab; br.push(y - la * 1.2);
    }
    return { h: y - la * 1.2, svg, br };
  },
  word: () => [{ text: "" }],
});

/* =====================================================================
   4. Liedblatt: Noten und Text aus dem Liederbuch
   ===================================================================== */
let lieder = null, ladeP = null; const setzCache = new Map();
const skript = src => new Promise((ok, f) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); f(new Error(src)); }; document.head.append(s); });
AB.musikLaden = () => ladeP ||= (window.MusikLieder ? Promise.resolve() : skript("js/musik/lieder.js")).then(() => Promise.all([MusikLieder.daten(), MusikLieder.lib()])).then(([l]) => { lieder = l; setzCache.clear(); AB.cacheLeeren?.(); window.ABEditor?.neuZeichnen?.(); }).catch(e => { ladeP = null; console.warn("Lieder", e); });
/* abcjs zeichnet außerhalb des Bildes; daraus werden Pfade und eigene Texte in Millimetern */
function gesetzt(l, d, w, fam, pt) {
  let mm = { klein: .2, mittel: .235, gross: .27 }[d.gr] || .235, schluessel = [l.id, d.tr, d.akk, d.text, w, fam, pt, mm].join("|"); if (setzCache.has(schluessel)) return setzCache.get(schluessel);
  const px = pt * PT / mm, sw = w / mm - 6, box = document.createElement("div"); box.style.cssText = `position:absolute;left:-9999px;top:0;width:${sw}px`; document.body.append(box);
  const ohne = d.akk === false ? { ...l, abc: l.abc.map((z, i) => i % 2 ? z : z.replace(/"[^"]*"/g, "")) } : l, mitT = d.text === false ? { ...ohne, abc: ohne.abc.map((z, i) => i % 2 ? "w: " : z) } : ohne;
  const eng = sw < 600, luft = 1.14;   // etwas breiter setzen, als gezeichnet wird: so bleiben Lücken zwischen den Silben
  MusikLieder.setze(box, mitT, (+l.tr || 0) + (+d.tr || 0), null, { responsive: undefined, staffwidth: sw, format: { vocalfont: `${fam} ${r2(px * luft)}`, gchordfont: `${fam} ${r2(px * .82)}`, measurefont: `${fam} 8` }, ...(eng ? { wrap: { minSpacing: 1.3, maxSpacing: 2.7, preferredMeasuresPerLine: sw < 420 ? 2 : 3 } } : {}) });
  const el = box.querySelector("svg"), h = +el.getAttribute("height") || el.getBoundingClientRect().height; let p = "", t = "";
  { const bb = el.getBBox(), br = bb.x + bb.width + 1; if (br * mm > w) mm = w / br; }   // volle Zeilen setzt abcjs breiter: dann etwas kleiner
  el.querySelectorAll("path").forEach(e => p += `<path d="${e.getAttribute("d")}" fill="${FARBE.tinte}"/>`);
  el.querySelectorAll("text").forEach(e => {
    const ak = e.classList.contains("abcjs-chord") || !!e.closest(".abcjs-chord"), f = (parseFloat(e.getAttribute("font-size")) || px) / (ak ? 1 : luft), a = e.getAttribute("text-anchor"), x = +e.getAttribute("x") || 0, y0 = +e.getAttribute("y") || 0, sp = [...e.querySelectorAll("tspan")]; let y = y0;
    (sp.length ? sp : [e]).forEach(q => { const dy = q.getAttribute("dy") || ""; y += dy.endsWith("em") ? parseFloat(dy) * f : parseFloat(dy) || 0; const s = q.textContent.trim(); if (s) t += txt((+q.getAttribute("x") || x) * mm, y * mm, s, { fam, size: f * mm / PT, anchor: a === "middle" ? "mitte" : a === "end" ? "rechts" : undefined, farbe: ak ? "#5a6470" : FARBE.tinte }); });
  });
  box.remove(); const r = { h: h * mm, svg: `<g transform="scale(${mm})">${p}</g>${t}` }; if (setzCache.size > 40) setzCache.clear(); setzCache.set(schluessel, r); return r;
}
baustein("liedblatt", {
  name: "Liedblatt", kat: "sache", versteckt: true, such: "musik lied noten text singen liederbuch volkslied kinderlied akkorde strophen",
  ic: "M9 17V6l9-2v11M9 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM18 15a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z",
  neu: () => ({ lied: "bruder-jakob", titel: true, text: true, akk: true, str: true, quelle: true, gr: "mittel", tr: 0 }),
  f: [
    { t: "wahl", k: "lied", l: "Lied", o: () => lieder ? lieder.map(l => [l.id, l.t]) : [["bruder-jakob", "Bruder Jakob"]] },
    { t: "wahl", k: "gr", l: "Größe", o: [["klein", "Klein"], ["mittel", "Mittel"], ["gross", "Groß"]] },
    { t: "zahl", k: "tr", l: "Halbtöne höher oder tiefer", min: -5, max: 5 },
    { t: "an", k: "titel", l: "Titel" }, { t: "an", k: "text", l: "Text unter den Noten" }, { t: "an", k: "akk", l: "Akkorde" }, { t: "an", k: "str", l: "Weitere Strophen" }, { t: "an", k: "quelle", l: "Quelle angeben" },
  ],
  render(d, c) {
    if (!lieder) { AB.musikLaden(); return platz(c, "Das Lied wird geladen …"); }
    const l = lieder.find(x => x.id === d.lied) || lieder[0], o = { fam: c.fam, size: c.size }; let y = 0, svg = "";
    if (d.titel !== false) { svg += txt(0, c.size * 1.35 * PT, l.t, { ...o, size: c.size * 1.45, b: true }); y += c.size * PT * 2; }
    const n = gesetzt(l, d, c.w, c.fam, Math.min(c.size, 14)); svg += g(0, y, n.svg); y += n.h + 2;
    if (d.str !== false && l.str.length) {
      const sp = c.w > 120 && l.str.length > 1 ? 2 : 1, W = (c.w - (sp - 1) * 8) / sp, hs = Array(sp).fill(y + 1);
      l.str.forEach(([nr, ...z]) => { const k = hs.indexOf(Math.min(...hs)); let yy = hs[k]; const ein = nr ? 7 : 0; if (nr) svg += txt(k * (W + 8), yy + fsz(c), nr, { ...o, size: c.size * .9, b: true }); z.forEach(t => { const r = satz(t, { w: W - ein, ...o, size: c.size * .9, x0: 0, y0: 0, ohneHilfe: true }); svg += g(k * (W + 8) + ein, yy, r.svg); yy += r.h; }); hs[k] = yy + 3; });
      y = Math.max(...hs);
    }
    if (d.quelle !== false) { const q = satz(`${l.q}. Noten nach: Kinder wollen singen, S. ${l.s}`, { w: c.w, ...o, size: c.size * .58, farbe: FARBE.grau, lh: 1.25, x0: 0, y0: y + 1, ohneHilfe: true }); svg += q.svg; y += q.h + 1; }
    return { h: y, svg };
  },
  word: d => { const l = lieder?.find(x => x.id === d.lied); return l ? [{ text: l.t }, ...l.str.flat().map(text => ({ text }))] : []; },
});

/* =====================================================================
   5. Klangpartitur: Klänge als Zeichen, von links nach rechts gelesen
   ===================================================================== */
const ZEI = {
  punkt: ["ein kurzer Ton", (w, h) => S.kreis(w / 2, h / 2, h * .11, { fill: FARBE.tinte })],
  punkte: ["viele kurze Töne", (w, h) => [[.2, .35], [.4, .62], [.56, .3], [.76, .58]].map(([a, b]) => S.kreis(w * a, h * b, h * .07, { fill: FARBE.tinte })).join("")],
  linie: ["ein langer Ton", (w, h) => S.linie(w * .08, h / 2, w * .92, h / 2, { d: .9, farbe: FARBE.tinte, rund: true })],
  lauter: ["lauter werden", (w, h) => S.pfad(`M${r2(w * .9)} ${r2(h * .22)}L${r2(w * .1)} ${r2(h / 2)}L${r2(w * .9)} ${r2(h * .78)}`, { d: .5, farbe: FARBE.tinte })],
  leiser: ["leiser werden", (w, h) => S.pfad(`M${r2(w * .1)} ${r2(h * .22)}L${r2(w * .9)} ${r2(h / 2)}L${r2(w * .1)} ${r2(h * .78)}`, { d: .5, farbe: FARBE.tinte })],
  hoch: ["von tief nach hoch", (w, h) => S.pfad(`M${r2(w * .1)} ${r2(h * .82)}C${r2(w * .5)} ${r2(h * .8)} ${r2(w * .6)} ${r2(h * .3)} ${r2(w * .9)} ${r2(h * .18)}`, { d: .7, farbe: FARBE.tinte })],
  runter: ["von hoch nach tief", (w, h) => S.pfad(`M${r2(w * .1)} ${r2(h * .18)}C${r2(w * .4)} ${r2(h * .3)} ${r2(w * .5)} ${r2(h * .8)} ${r2(w * .9)} ${r2(h * .82)}`, { d: .7, farbe: FARBE.tinte })],
  welle: ["ein Ton, der wackelt", (w, h) => { let p = `M${r2(w * .08)} ${r2(h / 2)}`; for (let i = 0; i < 6; i++) p += `q${r2(w * .035)} ${r2(h * (i % 2 ? .22 : -.22))} ${r2(w * .14)} 0`; return S.pfad(p, { d: .6, farbe: FARBE.tinte }); }],
};
const KP = { spielen: ["Fertige Partitur spielen", "Spielt die Klänge von links nach rechts.", "spielen"], erfinden: ["Eigene Partitur", "Erfindet eigene Klänge und zeichnet sie ein.", "malen"] }, KP_ANW = Object.values(KP).map(r => r[1]);
baustein("klangpartitur", {
  name: "Klangpartitur", kat: "sache", versteckt: true, such: "musik klanggeschichte grafische notation partitur zeichen klänge instrumente verklanglichen erfinden",
  ic: "M3 4h18v16H3zM3 12h18M9 4v16M15 4v16",
  neu: () => ({ anw: KP.spielen[1], sym: ["spielen"], modus: "spielen", zeilen: "Trommel\nXylofon\nStimme", felder: 6, legende: true, items: [] }),
  anw: KP.spielen[1],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: Object.entries(KP).map(([k, v]) => [k, v[0]]), gen: true },
    { t: "lang", k: "zeilen", l: "Instrumente (je Zeile eines)", zeilen: 4, gen: true },
    { t: "zahl", k: "felder", l: "Felder", min: 3, max: 10, gen: true },
    { t: "wuerfel", l: "Andere Klänge" },
    { t: "an", k: "legende", l: "Zeichen erklären" },
  ],
  gen(d) {
    const m = KP[d.modus] || KP.spielen; if (!d.anw || KP_ANW.includes(d.anw)) d.anw = m[1]; if (!d.sym?.length || (d.sym.length === 1 && ["spielen", "malen"].includes(d.sym[0]))) d.sym = [m[2]];
    const z = String(d.zeilen || "").split("\n").filter(x => x.trim()), k = mischen(Object.keys(ZEI)).slice(0, Math.min(5, z.length + 2));
    d.items = z.map((_, i) => Array.from({ length: +d.felder || 6 }, (_, j) => Math.random() < (i === j % z.length ? .95 : .35) ? wahl(k) : ""));
  },
  render(d, c) {
    const z = String(d.zeilen || "").split("\n").filter(x => x.trim()); if (d.items?.length !== z.length || d.items[0]?.length !== +d.felder) this.gen(d);
    const sz = Math.min(c.size, 13), nw = Math.min(c.w * .28, Math.max(...z.map(t => txtBreite(t, { fam: c.fam, size: sz })), 10) + 4), fw = (c.w - nw) / d.felder, fh = Math.max(13, Math.min(18, fw * .85)); let y = 7, svg = "";
    for (let j = 0; j < d.felder; j++) svg += txt(nw + fw * (j + .5), 5, String(j + 1), { fam: c.fam, size: sz * .85, anchor: "mitte", farbe: FARBE.grau });
    const da = new Set();
    z.forEach((t, i) => { svg += txt(0, y + fh / 2 + sz * PT * .35, t, { fam: c.fam, size: sz, b: true }); for (let j = 0; j < d.felder; j++) { svg += S.rect(nw + j * fw, y, fw, fh, { farbe: FARBE.grau, d: .25 }); const k = d.items[i][j]; if (d.modus !== "erfinden" && k && ZEI[k]) { da.add(k); svg += g(nw + j * fw, y, ZEI[k][1](fw, fh)); } } y += fh; });
    if (d.legende !== false) {
      const ks = d.modus === "erfinden" ? Object.keys(ZEI) : Object.keys(ZEI).filter(k => da.has(k)), sp = Math.max(1, Math.floor(c.w / 58)), w = c.w / sp; y += 5;
      ks.forEach((k, i) => { const x = i % sp * w, yy = y + Math.floor(i / sp) * 10; svg += g(x, yy, ZEI[k][1](13, 8)) + txt(x + 15, yy + 4 + sz * PT * .32, ZEI[k][0], { fam: c.fam, size: sz * .88 }); }); y += Math.ceil(ks.length / sp) * 10;
    }
    return { h: y, svg };
  },
  word: d => String(d.zeilen || "").split("\n").filter(Boolean).map(text => ({ text })),
});

/* =====================================================================
   6. Hörbogen: was fällt mir beim Hören auf? (Lehrplan S. 18–19: Tempo, Lautstärke, Instrumente, Wirkung)
   ===================================================================== */
const HB_ANW = "Höre genau zu und kreuze an.";
baustein("hoerbogen", {
  name: "Hörbogen", kat: "sache", versteckt: true, such: "musik hören werk komponist instrumente stimmung tempo lautstärke höraufgabe hörprotokoll",
  ic: "M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z",
  neu: () => ({ anw: HB_ANW, sym: ["hoeren"], kopf: true, stueck: "", komp: "", tempo: true, laut: true, tonh: false, stimmung: "fröhlich, traurig, ruhig, aufgeregt, geheimnisvoll, feierlich", instr: "Geige, Flöte, Trompete, Klavier, Trommel, Gesang", bild: true, bh: 55 }),
  anw: HB_ANW,
  f: [
    { t: "an", k: "kopf", l: "Titel und Komponist" }, { t: "text", k: "stueck", l: "Titel", wenn: d => d.kopf }, { t: "text", k: "komp", l: "Komponistin oder Komponist", wenn: d => d.kopf },
    { t: "an", k: "tempo", l: "Tempo" }, { t: "an", k: "laut", l: "Lautstärke" }, { t: "an", k: "tonh", l: "Tonhöhe" },
    { t: "text", k: "stimmung", l: "Stimmungen (mit Komma)" }, { t: "text", k: "instr", l: "Instrumente (mit Komma)" },
    { t: "an", k: "bild", l: "Platz zum Malen" }, { t: "zahl", k: "bh", l: "Höhe in mm", min: 25, max: 160, wenn: d => d.bild },
  ],
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, f = fsz(c), rh = Math.max(9, f * 2), k = Math.min(4.6, f * 1.05), br = []; let y = 0, svg = "";
    const kreuz = (x, yy, t) => { svg += S.rect(x, yy - k * .82, k, k, { rx: .6, d: .35 }) + txt(x + k + 2, yy, t, o); return k + 2 + txtBreite(t, o); };
    const feld = (t, w) => { const b = txtBreite(t + " ", o); svg += txt(0, y + rh * .7, t, o); if (w) svg += txt(b + 2, y + rh * .7, w, { ...o, b: true }); else svg += S.linie(b + 1, y + rh * .74, c.w, y + rh * .74, { d: .3 }); y += rh; };
    if (d.kopf) { feld("Titel:", d.stueck); feld("Komponiert von:", d.komp); y += 2; br.push(y); }
    const skala = (t, a, z) => { const x0 = Math.min(c.w * .3, txtBreite("Lautstärke", { ...o, b: true }) + 6), la = Math.max(txtBreite(a, o), txtBreite("langsam", o)) + 4, re = Math.max(txtBreite(z, o), txtBreite("schnell", o)) + 3, x1 = x0 + la, x2 = c.w - re; svg += txt(0, y + rh * .7, t, { ...o, b: true }) + txt(x1 - 3, y + rh * .7, a, { ...o, anchor: "rechts" }) + txt(x2 + 3, y + rh * .7, z, o); for (let i = 0; i < 5; i++) { const x = x1 + (x2 - x1 - k) * i / 4; svg += S.rect(x, y + rh * .7 - k * .82, k, k, { rx: .6, d: .35 }); if (i < 4) svg += S.linie(x + k + 1, y + rh * .7 - k * .32, x + (x2 - x1 - k) / 4 - 1, y + rh * .7 - k * .32, { d: .2, farbe: FARBE.hell }); } y += rh; };
    if (d.tempo) skala("Tempo", "langsam", "schnell"); if (d.laut) skala("Lautstärke", "leise", "laut"); if (d.tonh) skala("Töne", "tief", "hoch"); if (d.tempo || d.laut || d.tonh) { y += 2; br.push(y); }
    const liste = (t, s) => { const w = String(s || "").split(",").map(x => x.trim()).filter(Boolean); if (!w.length) return; svg += txt(0, y + rh * .7, t, { ...o, b: true }); y += rh; const b = Math.max(...w.map(x => txtBreite(x, o))) + k + 8, sp = Math.max(1, Math.floor((c.w + 6) / b)); w.forEach((x, i) => { kreuz(i % sp * (c.w / sp), y + Math.floor(i / sp) * rh + rh * .7, x); }); y += Math.ceil(w.length / sp) * rh + 2; br.push(y); };
    liste("So klingt die Musik:", d.stimmung); liste("Das höre ich:", d.instr);
    if (d.bild) { svg += txt(0, y + rh * .7, "Das stelle ich mir vor:", { ...o, b: true }); y += rh; svg += S.rect(0, y, c.w, +d.bh || 55, { rx: 2 }); y += +d.bh || 55; }
    return { h: y + 1, svg, br };
  },
  word: d => [{ text: "Titel: " + (d.stueck || "") }, { text: "So klingt die Musik: " + d.stimmung }, { text: "Das höre ich: " + d.instr }],
});

/* ---------- Im Editor: Fach Musik ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ].ic, d }), T = (thema, themaName, eintraege) => AB.themenBausteine.push({ fach: "musik", fachName: "Musik", thema, themaName, eintraege });
T("lieder-lernen", "Lieder", [E("Liedblatt", "liedblatt", {})]);
T("bausteine", "Rhythmus", Object.entries({ lesen: "Rhythmus lesen und klatschen", silben: "Rhythmussilben schreiben", luecke: "Fehlende Noten ergänzen", striche: "Taktstriche setzen", erfinden: "Rhythmus erfinden" }).map(([m, n]) => E(n, "rhythmuszeile", { modus: m })));
T("noten", "Noten", [E("Noten benennen", "notennamen", { modus: "benennen" }), E("Noten eintragen", "notennamen", { modus: "malen" }), E("Wörter aus Noten", "notennamen", { modus: "worte" }), E("Notenlinien", "notenlinien", {}), E("Violinschlüssel nachspuren", "notenlinien", { schl: "spur", gr: "gross", n: 3 })]);
T("klanggeschichten", "Klänge", [E("Klangpartitur spielen", "klangpartitur", { modus: "spielen" }), E("Eigene Klangpartitur", "klangpartitur", { modus: "erfinden" })]);
T("genau-hoeren", "Musik hören", [E("Hörbogen", "hoerbogen", {})]);
})();
