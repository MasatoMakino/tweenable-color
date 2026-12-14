import { hslToRGB, rgbToHSL } from "./convertHSL.js";
import { RGBColor } from "./index.js";

export class HSLColor {
  constructor(
    public h: number = 0,
    public s: number = 0,
    public l: number = 0,
    public alpha: number = 1.0,
  ) {}

  toRGB(): RGBColor {
    const rgb = new RGBColor();
    hslToRGB(this.h, this.s, this.l, this.alpha, rgb);
    return rgb;
  }

  set(rgbObj: RGBColor): void {
    rgbToHSL(rgbObj.r, rgbObj.g, rgbObj.b, rgbObj.alpha, this);
  }

  setRGBA(r: number, g: number, b: number, alpha: number): void {
    rgbToHSL(r, g, b, alpha, this);
  }
}
