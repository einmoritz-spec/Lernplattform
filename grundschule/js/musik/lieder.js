/* Lieder zum Anhören und Mitsingen (#/musik/lieder, #/musik/lieder/<id>, Werkzeug „lieder:<Gruppe oder id>“ auf den Themenseiten).
   Daten: daten/lieder.json, 47 gemeinfreie Lieder aus „Kinder wollen singen“ (Musikpiraten e. V.), Noten als ABC:
     key/m/bpm Tonart, Takt, Tempo (Schläge je Minute, bei 6/8 punktierte Viertel) · tr Halbtöne bis zur kindgerechten Lage · abc Noten und „w:“-Silben im Wechsel
     ph Nummern der Noten, mit denen ein Abschnitt zum Nachsingen beginnt · kanon [Stimmen, Einsatz nach Schlägen] · str weitere Strophen · s gedruckte Seite
   Notensatz: abcjs (MIT), Klang: js/musik/ton.js. */
window.MusikLieder = (() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const DUR = ["C", "Des", "D", "Es", "E", "F", "Ges", "G", "As", "A", "B", "H"], GRUND = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11, Bb: 10 };
  const MIT_B = new Set([1, 3, 5, 6, 8, 10]), KREUZ = ["C", "Cis", "D", "Dis", "E", "F", "Fis", "G", "Gis", "A", "Ais", "H"], BES = ["C", "Des", "D", "Es", "E", "F", "Ges", "G", "As", "A", "B", "H"];
  /* Farben der Klangröhren (Boomwhackers): C rot … H rosa */
  const FARBE = ["#e23b30", "#ea6a2a", "#f08a24", "#d9a413", "#e3b505", "#8bbf3a", "#4a9d46", "#168a5a", "#3b6fb0", "#7443a8", "#a83f9c", "#df4a96"];
  const IC = {
    an: '<svg viewBox="0 0 24 24"><path d="M7 4.500v15l13-7.500z" fill="currentColor"/></svg>', halt: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
    ton: '<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>', druck: '<svg viewBox="0 0 24 24"><path d="M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z"/></svg>',
    voll: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>', blatt: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM12 11v6M9 14h6"/></svg>', zurueck: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', such: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
  };
  let datenP, libP;
  const daten = () => datenP ||= fetch("daten/lieder.json").then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { datenP = null; throw e; });
  const lib = () => window.ABCJS ? Promise.resolve() : libP ||= new Promise((ok, f) => { const s = document.createElement("script"); s.src = "../gemeinsam/lib/abcjs-basic-min.js"; s.onload = ok; s.onerror = e => { libP = null; s.remove(); f(e); }; document.head.append(s); });
  const merk = { lies: () => { try { return JSON.parse(localStorage.getItem("gsp.lieder")) || {}; } catch { return {}; } }, setze: o => { try { localStorage.setItem("gsp.lieder", JSON.stringify({ ...merk.lies(), ...o })); } catch { } } };
  const tonart = (l, tr) => DUR[(((GRUND[l.key] + tr) % 12) + 12) % 12];
  const tonName = (m, mitB) => { const n = (mitB ? BES : KREUZ)[m % 12], o = Math.floor(m / 12) - 1; return o >= 4 ? n.toLowerCase() + "’".repeat(o - 3) : o === 3 ? n.toLowerCase() : n; };
  const schlaege = l => l.m === "6/8" ? 8 / 3 : 4;   // Schläge je ganzer Note
  const taktLaenge = l => l.m === "6/8" ? 2 : +l.m[0];

  /* ABC-Text; namen: zusätzliche Zeilen mit den Notennamen */
  /* Wortende im Liedtext bekommt ein festes Leerzeichen: abcjs rückt Silben sonst so dicht, dass Wörter zusammenstoßen */
  const luft = z => /^\s*w:/.test(z) ? z.replace(/([^\s*_|:-])(?=\s|$)/g, "$1~") : z;
  const abcText = (l, namen) => `X:1\nL:1/8\nM:${l.m}\nK:${l.key}\n` + l.abc.map((z, i) => luft(z) + (i % 2 && namen ? "\nw: " + namen[(i - 1) / 2] : "")).join("\n");
  const setze = (ziel, l, tr, namen, o = {}) => ABCJS.renderAbc(ziel, abcText(l, namen), { add_classes: true, visualTranspose: tr, germanAlphabet: true, responsive: "resize", staffwidth: 740, paddingtop: 4, paddingbottom: 4, paddingleft: 2, paddingright: 2,
    format: { vocalfont: "Nunito 15 bold", gchordfont: "Nunito 13 bold", measurefont: "Nunito 10" }, ...o })[0];
  /* Quellnoten in der Reihenfolge des Textes: [{ zeichen: startChar, zeile }] */
  function quellNoten(v) { const out = []; v.lines.forEach((z, zi) => z.staff?.forEach(s => s.voices.forEach(st => st.forEach(e => { if (e.el_type === "note" && !e.rest) out.push({ zeichen: e.startChar, zeile: zi, el: (e.abselem?.elemset || []) }); })))); return out.sort((a, b) => a.zeichen - b.zeichen); }
  /* Klang des Lieds in Schlägen: melodie [{ t, d, m, zeichen }], begleitung [{ t, d, m, laut }] – Wiederholungen sind schon ausgeschrieben */
  function klang(v, l) {
    const f = schlaege(l), a = v.setUpAudio(), n = (a.tracks || []).map(t => t.filter(x => x.cmd === "note"));
    return { melodie: (n[0] || []).map(x => ({ t: x.start * f, d: x.duration * f, m: x.pitch, zeichen: x.startChar })), begleitung: (n[1] || []).map(x => ({ t: x.start * f, d: x.duration * f, m: x.pitch, laut: x.volume / 127 })), laenge: a.totalDuration * f };
  }
  const namenZeilen = (v, l, k, tr) => {   // je Notenzeile die Namen passend zur Silbenzeile
    const hoehe = new Map(k.melodie.map(x => [x.zeichen, x.m])), mitB = MIT_B.has((GRUND[l.key] + tr + 24) % 12), z = []; let letzte = 60;
    for (const q of quellNoten(v)) { letzte = hoehe.get(q.zeichen) ?? letzte; (z[q.zeile] ||= []).push(tonName(letzte + tr, mitB).replace(/’/g, "'")); }
    return z.map(x => x.join(" "));
  };

  async function spieler(box, l, o = {}) {
    const S = { tr: l.tr, tempo: 100, instr: merk.lies().instr || "floete", begl: true, puls: false, vor: true, farben: false, namen: false, echo: false, kanon: 1 };
    box.innerHTML = `<div class="ml-lied" data-lied="${l.id}">
      <div class="ml-kopf"><h2>${esc(l.t)}</h2><div class="ml-tun">
        <button class="knopf" data-tu="ton" data-tip="Den ersten Ton vorgeben">${IC.ton}<span>Anfangston</span></button>
        <button class="knopf" data-tu="voll">${IC.voll}<span>Groß zeigen</span></button>
        <button class="knopf" data-tu="druck">${IC.druck}<span>Drucken</span></button>
        <button class="knopf kl-blatt" data-baustein="${esc(JSON.stringify({ typ: "liedblatt", d: { lied: l.id } }))}">${IC.blatt}<span>Aufs Arbeitsblatt</span></button></div></div>
      <div class="ml-leiste">
        <button class="ml-play" data-tu="play" aria-label="Abspielen">${IC.an}<span>Abspielen</span></button>
        <button class="ml-chip" data-an="echo" aria-pressed="false" data-tip="Ein Stück vorspielen, dann singt die Klasse es nach">Vor- und nachsingen</button>
        <label class="ml-regler">Tempo<input type="range" min="50" max="130" step="5" value="100" aria-label="Tempo in Prozent"><b>100 %</b></label>
        <span class="ml-stufe">Tonart<button data-tr="-1" aria-label="Einen Halbton tiefer">−</button><b></b><button data-tr="1" aria-label="Einen Halbton höher">+</button></span>
        <label class="ml-wahl">Klang<select aria-label="Klang der Melodie">${MusikTon.INSTRUMENTE.map(i => `<option value="${i}" ${i === S.instr ? "selected" : ""}>${MusikTon.NAMEN[i]}</option>`).join("")}</select></label>
        ${l.kanon ? `<span class="ml-stufe">Kanon<span class="ml-seg">${[1, 2, 3, 4].slice(0, l.kanon[0]).map(n => `<button data-kanon="${n}" class="${n === 1 ? "an" : ""}" aria-label="${n === 1 ? "einstimmig" : n + " Stimmen"}">${n}</button>`).join("")}</span></span>` : ""}
      </div>
      <div class="ml-leiste zwei">${[["begl", "Begleitung"], ["puls", "Grundschlag"], ["vor", "Vorzählen"], ["farben", "Farbige Noten"], ["namen", "Notennamen"]].map(([k, n]) => `<button class="ml-chip" data-an="${k}" aria-pressed="${S[k]}">${n}</button>`).join("")}<span class="ml-umfang"></span></div>
      <div class="ml-zaehl" aria-live="polite"></div>
      <div class="ml-noten"></div>
      ${l.str.length ? `<div class="ml-strophen">${l.str.map(([n, ...z]) => `<p>${n ? `<b>${esc(n)}</b>` : ""}<span>${z.map(esc).join("<br>")}</span></p>`).join("")}</div>` : ""}
      <p class="ml-quelle">${esc(l.q)} · Noten: <a class="quelle" href="#" data-buch="kws|${l.s}">Kinder wollen singen, S. ${l.s}</a></p></div>`;
    const el = box.firstElementChild, $ = s => el.querySelector(s), noten = $(".ml-noten"); let v, k, Q, lauf = null;
    /* Am Handy zwei Takte je Zeile, sonst sind Text und Noten zu klein */
    const eng = () => noten.clientWidth < 560 && !el.classList.contains("gross") ? { staffwidth: 400, format: { vocalfont: "Nunito 13 bold", gchordfont: "Nunito 12 bold", measurefont: "Nunito 10" }, wrap: { minSpacing: 1.2, maxSpacing: 2.6, preferredMeasuresPerLine: 2 } } : {};
    function zeichne() {
      v = setze(noten, l, S.tr); k = klang(v, l); const nz = S.namen ? namenZeilen(v, l, k, S.tr) : null, o = eng();
      if (nz || o.wrap) { v = setze(noten, l, S.tr, nz, o); k = klang(v, l); }
      Q = quellNoten(v);
      noten.querySelector("svg")?.setAttribute("aria-label", "Noten: " + l.t);
      const hoehe = new Map(k.melodie.map(x => [x.zeichen, x.m])); let letzte = 60;
      for (const q of Q) { letzte = hoehe.get(q.zeichen) ?? letzte; q.m = letzte + S.tr; for (const e of q.el) { if (S.farben) e.style.setProperty("--n", FARBE[q.m % 12]); e.classList.toggle("ml-farbig", S.farben); e.addEventListener("click", () => { if (!lauf) MusikTon.note(S.instr, q.m, 0, .7); }); } }
      const ms = k.melodie.map(x => x.m + S.tr), mitB = MIT_B.has((GRUND[l.key] + S.tr + 24) % 12), t = tonart(l, S.tr);
      $(".ml-stufe b").textContent = t + "-Dur"; $(".ml-umfang").textContent = `Umfang ${tonName(Math.min(...ms), mitB)} bis ${tonName(Math.max(...ms), mitB)}`;
    }
    const mark = (z, kl) => { el.querySelectorAll(".ml-jetzt,.ml-ihr").forEach(x => x.classList.remove("ml-jetzt", "ml-ihr")); if (z != null) for (const e of Q.find(q => q.zeichen === z)?.el || []) e.classList.add(kl); };
    const knopf = an => { const b = $(".ml-play"); b.innerHTML = an ? IC.halt + "<span>Anhalten</span>" : IC.an + "<span>Abspielen</span>"; b.setAttribute("aria-label", an ? "Anhalten" : "Abspielen"); b.classList.toggle("an", an); };
    const zaehl = t => { const z = $(".ml-zaehl"); z.textContent = t || ""; z.classList.toggle("an", !!t); };
    /* Abschnitte zum Nachsingen: [von, bis) in Schlägen, nach der ausgeschriebenen Fassung */
    function abschnitte() {
      const nr = new Map(Q.map((q, i) => [q.zeichen, i])), ph = l.ph || [0], teil = i => { let p = 0; while (p + 1 < ph.length && ph[p + 1] <= i) p++; return p; }, out = []; let alt = -1, vorher = -1;
      for (const x of k.melodie) { const i = nr.get(x.zeichen) ?? 0, p = teil(i); if (p !== alt || i < vorher) out.push({ von: x.t, n: [] }); out.at(-1).n.push(x); alt = p; vorher = i; }
      out.forEach((a, i) => { a.bis = out[i + 1]?.von ?? k.laenge; if (!i) a.von = 0; }); return out;
    }
    function start() {
      const tl = taktLaenge(l), ev = [];
      /* Auftakt: so viele Schläge vor dem ersten Taktstrich */
      const auf = v.getPickupLength?.() * schlaege(l) || 0;
      let vorl = 0; if (S.vor) { vorl = tl - auf; if (vorl < 2) vorl += tl; for (let i = 0; i < Math.floor(vorl + .001); i++) { const z = ((i + (tl - (vorl + auf) % tl) % tl) % tl) + 1; ev.push({ t: i, spiele: (w, z2) => MusikTon.schlag(z === 1 ? "betont" : "grundschlag", w, 1, z2), zeige: () => zaehl(z) }); } }
      const melo = (x, t, laut = .8, zeig = true, kl = "ml-jetzt", stumm) => ev.push({ t, spiele: stumm ? null : (w, z, sek) => MusikTon.note(S.instr, x.m + S.tr, w, x.d * sek, laut, z), zeige: zeig ? () => { zaehl(kl === "ml-ihr" ? "Jetzt ihr!" : ""); mark(x.zeichen, kl); } : null });
      const begl = (von, bis, ab, laut) => { for (const x of k.begleitung) if (x.t >= von - .001 && x.t < bis - .001) ev.push({ t: x.t - von + ab, spiele: (w, z, sek) => S.begl && MusikTon.note("gitarre", x.m + S.tr + 12, w, x.d * sek * 1.5, x.laut * laut, z) }); };
      let ende = vorl;
      if (S.kanon > 1 && l.kanon) {
        const mal = 2; for (let s = 0; s < S.kanon; s++) for (let r = 0; r < mal; r++) for (const x of k.melodie) melo(x, vorl + s * l.kanon[1] + r * k.laenge + x.t, s ? .5 : .75, !s);
        ende = vorl + (S.kanon - 1) * l.kanon[1] + mal * k.laenge;
      } else if (S.echo) for (const a of abschnitte()) {
        const d = a.bis - a.von; a.n.forEach(x => melo(x, ende + x.t - a.von)); begl(a.von, a.bis, ende, .55);
        a.n.forEach(x => melo(x, ende + d + x.t - a.von, 0, true, "ml-ihr", true)); begl(a.von, a.bis, ende + d, .55); ende += 2 * d;
      } else { k.melodie.forEach(x => melo(x, vorl + x.t)); begl(0, k.laenge, vorl, .55); ende = vorl + k.laenge; }
      for (let t = vorl + auf % 1, i = 0; t < ende - .01; t++, i++) { const eins = Math.abs(((t - vorl - auf) % tl + tl) % tl) < .01; ev.push({ t, spiele: (w, z) => S.puls && MusikTon.schlag(eins ? "betont" : "grundschlag", w, .8, z) }); }
      lauf = MusikTon.ablauf({ laenge: ende, bpm: l.bpm * S.tempo / 100, ereignisse: ev, ende: () => { lauf = null; mark(); zaehl(""); knopf(false); } }); knopf(true);
    }
    const halt = () => lauf?.stopp();
    el.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
      if (d.tu === "play") lauf ? halt() : start();
      else if (d.tu === "ton") MusikTon.note(S.instr, k.melodie[0].m + S.tr, 0, 1.2, .9);
      else if (d.tu === "voll") gross(!el.classList.contains("gross"));
      else if (d.tu === "druck") drucke();
      else if (d.tr) { const neu = S.tr + +d.tr; if (Math.abs(neu) > 7) return; halt(); S.tr = neu; zeichne(); }
      else if (d.kanon) { halt(); S.kanon = +d.kanon; el.querySelectorAll("[data-kanon]").forEach(x => x.classList.toggle("an", x === b)); if (S.kanon > 1 && S.echo) { S.echo = false; $('[data-an="echo"]').setAttribute("aria-pressed", "false"); } }
      else if (d.an) { S[d.an] = !S[d.an]; b.setAttribute("aria-pressed", S[d.an]); if (d.an === "echo") { halt(); if (S.echo) { S.kanon = 1; el.querySelectorAll("[data-kanon]").forEach(x => x.classList.toggle("an", x.dataset.kanon === "1")); } } if (d.an === "farben" || d.an === "namen") { halt(); zeichne(); } }
    });
    $("input[type=range]").addEventListener("input", e => { S.tempo = +e.target.value; $(".ml-regler b").textContent = S.tempo + " %"; lauf?.tempo(l.bpm * S.tempo / 100); });
    $("select").addEventListener("change", e => { S.instr = e.target.value; merk.setze({ instr: S.instr }); });
    /* Groß zeigen: für die Tafel, füllt das ganze Fenster; Escape oder derselbe Knopf schließt */
    function gross(an) { el.classList.toggle("gross", an); document.body.classList.toggle("ml-gross-auf", an); $('[data-tu="voll"] span').textContent = an ? "Schließen" : "Groß zeigen"; if (an) document.addEventListener("keydown", zu); else document.removeEventListener("keydown", zu); }
    const zu = e => { if (e.key === "Escape") { e.stopPropagation(); gross(false); } };
    addEventListener("hashchange", () => { document.body.classList.remove("ml-gross-auf"); document.removeEventListener("keydown", zu); }, { once: true });
    function drucke() {
      const d = document.createElement("div"); d.className = "ml-druck"; d.innerHTML = `<h1>${esc(l.t)}</h1>${noten.innerHTML}${$(".ml-strophen")?.outerHTML || ""}<p class="ml-quelle">${$(".ml-quelle").textContent}</p>`;
      document.body.append(d); document.body.classList.add("ml-druckt"); const weg = () => { d.remove(); document.body.classList.remove("ml-druckt"); }; addEventListener("afterprint", weg, { once: true }); window.print();
    }
    zeichne(); return { halt, S, get k() { return k; } };
  }

  const glatt = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss");
  const laden = box => { box.innerHTML = `<div class="ml-warten">Lieder werden geladen …</div>`; return Promise.all([daten(), lib()]).then(r => r[0]); };
  const fehler = (box, neu) => { box.innerHTML = `<div class="ml-warten">Die Lieder konnten nicht geladen werden. <button class="knopf">Noch einmal versuchen</button></div>`; box.querySelector("button").onclick = neu; };

  /* Ganze Seite: links die Liste, rechts das Lied */
  async function seite(box, id) {
    let L; try { L = await laden(box); } catch (e) { console.error(e); return fehler(box, () => seite(box, id)); }
    const akt = L.find(l => l.id === id), gr = [...new Set(L.map(l => l.g))];
    box.innerHTML = `<div class="ml-seite ${akt ? "mit-lied" : ""}"><aside class="ml-liste"><label class="ml-such">${IC.such}<input type="search" placeholder="Lied suchen" aria-label="Lied suchen"></label>
      <nav>${gr.map(g => `<section><h3>${esc(g)}</h3>${L.filter(l => l.g === g).map(l => `<a href="#/musik/lieder/${l.id}" class="${l === akt ? "aktiv" : ""}" data-such="${esc(glatt(l.t + " " + l.g + " " + l.abc.filter((_, i) => i % 2).join(" ").replace(/[-_*]|w: /g, "")))}">${esc(l.t)}</a>`).join("")}</section>`).join("")}<p class="ml-nix" hidden>Kein Lied gefunden.</p></nav></aside>
      <div class="ml-haupt">${akt ? `<a class="ml-zur" href="#/musik/lieder">${IC.zurueck}Alle Lieder</a><div class="ml-platz"></div>` : `<div class="ml-leer"><h2>${L.length} Lieder zum Anhören und Mitsingen</h2><p>Links ein Lied antippen. Die Noten laufen beim Abspielen mit.</p></div>`}</div></div>`;
    const inp = box.querySelector("input[type=search]");
    inp.oninput = () => { const w = glatt(inp.value).split(/\s+/).filter(Boolean); let n = 0; box.querySelectorAll(".ml-liste section").forEach(s => { let da = 0; s.querySelectorAll("a").forEach(a => { const ok = w.every(x => a.dataset.such.includes(x)); a.hidden = !ok; da += ok; }); s.hidden = !da; n += da; }); box.querySelector(".ml-nix").hidden = !!n; };
    if (akt) { const a = box.querySelector(".ml-liste a.aktiv"), li = box.querySelector(".ml-liste nav"); if (a && li) li.scrollTop = a.offsetTop - li.clientHeight / 2; await spieler(box.querySelector(".ml-platz"), akt); }
  }
  /* Im Bereich „Ausprobieren“: eine Auswahl als Knöpfe, darunter der Spieler. wahl: Gruppen oder ids, mit + verbunden */
  async function einbau(box, wahl) {
    let L; try { L = await laden(box); } catch (e) { console.error(e); return fehler(box, () => einbau(box, wahl)); }
    const w = wahl ? wahl.split("+") : [], l = w.length ? L.filter(x => w.includes(x.id) || w.includes(x.g)) : L;
    box.innerHTML = `<div class="ml-auswahl">${l.map((x, i) => `<button class="ml-chip" aria-pressed="${!i}" data-id="${x.id}">${esc(x.t)}</button>`).join("")}<a class="knopf leise" href="#/musik/lieder">Alle ${L.length} Lieder</a></div><div class="ml-platz"></div>`;
    const platz = box.querySelector(".ml-platz"); let sp = await spieler(platz, l[0]);
    box.querySelector(".ml-auswahl").onclick = async e => { const b = e.target.closest("[data-id]"); if (!b) return; sp.halt(); box.querySelectorAll("[data-id]").forEach(x => x.setAttribute("aria-pressed", x === b)); sp = await spieler(platz, L.find(x => x.id === b.dataset.id)); };
  }
  return { seite, einbau, spieler, daten, lib, setze, abcText, tonart, FARBE };
})();
