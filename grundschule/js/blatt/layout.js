/* Arbeitsblatt – Seitenaufbau (gemeinsam für Bildschirm, Druck, PDF, Word) */
(() => {
"use strict";
const { B, FAM, FARBE, PT, satz, txt, txtBreite, S, r2, symbol, stern } = AB;
const BRUCH = { "1": 1, "3/4": .75, "2/3": 2 / 3, "1/2": .5, "1/3": 1 / 3, "1/4": .25 };
const ABSTAND = 5;
/* Breite eines Bausteins als Anteil der Zeile (stufenlos, ältere Blätter mit „br“) */
const bruch = b => Math.max(.12, Math.min(1, +b.bf || BRUCH[b.br] || 1));
const cache = new Map();

/* Papierformate (kurze × lange Seite in mm); ohne s.papier ist es A4 */
const PAPIER = { a2: [420, 594], a3: [297, 420], a4: [210, 297], a5: [148, 210] };
/* „Inhalt mitskalieren“ (s.mitskal): Aufbau wie auf A4, erst die Ausgabe (Druck, PDF) ist so groß wie das Papier */
function masse(s) { const [k, l] = (!s.mitskal && PAPIER[s.papier]) || PAPIER.a4; return s.format === "quer" ? { W: l, H: k } : { W: k, H: l }; }
/* Größe einer Seite auf dem Papier (mm) zu ihrer Größe im Aufbau */
function ausgabeMass(s, [w, h]) { if (!s.mitskal || !PAPIER[s.papier]) return [w, h]; const [k, l] = PAPIER[s.papier]; return w > h ? [l, k] : [k, l]; }
/* „2 × A5 auf A4“ (s.doppelt): dieselbe Seite zweimal auf einem A4-Blatt, zum Durchschneiden. Hochformat nebeneinander (A4 quer), Querformat untereinander (A4 hoch).
   Nur für Blätter in A4 oder A5. mass: Papier in mm, felder: je Abzug [x, y, Breite, Höhe], fehlt bei gewöhnlicher Ausgabe */
const doppeltGeht = s => !s.papier || s.papier === "a4" || s.papier === "a5";
function ausgabeBogen(s, [w, h]) {
  if (!s.doppelt || !doppeltGeht(s)) return { mass: ausgabeMass(s, [w, h]) };
  const [k, l] = PAPIER.a4;
  return w > h ? { mass: [k, l], felder: [[0, 0, k, l / 2], [0, l / 2, k, l / 2]] } : { mass: [l, k], felder: [[0, 0, l / 2, k], [l / 2, 0, l / 2, k]] };
}
/* Schneidelinie genau in der Mitte des Papiers: [x1, y1, x2, y2] in mm */
const SCHNEIDEN = { farbe: "#8A94A0", breite: .2, strich: [2.5, 2] };
const schnittLinie = ([W, H]) => W > H ? [W / 2, 0, W / 2, H] : [0, H / 2, W, H / 2];
function ctxBasis(doc, loes) {
  const s = doc.s;
  const linK = AB.setzeLinEigen(s);
  return { fam: FAM[s.schrift] || "GS", size: s.groesse || 15, lh: 1.45, lin: s.lin || "2", linK, loes: !!loes, nrStil: s.nrStil || "kreis", doc };
}

/* Schriftart und -größe können je Baustein abweichen (Start → Schrift bei gewähltem Baustein) */
/* Lineatur je Baustein (b.lin) gilt für alle Bausteine, die Schreiblinien zeichnen – auch die ohne eigenes Feld dafür */
const ctxBaustein = (c0, b, w) => ({ ...c0, w, ...(b.fam && FAM[b.fam] ? { fam: FAM[b.fam] } : {}), ...(b.fs ? { size: c0.size * b.fs } : {}), ...(b.lin && AB.LINEATUR[b.lin] ? { lin: b.lin } : {}) });

/* Kopf des Blatts: Name, Klasse, Datum, Nr. klein in einer Zeile ganz oben, die Überschrift darunter */
function kopf(doc, w) {
  const s = doc.s, k = s.kopf || {}, c = ctxBasis(doc), fam = c.fam;
  /* Anteile: Name braucht am meisten Platz (Vor- und Nachname in Kinderschrift), Datum mittel, Klasse und Nr. schmal */
  const felder = [["name", "Name", 56], ["klasse", "Klasse", 13], ["datum", "Datum", 27], ["nr", "Nr.", 9]].filter(f => k[f[0]]);
  if (s.kopfAn === false || (!s.titel && !felder.length)) return { h: 0, svg: "" };
  /* Schreibraum über der Linie: Kinder schreiben groß – Klasse 1/2 etwa 10 mm, sonst 8 mm */
  const kl = +s.klasse || 0, schreib = kl && kl <= 2 ? 10 : 8;
  const fs = Math.min(11.5, Math.max(9.5, c.size * .72)), fo = { fam, size: fs, farbe: "#46515c" }, abst = 7;
  let svg = "", y = 0;
  /* Jahrgangsblatt (Klassenmischung): dezente Punkte ganz oben rechts, Kl. 1 = ●, Kl. 2 = ●● … (abschaltbar), keine Klassenzahl */
  if (s.jg && s.jgMarke !== false) for (let i = 0; i < +s.jg; i++) svg += S.kreis(w - 1.1 - i * 3.2, 1.5, 1.05, { fill: "#6b7680", farbe: "#6b7680" });
  if (felder.length) {
    const labels = felder.map(f => txtBreite(f[1] + ":", fo) + 2), frei = w - labels.reduce((a, b) => a + b, 0) - abst * (felder.length - 1);
    const summe = felder.reduce((a, f) => a + f[2], 0), lin = schreib;
    let xx = 0;
    felder.forEach((f, i) => {
      const lw = Math.max(10, frei * f[2] / summe);
      svg += txt(xx, lin - .3, f[1] + ":", fo); xx += labels[i];
      svg += S.linie(xx, lin, xx + lw, lin, { d: .3, farbe: "#7d8894" }); xx += lw + abst;
    });
    y = lin + 6;
  }
  if (s.titel) {
    const t = satz([{ t: s.titel, b: true }], { w, size: c.size * 1.5, fam, lh: 1.15 });
    svg += `<g transform="translate(0 ${r2(y)})">${t.svg}</g>`; y += t.h;
  }
  /* dünne Trennlinie unter der Überschrift: trennt Kopf und Aufgaben, wie die unterstrichene Überschrift im Heft */
  const luft = Math.max(0, +s.kopfAbstand || 0), h = y + 2;
  if (s.kopfLinie !== false) svg += S.linie(0, h + luft, w, h + luft, { d: .35, farbe: "#2f3a46" });
  return { h: h + luft, svg, linieY: h + luft };
}

/* Arbeitsanweisung über einem Baustein */
/* Aufgabennummer in der gewählten Darstellung (Blatt → Nummern); nicht als Text bearbeitbar, Klick öffnet die Auswahl.
   Liefert { svg, w } – w = Platz bis zum Text; Mittellinie wie die erste Textzeile */
const NR_STILE = [["kreis", "Kreis"], ["voll", "Kreis gefüllt"], ["kasten", "Kasten"], ["bogen", "Mit Bogen"], ["punkt", "1."], ["klammer", "1)"], ["fett", "Nur Zahl"], ["roemisch", "Römisch"]];
const roemisch = n => { let r = "", x = +n; if (!(x > 0)) return String(n); for (const [w, z] of [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]) while (x >= w) { r += z; x -= w; } return r; };
function nummer(nr, c, d = c.size * PT) {
  const stil = c.nrStil || "kreis", r = d * .56, cy = d * .62, by = cy + d * .3, fs = c.size * .78, t = String(nr);
  const o = { fam: c.fam, size: fs, b: true, anchor: "mitte", ohneTx: true };
  const tw = AB.txtBreite(t, { fam: c.fam, size: fs, b: true });
  if (stil === "voll") return { svg: S.kreis(r, cy, r, { fill: "#2f3a46", farbe: "#2f3a46" }) + txt(r, by, t, { ...o, farbe: "#fff" }), w: 2 * r + 2.2 };
  if (stil === "kasten") { const w = Math.max(2 * r, tw + 1.6); return { svg: S.rect(0, cy - r, w, 2 * r, { d: .35, rx: .6 }) + txt(w / 2, by, t, o), w: w + 2.2 }; }
  if (stil === "bogen") { const w = tw + .8, h = r * 1.15; return { svg: txt(w / 2 - .2, by, t, o) + `<path d="M${(w + .6).toFixed(2)} ${(cy - h).toFixed(2)} Q${(w + 2.4).toFixed(2)} ${cy.toFixed(2)} ${(w + .6).toFixed(2)} ${(cy + h).toFixed(2)}" fill="none" stroke="#2f3a46" stroke-width=".35" stroke-linecap="round"/>`, w: w + 4 }; }
  if (stil === "punkt" || stil === "klammer" || stil === "fett" || stil === "roemisch") { const tt = stil === "roemisch" ? roemisch(t) + "." : t + (stil === "punkt" ? "." : stil === "klammer" ? ")" : ""), w = AB.txtBreite(tt, { fam: c.fam, size: fs, b: true }); return { svg: txt(0, by, tt, { ...o, anchor: "links" }), w: w + 2.2 }; }
  return { svg: S.kreis(r, cy, r, { d: .35 }) + txt(r, by, t, o), w: 2 * r + 2.2 };
}
function anweisung(b, c, nr) {
  const def = B[b.typ]; if (def.anw === undefined) return null;
  const text = (b.anw || "").trim();
  if (def.nummer && !text) return null;   // Bausteine mit eigener Nummer (Textaufgabe): Kopfzeile nur mit Aufgabenstellung
  if (!text && !nr && !(b.sym || []).length && !b.niveau) return null;
  const d = c.size * PT, r = d * .56;
  let xx = 0, svg = "";
  let nrZone = null;
  // Symbole stehen vor der Nummer: [Symbol] 1) Aufgabe
  for (const sy of b.sym || []) { svg += symbol(sy, xx, d * .62 - d * .55, d * 1.1); xx += d * 1.1 + 1.6; }
  if ((b.sym || []).length && !nr) xx += .6;
  if (nr) { const n = nummer(nr, c, d); svg += xx ? `<g transform="translate(${xx.toFixed(2)} 0)">${n.svg}</g>` : n.svg; nrZone = { t: "nr", x: xx - .5, y: 0, w: n.w - 1, h: d * 1.25 }; xx += n.w; }
  // QR-Code zum Vorlesen ganz rechts, die Sterne davor
  const vq = b.vq && text ? AB.vorleseQr?.(b, c) : null, vqM = AB.vorleseQrMass?.(vq), rechts = c.w - (vqM?.w || 0);
  // Kästchenraster (z. B. Spiegelbilder): der letzte Stern steht genau über der rechtesten Spalte (sternX = deren Mitte)
  let sR = !b.niveau ? rechts : c.sternX != null && c.sternX > 0 ? Math.min(rechts, c.sternX + d * .34) : c.sternR > 0 ? Math.min(rechts, c.sternR) : rechts;
  if (rechts - sR > (rechts - xx) * .35) sR = rechts;   // Aufgabenstellung soll nicht unter dem Stern zusammengequetscht werden
  const sternW = b.niveau ? b.niveau * d * .62 + 2 + (rechts - sR) : 0;
  const tw = rechts - xx - sternW, spr = c.doc?.s?.sprache, u = spr && text && AB.anwUebersetzung ? AB.anwUebersetzung(b, spr) : null;
  let t, hU = 0;
  // „Nur Übersetzung“ nur, wenn alles übersetzt ist – sonst Deutsch mit dem übersetzten Teil darunter (nichts geht verloren)
  if (u && u.voll && AB.blattSprache(c)?.nur) {
    // nur die Übersetzung: in normaler Größe und Tintenfarbe statt des deutschen Texts
    t = AB.uebersetzungSvg(u, { x0: xx, y0: d * .02, w: tw, size: c.size, farbe: FARBE.tinte, code: spr });
    t.h = Math.max(t.h, d * 1.3);
  } else {
    t = satz(text, { w: tw, size: c.size, fam: c.fam, lh: 1.3, x0: xx });
    if (u) { const k = AB.uebersetzungSvg(u, { x0: xx, y0: t.h + d * .02, w: tw, size: c.size * .72, code: spr }); t = { ...t, svg: t.svg + k.svg }; hU = k.h + d * .12; }
  }
  svg += t.svg;
  for (let i = 0; i < (b.niveau || 0); i++) svg += stern(sR - (b.niveau - i) * d * .62 + d * .28, d * .55, d * .26, "#e0a400", "#c38b00");
  if (vq) svg += AB.vorleseQrSvg(vq, c.w - vq.g, 0);
  const h = Math.max(t.h + hU, d * 1.3, vq ? vq.g + 1 : 0);
  return { h, svg, nrZone, zone: { t: "text", k: "anw", x: xx, y: 0, w: rechts - xx - sternW, h: Math.max(t.h + hU, d * 1.3), size: c.size, lh: 1.3 } };
}

/* einen Baustein rendern (mit Zwischenspeicher) */
/* wie weit ragt eine Zeichnung seitlich über 0 … w hinaus (im Browser gemessen) */
/* Gezeichnetes nur mit bekannten Zeichen-Elementen ins Dokument (gemeinsam/pruefen.js) */
const sauber = s => window.LPPruefen ? LPPruefen.svg(s) : s;
let messSvg = null;
/* Mess-SVG in einem Schatten-DOM: Änderungen daran lösen keine MutationObserver der Seite aus (die beobachten document.body)
   und lassen das restliche Dokument nicht neu berechnen – das war bei großen Bausteinen der Hauptteil der Rechenzeit. */
function messVorbereiten() {
  if (messSvg) return;
  const host = document.createElement("div");
  host.style.cssText = "position:absolute;left:-9999px;top:0;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none;contain:strict";
  document.body.appendChild(host);
  const wurzel = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  const st = document.createElement("style"); st.textContent = "svg text{font-kerning:none}"; wurzel.appendChild(st);
  messSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); messSvg.setAttribute("width", "10"); messSvg.setAttribute("height", "10");
  wurzel.appendChild(messSvg);
}
/* gleiche Zeichnung → gleiches Messergebnis: zwischenspeichern (erst wenn die Schriften geladen sind, sonst wäre das Maß falsch) */
const MESS = new Map();
const gemessen = (art, svg, w, fn) => {
  const sicher = !document.fonts || document.fonts.status === "loaded", key = art + "|" + w + "|" + svg;
  if (sicher && MESS.has(key)) return MESS.get(key);
  const r = fn();
  if (sicher) { if (MESS.size > 600) MESS.clear(); MESS.set(key, r); }
  return r;
};
/* laufen Texte ineinander? (z. B. Spaltenköpfe, die zu schmal sind) – Werte in mm.
   br = Seitenumbrüche: Texte auf verschiedenen Seiten können sich nicht berühren (Quellenzeile unten, große Nummer oben auf der nächsten Karte) */
function ueberlappt(svg, br = []) {
  if (typeof document === "undefined" || !svg) return false;
  return gemessen("u", svg, br.join(), () => {
  messVorbereiten();
  messSvg.setAttribute("viewBox", "0 0 100 100"); messSvg.setAttribute("width", "1000"); messSvg.setAttribute("height", "1000");
  messSvg.innerHTML = sauber(svg);
  try {
    const oben = messSvg.getBoundingClientRect().top / 10, seite = q => { const y = (q.o + q.u) / 2 - oben; let n = 0; while (n < br.length && br[n] <= y) n++; return n; };
    const T = [...messSvg.querySelectorAll("text")].filter(el => !el.closest("[data-svgbild]")).map(el => { const q = el.getBoundingClientRect(); return { t: el.textContent, l: q.left / 10, r: q.right / 10, o: q.top / 10, u: q.bottom / 10 }; }).filter(q => q.t.trim().length > 1 && q.r - q.l > .8);
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
      const a = T[i], b = T[j]; if (br.length && seite(a) !== seite(b)) continue;
      const ix = Math.min(a.r, b.r) - Math.max(a.l, b.l), iy = Math.min(a.u, b.u) - Math.max(a.o, b.o);
      if (iy < Math.min(a.u - a.o, b.u - b.o) * .5) continue;
      if (Math.abs(a.l - b.l) < .3 && Math.abs(a.o - b.o) < .3) continue; // bewusst übereinander (Lösung o. Ä.)
      if (ix > Math.max(.8, .25 * Math.min(a.r - a.l, b.r - b.l))) return true;
    }
    return false;
  } finally { messSvg.innerHTML = ""; messSvg.setAttribute("width", "10"); messSvg.setAttribute("height", "10"); messSvg.removeAttribute("viewBox"); }
  });
}
/* Maß für die Mindestbreite beim Ziehen: kleinste Schrift (pt) und wie viele Texte ineinanderlaufen.
   Strenger als ueberlappt(), das schon fertige Blätter umbaut und deshalb nur deutliche Fälle zählt. */
