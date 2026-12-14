import { test } from "node:test";
import assert from "node:assert/strict";

import {
  animationSpeedScale, ISLAND_ANIMATION_SPEEDS, ISLAND_MATERIALS,
  materialBackdropAlpha, materialBlurPx,
} from "../../src/features/appearance/appearanceOptions.ts";

test("animation speed scales the duration: slower stretches, faster shrinks, normal is 1", () => {
  assert.equal(animationSpeedScale("normal"), 1);
  assert.ok(animationSpeedScale("slow") > 1);
  assert.ok(animationSpeedScale("fast") < 1);
});

test("solid adds no blur or dimming; frosted and acrylic add increasing amounts", () => {
  assert.equal(materialBlurPx("solid"), 0);
  assert.equal(materialBackdropAlpha("solid"), 0);
  assert.ok(materialBlurPx("acrylic") > materialBlurPx("frosted"));
  assert.ok(materialBlurPx("frosted") > 0);
  assert.ok(materialBackdropAlpha("acrylic") > materialBackdropAlpha("frosted"));
});

test("the option lists hold exactly the known choices", () => {
  assert.deepEqual([...ISLAND_MATERIALS], ["solid", "frosted", "acrylic"]);
  assert.deepEqual([...ISLAND_ANIMATION_SPEEDS], ["slow", "normal", "fast"]);
});