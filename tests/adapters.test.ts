import { expect, test } from "vitest";

import {
  bloomfilterAdapter,
  bloomFiltersAdapter,
  distillateBloomAdapter,
  optimalMK,
} from "../src/adapters.js";
import { hitMissPools } from "../src/harness.js";

test("distillate/bloom adapter builds at the target FPR", () => {
  expect(distillateBloomAdapter.name).toBe("distillate/bloom");
  const f = distillateBloomAdapter.build(hitMissPools(1000).hit);
  expect(f.has("0:0")).toBe(true);
  expect(f.bitsPerKey).toBeGreaterThan(9);
  expect(f.bitsPerKey).toBeLessThan(10);
});

test("optimalMK computes standard m,k for (n, eps)", () => {
  expect(optimalMK(1000, 0.01)).toEqual({ m: 9586, k: 7 });
});

test("bloomfilter adapter builds at the target FPR via computed m,k", () => {
  expect(bloomfilterAdapter.name).toBe("bloomfilter");
  const f = bloomfilterAdapter.build(hitMissPools(1000).hit);
  expect(f.has("0:0")).toBe(true);
  expect(f.bitsPerKey).toBeGreaterThan(9);
  expect(f.bitsPerKey).toBeLessThan(10);
});

test("bloom-filters adapter builds at the target FPR", () => {
  expect(bloomFiltersAdapter.name).toBe("bloom-filters");
  const f = bloomFiltersAdapter.build(hitMissPools(1000).hit);
  expect(f.has("0:0")).toBe(true);
  expect(f.bitsPerKey).toBeGreaterThan(9);
  expect(f.bitsPerKey).toBeLessThan(10);
});