function lesemass(svg, br = []) {
  if (typeof document === "undefined" || !svg) return { pt: Infinity, ueber: 0 };
  return gemessen("l", svg, br.join(), () => {
    messVorbereiten();
    messSvg.setAttribute("viewBox", "0 0 100 100"); messSvg.setAttribute("width", "1000"); messSvg.setAttribute("height", "1000");
    messSvg.innerHTML = sauber(svg);
    try {
      let pt = Infinity, ueber = 0; const T = [], oben = messSvg.getBoundingClientRect().top / 10;
      for (const el of messSvg.querySelectorAll("text")) {
        if (!el.textContent.trim() || el.closest("[data-svgbild]")) continue;
        const q = el.getBoundingClientRect(), m = el.getScreenCTM(), fs = parseFloat(el.getAttribute("font-size"));
        if (m && fs > 0) pt = Math.min(pt, fs * Math.hypot(m.a, m.b) / 10 / PT);
        const h = q.height / 10, o = q.top / 10 - oben;
        let n = 0; while (n < br.length && br[n] <= o + h / 2) n++;
        T.push({ l: q.left / 10, r: q.right / 10, o: o + h * .2, u: o + h * .8, n });
      }
      for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
        const a = T[i], b = T[j];
        if (a.n !== b.n || (Math.abs(a.l - b.l) < .4 && Math.abs(a.o - b.o) < .4)) continue;
        if (Math.min(a.u, b.u) - Math.max(a.o, b.o) > .35 * Math.min(a.u - a.o, b.u - b.o) && Math.min(a.r, b.r) - Math.max(a.l, b.l) > -.6) ueber++;   // auch Texte, die ohne Lücke aneinanderstoßen
      }
      return { pt, ueber };
    } finally { messSvg.innerHTML = ""; messSvg.setAttribute("width", "10"); messSvg.setAttribute("height", "10"); messSvg.removeAttribute("viewBox"); }
  });
}
function ueberstand(svg, w) {
  if (typeof document === "undefined" || !svg) return 0;
  return gemessen("s", svg, w, () => {
  messVorbereiten();
  messSvg.innerHTML = sauber(svg);
  let bb; try { bb = messSvg.getBBox(); } catch { return 0; } finally { messSvg.innerHTML = ""; }
  if (!bb || !bb.width) return 0;
  return Math.max(0, bb.x + bb.width - w) + Math.max(0, -bb.x);
  });
}
/* Rechte Kante eines Bausteins, wenn er eine echte hat (Raster, Tabelle, Zahlenstrahl, Bild …): Formen ohne Text und ohne unsichtbare Klickflächen.
   Ausgefranster Text (Sachtext, Wortlisten) hat keine Kante – dann null, und der Stern bleibt am rechten Rand. */
function inhaltKante(svg, w) {
  if (typeof document === "undefined" || !svg) return null;
  return gemessen("k", svg, w, () => {
    messVorbereiten();
    const kante = s => { messSvg.innerHTML = sauber(s); try { const bb = messSvg.getBBox(); return bb && bb.width ? bb.x + bb.width : null; } catch { return null; } finally { messSvg.innerHTML = ""; } };
    const alle = kante(svg);
    const formen = kante(svg.replace(/<text[\s\S]*?<\/text>/g, "").replace(/<[a-z]+[^>]*fill-opacity="0"[^>]*\/>/g, "").replace(/<desc[^>]*><\/desc>/g, ""));
    if (alle == null || formen == null || Math.abs(alle - formen) > 1.5 || alle >= w - 1.5 || alle < w * .5) return null;
    return alle;
  });
}
/* „Erstes als Beispiel ausfüllen“: aus der Lösungsfassung nur den Bereich des ersten Elements übernehmen.
   Bereich = erstes Element des Rasters (data-item="0") oder – allgemein – die erste Lösung in Leserichtung samt allem,
   was in derselben Zeile direkt daran anschließt (mehrstellige Zahl, ganzes Wort, Haken einer Tabellenzeile).
   Ein Baustein kann den Bereich selbst festlegen: <rect data-bsp x y width height fill="none"/> im SVG. */
