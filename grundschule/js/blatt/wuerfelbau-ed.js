/* Arbeitsblatt – Würfelgebäude selbst bauen (Drehen wie das 3D-Werkzeug der Mathe-Lernplattform)
   Bauen in 3D: Klick setzt einen Würfel dorthin, wo die gestrichelte Vorschau ihn zeigt; Wegnehmen: Modus „Wegnehmen“,
   Rechtsklick oder Umschalt (markierter Würfel wird rot). Alternativ im Bauplan (Klick: dazu, Rechtsklick: weg).
   Ziehen dreht (das Gebäude folgt der Hand), Mausrad bzw. zwei Finger zoomen, Doppelklick neben das Gebäude setzt die Ansicht zurück.
   Gebäude = Höhenplan h[Zeile][Spalte] (Zeile 0 = hinten, Spalte 0 = links), Grundfläche bis 4 × 4, Höhe bis 4.
   „Fertig“ übernimmt die Ansicht fürs Blatt: Die zugewandte Seite wird „vorne“ (Bauplan wird mitgedreht), der Rest-Winkel bleibt. */
(() => {
"use strict";
const MAXH = 4, RAD = Math.PI / 180, STD = { yaw: 30, pitch: 28 };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const leer = n => Array.from({ length: n }, () => Array(n).fill(0));
const summe = h => h.flat().reduce((a, b) => a + b, 0);
/* Bauplan auf neue Grundfläche: vorne links bleibt stehen */
function groesse(h, n) {
  const alt = h.length, neu = leer(n);
  for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) { const ra = alt - n + r; if (ra >= 0 && ra < alt && s < alt) neu[r][s] = h[ra][s]; }
  return neu;
}
/* um 90° drehen: die rechte Seite wird vorne */
const drehen = h => { const n = h.length; return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, s) => h[n - 1 - s][r])); };
/* Ansicht übernehmen: Gebäude so drehen, dass die zugewandte Seite vorne ist, Rest-Winkel behalten */
function einrasten(h, yaw, pitch) {
  const k = Math.round((yaw - STD.yaw) / 90), m = ((k % 4) + 4) % 4; let g = h;
  for (let i = 0; i < m; i++) g = drehen(g);
  return { h: g, blick: { yaw: Math.round((yaw - 90 * k) * 10) / 10, pitch: Math.round(pitch * 10) / 10 } };
}

