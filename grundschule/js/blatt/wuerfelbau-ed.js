/* Arbeitsblatt – Würfelgebäude selbst bauen: kleines 3D-Werkzeug (frei drehbar, ohne Fremdbibliothek)
   Gebäude = Höhenplan h[Zeile][Spalte] (Zeile 0 = hinten, Spalte 0 = links), Grundfläche bis 4 × 4, Höhe bis 4.
   Klick auf eine Fläche: Würfel dazu (oben drauf bzw. daneben), Rechtsklick oder Shift-Klick: Würfel weg, Ziehen: drehen. */
(() => {
"use strict";
const MAXN = 4, MAXH = 4, RAD = Math.PI / 180;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const leer = n => Array.from({ length: n }, () => Array(n).fill(0));
const summe = h => h.flat().reduce((a, b) => a + b, 0);
/* Bauplan auf neue Grundfläche: vorne links bleibt stehen */
function groesse(h, n) {
  const alt = h.length, neu = leer(n);
  for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) { const ra = alt - n + r; if (ra >= 0 && ra < alt && s < alt) neu[r][s] = h[ra][s]; }
  return neu;
}
/* um 90° drehen (von oben gesehen im Uhrzeigersinn) */
const drehen = (h, rechts) => { const n = h.length; return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, s) => rechts ? h[n - 1 - s][r] : h[s][n - 1 - r])); };
/* Würfel, die im Schrägbild (vorne, Kavalierprojektion) verdeckt sind: Stapel davor gleich hoch oder höher, Stapel links davon auch */
function verdeckt(h) {
  const n = h.length; let v = 0;
  for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) for (let z = 0; z < h[r][s]; z++) {
    // sichtbar, wenn oben frei, vorne frei oder rechts frei
    const oben = z === h[r][s] - 1, vorne = r === n - 1 || h[r + 1][s] <= z, rechts = s === n - 1 || h[r][s + 1] <= z;
    if (!oben && !vorne && !rechts) v++;
  }
  return v;
}