const BSP_FARBE = FARBE.tinte;
function beispielOverlay(bodySvg, loesSvg) {
  if (typeof document === "undefined" || !loesSvg) return "";
  messVorbereiten();
  messSvg.setAttribute("viewBox", "0 0 100 100"); messSvg.setAttribute("width", "1000"); messSvg.setAttribute("height", "1000");
  const L = FARBE.loes.toLowerCase();
  const istRot = el => { const f = (el.getAttribute("fill") || "").toLowerCase(), st = (el.getAttribute("stroke") || "").toLowerCase(), sy = (el.getAttribute("style") || "").toLowerCase(); return f === L || st === L || sy.includes(L) || el.hasAttribute("data-loes"); };
  const kasten = el => { const o = messSvg.getBoundingClientRect(), q = el.getBoundingClientRect(); return { el, l: (q.left - o.left) / 10, o: (q.top - o.top) / 10, r: (q.right - o.left) / 10, u: (q.bottom - o.top) / 10 }; };
  // Lösungs-Elemente: oberste rote Elemente (ein roter Text mit roten tspans zählt einmal)
  const rot = () => [...messSvg.querySelectorAll("*")].filter(el => istRot(el) && !(el.parentElement && el.parentElement.closest("*") && [...ahnen(el)].some(istRot))).map(kasten).filter(k => k.r - k.l > .05 || k.u - k.o > .05);
  function* ahnen(el) { let a = el.parentElement; while (a && a !== messSvg) { yield a; a = a.parentElement; } }
  /* Verbindungslinie: gehört zu dem Element, an dem sie beginnt, ihre Mitte liegt zwischen den Spalten */
  const strich = k => k.el.localName === "line" && Math.max(k.r - k.l, k.u - k.o) > 12;
  const enden = k => { const o = messSvg.getBoundingClientRect(), m = k.el.getScreenCTM(), z = n => +k.el.getAttribute(n) || 0; return [["x1", "y1"], ["x2", "y2"]].map(([x, y]) => new DOMPoint(z(x), z(y)).matrixTransform(m)).map(q => ({ x: (q.x - o.left) / 10, y: (q.y - o.top) / 10 })).sort((a, b) => a.x - b.x); };
  const drin = (x, y, u) => x >= region.l && x <= region.r && y >= region.o && y <= u;
  let region = null, unten = 0, schon = [];
  try {
    messSvg.innerHTML = sauber(bodySvg);
    const eig = messSvg.querySelector("[data-bsp]"), it = messSvg.querySelector('[data-item="0"]'), it2 = messSvg.querySelectorAll('[data-item]:not([data-item="0"])');
    schon = rot().map(({ el, ...k }) => k);
    if (eig) region = kasten(eig); else if (it && it2.length) {
      region = kasten(it);
      // Lösung steht unter der Fläche (Zeile unter dem Lineal, Schreibzeile unter dem Satz): bis zum nächsten Element darunter
      unten = Math.min(...[...it2].map(kasten).filter(k => k.o >= region.u - .5).map(k => k.o), Infinity);
    }
    messSvg.innerHTML = sauber(loesSvg);
    const gleich = (a, b) => Math.abs(a.l - b.l) < .2 && Math.abs(a.o - b.o) < .2 && Math.abs(a.r - b.r) < .2;
    const K = rot().filter(k => !schon.some(z => gleich(z, k))).sort((a, b) => (a.o - b.o) || (a.l - b.l));
    let g = [];
    if (region) {
      const mitte = u => K.filter(k => drin((k.l + k.r) / 2, (k.o + k.u) / 2, u));
      g = mitte(region.u);
      if (!g.length) g = K.filter(k => strich(k) && enden(k).some(q => drin(q.x, q.y, region.u)));
      if (!g.length && unten) g = mitte(unten);
    }
    if (!g.length && K.length) {
      // erste Lösung: oberste Zeile, darin die linke, plus direkt anschließende Teile derselben Zeile
      let z0 = K[0];
      // mehrere Verbindungslinien reichen bis zur obersten Zeile: die nehmen, die links oben beginnt
      if (strich(z0)) z0 = K.filter(k => strich(k) && k.o - z0.o < .5).map(k => ({ k, y: enden(k)[0].y })).sort((a, b) => a.y - b.y)[0].k;
      if (z0.u - z0.o > 4) g = strich(z0) ? [z0] : [z0, ...K.filter(k => k !== z0 && gleich(k, z0) && Math.abs(k.u - z0.u) < .2)]; // Verbindungslinie, Kringel um ein senkrechtes Wort: nur das erste, beim Kreuz beide Striche
      else {
      const zeile = K.filter(k => k.u - k.o <= Math.max(4, 2 * (z0.u - z0.o))).filter(k => Math.min(k.u, z0.u) - Math.max(k.o, z0.o) >= Math.min(k.u - k.o, z0.u - z0.o) * .4).sort((a, b) => a.l - b.l);
      g = [zeile[0]]; let ende = zeile[0].r;
      for (const k of zeile.slice(1)) { if (k.l - ende <= 3) { g.push(k); ende = Math.max(ende, k.r); } else break; }
      const l = Math.min(...g.map(k => k.l)), r = Math.max(...g.map(k => k.r)), o = Math.min(...g.map(k => k.o)), u = Math.max(...g.map(k => k.u));
      for (const k of K) if (!g.includes(k) && k.l >= l - .5 && k.r <= r + .5 && (Math.abs(k.u - o) < 2 || Math.abs(k.o - u) < 2)) g.push(k);
      }
    }
    if (!g.length) return "";
    // nur die gewählten Lösungs-Elemente behalten (mit ihren Gruppen/Transformationen), alles andere entfernen
    const behalten = new Set(); for (const k of g) { behalten.add(k.el); for (const a of ahnen(k.el)) behalten.add(a); }
    const innen = el => g.some(k => k.el.contains(el));
    for (const el of [...messSvg.querySelectorAll("*")].reverse()) if (!behalten.has(el) && !innen(el) && el.isConnected) el.remove();
    return `<g data-beispiel="1">${messSvg.innerHTML.split(FARBE.loes).join(BSP_FARBE).split(FARBE.loes.toUpperCase()).join(BSP_FARBE)}</g>`;
  } catch (e) { return ""; }
  finally { messSvg.innerHTML = ""; messSvg.setAttribute("width", "10"); messSvg.setAttribute("height", "10"); messSvg.removeAttribute("viewBox"); }
}
/* Inhalt eines Bausteins gleichmäßig skalieren: für eine breitere bzw. schmalere Fläche setzen und dann verkleinern bzw. vergrößern,
   so ordnen sich die Inhalte passend neu an (z. B. mehr Zahlenmauern nebeneinander) und alle Abstände wachsen und schrumpfen mit */
