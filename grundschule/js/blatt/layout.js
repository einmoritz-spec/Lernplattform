/* Arbeitsblatt – Seitenaufbau (gemeinsam für Bildschirm, Druck, PDF, Word) */
(() => {
"use strict";
const { B, FAM, FARBE, PT, satz, txt, txtBreite, S, r2, symbol, stern } = AB;
const BRUCH = { "1": 1, "3/4": .75, "2/3": 2 / 3, "1/2": .5, "1/3": 1 / 3, "1/4": .25 };
const ABSTAND = 5;
/* Breite eines Bausteins als Anteil der Zeile (stufenlos, ältere Blätter mit „br“) */
const bruch = b => Math.max(.12, Math.min(1, +b.bf || BRUCH[b.br] || 1));
const cache = new Map();

function masse(s) { return s.format === "quer" ? { W: 297, H: 210 } : { W: 210, H: 297 }; }
function ctxBasis(doc, loes) {
  const s = doc.s;
  const linK = AB.setzeLinEigen(s);
  return { fam: FAM[s.schrift] || "GS", size: s.groesse || 15, lh: 1.45, lin: s.lin || "2", linK, loes: !!loes, doc };
}

/* Schriftart und -größe können je Baustein abweichen (Start → Schrift bei gewähltem Baustein) */
/* Lineatur je Baustein (b.lin) gilt für alle Bausteine, die Schreiblinien zeichnen – auch die ohne eigenes Feld dafür */
const ctxBaustein = (c0, b, w) => ({ ...c0, w, ...(b.fam && FAM[b.fam] ? { fam: FAM[b.fam] } : {}), ...(b.fs ? { size: c0.size * b.fs } : {}), ...(b.lin && AB.LINEATUR[b.lin] ? { lin: b.lin } : {}) });

/* Kopf des Blatts: Name, Klasse, Datum, Nr. klein in einer Zeile ganz oben, die Überschrift darunter */
function kopf(doc, w) {
  const s = doc.s, k = s.kopf || {}, c = ctxBasis(doc), fam = c.fam;
  const felder = [["name", "Name", 60], ["klasse", "Klasse", 16], ["datum", "Datum", 30], ["nr", "Nr.", 12]].filter(f => k[f[0]]);
  if (!s.titel && !felder.length) return { h: 0, svg: "" };
  const fs = c.size * .6, fo = { fam, size: fs, farbe: "#444" }, abst = 6;
  let svg = "", y = 0;
  if (felder.length) {
    // Felder über die ganze Breite verteilen (Name bekommt am meisten Platz)
    const labels = felder.map(f => txtBreite(f[1] + ":", fo) + 1.5), frei = w - labels.reduce((a, b) => a + b, 0) - abst * (felder.length - 1);
    const summe = felder.reduce((a, f) => a + f[2], 0), zeileY = fs * PT * 1.05;
    let xx = 0;
    felder.forEach((f, i) => {
      const lw = Math.max(8, frei * f[2] / summe);
      svg += txt(xx, zeileY, f[1] + ":", fo); xx += labels[i];
      svg += S.linie(xx, zeileY + .6, xx + lw, zeileY + .6, { d: .25, farbe: "#555" }); xx += lw + abst;
    });
    y = zeileY + 2.5;
  }
  if (s.titel) {
    const t = satz([{ t: s.titel, b: true }], { w, size: c.size * 1.45, fam, lh: 1.15 });
    svg += `<g transform="translate(0 ${r2(y + (felder.length ? 1.5 : 0))})">${t.svg}</g>`; y += t.h + (felder.length ? 1.5 : 0);
  }
  const luft = Math.max(0, +s.kopfAbstand || 0), h = y + 1.2;
  if (s.kopfLinie !== false) svg += S.linie(0, h + luft, w, h + luft, { d: .5 });
  return { h: h + luft, svg, linieY: h + luft };
}

/* Arbeitsanweisung über einem Baustein */
function anweisung(b, c, nr) {
  const def = B[b.typ]; if (def.anw === undefined) return null;
  const text = (b.anw || "").trim();
  if (!text && !nr && !(b.sym || []).length && !b.niveau) return null;
  const d = c.size * PT, r = d * .56;
  let xx = 0, svg = "";
  if (nr) {
    svg += S.kreis(r, d * .62, r, { d: .35 }) + txt(r, d * .62 + d * .3, String(nr), { fam: "Andika", size: c.size * .78, b: true, anchor: "mitte" });
    xx = 2 * r + 2.2;
  }
  for (const sy of b.sym || []) { svg += symbol(sy, xx, d * .62 - d * .55, d * 1.1); xx += d * 1.1 + 1.6; }
  if ((b.sym || []).length) xx += .6;
  const sternW = b.niveau ? b.niveau * d * .62 + 2 : 0;
  const t = satz(text, { w: c.w - xx - sternW, size: c.size, fam: c.fam, lh: 1.3, x0: xx });
  svg += t.svg;
  for (let i = 0; i < (b.niveau || 0); i++) svg += stern(c.w - (b.niveau - i) * d * .62 + d * .28, d * .55, d * .26, "#e0a400", "#c38b00");
  const h = Math.max(t.h, d * 1.3);
  return { h, svg, zone: { t: "text", k: "anw", x: xx, y: 0, w: c.w - xx - sternW, h, size: c.size, lh: 1.3 } };
}

/* einen Baustein rendern (mit Zwischenspeicher) */
/* Inhalt eines Bausteins gleichmäßig skalieren: für eine breitere bzw. schmalere Fläche setzen und dann verkleinern bzw. vergrößern,
   so ordnen sich die Inhalte passend neu an (z. B. mehr Zahlenmauern nebeneinander) und alle Abstände wachsen und schrumpfen mit */
const skFaktor = b => { const v = +b.sk; return v > 0 && Math.abs(v - 1) > .005 ? Math.round(Math.max(.3, Math.min(2, v)) * 1000) / 1000 : 1; };
function skaliert(b, c, fn) {
  const sk = skFaktor(b); if (sk === 1) return fn(c);
  const r = fn({ ...c, w: c.w / sk }), sc = z => ({ ...z, x: (z.x || 0) * sk, y: (z.y || 0) * sk, w: (z.w || 0) * sk, h: (z.h || 0) * sk });
  return { ...r, h: r.h * sk, svg: `<g transform="scale(${sk})">${r.svg}</g>`, br: (r.br || []).map(y => y * sk), zonen: (r.zonen || []).map(sc), zieh: r.zieh ? { ...r.zieh, schritt: r.zieh.schritt * sk } : r.zieh };
}
function rendere(b, c, nr) {
  const lhB = AB.lesehilfeVon ? AB.lesehilfeVon(c.doc, b) : null, lhA = AB.lesehilfeVon ? AB.lesehilfeVon(c.doc, b, true) : null;
  const key = JSON.stringify(b) + "|" + c.w + "|" + c.fam + c.size + c.lin + (c.linK || "") + c.loes + "|" + nr + "|" + JSON.stringify(lhB) + JSON.stringify(lhA);
  if (cache.has(key)) return cache.get(key);
  const def = B[b.typ];
  let r, tx = null;
  try {
    let body, a, nBody = 0;
    AB.txStart(b, def);
    try {
      body = def ? AB.mitLesehilfe(lhB, () => skaliert(b, c, cc => def.render(b, cc))) : { h: 8, svg: "" };
      /* überall, wo Lineatur oder Karo dabei ist: Bereich nach unten verlängerbar (zusätzliche Zeilen) */
      if (def && !body.zieh && body.svg && body.svg.includes(`data-lin="${b.id}"`)) {
        const art = c.lin, raster = AB.LINEATUR[art]?.raster || 8, n = Math.max(0, Math.min(40, +b.zl || 0));
        if (n) { const E = AB.lineatur(art, c.w, n, { ohneHaus: true }), y0 = body.h + 2; body = { ...body, svg: body.svg + `<g transform="translate(0 ${r2(y0)})">${E.svg}</g>`, br: [...(body.br || []), ...Array.from({ length: n }, (_, i) => y0 + (i + 1) * raster)], h: y0 + E.h }; }
        body.zieh = { k: "zl", min: 0, max: 40, schritt: raster, name: "Zusätzliche Zeilen" };
      }
      nBody = AB.txN();
      a = def ? AB.mitLesehilfe(lhA, () => anweisung(b, c, nr)) : null;
    } finally { tx = AB.txEnde(); }
    // verkleinerte Inhalte: Schriftgröße der Texte für das Bearbeiten mitskalieren
    const sk = skFaktor(b); if (sk !== 1 && tx) for (let i = 0; i < nBody; i++) if (tx.info[i]) tx.info[i].size *= sk;
    // Klick irgendwo auf den Baustein → passendes Feld in der Seitenleiste
    const haupt = def && (def.haupt || ((def.f || []).find(f => ["lang", "raster", "text"].includes(f.t) && f.k && (!f.wenn || f.wenn(b))) || (def.f || []).find(f => f.k && f.t !== "wuerfel" && (!f.wenn || f.wenn(b))))?.k);
    const feld = haupt && body.h ? { t: "feld", k: haupt, x: 0, y: 0, w: c.w, h: body.h } : null;
    if (a) {
      const off = a.h + (body.h ? 2 : 0);
      r = { h: off + body.h, svg: a.svg + `<g transform="translate(0 ${r2(off)})">${body.svg}</g>`, br: (body.br || []).map(y => y + off), kopfH: off, zieh: body.zieh,
        zonen: [a.zone, ...(feld ? [{ ...feld, y: off }] : []), ...(body.zonen || []).map(z => ({ ...z, y: z.y + off }))] };
    } else r = { ...body, br: body.br || [], kopfH: 0, zonen: [...(feld ? [feld] : []), ...(body.zonen || [])] };
    r.tx = tx;
  } catch (e) {
    console.error(e);
    r = { h: 10, svg: S.rect(0, 0, c.w, 10, { farbe: FARBE.loes, strich: "1 1" }) + txt(2, 6.5, "Fehler in diesem Baustein", { fam: "Andika", size: 10, farbe: FARBE.loes }), br: [], kopfH: 0 };
  }
  if (cache.size > 800) cache.clear();
  cache.set(key, r);
  return r;
}

/* ganzes Dokument auf Seiten verteilen */
function layout(doc, o = {}) {
  const s = doc.s, { W, H } = masse(s), m = s.rand ?? 14;
  // Lochrand: zusätzlicher Platz an der Heftkante; beidseitig wandert er auf geraden Seiten auf die Gegenseite
  const heft = s.loch ? Math.max(0, (s.heft ?? 25) - m) : 0, heftOben = s.lochSeite === "oben";
  const cw = W - 2 * m - (heftOben ? 0 : heft);
  const c0 = ctxBasis(doc, o.loes);
  const k = kopf(doc, cw);
  const unten = H - m - (s.seitenzahl ? 4 : 0) - (heftOben ? heft : 0);
  // Zeilen bilden
  const zeilen = []; let zeile = null, summe = 0, nr = 0;
  for (const b of doc.bs) {
    const def = B[b.typ]; if (!def) continue;
    if (def.umbruch) { zeilen.push({ umbruch: true, b }); zeile = null; continue; }
    const f = bruch(b);
    if (!zeile || summe + f > 1.001 || f > .999 || b.nz) { zeile = { teile: [] }; zeilen.push(zeile); summe = 0; }
    zeile.teile.push({ b, f }); summe += f;
    if (f > .999) zeile = null;
  }
  // rendern
  for (const z of zeilen) {
    if (z.umbruch) continue;
    // Position der Zeile (links, mittig, rechts) nach dem ersten Baustein
    const belegt = z.teile.reduce((a, t) => a + t.f * (cw + ABSTAND), 0) - ABSTAND, frei = Math.max(0, cw - belegt), pos = z.teile[0].b.pos;
    let xx = pos === "mitte" ? frei / 2 : pos === "rechts" ? frei : 0;
    for (const t of z.teile) {
      const w = t.f * (cw + ABSTAND) - ABSTAND;
      const def = B[t.b.typ];
      const hatNr = s.nummern !== false && def.anw !== undefined && (t.b.anw || "").trim() && t.b.nr !== false;
      t.nr = hatNr ? ++nr : 0;
      t.x = xx; t.w = z.teile.length === 1 && t.f < 1 ? w : w; t.r = rendere(t.b, ctxBaustein(c0, t.b, w), t.nr);
      xx += w + ABSTAND;
    }
    z.h = Math.max(...z.teile.map(t => t.r.h));
  }
  // verteilen
  const seiten = [];
  const neueSeite = () => { const p = { stuecke: [], nr: seiten.length }; seiten.push(p); return p; };
  let seite = neueSeite();
  const oben = i => m + (i === 0 && k.h ? k.h + 5 : 0);
  let y = oben(0);
  const setze = (t, off, h) => seite.stuecke.push({ b: t.b, x: m + t.x, y, w: t.w, off, h, ganz: t.r.h, r: t.r, nr: t.nr });
  for (const z of zeilen) {
    if (z.umbruch) { seite.stuecke.push({ b: z.b, x: m, y, w: cw, off: 0, h: 0, ganz: 0, r: { svg: "" }, umbruch: true }); seite = neueSeite(); y = oben(seite.nr); continue; }
    if (z.h === 0 && z.teile.every(t => !t.r.h)) { z.teile.forEach(t => setze(t, 0, 0)); continue; }
    if (y + z.h <= unten + .01) { z.teile.forEach(t => setze(t, 0, t.r.h)); y += z.h + ABSTAND; continue; }
    if (z.teile.length === 1 && z.teile[0].r.br.length) {
      const t = z.teile[0]; let off = 0;
      while (true) {
        const rest = t.r.h - off;
        if (y + rest <= unten + .01) { setze(t, off, rest); y += rest + ABSTAND; break; }
        const platz = unten - y;
        const bruch = [...t.r.br].reverse().find(p => p > off + Math.max(8, t.r.kopfH + 4) && p - off <= platz && p < t.r.h - 1);
        if (bruch == null) {
          if (y > oben(seite.nr) + .01) { seite = neueSeite(); y = oben(seite.nr); continue; }
          const h = Math.min(rest, unten - y); setze(t, off, h); off += h; seite = neueSeite(); y = oben(seite.nr); if (off >= t.r.h - .01) break; continue;
        }
        setze(t, off, bruch - off); off = bruch; seite = neueSeite(); y = oben(seite.nr);
      }
      continue;
    }
    if (y > oben(seite.nr) + .01) { seite = neueSeite(); y = oben(seite.nr); }
    z.teile.forEach(t => setze(t, 0, Math.min(t.r.h, unten - y)));
    y += Math.min(z.h, unten - y) + ABSTAND;
  }
  // Seiten an die Heftkante schieben
  for (const p of seiten) {
    const vorn = !s.duplex || p.nr % 2 === 0;
    p.dx = !heftOben && vorn ? heft : 0; p.dy = heftOben && vorn ? heft : 0;
    p.heftSeite = !heft ? null : heftOben ? (vorn ? "oben" : "unten") : (vorn ? "links" : "rechts");
    for (const st of p.stuecke) { st.x += p.dx; st.y += p.dy; }
  }
  return { W, H, m, cw, kopf: k, seiten, unten, heft, heftMass: s.loch ? Math.max(m, s.heft ?? 25) : 0 };
}

/* SVG einer Seite */
function seiteSvg(L, p, doc, o = {}) {
  let svg = "", defs = "";
  if (p.nr === 0 && L.kopf.h) svg += `<g transform="translate(${L.m + (p.dx || 0)} ${L.m + (p.dy || 0)})">${L.kopf.svg}</g>`;
  p.stuecke.forEach((st, i) => {
    if (!st.h && !st.r.svg) return;
    if (st.off === 0 && st.h >= st.ganz - .01) svg += `<g transform="translate(${r2(st.x)} ${r2(st.y)})">${st.r.svg}</g>`;
    else {
      const id = `c${p.nr}_${i}_${o.id || ""}`;
      const y0 = st.off > 0 ? st.y + .3 : st.y - .4, y1 = st.y + st.h + .4;
      defs += `<clipPath id="${id}"><rect x="${r2(st.x - 3)}" y="${r2(y0)}" width="${r2(st.w + 6)}" height="${r2(y1 - y0)}"/></clipPath>`;
      svg += `<g clip-path="url(#${id})"><g transform="translate(${r2(st.x)} ${r2(st.y - st.off)})">${st.r.svg}</g></g>`;
    }
  });
  for (const f of doc.frei || []) if ((f.seite || 0) === p.nr && f.src) svg += S.bild(f.src, f.x, f.y, f.w, f.w * (f.ratio || .75)) + (f.rahmen ? S.rect(f.x, f.y, f.w, f.w * (f.ratio || .75), { d: .35 }) : "");
  if (doc.s.seitenzahl && L.seiten.length > 1) { const sp = doc.s.szPos || "m", x0 = L.m + (p.dx || 0); svg += txt(sp === "l" ? x0 : sp === "r" ? x0 + L.cw : x0 + L.cw / 2, L.H - L.m - (p.heftSeite === "unten" ? L.heft : 0) + 3, `${p.nr + 1}`, { fam: "Andika", size: 8, farbe: FARBE.grau, anchor: sp === "l" ? "links" : sp === "r" ? "rechts" : "mitte" }); }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L.W} ${L.H}" width="${L.W}mm" height="${L.H}mm" fill="#16202b" stroke="none" stroke-width="0">${defs ? `<defs>${defs}</defs>` : ""}<rect width="${L.W}" height="${L.H}" fill="#fff"/>${svg}</svg>`;
}

Object.assign(AB, { skaliert, skFaktor, ctxBaustein, layout, seiteSvg, rendere, masse, ctxBasis, kopfRender: kopf, anweisung, BRUCH, ABSTAND, bruch });
})();
