/* Grundschulportal – interaktive Werkzeuge */
window.Werkzeuge = (() => {
"use strict";
const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const neuKnopf = '<button class="knopf" data-neu><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>Neu</button>';
const tausender = n => n.toLocaleString("de-DE");

function rahmen(box, titel, extra = "") {
  const d = document.createElement("div");
  d.className = "werkzeug";
  d.innerHTML = `<h3>${titel}<span class="rechts">${extra}</span></h3><div class="wz-inhalt"></div>`;
  box.appendChild(d);
  return [d, d.querySelector(".wz-inhalt")];
}
function pruefFeld(inp, richtig) {
  inp.addEventListener("input", () => {
    const v = inp.value.trim().replace(/\./g, "").replace(",", ".");
    inp.classList.remove("wz-gut", "wz-falsch");
    if (v === "") return;
    const ok = typeof richtig === "function" ? richtig(v) : String(richtig) === v;
    if (ok) inp.classList.add("wz-gut");
    else if (v.length >= String(richtig).length) inp.classList.add("wz-falsch");
  });
}

/* ---------- Rechentrainer ---------- */
const GENERATOREN = {
  plus10: () => { const a = zufall(0, 10), b = zufall(0, 10 - a); return [`${a} + ${b}`, a + b]; },
  plus20: () => { const a = zufall(2, 12), b = zufall(2, 20 - a); return [`${a} + ${b}`, a + b]; },
  minus20: () => { const a = zufall(8, 20), b = zufall(2, a - 1); return [`${a} − ${b}`, a - b]; },
  plusminus100: () => { if (Math.random() < .5) { const a = zufall(12, 78), b = zufall(5, 99 - a); return [`${a} + ${b}`, a + b]; } const a = zufall(30, 99), b = zufall(6, a - 5); return [`${a} − ${b}`, a - b]; },
  mal: () => { const a = zufall(1, 10), b = zufall(1, 10); return [`${a} · ${b}`, a * b]; },
  geteilt: () => { const b = zufall(2, 10), q = zufall(1, 10); return [`${b * q} : ${b}`, q]; },
  rest: () => { const b = zufall(3, 9), q = zufall(2, 9), r = zufall(1, b - 1); return [`${b * q + r} : ${b}`, `${q} R ${r}`]; },
  plusminus1000: () => { if (Math.random() < .5) { const a = zufall(120, 780), b = zufall(15, 999 - a); return [`${a} + ${b}`, a + b]; } const a = zufall(300, 999), b = zufall(25, a - 10); return [`${a} − ${b}`, a - b]; },
  halbschriftlich: () => { const a = zufall(12, 49), b = zufall(3, 9); return [`${a} · ${b}`, a * b]; },
  "schriftlich-plus": () => { const a = zufall(1200, 48000), b = zufall(900, 39000); return [`${tausender(a)} + ${tausender(b)}`, a + b]; },
  "schriftlich-minus": () => { const a = zufall(5000, 90000), b = zufall(800, a - 500); return [`${tausender(a)} − ${tausender(b)}`, a - b]; },
  "schriftlich-mal": () => { const a = zufall(120, 4800), b = zufall(3, 48); return [`${tausender(a)} · ${b}`, a * b]; },
  "schriftlich-geteilt": () => { const b = zufall(3, 9), q = zufall(120, 2400); return [`${tausender(b * q)} : ${b}`, q]; },
  runden: () => { const n = zufall(1000, 99999), s = [10, 100, 1000][zufall(0, 2)]; return [`${tausender(n)} auf ${s === 10 ? "Zehner" : s === 100 ? "Hunderter" : "Tausender"}`, Math.round(n / s) * s]; },
  verdoppeln: () => { const a = zufall(6, 49); return Math.random() < .5 ? [`Doppelte von ${a}`, 2 * a] : [`Hälfte von ${2 * a}`, a]; },
  geld: () => { const e = zufall(1, 9), c = zufall(1, 19) * 5; return [`${e},${String(c).padStart(2, "0")} € = ? ct`, e * 100 + c]; },
  laengen: () => { const m = zufall(1, 9), cm = zufall(5, 95); return [`${m} m ${cm} cm = ? cm`, m * 100 + cm]; },
  gewicht: () => { const kg = zufall(1, 9), g = zufall(1, 9) * 100; return [`${kg} kg ${g} g = ? g`, kg * 1000 + g]; },
};
const GEN_NAME = { plus10: "Plus bis 10", plus20: "Plus bis 20", minus20: "Minus bis 20", plusminus100: "Plus und Minus bis 100", mal: "Einmaleins", geteilt: "Geteilt",
  rest: "Teilen mit Rest", plusminus1000: "Plus und Minus bis 1000", halbschriftlich: "Halbschriftlich malnehmen", "schriftlich-plus": "Schriftlich addieren",
  "schriftlich-minus": "Schriftlich subtrahieren", "schriftlich-mal": "Schriftlich multiplizieren", "schriftlich-geteilt": "Schriftlich dividieren", runden: "Runden",
  verdoppeln: "Verdoppeln und Halbieren", geld: "Euro in Cent", laengen: "Meter in Zentimeter", gewicht: "Kilogramm in Gramm" };

function rechnen(box, typ) {
  const [d, inh] = rahmen(box, "Rechentrainer: " + (GEN_NAME[typ] || typ), neuKnopf);
  const fuelle = () => {
    const zahl = typ.startsWith("schriftlich") || typ === "runden" ? 6 : 12;
    const liste = Array.from({ length: zahl }, () => GENERATOREN[typ]());
    const breit = Math.max(...liste.map(([, l]) => String(l).length)) > 4 ? 120 : 80;
    inh.innerHTML = `<div class="rechen-liste">${liste.map(([a, l]) =>
      `<div><span>${a} =</span><input class="wz-eingabe" style="width:${breit}px" data-l="${l}"></div>`).join("")}</div>`;
    const zeichen = Math.max(...liste.map(([a]) => String(a).length)) + 2;
    const rl = inh.querySelector(".rechen-liste");
    rl.style.setProperty("--l", Math.round((zeichen - 1) * 0.9) + "ch");
    rl.style.gridTemplateColumns = `repeat(auto-fill,minmax(calc(${Math.round((zeichen - 1) * 0.9)}ch + ${breit + 24}px),1fr))`;
    const messen = () => {
      const max = Math.max(...[...rl.querySelectorAll("span")].map(x => x.scrollWidth));
      if (!max) return;
      rl.style.setProperty("--l", max + "px");
      rl.style.gridTemplateColumns = `repeat(auto-fill,minmax(${max + breit + 30}px,1fr))`;
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(messen);
    inh.querySelectorAll("input").forEach(i => pruefFeld(i, v => v.replace(/\s/g, "").toLowerCase() === i.dataset.l.replace(/\s/g, "").toLowerCase()));
  };
  d.querySelector("[data-neu]").onclick = fuelle; fuelle();
}

/* ---------- Zwanzigerfeld ---------- */
function zwanzigerfeld(box) {
  const [d, inh] = rahmen(box, "Zwanzigerfeld", '<button class="knopf" data-leer>Leeren</button>');
  inh.innerHTML = `<div class="zf">${Array.from({ length: 20 }, (_, i) => `<i data-i="${i}"></i>`).join("")}</div>
    <p style="margin:10px 0 0;font-weight:800;font-size:20px" class="zf-zahl">0</p>`;
  const zeig = () => { const r = inh.querySelectorAll("i.r").length, b = inh.querySelectorAll("i.b").length; inh.querySelector(".zf-zahl").textContent = b ? `${r} + ${b} = ${r + b}` : r; };
  inh.querySelector(".zf").onclick = e => { const i = e.target.closest("i"); if (!i) return; i.className = i.className === "" ? "r" : i.className === "r" ? "b" : ""; zeig(); };
  d.querySelector("[data-leer]").onclick = () => { inh.querySelectorAll("i").forEach(i => i.className = ""); zeig(); };
}

/* ---------- Hundertertafel ---------- */
function hundertertafel(box) {
  const [d, inh] = rahmen(box, "Hundertertafel", '<select class="knopf" data-reihe><option value="">Reihe zeigen …</option>' +
    [2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option value="${n}">Vielfache von ${n}</option>`).join("") + '<option value="g">gerade Zahlen</option></select><button class="knopf" data-leer>Leeren</button>');
  inh.innerHTML = `<div class="ht">${Array.from({ length: 100 }, (_, i) => `<button>${i + 1}</button>`).join("")}</div>`;
  inh.querySelector(".ht").onclick = e => { const b = e.target.closest("button"); if (b) b.classList.toggle("an"); };
  d.querySelector("[data-reihe]").onchange = e => {
    const v = e.target.value;
    inh.querySelectorAll("button").forEach((b, i) => b.classList.toggle("b2", !!v && (v === "g" ? (i + 1) % 2 === 0 : (i + 1) % +v === 0)));
  };
  d.querySelector("[data-leer]").onclick = () => inh.querySelectorAll("button").forEach(b => b.classList.remove("an", "b2"));
}

/* ---------- Stellenwerttafel ---------- */
function stellenwerttafel(box) {
  const [d, inh] = rahmen(box, "Stellenwerttafel", neuKnopf);
  const st = ["M", "HT", "ZT", "T", "H", "Z", "E"];
  const zeig = n => {
    const s = String(n).padStart(7, " ");
    inh.innerHTML = `<div class="wz-zeile" style="margin-bottom:12px"><input class="wz-eingabe" style="width:160px" value="${n}" data-zahl></div>
      <table class="swt"><tr>${st.map(x => `<th>${x}</th>`).join("")}</tr><tr>${[...s].map(c => `<td>${c.trim()}</td>`).join("")}</tr></table>
      <p style="margin:10px 0 0;color:var(--grau)">${zerlegung(n)}</p>`;
    const i = inh.querySelector("[data-zahl]");
    i.oninput = () => { const v = parseInt(i.value.replace(/\D/g, "") || "0", 10); if (v <= 9999999) { zeig(v); const j = inh.querySelector("[data-zahl]"); j.focus(); j.setSelectionRange(99, 99); } };
  };
  const zerlegung = n => { const t = [], s = String(n); [...s].forEach((c, i) => { if (c !== "0") t.push(c + "0".repeat(s.length - 1 - i)); }); return t.length > 1 ? tausender(n) + " = " + t.map(x => tausender(+x)).join(" + ") : ""; };
  d.querySelector("[data-neu]").onclick = () => zeig(zufall(100, 999999));
  zeig(zufall(1000, 99999));
}

/* ---------- Uhr ---------- */
function uhr(box) {
  const [d, inh] = rahmen(box, "Lernuhr", '<button class="knopf" data-dig>Digital an/aus</button>' + neuKnopf);
  let h = 3, m = 15, dig = true;
  const zeich = () => {
    const ma = m * 6, ha = (h % 12) * 30 + m * .5;
    let striche = "";
    for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 92 : 84; striche += `<line x1="${100 + r1 * Math.sin(a)}" y1="${100 - r1 * Math.cos(a)}" x2="${100 + 97 * Math.sin(a)}" y2="${100 - 97 * Math.cos(a)}" stroke="#1e2633" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }
    let zahlen = ""; for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; zahlen += `<text x="${100 + 70 * Math.sin(a)}" y="${100 - 70 * Math.cos(a) + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#1e2633" stroke="none" font-family="Nunito">${i}</text>`; }
    inh.innerHTML = `<div class="uhr-wrap"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="98" fill="#fff" stroke="#1e2633" stroke-width="3"/>${striche}${zahlen}
      <line x1="100" y1="100" x2="${100 + 45 * Math.sin(ha * Math.PI / 180)}" y2="${100 - 45 * Math.cos(ha * Math.PI / 180)}" stroke="#e2513b" stroke-width="7"/>
      <line x1="100" y1="100" x2="${100 + 74 * Math.sin(ma * Math.PI / 180)}" y2="${100 - 74 * Math.cos(ma * Math.PI / 180)}" stroke="#2d6cdf" stroke-width="4.5"/>
      <circle cx="100" cy="100" r="6" fill="#1e2633"/></svg>
      <div><div class="digital" style="visibility:${dig ? "visible" : "hidden"}">${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}</div>
      <div class="wz-zeile" style="margin-top:14px"><button class="knopf" data-s="-60">− 1 h</button><button class="knopf" data-s="-5">− 5 min</button><button class="knopf" data-s="5">+ 5 min</button><button class="knopf" data-s="60">+ 1 h</button></div>
      <div class="wz-zeile" style="margin-top:10px">Wie spät ist es? <input class="wz-eingabe" style="width:100px" placeholder="hh:mm" data-frage></div></div></div>`;
    inh.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { const t = (h * 60 + m + +b.dataset.s + 1440) % 1440; h = Math.floor(t / 60); m = t % 60; zeich(); });
    pruefFeld(inh.querySelector("[data-frage]"), v => { const [a, b] = v.split(/[:.]/).map(Number); return b === m && (a % 12) === (h % 12); });
  };
  d.querySelector("[data-dig]").onclick = () => { dig = !dig; zeich(); };
  d.querySelector("[data-neu]").onclick = () => { h = zufall(0, 23); m = zufall(0, 11) * 5; zeich(); };
  zeich();
}

/* ---------- Zahlenmauer ---------- */
function zahlenmauer(box, groesse = 4) {
  const [d, inh] = rahmen(box, "Zahlenmauer", '<select class="knopf" data-g><option value="3">3 Reihen</option><option value="4" selected>4 Reihen</option></select>' + neuKnopf);
  const baue = () => {
    const n = +d.querySelector("[data-g]").value, max = n === 3 ? 20 : 30;
    const unten = Array.from({ length: n }, () => zufall(1, Math.floor(max / (n === 3 ? 4 : 8)) + 2));
    const reihen = [unten]; while (reihen[0].length > 1) { const r = reihen[0]; reihen.unshift(r.slice(1).map((x, i) => x + r[i])); }
    const offen = new Set(); reihen.forEach((r, ri) => r.forEach((_, ci) => { if (ri < n - 1 || Math.random() < .25) offen.add(ri + "-" + ci); }));
    reihen[n - 1].forEach((_, ci) => offen.delete((n - 1) + "-" + ci)); if (Math.random() < .5) { offen.delete("0-0"); offen.add((n - 1) + "-1"); }
    inh.innerHTML = `<div class="mauer">${reihen.map((r, ri) => `<div>${r.map((x, ci) => offen.has(ri + "-" + ci) ? `<input data-l="${x}">` : `<span>${x}</span>`).join("")}</div>`).join("")}</div>`;
    inh.querySelectorAll("input").forEach(i => pruefFeld(i, i.dataset.l));
  };
  d.querySelector("[data-neu]").onclick = baue; d.querySelector("[data-g]").onchange = baue; baue();
}

/* ---------- Zahlenstrahl ---------- */
function zahlenstrahl(box, bis = 100) {
  const [d, inh] = rahmen(box, "Zahlenstrahl", `<select class="knopf" data-b><option value="20">bis 20</option><option value="100" ${bis === 100 ? "selected" : ""}>bis 100</option><option value="1000">bis 1000</option></select>` + neuKnopf);
  const baue = () => {
    const b = +d.querySelector("[data-b]").value, schritt = b / 20, x = zufall(1, 19) * schritt + (b === 20 ? 0 : zufall(0, 1) * schritt / 2);
    const w = 760, px = v => 20 + v / b * (w - 40);
    let s = "";
    for (let v = 0; v <= b; v += b / 100 * (b === 20 ? 5 : 1)) { const gross = v % (b / 10) === 0, mittel = v % (b / 20) === 0; s += `<line x1="${px(v)}" x2="${px(v)}" y1="${gross ? 30 : mittel ? 36 : 40}" y2="54" stroke="#1e2633" stroke-width="${gross ? 2 : 1}"/>${gross ? `<text x="${px(v)}" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#1e2633" stroke="none">${v}</text>` : ""}`; }
    inh.innerHTML = `<svg viewBox="0 0 ${w} 110" style="width:100%;max-width:${w}px"><line x1="20" x2="${w - 14}" y1="54" y2="54" stroke="#1e2633" stroke-width="2"/>${s}
      <path d="M${px(x)} 26 l-8 -14 h16z" fill="#e2513b" stroke="none"/></svg>
      <div class="wz-zeile">Welche Zahl zeigt der Pfeil? <input class="wz-eingabe" data-l="${x}"></div>`;
    pruefFeld(inh.querySelector("input"), String(x));
  };
  d.querySelector("[data-neu]").onclick = baue; d.querySelector("[data-b]").onchange = baue; baue();
}

/* ---------- Würfeln ---------- */
function wuerfel(box) {
  const [d, inh] = rahmen(box, "Würfelexperiment", '<select class="knopf" data-w><option value="1">1 Würfel</option><option value="2">2 Würfel (Summe)</option></select><button class="knopf" data-leer>Leeren</button>');
  let zaehl = {};
  const baue = () => {
    const w = +d.querySelector("[data-w]").value, werte = w === 1 ? [1, 2, 3, 4, 5, 6] : [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const max = Math.max(1, ...werte.map(v => zaehl[v] || 0)), ges = werte.reduce((s, v) => s + (zaehl[v] || 0), 0);
    inh.innerHTML = `<div class="wz-zeile" style="margin-bottom:14px"><button class="knopf primaer" data-n="1">1× würfeln</button><button class="knopf" data-n="10">10×</button><button class="knopf" data-n="100">100×</button><button class="knopf" data-n="1000">1000×</button><span style="margin-left:10px;font-weight:800">${ges} Würfe</span></div>
      <div class="balken">${werte.map(v => `<div style="height:${(zaehl[v] || 0) / max * 100}%"><span>${zaehl[v] || ""}</span></div>`).join("")}</div>
      <div class="balken-x">${werte.map(v => `<span>${v}</span>`).join("")}</div>`;
    inh.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { for (let i = 0; i < +b.dataset.n; i++) { const s = w === 1 ? zufall(1, 6) : zufall(1, 6) + zufall(1, 6); zaehl[s] = (zaehl[s] || 0) + 1; } baue(); });
  };
  d.querySelector("[data-w]").onchange = () => { zaehl = {}; baue(); };
  d.querySelector("[data-leer]").onclick = () => { zaehl = {}; baue(); };
  baue();
}

/* ---------- Einmaleins-Tabelle ---------- */
function einmaleins(box) {
  const [d, inh] = rahmen(box, "Einmaleins-Reihen", '<select class="knopf" data-r>' + [2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option>${n}</option>`).join("") + "</select>" + neuKnopf);
  const baue = () => {
    const r = +d.querySelector("[data-r]").value, f = Array.from({ length: 10 }, (_, i) => i + 1).sort(() => Math.random() - .5);
    inh.innerHTML = `<div class="rechen-liste">${f.map(x => `<div><span>${x} · ${r} =</span><input class="wz-eingabe" data-l="${x * r}"></div>`).join("")}</div>
      <p style="margin:12px 0 0;color:var(--grau);font-size:14px">Kernaufgaben: 1 · ${r} = ${r}, 2 · ${r} = ${2 * r}, 5 · ${r} = ${5 * r}, 10 · ${r} = ${10 * r}</p>`;
    inh.querySelectorAll("input").forEach(i => pruefFeld(i, i.dataset.l));
  };
  d.querySelector("[data-neu]").onclick = baue; d.querySelector("[data-r]").onchange = baue; baue();
}

/* ---------- Wortarten ---------- */
const SAETZE = [
  "Der/Ar kleine/A Hund/N bellt/V laut/A .", "Die/Ar Kinder/N spielen/V im Garten/N .", "Ich/P lese/V ein/Ar spannendes/A Buch/N .",
  "Der/Ar Igel/N schläft/V im Winter/N .", "Wir/P bauen/V eine/Ar hohe/A Burg/N .", "Die/Ar Sonne/N scheint/V hell/A .",
  "Er/P malt/V einen/Ar bunten/A Drachen/N .", "Das/Ar Eichhörnchen/N sammelt/V viele/A Nüsse/N .", "Sie/P trinkt/V kalten/A Kakao/N .",
  "Die/Ar Lehrerin/N erklärt/V eine/Ar neue/A Aufgabe/N .", "Der/Ar Wind/N weht/V stark/A .", "Du/P findest/V den/Ar alten/A Schlüssel/N ."];
const WA = { N: "Nomen", V: "Verb", A: "Adjektiv", Ar: "Artikel", P: "Pronomen" };
function wortarten(box) {
  const [d, inh] = rahmen(box, "Wortarten bestimmen", neuKnopf);
  const baue = () => {
    const satz = SAETZE[zufall(0, SAETZE.length - 1)].split(" ");
    let wahl = "N";
    inh.innerHTML = `<div class="wa-satz">${satz.map(w => { const [t, a] = w.split("/"); return a ? `<button data-a="${a}">${t}</button>` : `<span>${t}</span>`; }).join(" ")}</div>
      <div class="wa-legende">${Object.entries(WA).map(([k, v]) => `<button class="${k} ${k === wahl ? "an" : ""}" data-w="${k}" style="background:var(--flaeche)">${v}</button>`).join("")}
      <button class="knopf" data-pruef style="margin-left:auto">Prüfen</button></div><p class="wa-erg" style="margin:10px 0 0;font-weight:800"></p>`;
    inh.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { wahl = b.dataset.w; inh.querySelectorAll("[data-w]").forEach(x => x.classList.toggle("an", x === b)); });
    inh.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { b.className = b.className === wahl ? "" : wahl; b.style.outline = ""; });
    inh.querySelector("[data-pruef]").onclick = () => {
      let ok = 0; const alle = inh.querySelectorAll("[data-a]");
      alle.forEach(b => { const gut = b.className === b.dataset.a; b.style.outline = gut ? "" : "3px solid #e2513b"; ok += gut; });
      inh.querySelector(".wa-erg").textContent = ok === alle.length ? "Alles richtig!" : `${ok} von ${alle.length} richtig.`;
    };
  };
  d.querySelector("[data-neu]").onclick = baue; baue();
}

/* ---------- ABC ---------- */
const WOERTER = ["Apfel", "Banane", "Elefant", "Igel", "Mond", "Nase", "Ofen", "Pinsel", "Rabe", "Sonne", "Tiger", "Uhr", "Vogel", "Wolke", "Zebra", "Katze", "Hund", "Fisch", "Gabel", "Dose", "Lampe", "Kerze", "Brot", "Blume", "Baum", "Ball", "Buch", "Maus", "Möhre", "Mütze"];
function abc(box) {
  const [d, inh] = rahmen(box, "Nach dem Abc ordnen", neuKnopf);
  const baue = () => {
    const w = [...WOERTER].sort(() => Math.random() - .5).slice(0, 6), ziel = [...w].sort((a, b) => a.localeCompare(b, "de"));
    let folge = [];
    const zeig = () => {
      inh.innerHTML = `<div class="abc-woerter">${w.map(x => `<button class="${folge.includes(x) ? "n" : ""}" data-w="${x}">${x}</button>`).join("")}</div>
        <p style="margin:14px 0 0;font:20px Andika,Nunito">${folge.map((x, i) => `<span style="color:${x === ziel[i] ? "#23935a" : "#e2513b"};font-weight:700">${i + 1}. ${x}</span>`).join(" &nbsp; ") || "<span style='color:var(--hell)'>Tippe die Wörter in der richtigen Reihenfolge an.</span>"}</p>`;
      inh.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { const x = b.dataset.w; folge = folge.includes(x) ? folge.filter(y => y !== x) : [...folge, x]; zeig(); });
    };
    zeig();
  };
  d.querySelector("[data-neu]").onclick = baue; baue();
}

const REGISTER = { zwanzigerfeld, hundertertafel, stellenwerttafel, uhr, zahlenmauer, zahlenstrahl, wuerfel, einmaleins, wortarten, abc };
return {
  zeige(name, box) {
    const [n, arg] = name.split(":");
    if (n === "rechnen" && GENERATOREN[arg]) return rechnen(box, arg);
    if (REGISTER[n]) return REGISTER[n](box, arg ? +arg : undefined);
  },
};
})();