const skFaktor = b => { const v = +b.sk; return v > 0 && Math.abs(v - 1) > .005 ? Math.round(Math.max(.3, Math.min(2, v)) * 1000) / 1000 : 1; };
function skaliert(b, c, fn) {
  const sk = skFaktor(b); if (sk === 1) return fn(c);
  const r = fn({ ...c, w: c.w / sk, ...(c.hoehe ? { hoehe: c.hoehe / sk } : {}) }), sc = z => ({ ...z, x: (z.x || 0) * sk, y: (z.y || 0) * sk, w: (z.w || 0) * sk, h: (z.h || 0) * sk });
  return { ...r, h: r.h * sk, svg: `<g transform="scale(${sk})">${r.svg}</g>`, br: (r.br || []).map(y => y * sk), zonen: (r.zonen || []).map(sc), ...(r.sternX != null ? { sternX: r.sternX * sk } : {}), zieh: r.zieh ? { ...r.zieh, schritt: r.zieh.schritt * sk } : r.zieh };
}
function rendere(b, c, nr) { return AB.mitBs(c.fam, () => rendereInnen(b, c, nr)); }
/* Zahlenfelder eines Bausteins: Unlesbares auf den Standard, weit Übergroßes auf die Grenze des Felds (Blätter aus Links und Dateien) */
const zahlenStd = new Map();   // Bausteinart → Zahlen in ihren Voreinstellungen
function zahlenNorm(b, def) {
  if (!def) return;
  if (!zahlenStd.has(b.typ)) { let n = {}; try { n = def.neu?.() || {}; } catch { } zahlenStd.set(b.typ, Object.entries(n).filter(([, v]) => typeof v === "number")); }
  for (const [k, std] of zahlenStd.get(b.typ)) if (typeof b[k] === "string" && b[k] !== "" && !/^\s*-?[\d.,]+\s*$|^[a-zäöüß_-]{1,20}$/i.test(b[k])) b[k] = std;
  let fs = def.f; if (typeof fs === "function") { try { fs = fs(b); } catch { return; } }
  for (const f of Array.isArray(fs) ? fs : []) {
    if (f?.t !== "zahl" || !f.k || b[f.k] == null || b[f.k] === "") continue;
    const v = b[f.k], n = typeof v === "string" ? +v.replace(",", ".") : +v;
    if (typeof v === "object" || !Number.isFinite(n)) { if (f.std != null || f.min != null) b[f.k] = f.std ?? f.min; else delete b[f.k]; }
    else if (f.max != null && n > Math.max(f.max * 4, f.max + 100)) b[f.k] = f.max;
    else if (f.min != null && n < Math.min(f.min * 4, f.min - 100)) b[f.k] = f.min;
  }
}
function rendereInnen(b, c, nr) {
  zahlenNorm(b, B[b.typ]);
  if (b.bsp && B[b.typ]?.beispiel) c = { ...c, beispiel: true };
  const lhB = AB.lesehilfeVon ? AB.lesehilfeVon(c.doc, b) : null, lhA = AB.lesehilfeVon ? AB.lesehilfeVon(c.doc, b, true) : null;
  const key = JSON.stringify(b) + "|" + c.w + (c.doc?.s?.papier || "") + (c.doc?.s?.mitskal ? "s" : "") + (c.hoehe ? "h" + c.hoehe : "") + "|" + c.fam + c.size + c.lin + (c.linK || "") + c.loes + (c.editor ? "e" : "") + "|" + nr + (c.nrStil || "") + "|" + JSON.stringify(lhB) + JSON.stringify(lhA) + (c.doc?.s?.sprache ? "|" + c.doc.s.sprache + (c.doc.s.spracheArt || "") + (c.doc.s.spracheNur ? "n" : "") : "")
    /* Seitengeometrie (Rand, Blattkopf, Format …): Bausteine, die die Seite füllen, hängen davon ab */
    + (c.doc?.s ? "|" + [c.doc.s.rand, c.doc.s.kopfAn, c.doc.s.format, c.doc.s.seitenzahl, c.doc.s.loch, c.doc.s.heft, !!c.doc.s.titel, c.doc.s.klasse, c.doc.s.jg, c.doc.s.jgMarke, c.doc.s.bg || "", JSON.stringify(c.doc.s.kopf || {}), c.doc.s.bqAus ? "bq" : ""].join(",") : "")
    + (B[b.typ]?.blatt && c.doc ? "|" + bogen(c, b).ok : "");
  if (cache.has(key)) return cache.get(key);
  const def = B[b.typ];
  if (def?.nummer) c = { ...c, nr: nr || 0 };
  if (nr) c = { ...c, aufgabeNr: nr };   // der Baustein trägt selbst eine Nummer: Teilaufgaben darin heißen a), b), c)
  let r, tx = null;
  try {
    let body, a, nBody = 0, eng = false, restF = 0;
    AB.txStart(b, def);
    try {
      let z0 = AB.zerhackt();
      body = def ? AB.mitLesehilfe(lhB, () => skaliert(b, c, cc => AB.elementFlaechen(def.render(b, cc)))) : { h: 8, svg: "" };
      let zh = AB.zerhackt() > z0;
      // Sicherheitsnetz: ragt der Inhalt über die Breite hinaus, für eine passende größere Breite anordnen und verkleinern
      let skEff = skFaktor(b);
      // Aufgaben- und Lösungsfassung gleich behandeln: immer auch die jeweils andere Fassung messen
      const mitLoes = (bb, sv, nurRand) => { if (!def) return 0; let u = ueberstand(sv, c.w); if (!nurRand && u < .8 && (zh || ueberlappt(sv, body.br))) u = c.w * .1; try { const andere = AB.txPause(() => AB.mitLesehilfe(lhB, () => skaliert(bb, { ...c, loes: !c.loes }, cc => def.render(JSON.parse(JSON.stringify(bb)), cc)))); u = Math.max(u, ueberstand(andere.svg, c.w)); } catch {} return u; };
      for (let n = 0; def && n < 6; n++) {
        const ueber = mitLoes(n ? { ...b, sk: skEff } : b, body.svg); if (ueber < .8) break;
        skEff = skEff * c.w / (c.w + ueber);
        AB.txEnde(); AB.txStart(b, def);
        const bb = { ...b, sk: skEff };
        z0 = AB.zerhackt();
        body = AB.mitLesehilfe(lhB, () => skaliert(bb, c, cc => AB.elementFlaechen(def.render(bb, cc))));
        zh = AB.zerhackt() > z0;
        body.autoSk = skEff;
      }
      eng = !!def && (zh || ueberlappt(body.svg, body.br));
      { // Rest: ohne neues Anordnen exakt passend verkleinern
        const ueber = def ? mitLoes({ ...b, sk: skEff }, body.svg, true) : 0;
        if (ueber >= .8) { const f = c.w / (c.w + ueber); restF = f; const sc = z => ({ ...z, x: (z.x || 0) * f, y: (z.y || 0) * f, w: (z.w || 0) * f, h: (z.h || 0) * f });
          body = { ...body, h: body.h * f, svg: `<g transform="scale(${r2(f * 1e4) / 1e4})">${body.svg}</g>`, br: (body.br || []).map(y => y * f), zonen: (body.zonen || []).map(sc), autoSk: skEff * f, ...(body.sternX != null ? { sternX: body.sternX * f } : {}) }; }
      }
      // erstes Element als Beispiel ausgefüllt (allgemein über die Lösungsfassung)
      if (def && b.bsp && !c.loes && !def.beispiel && body.h) {
        try {
          const bb = { ...b, sk: skEff };
          const lo = AB.txPause(() => AB.mitLesehilfe(lhB, () => skaliert(bb, { ...c, loes: true }, cc => def.render(JSON.parse(JSON.stringify(bb)), cc))));
          const ov = beispielOverlay(body.svg, restF ? `<g transform="scale(${r2(restF * 1e4) / 1e4})">${lo.svg}</g>` : lo.svg);
          if (ov) body = { ...body, svg: body.svg + ov };
        } catch (e) { console.warn(e); }
      }
      // Herkunft (z. B. Duden-Arbeitsblätter): kleine graue Quellenzeile unter dem Inhalt, abschaltbar
      if (b.herkunft && !b.herkunftAus && body.h && !body.bogen) {
        const qh = c.size * PT * 1.25, qs = AB.txPause(() => txt(0, body.h + qh * .9, b.herkunft, { fam: c.fam, size: c.size * .58, farbe: FARBE.grau }));
        // die Quellenzeile bleibt beim letzten Abschnitt (kein Umbruch direkt davor)
        body = { ...body, h: body.h + qh, svg: body.svg + qs, br: (body.br || []).filter(y => y < body.h - .5) };
      }
      nBody = AB.txN();
      /* Ausschneidebögen ohne Aufgabentext: kein Kopf (auch kein Symbol allein) */
      a = def && !(body?.bogen && !String(b.anw || "").trim()) ? AB.mitLesehilfe(lhA, () => anweisung(b, body?.sternX != null ? { ...c, sternX: body.sternX } : b.niveau && body?.svg ? { ...c, sternR: inhaltKante(body.svg, c.w) } : c, nr)) : null;
    } finally { tx = AB.txEnde(); }
    // verkleinerte Inhalte: Schriftgröße der Texte für das Bearbeiten mitskalieren
    const sk = body?.autoSk || skFaktor(b); if (sk !== 1 && tx) for (let i = 0; i < nBody; i++) if (tx.info[i]) tx.info[i].size *= sk;
    // Klick irgendwo auf den Baustein → passendes Feld in der Seitenleiste
    const haupt = def && (def.haupt || ((def.f || []).find(f => ["lang", "raster", "text"].includes(f.t) && f.k && (!f.wenn || f.wenn(b))) || (def.f || []).find(f => f.k && f.t !== "wuerfel" && (!f.wenn || f.wenn(b))))?.k);
    const feld = haupt && body.h ? { t: "feld", k: haupt, x: 0, y: 0, w: c.w, h: body.h } : null;
    if (a) {
      const off = a.h + (body.h ? 2 : 0);
      r = { autoSk: body.autoSk, eng, platzEng: body.platzEng, kopfSvg: a.svg, bodySvg: body.svg, h: off + body.h, svg: a.svg + `<g transform="translate(0 ${r2(off)})">${body.svg}</g>`, br: (body.br || []).map(y => y + off), kopfH: off, zieh: body.zieh, kante: body.kante,
        zonen: [a.zone, ...(a.nrZone ? [a.nrZone] : []), ...(feld ? [{ ...feld, y: off }] : []), ...(body.zonen || []).map(z => ({ ...z, y: z.y + off }))] };
    } else r = { ...body, eng, br: body.br || [], kopfH: 0, zonen: [...(feld ? [feld] : []), ...(body.zonen || [])] };
    r.tx = tx;
  } catch (e) {
    console.error(e);
    r = { h: 10, svg: S.rect(0, 0, c.w, 10, { farbe: FARBE.loes, strich: "1 1" }) + txt(2, 6.5, "Fehler in diesem Baustein", { fam: "Andika", size: 10, farbe: FARBE.loes }), br: [], kopfH: 0 };
  }
  if (cache.size > 800) cache.clear();
  cache.set(key, r);
  return r;
}

/* Automatische Breiten (Reihen, die durch Ziehen entstanden sind und deren Breite niemand von Hand gezogen hat):
   Platz wandert schrittweise vom niedrigsten zum höchsten Baustein, solange die Reihe dadurch niedriger wird.
   Kein Baustein wird dabei so schmal, dass er stark verkleinert oder „zu eng“ würde. Gemessen wird an der Aufgabenfassung. */
const BREIT_MIN = .15;
const breitCache = new Map();
/* Lesbarkeit eines gerenderten Bausteins: kleinste Schriftgröße im Inhalt und Höhe der Aufgabenstellung.
   Beim automatischen Verteilen darf keins von beidem schlechter werden – nichts schrumpft, keine Aufgabenstellung bricht Wort für Wort um. */
const kleinsteSchrift = r => { let m = Infinity; for (const x of r?.tx?.info || []) if (x && x.size > 0 && x.size < m) m = x.size; return m === Infinity ? null : m; };
function lesbarWie(r, ref, kopfSpiel = 1) {
  if (!r || r.eng) return false;
  const s = kleinsteSchrift(r), s0 = ref.schrift;
  if (s0 && s && s < s0 * .93) return false;
  // nie verkleinern, damit es passt (Tafeln, Tabellen mit Mindestgröße) – lieber bekommt der Baustein mehr Breite
  if ((r.autoSk || ref.eigen || 1) < (ref.eigen || 1) * .97) return false;
  if ((r.kopfH || 0) > (ref.kopf || 0) * kopfSpiel + .8) return false;
  return true;
}
const lesbarRef = (r, b) => ({ schrift: kleinsteSchrift(r), eigen: b ? skFaktor(b) : 1, kopf: r.kopfH || 0 });
function breitenAusgleich(teile, cw, c0) {
  const cA = c0.loes ? { ...c0, loes: false } : c0;
  const key = teile.map(t => JSON.stringify(t.b)).join("§") + "|" + cw + "|" + c0.fam + c0.size + c0.lin;
  if (breitCache.has(key)) { const g = breitCache.get(key); if (!g) return false; g.forEach((f, i) => teile[i].f = f); return true; }
  const rnd = (t, f) => rendere(t.b, ctxBaustein(cA, t.b, f * (cw + ABSTAND) - ABSTAND), 1);
  // Bezug: so, wie der Baustein bei seiner gespeicherten Breite aussieht (mindestens bei gleichem Anteil an der Reihe) –
  // schlechter darf es nicht werden, und schmaler als 60 % des gleichen Anteils wird er nie. Ein schon zu schmaler Baustein holt sich so Platz zurück.
  const gleich = 1 / teile.length - .002;
  const ref = new Map(teile.map(t => { const f0 = Math.max(t.f, gleich); return [t, { ...lesbarRef(rnd(t, f0), t.b), f0 }]; }));
  const mess = (t, f) => {
    const q = ref.get(t); if (f < gleich * .6 - .001 || f < BREIT_MIN) return Infinity;
    const r = rnd(t, f);
    if (lesbarWie(r, q)) return r.h;
    // passt nirgends ganz lesbar: der kleinste Verlust gewinnt (so wenig verkleinert wie möglich)
    const sk = (r.autoSk || q.eigen || 1) / (q.eigen || 1), s = kleinsteSchrift(r), sv = q.schrift && s ? s / q.schrift : 1;
    return r.eng ? Infinity : 1000 + (1 - Math.min(sk, sv)) * 2000 + r.h;
  };
  const f = teile.map(t => t.f), h = teile.map((t, i) => mess(t, f[i]));
  // immer von den gespeicherten Breiten aus rechnen, damit Bildschirm, PDF und Word dasselbe Ergebnis bekommen
  const SCHRITTE = [.25, .15, .1, .05, .025];
  const hoch = () => Math.max(...h);
  // je Runde: alle Schrittweiten und Spender durchprobieren, der beste Tausch gewinnt (auch größere Sprünge, z. B. bis eine Figur mehr in die Zeile passt)
  for (let runde = 0; runde < 10; runde++) {
    const hi = h.indexOf(hoch()), vorher = hoch();
    let best = null;
    for (const schritt of SCHRITTE) for (let lo = 0; lo < f.length; lo++) {
      if (lo === hi || f[lo] - schritt < BREIT_MIN) continue;
      const fHi = f[hi] + schritt, fLo = f[lo] - schritt, hHi = mess(teile[hi], fHi), hLo = mess(teile[lo], fLo);
      const nachher = Math.max(hHi, hLo, ...h.filter((_, i) => i !== hi && i !== lo));
      if (nachher < vorher - 1 && (!best || nachher < best.nachher - 1 || (nachher <= best.nachher + 1 && schritt < best.schritt))) best = { nachher, schritt, lo, fHi, fLo, hHi, hLo };
    }
    if (!best) break;
    f[hi] = best.fHi; f[best.lo] = best.fLo; h[hi] = best.hHi; h[best.lo] = best.hLo;
  }
  // auch der beste Kompromiss verkleinert etwas: nebeneinander geht es nicht lesbar – dann untereinander
  const rund = hoch() >= 1000 ? null : f.map(v => Math.round(v * 1000) / 1000);
  if (breitCache.size > 300) breitCache.clear();
  breitCache.set(key, rund);
  if (!rund) return false;
  rund.forEach((v, i) => teile[i].f = v);
  return true;
}

