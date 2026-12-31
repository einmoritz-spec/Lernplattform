/* Vogelschau: alle Vögel als lebendige 3D-Modelle, Seite #/sammlung/schau/<kennung>, geöffnet aus der Sammlung (js/sammlung.js).
   Gezeichnet wird in js/vogelschau-buehne.js. Modelle und kleine Bilder sind dieselben wie beim Heranzoomen und in der Sammlung, neue Arten erscheinen von selbst.
     Vogelschau.auf(kennung, { ART, kleider, zurueck })
   Sparsam: ein Modell nach dem anderen (rund 0,2 MB), im Ruhigen 30 Bilder je Sekunde, 60 nur bei Flug und Drehung. Wird es zu langsam, sinkt zuerst die Zahl der Bildpunkte, dann die der Federn.
   Ist die Übersicht offen oder der Tab verdeckt, steht alles. Ansehen zählt nicht als entdeckt. */
window.Vogelschau = (() => {
"use strict";
const ORT = (window.BILDORT || "") + "bilder/voegel/portraet/", MERK = "gsp.schau", esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, ZU = '<path d="M6 6l12 12M18 6 6 18"/>', RASTER = '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>', KREISEL = '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20.4 3.2v4.2h-4.2"/>', LUPE = '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.2 4.2"/>';
const klemm = (x, a, b) => Math.max(a, Math.min(b, x)), W = s => new Set(s.split(" "));
/* ---------- Wer gehört wohin ---------- */
const GRUPPEN = [["sing", "Singvögel"], ["andere", "Spechte, Tauben und andere"], ["greif", "Greifvögel"], ["eulen", "Eulen"], ["wasser", "Am Wasser"], ["enten", "Enten"]];
/* Rabenvögel und Schwalben gehören zu den Singvögeln */
const SING = W("rabenkraehe nebelkraehe saatkraehe kolkrabe elster eichelhaeher dohle alpendohle tannenhaeher rauchschwalbe mehlschwalbe uferschwalbe felsenschwalbe"), gruppe = (id, A) => SING.has(id) ? "sing" : GRUPPEN.some(g => g[0] === A.g) ? A.g : "andere";
/* Kleine Vögel, die lieber am Boden stehen, und große, die auf Ästen sitzen (wie tools/portraet/arten.js) */
const BODEN = W("bachstelze gebirgsstelze schafstelze feldlerche ohrenlerche wiesenpieper strandpieper bergpieper steinschmaetzer schneeammer schneesperling wasseramsel dohle alpendohle saatkraehe rabenkraehe nebelkraehe kolkrabe star rebhuhn fasan auerhuhn birkhuhn haselhuhn steinhuhn alpenschneehuhn wiedehopf ringeltaube tuerkentaube"), AST = W("eisvogel bienenfresser kuckuck hohltaube sperber");
/* wie oft in welcher Landschaft (r: See, Wiese, Wald, Alpen, Fluss, Schilf; ku: Küste) */
function wo(id, art, A, name) {
  const r = [...(A.r || "000000")].map(Number), kueste = Math.max(0, ...[...(A.ku || "")].slice(0, 5).map(Number)), flug = /-flug$/.test(name) || art.wesen?.gewichte && Object.entries(art.wesen.gewichte).every(([n, g]) => !g || n === "fliegen") && art.wesen.gewichte.fliegen > 0 || /^(mauersegler|alpensegler)$/.test(id);
  const platz = art.bau === "schwimmer" ? "wasser" : art.wesen?.klettern || art.bau === "specht" ? "stamm" : art.gross ? art.bau === "steher" && !AST.has(id) || BODEN.has(id) ? "boden" : "stamm" : BODEN.has(id) ? "boden" : "stamm";
  const berg = r[3] >= 2 && r[3] > Math.max(r[0], r[1], r[2]) || /^(steinadler|bartgeier|kolkrabe)$/.test(id), k = platz === "wasser" ? kueste >= 2 && kueste > r[0] ? "kueste" : "see" : berg ? "berge" : platz === "boden" ? kueste >= 2 && kueste > Math.max(r[1] - 1, r[0] - 1) && r[1] < 3 ? "kueste" : /^(auerhuhn|haselhuhn|waldschnepfe)$/.test(id) ? "wald" : "wiese" : r[5] >= 5 && r[5] / 3 > r[2] || r[0] > Math.max(r[1], r[2]) || r[4] > r[2] ? "see" : r[1] > r[2] ? "wiese" : "wald";
  return { platz, kulisse: k, flug };
}
const TATEN = { singen: "Singen", rufen: "Rufen", fliegen: "Fliegen", schwimmen: "Schwimmen", tauchen: "Tauchen", gruendeln: "Gründeln", klettern: "Klettern", klopfen: "Klopfen", trommeln: "Trommeln", huepfen: "Hüpfen", laufen: "Laufen", schreiten: "Laufen", picken: "Picken", wetzen: "Schnabel wetzen", schwanzwippen: "Schwanz wippen", haube: "Haube zeigen", lauern: "Lauern", ruetteln: "Rütteln", klappern: "Klappern", balz: "Balzen", kopfdrehen: "Kopf drehen", trocknen: "Flügel trocknen", putzen: "Putzen", strecken: "Strecken", schuetteln: "Schütteln", schlafen: "Schlafen", ruhen: "Ruhen" };
/* Nur was der Art eigen ist: Manche Bewegungen kann jedes Modell, gezeigt werden sie nur, wenn die Art sie auch von sich aus macht */
function taten(L, art) { const g = art.wesen?.gewichte || {}; return Object.entries(TATEN).filter(([n]) => L.taten.includes(n) && g[n] !== 0 && (!(n === "ruetteln" || n === "schreiten" && /^(greif|eule)$/.test(art.bau)) || g[n] > 0) && (n !== "laufen" || art.wesen?.gang === "laufen" || art.vh?.laufen) && (n !== "huepfen" || art.wesen?.gang !== "laufen")); }

/* ---------- Kleine Bilder ---------- */
/* In kleine Leinwände gezeichnet, das geladene Bild wird gleich wieder frei: Alle Arten zusammen brauchen so nur wenige Megabyte */
let stempel = null; const marken = () => stempel ||= fetch(ORT + "index.json").then(r => { if (!r.ok) throw new Error("portraet " + r.status); return r.json(); }).catch(e => { stempel = null; throw e; });
async function kleinbild(cv, id) { try { const I = await marken().catch(() => ({})), i = new Image(); i.src = I[id] ? `${ORT}${id}-k.webp?${I[id]}` : `${ORT}../${id}-p.webp`; /* neue Arten haben dort noch kein Bild */ await i.decode(); const d = Math.min(2, devicePixelRatio || 1), b = cv.width = 76 * d, h = cv.height = 58 * d, k = Math.min(b / i.naturalWidth, h / i.naturalHeight), x = cv.getContext("2d"), w = i.naturalWidth * k, t = i.naturalHeight * k; x.imageSmoothingQuality = "high"; x.drawImage(i, (b - w) / 2, (h - t) / 2, w, t); cv.classList.add("da"); } catch { } }

const kann = () => { if (!window.NahVogel3d?.bereit || !window.DecompressionStream) return false; try { const g = document.createElement("canvas").getContext("webgl2"); g?.getExtension("WEBGL_lose_context")?.loseContext(); return !!g; } catch { return false; } };

let S = null;   // die offene Schau
function auf(id, { ART, kleider, zurueck }) {
  if (S) { if (ART[id]) S.zeige(id); return; }
  const alle = Object.keys(ART), liste = GRUPPEN.map(([g, n]) => [n, alle.filter(i => gruppe(i, ART[i]) === g).sort((a, b) => ART[a].n.localeCompare(ART[b].n, "de"))]).filter(x => x[1].length), folge = liste.flatMap(x => x[1]), $ = s => el.querySelector(s), herkunft = document.activeElement;
  let zuletzt = ""; try { zuletzt = localStorage.getItem(MERK) || ""; } catch { } if (!ART[id]) id = ART[zuletzt] ? zuletzt : ART.eisvogel ? "eisvogel" : folge[0];
  const el = document.createElement("div"); el.className = "vs"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Alle Vögel in 3D");
  el.innerHTML = `<canvas class="vs-bild" role="img"></canvas>
    <header class="vs-kopf"><div class="vs-name" aria-live="polite"><h2></h2><p></p></div><div class="vs-kleid" role="group" aria-label="Kleid"></div></header>
    <div class="vs-ecke"><button type="button" class="vs-zu" aria-label="Schließen">${svg(ZU)}</button><button type="button" class="vs-rund" aria-label="Rundherum drehen" title="Rundherum" aria-pressed="false">${svg(KREISEL)}</button><button type="button" class="vs-lahm" aria-label="Zeitlupe" title="Zeitlupe" aria-pressed="false">¼×</button></div>
    <p class="vs-meldung" role="status" hidden></p>
    <footer class="vs-unten"><div class="vs-taten" role="group" aria-label="Bewegungen"></div>
      <div class="vs-wahl"><button type="button" class="vs-alle" aria-expanded="false">${svg(RASTER)}<span>Alle</span></button>
        <div class="vs-suche"><label>${svg(LUPE)}<input type="search" placeholder="Vogel suchen" aria-label="Vogel suchen" autocomplete="off" enterkeyhint="search"></label><button type="button" class="vs-fertig" aria-label="Übersicht schließen">${svg(ZU)}</button></div>
        <div class="vs-leiste">${liste.map(([n, l]) => `<section><h3>${esc(n)}<small>${l.length}</small></h3>${l.map(i => `<button type="button" data-id="${esc(i)}" aria-label="${esc(ART[i].n)}"><canvas aria-hidden="true"></canvas><span>${esc(ART[i].n)}</span></button>`).join("")}</section>`).join("")}<p class="vs-nichts" hidden>Kein Vogel mit diesem Namen.</p></div></div></footer>`;
  document.body.append(el); document.documentElement.classList.add("vs-offen"); const c = $(".vs-bild"), leiste = $(".vs-leiste"), knopf = i => leiste.querySelector(`[data-id="${CSS.escape(i)}"]`);
  const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); kleinbild(x.target.firstChild, x.target.dataset.id); } }), { root: leiste, rootMargin: "160px" }); leiste.querySelectorAll("[data-id]").forEach(b => io.observe(b));

  let b = null, I = null, nr = 0, offen = true, jetzt = "", weit = false, raf = 0, still = true;
  /* ---------- Bildtakt ---------- */
  let guete = 1, alt = 0, lebhaft = true, finger = false, warm = 0, n = 0, summe = 0, zeit = 0;
  const mass = () => { if (!b) return; const p = Math.min(1.75, devicePixelRatio || 1) * guete, w = Math.round(c.clientWidth * p), h = Math.round(c.clientHeight * p); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    /* freier Platz zwischen Name und Leiste */ const H = c.clientHeight, o = $(".vs-kopf").getBoundingClientRect().bottom, u = $(".vs-taten").getBoundingClientRect().top, frei = Math.max(H * .4, u - o); b.K.oy = klemm(1 - (o + u) / H, -.3, .4); b.K.hoch = klemm(frei / H * 1.02, .4, .9); };
  function lauf(t) {
    if (!offen) return; raf = requestAnimationFrame(lauf); if (weit || still) { alt = 0; return; } const schritt = lebhaft || finger ? 1000 / 60 : 1000 / 30, da = t - alt; if (alt && da < schritt - 5) return;
    const erst = !alt; alt = t; lebhaft = b.bild(erst ? 0 : Math.min(.05, da / 1000)); if (erst || da > 1200) return;
    /* zu langsam? Der erste Aufbau zählt nicht. Geurteilt wird nach 45 Bildern, auf schwachen Geräten schon nach anderthalb Sekunden */ if (warm < 600) { warm += Math.min(da, 100); return; } n++; summe += da / schritt; zeit += da; if (n >= 45 || zeit > 1500) { if (summe / n > 1.3) { if (guete > .55) { guete = Math.max(.5, guete * (summe / n > 3 ? .65 : .82)); mass(); } else if (b.B) b.B.dichte = Math.max(.45, b.B.dichte * .85); warm = 0; } n = summe = zeit = 0; }
  }
  /* ---------- Vogel wechseln ---------- */
  const melde = t => { const m = $(".vs-meldung"); m.textContent = t || ""; m.hidden = !t; };
  const kleidNamen = i => { const A = ART[i], L = kleider(A).map(([k, n]) => { const [g, kl] = (k || "").split("-"); return [i + (g === "w" ? "-w" : "") + (kl ? "-" + kl : ""), n]; }), o = L.length ? L : [[i, ""]]; if (I?.voegel[i + "-jung"]) { if (!o[0][1]) o[0][1] = "Altvogel"; o.push([i + "-jung", "Jungvogel"]); } if (I?.voegel["kueken-" + i]) { if (!o[0][1]) o[0][1] = "Altvogel"; o.push(["kueken-" + i, "Küken"]); } if (I?.voegel[i + "-flug"] && !I.voegel[i + "-flug"].fehlt) { if (!o[0][1]) o[0][1] = "Sitzend"; o.push([i + "-flug", "Im Flug"]); } return o.filter(x => !I || I.voegel[x[0]]); };
  function mitte(i, weich) { const k = knopf(i); if (!k) return; if (weit) return k.scrollIntoView({ block: "center" }); leiste.scrollTo({ left: k.offsetLeft - (leiste.clientWidth - k.offsetWidth) / 2, behavior: weich && !matchMedia("(prefers-reduced-motion:reduce)").matches ? "smooth" : "auto" }); }
  function beschriften(i) {
    const A = ART[i]; $("h2").textContent = A.n; $(".vs-name p").textContent = [A.l, A.cm && `${A.cm} cm lang`].filter(Boolean).join(" · "); c.setAttribute("aria-label", `${A.n} in 3D. Ziehen dreht die Ansicht.`); leiste.querySelectorAll('[aria-current="true"]').forEach(x => x.removeAttribute("aria-current")); knopf(i)?.setAttribute("aria-current", "true");
    const L = kleidNamen(i); $(".vs-kleid").innerHTML = L.length > 1 ? L.map(([m, n], k) => `<button type="button" data-kleid="${esc(m)}" aria-pressed="${!k}">${esc(n)}</button>`).join("") : "";
  }
  async function zeige(i, name) {
    const neuArt = i !== jetzt, m = ++nr, vorher = jetzt; if (neuArt) { jetzt = i; beschriften(i); mitte(i, !!vorher); try { localStorage.setItem(MERK, i); } catch { } const h = "#/sammlung/schau/" + i; if (location.hash !== h) history.replaceState(history.state, "", h); }
    name ||= i; el.querySelectorAll("[data-kleid]").forEach(x => x.setAttribute("aria-pressed", x.dataset.kleid === name)); melde("");
    const langsam = setTimeout(() => { if (m === nr) el.classList.add("laedt"); }, 350);
    try {
      I ||= await NahVogel3d.bereit(); if (!offen) return; if (!b) { b = VogelBuehne(c, I.bild); mass(); beschriften(i); mitte(i); }
      const bin = await NahVogel3d.daten(name, I); if (m !== nr || !offen) return; const art = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, new DataView(bin).getUint32(0, true))));
      /* kurz ausblenden, umsetzen, einblenden: nie springt ein halber Vogel ins Bild */
      if (!still && vorher) { c.classList.remove("da"); await new Promise(r => setTimeout(r, 170)); if (m !== nr || !offen) return; }
      const o = wo(i, art, ART[i], name), L = b.setze(bin, o); if (neuArt || !vorher) blick(true); el.dataset.kulisse = o.kulisse;
      const T = o.flug ? [] : taten(L, art); $(".vs-taten").innerHTML = T.map(([n, t]) => `<button type="button" data-tat="${n}">${t}</button>`).join(""); mass(); warm = 0; lebhaft = true; b.bild(.02); still = false; c.classList.add("da");
    } catch (e) { if (m !== nr || !offen) return; console.warn("Vogelschau:", e); melde(navigator.onLine === false ? "Ohne Internet lässt sich dieser Vogel nicht laden." : "Dieser Vogel lässt sich gerade nicht laden."); }
    finally { clearTimeout(langsam); if (m === nr) el.classList.remove("laedt"); }
  }
  const blick = gleich => { const K = b.K; K.zw = .42; K.ze = .09; K.zr = 40; if (gleich) { K.w = K.zw; K.e = K.ze; K.r = K.zr; } };
  const nachbar = d => zeige(folge[(folge.indexOf(jetzt) + d + folge.length) % folge.length]);

  /* ---------- Übersicht ---------- */
  const eingabe = $("input"), norm = s => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  function suche() { const q = norm(eingabe.value.trim()); let da = 0; leiste.querySelectorAll("section").forEach(s => { let k = 0; s.querySelectorAll("[data-id]").forEach(x => { const A = ART[x.dataset.id], t = !q || norm(A.n).includes(q) || norm(A.l || "").includes(q); x.hidden = !t; if (t) k++; }); s.hidden = !k; s.querySelector("small").textContent = k; da += k; }); $(".vs-nichts").hidden = da > 0; }
  function uebersicht(an) { if (weit === an) return; weit = an; el.classList.toggle("weit", an); $(".vs-alle").setAttribute("aria-expanded", an); if (!an && eingabe.value) { eingabe.value = ""; suche(); } mitte(jetzt); if (an) { if (matchMedia("(hover:hover)").matches) eingabe.focus({ preventScroll: true }); } else $(".vs-alle").focus({ preventScroll: true }); }
  eingabe.addEventListener("input", suche);

  /* ---------- Bedienung ---------- */
  const schalter = (k, an) => k.setAttribute("aria-pressed", an);
  el.addEventListener("click", e => {
    const k = e.target.closest("button"); if (!k) return;
    if (k.dataset.id) { const i = k.dataset.id; if (weit) uebersicht(false); if (i !== jetzt || still) zeige(i); }
    else if (k.dataset.kleid) zeige(jetzt, k.dataset.kleid); else if (k.dataset.tat) { b?.L?.tu(k.dataset.tat, Math.cos(b.K.w - b.L.H.dreh) > 0 ? 1 : -1); }
    else if (k.matches(".vs-zu")) zurueck(); else if (k.matches(".vs-alle")) uebersicht(true); else if (k.matches(".vs-fertig")) uebersicht(false);
    else if (b && k.matches(".vs-rund")) schalter(k, b.K.umlauf = !b.K.umlauf); else if (b && k.matches(".vs-lahm")) { b.K.tempo = b.K.tempo === 1 ? .25 : 1; schalter(k, b.K.tempo !== 1); }
  });
  const fi = new Map(); let ab = 0; const los = e => { fi.delete(e.pointerId); ab = 0; finger = fi.size > 0; };
  c.addEventListener("pointerdown", e => { if (!b) return; fi.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); finger = true; if (b.K.umlauf) { b.K.umlauf = false; schalter($(".vs-rund"), false); } }); c.addEventListener("pointerup", los); c.addEventListener("pointercancel", los);
  c.addEventListener("pointermove", e => { const a = fi.get(e.pointerId); if (!a) return; const K = b.K; if (fi.size === 1) { K.zw -= (e.clientX - a[0]) * .009; K.ze = klemm(K.ze + (e.clientY - a[1]) * .007, .015, 1.35); } fi.set(e.pointerId, [e.clientX, e.clientY]); if (fi.size === 2) { const [p, r] = [...fi.values()], d = Math.hypot(p[0] - r[0], p[1] - r[1]); if (ab) K.zr = klemm(K.zr * ab / d, 15, 62); ab = d; } });
  c.addEventListener("wheel", e => { e.preventDefault(); if (b) b.K.zr = klemm(b.K.zr * Math.exp(e.deltaY * .001), 15, 62); }, { passive: false }); c.addEventListener("dblclick", () => { if (b) blick(); });
  c.addEventListener("webglcontextlost", e => { if (!offen) return; e.preventDefault(); still = true; melde("Die 3D-Ansicht wurde angehalten. Bitte schließen und neu öffnen."); });
  /* Leiste mit dem Mausrad seitlich rollen */ leiste.addEventListener("wheel", e => { if (weit || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); leiste.scrollLeft += e.deltaY; }, { passive: false });
  const taste = e => {
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); weit ? uebersicht(false) : zurueck(); }
    else if (!weit && (e.key === "ArrowLeft" || e.key === "ArrowRight") && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); e.stopImmediatePropagation(); nachbar(e.key === "ArrowLeft" ? -1 : 1); }
    else if (e.key === "Tab") { const l = [...el.querySelectorAll("button,input")].filter(x => x.offsetParent), i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1 || i < 0) { e.preventDefault(); l.at(e.shiftKey ? -1 : 0).focus(); } }
  };
  document.addEventListener("keydown", taste, true); const ro = new ResizeObserver(mass); ro.observe(c); ro.observe($(".vs-kopf"));
  S = { zeige, get stand() { return { jetzt, guete, still, lebhaft, b }; }, weg() { offen = false; S = null; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener("keydown", taste, true); b?.weg(); b = null; el.remove(); document.documentElement.classList.remove("vs-offen"); if (herkunft?.isConnected) herkunft.focus({ preventScroll: true }); } };
  $(".vs-zu").focus({ preventScroll: true }); zeige(id); raf = requestAnimationFrame(lauf);
}
return { kann, auf, zu: () => S?.weg(), get stand() { return S?.stand; } };
})();
