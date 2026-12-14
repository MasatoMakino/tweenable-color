import { beforeEach, describe, expect, test } from "vite-plus/test";
import { TweenableColorTicker, TweenableHSL } from "../src/index.js";

describe("TweenableHSL", () => {
  beforeEach(() => {
    TweenableColorTicker.ticker.removeAllListeners("raf");
    TweenableColorTicker.update(0);
  });

  test("change() from black to white passes mid gray and half alpha at half the duration", () => {
    const color = new TweenableHSL();
    color.change(255, 255, 255, 0.0, 1, { startTime: 0 });

    TweenableColorTicker.update(0.5);
    expect(color.getAttribute()).toEqual([0.5, 0.5, 0.5, 0.5]);

    TweenableColorTicker.update(1);
    expect(color.getAttribute()).toEqual([1, 1, 1, 0.0]);
  });

  test("change() with duration 0 completes at the first tick and emits only the target color", () => {
    const color = new TweenableHSL();
    const updates: number[][] = [];
    color.on("onUpdate", (c) => updates.push(c.getAttribute()));
    color.change(255, 255, 255, 1.0, 0, { startTime: 10 });

    TweenableColorTicker.update(10);
    expect(updates).toEqual([[1, 1, 1, 1]]);
  });

  test("change() rotates the hue: red to cyan passes hue 90 at half the duration", () => {
    const color = new TweenableHSL(255, 0, 0);
    color.change(0, 255, 255, 1, 1, { startTime: 0 });

    TweenableColorTicker.update(0.5);
    expect(color.getAttribute()[0]).toBeCloseTo(0.5);
    expect(color.getAttribute()[1]).toBeCloseTo(1.0);
    expect(color.getAttribute()[2]).toBeCloseTo(0);

    TweenableColorTicker.update(1);
    expect(color.getAttribute()[0]).toBeCloseTo(0.0);
    expect(color.getAttribute()[1]).toBeCloseTo(1.0);
    expect(color.getAttribute()[2]).toBeCloseTo(1.0);
    expect(color.getCSSStyle()).toEqual("rgba(0,255,255,1)");
  });

  test("change() with an easing that overshoots keeps the color within the RGB and alpha ranges", () => {
    const color = new TweenableHSL(0, 0, 0, 1.0);
    color.change(255, 255, 255, 0.0, 1, { startTime: 0, easing: () => 1.5 });

    TweenableColorTicker.update(0.5);
    expect(color.getAttribute()).toEqual([1, 1, 1, 0]);
  });
});
