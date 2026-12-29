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
  d.classList.add("wz-breit");
  let bedarf = 0, breit = 80;   // bedarf: Breite einer Aufgabe samt Feld
  /* so viele Spalten wie passen, aber nur volle Reihen (12 Aufgaben: 6, 4, 3, 2 oder 1) */
  const spalten = () => {
    const rl = inh.querySelector(".rechen-liste"), n = rl.children.length;
    if (!rl.clientWidth) return;   // Reiter noch zu: gemessen wird, sobald er aufgeht
    if (!bedarf) {
      rl.style.setProperty("--l", "auto");
      const max = Math.max(...[...rl.querySelectorAll("span")].map(x => x.scrollWidth));
      rl.style.setProperty("--l", max + "px"); bedarf = max + breit + 8;
    }
    let k = Math.max(1, Math.min(n, Math.floor((rl.clientWidth + 24) / (bedarf + 24))));
    while (n % k) k--;
    rl.style.gridTemplateColumns = `repeat(${k},minmax(0,1fr))`;
  };
  const fuelle = () => {
    const zahl = typ.startsWith("schriftlich") || typ === "runden" ? 6 : 12;
    const liste = Array.from({ length: zahl }, () => GENERATOREN[typ]());
    breit = Math.max(...liste.map(([, l]) => String(l).length)) > 4 ? 120 : 80;
    inh.innerHTML = `<div class="rechen-liste">${liste.map(([a, l]) =>
      `<div><span>${a} =</span><input class="wz-eingabe" style="width:${breit}px" data-l="${l}"></div>`).join("")}</div>`;
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { bedarf = 0; spalten(); });
    inh.querySelectorAll("input").forEach(i => pruefFeld(i, v => v.replace(/\s/g, "").toLowerCase() === i.dataset.l.replace(/\s/g, "").toLowerCase()));
  };
  d.querySelector("[data-neu]").onclick = fuelle; fuelle();
  if (window.ResizeObserver) new ResizeObserver(spalten).observe(d);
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
      <table class="swt"><tr>${st.map(x => `<th class="s${x}">${x}</th>`).join("")}</tr><tr>${[...s].map((c, i) => `<td class="s${st[i]}">${c.trim()}</td>`).join("")}</tr></table>
      <p class="swt-summe">${zerlegung(n)}</p>`;
    const i = inh.querySelector("[data-zahl]");
    i.oninput = () => { const v = parseInt(i.value.replace(/\D/g, "") || "0", 10); if (v <= 9999999) { zeig(v); const j = inh.querySelector("[data-zahl]"); j.focus(); j.setSelectionRange(99, 99); } };
  };
  const zerlegung = n => { const t = [], s = String(n); [...s].forEach((c, i) => { if (c !== "0") t.push([c + "0".repeat(s.length - 1 - i), st[st.length - s.length + i]]); }); return t.length > 1 ? tausender(n) + " = " + t.map(([x, k]) => `<b class="s${k}">${tausender(+x)}</b>`).join(" + ") : ""; };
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
  const [d, inh] = rahmen(box, "Zahlenstrahl", `<select class="knopf" data-b>${[20, 100, 1000].map(n => `<option value="${n}"${n === bis ? " selected" : ""}>bis ${n}</option>`).join("")}</select>` + neuKnopf);
  const baue = () => {
    const b = +d.querySelector("[data-b]").value, teil = b === 20 ? 1 : b / 100, x = zufall(1, b / teil - 1) * teil;   // der Pfeil steht immer auf einem Strich
    const w = 760, px = v => 20 + v / b * (w - 40);
    let s = "";
    for (let v = 0; v <= b; v += b / 100 * (b === 20 ? 5 : 1)) { const gross = v % (b / 10) === 0, mittel = v % (b / 20) === 0; s += `<line x1="${px(v)}" x2="${px(v)}" y1="${gross ? 30 : mittel ? 36 : 40}" y2="54" stroke="var(--tinte)" stroke-width="${gross ? 2 : 1}"/>${gross ? `<text x="${px(v)}" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="var(--tinte)" stroke="none">${v}</text>` : ""}`; }
    inh.innerHTML = `<svg viewBox="0 0 ${w} 110" style="width:100%;max-width:${w}px"><line x1="20" x2="${w - 14}" y1="54" y2="54" stroke="var(--tinte)" stroke-width="2"/>${s}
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

/* ================= Werken ================= */
/* INK: Linien auf hellen Teilen, bleibt immer dunkel. LINIE und GRUND: direkt auf der Karte, wechseln im dunklen Modus mit. */
const INK = "#1e2633", LINIE = "var(--tinte)", GRUND = "var(--karte)";
const svgEl = (w, h, inhalt, stil = "") => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w * 1.6}px;display:block;fill:var(--tinte);stroke:none;stroke-width:0;${stil}" stroke-linecap="round" stroke-linejoin="round">${inhalt}</svg>`;