function oeffnen(start, o = {}) {
  let h = (start && start.length ? start : leer(o.n || 3)).map(z => z.slice());
  let yaw = 30, pitch = 28, hover = null;
  const verlauf = [];
  const bg = document.createElement("div"); bg.className = "wg-ed-bg";
  bg.innerHTML = `<div class="wg-ed" role="dialog" aria-label="Würfelgebäude bauen">
    <header><b>${esc(o.titel || "Würfelgebäude")}</b>
      <div class="wg-seg" data-n>${[2, 3, 4].map(n => `<button data-n="${n}">${n} × ${n}</button>`).join("")}</div>
      <span class="wg-zahl"></span>
      <button class="wg-ik" data-x="zu" title="Schließen (Esc)"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
    <div class="wg-haupt">
      <div class="wg-buehne"><canvas></canvas>
        <div class="wg-dreh"><button class="wg-ik" data-x="links" title="Gebäude drehen"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5"/></svg></button><button class="wg-ik" data-x="rechts" title="Gebäude drehen"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v4.5h-4.5"/></svg></button><button class="wg-ik" data-x="blick" title="Ansicht zurücksetzen"><svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg></button></div>
        <div class="wg-tipp">Klick: Würfel dazu · Rechtsklick: weg · Ziehen: drehen</div></div>
      <aside><div class="wg-titel">Bauplan</div><div class="wg-plan"></div><div class="wg-vorne">vorne</div>
        <div class="wg-hinweis"></div>
        <div class="wg-knoepfe"><button class="wg-k" data-x="zurueck">Rückgängig</button><button class="wg-k" data-x="leeren">Leeren</button></div></aside>
    </div>
    <footer><button class="wg-k" data-x="abbrechen">Abbrechen</button><button class="wg-k haupt" data-x="fertig">Fertig</button></footer></div>`;
  document.body.appendChild(bg);
  const $ = s => bg.querySelector(s), cv = $("canvas"), cx = cv.getContext("2d");
  const merk = () => { verlauf.push(JSON.stringify(h)); if (verlauf.length > 80) verlauf.shift(); };
  const setze = (r, s, v) => { v = Math.max(0, Math.min(MAXH, v)); if (h[r][s] === v) return false; merk(); h[r][s] = v; return true; };

  /* ---------- 3D: orthografische Projektion, Flächen nach Tiefe sortiert ---------- */
  let flaechen = [], skala = 1, mitte = [0, 0];
  function proj(x, y, z) {
    const n = h.length, X = x - n / 2, Z = z - n / 2, Y = y - .8, cy = Math.cos(yaw * RAD), sy = Math.sin(yaw * RAD), cp = Math.cos(pitch * RAD), sp = Math.sin(pitch * RAD);
    const x1 = X * cy - Z * sy, z1 = X * sy + Z * cy, y2 = Y * cp - z1 * sp, t = Y * sp + z1 * cp;
    return [mitte[0] + x1 * skala, mitte[1] - y2 * skala, t];
  }
  const NORM = { o: [0, 1, 0], v: [0, 0, 1], h: [0, 0, -1], l: [-1, 0, 0], r: [1, 0, 0] };
  function sichtbar(nv) { // Normale zum Betrachter?
    const cy = Math.cos(yaw * RAD), sy = Math.sin(yaw * RAD), cp = Math.cos(pitch * RAD), sp = Math.sin(pitch * RAD);
    const z1 = nv[0] * sy + nv[2] * cy; return nv[1] * sp + z1 * cp > 1e-6;
  }
  function baue() {
    const n = h.length, L = [];
    // Boden: Raster, auf leere Felder klicken baut dort
    for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) L.push({ art: "boden", r, s, p: [[s, 0, r], [s + 1, 0, r], [s + 1, 0, r + 1], [s, 0, r + 1]], tief: -99 });
    for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) for (let z = 0; z < h[r][s]; z++) {
      const nb = (rr, ss) => rr < 0 || ss < 0 || rr >= n || ss >= n ? 0 : h[rr][ss];
      const F = [
        ["o", z === h[r][s] - 1, [[s, z + 1, r], [s + 1, z + 1, r], [s + 1, z + 1, r + 1], [s, z + 1, r + 1]]],
        ["v", nb(r + 1, s) <= z, [[s, z, r + 1], [s + 1, z, r + 1], [s + 1, z + 1, r + 1], [s, z + 1, r + 1]]],
        ["h", nb(r - 1, s) <= z, [[s, z, r], [s + 1, z, r], [s + 1, z + 1, r], [s, z + 1, r]]],
        ["l", nb(r, s - 1) <= z, [[s, z, r], [s, z, r + 1], [s, z + 1, r + 1], [s, z + 1, r]]],
        ["r", nb(r, s + 1) <= z, [[s + 1, z, r], [s + 1, z, r + 1], [s + 1, z + 1, r + 1], [s + 1, z + 1, r]]],
      ];
      for (const [seite, frei, p] of F) if (frei && sichtbar(NORM[seite])) L.push({ art: "w", seite, r, s, z, p });
    }
    for (const f of L) { f.q = f.p.map(v => proj(v[0], v[1], v[2])); if (f.art !== "boden") f.tief = f.q.reduce((a, q) => a + q[2], 0) / 4; }
    L.sort((a, b) => a.tief - b.tief);
    flaechen = L;
  }
  const FARBE = { o: "#ffffff", v: "#dbe7f7", h: "#dbe7f7", l: "#c3d5ef", r: "#a9c2e6" };
  function zeichne() {
    const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
    const n = h.length; skala = Math.min(W, H) / (n * 1.55 + 1.2); mitte = [W / 2, H / 2 + skala * .2];
    baue();
    const dunkel = document.body.classList.contains("ab-dunkel");
    for (const f of flaechen) {
      cx.beginPath(); f.q.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.closePath();
      if (f.art === "boden") {
        const an = hover?.art === "boden" && hover.r === f.r && hover.s === f.s;
        cx.fillStyle = an ? "rgba(45,108,223,.18)" : f.r === n - 1 ? (dunkel ? "#3a4250" : "#eef3fb") : (dunkel ? "#30353c" : "#f6f8fb"); cx.fill();
        cx.strokeStyle = dunkel ? "#4a515a" : "#c9d3df"; cx.lineWidth = 1; cx.stroke();
      } else {
        const an = hover && hover.art === "w" && hover.r === f.r && hover.s === f.s && hover.z === f.z && hover.seite === f.seite;
        cx.fillStyle = an ? (hover.weg ? "#f6c9c9" : "#bcd3f5") : FARBE[f.seite]; cx.fill();
        cx.strokeStyle = "#2f3a46"; cx.lineWidth = 1.2; cx.lineJoin = "round"; cx.stroke();
      }
    }
    // „vorne“ an der vorderen Kante
    const a = proj(n / 2, 0, n + .45); cx.fillStyle = dunkel ? "#a2a9b3" : "#6b7280"; cx.font = "600 12px Nunito, sans-serif"; cx.textAlign = "center"; cx.fillText("vorne", a[0], a[1] + 4);
  }
  function treffer(px, py) {
    for (let i = flaechen.length - 1; i >= 0; i--) {
      const q = flaechen[i].q; let drin = false;
      for (let a = 0, b = q.length - 1; a < q.length; b = a++) if ((q[a][1] > py) !== (q[b][1] > py) && px < (q[b][0] - q[a][0]) * (py - q[a][1]) / (q[b][1] - q[a][1]) + q[a][0]) drin = !drin;
      if (drin) return flaechen[i];
    }
    return null;
  }
  /* Klick: oben → Stapel +1; Seite → Nachbarfeld bekommt einen Würfel; Boden → Feld +1; weg → oberster Würfel des Stapels weg */
  function klick(f, weg) {
    if (!f) return;
    const n = h.length;
    if (weg) { if (f.art === "w") setze(f.r, f.s, h[f.r][f.s] - 1); }
    else if (f.art === "boden" || f.seite === "o") setze(f.r, f.s, h[f.r][f.s] + 1);
    else {
      const d = { v: [1, 0], h: [-1, 0], l: [0, -1], r: [0, 1] }[f.seite], rr = f.r + d[0], ss = f.s + d[1];
      if (rr < 0 || ss < 0 || rr >= n || ss >= n) return;
      // Stapel: daneben bis zu dieser Höhe auffüllen geht nicht ohne Überhang – also nur, wenn der Nachbar genau so hoch ist
      if (h[rr][ss] === f.z) setze(rr, ss, f.z + 1); else setze(rr, ss, h[rr][ss] + 1);
    }
    alles();
  }

  /* ---------- Bauplan rechts ---------- */
  function plan() {
    const n = h.length;
    $(".wg-plan").style.gridTemplateColumns = `repeat(${n}, 1fr)`;
    $(".wg-plan").innerHTML = h.map((z, r) => z.map((v, s) => `<button data-r="${r}" data-s="${s}" class="${v ? "voll" : ""}">${v || ""}</button>`).join("")).join("");
    $(".wg-zahl").textContent = `${summe(h)} Würfel`;
    bg.querySelectorAll("[data-n] button").forEach(b => b.classList.toggle("an", +b.dataset.n === n));
    const v = verdeckt(h);
    $(".wg-hinweis").textContent = v ? `${v} ${v === 1 ? "Würfel ist" : "Würfel sind"} im Schrägbild nicht zu sehen` : "";
    $('[data-x="zurueck"]').disabled = !verlauf.length;
  }
  const alles = () => { zeichne(); plan(); };

  /* ---------- Bedienung ---------- */
  let zieh = null;
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); zieh = { x: e.clientX, y: e.clientY, yaw, pitch, bewegt: false, btn: e.button }; });
  cv.addEventListener("pointermove", e => {
    const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
    if (zieh) {
      const dx = e.clientX - zieh.x, dy = e.clientY - zieh.y;
      if (Math.hypot(dx, dy) > 4) zieh.bewegt = true;
      if (zieh.bewegt) { yaw = zieh.yaw + dx * .45; pitch = Math.max(8, Math.min(82, zieh.pitch + dy * .35)); hover = null; zeichne(); }
      return;
    }
    const f = treffer(px, py), alt = hover; hover = f ? { ...f, weg: e.shiftKey } : null;
    if (JSON.stringify([alt?.r, alt?.s, alt?.z, alt?.seite, alt?.weg]) !== JSON.stringify([hover?.r, hover?.s, hover?.z, hover?.seite, hover?.weg])) zeichne();
  });
  cv.addEventListener("pointerup", e => {
    const z = zieh; zieh = null; if (!z || z.bewegt) return;
    const r = cv.getBoundingClientRect(); klick(treffer(e.clientX - r.left, e.clientY - r.top), z.btn === 2 || e.shiftKey);
  });
  cv.addEventListener("pointerleave", () => { if (!zieh && hover) { hover = null; zeichne(); } });
  cv.addEventListener("contextmenu", e => e.preventDefault());
  cv.addEventListener("wheel", e => { e.preventDefault(); yaw += e.deltaY > 0 ? 8 : -8; zeichne(); }, { passive: false });
  $(".wg-plan").addEventListener("click", e => { const b = e.target.closest("button"); if (b && setze(+b.dataset.r, +b.dataset.s, h[+b.dataset.r][+b.dataset.s] + 1)) alles(); });
  $(".wg-plan").addEventListener("contextmenu", e => { e.preventDefault(); const b = e.target.closest("button"); if (b && setze(+b.dataset.r, +b.dataset.s, h[+b.dataset.r][+b.dataset.s] - 1)) alles(); });
  const zu = ok => { document.removeEventListener("keydown", taste, true); removeEventListener("resize", zeichne); bg.remove(); if (ok) o.fertig?.(h); };
  bg.addEventListener("click", e => {
    if (e.target === bg) { zu(false); return; }
    const b = e.target.closest("[data-x], [data-n] button"); if (!b) return;
    const x = b.dataset.x;
    if (b.closest("[data-n]") && !x) { const n = +b.dataset.n; if (n !== h.length) { merk(); h = groesse(h, n); } }
    else if (x === "zu" || x === "abbrechen") return zu(false);
    else if (x === "fertig") return zu(true);
    else if (x === "links" || x === "rechts") { merk(); h = drehen(h, x === "rechts"); }
    else if (x === "blick") { yaw = 30; pitch = 28; }
    else if (x === "leeren") { if (summe(h)) { merk(); h = leer(h.length); } }
    else if (x === "zurueck") { const v = verlauf.pop(); if (v) h = JSON.parse(v); }
    alles();
  });
  function taste(e) {
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); zu(false); }
    else if (e.key === "Enter") { e.preventDefault(); e.stopImmediatePropagation(); zu(true); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); e.stopImmediatePropagation(); const v = verlauf.pop(); if (v) { h = JSON.parse(v); alles(); } }
    else if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); e.stopImmediatePropagation(); yaw += e.key === "ArrowLeft" ? -15 : 15; zeichne(); }
    else e.stopImmediatePropagation();
  }
  document.addEventListener("keydown", taste, true);
  addEventListener("resize", zeichne);
  requestAnimationFrame(alles);
  return { zu };
}
AB.wuerfelEd = { oeffnen, leer, summe, verdeckt, MAXN, MAXH };
})();
