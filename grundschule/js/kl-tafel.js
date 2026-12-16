/* Tafelansicht für Klassenleben-Einträge (Smartboard/Beamer): das, was die Kinder sehen müssen – groß, ruhig, ohne Ablenkung.
   Reiter: „Regeln“ (aus „Für die Kinder“) und je nach Eintrag ein eigenes Werkzeug (Zufallsrufer, Bildkarten, Stufen, Zähler …).
   Bedienung: Leertaste = weiter/Start, ←/→ blättern, 1–3 Reiter, Esc schließt. Leisten blenden sich nach 2,5 s aus. */
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lsGet = (k, d) => { try { const v = localStorage.getItem("gsp.klt." + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem("gsp.klt." + k, JSON.stringify(v)); } catch { } };
  const zufall = l => l[Math.floor(Math.random() * l.length)];
  const ohneWdh = (l, alt) => { if (l.length < 2) return l[0]; let x; do x = zufall(l); while (x === alt); return x; };
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    zu: ic('<path d="M6 6l12 12M18 6L6 18"/>'), voll: ic('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    links: ic('<path d="M15 6l-6 6 6 6"/>'), rechts: ic('<path d="M9 6l6 6-6 6"/>'),
    play: ic('<path d="M8 5.5v13l10.5-6.5z"/>'), pause: ic('<path d="M8 5v14M16 5v14"/>'),
    ton: ic('<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
    weiter: ic('<path d="M5 12h12M13 7l5 5-5 5"/>'),
    ohr: ic('<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a2.5 2.5 0 0 1-5 0"/><path d="M10 9.5a2 2 0 0 1 4 0c0 1.2-1.2 1.6-1.6 2.6"/>'),
  };

  /* ---------- Sprachausgabe (Gerätestimme, deutsch) ---------- */
  let stimme = null;
  const stimmeSuchen = () => { const v = speechSynthesis?.getVoices?.() || []; stimme = v.find(x => /^de/i.test(x.lang) && /google|natural|online/i.test(x.name)) || v.find(x => /^de/i.test(x.lang)) || null; };
  if (window.speechSynthesis) { stimmeSuchen(); speechSynthesis.onvoiceschanged = stimmeSuchen; }
  function sprich(t) {
    if (!S.ton || !window.speechSynthesis || !t) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t); u.lang = "de-DE"; if (stimme) u.voice = stimme; u.rate = .95;
    speechSynthesis.speak(u);
  }

  /* ---------- Zustand ---------- */
  const S = { el: null, e: null, reiter: 0, modi: [], aktiv: null, ton: lsGet("ton", false), ruheT: 0, timer: 0 };

  /* Schrift so groß wie möglich, ohne dass etwas überläuft */
  function einpassen(box, min = 16, max = 120) {
    const inhalt = $(".klt-fit", box); if (!inhalt) return;
    let lo = min, hi = max;
    for (let n = 0; n < 9; n++) {
      const mid = (lo + hi) / 2; inhalt.style.fontSize = mid + "px";
      if (inhalt.scrollHeight <= box.clientHeight * .95 && inhalt.scrollWidth <= box.clientWidth + 1) lo = mid; else hi = mid;
    }
    inhalt.style.fontSize = Math.floor(lo) + "px";
  }

  /* ---------- Bausteine ---------- */
  /* Folien zum Blättern */
  function folien(liste, { auto = 0, nummer = true } = {}) {
    let i = 0, lauf = false, t = 0;
    return {
      pfeile: liste.length > 1,
      steuer: () => `${auto ? `<button class="klt-k" data-lauf data-tip="Automatisch weiter (Leertaste)">${I.play}</button>` : ""}<span class="klt-zahl"></span>`,
      zeige(b) {
        b.innerHTML = `<div class="klt-folie"><div class="klt-fit">${liste[i]}</div></div>`;
        einpassen($(".klt-folie", b), 16, 96);
        const z = $(".klt-zahl", S.el); if (z && nummer) z.textContent = `${i + 1} / ${liste.length}`;
      },
      weiter(b, d = 1) { const n = i + d; if (n < 0 || n >= liste.length) { if (lauf && n >= liste.length) this.lauf(b); return; } i = n; this.zeige(b); },
      lauf(b) {
        lauf = !lauf; clearInterval(t); $("[data-lauf]", S.el)?.classList.toggle("an", lauf);
        if ($("[data-lauf]", S.el)) $("[data-lauf]", S.el).innerHTML = lauf ? I.pause : I.play;
        if (lauf) t = setInterval(() => this.weiter(b), auto * 1000);
      },
      stopp() { clearInterval(t); lauf = false; },
      taste(k, b) { if (k === " " && auto) { this.lauf(b); return true; } },
    };
  }
  /* Zufallsrufer: erzeugt Rufe, auf Wunsch automatisch im Takt, mit Sprachausgabe */
  function rufer(gen, { takte = [4, 6, 8, 12], takt = 6, extra = "", nachZeigen } = {}) {
    let lauf = false, t = 0, rest = 0, letzter = null;
    takt = lsGet("takt." + S.e.id, takt);
    const R = {
      steuer: () => `${extra}<button class="klt-k" data-lauf data-tip="Automatisch rufen">${I.play}</button>
        <span class="klt-takte">${takte.map(s => `<button class="klt-chip${s === takt ? " an" : ""}" data-takt="${s}">${s} s</button>`).join("")}</span>
        <button class="knopf primaer klt-naechst" data-naechst>${I.weiter}Nächster Ruf</button>`,
      zeige(b) { if (!letzter) b.innerHTML = `<div class="klt-start"><button class="klt-gross" data-naechst>${I.play}Los geht's</button><small>Leertaste: nächster Ruf</small></div>`; else malen(b); },
      weiter(b) { letzter = gen(letzter); rest = takt; malen(b); sprich(letzter.sprich); },
      lauf(b) {
        lauf = !lauf; clearInterval(t); const k = $("[data-lauf]", S.el); if (k) { k.classList.toggle("an", lauf); k.innerHTML = lauf ? I.pause : I.play; }
        if (!lauf) { $(".klt-ring", b)?.remove(); return; }
        R.weiter(b);
        t = setInterval(() => { rest -= .1; const r = $(".klt-ring i", b); if (r) r.style.setProperty("--p", Math.max(0, rest / takt)); if (rest <= 0) R.weiter(b); }, 100);
      },
      stopp() { clearInterval(t); lauf = false; },
      taste(k, b) { if (k === " ") { R.weiter(b); return true; } },
      klick(ev, b) {
        const s = ev.target.closest("[data-takt]");
        if (s) { takt = +s.dataset.takt; lsSet("takt." + S.e.id, takt); rest = Math.min(rest, takt); $$("[data-takt]", S.el).forEach(x => x.classList.toggle("an", x === s)); return true; }
      },
    };
    function malen(b) {
      b.innerHTML = `<div class="klt-ruf">${letzter.html}</div>${lauf ? `<div class="klt-ring"><i style="--p:1"></i></div>` : ""}`;
      nachZeigen?.(b, letzter);
    }
    return R;
  }

  /* ---------- Pinker Zeh ---------- */
  const FARBEN = [["rot", "#e0393e"], ["blau", "#2d6cdf"], ["grün", "#2f9e44"], ["gelb", "#f5c400"], ["pink", "#ec4fa0"], ["braun", "#8b5a2b"],
    ["schwarz", "#1e2633"], ["weiß", "#ffffff"], ["grau", "#8a8f98"], ["lila", "#8a4fd8", 1]];
  const TEILE = [["Nase", "f"], ["Zeh", "m"], ["Knie", "n"], ["Ellenbogen", "m"], ["Hand", "f"], ["Fuß", "m"], ["Schulter", "f"], ["Finger", "m"],
    ["Ohr", "n"], ["Kinn", "n"], ["Ferse", "f"], ["Stirn", "f"], ["Daumen", "m"], ["Rücken", "m"]];
  const gross = s => s[0].toUpperCase() + s.slice(1);
  const ENDUNG = { m: "er", f: "e", n: "es" };
  function pinkerZeh(alt) {
    const f = ohneWdh(FARBEN, alt?.f), t = ohneWdh(TEILE, alt?.t);
    const wort = `${gross(f[0])}${f[2] ? "" : ENDUNG[t[1]]} ${t[0]}`;
    return { f, t, sprich: wort + "!", html: `<div class="klt-farbe${f[0] === "weiß" ? " hell" : ""}" style="--f:${f[1]}"></div><div class="klt-rufwort">${esc(wort)}!</div>` };
  }

  /* ---------- Herr/Frau … sagt ---------- */
  const BEFEHLE = ["Hüpft auf einem Bein!", "Streckt die Arme nach oben!", "Klatscht dreimal in die Hände!", "Fasst euch an die Nase!", "Dreht euch einmal im Kreis!",
    "Macht drei Hampelmänner!", "Stampft mit den Füßen!", "Berührt eure Zehen!", "Macht euch ganz klein!", "Macht euch ganz groß!", "Kreist mit den Schultern!",
    "Winkt mit der linken Hand!", "Zeigt zur Decke!", "Steht auf einem Bein!", "Schüttelt die Hände aus!", "Legt die Hände auf den Kopf!", "Joggt auf der Stelle!",
    "Macht eine Kniebeuge!", "Gähnt wie ein Löwe!", "Fasst euch an die Ohren!", "Boxt in die Luft!", "Schwimmt mit den Armen!"];
  function herrSagt(alt) {
    const name = (lsGet("name", "") || "Frau Müller").trim(), mit = Math.random() < .65, b = ohneWdh(BEFEHLE, alt?.b);
    const nurHoeren = lsGet("nurHoeren", false);
    const text = (mit ? name + " sagt: " : "") + b;
    return { b, mit, sprich: text, html: nurHoeren
      ? `<div class="klt-hoeren">${I.ohr}<span>Hört genau hin!</span></div><button class="klt-aufloesen" data-aufloesen>Auflösen</button><div class="klt-befehl versteckt">${mit ? `<small>${esc(name)} sagt:</small>` : ""}<b>${esc(b)}</b></div>`
      : `<div class="klt-befehl">${mit ? `<small>${esc(name)} sagt:</small>` : `<small class="ohne">&nbsp;</small>`}<b>${esc(b)}</b></div>` };
  }

  /* ---------- Fruchtsalat, Tag und Nacht, Schattenboxen ---------- */
  const FRUECHTE = ["Äpfel", "Birnen", "Bananen", "Kirschen"];
  function fruchtsalat() {
    if (Math.random() < .15) return { sprich: "Fruchtsalat!", html: `<div class="klt-rufwort riesig">Fruchtsalat!</div><div class="klt-unter">Alle wechseln!</div>` };
    const a = zufall(FRUECHTE), b = ohneWdh(FRUECHTE, a);
    return { sprich: `${a} und ${b}!`, html: `<div class="klt-rufwort">${a} und ${b}!</div>` };
  }
  function tagNacht(alt) {
    let x;
    do x = Math.random() < .3 ? zufall(["Rot", "Blau"]) : String(1 + Math.floor(Math.random() * 20)); while (x === alt?.x);
    const tag = x === "Rot" || (/\d/.test(x) && +x % 2 === 0);
    const farbe = x === "Rot" ? "#e0393e" : x === "Blau" ? "#2d6cdf" : "";
    return { x, tag, sprich: x, html: `<div class="klt-rufwort riesig"${farbe ? ` style="color:${farbe}"` : ""}>${x}</div>
      <div class="klt-loesung ${tag ? "tag" : "nacht"}">${tag ? SONNE : MOND}<span>${tag ? "Tag" : "Nacht"}</span></div>` };
  }
  const SONNE = '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="9" fill="currentColor"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  const MOND = '<svg viewBox="0 0 48 48"><path d="M31 6a18 18 0 1 0 11 27A15 15 0 0 1 31 6z" fill="currentColor"/></svg>';
  const ORTE = ["unter Wasser", "auf dem Mond", "im Sturm", "in Zeitlupe", "auf Glatteis", "im tiefen Schnee", "im Weltall", "ganz schnell", "im Dunkeln", "im Spiegel"];
  const schatten = alt => { const o = ohneWdh(ORTE, alt?.o); return { o, sprich: gross(o) + "!", html: `<div class="klt-rufwort">${esc(gross(o))}!</div>` }; };

  /* ---------- Bewegungs-ABC ---------- */
  const ABC_FARBEN = ["#2b8fbf", "#3aa6a0", "#4a7fd0", "#2a9d8f", "#5c6fd6"];
  function abcModus() {
    const abc = Object.fromEntries(S.e.abc.map(([b, t]) => [b, t]));
    const farbe = b => ABC_FARBEN[(b.charCodeAt(0) - 65) % 5];
    let wort = lsGet("abcWort", ""), i = 0;
    const buchstaben = () => wort.toUpperCase().replace(/Ä/g, "A").replace(/Ö/g, "O").replace(/Ü/g, "U").replace(/ß/g, "S").replace(/[^A-Z]/g, "").split("");
    const M = {
      pfeile: true,
      steuer: () => `<label class="klt-wort"><span>Wort</span><input id="kltWort" value="${esc(wort)}" placeholder="z. B. dein Name" maxlength="14" autocomplete="off" spellcheck="false"></label>
        <button class="klt-chip" data-alle>Alle Buchstaben</button>`,
      zeige(b) {
        const l = buchstaben();
        if (!l.length) {
          b.innerHTML = `<div class="klt-abc-alle">${S.e.abc.map(([x, t]) => `<div><b style="--c:${farbe(x)}">${x}</b><span>${esc(t)}</span></div>`).join("")}</div>`;
          const z = $(".klt-zahl", S.el); if (z) z.textContent = ""; return;
        }
        i = Math.max(0, Math.min(i, l.length - 1));
        const x = l[i];
        b.innerHTML = `<div class="klt-abc">
          <div class="klt-abc-wort">${l.map((y, k) => `<span class="${k === i ? "an" : k < i ? "fertig" : ""}" style="--c:${farbe(y)}">${y}</span>`).join("")}</div>
          <div class="klt-abc-gross"><b style="--c:${farbe(x)}">${x}</b><div class="klt-abc-text"><div class="klt-fit">${esc(abc[x])}</div></div></div></div>`;
        einpassen($(".klt-abc-text", b), 24, 110);
        sprich(abc[x]);
      },
      weiter(b, d = 1) { const l = buchstaben(); if (!l.length) return; const n = i + d; if (n < 0 || n >= l.length) return; i = n; M.zeige(b); },
      taste(k, b) { if (k === " ") { M.weiter(b); return true; } },
      klick(ev, b) { if (ev.target.closest("[data-alle]")) { wort = ""; lsSet("abcWort", ""); $("#kltWort").value = ""; M.zeige(b); return true; } },
      binden(b) {
        const inp = $("#kltWort"); if (!inp) return;
        inp.oninput = () => { wort = inp.value; i = 0; lsSet("abcWort", wort); M.zeige(b); };
        inp.onkeydown = ev => { if (ev.key === "Enter" || ev.key === "Escape") { ev.preventDefault(); inp.blur(); } ev.stopPropagation(); };
      },
    };
    return M;
  }

  /* ---------- Pferderennen: eigene Bildkarten ---------- */
  const PF = {
    start: ["Startbox", "Ganz still sitzen – gleich geht's los!", '<rect x="22" y="4" width="20" height="56" rx="10"/><circle cx="32" cy="16" r="5" class="f"/><circle cx="32" cy="32" r="5" class="f"/><circle cx="32" cy="48" r="5" class="p"/>'],
    galopp: ["Galopp", "Auf die Oberschenkel klopfen", '<path d="M18 50V28a14 14 0 0 1 28 0v22" class="dick"/><circle cx="18" cy="34" r="1.8" class="p"/><circle cx="18" cy="43" r="1.8" class="p"/><circle cx="46" cy="34" r="1.8" class="p"/><circle cx="46" cy="43" r="1.8" class="p"/><path d="M4 22h7M2 32h8M4 42h7"/>'],
    rechts: ["Rechtskurve", "Nach rechts lehnen", '<path d="M18 54V36c0-10 8-16 18-16h10" class="dick"/><path d="M40 11l10 9-10 9" class="dick"/>'],
    links: ["Linkskurve", "Nach links lehnen", '<path d="M46 54V36c0-10-8-16-18-16H18" class="dick"/><path d="M24 11l-10 9 10 9" class="dick"/>'],
    huerde: ["Hürde", "Hochspringen oder Arme hochreißen", '<path d="M16 56V34M48 56V34M12 34h40M12 44h40" class="dick"/><path d="M8 28C14 8 50 8 56 28" stroke-dasharray="3 5"/><path d="M50 22l6 6 2-8" />'],
    bruecke: ["Brücke", "Mit den Fäusten auf die Brust trommeln", '<path d="M6 46h52" class="dick"/><path d="M10 46c4-16 40-16 44 0" class="dick"/><path d="M18 40v6M26 36v10M32 35v11M38 36v10M46 40v6"/><path d="M6 54c4-3 8-3 12 0s8 3 12 0 8-3 12 0 8 3 12 0" class="wasser"/>'],
    wasser: ["Wassergraben", "Mit dem Finger über die Lippen blubbern", '<path d="M6 30c5-4 9-4 13 0s9 4 13 0 9-4 13 0 9 4 13 0M6 42c5-4 9-4 13 0s9 4 13 0 9-4 13 0 9 4 13 0" class="dick wasser"/><path d="M24 12c3 5 5 8 5 11a5 5 0 0 1-10 0c0-3 2-6 5-11zM42 8c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7z" class="f"/>'],
    jubel: ["Zuschauer", "Klatschen und jubeln", '<circle cx="16" cy="30" r="6"/><circle cx="32" cy="24" r="6"/><circle cx="48" cy="30" r="6"/><path d="M6 54c1-9 5-14 10-14s9 5 10 14M22 54c1-11 5-18 10-18s9 7 10 18M38 54c1-9 5-14 10-14s9 5 10 14"/><path d="M32 6v6M22 9l3 4M42 9l-3 4" class="dick"/>'],
    gerade: ["Zielgerade", "Ganz schnell klopfen", '<path d="M10 16l16 16-16 16M30 16l16 16-16 16" class="dick"/><path d="M50 14v36" class="dick"/>'],
    ziel: ["Ziel!", "Arme hoch und jubeln", '<path d="M14 58V8" class="dick"/><path d="M14 10h36v24H14z"/><path d="M14 10h9v8h-9zM32 10h9v8h-9zM23 18h9v8h-9zM41 18h9v8h-9zM14 26h9v8h-9zM32 26h9v8h-9z" class="s"/>'],
  };
  const pfKarte = (k, gross) => { const [n, b, d] = PF[k]; return `<div class="klt-pf${gross ? " gross" : ""}"><svg viewBox="0 0 64 64" aria-hidden="true">${d}</svg><b>${n}</b><span>${b}</span></div>`; };
  function pferdModus() {
    const TEMPO = { langsam: 4.5, mittel: 3.2, schnell: 2.2 };
    let tempo = lsGet("pfTempo", "mittel"), folge = [], i = -1, t = 0, lauf = false;
    const neueFolge = () => {
      const pool = ["rechts", "links", "huerde", "bruecke", "wasser", "jubel", "huerde", "rechts", "links"];
      const f = ["start"]; let alt = null;
      for (let n = 0; n < 9; n++) { const k = ohneWdh(pool, alt); f.push("galopp", k); alt = k; }
      f.push("galopp", "gerade", "ziel"); return f;
    };
    const M = {
      pfeile: true,
      steuer: () => `<button class="klt-k" data-lauf data-tip="Rennen starten (Leertaste)">${I.play}</button>
        <span class="klt-takte">${Object.keys(TEMPO).map(s => `<button class="klt-chip${s === tempo ? " an" : ""}" data-tempo="${s}">${s}</button>`).join("")}</span>
        <button class="klt-chip" data-neu>Neues Rennen</button>`,
      zeige(b) {
        if (i < 0) { b.innerHTML = `<div class="klt-pf-alle">${["galopp", "rechts", "links", "huerde", "bruecke", "wasser", "jubel", "gerade", "ziel"].map(k => pfKarte(k)).join("")}</div>`; return; }
        const k = folge[i];
        b.innerHTML = `<div class="klt-pf-rennen"><div class="klt-bahn"><i style="width:${(i / (folge.length - 1)) * 100}%"></i></div>${pfKarte(k, true)}</div>`;
        sprich(PF[k][0]);
      },
      weiter(b, d = 1) {
        if (!folge.length) folge = neueFolge();
        const n = i + d; if (n < -1 || n >= folge.length) { if (lauf) M.lauf(b); return; }
        i = n; M.zeige(b);
      },
      lauf(b) {
        lauf = !lauf; clearInterval(t); const k = $("[data-lauf]", S.el); if (k) { k.classList.toggle("an", lauf); k.innerHTML = lauf ? I.pause : I.play; }
        if (!lauf) return;
        if (!folge.length || i >= folge.length - 1) { folge = neueFolge(); i = -1; }
        M.weiter(b);
        t = setInterval(() => M.weiter(b), TEMPO[tempo] * 1000);
      },
      stopp() { clearInterval(t); lauf = false; },
      taste(k, b) { if (k === " ") { M.lauf(b); return true; } },
      klick(ev, b) {
        const s = ev.target.closest("[data-tempo]");
        if (s) { tempo = s.dataset.tempo; lsSet("pfTempo", tempo); $$("[data-tempo]", S.el).forEach(x => x.classList.toggle("an", x === s)); if (lauf) { M.lauf(b); M.lauf(b); } return true; }
        if (ev.target.closest("[data-neu]")) { M.stopp(); folge = []; i = -1; const k = $("[data-lauf]", S.el); if (k) { k.classList.remove("an"); k.innerHTML = I.play; } M.zeige(b); return true; }
      },
    };
    return M;
  }

  /* ---------- Klatsch-Yoga: sechs Takte, A und B im Wechsel ---------- */
  const KY = {
    klatschen: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="16" y="24" width="13" height="31" rx="6.5" transform="rotate(14 22.5 39.5)"/><rect x="35" y="24" width="13" height="31" rx="6.5" transform="rotate(-14 41.5 39.5)"/><path d="M15 44l-5-6M49 44l5-6"/><path d="M32 6v9M21 10l4 6M43 10l-4 6" class="dick"/></svg>',
    drehen: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M50 34a18 18 0 1 1-6-16" class="dick"/><path d="M46 8l-1 11-11-1" class="dick"/><circle cx="32" cy="34" r="4" class="p"/></svg>',
    schnipsen: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 56V34l-6-10a4 4 0 0 1 7-4l6 9V14a4 4 0 0 1 8 0v18l8 4c4 2 5 6 4 10l-3 10"/><path d="M46 10l4-4M52 18h6M48 4v0" class="dick"/></svg>',
  };
  const KY_NAME = { klatschen: "klatschen", drehen: "drehen", schnipsen: "schnipsen" };
  function klatschModus() {
    let stufe = lsGet("kyStufe", 1), takt = -1, t = 0, lauf = false, tempo = lsGet("kyTempo", 1.1);
    const ersatz = n => (n === 1 && stufe >= 2) ? "klatschen" : (n === 2 && stufe >= 3) ? "drehen" : (n === 3 && stufe >= 4) ? "schnipsen" : null;
    const zelle = (n, k) => { const e = ersatz(n); return `<div class="klt-ky-z ${k % 2 ? "b" : "a"}${k === takt ? " an" : ""}"><small>${k % 2 ? "B" : "A"}</small>${e ? KY[e] : `<b>${n}</b>`}</div>`; };
    const M = {
      pfeile: true,
      steuer: () => `<span class="klt-takte">${[1, 2, 3, 4].map(s => `<button class="klt-chip${s === stufe ? " an" : ""}" data-stufe="${s}">Stufe ${s}</button>`).join("")}</span>
        <button class="klt-k" data-lauf data-tip="Takt zeigen (Leertaste)">${I.play}</button>
        <span class="klt-takte">${[["langsam", 1.5], ["mittel", 1.1], ["schnell", .75]].map(([n, s]) => `<button class="klt-chip${s === tempo ? " an" : ""}" data-kytempo="${s}">${n}</button>`).join("")}</span>`,
      zeige(b) {
        b.innerHTML = `<div class="klt-ky"><h2>Stufe ${stufe}</h2>
          <div class="klt-ky-reihe">${[1, 2, 3, 1, 2, 3].map(zelle).join("")}</div>
          <div class="klt-ky-legende">${[1, 2, 3].map(n => { const e = ersatz(n); return `<span>${e ? `<i>${KY[e]}</i>statt ${n}: ${KY_NAME[e]}` : `<i class="zahl">${n}</i>sagen`}</span>`; }).join("")}</div></div>`;
      },
      lauf(b) {
        lauf = !lauf; clearInterval(t); const k = $("[data-lauf]", S.el); if (k) { k.classList.toggle("an", lauf); k.innerHTML = lauf ? I.pause : I.play; }
        if (!lauf) { takt = -1; M.zeige(b); return; }
        const schritt = () => { takt = (takt + 1) % 6; $$(".klt-ky-z", b).forEach((z, k) => z.classList.toggle("an", k === takt)); };
        schritt(); t = setInterval(schritt, tempo * 1000);
      },
      weiter(b, d = 1) { const n = stufe + d; if (n < 1 || n > 4) return; stufe = n; lsSet("kyStufe", stufe); $$("[data-stufe]", S.el).forEach(x => x.classList.toggle("an", +x.dataset.stufe === stufe)); M.zeige(b); },
      stopp() { clearInterval(t); lauf = false; takt = -1; },
      taste(k, b) { if (k === " ") { M.lauf(b); return true; } },
      klick(ev, b) {
        const s = ev.target.closest("[data-stufe]"); if (s) { M.weiter(b, +s.dataset.stufe - stufe); return true; }
        const p = ev.target.closest("[data-kytempo]");
        if (p) { tempo = +p.dataset.kytempo; lsSet("kyTempo", tempo); $$("[data-kytempo]", S.el).forEach(x => x.classList.toggle("an", x === p)); if (lauf) { M.lauf(b); M.lauf(b); } return true; }
      },
    };
    return M;
  }

  /* ---------- Zehner-Hüpfen: Zähler ---------- */
  function zehnerModus() {
    let ziel = lsGet("zehnerStart", 10), n = 0, t = 0, lauf = false;
    const M = {
      steuer: () => `<span class="klt-takte">${[5, 10].map(s => `<button class="klt-chip${s === ziel ? " an" : ""}" data-start="${s}">ab ${s}</button>`).join("")}</span>
        <button class="klt-k" data-lauf data-tip="Im Takt zählen">${I.play}</button><button class="knopf primaer klt-naechst" data-naechst>${I.weiter}Sprung</button>`,
      zeige(b) {
        if (ziel < 1) { b.innerHTML = `<div class="klt-zehner"><b class="fertig">Geschafft!</b></div>`; return; }
        const hoch = n === ziel;
        b.innerHTML = `<div class="klt-zehner${hoch ? " hoch" : ""}"><small>Runde bis ${ziel}</small><b>${n || "·"}</b><span>${hoch ? "Ganz hoch springen!" : "&nbsp;"}</span>
          <div class="klt-punkte">${Array.from({ length: ziel }, (_, k) => `<i class="${k < n ? "an" : ""}"></i>`).join("")}</div></div>`;
        if (n) sprich(hoch ? `${n}, hoch!` : String(n));
      },
      weiter(b) { if (ziel < 1) return; if (n === ziel) { ziel--; n = 0; } else n++; M.zeige(b); if (ziel < 1 && lauf) M.lauf(b); },
      lauf(b) { lauf = !lauf; clearInterval(t); const k = $("[data-lauf]", S.el); if (k) { k.classList.toggle("an", lauf); k.innerHTML = lauf ? I.pause : I.play; } if (lauf) t = setInterval(() => M.weiter(b), 900); },
      stopp() { clearInterval(t); lauf = false; },
      taste(k, b) { if (k === " ") { M.weiter(b); return true; } },
      klick(ev, b) { const s = ev.target.closest("[data-start]"); if (s) { ziel = +s.dataset.start; n = 0; lsSet("zehnerStart", ziel); $$("[data-start]", S.el).forEach(x => x.classList.toggle("an", x === s)); M.zeige(b); return true; } },
    };
    return M;
  }

  /* ---------- Dobble: Countdown fürs Duell ---------- */
  function countdownModus(wort = "Aufdecken!") {
    let t = 0;
    const M = {
      steuer: () => `<button class="knopf primaer klt-naechst" data-naechst>${I.play}3 – 2 – 1</button>`,
      zeige(b) { b.innerHTML = `<div class="klt-start"><button class="klt-gross" data-naechst>${I.play}3 – 2 – 1</button><small>Leertaste: Countdown</small></div>`; },
      weiter(b) {
        clearTimeout(t); let n = 3;
        const schritt = () => { b.innerHTML = `<div class="klt-count${n ? "" : " los"}">${n || esc(wort)}</div>`; sprich(n ? String(n) : wort); if (n-- > 0) t = setTimeout(schritt, 900); };
        schritt();
      },
      stopp() { clearTimeout(t); },
      taste(k, b) { if (k === " ") { M.weiter(b); return true; } },
    };
    return M;
  }

  /* ---------- Folgen aus dem Text: Sonnengruß, Kopf–Schultern–Arme ---------- */
  const SONNENGRUSS = ["Aufrecht stehen, Hände vor der Brust", "Arme nach oben strecken", "Nach vorn beugen, Hände zum Boden", "Rechtes Bein weit nach hinten",
    "Auch das linke Bein nach hinten – gerade wie ein Brett", "Knie, Brust und Kinn ablegen", "Oberkörper aufrichten wie eine Kobra", "Po hoch wie ein Berg",
    "Rechtes Bein nach vorn zwischen die Hände", "Linkes Bein dazu, nach vorn beugen", "Aufrichten, Arme nach oben", "Hände vor der Brust"];
  const KSA = [["Stufe 1", ["Kopf", "Schultern", "Arme zur Seite"], "Beide Hände gleichzeitig."], ["Stufe 2", ["Kopf", "Schultern", "Arme zur Seite"], "Die linke Hand ist einen Schritt voraus."], ["Stufe 3", ["Kopf", "Schultern", "Arme zur Seite"], "Wie Stufe 2 – und dazu im Takt gehen."]];

  /* ---------- Reiter je Eintrag ---------- */
  function modi(e) {
    const m = [];
    if (e.kinder?.length) m.push(["Regeln", () => folien([`<h1>${esc(e.titel)}</h1><ul class="klt-regeln">${e.kinder.map(k => `<li>${k}</li>`).join("")}</ul>`], { nummer: false })]);
    const sonder = {
      "pinker-zeh": ["Rufer", () => rufer(pinkerZeh)],
      "herr-sagt": ["Rufer", () => rufer(herrSagt, { extra: `<label class="klt-wort"><span>Name</span><input id="kltName" value="${esc(lsGet("name", ""))}" placeholder="Frau Müller" maxlength="24" autocomplete="off"></label>
          <button class="klt-chip${lsGet("nurHoeren", false) ? " an" : ""}" data-nurhoeren data-tip="Text erst nach dem Auflösen zeigen (mit Vorlesen)">nur hören</button>` })],
      "fruchtsalat": ["Rufer", () => rufer(fruchtsalat)],
      "tag-nacht": ["Rufer", () => rufer(tagNacht, { takt: 6 })],
      "schattenboxen": ["Orte", () => rufer(schatten, { takte: [6, 10, 15, 20], takt: 10 })],
      "abc": ["ABC", abcModus],
      "pferderennen": ["Rennen", pferdModus],
      "klatsch-yoga": ["Stufen", klatschModus],
      "zehner": ["Zähler", zehnerModus],
      "dobble": ["Countdown", () => countdownModus("Aufdecken!")],
      "sonnengruss": ["Folge", () => folien(SONNENGRUSS.map((s, i) => `<div class="klt-schritt"><b>${i + 1}</b><span>${esc(s)}</span></div>`), { auto: 8 })],
      "kopf-schultern": ["Stufen", () => folien(KSA.map(([t, l, h]) => `<div class="klt-ksa"><h2>${t}</h2><div>${l.map((x, i) => `<span>${x}</span>${i < 2 ? "<i>→</i>" : ""}`).join("")}</div><p>${esc(h)}</p></div>`))],
    }[e.tafel];
    if (sonder) m.unshift(sonder);   // das eigene Werkzeug zuerst, die Regeln daneben
    return m;
  }

  /* ---------- Öffnen, Zeichnen, Bedienen ---------- */
  function oeffne(e) {
    schliesse();
    S.e = e; S.modi = modi(e); if (!S.modi.length) return;
    S.reiter = Math.min(lsGet("reiter." + e.id, 0), S.modi.length - 1);
    const el = S.el = document.createElement("div");
    el.className = `klt w-${e.wirkung}`;
    el.innerHTML = `<div class="klt-oben"><span class="klt-titel">${esc(e.titel)}</span>
        <nav class="klt-reiter">${S.modi.length > 1 ? S.modi.map(([n], i) => `<button data-reiter="${i}">${n}</button>`).join("") : ""}</nav>
        <button class="klt-k${S.ton ? " an" : ""}" data-ton data-tip="Vorlesen">${I.ton}</button>
        <button class="klt-k" data-voll data-tip="Vollbild">${I.voll}</button><button class="klt-k" data-schliessen data-tip="Schließen (Esc)">${I.zu}</button></div>
      <div class="klt-buehne"></div>
      <button class="klt-pfeil links" data-zurueck aria-label="Zurück">${I.links}</button><button class="klt-pfeil rechts" data-vor aria-label="Weiter">${I.rechts}</button>
      <div class="klt-unten"></div>`;
    document.body.append(el); document.body.classList.add("klt-offen");
    el.addEventListener("click", klick);
    el.addEventListener("pointermove", wach); wach();
    reiter(S.reiter);
  }
  function reiter(n) {
    S.aktiv?.stopp?.(); speechSynthesis?.cancel?.();
    S.reiter = n; lsSet("reiter." + S.e.id, n);
    $$("[data-reiter]", S.el).forEach(b => b.classList.toggle("an", +b.dataset.reiter === n));
    S.aktiv = S.modi[n][1]();
    const b = $(".klt-buehne", S.el), u = $(".klt-unten", S.el);
    u.innerHTML = S.aktiv.steuer?.() || ""; u.hidden = !u.innerHTML.trim();
    S.el.classList.toggle("ohne-pfeile", !S.aktiv.pfeile);
    S.aktiv.zeige(b); S.aktiv.binden?.(b);
    const nm = $("#kltName"); if (nm) { nm.oninput = () => lsSet("name", nm.value); nm.onkeydown = ev => { if (ev.key === "Enter" || ev.key === "Escape") { ev.preventDefault(); nm.blur(); } ev.stopPropagation(); }; }
  }
  function klick(ev) {
    const b = $(".klt-buehne", S.el);
    const r = ev.target.closest("[data-reiter]"); if (r) { reiter(+r.dataset.reiter); return; }
    if (ev.target.closest("[data-schliessen]")) { schliesse(); return; }
    if (ev.target.closest("[data-voll]")) { document.fullscreenElement ? document.exitFullscreen() : S.el.requestFullscreen?.().catch(() => { }); return; }
    const tn = ev.target.closest("[data-ton]"); if (tn) { S.ton = !S.ton; lsSet("ton", S.ton); tn.classList.toggle("an", S.ton); if (!S.ton) speechSynthesis?.cancel(); return; }
    if (ev.target.closest("[data-nurhoeren]")) { const v = !lsGet("nurHoeren", false); lsSet("nurHoeren", v); ev.target.closest("[data-nurhoeren]").classList.toggle("an", v); if (v && !S.ton) { S.ton = true; lsSet("ton", true); $("[data-ton]", S.el).classList.add("an"); } return; }
    if (ev.target.closest("[data-aufloesen]")) { $(".klt-befehl", b)?.classList.remove("versteckt"); ev.target.closest("[data-aufloesen]").remove(); return; }
    if (S.aktiv.klick?.(ev, b)) return;
    if (ev.target.closest("[data-lauf]")) { S.aktiv.lauf?.(b); return; }
    if (ev.target.closest("[data-naechst]")) { S.aktiv.weiter?.(b); return; }
    if (ev.target.closest("[data-vor]")) { S.aktiv.weiter?.(b, 1); return; }
    if (ev.target.closest("[data-zurueck]")) { S.aktiv.weiter?.(b, -1); return; }
  }
  function wach() { S.el?.classList.remove("ruhe"); clearTimeout(S.ruheT); S.ruheT = setTimeout(() => { if (!S.el?.querySelector("input:focus")) S.el?.classList.add("ruhe"); }, 2500); }
  function schliesse() {
    if (!S.el) return;
    S.aktiv?.stopp?.(); speechSynthesis?.cancel?.(); clearTimeout(S.ruheT);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => { });
    S.el.remove(); S.el = null; document.body.classList.remove("klt-offen");
  }
  addEventListener("keydown", ev => {
    if (!S.el) return;
    if (ev.target.matches?.("input")) return;
    const b = $(".klt-buehne", S.el);
    wach();
    if (ev.key === "Escape") { ev.preventDefault(); ev.stopImmediatePropagation(); schliesse(); return; }
    ev.stopImmediatePropagation();
    if (/^[1-9]$/.test(ev.key) && +ev.key <= S.modi.length) { reiter(+ev.key - 1); return; }
    if (ev.key === "ArrowRight") { ev.preventDefault(); S.aktiv.weiter?.(b, 1); return; }
    if (ev.key === "ArrowLeft") { ev.preventDefault(); S.aktiv.weiter?.(b, -1); return; }
    if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); if (!S.aktiv.taste?.(ev.key === "Enter" ? " " : ev.key, b)) S.aktiv.weiter?.(b, 1); }
  }, true);
  addEventListener("resize", () => { if (!S.el) return; const f = $(".klt-folie", S.el); if (f) einpassen(f); const a = $(".klt-abc-text", S.el); if (a) einpassen(a, 24, 110); });

  /* Bildkarten (Pferderennen) und Symbole auch außerhalb der Tafel nutzbar */
  window.KLTafel = { oeffne, schliesse, offen: () => !!S.el };
})();
