import { expect, test } from "vitest";

import { classicBloomRows } from "../src/compare.js";

test("classicBloomRows builds a matched head-to-head at each capacity", () => {
  const rows = classicBloomRows([100000]);
  expect(rows.map((r) => r.name)).toEqual([
    "distillate/bloom",
    "bloom-filters",
    "bloomfilter",
  ]);
  for (const r of rows) {
    expect(r.n).toBe(100000);
    expect(r.standalone).toBe(false);
    expect(r.bitsPerKey).toBeGreaterThan(9);
    expect(r.bitsPerKey).toBeLessThan(10);
    expect(r.measuredFpr).toBeGreaterThan(0);
    expect(r.measuredFpr).toBeLessThanOrEqual(1.25 * 0.01);
  }
});
