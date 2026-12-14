import convert from "color-convert";
import type { HSLColor } from "./HSLColor.js";
import type { RGBColor } from "./RGBColor.js";

// Easing can move t outside [0, 1], so a mixed HSL value can leave its range.
const clamp = (value: number, max: number): number => Math.max(0, Math.min(max, value));
const wrapHue = (hue: number): number => ((hue % 360) + 360) % 360;

export function hslToRGB(h: number, s: number, l: number, alpha: number, out: RGBColor): void {
  const rgb = convert.hsl.rgb.raw(wrapHue(h), clamp(s, 100), clamp(l, 100));
  out.setRGBA(clamp(rgb[0], 255), clamp(rgb[1], 255), clamp(rgb[2], 255), clamp(alpha, 1));
}

export function rgbToHSL(r: number, g: number, b: number, alpha: number, out: HSLColor): void {
  const hsl = convert.rgb.hsl.raw(clamp(r, 255), clamp(g, 255), clamp(b, 255));
  out.h = wrapHue(hsl[0]);
  out.s = clamp(hsl[1], 100);
  out.l = clamp(hsl[2], 100);
  out.alpha = clamp(alpha, 1);
}
