/* Klang für das Fach Musik: alles selbst erzeugt (Web Audio), keine Aufnahmen, funktioniert offline.
   MusikTon.note(instrument, tonhoehe, wann, dauer, laut, ziel)   Melodie, tonhoehe als MIDI-Zahl (60 = c')
   MusikTon.schlag(name, wann, laut, ziel)                        Körperklänge und Rhythmusinstrumente
   MusikTon.ablauf({ laenge, bpm, ereignisse: [{ t, spiele(wann, ziel, sek), zeige() }], schleife, takt, ende })   Zeit in Schlägen, Tempo jederzeit änderbar */
window.MusikTon = (() => {
  "use strict";
  let ac, aus, rausch;
  function an() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const k = ac.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 4; k.attack.value = .004; k.release.value = .18;
      aus = ac.createGain(); aus.gain.value = .9; aus.connect(k).connect(ac.destination);
      rausch = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = rausch.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state !== "running") ac.resume();   // iPad und Handy: Ton erst nach einem Tippen
    return ac;
  }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const huelle = (t, laut, an, ab, ziel) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(laut, t + an); g.gain.exponentialRampToValueAtTime(.0001, t + an + ab); g.connect(ziel); return g; };
  const welle = (f, t, dauer, ziel, form = "sine") => { const o = ac.createOscillator(); o.type = form; o.frequency.setValueAtTime(f, t); o.connect(ziel); o.start(t); o.stop(t + dauer + .05); return o; };
  const geraeusch = (t, dauer, art, f, q, laut, ziel, an = .001) => {
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(); s.buffer = rausch; s.loop = true; b.type = art; b.frequency.value = f; b.Q.value = q;
    s.connect(b).connect(huelle(t, laut, an, dauer, ziel)); s.start(t, Math.random() * .8); s.stop(t + dauer + an + .05);
  };
  /* Stabspiele: jeder Teilton [Vielfaches, Stärke, Nachklang] schwingt für sich aus */
  const staebe = (teile, anschlag) => (m, t, d, laut, ziel) => {
    const f = hz(m); for (const [v, s, n] of teile) if (f * v < 16000) welle(f * v, t, n, huelle(t, laut * s, .002, n * Math.min(1.3, Math.sqrt(440 / f)), ziel));
    if (anschlag) geraeusch(t, .018, "bandpass", anschlag, 1, laut * .22, ziel);
  };
  const saite = new Map();   // gezupfte Saite (Karplus-Strong), je Tonhöhe einmal gerechnet
  function zupf(m) {
    if (saite.has(m)) return saite.get(m);
    const sr = ac.sampleRate, n = Math.round(sr / hz(m)), b = ac.createBuffer(1, sr * 2, sr), d = b.getChannelData(0); let mittel = 0;
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) d[i] = (d[i] + d[(i + 1) % n]) / 2;
    for (let i = 0; i < n; i++) mittel += d[i] / n; for (let i = 0; i < n; i++) d[i] -= mittel;
    for (let i = n; i < d.length; i++) d[i] = .996 * (d[i - n] + d[Math.max(0, i - n - 1)]) / 2;
    let sp = 0; for (const x of d) sp = Math.max(sp, Math.abs(x)); for (let i = 0; i < d.length; i++) d[i] *= .8 / sp * Math.min(1, (d.length - i) / 3000);
    saite.set(m, b); return b;
  }
  const NOTE = {
    floete(m, t, d, laut, ziel) {
      const f = hz(m), h = ac.createGain(), v = ac.createOscillator(), vg = ac.createGain(), e = Math.max(.09, d * .94);
      h.gain.setValueAtTime(.0001, t); h.gain.linearRampToValueAtTime(laut * .5, t + .035); h.gain.setValueAtTime(laut * .46, t + Math.max(.04, e - .06)); h.gain.linearRampToValueAtTime(.0001, t + e); h.connect(ziel);
      v.frequency.value = 5; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(e > .45 ? f * .005 : 0, t + .4); v.connect(vg); v.start(t); v.stop(t + e);
      for (const [n, s] of [[1, 1], [2, .16], [3, .09], [4, .02]]) { const g = ac.createGain(); g.gain.value = s; g.connect(h); vg.connect(welle(f * n, t, e, g).frequency); }
      geraeusch(t, .06, "bandpass", f * 2.5, 1.5, laut * .06, ziel, .01);
    },
    klavier(m, t, d, laut, ziel) {
      const f = hz(m), lang = 1.7 * Math.sqrt(330 / f), g = ac.createGain(), e = Math.min(lang, d + .12); g.gain.setValueAtTime(1, t); g.gain.setValueAtTime(1, t + Math.max(.05, e - .1)); g.gain.linearRampToValueAtTime(.0001, t + e + .06); g.connect(ziel);
      [1, .5, .3, .16, .1, .05].forEach((s, i) => { const n = i + 1, fn = f * n * Math.sqrt(1 + .0004 * n * n); if (fn < 12000) welle(fn, t, e + .06, huelle(t, laut * .42 * s, .003, lang / (1 + i * .35), g)); });
      geraeusch(t, .02, "lowpass", 900, .5, laut * .18, ziel);
    },
    gitarre(m, t, d, laut, ziel) { const s = ac.createBufferSource(), g = ac.createGain(), e = Math.min(1.9, d + .5); s.buffer = zupf(m); g.gain.setValueAtTime(laut * .75, t); g.gain.setValueAtTime(laut * .75, t + Math.max(.02, e - .25)); g.gain.linearRampToValueAtTime(.0001, t + e); s.connect(g).connect(ziel); s.start(t); s.stop(t + e + .02); },
    xylofon: staebe([[1, .6, .42], [4, .16, .11], [9.9, .05, .04]], 1800),
    metallofon: staebe([[1, .5, 1.9], [4, .1, .5], [10, .03, .12]], 0),
    glockenspiel: staebe([[1, .4, 1.5], [2.760, .16, .6], [5.4, .07, .2]], 5200),
    klangroehren: staebe([[1, .65, .3], [2, .2, .16], [3, .1, .09]], 700),
  };
  const SCHLAG = {
    klatschen(t, l, z) { for (const [v, s] of [[0, .5], [.009, .6], [.019, 1]]) geraeusch(t + v, v > .015 ? .11 : .012, "bandpass", 1500, 1.1, l * s * .95, z); },
    patschen(t, l, z) { geraeusch(t, .07, "bandpass", 520, 1.2, l * 1.3, z); geraeusch(t, .02, "bandpass", 1900, .8, l * .25, z); },
    stampfen(t, l, z) { const g = huelle(t, l * 1.1, .002, .17, z), o = welle(105, t, .2, g); o.frequency.exponentialRampToValueAtTime(48, t + .12); geraeusch(t, .05, "lowpass", 380, .7, l * .8, z); },
    schnipsen(t, l, z) { geraeusch(t, .035, "bandpass", 2700, 3, l * 1.5, z); geraeusch(t + .006, .05, "bandpass", 1700, 5, l * .8, z); },
    klanghoelzer(t, l, z) { welle(2350, t, .1, huelle(t, l * .5, .001, .07, z)); welle(4100, t, .05, huelle(t, l * .15, .001, .03, z)); },
    handtrommel(t, l, z) { const g = huelle(t, l * .95, .002, .32, z), o = welle(190, t, .35, g); o.frequency.exponentialRampToValueAtTime(125, t + .1); welle(262, t, .15, huelle(t, l * .25, .002, .11, z)); geraeusch(t, .03, "lowpass", 1400, .7, l * .5, z); },
    triangel(t, l, z) { for (const [f, s, n] of [[1580, .1, 1.3], [3320, .13, 1.8], [4870, .12, 1.5], [6710, .1, 1.1], [8900, .06, .7]]) welle(f, t, n, huelle(t, l * s * 1.2, .001, n, z)); },
    rassel(t, l, z) { geraeusch(t, .06, "highpass", 5200, .7, l * .5, z, .012); },
    schellen(t, l, z) { for (const f of [5200, 6650, 7900, 9300]) welle(f, t, .22, huelle(t, l * .05, .002, .2, z), "square"); geraeusch(t, .13, "highpass", 7000, .7, l * .35, z); },
    becken(t, l, z) { geraeusch(t, 1.3, "highpass", 4200, .4, l * .35, z, .003); for (const f of [2050, 3130, 4390, 5770]) welle(f, t, .9, huelle(t, l * .03, .002, .8, z), "square"); },
    holzblock(t, l, z) { welle(820, t, .1, huelle(t, l * .7, .001, .06, z)); welle(1960, t, .05, huelle(t, l * .2, .001, .03, z)); },
    grundschlag(t, l, z) { welle(1050, t, .05, huelle(t, l * .32, .001, .035, z)); },
    betont(t, l, z) { welle(1580, t, .06, huelle(t, l * .45, .001, .045, z)); },
  };
  const NAMEN = { floete: "Flöte", klavier: "Klavier", gitarre: "Gitarre", xylofon: "Xylofon", metallofon: "Metallofon", glockenspiel: "Glockenspiel", klangroehren: "Klangröhren",
    klatschen: "Klatschen", patschen: "Patschen", stampfen: "Stampfen", schnipsen: "Schnipsen", klanghoelzer: "Klanghölzer", handtrommel: "Handtrommel", triangel: "Triangel", rassel: "Rassel", schellen: "Schellenkranz", becken: "Becken", holzblock: "Holzblocktrommel" };
  const note = (i, m, t, d, laut = .8, ziel) => { an(); (NOTE[i] || NOTE.klavier)(m, Math.max(t ?? 0, ac.currentTime), d, laut, ziel || aus); };
  const schlag = (n, t, laut = .8, ziel) => { an(); SCHLAG[n]?.(Math.max(t ?? 0, ac.currentTime), laut, ziel || aus); };

  let lauf = null;
  function ablauf({ laenge, bpm, ereignisse, schleife = false, takt, ende }) {
    lauf?.stopp(); an();
    const ziel = ac.createGain(); ziel.connect(aus);
    const ev = [...ereignisse].sort((a, b) => a.t - b.t), VOR = .16; let i = 0, runde = 0, t0 = ac.currentTime + .12, s0 = 0, fertig = false, raf = 0;
    const zeiger = [], sek = () => 60 / bpm, zeit = s => t0 + (s - s0) * sek(), jetzt = () => s0 + (ac.currentTime - t0) / sek();
    const planen = () => {
      if (fertig) return;
      for (;;) {
        if (i >= ev.length) { if (!schleife || !ev.length) break; i = 0; runde++; }
        const e = ev[i], w = zeit(e.t + runde * laenge); if (w > ac.currentTime + VOR) break;
        e.spiele?.(Math.max(w, ac.currentTime), ziel, sek()); if (e.zeige) zeiger.push([w, e]); i++;
      }
    };
    const malen = () => {
      if (fertig) return;
      while (zeiger.length && zeiger[0][0] <= ac.currentTime + .01) zeiger.shift()[1].zeige();
      const s = jetzt(); takt?.(schleife ? ((s % laenge) + laenge) % laenge : s);
      if (!schleife && s >= laenge) { halt.stopp(true); return; }
      raf = requestAnimationFrame(malen);
    };
    const uhr = setInterval(planen, 40);
    const halt = {
      stopp(vonSelbst) { if (fertig) return; fertig = true; clearInterval(uhr); cancelAnimationFrame(raf); if (lauf === halt) lauf = null;
        ziel.gain.setTargetAtTime(0, ac.currentTime + (vonSelbst ? .6 : 0), vonSelbst ? .3 : .02); setTimeout(() => ziel.disconnect(), vonSelbst ? 3000 : 250); ende?.(!!vonSelbst); },
      tempo(neu) { const s = jetzt(); s0 = s; t0 = ac.currentTime; bpm = neu; },
      laeuft: () => !fertig,
    };
    lauf = halt; planen(); raf = requestAnimationFrame(malen); return halt;
  }
  addEventListener("hashchange", () => lauf?.stopp());
  return { an, note, schlag, ablauf, stopp: () => lauf?.stopp(), NAMEN, hz, INSTRUMENTE: Object.keys(NOTE), SCHLAEGE: Object.keys(SCHLAG) };
})();