/* Nebeneinander stehende Bausteine aufeinander abstimmen: Rechenformate aus einzelnen Figuren (Zahlenmauern, Rechendreiecke …)
   werden nie höher als ihr Nachbar. Sie ordnen sich dafür etwas kleiner neu an – oft passen dann zwei Figuren nebeneinander,
   ohne dass sie deutlich schrumpfen. Von Hand gesetzte Größen (Ecke ziehen) bleiben unangetastet. */
const ANGLEICHBAR = new Set(["zahlenmauer", "rechendreieck", "zahlenhaus", "rechenquadrat", "uhr", "geld", "zwanzigerfeld", "punktfeld", "malplushaus", "zauberdreieck", "zauberquadrat", "zahlengitter", "bruchteile", "wuerfelbau", "koerper"]);
/* dürfen ihre Zeilen über die Höhe des Nachbarn verteilen (Texte werden dabei nie verkleinert, nur die Abstände wachsen) */
const DEHNBAR = new Set(["zahlenmauer", "rechendreieck", "zahlenhaus", "rechenquadrat", "uhr", "zwanzigerfeld", "paeckchen", "richtigfalsch", "auswahl", "zuordnen"]);
const SK_STUFEN = Array.from({ length: 16 }, (_, i) => Math.round((1 - i * .02) * 100) / 100); // 100 % … 70 %
function angleichen(teile, c0) {
  const koerper = r => r.h - (r.kopfH || 0);
  // entschieden wird immer an der Aufgabenfassung, damit Aufgaben- und Lösungsblatt gleich aussehen
  const cA = c0.loes ? { ...c0, loes: false } : c0;
  const mess = (t, x = {}) => rendere(x.sk ? { ...t.b, sk: x.sk } : t.b, { ...ctxBaustein(cA, t.b, t.w), ...(x.hoehe ? { hoehe: x.hoehe } : {}) }, t.nr);
  const hA = t => koerper(c0.loes ? mess(t) : t.r);
  const vonHand = t => +t.b.sk > 0 || t.b.frei;
  const frei = t => ANGLEICHBAR.has(t.b.typ) && !vonHand(t) && hA(t) > 0;
  const fest = teile.filter(t => !frei(t) && koerper(t.r) > 0), beweglich = teile.filter(frei);
  const wahl = new Map(), hoehe = new Map(teile.map(t => [t, hA(t)]));
  // 1) Rechenformate nie höher als der höchste feste Nachbar (stehen nur Rechenformate nebeneinander: der niedrigste)
  if (beweglich.length) {
    // feste Nachbarn, die ihre Zeilen dehnen können, zählen mit ihrer gedehnten Höhe: beide treffen sich in der Mitte, statt dass Figuren winzig werden
    const reichweite = t => DEHNBAR.has(t.b.typ) && !t.b.frei ? Math.max(hoehe.get(t), koerper(mess(t, { hoehe: 9999 }))) : hoehe.get(t);
    const ziel = fest.length ? Math.max(...fest.map(reichweite)) : Math.min(...beweglich.map(t => hoehe.get(t)));
    for (const t of beweglich) {
      const h0 = hoehe.get(t); if (h0 <= ziel + 1) continue;
      // erst die größte Stufe, bei der alles neben den Nachbarn passt; sonst die erste Stufe, ab der eine Figur mehr in eine Zeile passt
      let best = null, sprung = null, vorher = h0;
      for (const sk of SK_STUFEN.slice(1)) {
        const r = mess(t, { sk }); if (r.eng) continue;
        const hh = koerper(r);
        if (hh <= ziel + 1) { best = { sk, h: hh }; break; }
        if (!sprung && hh < vorher * .85) sprung = { sk, h: hh };
        vorher = hh;
      }
      best = best || sprung;
      if (best && best.h < h0 - 2) { wahl.set(t, { sk: best.sk }); hoehe.set(t, best.h); }
    }
  }
  // 2) niedrigere Bausteine verteilen ihre Zeilen über die Höhe der Reihe, damit alle zusammen enden
  // Zeilen-Bausteine (Päckchen) richten sich nur nach Figuren-Nachbarn – neben anderen Zeilen bleiben die Zeilen auf einer Linie
  const zeilig = t => t.b.typ === "paeckchen" || TEILBAR.has(t.b.typ);
  for (const t of teile) {
    const andere = teile.filter(x => x !== t && (!zeilig(t) || !zeilig(x)));
    if (!andere.length) continue;
    const reiheH = Math.max(...andere.map(x => hoehe.get(x)));
    if (!DEHNBAR.has(t.b.typ) || t.b.frei || hoehe.get(t) >= reiheH - 3) continue;
    const w = wahl.get(t) || {}, r = mess(t, { ...w, hoehe: reiheH }), hh = koerper(r);
    if (!r.eng && hh <= reiheH + 1 && hh > hoehe.get(t) + .5) { wahl.set(t, { ...w, hoehe: reiheH }); hoehe.set(t, hh); }
  }
  for (const [t, w] of wahl) {
    const r = rendere(w.sk ? { ...t.b, sk: w.sk } : t.b, { ...ctxBaustein(c0, t.b, t.w), ...(w.hoehe ? { hoehe: w.hoehe } : {}) }, t.nr);
    t.r = { ...r, angeglichen: w.sk || 1 };
  }
}

