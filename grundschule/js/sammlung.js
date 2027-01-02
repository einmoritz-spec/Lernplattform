/* Sammlung: Vögel, Säugetiere und Pflanzen, die man auf der Startseite antippt, Seite #/sammlung.
   Die Szene meldet je Gruppe eine Quelle an (js/szene-voegel.js, js/szene-tiere.js, js/szene-pflanzen.js), hier liegen Tippen, Namensschild, Speichern und die Seite:
     Sammlung.quelle("vogel" | "tier" | "pflanze", { ART, treffer, portraet, getippt })
       ART       { kennung: { n Name, l lateinisch, m [Monate] oder t [von, bis] als Monat.Tag, zeit "tag" | "nacht" | "daemmerung", wo, cm oder h Größe in cm,
                   f [["m", "Männchen"], ["w", "Weibchen"]], satz ein Satz zur Art für die Großansicht } }. Kennungen nie umbenennen, daran hängt der Fund.
       treffer(x, y, r)  nächste sichtbare Art im Umkreis r (Fenster) → { id, f, x, y, u, d, vorn } oder null; x, y = Oberkante Mitte, u = Unterkante, d = Abstand (0 = direkt),
                   vorn = sitzt vor einem Knopf oder einer Karte und darf dort angetippt werden
       portraet(leinwand, id, f)  zeichnet die Art eingepasst und durchsichtig, darf ein Promise liefern, geht auch ohne laufende Szene
       getippt(id)  freiwillig: kleine Reaktion der Art
   Gespeichert in gsp.funde (wird abgeglichen): { "vogel:stockente": { e erster Tag, z letzter Tag, n Tage, f ["m"], g 1 = in der Sammlung angesehen } } */
