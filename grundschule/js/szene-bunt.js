/* Startseite im Stil „Buntstift“: ein fertiges, gemaltes Bild statt der gerechneten Landschaft. Es steht still und kostet nach dem Laden fast nichts: keine Leinwand, kein WebGL,
   kein Milchglas, kein Bild für Bild. Darauf sitzen mehrere Tiere, jedes ein kleiner Ausschnitt desselben Bildes mit Tier. Nach und nach lösen sie sich ab und blenden dabei nur ein und aus.
   Gewählt wird in den Einstellungen (szene-start.js, „gsp.szene“, stil: "bunt"). Licht und Lage rechnet weiter szene-grund.js, den Ablauf steuert szene.js (buntstift()).
   Bilder: BILDORT + bilder/buntstift/<ort>-<jahreszeit>-<licht>-<format>.webp, gemacht mit tools/buntstift. Läuft schon im Kopf der Seite */
window.SzBunt = (() => {
  "use strict";
  /* Farben von oben nach unten (bei 0, 35, 65 und 97 % der Höhe) für das Schemen und die Schriftfarbe, bis das Bild da ist. Schreibt tools/buntstift/eintragen.py */
  const FARBEN = {"alpen-fruehling-abend": "8ca8d8deb9ba877361786a4c", "alpen-fruehling-nacht": "0c122d1320471521331d241e", "alpen-fruehling-tag": "bbddf4dcedf0aeba9ec9c780", "alpen-herbst-abend": "8faad9e2bcb98f7661866948", "alpen-herbst-nacht": "0b122c13204526303c373422", "alpen-herbst-tag": "c3d8eae4e9e9b6b598dac277", "alpen-sommer-abend": "96b4e0e1c6c48f80687d7649", "alpen-sommer-nacht": "0c132f1522491d2b39212f1e", "alpen-sommer-tag": "a4d1f4cde5f0a6b59bb3c175", "alpen-winter-abend": "8ba6d5ddb8b88e7a7a9a91a9", "alpen-winter-nacht": "0b122d1220452f3d5c485c90", "alpen-winter-tag": "c3d7ebdee8f0c5c7c2f6f8f3", "fluss-fruehling-abend": "8ca8d8b49b847c62446e5843", "fluss-fruehling-nacht": "0c122d0e1e320b111b090d1b", "fluss-fruehling-tag": "bbddf4b3cbad88896978796a", "fluss-herbst-abend": "8faad9b99581836243715740", "fluss-herbst-nacht": "0b122c111b2e13171d0d121b", "fluss-herbst-tag": "c3d8eabebda58e86677a7664", "fluss-sommer-abend": "96b4e0ad9a8a826b48725e46", "fluss-sommer-nacht": "0c132f0f1a330f161d0b101c", "fluss-sommer-tag": "a4d1f4a0b6ad86896a757767", "fluss-winter-abend": "8ba6d5c8a5a29676636b5545", "fluss-winter-nacht": "0b122d111e411f2a460e1321", "fluss-winter-tag": "c3d7ebc9d1d5a8a79d77766d", "kueste-fruehling-abend": "8ca7d8e3bcbffbc18eb8865e", "kueste-fruehling-nacht": "0c122d1320471b2f5d1b2a49", "kueste-fruehling-tag": "bbddf4deeff4f1f6f1dad3b2", "kueste-herbst-abend": "8eaad9e6c0bffbc48fbc855e", "kueste-herbst-nacht": "0b122c111e441a2e5c1b263f", "kueste-herbst-tag": "c3d8eae7ecedf6f1e8d8c4a1", "kueste-sommer-abend": "96b4e0e5cacafbce9cbf9263", "kueste-sommer-nacht": "0c132f14214a20315f1d2945", "kueste-sommer-tag": "a4d1f4cee8f4ecf2f2d9d1a8", "kueste-winter-abend": "8ba6d6e2bcbdfbc18eb28f7e", "kueste-winter-nacht": "0b122d111e441a2f5c1e2b4f", "kueste-winter-tag": "c3d7ebdfeaf3eff3f3d6cdb9", "schilf-fruehling-abend": "8da8d7e6bdbdf0b680ae896c", "schilf-fruehling-nacht": "0c122d1320481c315d16294d", "schilf-fruehling-tag": "bcddf4dff0f4ebecdeb0bda9", "schilf-herbst-abend": "8faad9e9c1bde0b077aa8564", "schilf-herbst-nacht": "0b122c111e451c3256162744", "schilf-herbst-tag": "c3d8eae8ededdbdcc5b2b197", "schilf-sommer-abend": "96b4e0e8cac8debb86a18c6b", "schilf-sommer-nacht": "0c132f14214a1e3257162947", "schilf-sommer-tag": "a4d1f4cfe8f4d3e0cfa0b59e", "schilf-winter-abend": "8ca6d5e5bcbbf1bd8bbda198", "schilf-winter-nacht": "0b122d111e45253866243b76", "schilf-winter-tag": "c3d7ebe0ebf4eae8e4d8dee4", "see-fruehling-abend": "8ca7d8dabbc2f8be9e9b875c", "see-fruehling-nacht": "0c122d121e45162a5a092234", "see-fruehling-tag": "bbddf4daedf4e9f2f19bb488", "see-herbst-abend": "8eaadadebec2f9c19ea7805b", "see-herbst-nacht": "0b122c101d42162a59112134", "see-herbst-tag": "c3d8eae3eaecefeee8aaa886", "see-sommer-abend": "95b4e1ddc8cdf7caaa9c8b63", "see-sommer-nacht": "0c132f131f471a2b5a0b2237", "see-sommer-tag": "a4d1f4cae5f4e0ecf095ab8d", "see-winter-abend": "8aa5d6dabac0f7bfa1aa9794", "see-winter-nacht": "0b122d101c421a2e60213972", "see-winter-tag": "c3d7ebdde9f3e9f0f3bfc9cc", "wald-fruehling-abend": "8ca8d8c8a89db79166736940", "wald-fruehling-nacht": "0c122d13213f12233b0d1e24", "wald-fruehling-tag": "bbddf4c8dcccb5c3a48da76f", "wald-herbst-abend": "8faad9d2a99eba8b6182623b", "wald-herbst-nacht": "0b122c131d3a131f35121a1f", "wald-herbst-tag": "c3d8ead9d3c4bfb496a19863", "wald-sommer-abend": "96b4e0c2afa4ae956e726e42", "wald-sommer-nacht": "0c132f121f3e1220390d1c20", "wald-sommer-tag": "a4d1f4b3cec7a5b6a0849f68", "wald-winter-abend": "8ba6d5d1afafc29b7ea69dad", "wald-winter-nacht": "0b122d131f4415254b273b7e", "wald-winter-tag": "c3d7ebd4dce1c1c7c3e7eef2", "wiese-fruehling-abend": "8ca7d8debbc1f0b89d777929", "wiese-fruehling-nacht": "0c122d121f46172f68092611", "wiese-fruehling-tag": "bbddf4dceef4e1eae885ae46", "wiese-herbst-abend": "8eaad9e2bfc0f2bc9f936d31", "wiese-herbst-nacht": "0b122c101d431a31671b2318", "wiese-herbst-tag": "c3d8eae5ebede6e6e1a59a53", "wiese-sommer-abend": "95b4e0e1c8cbefc3a7837934", "wiese-sommer-nacht": "0c132f1320481b2f640e2217", "wiese-sommer-tag": "a4d1f4cbe6f4d7e2e58a9e53", "wiese-winter-abend": "8ba6d6debabfecbdab9b979c", "wiese-winter-nacht": "0b122d101d43253d7e314886", "wiese-winter-tag": "c3d7ebdee9f3e6eff2cbd6d6"};
  const PAPIER = [252, 250, 244], NACHT = [18, 25, 52], DUNKEL = [20, 25, 36], LICHT = ["tag", "abend", "nacht"], HALT = [0, .35, .65, .97];
  const ordner = () => BILDORT + "bilder/buntstift/", { mix, rgb, css, licht, JAHR } = SzGrund;
  let kaputt = false, kiste = null, blatt = null, da = "", wecker = 0, liste = null, lauf = 0, stand = ""; const gaeste = new Map();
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

  /* ---------- Tiere: Mehrere sitzen immer da, nach und nach löst eins das andere ab ----------
     Jedes ist ein kleines, stehendes Bild (tools/buntstift/tiere.js). Zwei auf demselben Platz erscheinen nie zusammen */
  const ZAHL = [2, 3, 5, 7, 10], PAUSE = [100, 70, 45, 30, 18], zufall = (a, b) => a + Math.random() * (b - a);
  function ruhe() { clearTimeout(wecker); wecker = 0; lauf++; stand = ""; gaeste.forEach(g => g.i.remove()); gaeste.clear(); }
  async function tiere(E, menge, bewegt) {
    const arten = (E.voegel ? "v" : "") + (E.tiere ? "s" : ""), neu = [da, arten, menge, bewegt].join(); if (neu === stand) return; ruhe(); if (!arten) return; stand = neu; const nr = lauf, name = da;
    liste ||= await fetch(ordner() + "tiere.json").then(r => r.json()).catch(() => null); if (nr !== lauf) return;
    const L = (liste?.[name] || []).map(([x, y, b, h, art], n) => ({ n, x, y, b, h, art })).filter(t => arten.includes(t.art));
    const frei = t => !gaeste.has(t.n) && [...gaeste.values()].every(({ t: g }) => t.x + t.b < g.x + 1 || g.x + g.b < t.x + 1 || t.y + t.h < g.y + 1 || g.y + g.h < t.y + 1);
    async function komm(ausser) {
      const w = L.filter(t => t.n !== ausser && frei(t)); if (!w.length) return false; const t = w[Math.floor(Math.random() * w.length)], i = new Image();
      i.alt = ""; i.className = "sz-gast"; i.style.cssText = `left:${t.x}%;top:${t.y}%;width:${t.b}%;height:${t.h}%`; i.src = `${ordner()}${name}-t${t.n}.webp`; gaeste.set(t.n, { t, i });
      try { await i.decode(); } catch { gaeste.delete(t.n); L.splice(L.indexOf(t), 1); return true; } if (nr !== lauf || !blatt?.isConnected) return false;
      blatt.append(i); requestAnimationFrame(() => requestAnimationFrame(() => i.classList.add("da"))); return true;
    }
    for (let k = 0; k < ZAHL[menge - 1]; k++) komm();
    if (!bewegt || L.length < 2) return;
    const plan = () => { wecker = setTimeout(wechsel, PAUSE[menge - 1] * zufall(.6, 1.4) * 1000); };
    function wechsel() {
      if (document.hidden || !blatt?.isConnected || !gaeste.size) return plan(); const [n, { i }] = [...gaeste][Math.floor(Math.random() * gaeste.size)]; i.classList.remove("da");
      wecker = setTimeout(() => { i.remove(); gaeste.delete(n); komm(n).then(ja => ja || nr !== lauf || komm()); plan(); }, 2200);
    }
    plan();
  }
  function weg() { ruhe(); kiste?.remove(); blatt?.remove(); blatt = null; da = ""; bilder.clear(); }
  return { stil, an, wahl, himmel, grund, lege, tiere, ruhe, weg };
})();
