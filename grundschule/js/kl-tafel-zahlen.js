/* Tafel-Werkzeuge des Klassenlebens: Zahlen und Rechnen (Mister X, Zahlendetektiv, Würfel, Schnellgucken …) und „sortieren“.
   Anmeldung und Hilfen: js/kl-tafel.js (KLTafel.art, KLTafel.H). */
(() => {
  const { $, $$, esc, lsGet, lsSet, zufall, ohneWdh, I, S, sprich, einpassen, frage, countdown } = KLTafel.H, art = KLTafel.art;

  /* ---------- Zahlen: Schreibweise, Zahlwort, Nachbarn ---------- */
  const EINER = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
  const ZEHNER = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
  /* Wortteile mit „|“ dazwischen (Trennstellen für lange Zahlwörter); n von 0 bis 1 000 000 */
  function wortTeile(n) {
    if (n === 1e6) return "eine Million";
    const unter100 = x => x < 20 ? EINER[x] : (x % 10 ? (x % 10 === 1 ? "ein" : EINER[x % 10]) + "und" : "") + ZEHNER[Math.floor(x / 10)];
    const unter1000 = x => [x >= 100 ? (x >= 200 ? EINER[Math.floor(x / 100)] : "ein") + "hundert" : "", x % 100 ? unter100(x % 100) : ""].filter(Boolean).join("|");
    if (!n) return "null";
    const t = Math.floor(n / 1000), r = n % 1000;
    let vor = "";
    if (t) { vor = unter1000(t); if (t % 100 === 1) vor = vor.slice(0, -1); vor += "tausend"; }   // „einundzwanzigtausend“, „einhunderteintausend“
    return [vor, r ? unter1000(r) : ""].filter(Boolean).join("|");
  }
  const zahlwort = n => wortTeile(n).replace(/\|/g, "");
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  /* Nachbarzehner usw.: bei glatten Zahlen der Vorgänger- und der Nachfolgerzehner */
  const nachbarn = (n, s) => n % s ? [Math.floor(n / s) * s, Math.ceil(n / s) * s] : [n - s, n + s];
  const runden = (n, s) => Math.floor((n + s / 2) / s) * s;
  const zahlIn = (von, bis) => von + Math.floor(Math.random() * (bis - von + 1));
  const mischen = l => { l = [...l]; for (let n = l.length - 1; n > 0; n--) { const r = Math.floor(Math.random() * (n + 1)); [l[n], l[r]] = [l[r], l[n]]; } return l; };

  /* ---------- kleine Bausteine ---------- */
  const wahl = (name, werte, an, text = x => x) => `<span class="klt-takte">${werte.map(w => `<button class="klt-chip${w === an ? " an" : ""}" data-${name}="${w}">${text(w)}</button>`).join("")}</span>`;
  const setzen = (name, el) => $$(`[data-${name}]`, S.el).forEach(x => x.classList.toggle("an", x === el));
  const knopf = (attr, text, haupt) => `<button class="${haupt ? "klz-knopf haupt" : "klz-knopf"}" ${attr}>${text}</button>`;
  const hauptKnopf = (attr, text) => `<button class="knopf primaer klt-naechst" ${attr}>${text}</button>`;
  const AUGE = () => KLFig.F.regel.auge;
  /* „Halten und ansehen“: tun(true) beim Drücken, tun(false) beim Loslassen */
  function halte(b, M, sel, tun) {
    b.onpointerdown = ev => {
      if (!ev.target.closest(sel)) return; ev.preventDefault(); tun(true);
      const los = () => { removeEventListener("pointerup", los); removeEventListener("pointercancel", los); if (S.aktiv === M) tun(false); };
      addEventListener("pointerup", los); addEventListener("pointercancel", los);
    };
  }
  /* kleines Eingabefenster (verdeckt tippen möglich) */
  function eingabe(titel, text, feld, fertig) {
    $(".klt-frage", S.el)?.remove();
    const f = document.createElement("div"); f.className = "klt-frage";
    f.innerHTML = `<div class="klt-frage-box klz-eingabe" role="dialog" aria-label="${esc(titel)}"><h3>${esc(titel)}</h3><p>${esc(text)}</p>${feld}<div><button class="klt-chip" data-nein>Abbrechen</button><button class="knopf primaer" data-ja>OK</button></div></div>`;
    const x = $("input,textarea", f);
    f.ja = () => { if (fertig(x.value) !== false) f.remove(); else x.select(); };
    x.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Escape") f.remove(); if (ev.key === "Enter" && x.tagName === "INPUT") { ev.preventDefault(); f.ja(); } };
    f.onclick = ev => { ev.stopPropagation(); if (ev.target.closest("[data-ja]")) f.ja(); else if (ev.target.closest("[data-nein]")) f.remove(); };
    S.el.append(f); x.focus();
  }
  const zahlEingabe = (max, verdeckt, fertig) => eingabe(verdeckt ? "Geheime Zahl eintippen" : "Zahl eintippen", `Eine Zahl von 1 bis ${fmt(max)}.`,
    `<input type="${verdeckt ? "password" : "text"}" inputmode="numeric" autocomplete="off" maxlength="9">`, v => {
      const n = Number(String(v).replace(/[\s.\u202f]/g, "")); if (!Number.isInteger(n) || n < 1 || n > max) return false; fertig(n);
    });
  const RAEUME = [20, 100, 1000, 1000000];
  const raumName = r => r === 1000000 ? "1 Million" : "bis " + fmt(r);

  /* ================= Mister X ================= */
  function misterModus(e) {
    const KEY = "misterx." + e.id;
    const a = lsGet(KEY, {});
    const ZIEL = { 20: 6, 100: 10, 1000: 10, 1000000: 20 };   // mit geschicktem Halbieren gut zu schaffen
    let max = RAEUME.includes(a.max) ? a.max : 100, ziel = [20, 10, 8, 6].includes(a.ziel) ? a.ziel : ZIEL[max];
    let x, n, weg, lo, hi, auf, halten = false, werk = "eins", art = "groesser", verlauf = [];
    const neu = z => { x = z ?? zahlIn(1, max); n = 0; weg = new Set(); lo = 1; hi = max; auf = false; verlauf = []; };
    neu();
    const merken = () => lsSet(KEY, { max, ziel });
    const gross = () => max > 100;
    const G = "Ist die Zahl größer als …?", GE = "Ist die Zahl gerade?", ZW = "Liegt sie zwischen … und …?";
    const FRAGEN = {
      20: [G, GE, ZW], 100: [G, GE, ZW, "Steht vorne eine …?"],
      1000: [G, GE, "Steht an der Zehnerstelle eine …?", "Wird sie beim Runden auf Hunderter zur …?"],
      1000000: [G, GE, "Hat sie mehr als … Stellen?", "Steht an der Tausenderstelle eine …?"],
    };
    const fragen = () => FRAGEN[max].map(f => `<span>${f}</span>`).join("");
    const feld = () => {
      if (!gross()) return `<div class="klz-mx-feld f${max}">${Array.from({ length: max }, (_, i) => i + 1).map(z => `<button data-zelle="${z}" class="${weg.has(z) ? "weg" : ""}${auf && z === x ? " treffer" : ""}">${z}</button>`).join("")}</div>`;
      const p = v => (v - 1) / (max - 1) * 100;
      return `<div class="klz-mx-strahl"><p>Die Zahl liegt zwischen</p><div class="klz-mx-grenzen"><b>${fmt(lo)}</b><span>und</span><b>${fmt(hi)}</b></div>
        <div class="klz-mx-linie"><i style="left:${p(lo)}%;width:${Math.max(.6, p(hi) - p(lo))}%"></i>${auf ? `<em style="left:${p(x)}%"></em>` : ""}</div><div class="klz-mx-enden"><span>1</span><span>${fmt(max)}</span></div></div>`;
    };
    const M = {
      steuer: () => `${wahl("raum", RAEUME, max, raumName)}${wahl("ziel", [6, 8, 10, 20], ziel, z => z + " Fragen")}
        ${gross() ? `<span class="klz-grenze">${wahl("art", ["groesser", "kleiner"], art, v => v === "groesser" ? "größer als" : "kleiner als")}<label class="klt-wort"><input id="klzGrenze" inputmode="numeric" autocomplete="off" maxlength="9" placeholder="Zahl" aria-label="Gefragte Zahl"></label><button class="klt-chip" data-antwort="1">Ja</button><button class="klt-chip" data-antwort="0">Nein</button><button class="klt-chip" data-rueck>Rückgängig</button></span>`
          : `<span class="klz-werk">${wahl("werk", ["eins", "bis", "ab"], werk, v => v === "eins" ? "eine Zahl streichen" : v === "bis" ? "alle bis hier" : "alle ab hier")}<button class="klt-chip" data-weggerade="0">gerade weg</button><button class="klt-chip" data-weggerade="1">ungerade weg</button><button class="klt-chip" data-rueck>Rückgängig</button></span>`}`,
      zeige(b) {
        b.innerHTML = `<div class="klz klz-mx${gross() ? " gross" : ""}">
          <div class="klz-mx-links">
            <div class="klz-mx-karte${auf ? " auf" : ""}">${auf || halten ? `<b${fmt(x).length > 5 ? ' class="lang"' : ""}>${fmt(x)}</b>` : "<b>?</b>"}</div>
            <div class="klz-zeile">${auf ? knopf("data-neuzahl", "Neue Zahl", true) : `<button class="klz-knopf" data-sehen>${AUGE()}Halten</button>${knopf("data-aufdecken", "Aufdecken", true)}`}</div>
            <div class="klz-zeile">${knopf("data-neuzahl", "Zufallszahl")}${knopf("data-tippen", "Eintippen")}</div>
            <div class="klz-mx-punkte">${Array.from({ length: Math.max(ziel, n) }, (_, i) => `<button data-punkt="${i + 1}" class="${i < n ? "an" : ""}${i >= ziel ? " mehr" : ""}" aria-label="${i + 1} Fragen"><i></i></button>`).join("")}</div>
            <div class="klz-mx-stand">${n === 0 ? "Noch keine Frage" : n === 1 ? "1 Frage" : n + " Fragen"}</div>
            ${gross() ? "" : `<div class="klz-mx-fragen">${fragen()}</div>`}
          </div>
          <div class="klz-mx-rechts">${feld()}${gross() ? `<div class="klz-mx-fragen">${fragen()}</div>` : ""}</div></div>`;
      },
      weiter(b) { if (!auf) { n = Math.min(20, n + 1); M.zeige(b); } },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const t = s => ev.target.closest(s); let y;
        const neuZeichnen = () => { $(".klt-unten", S.el).innerHTML = M.steuer(); M.binden(b); M.zeige(b); };
        if ((y = t("[data-raum]"))) { max = +y.dataset.raum; ziel = ZIEL[max]; merken(); neu(); neuZeichnen(); return true; }
        if ((y = t("[data-ziel]"))) { ziel = +y.dataset.ziel; merken(); setzen("ziel", y); M.zeige(b); return true; }
        if ((y = t("[data-werk]"))) { werk = y.dataset.werk; setzen("werk", y); return true; }
        if ((y = t("[data-art]"))) { art = y.dataset.art; setzen("art", y); return true; }
        if ((y = t("[data-zelle]"))) {
          const z = +y.dataset.zelle; verlauf.push([new Set(weg), lo, hi]);
          if (werk === "eins") weg.has(z) ? weg.delete(z) : weg.add(z);
          else for (let i = 1; i <= max; i++) if (werk === "bis" ? i <= z : i >= z) weg.add(i);
          M.zeige(b); return true;
        }
        if ((y = t("[data-weggerade]"))) { verlauf.push([new Set(weg), lo, hi]); for (let i = 1; i <= max; i++) if (i % 2 === +y.dataset.weggerade) weg.add(i); M.zeige(b); return true; }
        if (t("[data-rueck]")) { const v = verlauf.pop(); if (v) { [weg, lo, hi] = v; M.zeige(b); } return true; }
        if ((y = t("[data-antwort]"))) {
          const inp = $("#klzGrenze", S.el), z = Number(inp.value.replace(/[\s.\u202f]/g, "")); if (!inp.value.trim() || !Number.isInteger(z)) { inp.focus(); return true; }
          const ja = y.dataset.antwort === "1"; let l = lo, h = hi;
          if (art === "groesser") { if (ja) l = Math.max(l, z + 1); else h = Math.min(h, z); } else { if (ja) h = Math.min(h, z - 1); else l = Math.max(l, z); }
          if (l > h) { inp.value = ""; inp.placeholder = "passt nicht"; return true; }
          verlauf.push([new Set(weg), lo, hi]); lo = l; hi = h; n = Math.min(20, n + 1); inp.value = ""; inp.placeholder = "Zahl"; M.zeige(b); return true;
        }
        if ((y = t("[data-punkt]"))) { const p = +y.dataset.punkt; n = p === n ? p - 1 : p; M.zeige(b); return true; }
        if (t("[data-aufdecken]")) { auf = true; M.zeige(b); sprich(zahlwort(x)); return true; }
        if (t("[data-neuzahl]")) { neu(); M.zeige(b); return true; }
        if (t("[data-tippen]")) { zahlEingabe(max, true, z => { neu(z); M.zeige(b); }); return true; }
        if (t("[data-sehen]")) return true;
      },
      binden(b) {
        const inp = $("#klzGrenze", S.el);
        if (inp) inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Escape") inp.blur(); };
        halte(b, M, "[data-sehen]", an => { halten = an; M.zeige(b); });
      },
    };
    return M;
  }
  art("mister-x", "Mister X", misterModus);

  /* ================= Zahlendetektiv ================= */
  const STELLEN = [["M", 1000000], ["HT", 100000], ["ZT", 10000], ["T", 1000], ["H", 100], ["Z", 10], ["E", 1]];
  const tafelHtml = n => { const l = STELLEN.filter(([, w]) => w <= Math.max(10, n)); return `<table class="klz-swt"><tr>${l.map(([k]) => `<th class="s${k}">${k}</th>`).join("")}</tr><tr>${l.map(([, w]) => `<td>${Math.floor(n / w) % 10}</td>`).join("")}</tr></table>`; };
  const zerlegung = n => {
    if (n <= 10) return n < 2 ? `${n} + 0` : `${Math.ceil(n / 2)} + ${Math.floor(n / 2)}`;
    const t = STELLEN.map(([, w]) => (Math.floor(n / w) % 10) * w).filter(Boolean);
    return t.length > 1 ? t.map(fmt).join(" + ") : `${fmt(n / 2)} + ${fmt(n / 2)}`;
  };
  function auftraege(n, max) {
    const nb = s => { const [a, b] = nachbarn(n, s); return `<b>${fmt(a)}</b> <span>und</span> <b>${fmt(b)}</b>`; };
    const paar = `<span class="klz-vn"><small>Vorgänger</small><b>${fmt(n - 1)}</b></span><span class="klz-vn"><small>Nachfolger</small><b>${fmt(n + 1)}</b></span>`;
    const bis = s => { const z = nachbarn(n, s)[1]; return n % s ? `<b>${fmt(n)} + ${fmt(z - n)} = ${fmt(z)}</b>` : `${fmt(n)} ist schon ein ${s === 10 ? "Zehner" : s === 100 ? "Hunderter" : "Tausender"}.`; };
    const r = s => `<b>≈ ${fmt(runden(n, s))}</b>`;
    const gerade = n % 2 === 0;
    const warum = max <= 100 ? (gerade ? `${n} = ${n / 2} + ${n / 2}` : `${n} = ${(n - 1) / 2} + ${(n - 1) / 2} + 1`) : `Einerziffer: ${n % 10}`;
    const l = [["Zahlwort", `<b class="klz-wortzahl${zahlwort(n).length > 24 ? " lang" : ""}">${wortTeile(n).replace(/\|/g, "\u00ad").replace(/(und|tausend)/g, "$1\u00ad")}</b>`], ["Stellenwerttafel", tafelHtml(n)], ["Zerlegung", `<b>${zerlegung(n)}</b>`],
      ["Gerade oder ungerade?", `<b>${gerade ? "gerade" : "ungerade"}</b><small>${warum}</small>`], ["Nachbarzahlen", paar]];
    if (max <= 20) l.push(["Das Doppelte", `<b>${n} + ${n} = ${2 * n}</b>`], ["Ergänze bis 20", `<b>${n} + ${20 - n} = 20</b>`]);
    else if (max <= 100) l.push(["Nachbarzehner", nb(10)], ["Runde auf Zehner", r(10)], ["Ergänze bis 100", `<b>${n} + ${100 - n} = 100</b>`]);
    else if (max <= 1000) l.push(["Nachbarzehner", nb(10)], ["Nachbarhunderter", nb(100)], ["Runde auf Zehner", r(10)], ["Runde auf Hunderter", r(100)], ["Bis zum nächsten Hunderter", bis(100)]);
    else l.push(["Nachbarzehner", nb(10)], ["Nachbarhunderter", nb(100)], ["Nachbartausender", nb(1000)], ["Runde auf Hunderter", r(100)], ["Runde auf Tausender", r(1000)], ["Runde auf Zehntausender", r(10000)], ["Bis zum nächsten Tausender", bis(1000)]);
    return l;
  }
  function detektivModus(e) {
    const KEY = "detektiv." + e.id, VON = { 20: 2, 100: 11, 1000: 101, 1000000: 1001 };
    let max = lsGet(KEY, 1000); if (!RAEUME.includes(max)) max = 1000;
    let n = 0, offen = new Set();
    const neu = z => { n = z ?? ohneWdh(Array.from({ length: 30 }, () => zahlIn(VON[max], max - 1)), n); offen = new Set(); };
    neu();
    const M = {
      steuer: () => `${wahl("raum", RAEUME, max, raumName)}<button class="klt-chip" data-tippen>Zahl eintippen</button><button class="klt-chip" data-alle>Alle aufdecken</button>${hauptKnopf("data-neuzahl", "Neue Zahl")}`,
      zeige(b) {
        const l = auftraege(n, max);
        b.innerHTML = `<div class="klz klz-zd"><div class="klz-zd-zahl">${fmt(n)}</div><div class="klz-zd-kacheln k${l.length}">${l.map(([t, h], i) =>
          `<button data-kachel="${i}" class="${offen.has(i) ? "auf" : ""}"><em>${t}</em><div>${offen.has(i) ? h : "<i>?</i>"}</div></button>`).join("")}</div></div>`;
      },
      weiter(b) { const l = auftraege(n, max); const i = l.findIndex((_, k) => !offen.has(k)); if (i < 0) neu(); else offen.add(i); M.zeige(b); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const t = s => ev.target.closest(s); let y;
        if ((y = t("[data-kachel]"))) { const i = +y.dataset.kachel; offen.has(i) ? offen.delete(i) : offen.add(i); M.zeige(b); return true; }
        if ((y = t("[data-raum]"))) { max = +y.dataset.raum; lsSet(KEY, max); setzen("raum", y); neu(); M.zeige(b); return true; }
        if (t("[data-neuzahl]")) { neu(); M.zeige(b); return true; }
        if (t("[data-alle]")) { auftraege(n, max).forEach((_, i) => offen.add(i)); M.zeige(b); return true; }
        if (t("[data-tippen]")) { zahlEingabe(max === 20 ? 20 : max, false, z => { neu(z); M.zeige(b); }); return true; }
      },
    };
    return M;
  }
  art("zahlendetektiv", "Detektiv", detektivModus);

  /* ================= Zahlen würfeln ================= */
  const AUGEN = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const wuerfel = (z, farbe) => `<div class="klz-wuerfel ${farbe}">${Array.from({ length: 9 }, (_, i) => `<i class="${AUGEN[z].includes(i) ? "an" : ""}"></i>`).join("")}</div>`;
  function wuerfelModus(e) {
    const KEY = "wuerfel." + e.id;
    let farbig = lsGet(KEY, true) !== false, w = null, stufe = 0, t = 0;
    const HZE = [["rot", "H", "Hunderter"], ["blau", "Z", "Zehner"], ["gruen", "E", "Einer"]];
    const gross = () => +[...w].sort((a, b) => b - a).join(""), klein = () => +[...w].sort().join("");
    const stufen = () => farbig ? ["Zahl lesen", "Größte und kleinste", "Auch anders"] : ["Größte und kleinste"];
    const loesung = () => {
      const z = +w.join(""), [h, zz, ei] = w;
      let s = "";
      if (farbig) {
        if (stufe >= 1) s += `<div class="klz-wf-zahl"><b>${z}</b><span>${zahlwort(z)}</span></div>`;
        if (stufe >= 2) s += `<div class="klz-wf-paar"><span>größte <b>${gross()}</b></span><span>kleinste <b>${klein()}</b></span></div>`;
        if (stufe >= 3) s += `<div class="klz-wf-auch"><span>${h * 100} + ${zz * 10} + ${ei}</span><span>${h * 10 + zz} Z + ${ei} E</span><span>${h} H + ${zz * 10 + ei} E</span>${h > 1 ? `<span>${h - 1} H + ${zz + 10} Z + ${ei} E</span>` : ""}</div>`;
      } else if (stufe >= 1) s += `<div class="klz-wf-paar gross"><span>größte <b>${gross()}</b></span><span>kleinste <b>${klein()}</b></span></div>`;
      return s;
    };
    const M = {
      steuer: () => `${wahl("farbig", ["1", "0"], farbig ? "1" : "0", v => v === "1" ? "Farbwürfel" : "normale Würfel")}${hauptKnopf("data-wurf", "Würfeln")}`,
      zeige(b, rollt) {
        const z = w || [1, 2, 3];
        b.innerHTML = `<div class="klz klz-wf${rollt ? " rollt" : ""}${w ? "" : " leer"}">
          <div class="klz-wf-tafel">${z.map((v, i) => `<div class="${farbig ? HZE[i][0] : "weiss"}">${farbig ? `<h3><b>${HZE[i][1]}</b> ${HZE[i][2]}</h3>` : ""}${wuerfel(v, farbig ? HZE[i][0] : "weiss")}${farbig ? `<output>${w && !rollt && stufe >= 1 ? v : ""}</output>` : ""}</div>`).join("")}</div>
          <div class="klz-wf-loesung">${w && !rollt ? loesung() || `<p>${farbig ? "Lies die Zahl." : "Bilde die größte und die kleinste Zahl."}</p>` : ""}</div>
          ${w && !rollt && stufe < stufen().length ? knopf("data-zeigen", stufen()[stufe], true) : !w ? knopf("data-wurf", "Würfeln", true) : "<span class=\"klz-platz\"></span>"}</div>`;
      },
      weiter(b) { if (w && !t && stufe < stufen().length) { stufe++; M.zeige(b); } else M.wurf(b); },
      wurf(b) {
        clearInterval(t); let n = 7;
        const roll = () => { w = [zahlIn(1, 6), zahlIn(1, 6), zahlIn(1, 6)]; stufe = 0; if (--n <= 0) { clearInterval(t); t = 0; M.zeige(b); } else M.zeige(b, true); };
        t = setInterval(roll, 90); roll();
      },
      stopp() { clearInterval(t); t = 0; },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const y = ev.target.closest("[data-farbig]");
        if (y) { farbig = y.dataset.farbig === "1"; lsSet(KEY, farbig); setzen("farbig", y); stufe = 0; M.zeige(b); return true; }
        if (ev.target.closest("[data-wurf]")) { M.wurf(b); return true; }
        if (ev.target.closest("[data-zeigen]")) { stufe++; M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("wuerfel-hze", "Würfel", wuerfelModus);

  /* ================= Schnellgucken ================= */
  /* Zahlbilder als SVG: Punktefeld (Zwanziger-/Hunderterfeld) oder Platten, Stangen, Würfel */
  function punktfeld(n, max) {
    const zeilen = max <= 20 ? 2 : 10, pos = i => i * 10 + (i >= 5 ? 6 : 0);
    let s = "";
    for (let y = 0; y < zeilen; y++) for (let x = 0; x < 10; x++) s += `<circle cx="${pos(x) + 5}" cy="${pos(y) + 5}" r="3.9" class="${y * 10 + x < n ? "voll" : "frei"}"/>`;
    return `<svg class="klz-bild" viewBox="-2 -2 110 ${pos(zeilen - 1) + 14}">${s}</svg>`;
  }
  function material(n) {
    const h = Math.floor(n / 100), z = Math.floor(n / 10) % 10, e = n % 10;
    let s = "", x = 0;
    const gitter = (x0, y0, b, ho) => { let p = ""; for (let i = 1; i < b; i++) p += `M${x0 + i * 4} ${y0}v${ho * 4}`; for (let i = 1; i < ho; i++) p += `M${x0} ${y0 + i * 4}h${b * 4}`; return `<rect x="${x0}" y="${y0}" width="${b * 4}" height="${ho * 4}" class="holz"/><path d="${p}" class="fuge"/>`; };
    const hs = Math.min(h, h > 6 ? Math.ceil(h / 2) : 3);   // Platten in höchstens zwei Reihen
    for (let i = 0; i < h; i++) s += gitter((i % hs) * 46, Math.floor(i / hs) * 46, 10, 10);
    x = h ? hs * 46 + 6 : 0;
    for (let i = 0; i < z; i++) s += gitter(x + i * 8 + (i >= 5 ? 5 : 0), 0, 1, 10);
    if (z) x += z * 8 + (z > 5 ? 5 : 0) + 8;
    for (let i = 0; i < e; i++) s += gitter(x + (i >= 5 ? 8 : 0), (i % 5) * 8, 1, 1);
    if (e) x += e > 5 ? 16 : 8;
    const hoch = h > hs ? 86 : 40;
    return `<svg class="klz-bild" viewBox="-2 -2 ${x} ${hoch + 4}">${s}</svg>`;
  }
  function guckModus(e) {
    const KEY = "gucken." + e.id, a = lsGet(KEY, {});
    let max = [20, 100, 1000].includes(a.max) ? a.max : 20, form = a.form === "material" ? "material" : "punkte", sek = [1, 2, 3].includes(a.sek) ? a.sek : 2;
    let n = 0, zustand = "start", t = 0;   // start | achtung | blitz | zu | auf
    const merken = () => lsSet(KEY, { max, form, sek });
    const bild = () => form === "punkte" && max <= 100 ? punktfeld(n, max) : material(n);
    const blitz = (b, neu) => {
      clearTimeout(t);
      if (neu) n = ohneWdh(Array.from({ length: 30 }, () => max === 20 ? zahlIn(3, 20) : max === 100 ? zahlIn(11, 99) : zahlIn(101, 599)), n);
      zustand = "achtung"; M.zeige(b);
      t = setTimeout(() => { zustand = "blitz"; M.zeige(b); t = setTimeout(() => { zustand = "zu"; M.zeige(b); }, sek * 1000); }, 900);
    };
    const M = {
      steuer: () => `${wahl("raum", [20, 100, 1000], max, raumName)}${max <= 100 ? wahl("form", ["punkte", "material"], form, v => v === "punkte" ? "Punkte" : "Stangen und Würfel") : ""}${wahl("sek", [1, 2, 3], sek, v => v + " s")}`,
      zeige(b) {
        const mitte = zustand === "achtung" ? `<div class="klz-sg-achtung">${AUGE()}<b>Schaut genau!</b></div>` : zustand === "blitz" ? bild() : zustand === "zu" ? `<div class="klz-sg-frage">?</div>`
          : zustand === "auf" ? `${bild()}<div class="klz-sg-zahl">${n}</div>` : `<div class="klz-sg-achtung">${AUGE()}<b>Welche Zahl ist das?</b></div>`;
        const unten = zustand === "start" ? knopf("data-neublitz", "Blitz!", true) : zustand === "zu" ? knopf("data-nochmal", "Nochmal zeigen") + knopf("data-auf", "Auflösen", true) : zustand === "auf" ? knopf("data-neublitz", "Nächste Zahl", true) : "";
        b.innerHTML = `<div class="klz klz-sg"><div class="klz-sg-mitte">${mitte}</div><div class="klz-zeile">${unten}</div></div>`;
      },
      weiter(b) { if (zustand === "zu") { zustand = "auf"; M.zeige(b); sprich(zahlwort(n)); } else if (zustand === "start" || zustand === "auf") blitz(b, true); },
      stopp() { clearTimeout(t); if (zustand === "achtung" || zustand === "blitz") zustand = "zu"; },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const q = s => ev.target.closest(s); let y;
        const anders = () => { clearTimeout(t); merken(); zustand = "start"; $(".klt-unten", S.el).innerHTML = M.steuer(); M.zeige(b); };
        if ((y = q("[data-raum]"))) { max = +y.dataset.raum; anders(); return true; }
        if ((y = q("[data-form]"))) { form = y.dataset.form; anders(); return true; }
        if ((y = q("[data-sek]"))) { sek = +y.dataset.sek; merken(); setzen("sek", y); return true; }
        if (q("[data-neublitz]")) { blitz(b, true); return true; }
        if (q("[data-nochmal]")) { blitz(b, false); return true; }
        if (q("[data-auf]")) { M.weiter(b); return true; }
      },
    };
    return M;
  }
  art("schnellgucken", "Blitz", guckModus);

  /* ================= Zählen mit Blubb ================= */
  function blubbModus(e) {
    const KEY = "blubb." + e.id, a = lsGet(KEY, {});
    let typ = a.typ === "ziffer" ? "ziffer" : "reihe", r = a.r >= 2 && a.r <= 10 ? a.r : 3, z = a.z >= 1 && a.z <= 9 ? a.z : 3, bis = 0;
    const blubb = n => typ === "reihe" ? n % r === 0 : String(n).includes(String(z));
    const M = {
      steuer: () => `${wahl("typ", ["reihe", "ziffer"], typ, v => v === "reihe" ? "Reihe" : "Ziffer")}${typ === "reihe" ? wahl("wert", [2, 3, 4, 5, 6, 7, 8, 9, 10], r) : wahl("wert", [1, 2, 3, 4, 5, 6, 7, 8, 9], z)}`,
      zeige(b) {
        const beispiel = Array.from({ length: 12 }, (_, i) => blubb(i + 1) ? "<em>Blubb</em>" : i + 1);
        b.innerHTML = `<div class="klz klz-bl">
          <h2>${typ === "reihe" ? `Blubb bei den Zahlen der <b>${r}er-Reihe</b>` : `Blubb bei jeder Zahl mit einer <b>${z}</b>`}</h2>
          <p class="klz-bl-bsp">${beispiel.map(x => `<span>${x}</span>`).join("")}<span>…</span></p>
          <div class="klz-bl-feld">${Array.from({ length: 50 }, (_, i) => i + 1).map(n => `<button data-zelle="${n}" class="${n <= bis ? "auf" : ""}${n <= bis && blubb(n) ? " blubb" : ""}">${n <= bis ? (blubb(n) ? `<small>${n}</small>Blubb` : n) : ""}</button>`).join("")}</div>
          <div class="klz-zeile">${knopf("data-eins", "Nächste Zahl prüfen", true)}${knopf("data-allezeigen", bis >= 50 ? "Verdecken" : "Alle zeigen")}${bis && bis < 50 ? knopf("data-zu", "Von vorn") : ""}</div></div>`;
      },
      weiter(b) { bis = bis >= 50 ? 0 : bis + 1; M.zeige(b); if (bis) sprich(blubb(bis) ? "Blubb" : String(bis)); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const q = s => ev.target.closest(s); let y;
        const merken = () => lsSet(KEY, { typ, r, z });
        if ((y = q("[data-typ]"))) { typ = y.dataset.typ; bis = 0; merken(); $(".klt-unten", S.el).innerHTML = M.steuer(); M.zeige(b); return true; }
        if ((y = q("[data-wert]"))) { if (typ === "reihe") r = +y.dataset.wert; else z = +y.dataset.wert; bis = 0; merken(); setzen("wert", y); M.zeige(b); return true; }
        if ((y = q("[data-zelle]"))) { const n = +y.dataset.zelle; bis = bis === n ? n - 1 : n; M.zeige(b); return true; }
        if (q("[data-eins]")) { M.weiter(b); return true; }
        if (q("[data-allezeigen]")) { bis = bis >= 50 ? 0 : 50; M.zeige(b); return true; }
        if (q("[data-zu]")) { bis = 0; M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("blubb", "Blubb", blubbModus);

  /* ================= Fliegenklatschen ================= */
  const teiler = n => Array.from({ length: n }, (_, i) => i + 1).filter(a => n % a === 0 && a > 1 && a < n);
  /* Aufgabe mit dem Ergebnis r; zehner = Ergebnisse 10, 20 … 100 */
  function aufgabeZu(r, op, zehner) {
    const u = zehner ? 10 : 1, k = r / u;
    if (op === "gemischt") op = zufall(["plus", "minus", "mal", "geteilt"]);
    if (op === "mal") {
      if (zehner) { const f = k === 1 ? [1] : [...teiler(k), 1]; const a = zufall(f); return `${a} · ${fmt(r / a)}`; }
      const f = teiler(r); if (!f.length) return aufgabeZu(r, "geteilt", zehner); const a = zufall(f); return `${a} · ${r / a}`;
    }
    if (op === "geteilt") { const d = zahlIn(2, 9); return `${fmt(r * d)} : ${d}`; }
    if (op === "plus") { if (k < 2) return aufgabeZu(r, "minus", zehner); const a = zahlIn(1, k - 1) * u; return `${a} + ${r - a}`; }
    const b = zahlIn(1, 10) * u; return `${r + b} − ${b}`;
  }
  function klatschModus(e) {
    const KEY = "klatschen." + e.id, a = lsGet(KEY, {});
    let op = ["gemischt", "plus", "minus", "mal", "geteilt"].includes(a.op) ? a.op : "gemischt", zehner = a.zehner === true, hoeren = a.hoeren === true;
    let punkte = Array.isArray(a.punkte) ? a.punkte : [0, 0], ziel = 0, text = "", geloest = false, daneben = 0, lage = [];
    const merken = () => lsSet(KEY, { op, zehner, hoeren, punkte });
    const werte = () => Array.from({ length: 10 }, (_, i) => (i + 1) * (zehner ? 10 : 1));
    /* zehn Karten locker verstreut: feste Plätze in einem Raster, leicht verrückt und gedreht */
    const streuen = () => { const hoch = innerHeight > innerWidth, sp = hoch ? 3 : 4, ze = hoch ? 4 : 3, plaetze = mischen(Array.from({ length: sp * ze }, (_, i) => i)).slice(0, 10);
      lage = plaetze.map(p => ({ x: (p % sp + .5) / sp * 100 + (Math.random() - .5) * 5, y: (Math.floor(p / sp) + .5) / ze * 100 + (Math.random() - .5) * 6, d: (Math.random() - .5) * 18 })); };
    streuen();
    const M = {
      steuer: () => `${wahl("op", ["gemischt", "plus", "minus", "mal", "geteilt"], op, v => ({ gemischt: "gemischt", plus: "+", minus: "−", mal: "·", geteilt: ":" })[v])}${wahl("zehner", ["0", "1"], zehner ? "1" : "0", v => v === "1" ? "10 bis 100" : "1 bis 10")}
        <button class="klt-chip${hoeren ? " an" : ""}" data-hoeren data-tip="Aufgabe nur vorlesen, nicht zeigen">nur hören</button><button class="klt-chip" data-neumischen>Karten mischen</button><button class="klt-chip" data-null>Punkte löschen</button>`,
      zeige(b) {
        b.innerHTML = `<div class="klz klz-fk">
          <div class="klz-fk-oben"><button class="klz-fk-team t0" data-team="0"><span>Team Rot</span><b>${punkte[0]}</b></button>
            <div class="klz-fk-aufgabe">${!ziel ? knopf("data-aufgabe", "Erste Aufgabe", true) : `<b>${hoeren && !geloest ? "…" : text}${geloest ? ` = ${ziel}` : ""}</b>${knopf("data-aufgabe", "Nächste Aufgabe", geloest)}`}</div>
            <button class="klz-fk-team t1" data-team="1"><span>Team Blau</span><b>${punkte[1]}</b></button></div>
          <div class="klz-fk-feld">${werte().map((w, i) => `<button data-karte="${w}" class="${geloest && w === ziel ? "richtig" : ""}${w === daneben ? " falsch" : ""}" style="left:${lage[i].x}%;top:${lage[i].y}%;--d:${lage[i].d}deg">${w}</button>`).join("")}</div></div>`;
      },
      weiter(b) {
        ziel = ohneWdh(werte(), ziel); text = aufgabeZu(ziel, op, zehner); geloest = false; daneben = 0; M.zeige(b);
        const s = text.replace("·", "mal").replace(":", "geteilt durch").replace("−", "minus");
        if (hoeren && window.speechSynthesis) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = "de-DE"; u.rate = .85; speechSynthesis.speak(u); } else sprich(s);
      },
      stopp() { window.speechSynthesis?.cancel(); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const q = s => ev.target.closest(s); let y;
        if ((y = q("[data-karte]"))) { if (!ziel) return true; const w = +y.dataset.karte; if (w === ziel) { geloest = true; daneben = 0; } else daneben = w; M.zeige(b); return true; }
        if ((y = q("[data-team]"))) { punkte[+y.dataset.team]++; merken(); M.zeige(b); return true; }
        if (q("[data-aufgabe]")) { M.weiter(b); return true; }
        if ((y = q("[data-op]"))) { op = y.dataset.op; merken(); setzen("op", y); return true; }
        if ((y = q("[data-zehner]"))) { zehner = y.dataset.zehner === "1"; merken(); setzen("zehner", y); ziel = 0; geloest = false; daneben = 0; M.zeige(b); return true; }
        if ((y = q("[data-hoeren]"))) { hoeren = !hoeren; merken(); y.classList.toggle("an", hoeren); M.zeige(b); return true; }
        if (q("[data-neumischen]")) { streuen(); M.zeige(b); return true; }
        if (q("[data-null]")) { punkte = [0, 0]; merken(); M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("klatschen-zahlen", "Zahlenkarten", klatschModus);

  /* ================= Klammerkarten: fünf nummerierte Antworten =================
     Karten: „Frage | richtige Antwort | falsch | falsch | falsch | falsch“ – die Reihenfolge wird beim Zeigen gemischt. */
  function klammerModus(e, brett) {
    const KEY = "klammer." + e.id;
    const eigene = () => lsGet("eigen." + e.id, []).map(z => ({ t: String(z).split("|").map(x => x.trim()).filter(Boolean) })).filter(k => k.t.length >= 3);
    const gruppen = () => [...brett.g, ...(eigene().length ? [{ n: "Eigene", k: eigene() }] : [])];
    let g = lsGet(KEY, ""), stapel = [], i = -1, felder = [], auf = false;
    const gruppe = () => gruppen().find(x => x.n === g) || gruppen()[0];
    const neuerStapel = () => { stapel = mischen(gruppe()?.k || []); i = -1; };
    const chips = () => wahl("gruppe", gruppen().map(x => x.n), gruppe()?.n, esc);
    neuerStapel();
    const M = {
      pfeile: true,
      steuer: () => `<span class="klz-stufen">${chips()}</span><button class="klt-k" data-eigene data-tip="Eigene Fragen schreiben">${I.stift}</button><span class="klt-zahl"></span>${hauptKnopf("data-naechst", I.weiter + "Nächste Frage")}`,
      zeige(b) {
        const z = $(".klt-zahl", S.el);
        if (i < 0) { b.innerHTML = `<div class="klz klz-kk"><h2>Steck deine Klammer auf die Antwort.</h2><div class="klz-kk-felder leer">${[1, 2, 3, 4, 5].map(n => `<div class="f${n}"><b>${n}</b></div>`).join("")}</div>${knopf("data-naechst", "Erste Frage", true)}</div>`; if (z) z.textContent = ""; return; }
        b.innerHTML = `<div class="klz klz-kk"><h2>${esc(stapel[i].t[0])}</h2><div class="klz-kk-felder">${felder.map((f, k) => `<div class="f${k + 1}${auf ? (f[1] ? " richtig" : " aus") : ""}"><b>${k + 1}</b><span>${esc(f[0])}</span></div>`).join("")}</div>
          ${knopf(auf ? "data-naechst" : "data-auf", auf ? "Nächste Frage" : "Auflösen", true)}</div>`;
        if (z) z.textContent = `${i + 1} / ${stapel.length}`;
      },
      weiter(b, d = 1) {
        if (d < 0) { if (i <= 0) return; i--; } else { if (i + 1 >= stapel.length) neuerStapel(); i++; }
        const t = stapel[i]?.t; if (!t) { i = -1; return M.zeige(b); }
        const antworten = t.slice(1, 6).map((x, k) => [x, k === 0]);
        /* reine Zahlen der Größe nach ordnen, sonst mischen */
        felder = antworten.every(x => /^\d+$/.test(x[0])) ? antworten.sort((a, b) => a[0] - b[0]) : mischen(antworten);
        auf = false; M.zeige(b); sprich(t[0]);
      },
      taste(k, b) { if (i >= 0 && !auf) { auf = true; M.zeige(b); } else M.weiter(b); return true; },
      klick(ev, b) {
        const q = s => ev.target.closest(s); let y;
        if (q("[data-auf]")) { auf = true; M.zeige(b); return true; }
        if ((y = q("[data-gruppe]"))) { g = y.dataset.gruppe; lsSet(KEY, g); setzen("gruppe", y); neuerStapel(); M.zeige(b); return true; }
        if (q("[data-eigene]")) {
          eingabe("Eigene Fragen", "Eine Zeile je Frage: Frage | richtige Antwort | falsche Antworten (bis zu vier). Die Plätze werden gemischt.",
            `<textarea rows="8" spellcheck="false" placeholder="Wie viele Ecken hat ein Würfel? | 8 | 6 | 12 | 4 | 10">${esc(lsGet("eigen." + e.id, []).join("\n"))}</textarea>`,
            v => { lsSet("eigen." + e.id, v.split("\n").map(x => x.trim()).filter(Boolean).slice(0, 200)); g = eigene().length ? "Eigene" : ""; lsSet(KEY, g); $(".klz-stufen", S.el).innerHTML = chips(); neuerStapel(); M.zeige(b); });
          return true;
        }
      },
    };
    return M;
  }
  art("klammerkarten", "Fragen", klammerModus);

  /* ================= Zahlen mit dem Körper ================= */
  const KOERPER = [["T", "Tausender", "hüpfen", () => KLFig.F.abc.D], ["H", "Hunderter", "klatschen", () => KLFig.F.klatschen], ["Z", "Zehner", "stampfen", () => KLFig.F.abc.Q], ["E", "Einer", "schnipsen", () => KLFig.F.schnipsen]];
  function koerperModus(e) {
    const KEY = "koerper." + e.id;
    let max = lsGet(KEY, 100); if (![100, 1000, 10000].includes(max)) max = 100;
    let n = 0, auf = false, halten = false;
    const stellen = () => String(max).length - 1;
    const neu = () => {
      const l = stellen();
      do n = +Array.from({ length: l }, (_, i) => i && Math.random() < .08 ? 0 : zahlIn(1, max === 100 ? 9 : 6)).join(""); while (String(n).length !== l);
      auf = false;
    };
    const M = {
      steuer: () => `${wahl("raum", [100, 1000, 10000], max, raumName)}`,
      zeige(b) {
        const l = KOERPER.slice(4 - stellen()), z = String(n).split("");
        b.innerHTML = `<div class="klz klz-kp">
          <div class="klz-kp-reihe">${l.map(([k, name, tun, bild], i) => `<div class="s${k}"><h3>${name}</h3>${bild()}<p>${tun}</p><output>${auf ? z[i] : ""}</output></div>`).join("")}</div>
          <div class="klz-kp-zahl">${!n ? "" : auf ? `<b>${fmt(n)}</b><span>${zahlwort(n)}</span>` : halten ? `<b class="geheim">${fmt(n)}</b>` : "<b>?</b>"}</div>
          <div class="klz-zeile">${n && !auf ? `<button class="klz-knopf" data-sehen>${AUGE()}Halten: Zahl ansehen</button>${knopf("data-auf", "Aufdecken", true)}${knopf("data-neu", "Andere Zahl")}` : knopf("data-neu", n ? "Nächste Zahl" : "Geheime Zahl ziehen", true)}</div></div>`;
      },
      weiter(b) { if (n && !auf) { auf = true; M.zeige(b); sprich(zahlwort(n)); } else { neu(); M.zeige(b); } },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const q = s => ev.target.closest(s); let y;
        if ((y = q("[data-raum]"))) { max = +y.dataset.raum; lsSet(KEY, max); setzen("raum", y); n = 0; auf = false; M.zeige(b); return true; }
        if (q("[data-auf]")) { M.weiter(b); return true; }
        if (q("[data-neu]")) { neu(); M.zeige(b); return true; }
        if (q("[data-sehen]")) return true;
      },
      binden(b) { halte(b, M, "[data-sehen]", an => { halten = an; M.zeige(b); }); },
    };
    return M;
  }
  art("koerperzahl", "Bewegungen", koerperModus);

  /* ================= ABC-Methode: das Alphabet als Sammelraster ================= */
  const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  function rasterModus(e) {
    const KEY = "raster." + e.id, a = lsGet(KEY, {});
    let thema = typeof a.thema === "string" ? a.thema : "", w = a.w && typeof a.w === "object" ? a.w : {}, an = "", uhr = null;
    const merken = () => lsSet(KEY, { thema, w });
    const inhalt = k => `<b>${k}</b><span>${esc(w[k] || "")}</span>`;
    const M = {
      steuer: () => `<label class="klt-wort klz-abc-feld" hidden><span id="klzBuchst">A</span><input id="klzAbc" maxlength="28" autocomplete="off" spellcheck="false"></label>
        <button class="klt-chip" data-uhr>${I.uhr}8 Min.</button><button class="klt-chip" data-leeren>Leeren</button>`,
      zeige(b) {
        b.innerHTML = `<div class="klz klz-abc"><label class="klz-thema"><span>Thema</span><input id="klzThema" value="${esc(thema)}" maxlength="40" autocomplete="off" placeholder="antippen und schreiben"></label>
          <div class="klz-abc-raster">${ABC.map(k => `<button data-buchstabe="${k}" class="${k === an ? "an" : ""}">${inhalt(k)}</button>`).join("")}</div><div class="klt-uhr"${uhr ? "" : " hidden"}></div></div>`;
        uhr?.malen($(".klt-uhr", b));
        const t = $("#klzThema", b); t.oninput = () => { thema = t.value; merken(); }; t.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Enter" || ev.key === "Escape") t.blur(); };
      },
      waehle(b, k) {
        an = k; $$("[data-buchstabe]", b).forEach(x => x.classList.toggle("an", x.dataset.buchstabe === k));
        const f = $(".klz-abc-feld", S.el), inp = $("#klzAbc", S.el); f.hidden = !k; if (!k) return;
        $("#klzBuchst", S.el).textContent = k; inp.value = w[k] || ""; inp.focus(); inp.select();
      },
      stopp() { uhr?.stopp(); },
      taste() { return true; },
      klick(ev, b) {
        const q = s => ev.target.closest(s); let y;
        if ((y = q("[data-buchstabe]"))) { M.waehle(b, y.dataset.buchstabe); return true; }
        if (q(".klz-thema,.klz-abc-feld")) return true;
        if (q("[data-uhr]")) { uhr?.stopp(); uhr = countdown(8 * 60); uhr.start($(".klt-uhr", b)); return true; }
        if (q("[data-leeren]")) { frage("Alles leeren?", "Thema und Wörter werden gelöscht.", "Leeren", () => { thema = ""; w = {}; merken(); M.waehle(b, ""); M.zeige(b); }); return true; }
      },
      binden(b) {
        const inp = $("#klzAbc", S.el);
        inp.oninput = () => { if (!an) return; w[an] = inp.value; merken(); const x = $(`[data-buchstabe="${an}"]`, b); if (x) x.innerHTML = inhalt(an); };
        inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Enter") { ev.preventDefault(); M.waehle(b, ABC[(ABC.indexOf(an) + 1) % 26]); } if (ev.key === "Escape") { inp.blur(); M.waehle(b, ""); } };
      },
    };
    return M;
  }
  art("abc-raster", "ABC", rasterModus);

  /* ================= Vier Ecken: Plan des Raumes ================= */
  function eckenModus(e, brett) {
    const KEY = "ecken." + e.id;
    let thema = lsGet(KEY, "");
    const E = brett.g.flatMap(g => g.k).slice(0, 4);
    return {
      zeige(b) {
        b.innerHTML = `<div class="klz klz-ve">${E.map((k, i) => `<div class="e${i + 1}"><b>${i + 1}</b><p>${esc(k.t[0])}</p></div>`).join("")}
          <label class="klz-thema"><span>Unser Thema</span><textarea rows="2" maxlength="60" placeholder="antippen">${esc(thema)}</textarea></label></div>`;
        const t = $("textarea", b); t.oninput = () => { thema = t.value; lsSet(KEY, thema); }; t.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Escape" || ev.key === "Enter") { ev.preventDefault(); t.blur(); } };
      },
      taste() { return true; },
    };
  }
  art("vier-ecken", "Raumplan", eckenModus);

  /* ================= Kartenmemory: Begriffe nacheinander zeigen, dann aus dem Kopf aufschreiben ================= */
  function memoModus(e, brett) {
    const KEY = "memo." + e.id, a = lsGet(KEY, {});
    let th = Math.max(0, brett.g.findIndex(g => g.n === a.th)), anz = [10, 15, 20].includes(a.anz) ? a.anz : 15, sek = [3, 5, 8].includes(a.sek) ? a.sek : 3, wie = ["sehen", "hoeren", "beides"].includes(a.wie) ? a.wie : "sehen";
    let liste = [], schon = new Set(), i = -1, zustand = "start", pause = false, t = 0, halten = false, uhr = null, gehabt = new Set();
    const merken = () => lsSet(KEY, { th: brett.g[th]?.n, anz, sek, wie });
    const eigene = () => lsGet("eigen." + e.id, []).filter(x => String(x).trim());
    const themen = () => [...brett.g.map(g => [g.n, g.k.map(k => k.t[0])]), ...(eigene().length ? [["Eigene", eigene()]] : [])];
    const lies = w => { if (wie !== "sehen" && window.speechSynthesis) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = "de-DE"; u.rate = .85; speechSynthesis.speak(u); } };
    const schritt = b => {
      clearTimeout(t); i++;
      if (i >= liste.length) { zustand = "schreiben"; M.zeige(b); return; }
      M.zeige(b); lies(liste[i]); t = setTimeout(() => schritt(b), sek * 1000);
    };
    const leiste = b => { $(".klt-unten", S.el).innerHTML = M.steuer(); $(".klt-unten", S.el).hidden = zustand !== "start"; };
    const M = {
      steuer: () => zustand === "start" ? `${wahl("anz", [10, 15, 20], anz, v => v + " Wörter")}${wahl("sek", [3, 5, 8], sek, v => v + " s je Wort")}${wahl("wie", ["sehen", "hoeren", "beides"], wie, v => ({ sehen: "sehen", hoeren: "nur hören", beides: "sehen und hören" })[v])}<button class="klt-k" data-eigene data-tip="Eigene Wörter schreiben">${I.stift}</button>` : "",
      zeige(b) {
        const T = themen(); th = Math.min(th, T.length - 1);
        let h;
        if (zustand === "start") h = `<h2>Merk dir so viele Wörter wie möglich.</h2><div class="klz-km-themen">${T.map(([n], k) => `<button data-thema="${k}" class="${k === th ? "an" : ""}">${esc(n)}</button>`).join("")}</div>${knopf("data-los", "Start", true)}`;
        else if (zustand === "zeigen") h = `<div class="klz-km-wort">${wie === "hoeren" && !halten ? `<span class="klz-km-ohr">${KLFig.F.regel.ohr}</span>` : `<b>${esc(liste[i])}</b>`}</div>
          <div class="klz-km-punkte">${liste.map((_, k) => `<i class="${k <= i ? "an" : ""}"></i>`).join("")}</div>
          <div class="klz-zeile">${wie === "hoeren" ? `<button class="klz-knopf" data-sehen>${AUGE()}Halten (zum Vorlesen)</button>` : ""}${knopf("data-pause", pause ? "Weiter" : "Pause", pause)}${knopf("data-ende", "Abbrechen")}</div>`;
        else if (zustand === "schreiben") h = `<h2>Schreib alle Wörter auf,<br>die du noch weißt.</h2><div class="klt-uhr"${uhr ? "" : " hidden"}></div><div class="klz-zeile">${knopf("data-uhr", "3 Minuten")}${knopf("data-zeigen", "Alle Wörter zeigen", true)}</div>`;
        else h = `<h2>Welche hattet ihr?<small>${gehabt.size} von ${liste.length} abgehakt</small></h2><div class="klz-km-alle">${liste.map((w, k) => `<button data-hatte="${k}" class="${gehabt.has(k) ? "an" : ""}">${esc(w)}</button>`).join("")}</div>${knopf("data-ende", "Neue Runde")}`;
        b.innerHTML = `<div class="klz klz-km">${h}</div>`;
        uhr?.malen($(".klt-uhr", b));
      },
      weiter(b) {
        if (zustand === "start") { const alle = themen()[th]?.[1] || []; let frei = alle.filter(w => !schon.has(w)); if (frei.length < Math.min(anz, alle.length)) { alle.forEach(w => schon.delete(w)); frei = alle; }
          liste = mischen(frei).slice(0, anz); liste.forEach(w => schon.add(w)); if (!liste.length) return; zustand = "zeigen"; pause = false; i = -1; gehabt = new Set(); leiste(b); schritt(b); }
        else if (zustand === "zeigen") { pause = false; schritt(b); }
        else if (zustand === "schreiben") { uhr?.stopp(); uhr = null; zustand = "alle"; M.zeige(b); }
      },
      stopp() { clearTimeout(t); uhr?.stopp(); window.speechSynthesis?.cancel(); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const q = s => ev.target.closest(s); let y;
        if ((y = q("[data-thema]"))) { th = +y.dataset.thema; merken(); M.zeige(b); return true; }
        if ((y = q("[data-anz]"))) { anz = +y.dataset.anz; merken(); setzen("anz", y); return true; }
        if ((y = q("[data-sek]"))) { sek = +y.dataset.sek; merken(); setzen("sek", y); return true; }
        if ((y = q("[data-wie]"))) { wie = y.dataset.wie; merken(); setzen("wie", y); return true; }
        if ((y = q("[data-hatte]"))) { const k = +y.dataset.hatte; gehabt.has(k) ? gehabt.delete(k) : gehabt.add(k); M.zeige(b); return true; }
        if (q("[data-los]") || q("[data-zeigen]")) { M.weiter(b); return true; }
        if (q("[data-pause]")) { pause = !pause; clearTimeout(t); if (!pause) t = setTimeout(() => schritt(b), 1200); M.zeige(b); return true; }
        if (q("[data-ende]")) { clearTimeout(t); uhr?.stopp(); uhr = null; zustand = "start"; leiste(b); M.zeige(b); return true; }
        if (q("[data-uhr]")) { uhr?.stopp(); uhr = countdown(180); uhr.start($(".klt-uhr", b)); return true; }
        if (q("[data-sehen]")) return true;
        if (q("[data-eigene]")) { eingabe("Eigene Wörter", "Ein Wort je Zeile, mindestens zehn.", `<textarea rows="10" spellcheck="false">${esc(eigene().join("\n"))}</textarea>`, v => { lsSet("eigen." + e.id, v.split("\n").map(x => x.trim()).filter(Boolean).slice(0, 40)); th = eigene().length ? themen().length - 1 : 0; M.zeige(b); }); return true; }
      },
      binden(b) { halte(b, M, "[data-sehen]", an => { halten = an; M.zeige(b); }); },
    };
    return M;
  }
  art("kartenmemory", "Memory", memoModus);

  /* ================= Welches Wort passt nicht? =================
     Karten: „Wort | Wort | Wort | Wort | Begründung | Begründung …“, jede Begründung beginnt mit dem Wort, das nicht passt: „HOSE: …“. */
  function ausreisserModus(e, brett) {
    const KEY = "ausreisser." + e.id;
    let g = lsGet(KEY, ""), stapel = [], i = -1, worte = [], an = new Set(), auf = false;
    const gruppe = () => brett.g.find(x => x.n === g) || brett.g[0];
    const neuerStapel = () => { stapel = mischen(gruppe()?.k || []); i = -1; };
    neuerStapel();
    const M = {
      pfeile: true,
      steuer: () => `${brett.g.length > 1 ? wahl("gruppe", brett.g.map(x => x.n), gruppe().n, esc) : ""}<span class="klt-zahl"></span>${hauptKnopf("data-naechst", I.weiter + "Nächste Wörter")}`,
      zeige(b) {
        if (i < 0) M.ziehe(1);
        const z = $(".klt-zahl", S.el), k = stapel[i]; if (!k) return;
        b.innerHTML = `<div class="klz klz-ar"><h2>Welches Wort passt <b>nicht</b>?</h2><div class="klz-ar-worte" style="--n:${Math.max(5, ...worte.map(w => w.length))}">${worte.map(w => `<button data-wort="${esc(w)}" class="${an.has(w) ? "an" : ""}">${esc(w)}</button>`).join("")}</div>
          ${auf ? `<ul>${k.t.slice(4).map(x => { const [w, ...r] = x.split(":"); return `<li><b>${esc(w)}</b> ${esc(r.join(":").trim())}</li>`; }).join("")}</ul>` : knopf("data-auf", "Mögliche Lösungen")}</div>`;
        if (z) z.textContent = `${i + 1} / ${stapel.length}`;
      },
      ziehe(d) {
        if (d < 0) { if (i <= 0) return false; i--; } else { if (i + 1 >= stapel.length) neuerStapel(); i++; }
        worte = mischen(stapel[i]?.t.slice(0, 4) || []); an = new Set(); auf = false; return true;
      },
      weiter(b, d = 1) { if (M.ziehe(d)) M.zeige(b); },
      taste(k, b) { if (!auf) { auf = true; M.zeige(b); } else M.weiter(b); return true; },
      klick(ev, b) {
        const q = s => ev.target.closest(s); let y;
        if ((y = q("[data-wort]"))) { const w = y.dataset.wort; an.has(w) ? an.delete(w) : an.add(w); M.zeige(b); return true; }
        if (q("[data-auf]")) { auf = true; M.zeige(b); return true; }
        if ((y = q("[data-gruppe]"))) { g = y.dataset.gruppe; lsSet(KEY, g); setzen("gruppe", y); neuerStapel(); M.zeige(b); return true; }
      },
    };
    return M;
  }
  art("ausreisser", "Wörter", ausreisserModus);

  /* ================= Kartenquiz: zwei Gruppen, je ein ausgelostes Kind ================= */
  function quizModus(e, brett) {
    const KEY = "quiz." + e.id, a = lsGet(KEY, {});
    const kinder = () => { const l = window.KL?.anwesend?.() || window.KL?.klasse?.()?.kinder || []; return l.filter(k => k?.name); };
    let jeGruppe = a.je >= 4 && a.je <= 18 ? a.je : 12, punkte = Array.isArray(a.punkte) ? a.punkte : [0, 0];
    let g = a.g || "", fragen = [], f = -1, namen = null, stapel = [[], []], gezogen = null, zustand = "frage", halten = false, t = 0, rest = 0;
    const gruppe = () => brett.g.find(x => x.n === g) || brett.g[0];
    const neueFragen = () => { fragen = mischen(gruppe()?.k || []); f = -1; };
    /* zwei Losgruppen: aus der Klasse (abwechselnd verteilt) oder Nummern 1 bis n */
    const gruppenBilden = () => {
      const k = kinder();
      if (k.length >= 4) { const gemischt = mischen(k.map(x => x.name)); namen = [gemischt.filter((_, i) => i % 2 === 0), gemischt.filter((_, i) => i % 2 === 1)].map(l => l.sort((x, y) => x.localeCompare(y, "de"))); }
      else namen = null;
      stapel = [[], []]; gezogen = null;
    };
    const ziehen = s => { if (!stapel[s].length) stapel[s] = mischen(namen ? namen[s] : Array.from({ length: jeGruppe }, (_, i) => "Nummer " + (i + 1))); return stapel[s].pop(); };
    const merken = () => lsSet(KEY, { je: jeGruppe, punkte, g: gruppe()?.n });
    neueFragen(); gruppenBilden();
    let eigen = false;   // Frage, die die Lehrkraft selbst stellt
    const neueRunde = (b, selbst) => {
      clearInterval(t); eigen = !!selbst; if (!eigen) { if (f + 1 >= fragen.length) neueFragen(); f++; }
      gezogen = [ziehen(0), ziehen(1)]; zustand = "denken"; rest = 5; M.zeige(b); if (!eigen) sprich(fragen[f]?.t[0]);
      t = setInterval(() => { rest--; if (rest <= 0) clearInterval(t); M.zeige(b); }, 1000);
    };
    const M = {
      steuer: () => `${brett.g.length > 1 ? wahl("gruppe", brett.g.map(x => x.n), gruppe().n, esc) : ""}
        ${namen ? `<button class="klt-chip" data-gruppen>Wer sitzt wo?</button>` : `<span class="klt-takte"><button class="klt-chip" data-je="-1" aria-label="weniger">${I.minus}</button><span class="klt-zahl">${jeGruppe} je Gruppe</span><button class="klt-chip" data-je="1" aria-label="mehr">${I.plus}</button></span>`}
        <button class="klt-chip" data-eigenefrage>Eigene Frage stellen</button><button class="klt-chip" data-null>Punkte löschen</button>`,
      zeige(b) {
        if (zustand === "gruppen") { b.innerHTML = `<div class="klz klz-kq"><div class="klz-kq-gruppen">${namen.map((l, s) => `<section class="t${s}"><h3>${s ? "Rechts" : "Links"}</h3><p>${l.map(n => `<span>${esc(n)}</span>`).join("")}</p></section>`).join("")}</div>${knopf("data-zurueckquiz", "Weiter zum Quiz", true)}</div>`; return; }
        const k = eigen ? null : fragen[f], auf = zustand === "auf", lauf = zustand === "denken";
        const team = s => `<div class="klz-kq-team t${s}"><h3>${s ? "Rechts" : "Links"}<b>${punkte[s]}</b></h3><div class="klz-kq-karte${auf ? " auf" : ""}">${auf ? esc(gezogen?.[s] || "") : "?"}</div>${auf ? knopf(`data-punkt="${s}"`, "+1 Punkt") : ""}</div>`;
        const mitte = !gezogen ? `<h2>Alle denken mit.</h2>${knopf("data-runde", "Erste Frage", true)}`
          : `<h2>${k ? esc(k.t[0]) : "Deine Frage"}</h2>${lauf ? `<div class="klz-kq-zeit">${rest > 0 ? rest : "Aufdecken!"}</div>${knopf("data-aufdecken", "Karten aufdecken", rest <= 0)}`
            : `${k ? `<div class="klz-kq-antwort">${halten ? esc(k.t[1] || "") : ""}</div><button class="klz-knopf" data-sehen>${AUGE()}Antwort: halten</button>` : ""}${knopf("data-runde", "Nächste Frage", true)}`}`;
        b.innerHTML = `<div class="klz klz-kq"><div class="klz-kq-spiel">${team(0)}<div class="klz-kq-mitte">${mitte}</div>${team(1)}</div></div>`;
      },
      weiter(b) { if (zustand === "gruppen") { zustand = gezogen ? "auf" : "frage"; M.zeige(b); } else if (zustand === "denken") { clearInterval(t); zustand = "auf"; M.zeige(b); } else neueRunde(b); },
      stopp() { clearInterval(t); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const q = s => ev.target.closest(s); let y;
        const leiste = () => { $(".klt-unten", S.el).innerHTML = M.steuer(); };
        if (q("[data-runde]")) { neueRunde(b); return true; }
        if (q("[data-aufdecken]") || q("[data-zurueckquiz]")) { M.weiter(b); return true; }
        if ((y = q("[data-punkt]"))) { punkte[+y.dataset.punkt]++; merken(); M.zeige(b); return true; }
        if ((y = q("[data-gruppe]"))) { g = y.dataset.gruppe; merken(); setzen("gruppe", y); neueFragen(); clearInterval(t); gezogen = null; zustand = "frage"; M.zeige(b); return true; }
        if ((y = q("[data-je]"))) { jeGruppe = Math.max(4, Math.min(18, jeGruppe + +y.dataset.je)); stapel = [[], []]; merken(); leiste(); return true; }
        if (q("[data-gruppen]")) { clearInterval(t); zustand = zustand === "gruppen" ? (gezogen ? "auf" : "frage") : "gruppen"; M.zeige(b); return true; }
        if (q("[data-eigenefrage]")) { neueRunde(b, true); return true; }
        if (q("[data-null]")) { punkte = [0, 0]; merken(); M.zeige(b); return true; }
        if (q("[data-sehen]")) return true;
      },
      binden(b) { halte(b, M, "[data-sehen]", an => { halten = an; M.zeige(b); }); },
    };
    return M;
  }
  art("kartenquiz", "Quiz", quizModus);

  window.KLZahlen = { zahlwort, nachbarn, runden, aufgabeZu, auftraege, zerlegung };

  /* ================= sortieren: „Wer darf auf die Insel?“ / „Ich fliege zum Mond“ =================
     Im Eintrag:   tafel: sortieren
                   ### Tafel
                   ort: insel            (oder: rakete)
                   #### Klasse 1–2       (Gruppen = Stufen zum Umschalten)
                   - Regel | Beispiel, Beispiel, Beispiel | Gegenbeispiel, Gegenbeispiel, Gegenbeispiel
     Bedienung: Wörter eintippen und auf eine Seite legen (Enter = erste Seite, Umschalt+Enter = zweite). Antippen wechselt die Seite, × entfernt.
     Die geheime Regel ist nur beim Halten zu sehen; „Beispiel“ (Leertaste) legt das nächste vorbereitete Wort richtig ab; „Regel aufdecken“ zeigt sie allen. */
  const ORTE = {
    insel: { ja: "Insel", nein: "Wasser", jaKnopf: "Auf die Insel", neinKnopf: "Ins Wasser" },
    rakete: { ja: "Darf mit", nein: "Bleibt hier", jaKnopf: "Darf mit", neinKnopf: "Bleibt hier" },
  };
  const PALME = '<svg class="klz-palme" viewBox="0 0 80 100" aria-hidden="true"><path d="M38 98C40 72 38 54 46 34" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#2f9e56" stroke="none"><path d="M46 34C36 18 18 18 6 30c14-4 26 0 40 4z"/><path d="M46 34C46 14 30 4 14 6c14 6 24 14 32 28z"/><path d="M46 34c4-20 18-30 34-28-14 6-24 14-34 28z"/><path d="M46 34c14-12 28-8 34 6-10-6-22-8-34-6z"/></g></svg>';
  const RAKETE = '<svg class="klz-rakete-bild" viewBox="0 0 80 100" aria-hidden="true"><path d="M40 4C56 18 60 40 58 66H22C20 40 24 18 40 4z" fill="#e8edf5" stroke="#38405a" stroke-width="3"/><circle cx="40" cy="36" r="9" fill="#7ec3ee" stroke="#38405a" stroke-width="3"/><path d="M22 50L8 72v8l15-10zM58 50l14 22v8L57 70z" fill="#e0393e" stroke="#38405a" stroke-width="3" stroke-linejoin="round"/><path d="M30 68h20l-4 10H34z" fill="#38405a"/><path d="M33 80c2 12 5 14 7 18 2-4 5-6 7-18z" fill="#f5a300"/></svg>';

  function sortierModus(e, brett) {
    const ort = ORTE[brett.o.ort] ? brett.o.ort : "insel", O = ORTE[ort], KEY = "sortieren." + e.id;
    const gruppen = brett.g.filter(g => g.k.length);
    const alt = lsGet(KEY, {});
    let g = Math.min(alt.g || 0, Math.max(0, gruppen.length - 1));
    let nr = Number.isInteger(alt.nr) && gruppen[g]?.k[alt.nr] ? alt.nr : gruppen.length ? Math.floor(Math.random() * gruppen[g].k.length) : 0;
    let woerter = Array.isArray(alt.woerter) ? alt.woerter.filter(w => Array.isArray(w) && typeof w[0] === "string") : [];
    let offen = false, halten = false;
    const regel = () => gruppen[g]?.k[nr];
    const liste = s => String(s || "").split(",").map(x => x.trim()).filter(Boolean);
    const merken = () => lsSet(KEY, { g, nr, woerter });
    /* vorbereitete Beispiele: abwechselnd dafür und dagegen */
    const beispiele = () => { const k = regel(); if (!k) return []; const a = liste(k.t[1]), b = liste(k.t[2]), r = []; for (let n = 0; n < Math.max(a.length, b.length); n++) { if (a[n]) r.push([a[n], 1]); if (b[n]) r.push([b[n], 0]); } return r; };
    const naechstes = () => beispiele().find(([w]) => !woerter.some(x => x[0].toLowerCase() === w.toLowerCase()));
    const karten = s => woerter.map((w, i) => w[1] === s ? `<span class="klz-wort"><button data-wechsel="${i}">${esc(w[0])}</button><button data-weg="${i}" aria-label="${esc(w[0])} entfernen">×</button></span>` : "").join("");
    const stufen = () => gruppen.length > 1 ? `<span class="klt-takte">${gruppen.map((x, k) => `<button class="klt-chip${k === g ? " an" : ""}" data-stufe="${k}">${esc(x.n || "Alle")}</button>`).join("")}</span>` : "";
    function ablegen(b, wort, s) {
      wort = wort.trim().slice(0, 30); if (!wort) return;
      const da = woerter.find(w => w[0].toLowerCase() === wort.toLowerCase());
      if (da) da[1] = s; else woerter.push([wort, s]);
      if (woerter.length > 24) woerter.shift();
      merken(); M.zeige(b); sprich(wort);
    }
    const neueRegel = b => { const n = gruppen[g]?.k.length || 0; if (n > 1) nr = (nr + 1 + Math.floor(Math.random() * (n - 1))) % n; woerter = []; offen = false; merken(); M.zeige(b); };
    const M = {
      steuer: () => `<label class="klt-wort"><span>Wort</span><input id="klzWort" maxlength="30" autocomplete="off" spellcheck="false"></label>
        <button class="klt-chip klz-ja" data-ablegen="1">${O.jaKnopf}</button><button class="klt-chip" data-ablegen="0">${O.neinKnopf}</button>
        <span class="klz-stufen">${stufen()}</span><button class="klt-chip" data-neueregel>Neue Runde</button>`,
      zeige(b) {
        const k = regel(), auf = offen || halten;
        b.innerHTML = `<div class="klz-sort klz-${ort}">
          <div class="klz-kopf">${k ? `<button class="klz-sehen" data-regelsehen>${KLFig.F.regel.auge}<span>Regel: halten</span></button>
            <div class="klz-regel${auf ? " auf" : ""}">${auf ? `<b>${esc(k.t[0])}</b>` : ""}</div>
            <button class="klz-knopf" data-beispiel${naechstes() ? "" : " disabled"}>Beispiel</button>
            <button class="klz-knopf" data-regelauf>${offen ? "Regel verdecken" : "Regel aufdecken"}</button>` : ""}</div>
          <div class="klz-flaechen">
            <section class="klz-ja-feld">${ort === "insel" ? PALME : RAKETE}<h2>${O.ja}</h2><div>${karten(1)}</div></section>
            <section class="klz-nein-feld"><h2>${O.nein}</h2><div>${karten(0)}</div></section>
          </div></div>`;
      },
      weiter(b) { const n = naechstes(); if (n) ablegen(b, n[0], n[1]); },
      taste(k, b) { M.weiter(b); return true; },
      klick(ev, b) {
        const t = s => ev.target.closest(s); let x;
        if ((x = t("[data-ablegen]"))) { const inp = $("#klzWort", S.el); ablegen(b, inp.value, +x.dataset.ablegen); inp.value = ""; inp.focus(); return true; }
        if ((x = t("[data-wechsel]"))) { const w = woerter[+x.dataset.wechsel]; if (w) w[1] = 1 - w[1]; merken(); M.zeige(b); return true; }
        if ((x = t("[data-weg]"))) { woerter.splice(+x.dataset.weg, 1); merken(); M.zeige(b); return true; }
        if (t("[data-beispiel]")) { M.weiter(b); return true; }
        if (t("[data-regelauf]")) { offen = !offen; M.zeige(b); return true; }
        if (t("[data-regelsehen]")) return true;
        if (t("[data-neueregel]")) { neueRegel(b); return true; }
        if ((x = t("[data-stufe]"))) { g = +x.dataset.stufe; nr = Math.floor(Math.random() * gruppen[g].k.length); woerter = []; offen = false; merken(); $(".klz-stufen", S.el).innerHTML = stufen(); M.zeige(b); return true; }
      },
      binden(b) {
        const inp = $("#klzWort", S.el);
        if (inp) inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === "Enter") { ev.preventDefault(); ablegen(b, inp.value, ev.shiftKey ? 0 : 1); inp.value = ""; } if (ev.key === "Escape") inp.blur(); };
        b.onpointerdown = ev => { if (!ev.target.closest("[data-regelsehen]")) return; ev.preventDefault(); halten = true; M.zeige(b);
          const los = () => { removeEventListener("pointerup", los); removeEventListener("pointercancel", los); halten = false; if (S.aktiv === M) M.zeige(b); }; addEventListener("pointerup", los); addEventListener("pointercancel", los); };
      },
    };
    return M;
  }
  art("sortieren", "Sortieren", sortierModus);

  const link = document.createElement("link"); link.rel = "stylesheet"; link.href = "css/kl-tafel-zahlen.css"; document.head.append(link);
})();