function oeffnen(start, o = {}) {
  let h = (start && start.length ? start : leer(o.n || 3)).map(z => z.slice());
  let yaw = o.blick?.yaw ?? STD.yaw, pitch = o.blick?.pitch ?? STD.pitch, zoom = 1, hover = null, modus = "bauen", shift = false;
  const verlauf = [];
  const bg = document.createElement("div"); bg.className = "wg-ed-bg";
  const IC = {
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', blick: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5"/></svg>',
  };
  bg.innerHTML = `<div class="wg-ed" role="dialog" aria-label="Würfelgebäude bauen">
    <header><b>${esc(o.titel || "Würfelgebäude")}</b>
      <div class="wg-seg" data-n>${[2, 3, 4].map(n => `<button data-n="${n}">${n} × ${n}</button>`).join("")}</div>
      <span class="wg-zahl"></span>
      <button class="wg-ik" data-x="zu" title="Schließen (Esc)">${IC.zu}</button></header>
    <div class="wg-haupt">
      <aside><div class="wg-titel">Bauplan</div><div class="wg-plan"></div><div class="wg-vorne">vorne</div>
        <div class="wg-plan-tipp">Klick: Würfel dazu · Rechtsklick: Würfel weg</div>
        <div class="wg-knoepfe"><button class="wg-k" data-x="zurueck">Rückgängig</button><button class="wg-k" data-x="leeren">Leeren</button></div></aside>
      <div class="wg-buehne"><canvas></canvas>
        <div class="wg-leiste">
          <div class="wg-seg wg-modus"><button data-m="bauen" title="Bauen (B)">${IC.plus}<span>Bauen</span></button><button data-m="weg" title="Wegnehmen (W, Rechtsklick oder Umschalt)">${IC.minus}<span>Wegnehmen</span></button></div>
          <div class="wg-dreh"><button class="wg-ik" data-x="blick" title="Ansicht zurücksetzen">${IC.blick}</button></div>
        </div>
        <div class="wg-tipp">Klick: Würfel setzen · Rechtsklick: weg · Ziehen: drehen · Mausrad oder zwei Finger: zoomen</div></div>
    </div>
    <footer><span class="wg-fuss">Das Blatt zeigt das Gebäude so, wie es hier gedreht ist.</span><button class="wg-k" data-x="abbrechen">Abbrechen</button><button class="wg-k haupt" data-x="fertig">Fertig</button></footer></div>`;
  document.body.appendChild(bg);
  const $ = s => bg.querySelector(s), cv = $("canvas"), cx = cv.getContext("2d");
  const merk = () => { verlauf.push(JSON.stringify(h)); if (verlauf.length > 80) verlauf.shift(); };
  const setze = (r, s, v) => { v = Math.max(0, Math.min(MAXH, v)); if (h[r][s] === v) return false; merk(); h[r][s] = v; return true; };
  const wegModus = () => (modus === "weg") !== shift;

  /* ---------- 3D-Ansicht: orthografisch (wie später auf dem Blatt), Flächen nach Tiefe sortiert ---------- */
  let flaechen = [], skala = 1, mitte = [0, 0], frame = 0;
  const neu = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; zeichne(); }); };
  function proj(x, y, z) {
    const n = h.length, X = x - n / 2, Z = z - n / 2, Y = y - .8, cy = Math.cos(yaw * RAD), sy = Math.sin(yaw * RAD), cp = Math.cos(pitch * RAD), sp = Math.sin(pitch * RAD);
    const x1 = X * cy - Z * sy, z1 = X * sy + Z * cy;
    return [mitte[0] + x1 * skala, mitte[1] - (Y * cp - z1 * sp) * skala, Y * sp + z1 * cp];
  }
  const NORM = { o: [0, 1, 0], v: [0, 0, 1], h: [0, 0, -1], l: [-1, 0, 0], r: [1, 0, 0] };
  const sichtbar = nv => { const sy = Math.sin(yaw * RAD), cy = Math.cos(yaw * RAD), sp = Math.sin(pitch * RAD), cp = Math.cos(pitch * RAD); return nv[1] * sp + (nv[0] * sy + nv[2] * cy) * cp > 1e-6; };
  const wuerfelFl = (r, s, z) => [
    ["o", [[s, z + 1, r], [s + 1, z + 1, r], [s + 1, z + 1, r + 1], [s, z + 1, r + 1]]],
    ["v", [[s, z, r + 1], [s + 1, z, r + 1], [s + 1, z + 1, r + 1], [s, z + 1, r + 1]]],
    ["h", [[s, z, r], [s + 1, z, r], [s + 1, z + 1, r], [s, z + 1, r]]],
    ["l", [[s, z, r], [s, z, r + 1], [s, z + 1, r + 1], [s, z + 1, r]]],
    ["r", [[s + 1, z, r], [s + 1, z, r + 1], [s + 1, z + 1, r + 1], [s + 1, z + 1, r]]],
  ];
  function baue() {
    const n = h.length, L = [], nb = (rr, ss) => rr < 0 || ss < 0 || rr >= n || ss >= n ? 0 : h[rr][ss];
    for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) L.push({ art: "boden", r, s, p: [[s, 0, r], [s + 1, 0, r], [s + 1, 0, r + 1], [s, 0, r + 1]], tief: -99 });
    for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) for (let z = 0; z < h[r][s]; z++) {
      const frei = { o: z === h[r][s] - 1, v: nb(r + 1, s) <= z, h: nb(r - 1, s) <= z, l: nb(r, s - 1) <= z, r: nb(r, s + 1) <= z };
      for (const [seite, p] of wuerfelFl(r, s, z)) if (frei[seite] && sichtbar(NORM[seite])) L.push({ art: "w", seite, r, s, z, p });
    }
    for (const f of L) { f.q = f.p.map(v => proj(v[0], v[1], v[2])); if (f.art !== "boden") f.tief = f.q.reduce((a, q) => a + q[2], 0) / 4; }
    L.sort((a, b) => a.tief - b.tief);
    flaechen = L;
  }
  /* wohin käme ein Würfel bzw. welcher ginge weg? */
  function ziel(f) {
    if (!f) return null;
    const n = h.length;
    if (wegModus()) return f.art === "w" ? { weg: true, r: f.r, s: f.s, z: h[f.r][f.s] - 1 } : null;
    if (f.art === "boden" || f.seite === "o") return h[f.r][f.s] < MAXH ? { r: f.r, s: f.s, z: h[f.r][f.s] } : null;
    const d = { v: [1, 0], h: [-1, 0], l: [0, -1], r: [0, 1] }[f.seite], rr = f.r + d[0], ss = f.s + d[1];
    if (rr < 0 || ss < 0 || rr >= n || ss >= n || h[rr][ss] >= MAXH) return null;
    return { r: rr, s: ss, z: h[rr][ss] };
  }
  const FARBE = { o: "#ffffff", v: "#dbe7f7", h: "#dbe7f7", l: "#c3d5ef", r: "#a9c2e6" };
  const pfad = q => { cx.beginPath(); q.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.closePath(); };
  function zeichne() {
    const r0 = cv.getBoundingClientRect(); if (!r0.width || !r0.height) return;
    const dpr = window.devicePixelRatio || 1, W = r0.width, H = r0.height;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
    const n = h.length; skala = Math.min(W, H) / (n * 1.55 + 1.2) * zoom; mitte = [W / 2, H / 2 + skala * .25];
    baue();
    const dunkel = document.body.classList.contains("ab-dunkel"), Z = zieh?.bewegt ? null : ziel(hover);
    let beschriftet = false;
    const vorneText = () => { if (beschriftet) return; beschriftet = true; const a = proj(n / 2, 0, n + .45); cx.fillStyle = dunkel ? "#a2a9b3" : "#6b7280"; cx.font = "600 12px Nunito, sans-serif"; cx.textAlign = "center"; cx.fillText("vorne", a[0], a[1] + 4); };
    for (const f of flaechen) {
      if (f.art !== "boden") vorneText();
      pfad(f.q);
      if (f.art === "boden") {
        cx.fillStyle = f.r === n - 1 ? (dunkel ? "#3a4250" : "#e9eff9") : (dunkel ? "#30353c" : "#f6f8fb"); cx.fill();
        cx.strokeStyle = dunkel ? "#4a515a" : "#c9d3df"; cx.lineWidth = 1; cx.stroke();
      } else {
        const weg = Z?.weg && Z.r === f.r && Z.s === f.s && Z.z === f.z;
        cx.fillStyle = weg ? "#f3c4c4" : FARBE[f.seite]; cx.fill();
        cx.strokeStyle = weg ? "#c0392b" : "#2f3a46"; cx.lineWidth = weg ? 1.6 : 1.2; cx.lineJoin = "round"; cx.stroke();
      }
    }
    // Vorschau: durchscheinender Würfel mit gestricheltem Umriss dort, wo er landen würde
    if (Z && !Z.weg) {
      const fl = wuerfelFl(Z.r, Z.s, Z.z).filter(([seite]) => sichtbar(NORM[seite])).map(([seite, p]) => ({ seite, q: p.map(v => proj(v[0], v[1], v[2])) }));
      cx.save(); cx.globalAlpha = .55;
      for (const f of fl) { pfad(f.q); cx.fillStyle = f.seite === "o" ? "#cfe0fb" : "#7fa6e6"; cx.fill(); }
      cx.globalAlpha = 1; cx.setLineDash([4, 3]); cx.strokeStyle = "#2d6cdf"; cx.lineWidth = 1.4;
      for (const f of fl) { pfad(f.q); cx.stroke(); }
      cx.restore();
    }
    vorneText();
    cv.style.cursor = zieh?.bewegt ? "grabbing" : Z ? "pointer" : "grab";
  }
  function treffer(px, py) {
    for (let i = flaechen.length - 1; i >= 0; i--) {
      const q = flaechen[i].q; let drin = false;
      for (let a = 0, b = q.length - 1; a < q.length; b = a++) if ((q[a][1] > py) !== (q[b][1] > py) && px < (q[b][0] - q[a][0]) * (py - q[a][1]) / (q[b][1] - q[a][1]) + q[a][0]) drin = !drin;
      if (drin) return flaechen[i];
    }
    return null;
  }
  function klick(f, weg) {
    const m0 = modus; if (weg) modus = "weg";
    const Z = ziel(f); modus = m0; if (!Z) return;
    if (Z.weg) setze(Z.r, Z.s, h[Z.r][Z.s] - 1); else setze(Z.r, Z.s, Z.z + 1);
    plan();
  }

  /* ---------- Bauplan ---------- */
  function plan() {
    const n = h.length;
    $(".wg-plan").style.gridTemplateColumns = `repeat(${n}, 1fr)`;
    $(".wg-plan").innerHTML = h.map((z, r) => z.map((v, s) => `<button data-r="${r}" data-s="${s}" class="${v ? "voll" : ""}">${v || ""}</button>`).join("")).join("");
    $(".wg-zahl").textContent = `${summe(h)} Würfel`;
    bg.querySelectorAll("[data-n] button").forEach(b => b.classList.toggle("an", +b.dataset.n === n));
    bg.querySelectorAll("[data-m]").forEach(b => b.classList.toggle("an", b.dataset.m === modus));
    $('[data-x="zurueck"]').disabled = !verlauf.length;
  }
  const alles = () => { zeichne(); plan(); };
  $(".wg-plan").addEventListener("click", e => { const b = e.target.closest("button"); if (b && setze(+b.dataset.r, +b.dataset.s, h[+b.dataset.r][+b.dataset.s] + 1)) alles(); });
  $(".wg-plan").addEventListener("contextmenu", e => { e.preventDefault(); const b = e.target.closest("button"); if (b && setze(+b.dataset.r, +b.dataset.s, h[+b.dataset.r][+b.dataset.s] - 1)) alles(); });

  /* ---------- 3D-Bühne: Klick = Würfel setzen/wegnehmen, ziehen = drehen (wie Raum3D: das Gebäude folgt der Hand),
     Rad / zwei Finger = zoomen ---------- */
  const zeiger = new Map();
  let zieh = null;
  const lage = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.style.touchAction = "none";
  cv.addEventListener("pointerdown", e => {
    cv.setPointerCapture(e.pointerId); zeiger.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (zeiger.size === 1) zieh = { x: e.clientX, y: e.clientY, bewegt: false, btn: e.button };
    else if (zieh) zieh.bewegt = true; // zwei Finger: nie bauen
  });
  cv.addEventListener("pointermove", e => {
    shift = e.shiftKey;
    const alt = zeiger.get(e.pointerId);
    if (!alt) { if (e.pointerType === "mouse") { const [px, py] = lage(e), f = treffer(px, py); if (f !== hover) { hover = f; zeichne(); } } return; }
    const jetzt = { x: e.clientX, y: e.clientY };
    if (zeiger.size === 1) {
      if (zieh && !zieh.bewegt && Math.hypot(jetzt.x - zieh.x, jetzt.y - zieh.y) > 5) { zieh.bewegt = true; hover = null; }
      if (zieh?.bewegt) { yaw -= (jetzt.x - alt.x) * .45; pitch = Math.max(8, Math.min(82, pitch + (jetzt.y - alt.y) * .35)); }
    } else if (zeiger.size === 2) {
      const [p1, p2] = [...zeiger.values()], d1 = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      zeiger.set(e.pointerId, jetzt);
      const [q1, q2] = [...zeiger.values()], d2 = Math.hypot(q1.x - q2.x, q1.y - q2.y);
      if (d1 > 0) zoom = Math.max(.5, Math.min(2.5, zoom * d2 / d1));
    }
    if (zieh?.bewegt) { zeiger.set(e.pointerId, jetzt); neu(); }
  });
  cv.addEventListener("pointerup", e => {
    zeiger.delete(e.pointerId);
    if (zeiger.size || !zieh) return;
    const z = zieh; zieh = null;
    const [px, py] = lage(e);
    if (!z.bewegt) klick(treffer(px, py), z.btn === 2);
    zeichne();
    hover = e.pointerType === "mouse" ? treffer(px, py) : null; zeichne();
  });
  cv.addEventListener("pointercancel", e => { zeiger.delete(e.pointerId); if (!zeiger.size) { zieh = null; neu(); } });
  cv.addEventListener("pointerleave", () => { if (!zieh && hover) { hover = null; zeichne(); } });
  cv.addEventListener("wheel", e => { e.preventDefault(); zoom = Math.max(.5, Math.min(2.5, zoom * Math.exp(-e.deltaY * .0015))); neu(); }, { passive: false });
  const zuruecksetzen = () => { yaw = STD.yaw; pitch = STD.pitch; zoom = 1; neu(); };
  cv.addEventListener("dblclick", e => { const [px, py] = lage(e); if (!treffer(px, py)) zuruecksetzen(); });
  cv.addEventListener("contextmenu", e => e.preventDefault());

  const ro = new ResizeObserver(neu); ro.observe(cv);
  const zu = ok => { ro.disconnect(); document.removeEventListener("keydown", taste, true); document.removeEventListener("keyup", taste2, true); bg.remove(); if (ok) { const E = einrasten(h, yaw, pitch); o.fertig?.(E.h, E.blick); } };
  bg.addEventListener("click", e => {
    if (e.target === bg) { zu(false); return; }
    const b = e.target.closest("[data-x], [data-n] button, [data-m]"); if (!b) return;
    const x = b.dataset.x;
    if (b.dataset.m) modus = b.dataset.m;
    else if (b.closest("[data-n]") && !x) { const n = +b.dataset.n; if (n !== h.length) { merk(); h = groesse(h, n); } }
    else if (x === "zu" || x === "abbrechen") return zu(false);
    else if (x === "fertig") return zu(true);
    else if (x === "blick") zuruecksetzen();
    else if (x === "leeren") { if (summe(h)) { merk(); h = leer(h.length); } }
    else if (x === "zurueck") { const v = verlauf.pop(); if (v) h = JSON.parse(v); }
    alles();
  });
  function taste(e) {
    const k = e.key.toLowerCase();
    if (e.key === "Shift") { shift = true; zeichne(); return; }
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); zu(false); }
    else if (e.key === "Enter") { e.preventDefault(); e.stopImmediatePropagation(); zu(true); }
    else if ((e.ctrlKey || e.metaKey) && k === "z") { e.preventDefault(); e.stopImmediatePropagation(); const v = verlauf.pop(); if (v) { h = JSON.parse(v); alles(); } }
    else if (!e.ctrlKey && !e.metaKey && (k === "b" || k === "w")) { e.preventDefault(); e.stopImmediatePropagation(); modus = k === "b" ? "bauen" : "weg"; alles(); }
    else e.stopImmediatePropagation();
  }
  function taste2(e) { if (e.key === "Shift") { shift = false; zeichne(); } }
  document.addEventListener("keydown", taste, true);
  document.addEventListener("keyup", taste2, true);
  requestAnimationFrame(alles);
  return { zu };
}
AB.wuerfelEd = { oeffnen, leer, summe, einrasten, STD };
})();
