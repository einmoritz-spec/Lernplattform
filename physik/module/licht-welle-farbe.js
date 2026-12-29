// Ungefähre Bildschirmfarbe zu einer Wellenlänge in nm (nach der Näherung von Dan Bruton)
export function farbe(nm) {
  let r = 0, g = 0, b = 0;
  if (nm < 380 || nm > 780) return [0, 0, 0];
  if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
  const k = nm < 420 ? 0.3 + (0.7 * (nm - 380)) / 40 : nm > 700 ? 0.3 + (0.7 * (780 - nm)) / 80 : 1;
  return [r, g, b].map((v) => Math.round(255 * (v * k) ** 0.8));
}
export const css = (nm) => `rgb(${farbe(nm).join(',')})`;
