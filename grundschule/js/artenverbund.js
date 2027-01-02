/* Artenverbund: trägt zu einer Art alles zusammen, was es in der App gibt, für die eine große Ansicht (js/steckbriefschau.js).
     Artenverbund.sammle(art)            → { fotos, spuren, meine, toene, folge, gift, text, kx, wo }, jedes Feld leer, wenn es nichts gibt
     Artenverbund.auf([{ name, latein, sammlung, e }], i, { satz, reiter, foto })   öffnet die Ansicht beim i-ten Eintrag, die übrigen zum Blättern
   Ein Eintrag aus einer Sammlung (e, Format in js/artenstimmen.js) bekommt den Steckbrief aus den Büchern dazu (Artenbrowser.finde), wenn es einen gibt,
   sonst steht er für sich. satz = Bilder links („buch“, „fotos“, „spuren“, „meine“), reiter = Seite rechts („steckbrief“, „stimmen“, „klexikon“, „folge“, „wo“).
   wo = Themen, Stunden und Blätter aus daten/arten/themen.json (tools/arten_themen.py). */
window.Artenverbund = (() => {
"use strict";
const norm = s => String(s || "").toLowerCase().replace(/\(.*?\)/g, "").trim();
const zwei = s => String(s || "").split(/[,(]/)[0].replace(/[×.]/g, " ").trim().split(/\s+/).slice(0, 2).join(" ").toLowerCase();
const NATUR = ["tiere", "voegel", "pilze"];
const still = p => p.catch(() => null);
let themen = null;
const wo = () => themen ||= fetch("daten/arten/themen.json").then(r => r.json()).catch(() => { themen = null; return {}; });
const nachName = (l, namen) => l.find(x => namen.includes(norm(x.name)));
/* dieselbe Art: lateinischer Name, sonst der deutsche, wenn die lateinischen nicht widersprechen */
function gleich(l, a, namen) {
  const w = zwei(a.latein), z = w.includes(" ") && l.find(x => zwei(x.latein) === w); if (z) return z;
  const n = nachName(l, namen); return n && (!w || !n.latein || zwei(n.latein).split(" ")[0] === w.split(" ")[0]) ? n : null;
}
async function sammle(a) {
  const namen = [a.name, ...a.alias || []].map(norm), himmel = window.Steckbriefschau.stein(a), S = window.Artenstimmen, aus = { fotos: [], spuren: [], toene: [], folge: null, gift: "", text: "", kx: "", wo: {}, meine: [] };
  const [listen, spuren, pflanze, kx, w] = await Promise.all([
    himmel ? [] : Promise.all(NATUR.map(async id => ({ id, l: (await still(S.daten(id)))?.arten || [] }))),
    himmel ? null : still(S.daten("spuren")), himmel ? null : still(window.Pflanzenfotos.zu(a)), still(window.Klexikon.titelZu([a.name, ...a.alias || []])), wo()]);
  const t = a.eintrag ? { e: a.eintrag, id: a.sammlung } : listen.map(({ id, l }) => ({ id, e: gleich(l, a, namen) })).find(x => x.e);
  const sp = spuren && gleich(spuren.arten, a, namen);
  if (t && t.id !== "spuren") {
    const e = await S.nachladen(t.e).catch(() => t.e), p = S.paket(t.id, { ...e, fotos: e.fotos || [], toene: e.toene || [] });
    Object.assign(aus, { fotos: p.fotos, toene: p.toene, folge: p.folge, gift: e.gift || "", text: e.x || "", kx: e.kx || "" });
  } else if (pflanze) { aus.fotos = pflanze.fotos; aus.kx = pflanze.kx || ""; }
  if (sp) { aus.spuren = S.paket("spuren", sp).fotos; aus.kx ||= sp.kx || ""; }
  aus.kx ||= kx || "";
  const alle = [...new Set([a.name, ...a.alias || [], t?.e.name, sp?.name])].filter(x => w[x]); aus.wo = alle.length ? w[alle[0]] : {};
  /* Bilder aus den Themen und die eigenen Fotos kommen dazu, damit sie nicht extra liegen. Was schon da ist, nicht doppelt */
  const da = new Set([...a.bilder || [], ...aus.fotos, ...aus.spuren].map(b => b.src));
  for (const [src, titel, quelle, spur] of alle.flatMap(x => w[x].p || [])) {
    if (da.has(src)) continue; da.add(src);
    (spur ? aus.spuren : aus.fotos).push({ src, klein: window.kleinBild(src), titel, nach: quelle, app: true, fremd: () => ({ id: src, titel, eigen: src }) });
  }
  aus.meine = himmel || !window.MeineFotos?.verbunden() ? [] : await meine(a, [...namen, norm(t?.e.name)]);
  return aus;
}
/* eigene Fotos: gleicher lateinischer Name, sonst gleicher deutscher, wenn die lateinischen nicht widersprechen */
async function meine(a, namen) {
  const l = (await still(window.MeineFotos.fotos()))?.bilder || [], w = zwei(a.latein);
  return l.filter(b => { const z = zwei(b.lat); return w.includes(" ") && z === w || namen.includes(norm(b.titel)) && (!w || !z || z.split(" ")[0] === w.split(" ")[0]); })
    .map(b => ({ src: b.gross, klein: b.klein, titel: b.kurz, nach: "Eigenes Foto", fremd: b.fremd }));
}
/* Eintrag ohne Buch: nur Name und Bilder, der Rest kommt aus sammle() */
const ohneBuch = x => ({ id: "x-" + (x.latein || x.name), ids: [], name: x.name, art: "", latein: x.latein || "", alias: [], gruppe: x.sammlung === "voegel" ? "Vögel" : x.sammlung === "pilze" ? "Pilze" : "", untergruppe: "", lr: [], seiten: "", bilder: [], klein: x.klein || "",
  felder: [], erkennen: [], weitere: [], ohneBuch: true, eintrag: x.sammlung !== "spuren" && x.e || null, sammlung: x.sammlung });
async function auf(l, i = 0, opt = {}) {
  const d = await Artenbrowser.alle(), arten = [], da = new Map();
  l.forEach((x, j) => { const s = Artenbrowser.finde(d, x), a = s ? { ...s, eintrag: x.sammlung !== "spuren" && x.e || null, sammlung: x.sammlung, klein: x.klein || "" } : ohneBuch(x); if (da.has(a.id)) { da.set(j, da.get(a.id)); return; } da.set(a.id, arten.length); da.set(j, arten.length); arten.push(a); });
  const zeige = (a, o = {}) => window.Steckbriefschau.auf(a, { liste: arten, d, wechsel: n => zeige(n), zu: () => opt.zu?.(), blatt: (ids, leiste) => Artenbrowser.aufsBlatt(ids, "voll", d, leiste, 1), ...o });
  zeige(arten[da.get(i)], { satz: opt.satz, reiter: opt.reiter, foto: opt.foto });
}
return { sammle, auf };
})();
