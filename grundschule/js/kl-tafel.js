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
    links: ic('<path d="M15 6l-6 6 6 6"/>'), rechts: ic('<path d="M9 6l6 6-6 6"/>'),
    play: ic('<path d="M8 5.5v13l10.5-6.5z"/>'), pause: ic('<path d="M8 5v14M16 5v14"/>'),
    ton: ic('<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
    weiter: ic('<path d="M5 12h12M13 7l5 5-5 5"/>'), minus: ic('<path d="M6 12h12"/>'), plus: ic('<path d="M12 6v12M6 12h12"/>'),
    stift: ic('<path d="M5 19l1-4L16.5 4.5a2 2 0 0 1 3 3L9 18z"/>'), uhr: ic('<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 1.5M9.5 2.5h5"/>'), neu: ic('<path d="M19 8a8 8 0 1 0 1 5M19.5 3.5V8H15"/>'),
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
        einpassen($(".klt-folie", b), 16, 78);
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
  function rufer(gen, { takte = [4, 6, 8, 12], takt = 6, extra = "", nachZeigen, knopf = "Nächster Ruf" } = {}) {
    let lauf = false, t = 0, rest = 0, letzter = null;
    takt = lsGet("takt." + S.e.id, takt);
    const R = {
      steuer: () => `${extra}<button class="klt-k" data-lauf data-tip="Automatisch rufen">${I.play}</button>
        <span class="klt-takte">${takte.map(s => `<button class="klt-chip${s === takt ? " an" : ""}" data-takt="${s}">${s} s</button>`).join("")}</span>
        <button class="knopf primaer klt-naechst" data-naechst>${I.weiter}${knopf}</button>`,
      zeige(b) { if (!letzter) start(b, S.e); else malen(b); },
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
  const TEILE = [["Nase", "f"], ["Ohr", "n"], ["Kinn", "n"], ["Stirn", "f"], ["Schulter", "f"], ["Ellenbogen", "m"], ["Hand", "f"], ["Bauch", "m"], ["Knie", "n"], ["Fuß", "m"], ["Zeh", "m"]];
  const gross = s => s[0].toUpperCase() + s.slice(1);
  const ENDUNG = { m: "er", f: "e", n: "es" };
  function pinkerZeh(alt) {
    const f = ohneWdh(FARBEN, alt?.f), t = ohneWdh(TEILE, alt?.t);
    const wort = `${gross(f[0])}${f[2] ? "" : ENDUNG[t[1]]} ${t[0]}`;
    const [x, y] = KLFig.STELLEN[t[0]];
    const figur = KLFig.F.koerper.replace("</svg>", `<circle class="klt-pz-ring" cx="${x}" cy="${y}" r="9" fill="none" stroke="var(--tinte)" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="6.5" fill="${f[1]}" stroke="var(--tinte)" stroke-width="1.6"/></svg>`);
    return { f, t, sprich: wort + "!", html: `<div class="klt-pz"><div class="klt-farbe${f[0] === "weiß" ? " hell" : ""}" style="--f:${f[1]}"></div><div class="klt-pz-figur">${figur}</div></div><div class="klt-rufwort">${esc(wort)}!</div>` };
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
  const OBST = {
    Äpfel: '<svg viewBox="0 0 100 100"><path d="M50 34c-10-10-32-6-32 16 0 20 14 36 24 36 4 0 6-2 8-2s4 2 8 2c10 0 24-16 24-36 0-22-22-26-32-16z" fill="#e5484d"/><path d="M50 34c0-8 2-14 8-20" stroke="#6b4a2b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M58 20c8-8 18-6 22-2-4 8-14 10-22 2z" fill="#46a758"/></svg>',
    Birnen: '<svg viewBox="0 0 100 100"><path d="M50 22c-8 0-13 7-13 16 0 8-3 12-8 18-6 7-7 14-5 20 4 10 14 14 26 14s22-4 26-14c2-6 1-13-5-20-5-6-8-10-8-18 0-9-5-16-13-16z" fill="#a8c43a"/><path d="M50 22c0-6 2-10 6-14" stroke="#6b4a2b" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
    Bananen: '<svg viewBox="0 0 100 100"><path d="M18 30c2 34 30 56 66 48 4-1 6-5 4-8-22 4-48-8-56-42-1-4-14-4-14 2z" fill="#f5c400"/><path d="M18 30l-2-10 10-2 6 8" fill="#8a6b2a"/></svg>',
    Kirschen: '<svg viewBox="0 0 100 100"><path d="M34 62C36 40 48 24 66 14M68 66C70 44 68 28 66 14" stroke="#46a758" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="32" cy="70" r="17" fill="#c8102e"/><circle cx="68" cy="74" r="17" fill="#e5484d"/><path d="M66 14c8-6 18-4 22 2-6 6-16 6-22-2z" fill="#46a758"/></svg>',
  };
  const FRUECHTE = Object.keys(OBST);
  function fruchtsalat() {
    if (Math.random() < .15) return { sprich: "Fruchtsalat!", html: `<div class="klt-obst alle">${FRUECHTE.map(f => OBST[f]).join("")}</div><div class="klt-rufwort">Fruchtsalat!</div><div class="klt-unter">Alle wechseln!</div>` };
    const a = zufall(FRUECHTE), b = ohneWdh(FRUECHTE, a);
    return { sprich: `${a} und ${b}!`, html: `<div class="klt-obst">${OBST[a]}${OBST[b]}</div><div class="klt-rufwort">${a} und ${b}!</div>` };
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
  /* weitere Übungen fürs Neu-Würfeln: [Text, Bild aus KLFig.F oder ""] */
  const ABC_EXTRA = () => { const F = KLFig.F; return [["10-mal klatschen", F.klatschen], ["5-mal schnipsen", F.schnipsen], ["auf die Oberschenkel klopfen (zähle bis 10)", F.galopp],
    ["auf die Brust trommeln wie ein Gorilla", F.bruecke], ["nach rechts und links lehnen", F.rechts], ["Arme zur Seite strecken (zähle bis 10)", F.armeSeite], ["Arme hoch und jubeln", F.ziel],
    ["Hände auf den Kopf, dann auf die Schultern", F.kopfHaende], ["auf Zehenspitzen stehen (zähle bis 10)", ""], ["hüpfen wie ein Frosch", ""], ["auf der Stelle marschieren (zähle bis 20)", ""],
    ["5-mal über dem Kopf klatschen", ""], ["gehen wie ein Roboter", ""], ["Luftgitarre spielen", ""], ["mit beiden Händen winken", ""], ["strecken wie eine Katze", ""], ["mit den Zehen wackeln", ""],
    ["3-mal tief ein- und ausatmen", ""], ["schleichen wie ein Tiger", ""], ["flattern wie ein Schmetterling", ""], ["watscheln wie ein Pinguin", ""], ["5-mal mit den Fingern zur Decke und zum Boden", ""]]; };
  function abcModus() {
    const BUCHST = S.e.abc.map(x => x[0]);
    const original = S.e.abc.map(([b, t]) => [t, KLFig.F.abc[b] || ""]);
    const pool = [...original, ...ABC_EXTRA()], nachText = Object.fromEntries(pool.map(p => [p[0], p]));
    let mix = lsGet("abcMix", null); if (!Array.isArray(mix) || mix.length !== 26 || mix.some(x => !nachText[x])) mix = null;
    const eintrag = b => { const i = BUCHST.indexOf(b); return mix ? nachText[mix[i]] : original[i]; };
    const farbe = b => ABC_FARBEN[(b.charCodeAt(0) - 65) % 5];
    let wort = lsGet("abcWort", ""), i = 0;
    const buchstaben = () => wort.toUpperCase().replace(/Ä/g, "A").replace(/Ö/g, "O").replace(/Ü/g, "U").replace(/ß/g, "S").replace(/[^A-Z]/g, "").split("");
    const knoepfe = () => `<button class="klt-chip" data-wuerfeln>Neu würfeln</button>${mix ? `<button class="klt-chip" data-original>Original</button>` : ""}`;
    const M = {
      pfeile: true,
      steuer: () => `<label class="klt-wort"><span>Wort</span><input id="kltWort" value="${esc(wort)}" placeholder="z. B. dein Name" maxlength="14" autocomplete="off" spellcheck="false"></label>
        <button class="klt-chip" data-alle>Alle Buchstaben</button><span class="klt-abc-mix">${knoepfe()}</span>`,
      zeige(b) {
        const l = buchstaben();
        if (!l.length) {
          b.innerHTML = `<div class="klt-abc-alle">${BUCHST.map(x => { const [t, bild] = eintrag(x); return `<div><b style="--c:${farbe(x)}">${x}</b><i>${bild}</i><span>${esc(t)}</span></div>`; }).join("")}</div>`;
          const z = $(".klt-zahl", S.el); if (z) z.textContent = ""; return;
        }
        i = Math.max(0, Math.min(i, l.length - 1));
        const x = l[i], [t, bild] = eintrag(x);
        b.innerHTML = `<div class="klt-abc">
          <div class="klt-abc-wort">${l.map((y, k) => `<span class="${k === i ? "an" : k < i ? "fertig" : ""}" style="--c:${farbe(y)}">${y}</span>`).join("")}</div>
          <div class="klt-abc-gross"><b style="--c:${farbe(x)}">${x}</b>${bild ? `<div class="klt-abc-bild">${bild}</div>` : ""}<div class="klt-abc-text"><div class="klt-fit">${esc(t)}</div></div></div></div>`;
        einpassen($(".klt-abc-text", b), 24, 110);
        sprich(t);
      },
      weiter(b, d = 1) { const l = buchstaben(); if (!l.length) return; const n = i + d; if (n < 0 || n >= l.length) return; i = n; M.zeige(b); },
      taste(k, b) { if (k === " ") { M.weiter(b); return true; } },
      klick(ev, b) {
        if (ev.target.closest("[data-alle]")) { wort = ""; lsSet("abcWort", ""); $("#kltWort").value = ""; M.zeige(b); return true; }
        const neu = () => { $(".klt-abc-mix", S.el).innerHTML = knoepfe(); i = 0; M.zeige(b); };
        if (ev.target.closest("[data-wuerfeln]")) {
          frage("ABC neu würfeln?", "Jeder Buchstabe bekommt eine andere Übung.", "Neu würfeln", () => {
            const k = pool.map(p => p[0]); for (let n = k.length - 1; n > 0; n--) { const r = Math.floor(Math.random() * (n + 1)); [k[n], k[r]] = [k[r], k[n]]; }
            mix = k.slice(0, 26); lsSet("abcMix", mix); neu();
          }); return true;
        }
        if (ev.target.closest("[data-original]")) { frage("Zurück zum Original?", "Das gewürfelte ABC geht verloren.", "Original", () => { mix = null; lsSet("abcMix", null); neu(); }); return true; }
      },
      binden(b) {
        const inp = $("#kltWort"); if (!inp) return;
        inp.oninput = () => { wort = inp.value; i = 0; lsSet("abcWort", wort); M.zeige(b); };
        inp.onkeydown = ev => { if (ev.key === "Enter" || ev.key === "Escape") { ev.preventDefault(); inp.blur(); } ev.stopPropagation(); };
      },
    };
    return M;
  }
  /* Rückfrage vor Änderungen, die sich nicht zurücknehmen lassen (Enter = ja, Esc = nein) */
  function frage(titel, text, ja, tun) {
    $(".klt-frage", S.el)?.remove();
    const f = document.createElement("div"); f.className = "klt-frage";
    f.innerHTML = `<div class="klt-frage-box" role="alertdialog" aria-label="${esc(titel)}"><h3>${esc(titel)}</h3><p>${esc(text)}</p><div><button class="klt-chip" data-nein>Abbrechen</button><button class="knopf primaer" data-ja>${esc(ja)}</button></div></div>`;
    f.onclick = ev => { ev.stopPropagation(); if (ev.target.closest("[data-ja]")) { f.remove(); tun(); } else if (ev.target === f || ev.target.closest("[data-nein]")) f.remove(); };
    f.ja = () => { f.remove(); tun(); };
    S.el.append(f);
  }

  /* ---------- Pferderennen: eigene Bildkarten ---------- */
  const PF = {
    start: ["Start", ""],
    galopp: ["Galopp", "Klopfe auf deine Oberschenkel"],
    rechts: ["Rechtskurve", "Lehne dich nach rechts"],
    links: ["Linkskurve", "Lehne dich nach links"],
    huerde: ["Hürde", "Spring hoch – Arme nach oben"],
    bruecke: ["Brücke", "Trommle auf deine Brust"],
    wasser: ["Wassergraben", "Blubbere mit dem Finger an den Lippen"],
    jubel: ["Zuschauer", "Klatsche und juble"],
    gerade: ["Zielgerade", "Klopfe ganz schnell"],
    ziel: ["Ziel!", "Arme hoch und jubeln"],
  };
  const pfKarte = (k, gross) => k === "start"
    ? `<div class="klt-pf gross klt-pf-start"><span>Auf die Plätze …</span><span>fertig …</span><b>los!</b></div>`
    : `<div class="klt-pf${gross ? " gross" : ""}">${KLFig.F[k]}<b>${PF[k][0]}</b><span>${PF[k][1]}</span></div>`;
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
        sprich(k === "start" ? "Auf die Plätze, fertig, los!" : PF[k][0]);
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

  /* ---------- Klatsch-Yoga: A und B im Wechsel wie beim Pingpong, drei Tauschkarten zeigen, was eine Zahl ersetzt ---------- */
  function klatschModus() {
    const F = KLFig.F;
    const BEW = { klatschen: ["klatschen", F.klatschen], stampfen: ["stampfen", F.abc.Q], drehen: ["drehen", F.drehen], huepfen: ["hüpfen", F.abc.D], kniebeuge: ["Kniebeuge", F.abc.A], schnipsen: ["schnipsen", F.schnipsen] };
    const REIHE = Object.keys(BEW);
    let stufe = lsGet("kyStufe", 1), takt = -1, t = 0, lauf = false, tempo = lsGet("kyTempo", 1.1);
    let wahl = lsGet("kyWahl", ["klatschen", "drehen", "schnipsen"]); if (!Array.isArray(wahl) || wahl.some(w => !BEW[w])) wahl = ["klatschen", "drehen", "schnipsen"];
    const ersatz = n => stufe > n ? wahl[n - 1] : null;
    const inhalt = n => { const e = ersatz(n); return e ? `<span class="klt-ky-bild b-${e}">${BEW[e][1]}</span><em>${BEW[e][0]}</em>` : `<span class="klt-ky-bild sagen">${F.sagen(n)}</span><em>${["eins", "zwei", "drei"][n - 1]}</em>`; };
    const zelle = (n, k) => `<div class="klt-ky-z ${k % 2 ? "b" : "a"}${k === takt ? " an" : ""}${stufe > 1 && n === stufe - 1 ? " neu" : ""}" style="grid-column:${k + 2}/span 2;grid-row:${k % 2 ? 2 : 1}">${inhalt(n)}</div>`;
    const M = {
      pfeile: true,
      steuer: () => `<span class="klt-takte">${[1, 2, 3, 4].map(s => `<button class="klt-chip${s === stufe ? " an" : ""}" data-stufe="${s}">Stufe ${s}</button>`).join("")}</span>
        <button class="klt-k" data-lauf data-tip="Takt zeigen (Leertaste)">${I.play}</button>
        <span class="klt-takte">${[["langsam", 1.5], ["mittel", 1.1], ["schnell", .75]].map(([n, s]) => `<button class="klt-chip${s === tempo ? " an" : ""}" data-kytempo="${s}">${n}</button>`).join("")}</span>`,
      zeige(b) {
        b.innerHTML = `<div class="klt-ky"><h2>Stufe ${stufe}</h2>
          <div class="klt-ky-feld">
            <div class="klt-ky-kind a" style="grid-row:1"><b>A</b></div><div class="klt-ky-kind b" style="grid-row:2"><b>B</b></div>
            ${[1, 2, 3, 1, 2, 3].map(zelle).join("")}
          </div>
          <div class="klt-ky-karten">${[1, 2, 3].map(n => { const e = ersatz(n), w = BEW[wahl[n - 1]];
            return `<button class="klt-ky-karte${e ? " an" : ""}" data-wechsel="${n}" data-tip="Andere Bewegung wählen"><span class="zahl">${n}</span><i>→</i><span class="bild">${w[1]}</span><em>${w[0]}</em></button>`; }).join("")}</div></div>`;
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
        const w = ev.target.closest("[data-wechsel]");
        if (w) { const n = +w.dataset.wechsel - 1; let i = REIHE.indexOf(wahl[n]); do i = (i + 1) % REIHE.length; while (wahl.includes(REIHE[i])); wahl[n] = REIHE[i]; lsSet("kyWahl", wahl); M.zeige(b); return true; }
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
      zeige(b) { start(b, S.e, "3 – 2 – 1"); },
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
  const SONNENGRUSS = [["sgBrust", "Steh aufrecht. Hände vor die Brust."], ["sgHoch", "Streck die Arme nach oben."], ["sgVorbeuge", "Beug dich vor. Hände zum Boden."], ["sgAusfall", "Rechtes Bein weit nach hinten."],
    ["sgBrett", "Linkes Bein dazu. Mach dich gerade wie ein Brett."], ["sgKnie", "Leg Knie, Brust und Kinn ab."], ["sgKobra", "Richte dich auf wie eine Kobra."], ["sgHund", "Po hoch wie ein Berg."],
    ["sgAusfall", "Rechtes Bein nach vorn zwischen die Hände."], ["sgVorbeuge", "Linkes Bein dazu. Beug dich vor."], ["sgHoch", "Richte dich auf. Arme nach oben."], ["sgBrust", "Hände vor die Brust."]];
  const KSA = [["Stufe 1", "Beide Hände gleichzeitig."], ["Stufe 2", "Die linke Hand ist einen Schritt voraus."], ["Stufe 3", "Wie Stufe 2 – und dazu im Takt gehen."]];
  const KSA_BILD = [["kopfHaende", "Kopf"], ["schultern", "Schultern"], ["armeSeite", "Arme zur Seite"]];

  /* Piktogramm nach Namen („{pst}“ in den Einträgen): F.regel.x, F.abc.X oder F.x */
  const bild = n => { const F = KLFig.F; return n && (F.regel[n] || F.abc[n] || (typeof F[n] === "string" ? F[n] : "")) || ""; };
  /* Regeln: Reihenfolge = Zahlen, sonst Punkte; dazu ein Zeichen, wo eines im Eintrag steht */
  const regelListe = e => `<ul class="klt-regeln${e.folge ? " folge" : ""}">${e.kinder.map((k, i) => { const b = bild(e.kinderBild?.[i]);
    return `<li class="${b ? "bild" : ""}">${e.folge ? `<em>${i + 1}</em>` : ""}${b ? `<i>${b}</i>` : ""}<span>${k}</span></li>`; }).join("")}</ul>`;

  /* ---------- Karten: Stapel mit Fragen, Wörtern oder Aufträgen (### Tafel im Eintrag) ----------
     Einstellungen: reiter, knopf, kopf (Satz über der Karte), loesung (Knopf für die zweite Spalte), unter: ja (zweite Spalte gleich zeigen),
     geheim: ja (Karte nur sichtbar, solange „Ansehen“ gehalten wird), folge: ja (der Reihe nach), zeit (Sekunden je Karte), eigene: nein, muster (Beispiel fürs eigene Schreiben).
     Gruppen (#### …) sind Stufen zum Umschalten. Eigene Karten liegen je Eintrag auf dem Gerät. */
  function kartenModus(e) {
    const o = e.brett.o, ja = k => o[k] === "ja", EIGEN = "Eigene";
    const eigene = () => lsGet("eigen." + e.id, []).filter(z => typeof z === "string" && z.trim()).map(z => ({ t: z.split("|").map(x => x.trim()) }));
    const gruppen = () => [...e.brett.g, ...(eigene().length ? [{ n: EIGEN, k: eigene() }] : [])];
    const name = g => g.n || "Alle";
    let wahl = lsGet("gruppe." + e.id, ""), stapel = [], i = -1, auf = false, uhr = null;
    const gruppe = () => gruppen().find(g => name(g) === wahl) || gruppen()[0];
    const mischen = l => { l = [...l]; if (ja("folge")) return l; for (let n = l.length - 1; n > 0; n--) { const r = Math.floor(Math.random() * (n + 1)); [l[n], l[r]] = [l[r], l[n]]; } return l; };
    const neu = () => { const alt = stapel[i]?.t[0]; stapel = mischen(gruppe()?.k || []); if (stapel.length > 1 && stapel[0].t[0] === alt && !ja("folge")) stapel.push(stapel.shift()); i = -1; };
    const chips = () => { const g = gruppen(); return `${g.length > 1 ? `<span class="klt-takte">${g.map(x => `<button class="klt-chip${x === gruppe() || name(x) === name(gruppe()) ? " an" : ""}" data-gruppe="${esc(name(x))}">${esc(name(x))}</button>`).join("")}</span>` : ""}`; };
    neu();
    const M = {
      pfeile: true,
      steuer: () => `<span class="klt-gruppen">${chips()}</span>${o.eigene === "nein" ? "" : `<button class="klt-k" data-eigene data-tip="Eigene Karten schreiben">${I.stift}</button>`}
        ${o.zeit ? `<button class="klt-chip" data-uhr>${I.uhr}${zeitText(+o.zeit)}</button>` : ""}<span class="klt-zahl"></span>
        <button class="knopf primaer klt-naechst" data-naechst>${I.weiter}${esc(o.knopf || "Nächste Karte")}</button>`,
      zeige(b) {
        if (i < 0) { start(b, e, o.knopf || "Los geht's"); const z = $(".klt-zahl", S.el); if (z) z.textContent = ""; return; }
        const k = stapel[i], zwei = k.t[1], p = bild(k.b);
        const verdeckt = ja("geheim") && !auf;
        b.innerHTML = `<div class="klt-karte${verdeckt ? " geheim" : ""}">${o.kopf ? `<small>${esc(o.kopf)}</small>` : ""}
          <div class="klt-karte-mitte"><div class="klt-fit">${verdeckt ? `<button class="klt-ansehen" data-ansehen>${KLFig.F.regel.auge}<span>Halten und ansehen</span></button>`
            : `${p ? `<i class="klt-karte-bild">${p}</i>` : ""}<b>${esc(k.t[0])}</b>${zwei && ja("unter") ? `<span class="klt-karte-unter">${esc(zwei)}</span>` : ""}
              ${zwei && !ja("unter") && !ja("geheim") ? `<span class="klt-karte-loes${auf ? " auf" : ""}">${esc(zwei)}</span>` : ""}`}</div></div>
          ${zwei && !ja("unter") && !ja("geheim") ? `<button class="klt-aufloesen${auf ? " weg" : ""}" data-karteauf>${esc(o.loesung || "Auflösen")}</button>` : ""}<div class="klt-uhr" hidden></div></div>`;
        einpassen($(".klt-karte-mitte", b), 20, p ? 64 : 104);
        uhr?.malen($(".klt-uhr", b));
        const z = $(".klt-zahl", S.el); if (z) z.textContent = `${i + 1} / ${stapel.length}`;
        if (!verdeckt) sprich(k.t[0]);
      },
      weiter(b, d = 1) {
        uhr?.stopp(); uhr = null; auf = false;
        if (d < 0) { if (i > 0) { i--; M.zeige(b); } return; }
        if (i + 1 >= stapel.length) { neu(); if (!stapel.length) return; }
        i++; M.zeige(b);
      },
      stopp() { uhr?.stopp(); },
      taste(k, b) { const x = stapel[i]; if (i >= 0 && x?.t[1] && !auf && !ja("unter") && !ja("geheim")) { auf = true; M.zeige(b); } else M.weiter(b); return true; },
      klick(ev, b) {
        const g = ev.target.closest("[data-gruppe]");
        if (g) { wahl = g.dataset.gruppe; lsSet("gruppe." + e.id, wahl); $$("[data-gruppe]", S.el).forEach(x => x.classList.toggle("an", x === g)); const lief = i >= 0; neu(); auf = false; uhr?.stopp(); uhr = null; if (lief) i = 0; M.zeige(b); return true; }
        if (ev.target.closest("[data-karteauf]")) { auf = true; M.zeige(b); return true; }
        if (ev.target.closest("[data-uhr]")) { if (i < 0) M.weiter(b); uhr?.stopp(); uhr = countdown(+o.zeit); uhr.start($(".klt-uhr", b)); return true; }
        if (ev.target.closest("[data-eigene]")) { schreiben(e, o.muster, () => { wahl = eigene().length ? EIGEN : ""; lsSet("gruppe." + e.id, wahl); $(".klt-gruppen", S.el).innerHTML = chips(); neu(); M.zeige(b); }); return true; }
      },
      binden(b) {   // „Halten und ansehen“: nur solange der Finger oder die Maus drückt
        b.onpointerdown = ev => { if (!ev.target.closest("[data-ansehen]")) return; ev.preventDefault(); auf = true; M.zeige(b);
          const los = () => { removeEventListener("pointerup", los); removeEventListener("pointercancel", los); auf = false; if (S.aktiv === M) M.zeige(b); }; addEventListener("pointerup", los); addEventListener("pointercancel", los); };
      },
    };
    return M;
  }
  /* eigene Karten: eine Zeile je Karte, „Frage | Lösung“ */
  function schreiben(e, muster, fertig) {
    $(".klt-frage", S.el)?.remove();
    const f = document.createElement("div"), zwei = e.brett?.g.some(g => g.k.some(k => k.t.length > 1)); f.className = "klt-frage";
    f.innerHTML = `<div class="klt-frage-box breit" role="dialog" aria-label="Eigene Karten"><h3>Eigene Karten</h3><p>Eine Zeile je Karte${zwei ? ", die Lösung nach einem senkrechten Strich" : ""}.</p>
      <textarea rows="8" spellcheck="false" placeholder="${esc(muster || e.brett?.g[0]?.k.slice(0, 3).map(k => k.t.slice(0, 2).join(" | ")).join("\n") || "")}">${esc(lsGet("eigen." + e.id, []).join("\n"))}</textarea>
      <div><button class="klt-chip" data-nein>Abbrechen</button><button class="knopf primaer" data-ja>Speichern</button></div></div>`;
    const t = $("textarea", f); t.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Escape") f.remove(); };
    f.ja = () => { lsSet("eigen." + e.id, t.value.split("\n").map(z => z.trim()).filter(Boolean).slice(0, 300)); f.remove(); fertig(); };
    f.onclick = ev => { ev.stopPropagation(); if (ev.target.closest("[data-ja]")) f.ja(); else if (ev.target.closest("[data-nein]")) f.remove(); };
    S.el.append(f); t.focus();
  }
  const zeitText = s => s >= 60 && s % 60 === 0 ? s / 60 + " Min." : s > 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : s + " s";
  /* Uhr zum Mitsehen: Balken und Restzeit, am Ende der Gong des Tafeltools */
  function countdown(sek, amEnde) {
    let ende = 0, rest = sek, t = 0, box = null;
    const U = {
      get laeuft() { return !!t; }, get rest() { return rest; },
      malen(x) { box = x || box; if (!box) return; box.hidden = false; const s = Math.ceil(rest);
        box.innerHTML = `<i style="--p:${rest / sek}"></i><b>${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}</b>`; box.classList.toggle("fertig", rest <= 0); },
      start(x) { if (t) return; if (rest <= 0) rest = sek; ende = performance.now() + rest * 1000; t = setInterval(() => { rest = Math.max(0, (ende - performance.now()) / 1000); if (rest <= 0) { U.pause(); window.KL?.gong?.(); amEnde?.(); } U.malen(); }, 200); U.malen(x); },
      pause() { clearInterval(t); t = 0; }, stopp() { clearInterval(t); t = 0; },
    };
    return U;
  }
  /* Startbild eines Werkzeugs: worum es geht, dazu der große Knopf */
  function start(b, e, knopf) {
    b.innerHTML = `<div class="klt-start"><div class="klt-start-regeln"><div class="klt-fit"><h1>${esc(e.titel)}</h1>${e.kinder?.length ? regelListe(e) : ""}</div></div><button class="klt-gross" data-naechst>${I.play}${esc(knopf || "Los geht's")}</button></div>`;
    einpassen($(".klt-start-regeln", b), 16, 54);
  }

  /* ---------- Phasen: ein Ablauf in Schritten, auf Wunsch mit Zeit (- {bild} Titel | Satz | Minuten) ---------- */
  function phasenModus(e) {
    const P = e.brett.g.flatMap(g => g.k); let i = 0, uhr = null, min = P.map(p => +(p.t[2] || "").replace(",", ".") || 0);
    const gem = lsGet("minuten." + e.id, null); if (Array.isArray(gem) && gem.length === min.length) min = min.map((m, k) => m && +gem[k] > 0 ? Math.min(90, +gem[k]) : m);
    const M = {
      pfeile: true,
      steuer: () => `<span class="klt-ph-zeit"></span>`,
      zeige(b) {
        const p = P[i], bi = bild(p.b);
        b.innerHTML = `<div class="klt-ph"><div class="klt-ph-gross"><div class="klt-fit"><div class="klt-ph-karte">${bi ? `<i>${bi}</i>` : ""}<div><h2>${esc(p.t[0])}</h2>${p.t[1] ? `<p>${esc(p.t[1])}</p>` : ""}</div></div></div></div>
          <div class="klt-uhr"${uhr ? "" : " hidden"}></div>
          <ol>${P.map((x, k) => `<li><button data-phase="${k}" class="${k === i ? "an" : k < i ? "fertig" : ""}"><b>${k + 1}</b><span>${esc(x.t[0])}</span></button></li>`).join("")}</ol></div>`;
        einpassen($(".klt-ph-gross", b), 18, 88); uhr?.malen($(".klt-uhr", b)); leiste(); sprich([p.t[0], p.t[1]].filter(Boolean).join(". "));
      },
      weiter(b, d = 1) { const n = i + d; if (n < 0 || n >= P.length) return; i = n; uhr?.stopp(); uhr = null; M.zeige(b); },
      stopp() { uhr?.stopp(); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const p = ev.target.closest("[data-phase]"); if (p) { M.weiter(b, +p.dataset.phase - i); return true; }
        const m = ev.target.closest("[data-min]");
        if (m) { min[i] = Math.max(1, Math.min(90, min[i] + +m.dataset.min)); lsSet("minuten." + e.id, min); uhr?.stopp(); uhr = null; $(".klt-uhr", b).hidden = true; leiste(); return true; }
        if (ev.target.closest("[data-uhr]")) { if (uhr?.laeuft) uhr.pause(); else { uhr ||= countdown(min[i] * 60, leiste); uhr.start($(".klt-uhr", b)); } leiste(); return true; }
      },
    };
    function leiste() {
      const l = $(".klt-ph-zeit", S.el); if (!l) return;
      l.innerHTML = min[i] ? `<button class="klt-k" data-min="-1" aria-label="Eine Minute weniger">${I.minus}</button><span class="klt-zahl">${min[i]} Min.</span><button class="klt-k" data-min="1" aria-label="Eine Minute mehr">${I.plus}</button>
        <button class="knopf primaer klt-naechst" data-uhr>${uhr?.laeuft ? I.pause + "Pause" : I.play + "Zeit starten"}</button>` : `<span class="klt-zahl">${i + 1} / ${P.length}</span>`;
    }
    return M;
  }

  /* Liederbuch: Liste aller Lieder (nach Gruppen), ein Klick holt das Notenblatt groß an die Tafel; Pfeile blättern Seite für Seite weiter */
  function liederModus() {
    const L = S.e.lieder || [];
    let i = -1, s = 0;   // i = Lied (−1 = Liste), s = Seite im Lied
    const gruppen = [...new Set(L.map(l => l.g))];
    const M = {
      pfeile: true,
      steuer: () => `<button class="klt-chip" data-liste>Alle Lieder</button><span class="klt-zahl"></span>`,
      zeige(b) {
        const z = $(".klt-zahl", S.el), li = $("[data-liste]", S.el);
        if (li) li.hidden = i < 0;
        S.el.classList.toggle("ohne-pfeile", i < 0);
        if (i < 0) {
          b.innerHTML = `<div class="klt-lieder">${gruppen.map(g => `<section><h3>${esc(g)}</h3><div>${L.map((l, k) => l.g === g ? `<button data-lied="${k}">${esc(l.t)}</button>` : "").join("")}</div></section>`).join("")}</div>`;
          if (z) z.textContent = ""; return;
        }
        const l = L[i];
        b.innerHTML = `<div class="klt-lied"><img src="${esc(l.b[s])}" alt="${esc(l.t)}"></div>`;
        if (z) z.textContent = l.b.length > 1 ? `${esc(l.t)} · ${s + 1} / ${l.b.length}` : l.t;
      },
      weiter(b, d = 1) {
        if (i < 0) return;
        const n = s + d;
        if (n >= 0 && n < L[i].b.length) s = n;
        else { const k = i + (d > 0 ? 1 : -1); if (k < 0 || k >= L.length) return; i = k; s = d > 0 ? 0 : L[i].b.length - 1; }
        M.zeige(b);
      },
      klick(ev, b) {
        const l = ev.target.closest("[data-lied]"); if (l) { i = +l.dataset.lied; s = 0; M.zeige(b); return true; }
        if (ev.target.closest("[data-liste]")) { i = -1; M.zeige(b); return true; }
      },
    };
    return M;
  }

  /* ---------- Regenschauer: Bewegungen mit Regenstärke ---------- */
  const TROPFEN = '<svg viewBox="0 0 24 30"><path d="M12 2C17 10 21 14 21 19.5A9 9 0 0 1 3 19.5C3 14 7 10 12 2z" fill="currentColor"/></svg>';
  function regenFolgen() {
    const F = KLFig.F, g = (d, w = 8) => `<path d="${d}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`, ak = d => `<path class="klf-a" d="${d}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    const steh = (beine, zusatz = "") => `<svg class="klf" viewBox="0 0 100 100"><circle cx="50" cy="15" r="8.5" fill="currentColor"/>${g("M50 29V60") + g("M43 35L30 47L39 63") + g("M57 35L70 47L61 63") + g(beine) + ak("M30 62l-8-3M30 70l-8 3M70 62l8-3M70 70l8 3") + zusatz}</svg>`;
    const schulter = `<svg class="klf" viewBox="0 0 100 100"><circle cx="50" cy="15" r="8.5" fill="currentColor"/>${g("M50 29V60") + g("M45 60L43 92M55 60L57 92") + g("M45 40L24 50L38 31", 7) + g("M55 40L76 50L62 31", 7) + ak("M31 27l-6-6M37 23l-3-8M69 27l6-6M63 23l3-8")}</svg>`;
    const klopf = steh("M45 60L43 92M55 60L57 92"), stampf = steh("M45 60L43 92M55 60L66 70L65 84", ak("M56 93h20"));
    const st = [["Es tröpfelt.", "schnipsen", [F.schnipsen]], ["Es regnet.", "auf die Schultern klopfen", [schulter]], ["Es regnet stark.", "auf die Oberschenkel klopfen", [klopf]], ["Es schüttet!", "klopfen und stampfen", [stampf]]];
    const folge = [0, 1, 2, 3, 2, 1, 0];
    return [...folge.map(i => `<div class="klt-regen"><div class="tropfen">${[0, 1, 2, 3].map(k => `<i class="${k <= i ? "an" : ""}">${TROPFEN}</i>`).join("")}</div><div class="bild">${st[i][2].join("")}</div><h2>${st[i][0]}</h2><p>${st[i][1]}</p></div>`),
      `<div class="klt-regen sonne"><div class="tropfen"><i class="so">${SONNE}</i></div><div class="bild">${F.ziel}</div><h2>Die Sonne scheint.</h2><p>Arme hoch</p></div>`];
  }

  /* ---------- Der Reihe nach ---------- */
  const REIHEN = [["Geburtstag", "Januar", "Dezember"], ["Vorname", "A", "Z"], ["Schulweg", "kurz", "lang"], ["Buchstaben im Vornamen", "wenige", "viele"], ["Heute aufgestanden", "früh", "spät"], ["Tag des Geburtstags", "1.", "31."]];
  const reihe = alt => { const r = ohneWdh(REIHEN, alt?.r); return { r, sprich: `${r[0]}. Von ${r[1]} bis ${r[2]}.`, html: `<div class="klt-rufwort reihe">${esc(r[0])}</div><div class="klt-reihe"><b>${esc(r[1])}</b><span>${"<i></i>".repeat(9)}</span><b>${esc(r[2])}</b></div>` }; };

  /* ---------- Platsch! ---------- */
  function platschModus() {
    let n = 1, auf = false;
    const Z = ["", "Ein", "Zwei", "Drei", "Vier", "Fünf", "Sechs", "Sieben", "Acht", "Neun", "Zehn"], B = ["", "zwei", "vier", "sechs", "acht", "zehn", "zwölf", "vierzehn", "sechzehn", "achtzehn", "zwanzig"];
    const M = {
      pfeile: true,
      steuer: () => `<button class="klt-chip" data-vonvorn>Von vorn</button><button class="knopf primaer klt-naechst" data-naechst>${I.weiter}Ein Kind mehr</button>`,
      zeige(b) {
        b.innerHTML = `<div class="klt-platsch"><div class="kinder" style="--n:${n}">${`<i>${KLFig.F.abc.D}</i>`.repeat(n)}</div>
          <div class="vers"><span>${Z[n]} ${n > 1 ? "Kinder" : "Kind"}</span><span>mit <button data-beine class="${auf ? "auf" : ""}">${auf ? B[n] : "?"}</button> Beinen</span><span>${n > 1 ? "springen" : "springt"} ins Wasser</span></div>
          <div class="pl">${"<b>platsch!</b>".repeat(n)}</div></div>`;
      },
      weiter(b, d = 1) { if (n + d < 1 || n + d > 10) return; n += d; auf = false; M.zeige(b); },
      klick(ev, b) { if (ev.target.closest("[data-beine]")) { auf = !auf; M.zeige(b); return true; } if (ev.target.closest("[data-vonvorn]")) { n = 1; auf = false; M.zeige(b); return true; } },
      taste(k, b) { if (k === " ") { if (auf) M.weiter(b); else { auf = true; M.zeige(b); } return true; } },
    };
    return M;
  }

  /* Weitere Werkzeuge stehen in js/kl-tafel-*.js und melden sich hier an: KLTafel.art("name", "Reiter", (e, brett) => modus).
     Ein Modus hat zeige(b) und wahlweise steuer() (HTML der Leiste unten), weiter(b, ±1), lauf(b), stopp(), taste(k, b), klick(ev, b), binden(b), pfeile. */
  const ARTEN = {};
  const art = (name, reiter, bau) => { ARTEN[name] = { reiter, bau }; };

  /* ---------- Reiter je Eintrag ---------- */
  function modi(e) {
    const m = [];
    if (e.kinder?.length) m.push(["Regeln", () => folien([`<h1>${esc(e.titel)}</h1>${regelListe(e)}`], { nummer: false })]);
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
      "regenschauer": ["Regen", () => folien(regenFolgen(), { auto: 8 })],
      "der-reihe-nach": ["Rufer", () => rufer(reihe, { takte: [60, 90, 120], takt: 90, knopf: "Nächste Ordnung" })],
      "platsch": ["Vers", platschModus],
      "zehner": ["Zähler", zehnerModus],
      "liederbuch": ["Lieder", liederModus],
      "dobble": ["Countdown", () => countdownModus("Aufdecken!")],
      "sonnengruss": ["Folge", () => folien(SONNENGRUSS.map(([f, s], i) => `<div class="klt-sg">${KLFig.F[f]}<div><b>${i + 1}</b><span>${esc(s)}</span></div></div>`), { auto: 8 })],
      "kopf-schultern": ["Stufen", () => folien(KSA.map(([t, h]) => `<div class="klt-ksa"><h2>${t}</h2><div>${KSA_BILD.map(([f, x], i) => `<span>${KLFig.F[f]}<em>${x}</em></span>${i < 2 ? "<i>→</i>" : ""}`).join("")}</div><p>${esc(h)}</p></div>`))],
      "karten": e.brett && [e.brett.o.reiter || "Karten", () => kartenModus(e)],
      "phasen": e.brett && [e.brett.o.reiter || "Ablauf", () => phasenModus(e)],
    }[e.tafel] || (ARTEN[e.tafel] && [ARTEN[e.tafel].reiter, () => ARTEN[e.tafel].bau(e, e.brett || { o: {}, g: [] })]);
    if (sonder) m.unshift(sonder);   // das eigene Werkzeug zuerst, die Regeln daneben
    return m;
  }

  /* ---------- Öffnen, Zeichnen, Bedienen ---------- */
  /* opts.in = Container im Tafeltool (js/klasse/aktiv.js) – die einzige Tafelansicht der Aktivierungen. Die Ansicht ist auf den
     ganzen Bildschirm ausgelegt und wird passend verkleinert, damit sie auch in einem Feld der Anordnung stimmt. */
  function oeffne(e, opts = {}) {
    schliesse();
    S.e = e; S.modi = modi(e); S.ein = opts.in || null; if (!S.modi.length || !S.ein) return;
    S.reiter = Math.min(lsGet("reiter." + e.id, 0), S.modi.length - 1);
    const el = S.el = document.createElement("div");
    el.className = `klt w-${e.wirkung} eingebettet`;
    el.innerHTML = `<div class="klt-oben"><button class="klt-titel klt-wechsel" data-wechseln data-tip="Andere Aktivierung wählen">${esc(e.titel)}${ic('<path d="M7 10l5 5 5-5"/>')}</button>
        <nav class="klt-reiter">${S.modi.length > 1 ? S.modi.map(([n], i) => `<button data-reiter="${i}">${n}</button>`).join("") : ""}</nav>
        <button class="klt-k${S.ton ? " an" : ""}" data-ton data-tip="Vorlesen">${I.ton}</button>
</div>
      <div class="klt-buehne"></div>
      <button class="klt-pfeil links" data-zurueck aria-label="Zurück">${I.links}</button><button class="klt-pfeil rechts" data-vor aria-label="Weiter">${I.rechts}</button>
      <div class="klt-unten"></div>`;
    {
      S.ein.append(el);
      const passen = () => { if (!S.el || !S.ein) return; const w = S.ein.clientWidth, h = S.ein.clientHeight; if (!w || !h) return;
        const k = Math.min(w / innerWidth, h / innerHeight); // Zeichenfläche = Feld im Maßstab des Bildschirms: füllt das Feld ganz, Leisten sitzen an seinem Rand
        el.style.width = w / k + "px"; el.style.height = h / k + "px"; el.style.transform = `translate(-50%,-50%) scale(${k})`;
        const z = Math.min(1 / k, 1.9); $$(".klt-oben,.klt-unten,.klt-pfeil", el).forEach(x => x.style.zoom = z); // Bedienung bleibt lesbar, auch im kleinen Feld
        uhrPlatz(); };
      /* die kleine Uhr des Tafeltools (#kwMini) sitzt fest oben links: liegt sie über dem Titel, rückt die obere Leiste so weit wie nötig ein */
      const uhrPlatz = () => {
        const o = $(".klt-oben", el); if (!o) return; o.style.paddingLeft = "";
        const m = document.getElementById("kwMini"); if (!m || m.hidden) return;
        const a = m.getBoundingClientRect(), b = o.getBoundingClientRect(), s = b.width / o.offsetWidth || 1;
        if (a.bottom + 4 > b.top && a.top < b.bottom && a.right + 8 > b.left && a.left < b.right) o.style.paddingLeft = (a.right - b.left + 14) / s + "px";
      };
      S.uhrBeob = new MutationObserver(uhrPlatz);
      const mini = document.getElementById("kwMini"); if (mini) S.uhrBeob.observe(mini, { attributes: true, attributeFilter: ["hidden"], childList: true });
      S.beob = new ResizeObserver(passen); S.beob.observe(S.ein); S.passen = passen; passen();
      el.addEventListener("click", ev => { if (ev.target.closest("[data-wechseln]")) opts.wechseln?.(); });
    }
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
    if (!S.el) return;
    const b = $(".klt-buehne", S.el);
    const r = ev.target.closest("[data-reiter]"); if (r) { reiter(+r.dataset.reiter); return; }
    const tn = ev.target.closest("[data-ton]"); if (tn) { S.ton = !S.ton; lsSet("ton", S.ton); tn.classList.toggle("an", S.ton); if (!S.ton) speechSynthesis?.cancel(); return; }
    if (ev.target.closest("[data-nurhoeren]")) { const v = !lsGet("nurHoeren", false); lsSet("nurHoeren", v); ev.target.closest("[data-nurhoeren]").classList.toggle("an", v); if (v && !S.ton) { S.ton = true; lsSet("ton", true); $("[data-ton]", S.el).classList.add("an"); } return; }
    if (ev.target.closest("[data-aufloesen]")) { $(".klt-befehl", b)?.classList.remove("versteckt"); ev.target.closest("[data-aufloesen]").remove(); return; }
    if (S.aktiv.klick?.(ev, b)) return;
    if (ev.target.closest("[data-lauf]")) { S.aktiv.lauf?.(b); return; }
    if (ev.target.closest("[data-naechst]")) { S.aktiv.weiter?.(b); return; }
    if (ev.target.closest("[data-vor]")) { S.aktiv.weiter?.(b, 1); return; }
    if (ev.target.closest("[data-zurueck]")) { S.aktiv.weiter?.(b, -1); return; }
  }
  function wach() { S.el?.classList.remove("ruhe"); clearTimeout(S.ruheT); S.ruheT = setTimeout(() => { if (!S.el?.querySelector("input:focus,textarea:focus")) S.el?.classList.add("ruhe"); }, 2500); }
  function schliesse() {
    if (!S.el) return;
    S.aktiv?.stopp?.(); speechSynthesis?.cancel?.(); clearTimeout(S.ruheT);
    S.beob?.disconnect(); S.beob = null; S.uhrBeob?.disconnect(); S.uhrBeob = null; S.ein = null;
    S.el.remove(); S.el = null;
  }
  addEventListener("keydown", ev => {
    if (!S.el) return;
    if (ev.target.matches?.("input,textarea,select")) return;
    const b = $(".klt-buehne", S.el);
    /* nur wenn dieses Feld die Tasten hat; Esc gehört dem Tafeltool (zurück zur Seite, von der man kam) */
    const fr = $(".klt-frage", S.el);
    if (fr && (ev.key === "Enter" || ev.key === "Escape")) { ev.preventDefault(); ev.stopImmediatePropagation(); ev.key === "Enter" ? fr.ja() : fr.remove(); return; }
    if (window.KL?.tastenFuer && !KL.tastenFuer("aktiv")) return;
    if (ev.ctrlKey || ev.altKey || ev.metaKey || $(".kw-ov") || $(".kw-pop")) return;
    const tun = f => { ev.preventDefault(); ev.stopImmediatePropagation(); wach(); f(); };
    if (/^[1-9]$/.test(ev.key) && +ev.key <= S.modi.length && S.modi.length > 1) return tun(() => reiter(+ev.key - 1));
    if (ev.key === "ArrowRight" && S.aktiv.pfeile) return tun(() => S.aktiv.weiter?.(b, 1));
    if (ev.key === "ArrowLeft" && S.aktiv.pfeile) return tun(() => S.aktiv.weiter?.(b, -1));
    if (ev.key === " " || ev.key === "Enter") return tun(() => { if (!S.aktiv.taste?.(" ", b)) S.aktiv.weiter?.(b, 1); });
  }, true);
  const neuPassen = () => { if (!S.el) return; S.passen?.(); if (S.aktiv?.groesse) S.aktiv.groesse($(".klt-buehne", S.el)); const f = $(".klt-folie", S.el); if (f) einpassen(f); for (const x of $$(".klt-karte-mitte,.klt-ph-gross,.klt-start-regeln", S.el)) einpassen(x, 16, x.matches(".klt-start-regeln") ? 54 : 88); const a = $(".klt-abc-text", S.el); if (a) einpassen(a, 24, 110); };
  addEventListener("resize", neuPassen);
  document.fonts?.addEventListener?.("loadingdone", neuPassen);   // Schrift kam später: Größe neu bestimmen

  /* Bildkarten (Pferderennen) und Symbole auch außerhalb der Tafel nutzbar */
  window.KLTafel = { oeffne, schliesse, art,
    H: { $, $$, esc, lsGet, lsSet, zufall, ohneWdh, gross, ic, I, S, sprich, einpassen, folien, rufer, frage, schreiben, countdown, zeitText, start, regelListe, bild, kartenModus, phasenModus } };
  window.KLTafel.bereit = Promise.all(["zahlen", "spiele", "bewegung", "klasse"].map(n => new Promise((ok, fehl) => { const x = document.createElement("script"); x.src = `js/kl-tafel-${n}.js`; x.onload = ok; x.onerror = fehl; document.head.append(x); })));
})();
