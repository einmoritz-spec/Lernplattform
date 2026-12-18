// Hinweise auf Touch-Geräten: langes Drücken auf einen Symbolknopf zeigt kurz, was er tut
// (am PC übernimmt das [data-tip] beim Überfahren). Der Knopf löst danach nicht aus.

const KNOPF = 'button, a, [role="button"]';
const sichtbarerText = (el) => [...el.querySelectorAll('span')].some((s) => s.offsetWidth && s.textContent.trim() && !s.querySelector('svg'));

function textVon(el) {
  if (el.dataset.tip) return el.dataset.tip.replace(/\s*\([A-Z0-9]\)$/, '');   // Tastenkürzel wie „(F)“ gibt es am Tablet nicht
  if (sichtbarerText(el)) return '';
  return el.getAttribute('aria-label') || el.querySelector('span')?.textContent.trim() || '';
}

export function touchHinweise() {
  if (!matchMedia('(hover: none)').matches) return;
  let blase = null, timer = 0, start = null, gezeigt = false, wegT = 0;
  const weg = () => { clearTimeout(timer); clearTimeout(wegT); blase?.classList.remove('an'); };
  const zeigen = (el, text) => {
    if (!blase) { blase = document.createElement('div'); blase.className = 'touch-tipp'; blase.setAttribute('role', 'tooltip'); document.body.append(blase); }
    blase.textContent = text;
    const r = el.getBoundingClientRect();
    blase.style.left = '0px'; blase.style.top = '0px'; blase.classList.add('an');
    const w = blase.offsetWidth, h = blase.offsetHeight;
    const x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2));
    const y = r.top - h - 8 > 8 ? r.top - h - 8 : r.bottom + 8;
    blase.style.left = `${x}px`; blase.style.top = `${y}px`;
    gezeigt = true;
    navigator.vibrate?.(6);
  };
  document.addEventListener('pointerdown', (e) => {
    weg(); gezeigt = false;
    if (e.pointerType !== 'touch') return;
    const el = e.target.closest?.(KNOPF);
    if (!el || el.closest('#lpt-tastatur')) return;
    const text = textVon(el);
    if (!text) return;
    start = { x: e.clientX, y: e.clientY };
    timer = setTimeout(() => zeigen(el, text), 450);
  }, true);
  document.addEventListener('pointermove', (e) => { if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) clearTimeout(timer); }, true);
  const los = () => { clearTimeout(timer); start = null; if (gezeigt) wegT = setTimeout(weg, 1400); };
  document.addEventListener('pointerup', los, true);
  document.addEventListener('pointercancel', los, true);
  // nach einem gezeigten Hinweis löst der Knopf nicht aus und es kommt kein Kontextmenü
  document.addEventListener('click', (e) => { if (gezeigt) { gezeigt = false; e.preventDefault(); e.stopPropagation(); } }, true);
  document.addEventListener('contextmenu', (e) => { if (gezeigt || timer) e.preventDefault(); }, true);
  addEventListener('scroll', weg, { passive: true });
}
