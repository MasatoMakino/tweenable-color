import { afterEach, describe, expect, test } from "vite-plus/test";
import { TweenableColorTicker } from "../src/index.js";

describe("TweenableColorTicker", () => {
  afterEach(() => {
    TweenableColorTicker.stop();
    TweenableColorTicker.ticker.removeAllListeners("raf");
    TweenableColorTicker.update(0);
  });

  test("start() begins a requestAnimationFrame loop", () => {
    expect(TweenableColorTicker.rafID).toBeUndefined();
    TweenableColorTicker.start();
    expect(TweenableColorTicker.rafID).toBeTruthy();
  });

  test("stop() before start() leaves the ticker stopped", () => {
    expect(TweenableColorTicker.rafID).toBeUndefined();
    TweenableColorTicker.stop();
    expect(TweenableColorTicker.rafID).toBeUndefined();
  });
});
