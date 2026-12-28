/* Arbeitsblatt – Krimi-Rätsel (Logikrätsel: Wer war mit dem Gesuchten allein im Raum?) mit eigenem Plan, eigenen Figuren und Hinweisen.
   Zeichnungen und Regeln: krimi/js. Rechnen und Prüfen: krimi-pruefen.js. Vorräte und Eingangsprüfung: krimi-vorlagen.js. Selbst bauen: krimi-ed.js */
(() => {
"use strict";
const { PT, FARBE, S, txt, txtBreite, r2, schuetze } = AB, P = KrimiPruefen, V = KrimiVorlagen, FAM = "Krimi", INK = "#2b2030", CREME = "#fffaf0";
const BU = { A: "#c4424c", B: "#2f6ea6", C: "#3c8653", D: "#b9740f", E: "#7a56a6", F: "#26808a", G: "#a84f86", H: "#7d5a3c", "?": INK };
/* Farbe je Figur: nach dem Buchstaben, bei anderen Buchstaben die nächste freie */
function farben(f) {
  const aus = { "?": INK }, weg = new Set(), offen = []; for (const id of f.personen) { const c = BU[P.buchstabe(f, id)]; if (c && !weg.has(c)) { aus[id] = c; weg.add(c); } else offen.push(id); }
  const rest = [...Object.values(BU).filter(c => c !== INK && !weg.has(c)), "#5f6b2f", "#8a3f2f"]; for (const id of offen) aus[id] = rest.shift() || INK; return aus;
}

/* ---------- Bilder: Plan und Porträts sind SVG-Bilder mit eingebetteter Schrift ---------- */
const BILD = new Map(), KOPF = `<style>@font-face{font-family:Grandstander;font-weight:100 900;src:url(data:font/woff2;base64,${window.KRIMI_SCHRIFT})}</style>`;
function bildUri(schluessel, svg, mitSchrift) {
  let u = BILD.get(schluessel); if (u) return u; let s = svg(); if (!/^<svg[^>]*xmlns=/.test(s)) s = s.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  const vb = /viewBox="([^"]+)"/.exec(s)[1].split(" ").map(Number); s = s.replace("<svg ", `<svg width="${vb[2] * 2}" height="${vb[3] * 2}" `); if (mitSchrift) s = s.replace(">", ">" + KOPF);
  u = { src: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s), w: vb[2], h: vb[3] }; BILD.set(schluessel, u); if (BILD.size > 160) BILD.delete(BILD.keys().next().value); return u;
}
const bild = (u, x, y, w, h) => `<image href="${u.src}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" preserveAspectRatio="none"/>`;
const schild = t => t.replace(/[<>"]/g, "").replace(/&/g, "+");
/* Fassung für krimi/js/zeichnen.js */
const zumZeichnen = f => ({ name: "", karte: f.karte, raeume: Object.fromEntries(Object.entries(f.raeume).map(([k, r]) => [k, { ...r, name: schild(r.name) }])), tueren: f.tueren, fenster: f.fenster, dinge: f.dinge, ...(f.schilder ? { schilder: P.zahlen(f) } : {}) });
const MUSTER = {
  karo: c => `<path d="M0 0h10v20H0zM0 0h20v10H0z" fill="${c}" fill-opacity=".5"/>`, raute: c => `<path d="M10 2l6 8-6 8-6-8z" fill="${c}" fill-opacity=".7"/>`, punkte: c => `<circle cx="5" cy="5" r="3.2" fill="${c}"/><circle cx="15" cy="15" r="3.2" fill="${c}"/>`,
  welle: c => `<path d="M0 6q5-6 10 0t10 0M0 16q5-6 10 0t10 0" stroke="${c}" stroke-width="3" fill="none"/>`, streifen: c => `<path d="M0 0h10v20H0z" fill="${c}" fill-opacity=".75"/>`, stern: c => `<path d="M10 3l2 5 5 .4-4 3.3 1.3 5-4.3-2.8-4.3 2.8 1.3-5-4-3.3 5-.4z" fill="${c}"/>`,
  linien: c => `<path d="M0 6h20M0 16h20" stroke="${c}" stroke-width="2.5"/>`, blatt: c => `<path d="M4 16Q2 6 14 4 16 14 4 16z" fill="${c}"/>`,
};
Object.assign(MUSTER, Krimi.MUSTER);
const TUCH = `<g transform="translate(75 60)"><path d="M-50 52C-44 20-38 4-34-8-30-38 30-38 34-8 38 4 44 20 50 52 38 58 30 48 18 54 6 59-4 48-16 54-30 59-38 47-50 52Z" fill="#fffaf0"/><path d="M8-30C24-28 32-18 34-8 38 4 44 20 50 52 38 58 30 48 18 54 28 20 24-10 8-30Z" fill="#ddd0cc"/><path d="M-30 4Q-34 26-36 40M-8 26Q-10 40-8 46" stroke="#cbbbb9" stroke-width="2.5" fill="none" stroke-linecap="round"/><text y="25" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="54" fill="#2b2030">?</text></g>`;
/* Porträt mit Muster, unten bündig. ecke: gerundete Ecken links (Anteil der Breite) */
function portrait(f, id, o = {}) {
  const w = f.wer[id], [, k1, k2, m] = V.WELT[f.welt] || V.WELT.kuchen, h = Math.round(o.h || 150), e = o.ecke || 0, g = Math.max(.9, Math.min(1.45, h / 128)), a = w && V.aussehen(w), sw = o.sw;
  return `<svg viewBox="0 0 150 ${h}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="m" width="20" height="20" patternUnits="userSpaceOnUse">${(MUSTER[m] || Krimi.MUSTER?.[m] || Object.values(MUSTER)[0])(sw ? "#e6e6e6" : k2)}</pattern><clipPath id="r"><path d="M${e} 0H150V${h}H${e}Q0 ${h} 0 ${h - e}V${e}Q0 0 ${e} 0Z"/></clipPath>${sw ? '<filter id="g"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope=".8" intercept=".22"/><feFuncG type="linear" slope=".8" intercept=".22"/><feFuncB type="linear" slope=".8" intercept=".22"/></feComponentTransfer></filter>' : ""}</defs><g clip-path="url(#r)"><rect width="150" height="${h}" fill="${sw ? "#fff" : k1}"/><rect width="150" height="${h}" fill="url(#m)"/><g${sw ? ' filter="url(#g)"' : ""}>${id === "?" ? o.offen ? `<g transform="translate(${75 - 48 * g} ${h - 104 * g}) scale(${.96 * g})">${Krimi.sache(f.ding)}</g>` : `<g transform="translate(${79 - 75 * g} ${h - 112 * g}) scale(${g})">${TUCH}</g>` : `<g transform="translate(80 ${h - (a.k || a.tier ? 56 : 53) * 1.06 * g}) scale(${1.06 * g})">${V.kopf(w, o.miene)}</g>`}</g></g></svg>`;
}
/* Figur als runder Stein im Plan */
const stein = (f, id, F, miene, sw) => { const [x, y] = f.loesung[id], w = sw ? [0, "#ffffff"] : V.WELT[f.welt] || V.WELT.kuchen, grau = t => sw ? `<g style="filter:grayscale(1)">${t}</g>` : t; return id === "?" ? ["ziel", x, y, { c: INK, g: w[1], inhalt: grau(`<g transform="translate(-31 -33) scale(.62)">${Krimi.sache(f.ding)}</g>`) }] : [id, x, y, { c: sw ? INK : F[id], a: schild(P.buchstabe(f, id)), g: w[1], inhalt: grau(`<g transform="translate(0 6) scale(.68)">${V.kopf(f.wer[id], miene)}</g>`) }]; };

/* ---------- Fall des Bausteins: geprüft und nur einmal je Stand ---------- */
const FALL = new WeakMap();
function fallVon(d) { if (!d.fall || typeof d.fall !== "object") d.fall = d.lage ? lageFall(d.lage) : beispiel(); let f = FALL.get(d.fall); if (!f) { FALL.set(d.fall, f = V.sauber(d.fall)); if (V.geflunkert(f)) f.luege = true; } return f; }
const beispiel = () => V.ausFertig(V.fertige().find(f => f.id === "hausschuh") || V.fertige()[0]);
/* Fertige Rätsel zu Lagebeziehungen: d.lage = Größe des Plans (4 bis 6), der Fall wird beim ersten Zeigen ausgesucht. nach: das nächste nach diesem Titel */
function lageFall(n, nach) { const alle = V.fertige().filter(f => f.lage), l = alle.filter(f => f.karte.length === +n), q = l.length ? l : alle, i = nach ? q.findIndex(f => f.titel === nach) + 1 : Math.floor(Math.random() * q.length); return V.ausFertig(q[i % q.length]); }
const BEFUND = new WeakMap(), befund = f => { let b = BEFUND.get(f); if (!b) BEFUND.set(f, b = f.luege ? { fertig: true, eindeutig: true, taeter: P.taeter(f)[0], liste: [] } : P.befund(f)); return b; };

/* ---------- Texte ---------- */
const auszeichnen = s => s.replace(/<b>|<\/b>/g, "**"), hinweise = (f, id) => f.luege ? [auszeichnen(`„${f.hinweise[id].map(e => P.KERN.satz(f, "Ich", e.h, q => f.wer[q].n)).join(" ")}“`)] : (f.hinweise[id] || []).map(e => auszeichnen(P.text(f, id, e, schuetze))).filter(t => t.trim());
const regelText = f => `In jeder Reihe und in jeder Spalte ist genau eine Figur oder ${schuetze(P.klein(f.der))}.`;
const spuren = f => [...(f.luege ? ["**Genau eine Aussage ist geflunkert.** Sie kommt von der Figur, die du suchst. Alle anderen sagen die Wahrheit."] : []), ...(f.schilder ? [`Die **Zahl am Raumschild** sagt, wie viele Figuren in dem Raum waren. ${schuetze(f.der)} zählt nicht mit.`] : []), ...f.spuren.map(e => auszeichnen(P.text(f, null, e, schuetze))).filter(t => t.trim())];
/* Was die Wörter heißen: ein Satz bei den Regeln oder der Wörterkasten mit kleinen Bildern */
const benutzt = f => Object.values(f.hinweise).flat().filter(e => e.h).map(e => e.h), wortSatz = f => auszeichnen(schuetze(P.KERN.erklaere(f, benutzt(f).map(h => h[0])).replace(/<b>/g, "\u0001").replace(/<\/b>/g, "\u0002")).replace(/\u0001/g, "<b>").replace(/\u0002/g, "</b>"));
const KASTEN = ["auf", "neben", "linksneben", "rechtsneben", "ueber", "unter", "zwischen", "nichtneben", "ganz", "aussen", "innen", "links", "rechts", "oben", "unten"];
function woerterkasten(f, c, w, sw) {
  const l = [], H = benutzt(f); for (const k of KASTEN) { if (k === "ganz") for (const wo of ["oben", "unten", "links", "rechts"]) { if (H.some(h => h[0] === k && h[1] === wo)) l.push([k, "ganz " + wo, wo]); } else if (H.some(h => h[0] === k)) l.push([k, k === "auf" ? "auf" : P.KERN.wort(f, k)]); }
  if (!l.length) return null; const k = Math.max(8.5, c.size * PT * 1.75), p = 2.2, br = l.map(q => k + 1.8 + txtBreite(q[1], { fam: c.fam, size: c.size, fett: true })), iw = w - 2 * p; let sp = Math.min(l.length, Math.floor((iw + 4) / (Math.max(...br) + 4))) || 1; if (l.length > sp && l.length % sp === 1 && sp > 2) sp--;
  const sw1 = iw / sp; let s = "", y = p; l.forEach((q, i) => { const x = p + (i % sp) * sw1, yy = y + Math.floor(i / sp) * (k + 1.8); s += `<g transform="translate(${r2(x)} ${r2(yy)}) scale(${r2(k / 60 * 1000) / 1000})">${P.KERN.zeichen(q[0], { seite: f.woerter?.neben === "seite", wo: q[2], sw })}</g>` + txt(x + k + 1.8, yy + k / 2 + c.size * PT * .33, q[1], { fam: c.fam, size: c.size, fett: true, farbe: INK }); });
  y += Math.ceil(l.length / sp) * (k + 1.8); if (l.some(q => K_NAH.has(q[0]))) { const z = AB.satz("Gemeint ist immer das Feld direkt am Gegenstand, im selben Raum.", { x0: p, y0: y - .4, w: iw, fam: c.fam, size: c.size * .9, lh: 1.25, einfach: true }); s += z.svg; y += z.h + .4; }
  return { svg: S.rect(0, 0, w, y + p - 1.2, { fill: sw ? "#ffffff" : CREME, farbe: INK, d: .45, rx: 2.2 }) + s, h: y + p - 1.2 };
}
const K_NAH = new Set(["neben", "linksneben", "rechtsneben", "ueber", "unter", "zwischen", "nichtneben"]);

/* ---------- Teile des Blatts ---------- */
const titelSatz = (t, w, size) => { const z = [], W = t.split(/\s+/); let a = ""; for (const q of W) { const n = a ? a + " " + q : q; if (a && txtBreite(n, { fam: FAM, size }) > w) { z.push(a); a = q; } else a = n; } z.push(a); return z; };
const buchstabe = (x, y, k, t, farbe, o = {}) => txt(x + k / 2, y + k * .5 + k * .62 * .33, t, { fam: FAM, size: k * .62 / PT, anchor: "mitte", farbe, ...o });

function karte(f, id, w, c, o) {   // eine Figurenkarte, Höhe wird erst mit der Reihe festgelegt
  const pw = o.bilder ? Math.max(15, Math.min(21, w * .3)) : 0, bk = Math.max(6.6, Math.min(8, c.size * PT * 1.55)), tx = (o.bilder ? pw : bk + 1) + 2.6, tw = w - tx - 2.4, q = id === "?", n = q ? f.der : f.wer[id].n, rolle = q ? "" : f.wer[id].r;
  let ns = c.size * 1.2; while (ns > 7 && txtBreite(n, { fam: FAM, size: ns }) > tw) ns *= .94;
  const nb = 2.2 + ns * PT * .78, nw = txtBreite(n, { fam: FAM, size: ns }), rs = c.size * .82, rw = txtBreite(rolle, { fam: c.fam, size: rs }), daneben = rolle && nw + 1.8 + rw <= tw; let svg = txt(tx, nb, n, { fam: FAM, size: ns, farbe: INK }), y = nb + 1.5;
  if (rolle) { if (daneben) svg += txt(tx + nw + 1.8, nb, rolle, { fam: c.fam, size: rs, farbe: "#6d6270" }); else { y += rs * PT * .85; svg += txt(tx, y - .3, rolle, { fam: c.fam, size: rs * Math.min(1, tw / rw), farbe: "#6d6270" }); y += 1; } }
  const t = q ? [`Wer **allein** mit ${schuetze(f.dem)} in einem Raum war, ${schuetze(f.tat)}.`] : hinweise(f, id);
  const punkte = t.length > 1; for (const s of t) { const e = punkte ? 2.6 : 0, z = AB.satz(s, { x0: tx + e, y0: y, w: tw - e, fam: c.fam, size: c.size, lh: 1.24, einfach: true }); if (punkte) svg += S.kreis(tx + .9, y + c.size * PT * .72, .55, { fill: INK, farbe: "none" }); svg += z.svg; y += z.h + (punkte ? .5 : 0); }
  return { h: Math.max(y + 1.6, o.bilder ? pw * 1.12 : bk + 4), male(x, y0, h) {
    const F = o.sw ? INK : o.F[id], r = 2.2; let s = S.rect(x, y0, w, h, { fill: o.sw ? "#ffffff" : CREME, farbe: "none", rx: r });
    if (o.bilder) { const ph = 150 * h / pw; s += bild(bildUri(["p", o.sw ? 1 : 0, id === "?" ? [f.ding, o.offen] : f.wer[id], f.welt, Math.round(ph), o.miene?.(id)].map(v => JSON.stringify(v)).join("|"), () => portrait(f, id, { h: ph, ecke: r * 150 / pw, sw: o.sw, offen: o.offen, miene: o.miene?.(id) }), id === "?"), x, y0, pw, h) + S.linie(x + pw, y0, x + pw, y0 + h, { farbe: INK, d: .45 }); }
    s += S.pfad(`M${r2(x)} ${r2(y0 + bk)}V${r2(y0 + r)}Q${r2(x)} ${r2(y0)} ${r2(x + r)} ${r2(y0)}H${r2(x + bk)}V${r2(y0 + bk - r)}Q${r2(x + bk)} ${r2(y0 + bk)} ${r2(x + bk - r)} ${r2(y0 + bk)}Z`, { fill: F, farbe: INK, d: .45 }) + buchstabe(x, y0, bk, P.buchstabe(f, id), "#fffaf0") + S.rect(x, y0, w, h, { farbe: INK, d: .5, rx: r });
    return s + S.g(x, y0, svg); } };
}
/* Karten in Spalten, je Reihe gleich hoch */
function karten(f, c, w, sp, o) {
  const ab = 3, kw = (w - (sp - 1) * ab) / sp, alle = [...f.personen, "?"], rest = alle.length % sp, bq = rest ? w - (rest - 1) * (kw + ab) : kw, l = alle.map(id => karte(f, id, id === "?" ? bq : kw, c, o)); let svg = "", y = 0; const br = [];
  for (let i = 0; i < l.length; i += sp) { const z = l.slice(i, i + sp), h = Math.max(...z.map(q => q.h)); z.forEach((q, j) => { svg += q.male(j * (kw + ab), y, h); }); y += h + ab; br.push(y - ab / 2); }
  return { svg, h: y - ab, br: br.slice(0, -1) };
}
/* Mit Tippkarten stehen Zahlen am Rand, weil die Karten Reihe und Spalte nennen */
const zahlen = (f, o, svg) => o.zahlen ? Tipps.mitZahlen(svg, f.karte.length, f.karte[0].length) : svg;
const bilderstil = d => d.dinge === "alt" ? "alt" : "neu";   // Gegenstände detailreich oder schlicht
function planBild(f, w, o) {
  const s = JSON.stringify([f.karte, f.raeume, f.tueren, f.fenster, f.dinge, f.schilder ? P.zahlen(f) : 0]), k = o.loes ? JSON.stringify([f.loesung, f.wer, f.ding, f.welt]) : "";
  const u = bildUri(["plan", o.dinge, o.zahlen ? 1 : 0, o.sw ? 1 : 0, o.kreise ? 1 : 0, o.schilder ? 1 : 0, s, k].join("|"), () => zahlen(f, o, Krimi.plan(zumZeichnen(f), { bilder: o.dinge, stil: o.sw ? "sw" : "krimi", schatten: false, kreise: o.kreise && !o.loes, schilder: o.schilder, figuren: o.loes ? [...f.personen, "?"].filter(id => f.loesung[id]).map(id => stein(f, id, o.F, "", o.sw)) : [] })), true);
  return { svg: bild(u, 0, 0, w, w * u.h / u.w), h: w * u.h / u.w };
}
function notizfeld(f, w, o) {
  const t = o.loes ? [...f.personen, "?"].filter(id => f.loesung[id]).map(id => [schild(P.buchstabe(f, id)), ...f.loesung[id], o.sw ? FARBE.loes : o.F[id]]) : [];
  const u = bildUri(["notiz", o.zahlen ? 1 : 0, o.sw ? 1 : 0, JSON.stringify([f.karte, f.raeume, f.dinge]), JSON.stringify(t)].join("|"), () => zahlen(f, o, Krimi.notiz(zumZeichnen(f), { sw: o.sw, t })), true); return { svg: bild(u, 0, 0, w, w * u.h / u.w), h: w * u.h / u.w };
}
/* So trägst du ein: Kästchen mit Erklärung, untereinander oder nebeneinander */
function legende(f, c, w, o) {
  const k = Math.max(6, c.size * PT * 1.35), erst = f.personen[0], l = [[P.buchstabe(f, erst || "?"), erst ? `Hier war ${f.wer[erst].n}.` : ""], ["x", "Hier war niemand."], ["?", `Hier war ${P.klein(f.der)}.`], ...(o.platz ? [["", "Hier ist kein Platz."]] : [])].filter(q => q[1]); let svg = "", y = 0, x = 0;
  const kasten = (xx, yy, z) => S.rect(xx, yy, k, k, { fill: z ? "#ffffff" : o.sw ? "#a8a8a8" : "#a59ba6", farbe: INK, d: .45 }) + (z === "x" ? S.pfad(`M${r2(xx + k * .3)} ${r2(yy + k * .3)}l${r2(k * .4)} ${r2(k * .4)}m0 ${r2(-k * .4)}l${r2(-k * .4)} ${r2(k * .4)}`, { farbe: INK, d: .9 }) : z ? buchstabe(xx, yy, k, z, INK) : "");
  if (o.quer) { const sp = l.map(q => k + 2 + txtBreite(q[1], { fam: c.fam, size: c.size })), ges = sp.reduce((a, b) => a + b, 0), ab = Math.min(9, (w - ges) / (l.length - 1)); if (ab >= 3) { x = (w - ges - ab * (l.length - 1)) / 2; l.forEach((q, i) => { svg += kasten(x, 0, q[0]) + txt(x + k + 2, k * .5 + c.size * PT * .33, q[1], { fam: c.fam, size: c.size }); x += sp[i] + ab; }); return { svg, h: k }; } }
  if (!o.quer) { let s = c.size * 1.2; while (s > 7 && txtBreite("So trägst du ein", { fam: FAM, size: s }) > w) s *= .95; svg += txt(0, s * PT * .8, "So trägst du ein", { fam: FAM, size: s, farbe: INK }); y = s * PT + 2.4; }
  for (const q of l) { const z = AB.satz(schuetze(q[1]), { x0: k + 2, y0: 0, w: w - k - 2, fam: c.fam, size: c.size, lh: 1.2, einfach: true }), h = Math.max(k, z.h); svg += kasten(0, y + (h - k) / 2, q[0]) + S.g(0, y + (h - z.h) / 2, z.svg); y += h + 1.6; }
  return { svg, h: y - 1.6 };
}
function esWar(f, c, w, o) { const s = c.size * 1.2, t = "Es war:", tw = txtBreite(t, { fam: FAM, size: s }), y = s * PT * 1.25, id = o.loes ? P.taeter(f)[0] : null; return { h: y + 1.2, svg: txt(0, y - .6, t, { fam: FAM, size: s, farbe: INK }) + S.linie(tw + 2.5, y + .3, w, y + .3, { farbe: INK, d: .45 }) + (id ? txt(tw + 4.5, y - .8, f.wer[id].n, { fam: FAM, size: s, farbe: o.sw ? FARBE.loes : o.F[id] }) : "") }; }
/* Lösungsweg in Kurzform: in welcher Reihenfolge die Figuren feststehen */
function reihenfolge(f) { const b = befund(f); return b.weg?.fertig ? b.weg.schritte.filter(s => s.feld).map(s => P.buchstabe(f, s.wer)) : []; }

const STUFE = ["", "sehr leicht", "leicht", "mittel", "schwer", "knifflig"];
AB.baustein("krimi", {
  name: "Krimi-Rätsel", kat: "mathe", such: "krimi rätsel logik logikrätsel detektiv wer war es murdoku murder kuchen täter indizien hinweise plan raster knobeln selber bauen eigene",
  ic: "M4 4h10v5M4 4v10h5M4 9.5h4M9 4v2.5M10 14.500a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0-9 0M17.800 17.800L21 21M13.200 13.600q.2-1.300 1.400-1.300t1.300 1.100q0 .8-1.300 1.400v.4",
  ohneBeispiel: true,
  neu: () => ({ fall: beispiel(), farbig: "farbe", feld: "neben", plan: "m", spalten: "auto", titelAn: true, einAn: true, regelAn: true, bilderAn: true, schildAn: true, legendeAn: true, warAn: true, wegAn: true }),
  anw: "Lies die Hinweise. Wer war wo? Trage alle ein und finde heraus, wer es war.",
  f: [{ t: "eigen", k: "krimiEd", l: "Dein Rätsel", html: d => { const f = fallVon(d), b = befund(f), n = b.liste.filter(q => q.art !== "tipp").length; return `<button class="kr-karte" data-a="krimiBauen"><span class="kr-karte-bild">${Krimi.plan(zumZeichnen(f), { bilder: bilderstil(d), schilder: false, schatten: false })}</span><span class="kr-karte-txt"><b>${AB.x(f.titel)}</b><small>${f.karte.length} × ${f.karte.length} Felder${b.weg?.fertig && b.eindeutig ? ", " + STUFE[b.weg.stufe] + (b.weg.fein ? " " + P.FEIN[b.weg.fein] : "") : ""}</small><i class="${b.fertig ? "gut" : "nicht"}">${b.fertig ? "Geht auf, genau eine Lösung" : n === 1 ? "Eine Sache stimmt noch nicht" : n + " Sachen stimmen noch nicht"}</i></span></button><button class="kr-bauen" data-a="krimiBauen">Rätsel bauen und bearbeiten</button>`; } },
    { t: "eigen", k: "krimiLage", l: "Rätsel zu Lagebeziehungen", wenn: d => d.lage && !d.begonnen, html: d => `<div class="kr-lage"><div class="wg-seg">${[4, 5, 6].map(n => `<button data-a="krimiLage" data-n="${n}" class="${+d.lage === n ? "an" : ""}" aria-pressed="${+d.lage === n}">${n} × ${n}</button>`).join("")}</div><button class="kr-bauen" data-a="krimiLage">Anderes Rätsel</button></div>` },
    { t: "wahl", k: "farbig", l: "Farben", o: [["farbe", "Farbig"], ["sw", "Schwarz-Weiß"]], std: "farbe", gruppe: "aussehen" },
    { t: "wahl", k: "dinge", l: "Gegenstände", o: [["neu", "Detailreich"], ["alt", "Schlicht"]], std: "neu", gruppe: "aussehen" },
    { t: "wahl", k: "feld", l: "Eintragen", o: [["neben", "Im kleinen Plan"], ["plan", "Im großen Plan"]], std: "neben", gruppe: "aufgabe" },
    { t: "wahl", k: "plan", l: "Größe des Plans", o: [["k", "Klein"], ["m", "Mittel"], ["g", "Groß"]], std: "m", gruppe: "aussehen" },
    { t: "wahl", k: "spalten", l: "Karten nebeneinander", o: [["auto", "Automatisch"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], std: "auto", gruppe: "aussehen" },
    { t: "an", k: "titelAn", l: "Titel", standard: true, gruppe: "aussehen" }, { t: "an", k: "einAn", l: "Geschichte", standard: true, gruppe: "aussehen" }, { t: "an", k: "bilderAn", l: "Bilder der Figuren", standard: true, gruppe: "aussehen" }, { t: "an", k: "schildAn", l: "Raumnamen im Plan", standard: true, gruppe: "aussehen", wenn: d => !fallVon(d).schilder },
    { t: "an", k: "regelAn", l: "Regeln", standard: true, gruppe: "hilfen" }, { t: "an", k: "wortAn", l: "Wörterkasten mit Bildern", standard: false, gruppe: "hilfen" }, { t: "an", k: "legendeAn", l: "So trägst du ein", standard: true, gruppe: "hilfen" }, { t: "an", k: "warAn", l: "Zeile „Es war“", standard: true, gruppe: "aufgabe" }, { t: "an", k: "tippsAn", l: "Tippkarten auf eigener Seite", standard: false, gruppe: "hilfen" }, { t: "an", k: "wegAn", l: "Reihenfolge auf der Lösung", standard: true, gruppe: "hilfen" }],
  aktion: { krimiLage(d, s) { const n = +(s.n || d.lage); d.fall = lageFall(n, n === +d.lage ? fallVon(d).titel : ""); d.lage = n; }, krimiBauen(d) { AB.krimiEd?.oeffnen(d, { start: false }); } },
  /* Das Rätsel soll auf eine Seite passen: notfalls Plan und Schrift in kleinen Schritten verkleinern */
  render(d, c0) {
    const r = this._raetsel(d, c0); if (!d.tippsAn || c0.loes) return r; const f = fallVon(d), b = befund(f), k = b.eindeutig && KrimiTipps.blatt(f, c0, c0.w, { sw: d.farbig === "sw", F: farben(f), f, bild: d.bilderAn === false ? null : id => bildUri(["tk", d.farbig, JSON.stringify(f.wer[id]), f.welt].join("|"), () => portrait(f, id, { h: 120, sw: d.farbig === "sw" })) }); if (!k) return r;
    /* Tippkarten beginnen immer auf einer neuen Seite. Auf der Lösung fehlen sie, dort steht ja alles */
    const y = r.h + 6; return { ...r, h: y + k.h, svg: r.svg + S.g(0, y, k.svg), br: [...(r.br || []), y, ...k.br.map(q => q + y)], neueSeite: y };
  },
  /* platz: Höhe in mm, die auf dem Druckblatt der Seite krimi/ frei ist (krimi/js/blatt.js) */
  _raetsel(d, c0) {
    if (c0.w < 140) return this._male(d, c0, 1, 1); const quer = c0.w >= 215, eng = d.platz || (quer ? 158 : 226), ganz = d.platz || (quer ? 172 : 246); let halb = null, r;
    /* lieber neben Kopf und Titel des Blatts (eng); wird die Schrift dafür zu klein, reicht eine eigene Seite (ganz) */
    for (const [plan, schrift] of [[1, 1], [.95, 1], [.95, .95], [.9, .92], [.86, .88], [.82, .84], [.78, .8], [.75, .76], [.72, .72], [.68, .68], [.6, .66]]) { r = this._male(d, c0, plan, schrift); if (r.h <= eng && (schrift >= .8 || !halb)) return r; if (r.h <= ganz) { halb ||= r; if (schrift <= .8) return halb; } } return halb || r;
  },
  _male(d, c0, planF, schriftF) {
    const f = fallVon(d), sw = d.farbig === "sw", W = c0.w, loes = !!c0.loes, F = farben(f), viel = f.personen.length > 6, quer = W >= 215, breit = W >= 140, c = { ...c0, size: Math.max(9.5, Math.min(c0.size, breit ? 16 : 13) * (viel ? .94 : 1) * schriftF) };
    const T = loes ? P.taeter(f)[0] : null, o = { sw, F, loes, dinge: bilderstil(d), zahlen: !!d.tippsAn, bilder: d.bilderAn !== false, offen: loes, miene: id => T && id === T ? f.ding === "kuchen" ? "ertappt" : "ertappt0" : "" }, br = []; let svg = "", y = 0;
    const schilder = d.schildAn !== false || f.schilder, im = d.feld === "plan";
    /* Kopf: Titel, Geschichte und Regel */
    const kopf = w => { let s = "", yy = 0; if (d.titelAn !== false && f.titel.trim()) { let gr = c.size * 1.75; const z0 = titelSatz(f.titel, w, gr); if (z0.length > 1) gr = Math.max(c.size * 1.35, Math.min(gr, gr * w * 1.96 / txtBreite(f.titel, { fam: FAM, size: gr }))); for (const z of titelSatz(f.titel, w, gr)) { yy += gr * PT * 1.05; s += txt(0, yy - gr * PT * .2, z, { fam: FAM, size: gr, farbe: INK }); } yy += 1.2; }
      const text = [...(d.einAn !== false && f.ein.trim() ? [schuetze(f.ein)] : []), ...(d.regelAn !== false ? [[regelText(f), d.wortAn ? "" : wortSatz(f)].filter(Boolean).join(" ")] : [])]; for (const t of text) { const z = AB.satz(t, { x0: 0, y0: yy, w, fam: c.fam, size: c.size, lh: 1.3, einfach: true }); s += z.svg; yy += z.h + 1; }
      const wk = d.wortAn ? woerterkasten(f, c, w, sw) : null; if (wk) { yy += 1; s += S.g(0, yy, wk.svg); yy += wk.h + 1; }
      const sp = spuren(f); if (sp.length) { let i = "", h = 2; for (const t of sp) { const z = AB.satz(t, { x0: 6.5, y0: h, w: w - 10, fam: c.fam, size: c.size, lh: 1.3, einfach: true }); i += z.svg + S.kreis(4, h + c.size * PT * .75, .8, { fill: sw ? INK : "#c4424c", farbe: "none" }); h += z.h + .6; } h += 1.6; yy += 1; s += S.rect(0, yy, w, h, { fill: sw ? "#ffffff" : "#f7ecd2", farbe: INK, d: .5, rx: 2.2 }) + S.g(0, yy, i); yy += h + 1; }
      return { svg: s, h: yy }; };
    const spAuto = (w, max) => { const s = +d.spalten; if (s >= 1 && s <= 4 && (w - (s - 1) * 3) / s >= 30) return s; const mind = c.size * PT * (o.bilder ? 12.6 : 10); let n = Math.max(1, Math.min(max, Math.floor((w + 3) / (mind + 3)))); const l = f.personen.length + 1; if (n === 3 && l === 4) n = 2; return n; };
    /* Plan mit kleinem Plan und Legende daneben oder darunter */
    const planTeil = (w, neben) => {
      const gr = { k: .56, m: .65, g: .73 }[d.plan] * planF || .65; let s = "", h = 0;
      if (im) { const pw = Math.min(w, (neben ? 150 : 999) * (gr / .65)), q = planBild(f, pw, { ...o, kreise: true, schilder }); s += S.g((w - pw) / 2, 0, q.svg); h = q.h + 2; if (d.legendeAn !== false) { const l = legende(f, c, w, { sw, quer: true }); s += S.g(0, h, l.svg); h += l.h + 2; } if (d.warAn !== false) { const e = esWar(f, c, Math.min(w, 90), o); s += S.g((w - Math.min(w, 90)) / 2, h, e.svg); h += e.h; } return { svg: s, h }; }
      const seite = (sw2, unten, hp = 999) => { let t = "", hh = 0; const nw = unten ? Math.min(sw2 * .44, 62) : Math.min(sw2, hp * .54), n = notizfeld(f, nw, o), rest = unten ? sw2 - Math.min(sw2 * .44, 62) - 6 : sw2, xx = unten ? sw2 - rest : 0; t += unten ? n.svg : S.g((sw2 - nw) / 2, 0, n.svg); if (!unten) hh = n.h + 4; const l = d.legendeAn !== false ? legende(f, c, rest, { sw, platz: f.dinge.some(g => !P.M[g[0]].s) }) : null; if (l) { t += S.g(xx, hh, l.svg); hh += l.h + 3; } if (d.warAn !== false) { const e = esWar(f, c, rest, o); if (unten && hh + e.h < n.h) hh = n.h - e.h; t += S.g(xx, hh, e.svg); hh += e.h; } return { svg: t, h: Math.max(hh, n.h) }; };
      if (neben) { const pw = w * gr, q = planBild(f, pw, { ...o, schilder }), r = seite(w - pw - 5, false, q.h); s = q.svg + S.g(pw + 5, 26 / (f.karte.length * 100 + 56) * q.h, r.svg); h = Math.max(q.h, r.h + 26 / (f.karte.length * 100 + 56) * q.h); }
      else { const pw = Math.min(w, w * (d.plan === "k" ? .8 : 1)), q = planBild(f, pw, { ...o, schilder }), r = seite(w, true); s = S.g((w - pw) / 2, 0, q.svg) + S.g(0, q.h + 3, r.svg); h = q.h + 3 + r.h; }
      return { svg: s, h };
    };
    if (quer) {
      const rw = W * ({ k: .38, m: .42, g: .47 }[d.plan] || .42) * (planF < .9 ? .95 : 1), lw = W - rw - 7, k = kopf(lw), K = karten(f, c, lw, spAuto(lw, 2), o), p = planTeil(rw, false); svg = k.svg + S.g(0, k.h + 2, K.svg) + S.g(lw + 7, 0, p.svg); y = Math.max(k.h + 2 + K.h, p.h);
    } else {
      const k = kopf(W); svg += k.svg; y = k.h + 1; const p = planTeil(W, breit); svg += S.g(0, y, p.svg); y += p.h + 3; br.push(y - 1.5); const K = karten(f, c, W, spAuto(W, 3), o); svg += S.g(0, y, K.svg); br.push(...K.br.map(q => q + y)); y += K.h;
    }
    /* Schlusszeile: Ausrede und Reihenfolge nur auf der Lösung, der Platz bleibt auf beiden Blättern gleich */
    const folge = d.wegAn !== false ? reihenfolge(f) : [], zs = c.size * .92, zeile = (t, loesT) => { y += 2.2; if (loes && t) { const z = AB.satz(t, { x0: 0, y0: y, w: W, fam: c.fam, size: zs, lh: 1.25, farbe: loesT }); svg += z.svg; } };
    if (loes) { const t = [T && f.spruch.trim() ? `**${schuetze(f.wer[T].n)}:** „${schuetze(f.spruch)}“` : "", folge.length ? `Reihenfolge: ${folge.join(", ")}` : ""].filter(Boolean).join("   "); zeile(t, FARBE.loes); } else y += 2.2; y += zs * PT * 1.25;
    return { h: y, svg, br };
  },
});
AB.krimi = { bildUri, farben, portrait, zumZeichnen, stein, fallVon, befund, planBild, bilderstil, STUFE, BU, INK, schild, hinweise };
})();