/* Bausteine, die zwischen ihren Abschnitten über eine Seite umbrechen dürfen (Fließtext, Schreiblinien, Aufgabenlisten) */
const TEILBAR = new Set(["umschreiben", "markieren", "text", "linien", "lesetext", "sachaufgabe", "aufgabe", "kasten", "tabelle", "fehlertext", "schreibplan", "lueckentext", "dosendiktat", "wortbausteine"]);
/* ganzes Dokument auf Seiten verteilen */
/* Lesehilfe als zusätzliche Seiten: vorne das Blatt ohne, hinten dasselbe Blatt mit Lesehilfe */
function layout(doc, o = {}) {
  if (!doc.s?.lhSeiten || !AB.lesehilfeVon?.(doc, {})) return layoutEinfach(doc, o);
  const L1 = layoutEinfach({ ...doc, s: { ...doc.s, lh: null, lhVokale: "aus" } }, o), L2 = layoutEinfach(doc, o), n = L1.seiten.length;
  return { ...L1, seiten: [...L1.seiten, ...L2.seiten.filter(p => !p.vorlage).map((p, i) => Object.assign(p, { orig: p.nr, nr: i + n, lhTeil: true }))] };
}
function layoutEinfach(doc, o = {}) {
  const s = doc.s, m = s.rand ?? 14;
  // Lochrand: zusätzlicher Platz an der Heftkante; beidseitig wandert er auf geraden Seiten auf die Gegenseite
  const heft = s.loch ? Math.max(0, (s.heft ?? 25) - m) : 0, heftOben = s.lochSeite === "oben";
  // Hoch- oder Querformat je Abschnitt: ein Seitenumbruch kann das Format der folgenden Seiten festlegen
  const geo = fmt => { const { W, H } = masse({ ...s, format: fmt }); return { fmt, W, H, cw: W - 2 * m - (heftOben ? 0 : heft), unten: H - m - (s.seitenzahl ? 4 : 0) - (heftOben ? heft : 0) }; };
  const G0 = geo(s.format === "quer" ? "quer" : "hoch"), { W, H, cw, unten } = G0;
  const c0 = { ...ctxBasis(doc, o.loes), editor: !!o.editor };
  const k = kopf(doc, cw);
  /* Lage und Größe eines frei liegenden Bausteins auf seiner Seite */
  const freiGeo = (b, p, dx) => {
    const x = Math.max(-20, Math.min(p.W - 10, b.frei.x != null ? +b.frei.x : m + dx)), y = Math.max(0, Math.min(p.H - 5, b.frei.y != null ? +b.frei.y : m));
    const wMax = Math.max(b.typ === "bild" ? 8 : 20, Math.min(b.fw || p.cw, b.typ === "bild" ? 999 : p.W - x - 3));
    let r = rendere(b, ctxBaustein(c0, b, wMax), 0);
    // so breit wie der Text, höchstens bis zum Seitenrand
    const w = b.fw ? wMax : Math.max(12, Math.min(wMax, (r.nw || wMax) + .6));
    if (w < wMax - .01) r = rendere(b, ctxBaustein(c0, b, w), 0);
    return { x, y, w, r };
  };
  // Zeilen bilden
  const zeilen = [], freie = []; let zeile = null, summe = 0, nr = 0, G = G0;
  for (const b of doc.bs) {
    const def = B[b.typ]; if (!def) continue;
    // frei platzierte Textfelder: nicht im Ablauf, liegen an ihrer Stelle auf der Seite
    if (b.frei && !def.umbruch && !def.druckvorlage) { freie.push(b); continue; }
    if (def.umbruch) { if (b.fmt === "hoch" || b.fmt === "quer") G = geo(b.fmt); zeilen.push({ umbruch: true, b, G }); zeile = null; continue; }
    const f = def.druckvorlage ? 1 : bruch(b);
    if (!zeile || summe + f > 1.001 || f > .999 || b.nz) { zeile = { teile: [], G }; zeilen.push(zeile); summe = 0; }
    zeile.teile.push({ b, f }); summe += f;
    if (f > .999) zeile = null;
  }
  // rendern
  for (const z of zeilen) {
    if (z.umbruch) continue;
    const cw = z.G.cw;
    if (z.teile.length > 1 && z.teile.every(t => t.b.bfAuto && !(+t.b.sk > 0)) && !breitenAusgleich(z.teile, cw, c0)) {
      // passt nicht lesbar nebeneinander: jeder Baustein bekommt eine eigene Zeile in voller Breite
      const rest = z.teile.slice(1).map(t => ({ teile: [{ ...t, f: 1 }], G: z.G }));
      z.teile = [{ ...z.teile[0], f: 1 }];
      zeilen.splice(zeilen.indexOf(z) + 1, 0, ...rest);
    }
    // Position der Zeile (links, mittig, rechts) nach dem ersten Baustein
    const belegt = z.teile.reduce((a, t) => a + t.f * (cw + ABSTAND), 0) - ABSTAND, frei = Math.max(0, cw - belegt), pos = z.teile[0].b.pos;
    let xx = pos === "mitte" ? frei / 2 : pos === "rechts" ? frei : 0;
    for (const t of z.teile) {
      const w = t.f * (cw + ABSTAND) - ABSTAND;
      const def = B[t.b.typ];
      const hatNr = s.nummern !== false && t.b.nr !== false && (def.nummer || (def.anw !== undefined && (t.b.anw || "").trim()));
      t.nr = hatNr ? ++nr : 0;
      if (t.b.typ === "linie" && t.b.art === "schere") nr = 0;   // nach der Schnittlinie beginnt ein neuer Teil: wieder bei 1
      t.x = xx; t.w = z.teile.length === 1 && t.f < 1 ? w : w; t.r = rendere(t.b, ctxBaustein(c0, t.b, w), t.nr);
      // Text ohne eigene Breite: Rahmen nur so breit wie der Text (Ausrichtung bleibt erhalten)
      if (t.b.typ === "text" && t.f > .999 && t.r.nw && !t.r.kopfH && t.b.align !== "block" && t.r.nw + .6 < w - .01) {
        const nw = Math.max(12, t.r.nw + .6);
        t.x += t.b.align === "mitte" ? (w - nw) / 2 : t.b.align === "rechts" ? w - nw : 0; t.w = nw; t.r = rendere(t.b, ctxBaustein(c0, t.b, nw), t.nr);
      }
      xx += w + ABSTAND;
    }
    if (z.teile.length > 1) angleichen(z.teile, c0);
    // nebeneinander stehende Bausteine: Inhalte beginnen auf gleicher Höhe (unterschiedlich lange Anweisungen ausgleichen)
    if (z.teile.length > 1) {
      const mk = Math.max(...z.teile.map(t => t.r.kopfH || 0));
      z.teile.forEach(t => {
        const r = t.r, pad = mk - (r.kopfH || 0); if (pad < .5 || !r.h) return;
        const kh = r.kopfH || 0;
        t.r = { ...r, h: r.h + pad, kopfH: mk, br: (r.br || []).map(y => y + pad), zonen: (r.zonen || []).map(zz => (zz.y >= kh - .01 && !(kh && zz.k === "anw")) ? { ...zz, y: zz.y + pad } : zz),
          svg: r.kopfSvg !== undefined ? r.kopfSvg + `<g transform="translate(0 ${r2(kh + pad)})">${r.bodySvg}</g>` : `<g transform="translate(0 ${r2(pad)})">${r.svg}</g>` };
      });
    }
    z.h = Math.max(...z.teile.map(t => t.r.h));
  }
  /* Zwei halbe Karten hintereinander (Stationskarten): beide auf ein Blatt, einmal durchschneiden */
  const halbeKarte = z => !!z && !z.umbruch && z.teile.length === 1 && (q => q && !q.var && q.sp === 1 && q.zeilen === 2 && q.anzahl === 1)(z.teile[0].r.bogen);
  const kuerzen = (z, h) => { z.teile[0].r = { ...z.teile[0].r, h, br: [] }; z.h = h; };
  for (let i = 0; i + 1 < zeilen.length; i++) {
    const a = zeilen[i], b = zeilen[i + 1]; if (!halbeKarte(a) || !halbeKarte(b)) continue;
    kuerzen(a, a.G.H / 2 - ABSTAND); kuerzen(b, b.teile[0].r.bogen.Hc - b.G.H / 2 - .01); a.neueSeite = true; i++;
  }
  // verteilen
  const seiten = [];
  const neueSeite = (g = seite?.G || G0, sek = seite?.sek ?? null) => { const p = { stuecke: [], nr: seiten.length, sek, G: g, fmt: g.fmt, W: g.W, H: g.H, cw: g.cw, unten: g.unten }; seiten.push(p); return p; };
  let seite; seite = neueSeite(G0);
  const oben = i => m + (i === 0 && k.h ? k.h + 5 : 0);
  let y = oben(0);
  const setze = (t, off, h, kz) => seite.stuecke.push({ b: t.b, x: m + t.x, y, w: t.w, off, h, ganz: t.r.h, r: t.r, nr: t.nr, sp: seite, ...(kz ? { kz } : {}) });
  /* Tabelle mit Kopfzeile: auf jeder Folgeseite die Kopfzeile wiederholen (erste Zeile zwischen Anweisung und erstem Umbruch) */
  const kopfZeile = t => { const r = t.r, y0 = r.kopfH || 0, y1 = r.br[0]; return t.b.typ === "tabelle" && t.b.kopf && r.br.length > 1 && y1 - y0 < 60 ? { y: y0, h: y1 - y0 } : null; };
  /* Frei liegende Bilder (Umbruch „Oben und unten“, Standard) halten ihren Streifen frei: der Inhalt rückt darunter weiter */
  const heftVon = nr => { const vorn = !s.duplex || nr % 2 === 0; return { dx: !heftOben && vorn ? heft : 0, dy: heftOben && vorn ? heft : 0 }; };
  const hindCache = new Map();
  const hind = p => {
    if (!freie.length) return [];
    if (hindCache.has(p.nr)) return hindCache.get(p.nr);
    const { dx, dy } = heftVon(p.nr), o = [];
    for (const b of freie) {
      if (!b.frei.auto && (b.typ !== "bild" || (b.umfluss || "oben") !== "oben") || (+b.frei.seite || 0) !== p.nr) continue;   // auto: vom Programm gesetzt (freierPlatz) und noch nicht verschoben, soll nichts verdecken
      const g = freiGeo(b, p, dx);
      if (g.x + g.w <= m + dx || g.x >= m + dx + p.cw) continue;   // ganz im Seitenrand: stört nicht
      o.push({ y1: g.y - dy - 3, y2: g.y + g.r.h - dy + 4 });
    }
    o.sort((a, b) => a.y1 - b.y1); hindCache.set(p.nr, o); return o;
  };
  const frei = yy => { for (let w = true, n = 0; w && n < 50; n++) { w = false; for (const o of hind(seite)) if (yy >= o.y1 - .01 && yy < o.y2) { yy = o.y2; w = true; } } return yy; };
  const bandEnde = (yy, unten) => Math.min(unten, ...hind(seite).filter(o => o.y1 > yy + .01).map(o => o.y1));
  /* nächste freie Fläche: unter dem nächsten Bild derselben Seite, sonst neue Seite */
  const weiter = unten => { const e = bandEnde(y, unten); if (e < unten - .01) { y = frei(e); if (y < unten - 8) return false; } seite = neueSeite(); y = frei(oben(seite.nr)); return true; };
  const amAnfang = unten => y <= oben(seite.nr) + .01 && bandEnde(y, unten) >= unten - .01;
  /* Druckvorlagen (r.vorlage = [{ src, klein } oder null = leere Seite]): jede Seite füllt ein ganzes Blatt Papier, ohne Kopf, Rand und Seitenzahl.
     Beidseitig (r.beidseitig) beginnt die Vorlage immer auf einer Vorderseite, davor bleibt notfalls eine Rückseite leer. */
  const vorlageSeite = leer => { if (seite.stuecke.length || seite.vorlage) seite = neueSeite(); Object.assign(seite, masse({ ...s, format: "hoch" }), { fmt: "hoch", vorlage: { leer } }); };
  const setzeVorlage = t => {
    if (t.r.beidseitig && (seite.nr + (seite.stuecke.length || seite.vorlage ? 1 : 0)) % 2) vorlageSeite(true);
    t.r.vorlage.forEach((v, i) => {
      vorlageSeite(!v);
      const { W, H } = seite, r = { ...t.r, br: [], zonen: [], svg: v ? S.bild(v.src, 0, 0, W, H) : "" };
      seite.stuecke.push({ b: t.b, x: 0, y: 0, w: W, off: i * H, h: H, ganz: t.r.vorlage.length * H, r, nr: 0, sp: seite, vorlage: v || {} });
    });
    y = 1e6;   // was folgt, beginnt auf einer neuen Seite
  };
  y = frei(y);
  for (const z of zeilen) {
    if (z.teile?.[0].r.vorlage) { setzeVorlage(z.teile[0]); continue; }
    if (z.umbruch) { seite.stuecke.push({ b: z.b, x: m, y, w: seite.cw, off: 0, h: 0, ganz: 0, r: { svg: "" }, umbruch: true }); seite = neueSeite(z.G, z.b.id); y = frei(oben(seite.nr)); continue; }
    /* Ausschneidebögen füllen die ganze Seite bis zum Rand; ihre Seiten bekommen keine Seitenzahl */
    const untenV = () => seite.unten + (s.seitenzahl && z.teile.some(t => t.r.bogen) ? 4 : 0);
    if (z.h === 0 && z.teile.every(t => !t.r.h)) { z.teile.forEach(t => setze(t, 0, 0)); continue; }
    y = frei(y);
    const teilbar = z.teile.length === 1 && z.teile[0].r.br.length;
    let neu = false;
    if (z.neueSeite && !amAnfang(untenV())) neu = weiter(untenV());
    for (let n = 0; ; n++) {
      const unten = untenV(), ende = n > 400 ? unten : bandEnde(y, unten);
      const zwang = z.teile.length === 1 && z.teile[0].r.neueSeite, zh = zwang || z.h;   // r.neueSeite: ab dieser Höhe beginnt immer eine neue Seite (steht auch in r.br)
      if (!zwang && y + z.h <= ende + .01) { z.teile.forEach(t => setze(t, 0, t.r.h)); if (neu) seite.stuecke.slice(-z.teile.length).forEach(st => st.neuSeite = true); y += z.h + ABSTAND; break; }
      // Zusammenhängende Bausteine (Tafeln, Tabellen-Grafiken, Rätsel …) nie über eine Seite teilen: lieber auf der nächsten Seite beginnen.
      // Nur Text-artige Bausteine mit unabhängigen Abschnitten dürfen umbrechen – oder wenn der Baustein größer als eine ganze Seite ist.
      const ganzePassen = zh <= unten - oben(seite.nr + 1) + .01, passt = zwang && y + zh <= ende + .01;
      if (n < 400 && !passt && ganzePassen && !amAnfang(unten) && !(z.teile.length === 1 && TEILBAR.has(z.teile[0].b.typ) && !z.teile[0].b.ganz)) { neu = weiter(unten) || neu; continue; }
      if (teilbar) {
        const t = z.teile[0], kz = kopfZeile(t); let off = 0;
        for (let q = 0; ; q++) {
          const unten = untenV(), ende = q > 400 ? unten : bandEnde(y, unten), rest = t.r.h - off;
          const k = kz && off > kz.y + kz.h - .5 ? kz : null, kh = k ? k.h : 0;   // Folgeseite: Platz für die Kopfzeile
          const zw = zwang && off < zwang - .01;
          if (!zw && y + kh + rest <= ende + .01) { y += kh; setze(t, off, rest, k); y += rest + ABSTAND; break; }
          const platz = ende - y - kh;
          /* die Kopfzeile bleibt nie allein unten auf der Seite stehen */
          const bruch = zw && zwang - off <= platz + .01 ? zwang : [...t.r.br].reverse().find(p => p > off + Math.max(8, t.r.kopfH + 4) && p - off <= platz && p < t.r.h - 1 && !(kz && p <= kz.y + kz.h + .5));
          if (bruch == null) {
            if (q < 400 && !amAnfang(unten)) { weiter(unten); continue; }
            y += kh; const h = Math.min(rest, ende - y); setze(t, off, h, k); off += h; weiter(unten); if (off >= t.r.h - .01) break; continue;
          }
          y += kh; setze(t, off, bruch - off, k); off = bruch; weiter(unten);
        }
        break;
      }
      if (n < 400 && !amAnfang(unten)) { neu = weiter(unten) || neu; continue; }
      z.teile.forEach(t => setze(t, 0, Math.min(t.r.h, ende - y)));
      y += Math.min(z.h, ende - y) + ABSTAND; break;
    }
  }
  // Seiten mit frei liegenden Elementen bleiben, auch wenn der Ablauf früher endet
  const maxS = Math.max(-1, ...freie.map(b => +b.frei.seite || 0)); while (seiten.length <= maxS) seite = neueSeite();
  // Seiten an die Heftkante schieben
  for (const p of seiten) {
    if (p.vorlage) { p.dx = p.dy = 0; p.heftSeite = null; continue; }
    const vorn = !s.duplex || p.nr % 2 === 0;
    p.dx = !heftOben && vorn ? heft : 0; p.dy = heftOben && vorn ? heft : 0;
    p.heftSeite = !heft ? null : heftOben ? (vorn ? "oben" : "unten") : (vorn ? "links" : "rechts");
    for (const st of p.stuecke) { st.x += p.dx; st.y += p.dy; }
  }
  for (const b of freie) {
    const p = seiten[Math.max(0, Math.min(seiten.length - 1, b.frei.seite || 0))], g = freiGeo(b, p, p.dx || 0);
    p.stuecke.push({ b, x: g.x, y: g.y, w: g.w, off: 0, h: g.r.h, ganz: g.r.h, r: g.r, nr: 0, sp: p, frei: true });
  }
  return { W, H, m, cw, kopf: seiten[0].vorlage ? { h: 0, svg: "" } : k, seiten, unten, heft, heftMass: s.loch ? Math.max(m, s.heft ?? 25) : 0 };
}

