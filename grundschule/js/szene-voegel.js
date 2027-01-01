/* Vögel auf der lebendigen Startseite. Wer da ist, hängt an Monat, Uhrzeit und Landschaft (js/szene-voegel-daten.js), die Bilder kommen aus tools/voegel/.
   Alles ist eine Funktion der Uhr: Jeder Auftritt (Besuch) liegt in einem festen Zeitfenster, aus Datum und Fenster gewürfelt. Neu laden zeigt deshalb dieselben Vögel an derselben Stelle.
   Niemand ploppt auf: Vögel fliegen ein und landen, schwimmen hinter dem Ufer hervor, tauchen ab und wieder auf.
   Aufbau: Orte (Sitzplätze) · Bausteine einer Bewegung · Besuche (Wasser, Ufer, Wiese, Sitz, Luft) · Kanäle (Zeitfenster) · Zeichnen · Sammlung */
window.SzVoegel = (() => {
"use strict";
const ART = window.SzVogelArten, PFAD = BILDORT + "bilder/voegel/", TAU = Math.PI * 2;
const klemm = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); }, misch = (a, b, t) => a + (b - a) * t;
const $$ = s => [...document.querySelectorAll(s)];
/* Würfel aus Schlüsseln: gleicher Schlüssel, gleiche Folge */
function wurf(...k) { let h = 2166136261; for (const c of k.join("|")) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const aus = (r, l) => l[Math.floor(r() * l.length)], zw = (r, a, b) => a + (b - a) * r();

let st = null, key = "", IDX = null, holt = null, an = true, T = 0;

/* ---------- Bilder ---------- */
const blaetter = new Map();
function index() { return holt ||= fetch(PFAD + "index.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { IDX = d; Szene.rege?.(); return d; }).catch(() => { setTimeout(() => holt = null, 30000); }); }
/* Wendebilder: eigenes Blatt je Art (<id>-d.webp) mit dem Vogel schräg, von hinten und von vorn, erst geholt, wenn eine Kurve bevorsteht */
const wenden = new Map();
function wendeblatt(n) {
  let b = wenden.get(n); if (b) { b.zuletzt = T; return b; } if (!IDX?.[n]?.f.f0) return null;
  b = { img: new Image(), da: 0, ton: null, zuletzt: T }; wenden.set(n, b); b.img.decoding = "async";
  fetch(PFAD + n + "-d.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw 0; return r.json(); }).then(async d => { Object.assign(b, d); b.img.src = PFAD + n + "-d.webp?" + d.s; await b.img.decode(); if (b.img.naturalWidth === d.g[0] && b.img.naturalHeight === d.g[1]) b.da = performance.now(); }).catch(() => setTimeout(() => wenden.delete(n), 60000));
  if (wenden.size > 10) for (const [k, x] of wenden) if (T - x.zuletzt > 180000) wenden.delete(k); return b;
}
/* Bald kommt eine Kurve (m.kurven: Zeiten im Ablauf)? Dann das Blatt holen */
const kurveNah = (m, u) => { if (!m.kurven?.some(a => u > a - 45 && u < a + 30)) return; const b = wendeblatt(m.b.n); if (b?.da && !b.ton && !b.faerbt) { b.faerbt = 1; (window.requestIdleCallback || (f => setTimeout(f, 300)))(() => { if (!st) return; const c = document.createElement("canvas"); c.width = c.height = 2; c.getContext("2d").drawImage(getoent(b), 0, 0, 2, 2); }, { timeout: 1500 }); } };   // schon vor der Kurve ins Licht der Szene tauchen und einmal zeichnen, sonst stockt ihr erstes Bild
/* Am Fluss von Nahem: größere Bilder derselben Haltungen. Die ganz großen Vögel am Handy nicht, dort sind sie nur gut halb so groß und das Blatt kostet viel Speicher */
const gross = n => !!(st?.fluss && IDX?.[n + "-nah"] && !(st.held && /^(graureiher|silberreiher|schwarzstorch|kormoran|gaensesaeger)/.test(n)));
function blatt(n) {
  let b = blaetter.get(gross(n) ? n + "-nah" : n); if (b) { b.zuletzt = T; return b; } if (!IDX?.[n]) return null; const key = n; if (gross(n)) n += "-nah";
  b = { n: key, F: IDX[n].f, V: IDX[n].v || {}, q: IDX[n].q, L: IDX[n].w, lauf: IDX[n].lauf, img: new Image(), da: 0, ton: null, zuletzt: T }; blaetter.set(n, b); b.img.decoding = "async"; const src = PFAD + n + ".webp" + (IDX[n].s ? "?" + IDX[n].s : ""), g = IDX[n].g, lade = mal => { b.img.src = src + (mal ? "." + mal : ""); b.img.decode().then(() => {
    if (g && (b.img.naturalWidth !== g[0] || b.img.naturalHeight !== g[1])) { if (mal < 3) setTimeout(lade, 4000 * (mal + 1), mal + 1); return; }   // altes Blatt aus dem Speicher des Geräts: nicht zeigen, neu holen
    b.da = performance.now(); Szene.rege?.(); }).catch(() => { }); }; lade(0); return b;
}
/* Licht der Szene auf dem Gefieder: einmal je Lichtstufe eingefärbt. roh: im Schilf rechnet die Grafikkarte das Licht */
let roh = false;
function getoent(b) {
  if (roh) return b.img;
  const l = lichtfarbe(), k = l.join(); if (b.ton && b.k === k) return b.ton; if (l.every(v => v > .97)) { b.k = k; return b.ton = b.img; }
  const c = b.lw ||= document.createElement("canvas"); c.width = b.img.naturalWidth; c.height = b.img.naturalHeight; const x = c.getContext("2d"); x.drawImage(b.img, 0, 0); faerbe(x, l, () => x.drawImage(b.img, 0, 0)); b.k = k; return b.ton = c;
}
const lichtfarbe = () => (st.tl || st.h.licht).map(v => Math.round(klemm(st.fluss ? v * .94 + .05 : st.dunkel ? v * .6 + .4 : v * .8 + .2) * 25) / 25);
/* Ins Licht tauchen. Halb durchsichtige Randpunkte nähmen beim Malnehmen die Farbe des Lichts an, abends bekäme der Vogel einen hellen Umriss. Deshalb erst mehrmals übereinander, bis der Rand deckt, zum Schluss mit dem Bild selbst ausschneiden */
function faerbe(x, l, bild) { const { width: b, height: h } = x.canvas; x.globalCompositeOperation = "source-over"; for (let i = 0; i < 5; i++) bild(); x.globalCompositeOperation = "multiply"; x.fillStyle = `rgb(${l.map(v => Math.round(v * 255))})`; x.fillRect(0, 0, b, h); x.globalCompositeOperation = "destination-in"; bild(); x.globalCompositeOperation = "source-over"; }
/* Am Fluss sind die Bilderblätter groß und viel feiner als der Bildschirm. Direkt daraus verkleinert, werden die Kanten zackig. Deshalb jede Haltung einmal schrittweise auf die nötige Größe bringen, gleich im Licht der Szene.
   px: Bildschirmpunkte je Punkt im Blatt. Ergebnis: Leinwand mit einem Punkt Rand, r ist ihre Verkleinerung */
const klein = new WeakMap();
function flusszelle(img, f, px) {
  const l = lichtfarbe(), k = l.join(); let Z = klein.get(img); if (!Z || Z.k !== k) { klein.set(img, Z = new Map()); Z.k = k; } const r = Math.min(1, 2 ** (Math.ceil(Math.log2(Math.max(.02, px)) * 3 - .05) / 3)), key = f[0] + "," + f[1] + "," + f[2] + "," + r; let c = Z.get(key); if (c) { Z.delete(key); Z.set(key, c); return c; }
  const neu = (b, h) => { const c = document.createElement("canvas"); c.width = b; c.height = h; const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; return [c, x]; };
  let q = img, a = [f[0], f[1], f[2], f[3]], w = f[2], h = f[3]; while (w * .5 > f[2] * r * 1.02) { const [d, y] = neu(Math.ceil(w / 2) + 2, Math.ceil(h / 2) + 2); y.drawImage(q, ...a, 1, 1, w / 2, h / 2); w /= 2; h /= 2; q = d; a = [1, 1, w, h]; }
  const W = Math.ceil(f[2] * r) + 2, H = Math.ceil(f[3] * r) + 2, [v, y] = neu(W, H); y.drawImage(q, ...a, 1, 1, f[2] * r, f[3] * r); let x; [c, x] = neu(W, H); x.drawImage(v, 0, 0); faerbe(x, l, () => x.drawImage(v, 0, 0)); c.r = r; Z.set(key, c); if (Z.size > 60) Z.delete(Z.keys().next().value); return c;
}
/* Teil eines Bilds zeichnen: Zeilen sy bis sy + sh der Haltung f. Am Fluss aus der verkleinerten Haltung */
function streifenbild(c, img, f, sy, sh, dx, dy, dw, dh, px) { if (!st.fluss) return c.drawImage(img, f[0], f[1] + sy, f[2], sh, dx, dy, dw, dh); const z = flusszelle(img, f, px), a = Math.max(0, sy), n = Math.min(f[3], sy + sh) - a; if (n <= 0) return; c.drawImage(z, 1, 1 + a * z.r, f[2] * z.r, n * z.r, dx, dy + (a - sy) / sh * dh, dw, n / sh * dh); }
/* Länge in Bildpunkten bei Maß 1. Bis zur Stockente (55 cm = 70) fast im echten Verhältnis: Zaunkönig 18, Eisvogel 29, Amsel 38. Darüber etwas gestaucht: Reiher 103, Schwan 130.
   Spechte stehen oft am selben Baum im Vergleich, deshalb unter sich fast ungestaucht: Kleinspecht 22, Buntspecht 36, Grünspecht 46, Schwarzspecht 73 */
/* Bei Schreitvögeln sagt die Länge wenig über die Höhe im Stehen. Diese Werte gleichen das aus, damit sie nebeneinander stimmen: Kranich 118 cm hoch, Weißstorch 104, Schwarzstorch 97, Reiher 94 bis 97, Löffler 82.
   Möwen etwas weiter auseinander, sonst wirkt die Lachmöwe neben der Mantelmöwe zu groß */
const HOCH = { kranich: 1.16, weissstorch: 1.17, schwarzstorch: 1.1, graureiher: 1.07, silberreiher: 1.04, loeffler: 1.05, mantelmoewe: 1.03, silbermoewe: .97, heringsmoewe: .95, sturmmoewe: .95, lachmoewe: .94 };
const laenge = id => (HOCH[id] || 1) * (/specht$/.test(id) ? 36 * (ART[id].cm / 24) ** .92 : 70 * (ART[id].cm / 55) ** (ART[id].cm < 55 ? .8 : .62));
/* Welches Kleid ein Vogel heute trägt: Bild <id>[-w][-<kleid>]. Monate stehen in tools/voegel/kleider.json. Im Monat der Umfärbung (1) wechselt jeder Vogel an seinem eigenen Tag, i = der wievielte der Gruppe. Fehlt das Bild, bleibt es beim gewöhnlichen Kleid */
function anteil(j, d) { const m = d.getMonth(); if (j[m] !== "1") return j[m] / 2; let a = 0, b = 0; while (a < 12 && j[(m - a + 12) % 12] === "1") a++; while (b < 12 && j[(m + b) % 12] === "1") b++; const v = j[(m - a + 24) % 12] / 2, n = j[(m + b) % 12] / 2, q = (a - 1 + (d.getDate() - .5) / new Date(d.getFullYear(), m + 1, 0).getDate()) / (a + b - 1); return v === n ? .5 : misch(v, n, q); }
function kleid(id, f, d, i = 0) {
  const w = f === "w" && IDX?.[id + "-w"], n = id + (w ? "-w" : "");
  for (const [k, wer, j] of ART[id].kl || []) { const b = IDX?.[n + "-" + k] ? n + "-" + k : !wer && IDX?.[id + "-" + k] ? id + "-" + k : ""; if (b && (!wer || wer === (w ? "w" : "m"))) { const a = anteil(j, d); if (a > 0 && wurf(id, k, f, i)() < a) return b; } }
  return n;
}

/* ---------- Tageslauf ---------- */
const PH = ["daemmerung", "morgen", "tag", "abend", "nacht"];
function phase(ms) { if (!Szene.E.zeit) return 2; const s = Szene.sonne(new Date(ms)); return s.hoehe < -5 ? 4 : s.hoehe < 2.5 ? 0 : s.h < 10.5 ? 1 : s.unter - s.h > 3.2 ? 2 : 3; }
const tag = ms => { const d = new Date(ms); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
/* Wie gern eine Art heute hier ist. Zugvögel kommen im Monat nacheinander an, jede Art an ihrem Tag */
function gern(id, ms, ort) {
  const A = ART[id], J = st.meer && A.kj || st.alpen && A.aj || A.j, d = new Date(ms), m = d.getMonth(), spaet = Math.floor(wurf(d.getFullYear(), id)() * 12), v = new Date(ms - spaet * 864e5).getMonth(), j = +J[m], jv = +J[v]; if (!j || !jv) return 0;
  if (st.schilf) return (j + jv) / 2 * (imSchilf(id)?.[0] || 0) * [1, .3, .12][A.selten || 0];
  if (st.meer) return A.ku ? (j + jv) / 2 * (KUESTE[ort] || KUESTE.b)(A.ku) * [0, 1, .45, .07][A.ks] : 0;
  if (st.fluss) return (j + jv) / 2 * (amFluss(id)?.[0] || 0) * [1, .3, .12][A.fs ?? A.selten ?? 0];
  return (j + jv) / 2 * +(A.r[st.alpen ? 3 : st.wald ? 2 : st.wiese ? 1 : 0] || 0) * [1, .3, .12][(st.alpen ? A.as : null) ?? A.selten ?? 0];
}
/* An der Küste zählt je Ort eine andere Stelle von ku (Meer, Spülsaum, Strand, Düne, Salzwiese, Himmel). s Strand und Watt, v Salzwiese vorn links, z Dünenzaun, p Buhne */
const KUESTE = { w: k => +k[0], s: k => Math.max(k[1], k[2]), v: k => +k[4], z: k => +k[3], t: k => +k[3], a: k => +k[3], p: k => Math.max(k[0], k[1]), l: k => +k[5], b: k => Math.max(...k) };
const imSchilf = id => ART[id].sf ? [+ART[id].r[5] || 0, ART[id].sf] : SCHILF[id];
/* Fluss: [wie gern 0 bis 3, Platzarten], Plätze in js/szene-fluss-voegel.js */
const amFluss = id => ART[id].fl && [+ART[id].r[4] || 0, [].concat(ART[id].fl).join(" ")];
/* Bis die Daten sf tragen: [wie gern 0 bis 3, Platzarten] */
const SCHILF = Object.fromEntries("blaesshuhn 3 wasser gasse bucht|teichhuhn 3 bucht gasse|stockente 3 wasser gasse bucht|krickente 2 bucht gasse|schnatterente 2 wasser gasse|knaekente 1.4 bucht gasse|loeffelente 1.4 wasser bucht|reiherente 1.2 wasser|tafelente 1.2 wasser|haubentaucher 2 wasser|zwergtaucher 2 bucht gasse|graugans 1.6 wasser|hoeckerschwan 1.4 wasser|blaukehlchen 2.4 halm rispe knick totholz|rohrammer 3 rispe halm knick|bartmeise 2.4 halm rispe knick|teichrohrsaenger 3 halm|schilfrohrsaenger 2 halm rispe|drosselrohrsaenger 1.4 halm rispe|rohrschwirl 1.2 halm rispe|beutelmeise 1.2 rispe halm|eisvogel 1.4 knick totholz|bachstelze 1 totholz|rohrweihe 2.4 luft|rauchschwalbe 1.6 luft|uferschwalbe 1.6 luft|graureiher 1 luft|star 1 luft|graugans 1.6 wasser luft|lachmoewe 1 luft".split("|").map(z => { const [i, g, ...o] = z.split(" "); return [i, [+g * 3, o]]; }));
const PLATZ = { w: /wasser|gasse|bucht/, h: /halm|rispe|knick/, z: /totholz/, l: /luft/, t: /rispe/ };
/* In den Bergen sagt al, wo eine Art hingehört (Platzarten der Landschaft). z Felsen, q Wipfel und Latschen, k Felswand (dort klettert nur der Mauerläufer), b Matte samt Geröll, Schnee und Ufer */
const ALMORT = { b: /matte|geroell|schnee|ufer/, z: /fels|geroell/, q: /wipfel|latsche/, k: /wand/, l: /luft/ };
const hier = (id, ort) => !IDX?.[id] ? false : st.fluss ? !!window.SzFlussVoegel?.hier(id, ort, amFluss(id)?.[1], IDX[id].f) : st.schilf ? !!(PLATZ[ort] && imSchilf(id)?.[1].some(o => PLATZ[ort].test(o))) && (ort !== "z" || !!IDX[id].f.s0) && (ort !== "l" || ART[id].o.includes("l")) : st.alpen && ALMORT[ort] ? ALMORT[ort].test(ART[id].al || "") && (ort !== "k" || id === "mauerlaeufer") : st.meer && ort === "s" ? !!IDX[id].f.s0 && !/schwalbe|kormoran|haenfling/.test(id) : st.meer && ort === "v" ? !!IDX[id].f.s0 && !/moewe|seeadler|schwalbe|haenfling|weihe|eule|(eider|stock|pfeif)ente|sandregen|seeregen/.test(id) : ART[id].o.includes(ort);
/* Besetzung des Tages für einen Ort: wenige Arten, jeden Tag andere */
const besetzung = (ms, ort, n, nacht) => { const t = tag(ms); return Object.keys(ART).filter(i => hier(i, ort) && (nacht ? +ART[i].h[4] > 1 : true)).map(i => { const g = gern(i, ms, ort); return [i, g ? wurf(t, ort, i)() ** (1 / g ** 1.1) : 0]; }).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]); };
function waehle(r, ms, ort, n) { const p = phase(ms), l = besetzung(ms, ort, n, p === 4).map(i => [i, (+ART[i].h[p]) ** 1.4]).filter(x => x[1]); let s = l.reduce((a, x) => a + x[1], 0) * r(); for (const [i, g] of l) if ((s -= g) <= 0) return i; return null; }

/* ---------- Orte ---------- */
const tiefe = y => { if (st.fluss) return SzFlussVoegel.mass(st, y); if (st.schilf) return SzGrund.schilf.mass(st, y); const f = Math.min(1, Math.max(st.alpen ? st.held ? -.5 : -.33 : 0, (y - st.wl) / (st.hoch - st.wl))); return st.held ? (.38 + .6 * f) * (st.handy ? .74 : 1) : (.28 + .7 * f) * Math.max(1, st.s) ** .6; }, nahM = () => st.handy ? .88 : 1.02;
/* freies Wasser bei Höhe y: von, bis */
const SCHILFMASS = () => SzGrund.schilf.GROSS(st);
const freiesWasser = y => { if (st.fluss) return SzFlussVoegel.gasse(st, y); if (st.schilf) return SzGrund.schilf.gasse(st, y); const B = st.breit; let a = .5, b = .5; while (a > 0 && st.ufer(a * B) > y + 8) a -= .01; while (b < 1 && st.ufer(b * B) > y + 8) b += .01; return [a * B, b * B]; };
let pfaehle = [], ast = null;
const frei = e => e && e.isConnected && e.offsetWidth > 0 && !document.body.classList.contains("st-bearb");
/* Sitzplätze: je Platz p() → { x, y } in Szenenkoordinaten oder null, wenn es ihn nicht mehr gibt */
const wieder = e => { const q = e.matches(".st-such") ? ".st-such" : e.matches(".st-app img") ? ".st-app img" : ".stw", i = $$(q).indexOf(e); return () => e.isConnected ? e : e = $$(q)[i] || e; };   // nach dem Neuaufbau der Seite dasselbe Fach
function domPlatz(el, u) { const da = wieder(el); return { art: "t", el: da, m: () => nahM(), p: () => { const e = da(); if (!frei(e)) return null; const b = e.getBoundingClientRect(), x = b.left + b.width * u, o = b.top + (st.held ? scrollY : 0); if (o < 30) return null; return { x, y: o + (Szene.kante?.(e, b.width * u) || 0) + 1, fest: true }; } }; }
function plaetze(ort) {
  if (st.fluss && ort !== "t") return window.SzFlussVoegel?.plaetze(st, ort) || [];
  if (st.schilf && (ort === "h" || ort === "z")) { const zu = $$(".st-akt,.st-app,.stw").filter(frei).map(e => { const b = e.getBoundingClientRect(), w = st.held ? scrollY : 0; return { left: b.left, right: b.right, top: b.top + w, bottom: b.bottom + w }; });
    return (window.SzSchilf?.plaetze(st, zu) || []).filter(p => (p.art === "totholz") === (ort === "z")).map(q => ({ ...q, art: ort, sorte: q.art, lang: q.m * q.L, m: () => q.m / 127 * SCHILFMASS(), p: () => q.nr === undefined ? { x: q.x, y: q.y } : denkt ? SzSchilf.punkt(q.nr, q.u, 0, true) : SzSchilf.punkt(q.nr, q.u, SzSchilf.jetzt()) })); }
  if (st.schilf && ort !== "t") return [];
  if (ort === "t") { const l = [], such = document.querySelector(".st-such"), app = $$(".st-app img").filter(frei), o = app[0]?.getBoundingClientRect().top; if (frei(such)) for (const u of [.09, .9, .16, .82]) l.push(domPlatz(such, u)); app.filter(e => Math.abs(e.getBoundingClientRect().top - o) < 8).forEach((e, i) => l.splice(1 + i * 2, 0, domPlatz(e, i % 2 ? .64 : .36))); if (!st.handy) $$(".stw").filter(frei).slice(0, 3).forEach(e => l.push(domPlatz(e, .85))); const deko = $$(".st-seite .sz-fest,.st-such .sz-fest,.st-app .sz-fest").map(e => e.getBoundingClientRect()), w = st.held ? scrollY : 0; return l.filter(p => { const o = p.p(); return o && !deko.some(b => o.x > b.left - 26 && o.x < b.right + 26 && o.y - w > b.top - 30 && o.y - w < b.bottom + 34); }); }
  if (ort === "k" && st.wald) { const b = st.lichtung.kletterbaum, H = window.SzHoehle?.plaetze(st) || []; return H.concat(st.handy || st.breit < 1080 ? [] : [.34, .46, .56].map(h => ({ art: "k", m: () => tiefe(b.y) * 1.25, p: () => ({ x: b.x + 1, y: b.y - b.oben * h }) }))); }   // am Spechtbaum vorn, solange dort niemand baut oder brütet, und an der Kiefer
  if (st.alpen) {
    const p = (art, L, k = 1) => L.map(s => ({ art, m: () => s.m * k, p: () => ({ x: s.x, y: s.y + 1 }) }));
    if (ort === "z") return p("z", [...st.steine].sort((a, b) => b.m - a.m)); if (ort === "q") return p("a", [...st.wipfel, ...st.latschen]);
    if (ort === "k") return st.absaetze.slice(-3).map(s => ({ art: "k", m: () => s.m * 1.1, p: () => ({ x: s.x, y: s.y + 46 * s.m }) }));   // Felswand unter den oberen Absätzen
  }
  if (ort === "k") { const app = $$(".st-app img").filter(frei), l = app.filter((e, i) => !i || e.getBoundingClientRect().top - app[i - 1].getBoundingClientRect().top > 20 || !st.handy && i % 2); return l.map(wieder).map(da => ({ art: "k", el: da, m: () => nahM() * (st.handy ? .72 : .8), p: () => { const e = da(); if (!frei(e)) return null; const b = e.getBoundingClientRect(); return { x: b.left + 1, y: b.top + b.height * .42 + (st.held ? scrollY : 0), fest: true }; } })); }
  if (ort === "z" && st.wald) return st.sitze.map(s => ({ art: "z", m: () => tiefe(Math.min(s.y + 14 * st.s, st.hoch)), p: () => ({ x: s.x, y: s.y + 1 }) }));   // Stubben und liegender Stamm
  if (ort === "z") return st.sitze.filter(s => s.art === "pfosten").map(s => ({ art: "z", m: () => (st.handy ? .46 : .7) * st.s ** .5, p: () => ({ x: s.x + s.h * s.neig, y: s.y + 1 }) }));
  if (ort === "p") return pfaehle.map(s => ({ art: "p", m: () => tiefe(s.fuss) * (st.meer ? .8 : 1.12), p: () => ({ x: s.x + s.neig * s.h, y: s.y + 1 }) }));
  if (ort === "a") return ast ? ast.sitze.map((_, i) => ({ art: "a", m: () => nahM() * (st.handy ? .92 : 1), p: () => astPunkt(i) })) : [];
  return [];
}

/* ---------- Bausteine einer Bewegung ----------
   Ein Vogel (m) hat eine Kette aus Stücken { d Dauer, z(u) → Lage, fx: Ringe und Spritzer }. Lage: x, y, fr Bild, vor/mi Überblendung, re Blick nach rechts, rot, s Maß, nass, sink, weg */
let seit = 0;   // Beginn des Stücks, das gerade gerechnet wird: So läuft das Schaukeln über alle Stücke hinweg weiter
const stueck = (m, d, z, fx) => { const a = m.t; m.S.push({ a, d, z: u => { seit = a; return z(u); }, fx }); m.t += d; };
const hat = (m, f) => !!m.b.F[f];
/* Körpermitte über dem Fuß oder der Wasserlinie, damit Flug und Sitzen ineinandergehen */
const mitte = (m, s) => { const f = m.b.F[m.nass ? "w0" : "s0"] || m.b.F.f8; return (f[5] - f[3] * (m.nass ? .62 : .5)) * mass(m, s); };
/* Ganz Kleines in der Ferne bleibt als Vogel erkennbar (nie unter 6 Bildpunkte) */
const mass = (m, s) => Math.hypot(s * laenge(m.id), 6) / m.b.L / m.b.q;
/* ---- Von Haltung zu Haltung ----
   Zu vielen Bildern gibt es Zwischenbilder „ziel~1 … ziel~n“ ab dem Ausgangsbild b.V[ziel]. gang() reiht alles auf, was zwischen zwei Haltungen liegt,
   beim Umdrehen über die Ansicht von vorn, und schau() zeigt daraus das Bild an der Stelle q (0..1).
   Überblendet wird nur, wo es keine Zwischenbilder gibt, sonst sähe man kurz zwei Köpfe. Vögel ab 60 cm haben 1,8-mal so viele Bilder für dieselbe Dauer */
const SCHRITT = m => m.takt ||= klemm(.02 + ART[m.id].cm * .00062, .028, .08);
function strecke(b, f) { const L = [f]; let [z, i] = f.split("~"); if (i) { for (let k = i - 1; k > 0; k--) L.push(z + "~" + k); if (!b.V[z]) return L; L.push(z = b.V[z]); } while (b.V[z]) { let n = 0; while (b.F[z + "~" + (n + 1)]) n++; for (; n > 0; n--) L.push(z + "~" + n); L.push(z = b.V[z]); } return L; }
function gang(b, von, nach, r0 = true, r1 = r0) {
  const k = [von, nach, r0, r1].join(), G = b.G ||= new Map(); let W = G.get(k); if (W) return W;
  if (r0 !== r1) { const v = b.F.s9 && !/^[wgty]/.test(von) ? "s9" : b.F.w8 && /^[wgty]/.test(von) ? "w8" : ""; W = v ? [...gang(b, von, v, r0), ...gang(b, v, nach, r1).slice(1)] : [[von, r0], [nach, r1]]; }
  else { const A = strecke(b, von), B = strecke(b, nach), i = A.findIndex(f => B.includes(f)); W = (i < 0 ? [von, nach] : [...A.slice(0, i + 1), ...B.slice(0, B.indexOf(A[i])).reverse()]).filter(f => b.F[f]).map(f => [f, r0]); if (!W.length) W = [[nach, r0]]; }
  G.set(k, W); return W;
}
function schau(W, q) { const p = klemm(q) * (W.length - 1), i = Math.min(W.length - 1, Math.ceil(p)), f = W[i], v = W[i - 1], w = W.length > 2 ? 1 : p - i + 1; return { fr: f[0], re: f[1], vor: v && w < 1 && v[1] === f[1] ? v[0] : null, mi: v ? w : 1 }; }
const sanft = q => q * q * (3 - 2 * q);
/* Abfolge von Haltungen: [[ab, bild, re, tempo], …], tempo 2 = halb so schnell. Eine Bewegung ist immer fertig, bevor die nächste beginnt */
function posen(m, L, tempo = 1) {
  const b = m.b, S = SCHRITT(m) / (b.F["s1~5"] || b.F["w1~5"] ? 1.8 : 1); for (const l of L) if (!b.F[l[1]]) l[1] = l[1].split("~")[0]; const D = L.map(([a, fr, re, t = tempo], i) => { if (!i) return 0; const W = gang(b, L[i - 1][1], fr, true, (L[i - 1][2] ?? true) === (re ?? true)); return Math.min(W.length < 3 ? Math.max(.07, SCHRITT(m) * 1.6) * Math.min(t, 1.6) : (W.length - 1) * S * t, ((L[i + 1]?.[0] ?? 1e9) - a) * .92); });
  return (u, re) => { let i = 0; while (i < L.length - 1 && L[i + 1][0] <= u) i++; const [a, fr, r = re] = L[i], v = L[i - 1], q = v ? (u - a) / D[i] : 1; if (q < 1) return schau(gang(b, v[1], fr, v[2] ?? re, r), sanft(q));
    if (fr === "s6" || fr === "w5") { const w = u - a - D[i], n = Math.sin(w * 1.9) > -.35 ? Math.abs(Math.sin(w * 7.5)) : 0, W = strecke(b, fr); if (W[1] && n > .02) return schau([[fr, r], [W[1], r]], n); }   // knabbert am Gefieder
    return { fr, re: r, vor: null, mi: 1 }; };
}
/* Aufplustern und schütteln: Gefieder langsam heben, kurz und schnell schütteln, wieder anlegen. Beginnt und endet mit dem Grundbild g, gibt die Dauer zurück */
function plustere(m, r, L, t, re, g = "s0") {
  const [a, b, c] = g === "w0" ? ["w11", "w12", "w13"] : ["p1", "p2", "p3"], S = SCHRITT(m), t0 = t; if (!hat(m, a)) return 0; L.push([t, a, re, 3.4]); t += S * 14 + zw(r, .5, 1.4);
  const n = 3 + Math.floor(r() * 3); for (let i = 0; i < n; i++) { L.push([t, i % 2 ? c : b, re, .7]); t += S * 3.2; } L.push([t, a, re, .8]); t += zw(r, .4, 1.1); L.push([t, g, re, 3]); return t + S * 13 - t0;
}
/* Ein Stück an Ort und Stelle: wo(u) → Lage ohne Bild */
const zeige = (m, W, d, wo) => stueck(m, d, u => ({ ...wo(u), ...schau(W, sanft(klemm(u / d))) }));
/* Nach der Landung die Flügel anlegen, vor dem Abflug öffnen */
function falte(m, auf, wo) { const A = m.fisch && hat(m, "A1") ? "A" : "a", s0 = m.fisch && hat(m, "y0") ? "y0" : "s0"; if (!hat(m, "a1")) return; const W = [[s0, m.re], [A + 1, m.re], [A + 2, m.re], [A + 3, m.re]], d = SCHRITT(m) * (auf ? 3.4 : 4.6); stueck(m, d, u => { const o = wo(u); return o && { ...o, ...schau(auf ? W : [...W].reverse(), u / d) }; }); }
/* Auf der Stelle umdrehen */
function wende(m, re, wo) { if (m.re === re) return; const W = gang(m.b, "s0", "s0", m.re, re), d = W.length > 3 ? Math.min((W.length - 1) * SCHRITT(m) * 1.1, .8 + ART[m.id].cm * .009) : .12; stueck(m, d, u => { const o = wo(u); return o && { ...o, ...schau(W, sanft(klemm(u / d))) }; }); m.re = re; }
const amPlatz = (m, P) => () => { const o = P.p(); return o ? { x: o.x, y: o.y, s: P.m() * m.g, sitzt: true, fest: o.fest, halt: P } : null; };
const TIEF = id => ART[id].cm > 60 ? 9 : ART[id].cm > 35 ? 5 : 1.6;   // so weit stehen die Beine im Wasser
const amBoden = (m, wat) => { const { x, y, s } = m; return () => ({ x, y, s, boden: !wat, wat: wat ? TIEF(m.id) * s : 0 }); };
/* Flügelschlag: groß langsam, klein schnell, dazwischen Gleiten nach Art des Vogels */
const takt = id => { const A = ART[id], f = 9 / Math.sqrt(A.sw / 10); return A.g === "enten" ? Math.min(9, f * 2.4) : /^(blaesshuhn|teichhuhn|sterntaucher)$|taucher$|gans$/.test(id) ? f * 1.5 : f; };
const GLEIT = { bartgeier: .7, alpendohle: .45, alpensegler: .55, felsenschwalbe: .45, maeusebussard: .5, rotmilan: .55, schwarzmilan: .55, seeadler: .35, fischadler: .35, turmfalke: .3, sperber: .45, lachmoewe: .3, weissstorch: .5, kranich: .12, rabenkraehe: .15, rauchschwalbe: .35, mehlschwalbe: .4, mauersegler: .55, elster: .3, waldkauz: .45, schleiereule: .4, baumfalke: .35, wanderfalke: .35, habicht: .45, rohrweihe: .5, kornweihe: .5, steinadler: .6, uhu: .45, waldohreule: .45, sumpfohreule: .4, steinkauz: .2, silbermoewe: .45, heringsmoewe: .45, mantelmoewe: .5, sturmmoewe: .35, basstoelpel: .5, schwarzstorch: .5, loeffler: .3, kolkrabe: .35, nebelkraehe: .15, saatkraehe: .15, dohle: .15, uferschwalbe: .4, bienenfresser: .4 };
const schlagbild = (m, p) => { const F = m.fisch && hat(m, "F0") ? "F" : "f"; p -= Math.floor(p); if (!hat(m, "f0h")) return F + Math.floor(p * 8); const i = Math.floor(p * 16); return F + (i >> 1) + (i & 1 ? "h" : ""); };
function fluegel(m, u, kraft) {
  const id = m.id, g = GLEIT[id], klein = ART[id].cm < 27 && !g && ART[id].g !== "enten", t = u * takt(id) + m.ph; if (kraft) return [schlagbild(m, u * takt(id) * 1.25 + .125), 0];   // beginnt und endet mit hohen Flügeln
  if (klein) { const p = (u * 1.25 + m.ph) % 1, bog = Math.sin(p * TAU) * 5; return [p < .56 ? schlagbild(m, t) : schlagbild(m, .25), bog]; }          // Bogenflug
  if (g) { const p = (u / (m.gz ||= 2.6 + m.ph * 2) + m.ph * 7) % 1; if (p < g) return ["f8", 0]; } return [schlagbild(m, t), 0];
}
/* Flug von A nach B (Punkte oder Funktionen). an: Landung, ab: Start, wasser: flach übers Wasser */
function flug(m, A, B, o = {}) {
  const pa = typeof A === "function" ? A : () => A, pb = typeof B === "function" ? B : () => B, a0 = pa(), b0 = pb(); if (!a0 || !b0) return false; const re = b0.x > a0.x, L = Math.hypot(b0.x - a0.x, b0.y - a0.y), v = o.v || (ART[m.id].cm < 27 ? 250 : 190) * (st.handy ? .72 : 1) * klemm((o.s0 || 1) + .25, .55, 1.1), d = Math.max(.7, L / v), sa = o.s0 ?? 1, sb = o.s1 ?? 1, hoch = o.hoch ?? 0;
  const weg = q => { const a = pa() || a0, b = pb() || (o.b = o.b || b0), w = b.x - a.x, h = b.y - a.y, ya = a.y - (o.vonMitte ? mitte(m, sa) : 0), yb = b.y - (o.zuMitte ? mitte(m, sb) : 0), c1x = a.x + w * (o.ab ? .22 : .34), c1y = o.ab ? ya - Math.abs(w) * .05 - 14 : ya + h * .12 - hoch, c2x = b.x - w * (o.wasser ? .3 : .2), c2y = o.wasser ? yb - Math.min(90, L * .12) : o.an ? yb + (h > 0 ? -Math.min(34, h * .3) : 16) : yb - h * .1 - hoch, i = 1 - q; return { x: i * i * i * a.x + 3 * i * i * q * c1x + 3 * i * q * q * c2x + q * q * q * b.x, y: i * i * i * ya + 3 * i * i * q * c1y + 3 * i * q * q * c2y + q * q * q * yb }; };
  const lauf = q => { if (o.ab && !o.an) return q * q * .4 + q * .6; if (o.an) { const e = 1 - (1 - q) ** 1.7; return misch(q, e, .8); } return q; };
  stueck(m, d, u => { const q = lauf(klemm(u / d)), p = weg(q), n = weg(Math.min(1, q + .012)), dx = n.x - p.x, dy = n.y - p.y, rest = d - u, br = o.an && rest < .45 ? 1 - rest / .45 : 0, landet = br > 0 || o.wasser && rest < .8, [fr, bog] = fluegel(m, landet ? u - d : u, o.ab && u < 1 || landet); return { x: p.x, y: p.y + bog * (1 - br) * klemm(rest) * klemm(u), fr: o.wasser && rest < 1.5 && rest > .7 ? "f8" : fr, re, rot: klemm(Math.atan2(dy, Math.abs(dx) + .001), -.5, .42) * .75 - br * .42, s: misch(sa, sb, q), luft: true }; }, o.fx); return true;
}
/* Flug über Stützpunkte { x, y, s }: s ist das Maß, kleiner heißt weiter weg. In der Kurve wendet der Vogel in die Tiefe hinein und erscheint dabei schmal (eng).
   von, nach: Sitzplätze, die sich noch bewegen können · ab Abflug, an Landung, wasser flach über dem Wasser aus */
const RAUM = 330;
function bogen(m, P, o = {}) {
  const v = (o.v || (ART[m.id].cm < 27 ? 230 : 200)) * (st.handy ? .8 : 1), N = 16, K = [], g = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
  for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = i ? 1 : 0; j <= N; j++) { const t = j / N; K.push({ x: g(a.x, b.x, c.x, d.x, t), y: g(a.y, b.y, c.y, d.y, t), s: Math.max(.08, g(a.s, b.s, c.s, d.s, t)) }); } }
  let weit = 0; K.forEach((k, i) => { if (!i) return void (k.w = 0); const a = K[i - 1], q = (a.s + k.s) / 2; k.dx = (k.x - a.x) / q; k.dz = RAUM * (1 / k.s - 1 / a.s); k.w = weit += Math.hypot(k.dx, (k.y - a.y) / q, k.dz); });
  let t = 0; K[0].t = 0; for (let i = 1; i < K.length; i++) { const a = K[i - 1], w = (a.w + K[i].w) / 2, z = (o.ab ? 1 + .9 * (1 - klemm(w / 90)) : 1) * (o.an ? 1 + 1.1 * (1 - klemm((weit - w) / 110)) : 1); K[i].t = t += (K[i].w - a.w) / v * z; }
  K[0].dx = K[1].dx; K[0].dz = K[1].dz; for (let i = 0; i < K.length; i++) { let x = 0, z = 0; for (let j = Math.max(0, i - 3); j <= Math.min(K.length - 1, i + 3); j++) { x += K[j].dx; z += K[j].dz; } const h = Math.hypot(x, z) || 1; K[i].c = x / h; K[i].h = z / h; }
  /* Blickrichtung über die Zeit (0 rechts, 90 Grad weg, 180 links): Kehren dauern, auch wenn die Bahn eng ist, und Anfang und Ende stehen zur Seite, denn dort schließen Sitzen und Schwimmen an */
  const G = [], g0 = t, R = 30, mg = Math.max(2, Math.ceil(t * R)), W = Math.round((ART[m.id].cm < 27 ? .26 : .4) * R); { let w = Math.atan2(K[0].h, K[0].c), i = 1; const S = [0], roh = []; K[0].w = w; for (let j = 1; j < K.length; j++) { const a = K[j - 1], b = K[j]; b.w = w += Math.atan2(b.h * a.c - b.c * a.h, a.c * b.c + a.h * b.h); }
    for (let j = 0; j <= mg; j++) { const x = j / mg * g0; while (i < K.length - 1 && K[i].t < x) i++; roh.push(misch(K[i - 1].w, K[i].w, klemm((x - K[i - 1].t) / (K[i].t - K[i - 1].t || 1)))); S.push(S[j] + roh[j]); }
    const seite = v => Math.round(v / Math.PI) * Math.PI, v0 = seite(roh[0]), v1 = seite(roh[mg]); for (let j = 0; j <= mg; j++) { const n = Math.min(W, j, mg - j), v = (S[j + n + 1] - S[j - n]) / (2 * n + 1), x = Math.min(.5, g0 / 2) * R; G.push(misch(v1, misch(v0, v, weich(0, x, j)), weich(0, x, mg - j))); } }
  const blick = u => { const x = klemm(u / g0) * mg, i = Math.min(mg - 1, Math.floor(x)); return misch(G[i], G[i + 1], x - i); }, dreht = u => { const a = Math.max(0, u - .1), b = Math.min(g0, u + .1); return (blick(b) - blick(a)) / (b - a || 1); };   // Drehrate: Wer nach links kreist, legt sich nach links
  (m.kurven ||= []).push(m.t);
  const d = t, a0 = P[0], b0 = P.at(-1), hol = (f, z, mit) => { const q = f?.(); return q ? { x: q.x - z.x, y: q.y - mit - z.y } : { x: 0, y: 0 }; }, m0 = o.von ? mitte(m, a0.s) : 0, m1 = o.nach ? mitte(m, b0.s) : 0;
  stueck(m, d, u => { let i = 1; while (i < K.length - 1 && K[i].t < u) i++; const a = K[i - 1], b = K[i], q = klemm((u - a.t) / (b.t - a.t || 1)), w = d - u, bl = blick(u), e = Math.cos(bl), h = Math.sin(bl), n = Math.abs(e), br = o.an && w < .45 ? 1 - w / .45 : 0, landet = br > 0 || o.wasser && w < .8, [fr, bog] = fluegel(m, landet ? u - d : u, o.ab && u < 1 || landet), A = u < .6 ? hol(o.von, a0, m0) : { x: 0, y: 0 }, E = w < 1.2 ? hol(o.nach, b0, m1) : { x: 0, y: 0 }, fa = 1 - klemm(u / .6), fe = 1 - klemm(w / 1.2);
    return { x: misch(a.x, b.x, q) + A.x * fa + E.x * fe, y: misch(a.y, b.y, q) + bog * (1 - br) * klemm(w) * klemm(u) + A.y * fa + E.y * fe, fr: o.wasser && w < 1.5 && w > .7 ? "f8" : fr, re: e > 0, eng: Math.max(.6, n), gier: Math.atan2(h, n) / Math.PI * 180, rot: klemm(Math.atan2(b.y - a.y, Math.abs(b.x - a.x) + 1.2), -.5, .42) * .7 * weich(.2, .8, n) - br * .42, neig: -klemm(dreht(u) * .3, -.55, .55) * h, s: misch(a.s, b.s, q), luft: true }; }); return d;
}
const rand = (r, re, y0, y1) => ({ x: re ? -70 : st.breit + 70, y: zw(r, y0, y1) });

/* ---------- Wasser ---------- */
function ringe(m, a, x, y, g, n = 1) { for (let i = 0; i < n; i++) m.fx.push({ a: a + i * .28, x, y, g, d: 2.4 }); }
function spritz(m, a, x, y, g) { m.fx.push({ a, x, y, g, d: .7, tr: 1 }); ringe(m, a, x, y, g, 2); }
const SCHWIMM = (m, u) => Math.sin((seit + u) * 1.7 + m.ph * 9) * .5;
function ruheBild(m, r, d, nachts) {
  const L = [[0, "w0"]]; let t = zw(r, .4, 2.2); if (nachts || m.muede && d > 9) { if (d - t > 4) L.push([t, "w4"], [d - 1.4, "w0"]); return posen(m, L, 2.6); }   // immer erst aufwachen, das nächste Stück beginnt mit w0
  while (t < d - .7) { const z = r(), f = z < .26 ? "w1" : z < .46 ? "w2" : z < .6 ? "w3" : z < .74 ? "w5" : z < .78 && hat(m, "w10") ? "w10" : z < .84 && d - t > 6 && hat(m, "w11") ? "w11" : "w0"; if (f === "w11") { t += plustere(m, r, L, t, undefined, "w0"); continue; } if (f === "w10") { L.push([t, "w3"]); const z = SCHRITT(m) * 5; t += .3; L.push([t, "w10", , .8]); for (let i = 0; i < 4; i++) t += i ? z * .55 : z * 1.1, L.push([t, i % 2 ? "w10" : "w10~2", , .8]); t += z * .7; L.push([t, "w0"]); t += .4; } else L.push([t, f]); t += f === "w5" ? zw(r, 2.4, 5) : zw(r, .8, 3.4); } L.push([Math.max(t, d - .4), "w0"]); return posen(m, L.sort((a, b) => a[0] - b[0]));
}
function ruhe(m, r, d, nachts) { const p = ruheBild(m, r, d, nachts), { x, y, re } = m, s = m.s, a = m.t, treibt = u => (Math.sin((a + u) * .23 + m.ph * 5) - Math.sin(a * .23 + m.ph * 5)) * 1.5 * s; m.x += treibt(d); stueck(m, d, u => ({ x: x + treibt(u), y: y + SCHWIMM(m, u), ...p(u, re), s, nass: true })); }
function drehe(m, re) {
  if (m.re === re) return; const { x, y, s } = m, W = gang(m.b, "w0", "w0", m.re, re), d = 1.05; ringe(m, m.t + .3, x, y, .5);
  stueck(m, d, u => ({ x: x + (re ? 1 : -1) * u * u * 2 * s, y: y + SCHWIMM(m, u), ...schau(W, u / d), s, nass: true })); m.x = x + (re ? 1 : -1) * d * d * 2 * s; m.re = re;
}
function schwimme(m, r, zx, zy, v = 21) {
  const { x, y } = m, w = zx - x; if (Math.abs(w) < 5 * m.s) return; drehe(m, w > 0); const x0 = m.x, W = zx - x0, vv = v * (m.tempo || 1) * misch(.5, 1, m.s), d = Math.max(1.2, Math.abs(W) / vv + .8), s0 = m.s, s1 = tiefe(zy) * m.g, L = [[0, "w0"]]; let t = zw(r, 2, 6); while (t < d - 1.5) { L.push([t, aus(r, ["w1", "w2", "w3"])]); t += zw(r, .7, 2); L.push([t, "w0"]); t += zw(r, 3, 9); }
  const p = posen(m, L), re = m.re, e = Math.min(.45, 1.2 / d), lauf = q => { const f = 1 / (1 - e); return q < e ? f * q * q / (2 * e) : q > 1 - e ? 1 - f * (1 - q) ** 2 / (2 * e) : f * (q - e / 2); };
  stueck(m, d, u => { const q = lauf(klemm(u / d)); return { x: x0 + W * q, y: misch(y, zy, q) + SCHWIMM(m, u), ...p(u, re), s: misch(s0, s1, q), nass: true, zug: weich(0, 1.4, u) * weich(0, 1.4, d - u) }; }); m.x = zx; m.y = zy; m.s = s1;
}
/* Auffliegen vom Wasser: Tauchenten, Rallen, Kormoran, Gänse und Schwäne laufen mit Anlauf übers Wasser, Schwimmenten springen steil hoch */
const ANLAUF = m => hat(m, "t0") || ART[m.id].cm > 65;
function hebeAb(m, re, lauf = ANLAUF(m)) {
  drehe(m, re); const { x, y, s } = m, dir = re ? 1 : -1, M = mitte(m, s); if (hat(m, "w10")) zeige(m, gang(m.b, "w0", "w10", re), .34, u => ({ x, y: y + SCHWIMM(m, u), s, nass: true })); const a = m.t, n = ART[m.id].cm > 100 ? 2 : 1;
  if (lauf) { const L = 74 * s * n, D = .75 * n; for (let i = 0; i < 5 * n; i++) spritz(m, a + i * .13, x + dir * L * (i / 5 / n) ** 1.6, y, .55); stueck(m, D, u => { const w = u / D; return { x: x + dir * L * w ** 1.6, y: y - M - 13 * s * w * w, fr: fluegel(m, u, true)[0], re, rot: -.16 * w, s, luft: true }; }); return { x: x + dir * L, y: y - M - 13 * s }; }
  spritz(m, a, x, y, 1); spritz(m, a + .09, x - dir * 8 * s, y, .7); stueck(m, .55, u => { const w = u / .55; return { x: x + dir * 24 * s * w ** 1.4, y: y - M - 52 * s * w ** 1.25, fr: fluegel(m, u, true)[0], re, rot: -.5 * Math.sin(Math.min(1, w * 1.6) * Math.PI / 2), s, luft: true }; }); return { x: x + dir * 24 * s, y: y - M - 52 * s };
}
/* Wassern: mit den Füßen voran, ausgleiten, Flügel anlegen. Endet 44 Bildpunkte (mal Maß) weiter */
function gleiteAus(m, X, y, re, s) {
  const skid = 44 * s, dir = re ? 1 : -1, W = hat(m, "w10") ? gang(m.b, "w10", "w3", re) : [["w3", re]]; spritz(m, m.t, X, y, 1); ringe(m, m.t + .2, X + dir * skid * .5, y, 1, 2);
  stueck(m, 1.1, u => ({ x: X + dir * skid * (1 - (1 - u / 1.1) ** 2), y, ...schau(W, sanft(klemm((u - .22) / .6))), re, s, nass: true, zug: 1 - u / 1.1 })); m.x = X + dir * skid; m.y = y; m.s = s; m.re = re;
}
/* Auffliegen, eine Runde über dem See drehen und an anderer Stelle (zx, zy) wieder wassern. G: gemeinsame Würfe der Gruppe, i der wievielte */
function umsiedeln(m, zx, zy, G, i) {
  const B = st.breit, re = G.re, dir = re ? 1 : -1, s0 = m.s, s1 = tiefe(zy) * m.g, H = st.wl, off = (i % 2 ? 1 : -1) * Math.ceil(i / 2); if (i) ruhe(m, wurf(m.ph, "wartet"), .2 + i * .22); const p = hebeAb(m, re), k = (s0 + s1) / 2, L = laenge(m.id), X0 = zx + dir * 44 * s1, wende = klemm(Math.max(re ? p.x : B - p.x, re ? zx : B - zx) + G.weit * B, 0, B * 1.12), xw = (re ? wende : B - wende) - dir * i * L * .5 * k, oben = Math.max(st.held ? 90 : st.hoch * .1, rundenhoehe(G.hoch)) + off * L * .3 * k;
  const y1 = zy - mitte(m, s1); bogen(m, [{ ...p, s: s0 }, { x: misch(p.x, xw, .42), y: misch(p.y, oben, .62), s: misch(s0, k, .5) }, { x: xw, y: oben, s: k * .8 }, { x: misch(xw, X0, .22), y: oben - 6 * k, s: k * .62 }, { x: misch(xw, X0, .6), y: misch(oben, y1, .5), s: misch(k * .62, s1, .62) }, { x: X0 + dir * 60 * s1, y: y1 - 16 * s1, s: s1 * .97 }, { x: X0, y: y1, s: s1 }], { ab: true, an: true, wasser: true }); gleiteAus(m, X0, zy, !re, s1);
}
/* Baden: untertauchen, dass das Wasser über den Rücken läuft, dann aufrichten und die Flügel schlagen */
function bade(m, r) {
  const { x, y, re, s } = m, t = hat(m, "t0") ? "t0" : hat(m, "g0") ? "g0" : "w3", L = [[0, "w0"]], S = SCHRITT(m); let a = .3; for (let i = 2 + Math.floor(r() * 3); i-- > 0;) { L.push([a, t, , .8]); spritz(m, m.t + a + S * 4, x + (re ? 1 : -1) * 16 * s, y, .8); a += S * 5 + zw(r, .1, .3); L.push([a, "w0", , .8]); if (r() < .7) spritz(m, m.t + a + .1, x - (re ? 1 : -1) * 6 * s, y, .6); a += S * 5 + zw(r, .15, .5); }
  if (hat(m, "w10")) { L.push([a, "w10"]); a += S * 9; for (let i = 0; i < 5; i++) { L.push([a, i % 2 ? "w10" : "w10~2", , .7]); if (!(i % 2)) spritz(m, m.t + a, x + (r() - .5) * 20 * s, y, .5); a += S * 4; } } L.push([a, "w0"]); a += S * 9; L.push([a, "w5"]); a += S * 9 + zw(r, 1.5, 4); L.push([a, "w0"]); a += S * 9 + .2;
  const p = posen(m, L); stueck(m, a, u => ({ x, y: y + SCHWIMM(m, u), ...p(u, re), s, nass: true }));
}
function gruendle(m, r) { const { x, y, re, s } = m, d = zw(r, 2.4, 5.5); ringe(m, m.t + .1, x, y, .8, 2); ringe(m, m.t + d - .2, x, y, .8, 2); const p = posen(m, [[0, "w0"], [.02, "g1"], [d - .75, "w3"], [d - .2, "w0"]], .85); stueck(m, d, u => ({ x, y: y + SCHWIMM(m, u), ...p(u, re), rot: u > .5 && u < d - .75 ? Math.sin(u * 5.2 + m.ph) * .05 * klemm((u - .5) * 2) * klemm((d - .75 - u) * 4) : 0, s, nass: true })); }
function tauche(m, r, dx) {
  const { x, y, s } = m, re = m.re, h = m.b.F.t1[5] * mass(m, s) + 6, W = gang(m.b, "w0", "t1", re); spritz(m, m.t + .46, x + (re ? 8 : -8) * s, y, .7); stueck(m, .95, u => ({ x: x + (re ? 1 : -1) * 16 * s * Math.max(0, u - .36), y, ...schau(W, sanft(klemm(u / .64))), s, nass: true, sink: h * weich(.48, .95, u) }));
  stueck(m, zw(r, 4.5, 11), () => null); const [a, b] = freiesWasser(y); m.x = klemm(x + dx, a + 40, b - 40); const X = m.x, H = m.b.F.w0[5] * mass(m, s) + 3; ringe(m, m.t, X, y, .9, 3);
  const fang = hat(m, "y4") && r() < .45, fd = zw(r, 3.5, 6), p = posen(m, fang ? [[0, "y0"], [fd - 1.3, "y3"], [fd, "y4"], [fd + .3, "w3"], [fd + 1, "w0"]] : [[0, "w3"], [.55, "w0"]]);   // manchmal mit Fisch. Den hält er ein paar Sekunden, damit man ihn sieht und antippen kann
  stueck(m, fang ? fd + 1.4 : .95, u => ({ x: X, y: y + Math.sin(u * 9) * 2 * Math.max(0, 1 - u), ...p(u, re), s, nass: true, sink: H * (1 - weich(0, .34, u)) }));
}
const SCHREITER = { test: id => /reiher$/.test(id) || id !== "kormoran" && !!IDX?.[id]?.f.x2 };   // hat eigene Schrittbilder
/* Truppgröße aus den Daten (t), höchstens max */
const trupp = (r, id, max) => { const t = ART[id].t; return t ? klemm(Math.round(misch(t[0], Math.min(t[1], max), r() ** 1.3)), 1, max) : 1 + (r() < .4); };
const paarung = (r, id, n) => Array.from({ length: n }, (_, i) => ART[id].f ? i % 2 ? "w" : "m" : "");
function wasser(r, id, ms, dauer, k) {
  const d = new Date(ms), mo = d.getMonth() + 1, B = st.breit, F = st.fluss, wl = F ? F.horizont : st.wl, D = F ? st.wl - wl : st.hoch - st.wl, A = ART[id], nachts = phase(ms) === 4; let n = { kormoran: 1, hoeckerschwan: 2, zwergtaucher: 1 + (r() < .4), teichhuhn: 1 + (r() < .4), graugans: 2 + 2 * (r() < .4 && !st.handy), lachmoewe: 1 + (r() < .5), sterntaucher: 1, rothalstaucher: 1 + (r() < .4), singschwan: 2, silbermoewe: 1, heringsmoewe: 1, mantelmoewe: 1, sturmmoewe: 1 + (r() < .5) }[id] ?? (r() < .14 ? 1 : r() < .24 && !st.handy ? 4 : 2); if (k.klein || F) n = Math.min(n, F && SzFlussVoegel.eng(st) ? 1 : 2);
  const kueken = !F && id === "stockente" && mo > 4 && mo < 8 && r() < .5 ? 4 + Math.floor(r() * (st.handy ? 3 : 5)) : id === "blaesshuhn" && mo > 4 && mo < 8 && IDX["kueken-blaesshuhn"] && r() < .5 ? 2 + Math.floor(r() * 3) : 0, KB = id === "stockente" ? "kueken" : "kueken-" + id, KG = id === "stockente" ? .3 : .33;
  const huckepack = id === "haubentaucher" && mo > 4 && mo < 9 && IDX["kueken-haubentaucher"] && r() < .5 ? 1 + Math.floor(r() * 2.6) : 0, kl = kueken ? ["w"] : paarung(r, id, n);
  if (F && nachts) return null; const zone = F ? SzFlussVoegel.zone : st.schilf ? (/^(teich|zwerg|krick|knaek)/.test(id) ? (st.held ? [.36, .56] : [.42, .66]) : k.fern ? (st.held ? [.17, .28] : [.22, .36]) : (st.held ? [.30, .52] : [.40, .72])) : st.meer ? (st.held ? [.05, .10] : [.07, .17]) : st.held ? k.nah : k.zone, f0 = zw(r, ...zone), y = wl + D * f0, [w0, w1] = freiesWasser(y), g = 1, s = tiefe(y), wurfRe = r() < .5, plan = []; if (w1 - w0 < 80) return null;
  /* Wege der Gruppe: Ziel, Zeit. An der Küste liegt rechts der Strand: wer schwimmt, kommt und geht dort links */
  const lo = w0 + (F ? 38 : 50) * s, hi = F ? Math.max(lo + 20, w1 - (38 + (kl.length - 1) * 70) * s) : st.meer ? Math.max(lo + 30, freiesWasser(st.wl + D * (st.held ? .12 : .2))[1] - (60 + (kl.length > 1 ? 118 : 0) * laenge(id) / 81 + (kl.length - 1 >> 1) * 235 * laenge(id) / 81) * s) : w1 - (90 + kl.length * 30) * s, land = (r() < .55 || F) && !kueken && !huckepack && !nachts && hat({ b: IDX[kleid(id, kl[0], d)] && { F: IDX[kleid(id, kl[0], d)].f } }, "f0"), rechts = wurfRe || !!st.meer && !land, M = []; let zx = zw(r, misch(lo, hi, rechts ? .15 : .45), misch(lo, hi, rechts ? .55 : .85)); plan.push({ x: zx, y, p: zw(r, 9, 26) });
  for (let t = 60; t < dauer; t += 24) { const dx = zw(r, .12, .42) * (hi - lo) * (r() < .5 ? -1 : 1); zx = zx + dx > hi || zx + dx < lo ? zx - dx : zx + dx; zx = klemm(zx, lo, hi); plan.push({ x: zx, y: klemm(y + zw(r, -.09, .09) * D, wl + D * zone[0], wl + D * zone[1]), p: zw(r, 10, 34) }); }
  const zuFuss = (r() < .5 || F) && !nachts && land, weg = r() < .5 && !(st.meer && !land);
  const alle = kueken ? [...kl.map(f => ({ f })), ...Array.from({ length: kueken }, () => ({ k: 1 }))] : kl.map(f => ({ f }));
  /* Ein- bis zweimal fliegt die Gruppe auf und lässt sich woanders nieder, oft weiter hinten auf dem See */
  if (land && !F && !kueken && plan.length > 9) for (let i = Math.floor(zw(r, 2, 6)), n = 0; i < plan.length - 5 && n < 2; i += Math.floor(zw(r, 10, 22)), n++) {
    if (n && r() < .4) break; const fern = !n && !st.meer && r() < .72, yf = fern ? st.wl + D * (st.schilf ? zw(r, .13, .2) : zw(r, .06, .12)) : y, [a, b] = freiesWasser(yf), lo2 = st.meer ? lo : a + 70, hi2 = st.meer ? hi : b - 110; let x = zw(r, lo2, Math.max(lo2 + 10, hi2)); plan[i].flug = { re: r() < .5, weit: zw(r, .14, .3), hoch: r() };
    for (let j = i; j < plan.length; j++) { const s2 = tiefe(yf); if (j > i) { const dx = zw(r, 60, 240) * s2 * (r() < .5 ? -1 : 1); x = x + dx > hi2 || x + dx < lo2 ? x - dx : x + dx; } plan[j].x = klemm(x, lo2, Math.max(lo2, hi2)); plan[j].y = klemm(yf + zw(r, -.02, .02) * D, st.wl + D * .05, st.wl + D * Math.max(zone[1], .12)); }
  }
  const versatz = alle.map(() => [r() - .5, r() - .5]);
  alle.forEach((e, i) => {
    const q = wurf(id, ms, i), b = blatt(e.k ? KB : kleid(id, e.f, d, i)); if (!b) return; const m = { id, f: e.k ? "" : e.f, b, S: [], fx: [], t: 0, ph: q(), nass: true, g: e.k ? KG + q() * .03 : e.f === "w" ? .95 : 1, muede: nachts || q() < .16, tempo: e.k ? 1.12 : 1 }; if (e.k) m.kueken = true;
    /* Platz in der Gruppe: Paare nebeneinander, Küken als Kette dahinter */
    const reihe = i >> 1, ox = e.k ? 0 : (i % 2 ? 1 : 0) * (102 + q() * 16) * s * laenge(id) / 81 + reihe * 235 * s * laenge(id) / 81, oy = e.k ? 0 : ((i % 2 ? 1 : -.2) * 7 + reihe * 5 * (i % 2 ? -1 : 1)) * s, spaet = e.k ? .5 + i * .22 : i * zw(q, .5, 1.1);
    const ort = (P, vonRechts) => e.k ? { x: P.x + (vonRechts ? 1 : -1) * (44 + (i - 1) * 15 + versatz[i][0] * 9) * s, y: P.y + ((i % 3) - .8 + versatz[i][1] * .8) * 6.5 * s } : { x: F ? Math.min(P.x + ox, w1 - 20 * s) : P.x + ox, y: Math.min(P.y + oy, F ? wl + D * zone[1] : st.wl + D * (st.meer ? st.held ? .12 : .2 : .8)) };
    m.t = spaet; const P0 = plan[0], z0 = ort(P0, !rechts); m.y = z0.y; m.s = tiefe(m.y) * m.g; m.re = rechts;
    if (land) { const skid = 44 * m.s, X = z0.x - (rechts ? 1 : -1) * skid, sw = m.s; flug(m, rand(q, rechts, st.wl * .25, st.wl * .6), { x: X, y: m.y }, { s0: sw * .8, s1: sw, wasser: true, zuMitte: true, an: true }); const yy = m.y, re = m.re; gleiteAus(m, X, yy, re, sw); }
    else { m.x = (rechts ? -60 : B + 60) - (rechts ? 1 : -1) * (e.k ? (44 + i * 15) * s : ox * .4 + 10); schwimme(m, q, z0.x, z0.y, 24); }
    let soll = spaet + (land ? 14 : Math.abs(P0.x - (rechts ? 0 : B)) / 18 + 4);
    for (let w = 0; w < plan.length; w++) {
      const P = plan[w], ende = soll + P.p; let gier = 0;
      while (m.t < ende - 1) { const rest = ende - m.t, z = q(); if (m.kueken || huckepack && !i || nachts || m.muede && rest > 8 || rest < 6 || gier > 3) { ruhe(m, q, Math.min(rest, nachts ? 60 : 12), nachts || m.muede); continue; } gier++; if (hat(m, "t0") && z < .62) { tauche(m, q, zw(q, -70, 70) * s); ruhe(m, q, zw(q, 1.5, 4)); } else if (hat(m, "g0") && z < .5) { gruendle(m, q); ruhe(m, q, zw(q, 1, 3)); } else if (z > .95 && rest > 14 && m.nass) { bade(m, q); ruhe(m, q, zw(q, 1, 3)); } else ruhe(m, q, Math.min(rest, zw(q, 3, 9))); }
      const N = plan[w + 1]; if (!N || m.t > dauer - 75) break; const z = ort(N, N.x < P.x); if (N.flug) { const k = tiefe(N.y) / s; umsiedeln(m, N.x + ox * k, Math.min(N.y + oy * k, st.wl + D * .8), N.flug, i); N.fd ||= Math.max(4, m.t - ende); soll = ende + N.fd + 1; } else { schwimme(m, q, z.x, z.y); soll = ende + Math.abs(N.x - P.x) / 17 + 2; }
    }
    if (nachts) ruhe(m, q, Math.max(1, dauer - 60 - m.t), true);
    if (zuFuss || (weg && land)) { const { x, y, s: sw } = m, re = q() < 2 && weg; drehe(m, re); const p = hebeAb(m, re, true); flug(m, p, rand(q, !re, st.wl * .18, st.wl * .5), { s0: sw, s1: sw * .72, ab: true }); }
    else schwimme(m, q, weg ? B + 80 + i * 14 : -80 - i * 14, m.y, 26);
    M.push(m);
    /* Küken des Haubentauchers reiten auf dem Rücken: Sie hängen an der Lage des Altvogels */
    if (huckepack && !i) for (let j = 0; j < huckepack; j++) { const b = blatt("kueken-haubentaucher"), kk = { id, f: "", b, S: [], fx: [], t: 0, ph: q(), g: 1, kueken: true }; if (!b) break; const L = [[0, "w0"]]; for (let t = zw(q, 1, 5); t < m.t - 3; t += zw(q, 2, 9)) { L.push([t, aus(q, ["w1", "w2", "w3"])]); t += zw(q, .8, 3); L.push([t, "w0"]); } const p = posen(kk, L), g = .25 + q() * .02; stueck(kk, m.t, u => { const z = lage(m, u); if (!z?.nass || z.sink > 1) return null; const l = laenge(id) * z.s; let seite = 0; for (let i = -3; i < 4; i++) seite += (lage(m, Math.max(0, u + i * .16)) || z).re ? 1 / 7 : -1 / 7; return { x: z.x - seite * l * (.02 + j * .15), y: z.y - l * (.115 - j * .012), ...p(u, z.re), s: z.s * g, vorne: z.y - .5 - j * .1, nahe: -.02 - j * .01 }; }); M.push(kk); }
  });
  return M;
}

/* ---------- Sitzen, Hüpfen, Singen ---------- */
const KALT = new Set([11, 12, 1, 2]);   // bei Kälte plustern sich Vögel öfter auf
const SINGT = { 1: .3, 2: .6, 3: 1, 4: 1, 5: 1, 6: .9, 7: .5 };
function sitzBild(m, r, d, ms) {
  const L = [[0, "s0", m.re]], mo = new Date(ms).getMonth() + 1, ph = phase(ms), sing = hat(m, "s5") && r() < (SINGT[mo] || .06) * (ph === 1 || ph === 0 ? .9 : ph === 3 ? .6 : .4), wippt = hat(m, "x1") && ART[m.id].g === "sing" && ART[m.id].cm < 20; let re = m.re, t = .25;
  const wippe = () => { for (let i = 0; i < 3; i++) L.push([t, "x0", re], [t + .11, "x1", re]), t += .22; L.push([t, "s0", re]); t += .2; }; if (wippt) wippe();
  while (t < d - .5) {
    if (hat(m, "x5") && t < d - 9 && r() < .3) { const e = Math.min(d - 3, t + zw(r, 5, 14)); L.push([t, "x5", re, 2.6]); L.push([e, "s0", re, 2.4]); t = e + 2; continue; }   // Pfahlstellung der Zwergdommel
    const z = r(); if (sing && z < .55) { const e = Math.min(d - .5, t + zw(r, 1.6, 3.6)); while (t < e) { L.push([t, "s5", re]); t += zw(r, .16, .5); L.push([t, "s3", re]); t += zw(r, .08, .2); } }
    else if (wippt && z < .35) wippe(); else if (z < .14 && !/a|k/.test(m.nur || "")) { re = !re; L.push([t, "s0", re]); t += SCHRITT(m) * 8; }
    else if (z < .3) for (let i = 0; i < 2; i++) { L.push([t, "s4", re]); t += SCHRITT(m) * 4 + zw(r, .1, .3); L.push([t, i ? "s0" : "s4~1", re]); t += SCHRITT(m) * 4; } else if (z < .4 && d > 12) { L.push([t, "s6", re]); t += zw(r, 2, 4.5); L.push([t, "s0", re]); t += .3; } else if (z < (KALT.has(mo) ? .52 : .46) && d - t > 6 && hat(m, "p1")) t += plustere(m, r, L, t, re); else L.push([t, aus(r, ["s1", "s2", "s0", "s3", "s1", "s7", "s0"]), re]);
    t += SCHRITT(m) * 3 + zw(r, .5, ART[m.id].cm > 35 ? 5 : 2.4);
  } L.push([Math.max(t, d - .4), "s0", re]); m.re = re; return posen(m, L.sort((a, b) => a[0] - b[0]));
}
/* Tümpel im Wald: Schnabel eintauchen, Kopf heben, schlucken */
function trinke(m, r, d) {
  const S = SCHRITT(m) * 7, tief = SCHREITER.test(m.id) && hat(m, "x2") ? "x2" : "s4", L = [[0, "s0"]], re = m.re, vor = laenge(m.id) * .52 * m.s * (re ? 1 : -1); let t = .5; while (t < d - S * 2 - 1.2) { L.push([t, tief, re]); t += S * .8; ringe(m, m.t + t, m.x + vor, m.y + 1, .16 + ART[m.id].cm / 220, 2); t += zw(r, .5, .9); L.push([t, "s0", re]); t += S * .7 + zw(r, .5, 1.1); if (r() < .4) { L.push([t, aus(r, ["s1", "s2", "s3"]), re]); t += S + zw(r, .5, 1.4); L.push([t, "s0", re]); t += S; } }
  L.push([d - S * .9, "s0", re]); const p = posen(m, L.sort((a, b) => a[0] - b[0])), { x, y, s } = m; stueck(m, d, u => ({ x, y, ...p(u, re), s, boden: true }));
}
/* Ufer auf der Höhe y, v: 1 rechts, -1 links. Der Schnabel reicht bis ans Wasser */
const amTuempel = (id, y, v) => { const b = st.tuempel(y); return { x: b.x + v * (b.b * .5 + laenge(id) * .40 * tiefe(y)), y }; };
/* Wer auf einem Ast oder der Suche sitzt, fliegt manchmal zum Trinken hinunter und kommt zurück */
function zumTuempel(m, r, P) {
  const o = P.p(); if (!o) return; const T = st.teich, y = T.y + T.ry * zw(r, -.6, .45), v = o.x > T.x ? 1 : -1, z = amTuempel(m.id, y, v), s = tiefe(y); wende(m, v < 0, amPlatz(m, P)); falte(m, true, amPlatz(m, P)); flug(m, P.p, z, { s0: P.m(), s1: s, an: true, ab: true, vonMitte: true, zuMitte: true, hoch: 10 }); Object.assign(m, z); m.s = s; falte(m, false, amBoden(m)); wende(m, v < 0, amBoden(m)); trinke(m, r, zw(r, 9, 18));
  if (r() < .5) stehe(m, r, zw(r, 4, 9), 0); wende(m, v > 0, amBoden(m)); falte(m, true, amBoden(m)); flug(m, z, P.p, { s0: s, s1: P.m(), an: true, ab: true, vonMitte: true, zuMitte: true, hoch: 26 }); falte(m, false, amPlatz(m, P));
}
function sitz(m, r, d, P, ms) {
  const p = sitzBild(m, r, d, ms); m.halt = P; let letzter = P.p(); if (P.art === "a") m.lande = [...(m.lande || []), m.t];
  const re0 = m.re; stueck(m, d, u => { const o = P.p(); if (!o) return { flucht: true, ...letzter, fr: "f0", re: re0, s: P.m() }; letzter = o; const q = p(u, true); return { x: o.x, y: o.y, ...q, s: P.m() * m.g, sitzt: true, fest: o.fest, halt: P }; }); m.S.at(-1).P = P;
}
/* Ansitzjagd: vom Platz aus einem Insekt nach, in enger Kurve zurück auf denselben Platz */
const ANSITZ = /schnaepper|rotschwanz|neuntoeter|bienenfresser|kehlchen|raubwuerger|stelze|steinschmaetzer/;
function schnappe(m, r, P) {
  const o = P.p(); if (!o) return; const re = m.nur === "a" ? !!ast?.rechts === false : o.x < 90 ? true : o.x > st.breit - 90 ? false : r() < .5, dir = re ? 1 : -1, s = P.m(), w = zw(r, 58, 120) * s, h = zw(r, 6, 44) * s, wo = amPlatz(m, P); wende(m, re, wo); falte(m, true, wo); const y = o.y - mitte(m, s);
  bogen(m, [{ x: o.x, y, s }, { x: o.x + dir * w * .5, y: y - h * .8, s: s * .98 }, { x: o.x + dir * w, y: y - h, s: s * .88 }, { x: o.x + dir * w * .8, y: y - h * 1.3, s: s * .8 }, { x: o.x + dir * w * .3, y: y - h * .7 - 10 * s, s: s * .92 }, { x: o.x, y, s }], { ab: true, an: true, von: P.p, nach: P.p, v: 150 }); m.re = !re; falte(m, false, wo);
}
/* Mehrere Kanäle teilen sich die Plätze auf Suche und Symbolen, damit nie zwei auf demselben Fleck sitzen */
const TEILE = () => 1 + Math.max(...KANAL.map(K => dabei(K) && K.teil || 0));
const GRUPPE = { alpendohle: 4, schneesperling: 4, alpensegler: 3, felsenschwalbe: 2, zitronenzeisig: 2, alpenbirkenzeisig: 3, steinhuhn: 2, alpenschneehuhn: 2, schwanzmeise: 5, haussperling: 3, erlenzeisig: 3, seidenschwanz: 4, bergfink: 3, star: 2, mehlschwalbe: 3, stieglitz: 2, feldsperling: 3, bartmeise: 3, fichtenkreuzschnabel: 3, dohle: 2, tannenmeise: 2, wintergoldhaehnchen: 2, bluthaenfling: 3, bienenfresser: 2, rotdrossel: 3, tuerkentaube: 2, silbermoewe: 2, lachmoewe: 2, sturmmoewe: 2, flussseeschwalbe: 2, kuestenseeschwalbe: 2, brandseeschwalbe: 2, steinwaelzer: 2 }, ALLEIN = /mauerlaeufer|bartgeier|berglaubsaenger|uhu|waldohreule|steinkauz|sumpfohreule|habicht|raubwuerger|wasseramsel|nachtigall|heckenbraunelle|blaukehlchen|trauerschnaepper|tannenhaeher|rotkehlchen|zaunkoenig|sperber|waldkauz|kuckuck|pirol|eisvogel|turmfalke|maeusebussard|neuntoeter|schleiereule|kormoran|graureiher/;
function sitzbesuch(r, id, ort, ms, dauer, k) {
  if (st.schilf && ort === "h" && window.SzSchilfVoegel && r() < (imSchilf(id)?.[1].includes("knick") ? .8 : 1)) { const h = SzSchilfVoegel.halm(WERK, st, r, id, ms, dauer, k); if (h) return h; }
  let P = plaetze(ort); if (st.schilf && ort === "h") { const o = imSchilf(id)?.[1] || []; P = P.filter(p => id === "zwergdommel" ? p.sorte === "knick" : o.includes(p.sorte)); } if (!P.length) { spaeter = true; return null; } if (ort === "t") { const n = Math.min(TEILE(), Math.max(1, Math.floor(P.length / 2))), j = k.teil || 0; if (j >= n) return null; P = P.filter((_, i) => i % n === j); } const d = new Date(ms), n = Math.min(P.length, GRUPPE[id] || (ALLEIN.test(id) ? 1 : r() < (ART[id].f ? .5 : .25) ? 2 : 1), st.handy ? 2 : 5), kl = paarung(r, id, n), von = r() < .5, M = [], start = Math.floor(r() * P.length), gross = ART[id].cm > 40, ab = zw(r, 0, dauer * .06), lang = dauer * zw(r, .8, .86);
  kl.forEach((f, i) => {
    const q = wurf(id, ms, i, ort), b = blatt(kleid(id, n === 1 && ART[id].f && q() < .4 ? (f = "w") : f, d, i)); if (!b) return; const m = { id, f, b, S: [], fx: [], t: ab + i * zw(q, .4, 1.6), ph: q(), g: 1, nur: ort }; let p = P[(start + i) % P.length], platz = 0; const o = p.p(); if (!o) return;
    const re = ort === "a" && ast.rechts ? true : von; m.re = re; const s = p.m(); if (!flug(m, rand(q, re, Math.max(40, o.y - 170), o.y - 10), p.p, { s0: s * .85, s1: s, an: true, zuMitte: true, hoch: 20 })) return; falte(m, false, amPlatz(m, p));
    const ende = ab + lang;
    if (st.fluss && id === "wasseramsel") SzFlussVoegel.wasseramsel(WERK, st, m, q, ende, p, ms); else if (id === "kormoran" && ort === "p" && !st.fluss) kormoranRastet(m, q, ende, p, ms); else if (id === "eisvogel" && ort === "p") {
      if (P.length > 1 && !st.fluss && IDX.kormoran && gern("kormoran", ms, "p") > 0 && q() < .5) { eisvogel(m, q, m.t + zw(q, 25, 130), p, ms); p = weiche(m, q, p, P[(start + 1) % P.length], M, ms, d, dauer); } eisvogel(m, q, ende, p, ms); }
    else { let durst = st.wald && ART[id].cm < 36 && !NACHT.test(id) && phase(ms) < 4 && q() < .5 ? zw(q, .2, .7) * lang : 1e9; while (m.t < ende) { if (m.t - ab > durst && ende - m.t > 60) { durst = 1e9; zumTuempel(m, q, p); } const rest = ende - m.t, dd = Math.min(rest, zw(q, 8, 24)); sitz(m, q, dd, p, ms); if (ANSITZ.test(id) && ende - m.t > 9 && phase(ms) < 4 && q() < .5) { schnappe(m, q, p); continue; } if (ende - m.t > 7 && P.length >= 2 * n && !gross && q() < .6) { const z = P[(start + i + (platz ^= 1) * n) % P.length], a = p.p(), c = z.p(); if (a && c && Math.hypot(a.x - c.x, a.y - c.y) < st.breit * .5 && (!st.schilf || Math.abs(Math.log(z.m() / p.m())) < .45)) { wende(m, c.x > a.x, amPlatz(m, p)); falte(m, true, amPlatz(m, p)); flug(m, p.p, z.p, { s0: p.m(), s1: z.m(), an: true, ab: true, vonMitte: true, zuMitte: true, hoch: 14 }); p = z; falte(m, false, amPlatz(m, p)); } } } }
    const w = p.p() || o, raus = ort === "a" ? !ast.rechts : i ? M[0].raus ?? m.re : m.re; m.raus = raus; wende(m, raus, amPlatz(m, p)); falte(m, true, amPlatz(m, p)); flug(m, p.p, rand(q, !raus, Math.max(30, w.y - 220), w.y - 30), { s0: p.m(), s1: p.m() * .8, ab: true, vonMitte: true }); M.push(m);
  }); return M;
}
const kormoranRastet = (m, q, ende, p, ms) => { while (m.t < ende) { kormoranTrocknet(m, q, Math.min(ende - m.t, zw(q, 40, 80)), p); if (ende - m.t > 12) sitz(m, q, Math.min(ende - m.t, zw(q, 40, 110)), p, ms); } };
/* Ein Kormoran will auf den Pfahl: Der Eisvogel sieht ihn kommen, streicht im letzten Moment flach übers Wasser ab und nimmt den nächsten Pfahl. Der Kormoran bleibt */
function weiche(m, r, P, P2, M, ms, d, dauer) {
  const o = P.p(), b = blatt(kleid("kormoran", "", d)); if (!o || !b) return P; const re = r() < .5, s = P.m(), k = { id: "kormoran", f: "", b, S: [], fx: [], t: 0, ph: r(), g: 1, nur: "p", re }, von = rand(r, re, Math.max(40, o.y - 150), o.y - 20), an = { s0: s * .85, s1: s, an: true, zuMitte: true, hoch: 14 }; if (!flug({ ...k, S: [] }, von, P.p, an)) return P; const probe = { ...k, S: [], t: 0 }; flug(probe, von, P.p, an); const D = probe.t;
  sitz(m, r, Math.max(2.5, D - m.t + .5, D * .55), P, ms); const wo = amPlatz(m, P); wende(m, !re, wo); const L = posen(m, [[0, "s0"], [.05, "s3"], [.7, "s1"], [1.1, "s3"], [1.5, "s0"]]), ri = m.re; stueck(m, 1.7, u => ({ ...wo(), ...L(u, ri) })); k.t = Math.max(0, m.t + .3 - D); const c = P2.p(); wende(m, c.x > o.x, wo); falte(m, true, wo);
  flug(k, von, P.p, an); falte(k, false, amPlatz(k, P)); kormoranRastet(k, r, Math.min(dauer * .97, Math.max(k.S[0].a + 915, dauer * .9)), P, ms); const w = P.p() || o; wende(k, !re, amPlatz(k, P)); falte(k, true, amPlatz(k, P)); flug(k, P.p, rand(r, re, Math.max(30, w.y - 200), w.y - 40), { s0: s, s1: s * .8, ab: true, vonMitte: true }); k.raus = !re; M.push(k);
  const h = (st.wl + (pfaehle[0]?.fuss || o.y + 30)) / 2, y = Math.max(o.y, c.y) + 14 * s, dir = c.x > o.x ? 1 : -1, s2 = P2.m(), aussen = c.x + dir * 90 * s2; bogen(m, [{ x: o.x, y: o.y - mitte(m, s), s }, { x: misch(o.x, aussen, .45), y, s }, { x: aussen, y: y - 2 * s, s: s2 * .85 }, { x: aussen - dir * 14 * s2, y: y - 12 * s2, s: s2 * .74 }, { x: c.x + dir * 34 * s2, y: c.y - mitte(m, s2) - 4 * s2, s: s2 * .9 }, { x: c.x, y: c.y - mitte(m, s2), s: s2 }], { ab: true, an: true, von: P.p, nach: P2.p, v: 210 }); m.re = dir < 0; falte(m, false, amPlatz(m, P2)); return P2;
}
function kormoranTrocknet(m, r, d, P) {   // breitet die Flügel langsam aus, wedelt ab und zu, legt sie wieder an
  const L = [[0, "s0"], [1.2, "x0", , 1.5]]; let t = 3; while (t < d - 9) { if (r() < .45) for (let i = 0; i < 4; i++) L.push([t, i % 2 ? "x2" : "x1", , .9]), t += SCHRITT(m) * 5; L.push([t, "x0", , 2.2]); t += zw(r, 1.6, 5); } L.push([t, "s0", , 1.5]); t += 1.2; while (t < d - 1) { t += zw(r, 1, 2.5); L.push([t, aus(r, ["s1", "s2", "s3", "s0"])]); }
  const p = posen(m, L), wo = amPlatz(m, P), re = m.re; stueck(m, d, u => { const o = wo(); return o ? { ...o, ...p(u, re) } : { flucht: true, x: 0, y: -99, fr: "f0", re, s: 1 }; }); m.S.at(-1).P = P;
}
/* Eisvogel: vom Pfahl kopfüber ins Wasser und zurück, oft mit einem kleinen Fisch. Den schlägt er auf den Pfahl und schluckt ihn */
function eisvogel(m, r, ende, P, ms) {
  let n = 0; while (m.t < ende) {
    sitz(m, r, n ? zw(r, 14, 40) : zw(r, 4, 8), P, ms); if (m.t > ende - 12 || !hat(m, "x0")) continue; const o = P.p(), re = m.re, dir = re ? 1 : -1, s = P.m(), zx = o.x + dir * 34 * s, zy = o.y + (P.tief || (pfaehle[0]?.h || 30) * 1.05), h = m.b.F.x0[3] * mass(m, s), W = gang(m.b, "s0", "x0", re), y0 = o.y - mitte(m, s), hoch = 5 * s;
    spritz(m, m.t + .52, zx, zy, 1); stueck(m, .72, u => { const q = klemm((u - .08) / .46); return { x: misch(o.x, zx, q ** 1.25), y: misch(y0, zy, q * q) - Math.sin(q * Math.PI) * hoch, ...schau(W, klemm(u / .3)), s, nass: q >= .7, ganz: true, sink: 0, linie: zy, unter: h * weich(.5, .7, u) }; }); stueck(m, .55, () => null);
    const X = zx + dir * 5; m.fisch = hat(m, "y0") && (!n++ || r() < .7); const F = m.fisch; m.re = !re; spritz(m, m.t, X, zy, .9); stueck(m, .16, u => ({ x: X, y: zy - 4, fr: F ? "F3" : "f3", re: !re, s, nass: true, ganz: true, linie: zy, unter: h * (1 - u / .16) }));
    const f = m.S.length; flug(m, { x: X, y: zy - 4 }, P.p, { s0: s, s1: s, an: true, ab: true, zuMitte: true, v: 120 }); falte(m, false, amPlatz(m, P)); m.fisch = false; if (F) for (const i of [f]) { const z = m.S[i].z; m.S[i].z = u => { const l = z(u); return { ...l, fr: l.fr.replace("f", "F") }; }; } if (!F) continue;
    const L = [[0, "y0"], [.7, "y1"], [1.5, "y0"]]; let t = 2; for (let i = 0, k = 3 + Math.floor(r() * 3); i < k; i++) L.push([t, "y2", , .8], [t + .17, "y2~1", , .8]), t += .36; L.push([t, "y0"]); t += .8; L.push([t, "y3"]); t += .65; L.push([t, "y4"]); t += .3; L.push([t, "s3"]); t += .5; L.push([t, "s0"]); t += .4;
    const p = posen(m, L), wo = amPlatz(m, P), ri = m.re; stueck(m, t, u => { const o = wo(); return o ? { ...o, ...p(u, ri) } : { flucht: true, x: 0, y: -99, fr: "f0", re: ri, s }; });
  }
}
/* Specht: klammert seitlich an einem Symbol, klopft in Wirbeln */
function specht(r, id, ms, dauer) {
  const P = plaetze("k"); if (!P.length) { spaeter = !st.wald; return null; } const m = neuerVogel(id, ART[id].f ? r() < .5 ? "w" : "m" : "", new Date(ms), id, r()); return m && klettert(r, m, aus(r, P), dauer, r() * 6) ? [m] : null;
}
function neuerVogel(id, f, d, art = id, ph = Math.random()) { const b = art === id ? blatt(kleid(id, f, d)) : blatt(id); return b && { id: art, f: art === id ? f : "", b, S: [], fx: [], t: 0, ph, g: 1, re: true }; }
/* m fliegt zum Platz p, klettert und klopft dort und fliegt wieder ab */
function klettert(r, m, p, dauer, ab) {
  m.t = ab; m.re = true; m.halt = p; const laeufer = /laeufer/.test(m.id), o = p.p(); if (!o) return null; const s = p.m(); if (!flug(m, rand(r, true, o.y - 60, o.y + 30), p.p, { s0: s * .85, s1: s, an: true, zuMitte: true })) return null; falte(m, false, amPlatz(m, p));
  const D = zw(r, .8, .88) * dauer, L = [[0, "s0"]]; let t = .7, h = 0; const H = [[0, 0]]; while (t < D - .8) { const z = r(); if (z < .45 && !laeufer) { const n = 7 + Math.floor(r() * 8); for (let i = 0; i < n; i++) { L.push([t, "x0"], [t + .045, "x1"]); t += .09; } L.push([t, "s0"]); } else if (z < .7) { h = klemm(h - (laeufer ? zw(r, 2, 5) : zw(r, 4, 9)), -14, 14); if (h < -12) h = 8; H.push([t, h]); L.push([t, "s3"], [t + .2, "s0"]); } else L.push([t, aus(r, ["s1", "s2", "s4", "s0"])]); t += zw(r, .5, 1.8); } L.push([D - .2, "s0"]);
  const q = posen(m, L, .8); m.nur = "k"; stueck(m, D, u => { const o = p.p(); if (!o) return { flucht: true, x: 0, y: -99, fr: "f0", re: true, s }; let i = 0; while (i < H.length - 1 && H[i + 1][0] < u) i++; const a = H[Math.max(0, i - 1)][1], y = misch(a, H[i][1], i ? weich(0, .16, u - H[i][0]) : 1); return { x: o.x, y: o.y + y * s, ...q(u, true), re: true, s: p.m(), sitzt: true, fest: true }; });
  flug(m, p.p, rand(r, false, o.y - 160, o.y - 60), { s0: s, s1: s * .8, ab: true, vonMitte: true }); return m;
}

/* ---------- Ufer und Wiese ---------- */
const HOPST = /^(alpendohle|dohle|elster|kolkrabe|rabenkraehe|nebelkraehe|saatkraehe)$/;
function gehe(m, r, zx, zy, grossSchritt, um = 0) {
  if (st.wald && !um) for (const p of SzWald.ecken(st, [m.x, m.y], [zx, zy], laenge(m.id) * m.s) || []) gehe(m, r, ...p, grossSchritt, 1);
  if (st.alpen && !um) { const P = st.umweg([m.x, m.y], [zx, zy], laenge(m.id) * m.s); if (!P) return; for (const p of P) gehe(m, r, ...p, grossSchritt, 1); }
  const x0 = m.x, y0 = m.y, W = zx - x0; if (Math.abs(W) < 4 && !(st.alpen && Math.abs(zy - y0) > 3)) return; const weg = Math.max(Math.abs(W), Math.abs(zy - y0) * 2.2); /* steil nach vorn oder hinten braucht auch Schritte */ if (Math.abs(W) >= 4) wende(m, W > 0, amBoden(m, m.wat)); const re = m.re, s0 = m.s, s1 = tiefe(zy) * m.g;
  if (grossSchritt && hat(m, "x0")) { const [a, b] = hat(m, "x4") ? ["x3", "x4"] : ["x0", "x1"], B = m.b, R = [...gang(B, "s0", a, re), ...gang(B, a, "s0", re).slice(1), ...gang(B, "s0", b, re).slice(1), ...gang(B, b, "s0", re).slice(1)], kl = ART[m.id].cm < 50, T0 = kl ? (.2 + ART[m.id].cm * .009) * (m.eilig || 1.35) : 1.33, weit = kl ? laenge(m.id) * .6 : 20, n = Math.max(1, Math.round(weg / (weit * m.s))), d = n * T0; const e = m.familie ? Math.min(.4, .5 / d) : 0, zug = q => { const f = 1 / (1 - e); return !e ? q : q < e ? f * q * q / (2 * e) : q > 1 - e ? 1 - f * (1 - q) ** 2 / (2 * e) : f * (q - e / 2); }; stueck(m, d, u => { const q = zug(klemm(u / d)); return { x: x0 + W * q, y: misch(y0, zy, q), ...schau(R, u >= d ? 1 : q * n % 1), s: misch(s0, s1, q), boden: true }; }); }
  /* Rabenvögel gehen meist, hopsen aber zwischendurch: beidbeinig, mit kurzem Halt nach jedem Satz. Die Elster am liebsten */
  else if (HOPST.test(m.id) && r() < (m.id === "elster" ? .55 : .35)) { const L = laenge(m.id) * (s0 + s1) / 2, n = Math.max(1, Math.round(weg / (L * .62))), Z = (.30 + ART[m.id].cm * .002) * (m.eilig || 1); stueck(m, n * Z, u => { const i = Math.min(n - 1, Math.floor(u / Z)), q = klemm((u / Z - i) / .72), w = (i + q) / n, g = misch(y0, zy, w); return { x: x0 + W * w, y: g - 4 * q * (1 - q) * L * .22, grund: g, rot: Math.sin(q * 2 * Math.PI) * -.07 * (re ? 1 : -1), fr: "s0", re, s: misch(s0, s1, w), boden: true }; }); }
  /* Schreiten: lf0 bis lf11 sind ein ganzer Gang aus zwei Schritten (tools/greif3d/blatt.js). Die Bilder folgen dem Weg, so rutscht kein Standfuß */
  else if (hat(m, "lf0") && m.b.lauf) { const um = m.b.lauf * m.b.q * mass(m, (s0 + s1) / 2), N = 12, n = Math.max(.5, Math.round(weg / um * 2) / 2), T = (.26 + ART[m.id].cm * .0064) * (m.eilig || 1), d = n * T + .24, e = .24 / d, f = 1 / (1 - e), zug = q => q < e ? f * q * q / (2 * e) : q > 1 - e ? 1 - f * (1 - q) ** 2 / (2 * e) : f * (q - e / 2); stueck(m, d, u => { const q = zug(klemm(u / d)); return { x: x0 + W * q, y: misch(y0, zy, q), fr: u < .06 || u > d - .06 ? "s0" : "lf" + Math.floor(q * n * N) % N, re, s: misch(s0, s1, q), boden: true }; }); }
  else { const watschelt = ART[m.id].cm > 30, Z = watschelt ? .44 : .3, n = Math.max(1, Math.round(weg / ((watschelt ? laenge(m.id) * .2 : 13) * m.s))), d = n * Z; stueck(m, d, u => { const i = Math.min(n - 1, Math.floor(u / Z)), q = klemm((u / Z - i) / (watschelt ? 1 : .6)), w = (i + (watschelt ? misch(q, weich(0, 1, q), .5) : weich(0, 1, q))) / n; return { x: x0 + W * w, y: misch(y0, zy, w) - Math.sin(q * Math.PI) * (watschelt ? 1.2 : 5) * m.s, grund: misch(y0, zy, w) /* ohne das Hüpfen: Danach richtet sich, was vor ihm steht. Sonst flackert es */, rot: watschelt ? Math.sin(q * Math.PI) * (i % 2 ? 1 : -1) * .035 : 0, fr: "s0", re, s: misch(s0, s1, w), boden: true }; }); }
  m.x = zx; m.y = zy; m.s = s1;
}
function stehe(m, r, d, ms, nass) {
  const L = [[0, "s0"]], jagt = hat(m, "x4"), pick = jagt ? "x1" : SCHREITER.test(m.id) ? "x2" : "s4"; let t = zw(r, .4, 1.6), re = m.re; const gross = ART[m.id].cm > 40;
  const S = SCHRITT(m) * 7;
  while (t < d - 1) {
    const z = r(); if (z < .42) {
      if (jagt) {   // lauern, zustoßen, manchmal mit Fisch hochkommen
        L.push([t, "x1", re, 1.8]); t += S * 1.6 + zw(r, 2, 5); if (r() < .5 && t < d - 6) { L.push([t, "x2", re, .28]); if (nass) spritz(m, m.t + t + S * .2, m.x + (re ? 1 : -1) * 30 * m.s, m.y, .4); t += S * .35 + .25; if (nass && hat(m, "y5") && r() < .6) { L.push([t, "y5", re], [t + .12, "y0", re]); t += S + .7; L.push([t, "y3", re]); t += S * .6 + .5; L.push([t, "y4", re]); t += .4; L.push([t, "s3", re]); t += .7; } L.push([t, "s0", re]); t += S * .6; } }
      else if (pick === "x2") { L.push([t, "x2", re]); t += S + zw(r, .2, .7); for (let i = Math.floor(r() * 3); i-- > 0;) { L.push([t, hat(m, "x2~9") ? "x2~9" : "x2~5", re]); t += .3; L.push([t, "x2", re]); t += zw(r, .3, .8); } L.push([t, "s0", re]); t += S; }
      else for (let i = 0; i < 2; i++) { L.push([t, pick, re]); t += S * .55 + zw(r, .1, gross ? .8 : .3); L.push([t, i ? "s0" : pick + "~1", re]); t += S * .5; } }
    else if (z < .52) { L.push([t, "s6", re]); t += S + zw(r, 1.6, 3.4); L.push([t, "s0", re]); t += S * .6; } else if (!jagt && z < .57 && d - t > 6 && hat(m, "p1")) t += plustere(m, r, L, t, re); else if (jagt && z < .68) L.push([t, "x0", re, 1.6]), t += 6; else L.push([t, aus(r, ["s1", "s2", "s3", "s0"]), re]), t += S * .5; t += zw(r, .7, gross ? 5 : 2.2); }
  const e = d - Math.min(S, d * .3), K = L.filter(x => x[0] < e - .1).sort((a, b) => a[0] - b[0]); K.push([e, "s0", re]); const p = posen(m, K), { x, y, s } = m; stueck(m, d, u => ({ x, y, ...p(u, re), s, boden: !nass, wat: nass ? TIEF(m.id) * s : 0 }));
}
/* Reiher am See: steht im flachen Wasser vor der Böschung */
function uferbesuch(r, id, ms, dauer) {
  const d = new Date(ms), b = blatt(kleid(id, "", d)), links = r() < .5, B = st.breit; if (!b) return null; const u = links ? zw(r, .17, .25) : zw(r, .69, .75), x = B * (st.schilf ? st.held ? links ? .34 : .665 : links ? .35 : .715 : st.handy ? links ? .2 : .72 : u), y = st.schilf ? st.wl + (st.hoch - st.wl) * (st.held ? links ? .28 : .32 : links ? .28 : .41) : Math.min(st.ufer(x) - 7 * st.s, st.wl + (st.hoch - st.wl) * (st.held ? .34 : .72)), m = { id, f: "", b, S: [], fx: [], t: zw(r, 0, 20), ph: r(), g: .95, re: links }; if (y < st.wl + 8) return null; m.x = x; m.y = y; m.s = tiefe(y) * m.g;
  flug(m, rand(r, links, st.wl * .3, st.wl * .6), { x, y: y + TIEF(id) * m.s }, { s0: m.s * .85, s1: m.s, an: true, zuMitte: true }); ringe(m, m.t, x, y, ART[id].cm > 60 ? .8 : .35, 3); m.wat = true; falte(m, false, amBoden(m, true)); const ende = dauer * zw(r, .8, .88); while (m.t < ende) { stehe(m, r, zw(r, 14, 40), ms, true); if (m.t < ende - 30 && r() < .7) { const zx = klemm(m.x + zw(r, 12, 30) * (r() < .5 ? 1 : -1), B * .15, B * .8), zy = Math.min(m.y, st.ufer(zx) - 6 * st.s), n = m.S.length; ringe(m, m.t + .6, m.x, m.y, .5); ringe(m, m.t + 1.9, zx, zy, .5); gehe(m, r, zx, zy, true); for (const S of m.S.slice(n)) { const z = S.z; S.z = u => ({ ...z(u), boden: false, wat: TIEF(id) * m.s }); } } }
  falte(m, true, amBoden(m, true)); flug(m, { x: m.x, y: m.y + TIEF(id) * m.s }, rand(r, !m.re, st.wl * .2, st.wl * .45), { s0: m.s, s1: m.s * .75, ab: true, vonMitte: true }); return [m];
}
function wiesenbesuch(r, id, ms, dauer) {
  const d = new Date(ms), B = st.breit, gross = SCHREITER.test(id) && ART[id].cm > 26, schritt = SCHREITER.test(id), n = { weissstorch: 1 + (r() < .4), kranich: 2, graureiher: 1, silberreiher: 1, fasan: 2, kiebitz: 3, star: 5, wacholderdrossel: 4, rabenkraehe: 2, elster: 2, amsel: ART.amsel.f ? 2 : 1 }[id] || trupp(r, id, 4), kl = paarung(r, id, st.handy ? Math.min(n, 2) : n), von = r() < .5, M = [];
  const lage = f => x => misch(st.wl, st.boden(x), f), f0 = st.wald ? zw(r, .10, .74) : zw(r, gross ? .3 : .45, gross ? .62 : .8), x0 = zw(r, .2, .5) * B, xl = B * (st.handy ? .1 : .14), xr = B * (st.handy ? .6 : .63);
  const trocken = (x, y, vor) => { const c = st.weg?.(y); if (!c) return x; const w = c.b / 2 + 16; return Math.abs(x - c.x) < w ? c.x + (x < c.x ? -w : w) : x; };
  kl.forEach((f, i) => {
    const q = wurf(id, ms, i, "b"), b = blatt(kleid(id, f, d, i)); if (!b) return; const m = { id, f, b, S: [], fx: [], t: zw(q, 0, 4) + i * .9, ph: q(), g: f === "w" ? .94 : 1, re: von }, ziel = (cx, k) => { const ff = klemm(f0 + ((i * 37 % 10) / 10 - .45) * .3 + zw(q, -.05, .05), st.wald ? .09 : .16, .86); let x = klemm(cx + (i - (n - 1) / 2) * zw(q, 34, 52) * (gross ? 2.7 * Math.max(.45, ART[id].cm / 100) : .85 * Math.max(1, ART[id].cm / 40)) * tiefe(lage(ff)(cx)) + zw(q, -10, 10), xl, xr), y = lage(ff)(x); const T = st.wald && st.teich; if (T && x < T.x + T.rx * 1.4) y = Math.min(y, T.y - T.ry * 1.6); if (st.alpen) { const l = laenge(id) * tiefe(y); [x, y] = st.platz(x, Math.max(y, st.kante(x) + 6 * st.s), l); if (n > 1) { /* jeder in seiner Tiefe: So gehen sie aneinander vorbei statt durcheinander hindurch */ const Y = y + (i % 2 ? 1 : -1) * Math.ceil((i + 1) / 2) * l * .28; if (!st.belegt(x, Y, l) && Y < st.hoch - 6 * st.s) y = Y; } } x = trocken(x, y); if (st.wald) { [x, y] = SzWald.frei(st, x, y, laenge(id) * tiefe(y)); y = klemm(y, st.wl + 6 * st.s, st.boden(x)); } return { x, y }; }; let c = x0; const z = ziel(c); Object.assign(m, z); m.s = tiefe(z.y) * m.g;
    flug(m, rand(q, von, st.wl * .35, st.wl * .75), z, { s0: m.s * .85, s1: m.s, an: true, zuMitte: true }); falte(m, false, amBoden(m)); const ende = dauer * zw(q, .82, .88); const g = wurf(id, ms, "gruppe");
    let durst = st.wald && wurf(id, ms, "durst")() < .6 ? zw(wurf(id, ms, "wann"), .2, .7) * ende + i * 4 : 1e9;
    while (m.t < ende) { if (m.t > durst && ende - m.t > 60) { durst = 1e9; const T = st.teich, y0 = (i * 37 % 10) / 10 - .55, v = m.x > T.x ? 1 : -1, F = [0, .2, -.2, .4, -.4, .6].map(d => T.y + T.ry * klemm(y0 + d, -.75, .75)), y = F.find(y => !SzWald.hindernisse(st).some(h => !h.teich && SzWald.drin(h, amTuempel(id, y, v).x, y, laenge(id) * tiefe(y)) < 1)) ?? F[0], z = amTuempel(id, y, v); gehe(m, q, z.x, y, schritt); m.x = z.x; wende(m, v < 0, amBoden(m)); trinke(m, q, zw(q, 14, 28)); } stehe(m, q, zw(q, 4, gross ? 16 : 7), ms); if (m.t < ende - 12) { c = klemm(x0 + zw(g, -.16, .16) * B, xl, xr); const w = ziel(c), s = st.weg?.(m.y), quer = s && (w.x < s.x) !== (m.x < s.x); gehe(m, q, quer ? klemm(m.x + zw(q, -30, 30), xl, xr) : w.x, quer ? m.y : w.y, schritt); if (quer) { const x = trocken(m.x, m.y); if (x !== m.x) gehe(m, q, x, m.y, schritt); } } }
    wende(m, !von, amBoden(m)); falte(m, true, amBoden(m)); flug(m, { x: m.x, y: m.y }, rand(wurf(ms, id, "raus", i), !von, st.wl * .2, st.wl * .5), { s0: m.s, s1: m.s * .7, ab: true, vonMitte: true }); M.push(m);
  }); return M;
}

/* Strand, Watt und Salzwiese. Gerechnet wird an der festen Hochwasserlinie, beim Zeichnen rückt alles mit dem Wasser mit: Was am Spülsaum läuft, folgt der Tide.
   Bei Hochwasser ruhen die Watvögel dicht beieinander oberhalb der Wasserlinie */
const flutUm = ms => window.SzKueste?.flut ? SzKueste.flut(new Date(ms)) : 0;
function strandbesuch(r, id, ms, dauer, k, wiese) {
  const K = st.kueste, A = ART[id], d = new Date(ms), B = st.breit, S = st.s; if (!K) return null;
  const cm = A.cm, schritt = SCHREITER.test(id), hoch = flutUm(ms + dauer * 500) > .55, watvogel = schritt && cm < 60, saum = !wiese && +A.ku[1] >= +A.ku[2] && !/kraehe|dohle/.test(id), ruht = watvogel && hoch && !wiese && r() < .75, renner = /sanderling|regenpfeifer/.test(id) && !ruht;
  const n = trupp(r, id, wiese ? cm > 50 ? 2 : 3 : st.handy ? 3 : B > 2000 ? 7 : 5), kl = paarung(r, id, n), von = wiese ? true : r() < .6, M = [], g = wurf(id, ms, "gruppe");
  const xl = B * (wiese ? .02 : st.handy ? .2 : .27), xr = B * (wiese ? st.handy ? .13 : .15 : .52), eng = laenge(id) * (ruht ? .85 : schritt ? 1.5 : 1.35);
  /* v: wie weit oberhalb der Wasserlinie, in Bildpunkten */
  const linie = (x, v) => wiese ? Math.min(st.hoch - 6 * S, st.boden(x) + v) : Math.min(K.hochwasser(x) + v, st.boden(x) - 7 * S), rueck = x => wiese || ruht || !saum ? 0 : st.kueste.strand(x) - st.kueste.hochwasser(x);
  const v0 = wiese ? zw(r, 9, 16) * S : ruht ? zw(r, 14, 24) * S : saum ? zw(r, 5, 10) * S : zw(r, 12, 34) * S; let c = zw(r, misch(xl, xr, .2), misch(xl, xr, .85));
  const schieb = m => { for (const s of m.S) { const z = s.z; s.z = u => { const p = z(u); if (!p) return p; const w = p.luft ? klemm((p.y - st.wl * .8) / (linie(p.x, v0) - st.wl * .8 || 1)) : 1; return { ...p, y: p.y + rueck(p.x) * w }; }; } return m; };
  const mitten = [c]; for (let i = 0; i < (renner ? 420 : 90); i++) { const w = renner ? zw(g, .10, .3) : zw(g, .03, .14); let z = mitten.at(-1) + (g() < .5 ? -1 : 1) * w * (xr - xl); if (z < xl || z > xr) z = 2 * mitten.at(-1) - z; mitten.push(klemm(z, xl, xr)); }
  const pausen = mitten.map(() => ruht ? zw(g, 60, 150) : renner ? zw(g, 2.5, 9) : zw(g, 9, 26));
  kl.forEach((f, i) => {
    const q = wurf(id, ms, i, "s"), b = blatt(kleid(id, f, d, i)); if (!b) return; const m = { id, f, b, S: [], fx: [], t: zw(q, 0, 3) + i * .5, ph: q(), g: f === "w" ? .96 : 1, re: von, nur: "s", salz: wiese, eilig: id === "sanderling" ? .8 : renner ? 1 : 1.5 };
    const ziel = (cx, j) => { const s = tiefe(linie(cx, v0)), w = wurf(id, ms, i, j), x = klemm(cx + (i - (n - 1) / 2) * eng * s * misch(.85, 1.15, w()), xl - 20, xr + 30); return { x, y: linie(x, v0 + ((i * 2 % 5) / 4 - .5) * (ruht ? 14 : saum ? 5 : 16) * S) }; };
    const z = ziel(c, 0); Object.assign(m, z); m.s = tiefe(z.y) * m.g; if (!flug(m, rand(q, von, st.wl * .4, st.wl * .8), z, { s0: m.s * .85, s1: m.s, an: true, zuMitte: true })) return; falte(m, false, amBoden(m));
    const ende = dauer * zw(q, .84, .88); let soll = 14; for (let j = 0; j < mitten.length && m.t < ende; j++) { soll += pausen[j]; do stehe(m, q, Math.max(1.5, Math.min(ruht ? 40 : 12, soll - m.t, ende - m.t + 1)), ms); while (m.t < soll - 1.5 && m.t < ende); if (m.t < ende - 10 && !ruht) { const w = ziel(mitten[j + 1] ?? c, j + 1); gehe(m, q, w.x, w.y, schritt); soll = Math.max(soll, m.t - 1); } }
    const raus = wiese ? false : !von; wende(m, raus, amBoden(m)); falte(m, true, amBoden(m)); flug(m, { x: m.x, y: m.y }, rand(wurf(ms, id, "raus", i), !raus, st.wl * .3, st.wl * .6), { s0: m.s, s1: m.s * .7, ab: true, vonMitte: true }); M.push(schieb(m));
  }); return M;
}
/* Seeschwalben und Basstölpel: am Wasser entlang, rütteln, kopfüber hinein, wieder heraus */
function stossflug(r, id, ms, dauer, g, neu, klein) {
  const B = st.breit, W = st.meer ? st.wl + (st.hoch - st.wl) * (st.held ? .09 : .13) : st.wl + (st.hoch - st.wl) * .2, taucht = !st.trocken, gross = id === "basstoelpel", n = gross ? 1 : 1 + (g() < .4), M = [];
  for (let i = 0; i < n; i++) {
    const re = r() < .5, dir = re ? 1 : -1, s = (gross ? .3 : .46) * klein, m = neu("", r() * 6 + i * 5), v = (gross ? 95 : 105) * klein, hoch = () => W - zw(r, .13, .24) * st.wl; m.s = s; let p = { x: re ? -70 : B + 70, y: hoch() }; const halt = [zw(r, .10, .26), zw(r, .34, .5)].map(u => (st.meer ? u : u + .12) * B); if (!re) halt.reverse();
    for (const x of halt) {
      const z = { x, y: hoch() }; if (!flug(m, p, z, { s0: s, s1: s, v })) break; const mm = mitte(m, s); if (!gross) { const j = r() * 9; stueck(m, zw(r, 1.4, 3), u => ({ x: z.x + Math.sin(u * 1.3 + j) * 2, y: z.y + Math.sin(u * 2.1 + j) * 2 - Math.sin(j) * 2, fr: schlagbild(m, u * takt(id) * 1.7), re, rot: .12, s, luft: true })); }
      if (taucht && r() < .8) {   // Sturz, Spritzer, kurz weg, wieder auf
        const X = z.x + dir * (gross ? 26 : 16) * klein, Y = m.S.at(-1).z(m.S.at(-1).d).y, D = gross ? .75 : .6, H = m.b.F.f8[2] * mass(m, s); spritz(m, m.t + D * .93, X, W, gross ? 1.2 : .7); const x0 = m.S.at(-1).z(m.S.at(-1).d).x;
        stueck(m, D, u => { const q = u / D; return { x: misch(x0, X, q), y: misch(Y, W, q * q), fr: "f8", re, rot: misch(.12, 1.25, weich(0, .4, q)), s, luft: true, nass: true, ganz: true, linie: W, unter: H * .7 * weich(.86, 1, q) }; }); stueck(m, zw(r, .5, .9), () => null);
        const P = { x: X + dir * 8, y: W - 3 }; ringe(m, m.t, P.x, W, .5, 2); stueck(m, .2, u => ({ x: P.x, y: P.y, fr: "f2", re, rot: -.3, s, luft: true, nass: true, ganz: true, linie: W, unter: H * .6 * (1 - u / .2) })); p = P;
      } else p = m.S.at(-1).z(m.S.at(-1).d);
    }
    if (m.S.length) { flug(m, p, { x: re ? B + 80 : -80, y: hoch() }, { s0: s, s1: s * .95, v, ab: true }); M.push(m); }
  } return M;
}

/* ---------- Luft ---------- */
function fliege(m, W, d, s, extra) { stueck(m, d, u => { const p = W(u), n = W(u + .06), dx = n.x - p.x, dy = n.y - p.y, [fr, bog] = fluegel(m, u); return { x: p.x, y: p.y + bog * s, fr: p.fr || fr, re: dx > 0, rot: klemm(Math.atan2(dy, Math.abs(dx) + .001), -.6, .6) * .8, s: s * (p.sq ? 1 : 1), luft: true, eng: p.eng, al: p.al ?? extra?.al }; }); }
/* Höhe für tiefe Runden über See und Wiese, h von 0 oben bis 1 unten. Am Computer im freien Streifen zwischen den Schaltflächen und dem Ufer, damit niemand hinter Schrift verschwindet */
function rundenhoehe(h) { if (!st.held) { const u = Math.max(0, ...$$(".st-akt,.st-app,.stw").filter(frei).map(e => e.getBoundingClientRect().bottom)) + 34, o = st.wl - 26; if (u > 40 && o - u > 24) return misch(u, o, h); return st.wl * misch(.74, .88, h); } return st.wl * misch(.5, .8, h); }
const oben = () => st.held ? [70, st.wl * .62] : [st.hoch * .07, st.wl * .5];
function luft(r, id, ms, dauer, g, erst) {   // g: Würfel des Blocks, damit derselbe Trupp wiederkommt
  const A = ART[id], d = new Date(ms), mo = d.getMonth() + 1, B = st.breit, [ya, yb] = oben(), re = r() < .5, dir = re ? 1 : -1, bild = f => blatt(kleid(id, f, d)), neu = (f, t) => ({ id, f, b: bild(f), S: [], fx: [], t, ph: r(), g: 1 }), M = [], klein = st.handy ? .72 : 1;
  if (!bild("")) return null; const zug = id === "kranich" && [2, 3, 10, 11].includes(mo) || id === "graugans" && [1, 2, 3, 9, 10, 11, 12].includes(mo) && g() < .7 || /blaessgans|nonnengans|singschwan|kanadagans/.test(id) && [1, 2, 3, 10, 11, 12].includes(mo) && g() < .6; if (zug && !erst) return null;   // ein Zug kommt nicht zurück
  if (zug) {   // Keil hoch oben, langsam, der Vorderste wechselt nicht, die Schenkel sind ungleich lang
    const n = id === "singschwan" ? 5 : st.handy ? 6 + Math.floor(r() * 3) : 8 + Math.floor(r() * 6), s = .235 * klein * (id === "graugans" ? .95 : .9), y0 = zw(r, ya, misch(ya, yb, .5)), v = 34 * klein, L = laenge(id) * s, D = (B + 160 + n * L * .8) / v, t0 = Math.max(0, dauer - D) * r();
    for (let i = 0; i < n; i++) { const arm = i % 3 === 1 ? 1 : -1, k = i === 0 ? 0 : arm > 0 ? Math.ceil(i / 3) : i - Math.ceil(i / 3), m = neu("", t0), ox = -k * L * 1.12 * dir, oy = (arm > 0 ? k * L * .42 : -k * L * .2), j = r() * 6; m.last = 2 / n; m.ph = (k * .13 + arm * .05 + 1) % 1; if (i > n * .3 && blaetter.size) m.klein = 1; fliege(m, u => ({ x: (re ? -60 : B + 60) + dir * v * u + ox + Math.sin(u * .5 + j) * 2, y: y0 + oy + Math.sin(u * .22) * 9 - u * .15 + Math.sin(u * .7 + j) * 1.6 }), D + 2, s, { al: .86 }); M.push(m); } return M;
  }
  if (id === "star" && mo > 7 && mo < 12 && (phase(ms) === 3 || phase(ms) === 0)) return [{ id, f: "", schwarm: true, b: bild(""), S: [{ a: 0, d: dauer, z: u => ({ u }) }], fx: [], t: dauer, saat: r() * 99, re }];
  if (IDX[id].f.k0 && r() < .8) {   // Kreisen im Aufwind, dabei langsam weiter
    const n = g() < .22 ? 2 : 1, s = zw(g, .28, .44) * klein, R = zw(r, 60, 105) * klein, um = zw(r, 9, 13), hoch = misch(ya, yb, .6), my = klemm(zw(r, ya + R * .55, hoch), ya + R * .5, Math.max(hoch, ya + R * .5));
    for (let i = 0; i < n; i++) { const m = neu("", i * 5), p0 = r() * TAU, ry = R * (i ? .8 : 1), D = dauer - 6 - i * 5, spanne = B + 4 * R; stueck(m, D, u => { const q = u / D, w = p0 - u / um * TAU, cx = (re ? -2 * R : B + 2 * R) + dir * spanne * q, X = Math.cos(w) * ry, Y = Math.sin(w) * ry * .5, g = Math.atan2(-Math.cos(w), Math.sin(w)), k = (g / TAU * KREIS + KREIS) % KREIS; return { x: cx + X, y: my + Y - q * 26 + i * 24, fr: "k" + Math.round(k) % KREIS, kreis: k, re: true, s: s * (1 - .1 * Math.sin(w)), luft: true, al: .95 }; }); M.push(m); } return M;
  }
  if (id === "turmfalke") {   // Rütteln: steht in der Luft, sackt ab, rüttelt tiefer weiter
    const m = neu("", r() * 8), s = .62 * klein, y0 = zw(r, misch(ya, yb, .45), yb), x1 = (st.handy ? zw(r, .2, .8) : r() < .5 ? zw(r, .08, .24) : zw(r, .74, .9)) * B; m.s = s; let p = { x: x1, y: y0 }; flug(m, rand(r, re, ya, y0), p, { s0: s * .85, s1: s, v: 120 * klein });
    for (let i = 0, n = 2 + (r() < .5); i < n; i++) { const P = p, dd = zw(r, 6, 12), j = r() * 9; stueck(m, dd, u => ({ x: P.x + Math.sin(u * .9 + j) * 2.5, y: P.y + Math.sin(u * 1.7 + j) * 1.6, fr: "r" + Math.floor((u * 5.2 % 1) * 6), re, rot: 0, s, luft: true })); if (i < n - 1) { p = { x: P.x + dir * zw(r, 20, 60), y: Math.min(yb + 30, P.y + zw(r, 14, 40)) }; flug(m, P, p, { s0: s, s1: s, v: 70 * klein }); } } flug(m, p, rand(r, !re, ya, y0), { s0: s, s1: s * .8, v: 130 * klein }); return [m];
  }
  if (/seeschwalbe|toelpel/.test(id)) return stossflug(r, id, ms, dauer, g, neu, klein);
  if (/(alpenstrand|gold)|knutt/.test(id) && g() < .45) return [{ id, f: "", schwarm: true, watt: true, b: bild(""), S: [{ a: 0, d: dauer, z: u => ({ u }) }], fx: [], t: dauer, saat: r() * 99, re }];
  if (/schwalbe|segler|bienenfresser/.test(id)) {   // schnelle weite Bögen, mal hoch, mal knapp über dem Land
    const n = 2 + Math.floor(g() * (st.handy ? 1 : 3)), s = zw(g, .46, .6) * klein;
    for (let i = 0; i < n; i++) { let t = r() * 5; const q = wurf(ms, i); const m = neu("", t); for (let j = 0; j < 3 && m.t < dauer - 16; j++) { const R = (j % 2 ? !re : re), v = zw(q, 150, 210) * klein, D = (B + 160) / v, y0 = zw(q, ya, yb), a = zw(q, 16, 46) * klein, w = zw(q, .5, .9), f = q() * 6; fliege(m, u => ({ x: (R ? -80 : B + 80) + (R ? 1 : -1) * v * u + Math.sin(u * w * 1.4 + f) * 40 * klein, y: y0 + Math.sin(u * w + f) * a + Math.sin(u * w * 2.3 + f) * a * .3 }), D + .8, s); stueck(m, zw(q, 2, 9), () => null); } M.push(m); } return M;
  }
  /* einfach vorbei: einzeln, als Paar oder kleiner Trupp */
  const gr = A.cm > 34, n = { hoeckerschwan: 2, rabenkraehe: 1 + Math.floor(g() * 3), star: 5, wacholderdrossel: 5, bergfink: 6, lachmoewe: 1 + (g() < .4), graureiher: 1, silberreiher: 1, kormoran: 1 + (g() < .4), kiebitz: 4 }[id] || (A.t ? trupp(g, id, 5) : A.g === "enten" ? 2 : 1), nn = st.handy ? Math.min(n, 3) : n, s = (gr ? zw(r, .38, .56) : zw(r, .46, .66)) * klein, v = (gr ? 78 : 128) * klein * (A.g === "enten" ? 1.6 : 1) * (.6 + s * .5), tiefflug = /weihe|sumpfohreule/.test(id), y0 = tiefflug ? misch(yb, st.wl, zw(r, .5, .85)) : zw(r, ya, yb), D = (B + 200) / v, st0 = zw(r, 0, Math.max(0, dauer - D - 6)), a = zw(r, -.04, .04), kl = paarung(r, id, nn), L = laenge(id) * s;
  kl.forEach((f, i) => { const m = neu(f, st0 + i * .12), j = r() * 6, ox = -i * L * zw(r, 1.05, 1.5) * dir, oy = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * L * .42; fliege(m, u => ({ x: (re ? -80 : B + 80) + dir * v * u + ox + Math.sin(u * .8 + j) * 4, y: y0 + oy + a * v * u + Math.sin(u * .45 + j * .2) * 10 }), D + n * .8, s); M.push(m); }); return M;
}

/* ---------- Kanäle: wer kommt in welchem Zeitfenster ----------
   Wer da ist, bleibt: Ein Fenster dauert 20 Minuten (BLEIBT), der Vogel ist davon mindestens 15 zu sehen. Alles hängt nur an der Uhr, deshalb sind es
   nach dem Neuladen dieselben. In der Luft (block: so viele Fenster hintereinander) zieht fast 20 Minuten lang dieselbe Art mit demselben Trupp vorbei.
   d Sekunden, v Versatz (damit nicht alle zugleich wechseln), p Wahrscheinlichkeit je Tageszeit (Dämmerung, Morgen, Tag, Abend, Nacht), handy Faktor am Handy,
   ab nur ab dieser Fensterbreite, rang wer bei vollem Bild Vorrang hat (klein zuerst), zone und nah Streifen auf dem Wasser am Computer und am Handy */
/* Säugetiere im Wasser und Robben am Strand stehen zuerst fest: Wer ihnen im Weg wäre, bekommt einen anderen Platz oder bleibt weg */
const ausweichen = (ms, dauer, bau) => {
  const L = Szene.E.tiere !== false && window.SzTiere?.belegt?.(ms, ms + dauer * 1000); if (!L?.size) return bau();
  const trifft = m => { const w = laenge(m.id) * .5; for (const [t, q] of L) { const z = lage(m, (t - ms) / 1000); if (!z || z.luft || z.flucht) continue; const s = z.s || tiefe(z.y), b = w * s; if (q.some(q => z.x + b > q.x0 && z.x - b < q.x1 && z.y > q.y0 && z.y < q.y1)) return true; } return false; };
  for (let i = 0; i < 8; i++) { const M = bau(); if (!M || !M.some(trifft)) return M; } return null;
};
const BLEIBT = 1200, amSee = (r, ms, k) => !st.trocken && (i => i && (IDX[i].f.w0 ? ausweichen(ms, k.d, () => wasser(r, i, ms, k.d - 40, k)) : k.n === "w1" && uferbesuch(r, i, ms, k.d)))(waehle(r, ms, "w", 6));
const vorbei = (r, ms, k, n) => { const b = Math.floor(n / k.block), g = wurf(k.n, "block", b), i = waehle(g, (b * k.block * k.d + k.v) * 1000, "l", 9); return i && luft(r, i, ms, k.d, g, n % k.block === 0); };
/* Auf dem Ast sitzt nur ein Kanal. Nachts sitzt eine Eule auf dem Ast oder im Mai eine Nachtigall */
const NACHT = /waldkauz|waldohreule|uhu|raufusskauz/, nachts = (r, ms) => { const l = ["waldkauz", "waldohreule", "uhu", "raufusskauz", "nachtigall"].map(i => [i, gern(i, ms, "a")]); let s = l.reduce((a, x) => a + x[1], 0) * r(); for (const [i, g] of l) if (g && (s -= g) <= 0) return i; return null; };
const singvogel = (a, n) => (r, ms, k) => { if (st.schilf) { const o = r() < .9 ? "h" : "t", i = waehle(r, ms, o, n + 2); return i && sitzbesuch(r, i, o, ms, k.d, k); } const o = ast && r() < a && phase(ms) % 4 ? "a" : "t", i = waehle(r, ms, o, n); return i && !NACHT.test(i) && sitzbesuch(r, i, o, ms, k.d, k); };
let denkt = false;   // während ein Auftritt ausgedacht wird, zählt im Schilf der ruhige Halm, dann ist er nach dem Neuladen derselbe
const WERK = { sitz, spritz, SCHWIMM, waehle, sitzbesuch, wasser, luft: vorbei, singvogel: (r, ms, k) => (i => i && !NACHT.test(i) && sitzbesuch(r, i, "t", ms, k.d, k))(waehle(r, ms, "t", 6)), wurf, laenge, phase, flug, falte, amPlatz, stueck, posen, klettert, da: id => !!IDX?.[id], vogel: neuerVogel, ART, kleid, meta: n => IDX?.[n], teile: () => TEILE(), blatt, plaetze, paarung, bogen, mitte, gang, schau, rand, ringe, wende, amBoden, tiefe, gehe, stehe, gern };
/* Am Strand haben Watvögel mit Küken (js/szene-kueken.js) im Fenster Vorrang */
const familie = (ms, k) => { const K = window.SzKueken, id = K?.wer(WERK, st, ms); if (!id) return null; const r = wurf("familie", k.n, ms); return ausweichen(ms, k.d, () => K.besuch(WERK, st, r, id, ms, k.d)); };
const KANAL = [
  { n: "h", rang: -1, d: BLEIBT, v: 150, p: [1, 1, 1, 1, 0], bau: (r, ms, k) => st.wald && window.SzHoehle?.besuch(WERK, st, r, ms, k.d) },   // Spechthöhle, js/szene-hoehle.js
  { n: "rd", rang: -1, d: BLEIBT, v: 380, p: [.42, .36, .15, .38, .2], bau: (r, ms, k) => st.schilf && window.SzSchilfVoegel?.rohrdommel(WERK, st, r, ms, k.d) },   // js/szene-schilf-voegel.js
  { n: "ra", rang: 10, d: BLEIBT, v: 380, p: [.6, .5, .35, .55, 0], bau: (r, ms, k, n) => st.schilf && window.SzSchilfVoegel && !besuch(KANAL.find(x => x.n === "rd"), n).M.length && SzSchilfVoegel.ralle(WERK, st, r, ms, k.d) },
  { n: "w1", rang: 1, nah: [.17, .33], d: BLEIBT, p: [1, 1, 1, 1, .9], bau: amSee, zone: [.17, .4] },
  { n: "w2", rang: 7, nah: [.07, .14], d: BLEIBT, v: 420, p: [.5, .72, .62, .6, .15], bau: amSee, zone: [.42, .7], klein: true, fern: true, handy: .3 },
  { n: "p", rang: 4, handy: .7, d: BLEIBT, v: 800, p: [.4, .6, .55, .55, 0], bau: (r, ms, k) => !st.trocken && (i => i && sitzbesuch(r, i, "p", ms, k.d, k))(waehle(r, ms, "p", 3)) },
  { n: "u", rang: 6, handy: .7, d: BLEIBT, v: 1000, p: [.5, .5, .4, .5, 0], bau: (r, ms, k) => !st.trocken && !st.meer && !st.schilf && (i => i && uferbesuch(r, i, ms, k.d))(waehle(r, ms, "u", 1)) },
  { n: "b", rang: 0, d: BLEIBT, p: [.8, 1, .95, .95, 0], bau: (r, ms, k) => st.meer && familie(ms, k) || (st.meer ? (i => i && ausweichen(ms, k.d, () => strandbesuch(r, i, ms, k.d, k)))(waehle(r, ms, "s", 6)) : st.trocken && (i => i && wiesenbesuch(r, i, ms, k.d))(waehle(r, ms, "b", 7))) },
  { n: "v", rang: 6, handy: .5, d: BLEIBT, v: 650, p: [.5, .55, .5, .5, 0], bau: (r, ms, k) => st.meer && (i => i && ausweichen(ms, k.d, () => strandbesuch(r, i, ms, k.d, k, true)))(waehle(r, ms, "v", 4)) },
  { n: "z", rang: 5, handy: .7, d: BLEIBT, v: 500, p: [.6, .8, .7, .8, .5], bau: (r, ms, k) => (st.trocken || st.meer || st.schilf) && (i => i && sitzbesuch(r, i, "z", ms, k.d, k))(waehle(r, ms, "z", 6)) },
  { n: "q", rang: 4, handy: .8, d: BLEIBT, v: 380, p: [.6, .9, .75, .75, .2], bau: (r, ms, k) => st.alpen && (i => i && sitzbesuch(r, i, "q", ms, k.d, k))(waehle(r, ms, "q", 6)) },   // Wipfel und Latschen
  { n: "s1", rang: 3, handy: .85, d: BLEIBT, v: 300, p: [.6, .85, .72, .72, 0], bau: singvogel(.5, 5) },
  { n: "s2", rang: 8, d: BLEIBT, v: 900, teil: 1, p: [.2, .42, .34, .34, 0], handy: .25, bau: (r, ms, k) => r() < (st.wald ? .6 : st.alpen ? .5 : .18) && !st.meer && !st.schilf ? (i => i && i !== (st.wald && window.SzHoehle?.besitzer(st)) && specht(r, i, ms, k.d))(waehle(r, ms, "k", 4)) : singvogel(0, 6)(r, ms, k) },
  { n: "e", rang: 2, d: BLEIBT, v: 600, p: [.35, 0, 0, 0, .8], bau: (r, ms, k) => ast && (i => i && sitzbesuch(r, i, "a", ms, k.d, k))(nachts(r, ms)) },
  { n: "l", rang: 12, handy: .55, d: 78, v: 11, block: 15, p: [.5, .55, .52, .6, .1], bau: vorbei },
  /* nur auf großen Bildschirmen: ganz hinten auf dem See, ein weiterer Platz, mehr Himmel */
  { n: "w3", rang: 9, ab: 1700, d: BLEIBT, v: 710, p: [.5, .7, .6, .6, .2], bau: amSee, zone: [.06, .14], klein: true },
  { n: "l2", rang: 13, ab: 1700, d: 97, v: 52, block: 12, p: [.3, .5, .45, .5, 0], bau: vorbei },
  { n: "s3", rang: 11, ab: 2100, teil: 2, d: BLEIBT, v: 100, p: [.2, .5, .45, .45, 0], bau: singvogel(0, 6) },
  /* nur ab Stufe 4 oder 5 des Reglers */
  { n: "w4", rang: 14, stufe: 4, handy: .8, nah: [.12, .24], d: BLEIBT, v: 250, p: [.5, .8, .75, .75, .2], bau: amSee, zone: [.26, .56], klein: true },
  { n: "b2", rang: 15, stufe: 4, handy: .7, d: BLEIBT, v: 730, p: [.5, .8, .75, .7, 0], bau: (r, ms, k) => st.meer ? (i => i && ausweichen(ms, k.d, () => strandbesuch(r, i, ms, k.d, k)))(waehle(r, ms, "s", 9)) : st.trocken && (i => i && wiesenbesuch(r, i, ms, k.d))(waehle(r, ms, "b", 10)) },
  { n: "s4", rang: 16, stufe: 4, handy: .7, d: BLEIBT, v: 450, teil: 3, p: [.4, .8, .7, .7, 0], bau: singvogel(0, 9) },
  { n: "l3", rang: 17, stufe: 5, handy: .8, d: 64, v: 30, block: 18, p: [.4, .7, .65, .7, .1], bau: vorbei },
  { n: "s5", rang: 18, stufe: 5, handy: .6, d: BLEIBT, v: 1050, teil: 4, p: [.3, .7, .6, .6, 0], bau: singvogel(0, 10) },
  { n: "w5", rang: 19, stufe: 5, handy: .5, nah: [.05, .1], d: BLEIBT, v: 900, p: [.4, .7, .65, .65, .2], bau: amSee, zone: [.1, .3], klein: true }
];
/* Wie viele Vögel zugleich da sein dürfen: am Handy drei, sonst nach Breite (1440: 6, 1920: 8, 2560: 11). Keil und Schwarm zählen wie zwei, Küken kaum */
for (const K of KANAL) { K.d0 = K.d; K.v0 = K.v || 0; K.block0 = K.block; }
const HOECHSTENS = () => Math.max(1, Math.round((st.handy ? 3 : klemm(Math.round(st.breit / 240), 4, 12)) * Szene.viel().zahl));
/* Regler „Wie viele Tiere?“: kürzere Fenster, höhere Wahrscheinlichkeit, ab Stufe 4 zusätzliche Kanäle. Kanäle auf dem Himmel (block) behalten ihre Länge */
let stufe = 0; const dabei = K => !(K.stufe > stufe) && !(K.ab > st.breit * (stufe > 4 ? 2 : stufe > 3 ? 1.4 : 1));
function einteilen() { const v = Szene.viel(); if (v.menge === stufe) return; stufe = v.menge; for (const K of KANAL) if (K.block) K.block = Math.max(4, Math.round(K.block0 * v.dauer / BLEIBT)); else { K.d = K.d0 * v.dauer / BLEIBT; K.v = K.v0 * v.dauer / BLEIBT; } besuche.clear(); begegnung?.leeren(); aktive = []; bild.ab = 0; }
const last = (b, t) => { let n = 0; for (const m of b.M) { const a = b.ms / 1000 + (m.S[0]?.a ?? 0); if (t >= a - 1 && t <= b.ms / 1000 + m.t + 1) n += m.kueken ? .12 : m.schwarm ? 2 : m.last || 1; } return n; };
/* Platz schaffen: Wer den niedrigeren Rang hat, kommt nicht oder mit kleinerem Trupp. Es zählt nur, was schon feststeht, deshalb bleibt alles eine Funktion der Uhr */
function lichten(k, b) {
  if (!b.M.length) return; const T0 = Math.min(...b.M.map(m => b.ms / 1000 + (m.S[0]?.a ?? 0))), T1 = Math.max(...b.M.map(m => b.ms / 1000 + m.t)), vor = [], max = Math.max(1, HOECHSTENS() - (window.SzTiere?.anzahl(b.ms) || 0));
  for (const K of KANAL) if (K.rang < k.rang && dabei(K)) for (let n = Math.floor((T0 - (K.v || 0)) / K.d) - 1; n * K.d + (K.v || 0) < T1; n++) vor.push(besuch(K, n));
  /* Zeitspannen aller anderen, zu voll kann es nur in dem Augenblick werden, in dem jemand dazukommt */
  const spannen = v => v.M.map(m => { const w = m.kueken ? .12 : m.schwarm ? 2 : m.last || 1; return [v.ms / 1000 + (m.S[0]?.a ?? 0) - 1, v.ms / 1000 + m.t + 1, w]; }), fest = vor.flatMap(v => v.I ||= spannen(v)).filter(i => i[1] >= T0 && i[0] <= T1);
  const voll = () => { const L = [...fest, ...spannen(b)]; for (const [t] of L) if (t <= T1) { const q = Math.max(t, T0); let n = 0; for (const i of L) if (q >= i[0] && q <= i[1]) n += i[2]; if (n > max + .9) return true; } return false; };
  while (b.M.length && voll()) { const m = b.M[0]; if (m.last || m.kueken || b.M.some(x => x.kueken) || b.M.length < 3) b.M = []; else b.M.pop(); }
}
const besuche = new Map(); let spaeter = false;
function besuch(k, n) {
  const id = k.n + ":" + n; let b = besuche.get(id); if (b && !(b.neu < performance.now())) return b; const alt = b, ms = (n * k.d + (k.v || 0)) * 1000, r = wurf(k.n, n), v = Szene.viel(), p = !dabei(k) ? 0 : Math.min(1, k.p[phase(ms)] * (st.schilf && k.n === "s2" ? 2 : 1) * (st.handy ? (k.handy ?? 1) ** (v.menge > 3 ? .5 : 1) : 1) * v.oft); b = { ms, M: [] }; spaeter = false; const vorher = denkt; denkt = true; if (r() < p) try { b.M = (st.fluss ? window.SzFlussVoegel?.besuch(WERK, st, r, ms, k, n) : k.bau(r, ms, k, n)) || []; } catch (e) { console.warn("Vögel", k.n, e); } denkt = vorher; b.M = b.M.filter(m => m.b); if (spaeter) b.neu = performance.now() + 700; spaeter = false; lichten(k, b); if (alt) for (const m of b.M) m.kommt = T; besuche.set(id, b); if (besuche.size > 600) { const a = [...besuche.keys()].slice(0, 200); a.forEach(x => besuche.delete(x)); } return b;
}

/* Später dazugekommen (sein Platz war weg und ist wieder da): heranfliegen statt auftauchen */
function herbei(m, z) { const u = (T - m.kommt) / 1000, d = 1.7; if (u > d || z.luft) { m.kommt = 0; return z; } const q = 1 - (1 - klemm(u / d)) ** 1.6, re = z.re !== false, x0 = re ? -60 : st.breit + 60; return { x: misch(x0, z.x, q), y: misch(z.y - 150, z.y, q ** 1.4) - mitte(m, z.s), fr: schlagbild(m, (u - d) * takt(m.id) * 1.25 + .125), re, rot: -.3 * klemm((q - .75) * 4), s: z.s, luft: true }; }

/* ---------- Ast am Rand und Pfähle im See ---------- */
const KRONE = [[], [], ["knospe"], ["bluete"], ["blatt", "#8fb35c", "#a9c573"], ["blatt", "#6f9c4c", "#8ab05e"], ["blatt", "#5f8c45", "#78a052"], ["blatt", "#5d8743", "#7a9c4f"], ["blatt", "#8d9a45", "#b9a04a"], ["blatt", "#d08a35", "#b9592b", "#dcb04a"], ["rest", "#b06a35", "#8f5a34"], []];
function astBauen(d) {
  ast = null; if (!st.jahr || st.meer || st.fluss || st.schilf || st.alpen) return; const r = wurf(tag(+d), "ast"); if (r() > (st.wiese ? .4 : .62)) return; const S = st.handy ? .62 : klemm(st.breit / 1440, .7, 1.25), rechts = r() < .7, L = 232 * S, H = 190 * S, D = Math.min(2, devicePixelRatio || 1), c = document.createElement("canvas"); c.width = L * D; c.height = H * D; const x = c.getContext("2d"); x.scale(D, D); x.lineCap = x.lineJoin = "round";
  if (!st.held && st.breit < 1080) return;   // kein freier Rand neben den Fächern
  const li = (st.tl || st.h.licht), F = (h, a) => { const n = parseInt(h.slice(1), 16), q = [n >> 16, n >> 8 & 255, n & 255].map((v, i) => Math.round(v * (li[i] * .82 + .18))); return `rgba(${q},${a ?? 1})`; }, mo = d.getMonth(), kr = KRONE[mo], schnee = st.jahr === "winter";
  /* Hauptast von rechts nach links, leicht hängend; gezeichnet wird immer nach links, gespiegelt für den linken Rand */
  const h0 = H * .46, stamm = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return { x: L + 6 - t * L * .93, y: h0 - Math.sin(t * 2.3) * 20 * S + t * t * 32 * S + Math.sin(t * 13 + r() * .3) * 1.6 * S, b: misch(8.6, 1.5, t ** .75) * S }; }), zweige = [];
  const zieh = P => { for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; x.strokeStyle = F("#5b4d42"); x.lineWidth = b.b; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; x.strokeStyle = F("#94826f", .75); x.lineWidth = b.b * .3; x.beginPath(); x.moveTo(a.x, a.y - a.b * .24); x.lineTo(b.x, b.y - b.b * .24); x.stroke(); } };
  for (const [t, w, l] of [[.3, -2.2, .30], [.46, 2.5, .34], [.6, -2.45, .26], [.75, 2.75, .22], [.86, -2.7, .17]]) { const a = stamm[Math.round(t * 40)], P = [{ ...a, b: a.b * .6 }]; let q = w + (r() - .5) * .3; for (let i = 0; i < 12; i++) { q += (r() - .5) * .22; const v = P[i]; P.push({ x: v.x + Math.cos(q) * l * L / 12, y: v.y - Math.sin(-q) * l * L / 12 * .8, b: misch(a.b * .55, .8 * S, i / 11) }); } zweige.push(P); }
  zweige.forEach(zieh); zieh(stamm);
  const alle = [stamm.slice(12), ...zweige.map(z => z.slice(2))], spitze = (n, f) => alle.forEach(P => { const m = Math.round(P.length * n); for (let i = 0; i < m; i++) { const j = r() * (P.length - 1), a = P[Math.floor(j)], b = P[Math.ceil(j)]; f(misch(a.x, b.x, j % 1), misch(a.y, b.y, j % 1), Math.atan2(b.y - a.y, b.x - a.x), a.b); } });
  const laub = [], blattForm = (X, Y, w, l, f) => { x.save(); x.translate(X, Y); x.rotate(w); x.fillStyle = f; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(l * .25, -l * .34, l * .7, -l * .3, l, 0); x.bezierCurveTo(l * .7, l * .3, l * .25, l * .34, 0, 0); x.fill(); x.strokeStyle = "rgba(255,255,255,.16)"; x.lineWidth = .6 * S; x.beginPath(); x.moveTo(l * .1, 0); x.lineTo(l * .9, 0); x.stroke(); x.restore(); };
  if (kr[0] === "blatt" || kr[0] === "rest") spitze(kr[0] === "rest" ? .22 : 1.15, (X, Y, w) => { const a = w + (r() < .5 ? -1 : 1) * zw(r, .5, 1.3) + .15, l = zw(r, 9, 15) * S, f = aus(r, kr.slice(1)); laub.push({ X, Y, w: a, l, f }); blattForm(X, Y, a, l, F(f)); });
  if (kr[0] === "knospe" || !kr.length) spitze(kr.length ? .6 : .3, (X, Y, w) => { laub.push({ art: "knospe", X: X + Math.cos(w - .8) * 2.4 * S, Y: Y + Math.sin(w - .8) * 2.4 * S, w: w - .8, l: 2.3 * S, f: kr.length ? "#8d9a55" : "#6a5244" }); x.fillStyle = F(kr.length ? "#8d9a55" : "#6a5244"); x.beginPath(); x.ellipse(X + Math.cos(w - .8) * 2.4 * S, Y + Math.sin(w - .8) * 2.4 * S, 2.3 * S, 1.2 * S, w - .8, 0, 7); x.fill(); });
  if (kr[0] === "bluete") spitze(.95, (X, Y, w) => { if (r() < .3) { laub.push({ X, Y, w: w - 1, l: 6 * S, f: "#a3bd6c" }); return blattForm(X, Y, w - 1, 6 * S, F("#a3bd6c")); } const R = zw(r, 2, 2.9) * S, X1 = X + zw(r, -4, 4) * S, Y1 = Y + zw(r, -5, 4) * S; laub.push({ art: "bluete", X: X1, Y: Y1, w, l: R }); for (let i = 0; i < 5; i++) { x.fillStyle = F(i % 2 ? "#fbeef1" : "#f6dde4"); x.beginPath(); x.ellipse(X1 + Math.cos(i * 1.257 + w) * R, Y1 + Math.sin(i * 1.257 + w) * R, R * .95, R * .72, i * 1.257 + w, 0, 7); x.fill(); } x.fillStyle = F("#c9808f"); x.beginPath(); x.arc(X1, Y1, R * .4, 0, 7); x.fill(); });
  if (schnee) [stamm, ...zweige].forEach(P => { x.strokeStyle = F("#f7fafd"); for (let i = 1; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; if (Math.sin(i * 1.9 + P.length + a.x * .11) < -.55) continue; x.lineWidth = Math.min(4 * S, a.b * .62 + .9 * S); x.beginPath(); x.moveTo(a.x, a.y - a.b * .5); x.lineTo(b.x, b.y - b.b * .5); x.stroke(); } });
  const sitze = [.62, .4, .74, .5, .3, .84].map(t => { const a = stamm[Math.round(t * 40)]; return { x: a.x, y: a.y - a.b * .5 - (schnee ? 1.6 * S : 0) + .8 }; }); ast = { stamm, zweige, laub, c, L, H, rechts, sitze, y: st.held ? st.wl * .77 - h0 : st.hoch * .29 - h0, h0, licht: li.join() };
}
/* Der Ast wiegt sich und federt, wenn jemand landet */
function astWinkel() { const t = T / 1000; let w = Szene.bewegt() ? Math.sin(t * .55) * .004 + Math.sin(t * 1.3) * .002 : 0; for (const m of aktive) for (const l of m.lande || []) { const u = m.u - l; if (u > 0 && u < 3) w -= .0011 * Math.min(40, laenge(m.id) * .5) * Math.exp(-u * 2.2) * Math.cos(u * 10); } return w; }
function astPunkt(i) { if (!ast) return null; const s = ast.sitze[i], w = ast.w || 0, dx = s.x - ast.L, dy = s.y - ast.h0, X = ast.L + dx * Math.cos(w) - dy * Math.sin(w), Y = ast.h0 + dx * Math.sin(w) + dy * Math.cos(w); return { x: ast.rechts ? st.breit - ast.L + X : ast.L - X, y: ast.y + Y }; }
function maleAst(c) { if (!ast) return; ast.w = astWinkel(); c.save(); c.translate(ast.rechts ? st.breit : 0, ast.y + ast.h0); if (!ast.rechts) c.scale(-1, 1); c.rotate(ast.w); c.drawImage(ast.c, -ast.L, -ast.h0, ast.L, ast.H); c.restore(); }
function pfaehleBauen() {
  pfaehle = []; if (!st.jahr || st.trocken || st.schilf) return; if (st.meer) { const l = (st.kueste?.buhne || []).filter(p => p.x > 20 && p.x < st.breit - 20 && p.nass), n = st.handy ? 3 : 6; pfaehle = l.sort((a, b) => b.h - a.h).slice(0, n).sort((a, b) => a.x - b.x); return; } const B = st.breit, D = st.hoch - st.wl, r = wurf("pfahl"); for (const [u, h, f] of st.handy ? [[.775, 25, .2], [.83, 33, .24]] : [[.762, 30, .33], [.79, 40, .37], [.822, 24, .31]]) { const fuss = st.wl + D * f, H = h * (st.held ? .86 : st.s); if (st.ufer(u * B) < fuss + 6) continue; pfaehle.push({ x: u * B, fuss, h: H, y: fuss - H, b: (st.held ? 4.4 : 6.4 * st.s), neig: (r() - .5) * .08 }); }
}
function malePfaehle(c) {
  if (st.meer) return;   // die Buhne malt szene-kueste.js
  const li = (st.tl || st.h.licht), F = (a, q = 1) => `rgba(${a.map((v, i) => Math.round(v * (li[i] * .85 + .12)))},${q})`;
  for (const p of pfaehle) { const kx = p.x + p.neig * p.h, b = p.b / 2; c.save(); c.globalAlpha *= .3; c.fillStyle = F([70, 60, 52]); for (let i = 0; i < 6; i++) { const y = p.fuss + i * p.h * .12, w = Math.sin(T / 420 + i * 1.7 + p.x) * (.5 + i * .3); c.fillRect(p.x - b + w - p.neig * p.h * i * .12, y, p.b, p.h * .12 + .4); } c.restore();
    const g = c.createLinearGradient(p.x - b, 0, p.x + b, 0); g.addColorStop(0, F([142, 128, 112])); g.addColorStop(.45, F([112, 99, 86])); g.addColorStop(1, F([66, 57, 50])); c.fillStyle = g; c.beginPath(); c.moveTo(p.x - b, p.fuss); c.lineTo(kx - b * .94, p.y + 1); c.lineTo(kx + b * .94, p.y + .4); c.lineTo(p.x + b, p.fuss); c.ellipse(p.x, p.fuss, b, b * .3, 0, 0, Math.PI); c.fill();
    c.fillStyle = F(st.jahr === "winter" ? [246, 249, 253] : [168, 152, 133]); c.beginPath(); c.ellipse(kx, p.y + .8, b * .96, b * .34, 0, 0, 7); c.fill(); c.strokeStyle = F([48, 41, 36], .4); c.lineWidth = .7; c.beginPath(); c.moveTo(p.x - b * .3, p.fuss - 2); c.lineTo(kx - b * .25, p.y + p.h * .2); c.moveTo(p.x + b * .35, p.fuss - p.h * .2); c.lineTo(kx + b * .3, p.y + p.h * .3); c.stroke(); c.fillStyle = F([52, 60, 48], .55); c.fillRect(p.x - b, p.fuss - p.h * .13, p.b, p.h * .13);
    c.strokeStyle = `rgba(255,255,255,${.26 * (1 - .75 * st.dunkelheit)})`; c.lineWidth = .8; c.beginPath(); c.ellipse(p.x, p.fuss + b * .2, b * 1.5 + Math.sin(T / 700 + p.x) * .6, b * .5, 0, 0, 7); c.stroke(); }
}

