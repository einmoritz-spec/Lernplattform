/* Magnetfeld, Sonnensturm und Polarlicht als fertig gerechnete Filme.  magnetfeld(feld) baut sie in ein beliebig großes Feld und gibt { weg, lage, … } zurück.
   Geöffnet wird es über „Magnetfeld“ in ../erde-mond/erde-mond.js; zurueck(ansicht) schaltet dorthin zurück. Aussehen: erde-mond.css.

   Warum Filme: Das 3D-Modell (drehen.js) hat Handys und Laptops einfrieren lassen. Ein Film läuft überall. Das 3D-Modell kommt erst mit „Selbst drehen“, vorher wird davon nichts geladen;
   ein gemerkter Stand oder Link öffnet immer den Film. Filme und Lage der Namen (schilder.json) rechnet tools/modell_magnetfeld_film.js aus dem 3D-Modell. */
import * as S from "./sturm.js";
import { INFO, INFO_ECHT, SPIEL, HALT, RAHMEN, FILM } from "./texte.js";
const HIER = new URL("./", import.meta.url).href, klemm = S.klemm;

/* stand, beiRege, beiRuhe, lage, foto, halt: siehe js/modelle.js */
export function magnetfeld(feld, { stand = null, beiRege = null, beiRuhe = null, zurueck = null, tempo = false } = {}) {
  const el = document.createElement("div"); el.className = "em mg film";
  el.innerHTML = `<video class="mg-film" muted playsinline preload="auto" aria-label="Film vom Magnetfeld der Erde"></video><div class="em-schilder" aria-hidden="true"></div>
    <div class="em-oben">${zurueck ? `<div class="em-ansicht" role="group" aria-label="Ansicht"><button data-z="sonne">Sonne</button><button data-z="erde">Erde</button><button data-z="mond">Mond</button><button data-z="alle">Zusammen</button><button aria-pressed="true">Magnetfeld</button></div>` : ""}
      <div class="em-ansicht${zurueck ? " em-modus" : ""}" role="group" aria-label="Was willst du sehen?"><button data-a="wind">Sonnenwind</button><button data-a="sturm">Sonnensturm</button><button data-a="licht">Polarlicht</button></div></div>
    <div class="em-unten"><div class="em-wert" aria-live="off"></div>
      <div class="em-regler"><button class="em-lauf"></button><input type="range" min="0" max="1" step="0.001" aria-label="Ablauf des Sonnensturms"></div><div class="em-schalter"></div></div>
    <button class="em-i" aria-label="Erklärung und Quellen" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/></svg></button>
    <div class="em-info" hidden></div><button class="mg-start" aria-label="Sonnensturm abspielen" hidden>${SPIEL}</button><div class="em-lade"></div>`;
  feld.append(el);
  const $ = s => el.querySelector(s), v = $("video"), regler = $("input"), info = $(".em-info"), lade = $(".em-lade"), ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const Z = { ansicht: "wind", film: 0, sued: false, namen: true, laeuft: false }, abb = { x: 0, y: 0, w: 1, h: 1 };
  let W = 1, H = 1, tot = false, da = false, name = "", hinweis = "", id = 0, orte = null, still = false, dreh = null, drehLaedt = false; const filme = new Map();
  v.muted = true; v.disableRemotePlayback = true;

  /* ---------- Film holen und zeigen ---------- */
  const hoch = () => H > W * 1.05, art = () => hoch() ? "hoch" : "quer", wahl = () => (Z.ansicht === "licht" && Z.sued ? "sued" : Z.ansicht) + "-" + art();
  /* ganz laden, dann abspielen: So stockt nichts mehr, und springen geht sofort */
  const holen = n => { if (!filme.has(n)) filme.set(n, fetch(`${HIER}${n}.webm`).then(r => { if (!r.ok) throw Error(n + " " + r.status); return r.blob(); }).then(b => URL.createObjectURL(b)).catch(e => { filme.delete(n); throw e; })); return filme.get(n); };
  const meldung = t => { lade.textContent = t; lade.hidden = !t; };
  async function zeigeFilm() {
    const n = wahl(); if (n === name) return; name = n; da = false; delete el.dataset.stand; meldung("Der Film wird geladen …"); werte();
    try {
      const [u] = await Promise.all([holen(n), orte || fetch(HIER + "schilder.json").then(r => r.json()).then(j => { orte = j; })]); if (tot || name !== n) return;
      await new Promise((ok, nein) => { v.onloadeddata = ok; v.onerror = () => nein(v.error || Error("Film")); v.loop = Z.ansicht !== "sturm"; v.src = u; v.load(); }); if (tot || name !== n) return;
      if (Z.ansicht === "sturm" && Z.film) v.currentTime = sekunde(); da = true; el.dataset.stand = "fein"; meldung(""); if (hinweis) { const t = hinweis; hinweis = ""; $(".em-wert").textContent = t; setTimeout(() => tot || werte(), 4000); }
    } catch (e) { if (tot || name !== n) return; console.warn(e); name = ""; meldung("Der Film lässt sich hier nicht abspielen."); return; }
    legen(); lauf(Z.ansicht === "sturm" ? Z.laeuft : !ruhig); if (Z.ansicht === "wind") holen("sturm-" + art()).catch(() => {});
  }
  const sekunde = () => klemm(Z.film * FILM, 0, (v.duration || FILM) - .03);
  /* füllt das Feld, schneidet aber höchstens ein Viertel weg; sonst läuft der Rand ins Schwarze */
  function legen() {
    const r = RAHMEN[name.endsWith("hoch") ? "hoch" : "quer"], s = Math.min(Math.max(W / r.w, H / r.h), Math.min(W / r.w, H / r.h) * 1.3); Object.assign(abb, { w: r.w * s, h: r.h * s, x: (W - r.w * s) / 2, y: (H - r.h * s) / 2 });
    Object.assign(v.style, { left: abb.x + "px", top: abb.y + "px", width: abb.w + "px", height: abb.h + "px" }); v.classList.toggle("seiten", abb.x > 1); v.classList.toggle("oben", abb.y > 1); schilderSetzen();
  }

  /* ---------- Namen: Lage je Film alle Viertelsekunden, dazwischen gemittelt ---------- */
  const schilder = new Map();
  function schilderSetzen() {
    const liste = Z.namen && da && orte?.[name] || [], x = Z.ansicht === "sturm" ? v.currentTime * 4 : 0, i = Math.min(Math.floor(x), liste.length - 1), f = klemm(x - i, 0, 1), jetzt = liste[i] || [], dann = new Map((liste[i + 1] || jetzt).map(o => [o[0], o])), gibt = new Set();
    for (const a of jetzt) {
      const b = dann.get(a[0]) || a, [t, , , , punkt] = a; let s = schilder.get(t); if (!s) { const e = document.createElement("div"); e.className = "em-schild" + (punkt ? " ort" : ""); e.innerHTML = `<i>${t}</i>`; $(".em-schilder").append(e); s = { e, breit: e.firstElementChild.offsetWidth }; schilder.set(t, s); } gibt.add(t);
      const px = abb.x + S.misch(a[1], b[1], f) * abb.w, py = abb.y + S.misch(a[2], b[2], f) * abb.h, r = punkt ? 6 : s.breit / 2 + 6; s.e.style.opacity = px < 0 || px > W || py < 60 || py > H - 40 ? 0 : S.misch(a[3], b[3], f); if (punkt) s.e.classList.toggle("links", px + s.breit + 20 > W); s.e.style.transform = `translate(${klemm(px, r, Math.max(W - r, r)).toFixed(1)}px,${py.toFixed(1)}px)`;
    }
    for (const [t, s] of schilder) if (!gibt.has(t)) { s.e.remove(); schilder.delete(t); }
  }

  /* ---------- Bedienung ---------- */
  const setzt = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  function werte() {
    const sturm = Z.ansicht === "sturm"; $(".em-regler").hidden = !sturm; regler.value = Z.film; const t = S.SATZ(S.zeitBei(Z.film));
    setzt($(".em-wert"), sturm ? t : Z.ansicht === "wind" ? "Das Magnetfeld lenkt den Sonnenwind um die Erde" : (Z.sued ? "Südlicht" : "Nordlicht") + ", vom Weltall aus gesehen"); regler.setAttribute("aria-valuetext", t);
    const k = $(".em-lauf"), an = String(Z.laeuft); if (k.dataset.l !== an) { k.dataset.l = an; k.innerHTML = Z.laeuft ? HALT : SPIEL; k.setAttribute("aria-label", Z.laeuft ? "Anhalten" : "Abspielen"); } $(".mg-start").hidden = !(sturm && da && !Z.laeuft && (Z.film < .001 || Z.film > .999));
  }
  function leiste() {
    const kn = (k, t, an) => `<button data-s="${k}" aria-pressed="${!!an}">${t}</button>`; el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === Z.ansicht));
    $(".em-schalter").innerHTML = (Z.ansicht === "licht" ? kn("sued", "Südpol", Z.sued) : "") + kn("namen", "Namen", Z.namen) + `<button data-s="drehen">Selbst drehen</button>`; info.innerHTML = INFO[Z.ansicht] + INFO_ECHT; werte();
  }
  const lage = () => dreh ? dreh.lage() : { ansicht: Z.ansicht, film: Math.round(Z.film * 1000) / 1000, sued: Z.sued, namen: Z.namen };
  const ruhe = () => beiRuhe?.(lage());
  /* Nur der Sturm hat Anfang und Ende. Die anderen beiden laufen als Schleife, dort gibt es nichts anzuhalten */
  function lauf(an) {
    const sturm = Z.ansicht === "sturm", war = Z.laeuft; Z.laeuft = sturm && an; if (sturm && an && Z.film >= .999) { Z.film = 0; if (da) v.currentTime = 0; } werte(); if (!da) return;
    if (an && !still && !document.hidden) v.play().catch(e => { if (e.name === "AbortError" || tot) return; Z.laeuft = false; werte(); }); else v.pause();
    if (Z.laeuft) { beiRege?.(); id ||= requestAnimationFrame(takt); } else if (war) ruhe();
  }
  function takt() { id = 0; if (tot || !Z.laeuft || dreh) return; if (!v.seeking && da) Z.film = klemm(v.currentTime / FILM, 0, 1); werte(); schilderSetzen(); id = requestAnimationFrame(takt); }
  v.onended = () => { if (Z.ansicht === "sturm") { Z.film = 1; lauf(false); schilderSetzen(); } }; v.onseeked = () => schilderSetzen();
  $(".em-lauf").onclick = $(".mg-start").onclick = () => lauf(!Z.laeuft);
  regler.oninput = () => { Z.film = +regler.value; if (Z.laeuft) { Z.laeuft = false; v.pause(); } if (da) v.currentTime = sekunde(); werte(); }; regler.onchange = ruhe;
  function zeige(a) { Z.ansicht = a; Z.film = 0; Z.laeuft = false; v.pause(); leiste(); name = name === wahl() ? "" : name; zeigeFilm(); ruhe(); }   /* Der Sturm wartet auf den Abspielknopf: Liefe er schon, hielte ein Tipp darauf ihn an */
  $(".em-oben").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.z) zurueck(b.dataset.z); else if (b.dataset.a) zeige(b.dataset.a); };
  $(".em-schalter").onclick = e => { const k = e.target.closest("[data-s]")?.dataset.s; if (!k) return; if (k === "drehen") return drehen(); Z[k] = !Z[k]; leiste(); $(`[data-s="${k}"]`)?.focus({ preventScroll: true }); if (k === "sued") zeigeFilm(); else schilderSetzen(); ruhe(); };
  const infoZeigen = an => { info.hidden = !an; $(".em-i").setAttribute("aria-expanded", an); };
  $(".em-i").onclick = () => infoZeigen(info.hidden); el.addEventListener("keydown", e => { if (e.key === "Escape") infoZeigen(false); });

  /* ---------- 3D-Modell zum Selbstdrehen, erst auf Wunsch ---------- */
  async function drehen() {
    if (dreh || drehLaedt) return; drehLaedt = true; if (Z.laeuft) lauf(false); v.pause(); const l = lage();
    try {
      const mod = await import("./drehen.js"); if (tot) return; const d = mod.drehmodell(feld, { stand: l, beiRege, beiRuhe, zurueck, zumFilm, tempo }); if (d.fehler) { d.weg(); throw d.fehler; }
      dreh = d; el.hidden = true;
    } catch (e) { console.warn(e); if (!tot) { setzt($(".em-wert"), "Dieses Gerät kann das 3D-Modell nicht zeigen"); lauf(Z.ansicht !== "sturm"); } } finally { drehLaedt = false; }
  }
  function zumFilm(l, warum = "") { const d = dreh; dreh = null; d?.weg(); el.hidden = false; hinweis = warum; name = ""; Object.assign(Z, { ansicht: l.ansicht, film: l.film, sued: l.sued, namen: l.namen, laeuft: false }); leiste(); zeigeFilm(); ruhe(); }

  /* Der Stand kann aus einer Sicherung oder einem Link kommen: nur bekannte Werte nehmen */
  function wieder(l) {
    if (!l || typeof l !== "object") return; if (dreh) return dreh.wieder(l); if (["wind", "sturm", "licht"].includes(l.ansicht)) Z.ansicht = l.ansicht; if (Number.isFinite(l.film) && l.film >= 0 && l.film <= 1) Z.film = l.film; for (const k of ["sued", "namen"]) if (typeof l[k] === "boolean") Z[k] = l[k];
    Z.laeuft = false; leiste(); if (name === wahl()) name = ""; if (W > 1) zeigeFilm();
  }
  /* das Bild ohne Leisten, so wie es gerade zu sehen ist */
  async function foto() {
    if (dreh) return dreh.foto(); if (!da) throw new Error("kein Bild"); const k = v.videoWidth / abb.w, x = Math.max(-abb.x, 0) * k, y = Math.max(-abb.y, 0) * k, b = Math.min(W, abb.w) * k, h = Math.min(H, abb.h) * k, c = document.createElement("canvas"); c.width = b; c.height = h; c.getContext("2d").drawImage(v, x, y, b, h, 0, 0, b, h);
    return new Promise((ok, nein) => c.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92));
  }

  const weiter = () => { if (dreh || tot || !da) return; if (still || document.hidden) v.pause(); else if (Z.laeuft || Z.ansicht !== "sturm" && !ruhig && !fest) v.play().catch(() => {}); }; let fest = false;
  const ro = new ResizeObserver(() => { if (el.hidden) return; W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); if (name !== wahl()) zeigeFilm(); else if (da) legen(); }), io = new IntersectionObserver(e => { still = !e[0].isIntersecting; weiter(); });
  if (stand) wieder(stand); leiste(); W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); zeigeFilm(); ro.observe(el); io.observe(el); document.addEventListener("visibilitychange", weiter);

  return { el, Z, video: v, lage, wieder, foto, zeige, drehen, dreh: () => dreh, halt: () => { if (dreh) return dreh.halt(); fest = true; if (Z.laeuft) lauf(false); else v.pause(); },
    weg() { tot = true; dreh?.weg(); cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", weiter); v.onloadeddata = v.onerror = v.onended = v.onseeked = null; v.pause(); v.removeAttribute("src"); v.load(); filme.forEach(p => p.then(u => URL.revokeObjectURL(u), () => {})); el.remove(); } };
}
