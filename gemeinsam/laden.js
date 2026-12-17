// Ladebildschirm für Englisch und Mathe: erscheint nur, wenn etwas länger als einen Augenblick lädt.
// Einbinden (im <head>, ohne defer):
//   <script src="../gemeinsam/laden.js" data-ziel="#main" data-kopf="#topbar,#subbar" data-farbe="#e8493a"></script>
// data-ziel:  der Inhaltsbereich, den der Ladebildschirm überdeckt (Seitenleiste und Kopfzeile bleiben sichtbar)
// data-kopf:  feste Kopfzeilen, unter denen er beginnt
// data-farbe: Farbe des Ladebalkens
// Die App meldet: Laden.an() vor einem Seitenwechsel, Laden.aus() danach (am besten in finally).
// Beim Start ist er schon an, bis die App zum ersten Mal Laden.aus() meldet.
(() => {
  const s = document.currentScript;
  const ZIEL = s?.dataset.ziel || 'main';
  const KOPF = s?.dataset.kopf || 'header';
  const FARBE = s?.dataset.farbe || '#2d6cdf';
  const VERZOEGERUNG = 250;    // kürzer geladen → gar nichts zeigen (kein Flackern)
  const MINDESTENS = 320;      // einmal sichtbar → nicht sofort wieder weg
  const LANGE = 9000;          // danach Hinweis mit „Neu laden“

  const css = `
.ld{position:fixed;z-index:30;display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .18s ease}
.ld.an{opacity:1;pointer-events:auto}
.ld-in{display:flex;flex-direction:column;align-items:center;gap:18px;transform:translateY(-4vh)}
.ld-logo{width:44px;height:44px;animation:ld-atem 1.6s ease-in-out infinite}
.ld-logo svg{width:100%;height:100%;display:block;stroke:none}
.ld-balken{position:relative;width:120px;height:3px;border-radius:3px;overflow:hidden;background:color-mix(in srgb,var(--ld) 16%,transparent)}
.ld-balken::after{content:"";position:absolute;top:0;bottom:0;left:0;width:40%;border-radius:3px;background:var(--ld);animation:ld-lauf 1.1s cubic-bezier(.45,.05,.55,.95) infinite}
.ld-lang{display:none;flex-direction:column;align-items:center;gap:8px;font:13px/1.4 system-ui,sans-serif;color:#8a8f99;text-align:center}
.ld.lange .ld-lang{display:flex}
.ld-lang button{font:inherit;font-weight:600;color:var(--ld);background:none;border:1px solid color-mix(in srgb,var(--ld) 40%,transparent);border-radius:8px;padding:6px 14px;cursor:pointer}
@keyframes ld-lauf{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}
@keyframes ld-atem{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.94);opacity:.82}}
@media (prefers-reduced-motion:reduce){.ld-logo{animation:none}.ld-balken::after{animation-duration:2.4s}}`;

  let el = null, zaehler = 1, zeigT = 0, langT = 0, seit = 0, ausT = 0;

  function bauen() {
    if (el) return el;
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    el = document.createElement('div');
    el.className = 'ld'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
    el.style.setProperty('--ld', FARBE);
    const logo = document.querySelector('[data-fachwahl] svg');
    el.innerHTML = `<div class="ld-in"><div class="ld-logo">${logo ? logo.outerHTML : ''}</div><div class="ld-balken" aria-label="Lädt"></div>
      <div class="ld-lang"><span>Das dauert länger als sonst …</span><button type="button">Neu laden</button></div></div>`;
    el.querySelector('button').addEventListener('click', () => location.reload());
    document.body.append(el);
    return el;
  }

  // Fläche des Inhaltsbereichs unter den Kopfzeilen bestimmen
  function platzieren() {
    const z = document.querySelector(ZIEL);
    let oben = 0;
    document.querySelectorAll(KOPF).forEach((k) => {
      const r = k.getBoundingClientRect(), cs = getComputedStyle(k);
      if (r.height && cs.display !== 'none' && cs.visibility !== 'hidden' && r.top < innerHeight / 2) oben = Math.max(oben, r.bottom);
    });
    const r = z ? z.getBoundingClientRect() : { left: 0, right: innerWidth };
    const links = Math.max(0, r.left), rechts = Math.max(0, innerWidth - r.right);
    Object.assign(el.style, { top: `${Math.max(0, oben)}px`, bottom: '0', left: `${links}px`, right: `${rechts}px` });
    el.style.background = getComputedStyle(document.body).backgroundColor || '#fff';
  }

  function zeigen() {
    if (!document.body) { zeigT = setTimeout(zeigen, 50); return; }
    bauen(); platzieren();
    el.classList.remove('lange');
    el.classList.add('an');
    seit = Date.now();
    langT = setTimeout(() => el && el.classList.add('lange'), LANGE - VERZOEGERUNG);
  }

  function an() {
    zaehler++;
    if (zaehler > 1) return;
    clearTimeout(ausT);
    if (el?.classList.contains('an')) return;       // läuft noch vom letzten Mal
    zeigT = setTimeout(zeigen, VERZOEGERUNG);
  }

  function aus() {
    if (zaehler <= 0) return;
    zaehler--;
    if (zaehler > 0) return;
    clearTimeout(zeigT); clearTimeout(langT);
    if (!el || !el.classList.contains('an')) return;
    const rest = Math.max(0, MINDESTENS - (Date.now() - seit));
    ausT = setTimeout(() => { if (zaehler === 0) el.classList.remove('an', 'lange'); }, rest);
  }

  // Start: sofort „an“ (zaehler = 1), erscheint nach der Verzögerung
  zeigT = setTimeout(zeigen, VERZOEGERUNG);
  window.Laden = { an, aus };
})();