/* ---------- Zeichnen ---------- */
let aktive = [], sicht = [], zuletzt = 0, basis = 0, stand = 0, reaktion = null;
function bildchen(c, img, f, k, al) { c.globalAlpha = al; if (roh) { const z = SzSchilf.zelle(img, f); if (z) c.drawImage(z, 0, 0, f[2], f[3], -f[4] * k, -f[5] * k, f[2] * k, f[3] * k); return; }
  if (st.fluss) { const t = c.getTransform(), z = flusszelle(img, f, k * Math.hypot(t.a, t.b)), q = k / z.r; c.drawImage(z, -f[4] * k - q, -f[5] * k - q, z.width * q, z.height * q); return; }
  c.drawImage(img, f[0], f[1], f[2], f[3], -f[4] * k, -f[5] * k, f[2] * k, f[3] * k); }
/* Kreisen: Es gibt KREIS Bilder je Runde (k0, k1 …), eine Runde dauert um 11 Sekunden. Einzeln gezeigt ruckelt das, deshalb dreht sich der Vogel dazwischen stufenlos weiter:
   Die Flügel liegen fast in einer Ebene, also lässt sich jedes Bild ein Stück um die Hochachse weiterdrehen (kreisSicht rechnet diese Ebene ins Bild). Die beiden Nachbarbilder werden so auf dieselbe Richtung gebracht und ineinander überblendet.
   Blick 38 Grad von unten wie in tools/voegel/bilder.js, Seitenneigung im Mittel 12 Grad */
