/* Klassenwerkzeug Sitzplan: Tische stellen (Vorlage oder frei), Kinder setzen (ziehen, antippen, zufällig nach den Regeln der Klassenliste), je Klasse mehrere Pläne.
   Daten in der Klasse: k.sitz = { aktiv, plaene: [{ id, name, tische: [{ id, a, x, y, r }], wer: { "tisch:platz": Kind }, fest: [Kind] }] }.
   Der Raum ist schematisch (RW × RH Einheiten, Tafel oben); ein Platz ist immer gleich breit und die Namen stehen immer aufrecht –
   Drehen stellt die Plätze eines Tisches um. Blick „pult“ zeigt denselben Plan aus Sicht der Lehrkraft (um 180° gedreht).
   Niveaus erscheinen hier nie; nicht einhaltbare Regeln werden nur gezählt, nicht genannt (die Kinder sehen mit). */
(() => {
  const { $, $$, ic, esc, uid, einst, speichern, klasse, weg, ohneKlasse } = KL;
  const RW = 160, RH = 90, PB = 15, PH = 10.4, ST = 2.6; // Raum, Platz (Breite, Höhe), Stuhltiefe
  /* Tischarten: Plätze nebeneinander × Seiten */
  const ARTEN = { e: ["Einzeltisch", 1, 1], z: ["Zweiertisch", 2, 1], v: ["Vierertisch", 2, 2], s: ["Sechsertisch", 3, 2], k: ["Stuhl", 1, 1], p: ["Pult", 0, 0] };
  const IC = {
    sitz: '<rect x="4.5" y="9" width="15" height="6" rx="1.6"/><circle cx="8.6" cy="5.4" r="1.45"/><circle cx="15.4" cy="5.4" r="1.45"/><circle cx="8.6" cy="18.6" r="1.45"/><circle cx="15.4" cy="18.6" r="1.45"/>',
    wuerfel: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.2"/>' + [[8.4, 8.4], [15.6, 8.4], [12, 12], [8.4, 15.6], [15.6, 15.6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.55" fill="currentColor" stroke="none"/>`).join(""),
    blick: "M4 12a8 8 0 0 1 13.7-5.7L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.7L4 15.5M4 20v-4.5h4.5", druck: "M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z",
    drehen: "M20 12a8 8 0 1 1-2.4-5.7L20 8.5M20 4v4.5h-4.5", kopie: "M8 8h12v12H8zM4 16V4h12", muell: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3", plus: "M12 5v14M5 12h14", ok: "M5 12l5 5 9-10",
    pin: "M9 3h6l-1 6 3.5 3.5H6.5L10 9zM12 12.5V21", raus: "M6 6l12 12M18 6 6 18", pfeil: "M7 10l5 5 5-5", stift: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4", vorlage: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M8 9.5h3M13 9.5h3M8 14.5h3M13 14.5h3"/>',
  };
  const tischIc = a => { const [, n, m] = ARTEN[a]; if (a === "k") return '<path d="M8 3.5V20M8 13h8.5V20M8 5.5h0"/><rect x="8" y="10.5" width="8.5" height="2.5" rx="1"/>'; if (a === "p") return '<path d="M4 9h16v3H4zM6 12v6M18 12v6"/>'; const w = n * 5 + 2, h = m * 5 + 1, x = 12 - w / 2, y = 12 - h / 2; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.4"/>` + Array.from({ length: n - 1 }, (_, i) => `<path d="M${x + w / n * (i + 1)} ${y}v${h}"/>`).join("") + (m > 1 ? `<path d="M${x} 12h${w}"/>` : ""); };

  let el, stellen = false, gew = null /* gewähltes Kind (Ansicht) oder gewählter Tisch (Stellen) */, beob = null, taste, warn = 0, undo = [], redo = [], feld = false;
  const E = () => einst("sitzplan", { blick: "tafel", druckNamen: false });

  /* ---------- Daten ---------- */
  const S = k => (k.sitz ||= { aktiv: null, plaene: [] });
  const plan = k => { const s = S(k); return s.plaene.find(p => p.id === s.aktiv) || s.plaene[0] || null; };
  const neuerPlan = (name, tische = []) => ({ id: uid(), name, tische, wer: {}, fest: [] });
  /* Plätze eines Tisches in Raum-Einheiten (Tafel oben): Spalten × Zeilen nach Drehung, st = Seite des Stuhls */
  function form(t) {
    const [, n, m] = ARTEN[t.a] || ARTEN.e, r = ((t.r || 0) / 90 % 4 + 4) % 4, q = r % 2;
    if (t.a === "p") return { b: q ? 9 : 24, h: q ? 20 : 8, sp: 1, z: 1, pl: [] };
    const sp = q ? m : n, z = q ? n : m, pl = [];
    for (let y = 0; y < z; y++) for (let x = 0; x < sp; x++) pl.push({ x, y, st: t.a === "k" ? "" : m === 1 ? "ulor"[r] : q ? (x ? "r" : "l") : (y ? "u" : "o") });
    return { b: sp * PB, h: z * PH, sp, z, pl };
  }
  const plaetze = p => p.tische.flatMap(t => { const f = form(t); return f.pl.map((q, i) => ({ key: t.id + ":" + i, t: t.id, a: t.a, x: t.x + q.x * PB + PB / 2, y: t.y + q.y * PH + PH / 2 })); });
  function saeubern(k, p) {
    const da = new Set(k.kinder.map(c => c.id)), pl = new Set(plaetze(p).map(q => q.key)), seh = new Set();
    for (const [key, id] of Object.entries(p.wer)) if (!pl.has(key) || !da.has(id) || seh.has(id)) delete p.wer[key]; else seh.add(id);
    p.fest = p.fest.filter(id => seh.has(id));
  }
  const platzVon = (p, id) => Object.keys(p.wer).find(key => p.wer[key] === id) || null;
  const stand = () => { const k = klasse(); return JSON.stringify(k.sitz); };
  function merken() { undo.push(stand()); if (undo.length > 60) undo.shift(); redo = []; }
  function schritt(von, nach) { if (!von.length) return; const k = klasse(); nach.push(stand()); k.sitz = JSON.parse(von.pop()); gew = null; warn = 0; speichern(); bewegt(zeichne); }

  /* ---------- Vorlagen ---------- */
  const T = (a, x, y, r = 0) => ({ id: uid(), a, x: Math.round(x * 2) / 2, y: Math.round(y * 2) / 2, r });
  /* gleich große Tische in Reihen, jede Reihe mittig, der ganze Block mittig im Raum */
  function reihen(arten, sp, lx, ly, r = 0) {
    const f = arten.map(a => form({ a, r })), out = [], zeilen = Math.ceil(arten.length / sp);
    const hoehe = zeilen * f[0].h + (zeilen - 1) * ly, y0 = Math.max(9.5, Math.min(15, (RH + 9 - hoehe) / 2)); // vorn beginnen, nah an der Tafel
    for (let z = 0; z < zeilen; z++) {
      const teil = arten.slice(z * sp, (z + 1) * sp), fs = f.slice(z * sp, (z + 1) * sp), b = fs.reduce((s, q) => s + q.b, 0) + (teil.length - 1) * lx;
      let x = (RW - b) / 2; teil.forEach((a, i) => { out.push(T(a, x, y0 + z * (f[0].h + ly), r)); x += fs[i].b + lx; });
    }
    return out;
  }
  const eng = (n, h, max) => Math.min(max, n > 1 ? (RH - 13 - n * h) / (n - 1) : max); // Zeilenabstand, der in den Raum passt
  const VORLAGEN = {
    reihen: ["Reihen", n => { const t = Math.ceil(n / 2), sp = t > 9 ? 4 : 3, z = Math.ceil(t / sp); return reihen(Array(t).fill("z"), sp, 7, eng(z, PH, 9)); }],
    einzel: ["Einzeltische", n => { const sp = n > 24 ? 7 : n > 12 ? 6 : 4, z = Math.ceil(n / sp); return reihen(Array(n).fill("e"), sp, 6, eng(z, PH, 9)); }],
    vierer: ["Vierergruppen", n => { const v = Math.floor(n / 4), rest = n % 4, l = [...Array(v).fill("v"), ...(rest ? [rest > 2 ? "v" : "z"] : [])], sp = l.length > 6 ? 4 : l.length > 4 ? 3 : 2, z = Math.ceil(l.length / sp); return reihen(l, sp, 8, eng(z, PH * 2, 13)); }],
    sechser: ["Sechsergruppen", n => { const t = Math.max(1, Math.ceil(n / 6)), sp = t > 4 ? 3 : 2, z = Math.ceil(t / sp); return reihen(Array(t).fill("s"), sp, 6, eng(z, PH * 2, 15)); }],
    /* bis 20 Kinder ein U aus Zweiertischen, weitere Reihen innen */
    u: ["U-Form", n => {
      const quer = n > 14 ? 4 : n > 8 ? 3 : 2, seite = Math.max(1, Math.min(3, Math.ceil((n - quer * 2) / 4))), innen = Math.ceil(Math.max(0, n - quer * 2 - seite * 4) / 2);
      const b = quer * 2 * PB, xq = (RW - b) / 2, unten = seite * 2 * PH + (n > 8 ? 14 : 12), out = [];
      for (let i = 0; i < quer; i++) out.push(T("z", xq + i * 2 * PB, unten));
      for (let i = 0; i < seite; i++) { const y = unten + PH - (i + 1) * 2 * PH; out.push(T("z", xq - PB - 2, y, 90), T("z", xq + b + 2, y, 270)); }
      const zeilen = Math.ceil(innen / 3); for (let i = 0; i < innen; i++) { const z = Math.floor(i / 3), m = Math.min(3, innen - z * 3); out.push(T("z", RW / 2 - m * PB + (i % 3) * 2 * PB, unten - 18 - (zeilen - 1 - z) * 17)); }
      return out;
    }],
    /* Oval; bei vielen Kindern eckiger, damit alle nebeneinander passen */
    kreis: ["Sitzkreis", n => {
      const cx = RW / 2, a = RW / 2 - PB / 2 - 1, b = (RH - 11) / 2 - PH / 2, N = 720, g = Math.min(1, Math.max(.6, n / 25)), A = a * g, B = b * Math.min(1, g * 1.1), cy = 10 + B + PH / 2;
      let e = 2, l, pt;
      do {
        const p = e; pt = i => { const w = i / N * 2 * Math.PI - Math.PI / 2, c = Math.cos(w), t = Math.sin(w), r = (Math.abs(c) ** p + Math.abs(t) ** p) ** (-1 / p); return [cx + A * r * c, cy + B * r * t]; }; l = [0];
        for (let i = 1; i <= N; i++) { const p0 = pt(i - 1), q = pt(i); l.push(l[i - 1] + Math.hypot((q[0] - p0[0]) / PB, (q[1] - p0[1]) / PH)); }
        e += .4;
      } while (l[N] < n * 1.04 && e < 9);
      return Array.from({ length: n }, (_, j) => { const ziel = l[N] * (j + .5) / n, [x, y] = pt(l.findIndex(v => v >= ziel)); return T("k", x - PB / 2, y - PH / 2); });
    }],
  };
  /* Vorlage übernehmen: das Pult bleibt, gesetzte Kinder behalten der Reihe nach einen Platz */
  function vorlageSetzen(k, p, art) {
    const alt = plaetze(p).map(q => p.wer[q.key]).filter(Boolean), pult = p.tische.filter(t => t.a === "p");
    p.tische = [...VORLAGEN[art][1](Math.max(1, k.kinder.length)), ...pult]; p.wer = {};
    plaetze(p).slice(0, alt.length).forEach((q, i) => { p.wer[q.key] = alt[i]; });
  }

  /* ---------- Zufällig setzen ----------
     Regeln der Klassenliste: „nicht mit“ = nicht am selben Tisch und nicht direkt daneben (und möglichst weit weg), „mit“ = nebeneinander bzw. am selben Tisch.
     Dazu möglichst neue Nachbarn. Festgehaltene Kinder bleiben sitzen. */
  const mischen = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* neben: am selben Tisch, bei Einzeltischen und Stühlen der Platz daneben; nah: dazu über den Gang und direkt davor/dahinter */
  const seite = (a, b, d) => Math.abs(a.y - b.y) < 4 && Math.abs(a.x - b.x) < PB + d, einzeln = q => q.a === "e" || q.a === "k";
  const neben = (a, b) => a.t === b.t || (einzeln(a) && einzeln(b) ? seite(a, b, 9) || (a.a === "k" && Math.hypot((a.x - b.x) / PB, (a.y - b.y) / PH) < 1.45) : seite(a, b, 2));
  const nah = (a, b) => neben(a, b) || seite(a, b, 9) || (Math.abs(a.x - b.x) < 4 && Math.abs(a.y - b.y) < PH * 2);
  function setzen(k, p, nurFreie) {
    const alle = plaetze(p), ort = new Map(alle.map(q => [q.key, q])), bleibt = new Map();
    for (const [key, id] of Object.entries(p.wer)) if (nurFreie || p.fest.includes(id)) bleibt.set(id, key);
    const belegt = new Set(bleibt.values()), kinder = mischen(k.kinder.filter(c => !bleibt.has(c.id)).map(c => c.id));
    const frei = alle.filter(q => !belegt.has(q.key)).sort((a, b) => a.y - b.y || Math.abs(a.x - RW / 2) - Math.abs(b.x - RW / 2));
    /* bleiben Plätze übrig, dann hinten – aber nie ein Kind allein an einem Mehrertisch, solange es anders geht */
    const nutz = frei.slice(0, kinder.length), n = Math.min(kinder.length, nutz.length);
    const sitz = new Map([...bleibt].map(([id, key]) => [id, ort.get(key)])); kinder.slice(0, n).forEach((id, i) => sitz.set(id, nutz[i]));
    const altN = new Set(); if (!nurFreie) { const l = Object.entries(p.wer).map(([key, id]) => [id, ort.get(key)]).filter(x => x[1]); l.forEach(([a, x]) => l.forEach(([b, y]) => { if (a < b && neben(x, y)) altN.add(a + "|" + b); })); }
    const regeln = (k.regeln || []).filter(r => sitz.has(r.a) && sitz.has(r.b));
    const paar = new Map(); regeln.forEach(r => [[r.a, r], [r.b, r]].forEach(([id, x]) => paar.set(id, [...(paar.get(id) || []), x])));
    const bew = [...sitz.keys()];
    const regelK = r => { const a = sitz.get(r.a), b = sitz.get(r.b); return r.typ === "ja" ? (neben(a, b) ? 0 : 1000 + Math.hypot(a.x - b.x, a.y - b.y)) : neben(a, b) ? 1000 : nah(a, b) ? 200 : Math.max(0, 45 - Math.hypot(a.x - b.x, a.y - b.y)) * .5; };
    const kosten = id => { const q = sitz.get(id); let s = 0; for (const r of paar.get(id) || []) s += regelK(r); if (altN.size) for (const o of bew) if (o !== id && altN.has(id < o ? id + "|" + o : o + "|" + id) && neben(q, sitz.get(o))) s += 4; return s; };
    const frb = kinder.slice(0, n); let temp = 30;
    if (n > 1 && (regeln.length || altN.size)) for (let i = 0; i < 9000; i++, temp *= .9992) {
      const a = frb[Math.floor(Math.random() * n)], b = frb[Math.floor(Math.random() * n)]; if (a === b) continue;
      const vor = kosten(a) + kosten(b), qa = sitz.get(a), qb = sitz.get(b); sitz.set(a, qb); sitz.set(b, qa);
      const d = kosten(a) + kosten(b) - vor; if (d > 0 && Math.random() >= Math.exp(-d / temp)) { sitz.set(a, qa); sitz.set(b, qb); }
    }
    p.wer = {}; for (const [id, q] of sitz) p.wer[q.key] = id;
    warn = regeln.filter(r => regelK(r) >= 1000).length;
  }

  /* ---------- Bewegung: Namen gleiten vom alten zum neuen Platz (kurz, alle fast gleichzeitig) ---------- */
  function bewegt(fn, takt = 5) {
    const vor = new Map(el ? $$("[data-kind]", el).map(x => [x.dataset.kind, x.getBoundingClientRect()]) : []);
    fn();
    if (!vor.size || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $$("[data-kind]", el).forEach((x, i) => {
      const a = vor.get(x.dataset.kind), b = x.getBoundingClientRect(); if (!a || !b.width) return;
      const dx = a.left + a.width / 2 - b.left - b.width / 2, dy = a.top + a.height / 2 - b.top - b.height / 2; if (Math.hypot(dx, dy) < 2) return;
      x.classList.add("fliegt"); const an = x.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 480, delay: i * takt, easing: "cubic-bezier(.3,1.1,.4,1)", fill: "backwards" });
      an.onfinish = an.oncancel = () => x.classList.remove("fliegt");
    });
  }

  /* ---------- Zeichnen ---------- */
  /* Raum → Bild: bei Blick vom Pult um 180° gedreht */
  const gedreht = () => E().blick === "pult";
  const GEGEN = { u: "o", o: "u", l: "r", r: "l", "": "" };
  const punkt = (x, y, b, h) => gedreht() ? [RW - x - b, RH - y - h] : [x, y];
  function tischHtml(t, p, name, w) {
    const f = form(t), [x, y] = punkt(t.x, t.y, f.b, f.h), g = gedreht();
    const pl = (g ? [...f.pl.keys()].reverse() : [...f.pl.keys()]).map(i => {
      const key = t.id + ":" + i, id = p.wer[key], q = f.pl[i];
      return `<div class="kw-s-platz${id ? " voll" : ""}" data-platz="${key}" data-st="${g ? GEGEN[q.st] : q.st}">${id ? `<span class="kw-s-name${w.has(id) ? " fehlt" : ""}${!stellen && gew === id ? " gew" : ""}" data-kind="${id}">${esc(name.get(id))}${p.fest.includes(id) ? `<i class="kw-s-fest">${ic(IC.pin)}</i>` : ""}</span>` : ""}</div>`;
    }).join("");
    return `<div class="kw-s-tisch a-${esc(t.a)}${stellen && gew === t.id ? " gew" : ""}" data-tisch="${esc(t.id)}" style="--x:${+x};--y:${+y};--b:${f.b};--h:${f.h};--sp:${f.sp};--z:${f.z}">${t.a === "p" ? "<span>Pult</span>" : pl}</div>`;
  }
  function miniSvg(tische) {
    return `<svg class="kw-s-mini" viewBox="0 0 ${RW} ${RH}" aria-hidden="true"><rect class="t" x="${RW / 2 - 24}" y="1" width="48" height="3.4" rx="1.7"/>${tische.map(t => { const f = form(t); return `<rect x="${+t.x + .6}" y="${+t.y + .6}" width="${f.b - 1.2}" height="${f.h - 1.2}" rx="${t.a === "k" ? 4 : 2}"/>`; }).join("")}</svg>`;
  }
  const vorlagenHtml = n => `<div class="kw-s-vorlagen">${Object.entries(VORLAGEN).map(([id, [nm, f]]) => `<button data-vorlage="${id}">${miniSvg(f(Math.max(1, n)))}<b>${nm}</b></button>`).join("")}</div>`;

  function zeichne() {
    if (!el) return;
    const k = klasse(); if (!k || !k.kinder.length) { ohneKlasse(el, "Für den Sitzplan braucht es eine Klassenliste.", "sitzplan"); return; }
    const p = plan(k);
    if (!p || !p.tische.length && !stellen) {
      el.innerHTML = `<div class="kw-werk kw-sitz"><div class="kw-buehne kw-s-start"><h2>Wie sitzt die ${esc(/^klasse\b/i.test(k.name) ? k.name : "Klasse " + k.name)}?</h2>${vorlagenHtml(k.kinder.length)}</div></div>`;
      $(".kw-s-vorlagen", el).onclick = ev => { const b = ev.target.closest("[data-vorlage]"); if (!b) return; const s = S(k), q = p || neuerPlan("Sitzplan"); if (!p) { s.plaene.push(q); s.aktiv = q.id; } vorlageSetzen(k, q, b.dataset.vorlage); speichern(); zeichne(); };
      return;
    }
    saeubern(k, p);
    const name = new Map(k.kinder.map(c => [c.id, c.name])), w = weg(k), sitzt = new Set(Object.values(p.wer)), ohne = k.kinder.filter(c => !sitzt.has(c.id));
    const alt = $(".kw-s-flaeche", el), sl = alt?.scrollLeft, sT = alt?.scrollTop, warModus = alt?.dataset.modus;
    const [tx, ty] = punkt(RW / 2 - 24, 0, 48, 4);
    el.innerHTML = `<div class="kw-werk kw-sitz${stellen ? " stellen" : ""}">
      <div class="kw-buehne"><div class="kw-s-flaeche" data-modus="${stellen}"><div class="kw-s-raum">
        <div class="kw-s-tafel" style="--x:${tx};--y:${ty}"><span>Tafel</span></div>${p.tische.map(t => tischHtml(t, p, name, w)).join("")}</div></div></div>
      ${stellen ? "" : `<div class="kw-s-ablage" ${ohne.length ? "" : "hidden"}>${ohne.map(c => `<span class="kw-s-name${w.has(c.id) ? " fehlt" : ""}${gew === c.id ? " gew" : ""}" data-kind="${esc(c.id)}">${esc(c.name)}</span>`).join("")}</div>`}
      ${warn && !stellen ? `<div class="kw-s-warn">${warn === 1 ? "1 Regel ließ sich" : warn + " Regeln ließen sich"} nicht einhalten</div>` : ""}
      <div class="kw-dock">${stellen ? `
        <button class="kw-knopf" id="kwSVorl">${ic(IC.vorlage)}Vorlage</button>
        <div class="kw-dock-gruppe kw-s-neu">${["e", "z", "v", "s", "k", ...(p.tische.some(t => t.a === "p") ? [] : ["p"])].map(a => `<button class="kw-rund" data-neu="${a}" data-tip="${ARTEN[a][0]} dazu" aria-label="${ARTEN[a][0]} dazu">${ic(tischIc(a))}</button>`).join("")}</div>
        <button class="kw-knopf haupt gross" id="kwSFertig">${ic(IC.ok)}Fertig</button>` : `
        <button class="kw-knopf kw-s-plan" id="kwSPlan" data-tip="Plan wechseln"><span>${esc(p.name)}</span>${ic(IC.pfeil)}</button>
        <button class="kw-knopf haupt gross" id="kwSLos">${ic(IC.wuerfel)}Setzen</button>
        <div class="kw-dock-gruppe"><button class="kw-rund" id="kwSStell" data-tip="Tische stellen">${ic(IC.sitz)}</button>
          <button class="kw-rund ${gedreht() ? "an" : ""}" id="kwSBlick" data-tip="${gedreht() ? "Blick zur Tafel" : "Blick vom Pult"}">${ic(IC.blick)}</button>
          <button class="kw-rund" id="kwSDruck" data-tip="Drucken">${ic(IC.druck)}</button></div>`}
      </div></div>`;
    masse(); beob?.disconnect(); beob = new ResizeObserver(masse); beob.observe($(".kw-buehne", el));
    if (alt && warModus === String(stellen)) { const n = $(".kw-s-flaeche", el); n.scrollLeft = sl; n.scrollTop = sT; }
    else { const n = $(".kw-s-flaeche", el); n.scrollLeft = (n.scrollWidth - n.clientWidth) / 2; } // am Handy in der Mitte beginnen (Tafel zu sehen)
    binden(k, p);
  }
  /* belegter Teil des Raums: Tische samt Stühlen und die Tafel */
  function ausschnitt(p) {
    const l = p.tische.map(t => { const f = form(t), [x, y] = punkt(t.x, t.y, f.b, f.h); return [x - ST - .6, y - ST - .6, x + f.b + ST + .6, y + f.h + ST + .6]; }), g = gedreht();
    l.push([RW / 2 - 24, g ? RH - 4 : 0, RW / 2 + 24, g ? RH : 4]);
    return [Math.min(...l.map(q => q[0])), Math.min(...l.map(q => q[1])), Math.max(...l.map(q => q[2])), Math.max(...l.map(q => q[3]))];
  }
  /* Maßstab: der belegte Teil des Raums füllt die Bühne (beim Stellen der ganze Raum); am Handy nie kleiner als gut lesbar, dann wird gescrollt */
  function masse() {
    const k = el && klasse(), p = k && plan(k), b = el && $(".kw-buehne", el), r = el && $(".kw-s-raum", el); if (!p || !r) return;
    const [x0, y0, x1, y1] = stellen ? [0, 0, RW, RH] : ausschnitt(p);
    const bw = b.clientWidth, bh = b.clientHeight, passt = Math.min(bw / (x1 - x0), bh / (y1 - y0), 15), u = Math.max(passt, bw < 600 && !feld ? (stellen ? 2.9 : 4.2) : 1);
    r.style.cssText = `--u:${u.toFixed(3)}px;--x0:${x0.toFixed(2)};--y0:${y0.toFixed(2)};width:${((x1 - x0) * u).toFixed(1)}px;height:${((y1 - y0) * u).toFixed(1)}px`;
    /* Schrift: passt für übliche Namen; längere werden einzeln kleiner */
    const breite = PB * u * .8, lang = n => { const m = lang.c ||= document.createElement("canvas").getContext("2d"); m.font = `700 100px ${getComputedStyle(r).fontFamily}`; return m.measureText(n).width / 100; };
    const l = k.kinder.map(c => lang(c.name)).sort((a, c) => a - c), fs = Math.min(PH * u * .44, breite / Math.max(1.4, l[Math.floor(l.length * .8)] || 3), breite / (l[l.length - 1] || 3) * 1.5); // nicht zu großer Unterschied zum längsten Namen
    r.style.setProperty("--fs", fs.toFixed(1) + "px");
    const nm = new Map(k.kinder.map(c => [c.id, c.name]));
    $$(".kw-s-name", r).forEach(n => { const s = Math.min(fs, breite / lang(nm.get(n.dataset.kind) || "")); n.style.fontSize = s < fs - .3 ? s.toFixed(1) + "px" : ""; });
    r.dataset.u = u; leisteSetzen();
  }

  /* ---------- Bedienen ---------- */
  function kindSetzen(p, id, ziel) {
    const von = platzVon(p, id); if (von === ziel) return;
    const da = ziel && p.wer[ziel];
    if (von) delete p.wer[von];
    if (ziel) { p.wer[ziel] = id; if (da) { if (von) p.wer[von] = da; else p.fest = p.fest.filter(x => x !== da); } }
    else p.fest = p.fest.filter(x => x !== id);
  }
  function binden(k, p) {
    const fl = $(".kw-s-flaeche", el), ab = $(".kw-s-ablage", el);
    if (stellen) { fl.onpointerdown = ev => tischZiehen(ev, k, p); }
    else for (const o of [fl, ab]) if (o) { o.onpointerdown = ev => kindZiehen(ev, k, p); o.onclick = ev => { if (gezogen) { gezogen = false; return; } tippen(ev, k, p); }; }
    const an = (id, f) => { const b = $("#" + id, el); if (b) b.onclick = f; };
    an("kwSLos", ev => {
      const n = Object.values(p.wer).length, frei = plaetze(p).length - n, los = nurFreie => { merken(); gew = null; bewegt(() => { setzen(k, p, nurFreie); speichern(); zeichne(); }, 7); };
      if (n <= p.fest.length) return los(false);
      const offen = k.kinder.length - n;
      KL.pop(ev.currentTarget, `<button class="kw-pop-eintrag" data-w="alle">${ic(IC.wuerfel)}Alle neu setzen${p.fest.length ? `<small>${p.fest.length} fest</small>` : ""}</button>${offen && frei ? `<button class="kw-pop-eintrag" data-w="frei">${ic(IC.plus)}Nur freie Plätze füllen<small>${Math.min(offen, frei)}</small></button>` : ""}`, q => {
        q.onclick = e2 => { const b = e2.target.closest("[data-w]"); if (!b) return; q.remove(); los(b.dataset.w === "frei"); }; });
    });
    an("kwSStell", () => { stellen = true; gew = null; warn = 0; zeichne(); });
    an("kwSFertig", () => { stellen = false; gew = null; zeichne(); });
    an("kwSBlick", () => { const e = E(); e.blick = e.blick === "pult" ? "tafel" : "pult"; speichern(); bewegt(zeichne, 0); });
    an("kwSPlan", ev => planWahl(ev.currentTarget, k));
    an("kwSDruck", ev => druckPop(ev.currentTarget, k, p));
    an("kwSVorl", ev => KL.pop(ev.currentTarget, vorlagenHtml(k.kinder.length), q => {
      q.classList.add("kw-s-vpop"); const r = ev.currentTarget.getBoundingClientRect(); q.style.left = Math.max(8, Math.min(innerWidth - q.offsetWidth - 8, r.left)) + "px"; q.style.top = Math.max(8, r.top - 8 - q.offsetHeight) + "px";
      q.onclick = e2 => { const b = e2.target.closest("[data-vorlage]"); if (!b) return; q.remove(); merken(); gew = null; vorlageSetzen(k, p, b.dataset.vorlage); speichern(); zeichne(); };
    }));
    $(".kw-s-neu", el)?.addEventListener("click", ev => { const b = ev.target.closest("[data-neu]"); if (b) neuerTisch(p, b.dataset.neu); });
  }
  /* neuer Tisch: an die erste freie Stelle, sonst in die Mitte */
  function neuerTisch(p, a) {
    merken(); const t = T(a, 0, 0), f = form(t), l = p.tische.map(q => { const g = form(q); return [q.x, q.y, g.b, g.h]; });
    const frei = (x, y) => l.every(([qx, qy, b, h]) => x + f.b + 4 <= qx || qx + b + 4 <= x || y + f.h + 4 <= qy || qy + h + 4 <= y);
    let ort = a === "p" ? [RW / 2 + 32, 3] : null;
    if (!ort) such: for (let y = 12; y <= RH - f.h - 3; y += 3) for (let i = 0; i <= (RW - f.b) / 2; i += 3) for (const s of [-1, 1]) { const x = (RW - f.b) / 2 + s * i; if (x >= 1 && x + f.b <= RW - 1 && frei(x, y)) { ort = [x, y]; break such; } }
    [t.x, t.y] = ort || [(RW - f.b) / 2, (RH - f.h) / 2]; p.tische.push(t); gew = t.id; speichern(); zeichne();
  }
  /* Tisch ziehen: rastet an Kanten anderer Tische ein, sonst auf halbe Einheiten */
  function tischZiehen(ev, k, p) {
    if (ev.target.closest(".kw-s-leiste") || ev.button > 0) return;
    const d = ev.target.closest("[data-tisch]"); if (!d) { if (gew) { gew = null; $$(".kw-s-tisch.gew", el).forEach(x => x.classList.remove("gew")); leisteSetzen(); } return; }
    ev.preventDefault(); const t = p.tische.find(x => x.id === d.dataset.tisch), f = form(t), u = +$(".kw-s-raum", el).dataset.u, sx = ev.clientX, sy = ev.clientY, x0 = t.x, y0 = t.y, g = gedreht() ? -1 : 1, vorher = stand(); let los = false;
    gew = t.id; $$(".kw-s-tisch", el).forEach(x => x.classList.toggle("gew", x === d)); leisteSetzen(); d.setPointerCapture(ev.pointerId);
    const andere = p.tische.filter(q => q !== t).map(q => { const h = form(q); return [q.x, q.y, h.b, h.h]; });
    const rast = (v, gr, l, max) => { let best = Math.round(v * 2) / 2, bd = 1.6; for (const [a, b] of l) for (const z of [a, a + b, a - gr, a + b - gr, a + b / 2 - gr / 2]) if (Math.abs(z - v) < bd) { bd = Math.abs(z - v); best = z; } const mitte = (max - gr) / 2; if (Math.abs(mitte - v) < Math.min(bd, 1)) best = mitte; return Math.max(0, Math.min(max - gr, best)); };
    const zieh = m => {
      if (!los && Math.hypot(m.clientX - sx, m.clientY - sy) < 4) return; if (!los) { los = true; d.classList.add("zieht"); $(".kw-s-leiste", el)?.setAttribute("hidden", ""); }
      const nx = x0 + g * (m.clientX - sx) / u, ny = y0 + g * (m.clientY - sy) / u;
      t.x = rast(nx, f.b, andere.filter(q => Math.abs(q[1] + q[3] / 2 - ny - f.h / 2) < 45).map(q => [q[0], q[2]]), RW); t.y = rast(ny, f.h, andere.filter(q => Math.abs(q[0] + q[2] / 2 - nx - f.b / 2) < 70).map(q => [q[1], q[3]]), RH);
      const [px, py] = punkt(t.x, t.y, f.b, f.h); d.style.setProperty("--x", px); d.style.setProperty("--y", py);
    };
    const ende = () => { d.removeEventListener("pointermove", zieh); d.removeEventListener("pointerup", ende); d.removeEventListener("pointercancel", ende); d.classList.remove("zieht"); if (los) { undo.push(vorher); redo = []; speichern(); } leisteSetzen(); };
    d.addEventListener("pointermove", zieh); d.addEventListener("pointerup", ende); d.addEventListener("pointercancel", ende);
  }
  function tischTun(tun) {
    const p = plan(klasse()), t = p.tische.find(x => x.id === gew); if (!t) return; merken();
    if (tun === "drehen") { const a = form(t); t.r = ((t.r || 0) + 90) % 360; const b = form(t); t.x = Math.max(0, Math.min(RW - b.b, t.x + (a.b - b.b) / 2)); t.y = Math.max(0, Math.min(RH - b.h, t.y + (a.h - b.h) / 2)); }
    if (tun === "kopie") { const f = form(t), q = { ...t, id: uid(), x: t.x + f.b + 6 + f.b <= RW ? t.x + f.b + 6 : Math.max(0, t.x - f.b - 6), y: t.y }; p.tische.push(q); gew = q.id; }
    if (tun === "weg") { p.tische = p.tische.filter(x => x !== t); gew = null; }
    saeubern(klasse(), p); speichern(); zeichne();
  }

  /* kleine Leiste am gewählten Kind bzw. Tisch */
  function leisteSetzen() {
    const r = el && $(".kw-s-raum", el); if (!r) return; $(".kw-s-leiste", r)?.remove(); if (!gew) return;
    const z = $(stellen ? `[data-tisch="${gew}"]` : `.kw-s-platz [data-kind="${gew}"]`, r); if (!z) return;
    const p = plan(klasse()), l = document.createElement("div"); l.className = "kw-s-leiste";
    l.innerHTML = stellen ? `<button data-t="drehen" data-tip="Drehen (r)">${ic(IC.drehen)}</button><button data-t="kopie" data-tip="Verdoppeln">${ic(IC.kopie)}</button><button data-t="weg" data-tip="Entfernen (Entf)">${ic(IC.muell)}</button>`
      : `<button data-t="fest" class="${p.fest.includes(gew) ? "an" : ""}" data-tip="${p.fest.includes(gew) ? "Platz wieder freigeben" : "Platz festhalten – bleibt beim Setzen"}">${ic(IC.pin)}</button><button data-t="raus" data-tip="Vom Platz nehmen">${ic(IC.raus)}</button>`;
    r.append(l);
    const a = (stellen ? z : z.closest(".kw-s-platz")).getBoundingClientRect(), b = r.getBoundingClientRect(), fl = $(".kw-s-flaeche", el).getBoundingClientRect(), geht = a.top - l.offsetHeight - 8 > Math.max(fl.top, 0), unten = !stellen && z.closest(".kw-s-platz").dataset.st === "u" && a.bottom + l.offsetHeight + 8 < fl.bottom, oben = geht && !unten; // auf der Stuhlseite, damit kein Nachbarname verdeckt ist
    l.style.left = Math.max(0, Math.min(b.width - l.offsetWidth, a.left - b.left + a.width / 2 - l.offsetWidth / 2)) + "px"; l.style.top = (oben ? a.top - b.top - l.offsetHeight - 8 : a.bottom - b.top + 8) + "px";
    l.onpointerdown = e => e.stopPropagation();
    l.onclick = e => { e.stopPropagation(); const t = e.target.closest("[data-t]")?.dataset.t; if (!t) return; if (stellen) return tischTun(t);
      merken(); if (t === "fest") { p.fest = p.fest.includes(gew) ? p.fest.filter(x => x !== gew) : [...p.fest, gew]; speichern(); gew = null; zeichne(); } else { const id = gew; gew = null; bewegt(() => { kindSetzen(p, id, null); speichern(); zeichne(); }); } };
  }

  /* Antippen: Kind wählen, dann Platz (oder anderes Kind = tauschen) */
  let gezogen = false;
  function tippen(ev, k, p) {
    if (ev.target.closest(".kw-s-leiste")) return;
    const n = ev.target.closest("[data-kind]"), pl = ev.target.closest("[data-platz]");
    if (gew && pl && pl.dataset.platz !== platzVon(p, gew)) { const id = gew; merken(); gew = null; warn = 0; bewegt(() => { kindSetzen(p, id, pl.dataset.platz); speichern(); zeichne(); }); return; }
    const neu = n && n.dataset.kind !== gew ? n.dataset.kind : null; if (neu === gew) return; gew = neu;
    $$("[data-kind]", el).forEach(x => x.classList.toggle("gew", x.dataset.kind === gew)); leisteSetzen();
  }
  function kindZiehen(ev, k, p) {
    const n = ev.target.closest("[data-kind]"); gezogen = false; if (!n || ev.button > 0 || ev.target.closest(".kw-s-leiste")) return;
    const id = n.dataset.kind, sx = ev.clientX, sy = ev.clientY, touch = ev.pointerType !== "mouse"; let g = null, ziel = null;
    const start = e => { gezogen = true; const r = n.getBoundingClientRect(); g = document.createElement("div"); g.className = "kw-s-geist"; g.textContent = k.kinder.find(c => c.id === id).name; g.style.fontSize = getComputedStyle(n).fontSize; document.body.append(g); n.classList.add("unterwegs"); el.querySelector(".kw-sitz").classList.add("zieht"); $(".kw-s-leiste", el)?.remove(); };
    const zieh = e => {
      if (!g) { if (Math.hypot(e.clientX - sx, e.clientY - sy) < (touch ? 9 : 5)) return; start(e); }
      g.style.left = e.clientX + "px"; g.style.top = e.clientY + "px";
      const o = document.elementFromPoint(e.clientX, e.clientY), z = o?.closest?.("[data-platz]") || null;
      if (z !== ziel) { ziel?.classList.remove("ziel"); ziel = z; ziel?.classList.add("ziel"); }
    };
    const ende = e => {
      removeEventListener("pointermove", zieh); removeEventListener("pointerup", ende); removeEventListener("pointercancel", ende);
      if (!g) return; const r = g.getBoundingClientRect(); g.remove(); $(".kw-sitz", el)?.classList.remove("zieht"); setTimeout(() => { gezogen = false; });
      gew = null; if (e.type === "pointercancel") { zeichne(); return; }
      const o = document.elementFromPoint(e.clientX, e.clientY), key = ziel?.dataset.platz || null;
      if (!key && !(o?.closest?.(".kw-s-ablage, .kw-dock")) && platzVon(p, id) && o?.closest?.(".kw-s-raum")) { zeichne(); return; } // danebengelegt: bleibt sitzen
      if (key === platzVon(p, id)) { zeichne(); return; }
      merken(); warn = 0; kindSetzen(p, id, key); speichern(); bewegt(zeichne);
    };
    addEventListener("pointermove", zieh); addEventListener("pointerup", ende); addEventListener("pointercancel", ende);
  }

  /* ---------- Pläne ---------- */
  function planWahl(knopf, k) {
    const s = S(k), p = plan(k);
    KL.pop(knopf, `<div class="kw-kw-liste">${s.plaene.map(q => `<button class="kw-kw-eintrag kw-s-pe ${q === p ? "an" : ""}" data-p="${esc(q.id)}">${miniSvg(q.tische)}<b>${esc(q.name)}</b>${q === p ? ic(IC.ok, ' class="ok"') : ""}</button>`).join("")}</div>
      <div class="kw-pop-neu"><input id="kwSName" value="${esc(p.name)}" maxlength="30" aria-label="Name des Plans"></div>
      <div class="kw-s-pk"><button class="kw-pop-eintrag" data-neu>${ic(IC.plus)}Neuer Plan</button><button class="kw-pop-eintrag" data-kopie>${ic(IC.kopie)}Kopie dieses Plans</button><button class="kw-pop-eintrag gefahr" data-weg>${ic(IC.muell)}<span>Plan löschen</span></button></div>`, q => {
      q.classList.add("kw-s-ppop");
      const i = $("#kwSName", q); i.oninput = () => { p.name = i.value.trim() || "Sitzplan"; $("#kwSPlan span", el).textContent = p.name; $(`[data-p="${esc(p.id)}"] b`, q).textContent = p.name; speichern(); }; i.onkeydown = e => { e.stopPropagation(); if (e.key === "Enter" || e.key === "Escape") q.remove(); };
      const wechsel = x => { s.aktiv = x.id; gew = null; warn = 0; speichern(); q.remove(); bewegt(zeichne); };
      const name = b => { let n = 2; while (s.plaene.some(x => x.name === b + " " + n)) n++; return b + " " + n; };
      q.onclick = e => {
        const a = e.target.closest("[data-p]"); if (a) return wechsel(s.plaene.find(x => x.id === a.dataset.p));
        if (e.target.closest("[data-neu]")) { merken(); const x = neuerPlan(name("Sitzplan")); s.plaene.push(x); return wechsel(x); }
        if (e.target.closest("[data-kopie]")) { merken(); const x = { ...structuredClone(p), id: uid(), name: name(p.name.replace(/ \d+$/, "")) }; s.plaene.push(x); return wechsel(x); }
        const w = e.target.closest("[data-weg]"); if (!w) return;
        if (!w.classList.contains("sicher")) { w.classList.add("sicher"); $("span", w).textContent = "Wirklich löschen?"; return; }
        merken(); s.plaene = s.plaene.filter(x => x !== p); wechsel(s.plaene[0] || { id: null });
      };
    });
  }

  /* ---------- Drucken: A4 quer, ohne Kopf-/Fußzeile des Browsers; voreingestellt nur Anfangsbuchstaben ---------- */
  function druckPop(knopf, k, p) {
    const e = E();
    KL.pop(knopf, `<div class="kw-pop-titel">Drucken</div><div class="kw-seg klein" data-n><button data-v="0" class="${e.druckNamen ? "" : "an"}">Anfangsbuchstaben</button><button data-v="1" class="${e.druckNamen ? "an" : ""}">Vornamen</button></div><button class="kw-knopf haupt" data-los>${ic(IC.druck)}Drucken</button>`, q => {
      q.onclick = ev => { const b = ev.target.closest("[data-v]"); if (b) { e.druckNamen = b.dataset.v === "1"; speichern(); $$("[data-v]", q).forEach(x => x.classList.toggle("an", x === b)); }
        if (ev.target.closest("[data-los]")) { q.remove(); drucken(k, p); } };
    });
  }
  /* Name passt in den Platz; lange Doppelnamen gehen auf zwei Zeilen, damit sie lesbar bleiben */
  function druckName(n, cx, cy) {
    const gr = z => Math.min(3.9, (PB - 1.4) / Math.max(...z.map(KL.namenBreite)));
    let zeilen = [n]; const teile = n.match(/[^ -]+[ -]?/g);
    if (gr(zeilen) < 2.6 && teile?.length > 1) { const m = Math.ceil(teile.length / 2); zeilen = [teile.slice(0, m).join("").trim(), teile.slice(m).join("").trim()]; }
    const s = gr(zeilen);
    return zeilen.map((z, i) => `<text x="${cx}" y="${(cy + 1.3 + (i - (zeilen.length - 1) / 2) * s * 1.15).toFixed(2)}" font-size="${s.toFixed(2)}">${esc(z)}</text>`).join("");
  }
  function druckHtml(k, p) {
    const voll = E().druckNamen, nm = new Map(k.kinder.map(c => [c.id, voll ? c.name : (c.name.match(/\p{L}/u)?.[0] || "K").toUpperCase() + "."])), g = gedreht(), titel = `Sitzplan ${k.name}${p.name !== "Sitzplan" ? " – " + p.name : ""}`;
    const svg = p.tische.map(t => {
      const f = form(t), [x, y] = punkt(t.x, t.y, f.b, f.h); let s = "";
      if (t.a === "p") return `<rect x="${x}" y="${y}" width="${f.b}" height="${f.h}" rx="1.4" fill="#f1f1ef" stroke="#777" stroke-width=".35"/><text x="${x + f.b / 2}" y="${y + f.h / 2 + 1.1}" font-size="3" fill="#555">Pult</text>`;
      f.pl.forEach((q, i) => { const px = g ? x + f.b - (q.x + 1) * PB : x + q.x * PB, py = g ? y + f.h - (q.y + 1) * PH : y + q.y * PH, st = g ? GEGEN[q.st] : q.st, cx = px + PB / 2, cy = py + PH / 2;
        const stuhl = { u: [cx - 3, py + PH + .5, 6, 1.5], o: [cx - 3, py - 2, 6, 1.5], l: [px - 2, cy - 2.6, 1.5, 5.2], r: [px + PB + .5, cy - 2.6, 1.5, 5.2] }[st];
        if (stuhl) s += `<rect x="${stuhl[0]}" y="${stuhl[1]}" width="${stuhl[2]}" height="${stuhl[3]}" rx=".75" fill="#bbb"/>`;
        s += `<rect x="${px + (t.a === "k" ? .5 : 0)}" y="${py + (t.a === "k" ? .5 : 0)}" width="${PB - (t.a === "k" ? 1 : 0)}" height="${PH - (t.a === "k" ? 1 : 0)}" rx="${t.a === "k" ? 4 : .6}" fill="#fff" stroke="#777" stroke-width=".25"/>`;
        const n = nm.get(p.wer[t.id + ":" + i]); if (n) s += druckName(n, cx, cy); });
      return s + (t.a === "k" ? "" : `<rect x="${x}" y="${y}" width="${f.b}" height="${f.h}" rx="1.4" fill="none" stroke="#333" stroke-width=".5"/>`);
    }).join("");
    const [tx, ty] = punkt(RW / 2 - 24, 0, 48, 4);
    const [x0, y0, x1, y1] = ausschnitt(p);
    return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><base href="${esc(new URL(".", location.href).href)}"><title>${esc(titel)}</title><style>@font-face{font-family:Andika;font-weight:700;src:url(fonts/andika-latin-700-normal.woff2)}@font-face{font-family:Nunito;font-weight:800;src:url(fonts/nunito-latin-800-normal.woff2)}@page{size:A4 landscape;margin:0}html,body{margin:0}body{box-sizing:border-box;width:297mm;height:209mm;padding:12mm 14mm;font-family:Nunito,sans-serif;display:flex;flex-direction:column;gap:6mm}h1{margin:0;font-size:16pt;font-weight:800}svg{flex:1;min-height:0;width:100%}text{text-anchor:middle;font-weight:700;font-family:Andika,sans-serif;fill:#111}</style></head><body><h1>${esc(titel)}</h1><svg viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}"><rect x="${tx}" y="${ty}" width="48" height="4" rx="1" fill="#333"/><text x="${tx + 24}" y="${ty + 2.9}" font-size="2.6" style="fill:#fff">Tafel</text>${svg}</svg></body></html>`;
  }
  function drucken(k, p) {
    const f = document.createElement("iframe"); f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0"; f.srcdoc = druckHtml(k, p);
    f.onload = async () => { const w = f.contentWindow; try { await f.contentDocument.fonts?.ready; } catch { } const alt = document.title; document.title = f.contentDocument.title; try { w.focus(); w.print(); } finally { document.title = alt; } setTimeout(() => f.remove(), 60000); };
    document.body.append(f);
  }

  /* ---------- Aufräumen und Teilen (kern.js, liste.js) ---------- */
  KL.sitz = {
    kindWeg(k, id) { (k.sitz?.plaene || []).forEach(p => { for (const key in p.wer) if (p.wer[key] === id) delete p.wer[key]; p.fest = p.fest.filter(x => x !== id); }); },
  };

  KL.werkzeug("sitzplan", {
    name: "Sitzplan", ic: IC.sitz, tasten: [["Strg+Z", "Rückgängig"], ["r", "Tisch drehen (beim Stellen)"], ["Entf", "Tisch bzw. Kind entfernen"]],
    zeige(seite, opt) {
      el = seite; feld = !!opt?.feld; stellen = false; gew = null; warn = 0; undo = []; redo = []; zeichne();
      window.removeEventListener("keydown", taste, true);
      taste = ev => {
        if (!el || !KL.tastenFuer("sitzplan") || $(".kw-ov, .kw-pop") || ev.target.matches?.("input, textarea, select, [contenteditable]") || !klasse()?.kinder.length) return;
        const z = ev.key.toLowerCase();
        if ((ev.ctrlKey || ev.metaKey) && (z === "z" || z === "y")) { ev.preventDefault(); ev.stopPropagation(); z === "y" || ev.shiftKey ? schritt(redo, undo) : schritt(undo, redo); return; }
        if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
        if (ev.key === "Escape" && (gew || stellen)) { ev.preventDefault(); ev.stopImmediatePropagation(); if (gew) gew = null; else stellen = false; zeichne(); }
        else if (stellen && gew && z === "r") { ev.preventDefault(); tischTun("drehen"); }
        else if (gew && (ev.key === "Delete" || ev.key === "Backspace")) { ev.preventDefault(); if (stellen) tischTun("weg"); else { const p = plan(klasse()), id = gew; merken(); gew = null; bewegt(() => { kindSetzen(p, id, null); speichern(); zeichne(); }); } }
      };
      window.addEventListener("keydown", taste, true); // vor kern.js, damit Esc zuerst die Auswahl bzw. das Stellen beendet
    },
    weg() { window.removeEventListener("keydown", taste, true); beob?.disconnect(); beob = null; $$(".kw-s-geist").forEach(x => x.remove()); el = null; },
  });
})();
