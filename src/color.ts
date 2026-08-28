export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: h * 360, s, l };
}

export function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hh = (((h % 360) + 360) % 360) / 360;
  if (s <= 1e-6) return [l, l, l];
  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hue2rgb(p, q, hh + 1 / 3), hue2rgb(p, q, hh), hue2rgb(p, q, hh - 1 / 3)];
}

export function defaultHueFromRgb(rgb: [number, number, number]): number {
  return rgbToHsl(rgb[0], rgb[1], rgb[2]).h;
}

export function defaultHueFromHex(hex: string): number {
  return defaultHueFromRgb(hexToRgb(hex));
}

export function applyLook(
  base: [number, number, number],
  hue: number,
  lum: number,
): [number, number, number] {
  const { h, s, l } = rgbToHsl(base[0], base[1], base[2]);
  const dh = Math.abs(((hue - h + 540) % 360) - 180);
  const t = Math.max(0, Math.min(1, dh / 16));
  const sat = s + (Math.max(s, 0.78) - s) * t;
  const light = l + (Math.min(l, 0.54) - l) * t;
  const [r, g, b] = hslToRgb(hue, sat, light);
  const k = Math.max(0, lum);
  return [r * k, g * k, b * k];
}

export function lookCss(hex: string, hue: number, lum: number): string {
  const [r, g, b] = applyLook(hexToRgb(hex), hue, Math.max(0.35, Math.min(1.35, lum)));
  const to = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255)));
  return `rgb(${to(r)}, ${to(g)}, ${to(b)})`;
}
