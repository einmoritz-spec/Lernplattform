/* Leere Seiten (Merkliste, Tafel ohne Klasse oder Tagesplan): Die Seite selbst wird zur Szene, ohne Kachel.
   LeerSzene.an(el, art): el füllt die ganze Fläche; die Szene liegt als Streifen unten über die volle Breite, Text und Knöpfe stehen in der freien Mitte darüber.
   LeerSzene.leine(ziel): Leine mit leeren Karten im Fluss (Tagesplan).
   Gezeichnet wird passend zur Breite, bei jeder Größenänderung neu; ist die Fläche zu klein (geteilte Tafel), bleibt die Szene weg.
   Gegenstände: bilder/leer/<teil>.svg aus tools/themenbilder/leer.py. Farben, die im dunklen Design anders sind: css/leer-szene.css. */
(() => {
  "use strict";
  /* Ausschnitt je Teil um seinen Ankerpunkt [links, oben, Breite, Höhe], erzeugt von tools/themenbilder/leer.py */
  const TEILE = {
    "buecher": [-4, -136, 210, 190],
    "wurm": [-122, -328, 244, 330],
    "pflanze": [-96, -172, 192, 180],
    "jacke": [-64, -10, 134, 200],
    "ranzen": [-58, -26, 126, 172],
    "muetze": [-54, -32, 108, 90],
    "stiefel": [-50, -122, 160, 134],
    "schuhe-lila": [-60, -42, 126, 52],
    "schuhe-gruen": [-60, -42, 126, 52],
    "becher-fuchs": [-90, -208, 164, 220],
    "becher-eule": [-66, -130, 140, 142],
    "becher-baer": [-66, -204, 146, 216],
    "becher-frosch": [-100, -214, 200, 226],
    "becher-frosch-schmal": [-66, -214, 140, 226],
    "eulenstab": [-112, -56, 230, 90],
    "hut": [-236, -440, 472, 460],
    "flieger": [-4, -30, 100, 76],
    "spatz": [-34, -48, 74, 56],
  };
  const F = { rot: ["#E9553D", "#C63E2C"], blau: ["#5C8BE4", "#3B5FB8"], gruen: ["#3FA36C", "#24745A"], lila: ["#6A4C98", "#3B2B63"], orange: ["#F58A2C", "#DD6C17"], tuerkis: ["#2C8C8C", "#1F6A6E"], gelb: ["#F9BC3C", "#E29A1E"] };
  const z = x => +x.toFixed(1);
  const rect = (x, y, b, h, f, r = 0) => `<rect x="${z(x)}" y="${z(y)}" width="${z(b)}" height="${z(h)}" rx="${r}" ${f[0] === "#" ? `fill="${f}"` : `class="${f}"`}/>`;
  const g = (inhalt, x, y, w = 0) => `<g transform="translate(${z(x)} ${z(y)})${w ? ` rotate(${w})` : ""}">${inhalt}</g>`;
  const punkte = (d, b = 5, abstand = 11) => `<path d="${d}" class="ls-punkte" stroke-width="${b}" stroke-dasharray="3 ${abstand}"/>`;
  const teil = (n, x, y) => { const [l, o, b, h] = TEILE[n]; return `<image href="bilder/leer/${n}.svg" x="${z(x + l)}" y="${z(y + o)}" width="${b}" height="${h}"/>`; };
  const boden = (W, y, H) => rect(0, y, W, H - y, "ls-boden") + rect(0, y, W, 4, "ls-kante");
  const brett = (W, y, h) => rect(0, y + h - 2, W, 14, "ls-schatten") + rect(0, y, W, h, "#C28449") + rect(0, y, W, 4, "#F1C88F") + rect(0, y + h * .68, W, h * .32, "#A5672F");
  const funkel = (x, y, r) => `<path fill="#F9BC3C" d="M${z(x)} ${y - r}Q${z(x + r * .16)} ${z(y - r * .16)} ${z(x + r)} ${y}Q${z(x + r * .16)} ${z(y + r * .16)} ${z(x)} ${y + r}Q${z(x - r * .16)} ${z(y + r * .16)} ${z(x - r)} ${y}Q${z(x - r * .16)} ${z(y - r * .16)} ${z(x)} ${y - r}Z"/>`;

  /* Szenen: h = Höhe, male(W, eng) mit W = Breite in Zeichnungseinheiten, eng = Handy hochkant oder schmales Feld */
  const SZENEN = {
    merkliste: { h: 392, male: (W, eng) => brett(W, 332, 16) + teil("buecher", eng ? 24 : 90, 332) + teil("wurm", W - (eng ? 150 : 300), 332) + (eng ? "" : teil("pflanze", W - 100, 332)) },

    klassenliste: { h: 400, male(W, eng) {
      const n = Math.max(4, Math.round(W / 168)), a = W / n, farben = ["rot", "blau", "gruen", "lila", "orange", "tuerkis", "gelb"], m = i => a * (i + .5);
      const haengt = eng ? { 0: ["jacke", 136], 1: ["ranzen", 138], [n - 1]: ["muetze", 136] } : { 1: ["jacke", 136], [n - 2]: ["ranzen", 138], [n - 4]: ["muetze", 136] };
      let o = boden(W, 352, 400) + brett(W, 92, 22);
      for (let i = 0; i < n; i++) {
        const x = m(i), f = F[farben[i % 7]][0];
        o += g(rect(-49, 5, 106, 60, "ls-schatten", 9) + rect(-53, 0, 106, 60, "ls-papier", 9) + rect(-53, 0, 106, 13, f, 6) + rect(-53, 7, 106, 6, f) + punkte("M-34 41H34"), x, 14);
        o += `<path class="ls-haken" d="M${z(x)} 104V126Q${z(x)} 140 ${z(x + 13)} 137"/><circle class="ls-knauf" cx="${z(x)}" cy="102" r="8"/>`;
        if (haengt[i]) o += teil(haengt[i][0], x, haengt[i][1]);
      }
      o += teil("stiefel", eng ? m(2) : a * (n >> 1) - a / 2, 364);
      return eng ? o : o + teil("schuhe-lila", m(1), 364) + teil("schuhe-gruen", m(n - 2), 364);
    } },

    gruppen: { h: 330, male(W, eng) {
      const x = (eng ? [.135, .38, .625, .87] : [.1, .29, .71, .9]).map(p => W * p);
      return boden(W, 278, 330) + ["fuchs", "eule", "baer", eng ? "frosch-schmal" : "frosch"].map((t, i) => teil("becher-" + t, x[i], 292)).join("") + (eng ? "" : teil("eulenstab", W / 2, 292));
    } },

    ziehen: { h: 460, male(W, eng) {
      const lose = eng ? [[.12, 288, -18], [.27, 190, 12], [.73, 182, -14], [.88, 282, 20]] : [[.05, 288, -20], [.155, 216, 14], [.27, 272, -10], [.36, 198, 16], [.64, 192, -16], [.735, 266, 12], [.845, 210, -12], [.95, 282, 20]];
      const farben = ["rot", "blau", "gruen", "orange", "lila", "gelb"];
      return g(boden(W, 372, 420) + teil("hut", W / 2, 388) + lose.map(([p, y, w], i) => { const [f, d] = F[farben[i % 6]];
        return g(rect(-34, -18, 80, 50, "ls-schatten", 7) + rect(-40, -25, 80, 50, "ls-papier", 7) + rect(-40, -25, 13, 50, f, 5) + rect(27, -25, 13, 50, d, 5) + (i % 2 ? punkte("M-12 0H14", 5, 9) : `<text y="15" fill="${f}">?</text>`), W * p, y, w); }).join("")
        + (eng ? [[.12, 170, 9], [.9, 160, 9]] : [[.205, 140, 11], [.42, 170, 9], [.58, 158, 12], [.8, 132, 10]]).map(([p, y, r]) => funkel(W * p, y, r)).join(""), 0, 40);
    } },

    sitzplan: { h: 330, male(W, eng) {
      const n = eng ? 2 : Math.max(3, Math.round(W / 390)), a = W / n, farben = ["blau", "rot", "gelb", "gruen", "lila"], y = 296, da = eng ? [0, 3] : [0, 1, 3, 2 * n - 2];
      let o = boden(W, y - 10, 330);
      for (let i = 0; i < n; i++) {
        const [f, d] = F[farben[i % 5]]; let t = `<ellipse class="ls-schatten" cx="0" cy="4" rx="146" ry="9"/>`;
        for (const x of [-62, 62]) t += rect(x - 34, -196, 68, 56, f, 13) + rect(x + 10, -196, 24, 56, d, 12) + rect(x - 30, -146, 7, 144, "#C3CCD3") + rect(x + 23, -146, 7, 144, "#A3AEB8") + rect(x - 34, -86, 68, 12, d, 5);
        t += rect(-124, -120, 12, 120, "#A5672F", 3) + rect(112, -120, 12, 120, "#8A5030", 3) + rect(-140, -128, 280, 18, "#C28449", 7) + rect(-140, -117, 280, 7, "#A5672F", 4) + rect(-134, -127, 268, 4, "#F1C88F", 2);
        [-62, 62].forEach((x, j) => { if (da.includes(i * 2 + j)) t += `<path class="ls-papier" d="M${x - 36} -128H${x + 36}L${x + 31} -166H${x - 31}Z"/><path fill="${d}" d="M${x - 31} -166H${x + 31}L${x + 32} -157H${x - 32}Z"/>` + punkte(`M${x - 18} -142H${x + 18}`, 5, 9); });
        o += g(t, a * (i + .5), y);
      }
      return o + punkte(`M${z(W / 2 - 150)} 80Q${z(W / 2 - 90)} 102 ${z(W / 2 - 20)} 66`, 4, 11) + teil("flieger", W / 2, 36);
    } },

    leine: { h: 190, male(W, eng) {
      const n = eng ? 4 : Math.max(6, Math.round(W / 210)), hoehe = x => 26 + 40 * (1 - (2 * x / W - 1) ** 2), farben = ["gelb", "rot", "blau", "gruen", "lila", "orange", "tuerkis"];
      let o = `<path class="ls-leine" d="M0 26Q${z(W / 2)} 106 ${W} 26"/>`;
      for (let i = 0; i < n; i++) {
        const x = W * (i + .5) / n, [f, d] = F[farben[i % 7]];
        const sonne = `<circle cy="48" r="18" fill="#F9BC3C"/>` + Array.from({ length: 8 }, (_, q) => { const c = Math.cos(q * Math.PI / 4), s = Math.sin(q * Math.PI / 4); return `<path d="M${z(c * 25)} ${z(48 + s * 25)}L${z(c * 32)} ${z(48 + s * 32)}" stroke="#E29A1E" stroke-width="5" stroke-linecap="round"/>`; }).join("");
        o += g(rect(-46, 9, 100, 108, "ls-schatten", 13) + rect(-50, 2, 100, 108, "ls-papier", 13) + (i ? `<rect x="-24" y="26" width="48" height="44" rx="10" class="ls-punkte" stroke-width="4" stroke-dasharray="3 9"/>` : sonne) + punkte("M-24 90H24", 5, 10) + rect(-7, -14, 14, 32, f, 4) + rect(1, -14, 6, 32, d, 3), x, hoehe(x), [-3, 2, -1, 3][i % 4]);
      }
      const x = W * (n - 1) / n; return o + teil("spatz", x, hoehe(x) - 1);
    } },
  };

  /* Szene in die Breite b einpassen, höchstens max hoch. Gibt die Höhe zurück, 0 = kein Platz */
  function male(box, art, b, max) {
    const S = SZENEN[art], eng = b < 600;
    const k = Math.min(eng ? .56 * Math.max(.7, b / 390) : .8 * Math.min(1.6, Math.max(1, b / 1440)), max / S.h);
    /* unter gut einem Viertel der Größe ist nichts mehr zu erkennen */
    if (!(b > 0) || k < .24) { box.hidden = true; box.innerHTML = ""; box.dataset.fuer = ""; return 0; }
    const W = Math.round(b / k), h = Math.round(S.h * k), fuer = `${art} ${W} ${h}`; box.hidden = false;
    if (box.dataset.fuer !== fuer) { box.dataset.fuer = fuer; box.innerHTML = `<svg viewBox="0 0 ${W} ${S.h}" width="${Math.round(b)}" height="${h}" preserveAspectRatio="xMidYMax slice">${S.male(W, W < 900)}</svg>`; }
    return h;
  }
  const streifen = () => { const d = document.createElement("div"); d.className = "ls-streifen"; d.setAttribute("aria-hidden", "true"); d.hidden = true; return d; };
  /* beobachtet, bis das Element nicht mehr in der Seite hängt */
  function beobachte(el, passe) {
    const b = new ResizeObserver(() => { if (!el.isConnected) return b.disconnect(); passe(); }); b.observe(el); passe();
  }

  function an(el, art) {
    if (!el || !SZENEN[art]) return;
    const box = streifen(), text = document.createElement("div"); text.className = "ls-text"; text.append(...el.childNodes); el.append(text, box); el.classList.add("ls-seite");
    beobachte(el, () => {
      const hoehe = el.clientHeight, frei = hoehe - text.offsetHeight - parseFloat(getComputedStyle(el).paddingTop) - 28;
      el.style.setProperty("--ls-h", male(box, art, el.clientWidth, Math.min(hoehe * .42, frei)) + "px");
    });
  }
  function leine(ziel) {
    if (!ziel) return; const box = streifen(); ziel.after(box);
    const seite = ziel.closest(".kw-feld-inhalt, .kw-seite") || document.body;
    const b = new ResizeObserver(() => { if (!box.isConnected) return b.disconnect(); passe(); }), passe = () => male(box, "leine", seite.clientWidth, seite.clientHeight * .19);
    b.observe(seite); passe();
  }
  window.LeerSzene = { an, leine, ARTEN: Object.keys(SZENEN) };
})();
