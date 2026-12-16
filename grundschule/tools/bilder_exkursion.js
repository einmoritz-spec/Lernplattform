#!/usr/bin/env node
/* Bilder der Exkursionskarten (Thema Wald → Exkursion) aus dem Wald-Symbolsatz (js/blatt/waldsymbole.js).
   Aufruf: node tools/bilder_exkursion.js  →  bilder/sachunterricht/exkursion/<spiel>.svg */
const path = require("path"), fs = require("fs");
const W = require(path.join(__dirname, "../js/blatt/waldsymbole.js"));
const F = W.FARBEN, K = F.k, OUT = path.join(__dirname, "../bilder/sachunterricht/exkursion");
const sym = (id, x, y, g, o) => W.sym(id, x, y, g, o);
const BW = 320, BH = 200;
const rahmen = inhalt => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BW} ${BH}">
<rect width="${BW}" height="${BH}" fill="#eef3e6"/>
<path d="M0 150c60-14 120-18 170-12s100 2 150-10v72H0z" fill="#dfe9d2"/>
${inhalt}</svg>`;
const sch = (x, y, rx, ry = rx * .18) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#1e2633" opacity=".12"/>`;
const L = (d, f = "none", sw = 3) => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bilder = {
  /* Papiertüten mit Sinnes-Symbolen */
  naturentdecker() {
    const tuete = (x, y, w, h, s, rot) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h})">${sch(x + w / 2, y + h + 2, w * .55)}
      ${L(`M${x} ${y + 8}l4-8h${w - 8}l4 8v${h - 8}H${x}z`, "#d9b585")}
      ${L(`M${x} ${y + 8}h${w}`, "none", 2.4)}${L(`M${x + 6} ${y + 2}l3 6M${x + w - 6} ${y + 2}l-3 6`, "none", 2)}
      <rect x="${x + w / 2 - w * .32}" y="${y + h * .32}" width="${w * .64}" height="${w * .64}" rx="${w * .16}" fill="#fff" stroke="${K}" stroke-width="2.4"/>
      ${sym(s, x + w / 2 - w * .27, y + h * .32 + w * .05, w * .54)}</g>`;
    return rahmen(tuete(30, 70, 50, 82, "auge", -6) + tuete(88, 58, 52, 92, "ohr", -2) + tuete(148, 62, 52, 88, "nase", 2) + tuete(208, 70, 50, 82, "hand", 5) + tuete(262, 92, 40, 62, "stern", 8));
  },
  /* Bingo-Karte mit Stift */
  bingo() {
    const ids = ["eichel", "pilz", "feder", "kaefer", "eichenblatt", "zapfen", "schnecke", "farn", "spuren"];
    let c = `<g transform="rotate(-5 160 100)">${sch(160, 184, 92)}
      <rect x="82" y="16" width="156" height="166" rx="14" fill="#a9c98a" stroke="${K}" stroke-width="3"/>
      <rect x="90" y="24" width="140" height="150" rx="9" fill="#fff" stroke="${K}" stroke-width="2.4"/>
      <text x="160" y="46" text-anchor="middle" font-family="Andika, Arial, sans-serif" font-weight="700" font-size="17" letter-spacing="1.5" fill="${K}">WALD-BINGO</text>`;
    ids.forEach((id, i) => { const x = 99 + (i % 3) * 42, y = 54 + Math.floor(i / 3) * 39;
      c += `<rect x="${x}" y="${y}" width="38" height="35" rx="7" fill="#eef3e6"/>` + sym(id, x + 4, y + 2, 31); });
    c += L("M107 61l23 22M130 61l-23 22", "none", 3.4).replace(K, "#cf5a4a") + L("M191 140l22 22M213 140l-22 22", "none", 3.4).replace(K, "#cf5a4a") + `</g>`;
    c += `<g transform="rotate(38 262 110)"><rect x="252" y="50" width="16" height="96" rx="3" fill="#e6b552" stroke="${K}" stroke-width="3"/>
      ${L("M252 146l8 18 8-18z", "#efe2c4")}${L("M257 158l3 6 3-6", K, 2)}<rect x="252" y="46" width="16" height="10" rx="2" fill="#eba7a0" stroke="${K}" stroke-width="3"/></g>`;
    return rahmen(c);
  },
  /* Fundstücke auf einem Tuch, ein zweites Tuch deckt sie halb zu (Ecke umgeschlagen) */
  memory() {
    let c = sch(160, 176, 140, 12);
    c += L("M30 66h260l14 108H16z", "#efe2c4");
    c += L("M42 76h236M38 162h244", "none", 2).replace(K, "#c9b48c");
    const items = [["eichel", 44, 82, 40], ["zapfen", 92, 74, 46], ["stein", 44, 122, 40], ["buchenblatt", 92, 118, 44], ["ahornsamen", 140, 120, 40], ["moos", 140, 80, 40]];
    for (const [id, x, y, g] of items) c += sym(id, x, y, g);
    /* Decktuch: rechte Hälfte, linke obere Ecke umgeschlagen */
    c += L("M226 66h64l14 108H198l-10-64z", "#8fbf72");
    c += L("M226 66 188 110l44-4z", "#c3dc96");
    c += L("M230 90c4 24 6 46 6 70M262 84c4 26 8 50 8 76", "none", 2.2).replace(new RegExp(K, "g"), "#3f7a52");
    c += `<text x="260" y="132" text-anchor="middle" font-family="Andika, Arial, sans-serif" font-weight="700" font-size="34" fill="#fff" stroke="${K}" stroke-width="2.4" paint-order="stroke">?</text>`;
    return rahmen(c);
  },
  /* Naturschatzkiste von oben: aufgeklappter Eierkarton, Farbkarte im Deckel, darunter in jeder Mulde das Fundstück zur Farbe – eine Mulde ist noch leer */
  schatzkiste() {
    const PULP = "#eadfc8", PULP2 = "#dccfb0", TIEF = "#b6a37c", TIEF2 = "#c9b892";
    const rr = (x, y, w, h, r, f, sw = 2.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${sw ? ` stroke="${K}" stroke-width="${sw}"` : ""}/>`;
    const xs = [68, 114, 160, 206, 252];
    let c = "";
    /* Streugut neben der Kiste */
    c += `<g transform="rotate(-24 22 150)">${sym("buchenblatt", 4, 132, 34)}</g>` + sym("eichel", 288, 150, 26) + `<g transform="rotate(30 300 40)">${sym("ahornsamen", 284, 26, 30)}</g>`;
    /* Schatten */
    c += `<rect x="42" y="18" width="244" height="176" rx="18" fill="#1e2633" opacity=".12"/>`;
    /* Deckel */
    c += rr(36, 10, 248, 84, 16, PULP2) + rr(44, 18, 232, 68, 10, PULP, 0);
    /* Scharnier */
    c += rr(48, 91, 224, 10, 3, PULP2, 2.2) + `<path d="M100 96h24M196 96h24" stroke="${TIEF}" stroke-width="2.2" stroke-linecap="round"/>`;
    /* Deckel innen: flache Prägung */
    for (let z = 0; z < 2; z++) for (let i = 0; i < 5; i++) c += `<circle cx="${xs[i]}" cy="${38 + z * 28}" r="10" fill="none" stroke="${PULP2}" stroke-width="3"/>`;
    /* Schale mit zwei Verschlusslaschen */
    c += rr(96, 180, 30, 12, 5, PULP2) + rr(194, 180, 30, 12, 5, PULP2);
    c += rr(36, 98, 248, 88, 16, PULP2) + rr(43, 105, 234, 74, 11, PULP, 0);
    /* Höcker zwischen den Mulden */
    for (let i = 0; i < 4; i++) { const x = 91 + i * 46; c += `<circle cx="${x}" cy="142" r="5" fill="${PULP2}" stroke="${K}" stroke-width="1.8"/><circle cx="${x - 1.2}" cy="140.8" r="1.6" fill="#fff" opacity=".7"/>`; }
    /* Mulden mit Fundstücken */
    /* Mulden: das Fach selbst ist ausgemalt, das Fundstück liegt auf seiner Farbe */
    const hell = f => { const n = parseInt(f.slice(1), 16), m = v => Math.round(v + (255 - v) * .55); return `rgb(${m(n >> 16)},${m(n >> 8 & 255)},${m(n & 255)})`; };
    const mulde = (cx, cy, f, id) => `<circle cx="${cx}" cy="${cy}" r="17" fill="${f}" stroke="${K}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy + 1.5}" r="12.6" fill="${hell(f)}"/>` + (id ? sym(id, cx - 13.5, cy - 13.5, 27) : "");
    const farben = [[F.dgruen, F.moos, F.ocker, F.rost, F.rot], [F.holz, F.drinde, F.stein, "#ffffff", "#3a4640"]];
    ["farn", "moos", "ahornsamen", "buchenblatt", "ahornblatt"].forEach((id, i) => { c += mulde(xs[i], 123, farben[0][i], id); });
    ["eichel", "zapfen", "stein", "blume", ""].forEach((id, i) => { c += mulde(xs[i], 161, farben[1][i], id); });
    return rahmen(c);
  },
  /* Buchstaben R – E – H mit Fundstücken (Beispiel aus dem Handout) */
  alphabet() {
    let c = "";
    [["R", "rinde"], ["E", "eichel"], ["H", "zweig"]].forEach(([b, id], i) => {
      const x = 28 + i * 94;
      c += sch(x + 40, 172, 42, 7) + `<rect x="${x}" y="40" width="80" height="128" rx="14" fill="#fff" stroke="${K}" stroke-width="3"/>`;
      c += `<text x="${x + 40}" y="98" text-anchor="middle" font-family="Andika, Arial, sans-serif" font-weight="700" font-size="54" fill="#3f7a52" stroke="${K}" stroke-width="2.4" paint-order="stroke">${b}</text>`;
      c += sym(id, x + 14, 104, 52);
    });
    return rahmen(c);
  },
  /* Barfußpfad als geschwungenes Band: fünf Felder (Steine, Laub, Moos, Zapfen, Rinde), von Ästen eingefasst, zwei nackte Füße darauf */
  barfuss() {
    const B = t => { const a = [30, 116], m = [150, 146], e = [292, 70], u = 1 - t; return [u * u * a[0] + 2 * u * t * m[0] + t * t * e[0], u * u * a[1] + 2 * u * t * m[1] + t * t * e[1]]; };
    const N = t => { const [x0, y0] = B(Math.max(0, t - .01)), [x1, y1] = B(Math.min(1, t + .01)), l = Math.hypot(x1 - x0, y1 - y0); return [-(y1 - y0) / l, (x1 - x0) / l]; };
    const breite = t => 34 - t * 8;
    const pt = (t, s) => { const [x, y] = B(t), [nx, ny] = N(t), w = breite(t); return [x + nx * s * w, y + ny * s * w]; };
    const f = ([x, y]) => x.toFixed(1) + " " + y.toFixed(1);
    const feld = (t0, t1) => { const r = []; for (let i = 0; i <= 12; i++) r.push(pt(t0 + (t1 - t0) * i / 12, -1)); for (let i = 12; i >= 0; i--) r.push(pt(t0 + (t1 - t0) * i / 12, 1)); return "M" + r.map(f).join("L") + "z"; };
    let zz = 7; const zuf = () => (zz = (zz * 9301 + 49297) % 233280) / 233280;
    const muster = {
      stein: (x, y, g) => `<ellipse cx="${x}" cy="${y}" rx="${g * .55}" ry="${g * .4}" fill="${["#aab3ae", "#c6ccc8", "#959e99"][Math.floor(zuf() * 3)]}" stroke="${K}" stroke-width="1.6"/>`,
      laub: (x, y, g) => { const r = zuf() * 360, fa = [F.rost, F.ocker, F.rot, "#c7703c"][Math.floor(zuf() * 4)];
        return `<g transform="rotate(${r.toFixed(0)} ${x} ${y})"><path d="M${x - g * .7} ${y}c${g * .3} ${-g * .5} ${g * 1.1} ${-g * .5} ${g * 1.4} 0 ${-g * .3} ${g * .5} ${-g * 1.1} ${g * .5} ${-g * 1.4} 0z" fill="${fa}" stroke="${K}" stroke-width="1.5"/><path d="M${x - g * .6} ${y}h${g * 1.2}" stroke="${K}" stroke-width="1"/></g>`; },
      moos: (x, y, g) => `<circle cx="${x}" cy="${y}" r="${g * .42}" fill="${[F.moos, F.hgruen, "#78ad60"][Math.floor(zuf() * 3)]}"/>` + (zuf() < .35 ? `<path d="M${x} ${y}v${-g * .7}" stroke="${K}" stroke-width="1.2"/><circle cx="${x}" cy="${y - g * .75}" r="1.3" fill="${F.rinde}"/>` : ""),
      zapfen: (x, y, g) => { const r = zuf() * 360; return `<g transform="rotate(${r.toFixed(0)} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${g * .32}" ry="${g * .6}" fill="${F.rinde}" stroke="${K}" stroke-width="1.5"/><path d="M${x - g * .26} ${y - g * .2}q${g * .26} ${g * .15} ${g * .52} 0M${x - g * .3} ${y + g * .12}q${g * .3} ${g * .15} ${g * .6} 0" fill="none" stroke="${K}" stroke-width="1"/></g>`; },
      rinde: (x, y, g) => { const r = zuf() * 360; return `<g transform="rotate(${r.toFixed(0)} ${x} ${y})"><rect x="${x - g * .6}" y="${y - g * .26}" width="${g * 1.2}" height="${g * .52}" rx="${g * .14}" fill="${zuf() < .5 ? F.holz : "#c08a58"}" stroke="${K}" stroke-width="1.4"/><path d="M${x - g * .4} ${y}h${g * .8}" stroke="${K}" stroke-width="1"/></g>`; },
    };
    const felder = [["#c9d0cc", "stein", 15], ["#efc38f", "laub", 14], ["#6f9f5a", "moos", 10], ["#b68b63", "zapfen", 14], ["#e6cf9f", "rinde", 13]];
    let c = `<path d="${feld(0, 1).replace(/z$/, "z")}" fill="#1e2633" opacity=".1" transform="translate(3 7)"/>`, nr = 0;
    felder.forEach(([grund, art, g], i) => {
      const t0 = i / 5, t1 = (i + 1) / 5, pf = feld(t0, t1), cid = "bp" + (++nr);
      c += `<clipPath id="${cid}"><path d="${pf}"/></clipPath><path d="${pf}" fill="${grund}"/><g clip-path="url(#${cid})">`;
      const L = Math.hypot(...[0, 1].map(k => B(t1)[k] - B(t0)[k])), schritte = Math.ceil(L / (g * 1.15));
      for (let a = 0; a <= schritte; a++) for (let q = -1; q <= 1.01; q += g * 1.3 / (2 * breite((t0 + t1) / 2))) {
        const t = t0 + (t1 - t0) * (a + zuf() * .6) / schritte, [x, y] = pt(t, q + (zuf() - .5) * .2);
        c += muster[art](+x.toFixed(1), +y.toFixed(1), g);
      }
      c += `</g><path d="${pf}" fill="none" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/>`;
    });
    /* Äste als Einfassung */
    for (const sg of [-1.12, 1.12]) { const r = []; for (let i = 0; i <= 30; i++) r.push(pt(i / 30, sg)); const d = "M" + r.map(f).join("L");
      c += `<path d="${d}" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${F.rinde}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`; }
    /* Füße in Laufrichtung */
    const fuss = (t, s, g) => { const [x, y] = pt(t, s), [nx, ny] = N(t), w = Math.atan2(-nx, ny) * 180 / Math.PI + 90;
      /* weißer Rand hebt den Fuß vom bunten Untergrund ab */
      const rand = sym("fuss", 0, 0, g, { tinte: "#ffffff" }).replace(/stroke-width="3\.4"/g, 'stroke-width="11"');
      return `<g transform="translate(${(x - g / 2).toFixed(1)} ${(y - g / 2).toFixed(1)}) rotate(${w.toFixed(1)} ${g / 2} ${g / 2})">${rand}${sym("fuss", 0, 0, g)}</g>`; };
    c += fuss(.25, .3, 54) + fuss(.47, -.3, 50);
    return rahmen(c);
  },
};
fs.mkdirSync(OUT, { recursive: true });
for (const [n, f] of Object.entries(bilder)) fs.writeFileSync(path.join(OUT, n + ".svg"), f().replace(/\n\s*/g, "\n"));
console.log("geschrieben:", Object.keys(bilder).join(", "));