/* ---------- Methodische Reihe ordnen ---------- */
const REIHEN = {
  "Papierschiff falten": ["Blatt quer in der Mitte falten", "Ecken oben zur Mitte falten", "untere Streifen nach oben klappen", "Ecken einschlagen und zum Quadrat öffnen", "Spitzen nach oben ziehen – fertig"],
  "Kleisterpapier": ["Arbeitsplatz abdecken", "Kleister mit Farbe anrühren", "Kleister auf das Papier streichen", "Muster mit Kamm oder Fingern ziehen", "Bogen trocknen lassen", "glatt pressen"],
  "Papier schöpfen": ["Altpapier einweichen", "zu Brei pürieren", "Sieb mit Deckel eintauchen und waagrecht herausheben", "auf ein Tuch gautschen", "Wasser herauspressen", "trocknen lassen"],
  "Kordel drehen": ["Faden abmessen und Enden verknoten", "Faden spannen und verdrehen", "in der Mitte fassen und zusammenlegen", "loslassen – die Kordel dreht sich", "Enden verknoten"],
  "Pappe beziehen": ["Bezugspapier mit Einschlag zuschneiden", "Papier einkleistern", "Pappe auflegen und glatt streichen", "Ecken schräg abschneiden", "Ränder einschlagen", "unter Gewicht trocknen"],
  "Leiste sägen": ["Bezugskante prüfen", "Länge messen und anreißen", "Leiste in die Sägelade legen", "neben der Linie ansägen", "mit langen Zügen durchsägen", "Schnittkante schleifen"],
  "Weben": ["Kettfäden spannen", "Schuss über und unter die Kette führen", "Reihe anschlagen", "nächste Reihe umgekehrt weben", "Gewebe abnehmen", "Kettfäden verknoten"],
};
function reihe(box) {
  const namen = Object.keys(REIHEN);
  let welche = namen[0];
  const [d, inh] = rahmen(box, "Arbeitsschritte ordnen", `<select class="knopf" data-wahl>${namen.map(n => `<option>${n}</option>`).join("")}</select>` + neuKnopf);
  const baue = () => {
    const ziel = REIHEN[welche], w = [...ziel].sort(() => Math.random() - .5);
    let folge = [];
    const zeig = () => {
      const fertig = folge.length === ziel.length, ok = folge.every((x, i) => x === ziel[i]);
      inh.innerHTML = `<div class="abc-woerter" style="font:16px Nunito;font-weight:700">${w.map(x => `<button class="${folge.includes(x) ? "n" : ""}" data-w="${x}">${x}</button>`).join("")}</div>
        <ol style="margin:14px 0 0;padding-left:22px;font-weight:700">${folge.map((x, i) => `<li style="color:${x === ziel[i] ? "#23935a" : "#e2513b"}">${x}</li>`).join("") || ""}</ol>
        <p style="margin:8px 0 0;font-weight:800;color:${ok ? "#23935a" : "var(--hell)"}">${fertig ? (ok ? "Richtige Reihenfolge!" : "Noch nicht ganz – tippe Schritte an, um sie zu entfernen.") : "Tippe die Schritte in der richtigen Reihenfolge an."}</p>`;
      inh.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { const x = b.dataset.w; folge = folge.includes(x) ? folge.filter(y => y !== x) : [...folge, x]; zeig(); });
    };
    zeig();
  };
  d.querySelector("[data-wahl]").onchange = e => { welche = e.target.value; baue(); };
  d.querySelector("[data-neu]").onclick = baue; baue();
}

/* ---------- Stahlmaßstab ablesen ---------- */
function massstab(box) {
  const [d, inh] = rahmen(box, "Stahlmaßstab ablesen", '<button class="knopf" data-art>cm / mm</button>' + neuKnopf);
  let mm = true;
  const baue = () => {
    const wert = mm ? zufall(12, 118) : zufall(1, 11) * 10, px = 3.2, x0 = 20;
    let striche = "";
    for (let i = 0; i <= 120; i++) {
      const h = i % 10 === 0 ? 22 : i % 5 === 0 ? 15 : 9, x = x0 + i * px;
      striche += `<line x1="${x}" y1="30" x2="${x}" y2="${30 + h}" stroke="${INK}" stroke-width="${i % 10 ? .8 : 1.4}"/>`;
      if (i % 10 === 0) striche += `<text x="${x + (i === 0 ? 6 : i === 120 ? -9 : 0)}" y="72" font-size="11" font-weight="800" text-anchor="middle" font-family="Nunito" fill="${INK}">${i / 10}</text>`;
    }
    const xm = x0 + wert * px;
    inh.innerHTML = svgEl(420, 120, `<rect x="0" y="86" width="420" height="30" fill="#d9a66b" stroke="${INK}" stroke-width="2" rx="3"/>
      <rect x="${x0}" y="28" width="${120 * px}" height="50" fill="#dfe5ea" stroke="${INK}" stroke-width="2" rx="3"/>${striche}
      <line x1="${xm}" y1="10" x2="${xm}" y2="110" stroke="#e2513b" stroke-width="2.5"/><path d="M${xm - 6} 8 L${xm + 6} 8 L${xm} 18Z" fill="#e2513b"/>`) +
      `<div class="wz-zeile" style="margin-top:10px">Wo ist der Strich? <input class="wz-eingabe" data-frage style="width:90px"> ${mm ? "mm" : "cm"}</div>`;
    pruefFeld(inh.querySelector("[data-frage]"), mm ? wert : wert / 10);
  };
  d.querySelector("[data-art]").onclick = () => { mm = !mm; baue(); };
  d.querySelector("[data-neu]").onclick = baue; baue();
}

