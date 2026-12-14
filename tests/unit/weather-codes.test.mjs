import { test } from "node:test";
import assert from "node:assert/strict";

import { weatherConditionFromCode } from "../../src/features/calendar/weatherCodes.ts";

test("WMO codes map to the island's condition buckets", () => {
  assert.equal(weatherConditionFromCode(0), "clear");
  assert.equal(weatherConditionFromCode(1), "partly-cloudy");
  assert.equal(weatherConditionFromCode(2), "partly-cloudy");
  assert.equal(weatherConditionFromCode(3), "cloudy");
  assert.equal(weatherConditionFromCode(45), "fog");
  assert.equal(weatherConditionFromCode(51), "drizzle");
  assert.equal(weatherConditionFromCode(61), "rain");
  assert.equal(weatherConditionFromCode(80), "rain");
  assert.equal(weatherConditionFromCode(71), "snow");
  assert.equal(weatherConditionFromCode(85), "snow");
  assert.equal(weatherConditionFromCode(95), "thunderstorm");
  assert.equal(weatherConditionFromCode(99), "thunderstorm");
});

test("an unmapped code falls back to cloudy rather than throwing", () => {
  assert.equal(weatherConditionFromCode(-1), "cloudy");
  assert.equal(weatherConditionFromCode(1000), "cloudy");
});