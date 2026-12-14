import { test } from "node:test";
import assert from "node:assert/strict";

import { formatBytes } from "../../src/features/performance/formatBytes.ts";

test("bytes and kilobytes show whole numbers; megabytes up show one decimal", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(512), "512 B");
  assert.equal(formatBytes(1024), "1 KB");
  assert.equal(formatBytes(1536), "2 KB");
  assert.equal(formatBytes(1024 * 1024), "1.0 MB");
  assert.equal(formatBytes(1.5 * 1024 * 1024 * 1024), "1.5 GB");
});

test("non-finite or negative byte counts read as zero", () => {
  assert.equal(formatBytes(-1), "0 B");
  assert.equal(formatBytes(Number.NaN), "0 B");
  assert.equal(formatBytes(Number.POSITIVE_INFINITY), "0 B");
});

test("very large counts cap at the top unit rather than overflowing the table", () => {
  const result = formatBytes(5 * 1024 ** 5);
  assert.ok(result.endsWith(" TB"));
});