window.Sammlung = (() => {
  "use strict";
  const LS = "gsp.funde", ARTEN = { vogel: ["Vögel", "Vogel"], tier: ["Säugetiere", "Säugetier"], pflanze: ["Pflanzen", "Pflanze"] }, Q = {};
  const $ = (s, el = document) => el.querySelector(s), esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, RECHTS = svg('<path d="m9 6 6 6-6 6"/>');
  const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const jetzt = () => window.Szene?.jetzt?.() || new Date(), tag = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  /* ---------- Speicher ---------- */
  const lies = () => { try { const x = JSON.parse(localStorage.getItem(LS)); return x && typeof x === "object" && !Array.isArray(x) ? x : {}; } catch { return {}; } };
  const schreib = x => { try { localStorage.setItem(LS, JSON.stringify(x)); } catch { } menue(); };
  /* → true beim ersten Mal */
  function merke(art, id, f) {
    const x = lies(), k = art + ":" + id, h = tag(jetzt()), a = x[k], neu = !a?.e, e = x[k] = neu ? { e: h, z: h, n: 1 } : { ...a };
    if (!neu && e.z !== h) { e.z = h; e.n = (+e.n || 1) + 1; }
    if (f && !(Array.isArray(e.f) ? e.f : e.f = []).includes(f)) e.f = [...e.f, f];
    schreib(x); return neu;
  }
  function menue() {
    const k = $("#kSammlung"); if (!k) return; const x = lies(); k.hidden = !Object.keys(Q).length && !window.Landschaft;   // die Arten kommen erst mit der Landschaft (js/nachher.js)
    $("#sammZahl").hidden = !Object.keys(x).some(s => { const [a, id] = s.split(":"); return x[s]?.e && !x[s].g && (Q[a] ? Q[a].ART[id] : !window.Landschaft?.da && ARTEN[a]); });
  }
  addEventListener("storage", e => { if (e.key === LS) menue(); });
  function quelle(art, q) { if (!ARTEN[art] || !q?.ART) return; Q[art] = q; menue(); }

  /* ---------- Antippen auf der Startseite ----------
     Eigene Tipp-Erkennung statt „click“: Safari schickt auf leerer Fläche keinen Klick, und Rollen soll nichts auslösen */
  const FRAGE = { vogel: "Welcher Vogel ist das?", pflanze: "Welche Pflanze ist das?", tier: "Welches Tier ist das?" };
  const KNOPF = "a,button,.stw,.st-such,.overlay,.hg-panel,.st-schub,#kopf,input,label,.sz-fest,.zt,#smSchild";
  const daheim = () => document.body.classList.contains("startseite") && !document.body.classList.contains("st-bearb") && !window.Nah?.offen();
  let ab = null, schluck = 0;
  function such(x, y, ziel, r) {
    const knopf = ziel?.closest?.(KNOPF); if (ziel?.closest?.(".overlay,.hg-panel,.st-schub,#kopf,#smSchild,.zt")) return null; let best = null;
    /* Kleiner Vogel auf der Kante: Am oberen Rand des Knopfs zählt der Finger auch knapp daneben, weiter unten gilt der Knopf */
    const rand = knopf && !knopf.matches(".sz-fest") && r > 8 && y - knopf.getBoundingClientRect().top < 9 ? 9 : 0;
    for (const art of Object.keys(ARTEN)) { const t = Q[art]?.treffer?.(x, y, knopf ? rand : r); if (!t || !Q[art].ART[t.id] || knopf && !t.vorn) continue; if (!best || (t.d || 0) < (best.d || 0)) best = { ...t, art }; }
    return best;
  }
  document.addEventListener("pointerdown", e => {
    ab = null; if (!e.isPrimary || e.button || !daheim()) return;
    /* beim Aufsetzen suchen: Der Vogel fliegt vielleicht weiter, während der Finger noch liegt */
    const t = such(e.clientX, e.clientY, e.target, e.pointerType === "mouse" ? 8 : 24); ab = { x: e.clientX, y: e.clientY, z: e.timeStamp, t }; if (t) window.Nah?.vor(t);
  }, true);
  document.addEventListener("pointercancel", () => { ab = null; }, true);
  document.addEventListener("pointerup", async e => {
    const a = ab; ab = null; if (!a || Math.hypot(e.clientX - a.x, e.clientY - a.y) > 10 || e.timeStamp - a.z > 700) return;
    if (!a.t) { if (!e.target.closest?.("#smSchild")) weg(); return; }
    schluck = performance.now(); weg(true); const { art, id, f } = a.t, A = Q[art].ART[id];
    /* Erst hinfahren und raten lassen, entdeckt ist die Art beim Aufdecken. Kann das Gerät es nicht, kommt gleich das Namensschild */
    if (!window.Nah) { await (window.Landschaft || window.Nachher)?.[window.Landschaft ? "alles" : "holen"](); if (!daheim()) return; }   // gleich nach dem Laden angetippt
    if (window.Nah?.auf(a.t, { A, kleid: kleid(A, f), frage: FRAGE[art] || "Was ist das?", ziel: `#/sammlung/${art}/${id}`, aufgedeckt: () => merke(art, id, f) })) return;
    Q[art].getippt?.(id); schild(a.t, merke(art, id, f));
  }, true);
  /* sitzt der Vogel auf der Suche, soll sie nicht mit aufgehen */
  document.addEventListener("click", e => { if (performance.now() - schluck < 400 && !e.target.closest?.("#smSchild")) { schluck = 0; e.preventDefault(); e.stopPropagation(); } }, true);
  /* Maus: Zeiger zeigt, dass sich etwas antippen lässt */
  let mz = 0, mp = null; document.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; mp = [e.clientX, e.clientY, e.target]; if (!mz) mz = setTimeout(() => { mz = 0; const t = daheim() && such(...mp, 8); document.documentElement.classList.toggle("sm-hand", !!t); if (t) window.Nah?.vor(null); }, 70); }, { passive: true });

  /* ---------- Namensschild ---------- */
  let sch = null, uhr = 0;
  const kleid = (A, f) => (A.f || []).find(x => x[0] === f)?.[1] || "";
  function weg(gleich = false) { clearTimeout(uhr); if (!sch) return; const s = sch; sch = null; if (gleich) return s.remove(); s.classList.remove("an"); setTimeout(() => s.remove(), 260); }
  function schild(t, neu) {
    weg(true); const A = Q[t.art].ART[t.id], s = sch = document.createElement("a"); s.id = "smSchild"; s.style.pointerEvents = "none"; s.href = `#/sammlung/${t.art}/${t.id}`; s.draggable = false;
    const zeile = neu ? "Neu in deiner Sammlung" : kleid(A, t.f);
    s.innerHTML = `<span><b>${esc(A.n)}</b>${zeile ? `<small${neu ? ' class="neu"' : ""}>${esc(zeile)}</small>` : ""}</span>${RECHTS}`; s.setAttribute("aria-live", "polite"); document.body.append(s);
    const b = s.offsetWidth, h = s.offsetHeight, x = Math.max(10, Math.min(innerWidth - b - 10, t.x - b / 2)), oben = t.y - h - 12, unten = Math.min(innerHeight - h - 10, (t.u || t.y + 34) + 10);
    /* über der Art, sonst darunter: nie über Suche, Symbolen oder Karten, wenn es sich vermeiden lässt */
    const frei = y => [0, .5, 1].every(i => [2, h - 2].every(j => !document.elementFromPoint(Math.min(x + b * i, innerWidth - 1), y + j)?.closest(KNOPF))), y = oben > 8 && (frei(oben) || !frei(unten)) ? oben : unten;
    s.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; /* wer schnell mehrere Blumen antippt, soll nicht aus Versehen das Schild treffen */ setTimeout(() => { s.style.pointerEvents = ""; }, 600); requestAnimationFrame(() => s.classList.add("an")); uhr = setTimeout(() => weg(), neu ? 5200 : 3400);
  }
  addEventListener("scroll", () => weg(), { passive: true }); addEventListener("hashchange", () => { weg(true); document.documentElement.classList.remove("sm-hand"); zu(); }); addEventListener("resize", () => weg(true));

  /* ---------- Zeiten ---------- */
  /* Monate 0 bis 11, in denen es die Art zu sehen gibt */
  function monate(A) {
    if (!Array.isArray(A.t)) return new Set(Array.isArray(A.m) ? A.m.map(x => x - 1) : MONATE.keys());   // t zuerst: Bei den Pflanzen ist m die Größe des Trupps
    const s = new Set(), [a, b] = A.t.map(x => Math.floor(+x) - 1); for (let i = a, n = 0; n < 12; n++, i = (i + 1) % 12) { s.add(i); if (i === b) break; } return s;
  }
  /* „November bis März“, Lücken mit „und“ */
  function spanne(A) {
    const s = monate(A); if (s.size > 11) return "das ganze Jahr"; const l = [];
    for (let i = 0; i < 12; i++) if (s.has(i) && !s.has((i + 11) % 12)) { let j = i; while (s.has((j + 1) % 12)) j = (j + 1) % 12; l.push(i === j ? MONATE[i] : `${MONATE[i]} bis ${MONATE[j]}`); }
    return l.join(" und ");
  }
  const datum = s => { const [j, m, t] = String(s).split("-").map(Number); return `${t}. ${MONATE[m - 1] || ""} ${j}`; };
  const zeit = A => ({ nacht: "nachts", daemmerung: "in der Dämmerung" }[A.zeit] || "");
  /* in wie vielen Monaten die Art das nächste Mal da ist, 0 = jetzt */
  const bis = A => { const s = monate(A), h = jetzt().getMonth(); for (let i = 0; i < 12; i++) if (s.has((h + i) % 12)) return i; return 12; };

  /* ---------- Bilder ---------- */
  /* Umrisse halb durchsichtig: passt auf hellen und dunklen Grund */
  async function male(c) {
    const { art, id, f, schatten } = c.dataset, b = c.clientWidth, h = c.clientHeight; if (!b || !Q[art]) return; const d = Math.min(3, devicePixelRatio || 1); c.width = b * d; c.height = h * d;
    try { await Q[art].portraet(c, id, f || undefined); } catch (e) { console.error(e); return; }
    if (schatten !== undefined) { const x = c.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = "source-in"; x.fillStyle = "rgba(122,136,147,.42)"; x.fillRect(0, 0, c.width, c.height); }
    c.classList.add("da");
  }
  /* Vögel und Säugetiere: fertige Bilder aus den 3D-Modellen (tools/portraet), <name>-k.webp für die Karten, <name>.webp in voller Schärfe für die Großansicht.
     Dort steht das kleine Bild schon da, bis das große geladen ist. Ohne Bild aus dem Modell kommt das der alten Werkstatt (<name>-p.webp) */
  const stempel = {}, bilder = new Map(), hole = u => { let p = bilder.get(u); if (!p) { const i = new Image(); i.src = u; p = i.decode().then(() => i); bilder.set(u, p); p.catch(() => bilder.delete(u)); } return p; };
  async function bild(c, ordner, name) {
    const nr = c.bildNr = (c.bildNr || 0) + 1, I = await (stempel[ordner] ||= fetch(ordner + "portraet/index.json").then(r => { if (!r.ok) throw new Error("index " + r.status); return r.json(); }).catch(() => { delete stempel[ordner]; return {}; }));
    const zeig = i => { if (c.bildNr !== nr) return; const x = c.getContext("2d"), k = Math.min(c.width * .92 / i.naturalWidth, c.height * .9 / i.naturalHeight), w = i.naturalWidth * k, h = i.naturalHeight * k; x.clearRect(0, 0, c.width, c.height); x.imageSmoothingQuality = "high"; x.drawImage(i, (c.width - w) / 2, (c.height - h) / 2, w, h); c.classList.add("da"); };
    const alt = () => hole(ordner + name + "-p.webp").then(zeig); if (!I[name]) return alt(); const u = ordner + "portraet/" + name, s = ".webp?" + I[name], klein = hole(u + "-k" + s); if (Math.max(c.width, c.height) <= 620) return klein.then(zeig, alt);
    let fertig = false; klein.then(i => { if (!fertig) zeig(i); }, () => { }); try { const i = await hole(u + s); await c.ruhe; fertig = true; zeig(i); } catch { await klein.catch(alt); }
  }
  const leinwand = (art, id, f, fremd) => `<canvas data-art="${art}" data-id="${esc(id)}" data-f="${esc(f || "")}"${fremd ? " data-schatten" : ""} aria-hidden="true"></canvas>`;
  function maleAlle(el) { const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); male(x.target); } }), { rootMargin: "300px" }); el.querySelectorAll("canvas[data-art]").forEach(c => io.observe(c)); }

  /* ---------- Seite ---------- */
  /* Alle Vögel in 3D (js/vogelschau.js), erst geladen, wenn man sie öffnet. Liegt über dieser Seite, deshalb steht sie darunter schon da */
  const lade = (tag, attr) => new Promise((ja, nein) => { const e = document.createElement(tag); Object.assign(e, attr); e.onload = ja; e.onerror = () => { e.remove(); nein(new Error(attr.src || attr.href)); }; document.head.append(e); });
  let schauCode = null; const schauLaden = () => schauCode ||= Promise.all([lade("link", { rel: "stylesheet", href: "css/vogelschau.css" }), lade("script", { src: "js/vogelschau.js" }), window.NahVogel3d?.bereit().then(() => lade("script", { src: "js/vogelschau-buehne.js" }))]).catch(e => { schauCode = null; throw e; });
  const SCHAU = "#/sammlung/schau", schauOffen = () => location.hash.startsWith(SCHAU), schauZu = () => window.LP_ZURUECK ? LP_ZURUECK.seiteZurueck("#/sammlung/vogel") : location.hash = "#/sammlung/vogel";
  async function schau(id) { try { await schauLaden(); if (!schauOffen()) return; if (!Vogelschau.kann()) throw new Error("kein WebGL 2"); Vogelschau.auf(id, { ART: Q.vogel.ART, kleider, zurueck: schauZu }); } catch (e) { console.warn("Vogelschau:", e); if (schauOffen()) { history.replaceState(history.state, "", "#/sammlung/vogel"); const b = $(".sm-schau b"); if (b) b.textContent = "Die 3D-Ansicht lässt sich gerade nicht öffnen"; } } }
  const schauLink = () => { const l = ["eisvogel", "buntspecht", "stieglitz", "kiebitz"].filter(i => Q.vogel.ART[i]); return `<a class="sm-schau" href="${SCHAU}"><b>Alle Vögel in 3D</b>${RECHTS}<span>${l.map(i => leinwand("vogel", i, Q.vogel.ART[i].f?.[0]?.[0])).join("")}</span></a>`; };
  addEventListener("hashchange", () => { if (!schauOffen()) window.Vogelschau?.zu(); });

  function seite(ziel, art, id) {
    const inSchau = art === "schau" && Q.vogel; if (inSchau) { schau(id); art = "vogel"; id = null; }
    const da = Object.keys(ARTEN).filter(a => Q[a]); if (!Q[art]) art = da[0]; zu();
    if (!art) { ziel.innerHTML = `<div class="seite leer">Die Sammlung ist noch leer.</div>`; return; }
    const ART = Q[art].ART, x = lies(), fund = i => x[art + ":" + i], alle = Object.keys(ART), hab = alle.filter(i => fund(i)?.e).sort((a, b) => (fund(b).e > fund(a).e) - (fund(b).e < fund(a).e) || ART[a].n.localeCompare(ART[b].n, "de"));
    const offen = alle.filter(i => !fund(i)?.e).sort((a, b) => bis(ART[a]) - bis(ART[b]) || ART[a].n.localeCompare(ART[b].n, "de")), nun = offen.filter(i => !bis(ART[i])), spaeter = offen.filter(i => bis(ART[i]));
    const karte = i => `<a class="sm-k" href="#/sammlung/${art}/${esc(i)}">${leinwand(art, i, fund(i).f?.[0])}<b>${esc(ART[i].n)}</b><small>${fund(i).g ? datum(fund(i).e) : '<i class="sm-neu">Neu</i>'}</small></a>`;
    const umriss = i => `<div class="sm-k zu">${leinwand(art, i, ART[i].f?.[0]?.[0], true)}<small>${esc([spanne(ART[i]), zeit(ART[i])].filter(Boolean).join(", "))}</small></div>`;
    const teil = (t, l, k) => l.length ? `<section class="sm-teil">${t ? `<h3>${t}<small>${l.length}</small></h3>` : ""}<div class="sm-raster">${l.map(k).join("")}</div></section>` : "";
    ziel.innerHTML = `<div class="seite sm"><div class="bereich-titel"><h2>Sammlung</h2></div>
      <div class="sm-kopf">${da.length > 1 ? `<div class="sm-wahl">${da.map(a => `<a href="#/sammlung/${a}"${a === art ? ' class="an" aria-current="page"' : ""}>${ARTEN[a][0]}</a>`).join("")}</div>` : ""}<p><b>${hab.length}</b> von ${alle.length} entdeckt</p></div>
      ${art === "vogel" && window.NahVogel3d ? schauLink() : ""}${hab.length ? teil("", hab, karte) : `<p class="sm-leer">Tippe auf der Startseite ${{ vogel: "einen Vogel", pflanze: "eine Pflanze", tier: "ein Säugetier" }[art]} an und löse den Namen auf. Dann steht ${{ vogel: "er", pflanze: "sie", tier: "es" }[art]} hier.</p>`}
      ${teil(art !== "pflanze" ? "Gerade unterwegs" : "Gerade zu finden", nun, umriss)}${teil("Zu einer anderen Jahreszeit", spaeter, umriss)}</div>`;
    ziel.querySelector(".sm-schau")?.addEventListener("pointerdown", () => schauLaden().catch(() => { }), { once: true });
    maleAlle(ziel); echtes().catch(() => { });   // damit unten in der Großansicht gleich steht, was dazugehört
    ziel.querySelector(".sm").addEventListener("click", e => { const k = e.target.closest("a.sm-k"); if (!k || e.ctrlKey || e.metaKey) return; e.preventDefault(); const i = decodeURIComponent(k.hash.split("/")[3]); gross(art, i, fund(i), k); });
    /* gesehen: der Punkt im Menü geht weg, „Neu“ bleibt bis zum nächsten Besuch stehen */
    const y = lies(); let m = false; for (const i of hab) if (!y[art + ":" + i].g) { y[art + ":" + i].g = 1; m = true; } if (m) schreib(y);
    if (inSchau) return; if (id && ART[id] && fund(id)?.e) gross(art, id, fund(id));
  }

  /* ---------- Großansicht ---------- */
  let tafel = null, herkunft = null;
  /* Das Blatt fährt am Handy von unten herein und wieder hinaus, am Computer hebt es sich nur leicht. Bewegt werden allein transform und opacity,
     und während der Fahrt ändert sich im Blatt nichts: Höhe und Bild stehen vorher fest, Scharfes und Gerechnetes kommt danach (canvas.ruhe) */
  const unten = matchMedia("(max-width:640px)"), ruhig = matchMedia("(prefers-reduced-motion:reduce)");
  const fern = () => ruhig.matches ? { transform: "none", opacity: 0 } : unten.matches ? { transform: "translateY(100%)", opacity: 1 } : { transform: "translateY(26px) scale(.985)", opacity: 0 };
  const wo = e => { const s = getComputedStyle(e); return { transform: s.transform, opacity: s.opacity }; };
  function fahre(el, auf) {
    const b = $(".sm-blatt", el), d = $(".sm-dunst", el), v = auf ? fern() : wo(b), v2 = auf ? 0 : wo(d).opacity, w = { duration: ruhig.matches ? 120 : auf ? unten.matches ? 420 : 280 : unten.matches ? 260 : 180, easing: auf ? "cubic-bezier(.2,.85,.25,1)" : "cubic-bezier(.4,0,.8,.6)", fill: "both" };
    if (auf) $("canvas", el) && getComputedStyle($("canvas", el)).opacity;   // Bild steht schon, es soll nicht während der Fahrt einblenden
    el.classList.add("an"); const l = [b.animate([v, auf ? { transform: "none", opacity: 1 } : fern()], w), d.animate([{ opacity: v2 }, { opacity: auf ? 1 : 0 }], { ...w, easing: "ease-out" })];
    return Promise.all(l.map(a => a.finished)).then(() => { if (auf) l.forEach(a => a.cancel()); }, () => { });
  }
  /* weich: hinausfahren, sonst sofort weg (Seitenwechsel) */
  function zu(weich) {
    const el = tafel; tafel = null; still(); if (el) { if (weich === true && el.classList.contains("an")) { el.hidden = false; el.inert = true; fahre(el, false).then(() => el.remove()); } else el.remove(); }
    if (herkunft?.isConnected) herkunft.focus({ preventScroll: true }); herkunft = null;
  }
  /* Echte Fotos und Stimme, von Hand ausgesucht: { "vogel:amsel": { fotos: [{ id, w Urheber, l Lizenz, o Original }], ton: { u, art, s, w, l, o } } }.
     Beides liegt bei iNaturalist und xeno-canto und lädt erst beim Ansehen und Abspielen */
  let echtLaedt = null, echt = null; const echtes = () => echtLaedt ||= fetch("daten/arten/sammlung.json").then(r => { if (!r.ok) throw new Error("sammlung " + r.status); return r.json(); }).then(x => echt = x).catch(e => { echtLaedt = null; throw e; });
  const fotoUrl = (f, gr) => "https://inaturalist-open-data.s3.amazonaws.com/photos/" + f.id.replace(".", `/${gr}.`), ort = x => /xeno-canto/.test(x.o) ? "xeno-canto" : "iNaturalist";
  const SPIEL = svg('<path d="M8.5 5.6v12.8a.7.7 0 0 0 1.1.6l9.6-6.4a.7.7 0 0 0 0-1.2L9.6 5a.7.7 0 0 0-1.1.6z"/>'), PAUSE = svg('<rect x="7" y="5.5" width="3.6" height="13" rx="1.1"/><rect x="13.4" y="5.5" width="3.6" height="13" rx="1.1"/>');
  function echtLeiste(k, n) {
    const E = echt?.[k]; if (!E?.fotos.length && !E?.ton) return "";
    return `<div><div class="sm-echt">${E.ton ? `<button type="button" class="sm-ton" aria-label="${esc(E.ton.art)} abspielen: ${esc(n)}">${SPIEL}</button>` : ""}${E.fotos.map((f, i) => `<button type="button" class="sm-klein" data-foto="${i}" aria-pressed="false" aria-label="Echtes Foto ${i + 1}: ${esc(n)}"><img src="${fotoUrl(f, "small")}" alt="" draggable="false"></button>`).join("")}</div><p class="sm-nach"></p></div>`;
  }
  /* Bedienung der Leiste: Foto antippen legt es über das Bild, noch einmal antippen nimmt es weg. Die Quelle steht darunter, solange etwas zu sehen oder zu hören ist */
  let ton = null; const still = () => { if (ton) { ton.pause(); ton.removeAttribute("src"); ton = null; } };
  function echtBedienen(el, k) {
    let offen = -1, hin = false, zuletzt = ""; const E = () => echt[k], nach = (was, x) => { $(".sm-nach", el).innerHTML = x ? `<a href="${esc(x.o)}" target="_blank" rel="noopener noreferrer">${esc(was)}: ${esc(x.w)}, ${ort(x)}, ${esc(x.l)}</a>` : esc(was || ""); }, quelle = () => { const an = ton && !ton.paused; if (offen >= 0 && !(an && zuletzt === "ton")) nach("Foto", E().fotos[offen]); else if (an) nach(E().ton.art, E().ton); else nach(hin ? "Die Aufnahme lässt sich gerade nicht laden." : ""); };
    const foto = i => {
      offen = i; zuletzt = "foto"; el.querySelectorAll("[data-foto]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.foto === i)); $(".sm-blatt", el).classList.toggle("mit-foto", i >= 0); quelle();
      el.querySelectorAll(".sm-foto").forEach(x => { x.classList.remove("an"); setTimeout(() => x.remove(), 260); }); if (i < 0) return;
      const f = E().fotos[i], x = document.createElement("button"), g = new Image(); x.type = "button"; x.className = "sm-foto" + ($(`[data-foto="${i}"] .hoch`, el) ? " hoch" : ""); x.setAttribute("aria-label", "Foto schließen"); x.style.backgroundImage = `url("${fotoUrl(f, "small")}")`; g.alt = ""; g.draggable = false; g.src = fotoUrl(f, "large"); g.decode().then(() => g.classList.add("da"), () => { }); x.append(g); $(".sm-bild", el).append(x); getComputedStyle(x).opacity; x.classList.add("an");
    };
    const malen = () => { const b = $(".sm-ton", el); if (!b) return; const an = !!ton && !ton.paused; if (b.classList.contains("an") !== an) { b.classList.toggle("an", an); b.innerHTML = an ? PAUSE : SPIEL; b.setAttribute("aria-label", `${E().ton.art} ${an ? "anhalten" : "abspielen"}`); quelle(); } b.classList.toggle("laedt", an && ton.readyState < 3); b.style.setProperty("--p", ton?.duration > 0 && isFinite(ton.duration) ? ton.currentTime / ton.duration : 0); };
    const spiele = () => {
      if (ton && !ton.paused) { ton.pause(); return; } hin = false; zuletzt = "ton";
      if (!ton) { const t = ton = new Audio(E().ton.u); for (const n of ["play", "pause", "playing", "waiting", "timeupdate", "ended"]) t.addEventListener(n, () => { if (ton !== t) return; if (n === "ended") t.currentTime = 0; malen(); }); }
      const t = ton; t.play().catch(e => { if (e.name === "AbortError" || ton !== t) return; hin = true; still(); malen(); quelle(); });
    };
    el.addEventListener("click", e => { const b = e.target.closest("[data-foto]"); if (b) foto(+b.dataset.foto === offen ? -1 : +b.dataset.foto); else if (e.target.closest(".sm-foto")) foto(-1); else if (e.target.closest(".sm-ton")) spiele(); });
    el.addEventListener("load", e => { if (e.target.matches?.(".sm-klein img")) e.target.classList.toggle("hoch", e.target.naturalHeight > e.target.naturalWidth); }, true);
    el.addEventListener("error", e => { if (e.target.matches?.(".sm-klein img")) e.target.parentNode.classList.add("fehlt"); }, true);
  }
  /* Das Bild der Karte groß in die Leinwand, eingepasst wie das spätere: steht sofort da, bis das scharfe gerechnet ist */
  function vomKaertchen(c, k) {
    const q = k?.querySelector("canvas.da"); if (!q?.width || !c.clientWidth) return false; const W = q.width, H = q.height, d = q.getContext("2d").getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 12) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (x1 < x0) return false;
    const f = Math.min(3, devicePixelRatio || 1), B = c.width = c.clientWidth * f, h = c.height = c.clientHeight * f, b = x1 - x0 + 1, t = y1 - y0 + 1, m = Math.min(B / b, h / t) / 1.1, g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(q, x0, y0, b, t, (B - b * m) / 2, (h - t * m) / 2, b * m, t * m); c.classList.add("da"); return true;
  }
  /* Anderes Kleid oder schärferes Bild: Das alte bleibt stehen, bis das neue gezeichnet ist, dann blendet es über */
  function wechsle(el, f) {
    const p = $(".sm-platz", el), alt = [...p.children], c = alt[0].cloneNode(); c.classList.remove("da", "geht"); c.dataset.f = f; p.prepend(c);
    const da = new MutationObserver(() => { if (!c.classList.contains("da")) return; da.disconnect(); if (c !== p.firstChild) return c.remove(); alt.forEach(a => a.classList.add("geht")); setTimeout(() => alt.forEach(a => a.remove()), 420); }); da.observe(c, { attributes: true, attributeFilter: ["class"] });
    return male(c);
  }
  /* Auswahl im großen Bild: Männchen und Weibchen, dazu die Kleider nach Jahreszeit (A.kl) */
  function kleider(A) {
    const L = (A.f || []).slice(); for (const [k, wer] of A.kl || []) {
      const [sonst, dann] = k === "winter" ? ["im Sommer", "im Winter"] : k === "schlicht" ? A.f ? ["", "im Sommer"] : ["zur Brutzeit", "übrige Zeit"] : wer === "m" ? ["im Winter", "im Frühling"] : ["übrige Zeit", "zur Brutzeit"], gr = t => t[0].toUpperCase() + t.slice(1);
      if (A.f) { const w = wer || "m", n = wer && A.f.find(x => x[0] === wer)?.[1]; L.push([w + "-" + k, n ? n + " " + dann : gr(dann)]); } else { if (!L.length) L.push(["", gr(sonst)]); L.push(["-" + k, gr(dann)]); }
    } return L;
  }
  function gross(art, id, F, woher) {
    const A = Q[art].ART[id], s = monate(A), h = jetzt().getMonth(), el = tafel = document.createElement("div"), f0 = F.f?.[0] || A.f?.[0]?.[0] || "", W = kleider(A); el.className = "overlay sm-gross"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", A.n);
    const groesse = A.cm ? `${A.cm} cm lang` : A.h ? `bis ${A.h} cm hoch` : "", mal = +F.n > 1 ? `, seitdem an ${+F.n - 1 === 1 ? "einem weiteren Tag" : `${+F.n - 1} weiteren Tagen`} gesehen` : "";
    const k0 = art + ":" + id, leiste = echtLeiste(k0, A.n), rein = () => { const t = $(".sm-tun", el); if (t.firstChild) return false; t.innerHTML = echtLeiste(k0, A.n); return !!t.firstChild; };
    el.innerHTML = `<i class="sm-dunst"></i><div class="sm-blatt"><button type="button" class="sm-zu" aria-label="Schließen">${svg('<path d="M6 6l12 12M18 6 6 18"/>')}</button>
      <div class="sm-bild"><div class="sm-platz">${leinwand(art, id, f0)}</div>${W.length > 1 ? `<div class="sm-wahl klein">${W.map(([k, n]) => `<button type="button" data-kleid="${esc(k)}"${k === f0 ? ' class="an"' : ""} aria-pressed="${k === f0}">${esc(n)}</button>`).join("")}</div>` : ""}</div>
      <div class="sm-text"><h2>${esc(A.n)}</h2><p class="sm-lat">${esc(A.l || "")}${A.l && groesse ? " · " : ""}${groesse}</p>
        <div class="sm-jahr" role="img" aria-label="${art !== "pflanze" ? "Zu sehen" : "Blüht"}: ${spanne(A)}">${MONATE.map((m, i) => `<i class="${s.has(i) ? "an" : ""}${i === h ? " jetzt" : ""}"><span>${m[0]}</span></i>`).join("")}</div>
        ${A.satz ? `<p>${esc(A.satz)}</p>` : ""}<p${A.satz ? ' class="sm-wann"' : ""}>Entdeckt am ${datum(F.e)}${mal}.</p><div class="sm-tun${leiste ? " da" : ""}">${leiste}</div></div></div>`;
    herkunft = woher; document.body.append(el); echtBedienen(el, k0); $(".sm-zu", el).focus({ preventScroll: true });
    /* Pflanzen werden gerechnet, das hält kurz alles an: solange steht das Bild der Karte da. Vögel und Säugetiere haben ihr kleines Bild schon, das große wartet die Fahrt ab */
    const c0 = $("canvas", el), karte = art === "pflanze" && vomKaertchen(c0, woher); let steht; c0.ruhe = new Promise(r => { steht = r; });
    const erstes = karte ? null : new Promise(r => { if (art === "pflanze") return r(); male(c0); new MutationObserver((_, o) => { o.disconnect(); r(); }).observe(c0, { attributes: true, attributeFilter: ["class"] }); });
    Promise.race([Promise.all([erstes, !echt && echtes().catch(() => { })]), new Promise(r => setTimeout(r, 200))]).then(async () => {
      if (tafel !== el) return; if (rein()) $(".sm-tun", el).classList.add("da");
      await fahre(el, true); steht(); if (tafel !== el) return; if (art === "pflanze") { if ($("canvas", el) === c0) wechsle(el, f0); }
      if (!echt) echtes().then(() => { if (tafel === el && rein()) { const t = $(".sm-tun", el); t.offsetHeight; t.classList.add("da"); } }).catch(() => { });
    });
    el.addEventListener("click", e => {
      const k = e.target.closest("[data-kleid]"); if (k) { el.querySelectorAll("[data-kleid]").forEach(x => { x.classList.toggle("an", x === k); x.setAttribute("aria-pressed", x === k); }); if ($("canvas", el).dataset.f !== k.dataset.kleid) wechsle(el, k.dataset.kleid); return; }
      if (e.target === el || e.target.closest(".sm-zu")) schliessen();
    });
    /* Verschwindet das Fenster durch Esc oder „Zurück“, gehört auch die Adresse zurück */
    new MutationObserver(() => { if (el.hidden && tafel === el) schliessen(); }).observe(el, { attributes: true, attributeFilter: ["hidden"] });
  }
  function schliessen() { zu(true); const p = location.hash.split("/"); if (p[1] === "sammlung" && p[3]) history.replaceState(history.state, "", `#/sammlung/${p[2]}`); }
  document.addEventListener("keydown", e => { if (!tafel) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); schliessen(); }
    else if (e.key === "Tab") { const l = [...tafel.querySelectorAll("button")], i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l.at(e.shiftKey ? -1 : 0).focus(); } } }, true);
  document.addEventListener("DOMContentLoaded", menue);
  return { quelle, seite, merke, funde: lies, bild };
})();
