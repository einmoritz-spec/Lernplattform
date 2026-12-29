/* Rhythmusbaukasten (#/musik/rhythmus, Werkzeug „rhythmus“ und „rhythmus:koerper“): Bausteine in Takte legen, hören, nachspielen.
   Bausteine und Silben: js/musik/zeichen.js, Klang: js/musik/ton.js. Zustand bleibt in gsp.rhythmus. */
window.MusikRhythmus = (() => {
  "use strict";
  const Z = MusikZeichen, B = Z.BAUSTEINE, esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KL = [["klatschen", "Körper"], ["patschen", "Körper"], ["stampfen", "Körper"], ["schnipsen", "Körper"], ["klanghoelzer", "Instrumente"], ["handtrommel", "Instrumente"], ["triangel", "Instrumente"], ["rassel", "Instrumente"], ["schellen", "Instrumente"], ["holzblock", "Instrumente"]];
  const IC = { an: '<svg viewBox="0 0 24 24"><path d="M7 4.500v15l13-7.500z" fill="currentColor"/></svg>', halt: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
    neu: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.700M20 4v7h-7"/></svg>', weg: '<svg viewBox="0 0 24 24"><path d="M9 5h11v14H9l-6-7zM12.5 9.500l5 5M17.5 9.500l-5 5"/></svg>', voll: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>', blatt: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM12 11v6M9 14h6"/></svg>' };
  const VOR = { takt: 4, takte: 2, bpm: 80, zeilen: [{ kl: "klatschen", b: ["v", "v", "aa", "v", "v", "aa", "v", "pv"] }], sicht: "noten", silben: true, puls: true, echo: false, mehr: false };
  const farbe = { v: "#c0392b", aa: "#2563b0", pv: "#8a8f99", h: "#1d8a57", ph: "#8a8f99", pva: "#8246af", hp: "#a86c00", g: "#5a6270" };
  const laenge = b => b.reduce((s, x) => s + B[x].d, 0);

  function zeige(box, art) {
    let S; try { S = { ...VOR, ...(JSON.parse(localStorage.getItem("gsp.rhythmus")) || {}) }; } catch { S = { ...VOR }; }
    S.zeilen = (S.zeilen || []).map(z => ({ kl: z.kl, b: (z.b || []).filter(x => B[x]) })); if (!S.zeilen.length) S.zeilen = structuredClone(VOR.zeilen);
    if (art === "koerper") S = { ...S, takte: 2, takt: 4, sicht: "noten", zeilen: [{ kl: "klatschen", b: ["pv", "v", "pv", "v", "pv", "aa", "pv", "v"] }, { kl: "stampfen", b: ["v", "pv", "v", "pv", "v", "pv", "v", "pv"] }] };
    let akt = 0, lauf = null; const alle = () => S.takt * S.takte;
    const sichere = () => { if (!art) try { localStorage.setItem("gsp.rhythmus", JSON.stringify(S)); } catch { } };
    box.innerHTML = `<div class="mr"></div>`; const el = box.firstElementChild;
    const passt = id => { const l = laenge(S.zeilen[akt].b), im = l % S.takt; return l + B[id].d <= alle() && im + B[id].d <= S.takt; };
    /* Bausteine ragen nie über den Taktstrich */
    function kuerze() { for (const z of S.zeilen) { const neu = []; let l = 0; for (const x of z.b) { if (l + B[x].d > alle() || l % S.takt + B[x].d > S.takt) break; neu.push(x); l += B[x].d; } z.b = neu; } }
    const kachel = (id, w) => { const b = B[id], W = b.d * 100, la = 13, y = 62;
      if (S.sicht === "balken") { let p = 0; const g = b.n.map((n, i) => { const x = p / (b.d * 2) * W, bw = Math.abs(n) / (b.d * 2) * W; p += Math.abs(n); return n < 0 ? `<rect data-n="${i}" x="${x + 6}" y="42" width="${bw - 12}" height="26" rx="8" fill="none" stroke="var(--hell)" stroke-width="2" stroke-dasharray="5 5"/>` : `<rect data-n="${i}" x="${x + 5}" y="38" width="${bw - 10}" height="34" rx="9" fill="${farbe[id]}"/>`; }).join(""); return `<svg viewBox="0 0 ${W} 100" ${w || ""}>${g}${silben(b, W)}</svg>`; }
      return `<svg viewBox="0 0 ${W} 100" ${w || ""}>${Z.baustein(id, 0, y, W, la, { farbe: "currentColor" }).svg}${silben(b, W, Z.baustein(id, 0, y, W, la).xs)}</svg>`; };
    const silben = (b, W, xs) => { if (!S.silben) return ""; let p = 0; return b.n.map((n, i) => { const x = xs ? xs[i] : (p + Math.abs(n) / 2) / (b.d * 2) * W; p += Math.abs(n); return b.silben[i] ? `<text x="${x}" y="94" text-anchor="middle">${b.silben[i]}</text>` : ""; }).join(""); };
    function zeichne() {
      lauf?.stopp(); kuerze(); sichere();
      const palette = Object.entries(B).filter(([, b]) => (S.mehr || !b.ab) && b.d <= S.takt);
      el.innerHTML = `<div class="ml-leiste">
          <button class="ml-play" data-tu="play">${IC.an}<span>Abspielen</span></button>
          <button class="ml-chip" data-an="echo" aria-pressed="${S.echo}" data-tip="Einmal vorspielen, dann spielt die Klasse">Vor- und nachspielen</button>
          <label class="ml-regler">Tempo<input type="range" min="50" max="140" step="2" value="${S.bpm}" aria-label="Schläge in der Minute"><b>${S.bpm}</b></label>
          <span class="ml-stufe">Takt<span class="ml-seg">${[2, 3, 4].map(t => `<button data-takt="${t}" class="${t === S.takt ? "an" : ""}">${t}/4</button>`).join("")}</span></span>
          <span class="ml-stufe">Takte<span class="ml-seg">${[1, 2, 4].map(t => `<button data-takte="${t}" class="${t === S.takte ? "an" : ""}">${t}</button>`).join("")}</span></span>
          <button class="knopf" data-tu="zufall">${IC.neu}<span>Zufall</span></button></div>
        <div class="mr-zeilen t${alle()}">${S.zeilen.map((z, i) => zeile(z, i)).join("")}</div>
        <div class="mr-palette" role="group" aria-label="Bausteine">${palette.map(([id, b]) => `<button data-b="${id}" style="--d:${b.d}" ${passt(id) ? "" : "disabled"} aria-label="${b.name} einsetzen">${kachel(id)}<small>${b.kurz}</small></button>`).join("")}</div>
        <div class="ml-leiste zwei"><span class="ml-seg">${[["noten", "Noten"], ["balken", "Balken"]].map(([k, n]) => `<button data-sicht="${k}" class="${S.sicht === k ? "an" : ""}">${n}</button>`).join("")}</span>
          ${[["silben", "Rhythmussilben"], ["puls", "Grundschlag hören"], ["mehr", "Mehr Bausteine"]].map(([k, n]) => `<button class="ml-chip" data-an="${k}" aria-pressed="${S[k]}">${n}</button>`).join("")}
          ${S.zeilen.length < 3 ? `<button class="knopf" data-tu="dazu">+ Stimme</button>` : ""}
          <button class="knopf" data-tu="voll">${IC.voll}<span>${el.classList.contains("gross") ? "Schließen" : "Groß zeigen"}</span></button>
          <button class="knopf kl-blatt" data-baustein="${esc(JSON.stringify({ typ: "rhythmuszeile", d: { takt: S.takt, takte: S.takte, bau: S.zeilen[akt].b, eigen: true, silben: S.silben, sicht: S.sicht } }))}">${IC.blatt}<span>Aufs Arbeitsblatt</span></button></div>`;
    }
    const zeile = (z, i) => { let l = 0; const n = alle();
      const teile = z.b.map((id, k) => { const s = `<button class="mr-b ${l % S.takt === 0 ? "eins" : ""}" data-weg="${k}" data-z="${i}" style="grid-column:${l + 1}/span ${B[id].d}" aria-label="${B[id].name} entfernen">${kachel(id)}</button>`; l += B[id].d; return s; });
      for (let k = l; k < n; k++) teile.push(`<span class="mr-leer ${k % S.takt === 0 ? "eins" : ""} ${k === l && i === akt ? "naechster" : ""}" style="grid-column:${k + 1}"></span>`);
      return `<div class="mr-zeile ${i === akt ? "akt" : ""}" data-zeile="${i}"><div class="mr-kopf"><select aria-label="Klang der Stimme ${i + 1}" data-kl="${i}">${["Körper", "Instrumente"].map(g => `<optgroup label="${g}">${KL.filter(x => x[1] === g).map(([k]) => `<option value="${k}" ${k === z.kl ? "selected" : ""}>${MusikTon.NAMEN[k]}</option>`).join("")}</optgroup>`).join("")}</select>
        <button data-tu="leer" data-z="${i}" aria-label="Letzten Baustein entfernen" ${z.b.length ? "" : "disabled"}>${IC.weg}</button>${S.zeilen.length > 1 ? `<button data-tu="raus" data-z="${i}" aria-label="Stimme entfernen">×</button>` : ""}</div>
        <div class="mr-raster" style="--n:${n};--t:${S.takt}">${teile.join("")}<i class="mr-zeiger" hidden></i></div></div>`; };
    function start() {
      const n = alle(), ev = [], runden = S.echo ? 2 : 1; if (!S.zeilen.some(z => z.b.length)) return;
      S.zeilen.forEach((z, i) => { let l = 0; z.b.forEach((id, k) => { let p = l; B[id].n.forEach((a, m) => { const t = p; p += Math.abs(a) / 2;
        for (let r = 0; r < runden; r++) ev.push({ t: t + r * n, spiele: a > 0 && !r ? (w, ziel) => MusikTon.schlag(z.kl, w, t % S.takt ? .75 : 1, ziel) : null, zeige: () => { const f = el.querySelectorAll(`.mr-b[data-z="${i}"]`); f.forEach(x => x.querySelectorAll(".an").forEach(y => y.classList.remove("an"))); f[k]?.querySelector(`[data-n="${m}"]`)?.classList.add("an"); } }); }); l += B[id].d; }); });
      for (let t = 0; t < n * runden; t++) ev.push({ t, spiele: (w, ziel) => S.puls && MusikTon.schlag(t % S.takt ? "grundschlag" : "betont", w, .7, ziel), zeige: () => el.classList.toggle("ihr", t >= n) });
      const zg = el.querySelectorAll(".mr-zeiger"); zg.forEach(x => x.hidden = false);
      lauf = MusikTon.ablauf({ laenge: n * runden, bpm: S.bpm, ereignisse: ev, schleife: true, takt: s => { const k = Math.floor(Math.max(0, s) % n); zg.forEach(x => { if (+x.dataset.k === k) return; x.dataset.k = k; x.style.gridColumn = k + 1; const g = x.parentNode; if (g.scrollWidth > g.clientWidth + 4) g.scrollTo({ left: x.offsetLeft - g.clientWidth / 3, behavior: "smooth" }); }); }, ende: () => { lauf = null; el.classList.remove("ihr"); el.querySelectorAll(".an[data-n]").forEach(x => x.classList.remove("an")); zg.forEach(x => x.hidden = true); knopf(false); } }); knopf(true);
    }
    const knopf = an => { const b = el.querySelector(".ml-play"); if (b) { b.innerHTML = an ? IC.halt + "<span>Anhalten</span>" : IC.an + "<span>Abspielen</span>"; b.classList.toggle("an", an); } };
    function zufall() {
      const auswahl = Object.keys(B).filter(k => !B[k].ab || S.mehr);
      S.zeilen.forEach(z => { z.b = []; let l = 0; while (l < alle()) { const rest = S.takt - l % S.takt, letzter = l + 1 >= alle(), k = auswahl.filter(id => B[id].d <= rest && !(id === "pv" && z.b.at(-1) === "pv") && !(id === "pv" && l === 0) && !(letzter && id === "aa") && !(B[id].n[0] < 0 && B[id].d > 1)); const id = k[Math.floor(Math.random() * k.length)]; z.b.push(id); l += B[id].d; } });
    }
    el.addEventListener("click", e => {
      const b = e.target.closest("button"), z = e.target.closest(".mr-zeile"); if (!b) { if (z && !e.target.closest("select") && +z.dataset.zeile !== akt) { akt = +z.dataset.zeile; zeichne(); } return; } const d = b.dataset;
      if (d.tu === "play") { lauf ? lauf.stopp() : start(); return; }
      if (d.b) { if (passt(d.b)) { S.zeilen[akt].b.push(d.b); let p = 0; const ac = MusikTon.an(); B[d.b].n.forEach(a => { if (a > 0) MusikTon.schlag(S.zeilen[akt].kl, ac.currentTime + p * 30 / S.bpm, .8); p += Math.abs(a); }); } }
      else if (d.weg) { akt = +d.z; S.zeilen[akt].b.splice(+d.weg, 1); }
      else if (d.takt) S.takt = +d.takt; else if (d.takte) S.takte = +d.takte; else if (d.sicht) S.sicht = d.sicht;
      else if (d.an) { S[d.an] = !S[d.an]; if (d.an === "puls") { b.setAttribute("aria-pressed", S.puls); sichere(); return; } }
      else if (d.tu === "zufall") zufall(); else if (d.tu === "leer") { akt = +d.z; S.zeilen[akt].b.pop(); }
      else if (d.tu === "raus") { S.zeilen.splice(+d.z, 1); akt = 0; } else if (d.tu === "dazu") { S.zeilen.push({ kl: KL.map(x => x[0]).find(k => !S.zeilen.some(y => y.kl === k)), b: [] }); akt = S.zeilen.length - 1; }
      else if (d.tu === "voll") gross(!el.classList.contains("gross")); else return;
      zeichne();
    });
    el.addEventListener("input", e => { if (e.target.type === "range") { S.bpm = +e.target.value; el.querySelector(".ml-regler b").textContent = S.bpm; lauf?.tempo(S.bpm); sichere(); } });
    el.addEventListener("change", e => { if (e.target.dataset.kl) { S.zeilen[+e.target.dataset.kl].kl = e.target.value; MusikTon.schlag(e.target.value, 0, .9); sichere(); } });
    const zu = e => { if (e.key === "Escape") { gross(false); zeichne(); } };
    function gross(an) { el.classList.toggle("gross", an); document.body.classList.toggle("ml-gross-auf", an); document[an ? "addEventListener" : "removeEventListener"]("keydown", zu); }
    addEventListener("hashchange", () => { document.body.classList.remove("ml-gross-auf"); document.removeEventListener("keydown", zu); }, { once: true });
    zeichne();
  }
  return { zeige };
})();