/* ---------- Stromkreis-Baukasten ---------- */
const TEILE = { kabel: ["Kabel", true], luecke: ["Lücke", false], klammer: ["Büroklammer", true], muenze: ["Münze", true], alu: ["Alufolie", true], holz: ["Holz", false], gummi: ["Gummi", false], papier: ["Papier", false] };
function stromkreis(box) {
  const [d, inh] = rahmen(box, "Stromkreis-Baukasten", '<button class="knopf" data-art>Reihe / parallel</button>');
  let parallel = false, schalter = [true, true], lueckeA = "kabel", lueckeB = "kabel";
  const lampe = (x, y, an, hell = 1) => `${an ? `<circle cx="${x}" cy="${y}" r="${16 + 8 * hell}" fill="#ffe27a" opacity="${.35 + .4 * hell}"/>` : ""}<circle cx="${x}" cy="${y}" r="13" fill="${an ? "#fff3b0" : "#fff"}" stroke="${INK}" stroke-width="2.4"/><path d="M${x - 9} ${y - 9} L${x + 9} ${y + 9} M${x - 9} ${y + 9} L${x + 9} ${y - 9}" stroke="${INK}" stroke-width="2.2"/>`;
  const batt = (x, y) => `<path d="M${x} ${y - 30} V${y - 10} M${x - 16} ${y - 10} H${x + 16} M${x - 9} ${y + 2} H${x + 9} M${x} ${y + 2} V${y + 30}" stroke="${LINIE}" stroke-width="2.4" fill="none"/><path d="M${x - 9} ${y + 2} H${x + 9}" stroke="${LINIE}" stroke-width="6"/><text x="${x + 20}" y="${y - 12}" font-size="14" font-weight="800" font-family="Nunito">+</text>`;
  const schalt = (x, y, zu, i) => `<g data-s="${i}" style="cursor:pointer"><rect x="${x - 24}" y="${y - 22}" width="48" height="36" fill="transparent"/><circle cx="${x - 16}" cy="${y}" r="3.4" fill="${LINIE}"/><circle cx="${x + 16}" cy="${y}" r="3.4" fill="${LINIE}"/><line x1="${x - 16}" y1="${y}" x2="${zu ? x + 16 : x + 12}" y2="${zu ? y : y - 16}" stroke="${LINIE}" stroke-width="2.6"/></g>`;
  const luecke = (x, y, t) => TEILE[t][1] && t !== "luecke" && t !== "kabel" ? `<rect x="${x - 22}" y="${y - 8}" width="44" height="16" rx="4" fill="${t === "muenze" ? "#e8b84a" : t === "alu" ? "#dfe5ea" : "#c4ccd4"}" stroke="${LINIE}" stroke-width="1.6"/>`
    : t === "kabel" ? `<line x1="${x - 22}" y1="${y}" x2="${x + 22}" y2="${y}" stroke="${LINIE}" stroke-width="2.4"/>`
    : t === "luecke" ? "" : `<rect x="${x - 22}" y="${y - 8}" width="44" height="16" rx="4" fill="${t === "holz" ? "#d9a66b" : t === "gummi" ? "#2b3d66" : "#ffffff"}" stroke="${LINIE}" stroke-width="1.6"/>`;
  const wahl = (k, v) => `<label style="font-weight:700">${k}: <select class="knopf" data-l="${k}">${Object.entries(TEILE).map(([n, [t]]) => `<option value="${n}" ${n === v ? "selected" : ""}>${t}</option>`).join("")}</select></label>`;
  const zeich = () => {
    const leitA = TEILE[lueckeA][1], leitB = TEILE[lueckeB][1];
    let svg = "", text = "";
    if (!parallel) {
      const zu = schalter[0] && leitA, hell = .45;
      svg = `<path d="M60 40 H360 V180 H60 Z" fill="none" stroke="${LINIE}" stroke-width="2.4"/>
        <rect x="52" y="81" width="16" height="58" fill="${GRUND}"/><rect x="195" y="172" width="30" height="16" fill="${GRUND}"/><rect x="352" y="89" width="16" height="42" fill="${GRUND}"/>
        ${batt(60, 110)}${lampe(170, 40, zu, hell)}${lampe(310, 40, zu, hell)}${schalt(210, 180, schalter[0], 0)}<rect x="344" y="84" width="32" height="52" rx="6" fill="none" stroke="#9aa3ad" stroke-width="1.4" stroke-dasharray="4 3"/><g transform="rotate(90 360 110)">${luecke(360, 110, lueckeA)}</g>
        <text x="380" y="114" font-size="13" font-weight="800" font-family="Nunito">A</text>`;
      text = zu ? "Der Kreis ist geschlossen: Beide Lampen leuchten – in Reihe etwas schwächer." : !schalter[0] ? "Der Schalter ist offen – der Kreis ist unterbrochen." : `${TEILE[lueckeA][0]} leitet nicht – der Kreis ist unterbrochen.`;
    } else {
      const a = schalter[0] && leitA, b = schalter[1] && leitB;
      svg = `<path d="M60 40 H360 V180 H60 Z M220 40 V180" fill="none" stroke="${LINIE}" stroke-width="2.4"/>
        <rect x="52" y="81" width="16" height="58" fill="${GRUND}"/><rect x="114" y="32" width="32" height="16" fill="${GRUND}"/><rect x="274" y="172" width="32" height="16" fill="${GRUND}"/>
        <path d="M220 118 V162 M360 118 V162" stroke="${GRUND}" stroke-width="8"/>
        ${batt(60, 110)}${lampe(220, 70, a, 1)}${lampe(360, 70, b, 1)}
        <rect x="204" y="114" width="32" height="52" rx="6" fill="none" stroke="#9aa3ad" stroke-width="1.4" stroke-dasharray="4 3"/><rect x="344" y="114" width="32" height="52" rx="6" fill="none" stroke="#9aa3ad" stroke-width="1.4" stroke-dasharray="4 3"/><g transform="rotate(90 220 140)">${luecke(220, 140, lueckeA)}</g><g transform="rotate(90 360 140)">${luecke(360, 140, lueckeB)}</g>

        ${schalt(130, 40, schalter[0], 0)}${schalt(290, 180, schalter[1], 1)}
        <text x="240" y="146" font-size="13" font-weight="800" font-family="Nunito">A</text><text x="380" y="146" font-size="13" font-weight="800" font-family="Nunito">B</text>`;
      text = a && b ? "Beide Zweige sind geschlossen: Beide Lampen leuchten hell." : a || b ? "Ein Zweig ist unterbrochen – die andere Lampe leuchtet trotzdem weiter." : "Beide Zweige sind unterbrochen.";
    }
    inh.innerHTML = svgEl(420, 210, svg) + `<div class="wz-zeile" style="margin-top:10px">${wahl("A", lueckeA)}${parallel ? wahl("B", lueckeB) : ""}<span style="color:var(--hell);font-size:13px">Schalter antippen zum Öffnen und Schließen</span></div>
      <p style="margin:8px 0 0;font-weight:800">${text}</p>`;
    inh.querySelectorAll("[data-s]").forEach(g => g.onclick = () => { schalter[+g.dataset.s] = !schalter[+g.dataset.s]; zeich(); });
    inh.querySelectorAll("[data-l]").forEach(sel => sel.onchange = () => { if (sel.dataset.l === "A") lueckeA = sel.value; else lueckeB = sel.value; zeich(); });
  };
  d.querySelector("[data-art]").onclick = () => { parallel = !parallel; zeich(); };
  zeich();
}