/* Frei liegenden Baustein auf eine leere Stelle setzen: von unten nach oben, erst rechts, dann Mitte, dann links; erst Seite nr, dann die letzte, sonst eine neue */
function freierPlatz(doc, b, nr) {
  const L = layout(doc, { loes: false }), rund = x => Math.round(x * 100) / 100, luft = 4;
  b.frei = { seite: 0, x: 0, y: 0 };
  const r = rendere(b, ctxBaustein(ctxBasis(doc), b, 40), 0), w = r.nw || 40, h = r.h;
  for (const p of new Set([L.seiten.find(p => (p.orig ?? p.nr) === nr), L.seiten.at(-1)])) {
    if (!p || p.vorlage || p.lhTeil) continue;
    const x0 = L.m + (p.dx || 0), x1 = x0 + (p.cw || L.cw) - w, oben = L.m + (p.dy || 0) + (p.nr === 0 ? L.kopf.h + 5 : 0);
    const voll = p.stuecke.filter(s => s.h > 0), geht = (x, y) => !voll.some(s => x < s.x + s.w + luft && x + w + luft > s.x && y < s.y + s.h + luft && y + h + luft > s.y);
    for (let y = (p.unten || L.unten) - h; y >= oben; y -= 3) for (const x of [x1, (x0 + x1) / 2, x0]) if (geht(x, y)) { b.frei = { seite: p.orig ?? p.nr, x: rund(x), y: rund(y), auto: true }; return b; }
  }
  b.frei = { seite: L.seiten.length, x: rund(L.m + L.cw - w), y: rund(L.m), auto: true };
  return b;
}

/* SVG einer Seite */
function seiteSvg(L0, p, doc, o = {}) {
  const L = { ...L0, W: p.W || L0.W, H: p.H || L0.H, cw: p.cw || L0.cw };
  let svg = "", defs = "";
  if ((p.orig ?? p.nr) === 0 && L.kopf.h) svg += `<g transform="translate(${L.m + (p.dx || 0)} ${L.m + (p.dy || 0)})">${L.kopf.svg}</g>`;
  const hinten = st => st.frei && st.b.umfluss === "hinter";
  [...p.stuecke.map((st, i) => [st, i]).filter(([st]) => hinten(st)), ...p.stuecke.map((st, i) => [st, i]).filter(([st]) => !hinten(st))].forEach(([st, i]) => {
    if (!st.h && !st.r.svg) return;
    if (st.vorlage) { if (st.vorlage.src) svg += o.id === "e" ? S.bild(st.vorlage.klein, 0, 0, L.W, L.H) : st.r.svg; return; }   // auf dem Bildschirm genügt die kleinere Fassung
    if (st.off === 0 && st.h >= st.ganz - .01) svg += `<g${o.id === "e" ? ` data-b="${st.b.id}"` : ""} transform="translate(${r2(st.x)} ${r2(st.y)})">${st.r.svg}</g>`;
    else {
      const id = `c${p.nr}_${i}_${o.id || ""}`;
      /* Ausschneide-Karten (r.kante): Schnittlinie an der Umbruchkante auch oben auf der neuen Seite zeichnen */
      /* Ausschneidebögen (r.bogen): Karten liegen bündig an der Seitenkante – exakt schneiden, sonst ragt der Rand der nächsten Karte herüber */
      const y0 = st.r.bogen ? st.y : st.off > 0 && !st.r.kante ? st.y + .3 : st.y - .4, y1 = st.y + st.h + (st.r.bogen ? 0 : .4);
      defs += `<clipPath id="${id}"><rect x="${r2(st.x - 3)}" y="${r2(y0)}" width="${r2(st.w + 6)}" height="${r2(y1 - y0)}"/></clipPath>`;
      svg += `<g clip-path="url(#${id})"><g${o.id === "e" ? ` data-b="${st.b.id}"` : ""} transform="translate(${r2(st.x)} ${r2(st.y - st.off)})">${st.r.svg}</g></g>`;
      if (st.kz) {
        const ky = st.y - st.kz.h;
        defs += `<clipPath id="${id}k"><rect x="${r2(st.x - 3)}" y="${r2(ky - .4)}" width="${r2(st.w + 6)}" height="${r2(st.kz.h + .4)}"/></clipPath>`;
        svg += `<g clip-path="url(#${id}k)"><g transform="translate(${r2(st.x)} ${r2(ky - st.kz.y)})">${st.r.svg}</g></g>`;
      }
    }
  });
  /* Ausschneidebögen (r.bogen = { sp, zeilen }): Schnittlinien auf dem Papierraster, von Papierkante zu Papierkante.
     Geschnitten wird nur innen (halbieren, vierteln …), die Außenkante des Blatts ist schon die Kartenkante. */
  const bgSt = p.stuecke.find(st => st.r?.bogen && st.h > 0), bg = bgSt?.r.bogen;
  if (bg && !bg.var) {
    /* nur so weit schneiden, wie Karten liegen: auf einer halb vollen Seite bleibt der Rest ein Stück */
    const st = { strich: "1.2 1.2", d: .2, farbe: "#9aa3ab" }, proSeite = bg.sp * bg.zeilen, nr = Math.round((bgSt.off || 0) / bg.Hc);
    const hier = Math.max(0, Math.min(proSeite, (bg.anzahl ?? proSeite) - nr * proSeite)), reihen = Math.ceil(hier / bg.sp), zh = L.H / bg.zeilen;
    const unten = reihen >= bg.zeilen ? L.H : reihen * zh, spalten = reihen > 1 ? bg.sp : Math.min(bg.sp, hier);
    for (let k = 1; k < bg.sp; k++) if (k < spalten || reihen > 1) svg += S.linie(r2(k * L.W / bg.sp), 0, r2(k * L.W / bg.sp), r2(k < (hier - (reihen - 1) * bg.sp) || reihen === 1 ? unten : (reihen - 1) * zh), st);
    for (let k = 1; k < bg.zeilen && k <= reihen; k++) svg += S.linie(0, r2(k * zh), L.W, r2(k * zh), st); }
  /* Bogen mit unterschiedlich hohen Reihen (r.bogen.var[seite] = [{ h: Reihenhöhe auf dem Papier, n: Karten }]): Schnitte quer über das Blatt, senkrecht je Reihe */
  else if (bg?.var) {
    const st = { strich: "1.2 1.2", d: .2, farbe: "#9aa3ab" }, nr = Math.round((bgSt.off || 0) / bg.Hc); let y = 0;
    for (const r of bg.var[nr] || []) {
      const y1 = Math.min(L.H, y + r.h);
      for (let k = 1; k < bg.sp && k < r.n; k++) svg += S.linie(r2(k * L.W / bg.sp), r2(y), r2(k * L.W / bg.sp), r2(y1), st);
      if (y1 < L.H - .5) svg += S.linie(0, r2(y1), L.W, r2(y1), st);
      y = y1;
    }
  }
  for (const f of doc.frei || []) if ((f.seite || 0) === (p.orig ?? p.nr) && f.sym) svg += `<g data-frei-sym="${f.id}" transform="translate(${r2(f.x)} ${r2(f.y)}) scale(1)">${AB.symbol(f.sym, 0, 0, f.w)}</g>`;
  for (const f of doc.frei || []) if ((f.seite || 0) === (p.orig ?? p.nr) && f.src) svg += S.bild(f.src, f.x, f.y, f.w, f.w * (f.ratio || .75)) + (f.rahmen ? S.rect(f.x, f.y, f.w, f.w * (f.ratio || .75), { d: .35 }) : "");
  if (p.vorlage?.leer && o.id === "e") svg += txt(L.W / 2, L.H / 2, "Diese Seite bleibt leer", { fam: "Andika", size: 12, farbe: FARBE.grau, anchor: "mitte" });   // nur im Editor
  if (doc.s.seitenzahl && L.seiten.length > 1 && !bg && !p.vorlage) { const sp = doc.s.szPos || "m", x0 = L.m + (p.dx || 0); svg += txt(sp === "l" ? x0 : sp === "r" ? x0 + L.cw : x0 + L.cw / 2, L.H - L.m - (p.heftSeite === "unten" ? L.heft : 0) + 3, `${p.nr + 1}`, { fam: FAM[doc.s.schrift] || "GS", size: 8, farbe: FARBE.grau, anchor: sp === "l" ? "links" : sp === "r" ? "rechts" : "mitte" }); }
  if (AB.bq && !o.ohneQuellen) svg += AB.bq.seitenzeile(L, p, doc, doc.s.seitenzahl && L.seiten.length > 1 && !bg ? doc.s.szPos || "m" : "");
  return sauber(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L.W} ${L.H}" width="${L.W}mm" height="${L.H}mm" fill="#16202b" stroke="none" stroke-width="0" style="font-kerning:none">${defs ? `<defs>${defs}</defs>` : ""}<rect width="${L.W}" height="${L.H}" fill="${AB.farbeNorm?.(doc.s.bg) || "#fff"}"/>${svg}</svg>`);
}

