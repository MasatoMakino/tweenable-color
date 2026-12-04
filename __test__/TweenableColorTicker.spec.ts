import { afterEach, describe, expect, test } from "vite-plus/test";
import { TweenableColorTicker } from "../src/index.js";

describe("TweenableColorTicker", () => {
  afterEach(() => {
    TweenableColorTicker.stop();
    TweenableColorTicker.ticker.removeAllListeners("raf");
    TweenableColorTicker.update(0);
  });

  test("start", () => {
    expect(TweenableColorTicker.rafID).toBeUndefined();
    TweenableColorTicker.start();
    expect(TweenableColorTicker.rafID).toBeTruthy();
  });

  test("stop", () => {
    expect(TweenableColorTicker.rafID).toBeUndefined();
    TweenableColorTicker.stop();
    expect(TweenableColorTicker.rafID).toBeUndefined();
  });
});
