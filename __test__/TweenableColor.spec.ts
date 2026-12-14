import { beforeEach, describe, expect, test, vi } from "vite-plus/test";
import { TweenableColor, TweenableColorTicker } from "../src/index.js";

describe("TweenableColor", () => {
  let updateCallback = vi.fn();
  let completeCallback = vi.fn();

  beforeEach(() => {
    updateCallback = vi.fn();
    completeCallback = vi.fn();
    TweenableColorTicker.ticker.removeAllListeners("raf");
    TweenableColorTicker.update(0);
  });

  test("change() reaches the target color at the end of the duration and emits onUpdate", () => {
    const color = new TweenableColor();
    expect(color.getAttribute()).toEqual([0, 0, 0, 1]);
    color.on("onUpdate", updateCallback);
    color.change(255, 255, 255, 1.0, 1, { startTime: 0 });
    TweenableColorTicker.update(1);
    expect(color.getAttribute()).toEqual([1, 1, 1, 1]);
    expect(updateCallback).toBeCalled();
  });

  test("change() to the current color starts no tween and emits no onUpdate", () => {
    const color = new TweenableColor(0, 0, 0, 1);
    color.on("onUpdate", updateCallback);
    color.change(0, 0, 0, 1.0, 1, { startTime: 0 });
    TweenableColorTicker.update(1);
    expect(color.getAttribute()).toEqual([0, 0, 0, 1]);
    expect(updateCallback).not.toBeCalled();
  });

  test("onComplete fires once on the first tick after the duration, and later ticks emit nothing", () => {
    const color = new TweenableColor();
    color.on("onUpdate", updateCallback);
    color.on("onComplete", completeCallback);
    color.change(255, 255, 255, 1.0, 1, { startTime: 0 });

    TweenableColorTicker.update(1);
    expect(color.getAttribute()).toEqual([1, 1, 1, 1]);
    expect(updateCallback).toBeCalledTimes(1);
    expect(completeCallback).toBeCalledTimes(0);

    TweenableColorTicker.update(1.000001);
    expect(color.getAttribute()).toEqual([1, 1, 1, 1]);
    expect(updateCallback).toBeCalledTimes(2);
    expect(completeCallback).toBeCalledTimes(1);

    TweenableColorTicker.update(1000);
    expect(updateCallback).toBeCalledTimes(2);
    expect(completeCallback).toBeCalledTimes(1);
  });

  test.each([
    { name: "equal to", tickMs: 10 },
    { name: "before", tickMs: 5 },
  ])(
    "change() with duration 0 completes at the first tick $name startTime and emits only the target color",
    ({ tickMs }) => {
      const color = new TweenableColor();
      const updates: number[][] = [];
      color.on("onUpdate", (c) => updates.push(c.getAttribute()));
      color.on("onComplete", completeCallback);
      color.change(255, 255, 255, 1.0, 0, { startTime: 10 });

      TweenableColorTicker.update(tickMs);
      expect(updates).toEqual([[1, 1, 1, 1]]);
      expect(completeCallback).toBeCalledTimes(1);

      TweenableColorTicker.update(tickMs + 1);
      expect(updates).toHaveLength(1);
      expect(completeCallback).toBeCalledTimes(1);
    },
  );

  test("clone() copies the current color and does not follow later changes of the original", () => {
    const color = new TweenableColor();
    const clone = color.clone();

    expect(clone.getAttribute()).toEqual([0, 0, 0, 1]);

    color.change(255, 255, 255, 1.0, 1, { startTime: 0 });
    TweenableColorTicker.update(1);
    expect(clone.getAttribute()).toEqual([0, 0, 0, 1]);
  });

  test("getAlpha() returns the current alpha as a string during and after a change", () => {
    const color = new TweenableColor();
    expect(color.getAlpha()).toEqual("1");

    color.change(255, 255, 255, 0.0, 1, { startTime: 0 });
    TweenableColorTicker.update(0.5);
    expect(color.getAlpha()).toEqual("0.5");

    TweenableColorTicker.update(1.0);
    expect(color.getAlpha()).toEqual("0");
  });

  test("getCSSStyle() and getCSSColor() round each channel to an integer", () => {
    const color = new TweenableColor();
    expect(color.getCSSStyle()).toEqual("rgba(0,0,0,1)");
    expect(color.getCSSColor()).toEqual("rgb(0,0,0)");

    const white = new TweenableColor(255, 255, 255);
    expect(white.getCSSStyle()).toEqual("rgba(255,255,255,1)");
    expect(white.getCSSColor()).toEqual("rgb(255,255,255)");

    const half = new TweenableColor(200.4, 200.5, 200.6);
    expect(half.getCSSStyle()).toEqual("rgba(200,201,201,1)");
    expect(half.getCSSColor()).toEqual("rgb(200,201,201)");
  });
});