/* ---------- Ausschneidebögen: Karten liegen auf dem Papierraster ----------
   Für alle Bausteine mit Karten zum Ausschneiden: render(d, c) { return AB.kartenBogen(c, d, spalten, zeilen, anzahl, (i, w, h) => svg); }
   und blatt: AB.BOGEN_BLATT. Das Blatt wird nur innen geschnitten (einmal halbieren, vierteln …): Die Schnittlinien zeichnet die Seite selbst
   von Papierkante zu Papierkante (layout.js, r.bogen), die Außenkante des Blatts ist schon die Kartenkante. Jede Karte hält zu allen Seiten denselben Abstand (= Seitenrand),
   so sitzt sie nach dem Schneiden mittig, und ein ungenauer Schnitt trifft nichts.
   Geht nur, wenn der Baustein das Blatt allein füllt (kein Blattkopf, keine Seitenzahl, kein Lochrand, volle Breite);
   sonst Karten im Inhaltsbereich mit Schnittlinien rundherum. */
const BOGEN_RAND = 8, SCHNITT = { strich: "1.2 1.2", d: .2, farbe: "#9aa3ab" };
/* Voreinstellung für ein Blatt, das nur aus einem Ausschneidebogen besteht (def.blatt) */
const BOGEN_BLATT = (rand = BOGEN_RAND) => ({ kopfAn: false, seitenzahl: false, rand: typeof rand === "number" ? rand : BOGEN_RAND });
/* verfügbare Höhe im Inhaltsbereich (für den Ersatz ohne Papierraster) */
const bogenHoehe = c => { const s = c.doc?.s || {}, M = masse(s), rand = (s.rand ?? 14) + (s.loch ? 6 : 0); return M.H - 2 * rand - (c.doc ? kopf(c.doc, c.w).h : 0) - 14; };
function bogen(c, d) {
  const s = c.doc?.s || {}, m = s.rand ?? 14, bs = c.doc?.bs || [], idx = d?.id ? bs.findIndex(x => x.id === d.id) : -1;
  /* Format des Abschnitts (ein Seitenumbruch davor kann es festlegen) */
  let fmt = s.format === "quer" ? "quer" : "hoch";
  for (let i = 0; i < idx; i++) if (B[bs[i].typ]?.umbruch && (bs[i].fmt === "hoch" || bs[i].fmt === "quer")) fmt = bs[i].fmt;
  const M = masse({ ...s, format: fmt });
  /* Blattkopf stört nur, wenn der Bogen ganz oben auf der ersten Seite beginnt; steht etwas davor, beginnt er auf einer neuen Seite */
  const kopfH = c.doc ? kopf(c.doc, c.w).h : 0, vor = bs.slice(0, Math.max(0, idx)).filter(x => !x.frei),
    /* zwei halbe Stationskarten unter dem Blattkopf: beide im Inhaltsbereich, damit sie auf ein Blatt passen */
    halb = x => x?.typ === "stationskarte" && x.hoehe !== "ganz" && x.quelle !== "laufzettel", davor = vor.length > 0 && !(vor.length === 1 && halb(d) && halb(vor[0]));
  const ok = !!c.doc && !s.loch && (!kopfH || davor) && Math.abs(c.w - (M.W - 2 * m)) < .6 && !String(d?.anw || "").trim();
  return { ok, W: M.W, H: M.H, m, Hc: ok ? M.H - 2 * m : bogenHoehe(c) };
}
/* Größe eines Kartenkastens (zum Vorausberechnen von Schriftgrößen) */
function bogenKasten(c, d, sp, zeilen) {
  const B0 = bogen(c, d), hk = herkunftH(d);
  return B0.ok ? { ok: true, w: B0.W / sp - 2 * B0.m, h: B0.H / zeilen - 2 * B0.m - hk } : { ok: false, w: c.w / sp - 6, h: B0.Hc / zeilen - 6 - hk };
}
/* Quellenzeile (b.herkunft) steht im Bogen klein unten in jeder Karte statt unter dem ganzen Baustein */
const herkunftH = d => d?.herkunft && !d.herkunftAus ? 3.4 : 0;
/* sp × zeilen Karten je Seite; zeichne(i, w, h) liefert das SVG der i-ten Karte für ihren Kasten (oder { svg, zonen }) */
function kartenBogen(c, d, sp, zeilen, anzahl, zeichne) {
  const B0 = bogen(c, d), proSeite = sp * zeilen, seiten = Math.max(1, Math.ceil(anzahl / proSeite)), hk = herkunftH(d);
  let svg = ""; const br = [], zonen = [];
  const karte = (i, x, y, w, h) => {
    let r = zeichne(i, w, h - hk); if (r == null) return; if (typeof r === "string") r = { svg: r };
    if (!r.svg) return;
    r = { ...r, svg: r.svg + (AB.bq?.kartenzeile(c.doc, d, r.svg, w, h, B0.ok ? B0.m : 3) || "") };
    svg += `<g transform="translate(${r2(x)} ${r2(y)})">${r.svg}${hk ? txt(0, h - .7, d.herkunft, { fam: c.fam, size: Math.min(6.5, c.size * .45), farbe: FARBE.grau }) : ""}</g>`;
    for (const z of r.zonen || []) zonen.push({ ...z, x: (z.x || 0) + x, y: (z.y || 0) + y });
  };
  if (B0.ok) {
    const zw = B0.W / sp, zh = B0.H / zeilen, m = B0.m;
    for (let i = 0; i < anzahl; i++) {
      const p = Math.floor(i / proSeite), j = i % proSeite;
      karte(i, (j % sp) * zw, p * B0.Hc + Math.floor(j / sp) * zh, zw - 2 * m, zh - 2 * m);
    }
    for (let p = 1; p < seiten; p++) br.push(p * B0.Hc);
    return { h: seiten * B0.Hc - .01, svg, br, zonen, bogen: { sp, zeilen, anzahl, Hc: B0.Hc } };
  }
  /* Ersatz: Karten im Inhaltsbereich, jede mit eigener Schnittkante */
  const zw = c.w / sp, zh = B0.Hc / zeilen, g = 3, n = Math.ceil(anzahl / sp), rest = anzahl % sp;
  for (let i = 0; i < anzahl; i++) karte(i, (i % sp) * zw + g, Math.floor(i / sp) * zh + g, zw - 2 * g, zh - 2 * g);
  for (let r = 0; r <= n; r++) svg += S.linie(0, r * zh, r === n && rest ? rest * zw : (r === 0 && anzahl < sp ? anzahl * zw : c.w), r * zh, SCHNITT);
  for (let k = 0; k <= sp; k++) { if (n === 1 && k > anzahl) continue; svg += S.linie(k * zw, 0, k * zw, (rest && k > rest ? n - 1 : n) * zh, SCHNITT); }
  for (let r = 1; r < n; r++) br.push(r * zh);
  return { h: n * zh, svg, br, zonen, kante: true };
}
/* Wie kartenBogen, aber jede Reihe nur so hoch wie nötig: hoehen[r] = Kartenhöhe der Reihe r (ohne Rand), je Reihe sp Karten (die letzte evtl. weniger).
   Auf dem Papierraster wird weiterhin nur quer durchs Blatt geschnitten; passt eine Reihe nicht mehr auf die Seite, beginnt eine neue. */
function kartenBogenVar(c, d, sp, anzahl, hoehen, zeichne) {
  const B0 = bogen(c, d); let svg = ""; const br = [], zonen = [];
  const karte = (i, x, y, w, h) => { let r = zeichne(i, w, h); if (r == null) return; if (typeof r === "string") r = { svg: r }; if (!r.svg) return;
    r = { ...r, svg: r.svg + (AB.bq?.kartenzeile(c.doc, d, r.svg, w, h, B0.ok ? B0.m : 3) || "") };
    svg += `<g transform="translate(${r2(x)} ${r2(y)})">${r.svg}</g>`; for (const z of r.zonen || []) zonen.push({ ...z, x: (z.x || 0) + x, y: (z.y || 0) + y }); };
  const reihen = hoehen.length;
  if (B0.ok) {
    const zw = B0.W / sp, m = B0.m, seiten = [];
    /* Seiten füllen: der Reihe nach, passt eine Reihe nicht mehr, rückt eine spätere nach, die noch Platz hat */
    const offen = hoehen.map((h, r) => ({ r, band: Math.min(h, B0.H - 2 * m) + 2 * m }));
    while (offen.length) {
      const s0 = []; let y = 0;
      for (let k = 0; k < offen.length;) { if (!s0.length || y + offen[k].band <= B0.H + .01) { y += offen[k].band; s0.push(offen.splice(k, 1)[0]); } else k++; }
      seiten.push(s0);
    }
    /* volle Seiten (nicht die letzte): Restplatz gleichmäßig auf die Reihen verteilen, damit unten kein leerer Streifen bleibt */
    seiten.forEach((s0, p) => {
      const rest = B0.H - s0.reduce((a, x) => a + x.band, 0), plus = p < seiten.length - 1 ? Math.min(rest / s0.length, 25) : 0; let y = 0;
      for (const x of s0) { const band = x.band + plus, kh = band - 2 * m, n = Math.min(sp, anzahl - x.r * sp);
        for (let k = 0; k < n; k++) karte(x.r * sp + k, k * zw, p * B0.Hc + y, zw - 2 * m, kh);
        x.h = band; x.n = n; y += band; }
    });
    for (let q = 1; q < seiten.length; q++) br.push(q * B0.Hc);
    return { h: seiten.length * B0.Hc - .01, svg, br, zonen, bogen: { sp, var: seiten.map(s0 => s0.map(x => ({ h: x.h, n: x.n }))), Hc: B0.Hc, anzahl } };
  }
  const zw = c.w / sp, g = 3; let y = 0;
  for (let r = 0; r < reihen; r++) {
    const kh = hoehen[r], n = Math.min(sp, anzahl - r * sp), zh = kh + 2 * g;
    for (let k = 0; k < n; k++) karte(r * sp + k, k * zw + g, y + g, zw - 2 * g, kh);
    svg += S.linie(0, y, n * zw, y, SCHNITT) + S.linie(0, y + zh, n * zw, y + zh, SCHNITT);
    for (let k = 0; k <= n; k++) svg += S.linie(k * zw, y, k * zw, y + zh, SCHNITT);
    y += zh; if (r < reihen - 1) br.push(y);
  }
  return { h: y, svg, br, zonen, kante: true };
}
Object.assign(AB, { kartenBogenVar, lesbarWie, lesbarRef, bogen, bogenKasten, kartenBogen, BOGEN_BLATT, cacheLeeren: () => cache.clear(), lesemass, nummer, NR_STILE, ueberstand, ueberlappt, skaliert, skFaktor, ctxBaustein, layout, freierPlatz, seiteSvg, rendere, masse, ausgabeMass, ausgabeBogen, doppeltGeht, SCHNEIDEN, schnittLinie, ctxBasis, kopfRender: kopf, anweisung, BRUCH, ABSTAND, bruch });
})();
