/* Tafel-Werkzeuge des Klassenlebens: Bewegung und Ruhe (Atmen, Achterbahn, Takt, Würfel, Rücken …).
   Anmeldung und Hilfen: js/kl-tafel.js (KLTafel.art, KLTafel.H). Inhalte stehen in den Einträgen unter „### Tafel“. */
(() => {
  const { $, $$, esc, lsGet, lsSet, zufall, ohneWdh, I, S, sprich, start, rufer, schreiben, bild } = KLTafel.H, art = KLTafel.art;
  const karten = brett => brett.g.flatMap(g => g.k);
  const chips = (attr, liste, an) => `<span class="klt-takte">${liste.map(([w, t]) => `<button class="klt-chip${w === an ? " an" : ""}" data-${attr}="${w}">${t}</button>`).join("")}</span>`;
  const anAus = (attr, w) => $$(`[data-${attr}]`, S.el).forEach(x => x.classList.toggle("an", x.dataset[attr] === String(w)));
  const lauftaste = an => { const k = $("[data-lauf]", S.el); if (k) { k.classList.toggle("an", an); k.innerHTML = an ? I.pause + "Pause" : I.play + "Start"; } };
  const LAUF = () => `<button class="knopf primaer klt-naechst" data-lauf>${I.play}Start</button>`;

  /* Piktogramm-Bausteine im Stil von js/kl-figuren.js */
  const G = 'stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const svg = (inhalt, vb = "0 0 100 100", kl = "klf") => `<svg class="${kl}" viewBox="${vb}" aria-hidden="true">${inhalt}</svg>`;
  const kopf = (x, y, r = 8.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
  const glied = (d, w = 8, farbe = "currentColor") => `<path d="${d}" stroke="${farbe}" stroke-width="${w}" ${G}/>`;
  const akz = (d, w = 4.5) => `<path class="klf-a" d="${d}" stroke-width="${w}" ${G}/>`;

  /* ========== Atmen: Ballon oder Hände ========== */
  const BALLON = svg(`<ellipse class="klb-ballon" cx="100" cy="96" rx="80" ry="90"/><path class="klb-knoten" d="M100 185l-9 12h18z"/><path class="klb-schnur" d="M100 197q-12 14 0 26t0 24" ${G}/><path class="klb-glanz" d="M54 56q10-24 32-30" ${G}/>`, "0 0 200 250", "klb-atem-svg");
  /* eine Hand von oben: oben = Handfläche mit Linien, unten = Handrücken mit Nägeln; der Daumen zeigt links hinaus (rechte Hand gespiegelt) */
  const FINGER = ["M76 78L72 30", "M94 76L94 18", "M112 78L116 24", "M128 86L140 46"], DAUMEN = "M72 120L38 92";
  const handForm = oben => {
    const wege = [...FINGER.map(d => [d, 16]), [DAUMEN, 19], ["M84 94H118V142H86z", 30]];
    return wege.map(([d, w]) => `<path d="${d}" stroke="currentColor" stroke-width="${w + 7}" ${G}/>`).join("")
      + wege.map(([d, w]) => `<path d="${d}" class="${oben ? "klb-innen" : "klb-ruecken"}" stroke-width="${w}" ${G}/>`).join("") + `<path d="M86 96H116V140H88z" class="${oben ? "klb-innen" : "klb-ruecken"} klb-voll" stroke-width="24" ${G}/>`
      + (oben ? `<path d="M80 102q22 12 46 2M80 116q18 14 40 12M76 130q4-18-2-28" class="klb-linie" ${G}/>`
        : [[72.4, 34], [94, 24], [115.6, 29], [138.6, 50], [42, 95]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="7" class="klb-nagel" transform="rotate(${[-5, 0, 6, 16, -50][i]} ${x} ${y})"/>`).join(""));
  };
  /* oben liegen die Daumen außen, mit der Handfläche nach unten innen – so sieht man die eigenen Hände auf dem Tisch */
  const haende = oben => svg(oben
    ? `<g>${handForm(true)}</g><g transform="translate(360 0) scale(-1 1)">${handForm(true)}</g>`
    : `<g transform="translate(180 0) scale(-1 1)">${handForm(false)}</g><g transform="translate(180 0)">${handForm(false)}</g>`, "0 0 360 170", "klb-haende-svg");

  function atemModus(e, brett) {
    const o = brett.o, hand = o.art === "haende";
    const zeit = { ein: +o.ein || 4, halten: +(o.halten ?? 0) || 0, aus: +o.aus || 6 };
    const wort = { ein: "einatmen", halten: "halten", aus: o.auswort || "ausatmen" };
    const TEMPO = { ruhig: 1.25, mittel: 1, kurz: .75 };
    let tempo = lsGet("atemTempo." + e.id, "mittel"); if (!TEMPO[tempo]) tempo = "mittel";
    let zuege = lsGet("atemZuege." + e.id, +o.zuege || 5), n = 0, phase = "", t = 0, lauf = false;
    const wahl = [...new Set([+o.zuege || 5, 3, 5, 8])].sort((a, b) => a - b);
    const M = {
      steuer: () => `${LAUF()}${chips("tempo", [["ruhig", "ruhig"], ["mittel", "mittel"], ["kurz", "kurz"]], tempo)}<span class="klb-wort">Atemzüge</span>${chips("zuege", wahl.map(z => [z, z]), zuege)}`,
      zeige(b) {
        b.innerHTML = `<div class="klb-atem ${hand ? "haende" : "ballon"}"><div class="klb-atem-bild">${hand ? haende(true) : BALLON}</div>
          <div class="klb-atem-wort">${hand ? "Hände auf den Tisch" : "Mach dich bereit"}</div><div class="klb-punkte">${"<i></i>".repeat(zuege)}</div></div>`;
      },
      lauf(b) {
        if (lauf) { M.stopp(); lauftaste(false); M.zeige(b); return; }
        lauf = true; n = 0; lauftaste(true); M.zeige(b);
        const schritt = p => {
          phase = p; const s = zeit[p] * TEMPO[tempo], x = $(".klb-atem", b); if (!x) return;
          x.style.setProperty("--s", s + "s"); x.dataset.phase = p;
          if (hand) $(".klb-atem-bild", x).innerHTML = haende(p !== "aus");
          $(".klb-atem-wort", x).textContent = wort[p]; sprich(wort[p]);
          if (p === "ein") $$(".klb-punkte i", x).forEach((z, k) => z.className = k < n ? "an" : k === n ? "jetzt" : "");
          t = setTimeout(() => {
            if (p === "ein") return schritt(zeit.halten ? "halten" : "aus");
            if (p === "halten") return schritt("aus");
            if (++n < zuege) return schritt("ein");
            lauf = false; lauftaste(false); delete x.dataset.phase; $$(".klb-punkte i", x).forEach(z => z.className = "an");
            $(".klb-atem-wort", x).textContent = o.ende || "Spür kurz nach."; sprich(o.ende || "Spür kurz nach.");
          }, s * 1000);
        };
        t = setTimeout(() => schritt("ein"), 700);
      },
      stopp() { clearTimeout(t); lauf = false; },
      taste(k, b) { M.lauf(b); return true; },
      klick(ev, b) {
        const s = ev.target.closest("[data-tempo]"); if (s) { tempo = s.dataset.tempo; lsSet("atemTempo." + e.id, tempo); anAus("tempo", tempo); return true; }
        const z = ev.target.closest("[data-zuege]"); if (z) { zuege = +z.dataset.zuege; lsSet("atemZuege." + e.id, zuege); anAus("zuege", zuege); M.stopp(); lauftaste(false); M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("atmen", "Atmen", atemModus);

  /* ========== Signalwörter mit Bewegung ========== */
  function signaleModus(e, brett) {
    const K = karten(brett); let an = -1;
    const M = {
      pfeile: true,
      zeige(b) {
        b.innerHTML = `<div class="klb-signale${an < 0 ? "" : " eins"}" style="--n:${K.length}">${K.map((k, i) =>
          `<button data-signal="${i}" class="${i === an ? "an" : ""}"><i>${bild(k.b)}</i><b>${esc(k.t[0])}</b><span>${esc(k.t[1] || "")}</span></button>`).join("")}</div>`;
      },
      weiter(b, d = 1) { an = (an + 1 + d + K.length + 1) % (K.length + 1) - 1; M.zeige(b); if (an >= 0) sprich(K[an].t[0]); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) { const x = ev.target.closest("[data-signal]"); if (x) { an = an === +x.dataset.signal ? -1 : +x.dataset.signal; M.zeige(b); if (an >= 0) sprich(K[an].t[0]); return true; } },
    };
    return M;
  }
  art("signale", "Signalwörter", signaleModus);

  /* ========== Achterbahn: Strecke und Haltung ========== */
  const sitz = (schulter, k, arme) => `<path class="klb-wagen" d="M16 66H86L80 90H24z"/>${glied(`M42 68L${schulter}`)}${glied("M42 68H66L70 80", 8)}${kopf(...k)}${arme.map(d => glied(d, 7)).join("")}<circle cx="34" cy="92" r="6" fill="currentColor"/><circle cx="68" cy="92" r="6" fill="currentColor"/>`;
  const kurve = r => `<g transform="rotate(${r * 26} 50 70)">${glied("M50 38V70")}${kopf(50, 22, 10)}${glied("M46 44L32 54L42 66", 7)}${glied("M54 44L68 54L58 66", 7)}</g><path class="klb-wagen" d="M22 66H78L74 90H26z"/><circle cx="32" cy="92" r="6" fill="currentColor"/><circle cx="68" cy="92" r="6" fill="currentColor"/>`
    + `<g transform="${r < 0 ? "translate(100 0) scale(-1 1)" : ""}">${akz("M66 12Q84 16 88 34", 5.5)}<path class="klf-af" d="M89 44l-9-13 15-2z"/></g>`;
  const HALTUNG = {
    buegel: sitz("43 42", [44, 27], ["M43 46L52 60L64 54"]) + akz("M52 57H74", 7) + akz("M74 18V44m-9-9l9 9 9-9", 4.5),
    hoch: sitz("28 46", [20, 33], ["M30 48L46 56L62 58"]),
    runter: sitz("53 46", [60, 32], ["M52 48L60 30L58 8", "M50 50L40 32L42 10"]) + akz("M4 26h14M2 40h12M6 54h12", 4),
    links: kurve(-1), rechts: kurve(1),
    tunnel: `<path d="M8 90V44a42 38 0 0 1 84 0V90" class="klb-tunnel" ${G}/>` + sitz("60 58", [72, 56], ["M58 58L66 44L76 46"]),
    bremse: sitz("54 45", [62, 32], ["M53 48L66 54L80 56"]) + akz("M6 36h14M10 48h10M4 58h14", 4) + akz("M84 46v20", 5),
    ziel: sitz("43 42", [44, 27], ["M43 46L58 30L62 8", "M42 46L28 30L24 8"]),
  };
  function achterModus(e, brett) {
    const K = karten(brett), W = 100, TEMPO = { langsam: 7, mittel: 5, schnell: 3 };
    let i = -1, lauf = false, t = 0, raf = 0, tempo = lsGet("achterTempo", "mittel"); if (!TEMPO[tempo]) tempo = "mittel";
    /* Höhenprofil: je Station ein Abschnitt; bergauf steigt, bergab fällt, sonst bleibt die Höhe */
    let y = 74; const stuecke = K.map((k, n) => {
      const art = k.t[2], x = n * W, ende = art === "hoch" ? 14 : art === "runter" ? 74 : y;
      const d = art === "links" || art === "rechts" ? `C${x + 25} ${y - 26} ${x + 40} ${y - 26} ${x + 50} ${y}S${x + 85} ${y + 18} ${x + W} ${y}` : `C${x + W / 2} ${y} ${x + W / 2} ${ende} ${x + W} ${ende}`;
      const s = { d, von: y, art, x }; y = ende; return s;
    });
    const strecke = () => svg(stuecke.map((s, n) => `<path class="klb-gleis${n === i ? " an" : n < i ? " fertig" : ""}" data-gleis="${n}" d="M${s.x} ${s.von}${s.d}" ${G}/><rect class="klb-treffer" data-station="${n}" x="${s.x}" y="-20" width="${W}" height="122"/>`).join("")
      + stuecke.filter(s => s.art === "tunnel").map(s => `<path class="klb-berg" d="M${s.x + 8} ${s.von + 4}a42 40 0 0 1 84 0z"/>`).join("")
      + `<g class="klb-lore" hidden><rect x="-13" y="-17" width="26" height="14" rx="4"/><circle cx="-7" cy="-2" r="4"/><circle cx="7" cy="-2" r="4"/></g>`,
      `-10 -20 ${K.length * W + 20} 122`, "klb-strecke");
    const setze = (b, anteil) => {
      const p = $(`.klb-gleis[data-gleis="${Math.max(0, i)}"]`, b), l = $(".klb-lore", b); if (!p || !l) return;
      const q = p.getPointAtLength(p.getTotalLength() * anteil); l.removeAttribute("hidden"); l.setAttribute("transform", `translate(${q.x} ${q.y})`);
    };
    const fahre = (b, dauer) => { cancelAnimationFrame(raf); const s = performance.now(); const x = now => { const a = Math.min(1, (now - s) / dauer); setze(b, a); if (a < 1) raf = requestAnimationFrame(x); }; raf = requestAnimationFrame(x); };
    const M = {
      pfeile: true,
      steuer: () => `${LAUF()}${chips("tempo", [["langsam", "langsam"], ["mittel", "mittel"], ["schnell", "schnell"]], tempo)}<button class="klt-chip" data-vonvorn>Von vorn</button>`,
      zeige(b) {
        const k = i < 0 ? null : K[i];
        b.innerHTML = `<div class="klb-achter">${k ? `<div class="klb-station">${svg(HALTUNG[k.t[2]] || HALTUNG.buegel)}<div><h2>${esc(k.t[0])}</h2><p>${esc(k.t[1] || "")}</p></div></div>`
          : `<div class="klb-station alle">${K.filter((x, n) => K.findIndex(y => y.t[2] === x.t[2]) === n).map(x => `<figure>${svg(HALTUNG[x.t[2]] || HALTUNG.buegel)}<figcaption>${esc(x.t[0])}</figcaption></figure>`).join("")}</div>`}${strecke()}</div>`;
        if (k) { setze(b, 0); fahre(b, lauf ? TEMPO[tempo] * 1000 : 1400); sprich(`${k.t[0]}. ${k.t[1] || ""}`); }
      },
      weiter(b, d = 1) { const n = i + d; if (n < -1 || n >= K.length) return; i = n; M.zeige(b); },
      lauf(b) {
        if (lauf) { M.stopp(); lauftaste(false); return; }
        if (i >= K.length - 1) i = -1;
        lauf = true; lauftaste(true);
        const schritt = () => { if (i >= K.length - 1) { M.stopp(); lauftaste(false); return; } M.weiter(b); t = setTimeout(schritt, TEMPO[tempo] * 1000); };
        schritt();
      },
      stopp() { clearTimeout(t); cancelAnimationFrame(raf); lauf = false; },
      taste(k, b) { M.lauf(b); return true; },
      klick(ev, b) {
        const s = ev.target.closest("[data-tempo]"); if (s) { tempo = s.dataset.tempo; lsSet("achterTempo", tempo); anAus("tempo", tempo); return true; }
        const p = ev.target.closest("[data-station]"); if (p) { i = +p.dataset.station; M.zeige(b); return true; }
        if (ev.target.closest("[data-vonvorn]")) { M.stopp(); lauftaste(false); i = -1; M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("achterbahn", "Fahrt", achterModus);

  /* ========== Körperteil-Schreiben ========== */
  const TEILE = [["Ellenbogen", "dem Ellenbogen"], ["Schulter", "der Schulter"], ["Nase", "der Nase"], ["Kinn", "dem Kinn"], ["Knie", "dem Knie"],
    ["Fuß", "dem Fuß"], ["Zeh", "dem großen Zeh"], ["Kopf", "dem Kopf"], ["Bauch", "dem Bauch"]];
  function schreibModus(e, brett) {
    const gruppen = brett.g; let g = lsGet("gruppe." + e.id, gruppen[0]?.n), wort = lsGet("wort." + e.id, "");
    const liste = () => (gruppen.find(x => x.n === g) || gruppen[0]).k;
    const gen = alt => {
      const t = ohneWdh(TEILE, alt?.t);
      const k = wort.trim() ? { t: ["Schreib", `„${wort.trim()}“`] } : ohneWdh(liste(), alt?.k);
      const was = `${k.t[0]} ${k.t[1]}`;
      const [x, y] = t[0] === "Kopf" ? [50, 8] : KLFig.STELLEN[t[0]];
      const figur = KLFig.F.koerper.replace("</svg>", `<circle class="klt-pz-ring" cx="${x}" cy="${y}" r="9" fill="none" stroke="var(--w)" stroke-width="2"/><circle class="klb-marke" cx="${x}" cy="${y}" r="6.5"/></svg>`);
      return { t, k, sprich: `${was} mit ${t[1]}!`, html: `<div class="klb-schreib">${figur}<div><span>${esc(was)}</span><b>mit ${t[1]}!</b></div></div>` };
    };
    const R = rufer(gen, {
      takte: [15, 20, 30, 45], takt: 30,
      extra: `${gruppen.length > 1 ? chips("gruppe", gruppen.map(x => [x.n, x.n]), g) : ""}<label class="klt-wort"><span>Wort</span><input id="klbWort" value="${esc(wort)}" placeholder="eigenes Lernwort" maxlength="20" autocomplete="off" spellcheck="false"></label>`,
    });
    const klick = R.klick, zeige = R.zeige; let lief = false;
    R.zeige = b => { if (lief) zeige.call(R, b); else start(b, e, "Los geht's"); };
    const weiter = R.weiter; R.weiter = b => { lief = true; weiter.call(R, b); };
    R.klick = (ev, b) => { const x = ev.target.closest("[data-gruppe]"); if (x) { g = x.dataset.gruppe; lsSet("gruppe." + e.id, g); anAus("gruppe", g); if (lief) R.weiter(b); return true; } return klick.call(R, ev, b); };
    R.binden = () => { const x = $("#klbWort"); if (!x) return; x.oninput = () => { wort = x.value; lsSet("wort." + e.id, wort); };
      x.onkeydown = ev => { if (ev.key === "Enter" || ev.key === "Escape") { ev.preventDefault(); x.blur(); } ev.stopPropagation(); }; };
    return R;
  }
  art("koerperschreiben", "Rufer", schreibModus);

  /* ========== Takt: klopf, klopf, klatsch, klatsch (Peter ruft Paul, Tiertelefon) ========== */
  let ac = null;
  const schlag = hoch => {
    try {
      ac ||= new AudioContext(); ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = "triangle"; o.frequency.value = hoch ? 900 : 220;
      g.gain.setValueAtTime(hoch ? .25 : .4, t); g.gain.exponentialRampToValueAtTime(.001, t + .12);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .13);
    } catch { }
  };
  function taktModus(e, brett) {
    const beats = brett.g[0].k, ideen = brett.g.slice(1).flatMap(g => g.k), TEMPO = { langsam: 1.1, mittel: .8, schnell: .6 };
    let tempo = lsGet("taktTempo." + e.id, "langsam"); if (!TEMPO[tempo]) tempo = "langsam";
    let ton = lsGet("taktTon", true), n = -1, t = 0, lauf = false;
    const malen = b => { $$(".klb-beat", b).forEach((x, k) => x.classList.toggle("an", k === n)); };
    const M = {
      steuer: () => `${LAUF()}${chips("tempo", [["langsam", "langsam"], ["mittel", "mittel"], ["schnell", "schnell"]], tempo)}<button class="klt-chip${ton ? " an" : ""}" data-klang>Takt hörbar</button>`,
      zeige(b) {
        b.innerHTML = `<div class="klb-takt"><div class="klb-beats" style="--n:${beats.length}">${beats.map(k => `<div class="klb-beat"><i>${bild(k.b)}</i><b>${esc(k.t[0])}</b><span>${esc(k.t[1] || "")}</span></div>`).join("")}</div>
          ${brett.o.beispiel ? `<p>${esc(brett.o.beispiel)}</p>` : ""}
          ${ideen.length ? `<ul>${ideen.map(k => `<li><b>${esc(k.t[0])}</b> ${esc(k.t[1] || "")}</li>`).join("")}</ul>` : ""}</div>`;
        malen(b);
      },
      lauf(b) {
        lauf = !lauf; clearInterval(t); lauftaste(lauf); $(".klb-takt", b)?.classList.toggle("laeuft", lauf);
        if (!lauf) { n = -1; malen(b); return; }
        const tick = () => { n = (n + 1) % beats.length; malen(b); if (ton) schlag(beats[n].b === "klatschen"); };
        tick(); t = setInterval(tick, TEMPO[tempo] * 1000);
      },
      stopp() { clearInterval(t); lauf = false; n = -1; },
      taste(k, b) { M.lauf(b); return true; },
      klick(ev, b) {
        const s = ev.target.closest("[data-tempo]"); if (s) { tempo = s.dataset.tempo; lsSet("taktTempo." + e.id, tempo); anAus("tempo", tempo); if (lauf) { M.lauf(b); M.lauf(b); } return true; }
        const k = ev.target.closest("[data-klang]"); if (k) { ton = !ton; lsSet("taktTon", ton); k.classList.toggle("an", ton); return true; }
      },
    };
    return M;
  }
  art("peter-paul", "Takt", taktModus);
  art("takt", "Takt", taktModus);

  /* ========== Kopf, Schultern, Arme: linke und rechte Hand getrennt ========== */
  const ARM = [["M43 37L31 24L42 10", "M57 37L69 24L58 10"], ["M43 37L32 50L42 36", "M57 37L68 50L58 36"], ["M43 37H14", "M57 37H86"]];
  const STELLE = ["Kopf", "Schultern", "Arme"];
  const BEINE = { steh: "M46 64L43 92M54 64L57 92", l: "M46 64L36 76L40 86M54 64L57 92", r: "M46 64L43 92M54 64L64 76L60 86" };
  const figurLR = (l, r, beine) => svg(kopf(50, 17) + glied("M50 31V64") + glied(BEINE[beine]) + glied(ARM[r][1]) + glied(ARM[l][0], 8, "var(--w)"));
  function haendeModus(e) {
    const FOLGE = { 1: [[0, 0], [1, 1], [2, 2]], 2: [[1, 0], [2, 1], [0, 2]], 3: [[1, 0], [2, 1], [0, 2]] };
    const SATZ = { 1: "Beide Hände zusammen.", 2: "Die linke Hand ist einen Schritt voraus.", 3: "Die linke Hand ist voraus – und du gehst im Takt." };
    const TEMPO = { langsam: 1.6, mittel: 1.1, schnell: .75 };
    let stufe = lsGet("ksaStufe", 1), tempo = lsGet("ksaTempo", "langsam"), i = 0, bein = 0, t = 0, lauf = false;
    if (!FOLGE[stufe]) stufe = 1; if (!TEMPO[tempo]) tempo = "langsam";
    const beine = () => stufe < 3 || !lauf ? "steh" : bein % 2 ? "r" : "l";
    const M = {
      pfeile: true,
      steuer: () => `${chips("stufe", [[1, "Stufe 1"], [2, "Stufe 2"], [3, "Stufe 3"]], stufe)}${LAUF()}${chips("tempo", [["langsam", "langsam"], ["mittel", "mittel"], ["schnell", "schnell"]], tempo)}`,
      zeige(b) {
        const [l, r] = FOLGE[stufe][i];
        b.innerHTML = `<div class="klb-ksa"><h2>${esc(SATZ[stufe])}</h2><div class="klb-ksa-gross"><p class="l"><small>links</small><b>${STELLE[l]}</b></p>${figurLR(l, r, beine())}<p><small>rechts</small><b>${STELLE[r]}</b></p></div>
          <ol>${FOLGE[stufe].map(([x, y], k) => `<li><button data-schritt="${k}" class="${k === i ? "an" : ""}">${figurLR(x, y, "steh")}<span>${k + 1}</span></button></li>`).join("")}</ol></div>`;
      },
      weiter(b, d = 1) { i = (i + d + 3) % 3; bein++; M.zeige(b); sprich(stufe === 1 ? STELLE[i] : ""); },
      lauf(b) { lauf = !lauf; clearInterval(t); lauftaste(lauf); if (lauf) t = setInterval(() => M.weiter(b), TEMPO[tempo] * 1000); else M.zeige(b); },
      stopp() { clearInterval(t); lauf = false; },
      taste(k, b) { M.lauf(b); return true; },
      klick(ev, b) {
        const s = ev.target.closest("[data-stufe]"); if (s) { stufe = +s.dataset.stufe; lsSet("ksaStufe", stufe); anAus("stufe", stufe); i = 0; M.zeige(b); return true; }
        const p = ev.target.closest("[data-tempo]"); if (p) { tempo = p.dataset.tempo; lsSet("ksaTempo", tempo); anAus("tempo", tempo); if (lauf) { M.lauf(b); M.lauf(b); } return true; }
        const x = ev.target.closest("[data-schritt]"); if (x) { i = +x.dataset.schritt; M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("haende-versetzt", "Stufen", haendeModus);

  /* ========== Genau so viele ========== */
  function zahlModus(e, brett) {
    let z = +brett.o.zahl || 4;
    const M = {
      pfeile: true,
      steuer: () => `<button class="klt-chip" data-d="-1" aria-label="Eins weniger">${I.minus}</button><button class="klt-chip" data-d="1" aria-label="Eins mehr">${I.plus}</button><button class="knopf primaer klt-naechst" data-neu>${I.neu}Neue Zahl</button>`,
      zeige(b) { b.innerHTML = `<div class="klb-zahl"><small>Genau</small><b>${z}</b><span>Kinder stehen.</span><p>${bild("pst")}Ohne ein Wort.</p></div>`; },
      weiter(b, d = 1) { z = Math.max(1, Math.min(12, z + d)); M.zeige(b); },
      neu(b) { z = ohneWdh([2, 3, 4, 5, 6, 7, 8], z); M.zeige(b); sprich(`Genau ${z}`); },
      taste(k, b) { M.neu(b); return true; },
      klick(ev, b) { const d = ev.target.closest("[data-d]"); if (d) { M.weiter(b, +d.dataset.d); return true; } if (ev.target.closest("[data-neu]")) { M.neu(b); return true; } },
    };
    return M;
  }
  art("genau", "Zahl", zahlModus);

  /* ========== Verdeckter Würfel ========== */
  const AUGEN = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
  const wuerfel = n => svg(`<rect class="klb-w-flaeche" x="3" y="3" width="94" height="94" rx="20"/>` + (n ? AUGEN[n].map(p => `<circle cx="${25 + 25 * (p % 3)}" cy="${25 + 25 * Math.floor(p / 3)}" r="9" fill="currentColor"/>`).join("")
    : `<text x="50" y="72" text-anchor="middle" class="klb-w-frage">?</text>`), "0 0 100 100", "klb-wuerfel");
  function wuerfelModus(e) {
    let anz = lsGet("wuerfelAnz", 1), w = null, offen = false, guck = false;
    const M = {
      steuer: () => `${chips("anz", [[1, "1 Würfel"], [2, "2 Würfel"]], anz)}<button class="knopf primaer klt-naechst" data-neu>${I.neu}Würfeln</button>`,
      zeige(b) {
        const sicht = offen || guck;
        b.innerHTML = `<div class="klb-wurf"><h2>${!w ? "Erst alle Augen zu!" : offen ? "So war es richtig:" : "Nur die beiden Ersten schauen."}</h2>
          <div class="reihe">${Array.from({ length: anz }, (_, k) => wuerfel(w && sicht ? w[k] : 0)).join("")}</div>
          ${offen && anz > 1 ? `<div class="summe">${w[0]} + ${w[1]} = ${w[0] + w[1]}</div>` : ""}
          ${w && !offen ? `<div class="klb-knoepfe"><button class="klb-halten" data-klbguck>${bild("auge")}<span>Halten und ansehen</span></button><button class="klt-aufloesen" data-zeigen>Allen zeigen</button></div>` : ""}</div>`;
      },
      neu(b) { w = Array.from({ length: anz }, () => 1 + Math.floor(Math.random() * 6)); offen = guck = false; M.zeige(b); },
      stopp() { guck = false; },
      taste(k, b) { if (w && !offen) { offen = true; M.zeige(b); } else M.neu(b); return true; },
      klick(ev, b) {
        const a = ev.target.closest("[data-anz]"); if (a) { anz = +a.dataset.anz; lsSet("wuerfelAnz", anz); anAus("anz", anz); w = null; offen = false; M.zeige(b); return true; }
        if (ev.target.closest("[data-neu]")) { M.neu(b); return true; }
        if (ev.target.closest("[data-zeigen]")) { offen = true; M.zeige(b); return true; }
      },
      binden(b) {
        b.onpointerdown = ev => { if (!ev.target.closest("[data-klbguck]")) return; ev.preventDefault(); guck = true; M.zeige(b);
          const los = () => { removeEventListener("pointerup", los); removeEventListener("pointercancel", los); guck = false; if (S.aktiv === M) M.zeige(b); };
          addEventListener("pointerup", los); addEventListener("pointercancel", los); };
      },
    };
    return M;
  }
  art("wuerfel", "Würfel", wuerfelModus);

  /* ========== Händewelle: welche Hand liegt wo? ========== */
  const KINDER = ["#e07a1f", "#6a5acd", "#2a9d8f", "#d6436e"];
  function welleModus() {
    /* vier Kinder nebeneinander: zwischen den eigenen zwei Händen liegen je eine Hand der beiden Nachbarn */
    const PLATZ = [[0, 2], [1, 4], [3, 6], [5, 7]];   // Plätze der linken und rechten Hand je Kind
    const WER = []; PLATZ.forEach((p, k) => p.forEach(x => WER[x] = k));
    let n = -1, r = 1, t = 0, lauf = false;
    const x = i => 40 + i * 74;
    const bildSvg = () => svg(PLATZ.map((p, k) => { const m = (x(p[0]) + x(p[1])) / 2; return p.map(q => `<path d="M${m} 56C${m} 130 ${x(q)} 110 ${x(q)} 190" stroke="${KINDER[k]}" stroke-width="17" ${G}/>`).join("") + `<circle cx="${m}" cy="40" r="27" fill="${KINDER[k]}"/>`; }).join("")
      + WER.map((k, i) => `<g class="klb-hand${i === n ? " an" : ""}" data-hand="${i}"><circle cx="${x(i)}" cy="206" r="30" fill="${KINDER[k]}"/><text x="${x(i)}" y="217" text-anchor="middle">${i + 1}</text></g>`).join("")
      + `<path class="klf-a" d="${r > 0 ? "M40 268H552m-18-13l18 13-18 13" : "M558 268H46m18-13l-18 13 18 13"}" stroke-width="8" ${G}/>`, "0 0 600 290", "klb-welle");
    const M = {
      pfeile: true,
      steuer: () => `${LAUF()}<button class="klt-chip" data-doppel>Zweimal klopfen</button>`,
      zeige(b) { b.innerHTML = `<div class="klb-wellen"><h2>Die Welle geht von Hand zu Hand – nicht von Kind zu Kind.</h2>${bildSvg()}</div>`; },
      weiter(b, d = 1) { n = ((n < 0 ? (r * d > 0 ? -1 : 8) : n) + r * d + 8) % 8; $$(".klb-hand", b).forEach((z, k) => z.classList.toggle("an", k === n)); },
      lauf(b) { lauf = !lauf; clearInterval(t); lauftaste(lauf); if (lauf) t = setInterval(() => M.weiter(b), 800); },
      stopp() { clearInterval(t); lauf = false; },
      taste(k, b) { M.lauf(b); return true; },
      klick(ev, b) { if (ev.target.closest("[data-doppel]")) { r = -r; M.zeige(b); return true; } },
    };
    return M;
  }
  art("welle", "So läuft die Welle", welleModus);

  /* ========== Rücken: Nilpferd waschen und Wetterbericht ========== */
  const RUECKEN = `<circle class="klb-haut" cx="100" cy="30" r="24"/><path class="klb-haut" d="M100 58C60 58 34 68 30 96L46 210H154L170 96C166 68 140 58 100 58Z"/>`;
  const abdruck = (px, py, sp = 1) => `<g transform="translate(${px} ${py}) scale(${sp} 1)" class="klb-abdruck"><ellipse cx="0" cy="4" rx="13" ry="14"/>${["M-9 -4V-22", "M-3 -8V-28", "M3 -8V-27", "M9 -4V-21", "M-11 8L-22 -2"].map(d => `<path d="${d}" stroke-width="6" ${G}/>`).join("")}</g>`;
  const pfeilRunter = x => akz(`M${x} 84V184m-11-13l11 13 11-13`, 6);
  const MUSTER = {
    frage: `<g class="klb-puls">${abdruck(76, 122)}${abdruck(124, 122, -1)}</g><text x="100" y="188" text-anchor="middle" class="klb-frage-z">?</text>`,
    runter: `<g class="klb-runter">${abdruck(72, 108)}${abdruck(128, 108, -1)}</g>${pfeilRunter(100)}`,
    kreise: [[72, 108], [128, 108], [100, 166]].map(([x, y]) => `<g class="klb-dreht" style="transform-origin:${x}px ${y}px">${akz(`M${x + 20} ${y}a20 20 0 1 1-6-14`, 6)}<path class="klf-af" d="M${x + 14} ${y - 22}l8 12-15 3z"/></g>`).join(""),
    kralle: `<g class="klb-wackel">${[[76, 112], [124, 112], [100, 164]].map(([x, y]) => [-15, -5, 5, 15].map((dx, k) => `<circle cx="${x + dx}" cy="${y + (k % 3 ? -6 : 0)}" r="4.6" fill="var(--w)"/>`).join("") + akz(`M${x - 10} ${y + 10}q10 8 20 0`, 3.5)).join("")}</g>`,
    reiben: `<g class="klb-quer">${abdruck(74, 112)}${abdruck(126, 112, -1)}</g>${akz("M62 164H138m-124 0m62 0M74 152l-12 12 12 12M126 152l12 12-12 12", 6)}`,
    wischen: `<g class="klb-quer">${abdruck(100, 126)}</g>${akz("M56 92q44-18 88 0M56 174q44-18 88 0", 6)}`,
    haende: `<g class="klb-puls">${abdruck(72, 120)}${abdruck(128, 120, -1)}</g>${[[72, 82], [128, 82]].map(([x, y]) => akz(`M${x - 14} ${y}l-6-8M${x} ${y - 4}v-10M${x + 14} ${y}l6-8`, 4.5)).join("")}`,
    tippen: [[70, 90], [110, 102], [142, 90], [84, 126], [128, 136], [66, 160], [108, 170], [140, 176]].map(([x, y], k) => `<circle class="klb-tropf" style="animation-delay:${(k % 4) * .28}s" cx="${x}" cy="${y}" r="6"/>`).join(""),
    streichen: `<g class="klb-quer">${akz("M54 100q24-16 46 0t46 0M62 134q22-16 40 0t40 0M58 168q22-16 42 0t42 0", 7)}</g>`,
    bogen: `<g class="klb-puls">${akz("M56 158a44 52 0 0 1 88 0", 9)}</g><path d="M70 158a30 37 0 0 1 60 0" stroke="#f5b301" stroke-width="8" ${G}/><path d="M84 158a16 22 0 0 1 32 0" stroke="#2d6cdf" stroke-width="8" ${G}/>`,
  };
  function rueckenModus(e, brett) {
    const K = karten(brett); let i = 0;
    const M = {
      pfeile: true,
      zeige(b) {
        const k = K[i];
        b.innerHTML = `<div class="klb-rue"><div class="klb-rue-mitte">${svg(RUECKEN + (MUSTER[k.t[2]] || ""), "0 0 200 214", "klb-ruecken-svg")}<div><h2>${esc(k.t[0])}</h2><p>${esc(k.t[1] || "")}</p></div></div>
          <ol>${K.map((x, n) => `<li><button data-teil="${n}" class="${n === i ? "an" : n < i ? "fertig" : ""}"><b>${n + 1}</b><span>${esc(x.t[0])}</span></button></li>`).join("")}</ol></div>`;
        sprich(`${k.t[0]}. ${k.t[1] || ""}`);
      },
      weiter(b, d = 1) { const n = i + d; if (n < 0 || n >= K.length) return; i = n; M.zeige(b); },
      klick(ev, b) { const x = ev.target.closest("[data-teil]"); if (x) { i = +x.dataset.teil; M.zeige(b); return true; } },
    };
    return M;
  }
  art("ruecken", "Rücken", rueckenModus);

  /* ========== Karneval der Tiere: raten, antippen, auflösen ========== */
  function karnevalModus(e, brett) {
    const K = karten(brett); let offen = -1, war = new Set();
    const M = {
      steuer: () => `<button class="klt-chip" data-neu>Von vorn</button>`,
      zeige(b) {
        const k = K[offen];
        b.innerHTML = k ? `<button class="klb-karn-loes" data-zu><small>Nr. ${esc(k.t[3] || "")}</small><b>${esc(k.t[0])}</b><span>${bild("ohr")}${esc(k.t[1] || "")}</span><em>${esc(k.t[2] || "")}</em></button>`
          : `<div class="klb-karn"><h2>Wen hörst du?</h2><div>${K.map((x, n) => `<button data-tier="${n}" class="${war.has(n) ? "war" : ""}">${esc(x.t[0])}</button>`).join("")}</div></div>`;
      },
      taste(x, b) { offen = -1; M.zeige(b); return true; },
      klick(ev, b) {
        const t = ev.target.closest("[data-tier]"); if (t) { offen = +t.dataset.tier; war.add(offen); M.zeige(b); sprich(`${K[offen].t[0]}. ${K[offen].t[1]}`); return true; }
        if (ev.target.closest("[data-zu]")) { offen = -1; M.zeige(b); return true; }
        if (ev.target.closest("[data-neu]")) { offen = -1; war = new Set(); M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("karneval", "Tiere", karnevalModus);

  /* ========== Lärmprotokoll: je Phase ein Feld antippen ========== */
  const STUFEN = [["sehr laut", "#d94141"], ["laut", "#e8792b"], ["mittel", "#e5b200"], ["leise", "#7cab3a"], ["sehr leise", "#2f9e6e"]];
  function laermModus(e, brett) {
    const phasen = () => { const x = lsGet("eigen." + e.id, []).filter(z => typeof z === "string" && z.trim()).slice(0, 8); return x.length ? x : karten(brett).map(k => k.t[0]); };
    let werte = lsGet("laerm." + e.id, {});
    const M = {
      steuer: () => `<button class="klt-chip" data-phasen>Phasen ändern</button><button class="klt-chip" data-leeren>Neues Protokoll</button>`,
      zeige(b) {
        const P = phasen();
        b.innerHTML = `<div class="klb-laerm"><h2>Wie laut war es?</h2><div class="klb-raster" style="--n:${P.length}">
          ${STUFEN.map(([name, farbe], z) => `<span class="stufe">${name}</span>${P.map((p, n) => { const w = werte[n]; return `<button data-feld="${n}-${z}" aria-label="${esc(p)}: ${name}" class="${w != null && z >= w ? "voll" : ""}" style="--f:${farbe}"></button>`; }).join("")}`).join("")}
          <span></span>${P.map(p => `<span class="phase">${esc(p)}</span>`).join("")}</div></div>`;
      },
      klick(ev, b) {
        const f = ev.target.closest("[data-feld]"); if (f) { const [n, z] = f.dataset.feld.split("-").map(Number); if (werte[n] === z) delete werte[n]; else werte[n] = z; lsSet("laerm." + e.id, werte); M.zeige(b); return true; }
        if (ev.target.closest("[data-leeren]")) { KLTafel.H.frage("Neues Protokoll?", "Die Einträge werden gelöscht.", "Löschen", () => { werte = {}; lsSet("laerm." + e.id, werte); M.zeige(b); }); return true; }
        if (ev.target.closest("[data-phasen]")) { schreiben(e, karten(brett).map(k => k.t[0]).join("\n"), () => { werte = {}; lsSet("laerm." + e.id, werte); M.zeige(b); }); return true; }
      },
    };
    return M;
  }
  art("laermprotokoll", "Protokoll", laermModus);

  const link = document.createElement("link"); link.rel = "stylesheet"; link.href = "css/kl-tafel-bewegung.css"; document.head.append(link);
})();
