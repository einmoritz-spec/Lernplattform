/* Feste auf der Startseite: wann sie sind, was sich dann in der Landschaft ändert und was sich antippen lässt */
window.SzFeste = (() => {
"use strict";
const TAG = 864e5, tag = (j, m, t) => new Date(j, m - 1, t), plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
/* Ostersonntag nach dem gregorianischen Kalender */
function ostern(j) { const a = j % 19, b = j / 100 | 0, c = j % 100, d = b >> 2, e = b % 4, g = (8 * b + 13) / 25 | 0, h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = (a + 11 * h + 22 * l) / 451 | 0, n = h + l - 7 * m + 114; return tag(j, n / 31 | 0, n % 31 + 1); }
const advent1 = j => { const h = tag(j, 12, 25); return plus(h, -(h.getDay() || 7) - 21); };
/* Zuckerfest: 1. Schawwal nach dem Kalender Umm al-Qura (kann vom Tag der Sichtung um einen Tag abweichen) */
const islam = (() => { try { return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric" }); } catch { return null; } })();
const schawwal = d => { try { const t = islam.formatToParts(d), z = x => +t.find(p => p.type === x)?.value; return z("month") === 10 ? z("day") : 0; } catch { return 0; } };
/* Sommerferien des eigenen Landes je Jahr [von, bis], aus daten/kalender.json (szene-start.js) */
let sommer = {}; 
const zw = (d, a, b) => { const x = plus(d, 0); return x >= a && x <= b; };
const LISTE = [
  ["silvester", "Silvester und Neujahr", (d, j) => d.getMonth() === 11 && d.getDate() === 31 || d.getMonth() === 0 && d.getDate() === 1],
  ["fasching", "Fasching", (d, j) => zw(d, plus(ostern(j), -52), plus(ostern(j), -47))],
  ["zuckerfest", "Zuckerfest", d => { const s = schawwal(d); return s >= 1 && s <= 3; }],
  ["ostern", "Ostern", (d, j) => zw(d, plus(ostern(j), -14), plus(ostern(j), 1))],
  ["ferien", "Sommerferien", (d, j) => { const f = sommer[j]; return f && zw(d, plus(new Date(f[0] + "T12:00"), -4), plus(new Date(f[0] + "T12:00"), 3)); }],
  ["schulanfang", "Schulanfang", (d, j) => { const f = sommer[j]; return f && zw(d, plus(new Date(f[1] + "T12:00"), 1), plus(new Date(f[1] + "T12:00"), 9)); }],
  ["halloween", "Halloween", d => d.getMonth() === 9 && d.getDate() >= 27],
  ["martin", "Sankt Martin", d => d.getMonth() === 10 && d.getDate() >= 7 && d.getDate() <= 11],
  ["advent", "Advent und Nikolaus", (d, j) => zw(d, advent1(j), tag(j, 12, 24))],
  ["weihnachten", "Weihnachten", d => d.getMonth() === 11 && d.getDate() >= 17 && d.getDate() <= 26],
];
const heute = d => LISTE.filter(l => l[2](d, d.getFullYear())).map(l => l[0]);
/* Kleine Zeile über dem Datum */
const name = d => { const m = d.getMonth() + 1, t = d.getDate(), h = Szene.E.feste ? heute(d).filter(f => !Szene.E.aus.includes(f)) : [], j = d.getFullYear(), o = ostern(j), n = Math.round((plus(d, 0) - o) / TAG);
  if (h.includes("silvester")) return m === 12 ? "Silvester" : "Neujahr"; if (h.includes("weihnachten")) { if (m === 12 && t === 24) return "Heiligabend"; if (t === 25 || t === 26) return "Weihnachten"; }
  if (h.includes("advent")) { if (t === 6) return "Nikolaus"; const w = Math.floor((plus(d, 0) - advent1(j)) / TAG / 7 + .05) + 1; return `${Math.min(4, w)}. Advent`; }
  if (h.includes("ostern")) return n < -2 ? "Bald ist Ostern" : ["Karfreitag", "Karsamstag", "Ostersonntag", "Ostermontag"][n + 2]; if (h.includes("fasching")) return n === -48 ? "Rosenmontag" : n === -47 ? "Fastnacht" : "Fasching";
  if (h.includes("martin")) return t === 11 ? "Martinstag" : "Sankt Martin"; if (h.includes("halloween")) return "Halloween"; if (h.includes("zuckerfest")) return "Zuckerfest"; if (h.includes("ferien")) return "Sommerferien"; if (h.includes("schulanfang")) return "Schulanfang"; return ""; };

let st, eier = new Set(), kerzenAus = new Set(), funken = [], raketen = [], naechste = 0, zugX = 0, flug = null;
const hat = f => st.feste.includes(f), { css, mix, klemm, weich, wuerfel } = Szene;
const scheinC = (c, x, y, r, f, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, css(f, a)); g.addColorStop(.3, css(f, a * .38)); g.addColorStop(1, css(f, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };

/* ---------- Kleine Dinge an der Oberfläche: Eier, Kerzen, Laternen ---------- */
const EI = [["#e9e1d3", "#a9977f"], ["#b9cbd4", "#6f8996"], ["#e3c4bb", "#a97f74"], ["#c3cdb4", "#7d8c69"], ["#d9cbe0", "#8f7c9b"], ["#ecd9a8", "#b0935a"]];
function ei(i) { const w = wuerfel(300 + i * 17), [a, b] = EI[i], t = Array.from({ length: 20 }, () => { const u = w() * 6.28, q = Math.sqrt(w()); return `<ellipse cx="${(12 + Math.cos(u) * q * 8.500).toFixed(1)}" cy="${(17 + Math.sin(u) * q * 11.500).toFixed(1)}" rx="${(.3 + w() * .75).toFixed(2)}" ry="${(.3 + w() * .6).toFixed(2)}" opacity="${(.35 + w() * .5).toFixed(2)}"/>`; }).join("");
  return `<svg viewBox="0 0 24 32"><defs><radialGradient id="szE${i}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".28" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><path d="M12 1.500C17.500 1.500 22 11 22 19a10 11 0 0 1-20 0C2 11 6.500 1.500 12 1.500Z" fill="url(#szE${i})"/><g fill="${b}">${t}</g></svg>`; }
/* Adventskerzen: rotes Wachs in Messingtellern, unten bei y = 74 steht der Teller auf. h = Höhe der Kerze (höchstens 38) */
const kerze = (h, an, i) => { const o = 68 - h, k = n => `url(#sz${n}${i})`, halt = (id, st) => `<linearGradient id="sz${id}${i}" x1="0" x2="1">${st.map(([a, c]) => `<stop offset="${a}" stop-color="${c}"/>`).join("")}</linearGradient>`;
  return `<svg viewBox="0 18 24 56" class="kerze" data-sz="kerze${i}"><defs>${halt("W", [[0, "#5c1219"], [.28, "#a92f37"], [.42, "#c4484c"], [.7, "#8f222b"], [1, "#4d0f16"]])}${halt("T", [[0, "#7a5a26"], [.3, "#f3dca0"], [.55, "#c9a35a"], [1, "#6b4d1f"]])}
  <linearGradient id="szD${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb066" stop-opacity=".75"/><stop offset="1" stop-color="#ffb066" stop-opacity="0"/></linearGradient>
  <linearGradient id="szF${i}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6c8cff" stop-opacity=".55"/><stop offset=".18" stop-color="#ff8a2a"/><stop offset=".6" stop-color="#ffc24d"/><stop offset="1" stop-color="#ffe9a8" stop-opacity=".85"/></linearGradient>
  <radialGradient id="szG${i}"><stop offset="0" stop-color="#ffc46b" stop-opacity=".5"/><stop offset=".4" stop-color="#ffb255" stop-opacity=".18"/><stop offset="1" stop-color="#ffb255" stop-opacity="0"/></radialGradient></defs>
  <rect x="0" y="18" width="24" height="56" fill="transparent"/>
  <ellipse cx="12" cy="72" rx="10" ry="2.2" fill="#8a6a30"/><ellipse cx="12" cy="71.2" rx="10" ry="2.1" fill="${k("T")}"/><ellipse cx="12" cy="70.9" rx="8" ry="1.3" fill="#8d6c30" opacity=".55"/>
  <path d="M6.6 ${o}H17.4V69.6a5.4 1.4 0 0 1-10.8 0Z" fill="${k("W")}"/>${an ? `<rect x="6.6" y="${o}" width="10.8" height="12" fill="${k("D")}" style="mix-blend-mode:screen"/>` : ""}
  <path d="M5.8 66.6h12.4l-.9 3.6a5.3 1.5 0 0 1-10.6 0Z" fill="${k("T")}"/><ellipse cx="12" cy="66.6" rx="6.2" ry="1.1" fill="#f6e2ab" opacity=".8"/>
  <ellipse cx="12" cy="${o}" rx="5.4" ry="1.55" fill="#b8404a"/><ellipse cx="12" cy="${o + .1}" rx="3.9" ry=".95" fill="${an ? "#e07a4c" : "#6d171f"}"/>
  <path d="M${i % 2 ? 15.2 : 8.8} ${o + .9}c1.2 .2 1.5 1.3 1.2 ${3 + i}c-.1 1.6-1.9 1.6-2 0c-.1-${1 + i * .4}-.4-${2.4 + i * .4} .8-${3.2 + i}Z" fill="#b63a43"/>
  <path d="M12 ${o}c-.2-1.6 .1-2.6 .9-3.4" style="stroke:#2c1f1b;stroke-width:1;fill:none;stroke-linecap:round"/>
  ${an ? `<circle cx="12.6" cy="${o - 7}" r="17" fill="${k("G")}"/><g class="flamme"><path d="M12.6 ${o - 14.5}c1 3.6 3.5 5.6 3.5 8.6a3.5 3.6 0 0 1-7 0c0-3 2.5-5 3.5-8.6Z" fill="${k("F")}"/><path d="M12.6 ${o - 8.6}c.6 1.8 1.7 2.8 1.7 4.3a1.7 2 0 0 1-3.4 0c0-1.5 1.1-2.5 1.7-4.3Z" fill="#fff8dc"/></g>` : ""}</svg>`; };
/* Tannenzweige, auf denen die Kerzen stehen: hinten liegt das Gesteck mit Schatten auf der Leiste, vorn ein paar Spitzen und Beeren über den Tellern */
function gezweig(vorn) {
  const w = wuerfel(vorn ? 57 : 41), F = ["#24463a", "#2f5a45", "#3d6e52", "#578764"];
  const zweig = (x, y, x2, y2, l, n) => { let s = `<path d="M${x} ${y}Q${(x + x2) / 2} ${(y + y2) / 2 - 2} ${x2} ${y2}" style="stroke:#4a3b2a;stroke-width:.9;fill:none"/>`; const d = Math.atan2(y2 - y, x2 - x);
    for (let j = 0; j < n; j++) { const t = j / n, px = x + (x2 - x) * t, py = y + (y2 - y) * t - 4 * t * (1 - t), a = d + (j % 2 ? 1 : -1) * (.55 + w() * .45), z = l * (1 - t * .45) * (.75 + w() * .5); s += `<path d="M${px.toFixed(1)} ${py.toFixed(1)}l${(Math.cos(a) * z).toFixed(1)} ${(Math.sin(a) * z * .7).toFixed(1)}" style="stroke:${F[(w() * 4) | 0]};stroke-width:${(.8 + w() * .5).toFixed(2)};fill:none;stroke-linecap:round"/>`; }
    return s; };
  const beere = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a5212d"/><circle cx="${x - r * .35}" cy="${y - r * .4}" r="${r * .3}" fill="#f2a0a0"/>`;
  const teile = vorn ? zweig(20, 20, 3, 22, 5.5, 18) + zweig(30, 21, 46, 23, 4.5, 14) + zweig(84, 20.5, 68, 23, 4.5, 14) + zweig(92, 20, 108, 22.5, 5, 16) + beere(22, 20.5, 2.1) + beere(25.6, 21.8, 1.8) + beere(23, 23, 1.6) + beere(89, 21, 2) + beere(92.4, 22.2, 1.6)
    : `<ellipse cx="56" cy="22" rx="50" ry="3.2" fill="#1a2440" opacity=".13"/>` + zweig(50, 19, 4, 17, 7.5, 34) + zweig(62, 19, 108, 17.5, 7.5, 34) + zweig(48, 20, 14, 22, 6, 24) + zweig(64, 20, 99, 22, 6, 24) + zweig(56, 18, 30, 15, 6, 18) + zweig(56, 18, 82, 14.5, 6, 18) + zweig(40, 21, 74, 21.5, 5, 22);
  return `<svg viewBox="0 0 112 28">${teile}</svg>`;
}
const laterne = (i, an) => `<svg viewBox="0 0 60 104" class="pendel"><defs><linearGradient id="szM${i}" x1="0" x2="1"><stop offset="0" stop-color="#7d6134"/><stop offset=".4" stop-color="#e8cf94"/><stop offset="1" stop-color="#6d5229"/></linearGradient><radialGradient id="szL${i}" cy=".6"><stop offset="0" stop-color="#fff3cf"/><stop offset=".5" stop-color="${an ? "#ffc46a" : "#f3dfb4"}"/><stop offset="1" stop-color="${an ? "#d9812f" : "#cdb98d"}"/></radialGradient></defs>
  <g fill="url(#szM${i})"><path d="M30 6a4 4 0 1 1-.01 0zm0 1.600a2.400 2.400 0 1 0 .01 0z" fill-rule="evenodd"/><path d="M28.800 14h2.400v5h-2.400zM30 17c2 6 13 9 15 19H15c2-10 13-13 15-19z"/><path d="M13 35h34v3.500H13zM15 82h30v3.500H15zM19 85.500h22l-6 6h-10zM29 91h2v8l-1 3-1-3z"/></g><path d="M17 38.500h26l1.500 21.500L43 82H17l-1.500-22z" fill="url(#szL${i})"/>
  <g style="stroke:url(#szM${i});stroke-width:1.300;fill:none"><path d="M17 38.500l-1.500 21.500L17 82M43 38.500l1.500 21.500L43 82M25.500 38.500v43.500M34.500 38.500v43.500"/><path d="M17 60.200l4.250-7 4.250 7-4.250 7zM25.500 60.200l4.500-7 4.500 7-4.500 7zM34.500 60.200l4.250-7 4.250 7-4.250 7z" stroke-width=".9"/></g></svg>`;
function zeichne(z) {
  st = z; $$(".sz-fest").forEach(e => e.remove()); let v = document.getElementById("szVorn"); if (!v) { v = document.createElement("div"); v.id = "szVorn"; document.body.append(v); }
  const setze = (ziel, html, stil, kl = "", sz = "") => { if (!ziel) return; const e = document.createElement("span"); e.className = "sz-fest " + kl; e.style.cssText = stil; if (sz) e.dataset.sz = sz; e.innerHTML = html; ziel.append(e); return e; };
  const such = $(".st-ohne .st-such"), apps = $$(".st-apps .st-app"), hd = st.handy, S = st.s;
  if (hat("ostern")) { const g = hd ? 17 : 24;
    [[such, `right:${hd ? 52 : 104}px;bottom:calc(100% - 2px);rotate:6deg`], [apps[1], `left:62%;top:${-g * .62}px;rotate:-16deg`], [apps[3], `right:${hd ? 2 : -7}px;top:${hd ? 38 : 74}px;rotate:62deg`], [apps[6], `left:22%;top:${-g * .55}px;rotate:10deg`]].forEach(([z, s], i) => { if (!eier.has(i)) setze(z, ei(i), `width:${g}px;height:${g * 1.33}px;${s}`, i ? "ei hinter" : "ei", "ei" + i); });
    if (st.jahr) (st.held ? [[.02, -16], [.925, -20]] : [[.12, 5], [.9, 9]]).forEach(([p, u], i) => { const x = st.breit * p; if (!eier.has(i + 4)) setze(v, ei(i + 4), `position:${st.held ? "absolute" : "fixed"};left:${x}px;top:${st.held ? Math.max(st.boden(x), st.boden(x + g * .8)) + 3 : Math.min(st.hoch - g * 1.4, st.boden(x) + u)}px;width:${g * .8}px;height:${g * 1.06}px;rotate:${i ? -18 : 22}deg;filter:brightness(${(.45 + .55 * Math.max(...st.h.licht)).toFixed(2)})`, "ei", "ei" + (i + 4)); }); }
  if (hat("advent") || hat("weihnachten") && st.d.getDate() > 23) { const j = st.d.getFullYear(), n = Math.min(4, Math.floor((plus(st.d, 0) - advent1(j)) / TAG / 7 + .05) + 1), q = hd ? .62 : .9;
    const auf = $(".st-ohne .st-akt"), schwebt = auf && getComputedStyle(auf).position === "fixed", unten = Math.max(0, ...apps.map(a => a.getBoundingClientRect().bottom + scrollY));
    /* stehen auf der Leiste, nie frei im Bild. Am Handy (Pille) erst hinter der Rundung und nur, wenn darüber Platz ist, sonst stünden sie auf den Fächern. Teller unten auf der Kante, die Zweige liegen ein Stück darüber */
    if (auf && (!schwebt || auf.getBoundingClientRect().top - unten > 46)) { const g = schwebt ? .82 : 1, x = schwebt ? 22 : 14, zw = vorn => setze(auf, gezweig(vorn), `left:${x}px;bottom:calc(100% - ${8 * g}px);width:${112 * g}px;height:${28 * g}px`, "gesteck");
      zw(false); [38, 32, 35, 28].forEach((h, i) => setze(auf, kerze(h, i < n && !kerzenAus.has(i), i), `left:${x + (17 + i * 18) * g}px;bottom:calc(100% - ${3 * g}px);width:${24 * g}px;height:${56 * g}px`, "kerzen")); zw(true); } }
  if (hat("zuckerfest")) { const an = st.dunkelheit > .15; (hd ? [[.105, 64, .5], [.87, 54, .56]] : [[.055, 96, .92], [.115, 34, .68], [.905, 150, 1], [.955, 60, .72]]).forEach(([p, l, s], i) => setze(v, `<i class="kette" style="height:${l + 46}px"></i>${an ? '<i class="glut"></i>' : ""}${laterne(i, an)}`, `position:${st.held ? "absolute" : "fixed"};left:${st.breit * p - 30 * s}px;top:${l}px;width:${60 * s}px;height:${104 * s}px`, "lat")); }
}

/* ---------- In der Landschaft (wird mit gespiegelt) ---------- */
let baumLichter = [];
function baumOrt() { if (st.wald) return { x: st.breit * .66, y: st.wl + 2, h: (st.handy ? 58 : 66) * st.s };   // am Waldrand, unter der Leiste
  const h = (st.handy ? 78 : 94) * st.s, x = st.breit * (st.handy ? .3 : .3); return { x, y: st.huegel(3, x) + 3, h }; }
function land(c, z) { st = z; if (st.alpen) { baumLichter = []; return; }   // in den Bergen steht nichts von Menschen Gemachtes
  const w = wuerfel(12);
  if ((hat("weihnachten") || hat("advent")) && st.jahr === "winter" && !st.meer) { const { x, y, h } = baumOrt(), n = Szene.leinwand(h * 2, h * 2.4), k = n.getContext("2d"); k.scale(2, 2); Szene.fichte(k, h / 2, h * 1.1, h, [70, 96, 92], wuerfel(5), true); const L = st.h.licht; k.globalCompositeOperation = "source-atop"; k.fillStyle = css(mix(st.h.farben[2].map(v => v * .35), [10, 18, 34], .4), klemm(1 - Math.max(...L)) * .8); k.fillRect(0, 0, h, h * 2); c.drawImage(n, x - h / 2, y - h * 1.1, h, h * 1.2);
    const an = klemm(.35 + st.dunkelheit + st.h.tief * .4, 0, 1); baumLichter = []; c.save(); c.globalCompositeOperation = "lighter"; scheinC(c, x, y - h * .42, h * .95, [255, 176, 88], .30 * an * (st.dunkelheit > .2 ? 1 : .3));
    for (let i = 0; i < 74; i++) { const t = .06 + .9 * Math.sqrt(w()), u = (w() - .5) * 2 * .17 * h * t ** .85, px = x + u, py = y - h + h * .95 * t; baumLichter.push([px, py, w() * 6]); scheinC(c, px, py, 3.600 * st.s, [255, 206, 128], .95 * an); } c.restore(); c.fillStyle = `rgba(255,238,200,${an})`; for (const [a, b] of baumLichter) { c.beginPath(); c.arc(a, b, .75 * st.s, 0, 7); c.fill(); }
    c.save(); c.globalCompositeOperation = "lighter"; scheinC(c, x, y - h * 1.03, 13 * st.s, [255, 226, 160], .9 * an); c.restore(); c.fillStyle = "#fff6dd"; c.beginPath(); for (let i = 0; i < 8; i++) { const r = (i % 2 ? 1.1 : 4.600) * st.s, a = i * Math.PI / 4; c.lineTo(x + Math.sin(a) * r, y - h * 1.03 - Math.cos(a) * r); } c.fill(); }
}
/* vorn am Ufer */
function vorn(c, z) { st = z; if (hat("halloween") && !st.alpen) { const hd = st.handy, an = klemm(.25 + st.dunkelheit * 1.2 + st.h.tief * .5); for (const [p, g, sp] of st.held ? [[.085, 19, 0], [.93, 16, 1]] : hd ? [[.2, 15, 0], [.115, 11, 1]] : [[.165, 21, 0], [.138, 15, 1], [.868, 18, 1]]) { const x = st.breit * p, y = st.held ? st.meer ? st.boden(x) + 9 : st.trocken ? Math.min(st.wl + 58, st.boden(x) + 9) : st.wl + 34 : Math.min(st.hoch - 6, st.boden(x) + 9); kuerbis(c, x, y, g * st.s, an, sp); } } }
function kuerbis(c, x, y, r, an, sp) { c.save(); c.translate(x, y - r * .7); const L = st.h.licht, f = (h, k = 1) => css(Szene.rgb(h).map((v, i) => v * klemm(L[i] * 1.1 + .12) * k)); c.globalCompositeOperation = "source-over";
  for (const [dx, b, k] of [[-.62, .5, .72], [.62, .5, .62], [-.34, .56, .88], [.34, .56, .8], [0, .5, 1]]) { const g = c.createRadialGradient(dx * r - r * .1, -r * .3, 0, dx * r, 0, r * .95); g.addColorStop(0, f("#e08a3a", k)); g.addColorStop(1, f("#8a4316", k)); c.fillStyle = g; c.beginPath(); c.ellipse(dx * r, 0, b * r, r * .74, 0, 0, 7); c.fill(); }
  c.strokeStyle = f("#5d6a3c"); c.lineWidth = r * .16; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -r * .68); c.quadraticCurveTo(0, -r * .95, r * .2, -r * 1.05); c.stroke();
  c.fillStyle = css(mix([70, 34, 14], [255, 206, 110], an)); const p = (...q) => { c.beginPath(); q.forEach(([a, b], i) => i ? c.lineTo(a * r, b * r) : c.moveTo(a * r, b * r)); c.fill(); }; p([-.5, -.06], [-.3, -.36], [-.14, -.06]); p([.5, -.06], [.3, -.36], [.14, -.06]); sp ? p([-.52, .2], [-.2, .28], [.2, .28], [.52, .2], [.26, .48], [-.26, .48]) : p([-.56, .14], [-.3, .28], [-.2, .2], [-.08, .3], [.08, .3], [.2, .2], [.3, .28], [.56, .14], [.3, .46], [.1, .52], [0, .42], [-.12, .52], [-.3, .46]);
  c.globalCompositeOperation = "lighter"; scheinC(c, 0, r * .1, r * 3.4, [255, 150, 50], .34 * an); c.restore(); }

/* ---------- Bewegtes ---------- */
const PRACHT = [[255, 214, 140], [255, 240, 214], [246, 170, 160], [166, 200, 255], [255, 196, 96]];
function platze(x, y, g = 1) { const f = PRACHT[Math.random() * 5 | 0], weide = Math.random() > .62, n = Math.round((weide ? 90 : 120) * (st.handy ? .6 : 1)), v = (weide ? 175 : 230) * g * (st.handy ? .62 : 1), L = []; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, z = Math.random() * 2 - 1, q = Math.sqrt(1 - z * z), k = v * (.92 + Math.random() * .16); L.push([Math.cos(a) * q * k, Math.sin(a) * q * k, Math.random()]); } funken.push({ x, y, t: 0, L, f: weide ? PRACHT[0] : f, kern: Math.random() > .5 ? PRACHT[1] : f, weide, dauer: weide ? 3.4 : 2.300, r: v }); }
function feuerwerk(c, dt, t) {
  if (t > naechste && raketen.length + funken.length < 5) { naechste = t + 700 + Math.random() * 1900; const x = st.breit * (Math.random() < .5 ? .08 + Math.random() * .22 : .7 + Math.random() * .22); raketen.push({ x, y: st.wl - 8, zx: x + (Math.random() - .5) * 60, zy: st.hoch * (.12 + Math.random() * .26), t: 0 }); }
  c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
  raketen = raketen.filter(r => { r.t = Math.min(1, r.t + dt / 1.15); const k = 1 - (1 - r.t) ** 2.200, x = r.x + (r.zx - r.x) * k, y = r.y + (r.zy - r.y) * k, y2 = r.y + (r.zy - r.y) * Math.max(0, 1 - Math.min(1, 1 - r.t + .07) ** 2.200); const g = c.createLinearGradient(x, y, x, y2); g.addColorStop(0, "rgba(255,226,170,.9)"); g.addColorStop(1, "rgba(255,190,110,0)"); c.strokeStyle = g; c.lineWidth = 1.400; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y2); c.stroke(); if (r.t >= 1) { platze(r.zx, r.zy, .75 + Math.random() * .5); return false; } return true; });
  funken = funken.filter(b => { b.t += dt; const u = b.t / b.dauer; if (u >= 1) return false; const k = b.weide ? 1.500 : 2.100, fall = b.weide ? 26 : 20, ort = (v, t, a) => a ? v[1] * (1 - Math.exp(-k * t)) / k + fall * t * t : v[0] * (1 - Math.exp(-k * t)) / k, a = (1 - weich(.45, 1, u)) * .95, f = mix(b.kern, b.f, weich(.05, .4, u)), sp = b.weide ? .42 : .15;
    scheinC(c, b.x, b.y, b.r * 1.500, b.f, .30 * (1 - weich(0, .35, u)) + .06 * (1 - u)); const D = st.hoch - st.wl;
    for (const v of b.L) { const flack = u > .5 ? (Math.sin(b.t * 40 + v[2] * 40) > -.2 ? 1 : .15) : 1, al = a * flack * (.55 + .45 * v[2]), t1 = Math.max(0, b.t - sp), x = b.x + ort(v, b.t), y = b.y + ort(v, b.t, 1), xm = b.x + ort(v, (b.t + t1) / 2), ym = b.y + ort(v, (b.t + t1) / 2, 1), x1 = b.x + ort(v, t1), y1 = b.y + ort(v, t1, 1); c.strokeStyle = css(b.f, al * .28); c.lineWidth = .8; c.beginPath(); c.moveTo(x1, y1); c.lineTo(xm, ym); c.stroke(); c.strokeStyle = css(f, al); c.lineWidth = 1.150; c.beginPath(); c.moveTo(xm, ym); c.lineTo(x, y); c.stroke(); }
    if (D > 20 && st.jahr && !st.trocken) { const y = st.wl + (st.wl - b.y) * .34 * D / st.wl * 2.6; c.save(); c.beginPath(); c.moveTo(0, st.wl); c.lineTo(st.breit, st.wl); for (let i = st.breit; i >= 0; i -= 24) c.lineTo(i, Math.max(st.wl, st.ufer(i) - 1)); c.clip(); c.translate(b.x, Math.min(y, st.wl + D * .7)); c.scale(1, .55); scheinC(c, 0, 0, b.r * .9, b.f, .26 * a); c.restore(); }
    return true; }); c.restore();
}
/* Martinszug: Laternen am anderen Ufer, am Meer kommt der Zug den Strand entlang */
let zugM = 0;
function martinszug(c, dt, t, b) { const n = st.handy ? 8 : 15, von = st.breit * .2, bis = st.breit * .83, lang = bis - von; if (b) { zugX = (zugX + dt * 7) % (lang * 1.25); zugM = (zugM + dt * .7) % 130; } c.save(); const w = wuerfel(8), H = st.h.licht;
  for (let i = 0; i < n; i++) { const kind = w() > .25, ab = i * (st.handy ? 16 : 21) * st.s * (.85 + w() * .3), x0 = lang * .72 + zugX - ab, u0 = ((x0 % lang) + lang) % lang, M = st.meer && (118 + zugM - i * 4.2 - w() * 1.6 + 260) % 130, P = st.meer && st.kueste.ort(5 + i % 2 * .9, 168 - M), q = st.meer ? M / 130 : u0 / lang, x = P ? P.x : von + u0, a = weich(0, .07, q) * (1 - weich(.93, 1, q)), k0 = P ? P.m * 1.25 / 11 : st.s, g = (kind ? 11 : 15) * k0, y = P ? P.y : st.wl - 1, auf = Math.abs(Math.sin(t / 240 + i)) * .5, f = [[255, 190, 96], [255, 214, 140], [255, 150, 90], [255, 204, 120]][i % 4], lx = x + 7 * k0, ly = y - g * .98 - auf;
    c.globalAlpha = a; c.fillStyle = css([26 + 40 * H[0], 28 + 36 * H[1], 40 + 40 * H[2]]); c.beginPath(); c.arc(x, y - g * .86 - auf, g * .15, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - g * .2, y); c.quadraticCurveTo(x - g * .2, y - g * .7, x, y - g * .72 - auf); c.quadraticCurveTo(x + g * .2, y - g * .7, x + g * .2, y); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = .7; c.beginPath(); c.moveTo(x, y - g * .55); c.lineTo(lx, ly - 2); c.stroke();
    c.globalCompositeOperation = "lighter"; const fl = .85 + .15 * Math.sin(t / 170 + i * 2.1); scheinC(c, lx, ly, (P ? 13 : 22) * k0, f, (P ? .5 : .72) * fl * a); c.fillStyle = css(mix(f, [255, 255, 255], .5)); c.beginPath(); c.arc(lx, ly, 2.300 * k0, 0, 7); c.fill();
    const D = st.hoch - st.wl; if (!st.meer && !st.trocken) for (let k = 0; k < 5; k++) { c.globalAlpha = a * (.36 - k * .065) * fl; c.fillStyle = css(f); c.beginPath(); c.ellipse(lx + Math.sin(t / 500 + k * 1.7 + i) * (.6 + k * .5), st.wl + 5 + k * D * .085, (2 + k * .5) * st.s, 1.100 * st.s, 0, 0, 7); c.fill(); }
    c.globalCompositeOperation = "source-over"; } c.restore(); }
/* Fledermäuse: ferner Schwarm, Papierflieger, Segelboot */
let schwarm; function fledermaeuse(c, t) { schwarm ||= Array.from({ length: 15 }, () => [Math.random(), Math.random(), Math.random()]); const u = (t / 34000) % 1; c.fillStyle = st.dunkelheit > .4 ? "rgba(6,8,20,.88)" : "rgba(38,34,52,.8)"; for (const [a, b, d] of schwarm) { const p = u * 1.5 - .25 + a * .13, x = st.breit * (1.02 - p * .9) + Math.sin(t / 900 + d * 9) * 14, y = st.hoch * (.42 - .26 * Math.sin(p * 2.4) + b * .12) + Math.sin(t / 500 + a * 20) * 7, g = (2.600 + d * 4.200) * st.s, f = Math.sin(t / 75 + d * 30) * .75; c.beginPath(); c.moveTo(x, y - g * .1); c.quadraticCurveTo(x - g * .8, y - g * (.5 + f * .7), x - g * 2, y - g * f); c.quadraticCurveTo(x - g * 1.200, y - g * f * .2 + g * .1, x - g * .9, y + g * .28); c.quadraticCurveTo(x - g * .4, y + g * .05, x, y + g * .5); c.quadraticCurveTo(x + g * .4, y + g * .05, x + g * .9, y + g * .28); c.quadraticCurveTo(x + g * 1.200, y - g * f * .2 + g * .1, x + g * 2, y - g * f); c.quadraticCurveTo(x + g * .8, y - g * (.5 + f * .7), x, y - g * .1); c.fill(); } }
function flieger(c, t, b) { const u = b ? (t / 21000) % 1.25 : .17, bahn = u => [st.breit * (-.06 + 1.14 * u), st.hoch * (st.handy ? .16 : .27) - st.hoch * .15 * Math.sin(u * 5.2) - st.hoch * .10 * u], g = (st.handy ? 13 : 21) * st.s; if (u > 1.05) return; const [x, y] = bahn(u), [x1, y1] = bahn(u - .004), hell = st.dunkelheit < .3;
  c.save(); c.lineWidth = 1; c.lineCap = "round"; for (let i = 1; i < 34; i++) { const [a, e] = bahn(u - i * .0052 - .018), [f, h] = bahn(u - i * .0052 - .0205); c.strokeStyle = hell ? `rgba(70,95,130,${.34 * (1 - i / 34)})` : `rgba(255,255,255,${.4 * (1 - i / 34)})`; c.beginPath(); c.moveTo(a, e); c.lineTo(f, h); c.stroke(); }
  c.translate(x, y); c.rotate(Math.atan2(y - y1, x - x1)); c.shadowColor = "rgba(30,50,90,.18)"; c.shadowBlur = 12; c.shadowOffsetY = 7; const p = (f, ...q) => { c.fillStyle = f; c.beginPath(); q.forEach(([a, e], i) => i ? c.lineTo(a * g, e * g) : c.moveTo(a * g, e * g)); c.fill(); }; p("#eef3f9", [1.15, 0], [-1, -.62], [-.62, -.04]); c.shadowColor = "transparent"; p("#b9c8dc", [1.15, 0], [-.62, -.04], [-.52, .34]); p("#ffffff", [1.15, 0], [-.52, .02], [-1.050, .30]); c.restore(); }
let schnuppe = 0; function sternschnuppe(c, t) { const p = (t % 17000) / 900; if (p > 1) return; const k = Math.floor(t / 17000), w = wuerfel(k + 3); w(); const x = st.breit * (.15 + .6 * w()), y = st.hoch * (.05 + .14 * w()), l = st.breit * .16, a = Math.sin(p * Math.PI), X = x + l * p, Y = y + l * p * .34, g = c.createLinearGradient(X, Y, X - 90, Y - 31); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, "rgba(255,255,255,0)"); c.strokeStyle = g; c.lineWidth = 1.300; c.beginPath(); c.moveTo(X, Y); c.lineTo(X - 90, Y - 31); c.stroke(); }
function bild(c, dt, t, z, b) { st = z;
  if (hat("silvester") && b && st.dunkelheit > .35) feuerwerk(c, dt, t); else { raketen = []; if (funken.length) feuerwerk(c, dt, -1); }
  if (st.jahr && !st.alpen && hat("martin")) martinszug(c, dt, t, b); if (hat("halloween") && b) fledermaeuse(c, t); if (hat("schulanfang")) flieger(c, t, b); if (hat("weihnachten") && b && st.nacht > .5) sternschnuppe(c, t);
  if (st.jahr === "winter" && b && baumLichter.length && (hat("weihnachten") || hat("advent"))) { c.save(); c.globalCompositeOperation = "lighter"; for (const [x, y, p] of baumLichter) { const a = Math.max(0, Math.sin(t / 800 + p * 3)) ** 6; if (a > .1) scheinC(c, x, y, 5 * st.s, [255, 220, 160], a * .8); } c.restore(); } }

/* ---------- Antippen ---------- */
const konfetti = (x, y, n, k = 1, F = Szene.FARBEN.konfetti) => { if (!Szene.bewegt()) return; Szene.teilchen(Array.from({ length: n }, () => { const a = Math.random() * 6.28, v = (60 + Math.random() * 230) * k; return { art: "konfetti", frei: true, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 150 * k, r: a, dr: (Math.random() - .5) * 9, s: .55 + Math.random() * .6, f: F[Math.random() * F.length | 0], p: Math.random() * 6, schwer: 260 }; })); };
let zettel; const sage = t => { if (!zettel) { zettel = document.createElement("div"); zettel.id = "szSag"; zettel.setAttribute("role", "status"); document.body.append(zettel); } zettel.textContent = t; zettel.classList.add("an"); clearTimeout(zettel.t); zettel.t = setTimeout(() => zettel.classList.remove("an"), 2600); };
const GOLD = ["#e8cf94", "#d9b46a", "#fbf1d6", "#c99a4b"];
function treffer(was, x, y) {
  const i = +was.slice(-1); if (was.startsWith("ei")) { if (eier.has(i)) return; eier.add(i); konfetti(x, y, 22, .45, GOLD); sage(eier.size === 6 ? "Alle sechs gefunden" : `${eier.size} von 6 gefunden`); zeichne(st); if (eier.size === 6) setTimeout(() => konfetti(st.breit * .5, st.hoch * .42, 130, 1.4, GOLD), 300); }
  else if (was.startsWith("kerze")) { const n = Math.min(4, Math.floor((plus(st.d, 0) - advent1(st.d.getFullYear())) / TAG / 7 + .05) + 1); if (i >= n) return sage(`Die ${i + 1}. Kerze ist erst am ${i + 1}. Advent dran`); kerzenAus.has(i) ? kerzenAus.delete(i) : kerzenAus.add(i); zeichne(st); }
}
document.addEventListener("click", e => { const f = e.target.closest?.("[data-sz]"); if (!f) return; e.preventDefault(); e.stopPropagation(); treffer(f.dataset.sz, e.clientX, e.clientY); }, true);
function klick(x, y) { if (!st || !Szene.bewegt()) return; if (hat("silvester")) st.dunkelheit > .35 ? raketen.push({ x: x + (Math.random() - .5) * 40, y: st.wl, zx: x, zy: y, t: 0 }) : konfetti(x, y - (st.held ? scrollY : 0), 50, 1, GOLD); else if (hat("fasching")) konfetti(x, y - (st.held ? scrollY : 0), 60); }
const weg = () => { $$(".sz-fest").forEach(e => e.remove()); document.getElementById("szVorn")?.remove(); zettel?.classList.remove("an"); funken = []; raketen = []; };
return { LISTE, heute, name, zeichne, weg, land, vorn, klick, bild, ostern, advent1, kalender: s => { sommer = s; }, zurueck: () => { eier.clear(); kerzenAus.clear(); funken = []; raketen = []; }, treffer, platze };
})();