/* ---------- Riemengetriebe ---------- */
function riemen(box) {
  const [d, inh] = rahmen(box, "Riemengetriebe", '<button class="knopf" data-art>offen / gekreuzt</button>');
  let r1 = 20, r2 = 40, kreuz = false, w = 0, letzte = 0, lauf = true;
  inh.innerHTML = `<div data-bild></div><div class="wz-zeile" style="margin-top:10px">
    <label style="font-weight:700">Antrieb <input type="range" min="10" max="50" value="${r1}" data-r="1"></label>
    <label style="font-weight:700">Abtrieb <input type="range" min="10" max="50" value="${r2}" data-r="2"></label>
    <button class="knopf" data-lauf>Pause</button></div><p data-text style="margin:8px 0 0;font-weight:800"></p>`;
  const bild = inh.querySelector("[data-bild]");
  const scheibe = (x, y, r, a, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="${r - 5}" fill="none" stroke="#00000030" stroke-width="1.4"/>
    <line x1="${x}" y1="${y}" x2="${x + (r - 6) * Math.cos(a)}" y2="${y + (r - 6) * Math.sin(a)}" stroke="#e2513b" stroke-width="3"/><circle cx="${x}" cy="${y}" r="3" fill="${INK}"/>`;
  const text = () => {
    const v = r1 / r2, f = v.toLocaleString("de-DE", { maximumFractionDigits: 2 });
    inh.querySelector("[data-text]").textContent = `Dreht sich der Antrieb 1-mal, dreht sich der Abtrieb ${f}-mal – ${v > 1 ? "schneller" : v < 1 ? "langsamer" : "gleich schnell"}, ${kreuz ? "in Gegenrichtung" : "in gleicher Richtung"}.`;
  };
  const zeich = () => {
    const x1 = 90, x2 = 250, y = 70, a2 = (kreuz ? -1 : 1) * w * r1 / r2;
    const riemen = kreuz ? `<line x1="${x1}" y1="${y - r1}" x2="${x2}" y2="${y + r2}" stroke="${LINIE}" stroke-width="3"/><line x1="${x1}" y1="${y + r1}" x2="${x2}" y2="${y - r2}" stroke="${LINIE}" stroke-width="3"/>`
      : `<line x1="${x1}" y1="${y - r1}" x2="${x2}" y2="${y - r2}" stroke="${LINIE}" stroke-width="3"/><line x1="${x1}" y1="${y + r1}" x2="${x2}" y2="${y + r2}" stroke="${LINIE}" stroke-width="3"/>`;
    bild.innerHTML = svgEl(340, 140, riemen + scheibe(x1, y, r1, w, "#f6c445") + scheibe(x2, y, r2, a2, "#7fb6f0") +
      `<text x="${x1}" y="136" text-anchor="middle" font-size="12" font-weight="800" font-family="Nunito">Antrieb</text><text x="${x2}" y="136" text-anchor="middle" font-size="12" font-weight="800" font-family="Nunito">Abtrieb</text>`);
  };
  const schritt = t => {
    if (!d.isConnected) return;
    if (lauf) w += Math.min(.05, (t - letzte) / 1000 * 2.2);
    letzte = t; zeich(); requestAnimationFrame(schritt);
  };
  inh.querySelectorAll("[data-r]").forEach(r => r.oninput = () => { if (r.dataset.r === "1") r1 = +r.value; else r2 = +r.value; text(); });
  inh.querySelector("[data-lauf]").onclick = e => { lauf = !lauf; e.target.textContent = lauf ? "Pause" : "Weiter"; };
  d.querySelector("[data-art]").onclick = () => { kreuz = !kreuz; text(); };
  text(); requestAnimationFrame(t => { letzte = t; schritt(t); });
}

/* ---------- Roboterspiel ---------- */
function roboter(box) {
  const [d, inh] = rahmen(box, "Roboterspiel", neuKnopf);
  const N = 5, K = 48;
  let ziel, prog = [], pos, laeuft = false;
  const neu = () => { ziel = [zufall(1, 4), zufall(0, 3)]; prog = []; pos = { x: 0, y: 4, r: 0 }; zeich(); };
  const DX = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const SYM = { v: "↑", r: "↻", l: "↺" };
  const zeich = (meldung = "") => {
    let feld = "";
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) feld += `<rect x="${i * K}" y="${j * K}" width="${K}" height="${K}" fill="${(i + j) % 2 ? "#fff" : "#f3ede3"}" stroke="#c9c3b8" stroke-width="1"/>`;
    const sx = ziel[0] * K + K / 2, sy = ziel[1] * K + K / 2;
    let stern = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 6 : 14; stern += `${sx + rr * Math.cos(a)},${sy + rr * Math.sin(a)} `; }
    const rx = pos.x * K + K / 2, ry = pos.y * K + K / 2;
    const rob = `<g transform="translate(${rx} ${ry}) rotate(${pos.r * 90})"><rect x="-15" y="-15" width="30" height="30" rx="7" fill="#f6c445" stroke="${INK}" stroke-width="2.4"/><circle cx="-6" cy="-4" r="2.6" fill="${INK}"/><circle cx="6" cy="-4" r="2.6" fill="${INK}"/><path d="M-8 -15 L0 -24 L8 -15" fill="none" stroke="${INK}" stroke-width="2.6"/></g>`;
    inh.innerHTML = `<div style="display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start"><div style="width:240px">${svgEl(N * K, N * K, feld + `<polygon points="${stern}" fill="#f6c445" stroke="${INK}" stroke-width="1.6"/>` + rob)}</div>
      <div style="flex:1;min-width:200px"><div class="wz-zeile">${Object.entries(SYM).map(([k, s]) => `<button class="knopf" data-b="${k}" style="font-size:22px;min-width:52px">${s}</button>`).join("")}</div>
      <div style="margin:12px 0;min-height:44px;display:flex;flex-wrap:wrap;gap:6px">${prog.map((b, i) => `<span data-i="${i}" style="cursor:pointer;display:inline-grid;place-items:center;width:34px;height:34px;border-radius:8px;color:#fff;font-size:20px;background:${b === "v" ? "#2d6cdf" : "#e2513b"}">${SYM[b]}</span>`).join("") || '<span style="color:var(--hell)">Programm: Befehle antippen</span>'}</div>
      <div class="wz-zeile"><button class="knopf" data-start>Start</button><button class="knopf" data-leer>Löschen</button></div>
      <p style="margin:10px 0 0;font-weight:800">${meldung}</p></div></div>`;
    inh.querySelectorAll("[data-b]").forEach(b => b.onclick = () => { if (!laeuft && prog.length < 20) { prog.push(b.dataset.b); zeich(); } });
    inh.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { if (!laeuft) { prog.splice(+b.dataset.i, 1); zeich(); } });
    inh.querySelector("[data-leer]").onclick = () => { if (!laeuft) { prog = []; pos = { x: 0, y: 4, r: 0 }; zeich(); } };
    inh.querySelector("[data-start]").onclick = start;
  };
  const start = async () => {
    if (laeuft) return; laeuft = true; pos = { x: 0, y: 4, r: 0 }; zeich();
    for (const b of prog) {
      await new Promise(r => setTimeout(r, 450));
      if (!d.isConnected) return;
      if (b === "r") pos.r = (pos.r + 1) % 4; else if (b === "l") pos.r = (pos.r + 3) % 4;
      else { const nx = pos.x + DX[pos.r][0], ny = pos.y + DX[pos.r][1]; if (nx < 0 || ny < 0 || nx >= N || ny >= N) { laeuft = false; zeich("Achtung, der Roboter würde vom Feld fallen!"); return; } pos.x = nx; pos.y = ny; }
      zeich();
    }
    laeuft = false;
    zeich(pos.x === ziel[0] && pos.y === ziel[1] ? "Geschafft – der Roboter ist am Stern!" : "Noch nicht am Ziel. Verbessere dein Programm.");
  };
  d.querySelector("[data-neu]").onclick = () => { if (!laeuft) neu(); };
  neu();
}

/* ---------- Nachbarschaftstabelle (Gemüse): Tabelle, Auswahl prüfen, als PDF quer drucken ---------- */
/* Spur von einem Feld zu den beiden Namen: Zeile links davon, Spalte darüber; die Namen in Grün bzw. Rot */
function nbSpur(D, r, c) {
  if (r == null || c == null || r === c) return null;
  const v = D.m[r][c], zellen = new Set([`${r},${c}`]);
  for (let q = 0; q < c; q++) zellen.add(`${r},${q}`);
  for (let q = 0; q < r; q++) zellen.add(`${q},${c}`);
  return { r, c, v, zellen, nameKl: v === "g" ? "nb-ng" : v === "r" ? "nb-nr" : "nb-nn" };
}
function nachbarnTabelle(D, cls = "nb", sp = null) {
  const N = D.namen, M = D.m;
  const kopf = N.map((x, c) => `<th class="nb-k${sp && sp.c === c ? " " + sp.nameKl : ""}" data-c="${c}"><span>${x}</span></th>`).join("");
  const zeilen = N.map((x, r) => `<tr data-r="${r}"><th class="nb-z${sp && sp.r === r ? " " + sp.nameKl : ""}" data-r="${r}">${x}</th>${N.map((_, c) => {
    const v = M[r][c], hl = sp && sp.zellen.has(`${r},${c}`) ? (sp.r === r && sp.c === c ? " hl hl-ziel" : " hl") : "";
    return r === c ? `<td class="nb-x" data-r="${r}" data-c="${c}"></td>` : `<td class="nb-${v === "." ? "0" : v}${hl}" data-r="${r}" data-c="${c}"></td>`;
  }).join("")}</tr>`).join("");
  return `<table class="${cls}${sp ? " fokus" : ""}"><thead><tr><th class="nb-e"></th>${kopf}</tr></thead><tbody>${zeilen}</tbody></table>`;
}
function nachbarnDruck(D, sp = null) {
  const css = `@page{size:A4 landscape;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;padding:7mm;font-family:Nunito,Arial,sans-serif;color:#1e2633}
h1{font-size:14pt;margin:0 0 .5mm}.leg{font-size:8.5pt;margin:0 0 2.5mm;display:flex;gap:6mm;align-items:center;color:#444}
.leg i{display:inline-block;width:4.2mm;height:4.2mm;vertical-align:-1mm;margin-right:1.5mm}
table{border-collapse:collapse;width:calc(100% - 16mm);table-layout:fixed}th,td{border:.25mm solid #222;padding:0}
th.nb-e{border:0;width:26mm}th.nb-k{height:30mm;border:0;position:relative;vertical-align:bottom}
th.nb-k span{display:block;position:absolute;left:50%;bottom:1mm;transform-origin:0 100%;transform:rotate(-55deg) translateX(1mm);white-space:nowrap;font-size:7.6pt;font-weight:600}
th.nb-z{text-align:left;font-size:7.4pt;line-height:4.6mm;font-weight:600;padding:0 1.2mm;white-space:nowrap;overflow:hidden;background:#fff}
td{height:4.75mm}td.nb-g{background:#6fbf2a}td.nb-r{background:#e24a1f}td.nb-x{background:#d9dde2}
table.fokus td.nb-g{background:#d6edc3}table.fokus td.nb-r{background:#f8cdbf}table.fokus td.nb-x{background:#f3f4f6}table.fokus td.hl.nb-0{background:#dde1e6}table.fokus td.hl.nb-g{background:#bcd6a6}table.fokus td.hl.nb-r{background:#e6b6a6}table.fokus td.hl-ziel.nb-g{background:#6fbf2a}table.fokus td.hl-ziel.nb-r{background:#e24a1f}td.hl-ziel{box-shadow:inset 0 0 0 .35mm #2f3a46}
th.nb-ng,th.nb-nr,th.nb-nn{font-weight:800}th.nb-ng{color:#3d8c12}th.nb-nr{color:#d23c12}th.nb-nn{color:#4a5562}
.fuss{font-size:7pt;color:#666;margin-top:2mm}`;
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Gute und schlechte Nachbarn im Gemüsebeet</title><style>${css}</style></head><body>
<h1>Gute und schlechte Nachbarn im Gemüsebeet</h1><div class="leg"><span><i style="background:#6fbf2a"></i>gute Nachbarn</span><span><i style="background:#e24a1f"></i>schlechte Nachbarn</span><span><i style="background:#fff;border:.25mm solid #222"></i>keine Angabe</span></div>
${nachbarnTabelle(D, "", sp)}<div class="fuss">Nach Lehnert / Köhler / Benkowitz (2016): Schulgärten anlegen, pflegen, nutzen, Tab. 6 (S. 42 f.), mit einer ergänzenden Nachbarschaftstabelle abgeglichen. Die Angaben gelten nicht für jeden Standort gleich.</div></body></html>`;
}
/* Pop-up zu einem Feld: belegte Gründe, darunter Drucken mit Hervorhebung */
const nbQ = (id, s, n, t = s) => `<a class="nb-q" href="#" data-buch="${id}|${s}">${n} S. ${t}</a>`;
const nbL = ([n, u]) => `<a class="nb-q" href="${window.dateiUrl ? window.dateiUrl(u) : u}" target="_blank" rel="noopener">${n}</a>`;
function nbGruende(D, r, c) {
  const I = window.NACHBARN_INFO || {}, a = D.namen[r], b = D.namen[c], v = D.m[r][c], key = [a, b].sort().join("|");
  const fa = I.familie?.[a], fb = I.familie?.[b], za = I.zehrer?.[a], zb = I.zehrer?.[b], hf = n => I.familie?.[n] === "Hülsenfrüchte";
  const wa = I.wurzel?.[a], wb = I.wurzel?.[b], ka = I.kultur?.[a], kb = I.kultur?.[b];
  const nm = (n, x) => x?.[1] || n, alb = nbL(I.alb || ["ALB Bayern", "#"]), lwg = nbL(I.lwg || ["LWG Bayern", "#"]), s40 = nbQ("lkb", "40", "Handbuch");
  const EZ = ["Kohl", "Blumenkohl", "Lauch", "Sellerie", "Spinat", "Fenchel", "Mangold", "Knoblauch", "Kohlrabi", "Kopfsalat", "Pflücksalat", "Feldsalat", "Chicorée", "Radicchio", "Rote Bete", "Paprika", "Petersilie", "Salat"];
  const vb = (n, pl, sg) => EZ.includes(n) ? sg : pl;
  const g = [];
  if (I.paar?.[key]) g.push(`${I.paar[key][0]} ${I.paar[key][1].map(nbL).join(" ")}`);
  if (v === "g") {
    if (za && zb && za[0] !== zb[0]) g.push(`${nm(a, za)}: ${za[0]}, ${nm(b, zb)}: ${zb[0]} – bei unterschiedlichem Nährstoffbedarf machen sie sich keine Konkurrenz um Mineralstoffe. ${nbQ("lkb", "39", "Handbuch", "39 f.")}`);
    if (wa && wb && Math.abs(wa[0] - wb[0]) >= 30) { const [f, t] = wa[0] < wb[0] ? [[a, wa], [b, wb]] : [[b, wb], [a, wa]];
      g.push(`${nm(...f)} ${vb(nm(...f), "wurzeln", "wurzelt")} nur etwa ${f[1][0]} cm tief, ${nm(...t)} bis etwa ${t[1][0]} cm – sie holen Wasser und Mineralstoffe aus verschiedenen Bodenschichten. ${s40} ${alb}`); }
    if (ka && kb && ka[0] !== kb[0]) { const [sch, la] = ka[0] === "v" ? [[a, ka], [b, kb]] : [[b, kb], [a, ka]];
      g.push(`${nm(...sch)} ${vb(nm(...sch), "wachsen", "wächst")} schnell (im Handbuch Vorkultur), ${nm(...la)} ${vb(nm(...la), "brauchen", "braucht")} lange (Hauptkultur): Der Boden bleibt dauernd durchwurzelt, und ${nm(...sch)} ${vb(nm(...sch), "sind", "ist")} geerntet, bevor ${nm(...la)} den Platz ${vb(nm(...la), "brauchen", "braucht")}. ${s40} ${lwg}`); }
    const ho = (I.hoch || []).includes(a) ? a : (I.hoch || []).includes(b) ? b : null, ni = (I.niedrig || []).includes(a) ? a : (I.niedrig || []).includes(b) ? b : null;
    if (ho && ni) g.push(`${ho} ${vb(ho, "wachsen", "wächst")} hoch, ${ni === "Radieschen/Rettich" ? "Radieschen" : ni} ${vb(ni, "bleiben", "bleibt")} niedrig – unterschiedliche Wuchshöhen beschatten den Boden und schaffen ein günstiges Kleinklima. ${s40}`);
    if (!g.length && fa && fb && fa !== fb) g.push(`${a} (${fa}) und ${b} (${fb}) gehören zu verschiedenen Familien. Gemischte Arten bieten Schädlingen weniger Nahrung, und Krankheiten breiten sich langsamer aus als in Monokulturen. ${nbQ("lkb", "40", "Handbuch")} ${nbQ("gaf", "19", "Gartenfibel")}`);
    if (hf(a) !== hf(b)) g.push(`${hf(a) ? a : b} ${vb(hf(a) ? a : b, "binden", "bindet")} mit Knöllchenbakterien Stickstoff aus der Luft und bilden so natürlichen Dünger. ${nbQ("lkb", "39", "Handbuch")} ${nbQ("gaf", "19", "Gartenfibel")}`);
  }
  if (v === "r") {
    if (fa && fa === fb) g.push(`Beide gehören zu den ${fa}. Pflanzen einer Familie haben oft dieselben Schädlinge – deshalb wechselt man auch bei der Fruchtfolge die Familie. ${s40}`);
    if (za?.[0] === "Starkzehrer" && zb?.[0] === "Starkzehrer") g.push(`Beide sind Starkzehrer und brauchen viele Mineralstoffe. Nachbarn sollen möglichst unterschiedliche Ansprüche an den Boden haben. ${nbQ("lkb", "39", "Handbuch", "39 f.")}`);
    if (wa && wb && wa[0] === wb[0]) g.push(`Beide wurzeln etwa gleich tief (bis ${wa[0]} cm) und konkurrieren in derselben Bodenschicht um Wasser und Mineralstoffe. ${s40} ${alb}`);
    if (a === "Fenchel" || b === "Fenchel") g.push(`Fenchel enthält ätherische Öle, die in Versuchen die Keimung und das Wachstum anderer Pflanzen hemmten. ${nbL(I.fenchel || ["Studie", "#"])}`);
    if (a === "Zucchini" || b === "Zucchini") g.push(`Zucchini bilden sehr große Blätter. Stehen Pflanzen zu eng, nehmen sie sich gegenseitig Licht und Luft. ${lwg}`);
    if (hf(a) && fb === "Lauchgewächse" || hf(b) && fa === "Lauchgewächse") g.push(`Hülsenfrüchte und Lauchgewächse stehen in allen Mischkultur-Tabellen als schlechte Nachbarn.`);
    if ((fa === "Kreuzblütler" && fb === "Lauchgewächse" || fb === "Kreuzblütler" && fa === "Lauchgewächse") && !g.length) g.push(`Kohl und Lauchgewächse stehen in den Mischkultur-Tabellen als schlechte Nachbarn.`);
  }
  const belege = [];
  const lk = I.lkb?.[key];
  if (lk) {
    const wid = lk.length > 1 && new Set(lk.map(x => x[2])).size > 1;
    belege.push(`${wid ? "Im Handbuch widersprüchlich: " : "Handbuch: "}${lk.map(([k, n, w]) => `bei ${k} als ${w === "g" ? "guter" : "schlechter"} Nachbar genannt`).join(", ")}. ${nbQ("lkb", "42", "Tab. 6,", "42 f.")}`);
  } else if (v !== ".") belege.push(`Nur in der ergänzenden Nachbarschaftstabelle, im Handbuch nicht aufgeführt.`);
  const gf = I.gaf?.[key]; if (gf) belege.push(`Gartenfibel: ${gf[0]}. ${nbQ("gaf", "17", "Gartenfibel")}`);
  if (!g.length && v !== ".") g.push(`Die Einstufung beruht auf langjähriger Beobachtung im Garten. ${nbQ("lkb", "40", "Handbuch")}`);
  return { g, belege };
}
function nbPopup(D, sp, drucke) {
  document.querySelector(".nb-pop")?.remove();
  const a = D.namen[sp.r], b = D.namen[sp.c], { g, belege } = nbGruende(D, sp.r, sp.c);
  const urteil = sp.v === "g" ? ["g", "gute Nachbarn"] : sp.v === "r" ? ["r", "schlechte Nachbarn"] : ["n", "keine Angabe"];
  const o = document.createElement("div"); o.className = "nb-pop";
  o.innerHTML = `<div class="nb-pop-k" role="dialog" aria-label="${a} und ${b}"><button class="nb-pop-x" aria-label="Schließen">×</button>
    <h4><span class="nb-pop-u ${urteil[0]}">${urteil[1]}</span>${a} + ${b}</h4>
    ${g.length ? `<ul>${g.map(t => `<li>${t}</li>`).join("")}</ul>` : ""}
    ${belege.length ? `<div class="nb-pop-b">${belege.map(t => `<div>${t}</div>`).join("")}</div>` : ""}
    <button class="knopf nb-pop-d"><svg viewBox="0 0 24 24"><path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/></svg>Tabelle mit Hervorhebung drucken</button></div>`;
  const zu = () => { o.remove(); document.removeEventListener("keydown", esc, true); };
  const esc = e => { if (e.key === "Escape") { e.stopPropagation(); zu(); } };
  o.addEventListener("click", e => { if (e.target === o || e.target.closest(".nb-pop-x")) zu(); else if (e.target.closest("a[data-buch]")) setTimeout(zu, 0); });
  o.querySelector(".nb-pop-d").onclick = () => drucke(sp);
  document.addEventListener("keydown", esc, true);
  document.body.appendChild(o);
}
function nachbarn(box) {
  const D = window.NACHBARN; if (!D) return;
  const N = D.namen, M = D.m, wahl = new Set();
  const [d, inh] = rahmen(box, "Gute und schlechte Nachbarn", '<button class="knopf" data-druck><svg viewBox="0 0 24 24"><path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/></svg>PDF / Drucken (A4 quer)</button>');
  inh.innerHTML = `<div class="nb-hinweis"><span class="nb-g"></span> gute Nachbarn <span class="nb-r"></span> schlechte Nachbarn · Namen anklicken, um Pflanzen zu vergleichen</div><div class="nb-wrap">${nachbarnTabelle(D)}</div><div class="nb-info"></div>`;
  const tab = inh.querySelector("table"), info = inh.querySelector(".nb-info");
  const alle = (sel) => [...tab.querySelectorAll(sel)];
  const zeige = () => {
    alle(".sel").forEach(e => e.classList.remove("sel"));
    wahl.forEach(i => { alle(`[data-r="${i}"]`).forEach(e => e.classList.add("sel")); alle(`th[data-c="${i}"]`).forEach(e => e.classList.add("sel")); });
    const w = [...wahl];
    if (!w.length) { info.innerHTML = ""; return; }
    if (w.length === 1) {
      const i = w[0], g = N.filter((_, j) => M[i][j] === "g"), r = N.filter((_, j) => M[i][j] === "r");
      info.innerHTML = `<b>${N[i]}</b><div><span class="nb-g">✓</span> ${g.join(", ") || "–"}</div><div><span class="nb-r">✕</span> ${r.join(", ") || "–"}</div>`;
    } else {
      const z = []; for (let a = 0; a < w.length; a++) for (let b = a + 1; b < w.length; b++) { const v = M[w[a]][w[b]]; z.push(`<span class="nb-paar ${v === "g" ? "g" : v === "r" ? "r" : ""}">${v === "g" ? "✓" : v === "r" ? "✕" : "–"} ${N[w[a]]} + ${N[w[b]]}</span>`); }
      info.innerHTML = z.join("");
    }
  };
  const loesche = () => { tab.classList.remove("fokus"); alle(".hl, .hl-ziel").forEach(x => x.classList.remove("hl", "hl-ziel")); alle(".nb-ng, .nb-nr, .nb-nn").forEach(x => x.classList.remove("nb-ng", "nb-nr", "nb-nn")); };
  const drucke = (sp = null) => {
    const f = document.createElement("iframe"); f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0"; f.srcdoc = nachbarnDruck(D, sp);
    f.onload = () => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch { /* Druck nicht möglich */ } setTimeout(() => f.remove(), 60000); };
    document.body.appendChild(f);
  };
  tab.addEventListener("click", e => {
    const td = e.target.closest("td");
    if (td) { const sp = nbSpur(D, +td.dataset.r, +td.dataset.c); if (sp) nbPopup(D, sp, drucke); return; }
    const h = e.target.closest("th.nb-z, th.nb-k"); if (!h) return; const i = +(h.dataset.r ?? h.dataset.c); wahl.has(i) ? wahl.delete(i) : wahl.add(i); zeige();
  });
  tab.addEventListener("mouseover", e => {
    const c = e.target.closest("td"); loesche(); if (!c) return;
    const sp = nbSpur(D, +c.dataset.r, +c.dataset.c); if (!sp) return;
    sp.zellen.forEach(k => { const [r, q] = k.split(","); tab.querySelector(`td[data-r="${r}"][data-c="${q}"]`)?.classList.add("hl"); });
    c.classList.add("hl-ziel"); tab.classList.add("fokus");
    tab.querySelector(`th.nb-z[data-r="${sp.r}"]`)?.classList.add(sp.nameKl); tab.querySelector(`th.nb-k[data-c="${sp.c}"]`)?.classList.add(sp.nameKl);
  });
  tab.addEventListener("mouseleave", loesche);
  d.querySelector("[data-druck]").onclick = () => drucke();
}

/* ---------- Okulieren in fünf Schritten (LKB 2016, Abb. 29, S. 57) ---------- */
const OKU = [["Juli", "Ein Auge der Edelsorte wird unter die Rinde einer Unterlage geschoben."], ["August", "Das Rindenstück wächst an, erkennbar am Ablösen des Blattstielrests."],
  ["November", "Die Unterlage wird 10 cm über der Veredlung abgeschnitten und mit Baumwachs verstrichen."], ["Mai", "Der aus der Knospe wachsende Trieb wird am Stummel der Unterlage angebunden (Windbruchgefahr!)."],
  ["Herbst", "Der Stummel der Unterlage wird weggeschnitten und die Wunde mit Baumwachs verstrichen."]];
function okulieren(box) {
  const bild = i => `bilder/schulgarten/buch/okulieren-${i + 1}-lkb57.svg`;
  let modus = "schritte", i = 0, folge = [], mix = [];
  const [d, inh] = rahmen(box, "Okulieren in fünf Schritten", '<button class="knopf" data-m="schritte">Schritt für Schritt</button><button class="knopf" data-m="ordnen">Reihenfolge üben</button>');
  const neu = () => { mix = [0, 1, 2, 3, 4].sort(() => Math.random() - .5); folge = []; };
  const zeig = () => {
    d.querySelectorAll("[data-m]").forEach(b => b.classList.toggle("an", b.dataset.m === modus));
    if (modus === "schritte") {
      inh.innerHTML = `<div class="oku-nav">${OKU.map((o, k) => `<button class="knopf${k === i ? " an" : ""}" data-k="${k}">${k + 1} · ${o[0]}</button>`).join("")}</div>
        <div class="oku-gross"><img src="${bild(i)}" alt="" draggable="false"></div><p class="oku-text"><b>${OKU[i][0]}:</b> ${OKU[i][1]}</p>`;
      inh.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { i = +b.dataset.k; zeig(); });
    } else {
      const fertig = folge.length === 5;
      inh.innerHTML = `<p class="oku-text" style="margin:0 0 8px">Tippe die Bilder in der richtigen Reihenfolge an.</p><div class="oku-reihe">${mix.map(k => { const pos = folge.indexOf(k);
        return `<button class="oku-k${pos >= 0 ? " ok" : ""}" data-k="${k}"><img src="${bild(k)}" alt="" draggable="false">${pos >= 0 ? `<span class="oku-n">${pos + 1}</span>` : ""}</button>`; }).join("")}</div>
        <p class="oku-text" style="font-weight:800;color:#23935a">${fertig ? "Richtig! Juli → August → November → Mai → Herbst" : ""}</p>`;
      inh.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const k = +b.dataset.k; if (folge.includes(k)) return;
        if (k === folge.length) { folge.push(k); zeig(); } else { b.classList.add("falsch"); setTimeout(() => b.classList.remove("falsch"), 500); } });
    }
  };
  d.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { modus = b.dataset.m; if (modus === "ordnen") neu(); zeig(); });
  neu(); zeig();
}

/* ---------- Sudoku: Einstieg in das eigenständige Spiel (Ordner sudoku/) ---------- */
function sudoku(box) {
  const [, inh] = rahmen(box, "Sudoku"), z = "1..4.41.2.4..3.1", k = 40;
  const linie = (d, w) => `<path d="${d}" fill="none" stroke="${LINIE}" stroke-width="${w}"/>`;
  inh.innerHTML = `<div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap"><div style="width:150px">${svgEl(166, 166, `<g transform="translate(3 3)">${linie("M40 0V160M120 0V160M0 40H160M0 120H160", 1)}${linie("M0 0H160V160H0ZM80 0V160M0 80H160", 2.6)}${[...z].map((v, i) => v === "." ? "" : `<text x="${i % 4 * k + 20}" y="${Math.floor(i / 4) * k + 29}" text-anchor="middle" font-size="25" font-weight="800" font-family="Nunito" fill="${LINIE}">${v}</text>`).join("")}</g>`)}</div>
    <div style="flex:1;min-width:190px"><p style="margin:0 0 12px;font-weight:700">Vom Kindersudoku mit 4 × 4 Feldern bis 9 × 9</p><a class="knopf primaer" href="../sudoku/?von=grundschule">Spielen</a></div></div>`;
}

const REGISTER = { sudoku, okulieren, nachbarn, zwanzigerfeld, hundertertafel, stellenwerttafel, uhr, zahlenmauer, zahlenstrahl, wuerfel, einmaleins, wortarten, abc, reihe, massstab, stromkreis, riemen, roboter };
return {
  zeige(name, box) {
    const [n, arg] = name.split(":");
    if (n === "rechnen" && GENERATOREN[arg]) return rechnen(box, arg);
    if (n === "lieder" || n === "rhythmus") { const [, inh] = rahmen(box, n === "lieder" ? "Lieder anhören und mitsingen" : "Rhythmusbaukasten"); window.MusikWerkzeug?.(inh, n, arg); return; }
    if (REGISTER[n]) return REGISTER[n](box, arg ? +arg : undefined);
  },
};
})();