const KREIS = 28, kreisSicht = g => { const S = Math.sin(38 / 360 * TAU), C = Math.cos(38 / 360 * TAU), s = Math.sin(12 / 360 * TAU), q = Math.cos(12 / 360 * TAU); return new DOMMatrix([Math.cos(g), S * Math.sin(g), Math.sin(g) * q, C * s - S * Math.cos(g) * q, 0, 0]); }, kreisFlaeche = {};
function kreisbild(c, m, kreis, km, al) {
  const i = Math.floor(kreis), q = kreis - i, F = [i % KREIS, (i + 1) % KREIS].map(n => m.b.F["k" + n]); if (!F[0] || !F[1]) return false;
  const t = c.getTransform(), d = Math.hypot(t.a, t.b), x0 = Math.floor(t.e), y0 = Math.floor(t.f), R = Math.ceil(Math.max(...F.map(f => Math.hypot(Math.max(f[4], f[2] - f[4]), Math.max(f[5], f[3] - f[5])) / (f[6] || 1))) * km * d * 1.12) + 2;
  const x = kreisFlaeche[roh] ||= document.createElement("canvas").getContext("2d", { willReadFrequently: roh }), l = x.canvas; if (Math.min(l.width, l.height) < 2 * R) l.width = l.height = 2 * R + 16; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, l.width, l.height); x.imageSmoothingQuality = "high"; x.globalCompositeOperation = "lighter";   // „lighter“: Beide Anteile ergeben zusammen genau einen deckenden Vogel
  F.forEach((f, n) => { const a = n ? q : 1 - q; if (a < .004) return; const k = km / (f[6] || 1), z = roh ? SzSchilf.zelle(m.b.img, f) : flusszelle(m.b.img, f, k * d), v = roh ? 1 : z?.r, o = roh ? 0 : 1; if (!z) return; x.globalAlpha = a;
    x.setTransform(new DOMMatrix([1, 0, 0, 1, R + t.e - x0, R + t.f - y0]).multiply(kreisSicht(kreis / KREIS * TAU)).multiply(kreisSicht((i + n) / KREIS * TAU).inverse()).scale(k * d / v)); x.drawImage(z, -f[4] * v - o, -f[5] * v - o); });
  c.save(); c.setTransform(1, 0, 0, 1, x0 - R, y0 - R); c.globalAlpha = al; c.drawImage(l, 0, 0, 2 * R, 2 * R, 0, 0, 2 * R, 2 * R); c.restore(); return true;
}
/* Das passende Wendebild. z.gier: 0 nach rechts (oder gespiegelt nach links), 90 vom Betrachter weg, -90 auf ihn zu. Gewöhnliche Flugbilder schauen bei -14 schon etwas her */
function wendebild(m, z, fr) {
  const g = z.gier < 0 ? misch(-14, -90, z.gier / -90) : misch(-14, 90, z.gier / 90), p = /^f(\d)/.exec(fr)?.[1]; z.blick = -14; if (p === undefined) return null; const b = Math.abs(g + 14) > 8 && wendeblatt(m.b.n); if (!b?.da) return null;
  let j = -1, best = Math.abs(g + 14); b.r.forEach((x, i) => { if (Math.abs(x - g) < best) { best = Math.abs(x - g); j = i; } }); const f = b.b[j + "." + p]; if (!f) return null; z.blick = b.r[j]; return { img: st.fluss ? b.img : getoent(b), f, q: b.f };
}
/* Von Nahem hat er den Fisch schon gefressen (vogel3d-fang.js): Dann ist er auch hier für diesen Fang weg */
function ohneFisch(m, z) {
  if (m.satt === true) m.satt = T; if (Math.abs(T - m.satt) > 8000) { m.satt = 0; return z; }
  const o = f => f && f.replace(/^y\d.*$/, z.nass && !z.ganz ? "w0" : "s0").replace(/^F/, "f").replace(/^A/, "a"); return { ...z, fr: o(z.fr), vor: o(z.vor) };
}
function maleVogel(c, m, z) {
  if (z.loch) { const l = z.loch; SzHoehle.imLoch(c, l, () => maleVogel(c, m, { ...z, loch: null }), st); const s = sicht.at(-1); if (s?.m === m) Object.assign(s, { z, x0: l.x - l.w * 1.1, x1: l.x + l.w * .6, y0: l.y - l.h * .8, y1: l.y + l.h * .6 }); return; }
  if (m.satt) z = ohneFisch(m, z);
  const b = m.b; if (!b.da) return; const ein = klemm((performance.now() - b.da) / 700) * (z.al ?? 1), img = st.fluss ? b.img : getoent(b), re = reaktion && reaktion.m === m && performance.now() < reaktion.bis && !z.luft; let fr = z.fr, vor = z.vor, mi = z.mi; if (re && /^[ws][0-36](~|$)/.test(fr)) { const x = z.nass ? "w1" : m.nur === "k" ? "s2" : "s1", n = performance.now(); if (b.F[x]) ({ fr, vor, mi } = schau(gang(b, fr, x), sanft(klemm(Math.min(n - reaktion.ab, reaktion.bis - n) / 220)))); }
  let f = b.F[fr] || b.F[z.luft ? "f8" : z.nass ? "w0" : "s0"] || Object.values(b.F)[0], wimg = null, k; const km = mass(m, z.s); k = km / (f[6] || 1); const fv = vor && mi < 1 ? b.F[vor] : null, hopp = re ? Math.sin(klemm((performance.now() - reaktion.ab) / 260) * Math.PI) * 4 * z.s : 0, X = z.x, Y = z.y - (z.nass ? 0 : hopp), dir = z.re ? 1 : -1;
  const dichte = Math.hypot(c.getTransform().a, c.getTransform().b); c.save(); c.translate(X, Y);
  if (z.nass && !z.ganz) {   // Spiegelbild in Streifen, dann der Vogel bis zur Wasserlinie
    const sink = z.sink || 0, H = Math.max(0, f[5] * k - sink), n = Math.max(3, Math.min(9, Math.round(H / 4))), t = T / 1000; c.save(); c.scale(dir, 1); for (let i = 0; i < n; i++) { const h = H / n, w = Math.sin(t * 2.1 + i * 1.25 + m.ph * 9) * (.35 + i * .3) * z.s; c.globalAlpha = ein * .34 * (1 - i / n * .75); c.save(); c.translate(w, (i + .5) * h * .78); c.scale(1, -1); streifenbild(c, img, f, Math.max(0, f[5] - (sink + (i + 1) * h) / k), h / k, -f[4] * k, -h * .4, f[2] * k, h * .8, k * dichte); c.restore(); } c.restore();
    c.save(); if (z.rot) c.rotate(z.rot * dir); c.beginPath(); c.moveTo(-200, .5); c.quadraticCurveTo(0, 1.6 * z.s, 200, .5); c.lineTo(200, -300); c.lineTo(-200, -300); c.clip(); c.scale(dir, 1); c.translate(0, sink); if (fv) bildchen(c, img, fv, km / (fv[6] || 1), ein); bildchen(c, img, f, k, fv ? ein * mi : ein); c.restore();
    const lw = f[2] * k * .5, mx = (f[2] / 2 - f[4]) * k * dir; if (H > 3) { c.globalAlpha = ein * (.5 - .3 * st.dunkelheit); c.strokeStyle = "#fff"; c.lineWidth = .8; c.beginPath(); c.ellipse(mx * .7, 1.2 * z.s, lw * (.72 + .03 * Math.sin(t * 2 + m.ph * 8)), 1.9 * z.s, 0, .15, Math.PI - .15); c.stroke(); }
    if (z.zug > .05) { c.lineWidth = .9; const g = c.createLinearGradient(0, 0, -dir * 74 * z.s, 0); g.addColorStop(0, `rgba(255,255,255,${.5 * z.zug * (1 - .6 * st.dunkelheit)})`); g.addColorStop(1, "rgba(255,255,255,0)"); c.strokeStyle = g; c.globalAlpha = ein; for (const q of [-1, 1]) { c.beginPath(); c.moveTo(dir * lw * .55, .6); c.quadraticCurveTo(-dir * 22 * z.s, q * 3.4 * z.s + 1, -dir * 76 * z.s, q * 8.5 * z.s + 1.5); c.stroke(); } }
  } else if (z.wat) {   // im flachen Wasser: Beine tauchen ein
    const H = f[5] * k - z.wat, t = T / 1000, n = 10; c.save(); c.scale(dir, 1); for (let i = 0; i < n; i++) { const h = H / n; c.globalAlpha = ein * .26 * (1 - i / n * .7); c.save(); c.translate(Math.sin(t * 2 + i) * (.3 + i * .14), (i + .5) * h * .62); c.scale(1, -1); streifenbild(c, img, f, f[5] - (z.wat + (i + 1) * h) / k, h / k, -f[4] * k, -h * .32, f[2] * k, h * .64, k * dichte); c.restore(); } c.restore();
    c.save(); c.beginPath(); c.rect(-300, -400, 600, 400); c.clip(); c.translate(0, z.wat); c.scale(dir, 1); if (fv) bildchen(c, img, fv, km / (fv[6] || 1), ein); bildchen(c, img, f, k, fv ? ein * mi : ein); c.restore(); c.globalAlpha = ein * .5; c.strokeStyle = "#fff"; c.lineWidth = .7; c.beginPath(); c.ellipse(0, .4, 9 * z.s + Math.sin(t * 1.6) * .8, 2 * z.s, 0, 0, 7); c.stroke();
  } else {
    if (z.unter !== undefined && z.nass) { c.beginPath(); c.rect(-200, -300, 400, 300 + z.linie - Y); c.clip(); c.translate(0, z.unter); }
    /* beim Hopsen bleiben Schatten und Halme am Boden */ const hoch = (z.grund ?? z.y) - z.y + hopp;
    if (z.boden) { c.globalAlpha = ein * .2 * (1 - st.dunkelheit * .6); c.fillStyle = "#1d2a1c"; c.beginPath(); c.ellipse(dir * 3 * z.s, .5 + hoch, f[2] * k * .3, 2.6 * z.s, 0, 0, 7); c.fill(); }
    const w = z.gier !== undefined && !z.fisch && wendebild(m, z, fr); if (w) { z.rot = (z.rot || 0) + z.neig * dir; f = w.f; k = km / w.q; wimg = w.img; } if (z.rot) c.rotate(z.rot * dir); if (z.kreis !== undefined && !vor && kreisbild(c, m, z.kreis, km, ein)); else if (w) { c.scale(dir, 1); bildchen(c, w.img, f, k, ein); } else { c.scale(dir * (z.eng ?? 1), 1); if (fv) bildchen(c, img, fv, km / (fv[6] || 1), ein); bildchen(c, img, f, k, fv ? ein * mi : ein); } c.setTransform(c.getTransform().scale(dir, 1));
    if (z.boden && m.nur !== "s") { c.translate(0, hoch); halme(c, m, z); }
  }
  c.restore(); c.globalAlpha = 1;
  const x0 = X - (dir > 0 ? f[4] : f[2] - f[4]) * k, y0 = Y - f[5] * k + (z.sink || 0) + (z.wat || 0), y1 = z.nass || z.wat ? Y + 2 : Y + (f[3] - f[5]) * k; sicht.push({ m, id: m.id, f: m.f || undefined, x0, x1: x0 + f[2] * k, y0, y1, vorn: !!z.fest, sitzt: z.sitzt, z, k, bf: f, wimg });
}
/* Ein paar Halme vor den Füßen, im Winter ein wenig Schnee */
function halme(c, m, z) { const li = (st.tl || st.h.licht), wi = st.jahr === "winter", F = (wi ? st.alpen ? [206, 213, 224] : [236, 242, 250] : st.alpen ? { fruehling: [146, 142, 88], sommer: [132, 146, 82], herbst: [172, 142, 82] }[st.jahr] : st.jahr === "herbst" ? [150, 143, 84] : [118, 146, 84]).map((v, i) => Math.round(misch([206, 214, 168][i], v, wi || st.alpen ? 1 : .35 + .6 * klemm((z.s - .4) / .5)) * (li[i] * .85 + .12))), w = wurf(Math.round(z.x / 26), m.id), b = (6 + ART[m.id].cm * .13) * z.s; c.globalAlpha = klemm((performance.now() - m.b.da) / 700); if (wi) { c.fillStyle = `rgb(${F})`; c.beginPath(); c.ellipse(0, 1.4 * z.s, b * 1.1, 2 * z.s, 0, 0, 7); c.fill(); return; } c.lineCap = "round"; for (let i = 0; i < 7; i++) { const x = (w() - .5) * 2.6 * b, h = (2.5 + w() ** 2 * 6) * z.s * (m.kueken ? .5 : 1); c.strokeStyle = `rgba(${F.map(v => Math.round(v * (.8 + w() * .4)))},.95)`; c.lineWidth = (st.alpen ? .4 : .8) + z.s * .5; c.beginPath(); c.moveTo(x, 2 * z.s); c.quadraticCurveTo(x, -h * .5, x + (w() - .5) * h * .7, -h); c.stroke(); } }
function effekte(c, m) {
  const E = m.E?.filter(e => m.u > e.a - 4 && m.u < e.b + 4) || []; for (const e of E.length ? [...m.fx.filter(f => !E.some(e => f.a > e.a - .4 && f.a < e.b)), ...E.flatMap(e => e.m.fx)] : m.fx) { const u = m.u - e.a; if (u < 0 || u > e.d) continue; if (e.span) { SzHoehle.spaene(c, e, u, st); continue; } const s = tiefe(e.y); if (e.tr) { c.fillStyle = "#fff"; const w = wurf(e.a, m.id); for (let i = 0; i < 9; i++) { const vx = (w() - .5) * 62 * s * e.g, vy = -(26 + w() * 58) * s * e.g, y = vy * u + 170 * s * u * u; if (y > 1) continue; c.globalAlpha = .75 * (1 - u / e.d) * (1 - st.dunkelheit * .6); c.beginPath(); c.arc(e.x + vx * u, e.y + y, (.6 + w() * 1.1) * s, 0, 7); c.fill(); } continue; }
    const q = u / e.d, R = (6 + 40 * q ** .7) * s * e.g; c.globalAlpha = .55 * (1 - q) ** 1.4 * (1 - st.dunkelheit * .6); c.strokeStyle = "#fff"; c.lineWidth = 1.1 * (1 - q * .5); c.beginPath(); c.ellipse(e.x, e.y + 1, R, R * .26, 0, 0, 7); c.stroke(); } c.globalAlpha = 1;
}
/* Starenschwarm am Abend: viele Punkte auf einer Form, die sich dehnt, faltet und wandert */
let STARE = null; function schwarm(c, m, u, d) {
  STARE ||= (() => { const r = wurf("stare"); return Array.from({ length: 300 }, () => { const a = r() * TAU, b = Math.acos(2 * r() - 1), q = r() ** .45; return [Math.sin(b) * Math.cos(a) * q, Math.cos(b) * q, Math.sin(b) * Math.sin(a) * q, r() * 6]; }); })();
  const [ya, yb] = oben(), B = st.breit, k = st.handy ? .55 : 1, q = u / d, X = (m.re ? misch(-.25, 1.25, q) : misch(1.25, -.25, q)) * B, Y = st.held ? misch(ya, yb, .62 + .2 * Math.sin(u * .19 + m.saat)) : st.hoch * (.115 + .025 * Math.sin(u * .19 + m.saat)), w = u * .5 + m.saat, li = (st.tl || st.h.licht); c.fillStyle = c.strokeStyle = `rgb(${li.map(v => Math.round(34 + v * 22))})`; c.lineWidth = 1.1; c.lineCap = "round"; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const farbe = q => `rgb(${li.map((v, i) => Math.round(q[i] * (.25 + .75 * v)))})`, hell = m.watt && farbe([246, 244, 238]), dunkl = m.watt && farbe([112, 100, 86]);   // Watvögel blitzen beim Wenden hell auf
  STARE.slice(0, st.handy ? 150 : 300).forEach(([a, b, e, f]) => { const s = Math.sin(w + a * 1.9), t = Math.cos(w * .73 + e * 2.1), x = X + (a * (120 + 46 * Math.sin(w * .6)) + s * 34 + e * 30 * t) * k, y = Y + (b * (34 + 18 * t) + s * a * 26 + Math.sin(w * 1.3 + a * 3) * 11) * k, h = Math.sin(u * 17 + f) * 1.6, g = 2.1 * (1 + e * .25); if (m.watt) c.strokeStyle = Math.sin(w * 1.5 + a * 1.2) > .35 ? hell : dunkl; c.globalAlpha = .62 + e * .2; c.beginPath(); c.moveTo(x - g, y - h); c.lineTo(x, y); c.lineTo(x + g, y - h); c.stroke(); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); c.globalAlpha = 1;
  sicht.push({ m, id: m.id, x0, x1, y0, y1 });
}
function lage(m, u) { const S = m.S; let i = S.length - 1; if (!S.length || u < S[0].a) return null; while (i > 0 && S[i].a > u) i--; const s = S[i]; return u > s.a + s.d + .02 ? null : s.z(Math.min(u - s.a, s.d)); }
/* Während einer Begegnung (js/szene-begegnung.js) gilt deren Ablauf, davor und danach der eigene */
function jetztLage(m, u) { const E = m.E?.find(e => u >= e.a && u < e.b); if (!E) return lage(m, u); const z = lage(E.m, u); return !z || z.flucht || isFinite(z.x + z.y + z.s) ? z : lage(m, u); }
/* Sitzplatz weg (Fach umsortiert, Suche zu): auffliegen statt verschwinden */
function flucht(m, z) { const f = m.flucht ||= { t: T, x: m.lx ?? z.x, y: m.ly ?? z.y, re: z.re }, u = (T - f.t) / 1000; if (u > 5) return null; return { x: f.x + (f.re ? 1 : -1) * (60 * u + 60 * u * u), y: f.y - 10 - 46 * u - 26 * u * u, fr: "f" + Math.floor(u * takt(m.id) * 1.2 % 1 * 8), re: f.re, rot: -.35, s: z.s, luft: true }; }
/* Uhr: echte Zeit oder die gestellte (Tests), die dann von dort weiterläuft */
function uhr(t, B) { const j = Szene.jetzt().getTime(); if (j !== basis) { basis = j; stand = t + Szene.versatz(); } let z = j + (t - stand); if (!B) z = Math.floor(z / 60000) * 60000 + 30000; return z; }

function bauen(s) {
  if (!an || !Szene.E.voegel) return; st = s; index(); einteilen(); const d = s.d, k = [s.breit, s.hoch, s.wl, s.ort, s.jahr, tag(+d)].join(); pfaehleBauen(); if (k !== key) { key = k; besuche.clear(); begegnung?.leeren(); aktive = []; } if (k + (st.tl || st.h.licht).map(v => v.toFixed(2)) !== bauen.a) { bauen.a = k + (st.tl || st.h.licht).map(v => v.toFixed(2)); astBauen(d); }
}
/* Alle Bilder da, die gerade gebraucht werden? (szene.js blendet erst dann ein) */
const geladen = () => !an || !Szene.E.voegel || !holt || !!IDX && !!bild.ab && aktive.every(m => !m.b?.img || m.b.da);
function bild(c, dt, t, s, B) {
  sicht = []; if (!Szene.E.voegel || !st) return; st = s; einteilen(); T = uhr(t, B); zuletzt = performance.now(); bild.ab ||= zuletzt; const ein = klemm((zuletzt - bild.ab) / 700), deko = () => { c.save(); c.globalAlpha = ein; maleAst(c); c.globalAlpha = ein; malePfaehle(c); c.restore(); }; if (!IDX || window.SzTiere && !SzTiere.bereit()) return deko();   // die Säugetiere zählen mit, sie stehen zuerst fest
  aktive = []; const l = [];
  for (const k of KANAL) {
    const q = T / 1000 - (k.v || 0), n = Math.floor(q / k.d); const spart = x => !B && !besuche.has(k.n + ":" + x) && performance.now() - zuletzt > 8;   // Auftritte über mehrere Bilder verteilt ausdenken, damit nichts stockt
    if (q / k.d - n > 1 - 25 / k.d && !spart(n + 1)) besuch(k, n + 1); if (!B && k.n === "l") continue;
    for (const x of [n - 1, n]) { if (x < n && !besuche.has(k.n + ":" + x) || spart(x)) continue; const b = besuch(k, x), u = (T - b.ms) / 1000; for (const m of b.M) { m.u = u; kurveNah(m, u); const e = m.S.at(-1); if (!e || u > e.a + e.d + 6) continue; aktive.push(m); m.b.zuletzt = T; if (m.schwarm) { schwarm(c, m, u, e.d); continue; } let z = m.flucht ? { s: m.ls } : jetztLage(m, u); if (z?.flucht || m.flucht) z = flucht(m, z); else if (z) { m.lx = z.x; m.ly = z.y; m.ls = z.s; if (m.kommt) z = herbei(m, z); } if (m.flucht && T - m.flucht.t > 8000 && b.neu === undefined) b.neu = performance.now(); l.push([m, z, k.n === "l"]); } }
  }
  if (B && Szene.bewegt() && !st.schilf) for (const [m, u] of begegnung?.gaeste(T, zuletzt) || []) { m.u = u; kurveNah(m, u); aktive.push(m); m.b.zuletzt = T; l.push([m, lage(m, u), m.fern]); }
  if (st.schilf) { imRaum(c, l); return aufraeumen(); }
  for (const [m, z, fern] of l) if (fern && z) maleVogel(c, m, z); deko();   // hoch oben hinter dem Ast
  for (const [m, z, fern] of l) if (z?.luft && !fern) maleVogel(c, m, z);
  const unten = l.filter(([, z]) => z && !z.luft && !z.sitzt).sort((a, b) => (a[1].vorne ?? a[1].y) - (b[1].vorne ?? b[1].y));
  for (const [m] of l) if (m.fx.length || m.E) effekte(c, m); for (const [m, z] of unten) { if (st.wald) { imWald(c, m, z); continue; } maleVogel(c, m, z); if (st.alpen && z.boden) hinterFels(c, sicht.at(-1), z.grund ?? z.y); if (st.alpen) { if (z.boden) vorPflanzen(c, sicht.at(-1), z.grund ?? z.y); } else if (st.fluss) z.unterw || SzFlussVoegel.davor(c, st, sicht.at(-1), m, z); else if (z.nass || z.wat || z.boden) verdecken(c, sicht.at(-1)); }
  for (const [m, z] of l) if (z?.sitzt) maleVogel(c, m, z);
  aufraeumen();
}
const aufraeumen = () => { if (blaetter.size > 26) for (const [n, b] of blaetter) if (T - b.zuletzt > 600000) blaetter.delete(n); };
/* Im Schilf: Jeder Vogel wird auf eine eigene kleine Leinwand gezeichnet, szene-schilf.js stellt sie zwischen die Halme. Was über dem Schilf fliegt oder auf den Kacheln sitzt, kommt wie sonst auf die Leinwand der Seite */
const kleinbild = new WeakMap();
function imRaum(c, l) {
  const R = window.SzSchilf?.raum?.(), L = [], q = Math.min(2, devicePixelRatio || 1);
  for (const [m] of l) if (m.fx.length) { if (!R) effekte(c, m); else for (const e of m.fx) if (e.tr || e.y === undefined) continue; else if (!e.da && m.u >= e.a && m.u < e.a + .4) { e.da = 1; const z = SzSchilf.tiefeAn(e.y), g = SzGrund.schilf.P; SzSchilf.ring((e.x - g.xc) * z / g.f, z, .55 * e.g); } else if (m.u < e.a) e.da = 0; if (R) { const f = m.fx; m.fx = f.filter(e => e.tr); effekte(c, m); m.fx = f; } }
  const zeige = (v, m) => { const s = sicht.at(-1); if (v !== m && s?.m === m) { s.m = v; s.wimg ||= m.b.img; } };   // angetippt wird der Vogel selbst, nicht sein Bilderblatt am Halm
  for (const [v, z] of l) { const m = z?.hm || v; if (!z || !m.b.da) continue; m.b.zuletzt = T; const f = m.b.F[z.fr] || m.b.F.s0 || m.b.F.w0, r = Math.hypot(Math.max(f[4], f[2] - f[4]), Math.max(f[5], f[3] - f[5])) * mass(m, z.s) / (f[6] || 1) * 1.08 + 3;
    if (!R || z.fest || z.y - r < R.oben + 4) { maleVogel(c, m, z.sitzt ? amHalm(m, z) : z); zeige(v, m); continue; }
    const k = SzSchilf.tierblatt(kleinbild.get(v), Math.max(8, Math.ceil(2 * r * q))), n = k.width, x = k.x; kleinbild.set(v, k); x.setTransform(n / 2 / r, 0, 0, n / 2 / r, n / 2, n / 2); x.translate(-z.x, -z.y);
    const y = z.sitzt ? amHalm(m, z) : z; roh = true; try { maleVogel(x, m, { ...y, ganz: true, boden: false, wat: 0 }); } finally { roh = false; } zeige(v, m);
    const lang = ART[m.id].cm / 100, tz = z.vorne ? SzSchilf.tiefeAn(z.vorne) - z.nahe : z.halt?.z ? z.halt.z - (z.halt.sorte === "totholz" ? .04 : z.halt.sorte === "knick" ? .7 : .35) : z.nass || z.wat ? SzSchilf.tiefeAn(z.y) : z.boden && m.id === "rohrdommel" ? SzSchilf.tiefeAn(z.y) - .16 : R.f / (z.s * 127 / SCHILFMASS()); L.push({ m: v, c: k, x: z.x, y: z.y, r, z: Math.max(1.6, tz), sink: (z.sink || 0) + (z.wat || 0), zug: z.nass && z.zug > .05 ? (z.re ? 1 : -1) * z.zug * .5 : 0, lang, sitz: z.halt, kraft: z.halt?.nr === undefined ? 0 : (z.halt.x < st.breit / 2 ? 1 : -1) * klemm(.05 * (ART[m.id].cm / 13) ** 1.6 * z.halt.u, .02, .4) });
  }
  if (R) SzSchilf.setzeTiere(L, "voegel");
}
/* Haltung am Halm: eigene Bilder h0 bis h7, sonst das Sitzbild, am senkrechten Halm schräg aufgerichtet */
const HALMBILD = { s0: "h0", s1: "h1", s2: "h2", s3: "h3", s5: "h5", s6: "h4", s7: "h1", s4: "h0" };
function amHalm(m, z) {
  if (z.hm || z.halt?.nr === undefined) return z; const p = z.halt.p(), w = p?.neig || 0; if (hat(m, "h0") && z.halt.sorte === "halm") { const o = f => f && (HALMBILD[f.split("~")[0]] || "h0"); return { ...z, fr: o(z.fr), vor: undefined, rot: w * (z.re ? 1 : -1) }; }
  const auf = z.halt.sorte === "rispe" ? .35 : klemm(1.15 - Math.abs(w) * 1.1, .1, .85); return { ...z, rot: -auf * (ART[m.id].cm > 25 ? .25 : 1) };
}
/* Böschung, Halme und Bäume vorn liegen über dem Vogel */
const imWald = (c, m, z) => SzWald.hinter(c, x => { maleVogel(x, m, z); return sicht.at(-1); }, (x, h) => { if (z.boden) hinterFels(x, h, z.grund ?? z.y); if (z.nass || z.wat || z.boden) verdecken(x, h); });
/* Berge und Wald: Felsen, Farne, Büsche und Bäume, deren Fuß näher ist, liegen über dem Vogel */
function hinterFels(c, h, y) { if (!h) return; const x = Math.max(0, Math.floor(h.x0 - 6)), w = Math.min(st.breit, Math.ceil(h.x1 + 6)) - x, o = Math.max(0, Math.floor(h.y0 - 6)), u = Math.min(st.hoch, Math.ceil(h.y1 + 8)); if (w <= 0) return; if (st.alpen) return st.davor(c, x, o, w, u, y); for (const e of st.schichten || []) { const q = e.c.width / st.breit, a = Math.max(o, e.y), b = Math.min(u, e.y + e.h); if (e.fuss > y && b > a && !(st.wald && SzWald.vorTier(c, st, e, x, o, w, u, y))) c.drawImage(e.c, x * q, (a - e.y) * q, w * q, (b - a) * q, x, a, w, b - a); } }
/* Berge: nur Pflanzen, deren Fuß näher ist als der des Vogels */
let wuchs = { t: -1e9 };
function vorPflanzen(c, h, y) { const p = h && document.querySelector("#szHimmel .sz-pf"); if (!p?.width) return; if (performance.now() - wuchs.t > 4000) wuchs = { t: performance.now(), l: window.SzPflanzen?.liste?.() || [] }; const g = p.width / st.breit; for (const b of wuchs.l) { if (b.y <= y) continue; const r = Math.max(12, b.h * .8), a = Math.max(0, h.x0 - 4, b.x - r), e = Math.min(st.breit, h.x1 + 4, b.x + r), v = Math.max(0, h.y0 - 4, b.y - b.h * 1.3), z = Math.min(st.hoch, h.y1 + 8, b.y + 5); if (e > a && z > v) c.drawImage(p, a * g, v * g, (e - a) * g, (z - v) * g, a, v, e - a, z - v); } }
function verdecken(c, h) { const v = st.vorn; if (!v || !h) return; const x = Math.max(0, Math.floor(h.x0 - 4)), w = Math.min(st.breit, Math.ceil(h.x1 + 4)) - x, y = Math.max(v.y, Math.floor(h.y0 - 4)), b = Math.min(st.hoch, Math.ceil(h.y1 + 14)) - y; if (w <= 0 || b <= 0) return; let nah = false; for (let i = 0; i <= 4; i++) if (st.boden(x + w * i / 4) < y + b + 30 * st.s || x + w * i / 4 < st.breit * .2 || x + w * i / 4 > st.breit * .8) nah = true; if (!nah) return; const q = v.c.width / st.breit; c.drawImage(v.c, x * q, (y - v.y) * q, w * q, b * q, x, y, w, b); const p = document.querySelector("#szHimmel .sz-pf"); if (p?.width) { const g = p.width / st.breit; c.drawImage(p, x * g, y * g, w * g, b * g, x, y, w, b); } }

/* ---------- Sammlung ---------- */
let letzter = null;
function treffer(x, y, r = 8) {
  if (!st || performance.now() - zuletzt > 1500 && Szene.bewegt()) return null; const w = st.held ? scrollY : 0; let best = null;
  for (let i = sicht.length - 1; i >= 0; i--) { const s = sicht[i], ein = Math.min(3, (s.x1 - s.x0) * .08), dx = Math.max(s.x0 + ein - x, 0, x - s.x1 + ein), dy = Math.max(s.y0 - (y + w), 0, y + w - s.y1 - (s.vorn ? 9 : 0)), d = Math.hypot(dx, dy); if (d <= r && (!best || d < best.d)) best = { id: s.id, f: s.f, x: (s.x0 + s.x1) / 2, y: s.y0 - w, u: s.y1 - w, d, vorn: s.vorn, m: s.m, z: s.z, k: s.k, bf: s.bf, wimg: s.wimg }; }
  if (best?.z) best.bild = st.fluss && !best.wimg ? getoent(best.m.b) : best.wimg || best.m.b.ton || best.m.b.img; letzter = best; return best;
}
function getippt(id) { if (!letzter || letzter.id !== id) return; reaktion = { m: letzter.m, ab: performance.now(), bis: performance.now() + 1700 }; }
function portraet(ziel, id, f) {   // f: m oder w, dahinter ein Kleid, etwa "m-schlicht" oder "-winter"
  const [g, kl] = (f || "").split("-"); return Sammlung.bild(ziel, PFAD, id + (g === "w" ? "-w" : "") + (kl ? "-" + kl : ""));
}
const stoerer = [(a, b) => st && Szene.E.tiere && window.SzTiere?.stoert(a, b) || []], begegnung = window.SzBegegnung?.({ ART, KANAL, BLEIBT, TAU, get st() { return st; }, get ast() { return ast; }, get IDX() { return IDX; }, stoerer, klemm, weich, misch, zw, aus, wurf, phase, gern, besetzung, kleid, blatt, laenge, tiefe, besuch, dabei, rundenhoehe, last, HOECHSTENS, plaetze, freiesWasser, oben, rand, stueck, hat, mitte, mass, gang, schau, sanft, posen, zeige, falte, wende, amPlatz, amBoden, takt, schlagbild, fluegel, flug, bogen, ringe, spritz, ruhe, drehe, schwimme, tauche, hebeAb, gleiteAus, bade, sitz, stehe, gehe, kormoranTrocknet, fliege, lage, SCHRITT, SCHWIMM, SCHREITER, TIEF });
window.Sammlung?.quelle?.("vogel", { ART, treffer, portraet, getippt });
if (window.StartVorab?.mit("voegel")) index();   // beim Laden: Verzeichnis holen, während die Landschaft noch entsteht
const weg = () => { st = null; sicht = []; aktive = []; bild.ab = 0; };
return { sicht: () => sicht, probe: { luft, wurf, male: maleVogel, boden: (c, m, z) => imWald(c, m, z) } /* für Tests */, imSchilf, get meer() { return !!st?.meer; }, geladen, bereit: () => !an || !Szene.E.voegel || !!IDX, ART, gern, kleid, index, bauen, bild, weg, treffer, portraet, laenge, besetzung, waehle, phase, KANAL, dabei, besuch, ufer: x => st?.ufer(x), stoerer, begegnung, stand: () => aktive.map(m => ({ id: m.id, f: m.f, k: !!m.kueken, z: jetztLage(m, m.u) })), sicht: () => sicht, bilder: blaetter, ast: () => ast, pfaehle: () => pfaehle, deko: (c, ohneAst) => { if (!st || !Szene.E.voegel) return; if (!ohneAst) maleAst(c); malePfaehle(c); } };
})();
