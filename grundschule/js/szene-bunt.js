/* Startseite im Stil „Buntstift“: ein fertiges, gemaltes Bild statt der gerechneten Landschaft. Es steht still und kostet nach dem Laden fast nichts: keine Leinwand, kein WebGL,
   kein Milchglas, kein Bild für Bild. Ab und zu erscheint ein Tier, das ist ein kleiner Ausschnitt desselben Bildes mit Tier und blendet nur ein und aus.
   Gewählt wird in den Einstellungen (szene-start.js, „gsp.szene“, stil: "bunt"). Licht und Lage rechnet weiter szene-grund.js, den Ablauf steuert szene.js (buntstift()).
   Bilder: BILDORT + bilder/buntstift/<ort>-<jahreszeit>-<licht>-<format>.webp, gemacht mit tools/buntstift. Läuft schon im Kopf der Seite */
window.SzBunt = (() => {
  "use strict";
  /* Farben von oben nach unten (bei 0, 35, 65 und 97 % der Höhe) für das Schemen und die Schriftfarbe, bis das Bild da ist. Schreibt tools/buntstift/eintragen.py */
  const FARBEN = {"alpen-fruehling-abend": "8ca8d8dfb9ba877462786a4d", "alpen-fruehling-nacht": "0c122d132046121c2a181e19", "alpen-fruehling-tag": "bbddf4dcedf0afba9fcac881", "alpen-herbst-abend": "8faad9e2bdb98f7762866948", "alpen-herbst-nacht": "0b122c121f431f28312d2b1c", "alpen-herbst-tag": "c3d8eae5eaeab6b699dbc278", "alpen-sommer-abend": "96b4e0e1c6c48f80687e774a", "alpen-sommer-nacht": "0c132f14214818242f1b2719", "alpen-sommer-tag": "a4d1f4cde5f0a7b69cb3c276", "alpen-winter-abend": "8ba6d5deb8b88f7b7b9a91a9", "alpen-winter-nacht": "0b122d121f4427324b3b4b77", "alpen-winter-tag": "c3d7ebdee8f0c7cac5f6f8f3", "fluss-fruehling-abend": "8ca8d8b49c857c63456e5844", "fluss-fruehling-nacht": "0c122d0e1c30090e16080b17", "fluss-fruehling-tag": "bbddf4b4ccae888969797a6b", "fluss-herbst-abend": "8faad9ba9682836244725840", "fluss-herbst-nacht": "0b122c10192c0f13170b0e17", "fluss-herbst-tag": "c3d8eabfbea68f87687b7664", "fluss-sommer-abend": "96b4e0ad9b8b826c49725e47", "fluss-sommer-nacht": "0c132f0e19300c12170a0d17", "fluss-sommer-tag": "a4d1f4a1b7ae86896a767868", "fluss-winter-abend": "8ba6d5c9a6a29676636c5645", "fluss-winter-nacht": "0b122d101c3e1821390b0f1b", "fluss-winter-tag": "c3d7ebcad2d6a9a79e77776d", "kueste-fruehling-abend": "8ca8d8e3bdbffbc18eb8875e", "kueste-fruehling-nacht": "0c122d1320471a2f5d17233c", "kueste-fruehling-tag": "bbddf4deeff4f1f6f1dbd4b2", "kueste-herbst-abend": "8eaad9e6c0bffbc490bc855e", "kueste-herbst-nacht": "0b122c111e441a2e5c171f34", "kueste-herbst-tag": "c3d8eae7ecedf6f1e8d9c4a2", "kueste-sommer-abend": "96b4e0e5cacafbce9cc09264", "kueste-sommer-nacht": "0c132f14214a20315f182239", "kueste-sommer-tag": "a4d1f4cee8f4ecf3f2dbd1a9", "kueste-winter-abend": "8ba6d6e2bcbdfbc18eb2907f", "kueste-winter-nacht": "0b122d111e441a2e5c192341", "kueste-winter-tag": "c3d7ebdfeaf3eff3f3d6cdba", "schilf-fruehling-abend": "8da8d7e6bdbdf1b781ae8a6c", "schilf-fruehling-nacht": "0c122d1320481b2f5a122240", "schilf-fruehling-tag": "bcddf4dff0f4ececdfb1bdaa", "schilf-herbst-abend": "8faad9e9c1bde1b078aa8565", "schilf-herbst-nacht": "0b122c111e451a2f52122038", "schilf-herbst-tag": "c3d8eae8ededdcdcc6b2b298", "schilf-sommer-abend": "96b4e0e8cac8dfbc87a18d6c", "schilf-sommer-nacht": "0c132f14214a1d2f5412223a", "schilf-sommer-tag": "a4d1f4cfe8f4d4e1d0a0b59f", "schilf-winter-abend": "8ca6d5e5bcbbf1bd8bbda198", "schilf-winter-nacht": "0b122d111e4521345f1e3061", "schilf-winter-tag": "c3d7ebe0ebf4ebe8e5d8dee4", "see-fruehling-abend": "8ca7d8dabbc2f8bf9e9c875c", "see-fruehling-nacht": "0c122d121e45152855081d2b", "see-fruehling-tag": "bbddf4daeef4e9f2f19cb589", "see-herbst-abend": "8eaadadebec2f9c19ea7815c", "see-herbst-nacht": "0b122c101d421528540e1b2b", "see-herbst-tag": "c3d8eae3eaecefeee8aba987", "see-sommer-abend": "95b4e1ddc8cdf8cbaa9d8c64", "see-sommer-nacht": "0c132f131f47192956091c2e", "see-sommer-tag": "a4d1f4cae5f4e0ecf097ac8e", "see-winter-abend": "8aa5d6dabac0f7bfa1ab9794", "see-winter-nacht": "0b122d101c42182b5a1c2f5e", "see-winter-tag": "c3d7ebdde9f3e9f1f4c0cacd", "wald-fruehling-abend": "8ca8d8c8a89eb89367746941", "wald-fruehling-nacht": "0c122d12203d1020370b191d", "wald-fruehling-tag": "bbddf4c8dcccb6c4a58da770", "wald-herbst-abend": "8faad9d2aa9fbb8d6282623c", "wald-herbst-nacht": "0b122c121c39121d320f161a", "wald-herbst-tag": "c3d8ead9d4c5c1b697a19964", "wald-sommer-abend": "96b4e0c3afa4af9670726e42", "wald-sommer-nacht": "0c132f121e3d111e350b171b", "wald-sommer-tag": "a4d1f4b3cec8a6b7a1849f68", "wald-winter-abend": "8ba6d5d1afb0c39c80a69dae", "wald-winter-nacht": "0b122d121e42132345203168", "wald-winter-tag": "c3d7ebd4dce1c2c8c5e7eef2", "wiese-fruehling-abend": "8ca7d8debbc1f0b99d787a29", "wiese-fruehling-nacht": "0c122d121f4614295a081f0e", "wiese-fruehling-tag": "bbddf4dceef4e2eae986ae46", "wiese-herbst-abend": "8eaad9e2bfc0f2bc9f936e31", "wiese-herbst-nacht": "0b122c101d43162a59171d14", "wiese-herbst-tag": "c3d8eae5ebede7e6e1a69b54", "wiese-sommer-abend": "95b4e0e1c8cbefc3a7847935", "wiese-sommer-nacht": "0c132f1320481829570c1d13", "wiese-sommer-tag": "a4d1f4cbe6f4d8e3e68a9f53", "wiese-winter-abend": "8ba6d6debbbfedbdac9c989d", "wiese-winter-nacht": "0b122d101d431f346c293c70", "wiese-winter-tag": "c3d7ebdee9f3e6eff2ccd7d8"};
  const PAPIER = [252, 250, 244], NACHT = [18, 25, 52], DUNKEL = [20, 25, 36], LICHT = ["tag", "abend", "nacht"], HALT = [0, .35, .65, .97];
  const ordner = () => BILDORT + "bilder/buntstift/", { mix, rgb, css, licht, JAHR } = SzGrund;
  let kaputt = false, kiste = null, blatt = null, da = "", wecker = 0, gast = null, liste = null, zuletzt = -1;
  /* Buntstift ist voreingestellt, auch für alle, die nie einen Stil gewählt haben. „leben“ steht nur da, wenn jemand die lebendige Fassung gewählt hat. SZ_STIL: andere Voreinstellung für Tests und Werkzeuge (tools/test/lebendig.js) */
  const stil = x => ["leben", "bunt"].includes(x?.stil) ? x.stil : window.SZ_STIL || "bunt";
  const an = E => !kaputt && !!E && E.stil === "bunt" && E.jahr !== false;
  const lichtBei = H => H > 5 ? 0 : H < -7 ? 2 : 1;
  const reihe = (ort, jahr, l) => (FARBEN[`${ort}-${jahr}-${LICHT[l]}`] || ["b5d9f6cfe5f4e4eeeea9b98a", "9db4dcdcc9d2f0c3a5857f78", "1a2547263863334a6e1c2b3c"][l]).match(/.{6}/g).map(h => rgb("#" + h));
  /* Dunkles Design am Tag: dasselbe Bild, stark abgedunkelt */
  const schleier = (l, dunkel) => dunkel ? [.76, .6, 0][l] : 0, dunkler = (f, a) => a ? f.map(c => mix(c, DUNKEL, a)) : f;

  /* Welches Bild gehört zu dieser Lage (SzGrund.stell)? */
  function wahl(st) {
    const l = st.zeit ? lichtBei(st.h.H) : 0, v = st.hoch / st.breit, format = st.held ? "hy" : v > 1.05 ? "tab" : v > .565 ? "pc" : "breit", a = schleier(l, st.dunkel);
    const grund = mix(l === 2 ? NACHT : PAPIER, DUNKEL, a), f = dunkler(reihe(st.ort, st.jahr, l), a); if (st.held) f[3] = grund;
    return { name: `${st.ort}-${st.jahr}-${LICHT[l]}-${format}`, licht: l, schleier: a, grund, farben: f,
      farbe: y => { let i = 0; while (i < 2 && y > HALT[i + 1]) i++; return mix(f[i], f[i + 1], Math.min(1, Math.max(0, (y - HALT[i]) / (HALT[i + 1] - HALT[i])))); } };
  }
  /* Himmel für das allererste Bild (start-vorab.js), die Landschaft steht da noch nicht fest */
  const himmel = (d, dunkel) => { const l = lichtBei(licht(d, null).H); return dunkler(reihe("see", JAHR[d.getMonth()], l), schleier(l, dunkel)); };

  /* Farbverlauf an der Stelle des Bildes, das Bild wird dabei schon bestellt */
  function grund(el, st) {
    if (!kiste) { kiste = document.createElement("div"); kiste.className = "sz-bunt-bild"; }
    if (kiste.parentNode !== el) el.append(kiste);
    kiste.style.background = `linear-gradient(${st.bunt.farben.map((f, i) => `${css(f)} ${HALT[i] * 100}%`).join(",")})`; kiste.style.setProperty("--schleier", css(DUNKEL, st.bunt.schleier)); lade(st.bunt.name);
  }
  const bilder = new Map();
  function lade(name) {
    if (!bilder.has(name)) { if (bilder.size > 1) bilder.delete(bilder.keys().next().value);
      const hol = async n => { const i = new Image(); i.alt = ""; i.src = `${ordner()}${name}.webp${n ? "?n=" + n : ""}`; await i.decode(); return i; };
      bilder.set(name, hol(0).catch(() => new Promise(r => setTimeout(r, 900)).then(() => hol(1))).catch(() => { bilder.delete(name); return null; })); }
    return bilder.get(name);
  }
  /* Das Bild füllt die Fläche, unten bleibt es stehen, oben fällt Himmel weg */
  function einpassen(b, i, st) { const w = Math.max(st.breit, st.hoch * i.naturalWidth / i.naturalHeight); b.style.width = Math.ceil(w) + "px"; b.style.left = Math.round((st.breit - w) / 2) + "px"; b.style.aspectRatio = `${i.naturalWidth}/${i.naturalHeight}`; }
  /* Legt das Bild hin, true = es liegt. Wechselt das Licht oder die Landschaft, blendet das neue über das alte */
  async function lege(el, st) {
    const name = st.bunt.name; if (da === name && blatt?.isConnected) { einpassen(blatt, blatt.firstChild, st); return true; }
    const i = await lade(name); if (!i) { if (blatt?.isConnected) return true; kaputt = true; weg(); window.StartVorab?.symbole(); return false; }
    if (SzGrund.lageJetzt()?.bunt?.name !== name) return true;
    ruhe(); const alt = blatt, neu = document.createElement("div"); neu.className = "sz-blatt"; neu.append(i); einpassen(neu, i, st); kiste.append(neu); blatt = neu; da = name;
    if (alt) { neu.classList.add("neu"); setTimeout(() => alt.remove(), 1300); } return true;
  }

  /* ---------- Ab und zu ein Tier ---------- */
  const PAUSE = [300, 200, 120, 70, 35], zufall = (a, b) => a + Math.random() * (b - a);
  function ruhe() { clearTimeout(wecker); wecker = 0; gast?.remove(); gast = null; }
  function tiere(E, menge, bewegt) {
    const arten = (E.voegel ? "v" : "") + (E.tiere ? "s" : ""); if (!bewegt || !arten) return ruhe(); if (wecker || gast) return;
    const plan = s => { clearTimeout(wecker); wecker = setTimeout(komm, s * 1000); }, pause = () => plan(PAUSE[menge - 1] * zufall(.6, 1.4));
    async function komm() {
      wecker = 0; if (document.hidden || !blatt?.isConnected) return pause();
      liste ||= await fetch(ordner() + "tiere.json").then(r => r.json()).catch(() => null); const name = da, L = (liste?.[name] || []).map((t, n) => [n, ...t]).filter(t => arten.includes(t[5])); if (!L.length || wecker) return pause();
      const w = L.length > 1 ? L.filter(t => name + t[0] !== zuletzt) : L, [n, x, y, b, h] = w[Math.floor(Math.random() * w.length)], i = new Image(); zuletzt = name + n; i.alt = ""; i.className = "sz-gast"; i.src = `${ordner()}${name}-t${n}.webp`; i.style.cssText = `left:${x}%;top:${y}%;width:${b}%;height:${h}%`;
      try { await i.decode(); } catch { return pause(); } if (da !== name || gast || wecker || !blatt?.isConnected) return;
      gast = i; blatt.append(i); requestAnimationFrame(() => requestAnimationFrame(() => i.classList.add("da")));
      wecker = setTimeout(() => { i.classList.remove("da"); wecker = setTimeout(() => { i.remove(); gast = null; pause(); }, 2200); }, zufall(45, 90) * 1000);
    }
    plan(zufall(6, 18));
  }
  function weg() { ruhe(); kiste?.remove(); blatt?.remove(); blatt = null; da = ""; bilder.clear(); }
  return { stil, an, wahl, himmel, grund, lege, tiere, ruhe, weg };
})();
